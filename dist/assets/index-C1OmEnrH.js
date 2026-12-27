(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var K1={exports:{}},bh={},J1={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ec=Symbol.for("react.element"),wM=Symbol.for("react.portal"),EM=Symbol.for("react.fragment"),TM=Symbol.for("react.strict_mode"),AM=Symbol.for("react.profiler"),bM=Symbol.for("react.provider"),CM=Symbol.for("react.context"),RM=Symbol.for("react.forward_ref"),PM=Symbol.for("react.suspense"),LM=Symbol.for("react.memo"),IM=Symbol.for("react.lazy"),Jm=Symbol.iterator;function NM(n){return n===null||typeof n!="object"?null:(n=Jm&&n[Jm]||n["@@iterator"],typeof n=="function"?n:null)}var Q1={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j1=Object.assign,ex={};function Ma(n,e,t){this.props=n,this.context=e,this.refs=ex,this.updater=t||Q1}Ma.prototype.isReactComponent={};Ma.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ma.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function tx(){}tx.prototype=Ma.prototype;function y0(n,e,t){this.props=n,this.context=e,this.refs=ex,this.updater=t||Q1}var M0=y0.prototype=new tx;M0.constructor=y0;j1(M0,Ma.prototype);M0.isPureReactComponent=!0;var Qm=Array.isArray,nx=Object.prototype.hasOwnProperty,S0={current:null},ix={key:!0,ref:!0,__self:!0,__source:!0};function rx(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)nx.call(e,i)&&!ix.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ec,type:n,key:s,ref:o,props:r,_owner:S0.current}}function DM(n,e){return{$$typeof:ec,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function w0(n){return typeof n=="object"&&n!==null&&n.$$typeof===ec}function UM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var jm=/\/+/g;function jh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?UM(""+n.key):e.toString(36)}function du(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ec:case wM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+jh(o,0):i,Qm(r)?(t="",n!=null&&(t=n.replace(jm,"$&/")+"/"),du(r,e,t,"",function(c){return c})):r!=null&&(w0(r)&&(r=DM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(jm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Qm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+jh(s,a);o+=du(s,e,t,l,r)}else if(l=NM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+jh(s,a++),o+=du(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function cc(n,e,t){if(n==null)return n;var i=[],r=0;return du(n,i,"","",function(s){return e.call(t,s,r++)}),i}function FM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ti={current:null},pu={transition:null},OM={ReactCurrentDispatcher:ti,ReactCurrentBatchConfig:pu,ReactCurrentOwner:S0};function sx(){throw Error("act(...) is not supported in production builds of React.")}Mt.Children={map:cc,forEach:function(n,e,t){cc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return cc(n,function(){e++}),e},toArray:function(n){return cc(n,function(e){return e})||[]},only:function(n){if(!w0(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};Mt.Component=Ma;Mt.Fragment=EM;Mt.Profiler=AM;Mt.PureComponent=y0;Mt.StrictMode=TM;Mt.Suspense=PM;Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=OM;Mt.act=sx;Mt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=j1({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=S0.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)nx.call(e,l)&&!ix.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:ec,type:n.type,key:r,ref:s,props:i,_owner:o}};Mt.createContext=function(n){return n={$$typeof:CM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:bM,_context:n},n.Consumer=n};Mt.createElement=rx;Mt.createFactory=function(n){var e=rx.bind(null,n);return e.type=n,e};Mt.createRef=function(){return{current:null}};Mt.forwardRef=function(n){return{$$typeof:RM,render:n}};Mt.isValidElement=w0;Mt.lazy=function(n){return{$$typeof:IM,_payload:{_status:-1,_result:n},_init:FM}};Mt.memo=function(n,e){return{$$typeof:LM,type:n,compare:e===void 0?null:e}};Mt.startTransition=function(n){var e=pu.transition;pu.transition={};try{n()}finally{pu.transition=e}};Mt.unstable_act=sx;Mt.useCallback=function(n,e){return ti.current.useCallback(n,e)};Mt.useContext=function(n){return ti.current.useContext(n)};Mt.useDebugValue=function(){};Mt.useDeferredValue=function(n){return ti.current.useDeferredValue(n)};Mt.useEffect=function(n,e){return ti.current.useEffect(n,e)};Mt.useId=function(){return ti.current.useId()};Mt.useImperativeHandle=function(n,e,t){return ti.current.useImperativeHandle(n,e,t)};Mt.useInsertionEffect=function(n,e){return ti.current.useInsertionEffect(n,e)};Mt.useLayoutEffect=function(n,e){return ti.current.useLayoutEffect(n,e)};Mt.useMemo=function(n,e){return ti.current.useMemo(n,e)};Mt.useReducer=function(n,e,t){return ti.current.useReducer(n,e,t)};Mt.useRef=function(n){return ti.current.useRef(n)};Mt.useState=function(n){return ti.current.useState(n)};Mt.useSyncExternalStore=function(n,e,t){return ti.current.useSyncExternalStore(n,e,t)};Mt.useTransition=function(){return ti.current.useTransition()};Mt.version="18.3.1";J1.exports=Mt;var cl=J1.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zM=cl,kM=Symbol.for("react.element"),BM=Symbol.for("react.fragment"),GM=Object.prototype.hasOwnProperty,HM=zM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,VM={key:!0,ref:!0,__self:!0,__source:!0};function ox(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)GM.call(e,i)&&!VM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:kM,type:n,key:s,ref:o,props:r,_owner:HM.current}}bh.Fragment=BM;bh.jsx=ox;bh.jsxs=ox;K1.exports=bh;var ax=K1.exports;const mu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},WM="arcade-sdk",XM="arcade-host",lx=2,wd=/^[a-z][a-z0-9-]{1,23}$/,cx=4096;let gu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:mu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},eg=!1,Ed=new Set,Td="",Ad=null,ul=!1,bd=null,el=!1,vu="",tl=null;function Hs(n){window.parent!==window&&window.parent.postMessage({ns:WM,v:lx,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==XM||e.v!==lx||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Ed=new Set(e.owned.filter(t=>typeof t=="string"&&wd.test(t))),typeof e.saved=="string"&&e.saved.length<=cx&&(Td=e.saved),el=e.store===!0,vu=typeof e.coin=="string"&&wd.test(e.coin)?e.coin:"",tl==null||tl(),tl=null):e.type==="continue"&&ul&&Ad?(ul=!1,Ad()):e.type==="pause"&&bd&&bd())});function YM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);tl=()=>{window.clearTimeout(t),e()},Hs({type:"hello"})})}const On={ready(){eg||(eg=!0,Hs({type:"ready"}))},gameplayStart(){ul=!1,Hs({type:"gameplayStart"})},gameOver(n,e){ul=!e,Hs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){gu=n},owns(n){return Ed.has(n)},setOwnedForPreview(n){Ed=new Set(n.filter(e=>wd.test(e)))},onContinue(n){Ad=n},onPause(n){bd=n},hasStore(){return el},hasContinue(){return el&&vu!==""},openStore(){el&&Hs({type:"store"})},offerContinue(){el&&vu&&ul&&Hs({type:"store",item:vu})},loadSaved(){return Td},save(n){n.length>cx||(Td=n,Hs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...gu,stats:{...gu.stats},camera:[...gu.camera]}),writable:!1,configurable:!1});var ux={exports:{}},Pi={},hx={exports:{}},fx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(B,z){var G=B.length;B.push(z);e:for(;0<G;){var Z=G-1>>>1,K=B[Z];if(0<r(K,z))B[Z]=z,B[G]=K,G=Z;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var z=B[0],G=B.pop();if(G!==z){B[0]=G;e:for(var Z=0,K=B.length,se=K>>>1;Z<se;){var F=2*(Z+1)-1,ne=B[F],ve=F+1,he=B[ve];if(0>r(ne,G))ve<K&&0>r(he,ne)?(B[Z]=he,B[ve]=G,Z=ve):(B[Z]=ne,B[F]=G,Z=F);else if(ve<K&&0>r(he,G))B[Z]=he,B[ve]=G,Z=ve;else break e}}return z}function r(B,z){var G=B.sortIndex-z.sortIndex;return G!==0?G:B.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],h=1,f=null,u=3,p=!1,m=!1,_=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(B){for(var z=t(c);z!==null;){if(z.callback===null)i(c);else if(z.startTime<=B)i(c),z.sortIndex=z.expirationTime,e(l,z);else break;z=t(c)}}function M(B){if(_=!1,y(B),!m)if(t(l)!==null)m=!0,j(w);else{var z=t(c);z!==null&&I(M,z.startTime-B)}}function w(B,z){m=!1,_&&(_=!1,d(S),S=-1),p=!0;var G=u;try{for(y(z),f=t(l);f!==null&&(!(f.expirationTime>z)||B&&!N());){var Z=f.callback;if(typeof Z=="function"){f.callback=null,u=f.priorityLevel;var K=Z(f.expirationTime<=z);z=n.unstable_now(),typeof K=="function"?f.callback=K:f===t(l)&&i(l),y(z)}else i(l);f=t(l)}if(f!==null)var se=!0;else{var F=t(c);F!==null&&I(M,F.startTime-z),se=!1}return se}finally{f=null,u=G,p=!1}}var T=!1,x=null,S=-1,P=5,b=-1;function N(){return!(n.unstable_now()-b<P)}function U(){if(x!==null){var B=n.unstable_now();b=B;var z=!0;try{z=x(!0,B)}finally{z?C():(T=!1,x=null)}}else T=!1}var C;if(typeof g=="function")C=function(){g(U)};else if(typeof MessageChannel<"u"){var R=new MessageChannel,X=R.port2;R.port1.onmessage=U,C=function(){X.postMessage(null)}}else C=function(){v(U,0)};function j(B){x=B,T||(T=!0,C())}function I(B,z){S=v(function(){B(n.unstable_now())},z)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,j(w))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return u},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(B){switch(u){case 1:case 2:case 3:var z=3;break;default:z=u}var G=u;u=z;try{return B()}finally{u=G}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,z){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var G=u;u=B;try{return z()}finally{u=G}},n.unstable_scheduleCallback=function(B,z,G){var Z=n.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?Z+G:Z):G=Z,B){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=G+K,B={id:h++,callback:z,priorityLevel:B,startTime:G,expirationTime:K,sortIndex:-1},G>Z?(B.sortIndex=G,e(c,B),t(l)===null&&B===t(c)&&(_?(d(S),S=-1):_=!0,I(M,G-Z))):(B.sortIndex=K,e(l,B),m||p||(m=!0,j(w))),B},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(B){var z=u;return function(){var G=u;u=z;try{return B.apply(this,arguments)}finally{u=G}}}})(fx);hx.exports=fx;var qM=hx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $M=cl,Ri=qM;function Re(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var dx=new Set,Al={};function uo(n,e){oa(n,e),oa(n+"Capture",e)}function oa(n,e){for(Al[n]=e,n=0;n<e.length;n++)dx.add(e[n])}var Vr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cd=Object.prototype.hasOwnProperty,ZM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,tg={},ng={};function KM(n){return Cd.call(ng,n)?!0:Cd.call(tg,n)?!1:ZM.test(n)?ng[n]=!0:(tg[n]=!0,!1)}function JM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function QM(n,e,t,i){if(e===null||typeof e>"u"||JM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ni(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Nn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Nn[n]=new ni(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Nn[e]=new ni(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Nn[n]=new ni(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Nn[n]=new ni(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Nn[n]=new ni(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Nn[n]=new ni(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Nn[n]=new ni(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Nn[n]=new ni(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Nn[n]=new ni(n,5,!1,n.toLowerCase(),null,!1,!1)});var E0=/[\-:]([a-z])/g;function T0(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(E0,T0);Nn[e]=new ni(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(E0,T0);Nn[e]=new ni(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(E0,T0);Nn[e]=new ni(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Nn[n]=new ni(n,1,!1,n.toLowerCase(),null,!1,!1)});Nn.xlinkHref=new ni("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Nn[n]=new ni(n,1,!1,n.toLowerCase(),null,!0,!0)});function A0(n,e,t,i){var r=Nn.hasOwnProperty(e)?Nn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(QM(e,t,r,i)&&(t=null),i||r===null?KM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Kr=$M.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,uc=Symbol.for("react.element"),Fo=Symbol.for("react.portal"),Oo=Symbol.for("react.fragment"),b0=Symbol.for("react.strict_mode"),Rd=Symbol.for("react.profiler"),px=Symbol.for("react.provider"),mx=Symbol.for("react.context"),C0=Symbol.for("react.forward_ref"),Pd=Symbol.for("react.suspense"),Ld=Symbol.for("react.suspense_list"),R0=Symbol.for("react.memo"),os=Symbol.for("react.lazy"),gx=Symbol.for("react.offscreen"),ig=Symbol.iterator;function La(n){return n===null||typeof n!="object"?null:(n=ig&&n[ig]||n["@@iterator"],typeof n=="function"?n:null)}var nn=Object.assign,ef;function nl(n){if(ef===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ef=e&&e[1]||""}return`
`+ef+n}var tf=!1;function nf(n,e){if(!n||tf)return"";tf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{tf=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?nl(n):""}function jM(n){switch(n.tag){case 5:return nl(n.type);case 16:return nl("Lazy");case 13:return nl("Suspense");case 19:return nl("SuspenseList");case 0:case 2:case 15:return n=nf(n.type,!1),n;case 11:return n=nf(n.type.render,!1),n;case 1:return n=nf(n.type,!0),n;default:return""}}function Id(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Oo:return"Fragment";case Fo:return"Portal";case Rd:return"Profiler";case b0:return"StrictMode";case Pd:return"Suspense";case Ld:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case mx:return(n.displayName||"Context")+".Consumer";case px:return(n._context.displayName||"Context")+".Provider";case C0:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case R0:return e=n.displayName||null,e!==null?e:Id(n.type)||"Memo";case os:e=n._payload,n=n._init;try{return Id(n(e))}catch{}}return null}function eS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Id(e);case 8:return e===b0?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ts(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function vx(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function tS(n){var e=vx(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function hc(n){n._valueTracker||(n._valueTracker=tS(n))}function xx(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=vx(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function zu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Nd(n,e){var t=e.checked;return nn({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function rg(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Ts(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function _x(n,e){e=e.checked,e!=null&&A0(n,"checked",e,!1)}function Dd(n,e){_x(n,e);var t=Ts(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Ud(n,e.type,t):e.hasOwnProperty("defaultValue")&&Ud(n,e.type,Ts(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function sg(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Ud(n,e,t){(e!=="number"||zu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var il=Array.isArray;function Qo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Ts(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Fd(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Re(91));return nn({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function og(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Re(92));if(il(t)){if(1<t.length)throw Error(Re(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Ts(t)}}function yx(n,e){var t=Ts(e.value),i=Ts(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function ag(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Mx(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Od(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Mx(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var fc,Sx=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(fc=fc||document.createElement("div"),fc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=fc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function bl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var hl={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},nS=["Webkit","ms","Moz","O"];Object.keys(hl).forEach(function(n){nS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),hl[e]=hl[n]})});function wx(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||hl.hasOwnProperty(n)&&hl[n]?(""+e).trim():e+"px"}function Ex(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=wx(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var iS=nn({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zd(n,e){if(e){if(iS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Re(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Re(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Re(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Re(62))}}function kd(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bd=null;function P0(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Gd=null,jo=null,ea=null;function lg(n){if(n=ic(n)){if(typeof Gd!="function")throw Error(Re(280));var e=n.stateNode;e&&(e=Ih(e),Gd(n.stateNode,n.type,e))}}function Tx(n){jo?ea?ea.push(n):ea=[n]:jo=n}function Ax(){if(jo){var n=jo,e=ea;if(ea=jo=null,lg(n),e)for(n=0;n<e.length;n++)lg(e[n])}}function bx(n,e){return n(e)}function Cx(){}var rf=!1;function Rx(n,e,t){if(rf)return n(e,t);rf=!0;try{return bx(n,e,t)}finally{rf=!1,(jo!==null||ea!==null)&&(Cx(),Ax())}}function Cl(n,e){var t=n.stateNode;if(t===null)return null;var i=Ih(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Re(231,e,typeof t));return t}var Hd=!1;if(Vr)try{var Ia={};Object.defineProperty(Ia,"passive",{get:function(){Hd=!0}}),window.addEventListener("test",Ia,Ia),window.removeEventListener("test",Ia,Ia)}catch{Hd=!1}function rS(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(h){this.onError(h)}}var fl=!1,ku=null,Bu=!1,Vd=null,sS={onError:function(n){fl=!0,ku=n}};function oS(n,e,t,i,r,s,o,a,l){fl=!1,ku=null,rS.apply(sS,arguments)}function aS(n,e,t,i,r,s,o,a,l){if(oS.apply(this,arguments),fl){if(fl){var c=ku;fl=!1,ku=null}else throw Error(Re(198));Bu||(Bu=!0,Vd=c)}}function ho(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Px(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function cg(n){if(ho(n)!==n)throw Error(Re(188))}function lS(n){var e=n.alternate;if(!e){if(e=ho(n),e===null)throw Error(Re(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return cg(r),n;if(s===i)return cg(r),e;s=s.sibling}throw Error(Re(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Re(189))}}if(t.alternate!==i)throw Error(Re(190))}if(t.tag!==3)throw Error(Re(188));return t.stateNode.current===t?n:e}function Lx(n){return n=lS(n),n!==null?Ix(n):null}function Ix(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Ix(n);if(e!==null)return e;n=n.sibling}return null}var Nx=Ri.unstable_scheduleCallback,ug=Ri.unstable_cancelCallback,cS=Ri.unstable_shouldYield,uS=Ri.unstable_requestPaint,an=Ri.unstable_now,hS=Ri.unstable_getCurrentPriorityLevel,L0=Ri.unstable_ImmediatePriority,Dx=Ri.unstable_UserBlockingPriority,Gu=Ri.unstable_NormalPriority,fS=Ri.unstable_LowPriority,Ux=Ri.unstable_IdlePriority,Ch=null,vr=null;function dS(n){if(vr&&typeof vr.onCommitFiberRoot=="function")try{vr.onCommitFiberRoot(Ch,n,void 0,(n.current.flags&128)===128)}catch{}}var tr=Math.clz32?Math.clz32:gS,pS=Math.log,mS=Math.LN2;function gS(n){return n>>>=0,n===0?32:31-(pS(n)/mS|0)|0}var dc=64,pc=4194304;function rl(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Hu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=rl(a):(s&=o,s!==0&&(i=rl(s)))}else o=t&~r,o!==0?i=rl(o):s!==0&&(i=rl(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-tr(e),r=1<<t,i|=n[t],e&=~r;return i}function vS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-tr(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=vS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Wd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Fx(){var n=dc;return dc<<=1,!(dc&4194240)&&(dc=64),n}function sf(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function tc(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-tr(e),n[e]=t}function _S(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-tr(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function I0(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-tr(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Nt=0;function Ox(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var zx,N0,kx,Bx,Gx,Xd=!1,mc=[],vs=null,xs=null,_s=null,Rl=new Map,Pl=new Map,cs=[],yS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function hg(n,e){switch(n){case"focusin":case"focusout":vs=null;break;case"dragenter":case"dragleave":xs=null;break;case"mouseover":case"mouseout":_s=null;break;case"pointerover":case"pointerout":Rl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pl.delete(e.pointerId)}}function Na(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ic(e),e!==null&&N0(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function MS(n,e,t,i,r){switch(e){case"focusin":return vs=Na(vs,n,e,t,i,r),!0;case"dragenter":return xs=Na(xs,n,e,t,i,r),!0;case"mouseover":return _s=Na(_s,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Rl.set(s,Na(Rl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Pl.set(s,Na(Pl.get(s)||null,n,e,t,i,r)),!0}return!1}function Hx(n){var e=Xs(n.target);if(e!==null){var t=ho(e);if(t!==null){if(e=t.tag,e===13){if(e=Px(t),e!==null){n.blockedOn=e,Gx(n.priority,function(){kx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function xu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Yd(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Bd=i,t.target.dispatchEvent(i),Bd=null}else return e=ic(t),e!==null&&N0(e),n.blockedOn=t,!1;e.shift()}return!0}function fg(n,e,t){xu(n)&&t.delete(e)}function SS(){Xd=!1,vs!==null&&xu(vs)&&(vs=null),xs!==null&&xu(xs)&&(xs=null),_s!==null&&xu(_s)&&(_s=null),Rl.forEach(fg),Pl.forEach(fg)}function Da(n,e){n.blockedOn===e&&(n.blockedOn=null,Xd||(Xd=!0,Ri.unstable_scheduleCallback(Ri.unstable_NormalPriority,SS)))}function Ll(n){function e(r){return Da(r,n)}if(0<mc.length){Da(mc[0],n);for(var t=1;t<mc.length;t++){var i=mc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(vs!==null&&Da(vs,n),xs!==null&&Da(xs,n),_s!==null&&Da(_s,n),Rl.forEach(e),Pl.forEach(e),t=0;t<cs.length;t++)i=cs[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<cs.length&&(t=cs[0],t.blockedOn===null);)Hx(t),t.blockedOn===null&&cs.shift()}var ta=Kr.ReactCurrentBatchConfig,Vu=!0;function wS(n,e,t,i){var r=Nt,s=ta.transition;ta.transition=null;try{Nt=1,D0(n,e,t,i)}finally{Nt=r,ta.transition=s}}function ES(n,e,t,i){var r=Nt,s=ta.transition;ta.transition=null;try{Nt=4,D0(n,e,t,i)}finally{Nt=r,ta.transition=s}}function D0(n,e,t,i){if(Vu){var r=Yd(n,e,t,i);if(r===null)mf(n,e,i,Wu,t),hg(n,i);else if(MS(r,n,e,t,i))i.stopPropagation();else if(hg(n,i),e&4&&-1<yS.indexOf(n)){for(;r!==null;){var s=ic(r);if(s!==null&&zx(s),s=Yd(n,e,t,i),s===null&&mf(n,e,i,Wu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else mf(n,e,i,null,t)}}var Wu=null;function Yd(n,e,t,i){if(Wu=null,n=P0(i),n=Xs(n),n!==null)if(e=ho(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Px(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Wu=n,null}function Vx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hS()){case L0:return 1;case Dx:return 4;case Gu:case fS:return 16;case Ux:return 536870912;default:return 16}default:return 16}}var fs=null,U0=null,_u=null;function Wx(){if(_u)return _u;var n,e=U0,t=e.length,i,r="value"in fs?fs.value:fs.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return _u=r.slice(n,1<i?1-i:void 0)}function yu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function gc(){return!0}function dg(){return!1}function Li(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?gc:dg,this.isPropagationStopped=dg,this}return nn(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=gc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=gc)},persist:function(){},isPersistent:gc}),e}var Sa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},F0=Li(Sa),nc=nn({},Sa,{view:0,detail:0}),TS=Li(nc),of,af,Ua,Rh=nn({},nc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:O0,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ua&&(Ua&&n.type==="mousemove"?(of=n.screenX-Ua.screenX,af=n.screenY-Ua.screenY):af=of=0,Ua=n),of)},movementY:function(n){return"movementY"in n?n.movementY:af}}),pg=Li(Rh),AS=nn({},Rh,{dataTransfer:0}),bS=Li(AS),CS=nn({},nc,{relatedTarget:0}),lf=Li(CS),RS=nn({},Sa,{animationName:0,elapsedTime:0,pseudoElement:0}),PS=Li(RS),LS=nn({},Sa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),IS=Li(LS),NS=nn({},Sa,{data:0}),mg=Li(NS),DS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},US={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},FS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=FS[n])?!!e[n]:!1}function O0(){return OS}var zS=nn({},nc,{key:function(n){if(n.key){var e=DS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=yu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?US[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:O0,charCode:function(n){return n.type==="keypress"?yu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?yu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),kS=Li(zS),BS=nn({},Rh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gg=Li(BS),GS=nn({},nc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:O0}),HS=Li(GS),VS=nn({},Sa,{propertyName:0,elapsedTime:0,pseudoElement:0}),WS=Li(VS),XS=nn({},Rh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),YS=Li(XS),qS=[9,13,27,32],z0=Vr&&"CompositionEvent"in window,dl=null;Vr&&"documentMode"in document&&(dl=document.documentMode);var $S=Vr&&"TextEvent"in window&&!dl,Xx=Vr&&(!z0||dl&&8<dl&&11>=dl),vg=" ",xg=!1;function Yx(n,e){switch(n){case"keyup":return qS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var zo=!1;function ZS(n,e){switch(n){case"compositionend":return qx(e);case"keypress":return e.which!==32?null:(xg=!0,vg);case"textInput":return n=e.data,n===vg&&xg?null:n;default:return null}}function KS(n,e){if(zo)return n==="compositionend"||!z0&&Yx(n,e)?(n=Wx(),_u=U0=fs=null,zo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Xx&&e.locale!=="ko"?null:e.data;default:return null}}var JS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _g(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!JS[n.type]:e==="textarea"}function $x(n,e,t,i){Tx(i),e=Xu(e,"onChange"),0<e.length&&(t=new F0("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var pl=null,Il=null;function QS(n){s_(n,0)}function Ph(n){var e=Go(n);if(xx(e))return n}function jS(n,e){if(n==="change")return e}var Zx=!1;if(Vr){var cf;if(Vr){var uf="oninput"in document;if(!uf){var yg=document.createElement("div");yg.setAttribute("oninput","return;"),uf=typeof yg.oninput=="function"}cf=uf}else cf=!1;Zx=cf&&(!document.documentMode||9<document.documentMode)}function Mg(){pl&&(pl.detachEvent("onpropertychange",Kx),Il=pl=null)}function Kx(n){if(n.propertyName==="value"&&Ph(Il)){var e=[];$x(e,Il,n,P0(n)),Rx(QS,e)}}function ew(n,e,t){n==="focusin"?(Mg(),pl=e,Il=t,pl.attachEvent("onpropertychange",Kx)):n==="focusout"&&Mg()}function tw(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ph(Il)}function nw(n,e){if(n==="click")return Ph(e)}function iw(n,e){if(n==="input"||n==="change")return Ph(e)}function rw(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var rr=typeof Object.is=="function"?Object.is:rw;function Nl(n,e){if(rr(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Cd.call(e,r)||!rr(n[r],e[r]))return!1}return!0}function Sg(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function wg(n,e){var t=Sg(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Sg(t)}}function Jx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Jx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Qx(){for(var n=window,e=zu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=zu(n.document)}return e}function k0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function sw(n){var e=Qx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Jx(t.ownerDocument.documentElement,t)){if(i!==null&&k0(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=wg(t,s);var o=wg(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ow=Vr&&"documentMode"in document&&11>=document.documentMode,ko=null,qd=null,ml=null,$d=!1;function Eg(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;$d||ko==null||ko!==zu(i)||(i=ko,"selectionStart"in i&&k0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ml&&Nl(ml,i)||(ml=i,i=Xu(qd,"onSelect"),0<i.length&&(e=new F0("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ko)))}function vc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Bo={animationend:vc("Animation","AnimationEnd"),animationiteration:vc("Animation","AnimationIteration"),animationstart:vc("Animation","AnimationStart"),transitionend:vc("Transition","TransitionEnd")},hf={},jx={};Vr&&(jx=document.createElement("div").style,"AnimationEvent"in window||(delete Bo.animationend.animation,delete Bo.animationiteration.animation,delete Bo.animationstart.animation),"TransitionEvent"in window||delete Bo.transitionend.transition);function Lh(n){if(hf[n])return hf[n];if(!Bo[n])return n;var e=Bo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in jx)return hf[n]=e[t];return n}var e_=Lh("animationend"),t_=Lh("animationiteration"),n_=Lh("animationstart"),i_=Lh("transitionend"),r_=new Map,Tg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Cs(n,e){r_.set(n,e),uo(e,[n])}for(var ff=0;ff<Tg.length;ff++){var df=Tg[ff],aw=df.toLowerCase(),lw=df[0].toUpperCase()+df.slice(1);Cs(aw,"on"+lw)}Cs(e_,"onAnimationEnd");Cs(t_,"onAnimationIteration");Cs(n_,"onAnimationStart");Cs("dblclick","onDoubleClick");Cs("focusin","onFocus");Cs("focusout","onBlur");Cs(i_,"onTransitionEnd");oa("onMouseEnter",["mouseout","mouseover"]);oa("onMouseLeave",["mouseout","mouseover"]);oa("onPointerEnter",["pointerout","pointerover"]);oa("onPointerLeave",["pointerout","pointerover"]);uo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));uo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));uo("onBeforeInput",["compositionend","keypress","textInput","paste"]);uo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cw=new Set("cancel close invalid load scroll toggle".split(" ").concat(sl));function Ag(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,aS(i,e,void 0,n),n.currentTarget=null}function s_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Ag(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Ag(r,a,c),s=l}}}if(Bu)throw n=Vd,Bu=!1,Vd=null,n}function Wt(n,e){var t=e[jd];t===void 0&&(t=e[jd]=new Set);var i=n+"__bubble";t.has(i)||(o_(e,n,2,!1),t.add(i))}function pf(n,e,t){var i=0;e&&(i|=4),o_(t,n,i,e)}var xc="_reactListening"+Math.random().toString(36).slice(2);function Dl(n){if(!n[xc]){n[xc]=!0,dx.forEach(function(t){t!=="selectionchange"&&(cw.has(t)||pf(t,!1,n),pf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[xc]||(e[xc]=!0,pf("selectionchange",!1,e))}}function o_(n,e,t,i){switch(Vx(e)){case 1:var r=wS;break;case 4:r=ES;break;default:r=D0}t=r.bind(null,e,t,n),r=void 0,!Hd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function mf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Xs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Rx(function(){var c=s,h=P0(t),f=[];e:{var u=r_.get(n);if(u!==void 0){var p=F0,m=n;switch(n){case"keypress":if(yu(t)===0)break e;case"keydown":case"keyup":p=kS;break;case"focusin":m="focus",p=lf;break;case"focusout":m="blur",p=lf;break;case"beforeblur":case"afterblur":p=lf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=pg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=bS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=HS;break;case e_:case t_:case n_:p=PS;break;case i_:p=WS;break;case"scroll":p=TS;break;case"wheel":p=YS;break;case"copy":case"cut":case"paste":p=IS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=gg}var _=(e&4)!==0,v=!_&&n==="scroll",d=_?u!==null?u+"Capture":null:u;_=[];for(var g=c,y;g!==null;){y=g;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,d!==null&&(M=Cl(g,d),M!=null&&_.push(Ul(g,M,y)))),v)break;g=g.return}0<_.length&&(u=new p(u,m,null,t,h),f.push({event:u,listeners:_}))}}if(!(e&7)){e:{if(u=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",u&&t!==Bd&&(m=t.relatedTarget||t.fromElement)&&(Xs(m)||m[Wr]))break e;if((p||u)&&(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=c,m=m?Xs(m):null,m!==null&&(v=ho(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(_=pg,M="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(_=gg,M="onPointerLeave",d="onPointerEnter",g="pointer"),v=p==null?u:Go(p),y=m==null?u:Go(m),u=new _(M,g+"leave",p,t,h),u.target=v,u.relatedTarget=y,M=null,Xs(h)===c&&(_=new _(d,g+"enter",m,t,h),_.target=y,_.relatedTarget=v,M=_),v=M,p&&m)t:{for(_=p,d=m,g=0,y=_;y;y=go(y))g++;for(y=0,M=d;M;M=go(M))y++;for(;0<g-y;)_=go(_),g--;for(;0<y-g;)d=go(d),y--;for(;g--;){if(_===d||d!==null&&_===d.alternate)break t;_=go(_),d=go(d)}_=null}else _=null;p!==null&&bg(f,u,p,_,!1),m!==null&&v!==null&&bg(f,v,m,_,!0)}}e:{if(u=c?Go(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var w=jS;else if(_g(u))if(Zx)w=iw;else{w=tw;var T=ew}else(p=u.nodeName)&&p.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(w=nw);if(w&&(w=w(n,c))){$x(f,w,t,h);break e}T&&T(n,u,c),n==="focusout"&&(T=u._wrapperState)&&T.controlled&&u.type==="number"&&Ud(u,"number",u.value)}switch(T=c?Go(c):window,n){case"focusin":(_g(T)||T.contentEditable==="true")&&(ko=T,qd=c,ml=null);break;case"focusout":ml=qd=ko=null;break;case"mousedown":$d=!0;break;case"contextmenu":case"mouseup":case"dragend":$d=!1,Eg(f,t,h);break;case"selectionchange":if(ow)break;case"keydown":case"keyup":Eg(f,t,h)}var x;if(z0)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else zo?Yx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Xx&&t.locale!=="ko"&&(zo||S!=="onCompositionStart"?S==="onCompositionEnd"&&zo&&(x=Wx()):(fs=h,U0="value"in fs?fs.value:fs.textContent,zo=!0)),T=Xu(c,S),0<T.length&&(S=new mg(S,n,null,t,h),f.push({event:S,listeners:T}),x?S.data=x:(x=qx(t),x!==null&&(S.data=x)))),(x=$S?ZS(n,t):KS(n,t))&&(c=Xu(c,"onBeforeInput"),0<c.length&&(h=new mg("onBeforeInput","beforeinput",null,t,h),f.push({event:h,listeners:c}),h.data=x))}s_(f,e)})}function Ul(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Xu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Cl(n,t),s!=null&&i.unshift(Ul(n,s,r)),s=Cl(n,e),s!=null&&i.push(Ul(n,s,r))),n=n.return}return i}function go(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function bg(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Cl(t,s),l!=null&&o.unshift(Ul(t,l,a))):r||(l=Cl(t,s),l!=null&&o.push(Ul(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var uw=/\r\n?/g,hw=/\u0000|\uFFFD/g;function Cg(n){return(typeof n=="string"?n:""+n).replace(uw,`
`).replace(hw,"")}function _c(n,e,t){if(e=Cg(e),Cg(n)!==e&&t)throw Error(Re(425))}function Yu(){}var Zd=null,Kd=null;function Jd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Qd=typeof setTimeout=="function"?setTimeout:void 0,fw=typeof clearTimeout=="function"?clearTimeout:void 0,Rg=typeof Promise=="function"?Promise:void 0,dw=typeof queueMicrotask=="function"?queueMicrotask:typeof Rg<"u"?function(n){return Rg.resolve(null).then(n).catch(pw)}:Qd;function pw(n){setTimeout(function(){throw n})}function gf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ll(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ll(e)}function ys(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Pg(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var wa=Math.random().toString(36).slice(2),pr="__reactFiber$"+wa,Fl="__reactProps$"+wa,Wr="__reactContainer$"+wa,jd="__reactEvents$"+wa,mw="__reactListeners$"+wa,gw="__reactHandles$"+wa;function Xs(n){var e=n[pr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Wr]||t[pr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Pg(n);n!==null;){if(t=n[pr])return t;n=Pg(n)}return e}n=t,t=n.parentNode}return null}function ic(n){return n=n[pr]||n[Wr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Go(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Re(33))}function Ih(n){return n[Fl]||null}var ep=[],Ho=-1;function Rs(n){return{current:n}}function qt(n){0>Ho||(n.current=ep[Ho],ep[Ho]=null,Ho--)}function Vt(n,e){Ho++,ep[Ho]=n.current,n.current=e}var As={},Wn=Rs(As),ci=Rs(!1),to=As;function aa(n,e){var t=n.type.contextTypes;if(!t)return As;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ui(n){return n=n.childContextTypes,n!=null}function qu(){qt(ci),qt(Wn)}function Lg(n,e,t){if(Wn.current!==As)throw Error(Re(168));Vt(Wn,e),Vt(ci,t)}function a_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Re(108,eS(n)||"Unknown",r));return nn({},t,i)}function $u(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||As,to=Wn.current,Vt(Wn,n),Vt(ci,ci.current),!0}function Ig(n,e,t){var i=n.stateNode;if(!i)throw Error(Re(169));t?(n=a_(n,e,to),i.__reactInternalMemoizedMergedChildContext=n,qt(ci),qt(Wn),Vt(Wn,n)):qt(ci),Vt(ci,t)}var Dr=null,Nh=!1,vf=!1;function l_(n){Dr===null?Dr=[n]:Dr.push(n)}function vw(n){Nh=!0,l_(n)}function Ps(){if(!vf&&Dr!==null){vf=!0;var n=0,e=Nt;try{var t=Dr;for(Nt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Dr=null,Nh=!1}catch(r){throw Dr!==null&&(Dr=Dr.slice(n+1)),Nx(L0,Ps),r}finally{Nt=e,vf=!1}}return null}var Vo=[],Wo=0,Zu=null,Ku=0,Fi=[],Oi=0,no=null,Ur=1,Fr="";function Vs(n,e){Vo[Wo++]=Ku,Vo[Wo++]=Zu,Zu=n,Ku=e}function c_(n,e,t){Fi[Oi++]=Ur,Fi[Oi++]=Fr,Fi[Oi++]=no,no=n;var i=Ur;n=Fr;var r=32-tr(i)-1;i&=~(1<<r),t+=1;var s=32-tr(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ur=1<<32-tr(e)+r|t<<r|i,Fr=s+n}else Ur=1<<s|t<<r|i,Fr=n}function B0(n){n.return!==null&&(Vs(n,1),c_(n,1,0))}function G0(n){for(;n===Zu;)Zu=Vo[--Wo],Vo[Wo]=null,Ku=Vo[--Wo],Vo[Wo]=null;for(;n===no;)no=Fi[--Oi],Fi[Oi]=null,Fr=Fi[--Oi],Fi[Oi]=null,Ur=Fi[--Oi],Fi[Oi]=null}var bi=null,Ti=null,Zt=!1,Qi=null;function u_(n,e){var t=Gi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Ng(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,bi=n,Ti=ys(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,bi=n,Ti=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=no!==null?{id:Ur,overflow:Fr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Gi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,bi=n,Ti=null,!0):!1;default:return!1}}function tp(n){return(n.mode&1)!==0&&(n.flags&128)===0}function np(n){if(Zt){var e=Ti;if(e){var t=e;if(!Ng(n,e)){if(tp(n))throw Error(Re(418));e=ys(t.nextSibling);var i=bi;e&&Ng(n,e)?u_(i,t):(n.flags=n.flags&-4097|2,Zt=!1,bi=n)}}else{if(tp(n))throw Error(Re(418));n.flags=n.flags&-4097|2,Zt=!1,bi=n}}}function Dg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;bi=n}function yc(n){if(n!==bi)return!1;if(!Zt)return Dg(n),Zt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Jd(n.type,n.memoizedProps)),e&&(e=Ti)){if(tp(n))throw h_(),Error(Re(418));for(;e;)u_(n,e),e=ys(e.nextSibling)}if(Dg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Re(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Ti=ys(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Ti=null}}else Ti=bi?ys(n.stateNode.nextSibling):null;return!0}function h_(){for(var n=Ti;n;)n=ys(n.nextSibling)}function la(){Ti=bi=null,Zt=!1}function H0(n){Qi===null?Qi=[n]:Qi.push(n)}var xw=Kr.ReactCurrentBatchConfig;function Fa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Re(309));var i=t.stateNode}if(!i)throw Error(Re(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Re(284));if(!t._owner)throw Error(Re(290,n))}return n}function Mc(n,e){throw n=Object.prototype.toString.call(e),Error(Re(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Ug(n){var e=n._init;return e(n._payload)}function f_(n){function e(d,g){if(n){var y=d.deletions;y===null?(d.deletions=[g],d.flags|=16):y.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=Es(d,g),d.index=0,d.sibling=null,d}function s(d,g,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<g?(d.flags|=2,g):y):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,g,y,M){return g===null||g.tag!==6?(g=Ef(y,d.mode,M),g.return=d,g):(g=r(g,y),g.return=d,g)}function l(d,g,y,M){var w=y.type;return w===Oo?h(d,g,y.props.children,M,y.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===os&&Ug(w)===g.type)?(M=r(g,y.props),M.ref=Fa(d,g,y),M.return=d,M):(M=bu(y.type,y.key,y.props,null,d.mode,M),M.ref=Fa(d,g,y),M.return=d,M)}function c(d,g,y,M){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=Tf(y,d.mode,M),g.return=d,g):(g=r(g,y.children||[]),g.return=d,g)}function h(d,g,y,M,w){return g===null||g.tag!==7?(g=Ks(y,d.mode,M,w),g.return=d,g):(g=r(g,y),g.return=d,g)}function f(d,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Ef(""+g,d.mode,y),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case uc:return y=bu(g.type,g.key,g.props,null,d.mode,y),y.ref=Fa(d,null,g),y.return=d,y;case Fo:return g=Tf(g,d.mode,y),g.return=d,g;case os:var M=g._init;return f(d,M(g._payload),y)}if(il(g)||La(g))return g=Ks(g,d.mode,y,null),g.return=d,g;Mc(d,g)}return null}function u(d,g,y,M){var w=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return w!==null?null:a(d,g,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case uc:return y.key===w?l(d,g,y,M):null;case Fo:return y.key===w?c(d,g,y,M):null;case os:return w=y._init,u(d,g,w(y._payload),M)}if(il(y)||La(y))return w!==null?null:h(d,g,y,M,null);Mc(d,y)}return null}function p(d,g,y,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(y)||null,a(g,d,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case uc:return d=d.get(M.key===null?y:M.key)||null,l(g,d,M,w);case Fo:return d=d.get(M.key===null?y:M.key)||null,c(g,d,M,w);case os:var T=M._init;return p(d,g,y,T(M._payload),w)}if(il(M)||La(M))return d=d.get(y)||null,h(g,d,M,w,null);Mc(g,M)}return null}function m(d,g,y,M){for(var w=null,T=null,x=g,S=g=0,P=null;x!==null&&S<y.length;S++){x.index>S?(P=x,x=null):P=x.sibling;var b=u(d,x,y[S],M);if(b===null){x===null&&(x=P);break}n&&x&&b.alternate===null&&e(d,x),g=s(b,g,S),T===null?w=b:T.sibling=b,T=b,x=P}if(S===y.length)return t(d,x),Zt&&Vs(d,S),w;if(x===null){for(;S<y.length;S++)x=f(d,y[S],M),x!==null&&(g=s(x,g,S),T===null?w=x:T.sibling=x,T=x);return Zt&&Vs(d,S),w}for(x=i(d,x);S<y.length;S++)P=p(x,d,S,y[S],M),P!==null&&(n&&P.alternate!==null&&x.delete(P.key===null?S:P.key),g=s(P,g,S),T===null?w=P:T.sibling=P,T=P);return n&&x.forEach(function(N){return e(d,N)}),Zt&&Vs(d,S),w}function _(d,g,y,M){var w=La(y);if(typeof w!="function")throw Error(Re(150));if(y=w.call(y),y==null)throw Error(Re(151));for(var T=w=null,x=g,S=g=0,P=null,b=y.next();x!==null&&!b.done;S++,b=y.next()){x.index>S?(P=x,x=null):P=x.sibling;var N=u(d,x,b.value,M);if(N===null){x===null&&(x=P);break}n&&x&&N.alternate===null&&e(d,x),g=s(N,g,S),T===null?w=N:T.sibling=N,T=N,x=P}if(b.done)return t(d,x),Zt&&Vs(d,S),w;if(x===null){for(;!b.done;S++,b=y.next())b=f(d,b.value,M),b!==null&&(g=s(b,g,S),T===null?w=b:T.sibling=b,T=b);return Zt&&Vs(d,S),w}for(x=i(d,x);!b.done;S++,b=y.next())b=p(x,d,S,b.value,M),b!==null&&(n&&b.alternate!==null&&x.delete(b.key===null?S:b.key),g=s(b,g,S),T===null?w=b:T.sibling=b,T=b);return n&&x.forEach(function(U){return e(d,U)}),Zt&&Vs(d,S),w}function v(d,g,y,M){if(typeof y=="object"&&y!==null&&y.type===Oo&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case uc:e:{for(var w=y.key,T=g;T!==null;){if(T.key===w){if(w=y.type,w===Oo){if(T.tag===7){t(d,T.sibling),g=r(T,y.props.children),g.return=d,d=g;break e}}else if(T.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===os&&Ug(w)===T.type){t(d,T.sibling),g=r(T,y.props),g.ref=Fa(d,T,y),g.return=d,d=g;break e}t(d,T);break}else e(d,T);T=T.sibling}y.type===Oo?(g=Ks(y.props.children,d.mode,M,y.key),g.return=d,d=g):(M=bu(y.type,y.key,y.props,null,d.mode,M),M.ref=Fa(d,g,y),M.return=d,d=M)}return o(d);case Fo:e:{for(T=y.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){t(d,g.sibling),g=r(g,y.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=Tf(y,d.mode,M),g.return=d,d=g}return o(d);case os:return T=y._init,v(d,g,T(y._payload),M)}if(il(y))return m(d,g,y,M);if(La(y))return _(d,g,y,M);Mc(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,y),g.return=d,d=g):(t(d,g),g=Ef(y,d.mode,M),g.return=d,d=g),o(d)):t(d,g)}return v}var ca=f_(!0),d_=f_(!1),Ju=Rs(null),Qu=null,Xo=null,V0=null;function W0(){V0=Xo=Qu=null}function X0(n){var e=Ju.current;qt(Ju),n._currentValue=e}function ip(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function na(n,e){Qu=n,V0=Xo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(oi=!0),n.firstContext=null)}function Vi(n){var e=n._currentValue;if(V0!==n)if(n={context:n,memoizedValue:e,next:null},Xo===null){if(Qu===null)throw Error(Re(308));Xo=n,Qu.dependencies={lanes:0,firstContext:n}}else Xo=Xo.next=n;return e}var Ys=null;function Y0(n){Ys===null?Ys=[n]:Ys.push(n)}function p_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Y0(e)):(t.next=r.next,r.next=t),e.interleaved=t,Xr(n,i)}function Xr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var as=!1;function q0(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function m_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Br(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Ms(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Ct&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Xr(n,t)}return r=i.interleaved,r===null?(e.next=e,Y0(i)):(e.next=r.next,r.next=e),i.interleaved=e,Xr(n,t)}function Mu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,I0(n,t)}}function Fg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function ju(n,e,t,i){var r=n.updateQueue;as=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var h=n.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,h=c=l=null,a=s;do{var u=a.lane,p=a.eventTime;if((i&u)===u){h!==null&&(h=h.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,_=a;switch(u=e,p=t,_.tag){case 1:if(m=_.payload,typeof m=="function"){f=m.call(p,f,u);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=_.payload,u=typeof m=="function"?m.call(p,f,u):m,u==null)break e;f=nn({},f,u);break e;case 2:as=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else p={eventTime:p,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=p,l=f):h=h.next=p,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ro|=o,n.lanes=o,n.memoizedState=f}}function Og(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Re(191,r));r.call(i)}}}var rc={},xr=Rs(rc),Ol=Rs(rc),zl=Rs(rc);function qs(n){if(n===rc)throw Error(Re(174));return n}function $0(n,e){switch(Vt(zl,e),Vt(Ol,n),Vt(xr,rc),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Od(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Od(e,n)}qt(xr),Vt(xr,e)}function ua(){qt(xr),qt(Ol),qt(zl)}function g_(n){qs(zl.current);var e=qs(xr.current),t=Od(e,n.type);e!==t&&(Vt(Ol,n),Vt(xr,t))}function Z0(n){Ol.current===n&&(qt(xr),qt(Ol))}var Jt=Rs(0);function eh(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xf=[];function K0(){for(var n=0;n<xf.length;n++)xf[n]._workInProgressVersionPrimary=null;xf.length=0}var Su=Kr.ReactCurrentDispatcher,_f=Kr.ReactCurrentBatchConfig,io=0,en=null,vn=null,Tn=null,th=!1,gl=!1,kl=0,_w=0;function zn(){throw Error(Re(321))}function J0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!rr(n[t],e[t]))return!1;return!0}function Q0(n,e,t,i,r,s){if(io=s,en=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Su.current=n===null||n.memoizedState===null?ww:Ew,n=t(i,r),gl){s=0;do{if(gl=!1,kl=0,25<=s)throw Error(Re(301));s+=1,Tn=vn=null,e.updateQueue=null,Su.current=Tw,n=t(i,r)}while(gl)}if(Su.current=nh,e=vn!==null&&vn.next!==null,io=0,Tn=vn=en=null,th=!1,e)throw Error(Re(300));return n}function j0(){var n=kl!==0;return kl=0,n}function ur(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?en.memoizedState=Tn=n:Tn=Tn.next=n,Tn}function Wi(){if(vn===null){var n=en.alternate;n=n!==null?n.memoizedState:null}else n=vn.next;var e=Tn===null?en.memoizedState:Tn.next;if(e!==null)Tn=e,vn=n;else{if(n===null)throw Error(Re(310));vn=n,n={memoizedState:vn.memoizedState,baseState:vn.baseState,baseQueue:vn.baseQueue,queue:vn.queue,next:null},Tn===null?en.memoizedState=Tn=n:Tn=Tn.next=n}return Tn}function Bl(n,e){return typeof e=="function"?e(n):e}function yf(n){var e=Wi(),t=e.queue;if(t===null)throw Error(Re(311));t.lastRenderedReducer=n;var i=vn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var h=c.lane;if((io&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var f={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,en.lanes|=h,ro|=h}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,rr(i,e.memoizedState)||(oi=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,en.lanes|=s,ro|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Mf(n){var e=Wi(),t=e.queue;if(t===null)throw Error(Re(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);rr(s,e.memoizedState)||(oi=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function v_(){}function x_(n,e){var t=en,i=Wi(),r=e(),s=!rr(i.memoizedState,r);if(s&&(i.memoizedState=r,oi=!0),i=i.queue,em(M_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Tn!==null&&Tn.memoizedState.tag&1){if(t.flags|=2048,Gl(9,y_.bind(null,t,i,r,e),void 0,null),An===null)throw Error(Re(349));io&30||__(t,e,r)}return r}function __(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=en.updateQueue,e===null?(e={lastEffect:null,stores:null},en.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function y_(n,e,t,i){e.value=t,e.getSnapshot=i,S_(e)&&w_(n)}function M_(n,e,t){return t(function(){S_(e)&&w_(n)})}function S_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!rr(n,t)}catch{return!0}}function w_(n){var e=Xr(n,1);e!==null&&nr(e,n,1,-1)}function zg(n){var e=ur();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bl,lastRenderedState:n},e.queue=n,n=n.dispatch=Sw.bind(null,en,n),[e.memoizedState,n]}function Gl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=en.updateQueue,e===null?(e={lastEffect:null,stores:null},en.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function E_(){return Wi().memoizedState}function wu(n,e,t,i){var r=ur();en.flags|=n,r.memoizedState=Gl(1|e,t,void 0,i===void 0?null:i)}function Dh(n,e,t,i){var r=Wi();i=i===void 0?null:i;var s=void 0;if(vn!==null){var o=vn.memoizedState;if(s=o.destroy,i!==null&&J0(i,o.deps)){r.memoizedState=Gl(e,t,s,i);return}}en.flags|=n,r.memoizedState=Gl(1|e,t,s,i)}function kg(n,e){return wu(8390656,8,n,e)}function em(n,e){return Dh(2048,8,n,e)}function T_(n,e){return Dh(4,2,n,e)}function A_(n,e){return Dh(4,4,n,e)}function b_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function C_(n,e,t){return t=t!=null?t.concat([n]):null,Dh(4,4,b_.bind(null,e,n),t)}function tm(){}function R_(n,e){var t=Wi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&J0(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function P_(n,e){var t=Wi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&J0(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function L_(n,e,t){return io&21?(rr(t,e)||(t=Fx(),en.lanes|=t,ro|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,oi=!0),n.memoizedState=t)}function yw(n,e){var t=Nt;Nt=t!==0&&4>t?t:4,n(!0);var i=_f.transition;_f.transition={};try{n(!1),e()}finally{Nt=t,_f.transition=i}}function I_(){return Wi().memoizedState}function Mw(n,e,t){var i=ws(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},N_(n))D_(e,t);else if(t=p_(n,e,t,i),t!==null){var r=Qn();nr(t,n,i,r),U_(t,e,i)}}function Sw(n,e,t){var i=ws(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(N_(n))D_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,rr(a,o)){var l=e.interleaved;l===null?(r.next=r,Y0(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=p_(n,e,r,i),t!==null&&(r=Qn(),nr(t,n,i,r),U_(t,e,i))}}function N_(n){var e=n.alternate;return n===en||e!==null&&e===en}function D_(n,e){gl=th=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function U_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,I0(n,t)}}var nh={readContext:Vi,useCallback:zn,useContext:zn,useEffect:zn,useImperativeHandle:zn,useInsertionEffect:zn,useLayoutEffect:zn,useMemo:zn,useReducer:zn,useRef:zn,useState:zn,useDebugValue:zn,useDeferredValue:zn,useTransition:zn,useMutableSource:zn,useSyncExternalStore:zn,useId:zn,unstable_isNewReconciler:!1},ww={readContext:Vi,useCallback:function(n,e){return ur().memoizedState=[n,e===void 0?null:e],n},useContext:Vi,useEffect:kg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,wu(4194308,4,b_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return wu(4194308,4,n,e)},useInsertionEffect:function(n,e){return wu(4,2,n,e)},useMemo:function(n,e){var t=ur();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ur();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=Mw.bind(null,en,n),[i.memoizedState,n]},useRef:function(n){var e=ur();return n={current:n},e.memoizedState=n},useState:zg,useDebugValue:tm,useDeferredValue:function(n){return ur().memoizedState=n},useTransition:function(){var n=zg(!1),e=n[0];return n=yw.bind(null,n[1]),ur().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=en,r=ur();if(Zt){if(t===void 0)throw Error(Re(407));t=t()}else{if(t=e(),An===null)throw Error(Re(349));io&30||__(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,kg(M_.bind(null,i,s,n),[n]),i.flags|=2048,Gl(9,y_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=ur(),e=An.identifierPrefix;if(Zt){var t=Fr,i=Ur;t=(i&~(1<<32-tr(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=kl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=_w++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},Ew={readContext:Vi,useCallback:R_,useContext:Vi,useEffect:em,useImperativeHandle:C_,useInsertionEffect:T_,useLayoutEffect:A_,useMemo:P_,useReducer:yf,useRef:E_,useState:function(){return yf(Bl)},useDebugValue:tm,useDeferredValue:function(n){var e=Wi();return L_(e,vn.memoizedState,n)},useTransition:function(){var n=yf(Bl)[0],e=Wi().memoizedState;return[n,e]},useMutableSource:v_,useSyncExternalStore:x_,useId:I_,unstable_isNewReconciler:!1},Tw={readContext:Vi,useCallback:R_,useContext:Vi,useEffect:em,useImperativeHandle:C_,useInsertionEffect:T_,useLayoutEffect:A_,useMemo:P_,useReducer:Mf,useRef:E_,useState:function(){return Mf(Bl)},useDebugValue:tm,useDeferredValue:function(n){var e=Wi();return vn===null?e.memoizedState=n:L_(e,vn.memoizedState,n)},useTransition:function(){var n=Mf(Bl)[0],e=Wi().memoizedState;return[n,e]},useMutableSource:v_,useSyncExternalStore:x_,useId:I_,unstable_isNewReconciler:!1};function Ki(n,e){if(n&&n.defaultProps){e=nn({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function rp(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:nn({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Uh={isMounted:function(n){return(n=n._reactInternals)?ho(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Qn(),r=ws(n),s=Br(i,r);s.payload=e,t!=null&&(s.callback=t),e=Ms(n,s,r),e!==null&&(nr(e,n,r,i),Mu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Qn(),r=ws(n),s=Br(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Ms(n,s,r),e!==null&&(nr(e,n,r,i),Mu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Qn(),i=ws(n),r=Br(t,i);r.tag=2,e!=null&&(r.callback=e),e=Ms(n,r,i),e!==null&&(nr(e,n,i,t),Mu(e,n,i))}};function Bg(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Nl(t,i)||!Nl(r,s):!0}function F_(n,e,t){var i=!1,r=As,s=e.contextType;return typeof s=="object"&&s!==null?s=Vi(s):(r=ui(e)?to:Wn.current,i=e.contextTypes,s=(i=i!=null)?aa(n,r):As),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Uh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Gg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Uh.enqueueReplaceState(e,e.state,null)}function sp(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},q0(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Vi(s):(s=ui(e)?to:Wn.current,r.context=aa(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(rp(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Uh.enqueueReplaceState(r,r.state,null),ju(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function ha(n,e){try{var t="",i=e;do t+=jM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Sf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function op(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Aw=typeof WeakMap=="function"?WeakMap:Map;function O_(n,e,t){t=Br(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){rh||(rh=!0,gp=i),op(n,e)},t}function z_(n,e,t){t=Br(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){op(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){op(n,e),typeof i!="function"&&(Ss===null?Ss=new Set([this]):Ss.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Hg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new Aw;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=Bw.bind(null,n,e,t),e.then(n,n))}function Vg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Wg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Br(-1,1),e.tag=2,Ms(t,e,1))),t.lanes|=1),n)}var bw=Kr.ReactCurrentOwner,oi=!1;function Kn(n,e,t,i){e.child=n===null?d_(e,null,t,i):ca(e,n.child,t,i)}function Xg(n,e,t,i,r){t=t.render;var s=e.ref;return na(e,r),i=Q0(n,e,t,i,s,r),t=j0(),n!==null&&!oi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Yr(n,e,r)):(Zt&&t&&B0(e),e.flags|=1,Kn(n,e,i,r),e.child)}function Yg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!cm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,k_(n,e,s,i,r)):(n=bu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Nl,t(o,i)&&n.ref===e.ref)return Yr(n,e,r)}return e.flags|=1,n=Es(s,i),n.ref=e.ref,n.return=e,e.child=n}function k_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Nl(s,i)&&n.ref===e.ref)if(oi=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(oi=!0);else return e.lanes=n.lanes,Yr(n,e,r)}return ap(n,e,t,i,r)}function B_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Vt(qo,yi),yi|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Vt(qo,yi),yi|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Vt(qo,yi),yi|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Vt(qo,yi),yi|=i;return Kn(n,e,r,t),e.child}function G_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ap(n,e,t,i,r){var s=ui(t)?to:Wn.current;return s=aa(e,s),na(e,r),t=Q0(n,e,t,i,s,r),i=j0(),n!==null&&!oi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Yr(n,e,r)):(Zt&&i&&B0(e),e.flags|=1,Kn(n,e,t,r),e.child)}function qg(n,e,t,i,r){if(ui(t)){var s=!0;$u(e)}else s=!1;if(na(e,r),e.stateNode===null)Eu(n,e),F_(e,t,i),sp(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Vi(c):(c=ui(t)?to:Wn.current,c=aa(e,c));var h=t.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Gg(e,o,i,c),as=!1;var u=e.memoizedState;o.state=u,ju(e,i,o,r),l=e.memoizedState,a!==i||u!==l||ci.current||as?(typeof h=="function"&&(rp(e,t,h,i),l=e.memoizedState),(a=as||Bg(e,t,a,i,u,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,m_(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ki(e.type,a),o.props=c,f=e.pendingProps,u=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Vi(l):(l=ui(t)?to:Wn.current,l=aa(e,l));var p=t.getDerivedStateFromProps;(h=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||u!==l)&&Gg(e,o,i,l),as=!1,u=e.memoizedState,o.state=u,ju(e,i,o,r);var m=e.memoizedState;a!==f||u!==m||ci.current||as?(typeof p=="function"&&(rp(e,t,p,i),m=e.memoizedState),(c=as||Bg(e,t,c,i,u,m,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=1024),i=!1)}return lp(n,e,t,i,s,r)}function lp(n,e,t,i,r,s){G_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Ig(e,t,!1),Yr(n,e,s);i=e.stateNode,bw.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=ca(e,n.child,null,s),e.child=ca(e,null,a,s)):Kn(n,e,a,s),e.memoizedState=i.state,r&&Ig(e,t,!0),e.child}function H_(n){var e=n.stateNode;e.pendingContext?Lg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Lg(n,e.context,!1),$0(n,e.containerInfo)}function $g(n,e,t,i,r){return la(),H0(r),e.flags|=256,Kn(n,e,t,i),e.child}var cp={dehydrated:null,treeContext:null,retryLane:0};function up(n){return{baseLanes:n,cachePool:null,transitions:null}}function V_(n,e,t){var i=e.pendingProps,r=Jt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Vt(Jt,r&1),n===null)return np(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=zh(o,i,0,null),n=Ks(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=up(t),e.memoizedState=cp,n):nm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Cw(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Es(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Es(a,s):(s=Ks(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?up(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=cp,i}return s=n.child,n=s.sibling,i=Es(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function nm(n,e){return e=zh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Sc(n,e,t,i){return i!==null&&H0(i),ca(e,n.child,null,t),n=nm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Cw(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Sf(Error(Re(422))),Sc(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=zh({mode:"visible",children:i.children},r,0,null),s=Ks(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ca(e,n.child,null,o),e.child.memoizedState=up(o),e.memoizedState=cp,s);if(!(e.mode&1))return Sc(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Re(419)),i=Sf(s,i,void 0),Sc(n,e,o,i)}if(a=(o&n.childLanes)!==0,oi||a){if(i=An,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Xr(n,r),nr(i,n,r,-1))}return lm(),i=Sf(Error(Re(421))),Sc(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=Gw.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Ti=ys(r.nextSibling),bi=e,Zt=!0,Qi=null,n!==null&&(Fi[Oi++]=Ur,Fi[Oi++]=Fr,Fi[Oi++]=no,Ur=n.id,Fr=n.overflow,no=e),e=nm(e,i.children),e.flags|=4096,e)}function Zg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),ip(n.return,e,t)}function wf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function W_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Kn(n,e,i.children,t),i=Jt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Zg(n,t,e);else if(n.tag===19)Zg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Vt(Jt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&eh(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),wf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&eh(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}wf(e,!0,t,null,s);break;case"together":wf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Eu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Yr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ro|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Re(153));if(e.child!==null){for(n=e.child,t=Es(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Es(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Rw(n,e,t){switch(e.tag){case 3:H_(e),la();break;case 5:g_(e);break;case 1:ui(e.type)&&$u(e);break;case 4:$0(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Vt(Ju,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Vt(Jt,Jt.current&1),e.flags|=128,null):t&e.child.childLanes?V_(n,e,t):(Vt(Jt,Jt.current&1),n=Yr(n,e,t),n!==null?n.sibling:null);Vt(Jt,Jt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return W_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Vt(Jt,Jt.current),i)break;return null;case 22:case 23:return e.lanes=0,B_(n,e,t)}return Yr(n,e,t)}var X_,hp,Y_,q_;X_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};hp=function(){};Y_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,qs(xr.current);var s=null;switch(t){case"input":r=Nd(n,r),i=Nd(n,i),s=[];break;case"select":r=nn({},r,{value:void 0}),i=nn({},i,{value:void 0}),s=[];break;case"textarea":r=Fd(n,r),i=Fd(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Yu)}zd(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Al.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Al.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Wt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};q_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Oa(n,e){if(!Zt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function kn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function Pw(n,e,t){var i=e.pendingProps;switch(G0(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kn(e),null;case 1:return ui(e.type)&&qu(),kn(e),null;case 3:return i=e.stateNode,ua(),qt(ci),qt(Wn),K0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(yc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Qi!==null&&(_p(Qi),Qi=null))),hp(n,e),kn(e),null;case 5:Z0(e);var r=qs(zl.current);if(t=e.type,n!==null&&e.stateNode!=null)Y_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Re(166));return kn(e),null}if(n=qs(xr.current),yc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[pr]=e,i[Fl]=s,n=(e.mode&1)!==0,t){case"dialog":Wt("cancel",i),Wt("close",i);break;case"iframe":case"object":case"embed":Wt("load",i);break;case"video":case"audio":for(r=0;r<sl.length;r++)Wt(sl[r],i);break;case"source":Wt("error",i);break;case"img":case"image":case"link":Wt("error",i),Wt("load",i);break;case"details":Wt("toggle",i);break;case"input":rg(i,s),Wt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Wt("invalid",i);break;case"textarea":og(i,s),Wt("invalid",i)}zd(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&_c(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&_c(i.textContent,a,n),r=["children",""+a]):Al.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Wt("scroll",i)}switch(t){case"input":hc(i),sg(i,s,!0);break;case"textarea":hc(i),ag(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Yu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Mx(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[pr]=e,n[Fl]=i,X_(n,e,!1,!1),e.stateNode=n;e:{switch(o=kd(t,i),t){case"dialog":Wt("cancel",n),Wt("close",n),r=i;break;case"iframe":case"object":case"embed":Wt("load",n),r=i;break;case"video":case"audio":for(r=0;r<sl.length;r++)Wt(sl[r],n);r=i;break;case"source":Wt("error",n),r=i;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),r=i;break;case"details":Wt("toggle",n),r=i;break;case"input":rg(n,i),r=Nd(n,i),Wt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=nn({},i,{value:void 0}),Wt("invalid",n);break;case"textarea":og(n,i),r=Fd(n,i),Wt("invalid",n);break;default:r=i}zd(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Ex(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Sx(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&bl(n,l):typeof l=="number"&&bl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Al.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Wt("scroll",n):l!=null&&A0(n,s,l,o))}switch(t){case"input":hc(n),sg(n,i,!1);break;case"textarea":hc(n),ag(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Ts(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Qo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Qo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Yu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return kn(e),null;case 6:if(n&&e.stateNode!=null)q_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Re(166));if(t=qs(zl.current),qs(xr.current),yc(e)){if(i=e.stateNode,t=e.memoizedProps,i[pr]=e,(s=i.nodeValue!==t)&&(n=bi,n!==null))switch(n.tag){case 3:_c(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&_c(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[pr]=e,e.stateNode=i}return kn(e),null;case 13:if(qt(Jt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Zt&&Ti!==null&&e.mode&1&&!(e.flags&128))h_(),la(),e.flags|=98560,s=!1;else if(s=yc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Re(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Re(317));s[pr]=e}else la(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;kn(e),s=!1}else Qi!==null&&(_p(Qi),Qi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Jt.current&1?_n===0&&(_n=3):lm())),e.updateQueue!==null&&(e.flags|=4),kn(e),null);case 4:return ua(),hp(n,e),n===null&&Dl(e.stateNode.containerInfo),kn(e),null;case 10:return X0(e.type._context),kn(e),null;case 17:return ui(e.type)&&qu(),kn(e),null;case 19:if(qt(Jt),s=e.memoizedState,s===null)return kn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Oa(s,!1);else{if(_n!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=eh(n),o!==null){for(e.flags|=128,Oa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Vt(Jt,Jt.current&1|2),e.child}n=n.sibling}s.tail!==null&&an()>fa&&(e.flags|=128,i=!0,Oa(s,!1),e.lanes=4194304)}else{if(!i)if(n=eh(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Oa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Zt)return kn(e),null}else 2*an()-s.renderingStartTime>fa&&t!==1073741824&&(e.flags|=128,i=!0,Oa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=an(),e.sibling=null,t=Jt.current,Vt(Jt,i?t&1|2:t&1),e):(kn(e),null);case 22:case 23:return am(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?yi&1073741824&&(kn(e),e.subtreeFlags&6&&(e.flags|=8192)):kn(e),null;case 24:return null;case 25:return null}throw Error(Re(156,e.tag))}function Lw(n,e){switch(G0(e),e.tag){case 1:return ui(e.type)&&qu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ua(),qt(ci),qt(Wn),K0(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Z0(e),null;case 13:if(qt(Jt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Re(340));la()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return qt(Jt),null;case 4:return ua(),null;case 10:return X0(e.type._context),null;case 22:case 23:return am(),null;case 24:return null;default:return null}}var wc=!1,Hn=!1,Iw=typeof WeakSet=="function"?WeakSet:Set,$e=null;function Yo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){rn(n,e,i)}else t.current=null}function fp(n,e,t){try{t()}catch(i){rn(n,e,i)}}var Kg=!1;function Nw(n,e){if(Zd=Vu,n=Qx(),k0(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,h=0,f=n,u=null;t:for(;;){for(var p;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)u=f,f=p;for(;;){if(f===n)break t;if(u===t&&++c===r&&(a=o),u===s&&++h===i&&(l=o),(p=f.nextSibling)!==null)break;f=u,u=f.parentNode}f=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Kd={focusedElem:n,selectionRange:t},Vu=!1,$e=e;$e!==null;)if(e=$e,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,$e=n;else for(;$e!==null;){e=$e;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var _=m.memoizedProps,v=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?_:Ki(e.type,_),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Re(163))}}catch(M){rn(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,$e=n;break}$e=e.return}return m=Kg,Kg=!1,m}function vl(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&fp(e,t,s)}r=r.next}while(r!==i)}}function Fh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function dp(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function $_(n){var e=n.alternate;e!==null&&(n.alternate=null,$_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[pr],delete e[Fl],delete e[jd],delete e[mw],delete e[gw])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Z_(n){return n.tag===5||n.tag===3||n.tag===4}function Jg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Z_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function pp(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Yu));else if(i!==4&&(n=n.child,n!==null))for(pp(n,e,t),n=n.sibling;n!==null;)pp(n,e,t),n=n.sibling}function mp(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(mp(n,e,t),n=n.sibling;n!==null;)mp(n,e,t),n=n.sibling}var Rn=null,Ji=!1;function Qr(n,e,t){for(t=t.child;t!==null;)K_(n,e,t),t=t.sibling}function K_(n,e,t){if(vr&&typeof vr.onCommitFiberUnmount=="function")try{vr.onCommitFiberUnmount(Ch,t)}catch{}switch(t.tag){case 5:Hn||Yo(t,e);case 6:var i=Rn,r=Ji;Rn=null,Qr(n,e,t),Rn=i,Ji=r,Rn!==null&&(Ji?(n=Rn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Rn.removeChild(t.stateNode));break;case 18:Rn!==null&&(Ji?(n=Rn,t=t.stateNode,n.nodeType===8?gf(n.parentNode,t):n.nodeType===1&&gf(n,t),Ll(n)):gf(Rn,t.stateNode));break;case 4:i=Rn,r=Ji,Rn=t.stateNode.containerInfo,Ji=!0,Qr(n,e,t),Rn=i,Ji=r;break;case 0:case 11:case 14:case 15:if(!Hn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&fp(t,e,o),r=r.next}while(r!==i)}Qr(n,e,t);break;case 1:if(!Hn&&(Yo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){rn(t,e,a)}Qr(n,e,t);break;case 21:Qr(n,e,t);break;case 22:t.mode&1?(Hn=(i=Hn)||t.memoizedState!==null,Qr(n,e,t),Hn=i):Qr(n,e,t);break;default:Qr(n,e,t)}}function Qg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Iw),e.forEach(function(i){var r=Hw.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Yi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Rn=a.stateNode,Ji=!1;break e;case 3:Rn=a.stateNode.containerInfo,Ji=!0;break e;case 4:Rn=a.stateNode.containerInfo,Ji=!0;break e}a=a.return}if(Rn===null)throw Error(Re(160));K_(s,o,r),Rn=null,Ji=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){rn(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)J_(e,n),e=e.sibling}function J_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Yi(e,n),or(n),i&4){try{vl(3,n,n.return),Fh(3,n)}catch(_){rn(n,n.return,_)}try{vl(5,n,n.return)}catch(_){rn(n,n.return,_)}}break;case 1:Yi(e,n),or(n),i&512&&t!==null&&Yo(t,t.return);break;case 5:if(Yi(e,n),or(n),i&512&&t!==null&&Yo(t,t.return),n.flags&32){var r=n.stateNode;try{bl(r,"")}catch(_){rn(n,n.return,_)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&_x(r,s),kd(a,o);var c=kd(a,s);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?Ex(r,f):h==="dangerouslySetInnerHTML"?Sx(r,f):h==="children"?bl(r,f):A0(r,h,f,c)}switch(a){case"input":Dd(r,s);break;case"textarea":yx(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Qo(r,!!s.multiple,p,!1):u!==!!s.multiple&&(s.defaultValue!=null?Qo(r,!!s.multiple,s.defaultValue,!0):Qo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Fl]=s}catch(_){rn(n,n.return,_)}}break;case 6:if(Yi(e,n),or(n),i&4){if(n.stateNode===null)throw Error(Re(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(_){rn(n,n.return,_)}}break;case 3:if(Yi(e,n),or(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ll(e.containerInfo)}catch(_){rn(n,n.return,_)}break;case 4:Yi(e,n),or(n);break;case 13:Yi(e,n),or(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(sm=an())),i&4&&Qg(n);break;case 22:if(h=t!==null&&t.memoizedState!==null,n.mode&1?(Hn=(c=Hn)||h,Yi(e,n),Hn=c):Yi(e,n),or(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!h&&n.mode&1)for($e=n,h=n.child;h!==null;){for(f=$e=h;$e!==null;){switch(u=$e,p=u.child,u.tag){case 0:case 11:case 14:case 15:vl(4,u,u.return);break;case 1:Yo(u,u.return);var m=u.stateNode;if(typeof m.componentWillUnmount=="function"){i=u,t=u.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(_){rn(i,t,_)}}break;case 5:Yo(u,u.return);break;case 22:if(u.memoizedState!==null){ev(f);continue}}p!==null?(p.return=u,$e=p):ev(f)}h=h.sibling}e:for(h=null,f=n;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=wx("display",o))}catch(_){rn(n,n.return,_)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(_){rn(n,n.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Yi(e,n),or(n),i&4&&Qg(n);break;case 21:break;default:Yi(e,n),or(n)}}function or(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Z_(t)){var i=t;break e}t=t.return}throw Error(Re(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(bl(r,""),i.flags&=-33);var s=Jg(n);mp(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Jg(n);pp(n,a,o);break;default:throw Error(Re(161))}}catch(l){rn(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Dw(n,e,t){$e=n,Q_(n)}function Q_(n,e,t){for(var i=(n.mode&1)!==0;$e!==null;){var r=$e,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||wc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Hn;a=wc;var c=Hn;if(wc=o,(Hn=l)&&!c)for($e=r;$e!==null;)o=$e,l=o.child,o.tag===22&&o.memoizedState!==null?tv(r):l!==null?(l.return=o,$e=l):tv(r);for(;s!==null;)$e=s,Q_(s),s=s.sibling;$e=r,wc=a,Hn=c}jg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,$e=s):jg(n)}}function jg(n){for(;$e!==null;){var e=$e;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Hn||Fh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Hn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ki(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Og(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Og(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Ll(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Re(163))}Hn||e.flags&512&&dp(e)}catch(u){rn(e,e.return,u)}}if(e===n){$e=null;break}if(t=e.sibling,t!==null){t.return=e.return,$e=t;break}$e=e.return}}function ev(n){for(;$e!==null;){var e=$e;if(e===n){$e=null;break}var t=e.sibling;if(t!==null){t.return=e.return,$e=t;break}$e=e.return}}function tv(n){for(;$e!==null;){var e=$e;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Fh(4,e)}catch(l){rn(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){rn(e,r,l)}}var s=e.return;try{dp(e)}catch(l){rn(e,s,l)}break;case 5:var o=e.return;try{dp(e)}catch(l){rn(e,o,l)}}}catch(l){rn(e,e.return,l)}if(e===n){$e=null;break}var a=e.sibling;if(a!==null){a.return=e.return,$e=a;break}$e=e.return}}var Uw=Math.ceil,ih=Kr.ReactCurrentDispatcher,im=Kr.ReactCurrentOwner,Hi=Kr.ReactCurrentBatchConfig,Ct=0,An=null,fn=null,Ln=0,yi=0,qo=Rs(0),_n=0,Hl=null,ro=0,Oh=0,rm=0,xl=null,si=null,sm=0,fa=1/0,Pr=null,rh=!1,gp=null,Ss=null,Ec=!1,ds=null,sh=0,_l=0,vp=null,Tu=-1,Au=0;function Qn(){return Ct&6?an():Tu!==-1?Tu:Tu=an()}function ws(n){return n.mode&1?Ct&2&&Ln!==0?Ln&-Ln:xw.transition!==null?(Au===0&&(Au=Fx()),Au):(n=Nt,n!==0||(n=window.event,n=n===void 0?16:Vx(n.type)),n):1}function nr(n,e,t,i){if(50<_l)throw _l=0,vp=null,Error(Re(185));tc(n,t,i),(!(Ct&2)||n!==An)&&(n===An&&(!(Ct&2)&&(Oh|=t),_n===4&&us(n,Ln)),hi(n,i),t===1&&Ct===0&&!(e.mode&1)&&(fa=an()+500,Nh&&Ps()))}function hi(n,e){var t=n.callbackNode;xS(n,e);var i=Hu(n,n===An?Ln:0);if(i===0)t!==null&&ug(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&ug(t),e===1)n.tag===0?vw(nv.bind(null,n)):l_(nv.bind(null,n)),dw(function(){!(Ct&6)&&Ps()}),t=null;else{switch(Ox(i)){case 1:t=L0;break;case 4:t=Dx;break;case 16:t=Gu;break;case 536870912:t=Ux;break;default:t=Gu}t=oy(t,j_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function j_(n,e){if(Tu=-1,Au=0,Ct&6)throw Error(Re(327));var t=n.callbackNode;if(ia()&&n.callbackNode!==t)return null;var i=Hu(n,n===An?Ln:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=oh(n,i);else{e=i;var r=Ct;Ct|=2;var s=ty();(An!==n||Ln!==e)&&(Pr=null,fa=an()+500,Zs(n,e));do try{zw();break}catch(a){ey(n,a)}while(!0);W0(),ih.current=s,Ct=r,fn!==null?e=0:(An=null,Ln=0,e=_n)}if(e!==0){if(e===2&&(r=Wd(n),r!==0&&(i=r,e=xp(n,r))),e===1)throw t=Hl,Zs(n,0),us(n,i),hi(n,an()),t;if(e===6)us(n,i);else{if(r=n.current.alternate,!(i&30)&&!Fw(r)&&(e=oh(n,i),e===2&&(s=Wd(n),s!==0&&(i=s,e=xp(n,s))),e===1))throw t=Hl,Zs(n,0),us(n,i),hi(n,an()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Re(345));case 2:Ws(n,si,Pr);break;case 3:if(us(n,i),(i&130023424)===i&&(e=sm+500-an(),10<e)){if(Hu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Qn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Qd(Ws.bind(null,n,si,Pr),e);break}Ws(n,si,Pr);break;case 4:if(us(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-tr(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=an()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Uw(i/1960))-i,10<i){n.timeoutHandle=Qd(Ws.bind(null,n,si,Pr),i);break}Ws(n,si,Pr);break;case 5:Ws(n,si,Pr);break;default:throw Error(Re(329))}}}return hi(n,an()),n.callbackNode===t?j_.bind(null,n):null}function xp(n,e){var t=xl;return n.current.memoizedState.isDehydrated&&(Zs(n,e).flags|=256),n=oh(n,e),n!==2&&(e=si,si=t,e!==null&&_p(e)),n}function _p(n){si===null?si=n:si.push.apply(si,n)}function Fw(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!rr(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function us(n,e){for(e&=~rm,e&=~Oh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-tr(e),i=1<<t;n[t]=-1,e&=~i}}function nv(n){if(Ct&6)throw Error(Re(327));ia();var e=Hu(n,0);if(!(e&1))return hi(n,an()),null;var t=oh(n,e);if(n.tag!==0&&t===2){var i=Wd(n);i!==0&&(e=i,t=xp(n,i))}if(t===1)throw t=Hl,Zs(n,0),us(n,e),hi(n,an()),t;if(t===6)throw Error(Re(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ws(n,si,Pr),hi(n,an()),null}function om(n,e){var t=Ct;Ct|=1;try{return n(e)}finally{Ct=t,Ct===0&&(fa=an()+500,Nh&&Ps())}}function so(n){ds!==null&&ds.tag===0&&!(Ct&6)&&ia();var e=Ct;Ct|=1;var t=Hi.transition,i=Nt;try{if(Hi.transition=null,Nt=1,n)return n()}finally{Nt=i,Hi.transition=t,Ct=e,!(Ct&6)&&Ps()}}function am(){yi=qo.current,qt(qo)}function Zs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,fw(t)),fn!==null)for(t=fn.return;t!==null;){var i=t;switch(G0(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&qu();break;case 3:ua(),qt(ci),qt(Wn),K0();break;case 5:Z0(i);break;case 4:ua();break;case 13:qt(Jt);break;case 19:qt(Jt);break;case 10:X0(i.type._context);break;case 22:case 23:am()}t=t.return}if(An=n,fn=n=Es(n.current,null),Ln=yi=e,_n=0,Hl=null,rm=Oh=ro=0,si=xl=null,Ys!==null){for(e=0;e<Ys.length;e++)if(t=Ys[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Ys=null}return n}function ey(n,e){do{var t=fn;try{if(W0(),Su.current=nh,th){for(var i=en.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}th=!1}if(io=0,Tn=vn=en=null,gl=!1,kl=0,im.current=null,t===null||t.return===null){_n=1,Hl=e,fn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Ln,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var u=h.alternate;u?(h.updateQueue=u.updateQueue,h.memoizedState=u.memoizedState,h.lanes=u.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=Vg(o);if(p!==null){p.flags&=-257,Wg(p,o,a,s,e),p.mode&1&&Hg(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var _=new Set;_.add(l),e.updateQueue=_}else m.add(l);break e}else{if(!(e&1)){Hg(s,c,e),lm();break e}l=Error(Re(426))}}else if(Zt&&a.mode&1){var v=Vg(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Wg(v,o,a,s,e),H0(ha(l,a));break e}}s=l=ha(l,a),_n!==4&&(_n=2),xl===null?xl=[s]:xl.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=O_(s,l,e);Fg(s,d);break e;case 1:a=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Ss===null||!Ss.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=z_(s,a,e);Fg(s,M);break e}}s=s.return}while(s!==null)}iy(t)}catch(w){e=w,fn===t&&t!==null&&(fn=t=t.return);continue}break}while(!0)}function ty(){var n=ih.current;return ih.current=nh,n===null?nh:n}function lm(){(_n===0||_n===3||_n===2)&&(_n=4),An===null||!(ro&268435455)&&!(Oh&268435455)||us(An,Ln)}function oh(n,e){var t=Ct;Ct|=2;var i=ty();(An!==n||Ln!==e)&&(Pr=null,Zs(n,e));do try{Ow();break}catch(r){ey(n,r)}while(!0);if(W0(),Ct=t,ih.current=i,fn!==null)throw Error(Re(261));return An=null,Ln=0,_n}function Ow(){for(;fn!==null;)ny(fn)}function zw(){for(;fn!==null&&!cS();)ny(fn)}function ny(n){var e=sy(n.alternate,n,yi);n.memoizedProps=n.pendingProps,e===null?iy(n):fn=e,im.current=null}function iy(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=Lw(t,e),t!==null){t.flags&=32767,fn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{_n=6,fn=null;return}}else if(t=Pw(t,e,yi),t!==null){fn=t;return}if(e=e.sibling,e!==null){fn=e;return}fn=e=n}while(e!==null);_n===0&&(_n=5)}function Ws(n,e,t){var i=Nt,r=Hi.transition;try{Hi.transition=null,Nt=1,kw(n,e,t,i)}finally{Hi.transition=r,Nt=i}return null}function kw(n,e,t,i){do ia();while(ds!==null);if(Ct&6)throw Error(Re(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Re(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(_S(n,s),n===An&&(fn=An=null,Ln=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ec||(Ec=!0,oy(Gu,function(){return ia(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Hi.transition,Hi.transition=null;var o=Nt;Nt=1;var a=Ct;Ct|=4,im.current=null,Nw(n,t),J_(t,n),sw(Kd),Vu=!!Zd,Kd=Zd=null,n.current=t,Dw(t),uS(),Ct=a,Nt=o,Hi.transition=s}else n.current=t;if(Ec&&(Ec=!1,ds=n,sh=r),s=n.pendingLanes,s===0&&(Ss=null),dS(t.stateNode),hi(n,an()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(rh)throw rh=!1,n=gp,gp=null,n;return sh&1&&n.tag!==0&&ia(),s=n.pendingLanes,s&1?n===vp?_l++:(_l=0,vp=n):_l=0,Ps(),null}function ia(){if(ds!==null){var n=Ox(sh),e=Hi.transition,t=Nt;try{if(Hi.transition=null,Nt=16>n?16:n,ds===null)var i=!1;else{if(n=ds,ds=null,sh=0,Ct&6)throw Error(Re(331));var r=Ct;for(Ct|=4,$e=n.current;$e!==null;){var s=$e,o=s.child;if($e.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for($e=c;$e!==null;){var h=$e;switch(h.tag){case 0:case 11:case 15:vl(8,h,s)}var f=h.child;if(f!==null)f.return=h,$e=f;else for(;$e!==null;){h=$e;var u=h.sibling,p=h.return;if($_(h),h===c){$e=null;break}if(u!==null){u.return=p,$e=u;break}$e=p}}}var m=s.alternate;if(m!==null){var _=m.child;if(_!==null){m.child=null;do{var v=_.sibling;_.sibling=null,_=v}while(_!==null)}}$e=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,$e=o;else e:for(;$e!==null;){if(s=$e,s.flags&2048)switch(s.tag){case 0:case 11:case 15:vl(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,$e=d;break e}$e=s.return}}var g=n.current;for($e=g;$e!==null;){o=$e;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,$e=y;else e:for(o=g;$e!==null;){if(a=$e,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Fh(9,a)}}catch(w){rn(a,a.return,w)}if(a===o){$e=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,$e=M;break e}$e=a.return}}if(Ct=r,Ps(),vr&&typeof vr.onPostCommitFiberRoot=="function")try{vr.onPostCommitFiberRoot(Ch,n)}catch{}i=!0}return i}finally{Nt=t,Hi.transition=e}}return!1}function iv(n,e,t){e=ha(t,e),e=O_(n,e,1),n=Ms(n,e,1),e=Qn(),n!==null&&(tc(n,1,e),hi(n,e))}function rn(n,e,t){if(n.tag===3)iv(n,n,t);else for(;e!==null;){if(e.tag===3){iv(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ss===null||!Ss.has(i))){n=ha(t,n),n=z_(e,n,1),e=Ms(e,n,1),n=Qn(),e!==null&&(tc(e,1,n),hi(e,n));break}}e=e.return}}function Bw(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Qn(),n.pingedLanes|=n.suspendedLanes&t,An===n&&(Ln&t)===t&&(_n===4||_n===3&&(Ln&130023424)===Ln&&500>an()-sm?Zs(n,0):rm|=t),hi(n,e)}function ry(n,e){e===0&&(n.mode&1?(e=pc,pc<<=1,!(pc&130023424)&&(pc=4194304)):e=1);var t=Qn();n=Xr(n,e),n!==null&&(tc(n,e,t),hi(n,t))}function Gw(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),ry(n,t)}function Hw(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Re(314))}i!==null&&i.delete(e),ry(n,t)}var sy;sy=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ci.current)oi=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return oi=!1,Rw(n,e,t);oi=!!(n.flags&131072)}else oi=!1,Zt&&e.flags&1048576&&c_(e,Ku,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Eu(n,e),n=e.pendingProps;var r=aa(e,Wn.current);na(e,t),r=Q0(null,e,i,n,r,t);var s=j0();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ui(i)?(s=!0,$u(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,q0(e),r.updater=Uh,e.stateNode=r,r._reactInternals=e,sp(e,i,n,t),e=lp(null,e,i,!0,s,t)):(e.tag=0,Zt&&s&&B0(e),Kn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Eu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Ww(i),n=Ki(i,n),r){case 0:e=ap(null,e,i,n,t);break e;case 1:e=qg(null,e,i,n,t);break e;case 11:e=Xg(null,e,i,n,t);break e;case 14:e=Yg(null,e,i,Ki(i.type,n),t);break e}throw Error(Re(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ki(i,r),ap(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ki(i,r),qg(n,e,i,r,t);case 3:e:{if(H_(e),n===null)throw Error(Re(387));i=e.pendingProps,s=e.memoizedState,r=s.element,m_(n,e),ju(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ha(Error(Re(423)),e),e=$g(n,e,i,t,r);break e}else if(i!==r){r=ha(Error(Re(424)),e),e=$g(n,e,i,t,r);break e}else for(Ti=ys(e.stateNode.containerInfo.firstChild),bi=e,Zt=!0,Qi=null,t=d_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(la(),i===r){e=Yr(n,e,t);break e}Kn(n,e,i,t)}e=e.child}return e;case 5:return g_(e),n===null&&np(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Jd(i,r)?o=null:s!==null&&Jd(i,s)&&(e.flags|=32),G_(n,e),Kn(n,e,o,t),e.child;case 6:return n===null&&np(e),null;case 13:return V_(n,e,t);case 4:return $0(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ca(e,null,i,t):Kn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ki(i,r),Xg(n,e,i,r,t);case 7:return Kn(n,e,e.pendingProps,t),e.child;case 8:return Kn(n,e,e.pendingProps.children,t),e.child;case 12:return Kn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Vt(Ju,i._currentValue),i._currentValue=o,s!==null)if(rr(s.value,o)){if(s.children===r.children&&!ci.current){e=Yr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Br(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),ip(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Re(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),ip(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Kn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,na(e,t),r=Vi(r),i=i(r),e.flags|=1,Kn(n,e,i,t),e.child;case 14:return i=e.type,r=Ki(i,e.pendingProps),r=Ki(i.type,r),Yg(n,e,i,r,t);case 15:return k_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ki(i,r),Eu(n,e),e.tag=1,ui(i)?(n=!0,$u(e)):n=!1,na(e,t),F_(e,i,r),sp(e,i,r,t),lp(null,e,i,!0,n,t);case 19:return W_(n,e,t);case 22:return B_(n,e,t)}throw Error(Re(156,e.tag))};function oy(n,e){return Nx(n,e)}function Vw(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gi(n,e,t,i){return new Vw(n,e,t,i)}function cm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Ww(n){if(typeof n=="function")return cm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===C0)return 11;if(n===R0)return 14}return 2}function Es(n,e){var t=n.alternate;return t===null?(t=Gi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function bu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")cm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Oo:return Ks(t.children,r,s,e);case b0:o=8,r|=8;break;case Rd:return n=Gi(12,t,e,r|2),n.elementType=Rd,n.lanes=s,n;case Pd:return n=Gi(13,t,e,r),n.elementType=Pd,n.lanes=s,n;case Ld:return n=Gi(19,t,e,r),n.elementType=Ld,n.lanes=s,n;case gx:return zh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case px:o=10;break e;case mx:o=9;break e;case C0:o=11;break e;case R0:o=14;break e;case os:o=16,i=null;break e}throw Error(Re(130,n==null?n:typeof n,""))}return e=Gi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ks(n,e,t,i){return n=Gi(7,n,i,e),n.lanes=t,n}function zh(n,e,t,i){return n=Gi(22,n,i,e),n.elementType=gx,n.lanes=t,n.stateNode={isHidden:!1},n}function Ef(n,e,t){return n=Gi(6,n,null,e),n.lanes=t,n}function Tf(n,e,t){return e=Gi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function Xw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=sf(0),this.expirationTimes=sf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sf(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function um(n,e,t,i,r,s,o,a,l){return n=new Xw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Gi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},q0(s),n}function Yw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Fo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ay(n){if(!n)return As;n=n._reactInternals;e:{if(ho(n)!==n||n.tag!==1)throw Error(Re(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ui(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Re(171))}if(n.tag===1){var t=n.type;if(ui(t))return a_(n,t,e)}return e}function ly(n,e,t,i,r,s,o,a,l){return n=um(t,i,!0,n,r,s,o,a,l),n.context=ay(null),t=n.current,i=Qn(),r=ws(t),s=Br(i,r),s.callback=e??null,Ms(t,s,r),n.current.lanes=r,tc(n,r,i),hi(n,i),n}function kh(n,e,t,i){var r=e.current,s=Qn(),o=ws(r);return t=ay(t),e.context===null?e.context=t:e.pendingContext=t,e=Br(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Ms(r,e,o),n!==null&&(nr(n,r,o,s),Mu(n,r,o)),o}function ah(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function rv(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function hm(n,e){rv(n,e),(n=n.alternate)&&rv(n,e)}function qw(){return null}var cy=typeof reportError=="function"?reportError:function(n){console.error(n)};function fm(n){this._internalRoot=n}Bh.prototype.render=fm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Re(409));kh(n,e,null,null)};Bh.prototype.unmount=fm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;so(function(){kh(null,n,null,null)}),e[Wr]=null}};function Bh(n){this._internalRoot=n}Bh.prototype.unstable_scheduleHydration=function(n){if(n){var e=Bx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<cs.length&&e!==0&&e<cs[t].priority;t++);cs.splice(t,0,n),t===0&&Hx(n)}};function dm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Gh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function sv(){}function $w(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=ah(o);s.call(c)}}var o=ly(e,i,n,0,null,!1,!1,"",sv);return n._reactRootContainer=o,n[Wr]=o.current,Dl(n.nodeType===8?n.parentNode:n),so(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=ah(l);a.call(c)}}var l=um(n,0,!1,null,null,!1,!1,"",sv);return n._reactRootContainer=l,n[Wr]=l.current,Dl(n.nodeType===8?n.parentNode:n),so(function(){kh(e,l,t,i)}),l}function Hh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=ah(o);a.call(l)}}kh(e,o,n,r)}else o=$w(t,e,n,r,i);return ah(o)}zx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=rl(e.pendingLanes);t!==0&&(I0(e,t|1),hi(e,an()),!(Ct&6)&&(fa=an()+500,Ps()))}break;case 13:so(function(){var i=Xr(n,1);if(i!==null){var r=Qn();nr(i,n,1,r)}}),hm(n,1)}};N0=function(n){if(n.tag===13){var e=Xr(n,134217728);if(e!==null){var t=Qn();nr(e,n,134217728,t)}hm(n,134217728)}};kx=function(n){if(n.tag===13){var e=ws(n),t=Xr(n,e);if(t!==null){var i=Qn();nr(t,n,e,i)}hm(n,e)}};Bx=function(){return Nt};Gx=function(n,e){var t=Nt;try{return Nt=n,e()}finally{Nt=t}};Gd=function(n,e,t){switch(e){case"input":if(Dd(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Ih(i);if(!r)throw Error(Re(90));xx(i),Dd(i,r)}}}break;case"textarea":yx(n,t);break;case"select":e=t.value,e!=null&&Qo(n,!!t.multiple,e,!1)}};bx=om;Cx=so;var Zw={usingClientEntryPoint:!1,Events:[ic,Go,Ih,Tx,Ax,om]},za={findFiberByHostInstance:Xs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Kw={bundleType:za.bundleType,version:za.version,rendererPackageName:za.rendererPackageName,rendererConfig:za.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Kr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Lx(n),n===null?null:n.stateNode},findFiberByHostInstance:za.findFiberByHostInstance||qw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tc.isDisabled&&Tc.supportsFiber)try{Ch=Tc.inject(Kw),vr=Tc}catch{}}Pi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Zw;Pi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!dm(e))throw Error(Re(200));return Yw(n,e,null,t)};Pi.createRoot=function(n,e){if(!dm(n))throw Error(Re(299));var t=!1,i="",r=cy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=um(n,1,!1,null,null,t,!1,i,r),n[Wr]=e.current,Dl(n.nodeType===8?n.parentNode:n),new fm(e)};Pi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Re(188)):(n=Object.keys(n).join(","),Error(Re(268,n)));return n=Lx(e),n=n===null?null:n.stateNode,n};Pi.flushSync=function(n){return so(n)};Pi.hydrate=function(n,e,t){if(!Gh(e))throw Error(Re(200));return Hh(null,n,e,!0,t)};Pi.hydrateRoot=function(n,e,t){if(!dm(n))throw Error(Re(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=cy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=ly(e,null,n,1,t??null,r,!1,s,o),n[Wr]=e.current,Dl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Bh(e)};Pi.render=function(n,e,t){if(!Gh(e))throw Error(Re(200));return Hh(null,n,e,!1,t)};Pi.unmountComponentAtNode=function(n){if(!Gh(n))throw Error(Re(40));return n._reactRootContainer?(so(function(){Hh(null,null,n,!1,function(){n._reactRootContainer=null,n[Wr]=null})}),!0):!1};Pi.unstable_batchedUpdates=om;Pi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Gh(t))throw Error(Re(200));if(n==null||n._reactInternals===void 0)throw Error(Re(38));return Hh(n,e,t,!1,i)};Pi.version="18.3.1-next-f1338f8080-20240426";function uy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uy)}catch(n){console.error(n)}}uy(),ux.exports=Pi;var Jw=ux.exports,hy,ov=Jw;hy=ov.createRoot,ov.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pm="187",Qw=0,av=1,jw=2,Cu=1,fy=2,ol=3,oo=0,In=1,dn=2,Js=0,yl=1,Ci=2,lv=3,cv=4,e2=5,Uo=100,t2=101,n2=102,i2=103,r2=104,s2=200,o2=201,a2=202,l2=203,dy=204,py=205,c2=206,u2=207,h2=208,f2=209,d2=210,p2=211,m2=212,g2=213,v2=214,yp=0,Mp=1,Sp=2,Vl=3,wp=4,Ep=5,Tp=6,Ap=7,Vh=0,x2=1,_2=2,Gr=0,mm=1,gm=2,vm=3,Wh=4,xm=5,_m=6,ym=7,my=300,da=301,Wl=302,Af=303,bf=304,Xl=1e3,Or=1001,bp=1002,Pn=1003,y2=1004,Ac=1005,ai=1006,Cf=1007,ps=1008,Ei=1009,gy=1010,vy=1011,Yl=1012,Mm=1013,Mr=1014,ji=1015,jn=1016,Sm=1017,wm=1018,pa=1020,xy=35902,_y=35899,yy=1021,My=1022,gr=1023,bs=1026,ms=1027,Em=1028,Tm=1029,ao=1030,Am=1031,bm=1033,Ru=33776,Pu=33777,Lu=33778,Iu=33779,Cp=35840,Rp=35841,Pp=35842,Lp=35843,Ip=36196,Np=37492,Dp=37496,Up=37488,Fp=37489,lh=37490,Op=37491,zp=37808,kp=37809,Bp=37810,Gp=37811,Hp=37812,Vp=37813,Wp=37814,Xp=37815,Yp=37816,qp=37817,$p=37818,Zp=37819,Kp=37820,Jp=37821,Qp=36492,jp=36494,e0=36495,t0=36283,n0=36284,ch=36285,i0=36286,M2=3200,ma=0,S2=1,hs="",Mi="srgb",uh="srgb-linear",hh="linear",Lt="srgb",Rf=7680,w2=519,E2=512,T2=513,A2=514,Sy=515,b2=516,C2=517,wy=518,Ey=519,Ty=35044,uv="300 es",er=2e3,ql=2001;function R2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fh(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P2(){const n=fh("canvas");return n.style.display="block",n}const hv={};function dh(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ay(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=Ay(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function At(...n){n=Ay(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Nu(...n){const e=n.join(" ");e in hv||(hv[e]=!0,lt(...n))}function L2(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const I2={[yp]:yp,[Sp]:Tp,[wp]:wp,[Vl]:Ep,[Mp]:Mp,[Tp]:Sp,[Ap]:Ap,[Ep]:Vl};class fo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pf=Math.PI/180,r0=180/Math.PI;function Ls(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function N2(n,e){return(n%e+e)%e}function Lf(n,e,t){return(1-t)*n+t*e}function D2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function by(n,e){if(e.constructor===Float32Array)return n;const t=Xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Cy(n,e){if(e.constructor===Float32Array)return n;const t=Xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ym=class Ym{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ym.prototype.isVector2=!0;let xe=Ym;class di{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[o+0],p=s[o+1],m=s[o+2],_=s[o+3];if(f!==_||l!==u||c!==p||h!==m){let v=l*u+c*p+h*m+f*_;v<0&&(u=-u,p=-p,m=-m,_=-_,v=-v);let d=1-a;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);d=Math.sin(d*g)/y,a=Math.sin(a*g)/y,l=l*d+u*a,c=c*d+p*a,h=h*d+m*a,f=f*d+_*a}else{l=l*d+u*a,c=c*d+p*a,h=h*d+m*a,f=f*d+_*a;const g=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=g,c*=g,h*=g,f*=g}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*p-c*u,e[t+1]=l*m+h*u+c*f-a*p,e[t+2]=c*m+h*p+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),u=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qm=class qm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fv.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return If.copy(this).projectOnVector(e),this.sub(If)}reflect(e){return this.sub(If.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qm.prototype.isVector3=!0;let D=qm;const If=new D,fv=new di,$m=class $m{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],m=i[8],_=r[0],v=r[3],d=r[6],g=r[1],y=r[4],M=r[7],w=r[2],T=r[5],x=r[8];return s[0]=o*_+a*g+l*w,s[3]=o*v+a*y+l*T,s[6]=o*d+a*M+l*x,s[1]=c*_+h*g+f*w,s[4]=c*v+h*y+f*T,s[7]=c*d+h*M+f*x,s[2]=u*_+p*g+m*w,s[5]=u*v+p*y+m*T,s[8]=u*d+p*M+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*s,p=c*s-o*l,m=t*f+i*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Nu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nf.makeScale(e,t)),this}rotate(e){return Nu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nf.makeRotation(-e)),this}translate(e,t){return Nu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$m.prototype.isMatrix3=!0;let ut=$m;const Nf=new ut,dv=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pv=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U2(){const n={enabled:!0,workingColorSpace:uh,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(r.r=ra(r.r),r.g=ra(r.g),r.b=ra(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hs?hh:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[uh]:{primaries:e,whitePoint:i,transfer:hh,toXYZ:dv,fromXYZ:pv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:dv,fromXYZ:pv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),n}const Et=U2();function Hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let vo;class F2{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vo===void 0&&(vo=fh("canvas")),vo.width=e.width,vo.height=e.height;const r=vo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=vo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fh("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hr(t[i]/255)*255):t[i]=Hr(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let O2=0;class Cm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Df(r[o].image)):s.push(Df(r[o]))}else s=Df(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Df(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?F2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let z2=0;const Uf=new D;class Vn extends fo{constructor(e=Vn.DEFAULT_IMAGE,t=Vn.DEFAULT_MAPPING,i=Or,r=Or,s=ai,o=ps,a=gr,l=Ei,c=Vn.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z2++}),this.uuid=Ls(),this.name="",this.source=new Cm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uf).x}get height(){return this.source.getSize(Uf).y}get depth(){return this.source.getSize(Uf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==my)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xl:e.x=e.x-Math.floor(e.x);break;case Or:e.x=e.x<0?0:1;break;case bp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xl:e.y=e.y-Math.floor(e.y);break;case Or:e.y=e.y<0?0:1;break;case bp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=my;Vn.DEFAULT_ANISOTROPY=1;const Zm=class Zm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],_=l[2],v=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(p+1)/2,w=(d+1)/2,T=(h+u)/4,x=(f+_)/4,S=(m+v)/4;return y>M&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=x/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=T/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=x/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-_)/g,this.z=(u-h)/g,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zm.prototype.isVector4=!0;let Yt=Zm;class k2 extends fo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Vn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends k2{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ry extends Vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class B2 extends Vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ah=class Ah{constructor(e,t,i,r,s,o,a,l,c,h,f,u,p,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,u,p,m,_,v)}set(e,t,i,r,s,o,a,l,c,h,f,u,p,m,_,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=_,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ah().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/xo.setFromMatrixColumn(e,0).length(),s=1/xo.setFromMatrixColumn(e,1).length(),o=1/xo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const u=o*h,p=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,p=l*f,m=c*h,_=c*f;t[0]=u+_*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,p=l*f,m=c*h,_=c*f;t[0]=u-_*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,p=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-u*f,t[8]=m*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+m,t[10]=u-_*f}else if(e.order==="XZY"){const u=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=o*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G2,e,H2)}lookAt(e,t,i){const r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),jr.crossVectors(i,xi),jr.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),jr.crossVectors(i,xi)),jr.normalize(),bc.crossVectors(xi,jr),r[0]=jr.x,r[4]=bc.x,r[8]=xi.x,r[1]=jr.y,r[5]=bc.y,r[9]=xi.y,r[2]=jr.z,r[6]=bc.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],m=i[2],_=i[6],v=i[10],d=i[14],g=i[3],y=i[7],M=i[11],w=i[15],T=r[0],x=r[4],S=r[8],P=r[12],b=r[1],N=r[5],U=r[9],C=r[13],R=r[2],X=r[6],j=r[10],I=r[14],B=r[3],z=r[7],G=r[11],Z=r[15];return s[0]=o*T+a*b+l*R+c*B,s[4]=o*x+a*N+l*X+c*z,s[8]=o*S+a*U+l*j+c*G,s[12]=o*P+a*C+l*I+c*Z,s[1]=h*T+f*b+u*R+p*B,s[5]=h*x+f*N+u*X+p*z,s[9]=h*S+f*U+u*j+p*G,s[13]=h*P+f*C+u*I+p*Z,s[2]=m*T+_*b+v*R+d*B,s[6]=m*x+_*N+v*X+d*z,s[10]=m*S+_*U+v*j+d*G,s[14]=m*P+_*C+v*I+d*Z,s[3]=g*T+y*b+M*R+w*B,s[7]=g*x+y*N+M*X+w*z,s[11]=g*S+y*U+M*j+w*G,s[15]=g*P+y*C+M*I+w*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],m=e[3],_=e[7],v=e[11],d=e[15],g=l*p-c*u,y=a*p-c*f,M=a*u-l*f,w=o*p-c*h,T=o*u-l*h,x=o*f-a*h;return t*(_*g-v*y+d*M)-i*(m*g-v*w+d*T)+r*(m*y-_*w+d*x)-s*(m*M-_*T+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],m=e[12],_=e[13],v=e[14],d=e[15],g=t*a-i*o,y=t*l-r*o,M=t*c-s*o,w=i*l-r*a,T=i*c-s*a,x=r*c-s*l,S=h*_-f*m,P=h*v-u*m,b=h*d-p*m,N=f*v-u*_,U=f*d-p*_,C=u*d-p*v,R=g*C-y*U+M*N+w*b-T*P+x*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/R;return e[0]=(a*C-l*U+c*N)*X,e[1]=(r*U-i*C-s*N)*X,e[2]=(_*x-v*T+d*w)*X,e[3]=(u*T-f*x-p*w)*X,e[4]=(l*b-o*C-c*P)*X,e[5]=(t*C-r*b+s*P)*X,e[6]=(v*M-m*x-d*y)*X,e[7]=(h*x-u*M+p*y)*X,e[8]=(o*U-a*b+c*S)*X,e[9]=(i*b-t*U-s*S)*X,e[10]=(m*T-_*M+d*g)*X,e[11]=(f*M-h*T-p*g)*X,e[12]=(a*P-o*N-l*S)*X,e[13]=(t*N-i*P+r*S)*X,e[14]=(_*y-m*w-v*g)*X,e[15]=(h*w-f*y+u*g)*X,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,u=s*c,p=s*h,m=s*f,_=o*h,v=o*f,d=a*f,g=l*c,y=l*h,M=l*f,w=i.x,T=i.y,x=i.z;return r[0]=(1-(_+d))*w,r[1]=(p+M)*w,r[2]=(m-y)*w,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(u+d))*T,r[6]=(v+g)*T,r[7]=0,r[8]=(m+y)*x,r[9]=(v-g)*x,r[10]=(1-(u+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=xo.set(r[0],r[1],r[2]).length();const a=xo.set(r[4],r[5],r[6]).length(),l=xo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),qi.copy(this);const c=1/o,h=1/a,f=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=f,qi.elements[9]*=f,qi.elements[10]*=f,t.setFromRotationMatrix(qi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=er,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===er)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ql)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=er,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===er)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===ql)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ah.prototype.isMatrix4=!0;let yt=Ah;const xo=new D,qi=new yt,G2=new D(0,0,0),H2=new D(1,1,1),jr=new D,bc=new D,xi=new D,mv=new yt,gv=new di;class pi{constructor(e=0,t=0,i=0,r=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gv.setFromEuler(this),this.setFromQuaternion(gv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class Rm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let V2=0;const vv=new D,_o=new di,Tr=new yt,Cc=new D,ka=new D,W2=new D,X2=new di,xv=new D(1,0,0),_v=new D(0,1,0),yv=new D(0,0,1),Mv={type:"added"},Y2={type:"removed"},yo={type:"childadded",child:null},Ff={type:"childremoved",child:null};class tn extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new D,t=new pi,i=new di,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new ut}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(xv,e)}rotateY(e){return this.rotateOnAxis(_v,e)}rotateZ(e){return this.rotateOnAxis(yv,e)}translateOnAxis(e,t){return vv.copy(e).applyQuaternion(this.quaternion),this.position.add(vv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xv,e)}translateY(e){return this.translateOnAxis(_v,e)}translateZ(e){return this.translateOnAxis(yv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cc.copy(e):Cc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ka,Cc,this.up):Tr.lookAt(Cc,ka,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),_o.setFromRotationMatrix(Tr),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mv),yo.child=e,this.dispatchEvent(yo),yo.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y2),Ff.child=e,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mv),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,W2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,X2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}tn.DEFAULT_UP=new D(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Rt extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q2={type:"move"};class Of{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),d=this._getHandJoint(c,_);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Py={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Rc={h:0,s:0,l:0};function zf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ne{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Et.workingColorSpace){if(e=N2(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=zf(o,s,e+1/3),this.g=zf(o,s,e),this.b=zf(o,s,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=Mi){function i(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mi){const i=Py[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return Et.workingToColorSpace(Gn.copy(this),e),Math.round(_t(Gn.r*255,0,255))*65536+Math.round(_t(Gn.g*255,0,255))*256+Math.round(_t(Gn.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Gn.copy(this),t);const i=Gn.r,r=Gn.g,s=Gn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Mi){Et.workingToColorSpace(Gn.copy(this),e);const t=Gn.r,i=Gn.g,r=Gn.b;return e!==Mi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Rc);const i=Lf(es.h,Rc.h,t),r=Lf(es.s,Rc.s,t),s=Lf(es.l,Rc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Ne;Ne.NAMES=Py;class Pm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new Pm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Lm extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const $i=new D,Ar=new D,kf=new D,br=new D,Mo=new D,So=new D,Sv=new D,Bf=new D,Gf=new D,Hf=new D,Vf=new Yt,Wf=new Yt,Xf=new Yt;class zi{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$i.subVectors(e,t),r.cross($i);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){$i.subVectors(r,t),Ar.subVectors(i,t),kf.subVectors(e,t);const o=$i.dot($i),a=$i.dot(Ar),l=$i.dot(kf),c=Ar.dot(Ar),h=Ar.dot(kf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,br)===null?!1:br.x>=0&&br.y>=0&&br.x+br.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,br)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,br.x),l.addScaledVector(o,br.y),l.addScaledVector(a,br.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Vf.setScalar(0),Wf.setScalar(0),Xf.setScalar(0),Vf.fromBufferAttribute(e,t),Wf.fromBufferAttribute(e,i),Xf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Vf,s.x),o.addScaledVector(Wf,s.y),o.addScaledVector(Xf,s.z),o}static isFrontFacing(e,t,i,r){return $i.subVectors(i,t),Ar.subVectors(e,t),$i.cross(Ar).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),$i.cross(Ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return zi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Mo.subVectors(r,i),So.subVectors(s,i),Bf.subVectors(e,i);const l=Mo.dot(Bf),c=So.dot(Bf);if(l<=0&&c<=0)return t.copy(i);Gf.subVectors(e,r);const h=Mo.dot(Gf),f=So.dot(Gf);if(h>=0&&f<=h)return t.copy(r);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Mo,o);Hf.subVectors(e,s);const p=Mo.dot(Hf),m=So.dot(Hf);if(m>=0&&p<=m)return t.copy(s);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(So,a);const v=h*m-p*f;if(v<=0&&f-h>=0&&p-m>=0)return Sv.subVectors(s,r),a=(f-h)/(f-h+(p-m)),t.copy(r).addScaledVector(Sv,a);const d=1/(v+_+u);return o=_*d,a=u*d,t.copy(i).addScaledVector(Mo,o).addScaledVector(So,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Is{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zi):Zi.fromBufferAttribute(s,o),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pc.copy(i.boundingBox)),Pc.applyMatrix4(e.matrixWorld),this.union(Pc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),Lc.subVectors(this.max,Ba),wo.subVectors(e.a,Ba),Eo.subVectors(e.b,Ba),To.subVectors(e.c,Ba),ts.subVectors(Eo,wo),ns.subVectors(To,Eo),Fs.subVectors(wo,To);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Fs.z,Fs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Fs.z,0,-Fs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Fs.y,Fs.x,0];return!Yf(t,wo,Eo,To,Lc)||(t=[1,0,0,0,1,0,0,0,1],!Yf(t,wo,Eo,To,Lc))?!1:(Ic.crossVectors(ts,ns),t=[Ic.x,Ic.y,Ic.z],Yf(t,wo,Eo,To,Lc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Cr=[new D,new D,new D,new D,new D,new D,new D,new D],Zi=new D,Pc=new Is,wo=new D,Eo=new D,To=new D,ts=new D,ns=new D,Fs=new D,Ba=new D,Lc=new D,Ic=new D,Os=new D;function Yf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Os.fromArray(n,s);const a=r.x*Math.abs(Os.x)+r.y*Math.abs(Os.y)+r.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const un=new D,Nc=new xe;let $2=0;class Bt extends fo{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ty,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=e!==void 0?Xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nc.fromBufferAttribute(this,t),Nc.applyMatrix3(e),this.setXY(t,Nc.x,Nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):by(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cy(e,this.array)}}class Ly extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Iy extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class at extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Z2=new Is,Ga=new D,qf=new D;class po{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Z2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);const t=Ga.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(qf)),this.expandByPoint(Ga.copy(e.center).sub(qf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let K2=0;const Ni=new yt,$f=new tn,Ao=new D,_i=new Is,Ha=new Is,wn=new D;class Ot extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K2++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R2(e)?Iy:Ly)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ut().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return $f.lookAt(e),$f.updateMatrix(),this.applyMatrix4($f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ha.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(_i.min,Ha.min),_i.expandByPoint(wn),wn.addVectors(_i.max,Ha.max),_i.expandByPoint(wn)):(_i.expandByPoint(Ha.min),_i.expandByPoint(Ha.max))}_i.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(Ao.fromBufferAttribute(e,c),wn.add(Ao)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Bt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;const h=new D,f=new D,u=new D,p=new xe,m=new xe,_=new xe,v=new D,d=new D;function g(P,b,N){c[P]=c[b]=c[N]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,N),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,b),_.fromBufferAttribute(s,N),f.sub(h),u.sub(h),m.sub(p),_.sub(p);const U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(v.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(U),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(U),a[P].add(v),a[b].add(v),a[N].add(v),l[P].add(d),l[b].add(d),l[N].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,b=y.length;P<b;++P){const N=y[P],U=N.start,C=N.count;for(let R=U,X=U+C;R<X;R+=3)g(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const M=new D,w=new D,T=new D,x=new D;function S(P){T.fromBufferAttribute(r,P),x.copy(T);const b=a[P];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),w.crossVectors(x,b);const U=w.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,b=i.count;P<b;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),_=e.getX(u+1),v=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let p=0,m=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new Bt(u,h,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class J2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ty,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function wv(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const qn=new D;class ph{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Xh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){dh("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ph(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dh("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):by(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cy(e,this.data.array)}}const Zf=new D,Q2=new D,j2=new ut;class ls{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Zf.subVectors(i,t).cross(Q2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Zf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||j2.getNormalMatrix(e),r=this.coplanarPoint(Zf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let eE=0;class sr extends fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=yl,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dy,this.blendDst=py,this.blendEquation=Uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rf,this.stencilZFail=Rf,this.stencilZPass=Rf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ls().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qs extends sr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let bo;const Va=new D,Co=new D,Ro=new D,Po=new xe,Wa=new xe,Ny=new yt,Dc=new D,Xa=new D,Uc=new D,Ev=new xe,Kf=new xe,Tv=new xe;class sa extends tn{constructor(e=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",bo===void 0){bo=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new J2(t,5);bo.setIndex([0,1,2,0,2,3]),bo.setAttribute("position",new ph(i,3,0,!1)),bo.setAttribute("uv",new ph(i,2,3,!1))}this.geometry=bo,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&At('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Co.setFromMatrixScale(this.matrixWorld),Ny.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Co.multiplyScalar(-Ro.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Fc(Dc.set(-.5,-.5,0),Ro,o,Co,r,s),Fc(Xa.set(.5,-.5,0),Ro,o,Co,r,s),Fc(Uc.set(.5,.5,0),Ro,o,Co,r,s),Ev.set(0,0),Kf.set(1,0),Tv.set(1,1);let a=e.ray.intersectTriangle(Dc,Xa,Uc,!1,Va);if(a===null&&(Fc(Xa.set(-.5,.5,0),Ro,o,Co,r,s),Kf.set(0,1),a=e.ray.intersectTriangle(Dc,Uc,Xa,!1,Va),a===null))return;const l=e.ray.origin.distanceTo(Va);l<e.near||l>e.far||t.push({distance:l,point:Va.clone(),uv:zi.getInterpolation(Va,Dc,Xa,Uc,Ev,Kf,Tv,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Fc(n,e,t,i,r,s){Po.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Wa.x=s*Po.x-r*Po.y,Wa.y=r*Po.x+s*Po.y):Wa.copy(Po),n.copy(e),n.x+=Wa.x,n.y+=Wa.y,n.applyMatrix4(Ny)}const Rr=new D,Jf=new D,Oc=new D,zc=new D;class Yh{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Jf.copy(e).add(t).multiplyScalar(.5),Oc.copy(t).sub(e).normalize(),zc.copy(this.origin).sub(Jf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Oc),a=zc.dot(this.direction),l=-zc.dot(Oc),c=zc.lengthSq(),h=Math.abs(1-o*o);let f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){const _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Jf).addScaledVector(Oc,u),p}intersectSphere(e,t){if(e.radius<0)return null;Rr.subVectors(e.center,this.origin);const i=Rr.dot(this.direction),r=Rr.dot(Rr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,m=t.x-o.x,_=t.y-o.y,v=t.z-o.z,d=i.x-o.x,g=i.y-o.y,y=i.z-o.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h);let x,S,P,b,N,U,C,R,X,j,I,B;if(M>=w&&M>=T?(P=l,U=f,X=m,B=d,l>=0?(x=c,S=h,b=u,N=p,C=_,R=v,j=g,I=y):(x=h,S=c,b=p,N=u,C=v,R=_,j=y,I=g)):w>=T?(P=c,U=u,X=_,B=g,c>=0?(x=h,S=l,b=p,N=f,C=v,R=m,j=y,I=d):(x=l,S=h,b=f,N=p,C=m,R=v,j=d,I=y)):(P=h,U=p,X=v,B=y,h>=0?(x=l,S=c,b=f,N=u,C=m,R=_,j=d,I=g):(x=c,S=l,b=u,N=f,C=_,R=m,j=g,I=d)),P===0)return null;const z=x/P,G=S/P,Z=1/P,K=b-z*U,se=N-G*U,F=C-z*X,ne=R-G*X,ve=j-z*B,he=I-G*B,ge=ve*ne-he*F,Se=K*he-se*ve,nt=F*se-ne*K;if(r){if(ge<0||Se<0||nt<0)return null}else if((ge<0||Se<0||nt<0)&&(ge>0||Se>0||nt>0))return null;const Ie=ge+Se+nt;if(Ie===0)return null;const tt=Z*(ge*U+Se*X+nt*B);return(Ie>0?tt<0:tt>0)?null:this.at(tt/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class li extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Av=new yt,zs=new Yh,kc=new po,bv=new D,Bc=new D,Gc=new D,Hc=new D,Qf=new D,Vc=new D,Cv=new D,Wc=new D;class je extends tn{constructor(e=new Ot,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Vc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(Qf.fromBufferAttribute(f,e),o?Vc.addScaledVector(Qf,h):Vc.addScaledVector(Qf.sub(t),h))}t.add(Vc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(s),zs.copy(e.ray).recast(e.near),!(kc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(kc,bv)===null||zs.origin.distanceToSquared(bv)>(e.far-e.near)**2))&&(Av.copy(s).invert(),zs.copy(e.ray).applyMatrix4(Av),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const v=u[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,w=y;M<w;M+=3){const T=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);r=Xc(this,d,e,i,c,h,f,T,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=m,d=_;v<d;v+=3){const g=a.getX(v),y=a.getX(v+1),M=a.getX(v+2);r=Xc(this,o,e,i,c,h,f,g,y,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const v=u[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,w=y;M<w;M+=3){const T=M,x=M+1,S=M+2;r=Xc(this,d,e,i,c,h,f,T,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=m,d=_;v<d;v+=3){const g=v,y=v+1,M=v+2;r=Xc(this,o,e,i,c,h,f,g,y,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function tE(n,e,t,i,r,s,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===oo,a),l===null)return null;Wc.copy(a),Wc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Wc);return c<t.near||c>t.far?null:{distance:c,point:Wc.clone(),object:n}}function Xc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Bc),n.getVertexPosition(l,Gc),n.getVertexPosition(c,Hc);const h=tE(n,e,t,i,Bc,Gc,Hc,Cv);if(h){const f=new D;zi.getBarycoord(Cv,Bc,Gc,Hc,f),r&&(h.uv=zi.getInterpolatedAttribute(r,a,l,c,f,new xe)),s&&(h.uv1=zi.getInterpolatedAttribute(s,a,l,c,f,new xe)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new D,materialIndex:0};zi.getNormal(Bc,Gc,Hc,u.normal),h.face=u,h.barycoord=f}return h}class Dy extends Vn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Pn,h=Pn,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rv extends Bt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Lo=new yt,Pv=new yt,Yc=[],Lv=new Is,nE=new yt,Ya=new je,qa=new po;class _r extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rv(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,nE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),Lv.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(Lv)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),qa.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Lo),Pv.multiplyMatrices(i,Lo),Ya.matrixWorld=Pv,Ya.raycast(e,Yc);for(let o=0,a=Yc.length;o<a;o++){const l=Yc[o];l.instanceId=s,l.object=this,t.push(l)}Yc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dy(new Float32Array(r*this.count),r,this.count,Em,ji));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ks=new po,iE=new xe(.5,.5),qc=new D;class $l{constructor(e=new ls,t=new ls,i=new ls,r=new ls,s=new ls,o=new ls){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=er,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],m=s[8],_=s[9],v=s[10],d=s[11],g=s[12],y=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-o,p-h,d-m,w-g).normalize(),r[1].setComponents(c+o,p+h,d+m,w+g).normalize(),r[2].setComponents(c+a,p+f,d+_,w+y).normalize(),r[3].setComponents(c-a,p-f,d-_,w-y).normalize(),i)r[4].setComponents(l,u,v,M).normalize(),r[5].setComponents(c-l,p-u,d-v,w-M).normalize();else if(r[4].setComponents(c-l,p-u,d-v,w-M).normalize(),t===er)r[5].setComponents(c+l,p+u,d+v,w+M).normalize();else if(t===ql)r[5].setComponents(l,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);const t=iE.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(qc.x=r.normal.x>0?e.max.x:e.min.x,qc.y=r.normal.y>0?e.max.y:e.min.y,qc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Iv=new yt;class Im{constructor(){this.coordinateSystem=er,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Iv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new $l),i[r].setFromProjectionMatrix(Iv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $l),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Im().copy(this)}}class rE extends sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const mh=new D,gh=new D,Nv=new yt,$a=new Yh,$c=new po,jf=new D,Dv=new D;class sE extends tn{constructor(e=new Ot,t=new rE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)mh.fromBufferAttribute(t,r-1),gh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=mh.distanceTo(gh);e.setAttribute("lineDistance",new at(i,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),$c.radius+=s,e.ray.intersectsSphere($c)===!1)return;Nv.copy(r).invert(),$a.copy(e.ray).applyMatrix4(Nv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=p,v=m-1;_<v;_+=c){const d=h.getX(_),g=h.getX(_+1),y=Zc(this,e,$a,l,d,g,_);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(m-1),v=h.getX(p),d=Zc(this,e,$a,l,_,v,m-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=p,v=m-1;_<v;_+=c){const d=Zc(this,e,$a,l,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){const _=Zc(this,e,$a,l,m-1,p,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(mh.fromBufferAttribute(a,r),gh.fromBufferAttribute(a,s),t.distanceSqToSegment(mh,gh,jf,Dv)>i)return;jf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(jf);if(!(c<e.near||c>e.far))return{distance:c,point:Dv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Uv=new D,Fv=new D;class oE extends sE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Uv.fromBufferAttribute(t,r),Fv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Uv.distanceTo(Fv);e.setAttribute("lineDistance",new at(i,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class aE extends sr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ov=new yt,s0=new Yh,Kc=new po,Jc=new D;class Uy extends tn{constructor(e=new Ot,t=new aE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kc.copy(i.boundingSphere),Kc.applyMatrix4(r),Kc.radius+=s,e.ray.intersectsSphere(Kc)===!1)return;Ov.copy(r).invert(),s0.copy(e.ray).applyMatrix4(Ov);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,_=p;m<_;m++){const v=c.getX(m);Jc.fromBufferAttribute(f,v),zv(Jc,v,l,r,e,t,this)}}else{const u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,_=p;m<_;m++)Jc.fromBufferAttribute(f,m),zv(Jc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zv(n,e,t,i,r,s,o){const a=s0.distanceSqToPoint(n);if(a<t){const l=new D;s0.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Fy extends Vn{constructor(e=[],t=da,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lE extends Vn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ga extends Vn{constructor(e,t,i=Mr,r,s,o,a=Pn,l=Pn,c,h=bs,f=1){if(h!==bs&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Oy extends ga{constructor(e,t=Mr,i=da,r,s,o=Pn,a=Pn,l,c=bs){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class zy extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fi extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function m(_,v,d,g,y,M,w,T,x,S,P){const b=M/x,N=w/S,U=M/2,C=w/2,R=T/2,X=x+1,j=S+1;let I=0,B=0;const z=new D;for(let G=0;G<j;G++){const Z=G*N-C;for(let K=0;K<X;K++){const se=K*b-U;z[_]=se*g,z[v]=Z*y,z[d]=R,c.push(z.x,z.y,z.z),z[_]=0,z[v]=0,z[d]=T>0?1:-1,h.push(z.x,z.y,z.z),f.push(K/x),f.push(1-G/S),I+=1}}for(let G=0;G<S;G++)for(let Z=0;Z<x;Z++){const K=u+Z+X*G,se=u+Z+X*(G+1),F=u+(Z+1)+X*(G+1),ne=u+(Z+1)+X*G;l.push(K,se,ne),l.push(se,F,ne),B+=6}a.addGroup(p,B,P),p+=B,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xn extends Ot{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,p=2*f+u,m=i*2+s,_=r+1,v=new D,d=new D;for(let g=0;g<=m;g++){let y=0,M=0,w=0,T=0;if(g<=i){const P=g/i,b=P*Math.PI/2;M=-h-e*Math.cos(b),w=e*Math.sin(b),T=-e*Math.cos(b),y=P*f}else if(g<=i+s){const P=(g-i)/s;M=-h+P*t,w=e,T=0,y=f+P*u}else{const P=(g-i-s)/i,b=P*Math.PI/2;M=h+e*Math.sin(b),w=e*Math.cos(b),T=e*Math.sin(b),y=f+u+P*f}const x=Math.max(0,Math.min(1,y/p));let S=0;g===0?S=.5/r:g===m&&(S=-.5/r);for(let P=0;P<=r;P++){const b=P/r,N=b*Math.PI*2,U=Math.sin(N),C=Math.cos(N);d.x=-w*C,d.y=M,d.z=w*U,a.push(d.x,d.y,d.z),v.set(-w*C,T,w*U),v.normalize(),l.push(v.x,v.y,v.z),c.push(b+S,x)}if(g>0){const P=(g-1)*_;for(let b=0;b<r;b++){const N=P+b,U=P+b+1,C=g*_+b,R=g*_+b+1;o.push(N,U,C),o.push(U,R,C)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ea extends Ot{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new D,h=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const p=i+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ht extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],u=[],p=[];let m=0;const _=[],v=i/2;let d=0;g(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(p,2));function g(){const M=new D,w=new D;let T=0;const x=(t-e)/i;for(let S=0;S<=s;S++){const P=[],b=S/s,N=b*(t-e)+e;for(let U=0;U<=r;U++){const C=U/r,R=C*l+a,X=Math.sin(R),j=Math.cos(R);w.x=N*X,w.y=-b*i+v,w.z=N*j,f.push(w.x,w.y,w.z),M.set(X,x,j).normalize(),u.push(M.x,M.y,M.z),p.push(C,1-b),P.push(m++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){const b=_[P][S],N=_[P+1][S],U=_[P+1][S+1],C=_[P][S+1];(e>0||P!==0)&&(h.push(b,N,C),T+=3),(t>0||P!==s-1)&&(h.push(N,U,C),T+=3)}c.addGroup(d,T,0),d+=T}function y(M){const w=m,T=new xe,x=new D;let S=0;const P=M===!0?e:t,b=M===!0?1:-1;for(let U=1;U<=r;U++)f.push(0,v*b,0),u.push(0,b,0),p.push(.5,.5),m++;const N=m;for(let U=0;U<=r;U++){const R=U/r*l+a,X=Math.cos(R),j=Math.sin(R);x.x=P*j,x.y=v*b,x.z=P*X,f.push(x.x,x.y,x.z),u.push(0,b,0),T.x=X*.5+.5,T.y=j*.5*b+.5,p.push(T.x,T.y),m++}for(let U=0;U<r;U++){const C=w+U,R=N+U;M===!0?h.push(R,R+1,C):h.push(R+1,R,C),S+=3}c.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qr extends ht{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new qr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nm extends Ot{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const y=new D,M=new D,w=new D;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],M),p(t[T+2],w),l(y,M,w,g)}function l(g,y,M,w){const T=w+1,x=[];for(let S=0;S<=T;S++){x[S]=[];const P=g.clone().lerp(M,S/T),b=y.clone().lerp(M,S/T),N=T-S;for(let U=0;U<=N;U++)U===0&&S===T?x[S][U]=P:x[S][U]=P.clone().lerp(b,U/N)}for(let S=0;S<T;S++)for(let P=0;P<2*(T-S)-1;P++){const b=Math.floor(P/2);P%2===0?(u(x[S][b+1]),u(x[S+1][b]),u(x[S][b])):(u(x[S][b+1]),u(x[S+1][b+1]),u(x[S+1][b]))}}function c(g){const y=new D;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(g),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function h(){const g=new D;for(let y=0;y<s.length;y+=3){g.x=s[y+0],g.y=s[y+1],g.z=s[y+2];const M=v(g)/2/Math.PI+.5,w=d(g)/Math.PI+.5;o.push(M,1-w)}m(),f()}function f(){for(let g=0;g<o.length;g+=6){const y=o[g+0],M=o[g+2],w=o[g+4],T=Math.max(y,M,w),x=Math.min(y,M,w);T>.9&&x<.1&&(y<.2&&(o[g+0]+=1),M<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function u(g){s.push(g.x,g.y,g.z)}function p(g,y){const M=g*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){const g=new D,y=new D,M=new D,w=new D,T=new xe,x=new xe,S=new xe;for(let P=0,b=0;P<s.length;P+=9,b+=6){g.set(s[P+0],s[P+1],s[P+2]),y.set(s[P+3],s[P+4],s[P+5]),M.set(s[P+6],s[P+7],s[P+8]),T.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(g).add(y).add(M).divideScalar(3);const N=v(w);_(T,b+0,g,N),_(x,b+2,y,N),_(S,b+4,M,N)}}function _(g,y,M,w){w<0&&g.x===1&&(o[y]=g.x-1),M.x===0&&M.z===0&&(o[y]=w/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nm(e.vertices,e.indices,e.radius,e.detail)}}class wr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const h=i[r],u=i[r+1]-h,p=(o-h)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new xe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new yt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(_t(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(_t(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Dm extends wr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class cE extends Dm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Um(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,r(o,a,u,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const kv=new D,Bv=new D,ed=new Um,td=new Um,nd=new Um;class ky extends wr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Bv.subVectors(r[0],r[1]).add(r[0]),c=Bv);const f=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(kv.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=kv),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),v<1e-4&&(v=_),ed.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,v),td.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,v),nd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,v)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),td.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),nd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(ed.calc(l),td.calc(l),nd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function uE(n,e){const t=1-n;return t*t*e}function hE(n,e){return 2*(1-n)*n*e}function fE(n,e){return n*n*e}function Ml(n,e,t,i){return uE(n,e)+hE(n,t)+fE(n,i)}function dE(n,e){const t=1-n;return t*t*t*e}function pE(n,e){const t=1-n;return 3*t*t*n*e}function mE(n,e){return 3*(1-n)*n*n*e}function gE(n,e){return n*n*n*e}function Sl(n,e,t,i,r){return dE(n,e)+pE(n,t)+mE(n,i)+gE(n,r)}class By extends wr{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Sl(e,r.x,s.x,o.x,a.x),Sl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vE extends wr{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Sl(e,r.x,s.x,o.x,a.x),Sl(e,r.y,s.y,o.y,a.y),Sl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gy extends wr{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xE extends wr{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hy extends wr{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ml(e,r.x,s.x,o.x),Ml(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vy extends wr{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ml(e,r.x,s.x,o.x),Ml(e,r.y,s.y,o.y),Ml(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wy extends wr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Gv(a,l.x,c.x,h.x,f.x),Gv(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new xe().fromArray(r))}return this}}var vh=Object.freeze({__proto__:null,ArcCurve:cE,CatmullRomCurve3:ky,CubicBezierCurve:By,CubicBezierCurve3:vE,EllipseCurve:Dm,LineCurve:Gy,LineCurve3:xE,QuadraticBezierCurve:Hy,QuadraticBezierCurve3:Vy,SplineCurve:Wy});class _E extends wr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new vh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class o0 extends _E{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Gy(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Hy(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new By(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Wy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Dm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ta extends o0{constructor(e){super(e),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new o0().fromJSON(r))}return this}}function yE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Xy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=TE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let h=a,f=l;for(let u=t;u<r;u+=t){const p=n[u],m=n[u+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Zl(s,o,t,a,l,c,0),o}function Xy(n,e,t,i,r){let s;if(r===FE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Hv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Hv(o/i|0,n[o],n[o+1],s);return s&&va(s,s.next)&&(Jl(s),s=s.next),s}function lo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(va(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Jl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Zl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&PE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?SE(n,i,r,s):ME(n)){e.push(l.i,n.i,c.i),Jl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=wE(lo(n),e),Zl(n,e,t,i,r,s,2)):o===2&&EE(n,e,t,i,r,s):Zl(lo(n),e,t,i,r,s,1);break}}}function ME(n){const e=n.prev,t=n,i=n.next;if(Qt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(r,s,o),f=Math.min(a,l,c),u=Math.max(r,s,o),p=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&al(r,a,s,l,o,c,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function SE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Qt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,f=s.y,u=o.y,p=Math.min(a,l,c),m=Math.min(h,f,u),_=Math.max(a,l,c),v=Math.max(h,f,u),d=a0(p,m,e,t,i),g=a0(_,v,e,t,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=d&&M&&M.z<=g;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&al(a,h,l,f,c,u,y.x,y.y)&&Qt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=_&&M.y>=m&&M.y<=v&&M!==r&&M!==o&&al(a,h,l,f,c,u,M.x,M.y)&&Qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&al(a,h,l,f,c,u,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=g;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=v&&M!==r&&M!==o&&al(a,h,l,f,c,u,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!va(i,r)&&qy(i,t,t.next,r)&&Kl(i,r)&&Kl(r,i)&&(e.push(i.i,t.i,r.i),Jl(t),Jl(t.next),t=n=r),t=t.next}while(t!==n);return lo(t)}function EE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&NE(o,a)){let l=$y(o,a);o=lo(o,o.next),l=lo(l,l.next),Zl(o,e,t,i,r,s,0),Zl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function TE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Xy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(IE(c))}r.sort(AE);for(let s=0;s<r.length;s++)t=bE(r[s],t);return t}function AE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function bE(n,e){const t=CE(n,e);if(!t)return e;const i=$y(t,n);return lo(i,i.next),lo(t,t.next)}function CE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(va(n,t))return t;do{if(va(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Yy(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Kl(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&RE(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function RE(n,e){return Qt(n.prev,n,e.prev)<0&&Qt(e.next,n,n.next)<0}function PE(n,e,t,i){let r=n;do r.z===0&&(r.z=a0(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,LE(r)}function LE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function a0(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function IE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Yy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function al(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Yy(n,e,t,i,r,s,o,a)}function NE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!DE(n,e)&&(Kl(n,e)&&Kl(e,n)&&UE(n,e)&&(Qt(n.prev,n,e.prev)||Qt(n,e.prev,e))||va(n,e)&&Qt(n.prev,n,n.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function va(n,e){return n.x===e.x&&n.y===e.y}function qy(n,e,t,i){const r=jc(Qt(n,e,t)),s=jc(Qt(n,e,i)),o=jc(Qt(t,i,n)),a=jc(Qt(t,i,e));return!!(r!==s&&o!==a||r===0&&Qc(n,t,e)||s===0&&Qc(n,i,e)||o===0&&Qc(t,n,i)||a===0&&Qc(t,e,i))}function Qc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jc(n){return n>0?1:n<0?-1:0}function DE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&qy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Kl(n,e){return Qt(n.prev,n,n.next)<0?Qt(n,e,n.next)>=0&&Qt(n,n.prev,e)>=0:Qt(n,e,n.prev)<0||Qt(n,n.next,e)<0}function UE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function $y(n,e){const t=l0(n.i,n.x,n.y),i=l0(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Hv(n,e,t,i){const r=l0(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Jl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function l0(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function FE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class OE{static triangulate(e,t,i=2){return yE(e,t,i)}}class zr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return zr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Vv(e),Wv(i,e);let o=e.length;t.forEach(Vv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Wv(i,t[l]);const a=OE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Vv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class sc extends Ot{constructor(e=new Ta([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new at(r,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:zE;let y,M=!1,w,T,x,S;if(d){y=d.getSpacedPoints(h),M=!0,u=!1;const le=d.isCatmullRomCurve3?d.closed:!1;w=d.computeFrenetFrames(h,le),T=new D,x=new D,S=new D}u||(v=0,p=0,m=0,_=0);const P=a.extractPoints(c);let b=P.shape;const N=P.holes;if(!zr.isClockWise(b)){b=b.reverse();for(let le=0,we=N.length;le<we;le++){const de=N[le];zr.isClockWise(de)&&(N[le]=de.reverse())}}function C(le){const de=10000000000000001e-36;let ce=le[0];for(let ye=1;ye<=le.length;ye++){const Fe=ye%le.length,Te=le[Fe],Ze=Te.x-ce.x,Ve=Te.y-ce.y,Qe=Ze*Ze+Ve*Ve,Y=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ce.x),Math.abs(ce.y)),vt=de*Y*Y;if(Qe<=vt){le.splice(Fe,1),ye--;continue}ce=Te}}C(b),N.forEach(C);const R=N.length,X=b;for(let le=0;le<R;le++){const we=N[le];b=b.concat(we)}function j(le,we,de){return we||At("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(we,de)}const I=b.length;function B(le,we,de){let ce,ye,Fe;const Te=le.x-we.x,Ze=le.y-we.y,Ve=de.x-le.x,Qe=de.y-le.y,Y=Te*Te+Ze*Ze,vt=Te*Qe-Ze*Ve;if(Math.abs(vt)>Number.EPSILON){const it=Math.sqrt(Y),dt=Math.sqrt(Ve*Ve+Qe*Qe),Pe=we.x-Ze/it,ct=we.y+Te/it,Oe=de.x-Qe/dt,Xe=de.y+Ve/dt,L=((Oe-Pe)*Qe-(Xe-ct)*Ve)/(Te*Qe-Ze*Ve);ce=Pe+Te*L-le.x,ye=ct+Ze*L-le.y;const A=ce*ce+ye*ye;if(A<=2)return new xe(ce,ye);Fe=Math.sqrt(A/2)}else{let it=!1;Te>Number.EPSILON?Ve>Number.EPSILON&&(it=!0):Te<-Number.EPSILON?Ve<-Number.EPSILON&&(it=!0):Math.sign(Ze)===Math.sign(Qe)&&(it=!0),it?(ce=-Ze,ye=Te,Fe=Math.sqrt(Y)):(ce=Te,ye=Ze,Fe=Math.sqrt(Y/2))}return new xe(ce/Fe,ye/Fe)}const z=[];for(let le=0,we=X.length,de=we-1,ce=le+1;le<we;le++,de++,ce++)de===we&&(de=0),ce===we&&(ce=0),z[le]=B(X[le],X[de],X[ce]);const G=[];let Z,K=z.concat();for(let le=0,we=R;le<we;le++){const de=N[le];Z=[];for(let ce=0,ye=de.length,Fe=ye-1,Te=ce+1;ce<ye;ce++,Fe++,Te++)Fe===ye&&(Fe=0),Te===ye&&(Te=0),Z[ce]=B(de[ce],de[Fe],de[Te]);G.push(Z),K=K.concat(Z)}let se;if(v===0)se=zr.triangulateShape(X,N);else{const le=[],we=[];for(let de=0;de<v;de++){const ce=de/v,ye=p*Math.cos(ce*Math.PI/2),Fe=m*Math.sin(ce*Math.PI/2)+_;for(let Te=0,Ze=X.length;Te<Ze;Te++){const Ve=j(X[Te],z[Te],Fe);Se(Ve.x,Ve.y,-ye),ce===0&&le.push(Ve)}for(let Te=0,Ze=R;Te<Ze;Te++){const Ve=N[Te];Z=G[Te];const Qe=[];for(let Y=0,vt=Ve.length;Y<vt;Y++){const it=j(Ve[Y],Z[Y],Fe);Se(it.x,it.y,-ye),ce===0&&Qe.push(it)}ce===0&&we.push(Qe)}}se=zr.triangulateShape(le,we)}const F=se.length,ne=m+_;for(let le=0;le<I;le++){const we=u?j(b[le],K[le],ne):b[le];M?(x.copy(w.normals[0]).multiplyScalar(we.x),T.copy(w.binormals[0]).multiplyScalar(we.y),S.copy(y[0]).add(x).add(T),Se(S.x,S.y,S.z)):Se(we.x,we.y,0)}for(let le=1;le<=h;le++)for(let we=0;we<I;we++){const de=u?j(b[we],K[we],ne):b[we];M?(x.copy(w.normals[le]).multiplyScalar(de.x),T.copy(w.binormals[le]).multiplyScalar(de.y),S.copy(y[le]).add(x).add(T),Se(S.x,S.y,S.z)):Se(de.x,de.y,f/h*le)}for(let le=v-1;le>=0;le--){const we=le/v,de=p*Math.cos(we*Math.PI/2),ce=m*Math.sin(we*Math.PI/2)+_;for(let ye=0,Fe=X.length;ye<Fe;ye++){const Te=j(X[ye],z[ye],ce);Se(Te.x,Te.y,f+de)}for(let ye=0,Fe=N.length;ye<Fe;ye++){const Te=N[ye];Z=G[ye];for(let Ze=0,Ve=Te.length;Ze<Ve;Ze++){const Qe=j(Te[Ze],Z[Ze],ce);M?Se(Qe.x,Qe.y+y[h-1].y,y[h-1].x+de):Se(Qe.x,Qe.y,f+de)}}}ve(),he();function ve(){const le=r.length/3;if(u){let we=0,de=I*we;for(let ce=0;ce<F;ce++){const ye=se[ce];nt(ye[2]+de,ye[1]+de,ye[0]+de)}we=h+v*2,de=I*we;for(let ce=0;ce<F;ce++){const ye=se[ce];nt(ye[0]+de,ye[1]+de,ye[2]+de)}}else{for(let we=0;we<F;we++){const de=se[we];nt(de[2],de[1],de[0])}for(let we=0;we<F;we++){const de=se[we];nt(de[0]+I*h,de[1]+I*h,de[2]+I*h)}}i.addGroup(le,r.length/3-le,0)}function he(){const le=r.length/3;let we=0;ge(X,we),we+=X.length;for(let de=0,ce=N.length;de<ce;de++){const ye=N[de];ge(ye,we),we+=ye.length}i.addGroup(le,r.length/3-le,1)}function ge(le,we){let de=le.length;for(;--de>=0;){const ce=de;let ye=de-1;ye<0&&(ye=le.length-1);for(let Fe=0,Te=h+v*2;Fe<Te;Fe++){const Ze=I*Fe,Ve=I*(Fe+1),Qe=we+ce+Ze,Y=we+ye+Ze,vt=we+ye+Ve,it=we+ce+Ve;Ie(Qe,Y,vt,it)}}}function Se(le,we,de){l.push(le),l.push(we),l.push(de)}function nt(le,we,de){tt(le),tt(we),tt(de);const ce=r.length/3,ye=g.generateTopUV(i,r,ce-3,ce-2,ce-1);Ye(ye[0]),Ye(ye[1]),Ye(ye[2])}function Ie(le,we,de,ce){tt(le),tt(we),tt(ce),tt(we),tt(de),tt(ce);const ye=r.length/3,Fe=g.generateSideWallUV(i,r,ye-6,ye-3,ye-2,ye-1);Ye(Fe[0]),Ye(Fe[1]),Ye(Fe[3]),Ye(Fe[1]),Ye(Fe[2]),Ye(Fe[3])}function tt(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function Ye(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return kE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vh[r.type]().fromJSON(r)),new sc(i,e.options)}}const zE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new xe(s,o),new xe(a,l),new xe(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[r*3],p=e[r*3+1],m=e[r*3+2],_=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-f),new xe(u,1-m),new xe(_,1-d)]:[new xe(a,1-l),new xe(h,1-f),new xe(p,1-m),new xe(v,1-d)]}};function kE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fm extends Nm{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fm(e.radius,e.detail)}}class pn extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,u=t/l,p=[],m=[],_=[],v=[];for(let d=0;d<h;d++){const g=d*u-o;for(let y=0;y<c;y++){const M=y*f-s;m.push(M,-g,0),_.push(0,0,1),v.push(y/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const y=g+c*d,M=g+c*(d+1),w=g+1+c*(d+1),T=g+1+c*d;p.push(y,M,T),p.push(M,w,T)}this.setIndex(p),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.width,e.height,e.widthSegments,e.heightSegments)}}class qh extends Ot{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const u=(t-e)/r,p=new D,m=new xe;for(let _=0;_<=r;_++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let _=0;_<r;_++){const v=_*(i+1);for(let d=0;d<i;d++){const g=d+v,y=g,M=g+i+1,w=g+i+2,T=g+1;a.push(y,M,T),a.push(M,w,T)}}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Om extends Ot{constructor(e=new Ta([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(s,3)),this.setAttribute("uv",new at(o,2));function c(h){const f=r.length/3,u=h.extractPoints(t);let p=u.shape;const m=u.holes;zr.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,d=m.length;v<d;v++){const g=m[v];zr.isClockWise(g)===!0&&(m[v]=g.reverse())}const _=zr.triangulateShape(p,m);for(let v=0,d=m.length;v<d;v++){const g=m[v];p=p.concat(g)}for(let v=0,d=p.length;v<d;v++){const g=p[v];r.push(g.x,g.y,0),s.push(0,0,1),o.push(g.x,g.y)}for(let v=0,d=_.length;v<d;v++){const g=_[v],y=g[0]+f,M=g[1]+f,w=g[2]+f;i.push(y,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return BE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new Om(i,e.curveSegments)}}function BE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class ot extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new D,u=new D,p=[],m=[],_=[],v=[];for(let d=0;d<=i;d++){const g=[],y=d/i,M=o+y*a,w=e*Math.cos(M),T=Math.sqrt(e*e-w*w);let x=0;d===0&&o===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const P=S/t,b=r+P*s;f.x=-T*Math.cos(b),f.y=w,f.z=T*Math.sin(b),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),v.push(P+x,1-y),g.push(c++)}h.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const y=h[d][g+1],M=h[d][g],w=h[d+1][g],T=h[d+1][g+1];(d!==0||o>0)&&p.push(y,M,T),(d!==i-1||l<Math.PI)&&p.push(M,w,T)}this.setIndex(p),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ot(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class co extends Ot{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],h=[],f=[],u=new D,p=new D,m=new D;for(let _=0;_<=i;_++){const v=o+_/i*a;for(let d=0;d<=r;d++){const g=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),c.push(p.x,p.y,p.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),f.push(d/r),f.push(_/i)}}for(let _=1;_<=i;_++)for(let v=1;v<=r;v++){const d=(r+1)*_+v-1,g=(r+1)*(_-1)+v-1,y=(r+1)*(_-1)+v,M=(r+1)*_+v;l.push(d,g,M),l.push(g,y,M)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class zm extends Ot{constructor(e=new Vy(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new xe;let h=new D;const f=[],u=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(p,2));function _(){for(let y=0;y<t;y++)v(y);v(s===!1?t:0),g(),d()}function v(y){h=e.getPointAt(y/t,h);const M=o.normals[y],w=o.binormals[y];for(let T=0;T<=r;T++){const x=T/r*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*M.x+S*w.x,l.y=P*M.y+S*w.y,l.z=P*M.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let M=1;M<=r;M++){const w=(r+1)*(y-1)+(M-1),T=(r+1)*y+(M-1),x=(r+1)*y+M,S=(r+1)*(y-1)+M;m.push(w,T,S),m.push(T,x,S)}}function g(){for(let y=0;y<=t;y++)for(let M=0;M<=r;M++)c.x=y/t,c.y=M/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new zm(new vh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function xa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Xv(r))r.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Xv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Zn(n){const e={};for(let t=0;t<n.length;t++){const i=xa(n[t]);for(const r in i)e[r]=i[r]}return e}function Xv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function GE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const Ql={clone:xa,merge:Zn};var HE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=HE,this.fragmentShader=VE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xa(e.uniforms),this.uniformsGroups=GE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(r.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ky extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ki extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class WE extends sr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Vh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yv extends sr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ne(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class XE extends sr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Vh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class YE extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qE extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $h extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Jy extends $h{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const id=new yt,qv=new D,$v=new D;class Qy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $l,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;qv.setFromMatrixPosition(e.matrixWorld),t.position.copy(qv),$v.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($v),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){id.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(id,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ql||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const eu=new D,tu=new di,ar=new D;class jy extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eu,tu,ar),ar.x===1&&ar.y===1&&ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,ar.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(eu,tu,ar),ar.x===1&&ar.y===1&&ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,ar.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const is=new D,Zv=new xe,Kv=new xe;class wi extends jy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=r0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return r0*2*Math.atan(Math.tan(Pf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Zv,Kv),t.subVectors(Kv,Zv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $E extends Qy{constructor(){super(new wi(90,1,.5,500)),this.isPointLightShadow=!0}}class nu extends $h{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new $E}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class km extends jy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ZE extends Qy{constructor(){super(new km(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class c0 extends $h{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new ZE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Io=-90,No=1;class u0 extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new wi(Io,No,e,t);r.layers=this.layers,this.add(r);const s=new wi(Io,No,e,t);s.layers=this.layers,this.add(s);const o=new wi(Io,No,e,t);o.layers=this.layers,this.add(o);const a=new wi(Io,No,e,t);a.layers=this.layers,this.add(a);const l=new wi(Io,No,e,t);l.layers=this.layers,this.add(l);const c=new wi(Io,No,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ql)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class KE extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class JE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=QE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function QE(){this._document.hidden===!1&&this.reset()}const Jv=new yt;class jE{constructor(e,t,i=0,r=1/0){this.ray=new Yh(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Rm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jv),this}intersectObject(e,t=!0,i=[]){return h0(e,this,i,t),i.sort(Qv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)h0(e[r],this,i,t);return i.sort(Qv),i}}function Qv(n,e){return n.distance-e.distance}function h0(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)h0(s[o],e,t,!0)}}function jv(n,e,t,i){const r=e3(i);switch(t){case yy:return n*e;case Em:return n*e/r.components*r.byteLength;case Tm:return n*e/r.components*r.byteLength;case ao:return n*e*2/r.components*r.byteLength;case Am:return n*e*2/r.components*r.byteLength;case My:return n*e*3/r.components*r.byteLength;case gr:return n*e*4/r.components*r.byteLength;case bm:return n*e*4/r.components*r.byteLength;case Ru:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lu:case Iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rp:case Lp:return Math.max(n,16)*Math.max(e,8)/4;case Cp:case Pp:return Math.max(n,8)*Math.max(e,8)/2;case Ip:case Np:case Up:case Fp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dp:case lh:case Op:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $p:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qp:case jp:case e0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case t0:case n0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ch:case i0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e3(n){switch(n){case Ei:case gy:return{byteLength:1,components:1};case Yl:case vy:case jn:return{byteLength:2,components:1};case Sm:case wm:return{byteLength:2,components:4};case Mr:case Mm:case ji:return{byteLength:4,components:1};case xy:case _y:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pm}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function eM(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function t3(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){const m=f[u],_=f[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){const _=f[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var n3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i3=`#ifdef USE_ALPHAHASH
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
#endif`,r3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l3=`#ifdef USE_AOMAP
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
#endif`,c3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u3=`#ifdef USE_BATCHING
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
#endif`,h3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m3=`#ifdef USE_IRIDESCENCE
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
#endif`,g3=`#ifdef USE_BUMPMAP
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
#endif`,v3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T3=`#define PI 3.141592653589793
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
} // validated`,A3=`vec3 transformedNormal = objectNormal;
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
#endif`,b3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L3="gl_FragColor = linearToOutputTexel( gl_FragColor );",I3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N3=`#ifdef USE_ENVMAP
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
#endif`,D3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U3=`#ifdef USE_ENVMAP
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
#endif`,F3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O3=`#ifdef USE_ENVMAP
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
#endif`,z3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H3=`#ifdef USE_GRADIENTMAP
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
}`,V3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q3=`#ifdef USE_ENVMAP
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
#endif`,$3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q3=`PhysicalMaterial material;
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
#endif`,j3=`uniform sampler2D dfgLUT;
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
}`,eT=`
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
#endif`,tT=`#if defined( RE_IndirectDiffuse )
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
#endif`,nT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hT=`#if defined( USE_POINTS_UV )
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
#endif`,fT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mT=`#if defined( USE_MORPHCOLORS )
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
#endif`,gT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vT=`#ifdef USE_MORPHTARGETS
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
#endif`,xT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_T=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ST=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ET=`#ifdef USE_NORMALMAP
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
#endif`,TT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BT=`float getShadowMask() {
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
}`,GT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HT=`#ifdef USE_SKINNING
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
#endif`,VT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WT=`#ifdef USE_SKINNING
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
#endif`,XT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$T=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZT=`#ifdef USE_TRANSMISSION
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
#endif`,KT=`#ifdef USE_TRANSMISSION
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
#endif`,JT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nA=`uniform sampler2D t2D;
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
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rA=`uniform float backgroundBlurriness;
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
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aA=`#include <common>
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
}`,lA=`#if DEPTH_PACKING == 3200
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
}`,cA=`#define DISTANCE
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
}`,uA=`#define DISTANCE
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
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dA=`uniform float scale;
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
}`,pA=`uniform vec3 diffuse;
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
}`,mA=`#include <common>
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
}`,gA=`uniform vec3 diffuse;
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
}`,vA=`#define LAMBERT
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
}`,xA=`#define LAMBERT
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
}`,_A=`#define MATCAP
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
}`,yA=`#define MATCAP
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
}`,MA=`#define NORMAL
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
}`,SA=`#define NORMAL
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
}`,wA=`#define PHONG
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
}`,EA=`#define PHONG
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
}`,TA=`#define STANDARD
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
}`,AA=`#define STANDARD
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
}`,bA=`#define TOON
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
}`,CA=`#define TOON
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
}`,RA=`uniform float size;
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
}`,PA=`uniform vec3 diffuse;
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
}`,LA=`#include <common>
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
}`,IA=`uniform vec3 color;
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
}`,NA=`uniform float rotation;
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
}`,DA=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:n3,alphahash_pars_fragment:i3,alphamap_fragment:r3,alphamap_pars_fragment:s3,alphatest_fragment:o3,alphatest_pars_fragment:a3,aomap_fragment:l3,aomap_pars_fragment:c3,batching_pars_vertex:u3,batching_vertex:h3,begin_vertex:f3,beginnormal_vertex:d3,bsdfs:p3,iridescence_fragment:m3,bumpmap_pars_fragment:g3,clipping_planes_fragment:v3,clipping_planes_pars_fragment:x3,clipping_planes_pars_vertex:_3,clipping_planes_vertex:y3,color_fragment:M3,color_pars_fragment:S3,color_pars_vertex:w3,color_vertex:E3,common:T3,defaultnormal_vertex:A3,displacementmap_pars_vertex:b3,displacementmap_vertex:C3,emissivemap_fragment:R3,emissivemap_pars_fragment:P3,colorspace_fragment:L3,colorspace_pars_fragment:I3,envmap_fragment:N3,envmap_common_pars_fragment:D3,envmap_pars_fragment:U3,envmap_pars_vertex:F3,envmap_physical_pars_fragment:q3,envmap_vertex:O3,fog_vertex:z3,fog_pars_vertex:k3,fog_fragment:B3,fog_pars_fragment:G3,gradientmap_pars_fragment:H3,lightmap_pars_fragment:V3,lights_lambert_fragment:W3,lights_lambert_pars_fragment:X3,lights_pars_begin:Y3,lights_toon_fragment:$3,lights_toon_pars_fragment:Z3,lights_phong_fragment:K3,lights_phong_pars_fragment:J3,lights_physical_fragment:Q3,lights_physical_pars_fragment:j3,lights_fragment_begin:eT,lights_fragment_maps:tT,lights_fragment_end:nT,lightprobes_pars_fragment:iT,logdepthbuf_fragment:rT,logdepthbuf_pars_fragment:sT,logdepthbuf_pars_vertex:oT,logdepthbuf_vertex:aT,map_fragment:lT,map_pars_fragment:cT,map_particle_fragment:uT,map_particle_pars_fragment:hT,metalnessmap_fragment:fT,metalnessmap_pars_fragment:dT,morphinstance_vertex:pT,morphcolor_vertex:mT,morphnormal_vertex:gT,morphtarget_pars_vertex:vT,morphtarget_vertex:xT,normal_fragment_begin:_T,normal_fragment_maps:yT,normal_pars_fragment:MT,normal_pars_vertex:ST,normal_vertex:wT,normalmap_pars_fragment:ET,clearcoat_normal_fragment_begin:TT,clearcoat_normal_fragment_maps:AT,clearcoat_pars_fragment:bT,iridescence_pars_fragment:CT,opaque_fragment:RT,packing:PT,premultiplied_alpha_fragment:LT,project_vertex:IT,dithering_fragment:NT,dithering_pars_fragment:DT,roughnessmap_fragment:UT,roughnessmap_pars_fragment:FT,shadowmap_pars_fragment:OT,shadowmap_pars_vertex:zT,shadowmap_vertex:kT,shadowmask_pars_fragment:BT,skinbase_vertex:GT,skinning_pars_vertex:HT,skinning_vertex:VT,skinnormal_vertex:WT,specularmap_fragment:XT,specularmap_pars_fragment:YT,tonemapping_fragment:qT,tonemapping_pars_fragment:$T,transmission_fragment:ZT,transmission_pars_fragment:KT,uv_pars_fragment:JT,uv_pars_vertex:QT,uv_vertex:jT,worldpos_vertex:eA,background_vert:tA,background_frag:nA,backgroundCube_vert:iA,backgroundCube_frag:rA,cube_vert:sA,cube_frag:oA,depth_vert:aA,depth_frag:lA,distance_vert:cA,distance_frag:uA,equirect_vert:hA,equirect_frag:fA,linedashed_vert:dA,linedashed_frag:pA,meshbasic_vert:mA,meshbasic_frag:gA,meshlambert_vert:vA,meshlambert_frag:xA,meshmatcap_vert:_A,meshmatcap_frag:yA,meshnormal_vert:MA,meshnormal_frag:SA,meshphong_vert:wA,meshphong_frag:EA,meshphysical_vert:TA,meshphysical_frag:AA,meshtoon_vert:bA,meshtoon_frag:CA,points_vert:RA,points_frag:PA,shadow_vert:LA,shadow_frag:IA,sprite_vert:NA,sprite_frag:DA},He={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},dr={basic:{uniforms:Zn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Zn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Zn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Zn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Zn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ne(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Zn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Zn([He.points,He.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Zn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Zn([He.common,He.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Zn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Zn([He.sprite,He.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Zn([He.common,He.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Zn([He.lights,He.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};dr.physical={uniforms:Zn([dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const iu={r:0,b:0,g:0},UA=new yt,tM=new ut;tM.set(-1,0,0,0,1,0,0,0,1);function FA(n,e,t,i,r,s){const o=new Ne(0);let a=r===!0?0:1,l,c,h=null,f=0,u=null;function p(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const M=g.backgroundBlurriness>0;y=e.get(y,M)}return y}function m(g){let y=!1;const M=p(g);M===null?v(o,a):M&&M.isColor&&(v(M,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(g,y){const M=p(y);M&&M.isCubeTexture?(c===void 0&&(c=new je(new fi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:xa(dr.backgroundCube.uniforms),vertexShader:dr.backgroundCube.vertexShader,fragmentShader:dr.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(UA.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tM),c.material.toneMapped=Et.getTransfer(M.colorSpace)!==Lt,(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new je(new pn(2,2),new mn({name:"BackgroundMaterial",uniforms:xa(dr.background.uniforms),vertexShader:dr.background.vertexShader,fragmentShader:dr.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Et.getTransfer(M.colorSpace)!==Lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(iu,Zy(n)),t.buffers.color.setClear(iu.r,iu.g,iu.b,y,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:_,dispose:d}}function OA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(N,U,C,R,X){let j=!1;const I=f(N,R,C,U);s!==I&&(s=I,c(s.object)),j=p(N,R,C,X),j&&m(N,R,C,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(N,U,C,R),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,U,C,R){const X=R.wireframe===!0;let j=i[U.id];j===void 0&&(j={},i[U.id]=j);const I=N.isInstancedMesh===!0?N.id:0;let B=j[I];B===void 0&&(B={},j[I]=B);let z=B[C.id];z===void 0&&(z={},B[C.id]=z);let G=z[X];return G===void 0&&(G=u(l()),z[X]=G),G}function u(N){const U=[],C=[],R=[];for(let X=0;X<t;X++)U[X]=0,C[X]=0,R[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:R,object:N,attributes:{},index:null}}function p(N,U,C,R){const X=s.attributes,j=U.attributes;let I=0;const B=C.getAttributes();for(const z in B)if(B[z].location>=0){const Z=X[z];let K=j[z];if(K===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),Z===void 0||Z.attribute!==K||K&&Z.data!==K.data)return!0;I++}return s.attributesNum!==I||s.index!==R}function m(N,U,C,R){const X={},j=U.attributes;let I=0;const B=C.getAttributes();for(const z in B)if(B[z].location>=0){let Z=j[z];Z===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor));const K={};K.attribute=Z,Z&&Z.data&&(K.data=Z.data),X[z]=K,I++}s.attributes=X,s.attributesNum=I,s.index=R}function _(){const N=s.newAttributes;for(let U=0,C=N.length;U<C;U++)N[U]=0}function v(N){d(N,0)}function d(N,U){const C=s.newAttributes,R=s.enabledAttributes,X=s.attributeDivisors;C[N]=1,R[N]===0&&(n.enableVertexAttribArray(N),R[N]=1),X[N]!==U&&(n.vertexAttribDivisor(N,U),X[N]=U)}function g(){const N=s.newAttributes,U=s.enabledAttributes;for(let C=0,R=U.length;C<R;C++)U[C]!==N[C]&&(n.disableVertexAttribArray(C),U[C]=0)}function y(N,U,C,R,X,j,I){I===!0?n.vertexAttribIPointer(N,U,C,X,j):n.vertexAttribPointer(N,U,C,R,X,j)}function M(N,U,C,R){_();const X=R.attributes,j=C.getAttributes(),I=U.defaultAttributeValues;for(const B in j){const z=j[B];if(z.location>=0){let G=X[B];if(G===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){const Z=G.normalized,K=G.itemSize,se=e.get(G);if(se===void 0)continue;const F=se.buffer,ne=se.type,ve=se.bytesPerElement,he=ne===n.INT||ne===n.UNSIGNED_INT||G.gpuType===Mm;if(G.isInterleavedBufferAttribute){const ge=G.data,Se=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,nt=G.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ie=0;Ie<z.locationSize;Ie++)d(z.location+Ie,ge.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ie=0;Ie<z.locationSize;Ie++)v(z.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,F);for(let Ie=0;Ie<z.locationSize;Ie++)y(z.location+Ie,K/z.locationSize,ne,Z,Se*ve,(nt+K/z.locationSize*Ie)*ve,he)}else{if(G.isInstancedBufferAttribute){for(let ge=0;ge<z.locationSize;ge++)d(z.location+ge,G.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ge=0;ge<z.locationSize;ge++)v(z.location+ge);n.bindBuffer(n.ARRAY_BUFFER,F);for(let ge=0;ge<z.locationSize;ge++)y(z.location+ge,K/z.locationSize,ne,Z,K*ve,K/z.locationSize*ge*ve,he)}}else if(I!==void 0){const Z=I[B];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(z.location,Z);break;case 3:n.vertexAttrib3fv(z.location,Z);break;case 4:n.vertexAttrib4fv(z.location,Z);break;default:n.vertexAttrib1fv(z.location,Z)}}}}g()}function w(){P();for(const N in i){const U=i[N];for(const C in U){const R=U[C];for(const X in R){const j=R[X];for(const I in j)h(j[I].object),delete j[I];delete R[X]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const C in U){const R=U[C];for(const X in R){const j=R[X];for(const I in j)h(j[I].object),delete j[I];delete R[X]}}delete i[N.id]}function x(N){for(const U in i){const C=i[U];for(const R in C){const X=C[R];if(X[N.id]===void 0)continue;const j=X[N.id];for(const I in j)h(j[I].object),delete j[I];delete X[N.id]}}}function S(N){for(const U in i){const C=i[U],R=N.isInstancedMesh===!0?N.id:0,X=C[R];if(X!==void 0){for(const j in X){const I=X[j];for(const B in I)h(I[B].object),delete I[B];delete X[j]}delete C[R],Object.keys(C).length===0&&delete i[U]}}}function P(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:v,disableUnusedAttributes:g}}function zA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function kA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==gr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ei&&x!==ji&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:T}}function BA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ls,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||r;return r=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){const m=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,d=n.get(f);if(!r||m===null||m.length===0||s&&!v)s?h(null):c();else{const g=s?0:i,y=g*4;let M=d.clippingState||null;l.value=M,M=h(m,u,y,p);for(let w=0;w!==y;++w)M[w]=t[w];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,m){const _=f!==null?f.length:0;let v=null;if(_!==0){if(v=l.value,m!==!0||v===null){const d=p+_*4,g=u.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let y=0,M=p;y!==_;++y,M+=4)o.copy(f[y]).applyMatrix4(g,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}class Bm extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fi(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:xa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Js});s.uniforms.tEquirect.value=t;const o=new je(r,s),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=ai),new u0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const e1=256,GA=3,HA=20,nM=256,iM=16,VA=3,WA=new D,XA=new Ne;class jl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new u0(1,10,null),this._boxMesh=new je(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=WA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(XA));const v=new u0(i,r,h);return v.position.copy(a),v.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(e1,D2(e))}_fromTexture(e,t){e.mapping===da||e.mapping===Wl?this._setSize(e.image.length===0?e1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=t1(e,!1,!1),i=Math.log2(e)-GA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=t1(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===da||e.mapping===Wl?(this._cubemapMaterial===null&&(this._cubemapMaterial=i1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YA(),this._integrationMaterial=qA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/iM);for(let o=0;o<=i;o++){const a=jl.lodToRoughness(o,i);if(o>i-VA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(nM*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$A());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function t1(n,e,t){return new Bm(n,{minFilter:ps,generateMipmaps:e,type:jn,colorSpace:uh,depthBuffer:t})}function oc(n,e,t){return new mn({name:n,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:In,blending:Js,depthTest:!1,depthWrite:!1})}function YA(){return oc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nM}u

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
	`)}function qA(){return oc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iM}},`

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
	`)}function $A(){return oc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HA}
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
	`)}function n1(){return oc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function i1(){return oc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ZA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===Af||p===bf)if(e.has(u)){const m=e.get(u).texture;return a(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const _=new Bm(m.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,m=p===Af||p===bf,_=p===da||p===Wl;if(m||_){let v=t.get(u);const d=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new jl(n)),v=m?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{const g=u.image;return m&&g&&g.height>0||_&&g&&l(g)?(i===null&&(i=new jl(n)),v=m?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",h),v.texture):null}}}return u}function a(u,p){return p===Af?u.mapping=da:p===bf&&(u.mapping=Wl),u}function l(u){let p=0;const m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function c(u){const p=u.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function KA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Nu("WebGLRenderer: "+i+" extension not supported."),r}}}function JA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(m){const _=m.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function f(m){const _=m.index,v=m.attributes.position;let d=0;if(v===void 0)return;const g=_!==null?_.array.length:v.array.length/3-1,y=v.count>=65535?Iy:Ly,M=new y(Math.ceil(g/3)*6,1),w=M.array;if(_!==null){const x=_.array;d=_.version;for(let S=0,P=0;S<g;S+=3){const b=x[S+0],N=x[S+1],U=x[S+2];w[P++]=b,w[P++]=N,w[P++]=N,w[P++]=U,w[P++]=U,w[P++]=b}}else{d=v.version;for(let x=0,S=0;x<g;x+=3){const P=x+0,b=x+1,N=x+2;w[S++]=P,w[S++]=b,w[S++]=b,w[S++]=N,w[S++]=N,w[S++]=P}}M.version=d;const T=s.get(m);T&&e.remove(T),s.set(m,M)}function u(m){const _=s.get(m);if(_){const v=m.index;v!==null&&_.version<v.version&&f(m)}else f(m);return s.get(m)}function p(){for(const m in r){const _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function QA(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,s,f*o),t.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,f*o,p),t.update(u,i,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,p);let _=0;for(let v=0;v<p;v++)_+=u[v];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:At("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function eb(n,e,t){const i=new WeakMap,r=new Yt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),v===!0&&(M=3);let w=a.attributes.position.count*M,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const x=new Float32Array(w*T*4*f),S=new Ry(x,w,T,f);S.type=ji,S.needsUpdate=!0;const P=M*4;for(let N=0;N<f;N++){const U=d[N],C=g[N],R=y[N],X=w*T*4*N;for(let j=0;j<U.count;j++){const I=j*P;m===!0&&(r.fromBufferAttribute(U,j),x[X+I+0]=r.x,x[X+I+1]=r.y,x[X+I+2]=r.z,x[X+I+3]=0),_===!0&&(r.fromBufferAttribute(C,j),x[X+I+4]=r.x,x[X+I+5]=r.y,x[X+I+6]=r.z,x[X+I+7]=0),v===!0&&(r.fromBufferAttribute(R,j),x[X+I+8]=r.x,x[X+I+9]=r.y,x[X+I+10]=r.z,x[X+I+11]=R.itemSize===4?r.w:1)}}u={count:f,texture:S,size:new xe(w,T)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function tb(n,e,t,i,r){let s=new WeakMap;function o(c){const h=r.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function a(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const nb={[mm]:"LINEAR_TONE_MAPPING",[gm]:"REINHARD_TONE_MAPPING",[vm]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[_m]:"AGX_TONE_MAPPING",[ym]:"NEUTRAL_TONE_MAPPING",[xm]:"CUSTOM_TONE_MAPPING"};function ib(n,e,t,i,r,s){const o=new ei(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Ot;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));const f=new Ky({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new je(h,f),p=new km(-1,1,1,-1,0,1);let m=null,_=null,v=!1,d,g=null,y=[],M=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let x=0;x<y.length;x++){const S=y[x];S.setSize&&S.setSize(w,T)}},this.setEffects=function(w){y=w,M=y.length>0&&y[0].isRenderPass===!0;const T=o.width,x=o.height;y.length>0&&a===null&&(a=new ei(T,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new ei(T,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ga(T,x),s===!0&&(c.format=ms,c.type=pa)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<y.length;P++){const b=y[P];b.setSize&&b.setSize(T,x),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(w,T){if(v||w.toneMapping===Gr&&y.length===0)return!1;if(g=T,T!==null){const x=T.width,S=T.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=Gr,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=d,v=!0;let x=o,S=a;for(let P=0;P<y.length;P++){const b=y[P];b.enabled!==!1&&(b.render(w,S,x,T),b.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,f.defines={},Et.getTransfer(m)===Lt&&(f.defines.SRGB_TRANSFER="");const P=nb[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(g),w.render(u,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const rM=new Vn,sM=new ga(1,1),oM=new Oy(1),aM=new Ry,lM=new B2,cM=new Fy,r1=[],s1=[],o1=new Float32Array(16),a1=new Float32Array(9),l1=new Float32Array(4);function Aa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=r1[r];if(s===void 0&&(s=new Float32Array(r),r1[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function yn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zh(n,e){let t=s1[e];t===void 0&&(t=new Int32Array(e),s1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function lb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,i))return;l1.set(i),n.uniformMatrix2fv(this.addr,!1,l1),Mn(t,i)}}function cb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,i))return;a1.set(i),n.uniformMatrix3fv(this.addr,!1,a1),Mn(t,i)}}function ub(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,i))return;o1.set(i),n.uniformMatrix4fv(this.addr,!1,o1),Mn(t,i)}}function hb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function mb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function Kh(n){return n.version===0&&(n.compareFunction=Ey,n.needsUpdate=!0),n}function _b(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Kh(sM):s=rM,t.setTexture2D(e||s,r)}function yb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||lM,r)}function Mb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Kh(oM):s=cM,t.setTextureCube(e||s,r)}function Sb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||aM,r)}function wb(n){switch(n){case 5126:return rb;case 35664:return sb;case 35665:return ob;case 35666:return ab;case 35674:return lb;case 35675:return cb;case 35676:return ub;case 5124:case 35670:return hb;case 35667:case 35671:return fb;case 35668:case 35672:return db;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return vb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}function Eb(n,e){n.uniform1fv(this.addr,e)}function Tb(n,e){const t=Aa(e,this.size,2);n.uniform2fv(this.addr,t)}function Ab(n,e){const t=Aa(e,this.size,3);n.uniform3fv(this.addr,t)}function bb(n,e){const t=Aa(e,this.size,4);n.uniform4fv(this.addr,t)}function Cb(n,e){const t=Aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rb(n,e){const t=Aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Pb(n,e){const t=Aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lb(n,e){n.uniform1iv(this.addr,e)}function Ib(n,e){n.uniform2iv(this.addr,e)}function Nb(n,e){n.uniform3iv(this.addr,e)}function Db(n,e){n.uniform4iv(this.addr,e)}function Ub(n,e){n.uniform1uiv(this.addr,e)}function Fb(n,e){n.uniform2uiv(this.addr,e)}function Ob(n,e){n.uniform3uiv(this.addr,e)}function zb(n,e){n.uniform4uiv(this.addr,e)}function kb(n,e,t){const i=this.cache,r=e.length,s=Zh(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Kh(sM):o=rM;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Bb(n,e,t){const i=this.cache,r=e.length,s=Zh(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||lM,s[o])}function Gb(n,e,t){const i=this.cache,r=e.length,s=Zh(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Kh(oM):o=cM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Hb(n,e,t){const i=this.cache,r=e.length,s=Zh(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||aM,s[o])}function Vb(n){switch(n){case 5126:return Eb;case 35664:return Tb;case 35665:return Ab;case 35666:return bb;case 35674:return Cb;case 35675:return Rb;case 35676:return Pb;case 5124:case 35670:return Lb;case 35667:case 35671:return Ib;case 35668:case 35672:return Nb;case 35669:case 35673:return Db;case 5125:return Ub;case 36294:return Fb;case 36295:return Ob;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Hb}}class Wb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wb(t.type)}}class Xb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vb(t.type)}}class Yb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const rd=/(\w+)(\])?(\[|\.)?/g;function c1(n,e){n.seq.push(e),n.map[e.id]=e}function qb(n,e,t){const i=n.name,r=i.length;for(rd.lastIndex=0;;){const s=rd.exec(i),o=rd.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){c1(t,c===void 0?new Wb(a,n,e):new Xb(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Yb(a),c1(t,f)),t=f}}}class Du{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function u1(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $b=37297;let Zb=0;function Kb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const h1=new ut;function Jb(n){Et._getMatrix(h1,Et.workingColorSpace,n);const e=`mat3( ${h1.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case hh:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function f1(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Kb(n.getShaderSource(e),a)}else return s}function Qb(n,e){const t=Jb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jb={[mm]:"Linear",[gm]:"Reinhard",[vm]:"Cineon",[Wh]:"ACESFilmic",[_m]:"AgX",[ym]:"Neutral",[xm]:"Custom"};function eC(n,e){const t=jb[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ru=new D;function tC(){Et.getLuminanceCoefficients(ru);const n=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nC(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function iC(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rC(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ll(n){return n!==""}function d1(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function p1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sC=/^[ \t]*#include +<([\w\d./]+)>/gm;function f0(n){return n.replace(sC,oC)}function oC(n,e){const t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return f0(t)}const aC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m1(n){return n.replace(aC,lC)}function lC(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function g1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const cC={[Cu]:"SHADOWMAP_TYPE_PCF",[ol]:"SHADOWMAP_TYPE_VSM"};function uC(n){return cC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const hC={[Wl]:"ENVMAP_MODE_REFRACTION"};function fC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const dC={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[x2]:"ENVMAP_BLENDING_MIX",[_2]:"ENVMAP_BLENDING_ADD"};function pC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dC[n.combine]||"ENVMAP_BLENDING_NONE"}function mC(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=uC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fC(t),f=pC(t),u=nC(t),p=iC(s),m=r.createProgram();let _,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ll).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ll).join(`
`),v.length>0&&(v+=`
`)):(_=[g1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),v=[g1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gr?"#define TONE_MAPPING":"",t.toneMapping!==Gr?gt.tonemapping_pars_fragment:"",t.toneMapping!==Gr?eC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Qb("linearToOutputTexel",t.outputColorSpace),tC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ll).join(`
`)),o=f0(o),o=d1(o,t),o=p1(o,t),a=f0(a),a=d1(a,t),a=p1(a,t),o=m1(o),a=m1(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===uv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+_+o,y=d+v+a,M=u1(r,r.VERTEX_SHADER,g),w=u1(r,r.FRAGMENT_SHADER,y);r.attachShader(m,M),r.attachShader(m,w),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(b){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",U=r.getShaderInfoLog(M)||"",C=r.getShaderInfoLog(w)||"",R=N.trim(),X=U.trim(),j=C.trim();let I=!0,B=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,w);else{const z=f1(r,M,"vertex"),G=f1(r,w,"fragment");At("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+R+`
`+z+`
`+G)}else R!==""?lt("WebGLProgram: Program Info Log:",R):(X===""||j==="")&&(B=!1);B&&(b.diagnostics={runnable:I,programLog:R,vertexShader:{log:X,prefix:_},fragmentShader:{log:j,prefix:v}})}r.deleteShader(M),r.deleteShader(w),x=new Du(r,m),S=rC(r,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,$b)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}let gC=0;class vC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new xC(e),t.set(e,i)),i}}class xC{constructor(e){this.id=gC++,this.code=e,this.usedTimes=0}}function _C(n){return n===ao||n===lh||n===ch}function yC(n,e,t,i,r,s){const o=new Rm,a=new vC,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,P,b,N,U){const C=b.fog,R=N.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||X,j),B=u[x.type];let z=i.precision;x.precision!==null&&(z=i.getMaxPrecision(x.precision),z!==x.precision&&lt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));const G=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Z=G!==void 0?G.length:0;let K=0;R.morphAttributes.position!==void 0&&(K=1),R.morphAttributes.normal!==void 0&&(K=2),R.morphAttributes.color!==void 0&&(K=3);let se,F,ne,ve;if(B){const Ae=dr[B];se=Ae.vertexShader,F=Ae.fragmentShader}else{se=x.vertexShader,F=x.fragmentShader;const Ae=a.getVertexShaderStage(x),pt=a.getFragmentShaderStage(x);a.update(x,Ae,pt),ne=Ae.id,ve=pt.id}const he=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,nt=N.isBatchedMesh===!0,Ie=!!x.map,tt=!!x.matcap,Ye=!!I,le=Ye&&I.isPMREMTexture===!0,we=!!x.aoMap,de=!!x.lightMap,ce=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Fe=!!x.displacementMap,Te=!!x.emissiveMap,Ze=!!x.metalnessMap,Ve=!!x.roughnessMap,Qe=x.anisotropy>0,Y=x.clearcoat>0,vt=x.diffuseRoughness>0,it=x.dispersion>0,dt=x.retroreflectivity>0,Pe=x.iridescence>0,ct=x.sheen>0,Oe=x.transmission>0,Xe=Qe&&!!x.anisotropyMap,L=Y&&!!x.clearcoatMap,A=Y&&!!x.clearcoatNormalMap,ee=Y&&!!x.clearcoatRoughnessMap,_e=vt&&!!x.diffuseRoughnessMap,me=Pe&&!!x.iridescenceMap,be=Pe&&!!x.iridescenceThicknessMap,Ce=ct&&!!x.sheenColorMap,fe=ct&&!!x.sheenRoughnessMap,pe=!!x.specularMap,Ee=!!x.specularColorMap,H=!!x.specularIntensityMap,ue=Oe&&!!x.transmissionMap,k=Oe&&!!x.thicknessMap,ie=!!x.gradientMap,re=!!x.alphaMap,O=x.alphaTest>0,Q=!!x.alphaHash,oe=!!x.extensions;let $=Gr;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&($=n.toneMapping);const Me=le?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,We={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:F,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:nt,batchingColor:nt&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:tt,envMap:Ye,envMapMode:Ye&&I.mapping,envMapPMREM:le,envMapMaxLod:le?Me.length-1:null,envMapSize:le?Me[0].width:null,aoMap:we,lightMap:de,bumpMap:ce,normalMap:ye,displacementMap:Fe,emissiveMap:Te,normalMapObjectSpace:ye&&x.normalMapType===S2,normalMapTangentSpace:ye&&x.normalMapType===ma,packedNormalMap:ye&&x.normalMapType===ma&&_C(x.normalMap.format),metalnessMap:Ze,roughnessMap:Ve,anisotropy:Qe,anisotropyMap:Xe,clearcoat:Y,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:vt,diffuseRoughnessMap:_e,dispersion:it,retroreflection:dt,iridescence:Pe,iridescenceMap:me,iridescenceThicknessMap:be,sheen:ct,sheenColorMap:Ce,sheenRoughnessMap:fe,specularMap:pe,specularColorMap:Ee,specularIntensityMap:H,transmission:Oe,transmissionMap:ue,thicknessMap:k,gradientMap:ie,opaque:x.transparent===!1&&x.blending===yl&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:O,alphaHash:Q,combine:x.combine,mapUv:Ie&&p(x.map.channel),aoMapUv:we&&p(x.aoMap.channel),lightMapUv:de&&p(x.lightMap.channel),bumpMapUv:ce&&p(x.bumpMap.channel),normalMapUv:ye&&p(x.normalMap.channel),displacementMapUv:Fe&&p(x.displacementMap.channel),emissiveMapUv:Te&&p(x.emissiveMap.channel),metalnessMapUv:Ze&&p(x.metalnessMap.channel),roughnessMapUv:Ve&&p(x.roughnessMap.channel),anisotropyMapUv:Xe&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:fe&&p(x.sheenRoughnessMap.channel),specularMapUv:pe&&p(x.specularMap.channel),specularColorMapUv:Ee&&p(x.specularColorMap.channel),specularIntensityMapUv:H&&p(x.specularIntensityMap.channel),transmissionMapUv:ue&&p(x.transmissionMap.channel),thicknessMapUv:k&&p(x.thicknessMap.channel),alphaMapUv:re&&p(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ye||Qe),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Ie||re),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:K,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Lt,decodeVideoTextureEmissive:Te&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===In,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(v(S,x),d(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function d(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){const S=u[x.type];let P;if(S){const b=dr[S];P=Ql.clone(b.uniforms)}else P=x.uniforms;return P}function y(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new mC(n,S,x,r),c.push(P),h.set(S,P)),P}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:g,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function MC(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function SC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function v1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function x1(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,_,v,d){let g=n[e];return g===void 0?(g={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:v,group:d},n[e]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=m,g.materialVariant=o(u),g.groupOrder=_,g.renderOrder=u.renderOrder,g.z=v,g.group=d),e++,g}function l(u,p,m,_,v,d,g){g.reversedDepth===!0&&(v=-v);const y=a(u,p,m,_,v,d);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(u,p,m,_,v,d){const g=a(u,p,m,_,v,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function h(u,p){t.length>1&&t.sort(u||SC),i.length>1&&i.sort(p||v1),r.length>1&&r.sort(p||v1)}function f(){for(let u=e,p=n.length;u<p;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function wC(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new x1,n.set(i,[o])):r>=s.length?(o=new x1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function EC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ne};break;case"SpotLight":t={position:new D,direction:new D,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function TC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let AC=0;function bC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function CC(n){const e=new EC,t=TC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const r=new D,s=new yt,o=new yt;function a(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,m=0,_=0,v=0,d=0,g=0,y=0,M=0,w=0,T=0,x=0,S=0,P=0,b=0;c.sort(bC);for(let U=0,C=c.length;U<C;U++){const R=c[U],X=R.color,j=R.intensity,I=R.distance;let B=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ao?B=R.shadow.map.texture:B=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=X.r*j,f+=X.g*j,u+=X.b*j;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],j);b++}else if(R.isSunLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=B;const K=G.getViewportCount();for(let se=0;se<K;se++)i.sunShadowMatrix[_+se]=G.getMatrix(se),i.sunShadowCascade[_+se]=G._cascadeData[se];_+=K,m++}i.sun[p]=z,p++}else if(R.isDirectionalLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[v]=Z,i.directionalShadowMap[v]=B,i.directionalShadowMatrix[v]=R.shadow.matrix,w++}i.directional[v]=z,v++}else if(R.isSpotLight){const z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(X).multiplyScalar(j),z.distance=I,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[g]=z;const G=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,G.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[g]=G.matrix,R.castShadow){const Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[g]=Z,i.spotShadowMap[g]=B,x++}g++}else if(R.isRectAreaLight){const z=e.get(R);z.color.copy(X).multiplyScalar(j),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=z,y++}else if(R.isPointLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[d]=Z,i.pointShadowMap[d]=B,i.pointShadowMatrix[d]=R.shadow.matrix,T++}i.point[d]=z,d++}else if(R.isHemisphereLight){const z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(j),z.groundColor.copy(R.groundColor).multiplyScalar(j),i.hemi[M]=z,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const N=i.hash;(N.sunLength!==p||N.directionalLength!==v||N.pointLength!==d||N.spotLength!==g||N.rectAreaLength!==y||N.hemiLength!==M||N.numSunShadows!==m||N.numDirectionalShadows!==w||N.numPointShadows!==T||N.numSpotShadows!==x||N.numSpotMaps!==S||N.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=d,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=b,N.sunLength=p,N.directionalLength=v,N.pointLength=d,N.spotLength=g,N.rectAreaLength=y,N.hemiLength=M,N.numSunShadows=m,N.numDirectionalShadows=w,N.numPointShadows=T,N.numSpotShadows=x,N.numSpotMaps=S,N.numLightProbes=b,i.version=AC++)}function l(c,h){let f=0,u=0,p=0,m=0,_=0,v=0;const d=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const M=c[g];if(M.isSunLight){const w=i.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),f++}else if(M.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),u++}else if(M.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),m++}else if(M.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function _1(n){const e=new CC(n),t=[],i=[],r=[];function s(f){h.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function RC(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new _1(n),e.set(r,[a])):s>=o.length?(a=new _1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const PC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LC=`uniform sampler2D shadow_pass;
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
}`,IC=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],NC=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],y1=new yt,Za=new D,sd=new D;function DC(n,e,t){let i=new $l;const r=new xe,s=new xe,o=new Yt,a=new YE,l=new qE,c={},h=t.maxTextureSize,f={[oo]:In,[In]:oo,[dn]:dn},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:PC,fragmentShader:LC}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new Ot;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new je(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let d=this.type;this.render=function(T,x,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===fy&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cu);const P=n.getRenderTarget(),b=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Js),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const C=d!==this.type;C&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(X=>X.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,X=T.length;R<X;R++){const j=T[R],I=j.shadow;if(I===void 0){lt("WebGLShadowMap:",j,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const B=I.getFrameExtents();r.multiply(B),s.copy(I.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/B.x),r.x=s.x*B.x,I.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/B.y),r.y=s.y*B.y,I.mapSize.y=s.y));const z=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=z,I.map===null||C===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ol){if(j.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new ei(r.x,r.y,{format:ao,type:jn,minFilter:ai,magFilter:ai,generateMipmaps:!1}),I.map.texture.name=j.name+".shadowMap",I.map.depthTexture=new ga(r.x,r.y,ji),I.map.depthTexture.name=j.name+".shadowMapDepth",I.map.depthTexture.format=bs,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Pn,I.map.depthTexture.magFilter=Pn}else j.isPointLight?(I.map=new Bm(r.x),I.map.depthTexture=new Oy(r.x,Mr)):(I.map=new ei(r.x,r.y),I.map.depthTexture=new ga(r.x,r.y,Mr)),I.map.depthTexture.name=j.name+".shadowMap",I.map.depthTexture.format=bs,this.type===Cu?(I.map.depthTexture.compareFunction=z?wy:Sy,I.map.depthTexture.minFilter=ai,I.map.depthTexture.magFilter=ai):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Pn,I.map.depthTexture.magFilter=Pn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);const G=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();j.isPointLight!==!0&&I.updateMatrices(j,S);const Z=I.camera.layers.mask&4294967294?I.camera.layers:S.layers;for(let K=0;K<G;K++){const se=I.getCamera(K);if(j.isPointLight){const F=I.camera,ne=I.matrix,ve=j.distance||F.far;ve!==F.far&&(F.far=ve,F.updateProjectionMatrix()),Za.setFromMatrixPosition(j.matrixWorld),F.position.copy(Za),sd.copy(F.position),sd.add(IC[K]),F.up.copy(NC[K]),F.lookAt(sd),F.updateMatrixWorld(),ne.makeTranslation(-Za.x,-Za.y,-Za.z),y1.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),I._frustum.setFromProjectionMatrix(y1,F.coordinateSystem,F.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,K),n.clear();else{K===0&&(n.setRenderTarget(I.map),n.clear());const F=I.getViewport(K);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),U.viewport(o)}i=I.getFrustum(K),M(x,S,se,j,Z,this.type)}I.isPointLightShadow!==!0&&this.type===ol&&g(I,S),I.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(P,b,N)};function g(T,x){const S=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new ei(r.x,r.y,{format:ao,type:jn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,S,u,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,S,p,_,null)}function y(T,x,S,P){let b=null;const N=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)b=N;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=b.uuid,C=x.uuid;let R=c[U];R===void 0&&(R={},c[U]=R);let X=R[C];X===void 0&&(X=b.clone(),R[C]=X,x.addEventListener("dispose",w)),b=X}if(b.visible=x.visible,b.wireframe=x.wireframe,P===ol?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:f[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=n.properties.get(b);U.light=S}return b}function M(T,x,S,P,b,N){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===ol)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const R=e.update(T),X=T.material;if(Array.isArray(X)){const j=R.groups;for(let I=0,B=j.length;I<B;I++){const z=j[I],G=X[z.materialIndex];if(G&&G.visible){const Z=y(T,G,P,N);T.onBeforeShadow(n,T,x,S,R,Z,z),n.renderBufferDirect(S,null,R,Z,T,z),T.onAfterShadow(n,T,x,S,R,Z,z)}}}else if(X.visible){const j=y(T,X,P,N);T.onBeforeShadow(n,T,x,S,R,j,null),n.renderBufferDirect(S,null,R,j,T,null),T.onAfterShadow(n,T,x,S,R,j,null)}}const C=T.children;for(let R=0,X=C.length;R<X;R++)M(C[R],x,S,P,b,N)}function w(T){T.target.removeEventListener("dispose",w);for(const S in c){const P=c[S],b=T.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function UC(n,e){function t(){let H=!1;const ue=new Yt;let k=null;const ie=new Yt(0,0,0,0);return{setMask:function(re){k!==re&&!H&&(n.colorMask(re,re,re,re),k=re)},setLocked:function(re){H=re},setClear:function(re,O,Q,oe,$){$===!0&&(re*=oe,O*=oe,Q*=oe),ue.set(re,O,Q,oe),ie.equals(ue)===!1&&(n.clearColor(re,O,Q,oe),ie.copy(ue))},reset:function(){H=!1,k=null,ie.set(-1,0,0,0)}}}function i(){let H=!1,ue=!1,k=null,ie=null,re=null;return{setReversed:function(O){if(ue!==O){const Q=e.get("EXT_clip_control");O?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),ue=O;const oe=re;re=null,this.setClear(oe)}},getReversed:function(){return ue},setTest:function(O){O?ge(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(O){k!==O&&!H&&(n.depthMask(O),k=O)},setFunc:function(O){if(ue&&(O=I2[O]),ie!==O){switch(O){case yp:n.depthFunc(n.NEVER);break;case Mp:n.depthFunc(n.ALWAYS);break;case Sp:n.depthFunc(n.LESS);break;case Vl:n.depthFunc(n.LEQUAL);break;case wp:n.depthFunc(n.EQUAL);break;case Ep:n.depthFunc(n.GEQUAL);break;case Tp:n.depthFunc(n.GREATER);break;case Ap:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=O}},setLocked:function(O){H=O},setClear:function(O){re!==O&&(re=O,ue&&(O=1-O),n.clearDepth(O))},reset:function(){H=!1,k=null,ie=null,re=null,ue=!1}}}function r(){let H=!1,ue=null,k=null,ie=null,re=null,O=null,Q=null,oe=null,$=null;return{setTest:function(Me){H||(Me?ge(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(Me){ue!==Me&&!H&&(n.stencilMask(Me),ue=Me)},setFunc:function(Me,We,Ae){(k!==Me||ie!==We||re!==Ae)&&(n.stencilFunc(Me,We,Ae),k=Me,ie=We,re=Ae)},setOp:function(Me,We,Ae){(O!==Me||Q!==We||oe!==Ae)&&(n.stencilOp(Me,We,Ae),O=Me,Q=We,oe=Ae)},setLocked:function(Me){H=Me},setClear:function(Me){$!==Me&&(n.clearStencil(Me),$=Me)},reset:function(){H=!1,ue=null,k=null,ie=null,re=null,O=null,Q=null,oe=null,$=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let h={},f={},u={},p=new WeakMap,m=[],_=null,v=!1,d=null,g=null,y=null,M=null,w=null,T=null,x=null,S=new Ne(0,0,0),P=0,b=!1,N=null,U=null,C=null,R=null,X=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,B=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=B>=2);let G=null,Z={};const K=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),F=new Yt().fromArray(K),ne=new Yt().fromArray(se);function ve(H,ue,k,ie){const re=new Uint8Array(4),O=n.createTexture();n.bindTexture(H,O),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<k;Q++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ue+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return O}const he={};he[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(Vl),ce(!1),ye(av),ge(n.CULL_FACE),we(Js);function ge(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Se(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function nt(H,ue){return u[H]!==ue?(n.bindFramebuffer(H,ue),u[H]=ue,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ie(H,ue){let k=m,ie=!1;if(H){k=p.get(ue),k===void 0&&(k=[],p.set(ue,k));const re=H.textures;if(k.length!==re.length||k[0]!==n.COLOR_ATTACHMENT0){for(let O=0,Q=re.length;O<Q;O++)k[O]=n.COLOR_ATTACHMENT0+O;k.length=re.length,ie=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,ie=!0);ie&&n.drawBuffers(k)}function tt(H){return _!==H?(n.useProgram(H),_=H,!0):!1}const Ye={[Uo]:n.FUNC_ADD,[t2]:n.FUNC_SUBTRACT,[n2]:n.FUNC_REVERSE_SUBTRACT};Ye[i2]=n.MIN,Ye[r2]=n.MAX;const le={[s2]:n.ZERO,[o2]:n.ONE,[a2]:n.SRC_COLOR,[dy]:n.SRC_ALPHA,[d2]:n.SRC_ALPHA_SATURATE,[h2]:n.DST_COLOR,[c2]:n.DST_ALPHA,[l2]:n.ONE_MINUS_SRC_COLOR,[py]:n.ONE_MINUS_SRC_ALPHA,[f2]:n.ONE_MINUS_DST_COLOR,[u2]:n.ONE_MINUS_DST_ALPHA,[p2]:n.CONSTANT_COLOR,[m2]:n.ONE_MINUS_CONSTANT_COLOR,[g2]:n.CONSTANT_ALPHA,[v2]:n.ONE_MINUS_CONSTANT_ALPHA};function we(H,ue,k,ie,re,O,Q,oe,$,Me){if(H===Js){v===!0&&(Se(n.BLEND),v=!1);return}if(v===!1&&(ge(n.BLEND),v=!0),H!==e2){if(H!==d||Me!==b){if((g!==Uo||w!==Uo)&&(n.blendEquation(n.FUNC_ADD),g=Uo,w=Uo),Me)switch(H){case yl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ci:n.blendFunc(n.ONE,n.ONE);break;case lv:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cv:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:At("WebGLState: Invalid blending: ",H);break}else switch(H){case yl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lv:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cv:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",H);break}y=null,M=null,T=null,x=null,S.set(0,0,0),P=0,d=H,b=Me}return}re=re||ue,O=O||k,Q=Q||ie,(ue!==g||re!==w)&&(n.blendEquationSeparate(Ye[ue],Ye[re]),g=ue,w=re),(k!==y||ie!==M||O!==T||Q!==x)&&(n.blendFuncSeparate(le[k],le[ie],le[O],le[Q]),y=k,M=ie,T=O,x=Q),(oe.equals(S)===!1||$!==P)&&(n.blendColor(oe.r,oe.g,oe.b,$),S.copy(oe),P=$),d=H,b=!1}function de(H,ue){H.side===dn?Se(n.CULL_FACE):ge(n.CULL_FACE);let k=H.side===In;ue&&(k=!k),ce(k),H.blending===yl&&H.transparent===!1?we(Js):we(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const ie=H.stencilWrite;a.setTest(ie),ie&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Te(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(H){N!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),N=H)}function ye(H){H!==Qw?(ge(n.CULL_FACE),H!==U&&(H===av?n.cullFace(n.BACK):H===jw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),U=H}function Fe(H){H!==C&&(I&&n.lineWidth(H),C=H)}function Te(H,ue,k){H?(ge(n.POLYGON_OFFSET_FILL),(R!==ue||X!==k)&&(R=ue,X=k,o.getReversed()&&(ue=-ue,k=-k),n.polygonOffset(ue,k))):Se(n.POLYGON_OFFSET_FILL)}function Ze(H){H?ge(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Ve(H){H===void 0&&(H=n.TEXTURE0+j-1),G!==H&&(n.activeTexture(H),G=H)}function Qe(H,ue,k){k===void 0&&(G===null?k=n.TEXTURE0+j-1:k=G);let ie=Z[k];ie===void 0&&(ie={type:void 0,texture:void 0},Z[k]=ie),(ie.type!==H||ie.texture!==ue)&&(G!==k&&(n.activeTexture(k),G=k),n.bindTexture(H,ue||he[H]),ie.type=H,ie.texture=ue)}function Y(){const H=Z[G];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function vt(){try{n.compressedTexImage2D(...arguments)}catch(H){At("WebGLState:",H)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(H){At("WebGLState:",H)}}function dt(){try{n.texSubImage2D(...arguments)}catch(H){At("WebGLState:",H)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(H){At("WebGLState:",H)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(H){At("WebGLState:",H)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(H){At("WebGLState:",H)}}function Xe(){try{n.texStorage2D(...arguments)}catch(H){At("WebGLState:",H)}}function L(){try{n.texStorage3D(...arguments)}catch(H){At("WebGLState:",H)}}function A(){try{n.texImage2D(...arguments)}catch(H){At("WebGLState:",H)}}function ee(){try{n.texImage3D(...arguments)}catch(H){At("WebGLState:",H)}}function _e(H){return f[H]!==void 0?f[H]:n.getParameter(H)}function me(H,ue){f[H]!==ue&&(n.pixelStorei(H,ue),f[H]=ue)}function be(H){F.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),F.copy(H))}function Ce(H){ne.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function fe(H,ue){let k=c.get(ue);k===void 0&&(k=new WeakMap,c.set(ue,k));let ie=k.get(H);ie===void 0&&(ie=n.getUniformBlockIndex(ue,H.name),n.uniformBlockBinding(ue,ie,ie),k.set(H,ie))}function pe(H,ue,k){const re=c.get(ue).get(H);l[re]!==k&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,k),l[re]=k)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,Z={},u={},l={},p=new WeakMap,m=[],_=null,v=!1,d=null,g=null,y=null,M=null,w=null,T=null,x=null,S=new Ne(0,0,0),P=0,b=!1,N=null,U=null,C=null,R=null,X=null,F.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:Se,bindFramebuffer:nt,drawBuffers:Ie,useProgram:tt,setBlending:we,setMaterial:de,setFlipSided:ce,setCullFace:ye,setLineWidth:Fe,setPolygonOffset:Te,setScissorTest:Ze,activeTexture:Ve,bindTexture:Qe,unbindTexture:Y,compressedTexImage2D:vt,compressedTexImage3D:it,texImage2D:A,texImage3D:ee,pixelStorei:me,getParameter:_e,updateUBOMapping:fe,uniformBlockBinding:pe,texStorage2D:Xe,texStorage3D:L,texSubImage2D:dt,texSubImage3D:Pe,compressedTexSubImage2D:ct,compressedTexSubImage3D:Oe,scissor:be,viewport:Ce,reset:Ee}}function FC(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,f=new Set;let u;const p=new WeakMap,m=new Set,_=new FinalizationRegistry(L=>m.delete(L));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,A){return v?new OffscreenCanvas(L,A):fh("canvas")}function g(L,A,ee){let _e=1;const me=Xe(L);if((me.width>ee||me.height>ee)&&(_e=ee/Math.max(me.width,me.height)),_e<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const be=Math.floor(_e*me.width),Ce=Math.floor(_e*me.height);u===void 0&&(u=d(be,Ce));const fe=A?d(be,Ce):u;return fe.width=be,fe.height=Ce,fe.getContext("2d").drawImage(L,0,0,be,Ce),lt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+be+"x"+Ce+")."),fe}else return"data"in L&&lt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function y(L){return L.generateMipmaps}function M(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(L,A,ee,_e,me,be=!1){if(L!==null){if(n[L]!==void 0)return n[L];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ce;_e&&(Ce=e.get("EXT_texture_norm16"),Ce||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=A;if(A===n.RED&&(ee===n.FLOAT&&(fe=n.R32F),ee===n.HALF_FLOAT&&(fe=n.R16F),ee===n.UNSIGNED_BYTE&&(fe=n.R8),ee===n.UNSIGNED_SHORT&&Ce&&(fe=Ce.R16_EXT),ee===n.SHORT&&Ce&&(fe=Ce.R16_SNORM_EXT)),A===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.R8UI),ee===n.UNSIGNED_SHORT&&(fe=n.R16UI),ee===n.UNSIGNED_INT&&(fe=n.R32UI),ee===n.BYTE&&(fe=n.R8I),ee===n.SHORT&&(fe=n.R16I),ee===n.INT&&(fe=n.R32I)),A===n.RG&&(ee===n.FLOAT&&(fe=n.RG32F),ee===n.HALF_FLOAT&&(fe=n.RG16F),ee===n.UNSIGNED_BYTE&&(fe=n.RG8),ee===n.UNSIGNED_SHORT&&Ce&&(fe=Ce.RG16_EXT),ee===n.SHORT&&Ce&&(fe=Ce.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RG8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RG16UI),ee===n.UNSIGNED_INT&&(fe=n.RG32UI),ee===n.BYTE&&(fe=n.RG8I),ee===n.SHORT&&(fe=n.RG16I),ee===n.INT&&(fe=n.RG32I)),A===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),ee===n.UNSIGNED_INT&&(fe=n.RGB32UI),ee===n.BYTE&&(fe=n.RGB8I),ee===n.SHORT&&(fe=n.RGB16I),ee===n.INT&&(fe=n.RGB32I)),A===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),ee===n.UNSIGNED_INT&&(fe=n.RGBA32UI),ee===n.BYTE&&(fe=n.RGBA8I),ee===n.SHORT&&(fe=n.RGBA16I),ee===n.INT&&(fe=n.RGBA32I)),A===n.RGB&&(ee===n.UNSIGNED_SHORT&&Ce&&(fe=Ce.RGB16_EXT),ee===n.SHORT&&Ce&&(fe=Ce.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),A===n.RGBA){const pe=be?hh:Et.getTransfer(me);ee===n.FLOAT&&(fe=n.RGBA32F),ee===n.HALF_FLOAT&&(fe=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(fe=pe===Lt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Ce&&(fe=Ce.RGBA16_EXT),ee===n.SHORT&&Ce&&(fe=Ce.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function x(L,A){let ee;return L?A===null||A===Mr||A===pa?ee=n.DEPTH24_STENCIL8:A===ji?ee=n.DEPTH32F_STENCIL8:A===Yl&&(ee=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mr||A===pa?ee=n.DEPTH_COMPONENT24:A===ji?ee=n.DEPTH_COMPONENT32F:A===Yl&&(ee=n.DEPTH_COMPONENT16),ee}function S(L,A){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pn&&L.minFilter!==ai?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function P(L){const A=new WeakRef(L);i.get(L).__ref=A,m.add(A),_.register(L,A,A)}function b(L){const A=i.get(L).__ref;A!==void 0&&(m.delete(A),_.unregister(A))}function N(L){C(L.target)}function U(L){R(L.target)}function C(L){L.removeEventListener("dispose",N),b(L),j(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function R(L){L.removeEventListener("dispose",U),b(L),B(L)}function X(){for(const L of m){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):C(A))}m.clear(),f.clear()}function j(L){const A=i.get(L);if(A.__webglInit===void 0)return;const ee=L.source,_e=p.get(ee);if(_e){const me=_e[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&I(L),Object.keys(_e).length===0&&p.delete(ee)}i.remove(L)}function I(L){const A=i.get(L);n.deleteTexture(A.__webglTexture);const ee=L.source,_e=p.get(ee);delete _e[A.__cacheKey],o.memory.textures--}function B(L){const A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ee=L.depthTexture;if(ee&&ee.renderTarget===L&&C(ee),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let be=0;be<A.__webglFramebuffer[me].length;be++)n.deleteFramebuffer(A.__webglFramebuffer[me][be]);else n.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)n.deleteFramebuffer(A.__webglFramebuffer[me]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const _e=L.textures;for(let me=0,be=_e.length;me<be;me++){const Ce=i.get(_e[me]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),o.memory.textures--),i.remove(_e[me])}i.remove(L)}let z=0;function G(){z=0}function Z(){return z}function K(L){z=L}function se(){const L=z;return L>=r.maxTextures&&lt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,L}function F(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ne(L,A){const ee=i.get(L);if(L.isVideoTexture&&ct(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ee.__version!==L.version){const _e=L.image;if(_e===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(ee,L,A);return}}else L.isExternalTexture&&(ee.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+A)}function ve(L,A){const ee=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){de(ee,L,A);return}else L.isExternalTexture&&(ee.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+A)}function he(L,A){const ee=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){de(ee,L,A);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+A)}function ge(L,A){const ee=i.get(L);if(L.version>0&&ee.__version!==L.version){ce(ee,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+A)}const Se={[Xl]:n.REPEAT,[Or]:n.CLAMP_TO_EDGE,[bp]:n.MIRRORED_REPEAT},nt={[Pn]:n.NEAREST,[y2]:n.NEAREST_MIPMAP_NEAREST,[Ac]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[Cf]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},Ie={[E2]:n.NEVER,[Ey]:n.ALWAYS,[T2]:n.LESS,[Sy]:n.LEQUAL,[A2]:n.EQUAL,[wy]:n.GEQUAL,[b2]:n.GREATER,[C2]:n.NOTEQUAL};function tt(L,A){if(A.type===ji&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ai||A.magFilter===Cf||A.magFilter===Ac||A.magFilter===ps||A.minFilter===ai||A.minFilter===Cf||A.minFilter===Ac||A.minFilter===ps)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Se[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Se[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Se[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,nt[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,nt[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ie[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pn||A.minFilter!==Ac&&A.minFilter!==ps||A.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ye(L,A){let ee=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",N),P(A));const _e=A.source;let me=p.get(_e);me===void 0&&(me={},p.set(_e,me));const be=F(A);if(be!==L.__cacheKey){me[be]===void 0&&(me[be]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),me[be].usedTimes++;const Ce=me[L.__cacheKey];Ce!==void 0&&(me[L.__cacheKey].usedTimes--,Ce.usedTimes===0&&I(A)),L.__cacheKey=be,L.__webglTexture=me[be].texture}return ee}function le(L,A,ee){return Math.floor(Math.floor(L/ee)/A)}function we(L,A,ee,_e){const be=L.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ee,_e,A.data);else{be.sort((H,ue)=>H.start-ue.start);let Ce=0;for(let H=1;H<be.length;H++){const ue=be[Ce],k=be[H],ie=ue.start+ue.count,re=le(k.start,A.width,4),O=le(ue.start,A.width,4);k.start<=ie+1&&re===O&&le(k.start+k.count-1,A.width,4)===re?ue.count=Math.max(ue.count,k.start+k.count-ue.start):(++Ce,be[Ce]=k)}be.length=Ce+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),pe=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let H=0,ue=be.length;H<ue;H++){const k=be[H],ie=Math.floor(k.start/4),re=Math.ceil(k.count/4),O=ie%A.width,Q=Math.floor(ie/A.width),oe=re,$=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,O,Q,oe,$,ee,_e,A.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function de(L,A,ee){let _e=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_e=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_e=n.TEXTURE_3D);const me=Ye(L,A),be=A.source;t.bindTexture(_e,L.__webglTexture,n.TEXTURE0+ee);const Ce=i.get(be);if(be.version!==Ce.__version||me===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const $=Et.getPrimaries(Et.workingColorSpace),Me=A.colorSpace===hs?null:Et.getPrimaries(A.colorSpace),We=A.colorSpace===hs||$===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let pe=g(A.image,!1,r.maxTextureSize);pe=Oe(A,pe);const Ee=s.convert(A.format,A.colorSpace),H=s.convert(A.type);let ue=T(A.internalFormat,Ee,H,A.normalized,A.colorSpace,A.isVideoTexture);tt(_e,A);let k;const ie=A.mipmaps,re=A.isVideoTexture!==!0,O=Ce.__version===void 0||me===!0,Q=be.dataReady,oe=S(A,pe);if(A.isDepthTexture)ue=x(A.format===ms,A.type),O&&(re?t.texStorage2D(n.TEXTURE_2D,1,ue,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,ue,pe.width,pe.height,0,Ee,H,null));else if(A.isDataTexture)if(ie.length>0){re&&O&&t.texStorage2D(n.TEXTURE_2D,oe,ue,ie[0].width,ie[0].height);for(let $=0,Me=ie.length;$<Me;$++)k=ie[$],re?Q&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,k.width,k.height,Ee,H,k.data):t.texImage2D(n.TEXTURE_2D,$,ue,k.width,k.height,0,Ee,H,k.data);A.generateMipmaps=!1}else re?(O&&t.texStorage2D(n.TEXTURE_2D,oe,ue,pe.width,pe.height),Q&&we(A,pe,Ee,H)):t.texImage2D(n.TEXTURE_2D,0,ue,pe.width,pe.height,0,Ee,H,pe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){re&&O&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,ue,ie[0].width,ie[0].height,pe.depth);for(let $=0,Me=ie.length;$<Me;$++)if(k=ie[$],A.format!==gr)if(Ee!==null)if(re){if(Q)if(A.layerUpdates.size>0){const We=jv(k.width,k.height,A.format,A.type);for(const Ae of A.layerUpdates){const pt=k.data.subarray(Ae*We/k.data.BYTES_PER_ELEMENT,(Ae+1)*We/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Ae,k.width,k.height,1,Ee,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,k.width,k.height,pe.depth,Ee,k.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,ue,k.width,k.height,pe.depth,0,k.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,k.width,k.height,pe.depth,Ee,H,k.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,ue,k.width,k.height,pe.depth,0,Ee,H,k.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{re&&O&&t.texStorage2D(n.TEXTURE_2D,oe,ue,ie[0].width,ie[0].height);for(let $=0,Me=ie.length;$<Me;$++)k=ie[$],A.format!==gr?Ee!==null?re?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,k.width,k.height,Ee,k.data):t.compressedTexImage2D(n.TEXTURE_2D,$,ue,k.width,k.height,0,k.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Q&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,k.width,k.height,Ee,H,k.data):t.texImage2D(n.TEXTURE_2D,$,ue,k.width,k.height,0,Ee,H,k.data)}else if(A.isDataArrayTexture)if(re){if(O&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,ue,pe.width,pe.height,pe.depth),Q)if(A.layerUpdates.size>0){const $=jv(pe.width,pe.height,A.format,A.type);for(const Me of A.layerUpdates){const We=pe.data.subarray(Me*$/pe.data.BYTES_PER_ELEMENT,(Me+1)*$/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,pe.width,pe.height,1,Ee,H,We)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ee,H,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,pe.width,pe.height,pe.depth,0,Ee,H,pe.data);else if(A.isData3DTexture)re?(O&&t.texStorage3D(n.TEXTURE_3D,oe,ue,pe.width,pe.height,pe.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ee,H,pe.data)):t.texImage3D(n.TEXTURE_3D,0,ue,pe.width,pe.height,pe.depth,0,Ee,H,pe.data);else if(A.isFramebufferTexture){if(O)if(re)t.texStorage2D(n.TEXTURE_2D,oe,ue,pe.width,pe.height);else{let $=pe.width,Me=pe.height;for(let We=0;We<oe;We++)t.texImage2D(n.TEXTURE_2D,We,ue,$,Me,0,Ee,H,null),$>>=1,Me>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const $=n.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),pe.parentNode!==$){$.appendChild(pe),f.add(A),$.onpaint=Me=>{const We=Me.changedElements;for(const Ae of f)We.includes(Ae.image)&&(Ae.needsUpdate=!0)},$.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pe);else{const We=n.RGBA,Ae=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,Ae,pt,pe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&O){const $=Xe(ie[0]);t.texStorage2D(n.TEXTURE_2D,oe,ue,$.width,$.height)}for(let $=0,Me=ie.length;$<Me;$++)k=ie[$],re?Q&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Ee,H,k):t.texImage2D(n.TEXTURE_2D,$,ue,Ee,H,k);A.generateMipmaps=!1}else if(re){if(O){const $=Xe(pe);t.texStorage2D(n.TEXTURE_2D,oe,ue,$.width,$.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,H,pe)}else t.texImage2D(n.TEXTURE_2D,0,ue,Ee,H,pe);y(A)&&A.mipmapsAutoUpdate===!0&&M(_e),Ce.__version=be.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ce(L,A,ee){if(A.image.length!==6)return;const _e=Ye(L,A),me=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+ee);const be=i.get(me);if(me.version!==be.__version||_e===!0){t.activeTexture(n.TEXTURE0+ee);const Ce=Et.getPrimaries(Et.workingColorSpace),fe=A.colorSpace===hs?null:Et.getPrimaries(A.colorSpace),pe=A.colorSpace===hs||Ce===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ee=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,ue=[];for(let Ae=0;Ae<6;Ae++)!Ee&&!H?ue[Ae]=g(A.image[Ae],!0,r.maxCubemapSize):ue[Ae]=H?A.image[Ae].image:A.image[Ae],ue[Ae]=Oe(A,ue[Ae]);const k=ue[0],ie=s.convert(A.format,A.colorSpace),re=s.convert(A.type);let O=T(A.internalFormat,ie,re,A.normalized,A.colorSpace);const Q=A.isVideoTexture!==!0,oe=be.__version===void 0||_e===!0,$=me.dataReady;let Me=S(A,k);tt(n.TEXTURE_CUBE_MAP,A);let We;if(A.isDepthTexture){if(O=x(A.format===ms,A.type),oe)if(Q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,O,k.width,k.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,O,k.width,k.height,0,ie,re,null)}else if(Ee){Q&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,O,k.width,k.height);for(let Ae=0;Ae<6;Ae++){We=ue[Ae].mipmaps;for(let pt=0;pt<We.length;pt++){const Dt=We[pt];A.format!==gr?ie!==null?Q?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,0,0,Dt.width,Dt.height,ie,Dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,O,Dt.width,Dt.height,0,Dt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,0,0,Dt.width,Dt.height,ie,re,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,O,Dt.width,Dt.height,0,ie,re,Dt.data)}}}else{if(We=A.mipmaps,Q&&oe){We.length>0&&Me++;const Ae=Xe(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,O,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(H){Q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ue[Ae].width,ue[Ae].height,ie,re,ue[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,O,ue[Ae].width,ue[Ae].height,0,ie,re,ue[Ae].data);for(let pt=0;pt<We.length;pt++){const Ut=We[pt].image[Ae].image;Q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,0,0,Ut.width,Ut.height,ie,re,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,O,Ut.width,Ut.height,0,ie,re,Ut.data)}}else{Q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ie,re,ue[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,O,ie,re,ue[Ae]);for(let pt=0;pt<We.length;pt++){const Dt=We[pt];Q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,0,0,ie,re,Dt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,O,ie,re,Dt.image[Ae])}}}y(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),be.__version=me.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ye(L,A,ee,_e,me,be){const Ce=s.convert(ee.format,ee.colorSpace),fe=s.convert(ee.type),pe=T(ee.internalFormat,Ce,fe,ee.normalized,ee.colorSpace),Ee=i.get(A),H=i.get(ee);if(H.__renderTarget=A,!Ee.__hasExternalTextures){const ue=Math.max(1,A.width>>be),k=Math.max(1,A.height>>be);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,be,pe,ue,k,A.depth,0,Ce,fe,null):t.texImage2D(me,be,pe,ue,k,0,Ce,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Pe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,me,H.__webglTexture,0,dt(A)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_e,me,H.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(L,A,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){const _e=A.depthTexture,me=_e&&_e.isDepthTexture?_e.type:null,be=x(A.stencilBuffer,me),Ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(A),be,A.width,A.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(A),be,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,be,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,L)}else{const _e=A.textures;for(let me=0;me<_e.length;me++){const be=_e[me],Ce=s.convert(be.format,be.colorSpace),fe=s.convert(be.type),pe=T(be.internalFormat,Ce,fe,be.normalized,be.colorSpace);Pe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(A),pe,A.width,A.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(A),pe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,pe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(L,A,ee){const _e=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=i.get(A.depthTexture);me.__renderTarget=A;const be=_e?A.depthTexture.image[0]:A.depthTexture.image;(!me.__webglTexture||be.width!==A.width||be.height!==A.height)&&(be.width=A.width,be.height=A.height,A.depthTexture.needsUpdate=!0),_e?ge(A.depthTexture,0):ne(A.depthTexture,0);const Ce=me.__webglTexture,fe=dt(A),pe=_e?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Ee=A.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===bs)Pe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,pe,Ce,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,pe,Ce,0);else if(A.depthTexture.format===ms)Pe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,pe,Ce,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,pe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(L){const A=i.get(L),ee=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const _e=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_e){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_e.removeEventListener("dispose",me)};_e.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=_e}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let _e=0;_e<6;_e++)Te(A.__webglFramebuffer[_e],L,_e);else L.texture.mipmaps.length>0?Te(A.__webglFramebuffer[0],L,0):Te(A.__webglFramebuffer,L,0);else if(ee){A.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[_e]),A.__webglDepthbuffer[_e]===void 0)A.__webglDepthbuffer[_e]=n.createRenderbuffer(),Fe(A.__webglDepthbuffer[_e],L,!1);else{const me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[_e];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,be)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Fe(A.__webglDepthbuffer,L,!1);else{const me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(L,A,ee){const _e=i.get(L);A!==void 0&&ye(_e.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Ze(L)}function Qe(L){const A=L.texture,ee=i.get(L),_e=i.get(A);L.addEventListener("dispose",U),P(L);const me=L.textures,be=L.isWebGLCubeRenderTarget===!0,Ce=me.length>1;if(Ce||(_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture()),_e.__version=A.version,o.memory.textures++),be){ee.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(A.mipmaps.length>0){ee.__webglFramebuffer[fe]=[];for(let pe=0;pe<A.mipmaps.length;pe++)ee.__webglFramebuffer[fe][pe]=n.createFramebuffer()}else ee.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let fe=0;fe<A.mipmaps.length;fe++)ee.__webglFramebuffer[fe]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let fe=0,pe=me.length;fe<pe;fe++){const Ee=i.get(me[fe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Pe(L)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let fe=0;fe<me.length;fe++){const pe=me[fe];ee.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[fe]);const Ee=s.convert(pe.format,pe.colorSpace),H=s.convert(pe.type),ue=T(pe.internalFormat,Ee,H,pe.normalized,pe.colorSpace,L.isXRRenderTarget===!0),k=dt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,ue,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ee.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(ee.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,_e.__webglTexture),tt(n.TEXTURE_CUBE_MAP,A);for(let fe=0;fe<6;fe++)if(A.mipmaps.length>0)for(let pe=0;pe<A.mipmaps.length;pe++)ye(ee.__webglFramebuffer[fe][pe],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else ye(ee.__webglFramebuffer[fe],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);y(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let fe=0,pe=me.length;fe<pe;fe++){const Ee=me[fe],H=i.get(Ee);let ue=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,H.__webglTexture),tt(ue,Ee),ye(ee.__webglFramebuffer,L,Ee,n.COLOR_ATTACHMENT0+fe,ue,0),y(Ee)&&M(ue)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,_e.__webglTexture),tt(fe,A),A.mipmaps.length>0)for(let pe=0;pe<A.mipmaps.length;pe++)ye(ee.__webglFramebuffer[pe],L,A,n.COLOR_ATTACHMENT0,fe,pe);else ye(ee.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,fe,0);y(A)?M(fe):A.mipmaps.length>0&&n.texParameteri(fe,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ze(L)}function Y(L){const A=L.textures;for(let ee=0,_e=A.length;ee<_e;ee++){const me=A[ee];if(y(me)&&me.mipmapsAutoUpdate===!0){const be=w(L),Ce=i.get(me).__webglTexture;t.bindTexture(be,Ce),M(be),t.unbindTexture()}}}const vt=[];function it(L){if(L.samples>0){if(Pe(L)===!1){const A=L.textures,ee=L.width,_e=L.height;let me=n.COLOR_BUFFER_BIT;const be=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(L),fe=A.length>1;if(fe)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const H=i.get(A[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,ee,_e,0,0,ee,_e,me,n.NEAREST),l===!0&&(vt.length=0,vt.push(n.COLOR_ATTACHMENT0+Ee),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&vt.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const H=i.get(A[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function dt(L){return Math.min(r.maxSamples,L.samples)}function Pe(L){const A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ct(L){const A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Oe(L,A){const ee=L.colorSpace,_e=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ee!==uh&&ee!==hs&&(Et.getTransfer(ee)===Lt?(_e!==gr||me!==Ei)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",ee)),A}function Xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=G,this.getTextureUnits=Z,this.setTextureUnits=K,this.setTexture2D=ne,this.setTexture2DArray=ve,this.setTexture3D=he,this.setTextureCube=ge,this.rebindTextures=Ve,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Pe,this.dispose=X}function OC(n,e){function t(i,r=hs){let s;const o=Et.getTransfer(r);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Sm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_y)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gy)return n.BYTE;if(i===vy)return n.SHORT;if(i===Yl)return n.UNSIGNED_SHORT;if(i===Mm)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===ji)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===yy)return n.ALPHA;if(i===My)return n.RGB;if(i===gr)return n.RGBA;if(i===bs)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===Em)return n.RED;if(i===Tm)return n.RED_INTEGER;if(i===ao)return n.RG;if(i===Am)return n.RG_INTEGER;if(i===bm)return n.RGBA_INTEGER;if(i===Ru||i===Pu||i===Lu||i===Iu)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ru)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ru)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Iu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cp||i===Rp||i===Pp||i===Lp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ip||i===Np||i===Dp||i===Up||i===Fp||i===lh||i===Op)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ip||i===Np)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Dp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Up)return s.COMPRESSED_R11_EAC;if(i===Fp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===lh)return s.COMPRESSED_RG11_EAC;if(i===Op)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zp||i===kp||i===Bp||i===Gp||i===Hp||i===Vp||i===Wp||i===Xp||i===Yp||i===qp||i===$p||i===Zp||i===Kp||i===Jp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$p)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qp||i===jp||i===e0)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Qp)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===e0)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===t0||i===n0||i===ch||i===i0)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===t0)return s.COMPRESSED_RED_RGTC1_EXT;if(i===n0)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ch)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===i0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const zC=`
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

}`;class BC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new zy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new mn({vertexShader:zC,fragmentShader:kC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GC extends fo{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",v=new BC,d={},g=t.getContextAttributes();let y=null,M=null;const w=[],T=[],x=new xe;let S=null,P=null;const b=new wi;b.viewport=new Yt;const N=new wi;N.viewport=new Yt;const U=[b,N],C=new KE;let R=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let ne=w[F];return ne===void 0&&(ne=new Of,w[F]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(F){let ne=w[F];return ne===void 0&&(ne=new Of,w[F]=ne),ne.getGripSpace()},this.getHand=function(F){let ne=w[F];return ne===void 0&&(ne=new Of,w[F]=ne),ne.getHandSpace()};function j(F){const ne=T.indexOf(F.inputSource);if(ne===-1)return;const ve=w[ne];ve!==void 0&&(ve.update(F.inputSource,F.frame,c||o),ve.dispatchEvent({type:F.type,data:F.inputSource}))}function I(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",B);for(let F=0;F<w.length;F++){const ne=T[F];ne!==null&&(T[F]=null,w[F].disconnect(ne))}R=null,X=null,v.reset();for(const F in d)delete d[F];if(e.setRenderTarget(y),p=null,u=null,f=null,r=null,M=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){const F=P.camera;F.fov=P.fov,F.zoom=P.zoom,F.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",I),r.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,he=null,ge=null;g.depth&&(ge=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=g.stencil?ms:bs,he=g.stencil?pa:Mr);const Se={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Se),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new ei(u.textureWidth,u.textureHeight,{format:gr,type:Ei,depthTexture:new ga(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ei(p.framebufferWidth,p.framebufferHeight,{format:gr,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(F){for(let ne=0;ne<F.removed.length;ne++){const ve=F.removed[ne],he=T.indexOf(ve);he>=0&&(T[he]=null,w[he].disconnect(ve))}for(let ne=0;ne<F.added.length;ne++){const ve=F.added[ne];let he=T.indexOf(ve);if(he===-1){for(let Se=0;Se<w.length;Se++)if(Se>=T.length){T.push(ve),he=Se;break}else if(T[Se]===null){T[Se]=ve,he=Se;break}if(he===-1)break}const ge=w[he];ge&&ge.connect(ve)}}function z(F,ne){ne===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(ne.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let ne=F.near,ve=F.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),C.near=N.near=b.near=ne,C.far=N.far=b.far=ve,(R!==C.near||X!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,X=C.far),C.layers.mask=F.layers.mask|6,b.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;const he=F.parent,ge=C.cameras;z(C,he);for(let Se=0;Se<ge.length;Se++)z(ge[Se],he);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&F.isPerspectiveCamera&&(P={camera:F,fov:F.fov,zoom:F.zoom}),G(F,C,he)};function G(F,ne,ve){ve===null?F.matrix.copy(ne.matrixWorld):(F.matrix.copy(ve.matrixWorld),F.matrix.invert(),F.matrix.multiply(ne.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(ne.projectionMatrix),F.projectionMatrixInverse.copy(ne.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=r0*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)},this.getCameraTexture=function(F){return d[F]};let Z=null;function K(F,ne){if(h=ne.getViewerPose(c||o),m=ne,h!==null){const ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let he=!1;ve.length!==C.cameras.length&&(C.cameras.length=0,he=!0);for(let Ie=0;Ie<ve.length;Ie++){const tt=ve[Ie];let Ye=null;if(p!==null)Ye=p.getViewport(tt);else{const we=f.getViewSubImage(u,tt);Ye=we.viewport,Ie===0&&(e.setRenderTargetTextures(M,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(M))}let le=U[Ie];le===void 0&&(le=new wi,le.layers.enable(Ie),le.viewport=new Yt,U[Ie]=le),le.matrix.fromArray(tt.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(tt.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ie===0&&(C.matrix.copy(le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),he===!0&&C.cameras.push(le)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const Ie=f.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(Ie,r.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Ie=0;Ie<ve.length;Ie++){const tt=ve[Ie].camera;if(tt){let Ye=d[tt];Ye||(Ye=new zy,d[tt]=Ye);const le=f.getCameraImage(tt);Ye.sourceTexture=le}}}}for(let ve=0;ve<w.length;ve++){const he=T[ve],ge=w[ve];he!==null&&ge!==void 0&&ge.update(he,ne,c||o)}Z&&Z(F,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const se=new eM;se.setAnimationLoop(K),this.setAnimationLoop=function(F){Z=F},this.dispose=function(){}}}const HC=new yt,uM=new ut;uM.set(-1,0,0,0,1,0,0,0,1);function VC(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Zy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,y,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),h(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),u(v,d),d.isMeshPhysicalMaterial&&p(v,d,M)):d.isMeshMatcapMaterial?(s(v,d),m(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),_(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,y):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===In&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===In&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),y=g.envMap,M=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(HC.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(uM),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,y){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=y*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function h(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function u(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===In&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function _(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function WC(n,e,t,i){let r={},s={};function o(g,y){const M=y.program;i.uniformBlockBinding(g,M,r[g.id])}function a(g,y){let M=r[g.id];M===void 0&&(m(g),M=l(g),r[g.id]=M,g.addEventListener("dispose",v));const w=y.program;i.updateUBOMapping(g,w);const T=e.render.frame;s[g.id]!==T&&(c(g),s[g.id]=T)}function l(g){const y=n.createBuffer(),M=g.__size,w=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(g){const y=r[g.id],M=g.uniforms,w=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,x=M.length;T<x;T++){const S=M[T];if(Array.isArray(S))for(let P=0,b=S.length;P<b;P++)h(S[P],T,P,w);else h(S,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(g,y,M,w){if(u(g,y,M,w)===!0){const T=g.__offset,x=g.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){const b=x[P],N=_(b,!0);f(b,g.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,g.__data)}}function f(g,y,M){typeof g=="number"||typeof g=="boolean"?y[M]=g:g.isMatrix3?(y[M]=g.elements[0],y[M+1]=g.elements[1],y[M+2]=g.elements[2],y[M+3]=0,y[M+4]=g.elements[3],y[M+5]=g.elements[4],y[M+6]=g.elements[5],y[M+7]=0,y[M+8]=g.elements[6],y[M+9]=g.elements[7],y[M+10]=g.elements[8],y[M+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-M),M):g.toArray(y,M)}function u(g,y,M,w){const T=g.value,x=y+"_"+M;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);const S=w[x];let P=!1;for(let b=0;b<T.length;b++)p(T[b],S,b)===!0&&(P=!0);return P}return p(T,w,x)}function p(g,y,M){if(y[M]===void 0)return typeof g=="number"||typeof g=="boolean"?y[M]=g:ArrayBuffer.isView(g)?y[M]=g.slice():y[M]=g.clone(),!0;{const w=y[M];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return y[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function m(g){const y=g.uniforms;let M=0;const w=16;for(let x=0,S=y.length;x<S;x++){const P=Array.isArray(y[x])?y[x]:[y[x]];for(let b=0,N=P.length;b<N;b++){const U=P[b],C=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(y[x])||Array.isArray(U.value);let X=M;for(let I=0,B=C.length;I<B;I++){const z=C[I],G=_(z,R),Z=M%w,K=Z%G.boundary,se=Z+K;M+=K,se!==0&&w-se<G.storage&&(M+=w-se),I===0&&(X=M),M+=G.storage}const j=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new j((M-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}const T=M%w;return T>0&&(M+=w-T),g.__size=M,g.__cache={},this}function _(g,y){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(g){const y=g.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const XC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let lr=null;function YC(){return lr===null&&(lr=new Dy(XC,16,16,ao,jn),lr.name="DFG_LUT",lr.minFilter=ai,lr.magFilter=ai,lr.wrapS=Or,lr.wrapT=Or,lr.generateMipmaps=!1,lr.needsUpdate=!0),lr}class qC{constructor(e={}){const{canvas:t=P2(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ei}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=p,v=new Set([bm,Am,Tm]),d=new Set([Ei,Mr,Yl,pa,Sm,wm]),g=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const x=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let N=!1,U=null,C=null,R=null,X=null;this._outputColorSpace=Mi;let j=0,I=0,B=null,z=-1,G=null;const Z=new Yt,K=new Yt;let se=null;const F=new Ne(0);let ne=0,ve=t.width,he=t.height,ge=1,Se=null,nt=null;const Ie=new Yt(0,0,ve,he),tt=new Yt(0,0,ve,he);let Ye=!1;const le=new $l,we=new Im;let de=!1,ce=!1;const ye=new yt,Fe=new D,Te=new Yt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function Qe(){return B===null?ge:1}let Y=i;function vt(E,V){return t.getContext(E,V)}let it,dt,Pe,ct,Oe,Xe,L,A,ee,_e,me,be,Ce,fe,pe,Ee,H,ue,k,ie,re,O,Q;try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pm}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),Y===null){const V="webgl2";if(Y=vt(V,E),Y===null)throw vt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(E){throw t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),At("WebGLRenderer: "+E.message),E}function oe(){it=new KA(Y),it.init(),re=new OC(Y,it),dt=new kA(Y,it,e,re),Pe=new UC(Y,it),dt.reversedDepthBuffer&&u&&Pe.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),R=Y.createFramebuffer(),X=Y.createFramebuffer(),ct=new jA(Y),Oe=new MC,Xe=new FC(Y,it,Pe,Oe,dt,re,ct),L=new ZA(b),A=new t3(Y),O=new OA(Y,A),ee=new JA(Y,A,ct,O),_e=new tb(Y,ee,A,O,ct),ue=new eb(Y,dt,Xe),pe=new BA(Oe),me=new yC(b,L,it,dt,O,pe),be=new VC(b,Oe),Ce=new wC,fe=new RC(it),H=new FA(b,L,Pe,_e,m,l),Ee=new DC(b,_e,dt),Q=new WC(Y,ct,dt,Pe),k=new zA(Y,it,ct),ie=new QA(Y,it,ct),ct.programs=me.programs,b.capabilities=dt,b.extensions=it,b.properties=Oe,b.renderLists=Ce,b.shadowMap=Ee,b.state=Pe,b.info=ct}_!==Ei&&(P=new ib(_,t.width,t.height,a,r,s));const $=new GC(b,Y);this.xr=$,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(E){E!==void 0&&(ge=E,this.setSize(ve,he,!1))},this.getSize=function(E){return E.set(ve,he)},this.setSize=function(E,V,q=!0){if($.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=E,he=V,t.width=Math.floor(E*ge),t.height=Math.floor(V*ge),q===!0&&(t.style.width=E+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(ve*ge,he*ge).floor()},this.setDrawingBufferSize=function(E,V,q){ve=E,he=V,ge=q,t.width=Math.floor(E*q),t.height=Math.floor(V*q),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(_===Ei){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(Ie)},this.setViewport=function(E,V,q,J){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,V,q,J),Pe.viewport(Z.copy(Ie).multiplyScalar(Qe()).round())},this.getScissor=function(E){return E.copy(tt)},this.setScissor=function(E,V,q,J){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,V,q,J),Pe.scissor(K.copy(tt).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(E){Pe.setScissorTest(Ye=E)},this.setOpaqueSort=function(E){Se=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,q=!0){let J=0;if(E){let te=!1;if(B!==null){const Le=B.texture.format;te=v.has(Le)}if(te){const Le=B.texture.type,Ge=d.has(Le),De=H.getClearColor(),ze=H.getClearAlpha(),ke=De.r,ft=De.g,St=De.b;Ge?(g[0]=ke,g[1]=ft,g[2]=St,g[3]=ze,Y.clearBufferuiv(Y.COLOR,0,g)):(y[0]=ke,y[1]=ft,y[2]=St,y[3]=ze,Y.clearBufferiv(Y.COLOR,0,y))}else J|=Y.COLOR_BUFFER_BIT}V&&(J|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(J|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&Y.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),H.dispose(),Ce.dispose(),fe.dispose(),Xe.dispose(),Oe.dispose(),L.dispose(),_e.dispose(),ee.dispose(),O.dispose(),Q.dispose(),me.dispose(),$.dispose(),$.removeEventListener("sessionstart",mi),$.removeEventListener("sessionend",Ii),Ft.stop()};function Me(E){E.preventDefault(),dh("WebGLRenderer: Context Lost."),N=!0}function We(){dh("WebGLRenderer: Context Restored."),N=!1;const E=ct.autoReset,V=Ee.enabled,q=Ee.autoUpdate,J=Ee.needsUpdate,te=Ee.type;oe(),ct.autoReset=E,Ee.enabled=V,Ee.autoUpdate=q,Ee.needsUpdate=J,Ee.type=te}function Ae(E){At("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){const V=E.target;V.removeEventListener("dispose",pt),Dt(V)}function Dt(E){Ut(E),Oe.remove(E)}function Ut(E){const V=Oe.get(E).programs;V!==void 0&&(V.forEach(function(q){me.releaseProgram(q)}),E.isShaderMaterial&&me.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,q,J,te,Le){V===null&&(V=Ze);const Ge=te.isMesh&&te.matrixWorld.determinantAffine()<0,De=W(E,V,q,J,te);Pe.setMaterial(J,Ge);let ze=q.index,ke=1;if(J.wireframe===!0){if(ze=ee.getWireframeAttribute(q),ze===void 0)return;ke=2}const ft=q.drawRange,St=q.attributes.position;let Ke=ft.start*ke,wt=(ft.start+ft.count)*ke;Le!==null&&(Ke=Math.max(Ke,Le.start*ke),wt=Math.min(wt,(Le.start+Le.count)*ke)),ze!==null?(Ke=Math.max(Ke,0),wt=Math.min(wt,ze.count)):St!=null&&(Ke=Math.max(Ke,0),wt=Math.min(wt,St.count));const cn=wt-Ke;if(cn<0||cn===1/0)return;O.setup(te,J,De,q,ze);let Gt,kt=k;if(ze!==null&&(Gt=A.get(ze),kt=ie,kt.setIndex(Gt)),te.isMesh)J.wireframe===!0?(Pe.setLineWidth(J.wireframeLinewidth*Qe()),kt.setMode(Y.LINES)):kt.setMode(Y.TRIANGLES);else if(te.isLine){let Un=J.linewidth;Un===void 0&&(Un=1),Pe.setLineWidth(Un*Qe()),te.isLineSegments?kt.setMode(Y.LINES):te.isLineLoop?kt.setMode(Y.LINE_LOOP):kt.setMode(Y.LINE_STRIP)}else te.isPoints?kt.setMode(Y.POINTS):te.isSprite&&kt.setMode(Y.TRIANGLES);if(te.isBatchedMesh)if(it.get("WEBGL_multi_draw"))kt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Un=te._multiDrawStarts,Je=te._multiDrawCounts,Yn=te._multiDrawCount,Pt=ze?A.get(ze).bytesPerElement:1,Ds=Oe.get(J).currentProgram.getUniforms();for(let Fn=0;Fn<Yn;Fn++)Ds.setValue(Y,"_gl_DrawID",Fn),kt.render(Un[Fn]/Pt,Je[Fn])}else if(te.isInstancedMesh)kt.renderInstances(Ke,cn,te.count);else if(q.isInstancedBufferGeometry){const Un=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Je=Math.min(q.instanceCount,Un);kt.renderInstances(Ke,cn,Je)}else kt.render(Ke,cn)};function zt(E,V,q,J){U!==null&&E.isNodeMaterial&&U.setObject(J,E),de===!0&&pe.setState(E,q,!1),E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=In,E.needsUpdate=!0,Ns(E,V,J),E.side=oo,E.needsUpdate=!0,Ns(E,V,J),E.side=dn):Ns(E,V,J)}this.compile=function(E,V,q=null){q===null&&(q=E),U!==null&&U.renderStart(E,V,q),T=fe.get(q),T.init(V),S.push(T),q.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),E!==q&&E.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),ce=this.localClippingEnabled,de=pe.init(this.clippingPlanes,ce),de===!0&&pe.setGlobalState(this.clippingPlanes,V),U!==null&&Ee.render(T.state.shadowsArray,q,V);const J=new Set;return E.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Le=te.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const De=Le[Ge];zt(De,q,V,te),J.add(De)}else zt(Le,q,V,te),J.add(Le)}),T=S.pop(),U!==null&&U.renderEnd(),J},this.compileAsync=function(E,V,q=null){const J=this.compile(E,V,q);return new Promise(te=>{function Le(){if(J.forEach(function(Ge){const ze=Oe.get(Ge).currentProgram;(ze===void 0||ze.isReady())&&J.delete(Ge)}),J.size===0){te(E);return}setTimeout(Le,10)}it.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let $t=null;function bn(E){$t&&$t(E)}function mi(){Ft.stop()}function Ii(){Ft.start()}const Ft=new eM;Ft.setAnimationLoop(bn),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(E){$t=E,$.setAnimationLoop(E),E===null?Ft.stop():Ft.start()},$.addEventListener("sessionstart",mi),$.addEventListener("sessionend",Ii),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(E,V);const q=$.enabled===!0&&$.isPresenting===!0,J=P!==null&&(B===null||q)&&P.begin(b,B);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(V),V=$.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,V,B),T=fe.get(E,S.length),T.init(V),T.state.textureUnits=Xe.getTextureUnits(),S.push(T),ye.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?we.setFromArrayCamera(V):le.setFromProjectionMatrix(ye,er,V.reversedDepth),ce=this.localClippingEnabled,de=pe.init(this.clippingPlanes,ce),w=Ce.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Ge=b.xr.getDepthSensingMesh();Ge!==null&&Dn(Ge,V,-1/0,b.sortObjects)}Dn(E,V,0,b.sortObjects),w.finish(),U!==null&&U.updateLights(T.state.lightsArray),b.sortObjects===!0&&w.sort(Se,nt),Ve=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ve&&H.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),de===!0&&pe.beginShadows();const te=T.state.shadowsArray;if(Ee.render(te,E,V),de===!0&&pe.endShadows(),(J&&P.hasRenderPass())===!1){const Ge=w.opaque,De=w.transmissive;if(T.setupLights(),V.isArrayCamera){const ze=V.cameras;if(De.length>0)for(let ke=0,ft=ze.length;ke<ft;ke++){const St=ze[ke];Xn(Ge,De,E,St)}Ve&&H.render(E);for(let ke=0,ft=ze.length;ke<ft;ke++){const St=ze[ke];gi(w,E,St,St.viewport)}}else De.length>0&&Xn(Ge,De,E,V),Ve&&H.render(E),gi(w,E,V)}B!==null&&I===0&&(Xe.updateMultisampleRenderTarget(B),Xe.updateRenderTargetMipmap(B)),J&&P.end(b),E.isScene===!0&&E.onAfterRender(b,E,V),O.resetDefaultState(),z=-1,G=null,S.pop(),S.length>0?(T=S[S.length-1],Xe.setTextureUnits(T.state.textureUnits),de===!0&&pe.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function Dn(E,V,q,J){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const Ge=V.isArrayCamera?we:le;if(!E.frustumCulled||E.intersectsFrustum(Ge)){J&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);const De=_e.update(E),ze=E.material;ze.visible&&w.push(E,De,ze,q,Te.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){const Ge=V.isArrayCamera?we:le;if(!E.frustumCulled||E.intersectsFrustum(Ge)){const De=_e.update(E),ze=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Te.copy(De.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(ze)){const ke=De.groups;for(let ft=0,St=ke.length;ft<St;ft++){const Ke=ke[ft],wt=ze[Ke.materialIndex];wt&&wt.visible&&w.push(E,De,wt,q,Te.z,Ke,V)}}else ze.visible&&w.push(E,De,ze,q,Te.z,null,V)}}}const Le=E.children;for(let Ge=0,De=Le.length;Ge<De;Ge++)Dn(Le[Ge],V,q,J)}function gi(E,V,q,J){const{opaque:te,transmissive:Le,transparent:Ge}=E;T.setupLightsView(q),de===!0&&pe.setGlobalState(b.clippingPlanes,q),J&&Pe.viewport(Z.copy(J)),te.length>0&&vi(te,V,q),Le.length>0&&vi(Le,V,q),Ge.length>0&&vi(Ge,V,q),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Xn(E,V,q,J){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){const Ke=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new ei(1,1,{generateMipmaps:!0,type:Ke?jn:Ei,minFilter:ps,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Le=T.state.transmissionRenderTarget[J.id],Ge=J.viewport||Z;Le.setSize(Ge.z*b.transmissionResolutionScale,Ge.w*b.transmissionResolutionScale);const De=b.getRenderTarget(),ze=b.getActiveCubeFace(),ke=b.getActiveMipmapLevel();b.setRenderTarget(Le),b.getClearColor(F),ne=b.getClearAlpha(),ne<1&&b.setClearColor(16777215,.5),b.clear(),Ve&&H.render(q);const ft=b.toneMapping;b.toneMapping=Gr;const St=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),de===!0&&pe.setGlobalState(b.clippingPlanes,J),vi(E,q,J),Xe.updateMultisampleRenderTarget(Le),Xe.updateRenderTargetMipmap(Le),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let wt=0,cn=V.length;wt<cn;wt++){const Gt=V[wt],{object:kt,geometry:Un,material:Je,group:Yn}=Gt;if(Je.side===dn&&kt.layers.test(J.layers)){const Pt=Je.side;Je.side=In,Je.needsUpdate=!0,mo(kt,q,J,Un,Je,Yn),Je.side=Pt,Je.needsUpdate=!0,Ke=!0}}Ke===!0&&(Xe.updateMultisampleRenderTarget(Le),Xe.updateRenderTargetMipmap(Le))}b.setRenderTarget(De,ze,ke),b.setClearColor(F,ne),St!==void 0&&(J.viewport=St),b.toneMapping=ft}function vi(E,V,q){const J=V.isScene===!0?V.overrideMaterial:null;for(let te=0,Le=E.length;te<Le;te++){const Ge=E[te],{object:De,geometry:ze,group:ke}=Ge;let ft=Ge.material;ft.allowOverride===!0&&J!==null&&(ft=J),De.layers.test(q.layers)&&mo(De,V,q,ze,ft,ke)}}function mo(E,V,q,J,te,Le){U!==null&&te.isNodeMaterial&&U.setObject(E,te),E.onBeforeRender(b,V,q,J,te,Le),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),te.onBeforeRender(b,V,q,J,E,Le),te.transparent===!0&&te.side===dn&&te.forceSinglePass===!1?(te.side=In,te.needsUpdate=!0,b.renderBufferDirect(q,V,J,te,E,Le),te.side=oo,te.needsUpdate=!0,b.renderBufferDirect(q,V,J,te,E,Le),te.side=dn):b.renderBufferDirect(q,V,J,te,E,Le),E.onAfterRender(b,V,q,J,te,Le)}function ac(E){let V=0;for(const q of E)q.texture!==null&&V++;return V}function Ns(E,V,q){V.isScene!==!0&&(V=Ze);const J=Oe.get(E),te=T.state.lights,Le=T.state.shadowsArray,Ge=te.state.version,De=me.getParameters(E,te.state,Le,V,q,T.state.lightProbeGridArray),ze=me.getProgramCacheKey(De);let ke=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;const ft=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=L.get(E.envMap||J.environment,ft),J.envMapRotation=J.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",pt),ke=new Map,J.programs=ke,J.programVariants=new Map);let St=ke.get(ze);if(St!==void 0){if(J.currentProgram===St&&J.lightsStateVersion===Ge)return Pa(E,De),St}else De.uniforms=me.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,q,De),E.onBeforeCompile(De,b),St=me.acquireProgram(De,ze),ke.set(ze,St),J.uniforms=De.uniforms;const Ke=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ke.clippingPlanes=pe.uniform),Pa(E,De),J.needsLights=Ue(E),J.lightsStateVersion=Ge,J.needsLights&&(Ke.ambientLightColor.value=te.state.ambient,Ke.lightProbe.value=te.state.probe,Ke.sunLights.value=te.state.sun,Ke.sunLightShadows.value=te.state.sunShadow,Ke.directionalLights.value=te.state.directional,Ke.directionalLightShadows.value=te.state.directionalShadow,Ke.spotLights.value=te.state.spot,Ke.spotLightShadows.value=te.state.spotShadow,Ke.rectAreaLights.value=te.state.rectArea,Ke.ltc_1.value=te.state.rectAreaLTC1,Ke.ltc_2.value=te.state.rectAreaLTC2,Ke.pointLights.value=te.state.point,Ke.pointLightShadows.value=te.state.pointShadow,Ke.hemisphereLights.value=te.state.hemi,Ke.sunShadowMatrix.value=te.state.sunShadowMatrix,Ke.sunShadowCascade.value=te.state.sunShadowCascade,Ke.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ke.spotLightMatrix.value=te.state.spotLightMatrix,Ke.spotLightMap.value=te.state.spotLightMap,Ke.pointShadowMatrix.value=te.state.pointShadowMatrix),J.numLightProbeGrids=ac(T.state.lightProbeGridArray),J.currentProgram=St,J.uniformsList=null,St}function Qh(E,V,q,J,te){const Le=Oe.get(E),Ge=Le.currentProgram.id+","+J+","+te;let De=Le.programVariants.get(Ge);return De===void 0?(De=Ns(E,V,q),Le.programVariants.set(Ge,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=J,Le.toneMapping=te),De}function Ra(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=Du.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Pa(E,V){const q=Oe.get(E);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function W(E,V,q,J,te){V.isScene!==!0&&(V=Ze),Xe.resetTextureUnits();const Le=V.fog,Ge=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,De=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Et.workingColorSpace,ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ke=L.get(J.envMap||Ge,ze),ft=J.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,St=!!q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ke=!!q.morphAttributes.position,wt=!!q.morphAttributes.normal,cn=!!q.morphAttributes.color;let Gt=Gr;J.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Gt=b.toneMapping);const kt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Un=kt!==void 0?kt.length:0,Je=Oe.get(J),Yn=T.state.lights;if(de===!0&&(ce===!0||E!==G)){const Kt=E===G&&J.id===z;pe.setState(J,E,Kt)}let Pt=!1,Ds=!1;J.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Yn.state.version||te.isBatchedMesh&&Je.batching===!1||!te.isBatchedMesh&&Je.batching===!0||te.isBatchedMesh&&Je.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Je.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Je.instancing===!1||!te.isInstancedMesh&&Je.instancing===!0||te.isSkinnedMesh&&Je.skinning===!1||!te.isSkinnedMesh&&Je.skinning===!0||te.isInstancedMesh&&Je.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Je.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Je.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Je.instancingMorph===!1&&te.morphTexture!==null||Je.envMap!==ke||J.fog===!0&&Je.fog!==Le||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==pe.numPlanes||Je.numIntersection!==pe.numIntersection)||Je.vertexAlphas!==ft||Je.vertexTangents!==St||Je.morphTargets!==Ke||Je.morphNormals!==wt||Je.morphColors!==cn||Je.morphTargetsCount!==Un||Je.numLightProbeGrids!==ac(T.state.lightProbeGridArray)?Pt=!0:(Je.outputColorSpace!==De||Je.toneMapping!==Gt)&&(Ds=!0):(Pt=!0,Je.__version=J.version);let Fn=Je.currentProgram;(Pt===!0||Ds===!0)&&(Fn=Ds===!0?Qh(J,V,te,De,Gt):Ns(J,V,te),U&&J.isNodeMaterial&&U.onUpdateProgram(J,Fn,Je));let lc=!1,Jr=!1,Us=!1;const bt=Fn.getUniforms(),Cn=Je.uniforms;if(Pe.useProgram(Fn.program)&&(lc=!0,Jr=!0,Us=!0),J.id!==z&&(z=J.id,Jr=!0),lc||G!==E){Pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(Y,"projectionMatrix",E.projectionMatrix),bt.setValue(Y,"viewMatrix",E.matrixWorldInverse);const Sn=bt.map.cameraPosition;Sn!==void 0&&Sn.setValue(Y,Fe.setFromMatrixPosition(E.matrixWorld)),dt.logarithmicDepthBuffer&&bt.setValue(Y,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&bt.setValue(Y,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,Jr=!0,Us=!0)}if(Je.needsLights&&(Yn.state.sunShadowMap.length>0&&bt.setValue(Y,"sunShadowMap",Yn.state.sunShadowMap,Xe),Yn.state.directionalShadowMap.length>0&&bt.setValue(Y,"directionalShadowMap",Yn.state.directionalShadowMap,Xe),Yn.state.spotShadowMap.length>0&&bt.setValue(Y,"spotShadowMap",Yn.state.spotShadowMap,Xe),Yn.state.pointShadowMap.length>0&&bt.setValue(Y,"pointShadowMap",Yn.state.pointShadowMap,Xe)),te.isSkinnedMesh){bt.setOptional(Y,te,"bindMatrix"),bt.setOptional(Y,te,"bindMatrixInverse");const Kt=te.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),bt.setValue(Y,"boneTexture",Kt.boneTexture,Xe))}te.isBatchedMesh&&(bt.setOptional(Y,te,"batchingTexture"),bt.setValue(Y,"batchingTexture",te._matricesTexture,Xe),bt.setOptional(Y,te,"batchingIdTexture"),bt.setValue(Y,"batchingIdTexture",te._indirectTexture,Xe),bt.setOptional(Y,te,"batchingColorTexture"),te._colorsTexture!==null&&bt.setValue(Y,"batchingColorTexture",te._colorsTexture,Xe));const Xi=q.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&ue.update(te,q,Fn),(Jr||Je.receiveShadow!==te.receiveShadow)&&(Je.receiveShadow=te.receiveShadow,bt.setValue(Y,"receiveShadow",te.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(Cn.envMapIntensity.value=V.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=YC()),Jr){if(bt.setValue(Y,"toneMappingExposure",b.toneMappingExposure),Je.needsLights&&ae(Cn,Us),Le&&J.fog===!0&&be.refreshFogUniforms(Cn,Le),be.refreshMaterialUniforms(Cn,J,ge,he,T.state.transmissionRenderTarget[E.id]),Je.needsLights&&Je.numLightProbeGrids>0){const Kt=M;let Sn=0;for(const Er of T.state.lightProbeGridArray)Er.texture!==null&&(Kt.textures[Sn]=Er.texture,Kt.min[Sn]=Er.boundingBox.min,Kt.max[Sn]=Er.boundingBox.max,Kt.resolution[Sn]=Er.resolution,Sn++);for(const Er in Kt)Kt[Er].length=Sn;Cn.probesSH.value=Kt.textures,Cn.probesMin.value=Kt.min,Cn.probesMax.value=Kt.max,Cn.probesResolution.value=Kt.resolution}Du.upload(Y,Ra(Je),Cn,Xe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Du.upload(Y,Ra(Je),Cn,Xe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&bt.setValue(Y,"center",te.center),bt.setValue(Y,"modelViewMatrix",te.modelViewMatrix),bt.setValue(Y,"normalMatrix",te.normalMatrix),bt.setValue(Y,"modelMatrix",te.matrixWorld),J.uniformsGroups!==void 0){const Kt=J.uniformsGroups;for(let Sn=0,Er=Kt.length;Sn<Er;Sn++){const Km=Kt[Sn];Q.update(Km,Fn),Q.bind(Km,Fn)}}return Fn}function ae(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Ue(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,V,q){const J=Oe.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Oe.get(E.texture).__webglTexture=V,Oe.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){const q=Oe.get(E);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,q=0){B=E,j=V,I=q;let J=null,te=!1,Le=!1;if(E){const De=Oe.get(E);if(De.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(Y.FRAMEBUFFER,De.__webglFramebuffer),Z.copy(E.viewport),K.copy(E.scissor),se=E.scissorTest,Pe.viewport(Z),Pe.scissor(K),Pe.setScissorTest(se),z=-1;return}else if(De.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(De.__hasExternalTextures)Xe.rebindTextures(E,Oe.get(E.texture).__webglTexture,Oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ft=E.depthTexture;if(De.__boundDepthTexture!==ft){if(ft!==null&&Oe.has(ft)&&(E.width!==ft.image.width||E.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}const ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Le=!0);const ke=Oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[V])?J=ke[V][q]:J=ke[V],te=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?J=Oe.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?J=ke[q]:J=ke,Z.copy(E.viewport),K.copy(E.scissor),se=E.scissorTest}else Z.copy(Ie).multiplyScalar(ge).floor(),K.copy(tt).multiplyScalar(ge).floor(),se=Ye;if(q!==0&&(J=C),Pe.bindFramebuffer(Y.FRAMEBUFFER,J)&&Pe.drawBuffers(E,J),Pe.viewport(Z),Pe.scissor(K),Pe.setScissorTest(se),te){const De=Oe.get(E.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,q)}else if(Le){const De=V;for(let ze=0;ze<E.textures.length;ze++){const ke=Oe.get(E.textures[ze]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+ze,ke.__webglTexture,q,De)}}else if(E!==null&&q!==0){const De=Oe.get(E.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,De.__webglTexture,q)}z=-1};function mt(E){const V=Oe.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=dt.textureFormatReadable(E.format),V.__typeReadable=dt.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,q,J,te,Le,Ge,De=0){if(!(E&&E.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(ze=ze[Ge],Array.isArray(ze)&&(ze=ze[0])),ze){Pe.bindFramebuffer(Y.FRAMEBUFFER,ze);try{const ke=E.textures[De],ft=ke.format,St=ke.type;E.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);const Ke=mt(ke);if(Ke.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-J&&q>=0&&q<=E.height-te&&Y.readPixels(V,q,J,te,re.convert(ft),re.convert(St),Le)}finally{const ke=B!==null?Oe.get(B).__webglFramebuffer:null;Pe.bindFramebuffer(Y.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,V,q,J,te,Le,Ge,De=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(ze=ze[Ge],Array.isArray(ze)&&(ze=ze[0])),ze)if(V>=0&&V<=E.width-J&&q>=0&&q<=E.height-te){Pe.bindFramebuffer(Y.FRAMEBUFFER,ze);const ke=E.textures[De],ft=ke.format,St=ke.type;E.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);const Ke=mt(ke);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,wt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Le.byteLength,Y.STREAM_READ),Y.readPixels(V,q,J,te,re.convert(ft),re.convert(St),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const cn=B!==null?Oe.get(B).__webglFramebuffer:null;Pe.bindFramebuffer(Y.FRAMEBUFFER,cn);const Gt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await L2(Y,Gt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,wt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Le),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(wt),Y.deleteSync(Gt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,q=0){const J=Math.pow(2,-q),te=Math.floor(E.image.width*J),Le=Math.floor(E.image.height*J),Ge=V!==null?V.x:0,De=V!==null?V.y:0;Xe.setTexture2D(E,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,q,0,0,Ge,De,te,Le),Pe.unbindTexture()},this.copyTextureToTexture=function(E,V,q=null,J=null,te=0,Le=0){let Ge,De,ze,ke,ft,St,Ke,wt,cn;const Gt=E.isCompressedTexture?E.mipmaps[Le]:E.image;if(q!==null)Ge=q.max.x-q.min.x,De=q.max.y-q.min.y,ze=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,ft=q.min.y,St=q.isBox3?q.min.z:0;else{const bt=Math.pow(2,-te);Ge=Math.floor(Gt.width*bt),De=Math.floor(Gt.height*bt),E.isDataArrayTexture?ze=Gt.depth:E.isData3DTexture?ze=Math.floor(Gt.depth*bt):ze=1,ke=0,ft=0,St=0}J!==null?(Ke=J.x,wt=J.y,cn=J.z):(Ke=0,wt=0,cn=0);const kt=re.convert(V.format),Un=re.convert(V.type);let Je;V.isData3DTexture?(Xe.setTexture3D(V,0),Je=Y.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xe.setTexture2DArray(V,0),Je=Y.TEXTURE_2D_ARRAY):(Xe.setTexture2D(V,0),Je=Y.TEXTURE_2D),Pe.activeTexture(Y.TEXTURE0),Pe.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,V.flipY),Pe.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Pe.pixelStorei(Y.UNPACK_ALIGNMENT,V.unpackAlignment);const Yn=Pe.getParameter(Y.UNPACK_ROW_LENGTH),Pt=Pe.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ds=Pe.getParameter(Y.UNPACK_SKIP_PIXELS),Fn=Pe.getParameter(Y.UNPACK_SKIP_ROWS),lc=Pe.getParameter(Y.UNPACK_SKIP_IMAGES);Pe.pixelStorei(Y.UNPACK_ROW_LENGTH,Gt.width),Pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Gt.height),Pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,ke),Pe.pixelStorei(Y.UNPACK_SKIP_ROWS,ft),Pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,St);const Jr=E.isDataArrayTexture||E.isData3DTexture,Us=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const bt=Oe.get(E),Cn=Oe.get(V),Xi=Oe.get(bt.__renderTarget),Kt=Oe.get(Cn.__renderTarget);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,Xi.__webglFramebuffer),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Sn=0;Sn<ze;Sn++)Jr&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Oe.get(E).__webglTexture,te,St+Sn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Oe.get(V).__webglTexture,Le,cn+Sn)),Y.blitFramebuffer(ke,ft,ke+Ge,ft+De,Ke,wt,Ke+Ge,wt+De,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(te!==0||E.isRenderTargetTexture||Oe.has(E)){const bt=Oe.get(E),Cn=Oe.get(V);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,R),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,X);for(let Xi=0;Xi<ze;Xi++)Jr?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,bt.__webglTexture,te,St+Xi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,bt.__webglTexture,te),Us?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Cn.__webglTexture,Le,cn+Xi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Cn.__webglTexture,Le),te!==0?Y.blitFramebuffer(ke,ft,ke+Ge,ft+De,Ke,wt,Ke+Ge,wt+De,Y.COLOR_BUFFER_BIT,Y.NEAREST):Us?Y.copyTexSubImage3D(Je,Le,Ke,wt,cn+Xi,ke,ft,Ge,De):Y.copyTexSubImage2D(Je,Le,Ke,wt,ke,ft,Ge,De);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Us?E.isDataTexture||E.isData3DTexture?Y.texSubImage3D(Je,Le,Ke,wt,cn,Ge,De,ze,kt,Un,Gt.data):V.isCompressedArrayTexture?Y.compressedTexSubImage3D(Je,Le,Ke,wt,cn,Ge,De,ze,kt,Gt.data):Y.texSubImage3D(Je,Le,Ke,wt,cn,Ge,De,ze,kt,Un,Gt):E.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Le,Ke,wt,Ge,De,kt,Un,Gt.data):E.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Le,Ke,wt,Gt.width,Gt.height,kt,Gt.data):Y.texSubImage2D(Y.TEXTURE_2D,Le,Ke,wt,Ge,De,kt,Un,Gt);Pe.pixelStorei(Y.UNPACK_ROW_LENGTH,Yn),Pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Pt),Pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ds),Pe.pixelStorei(Y.UNPACK_SKIP_ROWS,Fn),Pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,lc),Le===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Y.generateMipmap(Je),Pe.unbindTexture()},this.initRenderTarget=function(E){Oe.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),Pe.unbindTexture()},this.resetState=function(){j=0,I=0,B=null,Pe.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}const Uu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ba{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $C=new km(-1,1,1,-1,0,1);class ZC extends Ot{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const KC=new ZC;class Gm{constructor(e){this._mesh=new je(KC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$C)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class JC extends ba{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ql.clone(e.uniforms),this.material=new mn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class M1 extends ba{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class QC extends ba{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new xe);this._width=i.width,this._height=i.height,t=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new JC(Uu),this.copyPass.material.blending=Js,this.timer=new JE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}M1!==void 0&&(o instanceof M1?i=!0:o instanceof QC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class eR extends ba{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const tR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class _a extends ba{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(s,o,{type:jn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new ei(s,o,{type:jn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new ei(s,o,{type:jn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}const a=tR;this.highPassUniforms=Ql.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ql.clone(Uu.uniforms),this.blendMaterial=new mn({uniforms:this.copyUniforms,vertexShader:Uu.vertexShader,fragmentShader:Uu.fragmentShader,premultipliedAlpha:!0,blending:Ci,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new li,this._fsQuad=new Gm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new xe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=_a.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_a.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new mn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}_a.BlurDirectionX=new xe(1,0);_a.BlurDirectionY=new xe(0,1);const su={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class nR extends ba{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ql.clone(su.uniforms),this.material=new Ky({name:su.name,uniforms:this.uniforms,vertexShader:su.vertexShader,fragmentShader:su.fragmentShader}),this._fsQuad=new Gm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Et.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_m?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ym?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const rs=[{text:"Grow a wood",short:"Trees",need:12,have:n=>n.trees,next:()=>"Grow your wood a little more",say:"Twelve trees. That is a proper wood, and it is yours."},{text:"Mix new colours",short:"Colours",need:4,have:n=>n.mixed,next:()=>"Mix a colour you have not tried",say:"Four colours that were not here this morning. Well done."},{text:"Feed the squirrel",short:"Acorns",need:3,have:n=>n.fed,next:n=>n.carried?"Give the squirrel an acorn":"Look for acorns on the deck",say:"She will remember you, that one. Three acorns is a feast."},{text:"Make paint from petals",short:"Petals",need:2,have:n=>n.petals,next:n=>n.open?"Pick the open flower":n.dryBeds?"Water the seed in the window box":n.growing?"Paint while the flower opens":n.seeds?"Plant a seed in the window box":"Trade an acorn for a seed",say:"Paint you grew yourself. You cannot get closer to a colour than that."},{text:"Meet the visitors",short:"Visitors",need:3,have:n=>n.seen,next:n=>n.guest?`Look out at ${n.guest}`:"Paint something new and see who comes",say:"Three visitors in one day. Word gets about when a place is kind."}],on=(n,e,t)=>Math.max(e,Math.min(t,n)),jt=n=>on(n,0,1),qe=(n,e,t)=>n+(e-n)*t,rt=(n,e,t)=>{const i=jt((t-n)/(e-n));return i*i*(3-2*i)},sn=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),xh=n=>{const e=jt(n)-1;return 1+2.4*e*e*e+1.4*e*e};function gn(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function $r(n,e,t,i,r){const s=new Float32Array(n*n),o=gn(r);let a=.5,l=0,c=e,h=t;for(let f=0;f<i&&c<=n&&h<=n;f+=1){const u=new Float32Array(c*h);for(let p=0;p<u.length;p+=1)u[p]=o();for(let p=0;p<n;p+=1){const m=p/n*h,_=Math.floor(m),v=(_+1)%h,d=rt(0,1,m-_);for(let g=0;g<n;g+=1){const y=g/n*c,M=Math.floor(y),w=(M+1)%c,T=rt(0,1,y-M),x=qe(u[_*c+M],u[_*c+w],T),S=qe(u[v*c+M],u[v*c+w],T);s[p*n+g]+=a*qe(x,S,d)}}l+=a,a*=.5,c*=2,h*=2}for(let f=0;f<s.length;f+=1)s[f]/=l;return s}const iR=(n,e)=>n[Math.min(n.length-1,Math.floor(e*n.length))],En=n=>196*Math.pow(2,n/12),rR=[[-12,0,4,7,12],[-15,-3,4,7,12],[-7,0,5,9,12],[-5,2,7,11,14]],sR=[0,1,2,3,0,2,1,3],Ka=[12,14,16,19,21,24,26,28],S1=.46;function oR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9;const r=e.createGain();r.gain.value=2.1;const s=e.createDynamicsCompressor();s.threshold.value=-16,s.knee.value=14,s.ratio.value=5,s.attack.value=.006,s.release.value=.28,r.connect(s).connect(t),i.connect(r);let o=i;const a=(K,se)=>{const F=e.createStereoPanner();F.pan.value=Math.max(-.85,Math.min(.85,(K-.5)*1.7)),F.connect(i),o=F,se(),o=i},c=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let K=0;K<2;K+=1){const se=c.getChannelData(K);let F=0;for(let ne=0;ne<se.length;ne+=1)F=qe(F,Math.random()*2-1,.45),se[ne]=F*Math.pow(1-ne/se.length,3)}const h=e.createConvolver();h.buffer=c;const f=e.createGain();f.gain.value=.45,h.connect(f).connect(r);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),p=u.getChannelData(0);for(let K=0;K<p.length;K+=1)p[K]=Math.random()*2-1;const m=(K,se,F,ne)=>{const ve=e.createBiquadFilter();ve.type=K,ve.frequency.value=se,ve.Q.value=F;const he=e.createGain();return he.gain.value=ne,ve.connect(he).connect(i),{filter:ve,gain:he}},_=K=>{const se=e.createBufferSource();se.buffer=u,se.loop=!0,se.connect(K),se.start()},v=m("bandpass",380,.5,.03);_(v.filter);const d=m("lowpass",420,.6,0);_(d.filter);const g=m("bandpass",2600,.35,0);_(g.filter);const y=m("lowpass",520,.4,0);_(y.filter);const M=m("bandpass",620,.8,0);_(M.filter);const w=e.createOscillator();w.frequency.value=4350;const T=e.createGain();T.gain.value=0;const x=e.createOscillator();x.type="square",x.frequency.value=27;const S=e.createGain();S.gain.value=.5,x.connect(S).connect(T.gain);const P=e.createGain();P.gain.value=0,w.connect(T).connect(P).connect(i),P.connect(h),w.start(),x.start();const b=(K,se,F,ne,ve)=>{const he=e.createOscillator();he.type="triangle",he.frequency.value=K;const ge=e.createOscillator();ge.frequency.value=K*2.005;const Se=e.createGain();Se.gain.setValueAtTime(ve,ne),Se.gain.exponentialRampToValueAtTime(1e-4,ne+F*.35);const nt=e.createGain();nt.gain.setValueAtTime(1e-4,ne),nt.gain.exponentialRampToValueAtTime(se,ne+.008),nt.gain.exponentialRampToValueAtTime(1e-4,ne+F);const Ie=e.createBiquadFilter();Ie.type="lowpass",Ie.frequency.setValueAtTime(900+K*4,ne),Ie.frequency.exponentialRampToValueAtTime(300+K,ne+F*.6),he.connect(nt),ge.connect(Se).connect(nt),nt.connect(Ie),Ie.connect(o),Ie.connect(h),he.start(ne),ge.start(ne),he.stop(ne+F+.05),ge.stop(ne+F+.05)},N=(K,se,F,ne)=>{const ve=e.createBiquadFilter();ve.type="lowpass",ve.frequency.value=520+K*.6;const he=e.createGain();he.gain.setValueAtTime(0,ne),he.gain.linearRampToValueAtTime(se,ne+F*.4),he.gain.linearRampToValueAtTime(0,ne+F);for(const ge of[-5,6]){const Se=e.createOscillator();Se.type="triangle",Se.frequency.value=K,Se.detune.value=ge,Se.connect(ve),Se.start(ne),Se.stop(ne+F+.05)}ve.connect(he),he.connect(i),he.connect(h)},U=(K,se,F,ne,ve,he=0)=>{const ge=e.currentTime+he,Se=e.createBufferSource();Se.buffer=u;const nt=e.createBiquadFilter();nt.type="bandpass",nt.Q.value=ve,nt.frequency.setValueAtTime(K,ge),nt.frequency.exponentialRampToValueAtTime(se,ge+F);const Ie=e.createGain();Ie.gain.setValueAtTime(1e-4,ge),Ie.gain.exponentialRampToValueAtTime(ne,ge+F*.25),Ie.gain.exponentialRampToValueAtTime(1e-4,ge+F),Se.connect(nt).connect(Ie).connect(o),Se.start(ge,Math.random()*1.5,F+.05)},C=(K,se,F,ne,ve=0)=>{const he=e.currentTime+ve,ge=e.createOscillator();ge.frequency.setValueAtTime(K,he),ge.frequency.exponentialRampToValueAtTime(se,he+F);const Se=e.createGain();Se.gain.setValueAtTime(1e-4,he),Se.gain.exponentialRampToValueAtTime(ne,he+Math.min(.01,F*.2)),Se.gain.exponentialRampToValueAtTime(1e-4,he+F),ge.connect(Se),Se.connect(o),Se.connect(h),ge.start(he),ge.stop(he+F+.02)};let R=0,X=0,j=3,I=1.5,B=.5,z=1,G=!1;const Z=K=>{const se=e.currentTime;if(K==="dab")U(1500+Math.random()*500,700,.12,.3,.8),U(2600,1200,.08,.12,1,.05);else if(K==="cloud")U(700,1300,.26,.24,.6);else if(K==="knife")U(2600,900,.3,.26,2.4),C(2100,1500,.12,.012);else if(K==="dip")C(240,130,.12,.2),U(500,260,.14,.24,1.5);else if(K==="wash"){for(let F=0;F<5;F+=1)U(500+F%2*500,900-F%2*350,.17,.26,2,F*.13);for(let F=0;F<4;F+=1)C(900+Math.random()*900,1700,.05,.035,.1+F*.16);C(2400,2380,.4,.03,.66)}else if(K==="take")C(1100,820,.06,.09),U(1800,2400,.07,.1,2);else if(K==="dry")U(3200,2400,.12,.08,1.2);else if(K==="gather")C(620,940,.09,.12),b(En(24),.07,.7,se+.05,.4);else if(K==="nibble")for(let F=0;F<14;F+=1)U(3e3+Math.random()*1200,2200,.035,.12,3,.25+F*.085+Math.random()*.02);else if(K==="log")C(150,70,.22,.32),U(700,260,.5,.26,.7,.08);else if(K==="step")C(105+Math.random()*18,62,.07,.1),U(420,220,.05,.05,1);else if(K==="deck")C(150+Math.random()*25,90,.08,.1),U(800,400,.05,.05,1);else if(K==="idea")[0,4,7,12].forEach((F,ne)=>b(En(12+F),.09,1.3,se+ne*.09,.5));else if(K==="sow")C(190,95,.1,.18),U(420,210,.2,.26,1.1);else if(K==="pour"){U(900,1700,1.05,.16,1.1,.45);for(let F=0;F<9;F+=1)C(700+Math.random()*1200,1500,.04,.03,.5+F*.1+Math.random()*.04);[7,12].forEach((F,ne)=>b(En(F),.07,1.2,se+.62+ne*.1,.4))}else if(K==="open")[12,16,19,24,28].forEach((F,ne)=>b(En(F),.08,1.8,se+ne*.075,.45));else if(K==="pick")C(520,300,.06,.12),U(2200,1100,.2,.12,1.4),[19,26].forEach((F,ne)=>b(En(F),.08,1.1,se+.35+ne*.09,.4));else if(K==="meet"){for(let F=0;F<4;F+=1)U(3400,2300,.07,.07,1.6,F*.09);[7,14,19,23].forEach((F,ne)=>b(En(F),.08,2,se+.1+ne*.12,.3))}else if(K==="aim")[0,7,12,16,19,24].forEach((F,ne)=>b(En(F),.11,2.6,se+ne*.1,.5));else if(K==="fall")C(420,210,.06,.07),C(380,220,.05,.04,.16),C(360,230,.04,.02,.27);else if(K==="seed")C(760,1180,.08,.09),b(En(19),.07,.8,se+.08,.4);else if(K==="hello")[7,12].forEach((F,ne)=>b(En(F),.08,1,se+ne*.12,.3));else if(K==="speak")C(196,185,.16,.05),C(247,233,.2,.045,.17);else if(K==="hung")[-12,0,4,7,11,14,19].forEach((F,ne)=>b(En(F),.13,4.5,se+ne*.13,.5));else if(K==="deer"){for(let F=0;F<4;F+=1)U(1400,700,.13,.07,.9,F*.21);b(En(0),.08,1.6,se+.2,.2)}else if(K==="birds")for(let F=0;F<9;F+=1)C(2500+F%3*420,3100+F%2*300,.07,.035,F*.085+F%3*.05);else if(K==="swans"){for(let F=0;F<3;F+=1)C(430,372,.2,.05,F*.34),C(866,742,.16,.018,F*.34);U(900,1500,.8,.07,1,.9)}else K==="eagle"?(C(2500,1750,.42,.04),C(2300,1600,.5,.032,.55)):K==="boat"?(C(210,150,.08,.13),C(190,140,.08,.1,.5),U(600,1100,.6,.1,1,.12),U(600,1e3,.6,.08,1,.75)):K==="butterflies"?[24,28,31,35].forEach((F,ne)=>b(En(F),.03,1,se+ne*.09,.3)):C(130,85,.2,.3,2.45)};return{bloom(K,se){const F=Ka[Math.min(Ka.length-1,Math.floor(K*Ka.length))]-(se?12:0),ne=e.currentTime;a(K,()=>{b(En(F),.16,1.8,ne,.7),b(En(F+12),.05,1.2,ne+.07,.6)})},play(K,se=.5){a(se,()=>Z(K))},update(K,se){const F=e.currentTime;if(e.state==="running"){if(v.gain.gain.setTargetAtTime(qe(.02,.1,se.outside)*(.75+Math.sin(F*.31)*.35),F,.4),v.filter.frequency.setTargetAtTime(340+Math.sin(F*.23)*130,F,.5),d.gain.gain.setTargetAtTime(.02+se.fire*.16,F,.3),g.gain.gain.setTargetAtTime(se.rain*qe(.045,.12,se.outside),F,.5),M.gain.gain.setTargetAtTime(se.outside*.05*Math.pow(.5+.5*Math.sin(F*.8+Math.sin(F*.23)*2),2),F,.3),y.gain.gain.setTargetAtTime(se.rain*qe(.2,.06,se.outside)*(.9+Math.sin(F*1.7)*.1),F,.5),P.gain.setTargetAtTime(se.evening*qe(.012,.028,se.outside)*(.6+Math.sin(F*2.1)*.4),F,.1),B-=K,B<=0&&(B=.12+Math.random()*.9,U(1500+Math.random()*2500,900,.018+Math.random()*.02,.05+se.fire*.22,1.5)),z-=K,z<=0&&(z=1,G=!G,se.outside<.5&&a(.7,()=>C(G?1750:2150,G?1300:1600,.022,.012))),I-=K,I<=0)if(I=2.2+Math.random()*5+se.evening*9+se.rain*8,se.evening>.6&&Math.random()<.6)C(392,380,.22,.05),C(330,322,.5,.055,.38),I+=3;else{const ne=2300+Math.random()*1500,ve=qe(.016,.034,se.outside),he=Math.random(),ge=2+Math.floor(Math.random()*4);a(Math.random(),()=>{for(let Se=0;Se<ge;Se+=1)C(ne*(he>.5?1+Se%2*.22:1.25-Se*.05),ne*(he>.5?1.18:.96),.09+he*.07,ve,Se*(.13+he*.07))})}for(R<F&&(R=F+.05);R<F+.25;){const ne=Math.floor(X/8),ve=X%8,he=rR[sR[ne%8]],ge=R+Math.random()*.018;if(ve===0)for(const Se of he.slice(1,4))N(En(Se),.012+se.life*.008+se.evening*.006,S1*11,ge);ve===0&&b(En(he[0]),.13,3.4,ge,.12),[2,3,5,6].includes(ve)&&Math.random()<.72&&b(En(he[1+(ve+ne)%4]),.05,1.9,ge,.25),ne%4!==3&&Math.random()<.2+se.life*.28-se.evening*.08&&(j=Math.max(0,Math.min(Ka.length-1,j+Math.round((Math.random()-.5)*4))),b(En(Ka[j]),.055+se.life*.02,2.2,ge,.35)),R+=S1*(1+se.evening*.16),X+=1}}}}}function ln(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){const f=n[h];let u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0;const f=[];for(let u=0;u<n.length;++u){const p=n[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(const h in s){const f=w1(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][u]);const m=w1(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function w1(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new Bt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const f=l/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){const _=h.getComponent(u,m);a.setComponent(u+f,m,_)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function aR(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],u=e*.5,p=Math.log10(1/e),m=Math.pow(10,p),_=u*m;for(let d=0;d<s;d++){const g=i?i.getX(d):d;let y="";for(let M=0,w=a.length;M<w;M++){const T=a[M],x=n.getAttribute(T),S=x.itemSize;for(let P=0;P<S;P++)y+=`${Math.trunc(x[f[P]](g)*m+_)},`}y in t?h.push(t[y]):(l.push(g),t[y]=o,h.push(o),o++)}const v=n.clone();for(const d in n.attributes)v.setAttribute(d,E1(n.attributes[d],l,c));for(const d in n.morphAttributes)v.morphAttributes[d]=n.morphAttributes[d].map(g=>E1(g,l,c));return v.setIndex(h),v}function E1(n,e,t=new Map){const i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize;let o=i?t.get(r):void 0;if(o===void 0){const l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[e[c]*s+h];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}const a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function et(n,e,t,i=1.2){return new ki({map:n.map,bumpMap:n.bump,bumpScale:i,color:e,roughness:t})}function st(n,e,t,i,r,s=0,o=1){const a=new fi(n,e,t,o,1,o),l=a.attributes.position,c=a.attributes.normal,h=a.attributes.uv;for(let f=0;f<l.count;f+=1){const u={x:l.getX(f),y:l.getY(f),z:l.getZ(f)},p=Math.abs(c.getX(f))>.5?"x":Math.abs(c.getY(f))>.5?"y":"z",m=["x","y","z"].filter(d=>d!==p),_=m.includes(i)?i:m[1],v=m[0]===_?m[1]:m[0];h.setXY(f,u[v]*r+s,u[_]*r+s*1.7)}return a}function Di(n,e,t,i=0,r=12,s=1){const o=new ht(n,n,e,r,s),a=o.attributes.uv;for(let l=0;l<a.count;l+=1)a.setXY(l,a.getX(l)*.7+i,a.getY(l)*e*.45+i*2.3);return t==="x"&&o.rotateZ(Math.PI/2),t==="z"&&o.rotateX(Math.PI/2),o}function T1(n){const e=n.attributes.normal,t=new Float32Array(e.count*3);for(let i=0;i<e.count;i+=1)t.fill(1-.72*rt(.45,.9,Math.abs(e.getY(i))),i*3,i*3+3);return n.setAttribute("color",new Bt(t,3)),n}class kr{constructor(){this.shapes=new Map}add(e,t,i=0,r=0,s=0,o=0){const a=t.index?t.toNonIndexed():t;o&&a.rotateY(o),a.translate(i,r,s);const l=this.shapes.get(e);return l?l.push(a):this.shapes.set(e,[a]),this}into(e,t=!0,i=!0,r){for(const[s,o]of this.shapes){let a=s;r&&(a=s.clone(),a.vertexColors=!0,o.forEach((c,h)=>this.shadeShape(c,.9+h*7919%97/97*.2,r)));const l=new je(ln(o),a);l.castShadow=t,l.receiveShadow=i,e.add(l)}this.shapes.clear()}shadeShape(e,t,i){const r=e.attributes.position,s=e.attributes.normal,o=e.getAttribute("color"),a=new Float32Array(r.count*3);for(let l=0;l<r.count;l+=1)a.fill(t*(o?o.getX(l):1)*i(r.getX(l),r.getY(l),r.getZ(l),s.getY(l)),l*3,l*3+3);e.setAttribute("color",new Bt(a,3))}}function ir(n,e,t){const i=n.attributes.position;for(let r=0;r<i.count;r+=1){const s=i.getX(r),o=i.getY(r),a=i.getZ(r),c=1+(Math.sin(s*7.1+t)*Math.cos(o*6.3+t*1.7)+Math.sin(a*8.7-t)*.6+Math.sin((s+o+a)*17+t)*.35)*e;i.setXYZ(r,s*c,o*c,a*c)}return n.computeVertexNormals(),n}function xt(n,e,t=0,i=0,r=0){const s=n.index?n.toNonIndexed():n,o=new Ne(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)a.set([o.r,o.g,o.b],l);return s.setAttribute("color",new Bt(a,3)),s.translate(t,i,r)}const Do=(n,e)=>({name:n,color:new Ne(e)}),d0=[Do("White",16184040),Do("Yellow",15907101),Do("Crimson",11739452),Do("Blue",2382e3),Do("Green",4880940),Do("Brown",5911840)],lR=5;class cR{constructor(){this.parts=[],this.load=0,this.color=new Ne(14208438),this.name="Clean"}dip(e){this.parts.push(e),this.parts.length>lR&&this.parts.shift(),this.load=1,uR(this.parts,this.color),this.name=fR(this.color)}wash(){this.parts=[],this.load=0,this.color.set(14208438),this.name="Clean"}get dirty(){return this.parts.length>0}}function uR(n,e){let t=0,i=0,r=0;for(const o of n){const a=o.color;t+=Math.log(a.r+.012),i+=Math.log(a.g+.012),r+=Math.log(a.b+.012)}const s=Math.max(1,n.length);return e.setRGB(Math.exp(t/s)-.012,Math.exp(i/s)-.012,Math.exp(r/s)-.012)}const hR=[["White",16184040],["Cream",15982504],["Yellow",15907101],["Marigold",14715426],["Butter",16045690],["Rust",11554847],["Autumn orange",13198111],["Crimson",11739452],["Rose",13660032],["Blush",15117744],["Plum",6236757],["Lavender",10128576],["Blue",2382e3],["Sky blue",7971026],["Pale blue",11848678],["Slate",4871272],["Storm grey",8226192],["Teal",3108200],["Sea green",6003328],["Green",4880940],["Spring green",9416252],["Moss",6514986],["Pine",2903347],["Sage",10334346],["Brown",5911840],["Umber",4008484],["Tan",11570536],["Olive",9075242],["Clay",9390644]],A1=hR.map(([n,e])=>({name:n,color:new Ne(e)}));function fR(n){let e=A1[0].name,t=1/0;for(const i of A1){const r=Math.sqrt(n.r)-Math.sqrt(i.color.r),s=Math.sqrt(n.g)-Math.sqrt(i.color.g),o=Math.sqrt(n.b)-Math.sqrt(i.color.b),a=r*r*1.1+s*s*1.6+o*o;a<t&&(t=a,e=i.name)}return e}const dR=n=>Math.sqrt(n.r*.3+n.g*.59+n.b*.11);function _h(n){return n.r>n.g*1.12&&n.r>n.b*1.5&&dR(n)>.3}const hn=n=>n.getContext("2d");function Sr(n,e,t=!0){const i=new lE(n);return t&&(i.wrapS=Xl,i.wrapT=Xl),e&&(i.colorSpace=Mi),i.anisotropy=8,i}function Ca(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=hn(i).createImageData(e,e),o=hn(r).createImageData(e,e),a=new Float32Array(4);for(let l=0;l<e;l+=1)for(let c=0;c<e;c+=1){const h=l*e+c;t(h,c,l,a);for(let f=0;f<3;f+=1)s.data[h*4+f]=jt(a[f])*255,o.data[h*4+f]=jt(a[3])*255;s.data[h*4+3]=255,o.data[h*4+3]=255}return hn(i).putImageData(s,0,0),hn(r).putImageData(o,0,0),{map:Sr(i,!0),bump:Sr(r,!1)}}function Bi(n,e,t,i,r=3){const o=$r(512,48,3,4,e),a=$r(512,6,2,3,e+3),l=gn(e+9),c=Array.from({length:Math.max(1,t)},()=>.82+l()*.36),h=Array.from({length:r},()=>({x:l()*512,y:l()*512,r:4+l()*9}));return Ca(n,512,(f,u,p,m)=>{const _=u/512*Math.max(1,t),v=Math.floor(_),d=t?rt(0,.035,Math.min(_-v,1-_+v)):1;let g=0;for(const w of h){const T=Math.hypot(u-w.x,(p-w.y)*.6)/w.r;T<2.4&&(g=Math.max(g,(1-rt(.5,2.4,T))*(.75+.25*Math.sin(T*9))))}const y=Math.pow(o[f],1.4),M=(.6+y*.46+(a[f]-.5)*.36)*c[v]*(1-g*.4)*qe(.25,1,d)*i;m[0]=.94*M,m[1]=.77*M,m[2]=.55*M,m[3]=(.35+y*.5-g*.2)*qe(.62,1,d)})}function pR(n){const t=gn(77),i=6,r=Array.from({length:i*i},(o,a)=>({x:(a%i+.15+t()*.7)/i,y:(Math.floor(a/i)+.15+t()*.7)/i,t:.7+t()*.5,w:t()})),s=$r(512,12,12,5,78);return Ca(n,512,(o,a,l,c)=>{const h=a/512+(s[o]-.5)*.05,f=l/512+(s[o]-.5)*.05;let u=9,p=9,m=r[0];for(const d of r){let g=Math.abs(h-d.x),y=Math.abs(f-d.y);g=Math.min(g,1-g),y=Math.min(y,1-y)*1.35;const M=g*g+y*y;M<u?(p=u,u=M,m=d):M<p&&(p=M)}const _=rt(.006,.04,Math.sqrt(p)-Math.sqrt(u)),v=m.t*(.55+s[o]*.6)*qe(.32,1,_);c[0]=qe(.52,.62,m.w)*v,c[1]=qe(.5,.53,m.w)*v,c[2]=qe(.5,.44,m.w)*v,c[3]=_*(.6+s[o]*.4)})}function Tt(n,e,t,i,r,s,o=1){const a=$r(i,t,t,4,e),l=$r(i,4,4,3,e+1);return Ca(n,i,(c,h,f,u)=>{const p=jt(.5+(a[c]-.5)*1.8*o+(l[c]-.5)*.7);u[0]=qe(r[0],s[0],p),u[1]=qe(r[1],s[1],p),u[2]=qe(r[2],s[2],p),u[3]=a[c]})}function yh(n,e,t){const r=$r(256,32,32,3,401);return Ca(n,256,(s,o,a,l)=>{const c=o/256*e,h=a/256*e,f=(Math.floor(c)+Math.floor(h))%2===0,u=Math.sin(f?c%1*Math.PI:h%1*Math.PI)*.8+r[s]*.2,p=1-t+t*u+(r[s]-.5)*.12;l[0]=p,l[1]=p,l[2]=p,l[3]=u})}function mR(n){const t=$r(256,48,48,3,431),i=s=>rt(.08,.12,s)*(1-rt(.46,.5,s)),r=s=>1-rt(.012,.022,Math.abs(s-.75));return Ca(n,256,(s,o,a,l)=>{const c=o/256*2%1,h=a/256*2%1,f=(i(c)+i(h))*.5,u=Math.min(1,r(c)+r(h))*.55,p=Math.sin((o+a)*.78)*.5+.5,m=.82+(t[s]-.5)*.4+p*.08;l[0]=qe(qe(.7,.16,f),.9,u)*m,l[1]=qe(qe(.17,.09,f),.8,u)*m,l[2]=qe(qe(.12,.1,f),.6,u)*m,l[3]=p*.5+t[s]*.5})}function gR(n){const t=[[.62,.24,.18],[.86,.72,.5],[.24,.36,.42],[.8,.62,.4],[.5,.2,.16],[.36,.42,.3],[.88,.76,.56]],i=$r(512,40,40,3,211);return Ca(n,512,(r,s,o,a)=>{const l=s/512-.5,c=o/512-.5,h=Math.hypot(l,c)*2*14,f=Math.floor(h),u=Math.sin(Math.atan2(c,l)*(f+1)*7+f)*.5+.5,p=Math.sin(h%1*Math.PI),m=t[f%t.length],_=(.55+u*.25+i[r]*.3)*(.55+p*.45);a[0]=m[0]*_,a[1]=m[1]*_,a[2]=m[2]*_,a[3]=p*(.5+u*.5)})}function hM(n){const t=n.canvas2d(128,128),i=hn(t),r=i.createImageData(128,128),s=$r(128,5,5,4,55);for(let o=0;o<128*128;o+=1){const a=o%128/128-.5,l=Math.floor(o/128)/128-.5,c=Math.hypot(a,l)*2+(s[o]-.5)*.7;r.data[o*4]=255,r.data[o*4+1]=255,r.data[o*4+2]=255,r.data[o*4+3]=255*(1-rt(.3,.86,c))*(1-rt(.85,1,Math.hypot(a,l)*2))}return i.putImageData(r,0,0),Sr(t,!0,!1)}function Zr(n,e){const t=n.canvas2d(64,64),i=hn(t),r=i.createRadialGradient(32,32,0,32,32,32);for(let s=0;s<=8;s+=1)r.addColorStop(s/8,`rgba(255,255,255,${Math.pow(1-s/8,e).toFixed(3)})`);return i.fillStyle=r,i.fillRect(0,0,64,64),Sr(t,!0,!1)}function vR(n){const i=n.canvas2d(64,128),r=hn(i),s=r.createImageData(64,128);for(let o=0;o<128;o+=1)for(let a=0;a<64;a+=1){const l=1-o/128,c=.42*Math.pow(1-l,.65)*rt(-.02,.16,l)+.01,h=Math.abs(a/64-.5+Math.sin(l*7)*.05*l)/c,f=1-rt(.2,1,h),u=f*(1-l*.75),p=(o*64+a)*4;s.data[p]=255,s.data[p+1]=110+140*u,s.data[p+2]=20+150*u*u,s.data[p+3]=255*f*(1-l*.4)}return r.putImageData(s,0,0),Sr(i,!0,!1)}const $o=1.38,$s=.92,ou=new D(1.45,1.52,-1.35),od=new D(4,.5,.65),mr=new D(3.7,2.14,.65),ri=new D(-1.75,.86,-3.36),xR=new D(-.1,.8,-1.35),Jn=new D(-2.85,0,-1.9),Lr=new D(-3.62,1.5,-2.6),cr=2.7,hr=4.4;function _R(n,e,t,i){const r=4.5-Math.abs(n),s=3.5-Math.abs(t);if(r<-.2||s<-.2||e<-.05)return 1;const o=hr-(hr-cr)*(Math.abs(n)/4.6)-e;if(o<.02)return .88;const a=Math.max(0,Math.min(r,s));let l=1-.34*Math.exp(-Math.max(0,r,s)/.45);return e<.02&&i>.5?l*=1-.5*Math.exp(-a/.32):l*=1-.36*Math.exp(-Math.max(0,e)/.2),a<.3&&(l*=1-.34*Math.exp(-o/.3)),l}const fr={x0:-2.75,x1:1.95,y0:.72,y1:3.02},Zo={x0:2.72,x1:3.88,y0:0,y1:2.2},b1=4;function yR(n,e,t,i){const r=gn(88),s=new kr,o=et(Bi(n,3,0,1),16179910,.82,3),a=et(Bi(n,8,5,.95),15718840,.66,.9),l=et(Bi(n,12,0,1.05),14201998,.6,2),c=et(Bi(n,15,0,1.2),16510683,.7,1.5),h=et(pR(n),13221812,.95,6),f=yh(n,32,.25),u=et(Tt(n,71,32,128,[.5,.5,.52],[.8,.8,.8]),3815478,.55,1);u.metalness=.6;const p=Tt(n,73,20,128,[.8,.8,.78],[1,1,1],.6),m=()=>r()*3;s.add(a,st(9.3,.2,7.3,"z",.6,0,16),0,-.1,0);const _=(k,ie)=>{for(let re=.12;re<hr-.15;re+=.27){const O=re<cr?4.72:4.6*(1-(re-cr)/(hr-cr));let Q=-O;const oe=ie.filter($=>re>$.y0&&re<$.y1).sort(($,Me)=>$.x0-Me.x0);for(const $ of[...oe,{x0:O,x1:O,y0:0,y1:0}]){const Me=$.x0-Q;Me>.05&&s.add(o,T1(Di(.17,Me,"x",m(),12,Math.ceil(Me/1.5))),Q+Me/2,re,k),Q=$.x1}}},v=fr,d=Zo;_(-3.62,[v,d]),_(3.62,[]);for(const k of[-4.62,4.62])for(let ie=.12;ie<cr+.05;ie+=.27)s.add(o,T1(Di(.17,7.5,"z",m(),12,6)),k,ie,0);for(const k of[-4.64,4.64])s.add(l,st(.12,3.1,7.4,"z",1),k,1.22,0);for(const k of[-3.7,3.6]){const ie=new Ta([new xe(-4.7,-.3),new xe(4.7,-.3),new xe(4.7,cr),new xe(0,hr+.05),new xe(-4.7,cr)]);if(k<0)for(const re of[v,d])ie.holes.push(new o0([new xe(re.x0,re.y0),new xe(re.x1,re.y0),new xe(re.x1,re.y1),new xe(re.x0,re.y1)]));s.add(l,new sc(ie,{depth:.1,bevelEnabled:!1}),0,0,k)}const g=Math.atan2(hr-cr,4.6),y=Math.hypot(hr-cr,4.6)+.55;for(const k of[-1,1]){const ie=st(y,.12,8.6,"x",.7);ie.rotateZ(-k*g),s.add(a,ie,k*(Math.cos(g)*y*.5),hr+.08-Math.sin(g)*y*.5,0);for(let re=-3;re<=3.01;re+=1.5){const O=st(y-.5,.13,.1,"x",1,m());O.rotateZ(-k*g),s.add(l,O,k*(Math.cos(g)*(y-.5)*.5),hr-.05-Math.sin(g)*(y-.5)*.5,re)}}s.add(l,Di(.13,7.3,"z"),0,hr-.15,0);for(const k of[-1.6,1.6])s.add(l,st(9.2,.2,.18,"x",1,k),0,cr+.05,k);const M=v.x1-v.x0,w=(v.x0+v.x1)/2,T=v.y1-v.y0;for(const k of[v.x0,v.x1])s.add(l,st(.14,T+.1,.42,"y",1,m()),k,v.y0+T/2,-3.62);s.add(l,st(M+.3,.14,.42,"x",1),w,v.y1,-3.62),s.add(c,st(M+.34,.08,.62,"x",1),w,v.y0+.04,-3.5);for(const k of[v.x0+M/3,v.x0+M*2/3])s.add(l,st(.055,T,.07,"y",1,m()),k,v.y0+T/2,-3.66);s.add(l,st(M,.05,.06,"x",1),w,2.42,-3.66);for(const k of[d.x0,d.x1])s.add(l,st(.12,2.25,.42,"y",1,m()),k,1.12,-3.62);s.add(l,st(1.4,.13,.42,"x",1),3.3,2.22,-3.62),s.add(c,st(.07,2.1,1.08,"y",1.3),3.98,1.07,-4.36),s.add(a,st(4.6,.14,3.1,"x",.6),4.55,-.09,-5.2);for(const k of[2.35,4.55,6.75])s.add(o,Di(.09,1.02,"y",m()),k,.45,-6.66);for(const k of[-5.2,-3.95])for(const ie of[2.35,6.75])s.add(o,Di(.09,1.02,"y",m()),ie,.45,k);s.add(o,Di(.075,4.6,"x"),4.55,.94,-6.66).add(o,Di(.05,4.5,"x"),4.55,.5,-6.66);for(const k of[2.35,6.75])s.add(o,Di(.075,2.8,"z"),k,.94,-5.27).add(o,Di(.05,2.8,"z"),k,.5,-5.27);for(const k of[2.5,4.55,6.6])s.add(o,Di(.14,5,"y"),k,-2.6,-6.4);s.add(h,st(9.7,3,7.7,"y",.4),0,-1.71,0),s.add(c,st(1.3,.07,.4,"x",1),5.6,.44,-4.35).add(l,st(.08,.42,.36,"y",1),5.1,.2,-4.35).add(l,st(.08,.42,.36,"y",1),6.1,.2,-4.35),s.add(h,st(.75,.98,.55,"y",.95),4.12,.49,-.08).add(h,st(.75,.98,.55,"y",.95,.3),4.12,.49,1.38).add(h,st(.75,4.4,2.01,"y",.95,.6),4.12,3.16,.65).add(h,st(.22,1,.94,"y",.95),4.4,.5,.65).add(h,st(.65,.09,2.1,"z",.95,.2),3.48,.035,.65),s.add(u,new ht(.014,.014,.1,10).rotateZ(Math.PI/2-.3),mr.x+.03,mr.y+.3,mr.z),s.add(l,st(.34,.13,2.2,"z",1),3.66,1.42,.65);for(const[k,ie,re]of[[3.98,.55,.2],[4.05,.78,-.3],[3.95,.68,1.3]])s.add(o,Di(.06,.5,"z",m()).rotateX(.1),k,.16+Math.abs(re)*.08,ie,re);for(const[k,ie]of[[-.12,.2],[.02,.13],[1.44,.17]])s.add(au(p,15787208,.5),new ht(.035,.038,ie,12),3.62,1.49+ie/2,k);for(let k=0;k<7;k+=1)s.add(o,Di(.055,.42,"x",m()),4.05,.09+Math.floor(k/3)*.1,2.15+k%3*.12+Math.floor(k/3)%2*.06);const x=xR;s.add(a,st(1.36,.06,.72,"x",.8),x.x,x.y-.03,x.z).add(l,st(1.2,.1,.58,"x",1),x.x,x.y-.11,x.z);for(const k of[-.58,.58])for(const ie of[-.27,.27])s.add(l,st(.07,.74,.07,"y",1,m()),x.x+k,.37,x.z+ie);for(const k of[.45,.95,1.45])s.add(l,st(2.1,.05,.36,"x",1,k),1.9,k,3.25);for(const k of[.87,2.93])s.add(l,st(.06,1.55,.36,"y",1,k),k,.77,3.25);const S=[11739452,2382e3,15907101,4880940,15327952,8014442,4157299,13198111].map(k=>au(p,k,.45));for(let k=0;k<26;k+=1){const ie=[.475,.975,1.475][k%3],re=1.02+k/26*1.8+(r()-.5)*.04,O=S[Math.floor(r()*S.length)];if(r()>.45){const Q=.2+r()*.12;s.add(O,st(.05,Q,.2,"y",2),re,ie+Q/2,3.24)}else s.add(O,new ht(.055,.055,.13,14),re,ie+.065,3.2)}const P=et(f,8145466,.95,4),b=et(f,14267514,.95,4),N=(k,ie,re)=>ir(new xn(.5,.35,6,14).scale(k,ie*.74,re),.006,2);s.add(P,N(.95,.42,.9),-3.15,.36,2.5).add(P,N(.95,1.05,.32),-3.32,.75,2.88,-.45).add(P,N(.26,.62,.85),-3.63,.46,2.28,-.45).add(P,N(.26,.62,.85),-2.78,.46,2.72,-.45).add(b,N(.46,.4,.18),-3.16,.76,2.62,-.45),s.add(u,new ht(.17,.2,.04,20),-4.05,.02,1.75).add(u,new ht(.016,.016,1.6,8),-4.05,.82,1.75);const U=au(p,11822142,.85),C=et(Tt(n,19,22,128,[.4,.5,.3],[.9,1,.7]),7313996,.8);C.side=dn;for(const[k,ie,re,O]of[[1.5,.8,-3.42,.75],[-4.1,0,.4,1.7],[2.42,0,-3.1,1.3]]){s.add(U,new ht(.12*O,.085*O,.17*O,16),k,ie+.085*O,re);for(let Q=0;Q<13;Q+=1){const oe=new ot(.05*O,6,5).scale(.55,3.4,.14).translate(0,.15*O,0);oe.rotateZ(.25+r()*.75),oe.rotateY(Q*2.4),s.add(C,oe,k,ie+.15*O,re)}}const R=new je(new ht(1.35,1.35,.025,64),et(gR(n),16777215,.98,5));R.position.set(-.4,.013,1.35),R.receiveShadow=!0,e.add(R);const X=Math.atan2(-.52,.85),j=(k,ie)=>{const re=Math.sin(ie),O=Math.cos(ie),Q=(oe,$,Me,We)=>s.add(c,oe,k.x+$*O+We*re,Me,k.z-$*re+We*O,ie);for(const oe of[-1,1])Q(st(.05,2.15,.045,"y",1,oe).rotateX(-.12).rotateZ(oe*-.07),oe*.36,1.06,-.02);Q(st(.05,2,.045,"y",1,.4).rotateX(.32),0,.96,-.54),Q(st(1.05,.05,.12,"x",1),0,k.y-.52,.04),Q(st(.7,.05,.05,"x",1),0,.45,.03)};j(ou,X);const I=Math.atan2(Jn.x-Lr.x,Jn.z-Lr.z);j(Lr,I),s.into(e,!0,!0,_R);const B=yh(n,96,.12),z=k=>new ki({map:k,color:14605010,bumpMap:B.bump,bumpScale:.18,roughness:.72}),G=new Rt,Z=new je(new pn($o,$s),z(t));Z.position.z=.022,Z.receiveShadow=!0;const K=new je(st($o,$s,.04,"x",1),et(f,15327176,.9));K.castShadow=!0;const se=new kr,F=.09;for(const k of[-1,1])se.add(l,st($o+F*2,F,.075,"x",1.4),0,k*($s/2+F/2-.012),.016),se.add(l,st(F,$s,.07,"y",1.4),k*($o/2+F/2-.012),0,.016);const ne=new Rt;se.into(ne),G.add(Z,K,ne),e.add(G);const ve={position:ou.clone(),quaternion:new di().setFromEuler(new pi(-.12,X,0,"YXZ"))},he={position:mr.clone().setX(mr.x-.05),quaternion:new di().setFromEuler(new pi(0,-Math.PI/2,0))},ge=new je(new pn(1.05,.7),z(i));ge.position.copy(Lr).add(new D(Math.sin(I)*.03,0,Math.cos(I)*.03)),ge.rotation.set(-.12,I,0,"YXZ"),e.add(ge);const Se=new je(st(1.05,.7,.03,"x",1),et(f,15327176,.9));Se.position.copy(Lr),Se.rotation.copy(ge.rotation),Se.castShadow=!0,e.add(Se);const nt=[],Ie=(k,ie,re,O,Q=0)=>nt.push(new pn(re,O).rotateX(-Math.PI/2).rotateY(Q).translate(k,.006+nt.length*3e-4,ie));Ie(x.x,x.z,2,1.35);for(const k of[-.58,.58])for(const ie of[-.27,.27])Ie(x.x+k,x.z+ie,.34,.34);Ie(ou.x+.12,ou.z-.2,1.5,1.25,X),Ie(Lr.x-.1,Lr.z-.1,1.4,1.2,I),Ie(Jn.x,Jn.z,.95,.85),Ie(Jn.x,Jn.z,.55,.5),Ie(-3.15,2.5,1.9,1.8,-.45),Ie(1.9,3.2,2.9,1),Ie(3.6,.65,1.6,3.1),Ie(4,2.27,.95,.8),Ie(-4.05,1.75,.7,.7),Ie(-4.1,.4,.75,.75),Ie(2.42,-3.1,.6,.6),Ie(-.4,1.35,3.3,3.3),Ie(5.6,-4.35,1.7,.75),Ie(3.98,-4.36,.35,1.4);const tt=new je(ln(nt),new li({map:Zr(n,.9),color:1838597,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));tt.renderOrder=1,e.add(tt);const Ye=new Rt;Ye.position.set(x.x-.02,x.y+.1,x.z+.1),Ye.rotation.x=.36,e.add(Ye);const le=new je(new ht(.5,.5,.022,48).scale(1.12,1,.52),et(Bi(n,41,0,1.1),14262374,.4,1));le.castShadow=!0,le.receiveShadow=!0,Ye.add(le);const we=Tt(n,87,16,128,[.82,.82,.82],[1,1,1],.8),de=(k,ie,re,O,Q)=>{const oe=et(we,k,.28,3),$=new je(ir(new ot(O,20,14),.07,Q).scale(1,.42,.9),oe);return $.position.set(ie,.014,re),$.castShadow=!0,Ye.add($),$},ce=d0.map((k,ie)=>{const re=-.42+ie*.168,O=-.1-Math.sin(ie/5*Math.PI)*.06;return de(k.color,re,O,.06,ie*3),new D(re,.03,O).applyEuler(Ye.rotation).add(Ye.position)}),ye=de(14208438,.02,.1,.095,40).material;ye.roughness=.2;const Fe=[[-.36,.055],[-.2,.13],[.24,.125],[.39,.045]].map(([k,ie],re)=>{const O=de(16777215,k,ie,.05,50+re);return O.visible=!1,{mesh:O,age:9,at:new D(k,.03,ie).applyEuler(Ye.rotation).add(Ye.position)}}),Te=new D(x.x+.53,x.y+.12,x.z-.1),Ze=new ki({map:p.map,bumpMap:p.bump,color:14675696,transparent:!0,opacity:.28,roughness:.26,envMapIntensity:2.2,depthWrite:!1,side:dn}),Ve=new je(new ht(.095,.085,.24,24,1,!0),Ze);Ve.position.copy(Te);const Qe=new ki({map:p.map,bumpMap:p.bump,color:10405586,roughness:.34,transparent:!0,opacity:.82}),Y=new je(new ht(.086,.079,.17,24),Qe);Y.position.copy(Te).setY(Te.y-.03),e.add(Y,Ve);const vt=new kr,it=[],dt=[];for(let k=0;k<4;k+=1){const ie=x.x-.55+k*.25,re=x.z-.25;vt.add(au(p,[5208666,8363968,9144209,11032378][k],.4),new ht(.05,.045,.12,18),ie,x.y+.06,re);const O=Hm(n,k);O.group.position.set(ie,x.y+.27,re),O.group.rotation.set(-.12,k*.8,.1-k*.07),e.add(O.group),dt.push(O.group),it.push(new D(ie,x.y+.26,re))}vt.into(e);const Pe=vR(n),ct=[];for(let k=0;k<6;k+=1){const ie=new sa(new Qs({map:Pe,blending:Ci,depthWrite:!1,transparent:!0,color:16777215}));ie.center.set(.5,.05),ie.position.set(3.93+k%2*.07,.2,.42+k*.09),e.add(ie),ct.push(ie)}const Oe=new nu(16747068,6,9,1.8);Oe.position.set(3.35,.65,.65),e.add(Oe);const Xe=new ki({map:f.map,bumpMap:f.bump,color:15916208,emissive:16758886,emissiveIntensity:.1,side:dn,roughness:.9}),L=new je(new ht(.15,.27,.3,28,1,!0),Xe);L.position.set(-4.05,1.68,1.75),e.add(L);const A=new nu(16761466,0,8,1.7);A.position.set(-3.8,1.62,1.8);const ee=new nu(16763274,0,7,1.6);ee.position.set(.5,2.45,-.9);const _e=new je(new ot(.075,16,12),new ki({map:p.map,color:16773328,emissive:16760432,emissiveIntensity:.2,roughness:.4}));_e.position.copy(ee.position);const me=new kr().add(u,new qr(.17,.12,24,1,!0).translate(0,.08,0),.5,2.47,-.9).add(u,new ht(.006,.006,1.5,6),.5,3.33,-.9);u.side=dn,me.into(e,!1),e.add(A,ee,_e);const be=_e.material,Ce=new sa(new Qs({map:Zr(n,1.6),color:16742954,blending:Ci,depthWrite:!1,transparent:!0,opacity:.6}));Ce.position.set(3.9,.35,.65),Ce.scale.set(1.5,1.1,1),e.add(Ce);const fe=[[-.12,.2],[.02,.13],[1.44,.17]].map(([k,ie])=>{const re=new sa(new Qs({map:Pe,blending:Ci,depthWrite:!1,transparent:!0,opacity:0}));return re.center.set(.5,.05),re.position.set(3.62,1.485+ie,k),e.add(re),re}),pe=new nu(16770756,5,14,1.2);pe.position.set(-.6,1.55,.2),e.add(pe);let Ee=1;const H=new Ne(14208438),ue=new Ne(10405586);return{walls:[{x0:-9,x1:-4.42,z0:-4,z1:4},{x0:4.42,x1:9,z0:-3.4,z1:4},{x0:-9,x1:9,z0:3.42,z1:6},{x0:-9,x1:2.8,z0:-9,z1:-3.38},{x0:3.8,x1:9,z0:-3.86,z1:-3.38},{x0:2,x1:9,z0:-9,z1:-6.55},{x0:6.65,x1:9,z0:-7,z1:-3},{x0:1,x1:2.45,z0:-7,z1:-3.38},{x0:3.9,x1:4.06,z0:-4.9,z1:-3.8},{x0:4.9,x1:6.3,z0:-4.56,z1:-4.14},{x0:3.2,x1:5,z0:-.42,z1:2.55},{x0:x.x-.68,x1:x.x+.68,z0:x.z-.36,z1:x.z+.36},{x0:.95,x1:2,z0:-1.95,z1:-1.05},{x0:.8,x1:3,z0:3.02,z1:4},{x0:-4.6,x1:-2.55,z0:1.55,z1:4},{x0:-4.5,x1:-2.5,z0:-4,z1:-1.6}],picture:G,canvas:Z,easelPose:ve,hookPose:he,pigments:ce,jar:Te,brushes:it,stood:dt,mixture:H,water:ue,bobCanvas:ge,frame:ne,wells:Fe.map(k=>k.at),fillWell(k,ie){const re=Fe[k];re.mesh.visible=ie!==null,ie&&(re.mesh.material.color.copy(ie),re.age=0)},hangEarlier(k,ie){const re=new Rt,O=new je(new pn(.96,.64),z(ie));O.position.z=.03;const Q=new je(st(1.08,.76,.05,"x",1.4),l);Q.castShadow=!0,re.add(O,Q),re.position.set(.1-k*1.25,1.9,3.41),re.rotation.y=Math.PI,e.add(re)},update(k,ie,re,O){Ee=sn(Ee,re,2,k),ct.forEach((oe,$)=>{const Me=.75+Math.sin(ie*(7+$)+$*2)*.16+Math.sin(ie*15.3+$*5)*.1;oe.scale.set((.17+Ee*.1)*(.9+Me*.2),(.16+Ee*.42)*Me,1),oe.material.color.setScalar(.5+Ee*.75)}),fe.forEach((oe,$)=>{oe.material.opacity=Math.min(1,O*1.6),oe.visible=O>.02,oe.material.color.setScalar(1.5),oe.scale.set(.035+Math.sin(ie*11+$*3)*.002,.085+Math.sin(ie*8.3+$*2)*.008,1)});const Q=.9+Math.sin(ie*9.1)*.05+Math.sin(ie*23)*.05;Oe.intensity=(1.6+Ee*6)*Q*qe(.75,1.15,O),Ce.material.opacity=.3+Ee*.4,pe.intensity=qe(5,1.6,O),A.intensity=O*8,ee.intensity=2.6+O*6,Xe.emissiveIntensity=.08+O*1.1,be.emissiveIntensity=.5+O*3;for(const oe of Fe)oe.age+=k,oe.mesh.scale.setScalar(Math.max(.01,xh((oe.age-.5)/.6)));ye.color.lerp(H,1-Math.exp(-k*9)),Qe.color.lerp(ue,1-Math.exp(-k*3))}}}const C1=new Map;function au(n,e,t){const i=`${n.map.uuid}${e}`,r=C1.get(i);if(r)return r;const s=et(n,e,t,.8);return C1.set(i,s),s}let R1=null,Ja=null,ad=null;function Hm(n,e){R1??(R1=et(Bi(n,52,0,1.1),12876092,.35,.6)),ad??(ad=Tt(n,53,48,128,[.62,.6,.56],[1,1,1],1.4)),Ja||(Ja=et(ad,13225168,.3,.4),Ja.metalness=.85);const t=new Rt,i=(s,o,a)=>{const l=new je(s,o);l.position.y=a,l.castShadow=!0,t.add(l)},r=et(ad,14208438,.55,2);if(i(new ht(.008,.0125,.3,10),R1,-.05),e===2){i(new ht(.004,.006,.06,8),Ja,.125);const s=new ht(.004,.032,.13,3,1).scale(1,1,.12);i(s,r,.2)}else i(new ht(.012,.0095,.045,12).scale(e===0?1.5:1,1,1),Ja,.115),e===0?i(new ht(.058,.015,.075,18).scale(1,1,.2),r,.172):e===1?i(new ot(.03,16,12).scale(1,1.35,1),r,.17):i(new ht(.013,.013,.062,12).scale(1,1,.45),r,.165);return{group:t,tip:r}}const lu=[new D(3.2,0,-5.6),new D(5.2,0,-5.9),new D(6.2,0,-5.1),new D(4.5,0,-4.6),new D(-1.7,0,2.3),new D(3.2,0,2.9),new D(-3.9,0,-.6),new D(2.7,0,-2.5),new D(2.95,0,-4.75),new D(5.7,0,-5.45)],P1=[0,3,6,9,0,0,0,0,5,12],fM=(n,e,t,i)=>{const r=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+r*(1-Math.exp(-t*i))};function MR(n,e){const t=yh(n,30,.22);for(const I of[t.map,t.bump])I.repeat.set(3,3);const i=et(t,9417942,.9,2),r=et(t,4018807,.92,2.5),s=et(Tt(n,101,28,128,[.9,.86,.84],[1,1,1],.6),14920582,.65,.5),o=Tt(n,102,14,256,[.45,.4,.36],[1,.95,.9],1.7),a=et(o,11563071,.95,5),l=et(Tt(n,103,20,128,[.6,.6,.6],[1,1,1]),5913126,.6),c=et(Tt(n,104,8,64,[.95,.95,.95],[1,1,1]),16777215,.3,.1),h=et(Tt(n,105,8,64,[.8,.8,.8],[1,1,1]),2767434,.15,.1),f=new Rt;f.position.copy(Jn),e.add(f);const u=(I,B,z,G,Z,K)=>{const se=new je(B,z);return se.position.set(G,Z,K),se.castShadow=!0,se.receiveShadow=!0,I.add(se),se};for(const I of[-1,1])u(f,new xn(.083,.68,6,16),r,I*.1,.46,0),u(f,new xn(.06,.13,6,12).rotateX(Math.PI/2),l,I*.105,.05,.05);const p=new Rt;p.position.y=.88,f.add(p),u(p,new xn(.175,.32,8,22).scale(1.08,1,.74),i,0,.27,0),u(p,new ht(.178,.172,.05,22).scale(1.05,1,.78),l,0,.03,0),u(p,new ht(.062,.075,.13,14),s,0,.58,.005);for(const I of[-1,1])u(p,new fi(.085,.025,.11).rotateZ(I*.6).rotateY(I*.4),i,I*.06,.53,.07);const m=new Rt;m.position.set(0,.73,.015),p.add(m),u(m,new ot(.112,24,20).scale(.93,1.16,.98),s,0,.01,0),u(m,new ot(.02,12,10).scale(.85,1.35,1.2),s,0,-.005,.113);for(const I of[-1,1])u(m,new ot(.024,10,8).scale(.5,1.2,.9),s,I*.106,0,0);const _=[];for(const I of[-1,1])_.push(u(m,new ot(.0165,12,10),c,I*.038,.03,.092),u(m,new ot(.0095,10,8),h,I*.037,.03,.103)),u(m,new xn(.0065,.026,4,8).rotateZ(Math.PI/2-I*.16),a,I*.039,.061,.103);const v=[];for(let I=0;I<46;I+=1){const B=1-I/45*1.35,z=Math.sqrt(Math.max(0,1-B*B)),G=I*2.4,Z=Math.cos(G)*z,K=Math.sin(G)*z;K>.3&&B<.52||v.push(ir(new ot(.072,12,9),.05,I).translate(Z*.135,.062+B*.135,K*.13-.018))}u(m,ln(v),a,0,0,0);const d=[];for(let I=0;I<11;I+=1){const B=(I-5)/5*1.45;d.push(ir(new ot(.036,10,8),.05,I+60).translate(Math.sin(B)*.088,-.068-Math.cos(B)*.026,Math.cos(B)*.075+.012))}const g=u(m,ln(d.map(I=>I.toNonIndexed())),a,0,0,0);u(m,ln([-1,1].map(I=>new xn(.0125,.034,4,8).rotateZ(Math.PI/2+I*.32).translate(I*.024,-.034,.112).toNonIndexed())),a,0,0,0);const y=u(m,new ot(.018,14,10).scale(1.25,1,.5),et(Tt(n,106,8,64,[.8,.8,.8],[1,1,1]),5906202,.6,.2),0,-.052,.1),M=I=>{const B=new Rt;B.position.set(I*.215,.47,0),p.add(B),u(B,new xn(.054,.2,6,14),i,0,-.12,0);const z=new Rt;return z.position.y=-.27,B.add(z),u(z,new xn(.039,.18,6,12),s,0,-.11,0),u(z,new ht(.052,.05,.05,14),i,0,-.015,0),u(z,new ot(.046,14,10).scale(.85,1.15,.6),s,0,-.245,0),{upper:B,lower:z}},w=M(-1),T=M(1);T.upper.rotation.set(-.35,0,.12),T.lower.rotation.set(-1.25,0,-.35);const x=Hm(n,0);x.group.rotation.x=Math.PI-.5,x.group.position.set(0,-.32,.03),w.lower.add(x.group);const S=u(T.lower,new ht(.17,.17,.012,28).scale(1.3,1,.85),l,.03,-.27,.07);S.rotation.x=1.35,[16184040,15907101,11739452,2382e3,4880940].forEach((I,B)=>u(S,new ot(.024,10,8).scale(1,.4,1),et(o,I,.3,.5),Math.cos(B*.8+.4)*.15,.01,Math.sin(B*.8+.4)*.09));const b=Math.atan2(Lr.x-Jn.x,Lr.z-Jn.z);f.rotation.y=b;let N=0,U=0,C=0,R=0,X=0;return{head:new D(Jn.x,1.62,Jn.z),attend(I){N=Math.max(N,I)},wave(){U=1.9},tint(I){x.tip.color.copy(I)},update(I,B,z){N=Math.max(0,N-I);const G=Math.atan2(z.x-Jn.x,z.z-Jn.z),Z=N>0?G:b;f.rotation.y=fM(f.rotation.y,N>0?b+Math.atan2(Math.sin(G-b),Math.cos(G-b))*.62:b,3,I);const K=Math.atan2(Math.sin(Z-f.rotation.y),Math.cos(Z-f.rotation.y));R=sn(R,on(K,-1.1,1.1),5,I),X=sn(X,N>0?Math.sin(B*5)*.045:.05,6,I),m.rotation.set(X,R,Math.sin(B*.7)*.025),p.scale.setScalar(1+Math.sin(B*1.4)*.006),p.rotation.z=Math.sin(B*.5)*.018;const se=N>0?0:rt(-.2,.4,Math.sin(B*.45)),F=Math.sin(B*6.5)*.09*se;if(w.upper.rotation.set(sn(w.upper.rotation.x,-.95-se*.45+F,6,I),0,sn(w.upper.rotation.z,-.2+Math.sin(B*.8)*.16*se,6,I)),w.lower.rotation.x=sn(w.lower.rotation.x,-1+se*.4+F,6,I),U=Math.max(0,U-I),U>0){const he=rt(0,.3,U)*rt(1.9,1.55,U);w.upper.rotation.x=sn(w.upper.rotation.x,-.95-he*1.35,9,I),w.lower.rotation.x=sn(w.lower.rotation.x,-1-he*.5,9,I),w.upper.rotation.z=sn(w.upper.rotation.z,-.2-he*(.75+Math.sin(B*9)*.26),12,I)}const ne=N>.7?Math.max(0,Math.sin(B*11)*.6+Math.sin(B*17.3)*.5)*rt(-.75,-.3,Math.sin(B*2.3)):0;C=sn(C,ne,22,I),g.position.y=-C*.009,y.scale.y=.25+C*.75,y.position.y=-.05-C*.005,T.upper.rotation.x=-.35+Math.sin(B*.9)*.02;const ve=B%4.1<.12?.1:.8;for(const he of _)he.scale.y=ve}}}function SR(n,e){const t=et(Tt(n,131,40,128,[.6,.55,.5],[1,1,1],1.5),11887148,.95,4),i=et(Tt(n,132,40,128,[.8,.8,.78],[1,1,1],1),15785152,.95,3),r=et(Tt(n,133,8,64,[.7,.7,.7],[1,1,1]),1511951,.12,.1),s=et(Tt(n,134,14,64,[.7,.7,.7],[1,1,1]),10118448,.5,1),o=new Rt;o.position.copy(ri),e.add(o);const a=(_,v,d,g,y,M)=>{const w=new je(v,d);return w.position.set(g,y,M),w.castShadow=!0,_.add(w),w};a(o,new ot(.075,18,14).scale(.9,1.25,1),t,0,.085,0),a(o,new ot(.056,14,12).scale(.85,1.3,.8),i,0,.085,.032);for(const _ of[-1,1])a(o,new ot(.036,12,10).scale(.8,1,1.4),t,_*.055,.035,.02);const l=new Rt;l.position.set(0,.205,.03),o.add(l),a(l,new ot(.05,16,14).scale(.92,.95,1.12),t,0,0,0),a(l,new ot(.026,12,10).scale(1,.8,1),i,0,-.014,.043),a(l,new ot(.0085,8,6),r,0,-.004,.068);for(const _ of[-1,1])a(l,new ot(.0105,10,8),r,_*.034,.012,.036),a(l,new qr(.016,.045,8).rotateZ(-_*.2),t,_*.029,.058,-.008);const c=new Rt;c.position.set(0,.13,.075),o.add(c);for(const _ of[-1,1])a(c,new xn(.012,.045,4,8).rotateX(1.1),t,_*.026,0,-.012);const h=a(c,new ot(.02,12,10),s,0,.008,.018);h.visible=!1;const f=[];for(let _=0;_<10;_+=1)f.push(a(o,ir(new ot(.03+Math.sin(_/9*Math.PI*.85)*.038,12,10),.05,_),t,0,0,0));let u=0,p=0,m=0;return{at:ri.clone().add(new D(0,.14,0)),feed(){u=6,p=1},hop(){p=.5},update(_,v,d){u=Math.max(0,u-_),p=Math.max(0,p-_*1.7),h.visible=u>0,o.position.y=ri.y+Math.abs(Math.sin(p*Math.PI*2))*.09;const y=Math.hypot(d.x-ri.x,d.z-ri.z)<2.6?Math.atan2(d.x-ri.x,d.z-ri.z):Math.sin(Math.floor(v*.4)*2.3)*1.2;m=fM(m,y,7,_),o.rotation.y=m*.55,l.rotation.set(u>0?.25+Math.sin(v*24)*.05:Math.sin(v*1.1)*.06,m*.45,0),c.position.y=.13+(u>0?.035+Math.sin(v*24)*.004:0);const M=Math.max(0,Math.sin(v*1.7))*Math.sin(v*13)*.12;let w=0,T=.04,x=-.075,S=.25;for(let P=0;P<f.length;P+=1)f[P].position.set(w,T,x),S+=P<6?.17+M*.15:-.52,x-=Math.cos(S)*.034,T+=Math.sin(S)*.036+.004,w+=M*.015*P}}}const wR=`
varying vec3 vAt;
void main() {
  vAt = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.0);
}`,ER=`
uniform vec3 uSun;
uniform vec3 uLight;
uniform float uTime;
uniform vec4 uPane;
uniform vec4 uDoor;
varying vec3 vAt;
float gap(vec2 q, vec4 hole, float soft) {
  vec2 lo = smoothstep(hole.xz, hole.xz + soft, q);
  vec2 hi = 1.0 - smoothstep(hole.yw - soft, hole.yw, q);
  return lo.x * lo.y * hi.x * hi.y;
}
float bar(float at, float middle) { return smoothstep(0.03, 0.09, abs(at - middle)); }
void main() {
  vec3 way = vAt - cameraPosition;
  float far = length(way);
  way /= far;
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float third = (uPane.y - uPane.x) / 3.0;
  float lit = 0.0;
  for (int i = 0; i < 14; i += 1) {
    vec3 p = cameraPosition + way * far * (float(i) + grain) / 14.0;
    float t = (-3.62 - p.z) / uSun.z;
    vec2 q = p.xy + uSun.xy * t;
    float soft = 0.05 + t * 0.018;
    float open = gap(q, uPane, soft) * bar(q.x, uPane.x + third) * bar(q.x, uPane.x + third * 2.0) * bar(q.y, 2.42) + gap(q, uDoor, soft);
    float dust = 0.78 + 0.22 * sin(p.x * 3.1 + uTime * 0.21) * sin(p.y * 4.3 - uTime * 0.17 + p.z * 2.0);
    lit += open * dust * exp(-t * 0.11);
  }
  float toward = max(dot(way, uSun), 0.0);
  gl_FragColor = vec4(uLight * lit / 14.0 * far * (0.45 + 0.9 * pow(toward, 5.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,TR=`
varying vec2 vAt;
void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,AR=`
uniform float uRain;
uniform float uTime;
uniform vec3 uSky;
varying vec2 vAt;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// One layer of drops: still beads, and a few that let go and run.
vec2 drops(vec2 p, float size, float speed) {
  vec2 g = vec2(p.x / size, p.y / size);
  float column = floor(g.x);
  g.y += uTime * speed * step(0.72, hash(vec2(column, 3.0))) * (0.6 + hash(vec2(column, 9.0)));
  vec2 cell = floor(g);
  vec2 f = fract(g) - 0.5 - (vec2(hash(cell), hash(cell + 7.0)) - 0.5) * 0.5;
  float r = 0.12 + 0.2 * hash(cell + 3.0);
  float here = step(hash(cell + 11.0), 0.62) * smoothstep(r, r * 0.55, length(f * vec2(1.0, 0.8)));
  return vec2(here, here * smoothstep(-r, r, f.y));
}
void main() {
  vec2 d = drops(vAt, 0.028, 5.0) + drops(vAt + 0.31, 0.017, 2.0) * 0.8;
  float shine = smoothstep(0.35, 0.5, fract(vAt.x * 0.4 + vAt.y * 0.55)) * (1.0 - smoothstep(0.5, 0.72, fract(vAt.x * 0.4 + vAt.y * 0.55)));
  float a = min(1.0, d.x) * uRain * 0.45 + shine * 0.07;
  gl_FragColor = vec4(mix(uSky * 0.5, uSky, d.x > 0.01 ? 1.0 - d.y / d.x : 1.0), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function bR(n,e){const t={value:0},i={value:new D(0,.5,-1)},r={value:new Ne(0,0,0)},s=new fi(8.9,4.3,6.9).translate(0,2.15,0),o=new je(s,new mn({uniforms:{uSun:i,uLight:r,uTime:t,uPane:{value:new Yt(fr.x0+.07,fr.x1-.07,fr.y0+.08,fr.y1-.07)},uDoor:{value:new Yt(Zo.x0+.06,Zo.x1-.06,Zo.y0,Zo.y1-.06)}},vertexShader:wR,fragmentShader:ER,side:In,blending:Ci,transparent:!0,depthWrite:!1,depthTest:!1}));o.renderOrder=4,o.frustumCulled=!1,e.add(o);const a={value:0},l={value:new Ne(1,1,1)},c=new je(new pn(fr.x1-fr.x0-.14,.54),new mn({uniforms:{uRain:a,uTime:t,uSky:l},vertexShader:TR,fragmentShader:AR,transparent:!0,depthWrite:!1}));c.position.set((fr.x0+fr.x1)/2,2.69,-3.66),c.renderOrder=6,e.add(c);const h=yh(n,48,.2);for(const C of[h.map,h.bump])C.repeat.set(1.5,6);const f=et(h,15785140,.95,1.5);f.side=dn;const u={value:.2};f.onBeforeCompile=C=>{C.uniforms.uTime=t,C.uniforms.uGust=u,C.vertexShader=`uniform float uTime;
uniform float uGust;
${C.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float low = clamp((3.1 - position.y) / 2.2, 0.0, 1.0);
  transformed.z += low * low * uGust * (0.5 + 0.35 * sin(uTime * 0.9 + position.x * 1.7) + 0.2 * sin(uTime * 2.3 + position.y * 2.0 + position.x * 5.0));`)};const p=(C,R,X)=>{const j=new pn(1,1,40,14),I=j.attributes.position;for(let z=0;z<I.count;z+=1){const G=I.getX(z)+.5,Z=I.getY(z)+.5,K=1-.18*Math.sin(Z*Math.PI)*(1-Z);I.setXYZ(z,C+(R-C)*(.5+(G-.5)*K),X+(3.12-X)*Z,-3.32+Math.sin(G*Math.PI*10)*.028+Math.sin(G*23)*.008)}j.computeVertexNormals();const B=new je(j,f);B.castShadow=!0,B.receiveShadow=!0,e.add(B)};p(-3.04,-2.56,.86),p(1.6,1.98,.9);const m=et(Tt(n,171,32,128,[.55,.55,.57],[.85,.85,.85]),3815478,.5,1);m.metalness=.6;const _=new kr().add(m,new ht(.014,.014,5.4,10).rotateZ(Math.PI/2),-.5,3.14,-3.32);for(const C of[-3.2,2.2])_.add(m,new ot(.03,12,10),C,3.14,-3.32);for(const C of[-3.1,-.4,2.08])_.add(m,new fi(.02,.03,.2),C,3.14,-3.4);_.into(e);const v=n.canvas2d(256,256),d=hn(v);d.fillStyle="#f3e8cf",d.fillRect(0,0,256,256),d.fillStyle="#3a2413",d.font="700 30px Georgia, 'Times New Roman', serif",d.textAlign="center",d.textBaseline="middle";for(let C=1;C<=12;C+=1){const R=C/12*Math.PI*2;d.fillText(String(C),128+Math.sin(R)*88,130-Math.cos(R)*88)}for(let C=0;C<60;C+=1){const R=C/60*Math.PI*2;d.beginPath(),d.arc(128+Math.sin(R)*112,128-Math.cos(R)*112,C%5?1.5:3,0,Math.PI*2),d.fill()}const g=new Rt;g.position.set(4.4,2.02,-1.75),g.rotation.y=-Math.PI/2;const y=et(Bi(n,172,0,.9),11563068,.45,1.5),M=et(Tt(n,173,24,64,[.8,.8,.8],[1,1,1]),14725200,.28,.3);M.metalness=.85;const w=Tt(n,174,24,128,[.9,.9,.9],[1,1,1]),T=new je(new Ea(.172,48),new ki({map:Sr(v,!0,!1),bumpMap:w.bump,bumpScale:.2,roughness:.6}));T.position.z=.04,new kr().add(y,new co(.19,.032,14,48),0,0,.035).add(y,new ht(.2,.2,.05,40).rotateX(Math.PI/2),0,0,.005).add(y,st(.2,.36,.05,"y",1.4),0,-.36,0).add(y,st(.24,.03,.08,"x",1.4),0,-.55,.01).into(g);const S=(C,R,X)=>{const j=new je(new fi(R,C,.004).translate(0,C*.42,0),m);return j.position.z=X,g.add(j),j},P=S(.095,.012,.047),b=S(.145,.008,.053),N=new je(new ht(.032,.032,.008,24).rotateX(Math.PI/2).translate(0,-.29,0),M);N.position.set(0,-.17,.034),N.castShadow=!0;const U=new je(new ot(.011,12,8),M);return U.position.z=.055,g.add(T,N,U),e.add(g),{update(C,R,X,j,I,B,z){t.value+=C;const G=rt(.12,.55,-I.z)*(1-X.gloom);i.value.copy(I),r.value.copy(B).multiplyScalar(.013*G);const Z=Math.abs(j.x)<4.4&&Math.abs(j.z)<3.42;o.visible=n.quality!=="low"&&Z&&G>.01,a.value=sn(a.value,X.rain,X.rain>a.value?1.2:.12,C),l.value.copy(z),u.value=sn(u.value,(n.reducedMotion?.25:1)*(.1+X.gloom*.16),.8,C);const K=8*60+R*690;b.rotation.z=-(K%60/60)*Math.PI*2,P.rotation.z=-(K%720/720)*Math.PI*2,N.rotation.z=Math.sin(t.value*Math.PI)*.16}}}const CR=32,Qa=1.7,ld=5,RR=new Ne(15133946),PR=new D(1.13,.87,-3.4);function LR(n,e){const t=gn(77),i=et(Bi(n,23,3,.95),11124916,.8,2),r=et(Tt(n,140,24,128,[.45,.4,.36],[1,.95,.9],1.5),9069640,1,5),s=new kr;s.add(i,st(2.5,.25,.035,"x",1.2),-.05,.6,-4.13).add(i,st(2.5,.25,.035,"x",1.2,.4),-.05,.6,-3.84).add(i,st(2.5,.03,.3,"x",1.2),-.05,.49,-3.985);for(const R of[-1.29,1.19])s.add(i,st(.035,.25,.3,"z",1.2),R,.6,-3.985);for(const R of[-.95,.85])s.add(i,st(.05,.5,.05,"y",1.2),R,.24,-3.9);s.add(r,ir(new fi(2.44,.05,.26,40,1,6),.012,4),-.05,.69,-3.985),s.into(e);const o=Tt(n,141,20,128,[.62,.7,.5],[1,1,.85]),a=et(o,16777215,.8);a.vertexColors=!0;const l=et(o,15316026,.8),c=Tt(n,142,10,128,[.82,.82,.82],[1,1,1],.7),h=new ot(.03,10,6).scale(.62,.16,1.1).translate(0,0,.034),f=[];for(let R=0;R<13;R+=1){const X=h.clone();X.rotateX(R%2?-.25:-.55),R%2&&X.scale(.86,1,.86),X.rotateY(R/13*Math.PI*2),f.push(X)}const u=ln(f).rotateX(.55),p=ir(new ot(.016,10,8),.05,2).scale(1,.7,1).translate(0,.008,0).rotateX(.55),m=R=>{const X=new D(-.95+R*.6,.71,-3.985),j=new Rt;j.position.copy(X),e.add(j);const I=Array.from({length:ld},(F,ne)=>({x:(ne-2)*.075+(t()-.5)*.03,z:(t()-.5)*.12,h:.17+t()*.15,lean:(t()-.5)*.3})),B=[];for(const F of I){B.push(xt(new ht(.0035,.006,F.h,6).translate(0,F.h/2,0).rotateZ(F.lean),6130234,F.x,0,F.z));for(let ne=0;ne<3;ne+=1){const ve=new ot(.03,8,5).scale(.45,.12,1.5).translate(0,0,.045).rotateX(-.55-t()*.4).rotateY(t()*6.3);B.push(xt(ve,ne%2?5208626:7313988,F.x-Math.sin(F.lean)*F.h*.3,F.h*(.15+ne*.17),F.z))}}const z=new je(ln(B),a);z.castShadow=!0;const G=et(c,16777215,.7,1),Z=new _r(u,G,ld);Z.castShadow=!0;const K=new _r(p,l,ld),se=new je(ir(new ot(.075,16,8),.1,R).scale(1.2,.4,.9),r);return se.receiveShadow=!0,j.add(z,Z,K,se),Z.frustumCulled=!1,K.frustumCulled=!1,{at:X.clone().setY(.82),stage:"bare",grown:0,color:new Ne(1,1,1),name:"",since:9,green:z,petals:Z,petalMaterial:G,hearts:K,mound:se,group:j,stems:I}},_=[0,1,2,3].map(m),v=et(Tt(n,143,18,128,[.85,.85,.85],[1,1,1],.6),6000547,.35,.6);v.side=dn;const d=new Rt,g=new kr;g.add(v,new ht(.06,.07,.13,24,1,!0)).add(v,new ht(.07,.07,.006,24),0,-.065,0).add(v,new ht(.011,.018,.19,12).rotateZ(.95),-.13,.03,0).add(v,new ht(.026,.012,.02,14).rotateZ(.95),-.212,.088,0).add(v,new co(.055,.007,8,20,Math.PI*1.1).rotateZ(-Math.PI*.55),.06,.005,0).add(v,new co(.056,.006,8,20,Math.PI),0,.062,0),g.into(d);const y=et(c,10405586,.08,.2),M=new je(new Ea(.058,20).rotateX(-Math.PI/2),y);M.position.y=.035,d.add(M),e.add(d);const w=[],T=new D,x=new yt,S=new di,P=new pi,b=new D,N=new D,U=(R,X,j)=>{R.stage==="sown"&&(R.stage="growing",R.grown=.05,R.since=0,R.color.copy(X),R.name=j,R.petalMaterial.color.copy(X).lerp(new Ne(1,1,1),.08).multiplyScalar(1.25))},C=(R,X)=>{const j=R.stage==="growing"||R.stage==="bloom",I=Math.max(0,1-R.since/.5);if(R.green.visible=j,R.petals.visible=j&&R.grown>.3,R.hearts.visible=j&&R.grown>.9,R.mound.visible=R.stage!=="bare",R.mound.scale.setScalar(R.stage==="sown"?xh(R.since/.45):.8),!j)return;const B=qe(.16,1,rt(.04,.8,R.grown))*(1+Math.sin(I*Math.PI)*.22);R.green.scale.set(qe(.45,1,R.grown),B,qe(.45,1,R.grown)),R.group.rotation.z=Math.sin(X*1.1+R.at.x*3)*.035;const z=R.stage==="bloom"?xh(R.since/.7):0,G=rt(.3,.85,R.grown)*.3;R.stems.forEach((Z,K)=>{const se=qe(.45,1,R.grown);b.set((Z.x-Math.sin(Z.lean)*Z.h)*se,Math.cos(Z.lean)*Z.h*B,Z.z*se);const F=qe(G,1+K%3*.16,z);P.set(0,K*1.7,-Z.lean*.5),N.set(F*qe(.6,1,z),F*qe(2.6,1,z),F*qe(.6,1,z)),x.compose(b,S.setFromEuler(P),N),R.petals.setMatrixAt(K,x),R.hearts.setMatrixAt(K,x)}),R.petals.instanceMatrix.needsUpdate=!0,R.hearts.instanceMatrix.needsUpdate=!0};return{beds:_,sow(R){const X=_[R];X.stage==="bare"&&(X.stage="sown",X.since=0)},water(R,X,j){return _[R].stage!=="sown"||w.some(I=>I.bed===R)?!1:(w.push({bed:R,color:X.clone(),name:j,time:0,done:!1}),!0)},pick(R){const X=_[R];return X.stage="bare",X.grown=0,X.since=0,{color:X.color.clone(),name:X.name}},fill(R){y.color.copy(R)},clear(){w.length=0;for(const R of _)R.stage="bare",R.grown=0,R.since=9},dress(R){R.forEach((X,j)=>{const I=_[j];I.stage="sown",U(I,X,""),I.stage="bloom",I.grown=1,I.since=9})},update(R,X,j){const I=[];_.forEach((G,Z)=>{G.since+=R,j&&G.stage==="sown"&&U(G,RR,"Rain white"),G.stage==="growing"&&(G.grown=Math.min(1,G.grown+R/CR),G.grown>=1&&(G.stage="bloom",G.since=0,I.push(Z))),C(G,X)});let B=null;d.position.copy(PR),d.rotation.set(0,0,0);const z=w[0];if(z){z.time+=R;const G=_[z.bed],Z=rt(0,.38,z.time)*(1-rt(Qa-.4,Qa,z.time)),K=rt(.25,.55,z.time)*(1-rt(Qa-.6,Qa-.3,z.time));d.position.lerp(T.set(G.at.x+.22,1.22,-3.93),Z),d.position.y+=Math.sin(Z*Math.PI)*.12,d.rotation.z=K*.85,K>.6&&(B=T.set(G.at.x+.22-Math.cos(.45-K*.85)*.21+.02,1.22-K*.1,-3.96)),!z.done&&z.time>.6&&(z.done=!0,U(G,z.color,z.name)),z.time>=Qa&&w.shift()}return{opened:I,pouring:B}}}}const L1=()=>({trees:0,leafy:0,clouds:0,mist:0,mountains:0,cabins:0,dips:0,mixed:0,washes:0,found:0,carried:0,fed:0,logs:0,friends:0,seeds:0,sown:0,watered:0,bloomed:0,petals:0,dryBeds:0,growing:0,open:0,seen:0,guest:""}),I1=[{text:()=>"Dip the brush in a colour",done:n=>n.dips>0,say:"That is a fine colour. Now touch it to the canvas and see what turns up outside."},{text:()=>"Dab a tree on the canvas",done:n=>n.trees>0,say:"Look out the window. There it stands, as if it had always been there."},{text:()=>"Paint that tree a friend",done:n=>n.friends>0,say:"Now they have someone to talk to when the wind gets up."},{text:n=>`Look out at ${n.guest}`,done:n=>n.seen>0,ready:n=>n.guest!=="",say:"There is a page for them on the board by the door. Paint something new and see who else comes."},{text:()=>"Pick the flower for its colour",done:n=>n.petals>0,ready:n=>n.open>0,say:"That colour is on the palette now, ready mixed. You grew it."},{text:()=>"Water the seed with rinse water",done:n=>n.watered>0,ready:n=>n.dryBeds>0,say:"It drinks the colour in. Go and paint a while, and it will open."},{text:()=>"Plant the seed in the window box",done:n=>n.sown>0,ready:n=>n.seeds>0,say:"Snug as you like. The water you rinse your brush in is just the thing for it."},{text:()=>"Wash the brush in the jar",done:n=>n.washes>0,say:"A clean brush is a fresh start. Keep that water. Flowers love it."},{text:()=>"Dip in two colours to mix them",done:n=>n.mixed>0,say:"You made that colour. Nobody else has quite the same one."},{text:n=>n.carried?"Give the squirrel an acorn":"Find an acorn, indoors or out",done:n=>n.fed>0,say:"She has a seed for you. That is a good trade."},{text:()=>"Take the cloud brush to the sky",done:n=>n.clouds>0,say:"Clouds are very free. Let that one drift where it likes."},{text:()=>"Raise a mountain with the knife",done:n=>n.mountains>0,say:"A whole mountain, and it took you one breath."},{text:()=>"Build a little cabin",done:n=>n.cabins>0,say:"Somebody has the kettle on in there already."},{text:()=>"Try a tree in autumn colours",done:n=>n.leafy>0,say:"Warm colours grow a different kind of tree. I like that one."},{text:()=>"Lay some mist by the lake",done:n=>n.mist>0,say:"Mist is just a cloud that came down to rest."},{text:()=>"Put a log on the fire",done:n=>n.logs>0,ready:()=>!0,say:"That is better. A warm room makes a loose wrist."}],IR="Paint what you like until sunset";class NR{constructor(){this.left=[...I1],this.resting=new Map,this.now=null,this.shown=0}reset(){this.left=[...I1],this.resting.clear(),this.now=null,this.shown=0}update(e,t){const i=this.left.length,r=this.now&&this.now.done(t)?this.now.say:"";return this.left=this.left.filter(s=>!s.done(t)),this.resting.forEach((s,o)=>{s<=e?this.resting.delete(o):this.resting.set(o,s-e)}),this.shown+=e,this.now&&!this.left.includes(this.now)&&(this.now=null),this.now&&this.now.ready&&!this.now.ready(t)&&(this.now=null),this.now&&this.shown>38&&(this.resting.set(this.now,80),this.now=null),this.now||(this.now=this.left.find(s=>!this.resting.has(s)&&(!s.ready||s.ready(t)))??null,this.shown=0),{say:r,met:i-this.left.length}}text(e){return this.now?this.now.text(e):""}}const DR="Good morning. The mist will lift soon. The valley is bare, and it is all yours.",cd=[{at:.15,say:"There goes the mist. Look how far you can see now."},{at:.43,say:"A bit of weather coming over. It will not stay, and we are dry in here."},{at:.5,say:"Listen to that on the roof. The rain will see to anything you have planted."},{at:.61,say:"There it goes. And look what it left us, right over the lake."},{at:.785,say:"Here comes the good light. Everything looks finished in it."},{at:.88,say:"The fireflies are out. They always come for the last hour."},{at:.95,say:"The sun is nearly down. Anything else it needs? No? Then it is done."}],UR=["There are no mistakes in here. Only things we did not plan.","Take your time. The mountain has.","If you do not know where a tree goes, ask it. It will lean one way or the other.","I leave the hard edges for the furniture.","You can stand on the deck a while. Looking is half of painting.","Put a little dark in, and the light has somewhere to sit.","That lake has been waiting all morning for something to look at.","Nobody is counting. Paint for the pleasure of it.","My first hundred trees looked like bottle brushes. I was fond of every one.","A bit of white in the blue, and you have a whole summer.","The more trees you paint, the more acorns come down on the deck.","Hold a look at something far off, and it comes closer. Funny how that works."],FR={tree:["There is a proud one.","That one has a story.","Good. Let it lean if it wants to.","Room there for a bird or two."],cloud:["Soft as you like.","That one looks well rested.","Just a whisper. Lovely."],mountain:["Strong and quiet. That is all a mountain has to be.","Snow on the light side, shade on the other. There."],cabin:["I would live there.","Leave the door on the latch for them."]},OR=["Hello there. How is your painting coming along?","Mine is a slow one today. No hurry on it.","You have a good eye. I can tell by how long you look.","Go and see the squirrel. She trades seeds for acorns.","Everyone who visits gets a page on the board there. Paint something new and see who comes."],zR="Let us hang it up where we can see it.",kR="The brush has run dry. Dip it in a colour.",BR="That will do nicely. Let us watch the sun go down.",GR="She is after an acorn. They fall on the deck, through the door there.",HR="Your flower is open. That colour came off your own brush.";class VR{constructor(e){this.say=e,this.quiet=0,this.talking=0,this.last="",this.waiting=[],this.unsaid=new Map}reset(){this.quiet=0,this.talking=0,this.waiting=[]}tick(e){if(this.quiet=Math.max(0,this.quiet-e),this.talking=Math.max(0,this.talking-e),this.talking>0)return;const t=this.waiting.shift();t&&this.now(t,12)}now(e,t=14){const i=Math.max(4.5,2+e.length*.055);this.last=e,this.quiet=t,this.talking=i,this.say(e,i)}soon(e){this.waiting.length<4&&this.waiting.push(e)}painted(e){this.quiet<=0&&Math.random()<.4&&this.choose(FR[e],16)}idle(){this.quiet<=0&&this.choose(UR,32)}hello(){this.choose(OR,10)}choose(e,t){let i=this.unsaid.get(e)??[];i.length||(i=e.filter(s=>s!==this.last));const r=iR(i,Math.random());this.unsaid.set(e,i.filter(s=>s!==r)),this.now(r,t)}}const Ht={x:-.35,y:1.85,z:-3.2},dM=1.5,wl=Math.tan(34*Math.PI/360),pM=-2.2*Math.PI/180,Mh=Math.cos(pM),Sh=Math.sin(pM),It={x:-13,z:-92,rx:36,rz:21,y:-14.2};function js(n,e){const t=Math.atan2(e-It.z,n-It.x),i=1+Math.sin(t*3+.7)*.1+Math.sin(t*5-1.1)*.06;return Math.hypot((n-It.x)/It.rx,(e-It.z)/It.rz)/i}function Xt(n,e){const t=-e;let i=-.55-13*rt(5,66,t);const r=Math.sin(n*.045+1.2)*Math.cos(e*.038)*1.3+Math.sin(n*.11+e*.07)*.45;i+=r*rt(7,40,t);const s=Math.sin(e*.012)*18;i+=rt(46,190,Math.abs(n-s))*(24+Math.sin(e*.021+n*.013)*7)*rt(10,90,t),i+=rt(130,330,t)*(14+Math.sin(n*.024+.8)*4.2+Math.sin(n*.061)*1.8);const o=js(n,e);if(o<1.5){const a=1-rt(.8,1.45,o);i=i*(1-a)+(It.y-1.8+o*1.5)*a}return i}function p0(n,e){const t=(n*2-1)*wl*dM,i=(e*2-1)*wl,r=i*Mh+Sh,s=-Mh+i*Sh,o=Math.hypot(t,r,s);return{x:t/o,y:r/o,z:s/o}}function Ko(n,e,t){const i=n-Ht.x,r=e-Ht.y,s=t-Ht.z,o=Math.max(.1,-s*Mh+r*Sh),a=r*Mh+s*Sh;return{u:(i/(o*wl*dM)+1)/2,v:(a/(o*wl)+1)/2,scale:1/(2*o*wl)}}const WR=335;function Jh(n,e){const t=p0(n,e);let i=4;for(let r=5;r<WR;r+=1.2+r*.045){if(Ht.y+t.y*r<Xt(Ht.x+t.x*r,Ht.z+t.z*r)){let s=i,o=r;for(let c=0;c<9;c+=1){const h=(s+o)/2;Ht.y+t.y*h<Xt(Ht.x+t.x*h,Ht.z+t.z*h)?o=h:s=h}const a=Ht.x+t.x*o,l=Ht.z+t.z*o;return{x:a,y:Xt(a,l),z:l,distance:o}}i=r}return null}const N1=new Map;function ya(n){const e=Math.round(on(n,0,1)*200),t=N1.get(e);if(t!==void 0)return t;let i=.2,r=.95;for(let s=0;s<12;s+=1){const o=(i+r)/2;Jh(e/200,o)?i=o:r=o}return N1.set(e,i),i}function XR(n,e,t){const i=Jh(n,Math.min(e,ya(n)-.004))??{x:Ht.x,z:-200,distance:200};let{x:r,z:s}=i;if(i.distance<t){const o=t/Math.max(1,i.distance);r=Ht.x+(r-Ht.x)*o,s=Ht.z+(s-Ht.z)*o}for(let o=0;o<40&&js(r,s)<1.12;o+=1){const a=(r-It.x)/It.rx,l=(s-It.z)/It.rz,c=Math.hypot(a,l)||1;r+=a/c*1.6,s+=(l||-.2)/c*1.1}return{x:r,y:Xt(r,s),z:s,distance:Math.hypot(r-Ht.x,s-Ht.z)}}const wh=["birds","deer","swans","eagle","boat","butterflies"];function mM(n,e,t,i,r,s){const o=s==="pencil",a=(f,u)=>o?u:f,l=(f,u,p)=>{n.strokeStyle=p,n.lineWidth=Math.max(.8,u*r),n.beginPath(),f.forEach(([m,_],v)=>{v?n.lineTo(m,_):n.moveTo(m,_)}),n.stroke()},c=(f,u,p=1,m=0,_=0)=>[t+(f*p+m)*r,i-(u*p+_)*r],h=(f,u,p,m,_,v,d=1,g=0,y=0)=>{const[M,w]=c(f,u,d,g,y);n.fillStyle=v,n.beginPath(),n.ellipse(M,w,Math.max(.6,p*d*r),Math.max(.6,m*d*r),_,0,Math.PI*2),n.fill()};if(n.save(),n.lineCap="round",n.lineJoin="round",e==="deer"){const f=(u,p,m,_)=>{const v=a("rgb(150,98,56)","rgba(92,80,72,.75)"),d=a("rgb(92,58,36)","rgba(60,52,48,.9)");for(const g of[-.24,-.16,.17,.25])l([c(g*_,.45,u,p),c(g*_+.01,0,u,p)],.045*u,d);if(h(0,.54,.33,.15,0,v,u,p),l([c(.24*_,.58,u,p),c(.4*_,.86,u,p)],.11*u,v),h(.48*_,.88,.12,.058,_*.25,v,u,p),l([c(.4*_,.92,u,p),c(.33*_,1,u,p)],.035*u,d),h(-.33*_,.6,.05,.07,0,a("rgb(240,226,204)","rgba(250,246,238,.9)"),u,p),m)for(const g of[-.08,.06])l([c(.41*_,.93,u,p),c((.36+g)*_,1.12,u,p),c((.44+g)*_,1.28,u,p)],.022,d),l([c((.36+g)*_,1.12,u,p),c((.27+g)*_,1.22,u,p)],.02,d)};f(1,0,!0,1),f(.72,-.85,!1,-1)}else if(e==="swans"){const f=(u,p)=>{const m=a("rgb(250,248,242)","rgba(255,255,255,.95)"),_=a("rgba(150,170,186,.9)","rgba(80,72,68,.85)");o&&h(0,.24,.45,.22,-.08,_,u,p),h(0,.24,.42,.19,-.08,m,u,p),l([c(.3,.3,u,p),c(.47,.5,u,p),c(.4,.72,u,p),c(.48,.86,u,p),c(.57,.82,u,p)],o?.05:.09*u,o?_:m),l([c(.58,.82,u,p),c(.67,.77,u,p)],.05*u,a("rgb(222,120,40)","rgba(60,52,48,.9)")),l([c(-.4,.04,u,p),c(.42,.04,u,p)],.03,_)};f(1,.2),f(.7,-.75)}else if(e==="birds"){const f=a("rgba(48,46,56,.92)","rgba(60,52,48,.9)");for(const[u,p,m]of[[0,.2,1],[.55,.42,.8],[-.6,.38,.8],[.95,.02,.65],[-.2,.72,.6],[-1,.05,.6]])l([c(-.24,.1,m,u,p),c(-.1,.13,m,u,p),c(0,0,m,u,p),c(.1,.13,m,u,p),c(.24,.1,m,u,p)],.045*m,f)}else if(e==="eagle"){const f=a("rgb(70,48,36)","rgba(70,60,56,.9)");l([c(-.95,.22),c(-.5,.2),c(0,0),c(.5,.2),c(.95,.22)],.15,f);for(const u of[-1,1])for(let p=0;p<4;p+=1)l([c(u*.88,.22),c(u*(1.02+p*.015),.32-p*.07)],.035,f);h(0,-.02,.1,.24,0,f),h(0,.2,.06,.07,0,a("rgb(244,238,226)","rgba(255,255,255,.95)"))}else if(e==="boat"){const f=a("rgb(132,66,42)","rgba(110,92,80,.85)");n.fillStyle=f,n.beginPath(),n.moveTo(...c(-.85,.3)),n.quadraticCurveTo(...c(-.55,-.02),...c(0,0)),n.quadraticCurveTo(...c(.6,-.02),...c(.9,.36)),n.quadraticCurveTo(...c(0,.18),...c(-.85,.3)),n.fill(),l([c(0,.24),c(.02,.52)],.2,a("rgb(196,72,52)","rgba(86,76,70,.85)")),h(.03,.76,.1,.11,0,a("rgb(226,172,136)","rgba(250,240,228,.95)")),l([c(-.09,.84),c(.17,.84)],.06,a("rgb(226,196,120)","rgba(70,60,56,.9)")),l([c(-.06,.5),c(.5,-.04)],.035,a("rgb(232,214,178)","rgba(60,52,48,.9)")),l([c(-.75,-.08),c(.75,-.08)],.03,a("rgba(236,240,240,.8)","rgba(60,52,48,.5)"))}else{const f=[a("rgb(236,142,44)","rgba(150,120,90,.8)"),a("rgb(246,226,120)","rgba(190,170,140,.8)"),a("rgb(120,150,220)","rgba(130,120,120,.8)")];[[0,.25,1],[.75,.7,.75],[-.7,.8,.65]].forEach(([u,p,m],_)=>{for(const v of[-1,1])h(v*.17,.12,.18,.13,v*-.6,f[_],m,u,p),h(v*.12,-.08,.12,.1,v*.5,f[_],m,u,p);l([c(0,.16,m,u,p),c(0,-.12,m,u,p)],.045*m,a("rgb(50,38,32)","rgba(60,52,48,.9)"))})}n.restore()}function gM(n,e,t,i){mM(n,e.id,e.u*t,(1-e.v)*i,Math.max(i*.034,e.tall*i),"paint")}const Ir=960,Nr=640,Ai=(n,e,t,i=0)=>{const r=s=>{const o=Math.pow(jt(s),.45454545454545453);return Math.round(255*jt(e>1?qe(o,1,e-1):o*e))};return`rgba(${Math.min(255,r(n.r)+i)},${r(n.g)},${Math.max(0,r(n.b)-i)},${t})`};function yr(n,e,t,i,r,s,o){n.strokeStyle=o,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(e+i*.5,t+r*.2,e+i,t+r),n.stroke()}function YR(n,e,t,i,r,s){const o=gn(s),a=i*.24;yr(n,e,t,o()*2-1,-i*.9,Math.max(1,i*.022),"rgba(52,36,26,.9)");const l=Math.round(on(i/7,7,26));for(let c=0;c<2;c+=1)for(let h=0;h<l;h+=1){const f=h/(l-1),u=a*(.06+Math.pow(f,.9)*.94)*(.8+o()*.35),p=t-i*(1-f*.9),m=c?5:9;for(let _=0;_<m;_+=1){const v=c?-o()*.9+.15:o()*2-1,d=c?1.05+o()*.45:.42+o()*.4;yr(n,e+v*u*.35,p+o()*2,v*u*.75,i*.035+Math.abs(v)*i*.035,Math.max(.8,i*.014),Ai(r,d,c?.6:.85))}}}function qR(n,e,t,i,r,s){const o=gn(s);for(let l=0;l<4;l+=1)yr(n,e,t-i*.12*l,(o()-.5)*i*.34,-i*.42,Math.max(1,i*.022),l?"rgba(120,104,88,.9)":"rgba(205,196,180,.95)");yr(n,e,t,(o()-.5)*i*.08,-i*.75,Math.max(1.2,i*.034),"rgba(196,186,168,.95)");const a=Math.round(on(i*1.6,50,230));for(let l=0;l<a;l+=1){const c=l/a,h=o()*Math.PI*2,f=Math.sqrt(o()),u=e+Math.cos(h)*f*i*.27-c*i*.03,p=t-i*.64+Math.sin(h)*f*i*.34-c*i*.03;n.fillStyle=Ai(r,.5+c*.75+o()*.25,.8),n.beginPath(),n.ellipse(u,p,i*.03+.8,i*.02+.6,o()*3,0,Math.PI*2),n.fill()}}function vM(n,e,t,i){for(let r=0;r<6;r+=1)yr(n,e-i*.5+r*i*.16,t+r%3,i*.3,0,Math.max(1,i*.05),"rgba(38,52,30,.28)")}function $R(n,e,t,i,r,s,o){const a=gn(s),l=i*(o?3.4:1.9);for(let c=0;c<34;c+=1){const h=a()*2-1,f=o?a()*.4:a()*(1-h*h),u=i*(.2+a()*.22)*(o?.7:1),p=e+h*l*.5,m=t+i*.22-f*i*.62,_=qe(.82,1.55,jt(f*1.1+a()*.2)),v=n.createRadialGradient(p,m,0,p,m,u);v.addColorStop(0,Ai(r,_,o?.34:.5)),v.addColorStop(.55,Ai(r,_,o?.2:.32)),v.addColorStop(1,Ai(r,_,0)),n.fillStyle=v,n.fillRect(p-u,m-u,u*2,u*2)}}function m0(n,e){const t=Math.abs(n),i=Math.pow(1-t,1.15),r=Math.sin(n*11+e)*.05+Math.sin(n*23+e*1.7)*.03+Math.sin(n*47+e*.6)*.014,s=Math.exp(-Math.pow((n-Math.sin(e)*.5)/.16,2))*.13;return Math.max(0,i+(r+s)*Math.min(1,(1-t)*3)*Math.min(1,t*5))}const xM=1.25;function ZR(n,e,t,i,r,s){const o=gn(s*1e3+3),a=i*xM,l=()=>{n.beginPath(),n.moveTo(e-a,t);for(let h=0;h<=60;h+=1)n.lineTo(e-a+h/60*a*2,t-m0(h/30-1,s)*i);n.closePath()};n.save(),l(),n.clip(),n.fillStyle=Ai(r,.95,1),n.fillRect(e-a,t-i*1.2,a*2,i*1.2);for(let h=0;h<170;h+=1){const f=o()*1.8-.9,u=m0(f,s)*i,p=o()*o(),m=t-u+p*i*.72,_=f+Math.sin(p*9+s)*.12<.02,v=i*(.05+o()*.11),d=_?-.55:.75,y=o()>p*1.5?_?Ai(r,1.86,.88):Ai(r,1.42,.7):Ai(r,_?1.12:.72,.6);yr(n,e+f*a,m,d*v,v,Math.max(1,i*.022*(.5+o())),y)}n.restore(),n.save(),n.globalCompositeOperation="destination-out";const c=n.createLinearGradient(0,t-i*.34,0,t);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,.72)"),l(),n.clip(),n.fillStyle=c,n.fillRect(e-a,t-i*.34,a*2,i*.36),n.restore()}function KR(n,e,t,i,r,s){const o=gn(s),a=(l,c)=>{n.fillStyle=c,n.beginPath();for(let h=0;h<l.length;h+=2)n.lineTo(e+l[h]*i,t-l[h+1]*i);n.closePath(),n.fill()};vM(n,e,t+i*.04,i*1.9),a([-.15,0,.8,.03,.8,.55,-.15,.52],Ai(r,.62,1)),a([-.7,.02,-.15,0,-.15,.52,-.42,.95,-.7,.52],Ai(r,1.08,1));for(let l=0;l<9;l+=1){const c=t-i*(.05+l*.055);yr(n,e-i*.69,c,i*.53,1,Math.max(.7,i*.012),Ai(r,.5+o()*.3,.6)),yr(n,e-i*.13,c,i*.92,0,Math.max(.7,i*.012),Ai(r,.32+o()*.2,.6))}a([-.42,1.02,.6,.98,.88,.5,-.1,.46],"rgb(74,58,52)"),a([-.42,1.02,-.36,.97,-.74,.46,-.8,.5],"rgb(92,72,62)");for(let l=0;l<12;l+=1)yr(n,e+i*(-.36+l*.08),t-i*.98,i*.26,i*.42,Math.max(.8,i*.02),`rgba(${150+o()*60},${140+o()*50},${135+o()*50},.35)`);a([.34,.9,.5,.9,.5,1.2,.34,1.2],"rgb(120,108,102)"),a([-.54,.02,-.34,.01,-.34,.36,-.54,.36],"rgb(52,36,28)"),a([.12,.2,.34,.2,.34,.4,.12,.4],"rgb(252,206,112)"),a([.5,.21,.68,.21,.68,.4,.5,.4],"rgb(244,188,96)")}function Vm(n,e,t,i){n.lineCap="round";const r=e.u*t,s=(1-e.v)*i,o=Math.max(6,e.tall*i);e.kind==="tree"?(vM(n,r,s,o*.5),_h(e.color)?qR(n,r,s,o,e.color,e.seed):YR(n,r,s,o,e.color,e.seed)):e.kind==="cloud"?$R(n,r,s,o,e.color,e.seed,e.v<ya(e.u)+.02):e.kind==="mountain"?ZR(n,r,s,o,e.color,e.seed):KR(n,r,s,o,e.color,e.seed)}function Wm(n,e,t){const i=n.createLinearGradient(0,0,0,t*.5);i.addColorStop(0,"#86aed0"),i.addColorStop(.55,"#bcd0da"),i.addColorStop(1,"#ecdcc2"),n.fillStyle=i,n.fillRect(0,0,e,t);const r=gn(12);n.lineCap="round";for(let c=0;c<420;c+=1)yr(n,r()*e,r()*t*.55,(r()-.5)*90,(r()-.5)*26,5+r()*9,`rgba(255,252,242,${.03+r()*.07})`);const s=108,o=76,a=e/s,l=t/o;for(let c=Math.floor(o*.3);c<o;c+=1)for(let h=0;h<s;h+=1){const f=(h+.5)/s,u=1-(c+.5)/o,p=Jh(f,u);if(!p)continue;const m=js(p.x,p.z),_=jt(p.distance/300),v=r();if(m<1)n.fillStyle=`rgba(${150+v*34},${182+v*26},${198+v*22},.9)`;else{const g=Math.sin(p.x*.09)*Math.cos(p.z*.06)*12;n.fillStyle=`rgba(${qe(158,176,_)+v*24+g},${qe(166,190,_)+v*18+g},${qe(112,182,_)+v*18},.88)`}const d=m<1?2.6:1.7;n.beginPath(),n.ellipse((h+r())*a,(c+.4+r()*.3)*l,a*d*.75,l*.95,(r()-.5)*(m<1?.05:.5),0,Math.PI*2),n.fill()}}class JR{constructor(e){this.kit=e,this.count=0,this.canvas=e.canvas2d(Ir,Nr),this.base=e.canvas2d(Ir,Nr),Wm(hn(this.base),Ir,Nr),this.layers=[0,1,2,3,4].map(()=>e.canvas2d(Ir,Nr)),this.texture=Sr(this.canvas,!0,!1),this.compose()}clear(){for(const e of this.layers)hn(e).clearRect(0,0,Ir,Nr);this.count=0,this.compose()}add(e){let t=0;e.kind==="cloud"?t=e.v<ya(e.u)+.02?3:1:e.kind!=="mountain"&&(t=Ko(e.x,e.y,e.z).scale>.022?3:2),Vm(hn(this.layers[t]),e,Ir,Nr),this.count+=1,this.compose()}addGuest(e){gM(hn(this.layers[4]),e,Ir,Nr),this.compose()}copyTo(e){hn(e).drawImage(this.canvas,0,0,e.width,e.height)}compose(){const e=hn(this.canvas);e.drawImage(this.base,0,0);for(const t of this.layers)e.drawImage(t,0,0);this.texture.needsUpdate=!0}}const eo="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-+",g0=["tree","cloud","mountain","cabin"],D1=5,ud=24,v0=["last0","last1","last2","last3"],El=n=>eo[on(Math.round(n*63),0,63)],hd=n=>on(Math.round(Math.sqrt(on(n,0,1))*15),0,15),fd=n=>Math.pow(n%16/15,2);function QR(n,e){const t=e.slice(-ud*v0.length);v0.forEach((i,r)=>{let s="";for(const o of t.slice(r*ud,(r+1)*ud)){const a=hd(o.color.r)*256+hd(o.color.g)*16+hd(o.color.b);s+=eo[g0.indexOf(o.kind)]+eo[Math.floor(a/64)]+eo[a%64]+El(o.u)+El(o.v)}n.store.set(i,s)})}function jR(n){const e=[];for(const t of v0){const i=n.store.get(t);if(typeof i=="string")for(let r=0;r+D1<=i.length;r+=D1){const s=[0,1,2,3,4].map(l=>eo.indexOf(i.charAt(r+l)));if(s.some(l=>l<0)||s[0]>=g0.length)continue;const o=s[1]*64+s[2],a=new Ne(fd(Math.floor(o/256)),fd(Math.floor(o/16)),fd(o));e.push({kind:g0[s[0]],u:s[3]/63,v:s[4]/63,color:a,seed:1+e.length*13})}}return e}const _M="guests";function eP(n,e){n.store.set(_M,e.map(t=>eo[wh.indexOf(t.id)]+El(t.u)+El(t.v)+El(t.tall*4)).join(""))}function tP(n){const e=n.store.get(_M),t=[];if(typeof e!="string")return t;for(let i=0;i+4<=e.length;i+=4){const r=[0,1,2,3].map(s=>eo.indexOf(e.charAt(i+s)));r.some(s=>s<0)||r[0]>=wh.length||t.push({id:wh[r[0]],u:r[1]/63,v:r[2]/63,tall:r[3]/252})}return t}class nP{constructor(e,t){this.kit=e,this.studio=t,this.slots=[],this.next=0}hang(e){const t=this.next%3;if(this.next+=1,this.slots.length<=t){const i=this.kit.canvas2d(Ir/2,Nr/2),r=Sr(i,!0,!1);this.slots.push({canvas:i,texture:r}),this.studio.hangEarlier(t,r)}e(this.slots[t].canvas),this.slots[t].texture.needsUpdate=!0}keep(e){this.hang(t=>e.copyTo(t))}repaint(e,t,i){e.length&&this.hang(r=>{const s=hn(r);Wm(s,r.width,r.height);const o=e.map(l=>i.locate(l.kind,l.u,l.v,l.color,l.seed)),a=l=>l.kind==="mountain"?1e3:l.kind==="cloud"&&l.z<-280?900:-l.z;for(const l of o.sort((c,h)=>a(h)-a(c)))Vm(s,l,r.width,r.height);for(const l of t)gM(s,l,r.width,r.height)})}}const ii="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",Jo="#fbf3e2",Eh="rgba(38, 25, 15, 0.86)",Tl="rgba(251, 243, 226, 0.22)",Th="#f4b860",yM="#26190f";function gs(n,e,t,i,r,s,o,a){n.beginPath(),n.roundRect(e,t,i,r,s),n.fillStyle=o,n.fill(),a&&(n.strokeStyle=a,n.lineWidth=1,n.stroke())}function U1(n,e,t,i,r){if(n.beginPath(),n.arc(e,t,i,0,Math.PI*2),!r){n.strokeStyle="rgba(251, 243, 226, 0.7)",n.lineWidth=1.5,n.stroke();return}n.fillStyle=Th,n.fill(),n.strokeStyle=yM,n.lineWidth=2,n.beginPath(),n.moveTo(e-i*.45,t+i*.02),n.lineTo(e-i*.1,t+i*.38),n.lineTo(e+i*.5,t-i*.36),n.stroke()}function iP(n,e,t,i,r){const s=e.free,o=u=>`${Math.min(u.have,u.need)}/${u.need}`,a=s.left+i,l=s.top+12;if(e.shape==="wide"){n.font=`500 ${r}px ${ii}`;const p="Today, if you like",_=Math.max(n.measureText(p).width,...t.map(d=>n.measureText(d.text).width))+98,v=25*(t.length+1)+14;if(v>(s.bottom-s.top)*.62)return;gs(n,a,l,_,v,12,Eh,Tl),n.fillStyle="rgba(251, 243, 226, 0.82)",n.fillText(p,a+14,l+8+25/2),t.forEach((d,g)=>{const y=l+8+25*(g+1);d.glow>.01&&gs(n,a+5,y+1,_-10,23,8,`rgba(244, 184, 96, ${(d.glow*.3).toFixed(3)})`),U1(n,a+22,y+25/2,7,d.have>=d.need),n.fillStyle=Jo,n.font=`500 ${r}px ${ii}`,n.fillText(d.text,a+38,y+25/2+1),n.font=`700 ${r}px ${ii}`,n.textAlign="right",n.fillText(o(d),a+_-14,y+25/2+1),n.textAlign="left"});return}const c=26;let h=a,f=l-4;n.font=`700 ${r}px ${ii}`;for(const u of t){const p=`${u.short} ${o(u)}`,m=n.measureText(p).width+36;if(h+m>s.right-8&&h>a&&(h=a,f+=c+6),f+c>s.top+(s.bottom-s.top)*.42)return;gs(n,h,f,m,c,c/2,Eh,u.have>=u.need?Th:Tl),u.glow>.01&&gs(n,h,f,m,c,c/2,`rgba(244, 184, 96, ${(u.glow*.3).toFixed(3)})`),U1(n,h+14,f+c/2,6,u.have>=u.need),n.fillStyle=Jo,n.fillText(p,h+25,f+c/2+1),h+=m+6}}let x0=!1;function MM(n){x0&&(x0=!1,hn(n).clearRect(0,0,n.width,n.height))}function F1(n,e,t){if(t.show<=.01){MM(n);return}const i=hn(n);i.clearRect(0,0,n.width,n.height),x0=!0;const r=e.free,s=e.shape==="wide",o=e.shape==="upright"?12:s?20:14,a=s?15:13;i.save(),i.globalAlpha=t.show,i.textBaseline="middle",i.textAlign="left",iP(i,e,t.aims,o,a);const l=s?48:42;i.font=`700 ${a}px ${ii}`;const c=i.measureText(t.brush).width;i.font=`500 ${a}px ${ii}`;const h=Math.max(c,i.measureText(t.colour).width);i.font=`700 ${a}px ${ii}`;const f=t.swap?Math.max(24,i.measureText(t.swap).width+14):0,u=l+14+h+(f?f+8:0),p=r.left+o,m=r.bottom-l-10,_=m>r.top+4&&p+u<r.right-8;if(_&&(gs(i,p,m,u,l,12,Eh,Tl),t.flash>.01&&(i.beginPath(),i.roundRect(p-2,m-2,u+4,l+4,14),i.strokeStyle=`rgba(244, 184, 96, ${t.flash.toFixed(3)})`,i.lineWidth=3,i.stroke()),i.beginPath(),i.arc(p+l/2,m+l/2,l*(.3+t.flash*.08),0,Math.PI*2),i.fillStyle=t.swatch,i.fill(),i.strokeStyle=Jo,i.lineWidth=1.5,i.stroke(),i.fillStyle=Jo,i.font=`700 ${a}px ${ii}`,i.fillText(t.brush,p+l,m+l*.31),i.font=`500 ${a}px ${ii}`,i.fillText(t.colour,p+l,m+l*.71),f&&(gs(i,p+u-f-10,m+l/2-12,f,24,12,"rgba(251, 243, 226, 0.14)",Tl),i.fillStyle=Jo,i.font=`700 ${a}px ${ii}`,i.textAlign="center",i.fillText(t.swap,p+u-f/2-10,m+l/2+1),i.textAlign="left")),t.gaze>0&&(i.beginPath(),i.arc(e.width/2,e.height/2,s?24:20,0,Math.PI*2),i.strokeStyle="rgba(38, 25, 15, 0.5)",i.lineWidth=5,i.stroke(),i.beginPath(),i.arc(e.width/2,e.height/2,s?24:20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.gaze)),i.strokeStyle=Th,i.lineWidth=3,i.stroke()),t.prompt){const v=s?34:30;i.font=`700 ${a}px ${ii}`;const d=t.prompt.key?i.measureText(t.prompt.key).width+14:-5;i.font=`500 ${a}px ${ii}`;const g=d+i.measureText(t.prompt.text).width+26;let y=Math.max(r.left+o,Math.min(e.width/2-g/2,r.right-8-g)),M=Math.min(e.height/2+(s?44:30),r.bottom-v-10);_&&M+v>m-6&&y<p+u+8&&(p+u+12+g<r.right-8?y=p+u+12:M=m-v-8),M>r.top&&y+g<=r.right&&(gs(i,y,M,g,v,v/2,Eh,Tl),t.hold>0&&(i.save(),i.beginPath(),i.roundRect(y,M,g,v,v/2),i.clip(),i.fillStyle="rgba(244, 184, 96, 0.4)",i.fillRect(y,M,g*Math.min(1,t.hold),v),i.restore()),t.prompt.key&&(gs(i,y+5,M+5,d,v-10,(v-10)/2,Th),i.fillStyle=yM,i.font=`700 ${a}px ${ii}`,i.fillText(t.prompt.key,y+12,M+v/2+1)),i.fillStyle=Jo,i.font=`500 ${a}px ${ii}`,i.fillText(t.prompt.text,y+d+13,M+v/2+1))}i.restore()}const Bs=.27,rP=1.62,Fu=2.5;function Ui(n,e,t,i=t){const r=new D(...n),s=new D(...e),o=s.clone().sub(r),a=o.length(),l=new di().setFromUnitVectors(new D(0,1,0),o.normalize()),c=r.clone().add(s).multiplyScalar(.5),h=[new ht(i,t,a,14,1,!0),new ot(t,14,10).translate(0,-a/2,0),new ot(i,14,10).translate(0,a/2,0)];return ln(h).applyQuaternion(l).translate(c.x,c.y,c.z)}function sP(n){const e=et(Tt(n,451,40,256,[.86,.84,.8],[1,1,1],.7),10711103,.62,.35),t=et(mR(n),16777215,.95,1.5),i=ln([new ot(.034,18,14).scale(.92,1.25,.8).rotateZ(.35).translate(.03,-.142,.004),Ui([.036,-.128,.022],[.02,-.09,.03],.0125,.0115),Ui([.02,-.09,.03],[-.004,-.062,.019],.0115,.0095),Ui([.04,-.12,.004],[.034,-.076,.012],.012,.0108),Ui([.034,-.076,.012],[.007,-.044,.013],.0108,.009),Ui([.036,-.12,-.014],[.02,-.082,-.02],.0118,.0105),Ui([.02,-.082,-.02],[-.008,-.07,-.006],.0105,.0092),Ui([.03,-.145,-.022],[-.002,-.114,-.02],.0112,.01),Ui([-.002,-.114,-.02],[-.012,-.106,.002],.01,.0088),Ui([.026,-.165,-.018],[.002,-.142,-.016],.0102,.009),Ui([.002,-.142,-.016],[-.006,-.136,.002],.009,.008),Ui([.038,-.165,.002],[.062,-.225,-.004],.026,.0235)]),r=ln([Ui([.066,-.236,-.005],[.15,-.5,-.02],.034,.05),new co(.032,.0065,8,24).rotateX(Math.PI/2).rotateZ(.31).translate(.063,-.226,-.004)]),s=new Rt;return s.add(new je(i,e),new je(r,t)),s}class oP{constructor(e,t,i){this.kit=e,this.camera=t,this.walls=i,this.position=new D,this.yaw=0,this.pitch=0,this.stepped=!1,this.velocity=new D,this.stride=0,this.settling=0,this.bob=0,this.hands=new Rt,this.dabbing=0,this.swap=1,this.sway={x:0,y:0},this.direction=new D,this.toward=new D,this.brushes=[0,1,2,3].map(r=>Hm(e,r)),this.brushes.forEach((r,s)=>{r.group.visible=s===0,r.group.traverse(o=>{o.castShadow=!1}),this.hands.add(r.group)}),this.hands.add(sP(e)),this.hands.scale.setScalar(.82),t.add(this.hands),t.rotation.order="YXZ"}place(e,t,i,r){this.position.set(e,0,t),this.velocity.set(0,0,0),this.yaw=i,this.pitch=r,this.settling=.35}hold(e){this.swap=0,this.brushes.forEach((t,i)=>{t.group.visible=i===e})}paint(e){for(const t of this.brushes)t.tip.color.copy(e)}dab(){this.dabbing=1}show(e){this.hands.visible=e}walk(e,t,i,r){const s=(i&&t.device!=="keyboard"?.6:1)*(1-r*.6);this.settling=Math.max(0,this.settling-e),this.settling<=0&&(this.yaw-=t.look.x*s,this.pitch=on(this.pitch+t.look.y*s,-1.35,1.35));const o=Math.sin(this.yaw),a=Math.cos(this.yaw),l=(a*t.move.x-o*t.move.y)*Fu,c=(-o*t.move.x-a*t.move.y)*Fu;this.velocity.x=sn(this.velocity.x,l,10,e),this.velocity.z=sn(this.velocity.z,c,10,e);const h=this.position.x,f=this.position.z;this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.z*e;for(let m=0;m<2;m+=1)for(const _ of this.walls)this.pushOut(_);const u=Math.hypot(this.position.x-h,this.position.z-f),p=this.stride;this.stride+=u*1.55,this.stepped=Math.floor(p)!==Math.floor(this.stride),this.bob=sn(this.bob,this.kit.reducedMotion||e<=0?0:Math.min(1,u/e/Fu),6,e),this.sway.x=sn(this.sway.x,on(t.look.x*1.2,-.06,.06),9,e),this.sway.y=sn(this.sway.y,on(t.look.y*1.2,-.06,.06),9,e)}pushOut(e){const t=this.position,i=on(t.x,e.x0,e.x1),r=on(t.z,e.z0,e.z1),s=t.x-i,o=t.z-r,a=Math.hypot(s,o);if(a>=Bs)return;if(a>1e-4){t.x=i+s/a*Bs,t.z=r+o/a*Bs;return}const l=[t.x-e.x0,e.x1-t.x,t.z-e.z0,e.z1-t.z],c=l.indexOf(Math.min(...l));c===0?t.x=e.x0-Bs:c===1?t.x=e.x1+Bs:c===2?t.z=e.z0-Bs:t.z=e.z1+Bs}see(){this.camera.position.set(this.position.x,rP+Math.sin(this.stride*Math.PI*2)*.011*this.bob,this.position.z),this.camera.rotation.set(this.pitch,this.yaw,0)}animate(e,t,i){this.dabbing=Math.max(0,this.dabbing-e*4.2),this.swap=Math.min(1,this.swap+e*4.5);const r=Math.sin(this.dabbing*Math.PI),s=Math.min(1,this.camera.aspect/1.35),o=1-this.swap;this.hands.position.set(.23*s-.05*r-this.sway.x*.5,-.17+Math.sin(t*1.3)*.003-Math.abs(Math.sin(this.stride*Math.PI))*.012*this.bob-o*o*.25-i*.4+r*.055-this.sway.y*.4,-.46-r*.13),this.hands.rotation.set(-.95-r*.35,0,.42*s+.1+r*.12)}find(e,t){this.camera.getWorldDirection(this.direction);let i=null,r=1;for(const s of e){this.toward.copy(s.at).sub(this.camera.position);const o=this.toward.length();if(o>s.reach||o>t)continue;const a=this.direction.angleTo(this.toward)/(Math.atan(s.radius/o)+.02);a<r&&(r=a,i=s)}return i}}const aP=`
attribute float aSize;
attribute vec3 aColor;
uniform float uScale;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,lP=`
varying vec3 vColor;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vColor * a * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class cP{constructor(e){this.capacity=e,this.motes=[],this.geometry=new Ot,this.uniforms={uScale:{value:600}},this.position=new Bt(new Float32Array(e*3),3),this.color=new Bt(new Float32Array(e*3),3),this.size=new Bt(new Float32Array(e),1),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.color),this.geometry.setAttribute("aSize",this.size),this.points=new Uy(this.geometry,new mn({uniforms:this.uniforms,vertexShader:aP,fragmentShader:lP,blending:Ci,depthWrite:!1,transparent:!0})),this.points.frustumCulled=!1,this.points.renderOrder=6}emit(e,t,i,r,s,o,a,l,c,h,f=0){this.motes.length>=this.capacity||this.motes.push({x:e,y:t,z:i,vx:r,vy:s,vz:o,age:0,life:a,size:l,r:c.r*h,g:c.g*h,b:c.b*h,lift:f})}burst(e,t,i,r,s,o,a,l,c){for(let h=0;h<r;h+=1){const f=Math.random()*Math.PI*2,u=Math.sqrt(Math.random())*s;this.emit(e+Math.cos(f)*u*.4,t+Math.random()*s*.8,i+Math.sin(f)*u*.4,Math.cos(f)*u*.5,s*(.2+Math.random()*.5),Math.sin(f)*u*.5,a*(.5+Math.random()*.5),o*(.5+Math.random()),l,c)}}update(e,t,i){this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360));let r=0;for(const s of this.motes){if(s.age+=e,s.age>=s.life)continue;s.vy+=s.lift*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;const o=s.age/s.life,a=Math.min(1,o*6)*Math.min(1,(1-o)*2.5);this.position.setXYZ(r,s.x,s.y,s.z),this.color.setXYZ(r,s.r*a,s.g*a,s.b*a),this.size.setX(r,s.size),this.motes[r]=s,r+=1}this.motes.length=r,this.geometry.setDrawRange(0,r),this.position.needsUpdate=!0,this.color.needsUpdate=!0,this.size.needsUpdate=!0}}const dd=130,pd=34,Gs=11,md=10,gd=8,Ou=1.5,vd=-372;class cu{constructor(e,t,i){this.room=t,this.meshes=[],this.items=[],this.next=0,this.matrix=new yt,this.spin=new di,this.at=new D,this.scale=new D;for(const r of i){const s=new _r(r.geometry,r.material,t);s.count=0,s.frustumCulled=!1,s.setColorAt(0,new Ne(1,1,1)),e.add(s),this.meshes.push(s)}}add(e,t,i,r,s,o){const a=this.next%this.room;this.next+=1;const l={x:e,y:t,z:i,size:r,turn:s,age:0,at:a};return this.items[a]=l,this.meshes.forEach((c,h)=>{c.count=Math.min(this.room,this.next),c.setColorAt(a,o[Math.min(h,o.length-1)]),c.instanceColor&&(c.instanceColor.needsUpdate=!0)}),this.place(l,.001),l}clear(){this.items.length=0,this.next=0;for(const e of this.meshes)e.count=0}update(e){for(const t of this.items)t.age>=Ou||(t.age=Math.min(Ou,t.age+e),this.place(t,Math.max(.001,xh(t.age/Ou))))}place(e,t){const i=e.size*t;this.spin.setFromAxisAngle(tn.DEFAULT_UP,e.turn),this.matrix.compose(this.at.set(e.x,e.y,e.z),this.spin,this.scale.set(i*(2-t),i,i*(2-t)));for(const r of this.meshes)r.setMatrixAt(e.at,this.matrix),r.instanceMatrix.needsUpdate=!0}}function SM(n,e){const t=n.attributes.position,i=new Float32Array(t.count*3);for(let r=0;r<t.count;r+=1)i.fill(e(t.getX(r),t.getY(r),t.getZ(r)),r*3,r*3+3);return n.setAttribute("color",new Bt(i,3)),n}function uP(){const n=[];for(let t=0;t<7;t+=1){const i=t/6,r=qe(.235,.055,Math.pow(i,.85)),s=qe(.24,.2,i),o=new qr(r,s,14,2,!0),a=o.attributes.position;for(let l=0;l<a.count;l+=1){const c=.5-a.getY(l)/s,h=l%2===0?1.16:.78,f=qe(1,h,c);a.setXYZ(l,a.getX(l)*f,a.getY(l)-c*c*(l%2===0?.035:0),a.getZ(l)*f)}for(let l=0;l<3;l+=1)a.setXYZ(l*15+14,a.getX(l*15),a.getY(l*15),a.getZ(l*15));o.rotateY(t*.7),o.translate(0,.19+i*.72,0),o.computeVertexNormals(),n.push(SM(o,(l,c,h)=>qe(.4,1.2,jt(Math.hypot(l,h)/r))))}return ln(n)}function hP(){const n=gn(6),e=[],t=19;for(let i=0;i<t;i+=1){const r=i*2.4,s=(i+.5)/t,o=Math.sin(Math.pow(s,.8)*Math.PI)*(.17+n()*.05),a=ir(aR(new Fm(.075+n()*.035,1).deleteAttribute("uv").deleteAttribute("normal")),.13,i);a.scale(1.15,.85,1.15),a.translate(Math.cos(r)*o,.36+s*.56,Math.sin(r)*o);const l=a.toNonIndexed(),c=l.attributes.position,h=new Float32Array(c.count*2);for(let f=0;f<c.count;f+=1)h[f*2]=(c.getX(f)+c.getZ(f))*3,h[f*2+1]=c.getY(f)*3;l.setAttribute("uv",new Bt(h,2)),e.push(SM(l,(f,u)=>qe(.5,1.15,rt(.4,.95,u))))}return ln(e)}function O1(n,e){const t=new ht(e*.45,e,n+.06,7,1);return t.translate(0,n/2-.03,0),t}function fP(){const n=new Ta;n.moveTo(-.42,0),n.lineTo(.42,0),n.lineTo(.42,.52),n.lineTo(0,.98),n.lineTo(-.42,.52),n.closePath();const e=new sc(n,{depth:1.2,bevelEnabled:!1});return e.translate(0,0,-.6),e}function dP(){const n=[];for(const e of[-1,1]){const t=st(.76,.05,1.42,"x",1.4);t.rotateZ(-e*.83),t.translate(e*.25,.755,0),n.push(t.toNonIndexed())}return n.push(st(.16,.42,.16,"y",2).translate(.2,.98,-.25).toNonIndexed()),ln(n)}function pP(){const n=[],e=(t,i,r,s,o,a)=>{const l=new pn(t,i);l.rotateY(a),l.translate(r,s,o),n.push(l)};return e(.17,.17,.2,.32,.606,0),e(.13,.13,0,.66,.606,0),e(.2,.18,.426,.32,.2,Math.PI/2),e(.2,.18,.426,.32,-.25,Math.PI/2),e(.2,.18,-.426,.32,.2,-Math.PI/2),ln(n)}class mP{constructor(e){this.group=new Rt,this.wind={value:0},this.cast={value:new D(1,0,.5)},this.flock=new D,this.billows=[],this.nextCloud=0,this.peaks=[],this.nextPeak=0,this.birdPoints=new Bt(new Float32Array(9*6*3),3),this.matrix=new yt,this.clock=0;const t=Tt(e,31,36,256,[.5,.52,.46],[1,1,.92],1.4),i=et(t,16777215,.92,2);i.vertexColors=!0,i.side=dn;const r=this.wind;i.onBeforeCompile=u=>{u.uniforms.uWind=r,u.vertexShader=`uniform float uWind;
${u.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float sway = sin(uWind * 1.3 + instanceMatrix[3][0] * 0.13 + instanceMatrix[3][2] * 0.09) + 0.4 * sin(uWind * 3.1 + instanceMatrix[3][0]);
  transformed.x += sway * 0.012 * position.y * position.y;`)};const s=et(Tt(e,44,20,128,[.34,.24,.17],[.7,.55,.42]),16777215,.95);this.evergreens=new cu(this.group,dd,[{geometry:uP(),material:i},{geometry:O1(.5,.026),material:s}]),this.leaves=new cu(this.group,dd,[{geometry:hP(),material:i},{geometry:O1(.68,.032),material:s}]);const o=new pn(1,1).rotateX(-Math.PI/2);this.patches=new cu(this.group,dd*2+md,[{geometry:o,material:this.shadowMaterial(e)}]);const a=et(Bi(e,61,6,1.15),16777215,.85,2),l=et(Bi(e,62,8,.62),12167066,.9,2);this.paneMaterial=new ki({map:Zr(e,.25),color:5587498,emissive:16757844,emissiveIntensity:.4,roughness:.3}),this.houses=new cu(this.group,md,[{geometry:fP(),material:a},{geometry:dP(),material:l},{geometry:pP(),material:this.paneMaterial}]);const c=hM(e);this.cloudMaterial=new li({map:c,transparent:!0,opacity:.62,depthWrite:!1,fog:!1}),this.clouds=new _r(new pn(1,1),this.cloudMaterial,pd*Gs),this.clouds.frustumCulled=!1,this.clouds.count=0,this.clouds.renderOrder=2,this.group.add(this.clouds),this.smokeMaterial=new li({map:c,transparent:!0,opacity:.22,depthWrite:!1}),this.smoke=new _r(new pn(1,1),this.smokeMaterial,md*8),this.smoke.frustumCulled=!1,this.smoke.count=0,this.smoke.renderOrder=3,this.group.add(this.smoke);const h=Tt(e,91,14,256,[.6,.6,.62],[1,1,1],1.2);for(let u=0;u<gd;u+=1){const p=et(h,16777215,.95,6);p.vertexColors=!0,p.fog=!0;const m=new je(this.mountainShape(u*2.3+.4),p);m.visible=!1,this.group.add(m),this.peaks.push({mesh:m,age:0,height:1,used:!1})}const f=new Ot;f.setAttribute("position",this.birdPoints),this.birds=new je(f,new li({color:2828848,side:dn})),this.birds.frustumCulled=!1,this.birds.visible=!1,this.group.add(this.birds)}shadowMaterial(e){const t=new li({map:Zr(e,1.1),color:1054732,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40}),i=this.cast;return t.onBeforeCompile=r=>{r.uniforms.uCast=i,r.vertexShader=`uniform vec3 uCast;
${r.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.xz += uCast.xy * max(0.0, dot(transformed.xz, uCast.xy) + 0.1) * uCast.z;
  transformed.y += dot(transformed.xz, (instanceColor.rg - 0.5) * 4.0);`),r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>","")},t}addShadow(e,t,i,r){const s=(Xt(e+1.5,t)-Xt(e-1.5,t))/3,o=(Xt(e,t+1.5)-Xt(e,t-1.5))/3;this.patches.add(e,Xt(e,t)+i,t,r,0,[new Ne(jt(s/4+.5),jt(o/4+.5),1)])}shadows(e){const t=Math.max(.001,Math.hypot(e.x,e.z));this.cast.value.set(-e.x/t,-e.z/t,on(t/Math.max(.05,e.y)*.75,.2,2.6))}mountainShape(e){const t=new pn(2,1,72,26),i=t.attributes.position;for(let r=0;r<i.count;r+=1){const s=i.getX(r),o=i.getY(r)+.5,a=m0(on(s,-1,1),e),l=(Math.sin(s*19+o*5+e)*.5+Math.sin(s*41-o*9+e)*.3+Math.sin(s*9-o*13)*.4)*(1-o)*o*.34,c=Math.abs(s)*.35;i.setXYZ(r,s*xM,o*a,(1-o)*(.62-c)+l)}return t.computeVertexNormals(),t}paintPeak(e,t,i){const r=e.geometry,s=r.attributes.position,o=r.attributes.normal,a=new Float32Array(s.count*3),l=new Ne(.92,.94,1).lerp(t,.1),c=new Ne;for(let h=0;h<s.count;h+=1){const f=s.getY(h),u=s.getX(h),p=.47+Math.sin(u*13+i)*.08+Math.sin(u*31)*.05,m=rt(p-.05,p+.16,f+o.getY(h)*.22-Math.abs(o.getX(h))*.12);c.copy(t).multiplyScalar(1.3).lerp(l,m),a[h*3]=c.r,a[h*3+1]=c.g,a[h*3+2]=c.b}r.setAttribute("color",new Bt(a,3))}locate(e,t,i,r,s){const o=r.clone();if(e==="cloud"){const f=i<ya(t)-.01?Jh(t,i):null;if(f){const g=on(f.distance*.035,1.6,7),y=f.y+g*.4,M=Ko(f.x,y,f.z);return{kind:e,u:M.u,v:M.v,tall:g*1.5*M.scale,x:f.x,y,z:f.z,size:g,color:o,seed:s}}const u=p0(t,i),p=300/-u.z,m=22+s%7*1.6,_=Ht.x+u.x*p,v=Ht.y+u.y*p,d=Ht.z+u.z*p;return{kind:e,u:t,v:i,tall:m*Ko(_,v,d).scale,x:_,y:v,z:d,size:m,color:o,seed:s}}if(e==="mountain"){const f=ya(t)-.035,u=Math.max(i,f+.12),p=p0(t,f),m=(Ht.z-vd)/-p.z,_=Ht.x+p.x*m,v=Ht.y+p.y*m,d=Ko(_,v,vd),g=u-f;return{kind:e,u:t,v:f,tall:g,x:_,y:v,z:vd,size:g/d.scale,color:o,seed:this.nextPeak%gd*2.3+.4}}const a=XR(t,i,e==="tree"?19:30),l=jt(a.distance/160),c=e==="tree"?qe(4.6,10.5,Math.pow(l,.7))*(.82+s*7919%100/270):qe(4.6,7.5,l),h=Ko(a.x,a.y,a.z);return{kind:e,u:h.u,v:h.v,tall:c*h.scale,x:a.x,y:a.y,z:a.z,size:c,color:o,seed:s}}add(e){if(e.kind==="tree"){const t=_h(e.color)?this.leaves:this.evergreens,i=_h(e.color)?new Ne(1.5,1.45,1.4):new Ne(1,1,1);t.add(e.x,e.y-.1,e.z,e.size,e.seed,[e.color.clone().multiplyScalar(1.35),i]),this.addShadow(e.x,e.z,.12,e.size*.62)}else if(e.kind==="cabin"){const t=Math.atan2(Ht.x-e.x,Ht.z-e.z)-.6;this.houses.add(e.x,e.y-.25,e.z,e.size,t,[e.color.clone().multiplyScalar(1.5),new Ne(1,1,1)]),this.addShadow(e.x,e.z,.14,e.size*1.9)}else if(e.kind==="cloud")this.addCloud(e);else{const t=this.peaks[this.nextPeak%gd];this.nextPeak+=1,t.used=!0,t.age=0,t.height=e.size,t.mesh.position.set(e.x,e.y,e.z+this.nextPeak%4*3),t.mesh.visible=!0,this.paintPeak(t.mesh,e.color,e.seed)}}addCloud(e){const t=this.nextCloud%pd;this.nextCloud+=1;const i=e.z>-292;this.billows[t]={x:e.x,y:e.y,z:e.z,w:e.size*(i?3.2:1.9),h:e.size,phase:e.seed%6.28,age:0,mist:i};const r=gn(e.seed),s=new Ne;for(let o=0;o<Gs;o+=1){const a=.78+o/Gs*.5+r()*.1;s.copy(e.color).multiplyScalar(a),this.clouds.setColorAt(t*Gs+o,s)}this.clouds.instanceColor&&(this.clouds.instanceColor.needsUpdate=!0),this.clouds.count=Math.min(pd,this.nextCloud)*Gs}get trees(){return[...this.evergreens.items,...this.leaves.items]}get treeCount(){return this.evergreens.items.length+this.leaves.items.length}clear(){for(const e of[this.evergreens,this.leaves,this.houses,this.patches])e.clear();this.billows.length=0,this.nextCloud=0,this.clouds.count=0,this.smoke.count=0,this.nextPeak=0;for(const e of this.peaks)e.used=!1,e.mesh.visible=!1;this.birds.visible=!1}update(e,t){this.clock+=e,this.wind.value+=e*t.wind;for(const i of[this.evergreens,this.leaves,this.houses,this.patches])i.update(e);for(const i of this.peaks){if(!i.used||i.age>=2.6)continue;i.age=Math.min(2.6,i.age+e);const r=1-Math.pow(1-i.age/2.6,3);i.mesh.scale.set(i.height*qe(.7,1,r),Math.max(.01,i.height*r),i.height*.62)}this.cloudMaterial.color.copy(t.cloud),this.smokeMaterial.color.copy(t.cloud).multiplyScalar(.9),this.paneMaterial.emissiveIntensity=.35+t.evening*2.6,this.driftClouds(e),this.driftSmoke(),this.fly()}driftClouds(e){this.billows.length&&(this.billows.forEach((t,i)=>{t.age+=e;const r=1-Math.pow(1-jt(t.age/2.2),3),s=Math.sin(this.clock*.045+t.phase)*(t.mist?2:5),o=gn(Math.floor(t.phase*1e3)+7);for(let a=0;a<Gs;a+=1){const l=o()*2-1,c=t.mist?o()*.25:o()*(1-l*l)*.62,h=t.h*(.55+o()*.5)*(1+Math.sin(this.clock*.3+a+t.phase)*.04),f=t.mist?a<5?3.4:0:1.45;this.matrix.makeScale(h*f*r+.001,h*r+.001,1),this.matrix.setPosition(t.x+s+l*t.w*.5*r,t.y-t.h*.18+c*t.h,t.z+a*.12),this.clouds.setMatrixAt(i*Gs+a,this.matrix)}}),this.clouds.instanceMatrix.needsUpdate=!0)}driftSmoke(){let e=0;for(const t of this.houses.items){const i=Math.cos(t.turn),r=Math.sin(t.turn),s=t.x+(.2*i-.25*r)*t.size,o=t.z+(-.2*r-.25*i)*t.size;for(let a=0;a<8;a+=1){const l=(this.clock*.09+a/8+t.at*.13)%1,c=t.size*(.12+l*.75)*Math.min(1,(1-l)*3)*(t.age>=Ou?1:.001);this.matrix.makeScale(c,c,1),this.matrix.setPosition(s+l*l*t.size*1.1+Math.sin(l*9+t.at)*t.size*.06,t.y+t.size*(1.2+l*1.7),o),this.smoke.setMatrixAt(e,this.matrix),e+=1}}this.smoke.count=e,e&&(this.smoke.instanceMatrix.needsUpdate=!0)}fly(){this.birds.visible=this.treeCount>=6;const e=this.clock*.09+.48;if(this.flock.set(-8+Math.cos(e)*45*1.3,Xt(-8,-105)+26+Math.sin(e*3)*3,-105+Math.sin(e)*45),!!this.birds.visible){for(let t=0;t<9;t+=1){const i=this.clock*.09+t*.12,r=40+t%3*5,s=-8+Math.cos(i)*r*1.3+Math.sin(t*5)*5,o=-105+Math.sin(i)*r,a=Xt(-8,-105)+24+Math.sin(i*3+t)*3+t%4*1.6,l=-Math.sin(i)*1.3,c=Math.cos(i),h=Math.sin(this.clock*7+t*1.9)*.55*(Math.sin(this.clock*.7+t)>-.3?1:.15)+.15;for(let f=0;f<2;f+=1){const u=f?1:-1,p=t*6+f*3;this.birdPoints.setXYZ(p,s+l*.5,a,o+c*.5),this.birdPoints.setXYZ(p+1,s-l*.35,a,o-c*.35),this.birdPoints.setXYZ(p+2,s+c*u*1.25,a+h,o-l*u*1.25)}}this.birdPoints.needsUpdate=!0}}}const z1=new D(0,1,0);function gP(n,e,t){const i=gn(610),r=new yt,s=new di,o=new D,a=new D,l=new Ne,c=64,h=ir(new ot(1,14,10),.11,3).scale(1.15,.72,.95),f=et(Tt(n,611,9,256,[.5,.52,.48],[1,.98,.92],1.5),16777215,.95,5),u=new _r(h,f,c),p=new _r(new pn(1,1).rotateX(-Math.PI/2),new li({map:Zr(n,1),color:1054732,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-30}),c),m=new D;for(let x=0;x<c;x+=1){const S=x%4!==0;let P=o.x+(i()-.5)*7,b=o.z+(i()-.5)*5;if(!S||js(P,b)<1.05||b>-11)do b=-13-Math.pow(i(),1.3)*150,P=(i()*2-1)*(7-b*.62);while(js(P,b)<1.08);const N=(S?.25+i()*.4:.6+i()*.7)*(1-b*.006),U=Xt(P,b);o.set(P,U+N*.18,b),u.setMatrixAt(x,r.compose(o,s.setFromEuler(new pi((i()-.5)*.5,i()*6.3,(i()-.5)*.4)),a.set(N,N*qe(.7,1.1,i()),N))),u.setColorAt(x,l.setHSL(.09+i()*.08,.08+i()*.08,.36+i()*.14)),m.set(Xt(P-1,b)-Xt(P+1,b),2,Xt(P,b-1)-Xt(P,b+1)).normalize(),p.setMatrixAt(x,r.compose(m.clone().multiplyScalar(.06).add(new D(P,U,b)),s.setFromUnitVectors(z1,m),a.set(N*3.6,1,N*3.2)))}p.renderOrder=1,e.add(u,p);const _=n.quality==="low"?260:720,v=[],d=[],g=[],y=[];for(let x=0;x<5;x+=1){const S=x*1.26,P=Math.cos(S)*.16,b=Math.sin(S)*.16,N=1.1+x%3*.32,U=.1+x%2*.12;for(const C of[1,-1])if(v.push(P-C*.035,0,b,P+C*.035,0,b,P+Math.cos(S)*U,N,b+Math.sin(S)*U),d.push(.34,.42,.2,.34,.42,.2,.86,.82,.46),x%2===0){const R=P+Math.cos(S)*U*.8,X=b+Math.sin(S)*U*.8;v.push(R-C*.05,N*.78,X,R+C*.05,N*.78,X,R,N*1.12,X),d.push(.3,.17,.08,.3,.17,.08,.4,.24,.12)}}for(let x=0;x<v.length/3;x+=1)y.push(0,.8,.6),g.push(x%3*.5,v[x*3+1]);const M=new Ot;M.setAttribute("position",new at(v,3)),M.setAttribute("color",new at(d,3)),M.setAttribute("uv",new at(g,2)),M.setAttribute("normal",new at(y,3));const w=et(Tt(n,612,18,128,[.7,.72,.6],[1,1,.9]),16777215,.9);w.vertexColors=!0,w.onBeforeCompile=x=>{x.uniforms.uWind=t,x.vertexShader=`uniform float uWind;
${x.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin(uWind * 1.4 + instanceMatrix[3][0] * 0.5 + instanceMatrix[3][2] * 0.3) * 0.09 * position.y * position.y;`)};const T=new _r(M,w,_);for(let x=0;x<_;x+=1){let S=0,P=0,b=0;do{const U=i()*Math.PI*2,C=.9+i()*.3;S=It.x+Math.cos(U)*It.rx*C,P=It.z+Math.sin(U)*It.rz*C,b=js(S,P)}while(b<.94||b>1.07||Math.sin(Math.atan2(P-It.z,S-It.x)*7)<-.25);const N=1+i()*.9;T.setMatrixAt(x,r.compose(o.set(S,Math.max(Xt(S,P),It.y-.35),P),s.setFromAxisAngle(z1,i()*6.3),a.set(N,N*(.8+i()*.5),N))),T.setColorAt(x,l.setRGB(.9+i()*.3,.95+i()*.2,.8+i()*.2))}e.add(T)}const vP=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,xP=`
uniform vec3 uTop;
uniform vec3 uLow;
uniform vec3 uGlow;
uniform vec3 uSun;
uniform float uGloom;
uniform float uStars;
uniform float uTime;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 c = mix(uLow, uTop, pow(smoothstep(0.0, 0.62, up), 0.75));
  float s = max(dot(d, uSun), 0.0);
  c += uGlow * (pow(s, 6.0) * 0.22 * (1.0 - smoothstep(0.0, 0.5, up)) + pow(s, 90.0) * 0.5);
  c += uGlow * smoothstep(0.99955, 0.9998, s) * 6.0 * (1.0 - uGloom);
  if (uGloom > 0.01) {
    // Rain cloud: a low ceiling that thins toward the far hills.
    vec2 q = d.xz / (up + 0.16) * 1.6 + vec2(uTime * 0.03, 0.0);
    float n = noise(q) * 0.55 + noise(q * 2.3 + 4.0) * 0.3 + noise(q * 5.1) * 0.15;
    float cover = smoothstep(0.62 - uGloom * 0.62, 0.85 - uGloom * 0.3, n) * uGloom;
    c = mix(c, mix(vec3(0.3, 0.35, 0.41), vec3(0.62, 0.66, 0.69), n) * mix(1.15, 0.8, up), cover * 0.9);
  }
  if (uStars > 0.01) {
    vec2 g = vec2(atan(d.x, -d.z) * 46.0, asin(clamp(d.y, -1.0, 1.0)) * 46.0);
    vec2 cell = floor(g);
    float pick = hash(cell);
    vec2 off = vec2(hash(cell + 3.1), hash(cell + 7.7)) * 0.7 + 0.15;
    float star = smoothstep(0.09, 0.0, length(fract(g) - off)) * step(0.86, pick);
    c += vec3(1.0, 0.95, 0.86) * star * uStars * smoothstep(0.1, 0.4, up) * (0.7 + 0.3 * sin(uTime * 2.0 + pick * 60.0));
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,uu=[{t:0,top:6262724,low:15782834,sun:16767400,power:2.5,fill:.95},{t:.14,top:4161478,low:13886186,sun:16773334,power:3.1,fill:1.15},{t:.52,top:3832e3,low:13623530,sun:16774111,power:3.3,fill:1.2},{t:.74,top:4487348,low:15784112,sun:16766357,power:3.1,fill:1.05},{t:.88,top:4874912,low:16230504,sun:16754262,power:2.7,fill:.95},{t:.97,top:3948408,low:15758926,sun:16742972,power:1.9,fill:.9},{t:1,top:3093096,low:14245978,sun:16738874,power:1.1,fill:.78}];function _P(n,e,t){const i=gn(5),r=150,s=170,o=new pn(1,1,r,s),a=o.attributes.position,l=o.attributes.uv,c=new Float32Array(a.count*3),h=new Ne(9412686),f=new Ne(11773797),u=new Ne(6586431),p=new Ne(11048044),m=new Ne;for(let de=0;de<=s;de+=1)for(let ce=0;ce<=r;ce+=1){const ye=de*(r+1)+ce,Fe=ce/r*2-1,Te=(Fe*.35+Fe*Fe*Fe*.65)*330,Ze=1-de/s,Ve=40-(Ze*.42+Ze*Ze*.58)*460,Qe=Xt(Te,Ve);a.setXYZ(ye,Te,Qe,Ve),l.setXY(ye,Te*.061+Math.sin(Ve*.05)*.3,Ve*.061+Math.sin(Te*.043)*.3);const Y=Math.sin(Te*.052+Math.sin(Ve*.031)*2)*Math.cos(Ve*.047-Te*.02)*.5+.5;m.copy(h).lerp(f,Y*.55).lerp(u,rt(.45,.95,Math.sin(Te*.021-Ve*.017)*.5+.5)*.75),m.lerp(p,1-rt(.98,1.16,js(Te,Ve))),c.set([m.r,m.g,m.b],ye*3)}o.setAttribute("color",new Bt(c,3)),o.computeVertexNormals();const _=Tt(n,17,24,512,[.72,.76,.64],[1,1,.9],.9),v=et(_,16777215,.98,.25);v.vertexColors=!0;const d={value:0};v.onBeforeCompile=de=>{de.uniforms.uWind=t,de.uniforms.uClouding=d,de.vertexShader=`varying vec2 vLand;
${de.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  vLand = position.xz;`),de.fragmentShader=`varying vec2 vLand;
uniform float uWind;
uniform float uClouding;
${de.fragmentShader}`.replace("#include <map_fragment>",`#include <map_fragment>
  diffuseColor.rgb *= mix(0.78, 1.14, smoothstep(0.76, 0.98, texture2D(map, vLand * 0.0073).g));
  float over = texture2D(map, vLand * vec2(0.0011, 0.0017) + vec2(uWind * 0.0011, uWind * 0.0004)).g;
  diffuseColor.rgb *= 1.0 - uClouding * smoothstep(0.86, 0.94, over);`)};const g=new je(o,v);g.receiveShadow=!0,e.add(g);const y=new Ot,M=[],w=[],T=[];for(let de=0;de<6;de+=1){const ce=de*1.05,ye=.1+de%3*.07,Fe=Math.cos(ce)*.09,Te=Math.sin(ce)*.09,Ze=.34+de%4*.09,Ve=[Fe-Math.sin(ce)*.028,0,Te+Math.cos(ce)*.028],Qe=[Fe+Math.sin(ce)*.028,0,Te-Math.cos(ce)*.028],Y=[Fe+Math.cos(ce)*ye,Ze,Te+Math.sin(ce)*ye];M.push(...Ve,...Qe,...Y,...Qe,...Ve,...Y);for(let vt=0;vt<2;vt+=1)w.push(.55,.55,.55,.55,.55,.55,1.2,1.2,1.05),T.push(0,0,1,0,.5,1)}y.setAttribute("position",new at(M,3)),y.setAttribute("color",new at(w,3)),y.setAttribute("uv",new at(T,2)),y.setAttribute("normal",new at(Array.from({length:M.length},(de,ce)=>ce%3===1?1:0),3));const x=et(_,16777215,.95);x.vertexColors=!0,x.onBeforeCompile=de=>{de.uniforms.uWind=t,de.vertexShader=`uniform float uWind;
${de.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin(uWind * 1.6 + instanceMatrix[3][0] * 0.4 + instanceMatrix[3][2] * 0.3) * 0.2 * position.y;`)};const S=8500,P=new _r(y,x,S),b=new yt,N=new di,U=new D,C=new D;for(let de=0;de<S;de+=1){const ce=-4.4-Math.pow(i(),1.4)*62;let ye=(i()*2-1)*(8-ce*.62);ce>-7.2&&ye>1.7&&ye<7.4&&(ye-=7),N.setFromAxisAngle(tn.DEFAULT_UP,i()*6.3);const Fe=.34+i()*.5+Math.min(.7,-ce*.012);b.compose(U.set(ye,Xt(ye,ce)-.03,ce),N,C.set(Fe,Fe*(.7+i()*.6),Fe)),P.setMatrixAt(de,b);const Te=i();m.copy(h).lerp(Te>.5?f:u,i()).multiplyScalar(1.05),Te<.05&&m.setHex(Te<.025?13618586:14466124),P.setColorAt(de,m)}P.receiveShadow=!0,e.add(P);const R=Tt(n,23,10,256,[.8,.86,.9],[1,1,1],.8),X=new ki({color:5209235,roughness:.2,metalness:.35,bumpMap:R.bump,bumpScale:3.2,map:R.map,envMapIntensity:2.6});R.bump.repeat.set(9,14),R.map.repeat.set(9,14);const j=new je(new Ea(1,72).rotateX(-Math.PI/2),X);j.scale.set(It.rx*1.35,1,It.rz*1.35),j.position.set(It.x,It.y,It.z),j.receiveShadow=!0,e.add(j);const I={uTop:{value:new Ne},uLow:{value:new Ne},uGlow:{value:new Ne},uSun:{value:new D(0,1,0)},uGloom:{value:0},uStars:{value:0},uTime:{value:0}},B=new je(new ot(760,40,24),new mn({uniforms:I,vertexShader:vP,fragmentShader:xP,side:In,depthWrite:!1}));B.renderOrder=-2,e.add(B);const z=new Pm(16777215,.0016);e.fog=z;const G=new c0(16777215,3);G.castShadow=!0;const Z=n.quality==="high"?2048:1024;G.shadow.mapSize.set(Z,Z),G.shadow.camera.left=-9,G.shadow.camera.right=9,G.shadow.camera.top=9,G.shadow.camera.bottom=-9,G.shadow.camera.near=1,G.shadow.camera.far=60,G.shadow.bias=-6e-4,G.shadow.normalBias=.03,G.shadow.radius=3,G.target.position.set(0,1,-1),e.add(G,G.target);const K=new Jy(16777215,10850156,1);e.add(K);const se=new sa(new Qs({map:Zr(n,2.4),blending:Ci,depthWrite:!1,fog:!1,transparent:!0}));se.scale.setScalar(190),e.add(se);const F=new Lm,ne=new ot(20,24,12),ve=new Bt(new Float32Array(ne.attributes.position.count*3),3);ne.setAttribute("color",ve),F.add(new je(ne,new li({side:In,vertexColors:!0})));const he=new je(new ot(2.2,12,8),new li);F.add(he);const ge=new jl(n.renderer);let Se=null,nt=-1;const Ie=()=>{const de=ne.attributes.position;for(let ye=0;ye<de.count;ye+=1){const Fe=de.getY(ye)/20;Fe<0?m.setHex(5525551).lerp(I.uLow.value,jt(1+Fe*3)*.5):m.copy(I.uLow.value).lerp(I.uTop.value,rt(0,.6,Fe)),ve.setXYZ(ye,m.r,m.g,m.b)}ve.needsUpdate=!0,he.position.copy(I.uSun.value).multiplyScalar(16),he.material.color.copy(I.uGlow.value).multiplyScalar(6);const ce=ge.fromScene(F,.03);e.environment=ce.texture,Se==null||Se.dispose(),Se=ce};e.environmentIntensity=.42;const tt=new Ne,Ye=new Ne;G.shadow.autoUpdate=!1,G.shadow.needsUpdate=!0;let le=0;const we={sunDirection:I.uSun.value,evening:0,cloud:new Ne(1,1,1),lamps:0,low:I.uLow.value,sunlight:new Ne,update(de,ce,ye){let Fe=0;for(;Fe<uu.length-2&&ce>uu[Fe+1].t;)Fe+=1;const Te=uu[Fe],Ze=uu[Fe+1],Ve=jt((ce-Te.t)/(Ze.t-Te.t));I.uTop.value.copy(tt.setHex(Te.top)).lerp(Ye.setHex(Ze.top),Ve),I.uLow.value.copy(tt.setHex(Te.low)).lerp(Ye.setHex(Ze.low),Ve);const{gloom:Qe}=ye;I.uTop.value.lerp(tt.setHex(7307150),Qe*.75),I.uLow.value.lerp(tt.setHex(10990520),Qe*.75),I.uGloom.value=Qe,I.uStars.value=rt(.9,1,ce),I.uTime.value+=de,G.color.copy(tt.setHex(Te.sun)).lerp(Ye.setHex(Ze.sun),Ve),I.uGlow.value.copy(G.color),G.intensity=qe(Te.power,Ze.power,Ve)*(1-Qe*.8),we.sunlight.copy(G.color).multiplyScalar(G.intensity),d.value=.3*(1-Qe)*(1-rt(.76,.96,ce)),P.count=n.quality==="low"?2400:n.quality==="medium"?5600:S,le+=1,le%2===0&&(G.shadow.needsUpdate=!0),K.intensity=qe(Te.fill,Ze.fill,Ve)*(1-Qe*.12),z.density=qe(.0016,.0034,Math.max(ye.mist*.85,Qe*.6)),K.color.copy(I.uLow.value).lerp(I.uTop.value,.35).lerp(tt.setRGB(1,1,1),.35),z.color.copy(I.uLow.value).lerp(I.uTop.value,.12);const Y=ce<.42?qe(24,50,rt(0,.42,ce)):qe(50,2.6,rt(.42,1.02,ce)),vt=qe(-88,-11,rt(.25,1,ce))*(Math.PI/180),it=Y*(Math.PI/180);I.uSun.value.set(Math.sin(vt)*Math.cos(it),Math.sin(it),-Math.cos(vt)*Math.cos(it)),G.position.copy(G.target.position).addScaledVector(I.uSun.value,30),se.position.copy(I.uSun.value).multiplyScalar(700),se.material.color.copy(G.color).multiplyScalar(qe(.1,.5,rt(.7,.95,ce))*(1-Qe)),we.evening=rt(.76,.96,ce),we.lamps=Math.max(we.evening,Qe*.5),we.cloud.copy(G.color).lerp(tt.setRGB(1,1,1),.45*(1-we.evening)).multiplyScalar(qe(1.02,.8,we.evening)*(1-Qe*.36)),R.bump.offset.x+=de*(.012+ye.rain*.05),R.bump.offset.y+=de*.02,Math.abs(ce-nt)>.03&&(nt=ce,Ie())}};return gP(n,e,t),we.update(0,0,{mist:1,gloom:0,rain:0}),we}const yP={deer:n=>n.trees>=3,birds:n=>n.trees>=6,swans:n=>n.clouds>=3,eagle:n=>n.mountains>=1,boat:n=>n.cabins>=1,butterflies:n=>n.blooms>=1},MP=1.05;function SP(n){const r=[xt(new xn(.17,.5,6,14).rotateX(Math.PI/2).scale(.9,1.1,1),10512958,0,.84,0),xt(new ot(.16,12,10).scale(.9,1.15,1),10512958,0,.88,-.26),xt(new ot(.07,10,8).scale(1,1.4,.6),15127736,0,.92,-.42),xt(new xn(.12,.4,4,10).rotateX(Math.PI/2),15127736,0,.74,.02)];for(const o of[-.09,.09])for(const a of[-.29,.27])r.push(xt(new ht(.045,.022,.78,8),o<0?10512958:9329718,o,.4,a),xt(new ht(.026,.03,.06,8),6176040,o,.03,a));const s=[xt(new xn(.075,.4,5,12).rotateX(.6),10512958,0,.18,.13),xt(new xn(.058,.13,5,12).rotateX(1.35),10512958,0,.42,.34),xt(new ot(.036,8,6),6176040,0,.4,.46)];for(const o of[-1,1])s.push(xt(new ot(.05,8,6).scale(.4,1.5,.7).rotateZ(-o*1),10512958,o*.095,.5,.24)),n&&(s.push(xt(new ht(.008,.016,.34,6).rotateZ(-o*.45).rotateX(-.25),13482131,o*.11,.64,.2)),s.push(xt(new ht(.006,.011,.2,6).rotateZ(-o*.2).rotateX(.6),13482131,o*.13,.72,.26)),s.push(xt(new ht(.005,.01,.2,6).rotateZ(o*.35),13482131,o*.15,.86,.16)));return{body:ln(r),neck:ln(s).scale(1.16,.8,1.02)}}function wP(){const e=new ky([new D(0,.2,.42),new D(0,.42,.62),new D(0,.72,.5),new D(0,.92,.56),new D(0,.92,.72)]),t=[xt(new ot(.3,18,12).scale(.85,.72,1.75),16316144,0,.16,0),xt(new zm(e,18,.055,9),16316144),xt(new ot(.075,10,8).scale(.85,.9,1.2),16316144,0,.93,.73),xt(new qr(.035,.15,8).rotateX(Math.PI/2+.25),14710826,0,.9,.86),xt(new qr(.15,.4,10).rotateX(-2),16316144,0,.3,-.52)];for(const i of[-1,1])t.push(xt(new ot(.2,12,8).scale(.4,.8,2.1).rotateX(-.16),15330286,i*.2,.3,-.08));return ln(t)}function EP(n){const e=[[0,.34],[.7,.44],[1.5,.3],[2.1,.22],[2.25,.02],[2.05,-.02],[2.12,-.16],[1.85,-.14],[1.85,-.3],[1.5,-.26],[.8,-.42],[0,-.34]],t=new Ta(e.map(([i,r])=>new xe(i*n,r)));return new sc(t,{depth:.03,bevelEnabled:!1}).rotateX(Math.PI/2)}function TP(n,e){const t=Xt(n,e)+1.3;for(let i=1;i<24;i+=1){const r=i/24,s=qe(-2.6,e,r);if(s<-5&&e-s<-2&&qe(1.62,t,r)<Xt(n*r,s)+.6)return!1}return!0}class AP{constructor(e,t){this.kit=e,this.group=new Rt,this.deer=[],this.swans=[],this.boat=new Rt,this.oars=[],this.eagle=new Rt,this.wings=[],this.flutter=[],this.home=new D(5,0,-40),this.came=new D,this.toward=new D,this.flower=new D(-.35,.95,-3.98),this.gaze=0,this.clock=0,this.pinned=[];const i=(v,d,g,y,M,w,T)=>({id:v,name:d,brings:g,comes:y,met:M,at:new D,radius:w,tall:T,here:!1,seen:!1,age:0});this.all=[i("deer","the deer","Deer come for three trees","There are deer by your trees. Come to the window and look a while.","They stood still for you. I have put them in the picture.",2.4,2.6),i("birds","the birds","Birds come for a wood of six trees","Hear that? The birds have found your trees.","A few little flicks of the brush, and there they fly.",9,5),i("swans","the swans","Swans come for three clouds","Swans, down on the lake. They followed your clouds in.","Now that lake has somebody to carry.",4.5,2.4),i("eagle","the eagle","An eagle comes for a mountain","Look up. That mountain of yours has an eagle already.","She has the best view of any of us.",4,4.6),i("boat","the neighbour in the boat","A neighbour comes for a cabin","Your cabin has a neighbour. They are out in the boat.","I gave them a wave from you.",4,3.4),i("butterflies","the butterflies","Butterflies come for an open flower","Butterflies on your flowers. Go gently.","Light as anything. They are in the picture now.",.3,0)],t.add(this.group);const r=new li({map:Zr(e,1.1),color:1054732,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40}),s=(v,d,g,y)=>{const M=new je(new pn(d,g).rotateX(-Math.PI/2),r);M.position.y=y,v.add(M)},o=et(Tt(e,150,30,128,[.72,.7,.66],[1,1,1],1.2),16777215,.9,1.5);o.vertexColors=!0;const a=(v,d,g=0,y=0,M=0)=>{const w=new je(v,o);return w.position.set(g,y,M),d.add(w),w};[{antlers:!0,size:1.85,dx:0,dz:0},{antlers:!1,size:1.55,dx:-3.1,dz:1.2},{antlers:!1,size:1.05,dx:-1.6,dz:2.6}].forEach((v,d)=>{const{body:g,neck:y}=SP(v.antlers),M=new Rt;a(g,M);const w=a(y,M,0,.96,.26);s(M,1.1,1.8,.05),M.scale.setScalar(v.size),this.group.add(M),this.deer.push({group:M,neck:w,phase:d*2.1,dx:v.dx,dz:v.dz})});const l=wP();for(let v=0;v<3;v+=1){const d=new Rt;a(l,d),s(d,1.3,2.2,.04),d.scale.setScalar([2.3,2,1.7][v]),this.group.add(d),this.swans.push(d)}const c=new ot(1,22,10,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(.55,.42,1.5),h=et(Bi(e,151,5,1.05),16777215,.75,1.5);h.vertexColors=!0,h.side=dn,this.boat.add(new je(ln([xt(c,11030586,0,.36,0),xt(new co(1,.045,6,40).rotateX(Math.PI/2).scale(.55,1,1.5),15127204,0,.37,0),xt(new fi(.95,.05,.28),14071428,0,.27,-.1),xt(new fi(.72,.05,.24),14071428,0,.27,.85)]),h)),a(ln([xt(new xn(.17,.34,6,12),13059119,0,.66,-.12),xt(new ot(.125,14,12),14723716,0,1.08,-.1),xt(new ht(.24,.24,.025,18),14729328,0,1.17,-.1),xt(new ht(.11,.13,.11,14),14729328,0,1.23,-.1),xt(new xn(.07,.3,4,8).rotateX(Math.PI/2),4150128,-.1,.38,.12),xt(new xn(.07,.3,4,8).rotateX(Math.PI/2),4150128,.1,.38,.12)]),this.boat);for(const v of[-1,1]){const d=new je(ln([xt(new ht(.02,.02,1.5,8).rotateZ(Math.PI/2),15522222,v*.75,0,0),xt(new fi(.34,.02,.13),15522222,v*1.6,0,0)]),h);d.position.set(v*.18,.62,.12),this.boat.add(d),this.oars.push(d)}s(this.boat,1.9,3.8,.05),this.boat.scale.setScalar(1.75),this.group.add(this.boat);const f=et(Tt(e,152,26,128,[.55,.5,.46],[1,.95,.9],1.4),8016440,.85,1.5);for(const v of[-1,1]){const d=new je(EP(v),f);this.eagle.add(d),this.wings.push(d)}a(ln([xt(new xn(.17,.75,6,12).rotateX(Math.PI/2),6176556),xt(new ot(.15,12,10),16052196,0,.03,.58),xt(new qr(.06,.18,8).rotateX(Math.PI/2+.3),15249456,0,0,.76),xt(new qr(.3,.55,10).scale(1,1,.18).rotateX(Math.PI/2),16052196,0,0,-.68)]),this.eagle),this.eagle.scale.setScalar(2.1),this.group.add(this.eagle),[15765806,16048762,8166880].forEach(v=>{const d=new Rt,g=et(Tt(e,153,8,64,[.7,.7,.7],[1,1,1]),v,.7,.5);g.side=dn;const y=[-1,1].map(M=>{const w=new Ta([[0,.02],[.03,.045],[.052,.036],[.044,.004],[.036,-.026],[.014,-.034],[0,-.012]].map(([x,S])=>new xe(x*M,S))),T=new je(new Om(w).rotateX(-Math.PI/2),g);return d.add(T),T});d.scale.setScalar(.85),this.group.add(d),this.flutter.push({group:d,wings:y})}),this.glint=new sa(new Qs({map:Zr(e,2.6),color:16768918,transparent:!0,opacity:0,blending:Ci,depthWrite:!1,fog:!1})),this.glint.renderOrder=7,this.group.add(this.glint),this.page=e.canvas2d(384,528),this.pageTexture=Sr(this.page,!0,!1);const u=Tt(e,154,40,128,[.8,.8,.8],[1,1,1]),p=new je(new pn(.56,.77),new ki({map:this.pageTexture,bumpMap:u.bump,bumpScale:.6,roughness:.92}));p.position.set(2.34,1.62,-3.395),p.receiveShadow=!0,t.add(p);const m=et(Bi(e,155,0,1),12159580,.6,1.5),_=new kr;for(const v of[-1,1])_.add(m,st(.62,.035,.03,"x",1.5),2.34,1.62+v*.39,-3.39).add(m,st(.035,.75,.03,"y",1.5),2.34+v*.29,1.62,-3.39);_.add(m,st(.6,.78,.02,"y",1),2.34,1.62,-3.42),_.into(t),this.clear()}clear(){for(const e of this.all)e.here=!1,e.seen=!1,e.age=0;this.gaze=0,this.pinned=[],this.drawBoard(),this.show()}get met(){return this.all.filter(e=>e.seen).length}get waiting(){return this.all.find(e=>e.here&&!e.seen&&e.age>3)??null}invite(e,t,i){if(i&&this.flower.copy(i),this.all.some(s=>s.here&&s.age<6))return null;const r=this.all.find(s=>!s.here&&yP[s.id](e));return r?(r.here=!0,r.age=0,r.id==="deer"&&this.findHome(t),r):null}findHome(e){let t=1/0;this.home.set(4,0,-23);for(const i of e){const r=Math.hypot(i.x,i.z+3);for(let s=18;s<=25;s+=1){const o=i.x/r*s+2.2,a=-3+(i.z+3)/r*s;if(!TP(o,a)||e.some(c=>Math.hypot(c.x-o+1.2,c.z-a-1)<3.4))continue;const l=Math.abs(s-21)+Math.min(20,Math.abs(r-s))*.15+Math.abs(o)*.6;l<t&&(t=l,this.home.set(o,0,a))}}this.came.set(this.home.x+8,0,this.home.z-7)}everyone(e){this.findHome(e);for(const t of this.all)t.here=!0,t.seen=!0,t.age=60}show(){const e=t=>this.all.some(i=>i.id===t&&i.here);for(const t of this.deer)t.group.visible=e("deer");for(const t of this.swans)t.visible=e("swans");this.boat.visible=e("boat"),this.eagle.visible=e("eagle");for(const t of this.flutter)t.group.visible=e("butterflies")}look(e,t,i,r,s){let o=null,a=1;if(s)for(const c of this.all){if(!c.here||c.age<1)continue;this.toward.copy(c.at).sub(t);const h=this.toward.length();if(!this.inSight(t,c.at))continue;const f=i.angleTo(this.toward)/(Math.atan(c.radius/h)+qe(.045,.03,r));f<a&&(a=f,o=c)}if(!o)return this.gaze=Math.max(0,this.gaze-e*1.5),null;if(o.seen)return this.gaze=0,{who:o,k:0};this.gaze=Math.min(1,this.gaze+e/MP);const l=this.gaze;return l>=1&&(this.gaze=0),{who:o,k:l}}inSight(e,t){if(e.z<-3.62)return!0;const i=(-3.62-e.z)/Math.min(-.01,t.z-e.z),r=e.x+(t.x-e.x)*i,s=e.y+(t.y-e.y)*i;return[fr,Zo].some(o=>r>o.x0&&r<o.x1&&s>o.y0&&s<o.y1)}pin(e){e.seen=!0,this.pinned.push({id:e.id,age:0}),this.drawBoard()}drawBoard(){const e=hn(this.page),t=gn(31);e.fillStyle="#b98d5e",e.fillRect(0,0,this.page.width,this.page.height);for(let i=0;i<2600;i+=1)e.fillStyle=t()>.5?"rgba(92,58,30,.28)":"rgba(236,200,148,.26)",e.fillRect(t()*384,t()*528,1+t()*3,1+t()*3);wh.forEach((i,r)=>{const s=100+r%2*184,o=94+Math.floor(r/2)*170,a=this.pinned.some(l=>l.id===i);e.save(),e.translate(s,o),e.rotate((t()-.5)*.14),a?(e.fillStyle="rgba(40,24,12,.35)",e.fillRect(-76,-66,160,142),e.fillStyle="#f6eedb",e.fillRect(-80,-72,160,142),mM(e,i,i==="deer"?12:0,i==="deer"?50:i==="boat"||i==="swans"?36:8,i==="deer"?84:i==="swans"?76:66,"pencil"),e.fillStyle="#b3213c",e.beginPath(),e.arc(0,-62,7,0,Math.PI*2),e.fill()):(e.strokeStyle="rgba(74,44,22,.55)",e.lineWidth=2.5,e.setLineDash([9,8]),e.strokeRect(-78,-70,156,138)),e.restore()}),this.pageTexture.needsUpdate=!0}update(e,t,i){this.clock+=e;const r=this.clock;this.show();let s=null;for(const a of this.all){if(!a.here)continue;a.age+=e,a.seen||(s??(s=a));const l=a.age;if(a.id==="deer"){const c=rt(0,9,l);for(const u of this.deer){const p=rt(u.phase*.5,9+u.phase*.5,l),m=qe(this.came.x,this.home.x,p)+u.dx,_=qe(this.came.z,this.home.z,p)+u.dz,v=p>.01&&p<.98;u.group.position.set(m,Xt(m,_)+(v&&!this.kit.reducedMotion?Math.abs(Math.sin(l*5+u.phase))*.06:0),_),u.group.rotation.y=v?Math.atan2(this.home.x-this.came.x,this.home.z-this.came.z):sn(u.group.rotation.y,1+Math.sin(u.phase*2)*.9+Math.sin(r*.06+u.phase)*.4,1,e);const d=v?0:rt(-.1,.5,Math.sin(r*.32+u.phase));u.neck.rotation.x=sn(u.neck.rotation.x,d*1.75+Math.sin(r*5+u.phase)*.03*d,2.4,e),u.neck.rotation.y=Math.sin(r*.5+u.phase)*.5*(1-d)}const h=qe(this.came.x,this.home.x,c)-1.2,f=qe(this.came.z,this.home.z,c)+1;a.at.set(h,Xt(h,f)+1.6,f)}else if(a.id==="swans"){const c=Math.pow(1-jt(l/7),2);this.swans.forEach((h,f)=>{const u=r*.028-f*.42+1.4;h.position.set(It.x+6+Math.cos(u)*13+f*.7,It.y+.02+c*17,It.z+5+Math.sin(u)*8-c*30),h.rotation.set(-c*.3,Math.atan2(-Math.sin(u)*13,Math.cos(u)*8),0)}),a.at.copy(this.swans[1].position).setY(this.swans[1].position.y+.8)}else if(a.id==="boat"){const c=2.6-r*.022;this.boat.position.set(It.x+Math.cos(c)*24,It.y+.02+Math.sin(r*1.1)*.04,It.z+Math.sin(c)*12.5),this.boat.rotation.y=Math.atan2(Math.sin(c)*24,-Math.cos(c)*12.5),this.boat.scale.setScalar(1.75*rt(0,1.6,l)),this.oars.forEach((h,f)=>{const u=f?1:-1,p=r*1.7;h.rotation.set(0,u*Math.cos(p)*.45,u*(-.36+Math.sin(p)*.13))}),a.at.copy(this.boat.position).setY(this.boat.position.y+1.2)}else if(a.id==="eagle"){const c=r*.13,h=Math.pow(1-jt(l/6),2)*60;this.eagle.position.set(6+Math.cos(c)*30,12+Math.sin(r*.21)*3+h*.4,-112+Math.sin(c)*22-h),this.eagle.rotation.set(.3,Math.atan2(-Math.sin(c)*30,Math.cos(c)*22),.42,"YXZ");const f=Math.max(0,Math.sin(r*.45))*Math.sin(r*5.5)*.35+.1;this.wings[0].rotation.z=-f,this.wings[1].rotation.z=f,a.at.copy(this.eagle.position)}else a.id==="birds"?a.at.copy(i):(this.flutter.forEach((c,h)=>{const f=r*(.7+h*.13)+h*2.1;c.group.position.set(this.flower.x+Math.cos(f)*(.13+h*.05)+Math.sin(f*2.3)*.04,this.flower.y+.2+Math.sin(f*1.9+h)*.09,this.flower.z+Math.sin(f)*.12),c.group.rotation.set(.35,-f,0);const u=.35+Math.sin(r*17+h*2)*.75;c.wings[0].rotation.z=-u,c.wings[1].rotation.z=u}),a.at.copy(this.flower).setY(this.flower.y+.16))}const o=s&&s.age>1.5?.5+(this.kit.reducedMotion?0:Math.sin(r*2.4)*.22):0;if(this.glint.material.opacity=sn(this.glint.material.opacity,o,3,e),this.glint.visible=this.glint.material.opacity>.01,s){const a=s.at.distanceTo(t);this.glint.position.copy(s.at),this.glint.scale.setScalar(Math.max(.2,a*.075))}}}function bP(n,e){return e.mist=Math.max(1-rt(.03,.15,n),.4*rt(.58,.62,n)*(1-rt(.64,.72,n))),e.gloom=rt(.41,.475,n)*(1-rt(.575,.64,n)),e.rain=rt(.455,.49,n)*(1-rt(.57,.605,n)),e.bow=rt(.59,.635,n)*(1-rt(.71,.78,n)),e.dusk=rt(.83,.95,n),e}const CP=()=>({mist:0,gloom:0,rain:0,bow:0,dusk:0});function RP(n){const e=Math.floor((480+Math.min(1,Math.max(0,n))*690)/10)*10,t=e%60;return`${Math.floor(e/60)}:${t<10?"0":""}${t}`}const PP=`
attribute float aEnd;
attribute float aSpeed;
uniform float uTime;
varying float vEnd;
void main() {
  vec3 p = position;
  p.y = mod(position.y - uTime * aSpeed, 17.0) - 9.0 + aEnd * 0.55;
  p.x += aEnd * 0.05;
  vEnd = aEnd;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,LP=`
uniform float uAmount;
varying float vEnd;
void main() {
  gl_FragColor = vec4(0.82, 0.89, 0.95, uAmount * mix(0.5, 0.06, vEnd));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,IP=`
varying vec2 vAt;
void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,NP=`
uniform float uAmount;
varying vec2 vAt;
vec3 band(float t) {
  vec3 c = vec3(smoothstep(0.42, 0.95, t) + 0.55 * (1.0 - smoothstep(0.0, 0.18, t)), smoothstep(0.16, 0.5, t) * (1.0 - smoothstep(0.62, 0.95, t)), 1.0 - smoothstep(0.18, 0.5, t));
  return c;
}
void main() {
  float r = length(vAt);
  float t = clamp((r - 116.0) / 13.0, 0.0, 1.0);
  float edge = smoothstep(0.0, 0.25, t) * (1.0 - smoothstep(0.75, 1.0, t));
  float foot = smoothstep(26.0, 74.0, vAt.y);
  gl_FragColor = vec4(band(t) * edge * foot * uAmount * 0.34, 1.0);
}`,DP=`
attribute float aPhase;
uniform float uTime;
uniform float uAmount;
uniform float uScale;
varying float vLight;
void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.35 + aPhase * 7.0) * 0.9;
  p.y += sin(uTime * 0.5 + aPhase * 11.0) * 0.35;
  p.z += cos(uTime * 0.3 + aPhase * 5.0) * 0.7;
  vLight = uAmount * pow(0.5 + 0.5 * sin(uTime * 1.1 + aPhase * 40.0), 3.0);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(uScale * 0.13 / max(0.2, -mv.z), 1.5, uScale * 0.03);
  gl_Position = projectionMatrix * mv;
}`,UP=`
varying float vLight;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vec3(1.0, 0.86, 0.32) * a * a * vLight * 2.2, 1.0);
}`;function FP(n,e){const t=gn(404),i={value:0},r=n.quality==="low"?420:1500,s=new Float32Array(r*6),o=new Float32Array(r*2),a=new Float32Array(r*2);for(let P=0;P<r;P+=1){const b=-4.65-Math.pow(t(),1.6)*30,N=(t()*2-1)*(10-b*.5),U=t()*17;s.set([N,U,b,N,U,b],P*6),o[P*2+1]=1,a.fill(9+t()*4,P*2,P*2+2)}const l=new Ot;l.setAttribute("position",new Bt(s,3)),l.setAttribute("aEnd",new Bt(o,1)),l.setAttribute("aSpeed",new Bt(a,1));const c={value:0},h=new oE(l,new mn({uniforms:{uTime:i,uAmount:c},vertexShader:PP,fragmentShader:LP,transparent:!0,depthWrite:!1}));h.frustumCulled=!1,h.renderOrder=5,e.add(h);const f=14,u=new li({map:hM(n),transparent:!0,opacity:0,depthWrite:!1,fog:!1}),p=new _r(new pn(1,1),u,f),m=Array.from({length:f},(P,b)=>({x:(t()-.5)*120-8,z:-34-b/f*120,w:46+t()*40,h:6+t()*6,phase:t()*6})),_=new yt;p.frustumCulled=!1,p.renderOrder=2,e.add(p);const v={value:0},d=new je(new qh(115,130,120,1,0,Math.PI),new mn({uniforms:{uAmount:v},vertexShader:IP,fragmentShader:NP,transparent:!0,depthWrite:!1,blending:Ci,side:dn}));d.position.set(-14,-26,-318),d.renderOrder=1,e.add(d);const g=n.quality==="low"?40:110,y=new Float32Array(g*3),M=new Float32Array(g);for(let P=0;P<g;P+=1){const b=P%9===0,N=b?-4.8-t()*2:-6.5-Math.pow(t(),1.4)*26,U=b?2.6+t()*4:(t()*2-1)*(5-N*.5);y.set([U,b?.7+t()*1.2:Xt(U,N)+.5+t()*1.8,N],P*3),M[P]=t()}const w=new Ot;w.setAttribute("position",new Bt(y,3)),w.setAttribute("aPhase",new Bt(M,1));const T={value:0},x={value:720},S=new Uy(w,new mn({uniforms:{uTime:i,uAmount:T,uScale:x},vertexShader:DP,fragmentShader:UP,transparent:!0,depthWrite:!1,blending:Ci}));return S.frustumCulled=!1,S.renderOrder=6,e.add(S),{update(P,b,N,U){i.value+=P,c.value=b.rain,h.visible=b.rain>.01,u.opacity=Math.max(b.mist,b.rain*.45)*.62,u.color.copy(N).multiplyScalar(.96),p.visible=u.opacity>.01,p.visible&&(m.forEach((C,R)=>{_.makeScale(C.w,C.h,1),_.setPosition(C.x+Math.sin(i.value*.05+C.phase)*7,Xt(C.x,C.z)+C.h*.3+(1-b.mist)*3,C.z),p.setMatrixAt(R,_)}),p.instanceMatrix.needsUpdate=!0),v.value=b.bow,d.visible=b.bow>.01,T.value=b.dusk,x.value=U,S.visible=b.dusk>.01}}}const OP=384,xd=7.5,k1=.8,zP=5,B1=.8,kP=14,ja=["tree","cloud","mountain","cabin"],G1={tree:"Tree brush",cloud:"Cloud brush",mountain:"Mountain knife",cabin:"Cabin brush"},BP={tree:10,cloud:10,mountain:30,cabin:40},H1={tree:.3,cloud:.26,mountain:0,cabin:0},ss=new Ne(1,.82,.5),V1=new Ne(1,.45,.1),W1=new Ne(1,.86,.62),X1=new Ne(.62,.74,.84),_d=10405586,yd={name:"White",color:new Ne(16052194)},GP={deer:1.6,swans:.8,boat:1.2,birds:0,eagle:0,butterflies:0},Si=n=>new Ne(n);function HP(){const n=gn(300),e=[{kind:"mountain",u:.36,v:.86,color:Si(6123404),seed:1},{kind:"cloud",u:.75,v:.82,color:Si(16184040),seed:5},{kind:"mountain",u:.66,v:.76,color:Si(7174802),seed:2},{kind:"cloud",u:.16,v:.74,color:Si(15786200),seed:9}],t=[3493932,4876852,2901048,13205551];for(let i=0;i<34;i+=1)e.push({kind:"tree",u:n()<.5?n()*.34:.68+n()*.32,v:qe(.5,.1,i/34*.8+n()*.2),color:Si(t[Math.floor(n()*4)]),seed:20+i});return e.splice(22,0,{kind:"cabin",u:.62,v:.3,color:Si(9067064),seed:77}),e}function VP(n){return n.cabins&&n.trees>=4?"Little Cabin in the Wood":n.mountains&&n.trees?n.leafy*2>n.trees?"Autumn Below the Mountain":"Trees Below the Mountain":n.trees>=12?n.leafy*2>n.trees?"The Autumn Wood":"The Happy Little Wood":n.mountains?"The Quiet Mountain":n.clouds>n.trees?"A Great Deal of Sky":n.cabins?"Somebody Is Home":n.trees>1?"A Few Good Friends":"The First Tree"}function WP(n){const e=new Lm,t=new wi(60,16/9,.05,900);e.add(t),n.renderer.toneMappingExposure=1.05;const i=new mP(n);e.add(i.group);const r=_P(n,e,i.wind),s=FP(n,e),o=CP(),a=LR(n,e),l=new JR(n),c=n.canvas2d(Ir/2,Nr/2),h=Sr(c,!0,!1),f=yR(n,e,l.texture,h),u=bR(n,e),p=MR(n,e),m=SR(n,e),_=new oP(n,t,f.walls),v=new AP(n,e),d=new cP(n.quality==="low"?320:900);e.add(d.points);const g=oR(n),y=new nP(n,f);y.repaint(jR(n),tP(n),i);const M=Tt(n,201,12,64,[.7,.66,.6],[1,1,1]),w=et(M,11037744,.45),T=et(M,6111272,.95,4),x=lu.map((W,ae)=>{const Ue=new Rt,mt=new je(new ot(.034,14,10).scale(1,1.25,1),w),E=new je(ir(new ot(.038,14,8,0,Math.PI*2,0,1.5),.02,ae),T);E.position.y=.008;for(const V of[mt,E])V.castShadow=!0,Ue.add(V);return Ue.position.copy(W).setY(W.y+.04),Ue.rotation.set(1.1,ae*1.9,.3),e.add(Ue),{group:Ue,away:0,drop:1,onDeck:W.z<-4}}),S=new je(new ot(.02,12,8).scale(.8,1.3,.5),et(M,15257496,.6));S.visible=!1,e.add(S);const P=new je(new qh(.84,1,40),new li({color:2758924,transparent:!0,opacity:.85,depthWrite:!1}));f.picture.add(P);const b=new sa(new Qs({map:Zr(n,1.3),color:16769696,transparent:!0,opacity:.34,blending:Ci,depthWrite:!1,fog:!1}));e.add(b);const N=[...f.pigments.map((W,ae)=>({id:"pigment",index:ae,at:W,radius:.075,reach:2.5})),{id:"jar",index:0,at:f.jar,radius:.11,reach:2.5},...f.wells.map((W,ae)=>({id:"well",index:ae,at:W,radius:.07,reach:2.5})),...f.brushes.map((W,ae)=>({id:"brush",index:ae,at:W,radius:.1,reach:2.6})),...a.beds.map((W,ae)=>({id:"bed",index:ae,at:W.at,radius:.2,reach:1.95})),{id:"board",index:0,at:new D(2.34,1.62,-3.39),radius:.34,reach:2.6},{id:"squirrel",index:0,at:m.at,radius:.24,reach:2.4},{id:"bob",index:0,at:p.head.clone().setY(1.4),radius:.4,reach:3.2},{id:"fire",index:0,at:od,radius:.42,reach:2.7},{id:"hook",index:0,at:mr,radius:.42,reach:3},...lu.map((W,ae)=>({id:"acorn",index:ae,at:W.clone().setY(W.y+.05),radius:.16,reach:2.6}))],U=new cR;let C=L1(),R=[];const X=new Set;let j=!1,I=!1,B=0,z=0,G=0,Z=0,K=0;const se=new NR;let F=0,ne=0,ve=yd,he=[],ge=0,Se=[],nt=[];const Ie=rs.map(()=>0),tt=rs.map(()=>0);let Ye=0,le=0,we=60,de=0,ce=0,ye={u:-1,v:-1},Fe=1,Te=0,Ze=!1,Ve=0,Qe=0,Y=0,vt=1,it={tree:0,cloud:0,mountain:0,cabin:0};const dt=new D,Pe={position:new D,quaternion:new di},ct=new xe,Oe=W=>{const ae=W.x-_.position.x,Ue=W.z-_.position.z;return .5+.5*(ae*Math.cos(_.yaw)-Ue*Math.sin(_.yaw))/Math.max(.6,Math.hypot(ae,Ue))},Xe=new VR((W,ae)=>{g.play("speak",Oe(Jn)),n.hud.say(`Bob: ${W}`,ae),p.attend(Math.min(5,ae))}),L=W=>{K=W,_.hold(W),f.stood.forEach((ae,Ue)=>{ae.visible=Ue!==W})},A=HP(),ee=()=>{Y=0,Wm(hn(c),c.width,c.height),h.needsUpdate=!0},_e=W=>{if(Y>=Math.min(A.length,Math.floor(W*(A.length+1))))return;const ae=A[Y];Y+=1,Vm(hn(c),i.locate(ae.kind,ae.u,ae.v,ae.color,ae.seed),c.width,c.height),p.tint(ae.color),h.needsUpdate=!0},me=W=>{const ae=i.locate(W.kind,W.u,W.v,W.color,W.seed);return l.add(ae),i.add(ae),ae},be=W=>{W.kind==="tree"?(R.some(ae=>ae!==W&&ae.kind==="tree"&&Math.hypot(ae.u-W.u,(ae.v-W.v)*.7)<.16)&&(C.friends+=1),C.trees+=1,_h(W.color)&&(C.leafy+=1)):W.kind==="cloud"?(C.clouds+=1,W.v<ya(W.u)-.01&&(C.mist+=1)):W.kind==="mountain"?C.mountains+=1:C.cabins+=1},Ce=(W,ae)=>{if(_.dab(),U.load<=0){g.play("dry"),Xe.now(kR,10);return}const Ue=ja[K],mt={kind:Ue,u:W,v:ae,color:U.color.clone(),seed:1+R.length*13+Math.floor(W*97)},E=me(mt);R.push(mt),be(mt),ye={u:W,v:ae},it[Ue]+=1,U.load-=(Ue==="tree"||Ue==="cloud"?1:2)/kP,U.load<.03&&(U.load=0),Z+=BP[Ue],g.play(Ue==="cloud"?"cloud":Ue==="mountain"?"knife":"dab"),g.bloom(jt(Oe(E)),Ue==="mountain"||Ue==="cabin"),Qe=n.reducedMotion?0:1;const V=f.canvas.localToWorld(dt.set((W-.5)*$o,(ae-.5)*$s,.015));d.burst(V.x,V.y-.02,V.z,9,.07,.008,.45,ue(U.color),.9),Ue!=="mountain"?d.burst(E.x,E.y+E.size*.3,E.z,22,E.size*.7,on(-E.z*.006,.12,1.6),1.6,ss,1.4):d.burst(E.x,E.y+E.size*.6,E.z+30,26,E.size*.6,2.4,2.2,ss,1.1),ne<=0&&Xe.painted(Ue)},fe=(W,ae)=>W.device==="touch"?ae?"Use":"Paint":W.device==="gamepad"?ae?"X":"RT":ae?"E":"Click",pe=W=>W.device==="touch"?"Closer":W.device==="gamepad"?"A":"Space",Ee=W=>W.device==="touch"?"":W.device==="gamepad"?"LT":"G",H=W=>{if(W.id==="pigment")return{text:`${U.dirty?"Mix in":"Dip in"} ${d0[W.index].name.toLowerCase()}`,act:!0};if(W.id==="well"){const ae=he[W.index];return{text:ae?`${U.dirty?"Mix in":"Dip in"} petal ${ae.name.toLowerCase()}`:"",act:!0}}if(W.id==="bed"){const ae=a.beds[W.index];return ae.stage==="bare"?C.seeds>0?{text:"Plant a seed",act:!0}:{text:"The squirrel has seeds to trade",act:!1}:ae.stage==="sown"?{text:ve===yd?"Water the seed":`Water it with ${ve.name.toLowerCase()} rinse`,act:!0}:ae.stage==="growing"?{text:"It will open in a little while",act:!1}:{text:"Pick the petals for paint",act:!0}}if(W.id==="board"){const ae=v.waiting??v.all.find(Ue=>!Ue.seen);return{text:ae?ae.here?`Look out for ${ae.name}`:ae.brings:"Everybody came today",act:!1}}return W.id==="jar"?U.dirty?{text:"Wash the brush",act:!0}:{text:"The brush is clean",act:!1}:W.id==="brush"?{text:`Take the ${G1[ja[W.index]].toLowerCase()}`,act:!0}:W.id==="squirrel"?C.carried>0?{text:"Give an acorn",act:!0}:{text:"She would like an acorn",act:!1}:W.id==="bob"?{text:"Say hello",act:!0}:W.id==="fire"?Fe>.85?{text:"The fire is burning well",act:!1}:{text:"Add a log",act:!0}:W.id==="acorn"?{text:"Pick up the acorn",act:!0}:B<k1?{text:"Your picture hangs here at sunset",act:!1}:Ze?{text:"The day is winding down",act:!1}:{text:"Hold to hang it now",act:!0}},ue=W=>W.clone().lerp(new Ne(1,1,1),.18).multiplyScalar(1.3),k=W=>{const ae=x[W];ae.away>0||ae.drop<1||(ae.away=ae.onDeck?Math.max(28,62-C.trees*2):9999,ae.group.visible=!1,d.burst(ae.group.position.x,.12,ae.group.position.z,14,.22,.02,.7,ss,1.2),C.found+=1,C.carried+=1,Z+=5,g.play("gather",Oe(ae.group.position)))},ie=(W,ae)=>{U.dip(W),C.dips+=1,_.dab(),_.paint(U.color),g.play("dip"),d.burst(ae.x,ae.y+.02,ae.z,12,.09,.014,.5,ue(W.color),1),new Set(U.parts).size>1&&!X.has(U.name)&&(X.add(U.name),Ye=1,C.mixed=X.size,Z+=15)},re=W=>{a.water(W,ve.color,ve.name)&&(C.watered+=1,Z+=10,g.play("pour"))},O=W=>{const ae=a.pick(W),Ue=a.beds[W].at,mt=ge%b1;ge+=1,he[mt]=ae,f.fillWell(mt,ae.color);const E=f.wells[mt],V=ue(ae.color);for(let q=0;q<26;q+=1){const J=.6+Math.random()*.35,te=Ue.x+(Math.random()-.5)*.3,Le=Ue.y+Math.random()*.2,Ge=Ue.z+(Math.random()-.5)*.15;d.emit(te,Le,Ge,(E.x-te)/J,(E.y-Le)/J+1.2*J,(E.z-Ge)/J,J,.03,V,1.1,-2.4)}C.petals+=1,Z+=40,g.play("pick"),_.dab()},Q=W=>{if(W.id==="pigment")ie(d0[W.index],W.at);else if(W.id==="well"){const ae=he[W.index];ae&&ie(ae,W.at)}else if(W.id==="bed"){const{stage:ae}=a.beds[W.index];ae==="bare"&&C.seeds>0?(a.sow(W.index),C.seeds-=1,C.sown+=1,Z+=10,g.play("sow"),d.burst(W.at.x,W.at.y-.06,W.at.z,18,.2,.02,.7,W1,.9)):ae==="sown"?re(W.index):ae==="bloom"&&O(W.index)}else if(W.id==="jar"){if(!U.dirty)return;f.water.setHex(_d).lerp(U.color,.45),ve={name:U.name,color:U.color.clone()},a.fill(ve.color),d.burst(W.at.x,W.at.y+.1,W.at.z,20,.13,.016,.7,ue(U.color),1),U.wash(),_.paint(U.color),_.dab(),C.washes+=1,g.play("wash")}else if(W.id==="brush")L(W.index),g.play("take");else if(W.id==="squirrel"){if(C.carried<=0){Xe.now(GR,8);return}C.carried-=1,C.fed+=1,Z+=25,m.feed(),nt.push(0),g.play("nibble",Oe(ri)),d.burst(ri.x,ri.y+.2,ri.z,16,.18,.02,.8,ss,1.2)}else if(W.id==="bob")g.play("hello",Oe(Jn)),p.wave(),Xe.hello();else if(W.id==="fire"){if(Fe>.85)return;Fe=1,C.logs+=1,Z+=10,g.play("log",Oe(od)),d.burst(3.9,.3,.65,40,.5,.03,1.4,V1,3)}else W.id==="acorn"&&k(W.index)},oe=new jE;oe.far=3.6;const $=new xe(0,0),Me=()=>{t.updateMatrixWorld(),oe.setFromCamera($,t);const W=oe.intersectObject(f.canvas,!1)[0];return W&&W.uv?{u:W.uv.x,v:W.uv.y,distance:W.distance}:null},We=W=>{const{easelPose:ae,hookPose:Ue,picture:mt}=f,E=rt(0,1,W);mt.position.lerpVectors(ae.position,Ue.position,E),mt.position.y+=Math.sin(E*Math.PI)*.25,mt.position.x-=Math.sin(E*Math.PI)*.35,mt.quaternion.slerpQuaternions(ae.quaternion,Ue.quaternion,E),f.frame.visible=W>.02},Ae=W=>{v.pin(W);const ae=Ko(W.at.x,W.at.y-GP[W.id],W.at.z),Ue=W.id==="butterflies"?{id:W.id,u:.62,v:.07,tall:.075}:{id:W.id,u:on(ae.u,.08,.92),v:on(ae.v,.05,.9),tall:W.tall*ae.scale};Se.push(Ue),l.addGuest(Ue),C.seen=v.met,Z+=50,g.play("meet",Oe(W.at));const mt=W.at.distanceTo(t.position);d.burst(W.at.x,W.at.y,W.at.z,26,W.radius*1.3,on(mt*.0055,.03,.7),1.6,ss,1.4),C.seen>1&&Xe.soon(W.met)},pt=W=>{var V;x.forEach((q,J)=>{const te=lu[J];if(q.away>0){C.trees>=P1[J]&&(q.away-=W),q.away<=0&&(q.group.visible=!0,q.drop=0);return}if(q.drop<1){const Le=q.drop;q.drop=Math.min(1,q.drop+W/.95);const Ge=q.drop/.55,De=(q.drop-.55)/.45;q.group.position.y=te.y+.04+(Ge<1?(1-Ge*Ge)*3.2:Math.sin(jt(De)*Math.PI)*.2),q.group.rotation.x=1.1+(1-q.drop)*9,Le<.55&&q.drop>=.55&&_.position.distanceTo(te)<8&&g.play("fall",Oe(te))}else Math.hypot(te.x-_.position.x,te.z-_.position.z)<.55&&k(J)}),nt=nt.map(q=>q+W),S.visible=!1;for(const q of nt){const J=(q-1.5)/.75;q-W<1.4&&q>=1.4&&m.hop(),!(J<=0||J>=1)&&(S.visible=!0,S.position.set(ri.x,ri.y+.16,ri.z).lerp(dt.copy(t.position).setY(1.15),J),S.position.y+=Math.sin(J*Math.PI)*.45,S.rotation.set(J*9,J*7,0))}const ae=nt.filter(q=>q>=2.25).length;ae&&(nt=nt.filter(q=>q<2.25),C.seeds+=ae,g.play("seed"));const Ue=a.update(W,G,o.rain>.5);if(Ue.pouring&&Math.random()<W*60){const q=Ue.pouring;for(let J=0;J<2;J+=1)d.emit(q.x+(Math.random()-.5)*.04,q.y,q.z+(Math.random()-.5)*.05,-.12,-.5,0,.42,.017,ue(ve.color),1,-5)}for(const q of Ue.opened){const J=a.beds[q].at;C.bloomed+=1,Z+=30,g.play("open",Oe(J)),d.burst(J.x,J.y+.15,J.z,34,.35,.026,1.5,ss,1.4),C.bloomed===1&&Xe.soon(HR)}C.dryBeds=a.beds.filter(q=>q.stage==="sown").length,C.growing=a.beds.filter(q=>q.stage==="growing").length,C.open=a.beds.filter(q=>q.stage==="bloom").length;const mt=a.beds.find(q=>q.stage==="bloom"),E=v.invite({trees:C.trees,clouds:C.clouds,mountains:C.mountains,cabins:C.cabins,blooms:C.bloomed},i.trees,mt?mt.at:null);E&&(Xe.soon(E.comes),g.play(E.id,Oe(E.at))),C.guest=((V=v.waiting)==null?void 0:V.name)??""},Dt=W=>{if(o.rain<.05)return;const ae=o.rain*(n.quality==="low"?.4:1);Math.random()<W*34*ae&&d.emit(-2.8+Math.random()*7,2.72,-4.42,0,-.4,0,.62,.016,X1,.9,-9);for(let Ue=0;Ue<2;Ue+=1)Math.random()<W*45*ae&&d.emit(2.6+Math.random()*4,.01,-6.4+Math.random()*1.8,0,.55,0,.2,.016,X1,.8,-4)},Ut=(W,ae)=>{G+=W,bP(ae,o),r.update(W,ae,o),n.renderer.getDrawingBufferSize(ct),s.update(W,o,r.low,ct.y),u.update(W,ae,o,t.position,r.sunDirection,r.sunlight,r.low),i.shadows(r.sunDirection),Dt(W),i.update(W,{evening:r.lamps,cloud:r.cloud,wind:1+o.gloom*.9}),v.update(W,t.position,i.flock),Fe=Math.max(.3,Fe-W/170),f.update(W,G,Fe,r.lamps),p.update(W,G,t.position),m.update(W,G,t.position),Math.random()<W*14&&d.emit(3.9+Math.random()*.15,.3,.45+Math.random()*.4,0,.5+Math.random()*.5,0,.9,.014,V1,3*Fe),Math.random()<W*9&&d.emit(-2.6+Math.random()*4.6,.6+Math.random()*1.9,-3+Math.random()*3,.02,-.012,.03,7,.011,W1,.5*(1-r.lamps*.6)),d.update(W,ct.y,t.fov);const Ue=jt(1-t.position.distanceTo(od)/6.5);g.update(W,{evening:r.evening,fire:Ue*Fe,outside:t.position.z<-3.6?1:0,life:jt(l.count/40),rain:o.rain})},zt=()=>{we=t.aspect<1?qe(78,60,jt((t.aspect-.45)/.55)):60,t.fov=we*qe(1,.4,le),t.updateProjectionMatrix()},$t=new tn;$t.rotation.order="YXZ";const bn=W=>{const ae=t.aspect<1;$t.position.set(ae?1.2:.75,1.68,ae?.65:.1);const Ue=3.7-$t.position.x,mt=(ae?1.5:1.85)-$t.position.y,E=(ae?.65:-.45)-$t.position.z;$t.rotation.set(Math.atan2(mt,Math.hypot(Ue,E)),Math.atan2(-Ue,-E),0),t.position.lerpVectors(Pe.position,$t.position,W),t.quaternion.slerpQuaternions(Pe.quaternion,$t.quaternion,W)},mi=()=>rs.filter(W=>W.have(C)>=W.need).length,Ii=()=>{I=!0,z=1,R.length&&(QR(n,R),eP(n,Se));const W=[];C.trees&&W.push(C.trees===1?"your tree":"your trees"),C.mountains&&W.push(C.mountains===1?"your mountain":"your mountains"),C.cabins&&W.push(C.cabins===1?"your cabin":"your cabins"),C.clouds&&W.push("your sky"),n.end({won:!0,title:R.length?"The painting is hung":"A quiet day",reason:R.length?`Bob calls it "${VP(C)}". The valley keeps ${W.slice(0,2).join(" and ")}, and the picture is over the hearth.`:"You watched the light cross the valley, and the bare canvas hangs over the hearth. That counts too.",results:[{label:"Aims met",value:`${mi()} of ${rs.length}`},{label:"Trees, cabins",value:`${C.trees}, ${C.cabins}`},{label:"Peaks, clouds",value:`${C.mountains}, ${C.clouds}`},{label:"Colours mixed",value:String(C.mixed+C.petals)},{label:"Flowers grown",value:String(C.bloomed)},{label:"Visitors met",value:`${C.seen} of ${v.all.length}`}]})};let Ft=null,Dn="";const gi=W=>{if(n.quality==="low"){W.render(e,t);return}W.getDrawingBufferSize(ct),Ft||(Ft=new jC(W,new ei(ct.x,ct.y,{type:jn,samples:n.quality==="high"?4:0})),Ft.addPass(new eR(e,t)),Ft.addPass(new _a(new xe(ct.x/2,ct.y/2),.28,.6,1)),Ft.addPass(new nR));const ae=`${ct.x}x${ct.y}`;ae!==Dn&&(Dn=ae,Ft.setSize(ct.x,ct.y)),Ft.render()},Xn=()=>{const W=n.reducedMotion?0:G,ae=t.aspect<1;t.position.set((ae?.35:2.3)+Math.sin(W*.11)*.16,1.66+Math.sin(W*.17)*.03,ae?2.25:2.55),t.rotation.set(ae?-.2:-.045,(ae?.12:1.02)+Math.sin(W*.09)*.03,0)},vi=()=>{const W=gn(9);me({kind:"mountain",u:.32,v:.84,color:Si(5662858),seed:1}),me({kind:"mountain",u:.7,v:.75,color:Si(6713999),seed:2});for(const[Ue,mt]of[[.14,.86],[.55,.88],[.86,.82],[.42,.47]])me({kind:"cloud",u:Ue,v:mt,color:Si(16183526),seed:Math.floor(Ue*100)});const ae=[3955244,5207092,3099194,13666864,12080682];for(let Ue=0;Ue<46;Ue+=1)me({kind:"tree",u:W()<.5?W()*.4:.62+W()*.38,v:qe(.52,.2,W()),color:Si(ae[Math.floor(W()*5)]),seed:Ue*7+3});me({kind:"cabin",u:.56,v:.36,color:Si(10117688),seed:4});for(let Ue=0;Ue<A.length;Ue+=1)_e(.62);i.update(5,{evening:0,cloud:r.cloud,wind:1}),a.dress([14707322,16042058,15788760,9076688].map(Si)),a.update(0,0,!1),v.everyone(i.trees)},mo=()=>{_.show(!1),P.visible=!1,b.visible=!1},ac=W=>{le=sn(le,0,6,W),zt(),Ve===0&&(Pe.position.copy(t.position),Pe.quaternion.copy(t.quaternion),Xe.now(zR,20),g.play("hang"),mo(),n.hud.objective(""),n.hud.crosshair(!1),n.hud.meter("paint","",null));const ae=Ve;Ve=Math.min(xd,Ve+W),ae<2.8&&Ve>=2.8&&(g.play("hung",Oe(mr)),d.burst(mr.x-.12,mr.y-.3,mr.z,46,1.1,.02,2.2,ss,1.3)),We((Ve-.5)/2.3),bn(n.reducedMotion?1:rt(0,2.8,Ve)),Ve>=xd&&Ii()},Ns=W=>{Xe.tick(W),ne=Math.max(0,ne-W);const ae=se.update(W,C);F+=ae.met,Z+=ae.met*50,ae.say&&(g.play("idea"),Xe.now(ae.say,12),ne=5),rs.forEach((Ue,mt)=>{const E=Ue.have(C);tt[mt]=Math.max(0,tt[mt]-W*(n.reducedMotion?4:.7)),!(E<=Ie[mt])&&(Ie[mt]<Ue.need&&(tt[mt]=1),Ie[mt]<Ue.need&&E>=Ue.need&&(tt[mt]=1.6,Z+=150,g.play("aim"),Xe.soon(Ue.say),t.getWorldDirection(dt).multiplyScalar(1.3).add(t.position),d.burst(dt.x,dt.y-.25,dt.z,30,.7,.012,1.6,ss,1.3)),Ie[mt]=E)}),de<cd.length&&B>=cd[de].at&&(Ze||Xe.soon(cd[de].say),de+=1),Xe.idle()},Qh=()=>{const W=se.text(C);if(W)return W;const ae=rs.filter(Ue=>Ue.have(C)<Ue.need).sort((Ue,mt)=>mt.have(C)/mt.need-Ue.have(C)/Ue.need);return ae.length?ae[0].next(C):IR},Ra=()=>rs.map((W,ae)=>({text:W.text,short:W.short,have:W.have(C),need:W.need,glow:Math.min(1,tt[ae])})),Pa=()=>({brush:G1[ja[K]],colour:U.dirty?U.name:"Clean",swatch:`#${U.color.getHexString()}`});return We(0),L(0),ee(),vi(),mo(),zt(),Xn(),{scene:e,camera:t,render:gi,resize(){zt(),I&&bn(1)},start(){j&&R.length&&y.keep(l),j=!0,I=!1,l.clear(),i.clear(),ee(),Se=[],nt=[],a.clear(),v.clear(),he=Array.from({length:b1},()=>null),he.forEach((W,ae)=>f.fillWell(ae,null)),ge=0,ve=yd,a.fill(Si(_d)),se.reset(),Xe.reset(),Ie.fill(0),tt.fill(0),F=0,Ye=0,le=0,de=0,zt(),U.wash(),_.paint(U.color),f.water.setHex(_d),C=L1(),R=[],X.clear(),B=0,z=0,Z=0,ne=6,ce=0,Fe=1,Te=0,Ve=0,vt=1,ye={u:-1,v:-1},it={tree:0,cloud:0,mountain:0,cabin:0},Ze=!1,x.forEach((W,ae)=>{const Ue=P1[ae]===0;W.away=Ue?0:1+ae*.3,W.drop=1,W.group.visible=Ue,W.group.position.y=lu[ae].y+.04}),L(0),We(0),_.place(-.1,1.55,-.12,-.08),_.show(!0),_.see(),Xe.now(DR,12),p.wave()},update(W,ae){const Ue=n.hud;if(B=Math.min(1,B+W/OP*(Ze?zP:1)),Ut(W,B),_e(B*1.06),Ye=Math.max(0,Ye-W*(n.reducedMotion?3:.9)),Ue.counter("time","Time",RP(B)),Ue.counter("aims","Aims",`${mi()}/${rs.length}`),B>=1){vt=Math.max(0,vt-W*2),Ue.meter("day","Day",1),F1(Ue.canvas,Ue.layout(),{...Pa(),swap:"",prompt:null,aims:Ra(),flash:0,gaze:0,hold:0,show:vt}),ac(W),z=Math.max(z,.98+Ve/xd*.02);return}z=Math.max(z,B*.98),le=sn(le,ae.held("jump")?1:0,7,W),le<.002&&(le=0),zt(),_.walk(W,ae,P.visible,le),_.see(),_.animate(W,G,le),Qe=Math.max(0,Qe-W*3.2),f.picture.position.copy(dt.set(0,0,1).applyQuaternion(f.easelPose.quaternion)).multiplyScalar(-.012*Math.sin(Qe*Math.PI*3)*Qe).add(f.easelPose.position),_.stepped&&g.play(_.position.z<-3.6?"deck":"step"),pt(W);const mt=Me(),E=N.filter(ke=>!(ke.id==="acorn"&&!x[ke.index].group.visible)&&!(ke.id==="brush"&&ke.index===K)&&!(ke.id==="well"&&!he[ke.index])),V=_.find(E,mt?mt.distance:9),q=V?null:mt,J=ae.pressed("primary")||ae.pressed("use"),te=ae.held("primary")||ae.held("use");ce=Math.max(0,ce-W),ae.pressed("secondary")&&(L((K+1)%ja.length),g.play("take"));const Le=ja[K];let Ge=null,De=0;const ze=v.look(W,t.position,t.getWorldDirection(dt),le,!q&&(!V||V.id==="bed"));if(V&&V.id==="hook"&&B>=k1?(Te=te&&!Ze?Te+W/1.3:0,Te>=1&&(Ze=!0,Te=0,Xe.now(BR,16))):Te=0,V){J&&Q(V);const ke=H(V);Ge={key:ke.act?fe(ae,V.id!=="pigment"&&V.id!=="jar"&&V.id!=="well"):"",text:ke.text}}else if(q){const ke=Math.hypot(q.u-ye.u,q.v-ye.v)>.035;(J||te&&H1[Le]>0&&ce<=0&&ke&&U.load>0)&&(Ce(q.u,q.v),ce=H1[Le]),Ge=U.load>0?it[Le]<3?{key:fe(ae,!1),text:`Paint a ${Le}`}:null:{key:"",text:"Dip the brush in a colour first"}}if(ze){De=ze.k,ze.k>=1&&(De=0,Ae(ze.who));const ke=`${ze.who.name.charAt(0).toUpperCase()}${ze.who.name.slice(1)}`;Ge??(Ge=ze.who.id==="butterflies"||le>.5?{key:"",text:ke}:{key:pe(ae),text:`Look closer at ${ze.who.name}`})}if(P.visible=q!==null,b.visible=q!==null&&U.load>0,q){const ke=i.locate(Le,q.u,q.v,U.color,3);P.position.set((q.u-.5)*$o,(q.v-.5)*$s,.03),P.scale.setScalar(on(ke.tall*$s*.2,.012,.05)),b.position.set(ke.x,ke.y+ke.size*.3,ke.z),b.scale.setScalar(ke.size*(1+(n.reducedMotion?0:Math.sin(G*4)*.12)))}Ns(W),f.mixture.copy(U.color),Ue.crosshair(!q),Ue.objective(Qh()),Ue.meter("day","Day",B),Ue.meter("paint","Paint on the brush",U.load),Ue.counter("acorns","Acorns",String(C.carried)),Ue.counter("seeds","Seeds",String(C.seeds)),F1(Ue.canvas,Ue.layout(),{...Pa(),swap:Ee(ae),prompt:Ge,aims:Ra(),flash:Ye,gaze:De,hold:Te,show:vt})},idle(W){mo(),le>0&&(le=0,zt()),a.update(W,G,!1),I?(Ut(W,1),bn(1)):(Ut(W,j?on(B,.1,B1):B1),Xn()),MM(n.hud.canvas)},snapshot(){return{score:Z,progress:z,health:1,stats:{trees:C.trees,clouds:C.clouds,mountains:C.mountains,cabins:C.cabins,colours:C.mixed,washes:C.washes,carried:C.carried,found:C.found,fed:C.fed,seeds:C.seeds,sown:C.sown,watered:C.watered,flowers:C.bloomed,petals:C.petals,visitors:C.seen,aims:mi(),rain:Math.round(o.rain*100),evening:Math.round(r.evening*100),hour:Math.round(B*1e3)/1e3,ideas:F,brush:K,paint:Math.round(U.load*100),moveSpeed:Fu}}}}}const XP={title:"Happy Little Trees",tagline:"Paint a valley into being",briefing:"Spend a day at the easel beside Bob Ross, in a cabin above an empty valley. Whatever you paint grows outside the window, and brings company. There are no mistakes, and at sunset your painting goes up on the wall.",theme:{accent:"#f4b860",ink:"#fbf3e2",surface:"#26190f"},actions:{primary:"Paint",secondary:"Brush",use:"Use",jump:"Closer"},setup:WP},YP=["primary","secondary","jump","dash","use"],Y1=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],q1={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},hu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},qP={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Md=56,$P=.16;class ZP{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Md);this.stickVector={x:s/a*(l/Md),y:-o/a*(l/Md)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var u,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)hu[m]&&a.add(hu[m]);for(const m of this.tapped)hu[m]&&a.add(hu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const _=w=>Math.abs(m.axes[w]??0)>$P?m.axes[w]:0,v=_(0),d=_(1),g=_(2),y=_(3);let M=v!==0||d!==0||g!==0||y!==0;i+=v,r-=d,s+=g*2.6*e,o-=y*1.8*e;for(const[w,T]of Object.entries(qP))(u=m.buttons[Number(w)])!=null&&u.pressed&&(a.add(T),M=!0);(p=m.buttons[9])!=null&&p.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const h=Math.hypot(i,r);h>1&&(i/=h,r/=h);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const KP=[],Sd={items:KP},$1=Sd==null?void 0:Sd.items,Xm=(Array.isArray($1)?$1:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),JP=new Set(Xm.map(n=>n.id)),Z1=Xm.some(n=>n.kind==="coin"),fu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},QP={low:1,medium:1.5,high:2},jP={low:1e6,medium:16e5,high:16e5},_0=new Set,$n=n=>(n&&_0.size<4e3&&_0.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[..._0],writable:!1,configurable:!1});function Be(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function e5(n,e){var re;await YM();let t={...fu},i={},r=0;try{const O=JSON.parse(On.loadSaved()||"{}");if(O&&typeof O=="object"){const Q=O.settings||{};t={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):fu.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):fu.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:fu.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>On.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Be("canvas",{id:"toki-view",tabindex:0}),h=Be("canvas",{id:"toki-hud-canvas"}),f=Be("div",{class:"toki-objective"}),u=Be("div",{class:"toki-meters"}),p=Be("div",{class:"toki-counters"}),m=Be("div",{class:"toki-say",role:"status"}),_=Be("div",{class:"toki-crosshair",hidden:!0}),v=Be("div",{class:"toki-say-room"},[m]),d=Be("div",{id:"toki-hud"},[f,u,p,v,_]),g=Be("div",{class:"toki-safe"}),y=Be("div",{class:"toki-stick",hidden:!0},[Be("div",{class:"toki-knob"})]),M=Be("div",{class:"toki-touch-buttons",hidden:!0}),w=Be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ve()}),T=Be("div",{id:"toki-screen",hidden:!0}),x=Be("div",{id:"toki-shell"},[c,h,d,y,M,w,T,g]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const S=new qC({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=fy,S.toneMapping=Wh,S.info.autoReset=!1;let P=1,b=0,N=!1;const U=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(jP[t.quality]/O),oe=Math.min(window.devicePixelRatio||1,QP[t.quality],Q)*P;Math.abs(oe-S.getPixelRatio())>.01&&S.setPixelRatio(oe)};U();const C=new AudioContext,R=C.createGain(),X=C.createAnalyser();X.fftSize=512,R.gain.value=t.volume,R.connect(X),X.connect(C.destination);const j=new Float32Array(X.fftSize);let I=0;const B=new Map,z=new Map;let G=0,Z=null,K=!1;const se=[],F=()=>{const O=x.getBoundingClientRect(),Q=e.clientWidth||1,oe=e.clientHeight||1,$=Xn=>{const vi=Xn.getBoundingClientRect();return vi.width<1||vi.height<1?null:Object.freeze({left:Math.floor(vi.left-O.left),top:Math.floor(vi.top-O.top),right:Math.ceil(vi.right-O.left),bottom:Math.ceil(vi.bottom-O.top)})},Me=window.getComputedStyle(g),We=Xn=>Math.max(0,Math.round(parseFloat(Xn)||0)),Ae=Object.freeze({top:We(Me.paddingTop),right:We(Me.paddingRight),bottom:We(Me.paddingBottom),left:We(Me.paddingLeft)}),pt=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),Dt=$(f),Ut=$(u),zt=$(p),$t=$(v),bn=$(M),mi=$(w);let Ii=Ae.left,Ft=Ae.top,Dn=Q-Ae.right,gi=oe-Ae.bottom;for(const Xn of[Dt,mi,zt,Ut,$t])Xn&&(Xn.top+Xn.bottom<oe?Ft=Math.max(Ft,Xn.bottom):gi=Math.min(gi,Xn.top));return bn&&bn.top<gi&&bn.bottom>Ft&&((bn.left-Ii)*(gi-Ft)>=(Dn-Ii)*(bn.top-Ft)?Dn=Math.min(Dn,bn.left):gi=bn.top),Dn=Math.max(Ii,Dn),gi=Math.max(Ft,gi),Object.freeze({width:Q,height:oe,shape:pt==="upright"||pt==="short"?pt:"wide",touch:!w.hidden,inset:Ae,objective:Dt,meters:Ut,counters:zt,say:$t,actions:bn,pause:mi,free:Object.freeze({left:Ii,top:Ft,right:Dn,bottom:gi})})},ne={layout(){return Z??(Z=F())},onLayout(O){typeof O=="function"&&se.length<8&&se.push(O)},objective(O){f.textContent!==O&&(Z=null),f.textContent=$n(O),f.hidden=!O},meter(O,Q,oe){let $=B.get(O);if(oe===null){$==null||$.row.remove(),B.delete(O),Z=null;return}if(!$){Z=null;const Me=Be("div",{class:"toki-meter-fill"}),We=Be("div",{class:"toki-meter"},[Be("span",{text:$n(Q)}),Be("div",{class:"toki-meter-track"},[Me])]);u.append(We),$={row:We,fill:Me},B.set(O,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,oe))*100)}%`},counter(O,Q,oe){let $=z.get(O);if(oe===null){$==null||$.row.remove(),z.delete(O),Z=null;return}if(!$){Z=null;const Me=Be("strong"),We=Be("div",{class:"toki-counter"},[Be("span",{text:$n(Q)}),Me]);p.append(We),$={row:We,value:Me},z.set(O,$)}$.value.textContent!==oe&&(($.value.textContent||"").length!==oe.length&&(Z=null),$.value.textContent=$n(oe))},say(O,Q=4){m.textContent=$n(O),m.hidden=!O,Z=null,window.clearTimeout(G),O&&(G=window.setTimeout(()=>{m.hidden=!0,Z=null},Q*1e3))},crosshair(O){_.hidden=!O},canvas:h},ve=()=>{var O;ne.objective("");for(const Q of[...B.keys()])ne.meter(Q,"",null);for(const Q of[...z.keys()])ne.counter(Q,"",null);ne.say(""),ne.crosshair(!1),(O=h.getContext("2d"))==null||O.clearRect(0,0,h.width,h.height)};let he=a?"preview":"title",ge=!1,Se={title:"",reason:"",results:[],newBest:!1};const nt=(O,Q)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,Q):"",Ie={renderer:S,audio:{ctx:C,out:R},hud:ne,owns:O=>JP.has(O)&&On.owns(O),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(O,Q){const oe=document.createElement("canvas");return oe.width=Math.max(1,Math.min(4096,Math.floor(O))),oe.height=Math.max(1,Math.min(4096,Math.floor(Q))),oe},end(O){if(he!=="playing")return;he="ended",ge=!!(O!=null&&O.won),Ye.releaseAll(),de();const Q=Math.max(0,Math.floor(ce.snapshot().score||0)),oe=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(Me=>({label:nt(Me==null?void 0:Me.label,24),value:nt(Me==null?void 0:Me.value,24)})).filter(Me=>Me.label&&Me.value),$=Q>r;$&&(r=Q,s()),Se={title:nt(O==null?void 0:O.title,40),reason:nt(O==null?void 0:O.reason,160),results:oe,newBest:$},On.gameOver(Q,ge),_e("ended")},store:{get:O=>i[O],set(O,Q){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const O=(o.get("preview")||"").split(",").filter(Boolean);On.setOwnedForPreview(O),d.hidden=!0;const Q=new Lm;Q.background=new Ne(1645345),Q.add(new Jy(14673663,2105898,1.1));const oe=new c0(16777215,2.4);oe.position.set(3,5,4),oe.castShadow=!0,Q.add(oe);const $=new c0(10467327,1.2);$.position.set(-4,2,-3),Q.add($);const Me=new je(new Ea(1.6,48),new ki({color:2369070,roughness:.9}));Me.rotation.x=-Math.PI/2,Me.receiveShadow=!0,Q.add(Me);const We=n.preview?n.preview(Ie,O):new Rt,Ae=new Is().setFromObject(We),pt=Ae.getSize(new D),Dt=Ae.getCenter(new D),Ut=1.5/Math.max(pt.x,pt.y,pt.z,.001),zt=new Rt;We.position.sub(Dt),zt.add(We),zt.scale.setScalar(Ut),zt.position.y=pt.y*Ut/2+.02,Q.add(zt);const $t=new wi(38,1,.1,50);$t.position.set(2.1,1.5,2.6),$t.lookAt(0,.7,0);const bn=()=>{const Ft=e.clientWidth||1,Dn=e.clientHeight||1;S.setSize(Ft,Dn,!1),$t.aspect=Ft/Dn,$t.updateProjectionMatrix()};new ResizeObserver(bn).observe(e),bn();let mi=0;const Ii=Ft=>{l||(zt.rotation.y=Ft*6e-4),S.info.reset(),S.render(Q,$t),mi+=1,On.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:mi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:mu,audioPeak:0,camera:[$t.position.x,$t.position.y,$t.position.z],yaw:0,pitch:0,device:"keyboard"}),mi===3&&On.ready(),window.requestAnimationFrame(Ii)};window.requestAnimationFrame(Ii);return}const tt=YP.filter(O=>typeof n.actions[O]=="string"),Ye=new ZP({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{he==="playing"?Ve():he==="paused"&&it==="pause"&&Qe()},onTouch:()=>{dt=!0,Pe()},onStick:O=>{y.hidden=!O,O&&(y.style.left=`${O.x}px`,y.style.top=`${O.y}px`,y.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of tt){const Q=Be("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:$n(n.actions[O])}),oe=$=>Me=>{Me.preventDefault(),Ye.setTouchAction(O,$)};Q.addEventListener("pointerdown",oe(!0));for(const $ of["pointerup","pointercancel","pointerleave"])Q.addEventListener($,oe(!1));M.append(Q)}let le=!1;const we=()=>{var O;if(Ye.device==="keyboard")try{const Q=c.requestPointerLock();(O=Q==null?void 0:Q.catch)==null||O.call(Q,()=>{})}catch{}},de=()=>{document.pointerLockElement&&document.exitPointerLock(),le=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?le=!0:le&&he==="playing"&&(le=!1,Ve())}),document.addEventListener("visibilitychange",()=>{document.hidden&&he==="playing"&&Ve()}),c.addEventListener("pointerdown",O=>{window.focus(),he==="playing"&&O.pointerType==="mouse"&&we()});const ce=n.setup(Ie),ye={};for(const O of n.options||[])ye[O.id]=((re=O.choices[0])==null?void 0:re.id)??"";let Fe=0,Te=0;const Ze=()=>{ve(),Ye.releaseAll(),ce.start({...ye}),Fe=0,Te=0,I=0,he="playing",_e(null),C.resume(),On.gameplayStart(),we(),N=!1,b=0},Ve=()=>{he==="playing"&&(he="paused",Ye.releaseAll(),de(),C.suspend(),_e("pause"))},Qe=()=>{he==="paused"&&(he="playing",_e(null),C.resume(),we())},Y=()=>{ve(),he="title",C.resume(),_e("title")};On.onPause(()=>Ve()),On.onContinue(()=>{he!=="ended"||ge||!Z1||!ce.resume||(Ye.releaseAll(),ce.resume(),he="playing",_e(null),C.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||it!=="title"&&it!=="ended"&&it!=="pause"||(O.preventDefault(),it==="pause"?Qe():Ze())});const vt=O=>{var Q;O&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&O.focus({preventScroll:!0})};let it=null,dt=!1;function Pe(){const O=dt&&it===null;M.hidden===O&&(Z=null,K=!0),M.hidden=!O,w.hidden=!O}let ct="title";const Oe=(O,Q,oe,$=!1)=>Be("button",{id:O,type:"button",class:$?"toki-button toki-primary":"toki-button",text:Q,onclick:oe}),Xe=(O,Q,oe,$)=>Be("div",{class:"toki-field"},[Be("span",{class:"toki-label",text:O}),Be("div",{class:"toki-segmented",role:"group","aria-label":O},Q.map(Me=>Be("button",{type:"button",class:"toki-segment","aria-pressed":String(oe()===Me.id),text:Me.label,onclick:()=>{$(Me.id),_e(it)}})))]),L=(O,Q,oe,$,Me,We)=>{const Ae=Be("input",{type:"range",min:Q,max:oe,step:$,value:Me,"aria-label":O,oninput:()=>{We(Number(Ae.value)),s()}});return Be("label",{class:"toki-field"},[Be("span",{class:"toki-label",text:O}),Ae])},A=(O,Q,oe)=>{const $=Be("input",{type:"checkbox","aria-label":O,oninput:()=>{oe($.checked),s()}});return $.checked=Q,Be("label",{class:"toki-field toki-toggle"},[Be("span",{class:"toki-label",text:O}),$])},ee=()=>Xm.length>0&&On.hasStore()?Oe("toki-store","Store",()=>On.openStore()):null;function _e(O){if(it=O,Pe(),T.hidden=O===null,T.dataset.screen=O??"",d.hidden=he!=="playing"&&he!=="paused",Z=null,O===null){T.replaceChildren(),vt(c);return}let Q;if(O==="title")Q=Be("div",{class:"toki-panel toki-title"},[Be("h1",{text:$n(n.title)}),Be("p",{class:"toki-tagline",text:$n(n.tagline)}),Be("p",{class:"toki-briefing",text:$n(n.briefing)}),...(n.options||[]).map(oe=>Xe($n(oe.label),oe.choices.map($=>({id:$.id,label:$n($.label)})),()=>ye[oe.id],$=>{ye[oe.id]=$})),Be("div",{class:"toki-row"},[Oe("toki-play","Play",Ze,!0),ee(),Oe("toki-settings","Settings",()=>{ct="title",_e("settings")}),Oe("toki-controls","Controls",()=>{ct="title",_e("controls")})])]);else if(O==="pause")Q=Be("div",{class:"toki-panel"},[Be("h2",{text:"Paused"}),Be("div",{class:"toki-column"},[Oe("toki-resume","Resume",Qe,!0),ee(),Oe("toki-settings","Settings",()=>{ct="pause",_e("settings")}),Oe("toki-controls","Controls",()=>{ct="pause",_e("controls")}),Oe("toki-restart","Restart",Ze),Oe("toki-title","Quit to title",Y)])]);else if(O==="ended"){const oe=Math.max(0,Math.floor(ce.snapshot().score||0)),$=Me=>Me.toLocaleString("en-US");Q=Be("div",{class:`toki-panel toki-ended ${ge?"toki-won":"toki-lost"}`},[Be("p",{class:"toki-tagline",text:ge?"Run complete":"Run over"}),Be("h2",{text:$n(Se.title)||(ge?"You made it":"Not this time")}),Se.reason?Be("p",{class:"toki-briefing",text:$n(Se.reason)}):null,Be("div",{class:"toki-scoreline"},[Be("div",{class:"toki-score"},[Be("span",{class:"toki-label",text:"Score"}),Be("strong",{text:$(oe)})]),Be("div",{class:"toki-score toki-best"},[Be("span",{class:"toki-label",text:Se.newBest?"New best":"Best"}),Be("strong",{text:$(Math.max(r,oe))})])]),Se.results.length?Be("dl",{class:"toki-results"},Se.results.flatMap(Me=>[Be("dt",{text:$n(Me.label)}),Be("dd",{text:$n(Me.value)})])):null,Be("div",{class:"toki-row"},[Oe("toki-again","Play again",Ze,!0),!ge&&Z1&&ce.resume&&On.hasContinue()?Oe("toki-continue","Continue",()=>On.offerContinue()):null,ee(),Oe("toki-title","Title",Y)])])}else if(O==="settings")Q=Be("div",{class:"toki-panel"},[Be("h2",{text:"Settings"}),L("Volume",0,1,.05,t.volume,oe=>{t.volume=oe,R.gain.value=oe}),L("Look sensitivity",.2,3,.1,t.sensitivity,oe=>{t.sensitivity=oe}),A("Invert look up and down",t.invertY,oe=>{t.invertY=oe}),Xe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,oe=>{t.quality=oe,S.shadowMap.enabled=oe!=="low",P=1,N=!1,b=0,U(),s()}),A("Reduce motion",t.reducedMotion,oe=>{t.reducedMotion=oe}),Be("div",{class:"toki-row"},[Oe("toki-back","Back",()=>_e(ct),!0)])]);else{const oe=[["Move",Y1[0][1],"Left stick"],["Look",Y1[1][1],"Right stick"],...tt.map($=>[n.actions[$],q1[$].keyboard,q1[$].controller]),["Pause","Esc or P","Start"]];Q=Be("div",{class:"toki-panel"},[Be("h2",{text:"Controls"}),Be("table",{class:"toki-table"},[Be("thead",{},[Be("tr",{},[Be("th",{text:""}),Be("th",{text:"Keyboard and mouse"}),Be("th",{text:"Controller"})])]),Be("tbody",{},oe.map(([$,Me,We])=>Be("tr",{},[Be("th",{text:$}),Be("td",{text:Me}),Be("td",{text:We})])))]),Be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Be("div",{class:"toki-row"},[Oe("toki-back","Back",()=>_e(ct),!0)])])}T.replaceChildren(Q),T.scrollTop=0,vt(Q.querySelector(".toki-primary"))}const me=()=>{var oe;const O=e.clientWidth||1,Q=e.clientHeight||1;U(),S.setSize(O,Q,!1),ce.camera.aspect=O/Q,ce.camera.updateProjectionMatrix(),h.width=O,h.height=Q,Z=null,K=!0,(oe=ce.resize)==null||oe.call(ce,O,Q)};new ResizeObserver(me).observe(e),me();const be=new D,Ce=new D;let fe=mu;const pe=()=>{const O=ce.scene,Q={...mu,environment:O.environment!==null,fog:O.fog!==null,post:typeof ce.render=="function"};return O.traverseVisible(oe=>{if(oe instanceof $h){Q.lights+=1,oe.castShadow&&(Q.shadowLights+=1);return}if(!(oe instanceof je))return;Q.meshes+=1,oe.castShadow&&(Q.casters+=1);const $=Array.isArray(oe.material)?oe.material[0]:oe.material;$&&($ instanceof ki?(Q.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(Q.textured+=1),($.bumpMap||$.normalMap)&&(Q.relief+=1),(Q.environment||$.envMap)&&(Q.reflecting+=1)):$ instanceof XE||$ instanceof WE||$ instanceof Yv?(Q.lit+=1,($.map||$.bumpMap||$.normalMap)&&(Q.textured+=1),($.bumpMap||$.normalMap)&&(Q.relief+=1),!($ instanceof Yv)&&$.envMap&&(Q.reflecting+=1)):$ instanceof li?Q.unlit+=1:Q.custom+=1)}),Q},Ee=[];let H=performance.now(),ue=0,k=0;const ie=O=>{var Dt;const Q=(O-H)/1e3;H=O;const oe=Math.min(Math.max(Q,0),1/20);if(k+=1,K){K=!1;const Ut=ne.layout();for(const zt of se)zt(Ut)}he==="playing"?(Ye.beginFrame(oe),ce.update(oe,Ye),Fe+=1,Te+=oe):(he==="title"||he==="ended")&&((Dt=ce.idle)==null||Dt.call(ce,oe)),S.info.reset(),ce.render?ce.render(S):S.render(ce.scene,ce.camera);const $=Q>.25;he!=="paused"&&!$&&(Ee.push(Q),Ee.length>90&&Ee.shift());const Me=Ee.reduce((Ut,zt)=>Ut+zt,0)/Math.max(1,Ee.length),We=Me>0?1/Me:0;if(k%6===0&&C.state==="running"){X.getFloatTimeDomainData(j);let Ut=0;for(let zt=0;zt<j.length;zt+=1)Ut+=j[zt]*j[zt];I=Math.max(I,Math.sqrt(Ut/j.length))}if($)ue=0;else if(he!=="paused"&&Ee.length>=45&&!N){if(b>0)We<b*1.1&&(N=!0,P=1,U(),Ee.length=0),b=0,ue=0;else if(ue=We<50?ue+Q:0,ue>1.5&&P>.5){const Ut=P===1;Ut&&(b=We),P=Math.max(.5,P*(Ut?.7:.85)),U(),ue=0,Ee.length=0}}(k===2||k%60===0)&&(fe=pe());const Ae=ce.snapshot();ce.camera.getWorldPosition(Ce),ce.camera.getWorldDirection(be);const pt={phase:he,score:Math.max(0,Math.floor(Ae.score||0)),progress:Math.min(1,Math.max(0,Ae.progress||0)),health:Math.min(1,Math.max(0,Ae.health??1)),stats:Ae.stats||{},tick:Fe,runSeconds:Te,fps:We,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:fe,audioPeak:I,camera:[Ce.x,Ce.y,Ce.z],yaw:Math.atan2(be.x,be.z),pitch:Math.asin(Math.max(-1,Math.min(1,be.y))),device:Ye.device};On.report(pt),k===2&&On.ready(),window.requestAnimationFrame(ie)};_e("title"),window.requestAnimationFrame(ie)}function t5(){const n=cl.useRef(null),e=cl.useRef(!1);return cl.useEffect(()=>{e.current||!n.current||(e.current=!0,e5(XP,n.current))},[]),ax.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}hy(document.getElementById("root")).render(ax.jsx(t5,{}));
