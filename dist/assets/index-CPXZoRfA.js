(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var u_={exports:{}},$c={},c_={exports:{}},ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bl=Symbol.for("react.element"),L1=Symbol.for("react.portal"),N1=Symbol.for("react.fragment"),I1=Symbol.for("react.strict_mode"),D1=Symbol.for("react.profiler"),U1=Symbol.for("react.provider"),F1=Symbol.for("react.context"),O1=Symbol.for("react.forward_ref"),z1=Symbol.for("react.suspense"),k1=Symbol.for("react.memo"),B1=Symbol.for("react.lazy"),y0=Symbol.iterator;function H1(n){return n===null||typeof n!="object"?null:(n=y0&&n[y0]||n["@@iterator"],typeof n=="function"?n:null)}var f_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},h_=Object.assign,d_={};function Ko(n,e,t){this.props=n,this.context=e,this.refs=d_,this.updater=t||f_}Ko.prototype.isReactComponent={};Ko.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ko.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function p_(){}p_.prototype=Ko.prototype;function Fp(n,e,t){this.props=n,this.context=e,this.refs=d_,this.updater=t||f_}var Op=Fp.prototype=new p_;Op.constructor=Fp;h_(Op,Ko.prototype);Op.isPureReactComponent=!0;var M0=Array.isArray,m_=Object.prototype.hasOwnProperty,zp={current:null},g_={key:!0,ref:!0,__self:!0,__source:!0};function v_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)m_.call(e,i)&&!g_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:bl,type:n,key:s,ref:o,props:r,_owner:zp.current}}function G1(n,e){return{$$typeof:bl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function kp(n){return typeof n=="object"&&n!==null&&n.$$typeof===bl}function V1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var S0=/\/+/g;function Mf(n,e){return typeof n=="object"&&n!==null&&n.key!=null?V1(""+n.key):e.toString(36)}function Bu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case bl:case L1:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Mf(o,0):i,M0(r)?(t="",n!=null&&(t=n.replace(S0,"$&/")+"/"),Bu(r,e,t,"",function(u){return u})):r!=null&&(kp(r)&&(r=G1(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(S0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",M0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Mf(s,a);o+=Bu(s,e,t,l,r)}else if(l=H1(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Mf(s,a++),o+=Bu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Fl(n,e,t){if(n==null)return n;var i=[],r=0;return Bu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function W1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Bn={current:null},Hu={transition:null},X1={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:Hu,ReactCurrentOwner:zp};function __(){throw Error("act(...) is not supported in production builds of React.")}ct.Children={map:Fl,forEach:function(n,e,t){Fl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Fl(n,function(){e++}),e},toArray:function(n){return Fl(n,function(e){return e})||[]},only:function(n){if(!kp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ct.Component=Ko;ct.Fragment=N1;ct.Profiler=D1;ct.PureComponent=Fp;ct.StrictMode=I1;ct.Suspense=z1;ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X1;ct.act=__;ct.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=h_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=zp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)m_.call(e,l)&&!g_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:bl,type:n.type,key:r,ref:s,props:i,_owner:o}};ct.createContext=function(n){return n={$$typeof:F1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:U1,_context:n},n.Consumer=n};ct.createElement=v_;ct.createFactory=function(n){var e=v_.bind(null,n);return e.type=n,e};ct.createRef=function(){return{current:null}};ct.forwardRef=function(n){return{$$typeof:O1,render:n}};ct.isValidElement=kp;ct.lazy=function(n){return{$$typeof:B1,_payload:{_status:-1,_result:n},_init:W1}};ct.memo=function(n,e){return{$$typeof:k1,type:n,compare:e===void 0?null:e}};ct.startTransition=function(n){var e=Hu.transition;Hu.transition={};try{n()}finally{Hu.transition=e}};ct.unstable_act=__;ct.useCallback=function(n,e){return Bn.current.useCallback(n,e)};ct.useContext=function(n){return Bn.current.useContext(n)};ct.useDebugValue=function(){};ct.useDeferredValue=function(n){return Bn.current.useDeferredValue(n)};ct.useEffect=function(n,e){return Bn.current.useEffect(n,e)};ct.useId=function(){return Bn.current.useId()};ct.useImperativeHandle=function(n,e,t){return Bn.current.useImperativeHandle(n,e,t)};ct.useInsertionEffect=function(n,e){return Bn.current.useInsertionEffect(n,e)};ct.useLayoutEffect=function(n,e){return Bn.current.useLayoutEffect(n,e)};ct.useMemo=function(n,e){return Bn.current.useMemo(n,e)};ct.useReducer=function(n,e,t){return Bn.current.useReducer(n,e,t)};ct.useRef=function(n){return Bn.current.useRef(n)};ct.useState=function(n){return Bn.current.useState(n)};ct.useSyncExternalStore=function(n,e,t){return Bn.current.useSyncExternalStore(n,e,t)};ct.useTransition=function(){return Bn.current.useTransition()};ct.version="18.3.1";c_.exports=ct;var Ua=c_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y1=Ua,q1=Symbol.for("react.element"),$1=Symbol.for("react.fragment"),K1=Object.prototype.hasOwnProperty,Z1=Y1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,J1={key:!0,ref:!0,__self:!0,__source:!0};function x_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)K1.call(e,i)&&!J1.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:q1,type:n,key:s,ref:o,props:r,_owner:Z1.current}}$c.Fragment=$1;$c.jsx=x_;$c.jsxs=x_;u_.exports=$c;var y_=u_.exports;const Gu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Q1="arcade-sdk",j1="arcade-host",M_=2,kh=/^[a-z][a-z0-9-]{1,23}$/,S_=4096;let Vu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Gu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},w0=!1,Bh=new Set,Hh="",Gh=null,Fa=!1,Vh=null,wa=!1,Wu="",Ea=null;function Ms(n){window.parent!==window&&window.parent.postMessage({ns:Q1,v:M_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==j1||e.v!==M_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Bh=new Set(e.owned.filter(t=>typeof t=="string"&&kh.test(t))),typeof e.saved=="string"&&e.saved.length<=S_&&(Hh=e.saved),wa=e.store===!0,Wu=typeof e.coin=="string"&&kh.test(e.coin)?e.coin:"",Ea==null||Ea(),Ea=null):e.type==="continue"&&Fa&&Gh?(Fa=!1,Gh()):e.type==="pause"&&Vh&&Vh())});function eM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ea=()=>{window.clearTimeout(t),e()},Ms({type:"hello"})})}const _n={ready(){w0||(w0=!0,Ms({type:"ready"}))},gameplayStart(){Fa=!1,Ms({type:"gameplayStart"})},gameOver(n,e){Fa=!e,Ms({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Vu=n},owns(n){return Bh.has(n)},setOwnedForPreview(n){Bh=new Set(n.filter(e=>kh.test(e)))},onContinue(n){Gh=n},onPause(n){Vh=n},hasStore(){return wa},hasContinue(){return wa&&Wu!==""},openStore(){wa&&Ms({type:"store"})},offerContinue(){wa&&Wu&&Fa&&Ms({type:"store",item:Wu})},loadSaved(){return Hh},save(n){n.length>S_||(Hh=n,Ms({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Vu,stats:{...Vu.stats},camera:[...Vu.camera]}),writable:!1,configurable:!1});var w_={exports:{}},ai={},E_={exports:{}},T_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,O){var $=W.length;W.push(O);e:for(;0<$;){var Q=$-1>>>1,me=W[Q];if(0<r(me,O))W[Q]=O,W[$]=me,$=Q;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var O=W[0],$=W.pop();if($!==O){W[0]=$;e:for(var Q=0,me=W.length,Ie=me>>>1;Q<Ie;){var te=2*(Q+1)-1,ge=W[te],Te=te+1,we=W[Te];if(0>r(ge,$))Te<me&&0>r(we,ge)?(W[Q]=we,W[Te]=$,Q=Te):(W[Q]=ge,W[te]=$,Q=te);else if(Te<me&&0>r(we,$))W[Q]=we,W[Te]=$,Q=Te;else break e}}return O}function r(W,O){var $=W.sortIndex-O.sortIndex;return $!==0?$:W.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,m=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(W){for(var O=t(u);O!==null;){if(O.callback===null)i(u);else if(O.startTime<=W)i(u),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(u)}}function y(W){if(M=!1,x(W),!m)if(t(l)!==null)m=!0,X(T);else{var O=t(u);O!==null&&B(y,O.startTime-W)}}function T(W,O){m=!1,M&&(M=!1,d(S),S=-1),p=!0;var $=f;try{for(x(O),h=t(l);h!==null&&(!(h.expirationTime>O)||W&&!L());){var Q=h.callback;if(typeof Q=="function"){h.callback=null,f=h.priorityLevel;var me=Q(h.expirationTime<=O);O=n.unstable_now(),typeof me=="function"?h.callback=me:h===t(l)&&i(l),x(O)}else i(l);h=t(l)}if(h!==null)var Ie=!0;else{var te=t(u);te!==null&&B(y,te.startTime-O),Ie=!1}return Ie}finally{h=null,f=$,p=!1}}var w=!1,v=null,S=-1,I=5,b=-1;function L(){return!(n.unstable_now()-b<I)}function F(){if(v!==null){var W=n.unstable_now();b=W;var O=!0;try{O=v(!0,W)}finally{O?N():(w=!1,v=null)}}else w=!1}var N;if(typeof g=="function")N=function(){g(F)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,H=C.port2;C.port1.onmessage=F,N=function(){H.postMessage(null)}}else N=function(){_(F,0)};function X(W){v=W,w||(w=!0,N())}function B(W,O){S=_(function(){W(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,X(T))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var $=f;f=O;try{return W()}finally{f=$}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,O){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var $=f;f=W;try{return O()}finally{f=$}},n.unstable_scheduleCallback=function(W,O,$){var Q=n.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?Q+$:Q):$=Q,W){case 1:var me=-1;break;case 2:me=250;break;case 5:me=1073741823;break;case 4:me=1e4;break;default:me=5e3}return me=$+me,W={id:c++,callback:O,priorityLevel:W,startTime:$,expirationTime:me,sortIndex:-1},$>Q?(W.sortIndex=$,e(u,W),t(l)===null&&W===t(u)&&(M?(d(S),S=-1):M=!0,B(y,$-Q))):(W.sortIndex=me,e(l,W),m||p||(m=!0,X(T))),W},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(W){var O=f;return function(){var $=f;f=O;try{return W.apply(this,arguments)}finally{f=$}}}})(T_);E_.exports=T_;var tM=E_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nM=Ua,oi=tM;function Me(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var A_=new Set,Ja={};function Gs(n,e){Do(n,e),Do(n+"Capture",e)}function Do(n,e){for(Ja[n]=e,n=0;n<e.length;n++)A_.add(e[n])}var yr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wh=Object.prototype.hasOwnProperty,iM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,E0={},T0={};function rM(n){return Wh.call(T0,n)?!0:Wh.call(E0,n)?!1:iM.test(n)?T0[n]=!0:(E0[n]=!0,!1)}function sM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function oM(n,e,t,i){if(e===null||typeof e>"u"||sM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Hn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){mn[n]=new Hn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];mn[e]=new Hn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){mn[n]=new Hn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){mn[n]=new Hn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){mn[n]=new Hn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){mn[n]=new Hn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){mn[n]=new Hn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){mn[n]=new Hn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){mn[n]=new Hn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Bp=/[\-:]([a-z])/g;function Hp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Bp,Hp);mn[e]=new Hn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Bp,Hp);mn[e]=new Hn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Bp,Hp);mn[e]=new Hn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){mn[n]=new Hn(n,1,!1,n.toLowerCase(),null,!1,!1)});mn.xlinkHref=new Hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){mn[n]=new Hn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Gp(n,e,t,i){var r=mn.hasOwnProperty(e)?mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(oM(e,t,r,i)&&(t=null),i||r===null?rM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Er=nM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ol=Symbol.for("react.element"),ho=Symbol.for("react.portal"),po=Symbol.for("react.fragment"),Vp=Symbol.for("react.strict_mode"),Xh=Symbol.for("react.profiler"),b_=Symbol.for("react.provider"),C_=Symbol.for("react.context"),Wp=Symbol.for("react.forward_ref"),Yh=Symbol.for("react.suspense"),qh=Symbol.for("react.suspense_list"),Xp=Symbol.for("react.memo"),Ir=Symbol.for("react.lazy"),R_=Symbol.for("react.offscreen"),A0=Symbol.iterator;function na(n){return n===null||typeof n!="object"?null:(n=A0&&n[A0]||n["@@iterator"],typeof n=="function"?n:null)}var Bt=Object.assign,Sf;function Ta(n){if(Sf===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Sf=e&&e[1]||""}return`
`+Sf+n}var wf=!1;function Ef(n,e){if(!n||wf)return"";wf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{wf=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ta(n):""}function aM(n){switch(n.tag){case 5:return Ta(n.type);case 16:return Ta("Lazy");case 13:return Ta("Suspense");case 19:return Ta("SuspenseList");case 0:case 2:case 15:return n=Ef(n.type,!1),n;case 11:return n=Ef(n.type.render,!1),n;case 1:return n=Ef(n.type,!0),n;default:return""}}function $h(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case po:return"Fragment";case ho:return"Portal";case Xh:return"Profiler";case Vp:return"StrictMode";case Yh:return"Suspense";case qh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case C_:return(n.displayName||"Context")+".Consumer";case b_:return(n._context.displayName||"Context")+".Provider";case Wp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Xp:return e=n.displayName||null,e!==null?e:$h(n.type)||"Memo";case Ir:e=n._payload,n=n._init;try{return $h(n(e))}catch{}}return null}function lM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return $h(e);case 8:return e===Vp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function es(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function P_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function uM(n){var e=P_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function zl(n){n._valueTracker||(n._valueTracker=uM(n))}function L_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=P_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function fc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Kh(n,e){var t=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function b0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=es(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function N_(n,e){e=e.checked,e!=null&&Gp(n,"checked",e,!1)}function Zh(n,e){N_(n,e);var t=es(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Jh(n,e.type,t):e.hasOwnProperty("defaultValue")&&Jh(n,e.type,es(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function C0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Jh(n,e,t){(e!=="number"||fc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Aa=Array.isArray;function bo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+es(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Qh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function R0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Me(92));if(Aa(t)){if(1<t.length)throw Error(Me(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:es(t)}}function I_(n,e){var t=es(e.value),i=es(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function P0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function D_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?D_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var kl,U_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(kl=kl||document.createElement("div"),kl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=kl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Qa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Oa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cM=["Webkit","ms","Moz","O"];Object.keys(Oa).forEach(function(n){cM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Oa[e]=Oa[n]})});function F_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Oa.hasOwnProperty(n)&&Oa[n]?(""+e).trim():e+"px"}function O_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=F_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var fM=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ed(n,e){if(e){if(fM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function td(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nd=null;function Yp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var id=null,Co=null,Ro=null;function L0(n){if(n=Pl(n)){if(typeof id!="function")throw Error(Me(280));var e=n.stateNode;e&&(e=jc(e),id(n.stateNode,n.type,e))}}function z_(n){Co?Ro?Ro.push(n):Ro=[n]:Co=n}function k_(){if(Co){var n=Co,e=Ro;if(Ro=Co=null,L0(n),e)for(n=0;n<e.length;n++)L0(e[n])}}function B_(n,e){return n(e)}function H_(){}var Tf=!1;function G_(n,e,t){if(Tf)return n(e,t);Tf=!0;try{return B_(n,e,t)}finally{Tf=!1,(Co!==null||Ro!==null)&&(H_(),k_())}}function ja(n,e){var t=n.stateNode;if(t===null)return null;var i=jc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Me(231,e,typeof t));return t}var rd=!1;if(yr)try{var ia={};Object.defineProperty(ia,"passive",{get:function(){rd=!0}}),window.addEventListener("test",ia,ia),window.removeEventListener("test",ia,ia)}catch{rd=!1}function hM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var za=!1,hc=null,dc=!1,sd=null,dM={onError:function(n){za=!0,hc=n}};function pM(n,e,t,i,r,s,o,a,l){za=!1,hc=null,hM.apply(dM,arguments)}function mM(n,e,t,i,r,s,o,a,l){if(pM.apply(this,arguments),za){if(za){var u=hc;za=!1,hc=null}else throw Error(Me(198));dc||(dc=!0,sd=u)}}function Vs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function V_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function N0(n){if(Vs(n)!==n)throw Error(Me(188))}function gM(n){var e=n.alternate;if(!e){if(e=Vs(n),e===null)throw Error(Me(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return N0(r),n;if(s===i)return N0(r),e;s=s.sibling}throw Error(Me(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Me(189))}}if(t.alternate!==i)throw Error(Me(190))}if(t.tag!==3)throw Error(Me(188));return t.stateNode.current===t?n:e}function W_(n){return n=gM(n),n!==null?X_(n):null}function X_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=X_(n);if(e!==null)return e;n=n.sibling}return null}var Y_=oi.unstable_scheduleCallback,I0=oi.unstable_cancelCallback,vM=oi.unstable_shouldYield,_M=oi.unstable_requestPaint,Wt=oi.unstable_now,xM=oi.unstable_getCurrentPriorityLevel,qp=oi.unstable_ImmediatePriority,q_=oi.unstable_UserBlockingPriority,pc=oi.unstable_NormalPriority,yM=oi.unstable_LowPriority,$_=oi.unstable_IdlePriority,Kc=null,Zi=null;function MM(n){if(Zi&&typeof Zi.onCommitFiberRoot=="function")try{Zi.onCommitFiberRoot(Kc,n,void 0,(n.current.flags&128)===128)}catch{}}var Ui=Math.clz32?Math.clz32:EM,SM=Math.log,wM=Math.LN2;function EM(n){return n>>>=0,n===0?32:31-(SM(n)/wM|0)|0}var Bl=64,Hl=4194304;function ba(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function mc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ba(a):(s&=o,s!==0&&(i=ba(s)))}else o=t&~r,o!==0?i=ba(o):s!==0&&(i=ba(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ui(e),r=1<<t,i|=n[t],e&=~r;return i}function TM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function AM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ui(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=TM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function od(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function K_(){var n=Bl;return Bl<<=1,!(Bl&4194240)&&(Bl=64),n}function Af(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Cl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ui(e),n[e]=t}function bM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ui(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function $p(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ui(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var wt=0;function Z_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var J_,Kp,Q_,j_,ex,ad=!1,Gl=[],Yr=null,qr=null,$r=null,el=new Map,tl=new Map,zr=[],CM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function D0(n,e){switch(n){case"focusin":case"focusout":Yr=null;break;case"dragenter":case"dragleave":qr=null;break;case"mouseover":case"mouseout":$r=null;break;case"pointerover":case"pointerout":el.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(e.pointerId)}}function ra(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Pl(e),e!==null&&Kp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function RM(n,e,t,i,r){switch(e){case"focusin":return Yr=ra(Yr,n,e,t,i,r),!0;case"dragenter":return qr=ra(qr,n,e,t,i,r),!0;case"mouseover":return $r=ra($r,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return el.set(s,ra(el.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,tl.set(s,ra(tl.get(s)||null,n,e,t,i,r)),!0}return!1}function tx(n){var e=Ts(n.target);if(e!==null){var t=Vs(e);if(t!==null){if(e=t.tag,e===13){if(e=V_(t),e!==null){n.blockedOn=e,ex(n.priority,function(){Q_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Xu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=ld(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);nd=i,t.target.dispatchEvent(i),nd=null}else return e=Pl(t),e!==null&&Kp(e),n.blockedOn=t,!1;e.shift()}return!0}function U0(n,e,t){Xu(n)&&t.delete(e)}function PM(){ad=!1,Yr!==null&&Xu(Yr)&&(Yr=null),qr!==null&&Xu(qr)&&(qr=null),$r!==null&&Xu($r)&&($r=null),el.forEach(U0),tl.forEach(U0)}function sa(n,e){n.blockedOn===e&&(n.blockedOn=null,ad||(ad=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,PM)))}function nl(n){function e(r){return sa(r,n)}if(0<Gl.length){sa(Gl[0],n);for(var t=1;t<Gl.length;t++){var i=Gl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Yr!==null&&sa(Yr,n),qr!==null&&sa(qr,n),$r!==null&&sa($r,n),el.forEach(e),tl.forEach(e),t=0;t<zr.length;t++)i=zr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<zr.length&&(t=zr[0],t.blockedOn===null);)tx(t),t.blockedOn===null&&zr.shift()}var Po=Er.ReactCurrentBatchConfig,gc=!0;function LM(n,e,t,i){var r=wt,s=Po.transition;Po.transition=null;try{wt=1,Zp(n,e,t,i)}finally{wt=r,Po.transition=s}}function NM(n,e,t,i){var r=wt,s=Po.transition;Po.transition=null;try{wt=4,Zp(n,e,t,i)}finally{wt=r,Po.transition=s}}function Zp(n,e,t,i){if(gc){var r=ld(n,e,t,i);if(r===null)Ff(n,e,i,vc,t),D0(n,i);else if(RM(r,n,e,t,i))i.stopPropagation();else if(D0(n,i),e&4&&-1<CM.indexOf(n)){for(;r!==null;){var s=Pl(r);if(s!==null&&J_(s),s=ld(n,e,t,i),s===null&&Ff(n,e,i,vc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ff(n,e,i,null,t)}}var vc=null;function ld(n,e,t,i){if(vc=null,n=Yp(i),n=Ts(n),n!==null)if(e=Vs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=V_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return vc=n,null}function nx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xM()){case qp:return 1;case q_:return 4;case pc:case yM:return 16;case $_:return 536870912;default:return 16}default:return 16}}var Gr=null,Jp=null,Yu=null;function ix(){if(Yu)return Yu;var n,e=Jp,t=e.length,i,r="value"in Gr?Gr.value:Gr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Yu=r.slice(n,1<i?1-i:void 0)}function qu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Vl(){return!0}function F0(){return!1}function li(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Vl:F0,this.isPropagationStopped=F0,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Vl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Vl)},persist:function(){},isPersistent:Vl}),e}var Zo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qp=li(Zo),Rl=Bt({},Zo,{view:0,detail:0}),IM=li(Rl),bf,Cf,oa,Zc=Bt({},Rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==oa&&(oa&&n.type==="mousemove"?(bf=n.screenX-oa.screenX,Cf=n.screenY-oa.screenY):Cf=bf=0,oa=n),bf)},movementY:function(n){return"movementY"in n?n.movementY:Cf}}),O0=li(Zc),DM=Bt({},Zc,{dataTransfer:0}),UM=li(DM),FM=Bt({},Rl,{relatedTarget:0}),Rf=li(FM),OM=Bt({},Zo,{animationName:0,elapsedTime:0,pseudoElement:0}),zM=li(OM),kM=Bt({},Zo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),BM=li(kM),HM=Bt({},Zo,{data:0}),z0=li(HM),GM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},VM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function XM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=WM[n])?!!e[n]:!1}function jp(){return XM}var YM=Bt({},Rl,{key:function(n){if(n.key){var e=GM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=qu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?VM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jp,charCode:function(n){return n.type==="keypress"?qu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?qu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),qM=li(YM),$M=Bt({},Zc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),k0=li($M),KM=Bt({},Rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jp}),ZM=li(KM),JM=Bt({},Zo,{propertyName:0,elapsedTime:0,pseudoElement:0}),QM=li(JM),jM=Bt({},Zc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),eS=li(jM),tS=[9,13,27,32],em=yr&&"CompositionEvent"in window,ka=null;yr&&"documentMode"in document&&(ka=document.documentMode);var nS=yr&&"TextEvent"in window&&!ka,rx=yr&&(!em||ka&&8<ka&&11>=ka),B0=" ",H0=!1;function sx(n,e){switch(n){case"keyup":return tS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ox(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var mo=!1;function iS(n,e){switch(n){case"compositionend":return ox(e);case"keypress":return e.which!==32?null:(H0=!0,B0);case"textInput":return n=e.data,n===B0&&H0?null:n;default:return null}}function rS(n,e){if(mo)return n==="compositionend"||!em&&sx(n,e)?(n=ix(),Yu=Jp=Gr=null,mo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return rx&&e.locale!=="ko"?null:e.data;default:return null}}var sS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function G0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!sS[n.type]:e==="textarea"}function ax(n,e,t,i){z_(i),e=_c(e,"onChange"),0<e.length&&(t=new Qp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ba=null,il=null;function oS(n){_x(n,0)}function Jc(n){var e=_o(n);if(L_(e))return n}function aS(n,e){if(n==="change")return e}var lx=!1;if(yr){var Pf;if(yr){var Lf="oninput"in document;if(!Lf){var V0=document.createElement("div");V0.setAttribute("oninput","return;"),Lf=typeof V0.oninput=="function"}Pf=Lf}else Pf=!1;lx=Pf&&(!document.documentMode||9<document.documentMode)}function W0(){Ba&&(Ba.detachEvent("onpropertychange",ux),il=Ba=null)}function ux(n){if(n.propertyName==="value"&&Jc(il)){var e=[];ax(e,il,n,Yp(n)),G_(oS,e)}}function lS(n,e,t){n==="focusin"?(W0(),Ba=e,il=t,Ba.attachEvent("onpropertychange",ux)):n==="focusout"&&W0()}function uS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Jc(il)}function cS(n,e){if(n==="click")return Jc(e)}function fS(n,e){if(n==="input"||n==="change")return Jc(e)}function hS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Oi=typeof Object.is=="function"?Object.is:hS;function rl(n,e){if(Oi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Wh.call(e,r)||!Oi(n[r],e[r]))return!1}return!0}function X0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Y0(n,e){var t=X0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=X0(t)}}function cx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?cx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function fx(){for(var n=window,e=fc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=fc(n.document)}return e}function tm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function dS(n){var e=fx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&cx(t.ownerDocument.documentElement,t)){if(i!==null&&tm(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Y0(t,s);var o=Y0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var pS=yr&&"documentMode"in document&&11>=document.documentMode,go=null,ud=null,Ha=null,cd=!1;function q0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;cd||go==null||go!==fc(i)||(i=go,"selectionStart"in i&&tm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ha&&rl(Ha,i)||(Ha=i,i=_c(ud,"onSelect"),0<i.length&&(e=new Qp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=go)))}function Wl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var vo={animationend:Wl("Animation","AnimationEnd"),animationiteration:Wl("Animation","AnimationIteration"),animationstart:Wl("Animation","AnimationStart"),transitionend:Wl("Transition","TransitionEnd")},Nf={},hx={};yr&&(hx=document.createElement("div").style,"AnimationEvent"in window||(delete vo.animationend.animation,delete vo.animationiteration.animation,delete vo.animationstart.animation),"TransitionEvent"in window||delete vo.transitionend.transition);function Qc(n){if(Nf[n])return Nf[n];if(!vo[n])return n;var e=vo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in hx)return Nf[n]=e[t];return n}var dx=Qc("animationend"),px=Qc("animationiteration"),mx=Qc("animationstart"),gx=Qc("transitionend"),vx=new Map,$0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function os(n,e){vx.set(n,e),Gs(e,[n])}for(var If=0;If<$0.length;If++){var Df=$0[If],mS=Df.toLowerCase(),gS=Df[0].toUpperCase()+Df.slice(1);os(mS,"on"+gS)}os(dx,"onAnimationEnd");os(px,"onAnimationIteration");os(mx,"onAnimationStart");os("dblclick","onDoubleClick");os("focusin","onFocus");os("focusout","onBlur");os(gx,"onTransitionEnd");Do("onMouseEnter",["mouseout","mouseover"]);Do("onMouseLeave",["mouseout","mouseover"]);Do("onPointerEnter",["pointerout","pointerover"]);Do("onPointerLeave",["pointerout","pointerover"]);Gs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Gs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Gs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Gs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Gs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Gs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ca));function K0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,mM(i,e,void 0,n),n.currentTarget=null}function _x(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;K0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;K0(r,a,u),s=l}}}if(dc)throw n=sd,dc=!1,sd=null,n}function Nt(n,e){var t=e[md];t===void 0&&(t=e[md]=new Set);var i=n+"__bubble";t.has(i)||(xx(e,n,2,!1),t.add(i))}function Uf(n,e,t){var i=0;e&&(i|=4),xx(t,n,i,e)}var Xl="_reactListening"+Math.random().toString(36).slice(2);function sl(n){if(!n[Xl]){n[Xl]=!0,A_.forEach(function(t){t!=="selectionchange"&&(vS.has(t)||Uf(t,!1,n),Uf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Xl]||(e[Xl]=!0,Uf("selectionchange",!1,e))}}function xx(n,e,t,i){switch(nx(e)){case 1:var r=LM;break;case 4:r=NM;break;default:r=Zp}t=r.bind(null,e,t,n),r=void 0,!rd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Ff(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ts(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}G_(function(){var u=s,c=Yp(t),h=[];e:{var f=vx.get(n);if(f!==void 0){var p=Qp,m=n;switch(n){case"keypress":if(qu(t)===0)break e;case"keydown":case"keyup":p=qM;break;case"focusin":m="focus",p=Rf;break;case"focusout":m="blur",p=Rf;break;case"beforeblur":case"afterblur":p=Rf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=O0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=UM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=ZM;break;case dx:case px:case mx:p=zM;break;case gx:p=QM;break;case"scroll":p=IM;break;case"wheel":p=eS;break;case"copy":case"cut":case"paste":p=BM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=k0}var M=(e&4)!==0,_=!M&&n==="scroll",d=M?f!==null?f+"Capture":null:f;M=[];for(var g=u,x;g!==null;){x=g;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,d!==null&&(y=ja(g,d),y!=null&&M.push(ol(g,y,x)))),_)break;g=g.return}0<M.length&&(f=new p(f,m,null,t,c),h.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==nd&&(m=t.relatedTarget||t.fromElement)&&(Ts(m)||m[Mr]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?Ts(m):null,m!==null&&(_=Vs(m),m!==_||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(M=O0,y="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(M=k0,y="onPointerLeave",d="onPointerEnter",g="pointer"),_=p==null?f:_o(p),x=m==null?f:_o(m),f=new M(y,g+"leave",p,t,c),f.target=_,f.relatedTarget=x,y=null,Ts(c)===u&&(M=new M(d,g+"enter",m,t,c),M.target=x,M.relatedTarget=_,y=M),_=y,p&&m)t:{for(M=p,d=m,g=0,x=M;x;x=Ys(x))g++;for(x=0,y=d;y;y=Ys(y))x++;for(;0<g-x;)M=Ys(M),g--;for(;0<x-g;)d=Ys(d),x--;for(;g--;){if(M===d||d!==null&&M===d.alternate)break t;M=Ys(M),d=Ys(d)}M=null}else M=null;p!==null&&Z0(h,f,p,M,!1),m!==null&&_!==null&&Z0(h,_,m,M,!0)}}e:{if(f=u?_o(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var T=aS;else if(G0(f))if(lx)T=fS;else{T=uS;var w=lS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(T=cS);if(T&&(T=T(n,u))){ax(h,T,t,c);break e}w&&w(n,f,u),n==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&Jh(f,"number",f.value)}switch(w=u?_o(u):window,n){case"focusin":(G0(w)||w.contentEditable==="true")&&(go=w,ud=u,Ha=null);break;case"focusout":Ha=ud=go=null;break;case"mousedown":cd=!0;break;case"contextmenu":case"mouseup":case"dragend":cd=!1,q0(h,t,c);break;case"selectionchange":if(pS)break;case"keydown":case"keyup":q0(h,t,c)}var v;if(em)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else mo?sx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(rx&&t.locale!=="ko"&&(mo||S!=="onCompositionStart"?S==="onCompositionEnd"&&mo&&(v=ix()):(Gr=c,Jp="value"in Gr?Gr.value:Gr.textContent,mo=!0)),w=_c(u,S),0<w.length&&(S=new z0(S,n,null,t,c),h.push({event:S,listeners:w}),v?S.data=v:(v=ox(t),v!==null&&(S.data=v)))),(v=nS?iS(n,t):rS(n,t))&&(u=_c(u,"onBeforeInput"),0<u.length&&(c=new z0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=v))}_x(h,e)})}function ol(n,e,t){return{instance:n,listener:e,currentTarget:t}}function _c(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ja(n,t),s!=null&&i.unshift(ol(n,s,r)),s=ja(n,e),s!=null&&i.push(ol(n,s,r))),n=n.return}return i}function Ys(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Z0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=ja(t,s),l!=null&&o.unshift(ol(t,l,a))):r||(l=ja(t,s),l!=null&&o.push(ol(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var _S=/\r\n?/g,xS=/\u0000|\uFFFD/g;function J0(n){return(typeof n=="string"?n:""+n).replace(_S,`
`).replace(xS,"")}function Yl(n,e,t){if(e=J0(e),J0(n)!==e&&t)throw Error(Me(425))}function xc(){}var fd=null,hd=null;function dd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var pd=typeof setTimeout=="function"?setTimeout:void 0,yS=typeof clearTimeout=="function"?clearTimeout:void 0,Q0=typeof Promise=="function"?Promise:void 0,MS=typeof queueMicrotask=="function"?queueMicrotask:typeof Q0<"u"?function(n){return Q0.resolve(null).then(n).catch(SS)}:pd;function SS(n){setTimeout(function(){throw n})}function Of(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),nl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);nl(e)}function Kr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function j0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Jo=Math.random().toString(36).slice(2),Yi="__reactFiber$"+Jo,al="__reactProps$"+Jo,Mr="__reactContainer$"+Jo,md="__reactEvents$"+Jo,wS="__reactListeners$"+Jo,ES="__reactHandles$"+Jo;function Ts(n){var e=n[Yi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Mr]||t[Yi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=j0(n);n!==null;){if(t=n[Yi])return t;n=j0(n)}return e}n=t,t=n.parentNode}return null}function Pl(n){return n=n[Yi]||n[Mr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function _o(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Me(33))}function jc(n){return n[al]||null}var gd=[],xo=-1;function as(n){return{current:n}}function It(n){0>xo||(n.current=gd[xo],gd[xo]=null,xo--)}function Lt(n,e){xo++,gd[xo]=n.current,n.current=e}var ts={},bn=as(ts),Xn=as(!1),Ns=ts;function Uo(n,e){var t=n.type.contextTypes;if(!t)return ts;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Yn(n){return n=n.childContextTypes,n!=null}function yc(){It(Xn),It(bn)}function eg(n,e,t){if(bn.current!==ts)throw Error(Me(168));Lt(bn,e),Lt(Xn,t)}function yx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,lM(n)||"Unknown",r));return Bt({},t,i)}function Mc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ts,Ns=bn.current,Lt(bn,n),Lt(Xn,Xn.current),!0}function tg(n,e,t){var i=n.stateNode;if(!i)throw Error(Me(169));t?(n=yx(n,e,Ns),i.__reactInternalMemoizedMergedChildContext=n,It(Xn),It(bn),Lt(bn,n)):It(Xn),Lt(Xn,t)}var dr=null,ef=!1,zf=!1;function Mx(n){dr===null?dr=[n]:dr.push(n)}function TS(n){ef=!0,Mx(n)}function ls(){if(!zf&&dr!==null){zf=!0;var n=0,e=wt;try{var t=dr;for(wt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}dr=null,ef=!1}catch(r){throw dr!==null&&(dr=dr.slice(n+1)),Y_(qp,ls),r}finally{wt=e,zf=!1}}return null}var yo=[],Mo=0,Sc=null,wc=0,hi=[],di=0,Is=null,pr=1,mr="";function Ss(n,e){yo[Mo++]=wc,yo[Mo++]=Sc,Sc=n,wc=e}function Sx(n,e,t){hi[di++]=pr,hi[di++]=mr,hi[di++]=Is,Is=n;var i=pr;n=mr;var r=32-Ui(i)-1;i&=~(1<<r),t+=1;var s=32-Ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,pr=1<<32-Ui(e)+r|t<<r|i,mr=s+n}else pr=1<<s|t<<r|i,mr=n}function nm(n){n.return!==null&&(Ss(n,1),Sx(n,1,0))}function im(n){for(;n===Sc;)Sc=yo[--Mo],yo[Mo]=null,wc=yo[--Mo],yo[Mo]=null;for(;n===Is;)Is=hi[--di],hi[di]=null,mr=hi[--di],hi[di]=null,pr=hi[--di],hi[di]=null}var si=null,ni=null,Dt=!1,Pi=null;function wx(n,e){var t=mi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function ng(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,si=n,ni=Kr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,si=n,ni=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Is!==null?{id:pr,overflow:mr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=mi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,si=n,ni=null,!0):!1;default:return!1}}function vd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function _d(n){if(Dt){var e=ni;if(e){var t=e;if(!ng(n,e)){if(vd(n))throw Error(Me(418));e=Kr(t.nextSibling);var i=si;e&&ng(n,e)?wx(i,t):(n.flags=n.flags&-4097|2,Dt=!1,si=n)}}else{if(vd(n))throw Error(Me(418));n.flags=n.flags&-4097|2,Dt=!1,si=n}}}function ig(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;si=n}function ql(n){if(n!==si)return!1;if(!Dt)return ig(n),Dt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!dd(n.type,n.memoizedProps)),e&&(e=ni)){if(vd(n))throw Ex(),Error(Me(418));for(;e;)wx(n,e),e=Kr(e.nextSibling)}if(ig(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Me(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ni=Kr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ni=null}}else ni=si?Kr(n.stateNode.nextSibling):null;return!0}function Ex(){for(var n=ni;n;)n=Kr(n.nextSibling)}function Fo(){ni=si=null,Dt=!1}function rm(n){Pi===null?Pi=[n]:Pi.push(n)}var AS=Er.ReactCurrentBatchConfig;function aa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Me(309));var i=t.stateNode}if(!i)throw Error(Me(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Me(284));if(!t._owner)throw Error(Me(290,n))}return n}function $l(n,e){throw n=Object.prototype.toString.call(e),Error(Me(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function rg(n){var e=n._init;return e(n._payload)}function Tx(n){function e(d,g){if(n){var x=d.deletions;x===null?(d.deletions=[g],d.flags|=16):x.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=jr(d,g),d.index=0,d.sibling=null,d}function s(d,g,x){return d.index=x,n?(x=d.alternate,x!==null?(x=x.index,x<g?(d.flags|=2,g):x):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,g,x,y){return g===null||g.tag!==6?(g=Xf(x,d.mode,y),g.return=d,g):(g=r(g,x),g.return=d,g)}function l(d,g,x,y){var T=x.type;return T===po?c(d,g,x.props.children,y,x.key):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ir&&rg(T)===g.type)?(y=r(g,x.props),y.ref=aa(d,g,x),y.return=d,y):(y=ec(x.type,x.key,x.props,null,d.mode,y),y.ref=aa(d,g,x),y.return=d,y)}function u(d,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=Yf(x,d.mode,y),g.return=d,g):(g=r(g,x.children||[]),g.return=d,g)}function c(d,g,x,y,T){return g===null||g.tag!==7?(g=Rs(x,d.mode,y,T),g.return=d,g):(g=r(g,x),g.return=d,g)}function h(d,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Xf(""+g,d.mode,x),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ol:return x=ec(g.type,g.key,g.props,null,d.mode,x),x.ref=aa(d,null,g),x.return=d,x;case ho:return g=Yf(g,d.mode,x),g.return=d,g;case Ir:var y=g._init;return h(d,y(g._payload),x)}if(Aa(g)||na(g))return g=Rs(g,d.mode,x,null),g.return=d,g;$l(d,g)}return null}function f(d,g,x,y){var T=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return T!==null?null:a(d,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ol:return x.key===T?l(d,g,x,y):null;case ho:return x.key===T?u(d,g,x,y):null;case Ir:return T=x._init,f(d,g,T(x._payload),y)}if(Aa(x)||na(x))return T!==null?null:c(d,g,x,y,null);$l(d,x)}return null}function p(d,g,x,y,T){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(x)||null,a(g,d,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ol:return d=d.get(y.key===null?x:y.key)||null,l(g,d,y,T);case ho:return d=d.get(y.key===null?x:y.key)||null,u(g,d,y,T);case Ir:var w=y._init;return p(d,g,x,w(y._payload),T)}if(Aa(y)||na(y))return d=d.get(x)||null,c(g,d,y,T,null);$l(g,y)}return null}function m(d,g,x,y){for(var T=null,w=null,v=g,S=g=0,I=null;v!==null&&S<x.length;S++){v.index>S?(I=v,v=null):I=v.sibling;var b=f(d,v,x[S],y);if(b===null){v===null&&(v=I);break}n&&v&&b.alternate===null&&e(d,v),g=s(b,g,S),w===null?T=b:w.sibling=b,w=b,v=I}if(S===x.length)return t(d,v),Dt&&Ss(d,S),T;if(v===null){for(;S<x.length;S++)v=h(d,x[S],y),v!==null&&(g=s(v,g,S),w===null?T=v:w.sibling=v,w=v);return Dt&&Ss(d,S),T}for(v=i(d,v);S<x.length;S++)I=p(v,d,S,x[S],y),I!==null&&(n&&I.alternate!==null&&v.delete(I.key===null?S:I.key),g=s(I,g,S),w===null?T=I:w.sibling=I,w=I);return n&&v.forEach(function(L){return e(d,L)}),Dt&&Ss(d,S),T}function M(d,g,x,y){var T=na(x);if(typeof T!="function")throw Error(Me(150));if(x=T.call(x),x==null)throw Error(Me(151));for(var w=T=null,v=g,S=g=0,I=null,b=x.next();v!==null&&!b.done;S++,b=x.next()){v.index>S?(I=v,v=null):I=v.sibling;var L=f(d,v,b.value,y);if(L===null){v===null&&(v=I);break}n&&v&&L.alternate===null&&e(d,v),g=s(L,g,S),w===null?T=L:w.sibling=L,w=L,v=I}if(b.done)return t(d,v),Dt&&Ss(d,S),T;if(v===null){for(;!b.done;S++,b=x.next())b=h(d,b.value,y),b!==null&&(g=s(b,g,S),w===null?T=b:w.sibling=b,w=b);return Dt&&Ss(d,S),T}for(v=i(d,v);!b.done;S++,b=x.next())b=p(v,d,S,b.value,y),b!==null&&(n&&b.alternate!==null&&v.delete(b.key===null?S:b.key),g=s(b,g,S),w===null?T=b:w.sibling=b,w=b);return n&&v.forEach(function(F){return e(d,F)}),Dt&&Ss(d,S),T}function _(d,g,x,y){if(typeof x=="object"&&x!==null&&x.type===po&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Ol:e:{for(var T=x.key,w=g;w!==null;){if(w.key===T){if(T=x.type,T===po){if(w.tag===7){t(d,w.sibling),g=r(w,x.props.children),g.return=d,d=g;break e}}else if(w.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ir&&rg(T)===w.type){t(d,w.sibling),g=r(w,x.props),g.ref=aa(d,w,x),g.return=d,d=g;break e}t(d,w);break}else e(d,w);w=w.sibling}x.type===po?(g=Rs(x.props.children,d.mode,y,x.key),g.return=d,d=g):(y=ec(x.type,x.key,x.props,null,d.mode,y),y.ref=aa(d,g,x),y.return=d,d=y)}return o(d);case ho:e:{for(w=x.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(d,g.sibling),g=r(g,x.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=Yf(x,d.mode,y),g.return=d,d=g}return o(d);case Ir:return w=x._init,_(d,g,w(x._payload),y)}if(Aa(x))return m(d,g,x,y);if(na(x))return M(d,g,x,y);$l(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,x),g.return=d,d=g):(t(d,g),g=Xf(x,d.mode,y),g.return=d,d=g),o(d)):t(d,g)}return _}var Oo=Tx(!0),Ax=Tx(!1),Ec=as(null),Tc=null,So=null,sm=null;function om(){sm=So=Tc=null}function am(n){var e=Ec.current;It(Ec),n._currentValue=e}function xd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Lo(n,e){Tc=n,sm=So=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Vn=!0),n.firstContext=null)}function vi(n){var e=n._currentValue;if(sm!==n)if(n={context:n,memoizedValue:e,next:null},So===null){if(Tc===null)throw Error(Me(308));So=n,Tc.dependencies={lanes:0,firstContext:n}}else So=So.next=n;return e}var As=null;function lm(n){As===null?As=[n]:As.push(n)}function bx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,lm(e)):(t.next=r.next,r.next=t),e.interleaved=t,Sr(n,i)}function Sr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Dr=!1;function um(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Cx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function vr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Zr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,_t&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Sr(n,t)}return r=i.interleaved,r===null?(e.next=e,lm(i)):(e.next=r.next,r.next=e),i.interleaved=e,Sr(n,t)}function $u(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,$p(n,t)}}function sg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Ac(n,e,t,i){var r=n.updateQueue;Dr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,M=a;switch(f=e,p=t,M.tag){case 1:if(m=M.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=Bt({},h,f);break e;case 2:Dr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Us|=o,n.lanes=o,n.memoizedState=h}}function og(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var Ll={},Ji=as(Ll),ll=as(Ll),ul=as(Ll);function bs(n){if(n===Ll)throw Error(Me(174));return n}function cm(n,e){switch(Lt(ul,e),Lt(ll,n),Lt(Ji,Ll),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:jh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=jh(e,n)}It(Ji),Lt(Ji,e)}function zo(){It(Ji),It(ll),It(ul)}function Rx(n){bs(ul.current);var e=bs(Ji.current),t=jh(e,n.type);e!==t&&(Lt(ll,n),Lt(Ji,t))}function fm(n){ll.current===n&&(It(Ji),It(ll))}var Ft=as(0);function bc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var kf=[];function hm(){for(var n=0;n<kf.length;n++)kf[n]._workInProgressVersionPrimary=null;kf.length=0}var Ku=Er.ReactCurrentDispatcher,Bf=Er.ReactCurrentBatchConfig,Ds=0,kt=null,Qt=null,on=null,Cc=!1,Ga=!1,cl=0,bS=0;function xn(){throw Error(Me(321))}function dm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Oi(n[t],e[t]))return!1;return!0}function pm(n,e,t,i,r,s){if(Ds=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ku.current=n===null||n.memoizedState===null?LS:NS,n=t(i,r),Ga){s=0;do{if(Ga=!1,cl=0,25<=s)throw Error(Me(301));s+=1,on=Qt=null,e.updateQueue=null,Ku.current=IS,n=t(i,r)}while(Ga)}if(Ku.current=Rc,e=Qt!==null&&Qt.next!==null,Ds=0,on=Qt=kt=null,Cc=!1,e)throw Error(Me(300));return n}function mm(){var n=cl!==0;return cl=0,n}function Wi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?kt.memoizedState=on=n:on=on.next=n,on}function _i(){if(Qt===null){var n=kt.alternate;n=n!==null?n.memoizedState:null}else n=Qt.next;var e=on===null?kt.memoizedState:on.next;if(e!==null)on=e,Qt=n;else{if(n===null)throw Error(Me(310));Qt=n,n={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},on===null?kt.memoizedState=on=n:on=on.next=n}return on}function fl(n,e){return typeof e=="function"?e(n):e}function Hf(n){var e=_i(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=Qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Ds&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,kt.lanes|=c,Us|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Oi(i,e.memoizedState)||(Vn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,kt.lanes|=s,Us|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Gf(n){var e=_i(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Oi(s,e.memoizedState)||(Vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Px(){}function Lx(n,e){var t=kt,i=_i(),r=e(),s=!Oi(i.memoizedState,r);if(s&&(i.memoizedState=r,Vn=!0),i=i.queue,gm(Dx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||on!==null&&on.memoizedState.tag&1){if(t.flags|=2048,hl(9,Ix.bind(null,t,i,r,e),void 0,null),ln===null)throw Error(Me(349));Ds&30||Nx(t,e,r)}return r}function Nx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Ix(n,e,t,i){e.value=t,e.getSnapshot=i,Ux(e)&&Fx(n)}function Dx(n,e,t){return t(function(){Ux(e)&&Fx(n)})}function Ux(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Oi(n,t)}catch{return!0}}function Fx(n){var e=Sr(n,1);e!==null&&Fi(e,n,1,-1)}function ag(n){var e=Wi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fl,lastRenderedState:n},e.queue=n,n=n.dispatch=PS.bind(null,kt,n),[e.memoizedState,n]}function hl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Ox(){return _i().memoizedState}function Zu(n,e,t,i){var r=Wi();kt.flags|=n,r.memoizedState=hl(1|e,t,void 0,i===void 0?null:i)}function tf(n,e,t,i){var r=_i();i=i===void 0?null:i;var s=void 0;if(Qt!==null){var o=Qt.memoizedState;if(s=o.destroy,i!==null&&dm(i,o.deps)){r.memoizedState=hl(e,t,s,i);return}}kt.flags|=n,r.memoizedState=hl(1|e,t,s,i)}function lg(n,e){return Zu(8390656,8,n,e)}function gm(n,e){return tf(2048,8,n,e)}function zx(n,e){return tf(4,2,n,e)}function kx(n,e){return tf(4,4,n,e)}function Bx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Hx(n,e,t){return t=t!=null?t.concat([n]):null,tf(4,4,Bx.bind(null,e,n),t)}function vm(){}function Gx(n,e){var t=_i();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&dm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Vx(n,e){var t=_i();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&dm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Wx(n,e,t){return Ds&21?(Oi(t,e)||(t=K_(),kt.lanes|=t,Us|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Vn=!0),n.memoizedState=t)}function CS(n,e){var t=wt;wt=t!==0&&4>t?t:4,n(!0);var i=Bf.transition;Bf.transition={};try{n(!1),e()}finally{wt=t,Bf.transition=i}}function Xx(){return _i().memoizedState}function RS(n,e,t){var i=Qr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Yx(n))qx(e,t);else if(t=bx(n,e,t,i),t!==null){var r=On();Fi(t,n,i,r),$x(t,e,i)}}function PS(n,e,t){var i=Qr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Yx(n))qx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Oi(a,o)){var l=e.interleaved;l===null?(r.next=r,lm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=bx(n,e,r,i),t!==null&&(r=On(),Fi(t,n,i,r),$x(t,e,i))}}function Yx(n){var e=n.alternate;return n===kt||e!==null&&e===kt}function qx(n,e){Ga=Cc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function $x(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,$p(n,t)}}var Rc={readContext:vi,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},LS={readContext:vi,useCallback:function(n,e){return Wi().memoizedState=[n,e===void 0?null:e],n},useContext:vi,useEffect:lg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Zu(4194308,4,Bx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Zu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Zu(4,2,n,e)},useMemo:function(n,e){var t=Wi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Wi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=RS.bind(null,kt,n),[i.memoizedState,n]},useRef:function(n){var e=Wi();return n={current:n},e.memoizedState=n},useState:ag,useDebugValue:vm,useDeferredValue:function(n){return Wi().memoizedState=n},useTransition:function(){var n=ag(!1),e=n[0];return n=CS.bind(null,n[1]),Wi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=kt,r=Wi();if(Dt){if(t===void 0)throw Error(Me(407));t=t()}else{if(t=e(),ln===null)throw Error(Me(349));Ds&30||Nx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,lg(Dx.bind(null,i,s,n),[n]),i.flags|=2048,hl(9,Ix.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Wi(),e=ln.identifierPrefix;if(Dt){var t=mr,i=pr;t=(i&~(1<<32-Ui(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=cl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=bS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},NS={readContext:vi,useCallback:Gx,useContext:vi,useEffect:gm,useImperativeHandle:Hx,useInsertionEffect:zx,useLayoutEffect:kx,useMemo:Vx,useReducer:Hf,useRef:Ox,useState:function(){return Hf(fl)},useDebugValue:vm,useDeferredValue:function(n){var e=_i();return Wx(e,Qt.memoizedState,n)},useTransition:function(){var n=Hf(fl)[0],e=_i().memoizedState;return[n,e]},useMutableSource:Px,useSyncExternalStore:Lx,useId:Xx,unstable_isNewReconciler:!1},IS={readContext:vi,useCallback:Gx,useContext:vi,useEffect:gm,useImperativeHandle:Hx,useInsertionEffect:zx,useLayoutEffect:kx,useMemo:Vx,useReducer:Gf,useRef:Ox,useState:function(){return Gf(fl)},useDebugValue:vm,useDeferredValue:function(n){var e=_i();return Qt===null?e.memoizedState=n:Wx(e,Qt.memoizedState,n)},useTransition:function(){var n=Gf(fl)[0],e=_i().memoizedState;return[n,e]},useMutableSource:Px,useSyncExternalStore:Lx,useId:Xx,unstable_isNewReconciler:!1};function bi(n,e){if(n&&n.defaultProps){e=Bt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function yd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Bt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var nf={isMounted:function(n){return(n=n._reactInternals)?Vs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=On(),r=Qr(n),s=vr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Zr(n,s,r),e!==null&&(Fi(e,n,r,i),$u(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=On(),r=Qr(n),s=vr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Zr(n,s,r),e!==null&&(Fi(e,n,r,i),$u(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=On(),i=Qr(n),r=vr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Zr(n,r,i),e!==null&&(Fi(e,n,i,t),$u(e,n,i))}};function ug(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!rl(t,i)||!rl(r,s):!0}function Kx(n,e,t){var i=!1,r=ts,s=e.contextType;return typeof s=="object"&&s!==null?s=vi(s):(r=Yn(e)?Ns:bn.current,i=e.contextTypes,s=(i=i!=null)?Uo(n,r):ts),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=nf,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function cg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&nf.enqueueReplaceState(e,e.state,null)}function Md(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},um(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=vi(s):(s=Yn(e)?Ns:bn.current,r.context=Uo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(yd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&nf.enqueueReplaceState(r,r.state,null),Ac(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function ko(n,e){try{var t="",i=e;do t+=aM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Vf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Sd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var DS=typeof WeakMap=="function"?WeakMap:Map;function Zx(n,e,t){t=vr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Lc||(Lc=!0,Nd=i),Sd(n,e)},t}function Jx(n,e,t){t=vr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Sd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Sd(n,e),typeof i!="function"&&(Jr===null?Jr=new Set([this]):Jr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function fg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new DS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=$S.bind(null,n,e,t),e.then(n,n))}function hg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function dg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=vr(-1,1),e.tag=2,Zr(t,e,1))),t.lanes|=1),n)}var US=Er.ReactCurrentOwner,Vn=!1;function Dn(n,e,t,i){e.child=n===null?Ax(e,null,t,i):Oo(e,n.child,t,i)}function pg(n,e,t,i,r){t=t.render;var s=e.ref;return Lo(e,r),i=pm(n,e,t,i,s,r),t=mm(),n!==null&&!Vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,wr(n,e,r)):(Dt&&t&&nm(e),e.flags|=1,Dn(n,e,i,r),e.child)}function mg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Tm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Qx(n,e,s,i,r)):(n=ec(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:rl,t(o,i)&&n.ref===e.ref)return wr(n,e,r)}return e.flags|=1,n=jr(s,i),n.ref=e.ref,n.return=e,e.child=n}function Qx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(rl(s,i)&&n.ref===e.ref)if(Vn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Vn=!0);else return e.lanes=n.lanes,wr(n,e,r)}return wd(n,e,t,i,r)}function jx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(Eo,Qn),Qn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Lt(Eo,Qn),Qn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Lt(Eo,Qn),Qn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Lt(Eo,Qn),Qn|=i;return Dn(n,e,r,t),e.child}function ey(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function wd(n,e,t,i,r){var s=Yn(t)?Ns:bn.current;return s=Uo(e,s),Lo(e,r),t=pm(n,e,t,i,s,r),i=mm(),n!==null&&!Vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,wr(n,e,r)):(Dt&&i&&nm(e),e.flags|=1,Dn(n,e,t,r),e.child)}function gg(n,e,t,i,r){if(Yn(t)){var s=!0;Mc(e)}else s=!1;if(Lo(e,r),e.stateNode===null)Ju(n,e),Kx(e,t,i),Md(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=vi(u):(u=Yn(t)?Ns:bn.current,u=Uo(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&cg(e,o,i,u),Dr=!1;var f=e.memoizedState;o.state=f,Ac(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Xn.current||Dr?(typeof c=="function"&&(yd(e,t,c,i),l=e.memoizedState),(a=Dr||ug(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Cx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:bi(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=vi(l):(l=Yn(t)?Ns:bn.current,l=Uo(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&cg(e,o,i,l),Dr=!1,f=e.memoizedState,o.state=f,Ac(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||Xn.current||Dr?(typeof p=="function"&&(yd(e,t,p,i),m=e.memoizedState),(u=Dr||ug(e,t,u,i,f,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Ed(n,e,t,i,s,r)}function Ed(n,e,t,i,r,s){ey(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&tg(e,t,!1),wr(n,e,s);i=e.stateNode,US.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Oo(e,n.child,null,s),e.child=Oo(e,null,a,s)):Dn(n,e,a,s),e.memoizedState=i.state,r&&tg(e,t,!0),e.child}function ty(n){var e=n.stateNode;e.pendingContext?eg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&eg(n,e.context,!1),cm(n,e.containerInfo)}function vg(n,e,t,i,r){return Fo(),rm(r),e.flags|=256,Dn(n,e,t,i),e.child}var Td={dehydrated:null,treeContext:null,retryLane:0};function Ad(n){return{baseLanes:n,cachePool:null,transitions:null}}function ny(n,e,t){var i=e.pendingProps,r=Ft.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Lt(Ft,r&1),n===null)return _d(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=of(o,i,0,null),n=Rs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Ad(t),e.memoizedState=Td,n):_m(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return FS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=jr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=jr(a,s):(s=Rs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Ad(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Td,i}return s=n.child,n=s.sibling,i=jr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function _m(n,e){return e=of({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Kl(n,e,t,i){return i!==null&&rm(i),Oo(e,n.child,null,t),n=_m(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function FS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Vf(Error(Me(422))),Kl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=of({mode:"visible",children:i.children},r,0,null),s=Rs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Oo(e,n.child,null,o),e.child.memoizedState=Ad(o),e.memoizedState=Td,s);if(!(e.mode&1))return Kl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Me(419)),i=Vf(s,i,void 0),Kl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Vn||a){if(i=ln,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Sr(n,r),Fi(i,n,r,-1))}return Em(),i=Vf(Error(Me(421))),Kl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=KS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ni=Kr(r.nextSibling),si=e,Dt=!0,Pi=null,n!==null&&(hi[di++]=pr,hi[di++]=mr,hi[di++]=Is,pr=n.id,mr=n.overflow,Is=e),e=_m(e,i.children),e.flags|=4096,e)}function _g(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),xd(n.return,e,t)}function Wf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function iy(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Dn(n,e,i.children,t),i=Ft.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&_g(n,t,e);else if(n.tag===19)_g(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Lt(Ft,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&bc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Wf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&bc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Wf(e,!0,t,null,s);break;case"together":Wf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ju(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function wr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Us|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Me(153));if(e.child!==null){for(n=e.child,t=jr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=jr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function OS(n,e,t){switch(e.tag){case 3:ty(e),Fo();break;case 5:Rx(e);break;case 1:Yn(e.type)&&Mc(e);break;case 4:cm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Lt(Ec,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(Ft,Ft.current&1),e.flags|=128,null):t&e.child.childLanes?ny(n,e,t):(Lt(Ft,Ft.current&1),n=wr(n,e,t),n!==null?n.sibling:null);Lt(Ft,Ft.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return iy(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Lt(Ft,Ft.current),i)break;return null;case 22:case 23:return e.lanes=0,jx(n,e,t)}return wr(n,e,t)}var ry,bd,sy,oy;ry=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};bd=function(){};sy=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,bs(Ji.current);var s=null;switch(t){case"input":r=Kh(n,r),i=Kh(n,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=Qh(n,r),i=Qh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=xc)}ed(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ja.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ja.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Nt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};oy=function(n,e,t,i){t!==i&&(e.flags|=4)};function la(n,e){if(!Dt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function yn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function zS(n,e,t){var i=e.pendingProps;switch(im(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Yn(e.type)&&yc(),yn(e),null;case 3:return i=e.stateNode,zo(),It(Xn),It(bn),hm(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(ql(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(Ud(Pi),Pi=null))),bd(n,e),yn(e),null;case 5:fm(e);var r=bs(ul.current);if(t=e.type,n!==null&&e.stateNode!=null)sy(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return yn(e),null}if(n=bs(Ji.current),ql(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Yi]=e,i[al]=s,n=(e.mode&1)!==0,t){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<Ca.length;r++)Nt(Ca[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":b0(i,s),Nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Nt("invalid",i);break;case"textarea":R0(i,s),Nt("invalid",i)}ed(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Yl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Yl(i.textContent,a,n),r=["children",""+a]):Ja.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Nt("scroll",i)}switch(t){case"input":zl(i),C0(i,s,!0);break;case"textarea":zl(i),P0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=xc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=D_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Yi]=e,n[al]=i,ry(n,e,!1,!1),e.stateNode=n;e:{switch(o=td(t,i),t){case"dialog":Nt("cancel",n),Nt("close",n),r=i;break;case"iframe":case"object":case"embed":Nt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ca.length;r++)Nt(Ca[r],n);r=i;break;case"source":Nt("error",n),r=i;break;case"img":case"image":case"link":Nt("error",n),Nt("load",n),r=i;break;case"details":Nt("toggle",n),r=i;break;case"input":b0(n,i),r=Kh(n,i),Nt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Nt("invalid",n);break;case"textarea":R0(n,i),r=Qh(n,i),Nt("invalid",n);break;default:r=i}ed(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?O_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&U_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Qa(n,l):typeof l=="number"&&Qa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ja.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Nt("scroll",n):l!=null&&Gp(n,s,l,o))}switch(t){case"input":zl(n),C0(n,i,!1);break;case"textarea":zl(n),P0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+es(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?bo(n,!!i.multiple,s,!1):i.defaultValue!=null&&bo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=xc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(n&&e.stateNode!=null)oy(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(t=bs(ul.current),bs(Ji.current),ql(e)){if(i=e.stateNode,t=e.memoizedProps,i[Yi]=e,(s=i.nodeValue!==t)&&(n=si,n!==null))switch(n.tag){case 3:Yl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Yl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Yi]=e,e.stateNode=i}return yn(e),null;case 13:if(It(Ft),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Dt&&ni!==null&&e.mode&1&&!(e.flags&128))Ex(),Fo(),e.flags|=98560,s=!1;else if(s=ql(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[Yi]=e}else Fo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),s=!1}else Pi!==null&&(Ud(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ft.current&1?jt===0&&(jt=3):Em())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return zo(),bd(n,e),n===null&&sl(e.stateNode.containerInfo),yn(e),null;case 10:return am(e.type._context),yn(e),null;case 17:return Yn(e.type)&&yc(),yn(e),null;case 19:if(It(Ft),s=e.memoizedState,s===null)return yn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)la(s,!1);else{if(jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=bc(n),o!==null){for(e.flags|=128,la(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Lt(Ft,Ft.current&1|2),e.child}n=n.sibling}s.tail!==null&&Wt()>Bo&&(e.flags|=128,i=!0,la(s,!1),e.lanes=4194304)}else{if(!i)if(n=bc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),la(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Dt)return yn(e),null}else 2*Wt()-s.renderingStartTime>Bo&&t!==1073741824&&(e.flags|=128,i=!0,la(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Wt(),e.sibling=null,t=Ft.current,Lt(Ft,i?t&1|2:t&1),e):(yn(e),null);case 22:case 23:return wm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Qn&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function kS(n,e){switch(im(e),e.tag){case 1:return Yn(e.type)&&yc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return zo(),It(Xn),It(bn),hm(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return fm(e),null;case 13:if(It(Ft),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));Fo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return It(Ft),null;case 4:return zo(),null;case 10:return am(e.type._context),null;case 22:case 23:return wm(),null;case 24:return null;default:return null}}var Zl=!1,wn=!1,BS=typeof WeakSet=="function"?WeakSet:Set,ze=null;function wo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ht(n,e,i)}else t.current=null}function Cd(n,e,t){try{t()}catch(i){Ht(n,e,i)}}var xg=!1;function HS(n,e){if(fd=gc,n=fx(),tm(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(hd={focusedElem:n,selectionRange:t},gc=!1,ze=e;ze!==null;)if(e=ze,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ze=n;else for(;ze!==null;){e=ze;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,_=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:bi(e.type,M),_);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(y){Ht(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,ze=n;break}ze=e.return}return m=xg,xg=!1,m}function Va(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Cd(e,t,s)}r=r.next}while(r!==i)}}function rf(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Rd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function ay(n){var e=n.alternate;e!==null&&(n.alternate=null,ay(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Yi],delete e[al],delete e[md],delete e[wS],delete e[ES])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ly(n){return n.tag===5||n.tag===3||n.tag===4}function yg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||ly(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Pd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=xc));else if(i!==4&&(n=n.child,n!==null))for(Pd(n,e,t),n=n.sibling;n!==null;)Pd(n,e,t),n=n.sibling}function Ld(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Ld(n,e,t),n=n.sibling;n!==null;)Ld(n,e,t),n=n.sibling}var cn=null,Ci=!1;function Ar(n,e,t){for(t=t.child;t!==null;)uy(n,e,t),t=t.sibling}function uy(n,e,t){if(Zi&&typeof Zi.onCommitFiberUnmount=="function")try{Zi.onCommitFiberUnmount(Kc,t)}catch{}switch(t.tag){case 5:wn||wo(t,e);case 6:var i=cn,r=Ci;cn=null,Ar(n,e,t),cn=i,Ci=r,cn!==null&&(Ci?(n=cn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):cn.removeChild(t.stateNode));break;case 18:cn!==null&&(Ci?(n=cn,t=t.stateNode,n.nodeType===8?Of(n.parentNode,t):n.nodeType===1&&Of(n,t),nl(n)):Of(cn,t.stateNode));break;case 4:i=cn,r=Ci,cn=t.stateNode.containerInfo,Ci=!0,Ar(n,e,t),cn=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!wn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Cd(t,e,o),r=r.next}while(r!==i)}Ar(n,e,t);break;case 1:if(!wn&&(wo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ht(t,e,a)}Ar(n,e,t);break;case 21:Ar(n,e,t);break;case 22:t.mode&1?(wn=(i=wn)||t.memoizedState!==null,Ar(n,e,t),wn=i):Ar(n,e,t);break;default:Ar(n,e,t)}}function Mg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new BS),e.forEach(function(i){var r=ZS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function wi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:cn=a.stateNode,Ci=!1;break e;case 3:cn=a.stateNode.containerInfo,Ci=!0;break e;case 4:cn=a.stateNode.containerInfo,Ci=!0;break e}a=a.return}if(cn===null)throw Error(Me(160));uy(s,o,r),cn=null,Ci=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ht(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)cy(e,n),e=e.sibling}function cy(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(wi(e,n),Bi(n),i&4){try{Va(3,n,n.return),rf(3,n)}catch(M){Ht(n,n.return,M)}try{Va(5,n,n.return)}catch(M){Ht(n,n.return,M)}}break;case 1:wi(e,n),Bi(n),i&512&&t!==null&&wo(t,t.return);break;case 5:if(wi(e,n),Bi(n),i&512&&t!==null&&wo(t,t.return),n.flags&32){var r=n.stateNode;try{Qa(r,"")}catch(M){Ht(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&N_(r,s),td(a,o);var u=td(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?O_(r,h):c==="dangerouslySetInnerHTML"?U_(r,h):c==="children"?Qa(r,h):Gp(r,c,h,u)}switch(a){case"input":Zh(r,s);break;case"textarea":I_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?bo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?bo(r,!!s.multiple,s.defaultValue,!0):bo(r,!!s.multiple,s.multiple?[]:"",!1))}r[al]=s}catch(M){Ht(n,n.return,M)}}break;case 6:if(wi(e,n),Bi(n),i&4){if(n.stateNode===null)throw Error(Me(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Ht(n,n.return,M)}}break;case 3:if(wi(e,n),Bi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{nl(e.containerInfo)}catch(M){Ht(n,n.return,M)}break;case 4:wi(e,n),Bi(n);break;case 13:wi(e,n),Bi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Mm=Wt())),i&4&&Mg(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(wn=(u=wn)||c,wi(e,n),wn=u):wi(e,n),Bi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(ze=n,c=n.child;c!==null;){for(h=ze=c;ze!==null;){switch(f=ze,p=f.child,f.tag){case 0:case 11:case 14:case 15:Va(4,f,f.return);break;case 1:wo(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){Ht(i,t,M)}}break;case 5:wo(f,f.return);break;case 22:if(f.memoizedState!==null){wg(h);continue}}p!==null?(p.return=f,ze=p):wg(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=F_("display",o))}catch(M){Ht(n,n.return,M)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(M){Ht(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:wi(e,n),Bi(n),i&4&&Mg(n);break;case 21:break;default:wi(e,n),Bi(n)}}function Bi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(ly(t)){var i=t;break e}t=t.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Qa(r,""),i.flags&=-33);var s=yg(n);Ld(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=yg(n);Pd(n,a,o);break;default:throw Error(Me(161))}}catch(l){Ht(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function GS(n,e,t){ze=n,fy(n)}function fy(n,e,t){for(var i=(n.mode&1)!==0;ze!==null;){var r=ze,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Zl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||wn;a=Zl;var u=wn;if(Zl=o,(wn=l)&&!u)for(ze=r;ze!==null;)o=ze,l=o.child,o.tag===22&&o.memoizedState!==null?Eg(r):l!==null?(l.return=o,ze=l):Eg(r);for(;s!==null;)ze=s,fy(s),s=s.sibling;ze=r,Zl=a,wn=u}Sg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ze=s):Sg(n)}}function Sg(n){for(;ze!==null;){var e=ze;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:wn||rf(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!wn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:bi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&og(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}og(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&nl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}wn||e.flags&512&&Rd(e)}catch(f){Ht(e,e.return,f)}}if(e===n){ze=null;break}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function wg(n){for(;ze!==null;){var e=ze;if(e===n){ze=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ze=t;break}ze=e.return}}function Eg(n){for(;ze!==null;){var e=ze;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{rf(4,e)}catch(l){Ht(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ht(e,r,l)}}var s=e.return;try{Rd(e)}catch(l){Ht(e,s,l)}break;case 5:var o=e.return;try{Rd(e)}catch(l){Ht(e,o,l)}}}catch(l){Ht(e,e.return,l)}if(e===n){ze=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ze=a;break}ze=e.return}}var VS=Math.ceil,Pc=Er.ReactCurrentDispatcher,xm=Er.ReactCurrentOwner,gi=Er.ReactCurrentBatchConfig,_t=0,ln=null,Zt=null,dn=0,Qn=0,Eo=as(0),jt=0,dl=null,Us=0,sf=0,ym=0,Wa=null,Gn=null,Mm=0,Bo=1/0,fr=null,Lc=!1,Nd=null,Jr=null,Jl=!1,Vr=null,Nc=0,Xa=0,Id=null,Qu=-1,ju=0;function On(){return _t&6?Wt():Qu!==-1?Qu:Qu=Wt()}function Qr(n){return n.mode&1?_t&2&&dn!==0?dn&-dn:AS.transition!==null?(ju===0&&(ju=K_()),ju):(n=wt,n!==0||(n=window.event,n=n===void 0?16:nx(n.type)),n):1}function Fi(n,e,t,i){if(50<Xa)throw Xa=0,Id=null,Error(Me(185));Cl(n,t,i),(!(_t&2)||n!==ln)&&(n===ln&&(!(_t&2)&&(sf|=t),jt===4&&kr(n,dn)),qn(n,i),t===1&&_t===0&&!(e.mode&1)&&(Bo=Wt()+500,ef&&ls()))}function qn(n,e){var t=n.callbackNode;AM(n,e);var i=mc(n,n===ln?dn:0);if(i===0)t!==null&&I0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&I0(t),e===1)n.tag===0?TS(Tg.bind(null,n)):Mx(Tg.bind(null,n)),MS(function(){!(_t&6)&&ls()}),t=null;else{switch(Z_(i)){case 1:t=qp;break;case 4:t=q_;break;case 16:t=pc;break;case 536870912:t=$_;break;default:t=pc}t=xy(t,hy.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function hy(n,e){if(Qu=-1,ju=0,_t&6)throw Error(Me(327));var t=n.callbackNode;if(No()&&n.callbackNode!==t)return null;var i=mc(n,n===ln?dn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Ic(n,i);else{e=i;var r=_t;_t|=2;var s=py();(ln!==n||dn!==e)&&(fr=null,Bo=Wt()+500,Cs(n,e));do try{YS();break}catch(a){dy(n,a)}while(!0);om(),Pc.current=s,_t=r,Zt!==null?e=0:(ln=null,dn=0,e=jt)}if(e!==0){if(e===2&&(r=od(n),r!==0&&(i=r,e=Dd(n,r))),e===1)throw t=dl,Cs(n,0),kr(n,i),qn(n,Wt()),t;if(e===6)kr(n,i);else{if(r=n.current.alternate,!(i&30)&&!WS(r)&&(e=Ic(n,i),e===2&&(s=od(n),s!==0&&(i=s,e=Dd(n,s))),e===1))throw t=dl,Cs(n,0),kr(n,i),qn(n,Wt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:ws(n,Gn,fr);break;case 3:if(kr(n,i),(i&130023424)===i&&(e=Mm+500-Wt(),10<e)){if(mc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){On(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=pd(ws.bind(null,n,Gn,fr),e);break}ws(n,Gn,fr);break;case 4:if(kr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Wt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*VS(i/1960))-i,10<i){n.timeoutHandle=pd(ws.bind(null,n,Gn,fr),i);break}ws(n,Gn,fr);break;case 5:ws(n,Gn,fr);break;default:throw Error(Me(329))}}}return qn(n,Wt()),n.callbackNode===t?hy.bind(null,n):null}function Dd(n,e){var t=Wa;return n.current.memoizedState.isDehydrated&&(Cs(n,e).flags|=256),n=Ic(n,e),n!==2&&(e=Gn,Gn=t,e!==null&&Ud(e)),n}function Ud(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function WS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Oi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function kr(n,e){for(e&=~ym,e&=~sf,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ui(e),i=1<<t;n[t]=-1,e&=~i}}function Tg(n){if(_t&6)throw Error(Me(327));No();var e=mc(n,0);if(!(e&1))return qn(n,Wt()),null;var t=Ic(n,e);if(n.tag!==0&&t===2){var i=od(n);i!==0&&(e=i,t=Dd(n,i))}if(t===1)throw t=dl,Cs(n,0),kr(n,e),qn(n,Wt()),t;if(t===6)throw Error(Me(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ws(n,Gn,fr),qn(n,Wt()),null}function Sm(n,e){var t=_t;_t|=1;try{return n(e)}finally{_t=t,_t===0&&(Bo=Wt()+500,ef&&ls())}}function Fs(n){Vr!==null&&Vr.tag===0&&!(_t&6)&&No();var e=_t;_t|=1;var t=gi.transition,i=wt;try{if(gi.transition=null,wt=1,n)return n()}finally{wt=i,gi.transition=t,_t=e,!(_t&6)&&ls()}}function wm(){Qn=Eo.current,It(Eo)}function Cs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,yS(t)),Zt!==null)for(t=Zt.return;t!==null;){var i=t;switch(im(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&yc();break;case 3:zo(),It(Xn),It(bn),hm();break;case 5:fm(i);break;case 4:zo();break;case 13:It(Ft);break;case 19:It(Ft);break;case 10:am(i.type._context);break;case 22:case 23:wm()}t=t.return}if(ln=n,Zt=n=jr(n.current,null),dn=Qn=e,jt=0,dl=null,ym=sf=Us=0,Gn=Wa=null,As!==null){for(e=0;e<As.length;e++)if(t=As[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}As=null}return n}function dy(n,e){do{var t=Zt;try{if(om(),Ku.current=Rc,Cc){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Cc=!1}if(Ds=0,on=Qt=kt=null,Ga=!1,cl=0,xm.current=null,t===null||t.return===null){jt=1,dl=e,Zt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=dn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=hg(o);if(p!==null){p.flags&=-257,dg(p,o,a,s,e),p.mode&1&&fg(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){fg(s,u,e),Em();break e}l=Error(Me(426))}}else if(Dt&&a.mode&1){var _=hg(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),dg(_,o,a,s,e),rm(ko(l,a));break e}}s=l=ko(l,a),jt!==4&&(jt=2),Wa===null?Wa=[s]:Wa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Zx(s,l,e);sg(s,d);break e;case 1:a=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Jr===null||!Jr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=Jx(s,a,e);sg(s,y);break e}}s=s.return}while(s!==null)}gy(t)}catch(T){e=T,Zt===t&&t!==null&&(Zt=t=t.return);continue}break}while(!0)}function py(){var n=Pc.current;return Pc.current=Rc,n===null?Rc:n}function Em(){(jt===0||jt===3||jt===2)&&(jt=4),ln===null||!(Us&268435455)&&!(sf&268435455)||kr(ln,dn)}function Ic(n,e){var t=_t;_t|=2;var i=py();(ln!==n||dn!==e)&&(fr=null,Cs(n,e));do try{XS();break}catch(r){dy(n,r)}while(!0);if(om(),_t=t,Pc.current=i,Zt!==null)throw Error(Me(261));return ln=null,dn=0,jt}function XS(){for(;Zt!==null;)my(Zt)}function YS(){for(;Zt!==null&&!vM();)my(Zt)}function my(n){var e=_y(n.alternate,n,Qn);n.memoizedProps=n.pendingProps,e===null?gy(n):Zt=e,xm.current=null}function gy(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=kS(t,e),t!==null){t.flags&=32767,Zt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{jt=6,Zt=null;return}}else if(t=zS(t,e,Qn),t!==null){Zt=t;return}if(e=e.sibling,e!==null){Zt=e;return}Zt=e=n}while(e!==null);jt===0&&(jt=5)}function ws(n,e,t){var i=wt,r=gi.transition;try{gi.transition=null,wt=1,qS(n,e,t,i)}finally{gi.transition=r,wt=i}return null}function qS(n,e,t,i){do No();while(Vr!==null);if(_t&6)throw Error(Me(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Me(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(bM(n,s),n===ln&&(Zt=ln=null,dn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Jl||(Jl=!0,xy(pc,function(){return No(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=gi.transition,gi.transition=null;var o=wt;wt=1;var a=_t;_t|=4,xm.current=null,HS(n,t),cy(t,n),dS(hd),gc=!!fd,hd=fd=null,n.current=t,GS(t),_M(),_t=a,wt=o,gi.transition=s}else n.current=t;if(Jl&&(Jl=!1,Vr=n,Nc=r),s=n.pendingLanes,s===0&&(Jr=null),MM(t.stateNode),qn(n,Wt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Lc)throw Lc=!1,n=Nd,Nd=null,n;return Nc&1&&n.tag!==0&&No(),s=n.pendingLanes,s&1?n===Id?Xa++:(Xa=0,Id=n):Xa=0,ls(),null}function No(){if(Vr!==null){var n=Z_(Nc),e=gi.transition,t=wt;try{if(gi.transition=null,wt=16>n?16:n,Vr===null)var i=!1;else{if(n=Vr,Vr=null,Nc=0,_t&6)throw Error(Me(331));var r=_t;for(_t|=4,ze=n.current;ze!==null;){var s=ze,o=s.child;if(ze.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(ze=u;ze!==null;){var c=ze;switch(c.tag){case 0:case 11:case 15:Va(8,c,s)}var h=c.child;if(h!==null)h.return=c,ze=h;else for(;ze!==null;){c=ze;var f=c.sibling,p=c.return;if(ay(c),c===u){ze=null;break}if(f!==null){f.return=p,ze=f;break}ze=p}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var _=M.sibling;M.sibling=null,M=_}while(M!==null)}}ze=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ze=o;else e:for(;ze!==null;){if(s=ze,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Va(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ze=d;break e}ze=s.return}}var g=n.current;for(ze=g;ze!==null;){o=ze;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,ze=x;else e:for(o=g;ze!==null;){if(a=ze,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:rf(9,a)}}catch(T){Ht(a,a.return,T)}if(a===o){ze=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,ze=y;break e}ze=a.return}}if(_t=r,ls(),Zi&&typeof Zi.onPostCommitFiberRoot=="function")try{Zi.onPostCommitFiberRoot(Kc,n)}catch{}i=!0}return i}finally{wt=t,gi.transition=e}}return!1}function Ag(n,e,t){e=ko(t,e),e=Zx(n,e,1),n=Zr(n,e,1),e=On(),n!==null&&(Cl(n,1,e),qn(n,e))}function Ht(n,e,t){if(n.tag===3)Ag(n,n,t);else for(;e!==null;){if(e.tag===3){Ag(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Jr===null||!Jr.has(i))){n=ko(t,n),n=Jx(e,n,1),e=Zr(e,n,1),n=On(),e!==null&&(Cl(e,1,n),qn(e,n));break}}e=e.return}}function $S(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=On(),n.pingedLanes|=n.suspendedLanes&t,ln===n&&(dn&t)===t&&(jt===4||jt===3&&(dn&130023424)===dn&&500>Wt()-Mm?Cs(n,0):ym|=t),qn(n,e)}function vy(n,e){e===0&&(n.mode&1?(e=Hl,Hl<<=1,!(Hl&130023424)&&(Hl=4194304)):e=1);var t=On();n=Sr(n,e),n!==null&&(Cl(n,e,t),qn(n,t))}function KS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),vy(n,t)}function ZS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),vy(n,t)}var _y;_y=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Xn.current)Vn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Vn=!1,OS(n,e,t);Vn=!!(n.flags&131072)}else Vn=!1,Dt&&e.flags&1048576&&Sx(e,wc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ju(n,e),n=e.pendingProps;var r=Uo(e,bn.current);Lo(e,t),r=pm(null,e,i,n,r,t);var s=mm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Yn(i)?(s=!0,Mc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,um(e),r.updater=nf,e.stateNode=r,r._reactInternals=e,Md(e,i,n,t),e=Ed(null,e,i,!0,s,t)):(e.tag=0,Dt&&s&&nm(e),Dn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Ju(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=QS(i),n=bi(i,n),r){case 0:e=wd(null,e,i,n,t);break e;case 1:e=gg(null,e,i,n,t);break e;case 11:e=pg(null,e,i,n,t);break e;case 14:e=mg(null,e,i,bi(i.type,n),t);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),wd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),gg(n,e,i,r,t);case 3:e:{if(ty(e),n===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Cx(n,e),Ac(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ko(Error(Me(423)),e),e=vg(n,e,i,t,r);break e}else if(i!==r){r=ko(Error(Me(424)),e),e=vg(n,e,i,t,r);break e}else for(ni=Kr(e.stateNode.containerInfo.firstChild),si=e,Dt=!0,Pi=null,t=Ax(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Fo(),i===r){e=wr(n,e,t);break e}Dn(n,e,i,t)}e=e.child}return e;case 5:return Rx(e),n===null&&_d(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,dd(i,r)?o=null:s!==null&&dd(i,s)&&(e.flags|=32),ey(n,e),Dn(n,e,o,t),e.child;case 6:return n===null&&_d(e),null;case 13:return ny(n,e,t);case 4:return cm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Oo(e,null,i,t):Dn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),pg(n,e,i,r,t);case 7:return Dn(n,e,e.pendingProps,t),e.child;case 8:return Dn(n,e,e.pendingProps.children,t),e.child;case 12:return Dn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Lt(Ec,i._currentValue),i._currentValue=o,s!==null)if(Oi(s.value,o)){if(s.children===r.children&&!Xn.current){e=wr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=vr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),xd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Me(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),xd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Dn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Lo(e,t),r=vi(r),i=i(r),e.flags|=1,Dn(n,e,i,t),e.child;case 14:return i=e.type,r=bi(i,e.pendingProps),r=bi(i.type,r),mg(n,e,i,r,t);case 15:return Qx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Ju(n,e),e.tag=1,Yn(i)?(n=!0,Mc(e)):n=!1,Lo(e,t),Kx(e,i,r),Md(e,i,r,t),Ed(null,e,i,!0,n,t);case 19:return iy(n,e,t);case 22:return jx(n,e,t)}throw Error(Me(156,e.tag))};function xy(n,e){return Y_(n,e)}function JS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(n,e,t,i){return new JS(n,e,t,i)}function Tm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function QS(n){if(typeof n=="function")return Tm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Wp)return 11;if(n===Xp)return 14}return 2}function jr(n,e){var t=n.alternate;return t===null?(t=mi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function ec(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Tm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case po:return Rs(t.children,r,s,e);case Vp:o=8,r|=8;break;case Xh:return n=mi(12,t,e,r|2),n.elementType=Xh,n.lanes=s,n;case Yh:return n=mi(13,t,e,r),n.elementType=Yh,n.lanes=s,n;case qh:return n=mi(19,t,e,r),n.elementType=qh,n.lanes=s,n;case R_:return of(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b_:o=10;break e;case C_:o=9;break e;case Wp:o=11;break e;case Xp:o=14;break e;case Ir:o=16,i=null;break e}throw Error(Me(130,n==null?n:typeof n,""))}return e=mi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Rs(n,e,t,i){return n=mi(7,n,i,e),n.lanes=t,n}function of(n,e,t,i){return n=mi(22,n,i,e),n.elementType=R_,n.lanes=t,n.stateNode={isHidden:!1},n}function Xf(n,e,t){return n=mi(6,n,null,e),n.lanes=t,n}function Yf(n,e,t){return e=mi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function jS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Af(0),this.expirationTimes=Af(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Af(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Am(n,e,t,i,r,s,o,a,l){return n=new jS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=mi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},um(s),n}function ew(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ho,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function yy(n){if(!n)return ts;n=n._reactInternals;e:{if(Vs(n)!==n||n.tag!==1)throw Error(Me(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Yn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(n.tag===1){var t=n.type;if(Yn(t))return yx(n,t,e)}return e}function My(n,e,t,i,r,s,o,a,l){return n=Am(t,i,!0,n,r,s,o,a,l),n.context=yy(null),t=n.current,i=On(),r=Qr(t),s=vr(i,r),s.callback=e??null,Zr(t,s,r),n.current.lanes=r,Cl(n,r,i),qn(n,i),n}function af(n,e,t,i){var r=e.current,s=On(),o=Qr(r);return t=yy(t),e.context===null?e.context=t:e.pendingContext=t,e=vr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Zr(r,e,o),n!==null&&(Fi(n,r,o,s),$u(n,r,o)),o}function Dc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function bg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function bm(n,e){bg(n,e),(n=n.alternate)&&bg(n,e)}function tw(){return null}var Sy=typeof reportError=="function"?reportError:function(n){console.error(n)};function Cm(n){this._internalRoot=n}lf.prototype.render=Cm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Me(409));af(n,e,null,null)};lf.prototype.unmount=Cm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Fs(function(){af(null,n,null,null)}),e[Mr]=null}};function lf(n){this._internalRoot=n}lf.prototype.unstable_scheduleHydration=function(n){if(n){var e=j_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<zr.length&&e!==0&&e<zr[t].priority;t++);zr.splice(t,0,n),t===0&&tx(n)}};function Rm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function uf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Cg(){}function nw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Dc(o);s.call(u)}}var o=My(e,i,n,0,null,!1,!1,"",Cg);return n._reactRootContainer=o,n[Mr]=o.current,sl(n.nodeType===8?n.parentNode:n),Fs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Dc(l);a.call(u)}}var l=Am(n,0,!1,null,null,!1,!1,"",Cg);return n._reactRootContainer=l,n[Mr]=l.current,sl(n.nodeType===8?n.parentNode:n),Fs(function(){af(e,l,t,i)}),l}function cf(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Dc(o);a.call(l)}}af(e,o,n,r)}else o=nw(t,e,n,r,i);return Dc(o)}J_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ba(e.pendingLanes);t!==0&&($p(e,t|1),qn(e,Wt()),!(_t&6)&&(Bo=Wt()+500,ls()))}break;case 13:Fs(function(){var i=Sr(n,1);if(i!==null){var r=On();Fi(i,n,1,r)}}),bm(n,1)}};Kp=function(n){if(n.tag===13){var e=Sr(n,134217728);if(e!==null){var t=On();Fi(e,n,134217728,t)}bm(n,134217728)}};Q_=function(n){if(n.tag===13){var e=Qr(n),t=Sr(n,e);if(t!==null){var i=On();Fi(t,n,e,i)}bm(n,e)}};j_=function(){return wt};ex=function(n,e){var t=wt;try{return wt=n,e()}finally{wt=t}};id=function(n,e,t){switch(e){case"input":if(Zh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=jc(i);if(!r)throw Error(Me(90));L_(i),Zh(i,r)}}}break;case"textarea":I_(n,t);break;case"select":e=t.value,e!=null&&bo(n,!!t.multiple,e,!1)}};B_=Sm;H_=Fs;var iw={usingClientEntryPoint:!1,Events:[Pl,_o,jc,z_,k_,Sm]},ua={findFiberByHostInstance:Ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},rw={bundleType:ua.bundleType,version:ua.version,rendererPackageName:ua.rendererPackageName,rendererConfig:ua.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Er.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=W_(n),n===null?null:n.stateNode},findFiberByHostInstance:ua.findFiberByHostInstance||tw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ql.isDisabled&&Ql.supportsFiber)try{Kc=Ql.inject(rw),Zi=Ql}catch{}}ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=iw;ai.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Rm(e))throw Error(Me(200));return ew(n,e,null,t)};ai.createRoot=function(n,e){if(!Rm(n))throw Error(Me(299));var t=!1,i="",r=Sy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Am(n,1,!1,null,null,t,!1,i,r),n[Mr]=e.current,sl(n.nodeType===8?n.parentNode:n),new Cm(e)};ai.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Me(188)):(n=Object.keys(n).join(","),Error(Me(268,n)));return n=W_(e),n=n===null?null:n.stateNode,n};ai.flushSync=function(n){return Fs(n)};ai.hydrate=function(n,e,t){if(!uf(e))throw Error(Me(200));return cf(null,n,e,!0,t)};ai.hydrateRoot=function(n,e,t){if(!Rm(n))throw Error(Me(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Sy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=My(e,null,n,1,t??null,r,!1,s,o),n[Mr]=e.current,sl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new lf(e)};ai.render=function(n,e,t){if(!uf(e))throw Error(Me(200));return cf(null,n,e,!1,t)};ai.unmountComponentAtNode=function(n){if(!uf(n))throw Error(Me(40));return n._reactRootContainer?(Fs(function(){cf(null,null,n,!1,function(){n._reactRootContainer=null,n[Mr]=null})}),!0):!1};ai.unstable_batchedUpdates=Sm;ai.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!uf(t))throw Error(Me(200));if(n==null||n._reactInternals===void 0)throw Error(Me(38));return cf(n,e,t,!1,i)};ai.version="18.3.1-next-f1338f8080-20240426";function wy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wy)}catch(n){console.error(n)}}wy(),w_.exports=ai;var sw=w_.exports,Ey,Rg=sw;Ey=Rg.createRoot,Rg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pm="187",ow=0,Pg=1,aw=2,tc=1,Ty=2,Ra=3,Os=0,Tn=1,Un=2,Ps=0,Ya=1,ns=2,Lg=3,Ng=4,lw=5,fo=100,uw=101,cw=102,fw=103,hw=104,dw=200,pw=201,mw=202,gw=203,Ay=204,by=205,vw=206,_w=207,xw=208,yw=209,Mw=210,Sw=211,ww=212,Ew=213,Tw=214,Fd=0,Od=1,zd=2,pl=3,kd=4,Bd=5,Hd=6,Gd=7,ff=0,Aw=1,bw=2,_r=0,Lm=1,Nm=2,Im=3,hf=4,Dm=5,Um=6,Fm=7,Cy=300,Ho=301,ml=302,qf=303,$f=304,gl=1e3,gr=1001,Vd=1002,hn=1003,Cw=1004,jl=1005,Wn=1006,Kf=1007,Wr=1008,ti=1009,Ry=1010,Py=1011,vl=1012,Om=1013,ji=1014,Ii=1015,zn=1016,zm=1017,km=1018,Go=1020,Ly=35902,Ny=35899,Iy=1021,Dy=1022,$i=1023,is=1026,Xr=1027,Bm=1028,Hm=1029,zs=1030,Gm=1031,Vm=1033,nc=33776,ic=33777,rc=33778,sc=33779,Wd=35840,Xd=35841,Yd=35842,qd=35843,$d=36196,Kd=37492,Zd=37496,Jd=37488,Qd=37489,Uc=37490,jd=37491,ep=37808,tp=37809,np=37810,ip=37811,rp=37812,sp=37813,op=37814,ap=37815,lp=37816,up=37817,cp=37818,fp=37819,hp=37820,dp=37821,pp=36492,mp=36494,gp=36495,vp=36283,_p=36284,Fc=36285,xp=36286,Rw=3200,Vo=0,Pw=1,Br="",jn="srgb",Oc="srgb-linear",zc="linear",Mt="srgb",Zf=7680,Lw=519,Nw=512,Iw=513,Dw=514,Uy=515,Uw=516,Fw=517,Fy=518,Oy=519,zy=35044,Ig="300 es",Di=2e3,_l=2001;function Ow(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zw(){const n=kc("canvas");return n.style.display="block",n}const Dg={};function Bc(...n){const e="THREE."+n.shift();console.log(e,...n)}function ky(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=ky(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=ky(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function oc(...n){const e=n.join(" ");e in Dg||(Dg[e]=!0,Je(...n))}function kw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Bw={[Fd]:Fd,[zd]:Hd,[kd]:kd,[pl]:Bd,[Od]:Od,[Hd]:zd,[Gd]:Gd,[Bd]:pl};class Ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jf=Math.PI/180,yp=180/Math.PI;function us(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function Hw(n,e){return(n%e+e)%e}function Qf(n,e,t){return(1-t)*n+t*e}function Gw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function df(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function By(n,e){if(e.constructor===Float32Array)return n;const t=df(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hy(n,e){if(e.constructor===Float32Array)return n;const t=df(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const c0=class c0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};c0.prototype.isVector2=!0;let pe=c0;class zi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],M=s[o+3];if(h!==M||l!==f||u!==p||c!==m){let _=l*f+u*p+c*m+h*M;_<0&&(f=-f,p=-p,m=-m,M=-M,_=-_);let d=1-a;if(_<.9995){const g=Math.acos(_),x=Math.sin(g);d=Math.sin(d*g)/x,a=Math.sin(a*g)/x,l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+M*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+M*a;const g=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=g,u*=g,c*=g,h*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*p-u*f,e[t+1]=l*m+c*f+u*h-a*p,e[t+2]=u*m+c*p+a*f-l*h,e[t+3]=c*m-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"YXZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"ZXY":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"ZYX":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"YZX":this._x=f*c*h+u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h-f*p*m;break;case"XZY":this._x=f*c*h-u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h+f*p*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const f0=class f0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ug.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ug.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jf.copy(this).projectOnVector(e),this.sub(jf)}reflect(e){return this.sub(jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};f0.prototype.isVector3=!0;let z=f0;const jf=new z,Ug=new zi,h0=class h0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],m=i[8],M=r[0],_=r[3],d=r[6],g=r[1],x=r[4],y=r[7],T=r[2],w=r[5],v=r[8];return s[0]=o*M+a*g+l*T,s[3]=o*_+a*x+l*w,s[6]=o*d+a*y+l*v,s[1]=u*M+c*g+h*T,s[4]=u*_+c*x+h*w,s[7]=u*d+c*y+h*v,s[2]=f*M+p*g+m*T,s[5]=f*_+p*x+m*w,s[8]=f*d+p*y+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=h*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return oc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(e,t)),this}rotate(e){return oc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-e)),this}translate(e,t){return oc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};h0.prototype.isMatrix3=!0;let et=h0;const eh=new et,Fg=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Og=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vw(){const n={enabled:!0,workingColorSpace:Oc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=Io(r.r),r.g=Io(r.g),r.b=Io(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Br?zc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oc]:{primaries:e,whitePoint:i,transfer:zc,toXYZ:Fg,fromXYZ:Og,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Fg,fromXYZ:Og,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),n}const dt=Vw();function xr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qs;class Ww{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qs===void 0&&(qs=kc("canvas")),qs.width=e.width,qs.height=e.height;const r=qs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xr(t[i]/255)*255):t[i]=xr(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xw=0;class Wm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xw++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(th(r[o].image)):s.push(th(r[o]))}else s=th(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ww.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Yw=0;const nh=new z;class An extends Ws{constructor(e=An.DEFAULT_IMAGE,t=An.DEFAULT_MAPPING,i=gr,r=gr,s=Wn,o=Wr,a=$i,l=ti,u=An.DEFAULT_ANISOTROPY,c=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yw++}),this.uuid=us(),this.name="",this.source=new Wm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gl:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case Vd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gl:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case Vd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Cy;An.DEFAULT_ANISOTROPY=1;const d0=class d0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],m=l[9],M=l[2],_=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+_)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,y=(p+1)/2,T=(d+1)/2,w=(c+f)/4,v=(h+M)/4,S=(m+_)/4;return x>y&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=v/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=v/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((_-m)*(_-m)+(h-M)*(h-M)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(_-m)/g,this.y=(h-M)/g,this.z=(f-c)/g,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};d0.prototype.isVector4=!0;let Ot=d0;class qw extends Ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends qw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gy extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $w extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qc=class qc{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,m,M,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,M,_)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,M,_){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=M,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/$s.setFromMatrixColumn(e,0).length(),s=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,m=a*c,M=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+m*u,t[5]=f-M*u,t[9]=-a*l,t[2]=M-f*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,m=u*c,M=u*h;t[0]=f+M*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,m=u*c,M=u*h;t[0]=f-M*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=M-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,m=a*c,M=a*h;t[0]=l*c,t[4]=m*u-p,t[8]=f*u+M,t[1]=l*h,t[5]=M*u+f,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,m=a*l,M=a*u;t[0]=l*c,t[4]=M-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+m,t[10]=f-M*h}else if(e.order==="XZY"){const f=o*l,p=o*u,m=a*l,M=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+M,t[5]=o*c,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*c,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kw,e,Zw)}lookAt(e,t,i){const r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),br.crossVectors(i,Zn),br.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),br.crossVectors(i,Zn)),br.normalize(),eu.crossVectors(Zn,br),r[0]=br.x,r[4]=eu.x,r[8]=Zn.x,r[1]=br.y,r[5]=eu.y,r[9]=Zn.y,r[2]=br.z,r[6]=eu.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],m=i[2],M=i[6],_=i[10],d=i[14],g=i[3],x=i[7],y=i[11],T=i[15],w=r[0],v=r[4],S=r[8],I=r[12],b=r[1],L=r[5],F=r[9],N=r[13],C=r[2],H=r[6],X=r[10],B=r[14],W=r[3],O=r[7],$=r[11],Q=r[15];return s[0]=o*w+a*b+l*C+u*W,s[4]=o*v+a*L+l*H+u*O,s[8]=o*S+a*F+l*X+u*$,s[12]=o*I+a*N+l*B+u*Q,s[1]=c*w+h*b+f*C+p*W,s[5]=c*v+h*L+f*H+p*O,s[9]=c*S+h*F+f*X+p*$,s[13]=c*I+h*N+f*B+p*Q,s[2]=m*w+M*b+_*C+d*W,s[6]=m*v+M*L+_*H+d*O,s[10]=m*S+M*F+_*X+d*$,s[14]=m*I+M*N+_*B+d*Q,s[3]=g*w+x*b+y*C+T*W,s[7]=g*v+x*L+y*H+T*O,s[11]=g*S+x*F+y*X+T*$,s[15]=g*I+x*N+y*B+T*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],m=e[3],M=e[7],_=e[11],d=e[15],g=l*p-u*f,x=a*p-u*h,y=a*f-l*h,T=o*p-u*c,w=o*f-l*c,v=o*h-a*c;return t*(M*g-_*x+d*y)-i*(m*g-_*T+d*w)+r*(m*x-M*T+d*v)-s*(m*y-M*w+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],m=e[12],M=e[13],_=e[14],d=e[15],g=t*a-i*o,x=t*l-r*o,y=t*u-s*o,T=i*l-r*a,w=i*u-s*a,v=r*u-s*l,S=c*M-h*m,I=c*_-f*m,b=c*d-p*m,L=h*_-f*M,F=h*d-p*M,N=f*d-p*_,C=g*N-x*F+y*L+T*b-w*I+v*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/C;return e[0]=(a*N-l*F+u*L)*H,e[1]=(r*F-i*N-s*L)*H,e[2]=(M*v-_*w+d*T)*H,e[3]=(f*w-h*v-p*T)*H,e[4]=(l*b-o*N-u*I)*H,e[5]=(t*N-r*b+s*I)*H,e[6]=(_*y-m*v-d*x)*H,e[7]=(c*v-f*y+p*x)*H,e[8]=(o*F-a*b+u*S)*H,e[9]=(i*b-t*F-s*S)*H,e[10]=(m*w-M*y+d*g)*H,e[11]=(h*y-c*w-p*g)*H,e[12]=(a*I-o*L-l*S)*H,e[13]=(t*L-i*I+r*S)*H,e[14]=(M*x-m*T-_*g)*H,e[15]=(c*T-h*x+f*g)*H,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,m=s*h,M=o*c,_=o*h,d=a*h,g=l*u,x=l*c,y=l*h,T=i.x,w=i.y,v=i.z;return r[0]=(1-(M+d))*T,r[1]=(p+y)*T,r[2]=(m-x)*T,r[3]=0,r[4]=(p-y)*w,r[5]=(1-(f+d))*w,r[6]=(_+g)*w,r[7]=0,r[8]=(m+x)*v,r[9]=(_-g)*v,r[10]=(1-(f+M))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=$s.set(r[0],r[1],r[2]).length();const a=$s.set(r[4],r[5],r[6]).length(),l=$s.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ei.copy(this);const u=1/o,c=1/a,h=1/l;return Ei.elements[0]*=u,Ei.elements[1]*=u,Ei.elements[2]*=u,Ei.elements[4]*=c,Ei.elements[5]*=c,Ei.elements[6]*=c,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Di,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,M;if(l)m=s/(o-s),M=o*s/(o-s);else if(a===Di)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===_l)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Di,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,M;if(l)m=1/(o-s),M=o/(o-s);else if(a===Di)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===_l)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;let xt=qc;const $s=new z,Ei=new xt,Kw=new z(0,0,0),Zw=new z(1,1,1),br=new z,eu=new z,Zn=new z,zg=new xt,kg=new zi;class xi{constructor(e=0,t=0,i=0,r=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kg.setFromEuler(this),this.setFromQuaternion(kg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Xm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jw=0;const Bg=new z,Ks=new zi,rr=new xt,tu=new z,ca=new z,Qw=new z,jw=new zi,Hg=new z(1,0,0),Gg=new z(0,1,0),Vg=new z(0,0,1),Wg={type:"added"},eE={type:"removed"},Zs={type:"childadded",child:null},ih={type:"childremoved",child:null};class Vt extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jw++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new z,t=new xi,i=new zi,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new et}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Hg,e)}rotateY(e){return this.rotateOnAxis(Gg,e)}rotateZ(e){return this.rotateOnAxis(Vg,e)}translateOnAxis(e,t){return Bg.copy(e).applyQuaternion(this.quaternion),this.position.add(Bg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hg,e)}translateY(e){return this.translateOnAxis(Gg,e)}translateZ(e){return this.translateOnAxis(Vg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tu.copy(e):tu.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(ca,tu,this.up):rr.lookAt(tu,ca,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),Ks.setFromRotationMatrix(rr),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wg),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eE),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wg),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,Qw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,jw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new z(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Gt extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tE={type:"move"};class rh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const _=t.getJointPose(M,i),d=this._getHandJoint(u,M);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&f>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Vy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},nu={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Re{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Hw(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sh(o,s,e+1/3),this.g=sh(o,s,e),this.b=sh(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=jn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){const i=Vy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return dt.workingToColorSpace(Sn.copy(this),e),Math.round(ut(Sn.r*255,0,255))*65536+Math.round(ut(Sn.g*255,0,255))*256+Math.round(ut(Sn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Sn.copy(this),t);const i=Sn.r,r=Sn.g,s=Sn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=jn){dt.workingToColorSpace(Sn.copy(this),e);const t=Sn.r,i=Sn.g,r=Sn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(nu);const i=Qf(Cr.h,nu.h,t),r=Qf(Cr.s,nu.s,t),s=Qf(Cr.l,nu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Re;Re.NAMES=Vy;class Ym{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new Ym(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qm extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new z,sr=new z,oh=new z,or=new z,Js=new z,Qs=new z,Xg=new z,ah=new z,lh=new z,uh=new z,ch=new Ot,fh=new Ot,hh=new Ot;class pi{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ti.subVectors(e,t),r.cross(Ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ti.subVectors(r,t),sr.subVectors(i,t),oh.subVectors(e,t);const o=Ti.dot(Ti),a=Ti.dot(sr),l=Ti.dot(oh),u=sr.dot(sr),c=sr.dot(oh),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,m=(o*c-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,or.x),l.addScaledVector(o,or.y),l.addScaledVector(a,or.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return ch.setScalar(0),fh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,i),hh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ch,s.x),o.addScaledVector(fh,s.y),o.addScaledVector(hh,s.z),o}static isFrontFacing(e,t,i,r){return Ti.subVectors(i,t),sr.subVectors(e,t),Ti.cross(sr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),Ti.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return pi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Js.subVectors(r,i),Qs.subVectors(s,i),ah.subVectors(e,i);const l=Js.dot(ah),u=Qs.dot(ah);if(l<=0&&u<=0)return t.copy(i);lh.subVectors(e,r);const c=Js.dot(lh),h=Qs.dot(lh);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Js,o);uh.subVectors(e,s);const p=Js.dot(uh),m=Qs.dot(uh);if(m>=0&&p<=m)return t.copy(s);const M=p*u-l*m;if(M<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(Qs,a);const _=c*m-p*h;if(_<=0&&h-c>=0&&p-m>=0)return Xg.subVectors(s,r),a=(h-c)/(h-c+(p-m)),t.copy(r).addScaledVector(Xg,a);const d=1/(_+M+f);return o=M*d,a=f*d,t.copy(i).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class cs{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),iu.copy(i.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),ru.subVectors(this.max,fa),js.subVectors(e.a,fa),eo.subVectors(e.b,fa),to.subVectors(e.c,fa),Rr.subVectors(eo,js),Pr.subVectors(to,eo),ds.subVectors(js,to);let t=[0,-Rr.z,Rr.y,0,-Pr.z,Pr.y,0,-ds.z,ds.y,Rr.z,0,-Rr.x,Pr.z,0,-Pr.x,ds.z,0,-ds.x,-Rr.y,Rr.x,0,-Pr.y,Pr.x,0,-ds.y,ds.x,0];return!dh(t,js,eo,to,ru)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,js,eo,to,ru))?!1:(su.crossVectors(Rr,Pr),t=[su.x,su.y,su.z],dh(t,js,eo,to,ru))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ar=[new z,new z,new z,new z,new z,new z,new z,new z],Ai=new z,iu=new cs,js=new z,eo=new z,to=new z,Rr=new z,Pr=new z,ds=new z,fa=new z,ru=new z,su=new z,ps=new z;function dh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ps.fromArray(n,s);const a=r.x*Math.abs(ps.x)+r.y*Math.abs(ps.y)+r.z*Math.abs(ps.z),l=e.dot(ps),u=t.dot(ps),c=i.dot(ps);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Kt=new z,ou=new pe;let nE=0;class en extends Ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zy,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?df(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ou.fromBufferAttribute(this,t),ou.applyMatrix3(e),this.setXY(t,ou.x,ou.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):By(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hy(e,this.array)}}class Wy extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xy extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}}const iE=new cs,ha=new z,ph=new z;class Qo{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):iE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);const t=ha.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ha,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(ph)),this.expandByPoint(ha.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rE=0;const ci=new xt,mh=new Vt,no=new z,Jn=new cs,da=new cs,sn=new z;class Xt extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ow(e)?Xy:Wy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];da.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Jn.min,da.min),Jn.expandByPoint(sn),sn.addVectors(Jn.max,da.max),Jn.expandByPoint(sn)):(Jn.expandByPoint(da.min),Jn.expandByPoint(da.max))}Jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(sn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)sn.fromBufferAttribute(a,u),l&&(no.fromBufferAttribute(e,u),sn.add(no)),r=Math.max(r,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;const c=new z,h=new z,f=new z,p=new pe,m=new pe,M=new pe,_=new z,d=new z;function g(I,b,L){u[I]=u[b]=u[L]=1,c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,L),p.fromBufferAttribute(s,I),m.fromBufferAttribute(s,b),M.fromBufferAttribute(s,L),h.sub(c),f.sub(c),m.sub(p),M.sub(p);const F=1/(m.x*M.y-M.x*m.y);isFinite(F)&&(_.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(F),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(F),a[I].add(_),a[b].add(_),a[L].add(_),l[I].add(d),l[b].add(d),l[L].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,b=x.length;I<b;++I){const L=x[I],F=L.start,N=L.count;for(let C=F,H=F+N;C<H;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const y=new z,T=new z,w=new z,v=new z;function S(I){w.fromBufferAttribute(r,I),v.copy(w);const b=a[I];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),T.crossVectors(v,b);const F=T.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,F)}for(let I=0,b=i.count;I<b;++I)u[I]&&S(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,u=new z,c=new z,h=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),M=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,_),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,_),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,m=0;for(let M=0,_=l.length;M<_;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let d=0;d<c;d++)f[m++]=u[p++]}return new en(f,c,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zy,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Yg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=us()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Ln=new z;class Hc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?df(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Bc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Hc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Bc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):By(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hy(e,this.data.array)}}const gh=new z,oE=new z,aE=new et;class Ur{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=gh.subVectors(i,t).cross(oE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(gh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||aE.getNormalMatrix(e),r=this.coplanarPoint(gh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let lE=0;class er extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Ya,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ay,this.blendDst=by,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zf,this.stencilZFail=Zf,this.stencilZPass=Zf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ur().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xl extends er{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let io;const pa=new z,ro=new z,so=new z,oo=new pe,ma=new pe,Yy=new xt,au=new z,ga=new z,lu=new z,qg=new pe,vh=new pe,$g=new pe;class Gc extends Vt{constructor(e=new xl){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sE(t,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Hc(i,3,0,!1)),io.setAttribute("uv",new Hc(i,2,3,!1))}this.geometry=io,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ro.setFromMatrixScale(this.matrixWorld),Yy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ro.multiplyScalar(-so.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;uu(au.set(-.5,-.5,0),so,o,ro,r,s),uu(ga.set(.5,-.5,0),so,o,ro,r,s),uu(lu.set(.5,.5,0),so,o,ro,r,s),qg.set(0,0),vh.set(1,0),$g.set(1,1);let a=e.ray.intersectTriangle(au,ga,lu,!1,pa);if(a===null&&(uu(ga.set(-.5,.5,0),so,o,ro,r,s),vh.set(0,1),a=e.ray.intersectTriangle(au,lu,ga,!1,pa),a===null))return;const l=e.ray.origin.distanceTo(pa);l<e.near||l>e.far||t.push({distance:l,point:pa.clone(),uv:pi.getInterpolation(pa,au,ga,lu,qg,vh,$g,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function uu(n,e,t,i,r,s){oo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ma.x=s*oo.x-r*oo.y,ma.y=r*oo.x+s*oo.y):ma.copy(oo),n.copy(e),n.x+=ma.x,n.y+=ma.y,n.applyMatrix4(Yy)}const lr=new z,_h=new z,cu=new z,fu=new z;class $m{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,t),lr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_h.copy(e).add(t).multiplyScalar(.5),cu.copy(t).sub(e).normalize(),fu.copy(this.origin).sub(_h);const s=e.distanceTo(t)*.5,o=-this.direction.dot(cu),a=fu.dot(this.direction),l=-fu.dot(cu),u=fu.lengthSq(),c=Math.abs(1-o*o);let h,f,p,m;if(c>0)if(h=o*l-a,f=o*a-l,m=s*c,h>=0)if(f>=-m)if(f<=m){const M=1/c;h*=M,f*=M,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(_h).addScaledVector(cu,f),p}intersectSphere(e,t){if(e.radius<0)return null;lr.subVectors(e.center,this.origin);const i=lr.dot(this.direction),r=lr.dot(lr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,M=t.y-o.y,_=t.z-o.z,d=i.x-o.x,g=i.y-o.y,x=i.z-o.z,y=Math.abs(l),T=Math.abs(u),w=Math.abs(c);let v,S,I,b,L,F,N,C,H,X,B,W;if(y>=T&&y>=w?(I=l,F=h,H=m,W=d,l>=0?(v=u,S=c,b=f,L=p,N=M,C=_,X=g,B=x):(v=c,S=u,b=p,L=f,N=_,C=M,X=x,B=g)):T>=w?(I=u,F=f,H=M,W=g,u>=0?(v=c,S=l,b=p,L=h,N=_,C=m,X=x,B=d):(v=l,S=c,b=h,L=p,N=m,C=_,X=d,B=x)):(I=c,F=p,H=_,W=x,c>=0?(v=l,S=u,b=h,L=f,N=m,C=M,X=d,B=g):(v=u,S=l,b=f,L=h,N=M,C=m,X=g,B=d)),I===0)return null;const O=v/I,$=S/I,Q=1/I,me=b-O*F,Ie=L-$*F,te=N-O*H,ge=C-$*H,Te=X-O*W,we=B-$*W,ve=Te*ge-we*te,Ue=me*we-Ie*Te,Qe=te*Ie-ge*me;if(r){if(ve<0||Ue<0||Qe<0)return null}else if((ve<0||Ue<0||Qe<0)&&(ve>0||Ue>0||Qe>0))return null;const Ne=ve+Ue+Qe;if(Ne===0)return null;const We=Q*(ve*F+Ue*H+Qe*W);return(Ne>0?We<0:We>0)?null:this.at(We/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ki extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kg=new xt,ms=new $m,hu=new Qo,Zg=new z,du=new z,pu=new z,mu=new z,xh=new z,gu=new z,Jg=new z,vu=new z;class at extends Vt{constructor(e=new Xt,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){gu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(xh.fromBufferAttribute(h,e),o?gu.addScaledVector(xh,c):gu.addScaledVector(xh.sub(t),c))}t.add(gu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hu.copy(i.boundingSphere),hu.applyMatrix4(s),ms.copy(e.ray).recast(e.near),!(hu.containsPoint(ms.origin)===!1&&(ms.intersectSphere(hu,Zg)===null||ms.origin.distanceToSquared(Zg)>(e.far-e.near)**2))&&(Kg.copy(s).invert(),ms.copy(e.ray).applyMatrix4(Kg),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const _=f[m],d=o[_.materialIndex],g=Math.max(_.start,p.start),x=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let y=g,T=x;y<T;y+=3){const w=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);r=_u(this,d,e,i,u,c,h,w,v,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let _=m,d=M;_<d;_+=3){const g=a.getX(_),x=a.getX(_+1),y=a.getX(_+2);r=_u(this,o,e,i,u,c,h,g,x,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const _=f[m],d=o[_.materialIndex],g=Math.max(_.start,p.start),x=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let y=g,T=x;y<T;y+=3){const w=y,v=y+1,S=y+2;r=_u(this,d,e,i,u,c,h,w,v,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let _=m,d=M;_<d;_+=3){const g=_,x=_+1,y=_+2;r=_u(this,o,e,i,u,c,h,g,x,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function uE(n,e,t,i,r,s,o,a){let l;if(e.side===Tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Os,a),l===null)return null;vu.copy(a),vu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(vu);return u<t.near||u>t.far?null:{distance:u,point:vu.clone(),object:n}}function _u(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,du),n.getVertexPosition(l,pu),n.getVertexPosition(u,mu);const c=uE(n,e,t,i,du,pu,mu,Jg);if(c){const h=new z;pi.getBarycoord(Jg,du,pu,mu,h),r&&(c.uv=pi.getInterpolatedAttribute(r,a,l,u,h,new pe)),s&&(c.uv1=pi.getInterpolatedAttribute(s,a,l,u,h,new pe)),o&&(c.normal=pi.getInterpolatedAttribute(o,a,l,u,h,new z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new z,materialIndex:0};pi.getNormal(du,pu,mu,f.normal),c.face=f,c.barycoord=h}return c}class qy extends An{constructor(e=null,t=1,i=1,r,s,o,a,l,u=hn,c=hn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qg extends en{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ao=new xt,jg=new xt,xu=[],ev=new cs,cE=new xt,va=new at,_a=new Qo;class Vc extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,cE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ao),ev.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(ev)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ao),_a.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ao),jg.multiplyMatrices(i,ao),va.matrixWorld=jg,va.raycast(e,xu);for(let o=0,a=xu.length;o<a;o++){const l=xu[o];l.instanceId=s,l.object=this,t.push(l)}xu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qy(new Float32Array(r*this.count),r,this.count,Bm,Ii));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gs=new Qo,fE=new pe(.5,.5),yu=new z;class yl{constructor(e=new Ur,t=new Ur,i=new Ur,r=new Ur,s=new Ur,o=new Ur){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],M=s[9],_=s[10],d=s[11],g=s[12],x=s[13],y=s[14],T=s[15];if(r[0].setComponents(u-o,p-c,d-m,T-g).normalize(),r[1].setComponents(u+o,p+c,d+m,T+g).normalize(),r[2].setComponents(u+a,p+h,d+M,T+x).normalize(),r[3].setComponents(u-a,p-h,d-M,T-x).normalize(),i)r[4].setComponents(l,f,_,y).normalize(),r[5].setComponents(u-l,p-f,d-_,T-y).normalize();else if(r[4].setComponents(u-l,p-f,d-_,T-y).normalize(),t===Di)r[5].setComponents(u+l,p+f,d+_,T+y).normalize();else if(t===_l)r[5].setComponents(l,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);const t=fE.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(yu.x=r.normal.x>0?e.max.x:e.min.x,yu.y=r.normal.y>0?e.max.y:e.min.y,yu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tv=new xt;class Km{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];tv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new yl),i[r].setFromProjectionMatrix(tv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Km().copy(this)}}class hE extends er{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nv=new xt,Mp=new $m,Mu=new Qo,Su=new z;class dE extends Vt{constructor(e=new Xt,t=new hE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mu.copy(i.boundingSphere),Mu.applyMatrix4(r),Mu.radius+=s,e.ray.intersectsSphere(Mu)===!1)return;nv.copy(r).invert(),Mp.copy(e.ray).applyMatrix4(nv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,M=p;m<M;m++){const _=u.getX(m);Su.fromBufferAttribute(h,_),iv(Su,_,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,M=p;m<M;m++)Su.fromBufferAttribute(h,m),iv(Su,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function iv(n,e,t,i,r,s,o){const a=Mp.distanceSqToPoint(n);if(a<t){const l=new z;Mp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class $y extends An{constructor(e=[],t=Ho,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pE extends An{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wo extends An{constructor(e,t,i=ji,r,s,o,a=hn,l=hn,u,c=is,h=1){if(c!==is&&c!==Xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ky extends Wo{constructor(e,t=ji,i=Ho,r,s,o=hn,a=hn,l,u=is){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zy extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xs extends Xt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2));function m(M,_,d,g,x,y,T,w,v,S,I){const b=y/v,L=T/S,F=y/2,N=T/2,C=w/2,H=v+1,X=S+1;let B=0,W=0;const O=new z;for(let $=0;$<X;$++){const Q=$*L-N;for(let me=0;me<H;me++){const Ie=me*b-F;O[M]=Ie*g,O[_]=Q*x,O[d]=C,u.push(O.x,O.y,O.z),O[M]=0,O[_]=0,O[d]=w>0?1:-1,c.push(O.x,O.y,O.z),h.push(me/v),h.push(1-$/S),B+=1}}for(let $=0;$<S;$++)for(let Q=0;Q<v;Q++){const me=f+Q+H*$,Ie=f+Q+H*($+1),te=f+(Q+1)+H*($+1),ge=f+(Q+1)+H*$;l.push(me,Ie,ge),l.push(Ie,te,ge),W+=6}a.addGroup(p,W,I),p+=W,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ri extends Xt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,f=t,p=2*h+f,m=i*2+s,M=r+1,_=new z,d=new z;for(let g=0;g<=m;g++){let x=0,y=0,T=0,w=0;if(g<=i){const I=g/i,b=I*Math.PI/2;y=-c-e*Math.cos(b),T=e*Math.sin(b),w=-e*Math.cos(b),x=I*h}else if(g<=i+s){const I=(g-i)/s;y=-c+I*t,T=e,w=0,x=h+I*f}else{const I=(g-i-s)/i,b=I*Math.PI/2;y=c+e*Math.sin(b),T=e*Math.cos(b),w=e*Math.sin(b),x=h+f+I*h}const v=Math.max(0,Math.min(1,x/p));let S=0;g===0?S=.5/r:g===m&&(S=-.5/r);for(let I=0;I<=r;I++){const b=I/r,L=b*Math.PI*2,F=Math.sin(L),N=Math.cos(L);d.x=-T*N,d.y=y,d.z=T*F,a.push(d.x,d.y,d.z),_.set(-T*N,w,T*F),_.normalize(),l.push(_.x,_.y,_.z),u.push(b+S,v)}if(g>0){const I=(g-1)*M;for(let b=0;b<r;b++){const L=I+b,F=I+b+1,N=g*M+b,C=g*M+b+1;o.push(L,F,N),o.push(F,C,N)}}}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class pf extends Xt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new z,c=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends Xt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let m=0;const M=[],_=i/2;let d=0;g(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(p,2));function g(){const y=new z,T=new z;let w=0;const v=(t-e)/i;for(let S=0;S<=s;S++){const I=[],b=S/s,L=b*(t-e)+e;for(let F=0;F<=r;F++){const N=F/r,C=N*l+a,H=Math.sin(C),X=Math.cos(C);T.x=L*H,T.y=-b*i+_,T.z=L*X,h.push(T.x,T.y,T.z),y.set(H,v,X).normalize(),f.push(y.x,y.y,y.z),p.push(N,1-b),I.push(m++)}M.push(I)}for(let S=0;S<r;S++)for(let I=0;I<s;I++){const b=M[I][S],L=M[I+1][S],F=M[I+1][S+1],N=M[I][S+1];(e>0||I!==0)&&(c.push(b,L,N),w+=3),(t>0||I!==s-1)&&(c.push(L,F,N),w+=3)}u.addGroup(d,w,0),d+=w}function x(y){const T=m,w=new pe,v=new z;let S=0;const I=y===!0?e:t,b=y===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,_*b,0),f.push(0,b,0),p.push(.5,.5),m++;const L=m;for(let F=0;F<=r;F++){const C=F/r*l+a,H=Math.cos(C),X=Math.sin(C);v.x=I*X,v.y=_*b,v.z=I*H,h.push(v.x,v.y,v.z),f.push(0,b,0),w.x=H*.5+.5,w.y=X*.5*b+.5,p.push(w.x,w.y),m++}for(let F=0;F<r;F++){const N=T+F,C=L+F;y===!0?c.push(C,C+1,N):c.push(C+1,C,N),S+=3}u.addGroup(d,S,y===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nl extends At{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Nl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zm extends Xt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const x=new z,y=new z,T=new z;for(let w=0;w<t.length;w+=3)p(t[w+0],x),p(t[w+1],y),p(t[w+2],T),l(x,y,T,g)}function l(g,x,y,T){const w=T+1,v=[];for(let S=0;S<=w;S++){v[S]=[];const I=g.clone().lerp(y,S/w),b=x.clone().lerp(y,S/w),L=w-S;for(let F=0;F<=L;F++)F===0&&S===w?v[S][F]=I:v[S][F]=I.clone().lerp(b,F/L)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){const b=Math.floor(I/2);I%2===0?(f(v[S][b+1]),f(v[S+1][b]),f(v[S][b])):(f(v[S][b+1]),f(v[S+1][b+1]),f(v[S+1][b]))}}function u(g){const x=new z;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(g),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function c(){const g=new z;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const y=_(g)/2/Math.PI+.5,T=d(g)/Math.PI+.5;o.push(y,1-T)}m(),h()}function h(){for(let g=0;g<o.length;g+=6){const x=o[g+0],y=o[g+2],T=o[g+4],w=Math.max(x,y,T),v=Math.min(x,y,T);w>.9&&v<.1&&(x<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),T<.2&&(o[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function p(g,x){const y=g*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function m(){const g=new z,x=new z,y=new z,T=new z,w=new pe,v=new pe,S=new pe;for(let I=0,b=0;I<s.length;I+=9,b+=6){g.set(s[I+0],s[I+1],s[I+2]),x.set(s[I+3],s[I+4],s[I+5]),y.set(s[I+6],s[I+7],s[I+8]),w.set(o[b+0],o[b+1]),v.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),T.copy(g).add(x).add(y).divideScalar(3);const L=_(T);M(w,b+0,g,L),M(v,b+2,x,L),M(S,b+4,y,L)}}function M(g,x,y,T){T<0&&g.x===1&&(o[x]=g.x-1),y.x===0&&y.z===0&&(o[x]=T/2/Math.PI+.5)}function _(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zm(e.vertices,e.indices,e.radius,e.detail)}}class tr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new pe:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,r=[],s=[],o=[],a=new z,l=new xt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new z)}s[0]=new z,o[0]=new z;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ut(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ut(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Jm extends tr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mE extends Jm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const rv=new z,sv=new z,yh=new Qm,Mh=new Qm,Sh=new Qm;class gE extends tr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(sv.subVectors(r[0],r[1]).add(r[0]),u=sv);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(rv.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=rv),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(c),p);M<1e-4&&(M=1),m<1e-4&&(m=M),_<1e-4&&(_=M),yh.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,M,_),Mh.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,M,_),Sh.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,M,_)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Mh.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Sh.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(yh.calc(l),Mh.calc(l),Sh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ov(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function vE(n,e){const t=1-n;return t*t*e}function _E(n,e){return 2*(1-n)*n*e}function xE(n,e){return n*n*e}function qa(n,e,t,i){return vE(n,e)+_E(n,t)+xE(n,i)}function yE(n,e){const t=1-n;return t*t*t*e}function ME(n,e){const t=1-n;return 3*t*t*n*e}function SE(n,e){return 3*(1-n)*n*n*e}function wE(n,e){return n*n*n*e}function $a(n,e,t,i,r){return yE(n,e)+ME(n,t)+SE(n,i)+wE(n,r)}class Jy extends tr{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($a(e,r.x,s.x,o.x,a.x),$a(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class EE extends tr{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($a(e,r.x,s.x,o.x,a.x),$a(e,r.y,s.y,o.y,a.y),$a(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qy extends tr{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class TE extends tr{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jy extends tr{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(qa(e,r.x,s.x,o.x),qa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class AE extends tr{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(qa(e,r.x,s.x,o.x),qa(e,r.y,s.y,o.y),qa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e1 extends tr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(ov(a,l.x,u.x,c.x,h.x),ov(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new pe().fromArray(r))}return this}}var Sp=Object.freeze({__proto__:null,ArcCurve:mE,CatmullRomCurve3:gE,CubicBezierCurve:Jy,CubicBezierCurve3:EE,EllipseCurve:Jm,LineCurve:Qy,LineCurve3:TE,QuadraticBezierCurve:jy,QuadraticBezierCurve3:AE,SplineCurve:e1});class bE extends tr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Sp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class wp extends bE{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qy(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new jy(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Jy(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new e1(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Jm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class jm extends wp{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new wp().fromJSON(r))}return this}}function CE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=t1(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=IE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Ml(s,o,t,a,l,u,0),o}function t1(n,e,t,i,r){let s;if(r===WE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=av(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=av(o/i|0,n[o],n[o+1],s);return s&&Xo(s,s.next)&&(wl(s),s=s.next),s}function ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xo(t,t.next)||zt(t.prev,t,t.next)===0)){if(wl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ml(n,e,t,i,r,s,o){if(!n)return;!o&&s&&zE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?PE(n,i,r,s):RE(n)){e.push(l.i,n.i,u.i),wl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=LE(ks(n),e),Ml(n,e,t,i,r,s,2)):o===2&&NE(n,e,t,i,r,s):Ml(ks(n),e,t,i,r,s,1);break}}}function RE(n){const e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=p&&Pa(r,a,s,l,o,u,m.x,m.y)&&zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function PE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(zt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),m=Math.min(c,h,f),M=Math.max(a,l,u),_=Math.max(c,h,f),d=Ep(p,m,e,t,i),g=Ep(M,_,e,t,i);let x=n.prevZ,y=n.nextZ;for(;x&&x.z>=d&&y&&y.z<=g;){if(x.x>=p&&x.x<=M&&x.y>=m&&x.y<=_&&x!==r&&x!==o&&Pa(a,c,l,h,u,f,x.x,x.y)&&zt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=M&&y.y>=m&&y.y<=_&&y!==r&&y!==o&&Pa(a,c,l,h,u,f,y.x,y.y)&&zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=M&&x.y>=m&&x.y<=_&&x!==r&&x!==o&&Pa(a,c,l,h,u,f,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=_&&y!==r&&y!==o&&Pa(a,c,l,h,u,f,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function LE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Xo(i,r)&&i1(i,t,t.next,r)&&Sl(i,r)&&Sl(r,i)&&(e.push(i.i,t.i,r.i),wl(t),wl(t.next),t=n=r),t=t.next}while(t!==n);return ks(t)}function NE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&HE(o,a)){let l=r1(o,a);o=ks(o,o.next),l=ks(l,l.next),Ml(o,e,t,i,r,s,0),Ml(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function IE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=t1(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(BE(u))}r.sort(DE);for(let s=0;s<r.length;s++)t=UE(r[s],t);return t}function DE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function UE(n,e){const t=FE(n,e);if(!t)return e;const i=r1(t,n);return ks(i,i.next),ks(t,t.next)}function FE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Xo(n,t))return t;do{if(Xo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&n1(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Sl(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&OE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function OE(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function zE(n,e,t,i){let r=n;do r.z===0&&(r.z=Ep(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,kE(r)}function kE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Ep(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function BE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function n1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Pa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&n1(n,e,t,i,r,s,o,a)}function HE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!GE(n,e)&&(Sl(n,e)&&Sl(e,n)&&VE(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||Xo(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xo(n,e){return n.x===e.x&&n.y===e.y}function i1(n,e,t,i){const r=Eu(zt(n,e,t)),s=Eu(zt(n,e,i)),o=Eu(zt(t,i,n)),a=Eu(zt(t,i,e));return!!(r!==s&&o!==a||r===0&&wu(n,t,e)||s===0&&wu(n,i,e)||o===0&&wu(t,n,i)||a===0&&wu(t,e,i))}function wu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Eu(n){return n>0?1:n<0?-1:0}function GE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&i1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Sl(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function VE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function r1(n,e){const t=Tp(n.i,n.x,n.y),i=Tp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function av(n,e,t,i){const r=Tp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function wl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function WE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class XE{static triangulate(e,t,i=2){return CE(e,t,i)}}class To{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return To.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];lv(e),uv(i,e);let o=e.length;t.forEach(lv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,uv(i,t[l]);const a=XE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function lv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function uv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class mf extends Xt{constructor(e=new jm([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new mt(r,3)),this.setAttribute("uv",new mt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:YE;let x,y=!1,T,w,v,S;if(d){x=d.getSpacedPoints(c),y=!0,f=!1;const ie=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(c,ie),w=new z,v=new z,S=new z}f||(_=0,p=0,m=0,M=0);const I=a.extractPoints(u);let b=I.shape;const L=I.holes;if(!To.isClockWise(b)){b=b.reverse();for(let ie=0,le=L.length;ie<le;ie++){const he=L[ie];To.isClockWise(he)&&(L[ie]=he.reverse())}}function N(ie){const he=10000000000000001e-36;let ue=ie[0];for(let de=1;de<=ie.length;de++){const ke=de%ie.length,Ae=ie[ke],$e=Ae.x-ue.x,qe=Ae.y-ue.y,je=$e*$e+qe*qe,G=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(ue.x),Math.abs(ue.y)),Et=he*G*G;if(je<=Et){ie.splice(ke,1),de--;continue}ue=Ae}}N(b),L.forEach(N);const C=L.length,H=b;for(let ie=0;ie<C;ie++){const le=L[ie];b=b.concat(le)}function X(ie,le,he){return le||gt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(le,he)}const B=b.length;function W(ie,le,he){let ue,de,ke;const Ae=ie.x-le.x,$e=ie.y-le.y,qe=he.x-ie.x,je=he.y-ie.y,G=Ae*Ae+$e*$e,Et=Ae*je-$e*qe;if(Math.abs(Et)>Number.EPSILON){const Ke=Math.sqrt(G),pt=Math.sqrt(qe*qe+je*je),Ee=le.x-$e/Ke,lt=le.y+Ae/Ke,Pe=he.x-je/pt,Ye=he.y+qe/pt,R=((Pe-Ee)*je-(Ye-lt)*qe)/(Ae*je-$e*qe);ue=Ee+Ae*R-ie.x,de=lt+$e*R-ie.y;const E=ue*ue+de*de;if(E<=2)return new pe(ue,de);ke=Math.sqrt(E/2)}else{let Ke=!1;Ae>Number.EPSILON?qe>Number.EPSILON&&(Ke=!0):Ae<-Number.EPSILON?qe<-Number.EPSILON&&(Ke=!0):Math.sign($e)===Math.sign(je)&&(Ke=!0),Ke?(ue=-$e,de=Ae,ke=Math.sqrt(G)):(ue=Ae,de=$e,ke=Math.sqrt(G/2))}return new pe(ue/ke,de/ke)}const O=[];for(let ie=0,le=H.length,he=le-1,ue=ie+1;ie<le;ie++,he++,ue++)he===le&&(he=0),ue===le&&(ue=0),O[ie]=W(H[ie],H[he],H[ue]);const $=[];let Q,me=O.concat();for(let ie=0,le=C;ie<le;ie++){const he=L[ie];Q=[];for(let ue=0,de=he.length,ke=de-1,Ae=ue+1;ue<de;ue++,ke++,Ae++)ke===de&&(ke=0),Ae===de&&(Ae=0),Q[ue]=W(he[ue],he[ke],he[Ae]);$.push(Q),me=me.concat(Q)}let Ie;if(_===0)Ie=To.triangulateShape(H,L);else{const ie=[],le=[];for(let he=0;he<_;he++){const ue=he/_,de=p*Math.cos(ue*Math.PI/2),ke=m*Math.sin(ue*Math.PI/2)+M;for(let Ae=0,$e=H.length;Ae<$e;Ae++){const qe=X(H[Ae],O[Ae],ke);Ue(qe.x,qe.y,-de),ue===0&&ie.push(qe)}for(let Ae=0,$e=C;Ae<$e;Ae++){const qe=L[Ae];Q=$[Ae];const je=[];for(let G=0,Et=qe.length;G<Et;G++){const Ke=X(qe[G],Q[G],ke);Ue(Ke.x,Ke.y,-de),ue===0&&je.push(Ke)}ue===0&&le.push(je)}}Ie=To.triangulateShape(ie,le)}const te=Ie.length,ge=m+M;for(let ie=0;ie<B;ie++){const le=f?X(b[ie],me[ie],ge):b[ie];y?(v.copy(T.normals[0]).multiplyScalar(le.x),w.copy(T.binormals[0]).multiplyScalar(le.y),S.copy(x[0]).add(v).add(w),Ue(S.x,S.y,S.z)):Ue(le.x,le.y,0)}for(let ie=1;ie<=c;ie++)for(let le=0;le<B;le++){const he=f?X(b[le],me[le],ge):b[le];y?(v.copy(T.normals[ie]).multiplyScalar(he.x),w.copy(T.binormals[ie]).multiplyScalar(he.y),S.copy(x[ie]).add(v).add(w),Ue(S.x,S.y,S.z)):Ue(he.x,he.y,h/c*ie)}for(let ie=_-1;ie>=0;ie--){const le=ie/_,he=p*Math.cos(le*Math.PI/2),ue=m*Math.sin(le*Math.PI/2)+M;for(let de=0,ke=H.length;de<ke;de++){const Ae=X(H[de],O[de],ue);Ue(Ae.x,Ae.y,h+he)}for(let de=0,ke=L.length;de<ke;de++){const Ae=L[de];Q=$[de];for(let $e=0,qe=Ae.length;$e<qe;$e++){const je=X(Ae[$e],Q[$e],ue);y?Ue(je.x,je.y+x[c-1].y,x[c-1].x+he):Ue(je.x,je.y,h+he)}}}Te(),we();function Te(){const ie=r.length/3;if(f){let le=0,he=B*le;for(let ue=0;ue<te;ue++){const de=Ie[ue];Qe(de[2]+he,de[1]+he,de[0]+he)}le=c+_*2,he=B*le;for(let ue=0;ue<te;ue++){const de=Ie[ue];Qe(de[0]+he,de[1]+he,de[2]+he)}}else{for(let le=0;le<te;le++){const he=Ie[le];Qe(he[2],he[1],he[0])}for(let le=0;le<te;le++){const he=Ie[le];Qe(he[0]+B*c,he[1]+B*c,he[2]+B*c)}}i.addGroup(ie,r.length/3-ie,0)}function we(){const ie=r.length/3;let le=0;ve(H,le),le+=H.length;for(let he=0,ue=L.length;he<ue;he++){const de=L[he];ve(de,le),le+=de.length}i.addGroup(ie,r.length/3-ie,1)}function ve(ie,le){let he=ie.length;for(;--he>=0;){const ue=he;let de=he-1;de<0&&(de=ie.length-1);for(let ke=0,Ae=c+_*2;ke<Ae;ke++){const $e=B*ke,qe=B*(ke+1),je=le+ue+$e,G=le+de+$e,Et=le+de+qe,Ke=le+ue+qe;Ne(je,G,Et,Ke)}}}function Ue(ie,le,he){l.push(ie),l.push(le),l.push(he)}function Qe(ie,le,he){We(ie),We(le),We(he);const ue=r.length/3,de=g.generateTopUV(i,r,ue-3,ue-2,ue-1);Ve(de[0]),Ve(de[1]),Ve(de[2])}function Ne(ie,le,he,ue){We(ie),We(le),We(ue),We(le),We(he),We(ue);const de=r.length/3,ke=g.generateSideWallUV(i,r,de-6,de-3,de-2,de-1);Ve(ke[0]),Ve(ke[1]),Ve(ke[3]),Ve(ke[1]),Ve(ke[2]),Ve(ke[3])}function We(ie){r.push(l[ie*3+0]),r.push(l[ie*3+1]),r.push(l[ie*3+2])}function Ve(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return qE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Sp[r.type]().fromJSON(r)),new mf(i,e.options)}}const YE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new pe(s,o),new pe(a,l),new pe(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],M=e[s*3],_=e[s*3+1],d=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new pe(o,1-l),new pe(u,1-h),new pe(f,1-m),new pe(M,1-d)]:[new pe(a,1-l),new pe(c,1-h),new pe(p,1-m),new pe(_,1-d)]}};function qE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class e0 extends Zm{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new e0(e.radius,e.detail)}}class ii extends Xt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],m=[],M=[],_=[];for(let d=0;d<c;d++){const g=d*f-o;for(let x=0;x<u;x++){const y=x*h-s;m.push(y,-g,0),M.push(0,0,1),_.push(x/a),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const x=g+u*d,y=g+u*(d+1),T=g+1+u*(d+1),w=g+1+u*d;p.push(x,y,w),p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class t0 extends Xt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const f=(t-e)/r,p=new z,m=new pe;for(let M=0;M<=r;M++){for(let _=0;_<=i;_++){const d=s+_/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}h+=f}for(let M=0;M<r;M++){const _=M*(i+1);for(let d=0;d<i;d++){const g=d+_,x=g,y=g+i+1,T=g+i+2,w=g+1;a.push(x,y,w),a.push(y,T,w)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t0(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class St extends Xt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new z,f=new z,p=[],m=[],M=[],_=[];for(let d=0;d<=i;d++){const g=[],x=d/i,y=o+x*a,T=e*Math.cos(y),w=Math.sqrt(e*e-T*T);let v=0;d===0&&o===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const I=S/t,b=r+I*s;h.x=-w*Math.cos(b),h.y=T,h.z=w*Math.sin(b),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),_.push(I+v,1-x),g.push(u++)}c.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const x=c[d][g+1],y=c[d][g],T=c[d+1][g],w=c[d+1][g+1];(d!==0||o>0)&&p.push(x,y,w),(d!==i-1||l<Math.PI)&&p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Yo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(cv(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(cv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function In(n){const e={};for(let t=0;t<n.length;t++){const i=Yo(n[t]);for(const r in i)e[r]=i[r]}return e}function cv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $E(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function s1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const El={clone:Yo,merge:In};var KE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KE,this.fragmentShader=ZE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yo(e.uniforms),this.uniformsGroups=$E(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class o1 extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qi extends er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class JE extends er{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ff,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fv extends er{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Re(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class QE extends er{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ff,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jE extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eT extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gf extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class a1 extends gf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const wh=new xt,hv=new z,dv=new z;class l1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;hv.setFromMatrixPosition(e.matrixWorld),t.position.copy(hv),dv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===_l||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Tu=new z,Au=new zi,Hi=new z;class u1 extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tu,Au,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tu,Au,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Tu,Au,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tu,Au,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new z,pv=new pe,mv=new pe;class ei extends u1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yp*2*Math.atan(Math.tan(Jf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,pv,mv),t.subVectors(mv,pv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class tT extends l1{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}}class bu extends gf{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new tT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class n0 extends u1{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nT extends l1{constructor(){super(new n0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ap extends gf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new nT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const lo=-90,uo=1;class bp extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ei(lo,uo,e,t);r.layers=this.layers,this.add(r);const s=new ei(lo,uo,e,t);s.layers=this.layers,this.add(s);const o=new ei(lo,uo,e,t);o.layers=this.layers,this.add(o);const a=new ei(lo,uo,e,t);a.layers=this.layers,this.add(a);const l=new ei(lo,uo,e,t);l.layers=this.layers,this.add(l);const u=new ei(lo,uo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_l)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class iT extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class rT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function sT(){this._document.hidden===!1&&this.reset()}const gv=new xt;class oT{constructor(e,t,i=0,r=1/0){this.ray=new $m(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Xm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gv),this}intersectObject(e,t=!0,i=[]){return Cp(e,this,i,t),i.sort(vv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Cp(e[r],this,i,t);return i.sort(vv),i}}function vv(n,e){return n.distance-e.distance}function Cp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Cp(s[o],e,t,!0)}}function _v(n,e,t,i){const r=aT(i);switch(t){case Iy:return n*e;case Bm:return n*e/r.components*r.byteLength;case Hm:return n*e/r.components*r.byteLength;case zs:return n*e*2/r.components*r.byteLength;case Gm:return n*e*2/r.components*r.byteLength;case Dy:return n*e*3/r.components*r.byteLength;case $i:return n*e*4/r.components*r.byteLength;case Vm:return n*e*4/r.components*r.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xd:case qd:return Math.max(n,16)*Math.max(e,8)/4;case Wd:case Yd:return Math.max(n,8)*Math.max(e,8)/2;case $d:case Kd:case Jd:case Qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zd:case Uc:case jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ep:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case np:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ip:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case op:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ap:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case up:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pp:case mp:case gp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vp:case _p:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fc:case xp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aT(n){switch(n){case ti:case Ry:return{byteLength:1,components:1};case vl:case Py:case zn:return{byteLength:2,components:1};case zm:case km:return{byteLength:2,components:4};case ji:case Om:case Ii:return{byteLength:4,components:1};case Ly:case Ny:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pm}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function c1(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lT(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],M=h[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,h[f]=M)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const M=h[p];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var uT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cT=`#ifdef USE_ALPHAHASH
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
#endif`,fT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mT=`#ifdef USE_AOMAP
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
#endif`,gT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vT=`#ifdef USE_BATCHING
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
#endif`,_T=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,MT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ST=`#ifdef USE_IRIDESCENCE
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
#endif`,wT=`#ifdef USE_BUMPMAP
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
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,LT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,NT=`#define PI 3.141592653589793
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
} // validated`,IT=`vec3 transformedNormal = objectNormal;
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
#endif`,DT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zT="gl_FragColor = linearToOutputTexel( gl_FragColor );",kT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BT=`#ifdef USE_ENVMAP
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
#endif`,HT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,GT=`#ifdef USE_ENVMAP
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
#endif`,VT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WT=`#ifdef USE_ENVMAP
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
#endif`,XT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$T=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KT=`#ifdef USE_GRADIENTMAP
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
}`,ZT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,QT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e2=`#ifdef USE_ENVMAP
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
#endif`,t2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s2=`PhysicalMaterial material;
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
#endif`,o2=`uniform sampler2D dfgLUT;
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
}`,a2=`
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
#endif`,l2=`#if defined( RE_IndirectDiffuse )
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
#endif`,u2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_2=`#if defined( USE_POINTS_UV )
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
#endif`,x2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S2=`#if defined( USE_MORPHCOLORS )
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
#endif`,w2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E2=`#ifdef USE_MORPHTARGETS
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
#endif`,T2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L2=`#ifdef USE_NORMALMAP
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
#endif`,N2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q2=`float getShadowMask() {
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
}`,$2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K2=`#ifdef USE_SKINNING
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
#endif`,Z2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J2=`#ifdef USE_SKINNING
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
#endif`,Q2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nA=`#ifdef USE_TRANSMISSION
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
#endif`,iA=`#ifdef USE_TRANSMISSION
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
#endif`,rA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uA=`uniform sampler2D t2D;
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
}`,cA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fA=`uniform float backgroundBlurriness;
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
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pA=`#include <common>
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
}`,mA=`#if DEPTH_PACKING == 3200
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
}`,gA=`#define DISTANCE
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
}`,vA=`#define DISTANCE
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
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yA=`uniform float scale;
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
}`,MA=`uniform vec3 diffuse;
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
}`,SA=`#include <common>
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
}`,wA=`uniform vec3 diffuse;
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
}`,EA=`#define LAMBERT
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
}`,TA=`#define LAMBERT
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
}`,AA=`#define MATCAP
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
}`,bA=`#define MATCAP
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
}`,CA=`#define NORMAL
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
}`,RA=`#define NORMAL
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
}`,PA=`#define PHONG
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
}`,LA=`#define PHONG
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
}`,NA=`#define STANDARD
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
}`,IA=`#define STANDARD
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
}`,DA=`#define TOON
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
}`,UA=`#define TOON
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
}`,FA=`uniform float size;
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
}`,OA=`uniform vec3 diffuse;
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
}`,zA=`#include <common>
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
}`,kA=`uniform vec3 color;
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
}`,BA=`uniform float rotation;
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
}`,HA=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:uT,alphahash_pars_fragment:cT,alphamap_fragment:fT,alphamap_pars_fragment:hT,alphatest_fragment:dT,alphatest_pars_fragment:pT,aomap_fragment:mT,aomap_pars_fragment:gT,batching_pars_vertex:vT,batching_vertex:_T,begin_vertex:xT,beginnormal_vertex:yT,bsdfs:MT,iridescence_fragment:ST,bumpmap_pars_fragment:wT,clipping_planes_fragment:ET,clipping_planes_pars_fragment:TT,clipping_planes_pars_vertex:AT,clipping_planes_vertex:bT,color_fragment:CT,color_pars_fragment:RT,color_pars_vertex:PT,color_vertex:LT,common:NT,defaultnormal_vertex:IT,displacementmap_pars_vertex:DT,displacementmap_vertex:UT,emissivemap_fragment:FT,emissivemap_pars_fragment:OT,colorspace_fragment:zT,colorspace_pars_fragment:kT,envmap_fragment:BT,envmap_common_pars_fragment:HT,envmap_pars_fragment:GT,envmap_pars_vertex:VT,envmap_physical_pars_fragment:e2,envmap_vertex:WT,fog_vertex:XT,fog_pars_vertex:YT,fog_fragment:qT,fog_pars_fragment:$T,gradientmap_pars_fragment:KT,lightmap_pars_fragment:ZT,lights_lambert_fragment:JT,lights_lambert_pars_fragment:QT,lights_pars_begin:jT,lights_toon_fragment:t2,lights_toon_pars_fragment:n2,lights_phong_fragment:i2,lights_phong_pars_fragment:r2,lights_physical_fragment:s2,lights_physical_pars_fragment:o2,lights_fragment_begin:a2,lights_fragment_maps:l2,lights_fragment_end:u2,lightprobes_pars_fragment:c2,logdepthbuf_fragment:f2,logdepthbuf_pars_fragment:h2,logdepthbuf_pars_vertex:d2,logdepthbuf_vertex:p2,map_fragment:m2,map_pars_fragment:g2,map_particle_fragment:v2,map_particle_pars_fragment:_2,metalnessmap_fragment:x2,metalnessmap_pars_fragment:y2,morphinstance_vertex:M2,morphcolor_vertex:S2,morphnormal_vertex:w2,morphtarget_pars_vertex:E2,morphtarget_vertex:T2,normal_fragment_begin:A2,normal_fragment_maps:b2,normal_pars_fragment:C2,normal_pars_vertex:R2,normal_vertex:P2,normalmap_pars_fragment:L2,clearcoat_normal_fragment_begin:N2,clearcoat_normal_fragment_maps:I2,clearcoat_pars_fragment:D2,iridescence_pars_fragment:U2,opaque_fragment:F2,packing:O2,premultiplied_alpha_fragment:z2,project_vertex:k2,dithering_fragment:B2,dithering_pars_fragment:H2,roughnessmap_fragment:G2,roughnessmap_pars_fragment:V2,shadowmap_pars_fragment:W2,shadowmap_pars_vertex:X2,shadowmap_vertex:Y2,shadowmask_pars_fragment:q2,skinbase_vertex:$2,skinning_pars_vertex:K2,skinning_vertex:Z2,skinnormal_vertex:J2,specularmap_fragment:Q2,specularmap_pars_fragment:j2,tonemapping_fragment:eA,tonemapping_pars_fragment:tA,transmission_fragment:nA,transmission_pars_fragment:iA,uv_pars_fragment:rA,uv_pars_vertex:sA,uv_vertex:oA,worldpos_vertex:aA,background_vert:lA,background_frag:uA,backgroundCube_vert:cA,backgroundCube_frag:fA,cube_vert:hA,cube_frag:dA,depth_vert:pA,depth_frag:mA,distance_vert:gA,distance_frag:vA,equirect_vert:_A,equirect_frag:xA,linedashed_vert:yA,linedashed_frag:MA,meshbasic_vert:SA,meshbasic_frag:wA,meshlambert_vert:EA,meshlambert_frag:TA,meshmatcap_vert:AA,meshmatcap_frag:bA,meshnormal_vert:CA,meshnormal_frag:RA,meshphong_vert:PA,meshphong_frag:LA,meshphysical_vert:NA,meshphysical_frag:IA,meshtoon_vert:DA,meshtoon_frag:UA,points_vert:FA,points_frag:OA,shadow_vert:zA,shadow_frag:kA,sprite_vert:BA,sprite_frag:HA},De={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Xi={basic:{uniforms:In([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:In([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:In([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:In([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:In([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Re(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:In([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:In([De.points,De.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:In([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:In([De.common,De.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:In([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:In([De.sprite,De.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:In([De.common,De.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:In([De.lights,De.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Xi.physical={uniforms:In([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Cu={r:0,b:0,g:0},GA=new xt,f1=new et;f1.set(-1,0,0,0,1,0,0,0,1);function VA(n,e,t,i,r,s){const o=new Re(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function p(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const y=g.backgroundBlurriness>0;x=e.get(x,y)}return x}function m(g){let x=!1;const y=p(g);y===null?_(o,a):y&&y.isColor&&(_(y,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(g,x){const y=p(x);y&&y.isCubeTexture?(u===void 0&&(u=new at(new Xs(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Yo(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(GA.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(f1),u.material.toneMapped=dt.getTransfer(y.colorSpace)!==Mt,(c!==y||h!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new at(new ii(2,2),new Fn({name:"BackgroundMaterial",uniforms:Yo(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=dt.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function _(g,x){g.getRGB(Cu,s1(n)),t.buffers.color.setClear(Cu.r,Cu.g,Cu.b,x,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),a=x,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,_(o,a)},render:m,addToRenderList:M,dispose:d}}function WA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(L,F,N,C,H){let X=!1;const B=h(L,C,N,F);s!==B&&(s=B,u(s.object)),X=p(L,C,N,H),X&&m(L,C,N,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(L,F,N,C),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function h(L,F,N,C){const H=C.wireframe===!0;let X=i[F.id];X===void 0&&(X={},i[F.id]=X);const B=L.isInstancedMesh===!0?L.id:0;let W=X[B];W===void 0&&(W={},X[B]=W);let O=W[N.id];O===void 0&&(O={},W[N.id]=O);let $=O[H];return $===void 0&&($=f(l()),O[H]=$),$}function f(L){const F=[],N=[],C=[];for(let H=0;H<t;H++)F[H]=0,N[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:C,object:L,attributes:{},index:null}}function p(L,F,N,C){const H=s.attributes,X=F.attributes;let B=0;const W=N.getAttributes();for(const O in W)if(W[O].location>=0){const Q=H[O];let me=X[O];if(me===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(me=L.instanceColor)),Q===void 0||Q.attribute!==me||me&&Q.data!==me.data)return!0;B++}return s.attributesNum!==B||s.index!==C}function m(L,F,N,C){const H={},X=F.attributes;let B=0;const W=N.getAttributes();for(const O in W)if(W[O].location>=0){let Q=X[O];Q===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));const me={};me.attribute=Q,Q&&Q.data&&(me.data=Q.data),H[O]=me,B++}s.attributes=H,s.attributesNum=B,s.index=C}function M(){const L=s.newAttributes;for(let F=0,N=L.length;F<N;F++)L[F]=0}function _(L){d(L,0)}function d(L,F){const N=s.newAttributes,C=s.enabledAttributes,H=s.attributeDivisors;N[L]=1,C[L]===0&&(n.enableVertexAttribArray(L),C[L]=1),H[L]!==F&&(n.vertexAttribDivisor(L,F),H[L]=F)}function g(){const L=s.newAttributes,F=s.enabledAttributes;for(let N=0,C=F.length;N<C;N++)F[N]!==L[N]&&(n.disableVertexAttribArray(N),F[N]=0)}function x(L,F,N,C,H,X,B){B===!0?n.vertexAttribIPointer(L,F,N,H,X):n.vertexAttribPointer(L,F,N,C,H,X)}function y(L,F,N,C){M();const H=C.attributes,X=N.getAttributes(),B=F.defaultAttributeValues;for(const W in X){const O=X[W];if(O.location>=0){let $=H[W];if($===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){const Q=$.normalized,me=$.itemSize,Ie=e.get($);if(Ie===void 0)continue;const te=Ie.buffer,ge=Ie.type,Te=Ie.bytesPerElement,we=ge===n.INT||ge===n.UNSIGNED_INT||$.gpuType===Om;if($.isInterleavedBufferAttribute){const ve=$.data,Ue=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Qe=$.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ne=0;Ne<O.locationSize;Ne++)d(O.location+Ne,ve.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ne=0;Ne<O.locationSize;Ne++)_(O.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ne=0;Ne<O.locationSize;Ne++)x(O.location+Ne,me/O.locationSize,ge,Q,Ue*Te,(Qe+me/O.locationSize*Ne)*Te,we)}else{if($.isInstancedBufferAttribute){for(let ve=0;ve<O.locationSize;ve++)d(O.location+ve,$.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ve=0;ve<O.locationSize;ve++)_(O.location+ve);n.bindBuffer(n.ARRAY_BUFFER,te);for(let ve=0;ve<O.locationSize;ve++)x(O.location+ve,me/O.locationSize,ge,Q,me*Te,me/O.locationSize*ve*Te,we)}}else if(B!==void 0){const Q=B[W];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(O.location,Q);break;case 3:n.vertexAttrib3fv(O.location,Q);break;case 4:n.vertexAttrib4fv(O.location,Q);break;default:n.vertexAttrib1fv(O.location,Q)}}}}g()}function T(){I();for(const L in i){const F=i[L];for(const N in F){const C=F[N];for(const H in C){const X=C[H];for(const B in X)c(X[B].object),delete X[B];delete C[H]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;const F=i[L.id];for(const N in F){const C=F[N];for(const H in C){const X=C[H];for(const B in X)c(X[B].object),delete X[B];delete C[H]}}delete i[L.id]}function v(L){for(const F in i){const N=i[F];for(const C in N){const H=N[C];if(H[L.id]===void 0)continue;const X=H[L.id];for(const B in X)c(X[B].object),delete X[B];delete H[L.id]}}}function S(L){for(const F in i){const N=i[F],C=L.isInstancedMesh===!0?L.id:0,H=N[C];if(H!==void 0){for(const X in H){const B=H[X];for(const W in B)c(B[W].object),delete B[W];delete H[X]}delete N[C],Object.keys(N).length===0&&delete i[F]}}}function I(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:_,disableUnusedAttributes:g}}function XA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function YA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==$i&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const S=v===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ti&&v!==Ii&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,maxSamples:T,samples:w}}function qA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ur,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,M=h.clipIntersection,_=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!_)s?c(null):u();else{const g=s?0:i,x=g*4;let y=d.clippingState||null;l.value=y,y=c(m,f,x,p);for(let T=0;T!==x;++T)y[T]=t[T];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,m){const M=h!==null?h.length:0;let _=null;if(M!==0){if(_=l.value,m!==!0||_===null){const d=p+M*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(_===null||_.length<d)&&(_=new Float32Array(d));for(let x=0,y=p;x!==M;++x,y+=4)o.copy(h[x]).applyMatrix4(g,a),o.normal.toArray(_,y),_[y+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,_}}class i0 extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $y(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xs(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:Yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Ps});s.uniforms.tEquirect.value=t;const o=new at(r,s),a=t.minFilter;return t.minFilter===Wr&&(t.minFilter=Wn),new bp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const xv=256,$A=3,KA=20,h1=256,d1=16,ZA=3,JA=new z,QA=new Re;class Tl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bp(1,10,null),this._boxMesh=new at(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=JA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(QA));const _=new bp(i,r,c);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xv,Gw(e))}_fromTexture(e,t){e.mapping===Ho||e.mapping===ml?this._setSize(e.image.length===0?xv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=yv(e,!1,!1),i=Math.log2(e)-$A;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ho||e.mapping===ml?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jA(),this._integrationMaterial=e3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/d1);for(let o=0;o<=i;o++){const a=Tl.lodToRoughness(o,i);if(o>i-ZA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(h1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function yv(n,e,t){return new i0(n,{minFilter:Wr,generateMipmaps:e,type:zn,colorSpace:Oc,depthBuffer:t})}function Il(n,e,t){return new Fn({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Tn,blending:Ps,depthTest:!1,depthWrite:!1})}function jA(){return Il("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h1}u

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
	`)}function e3(){return Il("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d1}},`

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
	`)}function t3(){return Il("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${KA}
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
	`)}function Mv(){return Il("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sv(){return Il("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function n3(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===qf||p===$f)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const M=new i0(m.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",u),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===qf||p===$f,M=p===Ho||p===ml;if(m||M){let _=t.get(f);const d=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Tl(n)),_=m?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const g=f.image;return m&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new Tl(n)),_=m?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function a(f,p){return p===qf?f.mapping=Ho:p===$f&&(f.mapping=ml),f}function l(f){let p=0;const m=6;for(let M=0;M<m;M++)f[M]!==void 0&&p++;return p===m}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function i3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&oc("WebGLRenderer: "+i+" extension not supported."),r}}}function r3(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function c(m){const M=m.attributes;for(const _ in M)e.update(M[_],n.ARRAY_BUFFER)}function h(m){const M=m.index,_=m.attributes.position;let d=0;if(_===void 0)return;const g=M!==null?M.array.length:_.array.length/3-1,x=_.count>=65535?Xy:Wy,y=new x(Math.ceil(g/3)*6,1),T=y.array;if(M!==null){const v=M.array;d=M.version;for(let S=0,I=0;S<g;S+=3){const b=v[S+0],L=v[S+1],F=v[S+2];T[I++]=b,T[I++]=L,T[I++]=L,T[I++]=F,T[I++]=F,T[I++]=b}}else{d=_.version;for(let v=0,S=0;v<g;v+=3){const I=v+0,b=v+1,L=v+2;T[S++]=I,T[S++]=b,T[S++]=b,T[S++]=L,T[S++]=L,T[S++]=I}}y.version=d;const w=s.get(m);w&&e.remove(w),s.set(m,y)}function f(m){const M=s.get(m);if(M){const _=m.index;_!==null&&M.version<_.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function s3(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let M=0;for(let _=0;_<p;_++)M+=f[_];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function o3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function a3(n,e,t){const i=new WeakMap,r=new Ot;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),M===!0&&(y=2),_===!0&&(y=3);let T=a.attributes.position.count*y,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const v=new Float32Array(T*w*4*h),S=new Gy(v,T,w,h);S.type=Ii,S.needsUpdate=!0;const I=y*4;for(let L=0;L<h;L++){const F=d[L],N=g[L],C=x[L],H=T*w*4*L;for(let X=0;X<F.count;X++){const B=X*I;m===!0&&(r.fromBufferAttribute(F,X),v[H+B+0]=r.x,v[H+B+1]=r.y,v[H+B+2]=r.z,v[H+B+3]=0),M===!0&&(r.fromBufferAttribute(N,X),v[H+B+4]=r.x,v[H+B+5]=r.y,v[H+B+6]=r.z,v[H+B+7]=0),_===!0&&(r.fromBufferAttribute(C,X),v[H+B+8]=r.x,v[H+B+9]=r.y,v[H+B+10]=r.z,v[H+B+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new pe(T,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<u.length;_++)m+=u[_];const M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function l3(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const u3={[Lm]:"LINEAR_TONE_MAPPING",[Nm]:"REINHARD_TONE_MAPPING",[Im]:"CINEON_TONE_MAPPING",[hf]:"ACES_FILMIC_TONE_MAPPING",[Um]:"AGX_TONE_MAPPING",[Fm]:"NEUTRAL_TONE_MAPPING",[Dm]:"CUSTOM_TONE_MAPPING"};function c3(n,e,t,i,r,s){const o=new kn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Xt;c.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new mt([0,2,0,0,2,0],2));const h=new o1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new at(c,h),p=new n0(-1,1,1,-1,0,1);let m=null,M=null,_=!1,d,g=null,x=[],y=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<x.length;v++){const S=x[v];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){x=T,y=x.length>0&&x[0].isRenderPass===!0;const w=o.width,v=o.height;x.length>0&&a===null&&(a=new kn(w,v,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new kn(w,v,{type:zn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(I=>I.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Wo(w,v),s===!0&&(u.format=Xr,u.type=Go)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let I=0;I<x.length;I++){const b=x[I];b.setSize&&b.setSize(w,v),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(T,w){if(_||T.toneMapping===_r&&x.length===0)return!1;if(g=w,w!==null){const v=w.width,S=w.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return y===!1&&T.setRenderTarget(o),d=T.toneMapping,T.toneMapping=_r,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=d,_=!0;let v=o,S=a;for(let I=0;I<x.length;I++){const b=x[I];b.enabled!==!1&&(b.render(T,S,v,w),b.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(m!==T.outputColorSpace||M!==T.toneMapping){m=T.outputColorSpace,M=T.toneMapping,h.defines={},dt.getTransfer(m)===Mt&&(h.defines.SRGB_TRANSFER="");const I=u3[M];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(g),T.render(f,p),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const p1=new An,m1=new Wo(1,1),g1=new Ky(1),v1=new Gy,_1=new $w,x1=new $y,wv=[],Ev=[],Tv=new Float32Array(16),Av=new Float32Array(9),bv=new Float32Array(4);function jo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=wv[r];if(s===void 0&&(s=new Float32Array(r),wv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vf(n,e){let t=Ev[e];t===void 0&&(t=new Int32Array(e),Ev[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function h3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function d3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function p3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function m3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;bv.set(i),n.uniformMatrix2fv(this.addr,!1,bv),nn(t,i)}}function g3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Av.set(i),n.uniformMatrix3fv(this.addr,!1,Av),nn(t,i)}}function v3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Tv.set(i),n.uniformMatrix4fv(this.addr,!1,Tv),nn(t,i)}}function _3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function x3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function y3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function M3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function S3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function w3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function E3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function T3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function _f(n){return n.version===0&&(n.compareFunction=Oy,n.needsUpdate=!0),n}function A3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=_f(m1):s=p1,t.setTexture2D(e||s,r)}function b3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_1,r)}function C3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=_f(g1):s=x1,t.setTextureCube(e||s,r)}function R3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||v1,r)}function P3(n){switch(n){case 5126:return f3;case 35664:return h3;case 35665:return d3;case 35666:return p3;case 35674:return m3;case 35675:return g3;case 35676:return v3;case 5124:case 35670:return _3;case 35667:case 35671:return x3;case 35668:case 35672:return y3;case 35669:case 35673:return M3;case 5125:return S3;case 36294:return w3;case 36295:return E3;case 36296:return T3;case 35678:case 36198:case 36298:case 36306:case 35682:return A3;case 35679:case 36299:case 36307:return b3;case 35680:case 36300:case 36308:case 36293:return C3;case 36289:case 36303:case 36311:case 36292:return R3}}function L3(n,e){n.uniform1fv(this.addr,e)}function N3(n,e){const t=jo(e,this.size,2);n.uniform2fv(this.addr,t)}function I3(n,e){const t=jo(e,this.size,3);n.uniform3fv(this.addr,t)}function D3(n,e){const t=jo(e,this.size,4);n.uniform4fv(this.addr,t)}function U3(n,e){const t=jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function F3(n,e){const t=jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function O3(n,e){const t=jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z3(n,e){n.uniform1iv(this.addr,e)}function k3(n,e){n.uniform2iv(this.addr,e)}function B3(n,e){n.uniform3iv(this.addr,e)}function H3(n,e){n.uniform4iv(this.addr,e)}function G3(n,e){n.uniform1uiv(this.addr,e)}function V3(n,e){n.uniform2uiv(this.addr,e)}function W3(n,e){n.uniform3uiv(this.addr,e)}function X3(n,e){n.uniform4uiv(this.addr,e)}function Y3(n,e,t){const i=this.cache,r=e.length,s=vf(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=_f(m1):o=p1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function q3(n,e,t){const i=this.cache,r=e.length,s=vf(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||_1,s[o])}function $3(n,e,t){const i=this.cache,r=e.length,s=vf(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=_f(g1):o=x1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function K3(n,e,t){const i=this.cache,r=e.length,s=vf(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||v1,s[o])}function Z3(n){switch(n){case 5126:return L3;case 35664:return N3;case 35665:return I3;case 35666:return D3;case 35674:return U3;case 35675:return F3;case 35676:return O3;case 5124:case 35670:return z3;case 35667:case 35671:return k3;case 35668:case 35672:return B3;case 35669:case 35673:return H3;case 5125:return G3;case 36294:return V3;case 36295:return W3;case 36296:return X3;case 35678:case 36198:case 36298:case 36306:case 35682:return Y3;case 35679:case 36299:case 36307:return q3;case 35680:case 36300:case 36308:case 36293:return $3;case 36289:case 36303:case 36311:case 36292:return K3}}class J3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=P3(t.type)}}class Q3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z3(t.type)}}class j3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Eh=/(\w+)(\])?(\[|\.)?/g;function Cv(n,e){n.seq.push(e),n.map[e.id]=e}function eb(n,e,t){const i=n.name,r=i.length;for(Eh.lastIndex=0;;){const s=Eh.exec(i),o=Eh.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Cv(t,u===void 0?new J3(a,n,e):new Q3(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new j3(a),Cv(t,h)),t=h}}}class ac{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);eb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Rv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const tb=37297;let nb=0;function ib(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Pv=new et;function rb(n){dt._getMatrix(Pv,dt.workingColorSpace,n);const e=`mat3( ${Pv.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case zc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ib(n.getShaderSource(e),a)}else return s}function sb(n,e){const t=rb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ob={[Lm]:"Linear",[Nm]:"Reinhard",[Im]:"Cineon",[hf]:"ACESFilmic",[Um]:"AgX",[Fm]:"Neutral",[Dm]:"Custom"};function ab(n,e){const t=ob[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ru=new z;function lb(){dt.getLuminanceCoefficients(Ru);const n=Ru.x.toFixed(4),e=Ru.y.toFixed(4),t=Ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function cb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function La(n){return n!==""}function Nv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Iv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(n){return n.replace(hb,db)}function db(n,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rp(t)}const pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dv(n){return n.replace(pb,mb)}function mb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Uv(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const gb={[tc]:"SHADOWMAP_TYPE_PCF",[Ra]:"SHADOWMAP_TYPE_VSM"};function vb(n){return gb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _b={[ml]:"ENVMAP_MODE_REFRACTION"};function xb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_b[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yb={[ff]:"ENVMAP_BLENDING_MULTIPLY",[Aw]:"ENVMAP_BLENDING_MIX",[bw]:"ENVMAP_BLENDING_ADD"};function Mb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yb[n.combine]||"ENVMAP_BLENDING_NONE"}function Sb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=vb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=xb(t),h=Mb(t),f=ub(t),p=cb(s),m=r.createProgram();let M,_,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(La).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(La).join(`
`),_.length>0&&(_+=`
`)):(M=[Uv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),_=[Uv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?rt.tonemapping_pars_fragment:"",t.toneMapping!==_r?ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,sb("linearToOutputTexel",t.outputColorSpace),lb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),o=Rp(o),o=Nv(o,t),o=Iv(o,t),a=Rp(a),a=Nv(a,t),a=Iv(a,t),o=Dv(o),a=Dv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",t.glslVersion===Ig?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ig?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const g=d+M+o,x=d+_+a,y=Rv(r,r.VERTEX_SHADER,g),T=Rv(r,r.FRAGMENT_SHADER,x);r.attachShader(m,y),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(b){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(m)||"",F=r.getShaderInfoLog(y)||"",N=r.getShaderInfoLog(T)||"",C=L.trim(),H=F.trim(),X=N.trim();let B=!0,W=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,T);else{const O=Lv(r,y,"vertex"),$=Lv(r,T,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+C+`
`+O+`
`+$)}else C!==""?Je("WebGLProgram: Program Info Log:",C):(H===""||X==="")&&(W=!1);W&&(b.diagnostics={runnable:B,programLog:C,vertexShader:{log:H,prefix:M},fragmentShader:{log:X,prefix:_}})}r.deleteShader(y),r.deleteShader(T),v=new ac(r,m),S=fb(r,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(m,tb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}let wb=0;class Eb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Tb(e),t.set(e,i)),i}}class Tb{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}}function Ab(n){return n===zs||n===Uc||n===Fc}function bb(n,e,t,i,r,s){const o=new Xm,a=new Eb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,I,b,L,F){const N=b.fog,C=L.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||H,X),W=f[v.type];let O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));const $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Q=$!==void 0?$.length:0;let me=0;C.morphAttributes.position!==void 0&&(me=1),C.morphAttributes.normal!==void 0&&(me=2),C.morphAttributes.color!==void 0&&(me=3);let Ie,te,ge,Te;if(W){const xe=Xi[W];Ie=xe.vertexShader,te=xe.fragmentShader}else{Ie=v.vertexShader,te=v.fragmentShader;const xe=a.getVertexShaderStage(v),tt=a.getFragmentShaderStage(v);a.update(v,xe,tt),ge=xe.id,Te=tt.id}const we=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ue=L.isInstancedMesh===!0,Qe=L.isBatchedMesh===!0,Ne=!!v.map,We=!!v.matcap,Ve=!!B,ie=Ve&&B.isPMREMTexture===!0,le=!!v.aoMap,he=!!v.lightMap,ue=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,ke=!!v.displacementMap,Ae=!!v.emissiveMap,$e=!!v.metalnessMap,qe=!!v.roughnessMap,je=v.anisotropy>0,G=v.clearcoat>0,Et=v.diffuseRoughness>0,Ke=v.dispersion>0,pt=v.retroreflectivity>0,Ee=v.iridescence>0,lt=v.sheen>0,Pe=v.transmission>0,Ye=je&&!!v.anisotropyMap,R=G&&!!v.clearcoatMap,E=G&&!!v.clearcoatNormalMap,J=G&&!!v.clearcoatRoughnessMap,fe=Et&&!!v.diffuseRoughnessMap,ae=Ee&&!!v.iridescenceMap,ye=Ee&&!!v.iridescenceThicknessMap,Se=lt&&!!v.sheenColorMap,k=lt&&!!v.sheenRoughnessMap,q=!!v.specularMap,se=!!v.specularColorMap,D=!!v.specularIntensityMap,ne=Pe&&!!v.transmissionMap,P=Pe&&!!v.thicknessMap,Z=!!v.gradientMap,re=!!v.alphaMap,U=v.alphaTest>0,K=!!v.alphaHash,ce=!!v.extensions;let Y=_r;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Y=n.toneMapping);const _e=ie?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Oe={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:te,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Qe,batchingColor:Qe&&L._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&L.instanceColor!==null,instancingMorph:Ue&&L.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:We,envMap:Ve,envMapMode:Ve&&B.mapping,envMapPMREM:ie,envMapMaxLod:ie?_e.length-1:null,envMapSize:ie?_e[0].width:null,aoMap:le,lightMap:he,bumpMap:ue,normalMap:de,displacementMap:ke,emissiveMap:Ae,normalMapObjectSpace:de&&v.normalMapType===Pw,normalMapTangentSpace:de&&v.normalMapType===Vo,packedNormalMap:de&&v.normalMapType===Vo&&Ab(v.normalMap.format),metalnessMap:$e,roughnessMap:qe,anisotropy:je,anisotropyMap:Ye,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:J,diffuseRoughness:Et,diffuseRoughnessMap:fe,dispersion:Ke,retroreflection:pt,iridescence:Ee,iridescenceMap:ae,iridescenceThicknessMap:ye,sheen:lt,sheenColorMap:Se,sheenRoughnessMap:k,specularMap:q,specularColorMap:se,specularIntensityMap:D,transmission:Pe,transmissionMap:ne,thicknessMap:P,gradientMap:Z,opaque:v.transparent===!1&&v.blending===Ya&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:U,alphaHash:K,combine:v.combine,mapUv:Ne&&p(v.map.channel),aoMapUv:le&&p(v.aoMap.channel),lightMapUv:he&&p(v.lightMap.channel),bumpMapUv:ue&&p(v.bumpMap.channel),normalMapUv:de&&p(v.normalMap.channel),displacementMapUv:ke&&p(v.displacementMap.channel),emissiveMapUv:Ae&&p(v.emissiveMap.channel),metalnessMapUv:$e&&p(v.metalnessMap.channel),roughnessMapUv:qe&&p(v.roughnessMap.channel),anisotropyMapUv:Ye&&p(v.anisotropyMap.channel),clearcoatMapUv:R&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:k&&p(v.sheenRoughnessMap.channel),specularMapUv:q&&p(v.specularMap.channel),specularColorMapUv:se&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:ne&&p(v.transmissionMap.channel),thicknessMapUv:P&&p(v.thicknessMap.channel),alphaMapUv:re&&p(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(de||je),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(Ne||re),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ae&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Un,flipSided:v.side===Tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ce&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&v.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function M(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(_(S,v),d(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function d(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function g(v){const S=f[v.type];let I;if(S){const b=Xi[S];I=El.clone(b.uniforms)}else I=v.uniforms;return I}function x(v,S){let I=c.get(S);return I!==void 0?++I.usedTimes:(I=new Sb(n,S,v,r),u.push(I),c.set(S,I)),I}function y(v){if(--v.usedTimes===0){const S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:g,acquireProgram:x,releaseProgram:y,releaseShaderCache:T,programs:u,dispose:w}}function Cb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Rb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ov(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,M,_,d){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:_,group:d},n[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=m,g.materialVariant=o(f),g.groupOrder=M,g.renderOrder=f.renderOrder,g.z=_,g.group=d),e++,g}function l(f,p,m,M,_,d,g){g.reversedDepth===!0&&(_=-_);const x=a(f,p,m,M,_,d);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function u(f,p,m,M,_,d){const g=a(f,p,m,M,_,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(f,p){t.length>1&&t.sort(f||Rb),i.length>1&&i.sort(p||Fv),r.length>1&&r.sort(p||Fv)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function Pb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ov,n.set(i,[o])):r>=s.length?(o=new Ov,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Re};break;case"SpotLight":t={position:new z,direction:new z,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Nb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ib=0;function Db(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ub(n){const e=new Lb,t=Nb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new xt,o=new xt;function a(u){let c=0,h=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,m=0,M=0,_=0,d=0,g=0,x=0,y=0,T=0,w=0,v=0,S=0,I=0,b=0;u.sort(Db);for(let F=0,N=u.length;F<N;F++){const C=u[F],H=C.color,X=C.intensity,B=C.distance;let W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===zs?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=H.r*X,h+=H.g*X,f+=H.b*X;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],X);b++}else if(C.isSunLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,Q=t.get(C);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=W;const me=$.getViewportCount();for(let Ie=0;Ie<me;Ie++)i.sunShadowMatrix[M+Ie]=$.getMatrix(Ie),i.sunShadowCascade[M+Ie]=$._cascadeData[Ie];M+=me,m++}i.sun[p]=O,p++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,Q=t.get(C);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.directionalShadow[_]=Q,i.directionalShadowMap[_]=W,i.directionalShadowMatrix[_]=C.shadow.matrix,T++}i.directional[_]=O,_++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(H).multiplyScalar(X),O.distance=B,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[g]=O;const $=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,$.updateMatrices(C),C.castShadow&&I++),i.spotLightMatrix[g]=$.matrix,C.castShadow){const Q=t.get(C);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.spotShadow[g]=Q,i.spotShadowMap[g]=W,v++}g++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(H).multiplyScalar(X),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=O,x++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const $=C.shadow,Q=t.get(C);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,i.pointShadow[d]=Q,i.pointShadowMap[d]=W,i.pointShadowMatrix[d]=C.shadow.matrix,w++}i.point[d]=O,d++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(X),O.groundColor.copy(C.groundColor).multiplyScalar(X),i.hemi[y]=O,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const L=i.hash;(L.sunLength!==p||L.directionalLength!==_||L.pointLength!==d||L.spotLength!==g||L.rectAreaLength!==x||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==S||L.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=_,i.spot.length=g,i.rectArea.length=x,i.point.length=d,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=b,L.sunLength=p,L.directionalLength=_,L.pointLength=d,L.spotLength=g,L.rectAreaLength=x,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=S,L.numLightProbes=b,i.version=Ib++)}function l(u,c){let h=0,f=0,p=0,m=0,M=0,_=0;const d=c.matrixWorldInverse;for(let g=0,x=u.length;g<x;g++){const y=u[g];if(y.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),h++}else if(y.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),f++}else if(y.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const T=i.rectArea[M];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){const T=i.hemi[_];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),_++}}}return{setup:a,setupView:l,state:i}}function zv(n){const e=new Ub(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Fb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new zv(n),e.set(r,[a])):s>=o.length?(a=new zv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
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
}`,kb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Bb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],kv=new xt,xa=new z,Th=new z;function Hb(n,e,t){let i=new yl;const r=new pe,s=new pe,o=new Ot,a=new jE,l=new eT,u={},c=t.maxTextureSize,h={[Os]:Tn,[Tn]:Os,[Un]:Un},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Ob,fragmentShader:zb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new Xt;m.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new at(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let d=this.type;this.render=function(w,v,S){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Ty&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tc);const I=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ps),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=d!==this.type;N&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=w.length;C<H;C++){const X=w[C],B=X.shadow;if(B===void 0){Je("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const W=B.getFrameExtents();r.multiply(W),s.copy(B.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,B.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,B.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ra){if(X.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new kn(r.x,r.y,{format:zs,type:zn,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Wo(r.x,r.y,Ii),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=is,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn}else X.isPointLight?(B.map=new i0(r.x),B.map.depthTexture=new Ky(r.x,ji)):(B.map=new kn(r.x,r.y),B.map.depthTexture=new Wo(r.x,r.y,ji)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=is,this.type===tc?(B.map.depthTexture.compareFunction=O?Fy:Uy,B.map.depthTexture.minFilter=Wn,B.map.depthTexture.magFilter=Wn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,S);const Q=B.camera.layers.mask&4294967294?B.camera.layers:S.layers;for(let me=0;me<$;me++){const Ie=B.getCamera(me);if(X.isPointLight){const te=B.camera,ge=B.matrix,Te=X.distance||te.far;Te!==te.far&&(te.far=Te,te.updateProjectionMatrix()),xa.setFromMatrixPosition(X.matrixWorld),te.position.copy(xa),Th.copy(te.position),Th.add(kb[me]),te.up.copy(Bb[me]),te.lookAt(Th),te.updateMatrixWorld(),ge.makeTranslation(-xa.x,-xa.y,-xa.z),kv.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),B._frustum.setFromProjectionMatrix(kv,te.coordinateSystem,te.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,me),n.clear();else{me===0&&(n.setRenderTarget(B.map),n.clear());const te=B.getViewport(me);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),F.viewport(o)}i=B.getFrustum(me),y(v,S,Ie,X,Q,this.type)}B.isPointLightShadow!==!0&&this.type===Ra&&g(B,S),B.needsUpdate=!1}d=this.type,_.needsUpdate=!1,n.setRenderTarget(I,b,L)};function g(w,v){const S=e.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new kn(r.x,r.y,{format:zs,type:zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,S,f,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,S,p,M,null)}function x(w,v,S,I){let b=null;const L=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)b=L;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=b.uuid,N=v.uuid;let C=u[F];C===void 0&&(C={},u[F]=C);let H=C[N];H===void 0&&(H=b.clone(),C[N]=H,v.addEventListener("dispose",T)),b=H}if(b.visible=v.visible,b.wireframe=v.wireframe,I===Ra?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:h[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=n.properties.get(b);F.light=S}return b}function y(w,v,S,I,b,L){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Ra)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const C=e.update(w),H=w.material;if(Array.isArray(H)){const X=C.groups;for(let B=0,W=X.length;B<W;B++){const O=X[B],$=H[O.materialIndex];if($&&$.visible){const Q=x(w,$,I,L);w.onBeforeShadow(n,w,v,S,C,Q,O),n.renderBufferDirect(S,null,C,Q,w,O),w.onAfterShadow(n,w,v,S,C,Q,O)}}}else if(H.visible){const X=x(w,H,I,L);w.onBeforeShadow(n,w,v,S,C,X,null),n.renderBufferDirect(S,null,C,X,w,null),w.onAfterShadow(n,w,v,S,C,X,null)}}const N=w.children;for(let C=0,H=N.length;C<H;C++)y(N[C],v,S,I,b,L)}function T(w){w.target.removeEventListener("dispose",T);for(const S in u){const I=u[S],b=w.target.uuid;b in I&&(I[b].dispose(),delete I[b])}}}function Gb(n,e){function t(){let D=!1;const ne=new Ot;let P=null;const Z=new Ot(0,0,0,0);return{setMask:function(re){P!==re&&!D&&(n.colorMask(re,re,re,re),P=re)},setLocked:function(re){D=re},setClear:function(re,U,K,ce,Y){Y===!0&&(re*=ce,U*=ce,K*=ce),ne.set(re,U,K,ce),Z.equals(ne)===!1&&(n.clearColor(re,U,K,ce),Z.copy(ne))},reset:function(){D=!1,P=null,Z.set(-1,0,0,0)}}}function i(){let D=!1,ne=!1,P=null,Z=null,re=null;return{setReversed:function(U){if(ne!==U){const K=e.get("EXT_clip_control");U?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),ne=U;const ce=re;re=null,this.setClear(ce)}},getReversed:function(){return ne},setTest:function(U){U?ve(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(U){P!==U&&!D&&(n.depthMask(U),P=U)},setFunc:function(U){if(ne&&(U=Bw[U]),Z!==U){switch(U){case Fd:n.depthFunc(n.NEVER);break;case Od:n.depthFunc(n.ALWAYS);break;case zd:n.depthFunc(n.LESS);break;case pl:n.depthFunc(n.LEQUAL);break;case kd:n.depthFunc(n.EQUAL);break;case Bd:n.depthFunc(n.GEQUAL);break;case Hd:n.depthFunc(n.GREATER);break;case Gd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=U}},setLocked:function(U){D=U},setClear:function(U){re!==U&&(re=U,ne&&(U=1-U),n.clearDepth(U))},reset:function(){D=!1,P=null,Z=null,re=null,ne=!1}}}function r(){let D=!1,ne=null,P=null,Z=null,re=null,U=null,K=null,ce=null,Y=null;return{setTest:function(_e){D||(_e?ve(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(_e){ne!==_e&&!D&&(n.stencilMask(_e),ne=_e)},setFunc:function(_e,Oe,xe){(P!==_e||Z!==Oe||re!==xe)&&(n.stencilFunc(_e,Oe,xe),P=_e,Z=Oe,re=xe)},setOp:function(_e,Oe,xe){(U!==_e||K!==Oe||ce!==xe)&&(n.stencilOp(_e,Oe,xe),U=_e,K=Oe,ce=xe)},setLocked:function(_e){D=_e},setClear:function(_e){Y!==_e&&(n.clearStencil(_e),Y=_e)},reset:function(){D=!1,ne=null,P=null,Z=null,re=null,U=null,K=null,ce=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,m=[],M=null,_=!1,d=null,g=null,x=null,y=null,T=null,w=null,v=null,S=new Re(0,0,0),I=0,b=!1,L=null,F=null,N=null,C=null,H=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=W>=2);let $=null,Q={};const me=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),te=new Ot().fromArray(me),ge=new Ot().fromArray(Ie);function Te(D,ne,P,Z){const re=new Uint8Array(4),U=n.createTexture();n.bindTexture(D,U),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let K=0;K<P;K++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ne+K,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return U}const we={};we[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(pl),ue(!1),de(Pg),ve(n.CULL_FACE),le(Ps);function ve(D){c[D]!==!0&&(n.enable(D),c[D]=!0)}function Ue(D){c[D]!==!1&&(n.disable(D),c[D]=!1)}function Qe(D,ne){return f[D]!==ne?(n.bindFramebuffer(D,ne),f[D]=ne,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ne),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ne(D,ne){let P=m,Z=!1;if(D){P=p.get(ne),P===void 0&&(P=[],p.set(ne,P));const re=D.textures;if(P.length!==re.length||P[0]!==n.COLOR_ATTACHMENT0){for(let U=0,K=re.length;U<K;U++)P[U]=n.COLOR_ATTACHMENT0+U;P.length=re.length,Z=!0}}else P[0]!==n.BACK&&(P[0]=n.BACK,Z=!0);Z&&n.drawBuffers(P)}function We(D){return M!==D?(n.useProgram(D),M=D,!0):!1}const Ve={[fo]:n.FUNC_ADD,[uw]:n.FUNC_SUBTRACT,[cw]:n.FUNC_REVERSE_SUBTRACT};Ve[fw]=n.MIN,Ve[hw]=n.MAX;const ie={[dw]:n.ZERO,[pw]:n.ONE,[mw]:n.SRC_COLOR,[Ay]:n.SRC_ALPHA,[Mw]:n.SRC_ALPHA_SATURATE,[xw]:n.DST_COLOR,[vw]:n.DST_ALPHA,[gw]:n.ONE_MINUS_SRC_COLOR,[by]:n.ONE_MINUS_SRC_ALPHA,[yw]:n.ONE_MINUS_DST_COLOR,[_w]:n.ONE_MINUS_DST_ALPHA,[Sw]:n.CONSTANT_COLOR,[ww]:n.ONE_MINUS_CONSTANT_COLOR,[Ew]:n.CONSTANT_ALPHA,[Tw]:n.ONE_MINUS_CONSTANT_ALPHA};function le(D,ne,P,Z,re,U,K,ce,Y,_e){if(D===Ps){_===!0&&(Ue(n.BLEND),_=!1);return}if(_===!1&&(ve(n.BLEND),_=!0),D!==lw){if(D!==d||_e!==b){if((g!==fo||T!==fo)&&(n.blendEquation(n.FUNC_ADD),g=fo,T=fo),_e)switch(D){case Ya:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFunc(n.ONE,n.ONE);break;case Lg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ng:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lg:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ng:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",D);break}x=null,y=null,w=null,v=null,S.set(0,0,0),I=0,d=D,b=_e}return}re=re||ne,U=U||P,K=K||Z,(ne!==g||re!==T)&&(n.blendEquationSeparate(Ve[ne],Ve[re]),g=ne,T=re),(P!==x||Z!==y||U!==w||K!==v)&&(n.blendFuncSeparate(ie[P],ie[Z],ie[U],ie[K]),x=P,y=Z,w=U,v=K),(ce.equals(S)===!1||Y!==I)&&(n.blendColor(ce.r,ce.g,ce.b,Y),S.copy(ce),I=Y),d=D,b=!1}function he(D,ne){D.side===Un?Ue(n.CULL_FACE):ve(n.CULL_FACE);let P=D.side===Tn;ne&&(P=!P),ue(P),D.blending===Ya&&D.transparent===!1?le(Ps):le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const Z=D.stencilWrite;a.setTest(Z),Z&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function de(D){D!==ow?(ve(n.CULL_FACE),D!==F&&(D===Pg?n.cullFace(n.BACK):D===aw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),F=D}function ke(D){D!==N&&(B&&n.lineWidth(D),N=D)}function Ae(D,ne,P){D?(ve(n.POLYGON_OFFSET_FILL),(C!==ne||H!==P)&&(C=ne,H=P,o.getReversed()&&(ne=-ne,P=-P),n.polygonOffset(ne,P))):Ue(n.POLYGON_OFFSET_FILL)}function $e(D){D?ve(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function qe(D){D===void 0&&(D=n.TEXTURE0+X-1),$!==D&&(n.activeTexture(D),$=D)}function je(D,ne,P){P===void 0&&($===null?P=n.TEXTURE0+X-1:P=$);let Z=Q[P];Z===void 0&&(Z={type:void 0,texture:void 0},Q[P]=Z),(Z.type!==D||Z.texture!==ne)&&($!==P&&(n.activeTexture(P),$=P),n.bindTexture(D,ne||we[D]),Z.type=D,Z.texture=ne)}function G(){const D=Q[$];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Ke(){try{n.compressedTexImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function pt(){try{n.texSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Ee(){try{n.texSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function lt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Ye(){try{n.texStorage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function R(){try{n.texStorage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function E(){try{n.texImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function J(){try{n.texImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function fe(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function ae(D,ne){h[D]!==ne&&(n.pixelStorei(D,ne),h[D]=ne)}function ye(D){te.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),te.copy(D))}function Se(D){ge.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ge.copy(D))}function k(D,ne){let P=u.get(ne);P===void 0&&(P=new WeakMap,u.set(ne,P));let Z=P.get(D);Z===void 0&&(Z=n.getUniformBlockIndex(ne,D.name),n.uniformBlockBinding(ne,Z,Z),P.set(D,Z))}function q(D,ne,P){const re=u.get(ne).get(D);l[re]!==P&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,P),l[re]=P)}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},$=null,Q={},f={},l={},p=new WeakMap,m=[],M=null,_=!1,d=null,g=null,x=null,y=null,T=null,w=null,v=null,S=new Re(0,0,0),I=0,b=!1,L=null,F=null,N=null,C=null,H=null,te.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Ue,bindFramebuffer:Qe,drawBuffers:Ne,useProgram:We,setBlending:le,setMaterial:he,setFlipSided:ue,setCullFace:de,setLineWidth:ke,setPolygonOffset:Ae,setScissorTest:$e,activeTexture:qe,bindTexture:je,unbindTexture:G,compressedTexImage2D:Et,compressedTexImage3D:Ke,texImage2D:E,texImage3D:J,pixelStorei:ae,getParameter:fe,updateUBOMapping:k,uniformBlockBinding:q,texStorage2D:Ye,texStorage3D:R,texSubImage2D:pt,texSubImage3D:Ee,compressedTexSubImage2D:lt,compressedTexSubImage3D:Pe,scissor:ye,viewport:Se,reset:se}}function Vb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new pe,c=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,M=new FinalizationRegistry(R=>m.delete(R));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,E){return _?new OffscreenCanvas(R,E):kc("canvas")}function g(R,E,J){let fe=1;const ae=Ye(R);if((ae.width>J||ae.height>J)&&(fe=J/Math.max(ae.width,ae.height)),fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ye=Math.floor(fe*ae.width),Se=Math.floor(fe*ae.height);f===void 0&&(f=d(ye,Se));const k=E?d(ye,Se):f;return k.width=ye,k.height=Se,k.getContext("2d").drawImage(R,0,0,ye,Se),Je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ye+"x"+Se+")."),k}else return"data"in R&&Je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function x(R){return R.generateMipmaps}function y(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,E,J,fe,ae,ye=!1){if(R!==null){if(n[R]!==void 0)return n[R];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Se;fe&&(Se=e.get("EXT_texture_norm16"),Se||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=E;if(E===n.RED&&(J===n.FLOAT&&(k=n.R32F),J===n.HALF_FLOAT&&(k=n.R16F),J===n.UNSIGNED_BYTE&&(k=n.R8),J===n.UNSIGNED_SHORT&&Se&&(k=Se.R16_EXT),J===n.SHORT&&Se&&(k=Se.R16_SNORM_EXT)),E===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(k=n.R8UI),J===n.UNSIGNED_SHORT&&(k=n.R16UI),J===n.UNSIGNED_INT&&(k=n.R32UI),J===n.BYTE&&(k=n.R8I),J===n.SHORT&&(k=n.R16I),J===n.INT&&(k=n.R32I)),E===n.RG&&(J===n.FLOAT&&(k=n.RG32F),J===n.HALF_FLOAT&&(k=n.RG16F),J===n.UNSIGNED_BYTE&&(k=n.RG8),J===n.UNSIGNED_SHORT&&Se&&(k=Se.RG16_EXT),J===n.SHORT&&Se&&(k=Se.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(k=n.RG8UI),J===n.UNSIGNED_SHORT&&(k=n.RG16UI),J===n.UNSIGNED_INT&&(k=n.RG32UI),J===n.BYTE&&(k=n.RG8I),J===n.SHORT&&(k=n.RG16I),J===n.INT&&(k=n.RG32I)),E===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(k=n.RGB8UI),J===n.UNSIGNED_SHORT&&(k=n.RGB16UI),J===n.UNSIGNED_INT&&(k=n.RGB32UI),J===n.BYTE&&(k=n.RGB8I),J===n.SHORT&&(k=n.RGB16I),J===n.INT&&(k=n.RGB32I)),E===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),J===n.UNSIGNED_INT&&(k=n.RGBA32UI),J===n.BYTE&&(k=n.RGBA8I),J===n.SHORT&&(k=n.RGBA16I),J===n.INT&&(k=n.RGBA32I)),E===n.RGB&&(J===n.UNSIGNED_SHORT&&Se&&(k=Se.RGB16_EXT),J===n.SHORT&&Se&&(k=Se.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),E===n.RGBA){const q=ye?zc:dt.getTransfer(ae);J===n.FLOAT&&(k=n.RGBA32F),J===n.HALF_FLOAT&&(k=n.RGBA16F),J===n.UNSIGNED_BYTE&&(k=q===Mt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Se&&(k=Se.RGBA16_EXT),J===n.SHORT&&Se&&(k=Se.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function v(R,E){let J;return R?E===null||E===ji||E===Go?J=n.DEPTH24_STENCIL8:E===Ii?J=n.DEPTH32F_STENCIL8:E===vl&&(J=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===Go?J=n.DEPTH_COMPONENT24:E===Ii?J=n.DEPTH_COMPONENT32F:E===vl&&(J=n.DEPTH_COMPONENT16),J}function S(R,E){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==Wn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function I(R){const E=new WeakRef(R);i.get(R).__ref=E,m.add(E),M.register(R,E,E)}function b(R){const E=i.get(R).__ref;E!==void 0&&(m.delete(E),M.unregister(E))}function L(R){N(R.target)}function F(R){C(R.target)}function N(R){R.removeEventListener("dispose",L),b(R),X(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&h.delete(R)}function C(R){R.removeEventListener("dispose",F),b(R),W(R)}function H(){for(const R of m){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):N(E))}m.clear(),h.clear()}function X(R){const E=i.get(R);if(E.__webglInit===void 0)return;const J=R.source,fe=p.get(J);if(fe){const ae=fe[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&B(R),Object.keys(fe).length===0&&p.delete(J)}i.remove(R)}function B(R){const E=i.get(R);n.deleteTexture(E.__webglTexture);const J=R.source,fe=p.get(J);delete fe[E.__cacheKey],o.memory.textures--}function W(R){const E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const J=R.depthTexture;if(J&&J.renderTarget===R&&N(J),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(E.__webglFramebuffer[ae]))for(let ye=0;ye<E.__webglFramebuffer[ae].length;ye++)n.deleteFramebuffer(E.__webglFramebuffer[ae][ye]);else n.deleteFramebuffer(E.__webglFramebuffer[ae]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ae])}else{if(Array.isArray(E.__webglFramebuffer))for(let ae=0;ae<E.__webglFramebuffer.length;ae++)n.deleteFramebuffer(E.__webglFramebuffer[ae]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ae=0;ae<E.__webglColorRenderbuffer.length;ae++)E.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ae]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const fe=R.textures;for(let ae=0,ye=fe.length;ae<ye;ae++){const Se=i.get(fe[ae]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(fe[ae])}i.remove(R)}let O=0;function $(){O=0}function Q(){return O}function me(R){O=R}function Ie(){const R=O;return R>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,R}function te(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ge(R,E){const J=i.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){const fe=R.image;if(fe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{he(J,R,E);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+E)}function Te(R,E){const J=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){he(J,R,E);return}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+E)}function we(R,E){const J=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){he(J,R,E);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+E)}function ve(R,E){const J=i.get(R);if(R.version>0&&J.__version!==R.version){ue(J,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+E)}const Ue={[gl]:n.REPEAT,[gr]:n.CLAMP_TO_EDGE,[Vd]:n.MIRRORED_REPEAT},Qe={[hn]:n.NEAREST,[Cw]:n.NEAREST_MIPMAP_NEAREST,[jl]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[Kf]:n.LINEAR_MIPMAP_NEAREST,[Wr]:n.LINEAR_MIPMAP_LINEAR},Ne={[Nw]:n.NEVER,[Oy]:n.ALWAYS,[Iw]:n.LESS,[Uy]:n.LEQUAL,[Dw]:n.EQUAL,[Fy]:n.GEQUAL,[Uw]:n.GREATER,[Fw]:n.NOTEQUAL};function We(R,E){if(E.type===Ii&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Wn||E.magFilter===Kf||E.magFilter===jl||E.magFilter===Wr||E.minFilter===Wn||E.minFilter===Kf||E.minFilter===jl||E.minFilter===Wr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ue[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ue[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ue[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Qe[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Qe[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ne[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hn||E.minFilter!==jl&&E.minFilter!==Wr||E.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ve(R,E){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),I(E));const fe=E.source;let ae=p.get(fe);ae===void 0&&(ae={},p.set(fe,ae));const ye=te(E);if(ye!==R.__cacheKey){ae[ye]===void 0&&(ae[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ae[ye].usedTimes++;const Se=ae[R.__cacheKey];Se!==void 0&&(ae[R.__cacheKey].usedTimes--,Se.usedTimes===0&&B(E)),R.__cacheKey=ye,R.__webglTexture=ae[ye].texture}return J}function ie(R,E,J){return Math.floor(Math.floor(R/J)/E)}function le(R,E,J,fe){const ye=R.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,J,fe,E.data);else{ye.sort((D,ne)=>D.start-ne.start);let Se=0;for(let D=1;D<ye.length;D++){const ne=ye[Se],P=ye[D],Z=ne.start+ne.count,re=ie(P.start,E.width,4),U=ie(ne.start,E.width,4);P.start<=Z+1&&re===U&&ie(P.start+P.count-1,E.width,4)===re?ne.count=Math.max(ne.count,P.start+P.count-ne.start):(++Se,ye[Se]=P)}ye.length=Se+1;const k=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let D=0,ne=ye.length;D<ne;D++){const P=ye[D],Z=Math.floor(P.start/4),re=Math.ceil(P.count/4),U=Z%E.width,K=Math.floor(Z/E.width),ce=re,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,K),t.texSubImage2D(n.TEXTURE_2D,0,U,K,ce,Y,J,fe,E.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,k),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function he(R,E,J){let fe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(fe=n.TEXTURE_3D);const ae=Ve(R,E),ye=E.source;t.bindTexture(fe,R.__webglTexture,n.TEXTURE0+J);const Se=i.get(ye);if(ye.version!==Se.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Y=dt.getPrimaries(dt.workingColorSpace),_e=E.colorSpace===Br?null:dt.getPrimaries(E.colorSpace),Oe=E.colorSpace===Br||Y===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let q=g(E.image,!1,r.maxTextureSize);q=Pe(E,q);const se=s.convert(E.format,E.colorSpace),D=s.convert(E.type);let ne=w(E.internalFormat,se,D,E.normalized,E.colorSpace,E.isVideoTexture);We(fe,E);let P;const Z=E.mipmaps,re=E.isVideoTexture!==!0,U=Se.__version===void 0||ae===!0,K=ye.dataReady,ce=S(E,q);if(E.isDepthTexture)ne=v(E.format===Xr,E.type),U&&(re?t.texStorage2D(n.TEXTURE_2D,1,ne,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,ne,q.width,q.height,0,se,D,null));else if(E.isDataTexture)if(Z.length>0){re&&U&&t.texStorage2D(n.TEXTURE_2D,ce,ne,Z[0].width,Z[0].height);for(let Y=0,_e=Z.length;Y<_e;Y++)P=Z[Y],re?K&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,P.width,P.height,se,D,P.data):t.texImage2D(n.TEXTURE_2D,Y,ne,P.width,P.height,0,se,D,P.data);E.generateMipmaps=!1}else re?(U&&t.texStorage2D(n.TEXTURE_2D,ce,ne,q.width,q.height),K&&le(E,q,se,D)):t.texImage2D(n.TEXTURE_2D,0,ne,q.width,q.height,0,se,D,q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,ne,Z[0].width,Z[0].height,q.depth);for(let Y=0,_e=Z.length;Y<_e;Y++)if(P=Z[Y],E.format!==$i)if(se!==null)if(re){if(K)if(E.layerUpdates.size>0){const Oe=_v(P.width,P.height,E.format,E.type);for(const xe of E.layerUpdates){const tt=P.data.subarray(xe*Oe/P.data.BYTES_PER_ELEMENT,(xe+1)*Oe/P.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,xe,P.width,P.height,1,se,tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,P.width,P.height,q.depth,se,P.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ne,P.width,P.height,q.depth,0,P.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,P.width,P.height,q.depth,se,D,P.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,ne,P.width,P.height,q.depth,0,se,D,P.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{re&&U&&t.texStorage2D(n.TEXTURE_2D,ce,ne,Z[0].width,Z[0].height);for(let Y=0,_e=Z.length;Y<_e;Y++)P=Z[Y],E.format!==$i?se!==null?re?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,P.width,P.height,se,P.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,ne,P.width,P.height,0,P.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?K&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,P.width,P.height,se,D,P.data):t.texImage2D(n.TEXTURE_2D,Y,ne,P.width,P.height,0,se,D,P.data)}else if(E.isDataArrayTexture)if(re){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,ne,q.width,q.height,q.depth),K)if(E.layerUpdates.size>0){const Y=_v(q.width,q.height,E.format,E.type);for(const _e of E.layerUpdates){const Oe=q.data.subarray(_e*Y/q.data.BYTES_PER_ELEMENT,(_e+1)*Y/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,q.width,q.height,1,se,D,Oe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,se,D,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,q.width,q.height,q.depth,0,se,D,q.data);else if(E.isData3DTexture)re?(U&&t.texStorage3D(n.TEXTURE_3D,ce,ne,q.width,q.height,q.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,se,D,q.data)):t.texImage3D(n.TEXTURE_3D,0,ne,q.width,q.height,q.depth,0,se,D,q.data);else if(E.isFramebufferTexture){if(U)if(re)t.texStorage2D(n.TEXTURE_2D,ce,ne,q.width,q.height);else{let Y=q.width,_e=q.height;for(let Oe=0;Oe<ce;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,ne,Y,_e,0,se,D,null),Y>>=1,_e>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),q.parentNode!==Y){Y.appendChild(q),h.add(E),Y.onpaint=_e=>{const Oe=_e.changedElements;for(const xe of h)Oe.includes(xe.image)&&(xe.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,q);else{const Oe=n.RGBA,xe=n.RGBA,tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Oe,xe,tt,q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Z.length>0){if(re&&U){const Y=Ye(Z[0]);t.texStorage2D(n.TEXTURE_2D,ce,ne,Y.width,Y.height)}for(let Y=0,_e=Z.length;Y<_e;Y++)P=Z[Y],re?K&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,se,D,P):t.texImage2D(n.TEXTURE_2D,Y,ne,se,D,P);E.generateMipmaps=!1}else if(re){if(U){const Y=Ye(q);t.texStorage2D(n.TEXTURE_2D,ce,ne,Y.width,Y.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,D,q)}else t.texImage2D(n.TEXTURE_2D,0,ne,se,D,q);x(E)&&E.mipmapsAutoUpdate===!0&&y(fe),Se.__version=ye.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ue(R,E,J){if(E.image.length!==6)return;const fe=Ve(R,E),ae=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);const ye=i.get(ae);if(ae.version!==ye.__version||fe===!0){t.activeTexture(n.TEXTURE0+J);const Se=dt.getPrimaries(dt.workingColorSpace),k=E.colorSpace===Br?null:dt.getPrimaries(E.colorSpace),q=E.colorSpace===Br||Se===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const se=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,ne=[];for(let xe=0;xe<6;xe++)!se&&!D?ne[xe]=g(E.image[xe],!0,r.maxCubemapSize):ne[xe]=D?E.image[xe].image:E.image[xe],ne[xe]=Pe(E,ne[xe]);const P=ne[0],Z=s.convert(E.format,E.colorSpace),re=s.convert(E.type);let U=w(E.internalFormat,Z,re,E.normalized,E.colorSpace);const K=E.isVideoTexture!==!0,ce=ye.__version===void 0||fe===!0,Y=ae.dataReady;let _e=S(E,P);We(n.TEXTURE_CUBE_MAP,E);let Oe;if(E.isDepthTexture){if(U=v(E.format===Xr,E.type),ce)if(K)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,P.width,P.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,U,P.width,P.height,0,Z,re,null)}else if(se){K&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,U,P.width,P.height);for(let xe=0;xe<6;xe++){Oe=ne[xe].mipmaps;for(let tt=0;tt<Oe.length;tt++){const Ze=Oe[tt];E.format!==$i?Z!==null?K?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,0,0,Ze.width,Ze.height,Z,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,U,Ze.width,Ze.height,0,Ze.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,0,0,Ze.width,Ze.height,Z,re,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,U,Ze.width,Ze.height,0,Z,re,Ze.data)}}}else{if(Oe=E.mipmaps,K&&ce){Oe.length>0&&_e++;const xe=Ye(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,U,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(D){K?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ne[xe].width,ne[xe].height,Z,re,ne[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,U,ne[xe].width,ne[xe].height,0,Z,re,ne[xe].data);for(let tt=0;tt<Oe.length;tt++){const Tt=Oe[tt].image[xe].image;K?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,0,0,Tt.width,Tt.height,Z,re,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,U,Tt.width,Tt.height,0,Z,re,Tt.data)}}else{K?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Z,re,ne[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,U,Z,re,ne[xe]);for(let tt=0;tt<Oe.length;tt++){const Ze=Oe[tt];K?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,0,0,Z,re,Ze.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,U,Z,re,Ze.image[xe])}}}x(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ye.__version=ae.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function de(R,E,J,fe,ae,ye){const Se=s.convert(J.format,J.colorSpace),k=s.convert(J.type),q=w(J.internalFormat,Se,k,J.normalized,J.colorSpace),se=i.get(E),D=i.get(J);if(D.__renderTarget=E,!se.__hasExternalTextures){const ne=Math.max(1,E.width>>ye),P=Math.max(1,E.height>>ye);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ye,q,ne,P,E.depth,0,Se,k,null):t.texImage2D(ae,ye,q,ne,P,0,Se,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ae,D.__webglTexture,0,pt(E)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ae,D.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(R,E,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){const fe=E.depthTexture,ae=fe&&fe.isDepthTexture?fe.type:null,ye=v(E.stencilBuffer,ae),Se=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(E),ye,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(E),ye,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ye,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,R)}else{const fe=E.textures;for(let ae=0;ae<fe.length;ae++){const ye=fe[ae],Se=s.convert(ye.format,ye.colorSpace),k=s.convert(ye.type),q=w(ye.internalFormat,Se,k,ye.normalized,ye.colorSpace);Ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(E),q,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(E),q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(R,E,J){const fe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(E.depthTexture);ae.__renderTarget=E;const ye=fe?E.depthTexture.image[0]:E.depthTexture.image;(!ae.__webglTexture||ye.width!==E.width||ye.height!==E.height)&&(ye.width=E.width,ye.height=E.height,E.depthTexture.needsUpdate=!0),fe?ve(E.depthTexture,0):ge(E.depthTexture,0);const Se=ae.__webglTexture,k=pt(E),q=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,se=E.depthTexture.format===Xr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===is)Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,q,Se,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,se,q,Se,0);else if(E.depthTexture.format===Xr)Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,q,Se,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,se,q,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(R){const E=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const fe=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),fe){const ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,fe.removeEventListener("dispose",ae)};fe.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=fe}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let fe=0;fe<6;fe++)Ae(E.__webglFramebuffer[fe],R,fe);else R.texture.mipmaps.length>0?Ae(E.__webglFramebuffer[0],R,0):Ae(E.__webglFramebuffer,R,0);else if(J){E.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[fe]),E.__webglDepthbuffer[fe]===void 0)E.__webglDepthbuffer[fe]=n.createRenderbuffer(),ke(E.__webglDepthbuffer[fe],R,!1);else{const ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ye)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ke(E.__webglDepthbuffer,R,!1);else{const ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(R,E,J){const fe=i.get(R);E!==void 0&&de(fe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&$e(R)}function je(R){const E=R.texture,J=i.get(R),fe=i.get(E);R.addEventListener("dispose",F),I(R);const ae=R.textures,ye=R.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(Se||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=E.version,o.memory.textures++),ye){J.__webglFramebuffer=[];for(let k=0;k<6;k++)if(E.mipmaps.length>0){J.__webglFramebuffer[k]=[];for(let q=0;q<E.mipmaps.length;q++)J.__webglFramebuffer[k][q]=n.createFramebuffer()}else J.__webglFramebuffer[k]=n.createFramebuffer()}else{if(E.mipmaps.length>0){J.__webglFramebuffer=[];for(let k=0;k<E.mipmaps.length;k++)J.__webglFramebuffer[k]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Se)for(let k=0,q=ae.length;k<q;k++){const se=i.get(ae[k]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Ee(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let k=0;k<ae.length;k++){const q=ae[k];J.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[k]);const se=s.convert(q.format,q.colorSpace),D=s.convert(q.type),ne=w(q.internalFormat,se,D,q.normalized,q.colorSpace,R.isXRRenderTarget===!0),P=pt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,P,ne,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,J.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),We(n.TEXTURE_CUBE_MAP,E);for(let k=0;k<6;k++)if(E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)de(J.__webglFramebuffer[k][q],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,q);else de(J.__webglFramebuffer[k],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);x(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let k=0,q=ae.length;k<q;k++){const se=ae[k],D=i.get(se);let ne=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,D.__webglTexture),We(ne,se),de(J.__webglFramebuffer,R,se,n.COLOR_ATTACHMENT0+k,ne,0),x(se)&&y(ne)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(k=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,fe.__webglTexture),We(k,E),E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)de(J.__webglFramebuffer[q],R,E,n.COLOR_ATTACHMENT0,k,q);else de(J.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,k,0);x(E)?y(k):E.mipmaps.length>0&&n.texParameteri(k,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&$e(R)}function G(R){const E=R.textures;for(let J=0,fe=E.length;J<fe;J++){const ae=E[J];if(x(ae)&&ae.mipmapsAutoUpdate===!0){const ye=T(R),Se=i.get(ae).__webglTexture;t.bindTexture(ye,Se),y(ye),t.unbindTexture()}}}const Et=[];function Ke(R){if(R.samples>0){if(Ee(R)===!1){const E=R.textures,J=R.width,fe=R.height;let ae=n.COLOR_BUFFER_BIT;const ye=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(R),k=E.length>1;if(k)for(let se=0;se<E.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let se=0;se<E.length;se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[se]);const D=i.get(E[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,J,fe,0,0,J,fe,ae,n.NEAREST),l===!0&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Et.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let se=0;se<E.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,Se.__webglColorRenderbuffer[se]);const D=i.get(E[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function pt(R){return Math.min(r.maxSamples,R.samples)}function Ee(R){const E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function lt(R){const E=o.render.frame;c.get(R)!==E&&(c.set(R,E),R.update())}function Pe(R,E){const J=R.colorSpace,fe=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Oc&&J!==Br&&(dt.getTransfer(J)===Mt?(fe!==$i||ae!==ti)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",J)),E}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Ie,this.resetTextureUnits=$,this.getTextureUnits=Q,this.setTextureUnits=me,this.setTexture2D=ge,this.setTexture2DArray=Te,this.setTexture3D=we,this.setTextureCube=ve,this.rebindTextures=qe,this.setupRenderTarget=je,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ee,this.dispose=H}function Wb(n,e){function t(i,r=Br){let s;const o=dt.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===zm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===km)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ly)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ny)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ry)return n.BYTE;if(i===Py)return n.SHORT;if(i===vl)return n.UNSIGNED_SHORT;if(i===Om)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Iy)return n.ALPHA;if(i===Dy)return n.RGB;if(i===$i)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===Bm)return n.RED;if(i===Hm)return n.RED_INTEGER;if(i===zs)return n.RG;if(i===Gm)return n.RG_INTEGER;if(i===Vm)return n.RGBA_INTEGER;if(i===nc||i===ic||i===rc||i===sc)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wd||i===Xd||i===Yd||i===qd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===Uc||i===jd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$d||i===Kd)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Zd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jd)return s.COMPRESSED_R11_EAC;if(i===Qd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Uc)return s.COMPRESSED_RG11_EAC;if(i===jd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ep||i===tp||i===np||i===ip||i===rp||i===sp||i===op||i===ap||i===lp||i===up||i===cp||i===fp||i===hp||i===dp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ep)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===np)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ip)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===op)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ap)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===up)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pp||i===mp||i===gp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pp)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vp||i===_p||i===Fc||i===xp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===vp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_p)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`;class qb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Fn({vertexShader:Xb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $b extends Ws{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,m=null;const M=typeof XRWebGLBinding<"u",_=new qb,d={},g=t.getContextAttributes();let x=null,y=null;const T=[],w=[],v=new pe;let S=null,I=null;const b=new ei;b.viewport=new Ot;const L=new ei;L.viewport=new Ot;const F=[b,L],N=new iT;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ge=T[te];return ge===void 0&&(ge=new rh,T[te]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(te){let ge=T[te];return ge===void 0&&(ge=new rh,T[te]=ge),ge.getGripSpace()},this.getHand=function(te){let ge=T[te];return ge===void 0&&(ge=new rh,T[te]=ge),ge.getHandSpace()};function X(te){const ge=w.indexOf(te.inputSource);if(ge===-1)return;const Te=T[ge];Te!==void 0&&(Te.update(te.inputSource,te.frame,u||o),Te.dispatchEvent({type:te.type,data:te.inputSource}))}function B(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",W);for(let te=0;te<T.length;te++){const ge=w[te];ge!==null&&(w[te]=null,T[te].disconnect(ge))}C=null,H=null,_.reset();for(const te in d)delete d[te];if(e.setRenderTarget(x),p=null,f=null,h=null,r=null,y=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),I!==null){const te=I.camera;te.fov=I.fov,te.zoom=I.zoom,te.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(te){u=te},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",B),r.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,we=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=g.stencil?Xr:is,we=g.stencil?Go:ji);const Ue={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new kn(f.textureWidth,f.textureHeight,{format:$i,type:ti,depthTexture:new Wo(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new kn(p.framebufferWidth,p.framebufferHeight,{format:$i,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(te){for(let ge=0;ge<te.removed.length;ge++){const Te=te.removed[ge],we=w.indexOf(Te);we>=0&&(w[we]=null,T[we].disconnect(Te))}for(let ge=0;ge<te.added.length;ge++){const Te=te.added[ge];let we=w.indexOf(Te);if(we===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=w.length){w.push(Te),we=Ue;break}else if(w[Ue]===null){w[Ue]=Te,we=Ue;break}if(we===-1)break}const ve=T[we];ve&&ve.connect(Te)}}function O(te,ge){ge===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ge.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let ge=te.near,Te=te.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(Te=_.depthFar)),N.near=L.near=b.near=ge,N.far=L.far=b.far=Te,(C!==N.near||H!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,H=N.far),N.layers.mask=te.layers.mask|6,b.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;const we=te.parent,ve=N.cameras;O(N,we);for(let Ue=0;Ue<ve.length;Ue++)O(ve[Ue],we);N.projectionMatrix.copy(b.projectionMatrix),N.projectionMatrixInverse.copy(b.projectionMatrixInverse),I===null&&te.isPerspectiveCamera&&(I={camera:te,fov:te.fov,zoom:te.zoom}),$(te,N,we)};function $(te,ge,Te){Te===null?te.matrix.copy(ge.matrixWorld):(te.matrix.copy(Te.matrixWorld),te.matrix.invert(),te.matrix.multiply(ge.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ge.projectionMatrix),te.projectionMatrixInverse.copy(ge.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=yp*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(te){return d[te]};let Q=null;function me(te,ge){if(c=ge.getViewerPose(u||o),m=ge,c!==null){const Te=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let we=!1;Te.length!==N.cameras.length&&(N.cameras.length=0,we=!0);for(let Ne=0;Ne<Te.length;Ne++){const We=Te[Ne];let Ve=null;if(p!==null)Ve=p.getViewport(We);else{const le=h.getViewSubImage(f,We);Ve=le.viewport,Ne===0&&(e.setRenderTargetTextures(y,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(y))}let ie=F[Ne];ie===void 0&&(ie=new ei,ie.layers.enable(Ne),ie.viewport=new Ot,F[Ne]=ie),ie.matrix.fromArray(We.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(We.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Ne===0&&(N.matrix.copy(ie.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),we===!0&&N.cameras.push(ie)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Ne=h.getDepthInformation(Te[0]);Ne&&Ne.isValid&&Ne.texture&&_.init(Ne,r.renderState)}if(ve&&ve.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<Te.length;Ne++){const We=Te[Ne].camera;if(We){let Ve=d[We];Ve||(Ve=new Zy,d[We]=Ve);const ie=h.getCameraImage(We);Ve.sourceTexture=ie}}}}for(let Te=0;Te<T.length;Te++){const we=w[Te],ve=T[Te];we!==null&&ve!==void 0&&ve.update(we,ge,u||o)}Q&&Q(te,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),m=null}const Ie=new c1;Ie.setAnimationLoop(me),this.setAnimationLoop=function(te){Q=te},this.dispose=function(){}}}const Kb=new xt,y1=new et;y1.set(-1,0,0,0,1,0,0,0,1);function Zb(n,e){function t(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,s1(n)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,g,x,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),h(_,d)):d.isMeshPhongMaterial?(s(_,d),c(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),f(_,d),d.isMeshPhysicalMaterial&&p(_,d,y)):d.isMeshMatcapMaterial?(s(_,d),m(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),M(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(o(_,d),d.isLineDashedMaterial&&a(_,d)):d.isPointsMaterial?l(_,d,g,x):d.isSpriteMaterial?u(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,t(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===Tn&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,t(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===Tn&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,t(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,t(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const g=e.get(d),x=g.envMap,y=g.envMapRotation;x&&(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(y1),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,_.aoMapTransform))}function o(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform))}function a(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,g,x){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*g,_.scale.value=x*.5,d.map&&(_.map.value=d.map,t(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function h(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function f(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function p(_,d,g){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Tn&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=g.texture,_.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,d){d.matcap&&(_.matcap.value=d.matcap)}function M(_,d){const g=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(g.matrixWorld),_.nearDistance.value=g.shadow.camera.near,_.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Jb(n,e,t,i){let r={},s={};function o(g,x){const y=x.program;i.uniformBlockBinding(g,y,r[g.id])}function a(g,x){let y=r[g.id];y===void 0&&(m(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",_));const T=x.program;i.updateUBOMapping(g,T);const w=e.render.frame;s[g.id]!==w&&(u(g),s[g.id]=w)}function l(g){const x=n.createBuffer(),y=g.__size,T=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function u(g){const x=r[g.id],y=g.uniforms,T=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,v=y.length;w<v;w++){const S=y[w];if(Array.isArray(S))for(let I=0,b=S.length;I<b;I++)c(S[I],w,I,T);else c(S,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,x,y,T){if(f(g,x,y,T)===!0){const w=g.__offset,v=g.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){const b=v[I],L=M(b,!0);h(b,g.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,g.__data)}}function h(g,x,y){typeof g=="number"||typeof g=="boolean"?x[y]=g:g.isMatrix3?(x[y]=g.elements[0],x[y+1]=g.elements[1],x[y+2]=g.elements[2],x[y+3]=0,x[y+4]=g.elements[3],x[y+5]=g.elements[4],x[y+6]=g.elements[5],x[y+7]=0,x[y+8]=g.elements[6],x[y+9]=g.elements[7],x[y+10]=g.elements[8],x[y+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-y),y):g.toArray(x,y)}function f(g,x,y,T){const w=g.value,v=x+"_"+y;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);const S=T[v];let I=!1;for(let b=0;b<w.length;b++)p(w[b],S,b)===!0&&(I=!0);return I}return p(w,T,v)}function p(g,x,y){if(x[y]===void 0)return typeof g=="number"||typeof g=="boolean"?x[y]=g:ArrayBuffer.isView(g)?x[y]=g.slice():x[y]=g.clone(),!0;{const T=x[y];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return x[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function m(g){const x=g.uniforms;let y=0;const T=16;for(let v=0,S=x.length;v<S;v++){const I=Array.isArray(x[v])?x[v]:[x[v]];for(let b=0,L=I.length;b<L;b++){const F=I[b],N=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(x[v])||Array.isArray(F.value);let H=y;for(let B=0,W=N.length;B<W;B++){const O=N[B],$=M(O,C),Q=y%T,me=Q%$.boundary,Ie=Q+me;y+=me,Ie!==0&&T-Ie<$.storage&&(y+=T-Ie),B===0&&(H=y),y+=$.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((y-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}const w=y%T;return w>0&&(y+=T-w),g.__size=y,g.__cache={},this}function M(g,x){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(g){const x=g.target;x.removeEventListener("dispose",_),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const Qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gi=null;function jb(){return Gi===null&&(Gi=new qy(Qb,16,16,zs,zn),Gi.name="DFG_LUT",Gi.minFilter=Wn,Gi.magFilter=Wn,Gi.wrapS=gr,Gi.wrapT=gr,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}class eC{constructor(e={}){const{canvas:t=zw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ti}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const M=p,_=new Set([Vm,Gm,Hm]),d=new Set([ti,ji,vl,Go,zm,km]),g=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,w=null;const v=[],S=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1,F=null,N=null,C=null,H=null;this._outputColorSpace=jn;let X=0,B=0,W=null,O=-1,$=null;const Q=new Ot,me=new Ot;let Ie=null;const te=new Re(0);let ge=0,Te=t.width,we=t.height,ve=1,Ue=null,Qe=null;const Ne=new Ot(0,0,Te,we),We=new Ot(0,0,Te,we);let Ve=!1;const ie=new yl,le=new Km;let he=!1,ue=!1;const de=new xt,ke=new z,Ae=new Ot,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function je(){return W===null?ve:1}let G=i;function Et(A,V){return t.getContext(A,V)}let Ke,pt,Ee,lt,Pe,Ye,R,E,J,fe,ae,ye,Se,k,q,se,D,ne,P,Z,re,U,K;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pm}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),G===null){const V="webgl2";if(G=Et(V,A),G===null)throw Et(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(A){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),gt("WebGLRenderer: "+A.message),A}function ce(){Ke=new i3(G),Ke.init(),re=new Wb(G,Ke),pt=new YA(G,Ke,e,re),Ee=new Gb(G,Ke),pt.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),N=G.createFramebuffer(),C=G.createFramebuffer(),H=G.createFramebuffer(),lt=new o3(G),Pe=new Cb,Ye=new Vb(G,Ke,Ee,Pe,pt,re,lt),R=new n3(b),E=new lT(G),U=new WA(G,E),J=new r3(G,E,lt,U),fe=new l3(G,J,E,U,lt),ne=new a3(G,pt,Ye),q=new qA(Pe),ae=new bb(b,R,Ke,pt,U,q),ye=new Zb(b,Pe),Se=new Pb,k=new Fb(Ke),D=new VA(b,R,Ee,fe,m,l),se=new Hb(b,fe,pt),K=new Jb(G,lt,pt,Ee),P=new XA(G,Ke,lt),Z=new s3(G,Ke,lt),lt.programs=ae.programs,b.capabilities=pt,b.extensions=Ke,b.properties=Pe,b.renderLists=Se,b.shadowMap=se,b.state=Ee,b.info=lt}M!==ti&&(I=new c3(M,t.width,t.height,a,r,s));const Y=new $b(b,G);this.xr=Y,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=Ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(Te,we,!1))},this.getSize=function(A){return A.set(Te,we)},this.setSize=function(A,V,oe=!0){if(Y.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,we=V,t.width=Math.floor(A*ve),t.height=Math.floor(V*ve),oe===!0&&(t.style.width=A+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Te*ve,we*ve).floor()},this.setDrawingBufferSize=function(A,V,oe){Te=A,we=V,ve=oe,t.width=Math.floor(A*oe),t.height=Math.floor(V*oe),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(M===ti){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Ne)},this.setViewport=function(A,V,oe,j){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,V,oe,j),Ee.viewport(Q.copy(Ne).multiplyScalar(je()).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,V,oe,j){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,V,oe,j),Ee.scissor(me.copy(We).multiplyScalar(je()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(A){Ee.setScissorTest(Ve=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){Qe=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,oe=!0){let j=0;if(A){let ee=!1;if(W!==null){const Ce=W.texture.format;ee=_.has(Ce)}if(ee){const Ce=W.texture.type,Be=d.has(Ce),be=D.getClearColor(),Fe=D.getClearAlpha(),Xe=be.r,nt=be.g,ft=be.b;Be?(g[0]=Xe,g[1]=nt,g[2]=ft,g[3]=Fe,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=Xe,x[1]=nt,x[2]=ft,x[3]=Fe,G.clearBufferiv(G.COLOR,0,x))}else j|=G.COLOR_BUFFER_BIT}V&&(j|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),D.dispose(),Se.dispose(),k.dispose(),Ye.dispose(),Pe.dispose(),R.dispose(),fe.dispose(),J.dispose(),U.dispose(),K.dispose(),ae.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",nr),Y.removeEventListener("sessionend",ki),qt.stop()};function _e(A){A.preventDefault(),Bc("WebGLRenderer: Context Lost."),L=!0}function Oe(){Bc("WebGLRenderer: Context Restored."),L=!1;const A=lt.autoReset,V=se.enabled,oe=se.autoUpdate,j=se.needsUpdate,ee=se.type;ce(),lt.autoReset=A,se.enabled=V,se.autoUpdate=oe,se.needsUpdate=j,se.type=ee}function xe(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){const V=A.target;V.removeEventListener("dispose",tt),Ze(V)}function Ze(A){Tt(A),Pe.remove(A)}function Tt(A){const V=Pe.get(A).programs;V!==void 0&&(V.forEach(function(oe){ae.releaseProgram(oe)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,oe,j,ee,Ce){V===null&&(V=$e);const Be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,be=C1(A,V,oe,j,ee);Ee.setMaterial(j,Be);let Fe=oe.index,Xe=1;if(j.wireframe===!0){if(Fe=J.getWireframeAttribute(oe),Fe===void 0)return;Xe=2}const nt=oe.drawRange,ft=oe.attributes.position;let He=nt.start*Xe,ht=(nt.start+nt.count)*Xe;Ce!==null&&(He=Math.max(He,Ce.start*Xe),ht=Math.min(ht,(Ce.start+Ce.count)*Xe)),Fe!==null?(He=Math.max(He,0),ht=Math.min(ht,Fe.count)):ft!=null&&(He=Math.max(He,0),ht=Math.min(ht,ft.count));const $t=ht-He;if($t<0||$t===1/0)return;U.setup(ee,j,be,oe,Fe);let Rt,Ct=P;if(Fe!==null&&(Rt=E.get(Fe),Ct=Z,Ct.setIndex(Rt)),ee.isMesh)j.wireframe===!0?(Ee.setLineWidth(j.wireframeLinewidth*je()),Ct.setMode(G.LINES)):Ct.setMode(G.TRIANGLES);else if(ee.isLine){let gn=j.linewidth;gn===void 0&&(gn=1),Ee.setLineWidth(gn*je()),ee.isLineSegments?Ct.setMode(G.LINES):ee.isLineLoop?Ct.setMode(G.LINE_LOOP):Ct.setMode(G.LINE_STRIP)}else ee.isPoints?Ct.setMode(G.POINTS):ee.isSprite&&Ct.setMode(G.TRIANGLES);if(ee.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const gn=ee._multiDrawStarts,Ge=ee._multiDrawCounts,Pn=ee._multiDrawCount,yt=Fe?E.get(Fe).bytesPerElement:1,fs=Pe.get(j).currentProgram.getUniforms();for(let vn=0;vn<Pn;vn++)fs.setValue(G,"_gl_DrawID",vn),Ct.render(gn[vn]/yt,Ge[vn])}else if(ee.isInstancedMesh)Ct.renderInstances(He,$t,ee.count);else if(oe.isInstancedBufferGeometry){const gn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ge=Math.min(oe.instanceCount,gn);Ct.renderInstances(He,$t,Ge)}else Ct.render(He,$t)};function Yt(A,V,oe,j){F!==null&&A.isNodeMaterial&&F.setObject(j,A),he===!0&&q.setState(A,oe,!1),A.transparent===!0&&A.side===Un&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,ta(A,V,j),A.side=Os,A.needsUpdate=!0,ta(A,V,j),A.side=Un):ta(A,V,j)}this.compile=function(A,V,oe=null){oe===null&&(oe=A),F!==null&&F.renderStart(A,V,oe),w=k.get(oe),w.init(V),S.push(w),oe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),A!==oe&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),ue=this.localClippingEnabled,he=q.init(this.clippingPlanes,ue),he===!0&&q.setGlobalState(this.clippingPlanes,V),F!==null&&se.render(w.state.shadowsArray,oe,V);const j=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ce=ee.material;if(Ce)if(Array.isArray(Ce))for(let Be=0;Be<Ce.length;Be++){const be=Ce[Be];Yt(be,oe,V,ee),j.add(be)}else Yt(Ce,oe,V,ee),j.add(Ce)}),w=S.pop(),F!==null&&F.renderEnd(),j},this.compileAsync=function(A,V,oe=null){const j=this.compile(A,V,oe);return new Promise(ee=>{function Ce(){if(j.forEach(function(Be){const Fe=Pe.get(Be).currentProgram;(Fe===void 0||Fe.isReady())&&j.delete(Be)}),j.size===0){ee(A);return}setTimeout(Ce,10)}Ke.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Rn=null;function $n(A){Rn&&Rn(A)}function nr(){qt.stop()}function ki(){qt.start()}const qt=new c1;qt.setAnimationLoop($n),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(A){Rn=A,Y.setAnimationLoop(A),A===null?qt.stop():qt.start()},Y.addEventListener("sessionstart",nr),Y.addEventListener("sessionend",ki),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(A,V);const oe=Y.enabled===!0&&Y.isPresenting===!0,j=I!==null&&(W===null||oe)&&I.begin(b,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(V),V=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,V,W),w=k.get(A,S.length),w.init(V),w.state.textureUnits=Ye.getTextureUnits(),S.push(w),de.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?le.setFromArrayCamera(V):ie.setFromProjectionMatrix(de,Di,V.reversedDepth),ue=this.localClippingEnabled,he=q.init(this.clippingPlanes,ue),T=Se.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const Be=b.xr.getDepthSensingMesh();Be!==null&&Kn(Be,V,-1/0,b.sortObjects)}Kn(A,V,0,b.sortObjects),T.finish(),F!==null&&F.updateLights(w.state.lightsArray),b.sortObjects===!0&&T.sort(Ue,Qe),qe=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,qe&&D.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&q.beginShadows();const ee=w.state.shadowsArray;if(se.render(ee,A,V),he===!0&&q.endShadows(),(j&&I.hasRenderPass())===!1){const Be=T.opaque,be=T.transmissive;if(w.setupLights(),V.isArrayCamera){const Fe=V.cameras;if(be.length>0)for(let Xe=0,nt=Fe.length;Xe<nt;Xe++){const ft=Fe[Xe];ui(Be,be,A,ft)}qe&&D.render(A);for(let Xe=0,nt=Fe.length;Xe<nt;Xe++){const ft=Fe[Xe];yi(T,A,ft,ft.viewport)}}else be.length>0&&ui(Be,be,A,V),qe&&D.render(A),yi(T,A,V)}W!==null&&B===0&&(Ye.updateMultisampleRenderTarget(W),Ye.updateRenderTargetMipmap(W)),j&&I.end(b),A.isScene===!0&&A.onAfterRender(b,A,V),U.resetDefaultState(),O=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],Ye.setTextureUnits(w.state.textureUnits),he===!0&&q.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function Kn(A,V,oe,j){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Be=V.isArrayCamera?le:ie;if(!A.frustumCulled||A.intersectsFrustum(Be)){j&&Ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);const be=fe.update(A),Fe=A.material;Fe.visible&&T.push(A,be,Fe,oe,Ae.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const Be=V.isArrayCamera?le:ie;if(!A.frustumCulled||A.intersectsFrustum(Be)){const be=fe.update(A),Fe=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ae.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ae.copy(be.boundingSphere.center)),Ae.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Fe)){const Xe=be.groups;for(let nt=0,ft=Xe.length;nt<ft;nt++){const He=Xe[nt],ht=Fe[He.materialIndex];ht&&ht.visible&&T.push(A,be,ht,oe,Ae.z,He,V)}}else Fe.visible&&T.push(A,be,Fe,oe,Ae.z,null,V)}}}const Ce=A.children;for(let Be=0,be=Ce.length;Be<be;Be++)Kn(Ce[Be],V,oe,j)}function yi(A,V,oe,j){const{opaque:ee,transmissive:Ce,transparent:Be}=A;w.setupLightsView(oe),he===!0&&q.setGlobalState(b.clippingPlanes,oe),j&&Ee.viewport(Q.copy(j)),ee.length>0&&Mi(ee,V,oe),Ce.length>0&&Mi(Ce,V,oe),Be.length>0&&Mi(Be,V,oe),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ui(A,V,oe,j){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){const He=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new kn(1,1,{generateMipmaps:!0,type:He?zn:ti,minFilter:Wr,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Ce=w.state.transmissionRenderTarget[j.id],Be=j.viewport||Q;Ce.setSize(Be.z*b.transmissionResolutionScale,Be.w*b.transmissionResolutionScale);const be=b.getRenderTarget(),Fe=b.getActiveCubeFace(),Xe=b.getActiveMipmapLevel();b.setRenderTarget(Ce),b.getClearColor(te),ge=b.getClearAlpha(),ge<1&&b.setClearColor(16777215,.5),b.clear(),qe&&D.render(oe);const nt=b.toneMapping;b.toneMapping=_r;const ft=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),he===!0&&q.setGlobalState(b.clippingPlanes,j),Mi(A,oe,j),Ye.updateMultisampleRenderTarget(Ce),Ye.updateRenderTargetMipmap(Ce),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ht=0,$t=V.length;ht<$t;ht++){const Rt=V[ht],{object:Ct,geometry:gn,material:Ge,group:Pn}=Rt;if(Ge.side===Un&&Ct.layers.test(j.layers)){const yt=Ge.side;Ge.side=Tn,Ge.needsUpdate=!0,p0(Ct,oe,j,gn,Ge,Pn),Ge.side=yt,Ge.needsUpdate=!0,He=!0}}He===!0&&(Ye.updateMultisampleRenderTarget(Ce),Ye.updateRenderTargetMipmap(Ce))}b.setRenderTarget(be,Fe,Xe),b.setClearColor(te,ge),ft!==void 0&&(j.viewport=ft),b.toneMapping=nt}function Mi(A,V,oe){const j=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,Ce=A.length;ee<Ce;ee++){const Be=A[ee],{object:be,geometry:Fe,group:Xe}=Be;let nt=Be.material;nt.allowOverride===!0&&j!==null&&(nt=j),be.layers.test(oe.layers)&&p0(be,V,oe,Fe,nt,Xe)}}function p0(A,V,oe,j,ee,Ce){F!==null&&ee.isNodeMaterial&&F.setObject(A,ee),A.onBeforeRender(b,V,oe,j,ee,Ce),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(b,V,oe,j,A,Ce),ee.transparent===!0&&ee.side===Un&&ee.forceSinglePass===!1?(ee.side=Tn,ee.needsUpdate=!0,b.renderBufferDirect(oe,V,j,ee,A,Ce),ee.side=Os,ee.needsUpdate=!0,b.renderBufferDirect(oe,V,j,ee,A,Ce),ee.side=Un):b.renderBufferDirect(oe,V,j,ee,A,Ce),A.onAfterRender(b,V,oe,j,ee,Ce)}function m0(A){let V=0;for(const oe of A)oe.texture!==null&&V++;return V}function ta(A,V,oe){V.isScene!==!0&&(V=$e);const j=Pe.get(A),ee=w.state.lights,Ce=w.state.shadowsArray,Be=ee.state.version,be=ae.getParameters(A,ee.state,Ce,V,oe,w.state.lightProbeGridArray),Fe=ae.getProgramCacheKey(be);let Xe=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;const nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=R.get(A.envMap||j.environment,nt),j.envMapRotation=j.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",tt),Xe=new Map,j.programs=Xe,j.programVariants=new Map);let ft=Xe.get(Fe);if(ft!==void 0){if(j.currentProgram===ft&&j.lightsStateVersion===Be)return v0(A,be),ft}else be.uniforms=ae.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,oe,be),A.onBeforeCompile(be,b),ft=ae.acquireProgram(be,Fe),Xe.set(Fe,ft),j.uniforms=be.uniforms;const He=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=q.uniform),v0(A,be),j.needsLights=P1(A),j.lightsStateVersion=Be,j.needsLights&&(He.ambientLightColor.value=ee.state.ambient,He.lightProbe.value=ee.state.probe,He.sunLights.value=ee.state.sun,He.sunLightShadows.value=ee.state.sunShadow,He.directionalLights.value=ee.state.directional,He.directionalLightShadows.value=ee.state.directionalShadow,He.spotLights.value=ee.state.spot,He.spotLightShadows.value=ee.state.spotShadow,He.rectAreaLights.value=ee.state.rectArea,He.ltc_1.value=ee.state.rectAreaLTC1,He.ltc_2.value=ee.state.rectAreaLTC2,He.pointLights.value=ee.state.point,He.pointLightShadows.value=ee.state.pointShadow,He.hemisphereLights.value=ee.state.hemi,He.sunShadowMatrix.value=ee.state.sunShadowMatrix,He.sunShadowCascade.value=ee.state.sunShadowCascade,He.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,He.spotLightMatrix.value=ee.state.spotLightMatrix,He.spotLightMap.value=ee.state.spotLightMap,He.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=m0(w.state.lightProbeGridArray),j.currentProgram=ft,j.uniformsList=null,ft}function b1(A,V,oe,j,ee){const Ce=Pe.get(A),Be=Ce.currentProgram.id+","+j+","+ee;let be=Ce.programVariants.get(Be);return be===void 0?(be=ta(A,V,oe),Ce.programVariants.set(Be,be)):(Ce.currentProgram=be,Ce.uniformsList=null,Ce.outputColorSpace=j,Ce.toneMapping=ee),be}function g0(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=ac.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function v0(A,V){const oe=Pe.get(A);oe.outputColorSpace=V.outputColorSpace,oe.batching=V.batching,oe.batchingColor=V.batchingColor,oe.instancing=V.instancing,oe.instancingColor=V.instancingColor,oe.instancingMorph=V.instancingMorph,oe.skinning=V.skinning,oe.morphTargets=V.morphTargets,oe.morphNormals=V.morphNormals,oe.morphColors=V.morphColors,oe.morphTargetsCount=V.morphTargetsCount,oe.numClippingPlanes=V.numClippingPlanes,oe.numIntersection=V.numClipIntersection,oe.vertexAlphas=V.vertexAlphas,oe.vertexTangents=V.vertexTangents,oe.toneMapping=V.toneMapping}function C1(A,V,oe,j,ee){V.isScene!==!0&&(V=$e),Ye.resetTextureUnits();const Ce=V.fog,Be=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,be=W===null?b.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:dt.workingColorSpace,Fe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Xe=R.get(j.envMap||Be,Fe),nt=j.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ft=!!oe.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),He=!!oe.morphAttributes.position,ht=!!oe.morphAttributes.normal,$t=!!oe.morphAttributes.color;let Rt=_r;j.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Rt=b.toneMapping);const Ct=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,gn=Ct!==void 0?Ct.length:0,Ge=Pe.get(j),Pn=w.state.lights;if(he===!0&&(ue===!0||A!==$)){const Ut=A===$&&j.id===O;q.setState(j,A,Ut)}let yt=!1,fs=!1;j.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Pn.state.version||ee.isBatchedMesh&&Ge.batching===!1||!ee.isBatchedMesh&&Ge.batching===!0||ee.isBatchedMesh&&Ge.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ge.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ge.instancing===!1||!ee.isInstancedMesh&&Ge.instancing===!0||ee.isSkinnedMesh&&Ge.skinning===!1||!ee.isSkinnedMesh&&Ge.skinning===!0||ee.isInstancedMesh&&Ge.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ge.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ge.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ge.instancingMorph===!1&&ee.morphTexture!==null||Ge.envMap!==Xe||j.fog===!0&&Ge.fog!==Ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==q.numPlanes||Ge.numIntersection!==q.numIntersection)||Ge.vertexAlphas!==nt||Ge.vertexTangents!==ft||Ge.morphTargets!==He||Ge.morphNormals!==ht||Ge.morphColors!==$t||Ge.morphTargetsCount!==gn||Ge.numLightProbeGrids!==m0(w.state.lightProbeGridArray)?yt=!0:(Ge.outputColorSpace!==be||Ge.toneMapping!==Rt)&&(fs=!0):(yt=!0,Ge.__version=j.version);let vn=Ge.currentProgram;(yt===!0||fs===!0)&&(vn=fs===!0?b1(j,V,ee,be,Rt):ta(j,V,ee),F&&j.isNodeMaterial&&F.onUpdateProgram(j,vn,Ge));let Ul=!1,Tr=!1,hs=!1;const vt=vn.getUniforms(),un=Ge.uniforms;if(Ee.useProgram(vn.program)&&(Ul=!0,Tr=!0,hs=!0),j.id!==O&&(O=j.id,Tr=!0),Ul||$!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(G,"projectionMatrix",A.projectionMatrix),vt.setValue(G,"viewMatrix",A.matrixWorldInverse);const rn=vt.map.cameraPosition;rn!==void 0&&rn.setValue(G,ke.setFromMatrixPosition(A.matrixWorld)),pt.logarithmicDepthBuffer&&vt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&vt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Tr=!0,hs=!0)}if(Ge.needsLights&&(Pn.state.sunShadowMap.length>0&&vt.setValue(G,"sunShadowMap",Pn.state.sunShadowMap,Ye),Pn.state.directionalShadowMap.length>0&&vt.setValue(G,"directionalShadowMap",Pn.state.directionalShadowMap,Ye),Pn.state.spotShadowMap.length>0&&vt.setValue(G,"spotShadowMap",Pn.state.spotShadowMap,Ye),Pn.state.pointShadowMap.length>0&&vt.setValue(G,"pointShadowMap",Pn.state.pointShadowMap,Ye)),ee.isSkinnedMesh){vt.setOptional(G,ee,"bindMatrix"),vt.setOptional(G,ee,"bindMatrixInverse");const Ut=ee.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(G,"boneTexture",Ut.boneTexture,Ye))}ee.isBatchedMesh&&(vt.setOptional(G,ee,"batchingTexture"),vt.setValue(G,"batchingTexture",ee._matricesTexture,Ye),vt.setOptional(G,ee,"batchingIdTexture"),vt.setValue(G,"batchingIdTexture",ee._indirectTexture,Ye),vt.setOptional(G,ee,"batchingColorTexture"),ee._colorsTexture!==null&&vt.setValue(G,"batchingColorTexture",ee._colorsTexture,Ye));const Si=oe.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&ne.update(ee,oe,vn),(Tr||Ge.receiveShadow!==ee.receiveShadow)&&(Ge.receiveShadow=ee.receiveShadow,vt.setValue(G,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(un.envMapIntensity.value=V.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=jb()),Tr){if(vt.setValue(G,"toneMappingExposure",b.toneMappingExposure),Ge.needsLights&&R1(un,hs),Ce&&j.fog===!0&&ye.refreshFogUniforms(un,Ce),ye.refreshMaterialUniforms(un,j,ve,we,w.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Ut=y;let rn=0;for(const ir of w.state.lightProbeGridArray)ir.texture!==null&&(Ut.textures[rn]=ir.texture,Ut.min[rn]=ir.boundingBox.min,Ut.max[rn]=ir.boundingBox.max,Ut.resolution[rn]=ir.resolution,rn++);for(const ir in Ut)Ut[ir].length=rn;un.probesSH.value=Ut.textures,un.probesMin.value=Ut.min,un.probesMax.value=Ut.max,un.probesResolution.value=Ut.resolution}ac.upload(G,g0(Ge),un,Ye)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ac.upload(G,g0(Ge),un,Ye),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&vt.setValue(G,"center",ee.center),vt.setValue(G,"modelViewMatrix",ee.modelViewMatrix),vt.setValue(G,"normalMatrix",ee.normalMatrix),vt.setValue(G,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){const Ut=j.uniformsGroups;for(let rn=0,ir=Ut.length;rn<ir;rn++){const x0=Ut[rn];K.update(x0,vn),K.bind(x0,vn)}}return vn}function R1(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function P1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,V,oe){const j=Pe.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Pe.get(A.texture).__webglTexture=V,Pe.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:oe,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const oe=Pe.get(A);oe.__webglFramebuffer=V,oe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,oe=0){W=A,X=V,B=oe;let j=null,ee=!1,Ce=!1;if(A){const be=Pe.get(A);if(be.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,be.__webglFramebuffer),Q.copy(A.viewport),me.copy(A.scissor),Ie=A.scissorTest,Ee.viewport(Q),Ee.scissor(me),Ee.setScissorTest(Ie),O=-1;return}else if(be.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(be.__hasExternalTextures)Ye.rebindTextures(A,Pe.get(A.texture).__webglTexture,Pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const nt=A.depthTexture;if(be.__boundDepthTexture!==nt){if(nt!==null&&Pe.has(nt)&&(A.width!==nt.image.width||A.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ce=!0);const Xe=Pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[V])?j=Xe[V][oe]:j=Xe[V],ee=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?j=Pe.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?j=Xe[oe]:j=Xe,Q.copy(A.viewport),me.copy(A.scissor),Ie=A.scissorTest}else Q.copy(Ne).multiplyScalar(ve).floor(),me.copy(We).multiplyScalar(ve).floor(),Ie=Ve;if(oe!==0&&(j=N),Ee.bindFramebuffer(G.FRAMEBUFFER,j)&&Ee.drawBuffers(A,j),Ee.viewport(Q),Ee.scissor(me),Ee.setScissorTest(Ie),ee){const be=Pe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,oe)}else if(Ce){const be=V;for(let Fe=0;Fe<A.textures.length;Fe++){const Xe=Pe.get(A.textures[Fe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Fe,Xe.__webglTexture,oe,be)}}else if(A!==null&&oe!==0){const be=Pe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,oe)}O=-1};function _0(A){const V=Pe.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=pt.textureFormatReadable(A.format),V.__typeReadable=pt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,oe,j,ee,Ce,Be,be=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Ee.bindFramebuffer(G.FRAMEBUFFER,Fe);try{const Xe=A.textures[be],nt=Xe.format,ft=Xe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);const He=_0(Xe);if(He.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-j&&oe>=0&&oe<=A.height-ee&&G.readPixels(V,oe,j,ee,re.convert(nt),re.convert(ft),Ce)}finally{const Xe=W!==null?Pe.get(W).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,V,oe,j,ee,Ce,Be,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(V>=0&&V<=A.width-j&&oe>=0&&oe<=A.height-ee){Ee.bindFramebuffer(G.FRAMEBUFFER,Fe);const Xe=A.textures[be],nt=Xe.format,ft=Xe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);const He=_0(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ht),G.bufferData(G.PIXEL_PACK_BUFFER,Ce.byteLength,G.STREAM_READ),G.readPixels(V,oe,j,ee,re.convert(nt),re.convert(ft),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const $t=W!==null?Pe.get(W).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,$t);const Rt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await kw(G,Rt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ht),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ce),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ht),G.deleteSync(Rt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,oe=0){const j=Math.pow(2,-oe),ee=Math.floor(A.image.width*j),Ce=Math.floor(A.image.height*j),Be=V!==null?V.x:0,be=V!==null?V.y:0;Ye.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,oe,0,0,Be,be,ee,Ce),Ee.unbindTexture()},this.copyTextureToTexture=function(A,V,oe=null,j=null,ee=0,Ce=0){let Be,be,Fe,Xe,nt,ft,He,ht,$t;const Rt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(oe!==null)Be=oe.max.x-oe.min.x,be=oe.max.y-oe.min.y,Fe=oe.isBox3?oe.max.z-oe.min.z:1,Xe=oe.min.x,nt=oe.min.y,ft=oe.isBox3?oe.min.z:0;else{const vt=Math.pow(2,-ee);Be=Math.floor(Rt.width*vt),be=Math.floor(Rt.height*vt),A.isDataArrayTexture?Fe=Rt.depth:A.isData3DTexture?Fe=Math.floor(Rt.depth*vt):Fe=1,Xe=0,nt=0,ft=0}j!==null?(He=j.x,ht=j.y,$t=j.z):(He=0,ht=0,$t=0);const Ct=re.convert(V.format),gn=re.convert(V.type);let Ge;V.isData3DTexture?(Ye.setTexture3D(V,0),Ge=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ye.setTexture2DArray(V,0),Ge=G.TEXTURE_2D_ARRAY):(Ye.setTexture2D(V,0),Ge=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);const Pn=Ee.getParameter(G.UNPACK_ROW_LENGTH),yt=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),fs=Ee.getParameter(G.UNPACK_SKIP_PIXELS),vn=Ee.getParameter(G.UNPACK_SKIP_ROWS),Ul=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,Rt.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Rt.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,Xe),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,nt),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,ft);const Tr=A.isDataArrayTexture||A.isData3DTexture,hs=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const vt=Pe.get(A),un=Pe.get(V),Si=Pe.get(vt.__renderTarget),Ut=Pe.get(un.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,Si.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let rn=0;rn<Fe;rn++)Tr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,ee,ft+rn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.get(V).__webglTexture,Ce,$t+rn)),G.blitFramebuffer(Xe,nt,Xe+Be,nt+be,He,ht,He+Be,ht+be,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||Pe.has(A)){const vt=Pe.get(A),un=Pe.get(V);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,C),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,H);for(let Si=0;Si<Fe;Si++)Tr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,vt.__webglTexture,ee,ft+Si):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vt.__webglTexture,ee),hs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,Ce,$t+Si):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,Ce),ee!==0?G.blitFramebuffer(Xe,nt,Xe+Be,nt+be,He,ht,He+Be,ht+be,G.COLOR_BUFFER_BIT,G.NEAREST):hs?G.copyTexSubImage3D(Ge,Ce,He,ht,$t+Si,Xe,nt,Be,be):G.copyTexSubImage2D(Ge,Ce,He,ht,Xe,nt,Be,be);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else hs?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Ge,Ce,He,ht,$t,Be,be,Fe,Ct,gn,Rt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Ge,Ce,He,ht,$t,Be,be,Fe,Ct,Rt.data):G.texSubImage3D(Ge,Ce,He,ht,$t,Be,be,Fe,Ct,gn,Rt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ce,He,ht,Be,be,Ct,gn,Rt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ce,He,ht,Rt.width,Rt.height,Ct,Rt.data):G.texSubImage2D(G.TEXTURE_2D,Ce,He,ht,Be,be,Ct,gn,Rt);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,Pn),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yt),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,fs),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,vn),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,Ul),Ce===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(Ge),Ee.unbindTexture()},this.initRenderTarget=function(A){Pe.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){X=0,B=0,W=null,Ee.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const lc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ea{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tC=new n0(-1,1,1,-1,0,1);class nC extends Xt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}}const iC=new nC;class r0{constructor(e){this._mesh=new at(iC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class rC extends ea{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=El.clone(e.uniforms),this.material=new Fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new r0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Bv extends ea{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class sC extends ea{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new pe);this._width=i.width,this._height=i.height,t=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rC(lc),this.copyPass.material.blending=Ps,this.timer=new rT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Bv!==void 0&&(o instanceof Bv?i=!0:o instanceof sC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class aC extends ea{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Re}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const lC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class qo extends ea{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new kn(s,o,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new kn(s,o,{type:zn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new kn(s,o,{type:zn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=lC;this.highPassUniforms=El.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new pe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=El.clone(lc.uniforms),this.blendMaterial=new Fn({uniforms:this.copyUniforms,vertexShader:lc.vertexShader,fragmentShader:lc.fragmentShader,premultipliedAlpha:!0,blending:ns,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Re,this._oldClearAlpha=1,this._basic=new Ki,this._fsQuad=new r0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new pe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=qo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=qo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Fn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Fn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}qo.BlurDirectionX=new pe(1,0);qo.BlurDirectionY=new pe(0,1);const Pu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class uC extends ea{constructor(){super(),this.isOutputPass=!0,this.uniforms=El.clone(Pu.uniforms),this.material=new o1({name:Pu.name,uniforms:this.uniforms,vertexShader:Pu.vertexShader,fragmentShader:Pu.fragmentShader}),this._fsQuad=new r0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Im?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Um?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Dm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const an=(n,e,t)=>Math.max(e,Math.min(t,n)),pn=n=>an(n,0,1),st=(n,e,t)=>n+(e-n)*t,bt=(n,e,t)=>{const i=pn((t-n)/(e-n));return i*i*(3-2*i)},Ni=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),cC=n=>{const e=pn(n)-1;return 1+2.4*e*e*e+1.4*e*e};function Cn(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function rs(n,e,t,i,r){const s=new Float32Array(n*n),o=Cn(r);let a=.5,l=0,u=e,c=t;for(let h=0;h<i&&u<=n&&c<=n;h+=1){const f=new Float32Array(u*c);for(let p=0;p<f.length;p+=1)f[p]=o();for(let p=0;p<n;p+=1){const m=p/n*c,M=Math.floor(m),_=(M+1)%c,d=bt(0,1,m-M);for(let g=0;g<n;g+=1){const x=g/n*u,y=Math.floor(x),T=(y+1)%u,w=bt(0,1,x-y),v=st(f[M*u+y],f[M*u+T],w),S=st(f[_*u+y],f[_*u+T],w);s[p*n+g]+=a*st(v,S,d)}}l+=a,a*=.5,u*=2,c*=2}for(let h=0;h<s.length;h+=1)s[h]/=l;return s}const fC=(n,e)=>n[Math.min(n.length-1,Math.floor(e*n.length))],ur=n=>196*Math.pow(2,n/12),hC=[[-12,0,4,7,12],[-15,-3,4,7,12],[-7,0,5,9,12],[-5,2,7,11,14]],dC=[0,1,2,3,0,2,1,3],ya=[12,14,16,19,21,24,26,28],pC=.46;function mC(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let L=0;L<2;L+=1){const F=s.getChannelData(L);let N=0;for(let C=0;C<F.length;C+=1)N=st(N,Math.random()*2-1,.45),F[C]=N*Math.pow(1-C/F.length,3)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.45,o.connect(a).connect(t);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let L=0;L<u.length;L+=1)u[L]=Math.random()*2-1;const c=(L,F,N,C)=>{const H=e.createBiquadFilter();H.type=L,H.frequency.value=F,H.Q.value=N;const X=e.createGain();return X.gain.value=C,H.connect(X).connect(i),{filter:H,gain:X}},h=L=>{const F=e.createBufferSource();F.buffer=l,F.loop=!0,F.connect(L),F.start()},f=c("bandpass",380,.5,.03);h(f.filter);const p=c("lowpass",420,.6,0);h(p.filter);const m=e.createOscillator();m.frequency.value=4350;const M=e.createGain();M.gain.value=0;const _=e.createOscillator();_.type="square",_.frequency.value=27;const d=e.createGain();d.gain.value=.5,_.connect(d).connect(M.gain);const g=e.createGain();g.gain.value=0,m.connect(M).connect(g).connect(i),g.connect(o),m.start(),_.start();const x=(L,F,N,C,H)=>{const X=e.createOscillator();X.type="triangle",X.frequency.value=L;const B=e.createOscillator();B.frequency.value=L*2.005;const W=e.createGain();W.gain.setValueAtTime(H,C),W.gain.exponentialRampToValueAtTime(1e-4,C+N*.35);const O=e.createGain();O.gain.setValueAtTime(1e-4,C),O.gain.exponentialRampToValueAtTime(F,C+.008),O.gain.exponentialRampToValueAtTime(1e-4,C+N);const $=e.createBiquadFilter();$.type="lowpass",$.frequency.setValueAtTime(900+L*4,C),$.frequency.exponentialRampToValueAtTime(300+L,C+N*.6),X.connect(O),B.connect(W).connect(O),O.connect($),$.connect(i),$.connect(o),X.start(C),B.start(C),X.stop(C+N+.05),B.stop(C+N+.05)},y=(L,F,N,C,H,X=0)=>{const B=e.currentTime+X,W=e.createBufferSource();W.buffer=l;const O=e.createBiquadFilter();O.type="bandpass",O.Q.value=H,O.frequency.setValueAtTime(L,B),O.frequency.exponentialRampToValueAtTime(F,B+N);const $=e.createGain();$.gain.setValueAtTime(1e-4,B),$.gain.exponentialRampToValueAtTime(C,B+N*.25),$.gain.exponentialRampToValueAtTime(1e-4,B+N),W.connect(O).connect($).connect(i),W.start(B,Math.random()*1.5,N+.05)},T=(L,F,N,C,H=0)=>{const X=e.currentTime+H,B=e.createOscillator();B.frequency.setValueAtTime(L,X),B.frequency.exponentialRampToValueAtTime(F,X+N);const W=e.createGain();W.gain.setValueAtTime(1e-4,X),W.gain.exponentialRampToValueAtTime(C,X+Math.min(.01,N*.2)),W.gain.exponentialRampToValueAtTime(1e-4,X+N),B.connect(W),W.connect(i),W.connect(o),B.start(X),B.stop(X+N+.02)};let w=0,v=0,S=3,I=1.5,b=.5;return{bloom(L,F){const N=ya[Math.min(ya.length-1,Math.floor(L*ya.length))]-(F?12:0),C=e.currentTime;x(ur(N),.16,1.8,C,.7),x(ur(N+12),.05,1.2,C+.07,.6)},play(L){const F=e.currentTime;if(L==="dab")y(1500+Math.random()*500,700,.12,.3,.8),y(2600,1200,.08,.12,1,.05);else if(L==="cloud")y(700,1300,.26,.24,.6);else if(L==="knife")y(2600,900,.3,.26,2.4),T(2100,1500,.12,.012);else if(L==="dip")T(240,130,.12,.2),y(500,260,.14,.24,1.5);else if(L==="wash"){for(let N=0;N<5;N+=1)y(500+N%2*500,900-N%2*350,.17,.26,2,N*.13);for(let N=0;N<4;N+=1)T(900+Math.random()*900,1700,.05,.035,.1+N*.16);T(2400,2380,.4,.03,.66)}else if(L==="take")T(1100,820,.06,.09),y(1800,2400,.07,.1,2);else if(L==="dry")y(3200,2400,.12,.08,1.2);else if(L==="gather")T(620,940,.09,.12),x(ur(24),.07,.7,F+.05,.4);else if(L==="nibble")for(let N=0;N<14;N+=1)y(3e3+Math.random()*1200,2200,.035,.12,3,.25+N*.085+Math.random()*.02);else L==="log"?(T(150,70,.22,.32),y(700,260,.5,.26,.7,.08)):L==="step"?(T(105+Math.random()*18,62,.07,.1),y(420,220,.05,.05,1)):L==="deck"?(T(150+Math.random()*25,90,.08,.1),y(800,400,.05,.05,1)):L==="idea"?[0,4,7,12].forEach((N,C)=>x(ur(12+N),.09,1.3,F+C*.09,.5)):L==="hello"?[7,12].forEach((N,C)=>x(ur(N),.08,1,F+C*.12,.3)):(T(130,85,.2,.3,2.75),[-12,0,4,7,11,14,19].forEach((N,C)=>x(ur(N),.13,4.5,F+2.9+C*.13,.5)))},update(L,F){const N=e.currentTime;if(e.state==="running"){if(f.gain.gain.setTargetAtTime(st(.02,.1,F.outside)*(.75+Math.sin(N*.31)*.35),N,.4),f.filter.frequency.setTargetAtTime(340+Math.sin(N*.23)*130,N,.5),p.gain.gain.setTargetAtTime(.02+F.fire*.16,N,.3),g.gain.setTargetAtTime(F.evening*st(.012,.028,F.outside)*(.6+Math.sin(N*2.1)*.4),N,.1),b-=L,b<=0&&(b=.12+Math.random()*.9,y(1500+Math.random()*2500,900,.018+Math.random()*.02,.05+F.fire*.22,1.5)),I-=L,I<=0){I=2.2+Math.random()*5+F.evening*9;const C=2300+Math.random()*1500,H=st(.016,.034,F.outside),X=Math.random(),B=2+Math.floor(Math.random()*4);for(let W=0;W<B;W+=1)T(C*(X>.5?1+W%2*.22:1.25-W*.05),C*(X>.5?1.18:.96),.09+X*.07,H,W*(.13+X*.07))}for(w<N&&(w=N+.05);w<N+.25;){const C=Math.floor(v/8),H=v%8,X=hC[dC[C%8]],B=w+Math.random()*.018;H===0&&x(ur(X[0]),.13,3.4,B,.12),[2,3,5,6].includes(H)&&Math.random()<.72&&x(ur(X[1+(H+C)%4]),.05,1.9,B,.25),C%4!==3&&Math.random()<.2+F.life*.28-F.evening*.08&&(S=Math.max(0,Math.min(ya.length-1,S+Math.round((Math.random()-.5)*4))),x(ur(ya[S]),.055+F.life*.02,2.2,B,.35)),w+=pC*(1+F.evening*.16),v+=1}}}}}function Bs(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Xt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Hv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let M=0;M<o[c].length;++M)p.push(o[c][M][f]);const m=Hv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Hv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new en(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let m=0;m<t;m++){const M=c.getComponent(f,m);a.setComponent(f+h,m,M)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function gC(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l=[],u=new Map,c=[],h=["getX","getY","getZ","getW"],f=e*.5,p=Math.log10(1/e),m=Math.pow(10,p),M=f*m;for(let d=0;d<s;d++){const g=i?i.getX(d):d;let x="";for(let y=0,T=a.length;y<T;y++){const w=a[y],v=n.getAttribute(w),S=v.itemSize;for(let I=0;I<S;I++)x+=`${Math.trunc(v[h[I]](g)*m+M)},`}x in t?c.push(t[x]):(l.push(g),t[x]=o,c.push(o),o++)}const _=n.clone();for(const d in n.attributes)_.setAttribute(d,Gv(n.attributes[d],l,u));for(const d in n.morphAttributes)_.morphAttributes[d]=n.morphAttributes[d].map(g=>Gv(g,l,u));return _.setIndex(c),_}function Gv(n,e,t=new Map){const i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize;let o=i?t.get(r):void 0;if(o===void 0){const l=new r.array.constructor(e.length*s);for(let u=0;u<e.length;u++)for(let c=0;c<s;c++)l[u*s+c]=r.array[e[u]*s+c];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}const a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function ot(n,e,t,i=1.2){return new qi({map:n.map,bumpMap:n.bump,bumpScale:i,color:e,roughness:t})}function it(n,e,t,i,r,s=0){const o=new Xs(n,e,t),a=o.attributes.position,l=o.attributes.normal,u=o.attributes.uv;for(let c=0;c<a.count;c+=1){const h={x:a.getX(c),y:a.getY(c),z:a.getZ(c)},f=Math.abs(l.getX(c))>.5?"x":Math.abs(l.getY(c))>.5?"y":"z",p=["x","y","z"].filter(_=>_!==f),m=p.includes(i)?i:p[1],M=p[0]===m?p[1]:p[0];u.setXY(c,h[M]*r+s,h[m]*r+s*1.7)}return o}function fi(n,e,t,i=0,r=12){const s=new At(n,n,e,r,1),o=s.attributes.uv;for(let a=0;a<o.count;a+=1)o.setXY(a,o.getX(a)*.7+i,o.getY(a)*e*.45+i*2.3);return t==="x"&&s.rotateZ(Math.PI/2),t==="z"&&s.rotateX(Math.PI/2),s}class Lu{constructor(){this.shapes=new Map}add(e,t,i=0,r=0,s=0,o=0){const a=t.index?t.toNonIndexed():t;o&&a.rotateY(o),a.translate(i,r,s);const l=this.shapes.get(e);return l?l.push(a):this.shapes.set(e,[a]),this}into(e,t=!0,i=!0){for(const[r,s]of this.shapes){const o=new at(Bs(s),r);o.castShadow=t,o.receiveShadow=i,e.add(o)}this.shapes.clear()}}function Hs(n,e,t){const i=n.attributes.position;for(let r=0;r<i.count;r+=1){const s=i.getX(r),o=i.getY(r),a=i.getZ(r),u=1+(Math.sin(s*7.1+t)*Math.cos(o*6.3+t*1.7)+Math.sin(a*8.7-t)*.6+Math.sin((s+o+a)*17+t)*.35)*e;i.setXYZ(r,s*u,o*u,a*u)}return n.computeVertexNormals(),n}const co=(n,e)=>({name:n,color:new Re(e)}),s0=[co("White",16184040),co("Yellow",15907101),co("Crimson",11739452),co("Blue",2382e3),co("Green",4880940),co("Brown",5911840)],vC=5;class _C{constructor(){this.parts=[],this.load=0,this.color=new Re(14208438),this.name="Clean"}dip(e){this.parts.push(e),this.parts.length>vC&&this.parts.shift(),this.load=1,xC(this.parts,this.color),this.name=MC(this.color)}wash(){this.parts=[],this.load=0,this.color.set(14208438),this.name="Clean"}get dirty(){return this.parts.length>0}}function xC(n,e){let t=0,i=0,r=0;for(const o of n){const a=s0[o].color;t+=Math.log(a.r+.012),i+=Math.log(a.g+.012),r+=Math.log(a.b+.012)}const s=Math.max(1,n.length);return e.setRGB(Math.exp(t/s)-.012,Math.exp(i/s)-.012,Math.exp(r/s)-.012)}const yC=[["White",16184040],["Cream",15982504],["Yellow",15907101],["Marigold",14715426],["Butter",16045690],["Rust",11554847],["Autumn orange",13198111],["Crimson",11739452],["Rose",13660032],["Blush",15117744],["Plum",6236757],["Lavender",10128576],["Blue",2382e3],["Sky blue",7971026],["Pale blue",11848678],["Slate",4871272],["Storm grey",8226192],["Teal",3108200],["Sea green",6003328],["Green",4880940],["Spring green",9416252],["Moss",6514986],["Pine",2903347],["Sage",10334346],["Brown",5911840],["Umber",4008484],["Tan",11570536],["Olive",9075242],["Clay",9390644]],Vv=yC.map(([n,e])=>({name:n,color:new Re(e)}));function MC(n){let e=Vv[0].name,t=1/0;for(const i of Vv){const r=Math.sqrt(n.r)-Math.sqrt(i.color.r),s=Math.sqrt(n.g)-Math.sqrt(i.color.g),o=Math.sqrt(n.b)-Math.sqrt(i.color.b),a=r*r*1.1+s*s*1.6+o*o;a<t&&(t=a,e=i.name)}return e}const SC=n=>Math.sqrt(n.r*.3+n.g*.59+n.b*.11);function Wc(n){return n.r>n.g*1.12&&n.r>n.b*1.5&&SC(n)>.3}const fn=n=>n.getContext("2d");function ss(n,e,t=!0){const i=new pE(n);return t&&(i.wrapS=gl,i.wrapT=gl),e&&(i.colorSpace=jn),i.anisotropy=8,i}function Dl(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=fn(i).createImageData(e,e),o=fn(r).createImageData(e,e),a=new Float32Array(4);for(let l=0;l<e;l+=1)for(let u=0;u<e;u+=1){const c=l*e+u;t(c,u,l,a);for(let h=0;h<3;h+=1)s.data[c*4+h]=pn(a[h])*255,o.data[c*4+h]=pn(a[3])*255;s.data[c*4+3]=255,o.data[c*4+3]=255}return fn(i).putImageData(s,0,0),fn(r).putImageData(o,0,0),{map:ss(i,!0),bump:ss(r,!1)}}function Hr(n,e,t,i){const s=rs(512,48,3,4,e),o=rs(512,6,2,3,e+3),a=Cn(e+9),l=Array.from({length:Math.max(1,t)},()=>.82+a()*.36),u=Array.from({length:7},()=>({x:a()*512,y:a()*512,r:5+a()*9}));return Dl(n,512,(c,h,f,p)=>{const m=h/512*Math.max(1,t),M=Math.floor(m),_=t?bt(0,.035,Math.min(m-M,1-m+M)):1;let d=0;for(const y of u){const T=Math.hypot(h-y.x,(f-y.y)*.6)/y.r;T<2.4&&(d=Math.max(d,(1-bt(.5,2.4,T))*(.75+.25*Math.sin(T*9))))}const g=Math.pow(s[c],1.4),x=(.6+g*.46+(o[c]-.5)*.36)*l[M]*(1-d*.4)*st(.25,1,_)*i;p[0]=.94*x,p[1]=.77*x,p[2]=.55*x,p[3]=(.35+g*.5-d*.2)*_})}function wC(n){const t=Cn(77),i=6,r=Array.from({length:i*i},(o,a)=>({x:(a%i+.15+t()*.7)/i,y:(Math.floor(a/i)+.15+t()*.7)/i,t:.7+t()*.5,w:t()})),s=rs(512,12,12,5,78);return Dl(n,512,(o,a,l,u)=>{const c=a/512+(s[o]-.5)*.05,h=l/512+(s[o]-.5)*.05;let f=9,p=9,m=r[0];for(const d of r){let g=Math.abs(c-d.x),x=Math.abs(h-d.y);g=Math.min(g,1-g),x=Math.min(x,1-x)*1.35;const y=g*g+x*x;y<f?(p=f,f=y,m=d):y<p&&(p=y)}const M=bt(.006,.04,Math.sqrt(p)-Math.sqrt(f)),_=m.t*(.55+s[o]*.6)*st(.32,1,M);u[0]=st(.52,.62,m.w)*_,u[1]=st(.5,.53,m.w)*_,u[2]=st(.5,.44,m.w)*_,u[3]=M*(.6+s[o]*.4)})}function Jt(n,e,t,i,r,s,o=1){const a=rs(i,t,t,4,e),l=rs(i,4,4,3,e+1);return Dl(n,i,(u,c,h,f)=>{const p=pn(.5+(a[u]-.5)*1.8*o+(l[u]-.5)*.7);f[0]=st(r[0],s[0],p),f[1]=st(r[1],s[1],p),f[2]=st(r[2],s[2],p),f[3]=a[u]})}function Pp(n,e,t){const r=rs(256,32,32,3,401);return Dl(n,256,(s,o,a,l)=>{const u=o/256*e,c=a/256*e,h=(Math.floor(u)+Math.floor(c))%2===0,f=Math.sin(h?u%1*Math.PI:c%1*Math.PI)*.8+r[s]*.2,p=1-t+t*f+(r[s]-.5)*.12;l[0]=p,l[1]=p,l[2]=p,l[3]=f})}function EC(n){const t=[[.62,.24,.18],[.86,.72,.5],[.24,.36,.42],[.8,.62,.4],[.5,.2,.16],[.36,.42,.3],[.88,.76,.56]],i=rs(512,40,40,3,211);return Dl(n,512,(r,s,o,a)=>{const l=s/512-.5,u=o/512-.5,c=Math.hypot(l,u)*2*14,h=Math.floor(c),f=Math.sin(Math.atan2(u,l)*(h+1)*7+h)*.5+.5,p=Math.sin(c%1*Math.PI),m=t[h%t.length],M=(.55+f*.25+i[r]*.3)*(.55+p*.45);a[0]=m[0]*M,a[1]=m[1]*M,a[2]=m[2]*M,a[3]=p*(.5+f*.5)})}function TC(n){const t=n.canvas2d(128,128),i=fn(t),r=i.createImageData(128,128),s=rs(128,5,5,4,55);for(let o=0;o<128*128;o+=1){const a=o%128/128-.5,l=Math.floor(o/128)/128-.5,u=Math.hypot(a,l)*2+(s[o]-.5)*.7;r.data[o*4]=255,r.data[o*4+1]=255,r.data[o*4+2]=255,r.data[o*4+3]=255*(1-bt(.3,.86,u))*(1-bt(.85,1,Math.hypot(a,l)*2))}return i.putImageData(r,0,0),ss(t,!0,!1)}function Al(n,e){const t=n.canvas2d(64,64),i=fn(t),r=i.createRadialGradient(32,32,0,32,32,32);for(let s=0;s<=8;s+=1)r.addColorStop(s/8,`rgba(255,255,255,${Math.pow(1-s/8,e).toFixed(3)})`);return i.fillStyle=r,i.fillRect(0,0,64,64),ss(t,!0,!1)}function AC(n){const i=n.canvas2d(64,128),r=fn(i),s=r.createImageData(64,128);for(let o=0;o<128;o+=1)for(let a=0;a<64;a+=1){const l=1-o/128,u=.42*Math.pow(1-l,.65)*bt(-.02,.16,l)+.01,c=Math.abs(a/64-.5+Math.sin(l*7)*.05*l)/u,h=1-bt(.2,1,c),f=h*(1-l*.75),p=(o*64+a)*4;s.data[p]=255,s.data[p+1]=110+140*f,s.data[p+2]=20+150*f*f,s.data[p+3]=255*h*(1-l*.4)}return r.putImageData(s,0,0),ss(i,!0,!1)}const Na=1.38,Ao=.92,Wv=new z(1.45,1.52,-1.35),Xv=new z(4,.5,.65),Ia=new z(3.7,2.14,.65),vs=new z(-1.75,.86,-3.36),bC=new z(-.1,.8,-1.35),hr=new z(-2.85,0,-1.9),Es=new z(-3.62,1.5,-2.6),cr=2.7,Nr=4.4;function CC(n,e,t,i){const r=Cn(88),s=new Lu,o=ot(Hr(n,3,0,1),16179910,.82,3),a=ot(Hr(n,8,5,.95),15718840,.62,2),l=ot(Hr(n,12,0,1.05),14201998,.6,2),u=ot(Hr(n,15,0,1.2),16510683,.7,1.5),c=ot(wC(n),13221812,.95,6),h=Pp(n,32,.25),f=ot(Jt(n,71,32,128,[.5,.5,.52],[.8,.8,.8]),3815478,.55,1);f.metalness=.6;const p=Jt(n,73,20,128,[.8,.8,.78],[1,1,1],.6),m=()=>r()*3;s.add(a,it(9.3,.2,7.3,"z",.6),0,-.1,0);const M=(k,q)=>{for(let se=.12;se<Nr-.15;se+=.27){const D=se<cr?4.72:4.6*(1-(se-cr)/(Nr-cr));let ne=-D;const P=q.filter(Z=>se>Z.y0&&se<Z.y1).sort((Z,re)=>Z.x0-re.x0);for(const Z of[...P,{x0:D,x1:D,y0:0,y1:0}]){const re=Z.x0-ne;re>.05&&s.add(o,fi(.17,re,"x",m()),ne+re/2,se,k),ne=Z.x1}}},_={x0:-2.75,x1:1.95,y0:.72,y1:3.02},d={x0:2.72,x1:3.88,y0:0,y1:2.2};M(-3.62,[_,d]),M(3.62,[]);for(const k of[-4.62,4.62])for(let q=.12;q<cr+.05;q+=.27)s.add(o,fi(.17,7.5,"z",m()),k,q,0);for(const k of[-4.64,4.64])s.add(l,it(.12,3.1,7.4,"z",1),k,1.22,0);for(const k of[-3.7,3.6]){const q=new jm([new pe(-4.7,-.3),new pe(4.7,-.3),new pe(4.7,cr),new pe(0,Nr+.05),new pe(-4.7,cr)]);if(k<0)for(const se of[_,d])q.holes.push(new wp([new pe(se.x0,se.y0),new pe(se.x1,se.y0),new pe(se.x1,se.y1),new pe(se.x0,se.y1)]));s.add(l,new mf(q,{depth:.1,bevelEnabled:!1}),0,0,k)}const g=Math.atan2(Nr-cr,4.6),x=Math.hypot(Nr-cr,4.6)+.55;for(const k of[-1,1]){const q=it(x,.12,8.6,"x",.7);q.rotateZ(-k*g),s.add(a,q,k*(Math.cos(g)*x*.5),Nr+.08-Math.sin(g)*x*.5,0);for(let se=-3;se<=3.01;se+=1.5){const D=it(x-.5,.13,.1,"x",1,m());D.rotateZ(-k*g),s.add(l,D,k*(Math.cos(g)*(x-.5)*.5),Nr-.05-Math.sin(g)*(x-.5)*.5,se)}}s.add(l,fi(.13,7.3,"z"),0,Nr-.15,0);for(const k of[-1.6,1.6])s.add(l,it(9.2,.2,.18,"x",1,k),0,cr+.05,k);const y=_.x1-_.x0,T=(_.x0+_.x1)/2,w=_.y1-_.y0;for(const k of[_.x0,_.x1])s.add(l,it(.14,w+.1,.42,"y",1,m()),k,_.y0+w/2,-3.62);s.add(l,it(y+.3,.14,.42,"x",1),T,_.y1,-3.62),s.add(u,it(y+.34,.08,.62,"x",1),T,_.y0+.04,-3.5);for(const k of[_.x0+y/3,_.x0+y*2/3])s.add(l,it(.055,w,.07,"y",1,m()),k,_.y0+w/2,-3.66);s.add(l,it(y,.05,.06,"x",1),T,2.42,-3.66);for(const k of[d.x0,d.x1])s.add(l,it(.12,2.25,.42,"y",1,m()),k,1.12,-3.62);s.add(l,it(1.4,.13,.42,"x",1),3.3,2.22,-3.62),s.add(u,it(.07,2.1,1.08,"y",1.3),3.98,1.07,-4.36),s.add(a,it(4.6,.14,3.1,"x",.6),4.55,-.09,-5.2);for(const k of[2.35,4.55,6.75])s.add(o,fi(.09,1.02,"y",m()),k,.45,-6.66);for(const k of[-5.2,-3.95])for(const q of[2.35,6.75])s.add(o,fi(.09,1.02,"y",m()),q,.45,k);s.add(o,fi(.075,4.6,"x"),4.55,.94,-6.66).add(o,fi(.05,4.5,"x"),4.55,.5,-6.66);for(const k of[2.35,6.75])s.add(o,fi(.075,2.8,"z"),k,.94,-5.27).add(o,fi(.05,2.8,"z"),k,.5,-5.27);for(const k of[2.5,4.55,6.6])s.add(o,fi(.14,5,"y"),k,-2.6,-6.4);s.add(c,it(9.7,3,7.7,"y",.4),0,-1.71,0),s.add(u,it(1.3,.07,.4,"x",1),5.6,.44,-4.35).add(l,it(.08,.42,.36,"y",1),5.1,.2,-4.35).add(l,it(.08,.42,.36,"y",1),6.1,.2,-4.35),s.add(c,it(.75,.98,.55,"y",.95),4.12,.49,-.08).add(c,it(.75,.98,.55,"y",.95,.3),4.12,.49,1.38).add(c,it(.75,4.4,2.01,"y",.95,.6),4.12,3.16,.65).add(c,it(.22,1,.94,"y",.95),4.4,.5,.65).add(c,it(.65,.09,2.1,"z",.95,.2),3.48,.035,.65),s.add(f,new At(.014,.014,.1,10).rotateZ(Math.PI/2-.3),Ia.x+.01,Ia.y+.3,Ia.z),s.add(l,it(.34,.13,2.2,"z",1),3.66,1.42,.65);for(const[k,q,se]of[[3.98,.55,.2],[4.05,.78,-.3],[3.95,.68,1.3]])s.add(o,fi(.06,.5,"z",m()).rotateX(.1),k,.16+Math.abs(se)*.08,q,se);for(const[k,q]of[[-.12,.2],[.02,.13],[1.44,.17]])s.add(Nu(p,15787208,.5),new At(.035,.038,q,12),3.62,1.49+q/2,k);for(let k=0;k<7;k+=1)s.add(o,fi(.055,.42,"x",m()),4.05,.09+Math.floor(k/3)*.1,2.15+k%3*.12+Math.floor(k/3)%2*.06);const v=bC;s.add(a,it(1.36,.06,.72,"x",.8),v.x,v.y-.03,v.z).add(l,it(1.2,.1,.58,"x",1),v.x,v.y-.11,v.z);for(const k of[-.58,.58])for(const q of[-.27,.27])s.add(l,it(.07,.74,.07,"y",1,m()),v.x+k,.37,v.z+q);for(const k of[.45,.95,1.45])s.add(l,it(2.1,.05,.36,"x",1,k),1.9,k,3.25);for(const k of[.87,2.93])s.add(l,it(.06,1.55,.36,"y",1,k),k,.77,3.25);const S=[11739452,2382e3,15907101,4880940,15327952,8014442,4157299,13198111].map(k=>Nu(p,k,.45));for(let k=0;k<26;k+=1){const q=[.475,.975,1.475][k%3],se=1.02+k/26*1.8+(r()-.5)*.04,D=S[Math.floor(r()*S.length)];if(r()>.45){const ne=.2+r()*.12;s.add(D,it(.05,ne,.2,"y",2),se,q+ne/2,3.24)}else s.add(D,new At(.055,.055,.13,14),se,q+.065,3.2)}const I=ot(h,8145466,.95,4),b=ot(h,14267514,.95,4),L=(k,q,se)=>Hs(new Ri(.5,.35,6,14).scale(k,q*.74,se),.006,2);s.add(I,L(.95,.42,.9),-3.15,.36,2.5).add(I,L(.95,1.05,.32),-3.32,.75,2.88,-.45).add(I,L(.26,.62,.85),-3.63,.46,2.28,-.45).add(I,L(.26,.62,.85),-2.78,.46,2.72,-.45).add(b,L(.46,.4,.18),-3.16,.76,2.62,-.45),s.add(f,new At(.17,.2,.04,20),-4.05,.02,1.75).add(f,new At(.016,.016,1.6,8),-4.05,.82,1.75);const F=Nu(p,11822142,.85),N=ot(Jt(n,19,22,128,[.4,.5,.3],[.9,1,.7]),7313996,.8);N.side=Un;for(const[k,q,se,D]of[[1.5,.8,-3.42,.75],[-4.1,0,.4,1.7],[2.42,0,-3.1,1.3]]){s.add(F,new At(.12*D,.085*D,.17*D,16),k,q+.085*D,se);for(let ne=0;ne<13;ne+=1){const P=new St(.05*D,6,5).scale(.55,3.4,.14).translate(0,.15*D,0);P.rotateZ(.25+r()*.75),P.rotateY(ne*2.4),s.add(N,P,k,q+.15*D,se)}}const C=new at(new At(1.35,1.35,.025,64),ot(EC(n),16777215,.98,5));C.position.set(-.4,.013,1.35),C.receiveShadow=!0,e.add(C);const H=Math.atan2(-.52,.85),X=(k,q)=>{const se=Math.sin(q),D=Math.cos(q),ne=(P,Z,re,U)=>s.add(u,P,k.x+Z*D+U*se,re,k.z-Z*se+U*D,q);for(const P of[-1,1])ne(it(.05,2.15,.045,"y",1,P).rotateX(-.12).rotateZ(P*-.07),P*.36,1.06,-.02);ne(it(.05,2,.045,"y",1,.4).rotateX(.32),0,.96,-.54),ne(it(1.05,.05,.12,"x",1),0,k.y-.52,.04),ne(it(.7,.05,.05,"x",1),0,.45,.03)};X(Wv,H);const B=Math.atan2(hr.x-Es.x,hr.z-Es.z);X(Es,B),s.into(e);const W=Pp(n,96,.12),O=k=>new qi({map:k,color:14605010,bumpMap:W.bump,bumpScale:.18,roughness:.72}),$=new Gt,Q=new at(new ii(Na,Ao),O(t));Q.position.z=.022,Q.receiveShadow=!0;const me=new at(it(Na,Ao,.04,"x",1),ot(h,15327176,.9));me.castShadow=!0;const Ie=new Lu,te=.09;for(const k of[-1,1])Ie.add(l,it(Na+te*2,te,.075,"x",1.4),0,k*(Ao/2+te/2-.012),.016),Ie.add(l,it(te,Ao,.07,"y",1.4),k*(Na/2+te/2-.012),0,.016);const ge=new Gt;Ie.into(ge),$.add(Q,me,ge),e.add($);const Te={position:Wv.clone(),quaternion:new zi().setFromEuler(new xi(-.12,H,0,"YXZ"))},we={position:Ia.clone(),quaternion:new zi().setFromEuler(new xi(0,-Math.PI/2,0))},ve=new at(new ii(1.05,.7),O(i));ve.position.copy(Es).add(new z(Math.sin(B)*.03,0,Math.cos(B)*.03)),ve.rotation.set(-.12,B,0,"YXZ"),e.add(ve);const Ue=new at(it(1.05,.7,.03,"x",1),ot(h,15327176,.9));Ue.position.copy(Es),Ue.rotation.copy(ve.rotation),Ue.castShadow=!0,e.add(Ue);const Qe=new Gt;Qe.position.set(v.x-.02,v.y+.1,v.z+.1),Qe.rotation.x=.36,e.add(Qe);const Ne=new at(new At(.5,.5,.022,48).scale(1.12,1,.52),ot(Hr(n,41,0,1.1),14262374,.4,1));Ne.castShadow=!0,Ne.receiveShadow=!0,Qe.add(Ne);const We=Jt(n,87,16,128,[.82,.82,.82],[1,1,1],.8),Ve=(k,q,se,D,ne)=>{const P=ot(We,k,.28,3),Z=new at(Hs(new St(D,20,14),.07,ne).scale(1,.42,.9),P);return Z.position.set(q,.014,se),Z.castShadow=!0,Qe.add(Z),P},ie=s0.map((k,q)=>{const se=-.42+q*.168,D=-.1-Math.sin(q/5*Math.PI)*.06;return Ve(k.color,se,D,.06,q*3),new z(se,.03,D).applyEuler(Qe.rotation).add(Qe.position)}),le=Ve(14208438,.02,.1,.095,40);le.roughness=.2;const he=new z(v.x+.53,v.y+.12,v.z-.1),ue=new qi({map:p.map,bumpMap:p.bump,color:14675696,transparent:!0,opacity:.28,roughness:.08,envMapIntensity:2.5,depthWrite:!1,side:Un}),de=new at(new At(.095,.085,.24,24,1,!0),ue);de.position.copy(he);const ke=new qi({map:p.map,bumpMap:p.bump,color:10405586,roughness:.08,transparent:!0,opacity:.82}),Ae=new at(new At(.086,.079,.17,24),ke);Ae.position.copy(he).setY(he.y-.03),e.add(Ae,de);const $e=new Lu,qe=[],je=[];for(let k=0;k<4;k+=1){const q=v.x-.55+k*.25,se=v.z-.25;$e.add(Nu(p,[5208666,8363968,9144209,11032378][k],.4),new At(.05,.045,.12,18),q,v.y+.06,se);const D=o0(n,k);D.group.position.set(q,v.y+.27,se),D.group.rotation.set(-.12,k*.8,.1-k*.07),e.add(D.group),je.push(D.group),qe.push(new z(q,v.y+.26,se))}$e.into(e);const G=AC(n),Et=[];for(let k=0;k<6;k+=1){const q=new Gc(new xl({map:G,blending:ns,depthWrite:!1,transparent:!0,color:16777215}));q.center.set(.5,.05),q.position.set(3.93+k%2*.07,.2,.42+k*.09),e.add(q),Et.push(q)}const Ke=new bu(16747068,6,9,1.8);Ke.position.set(3.35,.65,.65),e.add(Ke);const pt=new qi({map:h.map,bumpMap:h.bump,color:15916208,emissive:16758886,emissiveIntensity:.1,side:Un,roughness:.9}),Ee=new at(new At(.15,.27,.3,28,1,!0),pt);Ee.position.set(-4.05,1.68,1.75),e.add(Ee);const lt=new bu(16761466,0,8,1.7);lt.position.set(-3.8,1.62,1.8);const Pe=new bu(16763274,0,7,1.6);Pe.position.set(.5,2.45,-.9);const Ye=new at(new St(.075,16,12),new qi({map:p.map,color:16773328,emissive:16760432,emissiveIntensity:.2,roughness:.4}));Ye.position.copy(Pe.position);const R=new Lu().add(f,new Nl(.17,.12,24,1,!0).translate(0,.08,0),.5,2.47,-.9).add(f,new At(.006,.006,1.5,6),.5,3.33,-.9);f.side=Un,R.into(e,!1),e.add(lt,Pe,Ye);const E=Ye.material,J=new Gc(new xl({map:Al(n,1.6),color:16742954,blending:ns,depthWrite:!1,transparent:!0,opacity:.6}));J.position.set(3.9,.35,.65),J.scale.set(1.5,1.1,1),e.add(J);const fe=new bu(16770756,5,14,1.2);fe.position.set(-.6,2.35,.9),e.add(fe);let ae=1;const ye=new Re(14208438),Se=new Re(10405586);return{walls:[{x0:-9,x1:-4.42,z0:-4,z1:4},{x0:4.42,x1:9,z0:-3.4,z1:4},{x0:-9,x1:9,z0:3.42,z1:6},{x0:-9,x1:2.8,z0:-9,z1:-3.38},{x0:3.8,x1:9,z0:-3.86,z1:-3.38},{x0:2,x1:9,z0:-9,z1:-6.55},{x0:6.65,x1:9,z0:-7,z1:-3},{x0:1,x1:2.45,z0:-7,z1:-3.38},{x0:3.9,x1:4.06,z0:-4.9,z1:-3.8},{x0:4.9,x1:6.3,z0:-4.56,z1:-4.14},{x0:3.2,x1:5,z0:-.42,z1:2.55},{x0:v.x-.68,x1:v.x+.68,z0:v.z-.36,z1:v.z+.36},{x0:.95,x1:2,z0:-1.95,z1:-1.05},{x0:.8,x1:3,z0:3.02,z1:4},{x0:-4.6,x1:-2.55,z0:1.55,z1:4},{x0:-4.5,x1:-2.5,z0:-4,z1:-1.6}],picture:$,canvas:Q,easelPose:Te,hookPose:we,pigments:ie,jar:he,brushes:qe,stood:je,mixture:ye,water:Se,bobCanvas:ve,frame:ge,hangEarlier(k,q){const se=new Gt,D=new at(new ii(.96,.64),O(q));D.position.z=.03;const ne=new at(it(1.08,.76,.05,"x",1.4),l);ne.castShadow=!0,se.add(D,ne),se.position.set(.1-k*1.25,1.9,3.41),se.rotation.y=Math.PI,e.add(se)},update(k,q,se,D){ae=Ni(ae,se,2,k),Et.forEach((P,Z)=>{const re=.75+Math.sin(q*(7+Z)+Z*2)*.16+Math.sin(q*15.3+Z*5)*.1;P.scale.set((.17+ae*.1)*(.9+re*.2),(.16+ae*.42)*re,1),P.material.color.setScalar(.5+ae*.75)});const ne=.9+Math.sin(q*9.1)*.05+Math.sin(q*23)*.05;Ke.intensity=(1.6+ae*6)*ne*st(.75,1.15,D),J.material.opacity=.3+ae*.4,fe.intensity=st(5,1.6,D),lt.intensity=D*8,Pe.intensity=2.6+D*6,pt.emissiveIntensity=.08+D*1.1,E.emissiveIntensity=.5+D*3,le.color.lerp(ye,1-Math.exp(-k*9)),ke.color.lerp(Se,1-Math.exp(-k*3))}}}const Yv=new Map;function Nu(n,e,t){const i=`${n.map.uuid}${e}`,r=Yv.get(i);if(r)return r;const s=ot(n,e,t,.8);return Yv.set(i,s),s}let qv=null,Ma=null,Ah=null;function o0(n,e){qv??(qv=ot(Hr(n,52,0,1.1),12876092,.35,.6)),Ah??(Ah=Jt(n,53,48,128,[.62,.6,.56],[1,1,1],1.4)),Ma||(Ma=ot(Ah,13225168,.3,.4),Ma.metalness=.85);const t=new Gt,i=(s,o,a)=>{const l=new at(s,o);l.position.y=a,l.castShadow=!0,t.add(l)},r=ot(Ah,14208438,.55,2);if(i(new At(.008,.0125,.3,10),qv,-.05),e===2){i(new At(.004,.006,.06,8),Ma,.125);const s=new At(.004,.032,.13,3,1).scale(1,1,.12);i(s,r,.2)}else i(new At(.012,.0095,.045,12).scale(e===0?1.5:1,1,1),Ma,.115),e===0?i(new At(.058,.015,.075,18).scale(1,1,.2),r,.172):e===1?i(new St(.03,16,12).scale(1,1.35,1),r,.17):i(new At(.013,.013,.062,12).scale(1,1,.45),r,.165);return{group:t,tip:r}}const Iu=[new z(3.2,0,-5.6),new z(5.2,0,-5.9),new z(6.2,0,-5.1),new z(4.5,0,-4.6),new z(-1.7,0,2.3),new z(3.2,0,2.9),new z(-3.9,0,-.6),new z(2.7,0,-2.5)],M1=(n,e,t,i)=>{const r=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+r*(1-Math.exp(-t*i))};function RC(n,e){const t=Pp(n,30,.22),i=ot(t,9417942,.9,2),r=ot(t,4018807,.92,2.5),s=ot(Jt(n,101,28,128,[.9,.86,.84],[1,1,1],.6),14920582,.65,.5),o=Jt(n,102,14,256,[.45,.4,.36],[1,.95,.9],1.7),a=ot(o,11563071,.95,5),l=ot(Jt(n,103,20,128,[.6,.6,.6],[1,1,1]),5913126,.6),u=ot(Jt(n,104,8,64,[.95,.95,.95],[1,1,1]),16777215,.3,.1),c=ot(Jt(n,105,8,64,[.8,.8,.8],[1,1,1]),2767434,.15,.1),h=new Gt;h.position.copy(hr),e.add(h);const f=(N,C,H,X,B,W)=>{const O=new at(C,H);return O.position.set(X,B,W),O.castShadow=!0,O.receiveShadow=!0,N.add(O),O};for(const N of[-1,1])f(h,new Ri(.083,.68,6,16),r,N*.1,.46,0),f(h,new Ri(.06,.13,6,12).rotateX(Math.PI/2),l,N*.105,.05,.05);const p=new Gt;p.position.y=.88,h.add(p),f(p,new Ri(.175,.32,8,22).scale(1.08,1,.74),i,0,.27,0),f(p,new At(.178,.172,.05,22).scale(1.05,1,.78),l,0,.03,0),f(p,new At(.062,.075,.13,14),s,0,.58,.005);for(const N of[-1,1])f(p,new Xs(.085,.025,.11).rotateZ(N*.6).rotateY(N*.4),i,N*.06,.53,.07);const m=new Gt;m.position.set(0,.73,.015),p.add(m),f(m,new St(.112,24,20).scale(.93,1.16,.98),s,0,.01,0),f(m,new St(.02,12,10).scale(.85,1.35,1.2),s,0,-.005,.113);for(const N of[-1,1])f(m,new St(.024,10,8).scale(.5,1.2,.9),s,N*.106,0,0);const M=[];for(const N of[-1,1])M.push(f(m,new St(.0165,12,10),u,N*.038,.03,.092),f(m,new St(.0095,10,8),c,N*.037,.03,.103)),f(m,new Ri(.0065,.026,4,8).rotateZ(Math.PI/2-N*.16),a,N*.039,.061,.103);const _=[];for(let N=0;N<46;N+=1){const C=1-N/45*1.35,H=Math.sqrt(Math.max(0,1-C*C)),X=N*2.4,B=Math.cos(X)*H,W=Math.sin(X)*H;W>.3&&C<.52||_.push(Hs(new St(.072,12,9),.05,N).translate(B*.135,.062+C*.135,W*.13-.018))}f(m,Bs(_),a,0,0,0);const d=[];for(let N=0;N<11;N+=1){const C=(N-5)/5*1.45;d.push(Hs(new St(.036,10,8),.05,N+60).translate(Math.sin(C)*.088,-.068-Math.cos(C)*.026,Math.cos(C)*.075+.012))}for(const N of[-1,1])d.push(new Ri(.0125,.034,4,8).rotateZ(Math.PI/2+N*.32).translate(N*.024,-.034,.112));f(m,Bs(d.map(N=>N.toNonIndexed())),a,0,0,0);const g=N=>{const C=new Gt;C.position.set(N*.215,.47,0),p.add(C),f(C,new Ri(.054,.2,6,14),i,0,-.12,0);const H=new Gt;return H.position.y=-.27,C.add(H),f(H,new Ri(.039,.18,6,12),s,0,-.11,0),f(H,new At(.052,.05,.05,14),i,0,-.015,0),f(H,new St(.046,14,10).scale(.85,1.15,.6),s,0,-.245,0),{upper:C,lower:H}},x=g(-1),y=g(1);y.upper.rotation.set(-.35,0,.12),y.lower.rotation.set(-1.25,0,-.35);const T=o0(n,0);T.group.rotation.x=Math.PI-.5,T.group.position.set(0,-.32,.03),x.lower.add(T.group);const w=f(y.lower,new At(.17,.17,.012,28).scale(1.3,1,.85),l,.03,-.27,.07);w.rotation.x=1.35,[16184040,15907101,11739452,2382e3,4880940].forEach((N,C)=>f(w,new St(.024,10,8).scale(1,.4,1),ot(o,N,.3,.5),Math.cos(C*.8+.4)*.15,.01,Math.sin(C*.8+.4)*.09));const S=Math.atan2(Es.x-hr.x,Es.z-hr.z);h.rotation.y=S;let I=0,b=0,L=0;return{head:new z(hr.x,1.62,hr.z),attend(N){I=Math.max(I,N)},tint(N){T.tip.color.copy(N)},update(N,C,H){I=Math.max(0,I-N);const X=Math.atan2(H.x-hr.x,H.z-hr.z),B=I>0?X:S;h.rotation.y=M1(h.rotation.y,I>0?S+Math.atan2(Math.sin(X-S),Math.cos(X-S))*.62:S,3,N);const W=Math.atan2(Math.sin(B-h.rotation.y),Math.cos(B-h.rotation.y));b=Ni(b,an(W,-1.1,1.1),5,N),L=Ni(L,I>0?Math.sin(C*5)*.045:.05,6,N),m.rotation.set(L,b,Math.sin(C*.7)*.025),p.scale.setScalar(1+Math.sin(C*1.4)*.006),p.rotation.z=Math.sin(C*.5)*.018;const O=I>0?0:bt(-.2,.4,Math.sin(C*.45)),$=Math.sin(C*6.5)*.09*O;x.upper.rotation.set(Ni(x.upper.rotation.x,-.95-O*.45+$,6,N),0,Ni(x.upper.rotation.z,-.2+Math.sin(C*.8)*.16*O,6,N)),x.lower.rotation.x=Ni(x.lower.rotation.x,-1+O*.4+$,6,N),y.upper.rotation.x=-.35+Math.sin(C*.9)*.02;const Q=C%4.1<.12?.1:.8;for(const me of M)me.scale.y=Q}}}function PC(n,e){const t=ot(Jt(n,131,40,128,[.6,.55,.5],[1,1,1],1.5),11887148,.95,4),i=ot(Jt(n,132,40,128,[.8,.8,.78],[1,1,1],1),15785152,.95,3),r=ot(Jt(n,133,8,64,[.7,.7,.7],[1,1,1]),1511951,.12,.1),s=ot(Jt(n,134,14,64,[.7,.7,.7],[1,1,1]),10118448,.5,1),o=new Gt;o.position.copy(vs),e.add(o);const a=(M,_,d,g,x,y)=>{const T=new at(_,d);return T.position.set(g,x,y),T.castShadow=!0,M.add(T),T};a(o,new St(.075,18,14).scale(.9,1.25,1),t,0,.085,0),a(o,new St(.056,14,12).scale(.85,1.3,.8),i,0,.085,.032);for(const M of[-1,1])a(o,new St(.036,12,10).scale(.8,1,1.4),t,M*.055,.035,.02);const l=new Gt;l.position.set(0,.205,.03),o.add(l),a(l,new St(.05,16,14).scale(.92,.95,1.12),t,0,0,0),a(l,new St(.026,12,10).scale(1,.8,1),i,0,-.014,.043),a(l,new St(.0085,8,6),r,0,-.004,.068);for(const M of[-1,1])a(l,new St(.0105,10,8),r,M*.034,.012,.036),a(l,new Nl(.016,.045,8).rotateZ(-M*.2),t,M*.029,.058,-.008);const u=new Gt;u.position.set(0,.13,.075),o.add(u);for(const M of[-1,1])a(u,new Ri(.012,.045,4,8).rotateX(1.1),t,M*.026,0,-.012);const c=a(u,new St(.02,12,10),s,0,.008,.018);c.visible=!1;const h=[];for(let M=0;M<10;M+=1)h.push(a(o,Hs(new St(.03+Math.sin(M/9*Math.PI*.85)*.038,12,10),.05,M),t,0,0,0));let f=0,p=0,m=0;return{at:vs.clone().add(new z(0,.14,0)),feed(){f=6,p=1},update(M,_,d){f=Math.max(0,f-M),p=Math.max(0,p-M*1.7),c.visible=f>0,o.position.y=vs.y+Math.abs(Math.sin(p*Math.PI*2))*.09;const x=Math.hypot(d.x-vs.x,d.z-vs.z)<2.6?Math.atan2(d.x-vs.x,d.z-vs.z):Math.sin(Math.floor(_*.4)*2.3)*1.2;m=M1(m,x,7,M),o.rotation.y=m*.55,l.rotation.set(f>0?.25+Math.sin(_*24)*.05:Math.sin(_*1.1)*.06,m*.45,0),u.position.y=.13+(f>0?.035+Math.sin(_*24)*.004:0);const y=Math.max(0,Math.sin(_*1.7))*Math.sin(_*13)*.12;let T=0,w=.04,v=-.075,S=.25;for(let I=0;I<h.length;I+=1)h[I].position.set(T,w,v),S+=I<6?.17+y*.15:-.52,v-=Math.cos(S)*.034,w+=Math.sin(S)*.036+.004,T+=y*.015*I}}}const $v=()=>({trees:0,leafy:0,clouds:0,mist:0,mountains:0,cabins:0,dips:0,mixed:0,washes:0,found:0,carried:0,fed:0,logs:0,friends:0}),_s=[{text:()=>"Dip the brush in a colour",done:n=>n.dips>0,say:"That is a fine colour. Now touch it to the canvas and see what turns up outside."},{text:()=>"Dab a tree on the canvas",done:n=>n.trees>0,say:"Look out the window. There it stands, as if it had always been there."},{text:()=>"Paint that tree a friend",done:n=>n.friends>0,say:"Now they have someone to talk to when the wind gets up."},{text:()=>"Wash the brush in the jar",done:n=>n.washes>0,say:"A clean brush is a fresh start. A dirty one mixes colours. Both are good."},{text:()=>"Take the cloud brush to the sky",done:n=>n.clouds>0,say:"Clouds are very free. Let that one drift where it likes."},{text:()=>"Dip in two colours to mix them",done:n=>n.mixed>0,say:"You made that colour. Nobody else has quite the same one."},{text:()=>"Raise a mountain with the knife",done:n=>n.mountains>0,say:"A whole mountain, and it took you one breath."},{text:n=>n.carried?"Give the squirrel an acorn":"Find an acorn out on the deck",done:n=>n.fed>0,say:"You have made a friend for life there."},{text:()=>"Build a little cabin",done:n=>n.cabins>0,say:"Somebody has the kettle on in there already."},{text:()=>"Lay some mist by the lake",done:n=>n.mist>0,say:"Mist is just a cloud that came down to rest."},{text:()=>"Try a tree in autumn colours",done:n=>n.leafy>0,say:"Warm colours grow a different kind of tree. I like that one."},{text:()=>"Put a log on the fire",done:n=>n.logs>0,say:"That is better. A warm room makes a loose wrist."},{text:n=>`Grow a small wood: ${Math.min(12,n.trees)} of 12 trees`,done:n=>n.trees>=12,say:"Hear that? The birds have found your trees."},{text:n=>`Fill the sky: ${Math.min(5,n.clouds)} of 5 clouds`,done:n=>n.clouds>=5,say:"That is a sky you could lie on your back under all day."}],LC="Paint what you like until sunset",NC="Good morning. Come on in and find a spot. The valley is bare, and it is all yours.",IC=["There are no mistakes in here. Only things we did not plan.","Take your time. The mountain has.","If you do not know where a tree goes, ask it. It will lean one way or the other.","I leave the hard edges for the furniture.","You can stand on the deck a while. Looking is half of painting.","Put a little dark in, and the light has somewhere to sit.","That lake has been waiting all morning for something to look at.","Nobody is counting. Paint for the pleasure of it.","My first hundred trees looked like bottle brushes. I was fond of every one.","A bit of white in the blue, and you have a whole summer."],DC={tree:["There is a proud one.","That one has a story.","Good. Let it lean if it wants to.","Room there for a bird or two."],cloud:["Soft as you like.","That one looks well rested.","Just a whisper. Lovely."],mountain:["Strong and quiet. That is all a mountain has to be.","Snow on the light side, shade on the other. There."],cabin:["I would live there.","Leave the door on the latch for them."]},UC=["Hello there. How is your painting coming along?","Mine is a slow one today. No hurry on it.","You have a good eye. I can tell by how long you look.","Go and see the squirrel. She worries when it is quiet."],FC="Here comes the good light. Everything looks finished in it.",OC="The sun is nearly down. Anything else it needs? No? Then it is done.",zC="Let us hang it up where we can see it.",kC="The brush has run dry. Dip it in a colour.",BC="That will do nicely. Let us watch the sun go down.",HC="She is after an acorn. They fall on the deck, through the door there.";class GC{constructor(e){this.say=e,this.quiet=0,this.last=""}tick(e){this.quiet=Math.max(0,this.quiet-e)}now(e,t=14){this.last=e,this.quiet=t,this.say(e,Math.max(4.5,2+e.length*.055))}painted(e){this.quiet<=0&&Math.random()<.4&&this.choose(DC[e],16)}idle(){this.quiet<=0&&this.choose(IC,24)}hello(){this.choose(UC,10)}choose(e,t){let i=fC(e,Math.random());i===this.last&&(i=e[(e.indexOf(i)+1)%e.length]),this.now(i,t)}}const Pt={x:-.35,y:1.85,z:-3.2},S1=1.5,Ka=Math.tan(34*Math.PI/360),w1=-2.2*Math.PI/180,Xc=Math.cos(w1),Yc=Math.sin(w1),En={x:-13,z:-92,rx:36,rz:21,y:-14.2};function xf(n,e){const t=Math.atan2(e-En.z,n-En.x),i=1+Math.sin(t*3+.7)*.1+Math.sin(t*5-1.1)*.06;return Math.hypot((n-En.x)/En.rx,(e-En.z)/En.rz)/i}function Ls(n,e){const t=-e;let i=-.55-13*bt(5,66,t);const r=Math.sin(n*.045+1.2)*Math.cos(e*.038)*1.3+Math.sin(n*.11+e*.07)*.45;i+=r*bt(7,40,t);const s=Math.sin(e*.012)*18;i+=bt(46,190,Math.abs(n-s))*(24+Math.sin(e*.021+n*.013)*7)*bt(10,90,t),i+=bt(130,330,t)*(14+Math.sin(n*.024+.8)*4.2+Math.sin(n*.061)*1.8);const o=xf(n,e);if(o<1.5){const a=1-bt(.8,1.45,o);i=i*(1-a)+(En.y-1.8+o*1.5)*a}return i}function Lp(n,e){const t=(n*2-1)*Ka*S1,i=(e*2-1)*Ka,r=i*Xc+Yc,s=-Xc+i*Yc,o=Math.hypot(t,r,s);return{x:t/o,y:r/o,z:s/o}}function Da(n,e,t){const i=n-Pt.x,r=e-Pt.y,s=t-Pt.z,o=Math.max(.1,-s*Xc+r*Yc),a=r*Xc+s*Yc;return{u:(i/(o*Ka*S1)+1)/2,v:(a/(o*Ka)+1)/2,scale:1/(2*o*Ka)}}const VC=335;function yf(n,e){const t=Lp(n,e);let i=4;for(let r=5;r<VC;r+=1.2+r*.045){if(Pt.y+t.y*r<Ls(Pt.x+t.x*r,Pt.z+t.z*r)){let s=i,o=r;for(let u=0;u<9;u+=1){const c=(s+o)/2;Pt.y+t.y*c<Ls(Pt.x+t.x*c,Pt.z+t.z*c)?o=c:s=c}const a=Pt.x+t.x*o,l=Pt.z+t.z*o;return{x:a,y:Ls(a,l),z:l,distance:o}}i=r}return null}const Kv=new Map;function $o(n){const e=Math.round(an(n,0,1)*200),t=Kv.get(e);if(t!==void 0)return t;let i=.2,r=.95;for(let s=0;s<12;s+=1){const o=(i+r)/2;yf(e/200,o)?i=o:r=o}return Kv.set(e,i),i}function WC(n,e,t){const i=yf(n,Math.min(e,$o(n)-.004))??{x:Pt.x,z:-200,distance:200};let{x:r,z:s}=i;if(i.distance<t){const o=t/Math.max(1,i.distance);r=Pt.x+(r-Pt.x)*o,s=Pt.z+(s-Pt.z)*o}for(let o=0;o<40&&xf(r,s)<1.12;o+=1){const a=(r-En.x)/En.rx,l=(s-En.z)/En.rz,u=Math.hypot(a,l)||1;r+=a/u*1.6,s+=(l||-.2)/u*1.1}return{x:r,y:Ls(r,s),z:s,distance:Math.hypot(r-Pt.x,s-Pt.z)}}const Fr=960,Or=640,ri=(n,e,t,i=0)=>{const r=s=>{const o=Math.pow(pn(s),.45454545454545453);return Math.round(255*pn(e>1?st(o,1,e-1):o*e))};return`rgba(${Math.min(255,r(n.r)+i)},${r(n.g)},${Math.max(0,r(n.b)-i)},${t})`};function Qi(n,e,t,i,r,s,o){n.strokeStyle=o,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(e+i*.5,t+r*.2,e+i,t+r),n.stroke()}function XC(n,e,t,i,r,s){const o=Cn(s),a=i*.24;Qi(n,e,t,o()*2-1,-i*.9,Math.max(1,i*.022),"rgba(52,36,26,.9)");const l=Math.round(an(i/7,7,26));for(let u=0;u<2;u+=1)for(let c=0;c<l;c+=1){const h=c/(l-1),f=a*(.06+Math.pow(h,.9)*.94)*(.8+o()*.35),p=t-i*(1-h*.9),m=u?5:9;for(let M=0;M<m;M+=1){const _=u?-o()*.9+.15:o()*2-1,d=u?1.05+o()*.45:.42+o()*.4;Qi(n,e+_*f*.35,p+o()*2,_*f*.75,i*.035+Math.abs(_)*i*.035,Math.max(.8,i*.014),ri(r,d,u?.6:.85))}}}function YC(n,e,t,i,r,s){const o=Cn(s);for(let l=0;l<4;l+=1)Qi(n,e,t-i*.12*l,(o()-.5)*i*.34,-i*.42,Math.max(1,i*.022),l?"rgba(120,104,88,.9)":"rgba(205,196,180,.95)");Qi(n,e,t,(o()-.5)*i*.08,-i*.75,Math.max(1.2,i*.034),"rgba(196,186,168,.95)");const a=Math.round(an(i*1.6,50,230));for(let l=0;l<a;l+=1){const u=l/a,c=o()*Math.PI*2,h=Math.sqrt(o()),f=e+Math.cos(c)*h*i*.27-u*i*.03,p=t-i*.64+Math.sin(c)*h*i*.34-u*i*.03;n.fillStyle=ri(r,.5+u*.75+o()*.25,.8),n.beginPath(),n.ellipse(f,p,i*.03+.8,i*.02+.6,o()*3,0,Math.PI*2),n.fill()}}function E1(n,e,t,i){for(let r=0;r<6;r+=1)Qi(n,e-i*.5+r*i*.16,t+r%3,i*.3,0,Math.max(1,i*.05),"rgba(38,52,30,.28)")}function qC(n,e,t,i,r,s,o){const a=Cn(s),l=i*(o?3.4:1.9);for(let u=0;u<34;u+=1){const c=a()*2-1,h=o?a()*.4:a()*(1-c*c),f=i*(.2+a()*.22)*(o?.7:1),p=e+c*l*.5,m=t+i*.22-h*i*.62,M=st(.82,1.55,pn(h*1.1+a()*.2)),_=n.createRadialGradient(p,m,0,p,m,f);_.addColorStop(0,ri(r,M,o?.34:.5)),_.addColorStop(.55,ri(r,M,o?.2:.32)),_.addColorStop(1,ri(r,M,0)),n.fillStyle=_,n.fillRect(p-f,m-f,f*2,f*2)}}function Np(n,e){const t=Math.abs(n),i=Math.pow(1-t,1.15),r=Math.sin(n*11+e)*.05+Math.sin(n*23+e*1.7)*.03+Math.sin(n*47+e*.6)*.014,s=Math.exp(-Math.pow((n-Math.sin(e)*.5)/.16,2))*.13;return Math.max(0,i+(r+s)*Math.min(1,(1-t)*3)*Math.min(1,t*5))}const T1=1.25;function $C(n,e,t,i,r,s){const o=Cn(s*1e3+3),a=i*T1,l=()=>{n.beginPath(),n.moveTo(e-a,t);for(let c=0;c<=60;c+=1)n.lineTo(e-a+c/60*a*2,t-Np(c/30-1,s)*i);n.closePath()};n.save(),l(),n.clip(),n.fillStyle=ri(r,.95,1),n.fillRect(e-a,t-i*1.2,a*2,i*1.2);for(let c=0;c<170;c+=1){const h=o()*1.8-.9,f=Np(h,s)*i,p=o()*o(),m=t-f+p*i*.72,M=h+Math.sin(p*9+s)*.12<.02,_=i*(.05+o()*.11),d=M?-.55:.75,x=o()>p*1.5?M?ri(r,1.86,.88):ri(r,1.42,.7):ri(r,M?1.12:.72,.6);Qi(n,e+h*a,m,d*_,_,Math.max(1,i*.022*(.5+o())),x)}n.restore(),n.save(),n.globalCompositeOperation="destination-out";const u=n.createLinearGradient(0,t-i*.34,0,t);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,.72)"),l(),n.clip(),n.fillStyle=u,n.fillRect(e-a,t-i*.34,a*2,i*.36),n.restore()}function KC(n,e,t,i,r,s){const o=Cn(s),a=(l,u)=>{n.fillStyle=u,n.beginPath();for(let c=0;c<l.length;c+=2)n.lineTo(e+l[c]*i,t-l[c+1]*i);n.closePath(),n.fill()};E1(n,e,t+i*.04,i*1.9),a([-.15,0,.8,.03,.8,.55,-.15,.52],ri(r,.62,1)),a([-.7,.02,-.15,0,-.15,.52,-.42,.95,-.7,.52],ri(r,1.08,1));for(let l=0;l<9;l+=1){const u=t-i*(.05+l*.055);Qi(n,e-i*.69,u,i*.53,1,Math.max(.7,i*.012),ri(r,.5+o()*.3,.6)),Qi(n,e-i*.13,u,i*.92,0,Math.max(.7,i*.012),ri(r,.32+o()*.2,.6))}a([-.42,1.02,.6,.98,.88,.5,-.1,.46],"rgb(74,58,52)"),a([-.42,1.02,-.36,.97,-.74,.46,-.8,.5],"rgb(92,72,62)");for(let l=0;l<12;l+=1)Qi(n,e+i*(-.36+l*.08),t-i*.98,i*.26,i*.42,Math.max(.8,i*.02),`rgba(${150+o()*60},${140+o()*50},${135+o()*50},.35)`);a([.34,.9,.5,.9,.5,1.2,.34,1.2],"rgb(120,108,102)"),a([-.54,.02,-.34,.01,-.34,.36,-.54,.36],"rgb(52,36,28)"),a([.12,.2,.34,.2,.34,.4,.12,.4],"rgb(252,206,112)"),a([.5,.21,.68,.21,.68,.4,.5,.4],"rgb(244,188,96)")}function a0(n,e,t,i){n.lineCap="round";const r=e.u*t,s=(1-e.v)*i,o=Math.max(6,e.tall*i);e.kind==="tree"?(E1(n,r,s,o*.5),Wc(e.color)?YC(n,r,s,o,e.color,e.seed):XC(n,r,s,o,e.color,e.seed)):e.kind==="cloud"?qC(n,r,s,o,e.color,e.seed,e.v<$o(e.u)+.02):e.kind==="mountain"?$C(n,r,s,o,e.color,e.seed):KC(n,r,s,o,e.color,e.seed)}function l0(n,e,t){const i=n.createLinearGradient(0,0,0,t*.5);i.addColorStop(0,"#86aed0"),i.addColorStop(.55,"#bcd0da"),i.addColorStop(1,"#ecdcc2"),n.fillStyle=i,n.fillRect(0,0,e,t);const r=Cn(12);n.lineCap="round";for(let u=0;u<420;u+=1)Qi(n,r()*e,r()*t*.55,(r()-.5)*90,(r()-.5)*26,5+r()*9,`rgba(255,252,242,${.03+r()*.07})`);const s=108,o=76,a=e/s,l=t/o;for(let u=Math.floor(o*.3);u<o;u+=1)for(let c=0;c<s;c+=1){const h=(c+.5)/s,f=1-(u+.5)/o,p=yf(h,f);if(!p)continue;const m=xf(p.x,p.z),M=pn(p.distance/300),_=r();if(m<1)n.fillStyle=`rgba(${150+_*34},${182+_*26},${198+_*22},.9)`;else{const g=Math.sin(p.x*.09)*Math.cos(p.z*.06)*12;n.fillStyle=`rgba(${st(158,176,M)+_*24+g},${st(166,190,M)+_*18+g},${st(112,182,M)+_*18},.88)`}const d=m<1?2.6:1.7;n.beginPath(),n.ellipse((c+r())*a,(u+.4+r()*.3)*l,a*d*.75,l*.95,(r()-.5)*(m<1?.05:.5),0,Math.PI*2),n.fill()}}class ZC{constructor(e){this.kit=e,this.count=0,this.canvas=e.canvas2d(Fr,Or),this.base=e.canvas2d(Fr,Or),l0(fn(this.base),Fr,Or),this.layers=[0,1,2,3].map(()=>e.canvas2d(Fr,Or)),this.texture=ss(this.canvas,!0,!1),this.compose()}clear(){for(const e of this.layers)fn(e).clearRect(0,0,Fr,Or);this.count=0,this.compose()}add(e){let t=0;e.kind==="cloud"?t=e.v<$o(e.u)+.02?3:1:e.kind!=="mountain"&&(t=Da(e.x,e.y,e.z).scale>.022?3:2),a0(fn(this.layers[t]),e,Fr,Or),this.count+=1,this.compose()}copyTo(e){fn(e).drawImage(this.canvas,0,0,e.width,e.height)}compose(){const e=fn(this.canvas);e.drawImage(this.base,0,0);for(const t of this.layers)e.drawImage(t,0,0);this.texture.needsUpdate=!0}}const Za="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-+",Ip=["tree","cloud","mountain","cabin"],Zv=5,bh=24,Dp=["last0","last1","last2","last3"],Jv=n=>Za[an(Math.round(n*63),0,63)],Ch=n=>an(Math.round(Math.sqrt(an(n,0,1))*15),0,15),Rh=n=>Math.pow(n%16/15,2);function JC(n,e){const t=e.slice(-bh*Dp.length);Dp.forEach((i,r)=>{let s="";for(const o of t.slice(r*bh,(r+1)*bh)){const a=Ch(o.color.r)*256+Ch(o.color.g)*16+Ch(o.color.b);s+=Za[Ip.indexOf(o.kind)]+Za[Math.floor(a/64)]+Za[a%64]+Jv(o.u)+Jv(o.v)}n.store.set(i,s)})}function QC(n){const e=[];for(const t of Dp){const i=n.store.get(t);if(typeof i=="string")for(let r=0;r+Zv<=i.length;r+=Zv){const s=[0,1,2,3,4].map(l=>Za.indexOf(i.charAt(r+l)));if(s.some(l=>l<0)||s[0]>=Ip.length)continue;const o=s[1]*64+s[2],a=new Re(Rh(Math.floor(o/256)),Rh(Math.floor(o/16)),Rh(o));e.push({kind:Ip[s[0]],u:s[3]/63,v:s[4]/63,color:a,seed:1+e.length*13})}}return e}class jC{constructor(e,t){this.kit=e,this.studio=t,this.slots=[],this.next=0}hang(e){const t=this.next%3;if(this.next+=1,this.slots.length<=t){const i=this.kit.canvas2d(Fr/2,Or/2),r=ss(i,!0,!1);this.slots.push({canvas:i,texture:r}),this.studio.hangEarlier(t,r)}e(this.slots[t].canvas),this.slots[t].texture.needsUpdate=!0}keep(e){this.hang(t=>e.copyTo(t))}repaint(e,t){e.length&&this.hang(i=>{const r=fn(i);l0(r,i.width,i.height);const s=e.map(a=>t.locate(a.kind,a.u,a.v,a.color,a.seed)),o=a=>a.kind==="mountain"?1e3:a.kind==="cloud"&&a.z<-280?900:-a.z;for(const a of s.sort((l,u)=>o(u)-o(l)))a0(r,a,i.width,i.height)})}}const Vi="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",Du="#fbf3e2",Qv="rgba(38, 25, 15, 0.86)",Ph="rgba(251, 243, 226, 0.22)",eR="#f4b860",tR="#26190f";function Uu(n,e,t,i,r,s,o,a){n.beginPath(),n.roundRect(e,t,i,r,s),n.fillStyle=o,n.fill(),a&&(n.strokeStyle=a,n.lineWidth=1,n.stroke())}function nR(n){fn(n).clearRect(0,0,n.width,n.height)}function jv(n,e,t){const i=fn(n);if(i.clearRect(0,0,n.width,n.height),t.show<=.01)return;const r=e.free,s=e.shape==="wide",o=e.shape==="upright"?12:s?20:14,a=s?15:13;i.save(),i.globalAlpha=t.show,i.textBaseline="middle",i.textAlign="left";const l=s?48:42;i.font=`700 ${a}px ${Vi}`;const u=i.measureText(t.brush).width;i.font=`500 ${a}px ${Vi}`;const c=Math.max(u,i.measureText(t.colour).width);i.font=`700 ${a}px ${Vi}`;const h=t.swap?Math.max(24,i.measureText(t.swap).width+14):0,f=l+14+c+(h?h+8:0),p=r.left+o,m=r.bottom-l-10,M=m>r.top+4&&p+f<r.right-8;if(M&&(Uu(i,p,m,f,l,12,Qv,Ph),i.beginPath(),i.arc(p+l/2,m+l/2,l*.3,0,Math.PI*2),i.fillStyle=t.swatch,i.fill(),i.strokeStyle=Du,i.lineWidth=1.5,i.stroke(),i.fillStyle=Du,i.font=`700 ${a}px ${Vi}`,i.fillText(t.brush,p+l,m+l*.31),i.font=`500 ${a}px ${Vi}`,i.fillText(t.colour,p+l,m+l*.71),h&&(Uu(i,p+f-h-10,m+l/2-12,h,24,12,"rgba(251, 243, 226, 0.14)",Ph),i.fillStyle=Du,i.font=`700 ${a}px ${Vi}`,i.textAlign="center",i.fillText(t.swap,p+f-h/2-10,m+l/2+1),i.textAlign="left")),t.prompt){const _=s?34:30;i.font=`700 ${a}px ${Vi}`;const d=t.prompt.key?i.measureText(t.prompt.key).width+14:-5;i.font=`500 ${a}px ${Vi}`;const g=d+i.measureText(t.prompt.text).width+26;let x=Math.max(r.left+o,Math.min(e.width/2-g/2,r.right-8-g)),y=Math.min(e.height/2+(s?44:30),r.bottom-_-10);M&&y+_>m-6&&x<p+f+8&&(p+f+12+g<r.right-8?x=p+f+12:y=m-_-8),y>r.top&&x+g<=r.right&&(Uu(i,x,y,g,_,_/2,Qv,Ph),t.hold>0&&(i.save(),i.beginPath(),i.roundRect(x,y,g,_,_/2),i.clip(),i.fillStyle="rgba(244, 184, 96, 0.4)",i.fillRect(x,y,g*Math.min(1,t.hold),_),i.restore()),t.prompt.key&&(Uu(i,x+5,y+5,d,_-10,(_-10)/2,eR),i.fillStyle=tR,i.font=`700 ${a}px ${Vi}`,i.fillText(t.prompt.key,x+12,y+_/2+1)),i.fillStyle=Du,i.font=`500 ${a}px ${Vi}`,i.fillText(t.prompt.text,x+d+13,y+_/2+1))}i.restore()}const xs=.27,iR=1.62,uc=2.5;class rR{constructor(e,t,i){this.kit=e,this.camera=t,this.walls=i,this.position=new z,this.yaw=0,this.pitch=0,this.stepped=!1,this.velocity=new z,this.stride=0,this.settling=0,this.bob=0,this.hands=new Gt,this.dabbing=0,this.swap=1,this.sway={x:0,y:0},this.direction=new z,this.toward=new z,this.brushes=[0,1,2,3].map(r=>o0(e,r)),this.brushes.forEach((r,s)=>{r.group.visible=s===0,r.group.traverse(o=>{o.castShadow=!1}),this.hands.add(r.group)}),this.hands.scale.setScalar(.82),t.add(this.hands),t.rotation.order="YXZ"}place(e,t,i,r){this.position.set(e,0,t),this.velocity.set(0,0,0),this.yaw=i,this.pitch=r,this.settling=.35}hold(e){this.swap=0,this.brushes.forEach((t,i)=>{t.group.visible=i===e})}paint(e){for(const t of this.brushes)t.tip.color.copy(e)}dab(){this.dabbing=1}show(e){this.hands.visible=e}walk(e,t,i){const r=i&&t.device!=="keyboard"?.6:1;this.settling=Math.max(0,this.settling-e),this.settling<=0&&(this.yaw-=t.look.x*r,this.pitch=an(this.pitch+t.look.y*r,-1.35,1.35));const s=Math.sin(this.yaw),o=Math.cos(this.yaw),a=(o*t.move.x-s*t.move.y)*uc,l=(-s*t.move.x-o*t.move.y)*uc;this.velocity.x=Ni(this.velocity.x,a,10,e),this.velocity.z=Ni(this.velocity.z,l,10,e);const u=this.position.x,c=this.position.z;this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.z*e;for(let p=0;p<2;p+=1)for(const m of this.walls)this.pushOut(m);const h=Math.hypot(this.position.x-u,this.position.z-c),f=this.stride;this.stride+=h*1.55,this.stepped=Math.floor(f)!==Math.floor(this.stride),this.bob=Ni(this.bob,this.kit.reducedMotion||e<=0?0:Math.min(1,h/e/uc),6,e),this.sway.x=Ni(this.sway.x,an(t.look.x*1.2,-.06,.06),9,e),this.sway.y=Ni(this.sway.y,an(t.look.y*1.2,-.06,.06),9,e)}pushOut(e){const t=this.position,i=an(t.x,e.x0,e.x1),r=an(t.z,e.z0,e.z1),s=t.x-i,o=t.z-r,a=Math.hypot(s,o);if(a>=xs)return;if(a>1e-4){t.x=i+s/a*xs,t.z=r+o/a*xs;return}const l=[t.x-e.x0,e.x1-t.x,t.z-e.z0,e.z1-t.z],u=l.indexOf(Math.min(...l));u===0?t.x=e.x0-xs:u===1?t.x=e.x1+xs:u===2?t.z=e.z0-xs:t.z=e.z1+xs}see(){this.camera.position.set(this.position.x,iR+Math.sin(this.stride*Math.PI*2)*.011*this.bob,this.position.z),this.camera.rotation.set(this.pitch,this.yaw,0)}animate(e,t){this.dabbing=Math.max(0,this.dabbing-e*4.2),this.swap=Math.min(1,this.swap+e*4.5);const i=Math.sin(this.dabbing*Math.PI),r=Math.min(1,this.camera.aspect/1.35),s=1-this.swap;this.hands.position.set(.23*r-.05*i-this.sway.x*.5,-.17+Math.sin(t*1.3)*.003-Math.abs(Math.sin(this.stride*Math.PI))*.012*this.bob-s*s*.25+i*.055-this.sway.y*.4,-.46-i*.13),this.hands.rotation.set(-.95-i*.35,0,.42*r+.1+i*.12)}find(e,t){this.camera.getWorldDirection(this.direction);let i=null,r=1;for(const s of e){this.toward.copy(s.at).sub(this.camera.position);const o=this.toward.length();if(o>s.reach||o>t)continue;const a=this.direction.angleTo(this.toward)/(Math.atan(s.radius/o)+.02);a<r&&(r=a,i=s)}return i}}const sR=`
attribute float aSize;
attribute vec3 aColor;
uniform float uScale;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,oR=`
varying vec3 vColor;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vColor * a * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class aR{constructor(e){this.capacity=e,this.motes=[],this.geometry=new Xt,this.uniforms={uScale:{value:600}},this.position=new en(new Float32Array(e*3),3),this.color=new en(new Float32Array(e*3),3),this.size=new en(new Float32Array(e),1),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.color),this.geometry.setAttribute("aSize",this.size),this.points=new dE(this.geometry,new Fn({uniforms:this.uniforms,vertexShader:sR,fragmentShader:oR,blending:ns,depthWrite:!1,transparent:!0})),this.points.frustumCulled=!1,this.points.renderOrder=6}emit(e,t,i,r,s,o,a,l,u,c,h=0){this.motes.length>=this.capacity||this.motes.push({x:e,y:t,z:i,vx:r,vy:s,vz:o,age:0,life:a,size:l,r:u.r*c,g:u.g*c,b:u.b*c,lift:h})}burst(e,t,i,r,s,o,a,l,u){for(let c=0;c<r;c+=1){const h=Math.random()*Math.PI*2,f=Math.sqrt(Math.random())*s;this.emit(e+Math.cos(h)*f*.4,t+Math.random()*s*.8,i+Math.sin(h)*f*.4,Math.cos(h)*f*.5,s*(.2+Math.random()*.5),Math.sin(h)*f*.5,a*(.5+Math.random()*.5),o*(.5+Math.random()),l,u)}}update(e,t,i){this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360));let r=0;for(const s of this.motes){if(s.age+=e,s.age>=s.life)continue;s.vy+=s.lift*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;const o=s.age/s.life,a=Math.min(1,o*6)*Math.min(1,(1-o)*2.5);this.position.setXYZ(r,s.x,s.y,s.z),this.color.setXYZ(r,s.r*a,s.g*a,s.b*a),this.size.setX(r,s.size),this.motes[r]=s,r+=1}this.motes.length=r,this.geometry.setDrawRange(0,r),this.position.needsUpdate=!0,this.color.needsUpdate=!0,this.size.needsUpdate=!0}}const Lh=130,Nh=34,ys=11,Ih=10,Dh=8,cc=1.5,Uh=-372;class Fu{constructor(e,t,i){this.room=t,this.meshes=[],this.items=[],this.next=0,this.matrix=new xt,this.spin=new zi,this.at=new z,this.scale=new z;for(const r of i){const s=new Vc(r.geometry,r.material,t);s.count=0,s.frustumCulled=!1,s.setColorAt(0,new Re(1,1,1)),e.add(s),this.meshes.push(s)}}add(e,t,i,r,s,o){const a=this.next%this.room;this.next+=1;const l={x:e,y:t,z:i,size:r,turn:s,age:0,at:a};return this.items[a]=l,this.meshes.forEach((u,c)=>{u.count=Math.min(this.room,this.next),u.setColorAt(a,o[Math.min(c,o.length-1)]),u.instanceColor&&(u.instanceColor.needsUpdate=!0)}),this.place(l,.001),l}clear(){this.items.length=0,this.next=0;for(const e of this.meshes)e.count=0}update(e){for(const t of this.items)t.age>=cc||(t.age=Math.min(cc,t.age+e),this.place(t,Math.max(.001,cC(t.age/cc))))}place(e,t){const i=e.size*t;this.spin.setFromAxisAngle(Vt.DEFAULT_UP,e.turn),this.matrix.compose(this.at.set(e.x,e.y,e.z),this.spin,this.scale.set(i*(2-t),i,i*(2-t)));for(const r of this.meshes)r.setMatrixAt(e.at,this.matrix),r.instanceMatrix.needsUpdate=!0}}function A1(n,e){const t=n.attributes.position,i=new Float32Array(t.count*3);for(let r=0;r<t.count;r+=1)i.fill(e(t.getX(r),t.getY(r),t.getZ(r)),r*3,r*3+3);return n.setAttribute("color",new en(i,3)),n}function lR(){const n=[];for(let t=0;t<7;t+=1){const i=t/6,r=st(.235,.055,Math.pow(i,.85)),s=st(.24,.2,i),o=new Nl(r,s,14,2,!0),a=o.attributes.position;for(let l=0;l<a.count;l+=1){const u=.5-a.getY(l)/s,c=l%2===0?1.16:.78,h=st(1,c,u);a.setXYZ(l,a.getX(l)*h,a.getY(l)-u*u*(l%2===0?.035:0),a.getZ(l)*h)}for(let l=0;l<3;l+=1)a.setXYZ(l*15+14,a.getX(l*15),a.getY(l*15),a.getZ(l*15));o.rotateY(t*.7),o.translate(0,.19+i*.72,0),o.computeVertexNormals(),n.push(A1(o,(l,u,c)=>st(.4,1.2,pn(Math.hypot(l,c)/r))))}return Bs(n)}function uR(){const n=Cn(6),e=[],t=19;for(let i=0;i<t;i+=1){const r=i*2.4,s=(i+.5)/t,o=Math.sin(Math.pow(s,.8)*Math.PI)*(.17+n()*.05),a=Hs(gC(new e0(.075+n()*.035,1).deleteAttribute("uv").deleteAttribute("normal")),.13,i);a.scale(1.15,.85,1.15),a.translate(Math.cos(r)*o,.36+s*.56,Math.sin(r)*o);const l=a.toNonIndexed(),u=l.attributes.position,c=new Float32Array(u.count*2);for(let h=0;h<u.count;h+=1)c[h*2]=(u.getX(h)+u.getZ(h))*3,c[h*2+1]=u.getY(h)*3;l.setAttribute("uv",new en(c,2)),e.push(A1(l,(h,f)=>st(.5,1.15,bt(.4,.95,f))))}return Bs(e)}function e_(n,e){const t=new At(e*.45,e,n+.06,7,1);return t.translate(0,n/2-.03,0),t}function cR(){const n=new jm;n.moveTo(-.42,0),n.lineTo(.42,0),n.lineTo(.42,.52),n.lineTo(0,.98),n.lineTo(-.42,.52),n.closePath();const e=new mf(n,{depth:1.2,bevelEnabled:!1});return e.translate(0,0,-.6),e}function fR(){const n=[];for(const e of[-1,1]){const t=it(.76,.05,1.42,"x",1.4);t.rotateZ(-e*.83),t.translate(e*.25,.755,0),n.push(t.toNonIndexed())}return n.push(it(.16,.42,.16,"y",2).translate(.2,.98,-.25).toNonIndexed()),Bs(n)}function hR(){const n=[],e=(t,i,r,s,o,a)=>{const l=new ii(t,i);l.rotateY(a),l.translate(r,s,o),n.push(l)};return e(.17,.17,.2,.32,.606,0),e(.13,.13,0,.66,.606,0),e(.2,.18,.426,.32,.2,Math.PI/2),e(.2,.18,.426,.32,-.25,Math.PI/2),e(.2,.18,-.426,.32,.2,-Math.PI/2),Bs(n)}class dR{constructor(e){this.group=new Gt,this.wind={value:0},this.billows=[],this.nextCloud=0,this.peaks=[],this.nextPeak=0,this.birdPoints=new en(new Float32Array(9*6*3),3),this.matrix=new xt,this.clock=0;const t=Jt(e,31,36,256,[.5,.52,.46],[1,1,.92],1.4),i=ot(t,16777215,.92,2);i.vertexColors=!0,i.side=Un;const r=this.wind;i.onBeforeCompile=f=>{f.uniforms.uWind=r,f.vertexShader=`uniform float uWind;
${f.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float sway = sin(uWind * 1.3 + instanceMatrix[3][0] * 0.13 + instanceMatrix[3][2] * 0.09) + 0.4 * sin(uWind * 3.1 + instanceMatrix[3][0]);
  transformed.x += sway * 0.012 * position.y * position.y;`)};const s=ot(Jt(e,44,20,128,[.34,.24,.17],[.7,.55,.42]),16777215,.95);this.evergreens=new Fu(this.group,Lh,[{geometry:lR(),material:i},{geometry:e_(.5,.026),material:s}]),this.leaves=new Fu(this.group,Lh,[{geometry:uR(),material:i},{geometry:e_(.68,.032),material:s}]);const o=new ii(1,1).rotateX(-Math.PI/2);this.patches=new Fu(this.group,Lh*2+Ih,[{geometry:o,material:new Ki({map:Al(e,1.2),color:1054732,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40})}]);const a=ot(Hr(e,61,6,1.15),16777215,.85,2),l=ot(Hr(e,62,8,.62),12167066,.9,2);this.paneMaterial=new qi({map:Al(e,.25),color:5587498,emissive:16757844,emissiveIntensity:.4,roughness:.3}),this.houses=new Fu(this.group,Ih,[{geometry:cR(),material:a},{geometry:fR(),material:l},{geometry:hR(),material:this.paneMaterial}]);const u=TC(e);this.cloudMaterial=new Ki({map:u,transparent:!0,opacity:.62,depthWrite:!1,fog:!1}),this.clouds=new Vc(new ii(1,1),this.cloudMaterial,Nh*ys),this.clouds.frustumCulled=!1,this.clouds.count=0,this.clouds.renderOrder=2,this.group.add(this.clouds),this.smokeMaterial=new Ki({map:u,transparent:!0,opacity:.22,depthWrite:!1}),this.smoke=new Vc(new ii(1,1),this.smokeMaterial,Ih*8),this.smoke.frustumCulled=!1,this.smoke.count=0,this.smoke.renderOrder=3,this.group.add(this.smoke);const c=Jt(e,91,14,256,[.6,.6,.62],[1,1,1],1.2);for(let f=0;f<Dh;f+=1){const p=ot(c,16777215,.95,6);p.vertexColors=!0,p.fog=!0;const m=new at(this.mountainShape(f*2.3+.4),p);m.visible=!1,this.group.add(m),this.peaks.push({mesh:m,age:0,height:1,used:!1})}const h=new Xt;h.setAttribute("position",this.birdPoints),this.birds=new at(h,new Ki({color:2828848,side:Un})),this.birds.frustumCulled=!1,this.birds.visible=!1,this.group.add(this.birds)}mountainShape(e){const t=new ii(2,1,72,26),i=t.attributes.position;for(let r=0;r<i.count;r+=1){const s=i.getX(r),o=i.getY(r)+.5,a=Np(an(s,-1,1),e),l=(Math.sin(s*19+o*5+e)*.5+Math.sin(s*41-o*9+e)*.3+Math.sin(s*9-o*13)*.4)*(1-o)*o*.34,u=Math.abs(s)*.35;i.setXYZ(r,s*T1,o*a,(1-o)*(.62-u)+l)}return t.computeVertexNormals(),t}paintPeak(e,t,i){const r=e.geometry,s=r.attributes.position,o=r.attributes.normal,a=new Float32Array(s.count*3),l=new Re(.92,.94,1).lerp(t,.1),u=new Re;for(let c=0;c<s.count;c+=1){const h=s.getY(c),f=s.getX(c),p=.47+Math.sin(f*13+i)*.08+Math.sin(f*31)*.05,m=bt(p-.05,p+.16,h+o.getY(c)*.22-Math.abs(o.getX(c))*.12);u.copy(t).multiplyScalar(1.3).lerp(l,m),a[c*3]=u.r,a[c*3+1]=u.g,a[c*3+2]=u.b}r.setAttribute("color",new en(a,3))}locate(e,t,i,r,s){const o=r.clone();if(e==="cloud"){const h=i<$o(t)-.01?yf(t,i):null;if(h){const g=an(h.distance*.035,1.6,7),x=h.y+g*.4,y=Da(h.x,x,h.z);return{kind:e,u:y.u,v:y.v,tall:g*1.5*y.scale,x:h.x,y:x,z:h.z,size:g,color:o,seed:s}}const f=Lp(t,i),p=300/-f.z,m=22+s%7*1.6,M=Pt.x+f.x*p,_=Pt.y+f.y*p,d=Pt.z+f.z*p;return{kind:e,u:t,v:i,tall:m*Da(M,_,d).scale,x:M,y:_,z:d,size:m,color:o,seed:s}}if(e==="mountain"){const h=$o(t)-.035,f=Math.max(i,h+.12),p=Lp(t,h),m=(Pt.z-Uh)/-p.z,M=Pt.x+p.x*m,_=Pt.y+p.y*m,d=Da(M,_,Uh),g=f-h;return{kind:e,u:t,v:h,tall:g,x:M,y:_,z:Uh,size:g/d.scale,color:o,seed:this.nextPeak%Dh*2.3+.4}}const a=WC(t,i,e==="tree"?19:30),l=pn(a.distance/160),u=e==="tree"?st(4.6,10.5,Math.pow(l,.7))*(.82+s*7919%100/270):st(4.6,7.5,l),c=Da(a.x,a.y,a.z);return{kind:e,u:c.u,v:c.v,tall:u*c.scale,x:a.x,y:a.y,z:a.z,size:u,color:o,seed:s}}add(e){if(e.kind==="tree"){const t=Wc(e.color)?this.leaves:this.evergreens,i=Wc(e.color)?new Re(1.5,1.45,1.4):new Re(1,1,1);t.add(e.x,e.y-.1,e.z,e.size,e.seed,[e.color.clone().multiplyScalar(1.35),i]),this.patches.add(e.x,e.y+.12,e.z,e.size*.62,0,[new Re(1,1,1)])}else if(e.kind==="cabin"){const t=Math.atan2(Pt.x-e.x,Pt.z-e.z)-.6;this.houses.add(e.x,e.y-.25,e.z,e.size,t,[e.color.clone().multiplyScalar(1.5),new Re(1,1,1)]),this.patches.add(e.x,e.y+.14,e.z,e.size*2.1,0,[new Re(1,1,1)])}else if(e.kind==="cloud")this.addCloud(e);else{const t=this.peaks[this.nextPeak%Dh];this.nextPeak+=1,t.used=!0,t.age=0,t.height=e.size,t.mesh.position.set(e.x,e.y,e.z+this.nextPeak%4*3),t.mesh.visible=!0,this.paintPeak(t.mesh,e.color,e.seed)}}addCloud(e){const t=this.nextCloud%Nh;this.nextCloud+=1;const i=e.z>-292;this.billows[t]={x:e.x,y:e.y,z:e.z,w:e.size*(i?3.2:1.9),h:e.size,phase:e.seed%6.28,age:0,mist:i};const r=Cn(e.seed),s=new Re;for(let o=0;o<ys;o+=1){const a=.78+o/ys*.5+r()*.1;s.copy(e.color).multiplyScalar(a),this.clouds.setColorAt(t*ys+o,s)}this.clouds.instanceColor&&(this.clouds.instanceColor.needsUpdate=!0),this.clouds.count=Math.min(Nh,this.nextCloud)*ys}get treeCount(){return this.evergreens.items.length+this.leaves.items.length}clear(){for(const e of[this.evergreens,this.leaves,this.houses,this.patches])e.clear();this.billows.length=0,this.nextCloud=0,this.clouds.count=0,this.smoke.count=0,this.nextPeak=0;for(const e of this.peaks)e.used=!1,e.mesh.visible=!1;this.birds.visible=!1}update(e,t){this.clock+=e,this.wind.value+=e;for(const i of[this.evergreens,this.leaves,this.houses,this.patches])i.update(e);for(const i of this.peaks){if(!i.used||i.age>=2.6)continue;i.age=Math.min(2.6,i.age+e);const r=1-Math.pow(1-i.age/2.6,3);i.mesh.scale.set(i.height*st(.7,1,r),Math.max(.01,i.height*r),i.height*.62)}this.cloudMaterial.color.copy(t.cloud),this.smokeMaterial.color.copy(t.cloud).multiplyScalar(.9),this.paneMaterial.emissiveIntensity=.35+t.evening*2.6,this.driftClouds(e),this.driftSmoke(),this.fly()}driftClouds(e){this.billows.length&&(this.billows.forEach((t,i)=>{t.age+=e;const r=1-Math.pow(1-pn(t.age/2.2),3),s=Math.sin(this.clock*.045+t.phase)*(t.mist?2:5),o=Cn(Math.floor(t.phase*1e3)+7);for(let a=0;a<ys;a+=1){const l=o()*2-1,u=t.mist?o()*.25:o()*(1-l*l)*.62,c=t.h*(.55+o()*.5)*(1+Math.sin(this.clock*.3+a+t.phase)*.04),h=t.mist?a<5?3.4:0:1.45;this.matrix.makeScale(c*h*r+.001,c*r+.001,1),this.matrix.setPosition(t.x+s+l*t.w*.5*r,t.y-t.h*.18+u*t.h,t.z+a*.12),this.clouds.setMatrixAt(i*ys+a,this.matrix)}}),this.clouds.instanceMatrix.needsUpdate=!0)}driftSmoke(){let e=0;for(const t of this.houses.items){const i=Math.cos(t.turn),r=Math.sin(t.turn),s=t.x+(.2*i-.25*r)*t.size,o=t.z+(-.2*r-.25*i)*t.size;for(let a=0;a<8;a+=1){const l=(this.clock*.09+a/8+t.at*.13)%1,u=t.size*(.12+l*.75)*Math.min(1,(1-l)*3)*(t.age>=cc?1:.001);this.matrix.makeScale(u,u,1),this.matrix.setPosition(s+l*l*t.size*1.1+Math.sin(l*9+t.at)*t.size*.06,t.y+t.size*(1.2+l*1.7),o),this.smoke.setMatrixAt(e,this.matrix),e+=1}}this.smoke.count=e,e&&(this.smoke.instanceMatrix.needsUpdate=!0)}fly(){if(this.birds.visible=this.treeCount>=6,!!this.birds.visible){for(let e=0;e<9;e+=1){const t=this.clock*.09+e*.12,i=40+e%3*5,r=-8+Math.cos(t)*i*1.3+Math.sin(e*5)*5,s=-105+Math.sin(t)*i,o=Ls(-8,-105)+24+Math.sin(t*3+e)*3+e%4*1.6,a=-Math.sin(t)*1.3,l=Math.cos(t),u=Math.sin(this.clock*7+e*1.9)*.55*(Math.sin(this.clock*.7+e)>-.3?1:.15)+.15;for(let c=0;c<2;c+=1){const h=c?1:-1,f=e*6+c*3;this.birdPoints.setXYZ(f,r+a*.5,o,s+l*.5),this.birdPoints.setXYZ(f+1,r-a*.35,o,s-l*.35),this.birdPoints.setXYZ(f+2,r+l*h*1.25,o+u,s-a*h*1.25)}}this.birdPoints.needsUpdate=!0}}}const pR=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,mR=`
uniform vec3 uTop;
uniform vec3 uLow;
uniform vec3 uGlow;
uniform vec3 uSun;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 c = mix(uLow, uTop, pow(smoothstep(0.0, 0.62, up), 0.75));
  float s = max(dot(d, uSun), 0.0);
  c += uGlow * (pow(s, 6.0) * 0.22 * (1.0 - smoothstep(0.0, 0.5, up)) + pow(s, 90.0) * 0.5);
  c += uGlow * smoothstep(0.99955, 0.9998, s) * 6.0;
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ou=[{t:0,top:6262724,low:15782834,sun:16767400,power:2.5,fill:.95},{t:.14,top:4161478,low:13886186,sun:16773334,power:3.1,fill:1.15},{t:.52,top:3832e3,low:13623530,sun:16774111,power:3.3,fill:1.2},{t:.74,top:4487348,low:15784112,sun:16766357,power:3.1,fill:1.05},{t:.88,top:4874912,low:16230504,sun:16754262,power:2.7,fill:.95},{t:.97,top:3948408,low:15758926,sun:16742972,power:1.9,fill:.9},{t:1,top:3093096,low:14245978,sun:16738874,power:1.1,fill:.78}];function gR(n,e,t){const i=Cn(5),r=150,s=170,o=new ii(1,1,r,s),a=o.attributes.position,l=o.attributes.uv,u=new Float32Array(a.count*3),c=new Re(9412686),h=new Re(11773797),f=new Re(6586431),p=new Re(11048044),m=new Re;for(let ie=0;ie<=s;ie+=1)for(let le=0;le<=r;le+=1){const he=ie*(r+1)+le,ue=le/r*2-1,de=(ue*.35+ue*ue*ue*.65)*330,ke=1-ie/s,Ae=40-(ke*.42+ke*ke*.58)*460,$e=Ls(de,Ae);a.setXYZ(he,de,$e,Ae),l.setXY(he,de*.061+Math.sin(Ae*.05)*.3,Ae*.061+Math.sin(de*.043)*.3);const qe=Math.sin(de*.052+Math.sin(Ae*.031)*2)*Math.cos(Ae*.047-de*.02)*.5+.5;m.copy(c).lerp(h,qe*.55).lerp(f,bt(.45,.95,Math.sin(de*.021-Ae*.017)*.5+.5)*.75),m.lerp(p,1-bt(.98,1.16,xf(de,Ae))),u.set([m.r,m.g,m.b],he*3)}o.setAttribute("color",new en(u,3)),o.computeVertexNormals();const M=Jt(n,17,24,512,[.72,.76,.64],[1,1,.9],.9),_=ot(M,16777215,.98,.25);_.vertexColors=!0;const d=new at(o,_);d.receiveShadow=!0,e.add(d);const g=new Xt,x=[],y=[],T=[];for(let ie=0;ie<6;ie+=1){const le=ie*1.05,he=.1+ie%3*.07,ue=Math.cos(le)*.09,de=Math.sin(le)*.09,ke=.34+ie%4*.09,Ae=[ue-Math.sin(le)*.028,0,de+Math.cos(le)*.028],$e=[ue+Math.sin(le)*.028,0,de-Math.cos(le)*.028],qe=[ue+Math.cos(le)*he,ke,de+Math.sin(le)*he];x.push(...Ae,...$e,...qe,...$e,...Ae,...qe);for(let je=0;je<2;je+=1)y.push(.55,.55,.55,.55,.55,.55,1.2,1.2,1.05),T.push(0,0,1,0,.5,1)}g.setAttribute("position",new mt(x,3)),g.setAttribute("color",new mt(y,3)),g.setAttribute("uv",new mt(T,2)),g.setAttribute("normal",new mt(Array.from({length:x.length},(ie,le)=>le%3===1?1:0),3));const w=ot(M,16777215,.95);w.vertexColors=!0,w.onBeforeCompile=ie=>{ie.uniforms.uWind=t,ie.vertexShader=`uniform float uWind;
${ie.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin(uWind * 1.6 + instanceMatrix[3][0] * 0.4 + instanceMatrix[3][2] * 0.3) * 0.2 * position.y;`)};const v=n.quality==="low"?2400:8500,S=new Vc(g,w,v),I=new xt,b=new zi,L=new z,F=new z;for(let ie=0;ie<v;ie+=1){const le=-4.4-Math.pow(i(),1.4)*62;let he=(i()*2-1)*(8-le*.62);le>-7.2&&he>1.7&&he<7.4&&(he-=7),b.setFromAxisAngle(Vt.DEFAULT_UP,i()*6.3);const ue=.34+i()*.5+Math.min(.7,-le*.012);I.compose(L.set(he,Ls(he,le)-.03,le),b,F.set(ue,ue*(.7+i()*.6),ue)),S.setMatrixAt(ie,I);const de=i();m.copy(c).lerp(de>.5?h:f,i()).multiplyScalar(1.05),de<.05&&m.setHex(de<.025?15262452:15780170),S.setColorAt(ie,m)}S.receiveShadow=!0,e.add(S);const N=Jt(n,23,10,256,[.8,.86,.9],[1,1,1],.8),C=new qi({color:5209235,roughness:.12,metalness:.35,bumpMap:N.bump,bumpScale:1.4,map:N.map,envMapIntensity:2.6});N.bump.repeat.set(9,14),N.map.repeat.set(9,14);const H=new at(new pf(1,72).rotateX(-Math.PI/2),C);H.scale.set(En.rx*1.35,1,En.rz*1.35),H.position.set(En.x,En.y,En.z),H.receiveShadow=!0,e.add(H);const X={uTop:{value:new Re},uLow:{value:new Re},uGlow:{value:new Re},uSun:{value:new z(0,1,0)}},B=new at(new St(760,40,24),new Fn({uniforms:X,vertexShader:pR,fragmentShader:mR,side:Tn,depthWrite:!1}));B.renderOrder=-2,e.add(B);const W=new Ym(16777215,.0016);e.fog=W;const O=new Ap(16777215,3);O.castShadow=!0;const $=n.quality==="high"?2048:1024;O.shadow.mapSize.set($,$),O.shadow.camera.left=-9,O.shadow.camera.right=9,O.shadow.camera.top=9,O.shadow.camera.bottom=-9,O.shadow.camera.near=1,O.shadow.camera.far=60,O.shadow.bias=-6e-4,O.shadow.normalBias=.03,O.shadow.radius=3,O.target.position.set(0,1,-1),e.add(O,O.target);const Q=new a1(16777215,10850156,1);e.add(Q);const me=new Gc(new xl({map:Al(n,2.4),blending:ns,depthWrite:!1,fog:!1,transparent:!0}));me.scale.setScalar(190),e.add(me);const Ie=new qm,te=new St(20,24,12),ge=new en(new Float32Array(te.attributes.position.count*3),3);te.setAttribute("color",ge),Ie.add(new at(te,new Ki({side:Tn,vertexColors:!0})));const Te=new at(new St(2.2,12,8),new Ki);Ie.add(Te);const we=new Tl(n.renderer);let ve=null,Ue=-1;const Qe=()=>{const ie=te.attributes.position;for(let he=0;he<ie.count;he+=1){const ue=ie.getY(he)/20;ue<0?m.setHex(5525551).lerp(X.uLow.value,pn(1+ue*3)*.5):m.copy(X.uLow.value).lerp(X.uTop.value,bt(0,.6,ue)),ge.setXYZ(he,m.r,m.g,m.b)}ge.needsUpdate=!0,Te.position.copy(X.uSun.value).multiplyScalar(16),Te.material.color.copy(X.uGlow.value).multiplyScalar(6);const le=we.fromScene(Ie,.03);e.environment=le.texture,ve==null||ve.dispose(),ve=le};e.environmentIntensity=.42;const Ne=new Re,We=new Re,Ve={sunDirection:X.uSun.value,evening:0,cloud:new Re(1,1,1),update(ie,le){let he=0;for(;he<Ou.length-2&&le>Ou[he+1].t;)he+=1;const ue=Ou[he],de=Ou[he+1],ke=pn((le-ue.t)/(de.t-ue.t));X.uTop.value.copy(Ne.setHex(ue.top)).lerp(We.setHex(de.top),ke),X.uLow.value.copy(Ne.setHex(ue.low)).lerp(We.setHex(de.low),ke),O.color.copy(Ne.setHex(ue.sun)).lerp(We.setHex(de.sun),ke),X.uGlow.value.copy(O.color),O.intensity=st(ue.power,de.power,ke),Q.intensity=st(ue.fill,de.fill,ke),Q.color.copy(X.uLow.value).lerp(X.uTop.value,.35).lerp(Ne.setRGB(1,1,1),.35),W.color.copy(X.uLow.value).lerp(X.uTop.value,.12);const Ae=le<.42?st(24,50,bt(0,.42,le)):st(50,2.6,bt(.42,1.02,le)),$e=st(-88,-11,bt(.25,1,le))*(Math.PI/180),qe=Ae*(Math.PI/180);X.uSun.value.set(Math.sin($e)*Math.cos(qe),Math.sin(qe),-Math.cos($e)*Math.cos(qe)),O.position.copy(O.target.position).addScaledVector(X.uSun.value,30),me.position.copy(X.uSun.value).multiplyScalar(700),me.material.color.copy(O.color).multiplyScalar(st(.1,.5,bt(.7,.95,le))),Ve.evening=bt(.76,.96,le),Ve.cloud.copy(O.color).lerp(Ne.setRGB(1,1,1),.45*(1-Ve.evening)).multiplyScalar(st(1.02,.8,Ve.evening)),N.bump.offset.x+=ie*.012,N.bump.offset.y+=ie*.02,Math.abs(le-Ue)>.045&&(Ue=le,Qe())}};return Ve.update(0,0),Ve}const vR=300,Fh=7.5,_R=14,Sa=["tree","cloud","mountain","cabin"],t_={tree:"Tree brush",cloud:"Cloud brush",mountain:"Mountain knife",cabin:"Cabin brush"},xR={tree:10,cloud:10,mountain:30,cabin:40},n_={tree:.3,cloud:.26,mountain:0,cabin:0},yR=new Re(1,.82,.5),i_=new Re(1,.45,.1),MR=new Re(1,.86,.62),r_=10405586,Li=n=>new Re(n);function SR(){const n=Cn(300),e=[{kind:"mountain",u:.36,v:.86,color:Li(6123404),seed:1},{kind:"cloud",u:.75,v:.82,color:Li(16184040),seed:5},{kind:"mountain",u:.66,v:.76,color:Li(7174802),seed:2},{kind:"cloud",u:.16,v:.74,color:Li(15786200),seed:9}],t=[3493932,4876852,2901048,13205551];for(let i=0;i<34;i+=1)e.push({kind:"tree",u:n()<.5?n()*.34:.68+n()*.32,v:st(.5,.1,i/34*.8+n()*.2),color:Li(t[Math.floor(n()*4)]),seed:20+i});return e.splice(22,0,{kind:"cabin",u:.62,v:.3,color:Li(9067064),seed:77}),e}function wR(n){const e=new qm,t=new ei(60,16/9,.05,900);e.add(t),n.renderer.toneMappingExposure=1.05;const i=new dR(n);e.add(i.group);const r=gR(n,e,i.wind),s=new ZC(n),o=n.canvas2d(Fr/2,Or/2),a=ss(o,!0,!1),l=CC(n,e,s.texture,a),u=RC(n,e),c=PC(n,e),h=new rR(n,t,l.walls),f=new aR(n.quality==="low"?250:700);e.add(f.points);const p=mC(n),m=new jC(n,l);m.repaint(QC(n),i);const M=Jt(n,201,12,64,[.7,.66,.6],[1,1,1]),_=ot(M,11037744,.45),d=ot(M,6111272,.95,4),g=Iu.map((P,Z)=>{const re=new Gt,U=new at(new St(.034,14,10).scale(1,1.25,1),_),K=new at(Hs(new St(.038,14,8,0,Math.PI*2,0,1.5),.02,Z),d);K.position.y=.008;for(const ce of[U,K])ce.castShadow=!0,re.add(ce);return re.position.copy(P).setY(P.y+.04),re.rotation.set(1.1,Z*1.9,.3),e.add(re),{group:re,away:0}}),x=new at(new t0(.84,1,40),new Ki({color:2758924,transparent:!0,opacity:.85,depthWrite:!1}));l.picture.add(x);const y=new Gc(new xl({map:Al(n,1.3),color:16769696,transparent:!0,opacity:.34,blending:ns,depthWrite:!1,fog:!1}));e.add(y);const T=[...l.pigments.map((P,Z)=>({id:"pigment",index:Z,at:P,radius:.075,reach:2.5})),{id:"jar",index:0,at:l.jar,radius:.11,reach:2.5},...l.brushes.map((P,Z)=>({id:"brush",index:Z,at:P,radius:.1,reach:2.6})),{id:"squirrel",index:0,at:c.at,radius:.24,reach:2.4},{id:"bob",index:0,at:u.head.clone().setY(1.4),radius:.4,reach:3.2},{id:"fire",index:0,at:Xv,radius:.42,reach:2.7},{id:"hook",index:0,at:Ia,radius:.42,reach:3},...Iu.map((P,Z)=>({id:"acorn",index:Z,at:P.clone().setY(P.y+.05),radius:.16,reach:2.6}))],w=new _C;let v=$v(),S=[];const I=new Set;let b=!1,L=!1,F=0,N=0,C=0,H=0,X=0,B=0,W=0,O=0,$={u:-1,v:-1},Q=1,me=0,Ie=!1,te=0,ge=!1,Te=!1,we=0,ve=1,Ue={tree:0,cloud:0,mountain:0,cabin:0};const Qe={position:new z,quaternion:new zi},Ne=new pe,We=new GC((P,Z)=>{n.hud.say(`Bob: ${P}`,Z),u.attend(Math.min(5,Z))}),Ve=P=>{X=P,h.hold(P),l.stood.forEach((Z,re)=>{Z.visible=re!==P})},ie=SR(),le=()=>{we=0,l0(fn(o),o.width,o.height),a.needsUpdate=!0},he=P=>{if(we>=Math.min(ie.length,Math.floor(P*(ie.length+1))))return;const Z=ie[we];we+=1,a0(fn(o),i.locate(Z.kind,Z.u,Z.v,Z.color,Z.seed),o.width,o.height),u.tint(Z.color),a.needsUpdate=!0},ue=P=>{const Z=i.locate(P.kind,P.u,P.v,P.color,P.seed);return s.add(Z),i.add(Z),Z},de=P=>{P.kind==="tree"?(S.some(Z=>Z!==P&&Z.kind==="tree"&&Math.hypot(Z.u-P.u,(Z.v-P.v)*.7)<.16)&&(v.friends+=1),v.trees+=1,Wc(P.color)&&(v.leafy+=1)):P.kind==="cloud"?(v.clouds+=1,P.v<$o(P.u)-.01&&(v.mist+=1)):P.kind==="mountain"?v.mountains+=1:v.cabins+=1},ke=(P,Z)=>{if(h.dab(),w.load<=0){p.play("dry"),We.now(kC,10);return}const re=Sa[X],U={kind:re,u:P,v:Z,color:w.color.clone(),seed:1+S.length*13+Math.floor(P*97)},K=ue(U);S.push(U),de(U),$={u:P,v:Z},Ue[re]+=1,w.load-=(re==="tree"||re==="cloud"?1:2)/_R,w.load<.03&&(w.load=0),H+=xR[re],p.play(re==="cloud"?"cloud":re==="mountain"?"knife":"dab"),p.bloom(P,re==="mountain"||re==="cabin"),re!=="mountain"&&f.burst(K.x,K.y+K.size*.3,K.z,22,K.size*.7,an(-K.z*.006,.12,1.6),1.6,yR,1.4),W<=0&&We.painted(re)},Ae=(P,Z)=>P.device==="touch"?Z?"Use":"Paint":P.device==="gamepad"?Z?"X":"RT":Z?"E":"Click",$e=P=>P.device==="touch"?"":P.device==="gamepad"?"LT":"G",qe=P=>P.id==="pigment"?{text:`${w.dirty?"Mix in":"Dip in"} ${s0[P.index].name.toLowerCase()}`,act:!0}:P.id==="jar"?w.dirty?{text:"Wash the brush",act:!0}:{text:"The brush is clean",act:!1}:P.id==="brush"?{text:`Take the ${t_[Sa[P.index]].toLowerCase()}`,act:!0}:P.id==="squirrel"?v.carried>0?{text:"Give an acorn",act:!0}:{text:"She would like an acorn",act:!1}:P.id==="bob"?{text:"Say hello",act:!0}:P.id==="fire"?Q>.85?{text:"The fire is burning well",act:!1}:{text:"Add a log",act:!0}:P.id==="acorn"?{text:"Pick up the acorn",act:!0}:Ie?{text:"The day is winding down",act:!1}:{text:"Hold to call it a day",act:!0},je=P=>{const Z=g[P];Z.away>0||(Z.away=45,Z.group.visible=!1,v.found+=1,v.carried+=1,H+=5,p.play("gather"))},G=P=>{w.dip(P),v.dips+=1,h.dab(),h.paint(w.color),p.play("dip"),new Set(w.parts).size>1&&!I.has(w.name)&&(I.add(w.name),v.mixed=I.size,H+=15)},Et=P=>{if(P.id==="pigment")G(P.index);else if(P.id==="jar"){if(!w.dirty)return;l.water.setHex(r_).lerp(w.color,.45),w.wash(),h.paint(w.color),h.dab(),v.washes+=1,p.play("wash")}else if(P.id==="brush")Ve(P.index),p.play("take");else if(P.id==="squirrel"){if(v.carried<=0){We.now(HC,8);return}v.carried-=1,v.fed+=1,H+=25,c.feed(),p.play("nibble")}else if(P.id==="bob")p.play("hello"),We.hello();else if(P.id==="fire"){if(Q>.85)return;Q=1,v.logs+=1,H+=10,p.play("log"),f.burst(3.9,.3,.65,40,.5,.03,1.4,i_,3)}else P.id==="acorn"&&je(P.index)},Ke=new oT;Ke.far=3.6;const pt=new pe(0,0),Ee=()=>{t.updateMatrixWorld(),Ke.setFromCamera(pt,t);const P=Ke.intersectObject(l.canvas,!1)[0];return P&&P.uv?{u:P.uv.x,v:P.uv.y,distance:P.distance}:null},lt=P=>{const{easelPose:Z,hookPose:re,picture:U}=l,K=bt(0,1,P);U.position.lerpVectors(Z.position,re.position,K),U.position.y+=Math.sin(K*Math.PI)*.25,U.position.x-=Math.sin(K*Math.PI)*.35,U.quaternion.slerpQuaternions(Z.quaternion,re.quaternion,K),l.frame.visible=P>.02},Pe=(P,Z)=>{C+=P,r.update(P,Z),i.update(P,{evening:r.evening,cloud:r.cloud}),Q=Math.max(.3,Q-P/170),l.update(P,C,Q,r.evening),u.update(P,C,t.position),c.update(P,C,t.position),Math.random()<P*14&&f.emit(3.9+Math.random()*.15,.3,.45+Math.random()*.4,0,.5+Math.random()*.5,0,.9,.014,i_,3*Q),Math.random()<P*9&&f.emit(-2.6+Math.random()*4.6,.6+Math.random()*1.9,-3+Math.random()*3,.02,-.012,.03,7,.011,MR,.5*(1-r.evening*.6)),n.renderer.getDrawingBufferSize(Ne),f.update(P,Ne.y,t.fov);const re=pn(1-t.position.distanceTo(Xv)/6.5);p.update(P,{evening:r.evening,fire:re*Q,outside:t.position.z<-3.6?1:0,life:pn(s.count/40)})},Ye=()=>{t.fov=t.aspect<1?st(78,60,pn((t.aspect-.45)/.55)):60,t.updateProjectionMatrix()},R=new Vt;R.rotation.order="YXZ";const E=P=>{const Z=t.aspect<1;R.position.set(Z?1.2:.75,1.68,Z?.65:.1);const re=3.7-R.position.x,U=(Z?1.5:1.85)-R.position.y,K=(Z?.65:-.45)-R.position.z;R.rotation.set(Math.atan2(U,Math.hypot(re,K)),Math.atan2(-re,-K),0),t.position.lerpVectors(Qe.position,R.position,P),t.quaternion.slerpQuaternions(Qe.quaternion,R.quaternion,P)},J=()=>{L=!0,N=1,S.length&&JC(n,S);const P=[];v.trees&&P.push(v.trees===1?"your tree":"your trees"),v.mountains&&P.push(v.mountains===1?"your mountain":"your mountains"),v.cabins&&P.push(v.cabins===1?"your cabin":"your cabins"),v.clouds&&P.push("your sky"),n.end({won:!0,title:S.length?"The painting is hung":"A quiet day",reason:S.length?`The sun is down. The valley keeps ${P.slice(0,2).join(" and ")}, and the picture hangs over the hearth.`:"You watched the light cross the valley, and the bare canvas hangs over the hearth. That counts too.",results:[{label:"Trees grown",value:String(v.trees)},{label:"Clouds and mist",value:String(v.clouds)},{label:"Mountains raised",value:String(v.mountains)},{label:"Cabins built",value:String(v.cabins)},{label:"Colours mixed",value:String(v.mixed)},{label:"Acorns shared",value:String(v.fed)}]})};let fe=null,ae="";const ye=P=>{if(n.quality==="low"){P.render(e,t);return}P.getDrawingBufferSize(Ne),fe||(fe=new oC(P,new kn(Ne.x,Ne.y,{type:zn,samples:n.quality==="high"?4:0})),fe.addPass(new aC(e,t)),fe.addPass(new qo(new pe(Ne.x/2,Ne.y/2),.28,.6,1)),fe.addPass(new uC));const Z=`${Ne.x}x${Ne.y}`;Z!==ae&&(ae=Z,fe.setSize(Ne.x,Ne.y)),fe.render()},Se=()=>{const P=n.reducedMotion?0:C,Z=t.aspect<1;t.position.set((Z?.35:2.3)+Math.sin(P*.11)*.16,1.66+Math.sin(P*.17)*.03,Z?2.25:2.55),t.rotation.set(Z?-.2:-.045,(Z?.12:1.02)+Math.sin(P*.09)*.03,0)},k=()=>{const P=Cn(9);ue({kind:"mountain",u:.32,v:.84,color:Li(5662858),seed:1}),ue({kind:"mountain",u:.7,v:.75,color:Li(6713999),seed:2});for(const[re,U]of[[.14,.86],[.55,.88],[.86,.82],[.42,.47]])ue({kind:"cloud",u:re,v:U,color:Li(16183526),seed:Math.floor(re*100)});const Z=[3955244,5207092,3099194,13666864,12080682];for(let re=0;re<46;re+=1)ue({kind:"tree",u:P()<.5?P()*.4:.62+P()*.38,v:st(.52,.2,P()),color:Li(Z[Math.floor(P()*5)]),seed:re*7+3});ue({kind:"cabin",u:.56,v:.36,color:Li(10117688),seed:4});for(let re=0;re<ie.length;re+=1)he(.62);i.update(5,{evening:0,cloud:r.cloud})},q=()=>{h.show(!1),x.visible=!1,y.visible=!1},se=P=>{te===0&&(Qe.position.copy(t.position),Qe.quaternion.copy(t.quaternion),We.now(zC,20),p.play("hang"),q(),n.hud.objective(""),n.hud.crosshair(!1),n.hud.meter("paint","",null)),te=Math.min(Fh,te+P),lt((te-.5)/2.3),E(n.reducedMotion?1:bt(0,2.8,te)),te>=Fh&&J()},D=P=>{if(We.tick(P),W=Math.max(0,W-P),B<_s.length&&_s[B].done(v))for(p.play("idea"),We.now(_s[B].say,12),W=5;B<_s.length&&_s[B].done(v);)B+=1,H+=50;!ge&&F>.78&&(ge=!0,We.now(FC,18)),!Te&&F>.945&&(Te=!0,We.now(OC,20)),We.idle()},ne=()=>({brush:t_[Sa[X]],colour:w.dirty?w.name:"Clean",swatch:`#${w.color.getHexString()}`});return lt(0),Ve(0),le(),k(),q(),Ye(),Se(),{scene:e,camera:t,render:ye,resize(){Ye(),L&&E(1)},start(){b&&S.length&&m.keep(s),b=!0,L=!1,s.clear(),i.clear(),le(),w.wash(),h.paint(w.color),l.water.setHex(r_),v=$v(),S=[],I.clear(),F=0,N=0,H=0,B=0,W=6,O=0,Q=1,me=0,te=0,ve=1,$={u:-1,v:-1},Ue={tree:0,cloud:0,mountain:0,cabin:0},Ie=!1,ge=!1,Te=!1;for(const P of g)P.away=0,P.group.visible=!0;Ve(0),lt(0),h.place(-.1,1.55,-.12,-.08),h.show(!0),h.see(),We.now(NC,12)},update(P,Z){const re=n.hud;if(F=Math.min(1,F+P/vR*(Ie?16:1)),Pe(P,F),he(F*1.06),F>=1){ve=Math.max(0,ve-P*2),re.meter("day","Day",1),jv(re.canvas,re.layout(),{...ne(),swap:"",prompt:null,hold:0,show:ve}),se(P),N=Math.max(N,.98+te/Fh*.02);return}N=Math.max(N,F*.98),h.walk(P,Z,x.visible),h.see(),h.animate(P,C),h.stepped&&p.play(h.position.z<-3.6?"deck":"step"),g.forEach((Ze,Tt)=>{Ze.away>0?(Ze.away-=P,Ze.group.visible=Ze.away<=0):Math.hypot(Iu[Tt].x-h.position.x,Iu[Tt].z-h.position.z)<.55&&je(Tt)});const U=Ee(),K=T.filter(Ze=>!(Ze.id==="acorn"&&g[Ze.index].away>0)&&!(Ze.id==="brush"&&Ze.index===X)),ce=h.find(K,U?U.distance:9),Y=ce?null:U,_e=Z.pressed("primary")||Z.pressed("use"),Oe=Z.held("primary")||Z.held("use");O=Math.max(0,O-P),Z.pressed("secondary")&&(Ve((X+1)%Sa.length),p.play("take"));const xe=Sa[X];let tt=null;if(ce&&ce.id==="hook"?(me=Oe&&!Ie?me+P/1.3:0,me>=1&&(Ie=!0,me=0,We.now(BC,16))):me=0,ce){_e&&Et(ce);const Ze=qe(ce);tt={key:Ze.act?Ae(Z,ce.id!=="pigment"&&ce.id!=="jar"):"",text:Ze.text}}else if(Y){const Ze=Math.hypot(Y.u-$.u,Y.v-$.v)>.035;(_e||Oe&&n_[xe]>0&&O<=0&&Ze&&w.load>0)&&(ke(Y.u,Y.v),O=n_[xe]),tt=w.load>0?Ue[xe]<3?{key:Ae(Z,!1),text:`Paint a ${xe}`}:null:{key:"",text:"Dip the brush in a colour first"}}if(x.visible=Y!==null,y.visible=Y!==null&&w.load>0,Y){const Ze=i.locate(xe,Y.u,Y.v,w.color,3);x.position.set((Y.u-.5)*Na,(Y.v-.5)*Ao,.03),x.scale.setScalar(an(Ze.tall*Ao*.2,.012,.05)),y.position.set(Ze.x,Ze.y+Ze.size*.3,Ze.z),y.scale.setScalar(Ze.size*(1+(n.reducedMotion?0:Math.sin(C*4)*.12)))}D(P),l.mixture.copy(w.color),re.crosshair(!Y),re.objective(B<_s.length?_s[B].text(v):LC),re.meter("day","Day",F),re.meter("paint","Paint on the brush",w.load),re.counter("acorns","Acorns",String(v.carried)),re.counter("painted","Painted",String(S.length)),re.counter("score","Score",String(H)),jv(re.canvas,re.layout(),{...ne(),swap:$e(Z),prompt:tt,hold:me,show:ve})},idle(P){q(),L?(Pe(P,1),E(1)):(Pe(P,b?an(F,.1,.7):.66),Se()),nR(n.hud.canvas)},snapshot(){return{score:H,progress:N,health:1,stats:{trees:v.trees,clouds:v.clouds,mountains:v.mountains,cabins:v.cabins,colours:v.mixed,washes:v.washes,carried:v.carried,found:v.found,fed:v.fed,ideas:B,brush:X,paint:Math.round(w.load*100),moveSpeed:uc}}}}}const ER={title:"Happy Little Trees",tagline:"Paint a valley into being",briefing:"Spend a day at the easel beside Bob Ross, in a cabin above an empty valley. Whatever you paint grows outside the window. There are no mistakes, and at sunset your painting goes up on the wall.",theme:{accent:"#f4b860",ink:"#fbf3e2",surface:"#26190f"},actions:{primary:"Paint",secondary:"Brush",use:"Use"},setup:wR},TR=["primary","secondary","jump","dash","use"],s_=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],o_={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},zu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},AR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Oh=56,bR=.16;class CR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Oh);this.stickVector={x:s/a*(l/Oh),y:-o/a*(l/Oh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)zu[m]&&a.add(zu[m]);for(const m of this.tapped)zu[m]&&a.add(zu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const M=T=>Math.abs(m.axes[T]??0)>bR?m.axes[T]:0,_=M(0),d=M(1),g=M(2),x=M(3);let y=_!==0||d!==0||g!==0||x!==0;i+=_,r-=d,s+=g*2.6*e,o-=x*1.8*e;for(const[T,w]of Object.entries(AR))(f=m.buttons[Number(T)])!=null&&f.pressed&&(a.add(w),y=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const RR=[],zh={items:RR},a_=zh==null?void 0:zh.items,u0=(Array.isArray(a_)?a_:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),PR=new Set(u0.map(n=>n.id)),l_=u0.some(n=>n.kind==="coin"),ku={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},LR={low:1,medium:1.5,high:2},NR={low:1e6,medium:16e5,high:16e5},Up=new Set,Nn=n=>(n&&Up.size<4e3&&Up.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Up],writable:!1,configurable:!1});function Le(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function IR(n,e){var re;await eM();let t={...ku},i={},r=0;try{const U=JSON.parse(_n.loadSaved()||"{}");if(U&&typeof U=="object"){const K=U.settings||{};t={volume:typeof K.volume=="number"?Math.min(1,Math.max(0,K.volume)):ku.volume,sensitivity:typeof K.sensitivity=="number"?Math.min(3,Math.max(.2,K.sensitivity)):ku.sensitivity,invertY:K.invertY===!0,quality:["low","medium","high"].includes(K.quality)?K.quality:ku.quality,reducedMotion:typeof K.reducedMotion=="boolean"?K.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>_n.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Le("canvas",{id:"toki-view",tabindex:0}),c=Le("canvas",{id:"toki-hud-canvas"}),h=Le("div",{class:"toki-objective"}),f=Le("div",{class:"toki-meters"}),p=Le("div",{class:"toki-counters"}),m=Le("div",{class:"toki-say",role:"status"}),M=Le("div",{class:"toki-crosshair",hidden:!0}),_=Le("div",{class:"toki-say-room"},[m]),d=Le("div",{id:"toki-hud"},[h,f,p,_,M]),g=Le("div",{class:"toki-safe"}),x=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),y=Le("div",{class:"toki-touch-buttons",hidden:!0}),T=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>qe()}),w=Le("div",{id:"toki-screen",hidden:!0}),v=Le("div",{id:"toki-shell"},[u,c,d,x,y,T,w,g]);v.style.setProperty("--accent",n.theme.accent),v.style.setProperty("--ink",n.theme.ink),v.style.setProperty("--surface",n.theme.surface),e.replaceChildren(v),document.title=n.title;const S=new eC({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Ty,S.toneMapping=hf,S.info.autoReset=!1;let I=1,b=0,L=!1;const F=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),K=Math.sqrt(NR[t.quality]/U),ce=Math.min(window.devicePixelRatio||1,LR[t.quality],K)*I;Math.abs(ce-S.getPixelRatio())>.01&&S.setPixelRatio(ce)};F();const N=new AudioContext,C=N.createGain(),H=N.createAnalyser();H.fftSize=512,C.gain.value=t.volume,C.connect(H),H.connect(N.destination);const X=new Float32Array(H.fftSize);let B=0;const W=new Map,O=new Map;let $=0,Q=null,me=!1;const Ie=[],te=()=>{const U=v.getBoundingClientRect(),K=e.clientWidth||1,ce=e.clientHeight||1,Y=ui=>{const Mi=ui.getBoundingClientRect();return Mi.width<1||Mi.height<1?null:Object.freeze({left:Math.floor(Mi.left-U.left),top:Math.floor(Mi.top-U.top),right:Math.ceil(Mi.right-U.left),bottom:Math.ceil(Mi.bottom-U.top)})},_e=window.getComputedStyle(g),Oe=ui=>Math.max(0,Math.round(parseFloat(ui)||0)),xe=Object.freeze({top:Oe(_e.paddingTop),right:Oe(_e.paddingRight),bottom:Oe(_e.paddingBottom),left:Oe(_e.paddingLeft)}),tt=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),Ze=Y(h),Tt=Y(f),Yt=Y(p),Rn=Y(_),$n=Y(y),nr=Y(T);let ki=xe.left,qt=xe.top,Kn=K-xe.right,yi=ce-xe.bottom;for(const ui of[Ze,nr,Yt,Tt,Rn])ui&&(ui.top+ui.bottom<ce?qt=Math.max(qt,ui.bottom):yi=Math.min(yi,ui.top));return $n&&$n.top<yi&&$n.bottom>qt&&(($n.left-ki)*(yi-qt)>=(Kn-ki)*($n.top-qt)?Kn=Math.min(Kn,$n.left):yi=$n.top),Kn=Math.max(ki,Kn),yi=Math.max(qt,yi),Object.freeze({width:K,height:ce,shape:tt==="upright"||tt==="short"?tt:"wide",touch:!T.hidden,inset:xe,objective:Ze,meters:Tt,counters:Yt,say:Rn,actions:$n,pause:nr,free:Object.freeze({left:ki,top:qt,right:Kn,bottom:yi})})},ge={layout(){return Q??(Q=te())},onLayout(U){typeof U=="function"&&Ie.length<8&&Ie.push(U)},objective(U){h.textContent!==U&&(Q=null),h.textContent=Nn(U),h.hidden=!U},meter(U,K,ce){let Y=W.get(U);if(ce===null){Y==null||Y.row.remove(),W.delete(U),Q=null;return}if(!Y){Q=null;const _e=Le("div",{class:"toki-meter-fill"}),Oe=Le("div",{class:"toki-meter"},[Le("span",{text:Nn(K)}),Le("div",{class:"toki-meter-track"},[_e])]);f.append(Oe),Y={row:Oe,fill:_e},W.set(U,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ce))*100)}%`},counter(U,K,ce){let Y=O.get(U);if(ce===null){Y==null||Y.row.remove(),O.delete(U),Q=null;return}if(!Y){Q=null;const _e=Le("strong"),Oe=Le("div",{class:"toki-counter"},[Le("span",{text:Nn(K)}),_e]);p.append(Oe),Y={row:Oe,value:_e},O.set(U,Y)}Y.value.textContent!==ce&&((Y.value.textContent||"").length!==ce.length&&(Q=null),Y.value.textContent=Nn(ce))},say(U,K=4){m.textContent=Nn(U),m.hidden=!U,Q=null,window.clearTimeout($),U&&($=window.setTimeout(()=>{m.hidden=!0,Q=null},K*1e3))},crosshair(U){M.hidden=!U},canvas:c},Te=()=>{var U;ge.objective("");for(const K of[...W.keys()])ge.meter(K,"",null);for(const K of[...O.keys()])ge.counter(K,"",null);ge.say(""),ge.crosshair(!1),(U=c.getContext("2d"))==null||U.clearRect(0,0,c.width,c.height)};let we=a?"preview":"title",ve=!1,Ue={title:"",reason:"",results:[],newBest:!1};const Qe=(U,K)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,K):"",Ne={renderer:S,audio:{ctx:N,out:C},hud:ge,owns:U=>PR.has(U)&&_n.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,K){const ce=document.createElement("canvas");return ce.width=Math.max(1,Math.min(4096,Math.floor(U))),ce.height=Math.max(1,Math.min(4096,Math.floor(K))),ce},end(U){if(we!=="playing")return;we="ended",ve=!!(U!=null&&U.won),Ve.releaseAll(),he();const K=Math.max(0,Math.floor(ue.snapshot().score||0)),ce=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(_e=>({label:Qe(_e==null?void 0:_e.label,24),value:Qe(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),Y=K>r;Y&&(r=K,s()),Ue={title:Qe(U==null?void 0:U.title,40),reason:Qe(U==null?void 0:U.reason,160),results:ce,newBest:Y},_n.gameOver(K,ve),fe("ended")},store:{get:U=>i[U],set(U,K){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof K=="string"?K.slice(0,120):K,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);_n.setOwnedForPreview(U),d.hidden=!0;const K=new qm;K.background=new Re(1645345),K.add(new a1(14673663,2105898,1.1));const ce=new Ap(16777215,2.4);ce.position.set(3,5,4),ce.castShadow=!0,K.add(ce);const Y=new Ap(10467327,1.2);Y.position.set(-4,2,-3),K.add(Y);const _e=new at(new pf(1.6,48),new qi({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,K.add(_e);const Oe=n.preview?n.preview(Ne,U):new Gt,xe=new cs().setFromObject(Oe),tt=xe.getSize(new z),Ze=xe.getCenter(new z),Tt=1.5/Math.max(tt.x,tt.y,tt.z,.001),Yt=new Gt;Oe.position.sub(Ze),Yt.add(Oe),Yt.scale.setScalar(Tt),Yt.position.y=tt.y*Tt/2+.02,K.add(Yt);const Rn=new ei(38,1,.1,50);Rn.position.set(2.1,1.5,2.6),Rn.lookAt(0,.7,0);const $n=()=>{const qt=e.clientWidth||1,Kn=e.clientHeight||1;S.setSize(qt,Kn,!1),Rn.aspect=qt/Kn,Rn.updateProjectionMatrix()};new ResizeObserver($n).observe(e),$n();let nr=0;const ki=qt=>{l||(Yt.rotation.y=qt*6e-4),S.info.reset(),S.render(K,Rn),nr+=1,_n.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:nr,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Gu,audioPeak:0,camera:[Rn.position.x,Rn.position.y,Rn.position.z],yaw:0,pitch:0,device:"keyboard"}),nr===3&&_n.ready(),window.requestAnimationFrame(ki)};window.requestAnimationFrame(ki);return}const We=TR.filter(U=>typeof n.actions[U]=="string"),Ve=new CR({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{we==="playing"?qe():we==="paused"&&Ke==="pause"&&je()},onTouch:()=>{pt=!0,Ee()},onStick:U=>{x.hidden=!U,U&&(x.style.left=`${U.x}px`,x.style.top=`${U.y}px`,x.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of We){const K=Le("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Nn(n.actions[U])}),ce=Y=>_e=>{_e.preventDefault(),Ve.setTouchAction(U,Y)};K.addEventListener("pointerdown",ce(!0));for(const Y of["pointerup","pointercancel","pointerleave"])K.addEventListener(Y,ce(!1));y.append(K)}let ie=!1;const le=()=>{var U;if(Ve.device==="keyboard")try{const K=u.requestPointerLock();(U=K==null?void 0:K.catch)==null||U.call(K,()=>{})}catch{}},he=()=>{document.pointerLockElement&&document.exitPointerLock(),ie=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ie=!0:ie&&we==="playing"&&(ie=!1,qe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&we==="playing"&&qe()}),u.addEventListener("pointerdown",U=>{window.focus(),we==="playing"&&U.pointerType==="mouse"&&le()});const ue=n.setup(Ne),de={};for(const U of n.options||[])de[U.id]=((re=U.choices[0])==null?void 0:re.id)??"";let ke=0,Ae=0;const $e=()=>{Te(),Ve.releaseAll(),ue.start({...de}),ke=0,Ae=0,B=0,we="playing",fe(null),N.resume(),_n.gameplayStart(),le(),L=!1,b=0},qe=()=>{we==="playing"&&(we="paused",Ve.releaseAll(),he(),N.suspend(),fe("pause"))},je=()=>{we==="paused"&&(we="playing",fe(null),N.resume(),le())},G=()=>{Te(),we="title",N.resume(),fe("title")};_n.onPause(()=>qe()),_n.onContinue(()=>{we!=="ended"||ve||!l_||!ue.resume||(Ve.releaseAll(),ue.resume(),we="playing",fe(null),N.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||Ke!=="title"&&Ke!=="ended"&&Ke!=="pause"||(U.preventDefault(),Ke==="pause"?je():$e())});const Et=U=>{var K;U&&(window.parent===window||(K=navigator.userActivation)!=null&&K.hasBeenActive)&&U.focus({preventScroll:!0})};let Ke=null,pt=!1;function Ee(){const U=pt&&Ke===null;y.hidden===U&&(Q=null,me=!0),y.hidden=!U,T.hidden=!U}let lt="title";const Pe=(U,K,ce,Y=!1)=>Le("button",{id:U,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:K,onclick:ce}),Ye=(U,K,ce,Y)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:U}),Le("div",{class:"toki-segmented",role:"group","aria-label":U},K.map(_e=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(ce()===_e.id),text:_e.label,onclick:()=>{Y(_e.id),fe(Ke)}})))]),R=(U,K,ce,Y,_e,Oe)=>{const xe=Le("input",{type:"range",min:K,max:ce,step:Y,value:_e,"aria-label":U,oninput:()=>{Oe(Number(xe.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:U}),xe])},E=(U,K,ce)=>{const Y=Le("input",{type:"checkbox","aria-label":U,oninput:()=>{ce(Y.checked),s()}});return Y.checked=K,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:U}),Y])},J=()=>u0.length>0&&_n.hasStore()?Pe("toki-store","Store",()=>_n.openStore()):null;function fe(U){if(Ke=U,Ee(),w.hidden=U===null,w.dataset.screen=U??"",d.hidden=we!=="playing"&&we!=="paused",Q=null,U===null){w.replaceChildren(),Et(u);return}let K;if(U==="title")K=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:Nn(n.title)}),Le("p",{class:"toki-tagline",text:Nn(n.tagline)}),Le("p",{class:"toki-briefing",text:Nn(n.briefing)}),...(n.options||[]).map(ce=>Ye(Nn(ce.label),ce.choices.map(Y=>({id:Y.id,label:Nn(Y.label)})),()=>de[ce.id],Y=>{de[ce.id]=Y})),Le("div",{class:"toki-row"},[Pe("toki-play","Play",$e,!0),J(),Pe("toki-settings","Settings",()=>{lt="title",fe("settings")}),Pe("toki-controls","Controls",()=>{lt="title",fe("controls")})])]);else if(U==="pause")K=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[Pe("toki-resume","Resume",je,!0),J(),Pe("toki-settings","Settings",()=>{lt="pause",fe("settings")}),Pe("toki-controls","Controls",()=>{lt="pause",fe("controls")}),Pe("toki-restart","Restart",$e),Pe("toki-title","Quit to title",G)])]);else if(U==="ended"){const ce=Math.max(0,Math.floor(ue.snapshot().score||0)),Y=_e=>_e.toLocaleString("en-US");K=Le("div",{class:`toki-panel toki-ended ${ve?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:ve?"Run complete":"Run over"}),Le("h2",{text:Nn(Ue.title)||(ve?"You made it":"Not this time")}),Ue.reason?Le("p",{class:"toki-briefing",text:Nn(Ue.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:Y(ce)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:Ue.newBest?"New best":"Best"}),Le("strong",{text:Y(Math.max(r,ce))})])]),Ue.results.length?Le("dl",{class:"toki-results"},Ue.results.flatMap(_e=>[Le("dt",{text:Nn(_e.label)}),Le("dd",{text:Nn(_e.value)})])):null,Le("div",{class:"toki-row"},[Pe("toki-again","Play again",$e,!0),!ve&&l_&&ue.resume&&_n.hasContinue()?Pe("toki-continue","Continue",()=>_n.offerContinue()):null,J(),Pe("toki-title","Title",G)])])}else if(U==="settings")K=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,ce=>{t.volume=ce,C.gain.value=ce}),R("Look sensitivity",.2,3,.1,t.sensitivity,ce=>{t.sensitivity=ce}),E("Invert look up and down",t.invertY,ce=>{t.invertY=ce}),Ye("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ce=>{t.quality=ce,S.shadowMap.enabled=ce!=="low",I=1,L=!1,b=0,F(),s()}),E("Reduce motion",t.reducedMotion,ce=>{t.reducedMotion=ce}),Le("div",{class:"toki-row"},[Pe("toki-back","Back",()=>fe(lt),!0)])]);else{const ce=[["Move",s_[0][1],"Left stick"],["Look",s_[1][1],"Right stick"],...We.map(Y=>[n.actions[Y],o_[Y].keyboard,o_[Y].controller]),["Pause","Esc or P","Start"]];K=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},ce.map(([Y,_e,Oe])=>Le("tr",{},[Le("th",{text:Y}),Le("td",{text:_e}),Le("td",{text:Oe})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[Pe("toki-back","Back",()=>fe(lt),!0)])])}w.replaceChildren(K),w.scrollTop=0,Et(K.querySelector(".toki-primary"))}const ae=()=>{var ce;const U=e.clientWidth||1,K=e.clientHeight||1;F(),S.setSize(U,K,!1),ue.camera.aspect=U/K,ue.camera.updateProjectionMatrix(),c.width=U,c.height=K,Q=null,me=!0,(ce=ue.resize)==null||ce.call(ue,U,K)};new ResizeObserver(ae).observe(e),ae();const ye=new z,Se=new z;let k=Gu;const q=()=>{const U=ue.scene,K={...Gu,environment:U.environment!==null,fog:U.fog!==null,post:typeof ue.render=="function"};return U.traverseVisible(ce=>{if(ce instanceof gf){K.lights+=1,ce.castShadow&&(K.shadowLights+=1);return}if(!(ce instanceof at))return;K.meshes+=1,ce.castShadow&&(K.casters+=1);const Y=Array.isArray(ce.material)?ce.material[0]:ce.material;Y&&(Y instanceof qi?(K.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(K.textured+=1),(Y.bumpMap||Y.normalMap)&&(K.relief+=1),(K.environment||Y.envMap)&&(K.reflecting+=1)):Y instanceof QE||Y instanceof JE||Y instanceof fv?(K.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(K.textured+=1),(Y.bumpMap||Y.normalMap)&&(K.relief+=1),!(Y instanceof fv)&&Y.envMap&&(K.reflecting+=1)):Y instanceof Ki?K.unlit+=1:K.custom+=1)}),K},se=[];let D=performance.now(),ne=0,P=0;const Z=U=>{var Ze;const K=(U-D)/1e3;D=U;const ce=Math.min(Math.max(K,0),1/20);if(P+=1,me){me=!1;const Tt=ge.layout();for(const Yt of Ie)Yt(Tt)}we==="playing"?(Ve.beginFrame(ce),ue.update(ce,Ve),ke+=1,Ae+=ce):(we==="title"||we==="ended")&&((Ze=ue.idle)==null||Ze.call(ue,ce)),S.info.reset(),ue.render?ue.render(S):S.render(ue.scene,ue.camera);const Y=K>.25;we!=="paused"&&!Y&&(se.push(K),se.length>90&&se.shift());const _e=se.reduce((Tt,Yt)=>Tt+Yt,0)/Math.max(1,se.length),Oe=_e>0?1/_e:0;if(P%6===0&&N.state==="running"){H.getFloatTimeDomainData(X);let Tt=0;for(let Yt=0;Yt<X.length;Yt+=1)Tt+=X[Yt]*X[Yt];B=Math.max(B,Math.sqrt(Tt/X.length))}if(Y)ne=0;else if(we!=="paused"&&se.length>=45&&!L){if(b>0)Oe<b*1.1&&(L=!0,I=1,F(),se.length=0),b=0,ne=0;else if(ne=Oe<50?ne+K:0,ne>1.5&&I>.5){const Tt=I===1;Tt&&(b=Oe),I=Math.max(.5,I*(Tt?.7:.85)),F(),ne=0,se.length=0}}(P===2||P%60===0)&&(k=q());const xe=ue.snapshot();ue.camera.getWorldPosition(Se),ue.camera.getWorldDirection(ye);const tt={phase:we,score:Math.max(0,Math.floor(xe.score||0)),progress:Math.min(1,Math.max(0,xe.progress||0)),health:Math.min(1,Math.max(0,xe.health??1)),stats:xe.stats||{},tick:ke,runSeconds:Ae,fps:Oe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:k,audioPeak:B,camera:[Se.x,Se.y,Se.z],yaw:Math.atan2(ye.x,ye.z),pitch:Math.asin(Math.max(-1,Math.min(1,ye.y))),device:Ve.device};_n.report(tt),P===2&&_n.ready(),window.requestAnimationFrame(Z)};fe("title"),window.requestAnimationFrame(Z)}function DR(){const n=Ua.useRef(null),e=Ua.useRef(!1);return Ua.useEffect(()=>{e.current||!n.current||(e.current=!0,IR(ER,n.current))},[]),y_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Ey(document.getElementById("root")).render(y_.jsx(DR,{}));
