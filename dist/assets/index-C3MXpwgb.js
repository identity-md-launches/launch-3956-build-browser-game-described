(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var V1={exports:{}},wh={},W1={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zl=Symbol.for("react.element"),vM=Symbol.for("react.portal"),xM=Symbol.for("react.fragment"),_M=Symbol.for("react.strict_mode"),yM=Symbol.for("react.profiler"),MM=Symbol.for("react.provider"),SM=Symbol.for("react.context"),wM=Symbol.for("react.forward_ref"),EM=Symbol.for("react.suspense"),TM=Symbol.for("react.memo"),AM=Symbol.for("react.lazy"),Ym=Symbol.iterator;function bM(n){return n===null||typeof n!="object"?null:(n=Ym&&n[Ym]||n["@@iterator"],typeof n=="function"?n:null)}var X1={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Y1=Object.assign,q1={};function ga(n,e,t){this.props=n,this.context=e,this.refs=q1,this.updater=t||X1}ga.prototype.isReactComponent={};ga.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ga.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function $1(){}$1.prototype=ga.prototype;function m0(n,e,t){this.props=n,this.context=e,this.refs=q1,this.updater=t||X1}var g0=m0.prototype=new $1;g0.constructor=m0;Y1(g0,ga.prototype);g0.isPureReactComponent=!0;var qm=Array.isArray,K1=Object.prototype.hasOwnProperty,v0={current:null},Z1={key:!0,ref:!0,__self:!0,__source:!0};function J1(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)K1.call(e,i)&&!Z1.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Zl,type:n,key:s,ref:o,props:r,_owner:v0.current}}function CM(n,e){return{$$typeof:Zl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function x0(n){return typeof n=="object"&&n!==null&&n.$$typeof===Zl}function RM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var $m=/\/+/g;function Kh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?RM(""+n.key):e.toString(36)}function uu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Zl:case vM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Kh(o,0):i,qm(r)?(t="",n!=null&&(t=n.replace($m,"$&/")+"/"),uu(r,e,t,"",function(c){return c})):r!=null&&(x0(r)&&(r=CM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace($m,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",qm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Kh(s,a);o+=uu(s,e,t,l,r)}else if(l=bM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Kh(s,a++),o+=uu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ac(n,e,t){if(n==null)return n;var i=[],r=0;return uu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function PM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ni={current:null},hu={transition:null},LM={ReactCurrentDispatcher:ni,ReactCurrentBatchConfig:hu,ReactCurrentOwner:v0};function Q1(){throw Error("act(...) is not supported in production builds of React.")}Mt.Children={map:ac,forEach:function(n,e,t){ac(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return ac(n,function(){e++}),e},toArray:function(n){return ac(n,function(e){return e})||[]},only:function(n){if(!x0(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};Mt.Component=ga;Mt.Fragment=xM;Mt.Profiler=yM;Mt.PureComponent=m0;Mt.StrictMode=_M;Mt.Suspense=EM;Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=LM;Mt.act=Q1;Mt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Y1({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=v0.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)K1.call(e,l)&&!Z1.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Zl,type:n.type,key:r,ref:s,props:i,_owner:o}};Mt.createContext=function(n){return n={$$typeof:SM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:MM,_context:n},n.Consumer=n};Mt.createElement=J1;Mt.createFactory=function(n){var e=J1.bind(null,n);return e.type=n,e};Mt.createRef=function(){return{current:null}};Mt.forwardRef=function(n){return{$$typeof:wM,render:n}};Mt.isValidElement=x0;Mt.lazy=function(n){return{$$typeof:AM,_payload:{_status:-1,_result:n},_init:PM}};Mt.memo=function(n,e){return{$$typeof:TM,type:n,compare:e===void 0?null:e}};Mt.startTransition=function(n){var e=hu.transition;hu.transition={};try{n()}finally{hu.transition=e}};Mt.unstable_act=Q1;Mt.useCallback=function(n,e){return ni.current.useCallback(n,e)};Mt.useContext=function(n){return ni.current.useContext(n)};Mt.useDebugValue=function(){};Mt.useDeferredValue=function(n){return ni.current.useDeferredValue(n)};Mt.useEffect=function(n,e){return ni.current.useEffect(n,e)};Mt.useId=function(){return ni.current.useId()};Mt.useImperativeHandle=function(n,e,t){return ni.current.useImperativeHandle(n,e,t)};Mt.useInsertionEffect=function(n,e){return ni.current.useInsertionEffect(n,e)};Mt.useLayoutEffect=function(n,e){return ni.current.useLayoutEffect(n,e)};Mt.useMemo=function(n,e){return ni.current.useMemo(n,e)};Mt.useReducer=function(n,e,t){return ni.current.useReducer(n,e,t)};Mt.useRef=function(n){return ni.current.useRef(n)};Mt.useState=function(n){return ni.current.useState(n)};Mt.useSyncExternalStore=function(n,e,t){return ni.current.useSyncExternalStore(n,e,t)};Mt.useTransition=function(){return ni.current.useTransition()};Mt.version="18.3.1";W1.exports=Mt;var il=W1.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var IM=il,NM=Symbol.for("react.element"),DM=Symbol.for("react.fragment"),UM=Object.prototype.hasOwnProperty,FM=IM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,OM={key:!0,ref:!0,__self:!0,__source:!0};function j1(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)UM.call(e,i)&&!OM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:NM,type:n,key:s,ref:o,props:r,_owner:FM.current}}wh.Fragment=DM;wh.jsx=j1;wh.jsxs=j1;V1.exports=wh;var ex=V1.exports;const fu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},zM="arcade-sdk",kM="arcade-host",tx=2,xd=/^[a-z][a-z0-9-]{1,23}$/,nx=4096;let du={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:fu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Km=!1,_d=new Set,yd="",Md=null,rl=!1,Sd=null,Ya=!1,pu="",qa=null;function Os(n){window.parent!==window&&window.parent.postMessage({ns:zM,v:tx,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==kM||e.v!==tx||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(_d=new Set(e.owned.filter(t=>typeof t=="string"&&xd.test(t))),typeof e.saved=="string"&&e.saved.length<=nx&&(yd=e.saved),Ya=e.store===!0,pu=typeof e.coin=="string"&&xd.test(e.coin)?e.coin:"",qa==null||qa(),qa=null):e.type==="continue"&&rl&&Md?(rl=!1,Md()):e.type==="pause"&&Sd&&Sd())});function BM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);qa=()=>{window.clearTimeout(t),e()},Os({type:"hello"})})}const Nn={ready(){Km||(Km=!0,Os({type:"ready"}))},gameplayStart(){rl=!1,Os({type:"gameplayStart"})},gameOver(n,e){rl=!e,Os({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){du=n},owns(n){return _d.has(n)},setOwnedForPreview(n){_d=new Set(n.filter(e=>xd.test(e)))},onContinue(n){Md=n},onPause(n){Sd=n},hasStore(){return Ya},hasContinue(){return Ya&&pu!==""},openStore(){Ya&&Os({type:"store"})},offerContinue(){Ya&&pu&&rl&&Os({type:"store",item:pu})},loadSaved(){return yd},save(n){n.length>nx||(yd=n,Os({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...du,stats:{...du.stats},camera:[...du.camera]}),writable:!1,configurable:!1});var ix={exports:{}},bi={},rx={exports:{}},sx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(G,F){var W=G.length;G.push(F);e:for(;0<W;){var q=W-1>>>1,le=G[q];if(0<r(le,F))G[q]=F,G[W]=le,W=q;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var F=G[0],W=G.pop();if(W!==F){G[0]=W;e:for(var q=0,le=G.length,De=le>>>1;q<De;){var J=2*(q+1)-1,ve=G[J],Te=J+1,be=G[Te];if(0>r(ve,W))Te<le&&0>r(be,ve)?(G[q]=be,G[Te]=W,q=Te):(G[q]=ve,G[J]=W,q=J);else if(Te<le&&0>r(be,W))G[q]=be,G[Te]=W,q=Te;else break e}}return F}function r(G,F){var W=G.sortIndex-F.sortIndex;return W!==0?W:G.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,f=null,h=3,p=!1,m=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(G){for(var F=t(c);F!==null;){if(F.callback===null)i(c);else if(F.startTime<=G)i(c),F.sortIndex=F.expirationTime,e(l,F);else break;F=t(c)}}function M(G){if(y=!1,_(G),!m)if(t(l)!==null)m=!0,z(w);else{var F=t(c);F!==null&&k(M,F.startTime-G)}}function w(G,F){m=!1,y&&(y=!1,d(S),S=-1),p=!0;var W=h;try{for(_(F),f=t(l);f!==null&&(!(f.expirationTime>F)||G&&!U());){var q=f.callback;if(typeof q=="function"){f.callback=null,h=f.priorityLevel;var le=q(f.expirationTime<=F);F=n.unstable_now(),typeof le=="function"?f.callback=le:f===t(l)&&i(l),_(F)}else i(l);f=t(l)}if(f!==null)var De=!0;else{var J=t(c);J!==null&&k(M,J.startTime-F),De=!1}return De}finally{f=null,h=W,p=!1}}var E=!1,x=null,S=-1,R=5,C=-1;function U(){return!(n.unstable_now()-C<R)}function L(){if(x!==null){var G=n.unstable_now();C=G;var F=!0;try{F=x(!0,G)}finally{F?D():(E=!1,x=null)}}else E=!1}var D;if(typeof v=="function")D=function(){v(L)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,P=b.port2;b.port1.onmessage=L,D=function(){P.postMessage(null)}}else D=function(){g(L,0)};function z(G){x=G,E||(E=!0,D())}function k(G,F){S=g(function(){G(n.unstable_now())},F)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,z(w))},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(G){switch(h){case 1:case 2:case 3:var F=3;break;default:F=h}var W=h;h=F;try{return G()}finally{h=W}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(G,F){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var W=h;h=G;try{return F()}finally{h=W}},n.unstable_scheduleCallback=function(G,F,W){var q=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?q+W:q):W=q,G){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=W+le,G={id:u++,callback:F,priorityLevel:G,startTime:W,expirationTime:le,sortIndex:-1},W>q?(G.sortIndex=W,e(c,G),t(l)===null&&G===t(c)&&(y?(d(S),S=-1):y=!0,k(M,W-q))):(G.sortIndex=le,e(l,G),m||p||(m=!0,z(w))),G},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(G){var F=h;return function(){var W=h;h=F;try{return G.apply(this,arguments)}finally{h=W}}}})(sx);rx.exports=sx;var HM=rx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var GM=il,Ti=HM;function Ee(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ox=new Set,yl={};function so(n,e){ea(n,e),ea(n+"Capture",e)}function ea(n,e){for(yl[n]=e,n=0;n<e.length;n++)ox.add(e[n])}var zr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wd=Object.prototype.hasOwnProperty,VM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Zm={},Jm={};function WM(n){return wd.call(Jm,n)?!0:wd.call(Zm,n)?!1:VM.test(n)?Jm[n]=!0:(Zm[n]=!0,!1)}function XM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function YM(n,e,t,i){if(e===null||typeof e>"u"||XM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ii(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Pn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Pn[n]=new ii(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Pn[e]=new ii(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Pn[n]=new ii(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Pn[n]=new ii(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Pn[n]=new ii(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Pn[n]=new ii(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Pn[n]=new ii(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Pn[n]=new ii(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Pn[n]=new ii(n,5,!1,n.toLowerCase(),null,!1,!1)});var _0=/[\-:]([a-z])/g;function y0(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(_0,y0);Pn[e]=new ii(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(_0,y0);Pn[e]=new ii(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(_0,y0);Pn[e]=new ii(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Pn[n]=new ii(n,1,!1,n.toLowerCase(),null,!1,!1)});Pn.xlinkHref=new ii("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Pn[n]=new ii(n,1,!1,n.toLowerCase(),null,!0,!0)});function M0(n,e,t,i){var r=Pn.hasOwnProperty(e)?Pn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(YM(e,t,r,i)&&(t=null),i||r===null?WM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Wr=GM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,lc=Symbol.for("react.element"),Io=Symbol.for("react.portal"),No=Symbol.for("react.fragment"),S0=Symbol.for("react.strict_mode"),Ed=Symbol.for("react.profiler"),ax=Symbol.for("react.provider"),lx=Symbol.for("react.context"),w0=Symbol.for("react.forward_ref"),Td=Symbol.for("react.suspense"),Ad=Symbol.for("react.suspense_list"),E0=Symbol.for("react.memo"),ts=Symbol.for("react.lazy"),cx=Symbol.for("react.offscreen"),Qm=Symbol.iterator;function wa(n){return n===null||typeof n!="object"?null:(n=Qm&&n[Qm]||n["@@iterator"],typeof n=="function"?n:null)}var en=Object.assign,Zh;function $a(n){if(Zh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Zh=e&&e[1]||""}return`
`+Zh+n}var Jh=!1;function Qh(n,e){if(!n||Jh)return"";Jh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Jh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?$a(n):""}function qM(n){switch(n.tag){case 5:return $a(n.type);case 16:return $a("Lazy");case 13:return $a("Suspense");case 19:return $a("SuspenseList");case 0:case 2:case 15:return n=Qh(n.type,!1),n;case 11:return n=Qh(n.type.render,!1),n;case 1:return n=Qh(n.type,!0),n;default:return""}}function bd(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case No:return"Fragment";case Io:return"Portal";case Ed:return"Profiler";case S0:return"StrictMode";case Td:return"Suspense";case Ad:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case lx:return(n.displayName||"Context")+".Consumer";case ax:return(n._context.displayName||"Context")+".Provider";case w0:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case E0:return e=n.displayName||null,e!==null?e:bd(n.type)||"Memo";case ts:e=n._payload,n=n._init;try{return bd(n(e))}catch{}}return null}function $M(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return bd(e);case 8:return e===S0?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ys(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ux(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function KM(n){var e=ux(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function cc(n){n._valueTracker||(n._valueTracker=KM(n))}function hx(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ux(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Uu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Cd(n,e){var t=e.checked;return en({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function jm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=ys(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function fx(n,e){e=e.checked,e!=null&&M0(n,"checked",e,!1)}function Rd(n,e){fx(n,e);var t=ys(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Pd(n,e.type,t):e.hasOwnProperty("defaultValue")&&Pd(n,e.type,ys(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function eg(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Pd(n,e,t){(e!=="number"||Uu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ka=Array.isArray;function qo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ys(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Ld(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ee(91));return en({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function tg(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Ee(92));if(Ka(t)){if(1<t.length)throw Error(Ee(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ys(t)}}function dx(n,e){var t=ys(e.value),i=ys(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function ng(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function px(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Id(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?px(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var uc,mx=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(uc=uc||document.createElement("div"),uc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=uc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ml(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var sl={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ZM=["Webkit","ms","Moz","O"];Object.keys(sl).forEach(function(n){ZM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),sl[e]=sl[n]})});function gx(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||sl.hasOwnProperty(n)&&sl[n]?(""+e).trim():e+"px"}function vx(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=gx(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var JM=en({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Nd(n,e){if(e){if(JM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ee(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ee(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ee(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ee(62))}}function Dd(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ud=null;function T0(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Fd=null,$o=null,Ko=null;function ig(n){if(n=jl(n)){if(typeof Fd!="function")throw Error(Ee(280));var e=n.stateNode;e&&(e=Ch(e),Fd(n.stateNode,n.type,e))}}function xx(n){$o?Ko?Ko.push(n):Ko=[n]:$o=n}function _x(){if($o){var n=$o,e=Ko;if(Ko=$o=null,ig(n),e)for(n=0;n<e.length;n++)ig(e[n])}}function yx(n,e){return n(e)}function Mx(){}var jh=!1;function Sx(n,e,t){if(jh)return n(e,t);jh=!0;try{return yx(n,e,t)}finally{jh=!1,($o!==null||Ko!==null)&&(Mx(),_x())}}function Sl(n,e){var t=n.stateNode;if(t===null)return null;var i=Ch(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Ee(231,e,typeof t));return t}var Od=!1;if(zr)try{var Ea={};Object.defineProperty(Ea,"passive",{get:function(){Od=!0}}),window.addEventListener("test",Ea,Ea),window.removeEventListener("test",Ea,Ea)}catch{Od=!1}function QM(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var ol=!1,Fu=null,Ou=!1,zd=null,jM={onError:function(n){ol=!0,Fu=n}};function eS(n,e,t,i,r,s,o,a,l){ol=!1,Fu=null,QM.apply(jM,arguments)}function tS(n,e,t,i,r,s,o,a,l){if(eS.apply(this,arguments),ol){if(ol){var c=Fu;ol=!1,Fu=null}else throw Error(Ee(198));Ou||(Ou=!0,zd=c)}}function oo(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function wx(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function rg(n){if(oo(n)!==n)throw Error(Ee(188))}function nS(n){var e=n.alternate;if(!e){if(e=oo(n),e===null)throw Error(Ee(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return rg(r),n;if(s===i)return rg(r),e;s=s.sibling}throw Error(Ee(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Ee(189))}}if(t.alternate!==i)throw Error(Ee(190))}if(t.tag!==3)throw Error(Ee(188));return t.stateNode.current===t?n:e}function Ex(n){return n=nS(n),n!==null?Tx(n):null}function Tx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Tx(n);if(e!==null)return e;n=n.sibling}return null}var Ax=Ti.unstable_scheduleCallback,sg=Ti.unstable_cancelCallback,iS=Ti.unstable_shouldYield,rS=Ti.unstable_requestPaint,on=Ti.unstable_now,sS=Ti.unstable_getCurrentPriorityLevel,A0=Ti.unstable_ImmediatePriority,bx=Ti.unstable_UserBlockingPriority,zu=Ti.unstable_NormalPriority,oS=Ti.unstable_LowPriority,Cx=Ti.unstable_IdlePriority,Eh=null,dr=null;function aS(n){if(dr&&typeof dr.onCommitFiberRoot=="function")try{dr.onCommitFiberRoot(Eh,n,void 0,(n.current.flags&128)===128)}catch{}}var er=Math.clz32?Math.clz32:uS,lS=Math.log,cS=Math.LN2;function uS(n){return n>>>=0,n===0?32:31-(lS(n)/cS|0)|0}var hc=64,fc=4194304;function Za(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ku(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Za(a):(s&=o,s!==0&&(i=Za(s)))}else o=t&~r,o!==0?i=Za(o):s!==0&&(i=Za(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-er(e),r=1<<t,i|=n[t],e&=~r;return i}function hS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-er(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=hS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function kd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rx(){var n=hc;return hc<<=1,!(hc&4194240)&&(hc=64),n}function ef(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Jl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-er(e),n[e]=t}function dS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-er(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function b0(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-er(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Nt=0;function Px(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Lx,C0,Ix,Nx,Dx,Bd=!1,dc=[],fs=null,ds=null,ps=null,wl=new Map,El=new Map,rs=[],pS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function og(n,e){switch(n){case"focusin":case"focusout":fs=null;break;case"dragenter":case"dragleave":ds=null;break;case"mouseover":case"mouseout":ps=null;break;case"pointerover":case"pointerout":wl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":El.delete(e.pointerId)}}function Ta(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=jl(e),e!==null&&C0(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function mS(n,e,t,i,r){switch(e){case"focusin":return fs=Ta(fs,n,e,t,i,r),!0;case"dragenter":return ds=Ta(ds,n,e,t,i,r),!0;case"mouseover":return ps=Ta(ps,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return wl.set(s,Ta(wl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,El.set(s,Ta(El.get(s)||null,n,e,t,i,r)),!0}return!1}function Ux(n){var e=Hs(n.target);if(e!==null){var t=oo(e);if(t!==null){if(e=t.tag,e===13){if(e=wx(t),e!==null){n.blockedOn=e,Dx(n.priority,function(){Ix(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function mu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Hd(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Ud=i,t.target.dispatchEvent(i),Ud=null}else return e=jl(t),e!==null&&C0(e),n.blockedOn=t,!1;e.shift()}return!0}function ag(n,e,t){mu(n)&&t.delete(e)}function gS(){Bd=!1,fs!==null&&mu(fs)&&(fs=null),ds!==null&&mu(ds)&&(ds=null),ps!==null&&mu(ps)&&(ps=null),wl.forEach(ag),El.forEach(ag)}function Aa(n,e){n.blockedOn===e&&(n.blockedOn=null,Bd||(Bd=!0,Ti.unstable_scheduleCallback(Ti.unstable_NormalPriority,gS)))}function Tl(n){function e(r){return Aa(r,n)}if(0<dc.length){Aa(dc[0],n);for(var t=1;t<dc.length;t++){var i=dc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(fs!==null&&Aa(fs,n),ds!==null&&Aa(ds,n),ps!==null&&Aa(ps,n),wl.forEach(e),El.forEach(e),t=0;t<rs.length;t++)i=rs[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<rs.length&&(t=rs[0],t.blockedOn===null);)Ux(t),t.blockedOn===null&&rs.shift()}var Zo=Wr.ReactCurrentBatchConfig,Bu=!0;function vS(n,e,t,i){var r=Nt,s=Zo.transition;Zo.transition=null;try{Nt=1,R0(n,e,t,i)}finally{Nt=r,Zo.transition=s}}function xS(n,e,t,i){var r=Nt,s=Zo.transition;Zo.transition=null;try{Nt=4,R0(n,e,t,i)}finally{Nt=r,Zo.transition=s}}function R0(n,e,t,i){if(Bu){var r=Hd(n,e,t,i);if(r===null)hf(n,e,i,Hu,t),og(n,i);else if(mS(r,n,e,t,i))i.stopPropagation();else if(og(n,i),e&4&&-1<pS.indexOf(n)){for(;r!==null;){var s=jl(r);if(s!==null&&Lx(s),s=Hd(n,e,t,i),s===null&&hf(n,e,i,Hu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else hf(n,e,i,null,t)}}var Hu=null;function Hd(n,e,t,i){if(Hu=null,n=T0(i),n=Hs(n),n!==null)if(e=oo(n),e===null)n=null;else if(t=e.tag,t===13){if(n=wx(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Hu=n,null}function Fx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(sS()){case A0:return 1;case bx:return 4;case zu:case oS:return 16;case Cx:return 536870912;default:return 16}default:return 16}}var as=null,P0=null,gu=null;function Ox(){if(gu)return gu;var n,e=P0,t=e.length,i,r="value"in as?as.value:as.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return gu=r.slice(n,1<i?1-i:void 0)}function vu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function pc(){return!0}function lg(){return!1}function Ci(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?pc:lg,this.isPropagationStopped=lg,this}return en(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=pc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=pc)},persist:function(){},isPersistent:pc}),e}var va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},L0=Ci(va),Ql=en({},va,{view:0,detail:0}),_S=Ci(Ql),tf,nf,ba,Th=en({},Ql,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:I0,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ba&&(ba&&n.type==="mousemove"?(tf=n.screenX-ba.screenX,nf=n.screenY-ba.screenY):nf=tf=0,ba=n),tf)},movementY:function(n){return"movementY"in n?n.movementY:nf}}),cg=Ci(Th),yS=en({},Th,{dataTransfer:0}),MS=Ci(yS),SS=en({},Ql,{relatedTarget:0}),rf=Ci(SS),wS=en({},va,{animationName:0,elapsedTime:0,pseudoElement:0}),ES=Ci(wS),TS=en({},va,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),AS=Ci(TS),bS=en({},va,{data:0}),ug=Ci(bS),CS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},RS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},PS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function LS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=PS[n])?!!e[n]:!1}function I0(){return LS}var IS=en({},Ql,{key:function(n){if(n.key){var e=CS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=vu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?RS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:I0,charCode:function(n){return n.type==="keypress"?vu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?vu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),NS=Ci(IS),DS=en({},Th,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hg=Ci(DS),US=en({},Ql,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:I0}),FS=Ci(US),OS=en({},va,{propertyName:0,elapsedTime:0,pseudoElement:0}),zS=Ci(OS),kS=en({},Th,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),BS=Ci(kS),HS=[9,13,27,32],N0=zr&&"CompositionEvent"in window,al=null;zr&&"documentMode"in document&&(al=document.documentMode);var GS=zr&&"TextEvent"in window&&!al,zx=zr&&(!N0||al&&8<al&&11>=al),fg=" ",dg=!1;function kx(n,e){switch(n){case"keyup":return HS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Do=!1;function VS(n,e){switch(n){case"compositionend":return Bx(e);case"keypress":return e.which!==32?null:(dg=!0,fg);case"textInput":return n=e.data,n===fg&&dg?null:n;default:return null}}function WS(n,e){if(Do)return n==="compositionend"||!N0&&kx(n,e)?(n=Ox(),gu=P0=as=null,Do=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return zx&&e.locale!=="ko"?null:e.data;default:return null}}var XS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pg(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!XS[n.type]:e==="textarea"}function Hx(n,e,t,i){xx(i),e=Gu(e,"onChange"),0<e.length&&(t=new L0("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ll=null,Al=null;function YS(n){Qx(n,0)}function Ah(n){var e=Oo(n);if(hx(e))return n}function qS(n,e){if(n==="change")return e}var Gx=!1;if(zr){var sf;if(zr){var of="oninput"in document;if(!of){var mg=document.createElement("div");mg.setAttribute("oninput","return;"),of=typeof mg.oninput=="function"}sf=of}else sf=!1;Gx=sf&&(!document.documentMode||9<document.documentMode)}function gg(){ll&&(ll.detachEvent("onpropertychange",Vx),Al=ll=null)}function Vx(n){if(n.propertyName==="value"&&Ah(Al)){var e=[];Hx(e,Al,n,T0(n)),Sx(YS,e)}}function $S(n,e,t){n==="focusin"?(gg(),ll=e,Al=t,ll.attachEvent("onpropertychange",Vx)):n==="focusout"&&gg()}function KS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ah(Al)}function ZS(n,e){if(n==="click")return Ah(e)}function JS(n,e){if(n==="input"||n==="change")return Ah(e)}function QS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ir=typeof Object.is=="function"?Object.is:QS;function bl(n,e){if(ir(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!wd.call(e,r)||!ir(n[r],e[r]))return!1}return!0}function vg(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function xg(n,e){var t=vg(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=vg(t)}}function Wx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Wx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Xx(){for(var n=window,e=Uu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Uu(n.document)}return e}function D0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function jS(n){var e=Xx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Wx(t.ownerDocument.documentElement,t)){if(i!==null&&D0(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=xg(t,s);var o=xg(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ew=zr&&"documentMode"in document&&11>=document.documentMode,Uo=null,Gd=null,cl=null,Vd=!1;function _g(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Vd||Uo==null||Uo!==Uu(i)||(i=Uo,"selectionStart"in i&&D0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),cl&&bl(cl,i)||(cl=i,i=Gu(Gd,"onSelect"),0<i.length&&(e=new L0("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Uo)))}function mc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Fo={animationend:mc("Animation","AnimationEnd"),animationiteration:mc("Animation","AnimationIteration"),animationstart:mc("Animation","AnimationStart"),transitionend:mc("Transition","TransitionEnd")},af={},Yx={};zr&&(Yx=document.createElement("div").style,"AnimationEvent"in window||(delete Fo.animationend.animation,delete Fo.animationiteration.animation,delete Fo.animationstart.animation),"TransitionEvent"in window||delete Fo.transitionend.transition);function bh(n){if(af[n])return af[n];if(!Fo[n])return n;var e=Fo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Yx)return af[n]=e[t];return n}var qx=bh("animationend"),$x=bh("animationiteration"),Kx=bh("animationstart"),Zx=bh("transitionend"),Jx=new Map,yg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Es(n,e){Jx.set(n,e),so(e,[n])}for(var lf=0;lf<yg.length;lf++){var cf=yg[lf],tw=cf.toLowerCase(),nw=cf[0].toUpperCase()+cf.slice(1);Es(tw,"on"+nw)}Es(qx,"onAnimationEnd");Es($x,"onAnimationIteration");Es(Kx,"onAnimationStart");Es("dblclick","onDoubleClick");Es("focusin","onFocus");Es("focusout","onBlur");Es(Zx,"onTransitionEnd");ea("onMouseEnter",["mouseout","mouseover"]);ea("onMouseLeave",["mouseout","mouseover"]);ea("onPointerEnter",["pointerout","pointerover"]);ea("onPointerLeave",["pointerout","pointerover"]);so("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));so("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));so("onBeforeInput",["compositionend","keypress","textInput","paste"]);so("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));so("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));so("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ja="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iw=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ja));function Mg(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,tS(i,e,void 0,n),n.currentTarget=null}function Qx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Mg(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Mg(r,a,c),s=l}}}if(Ou)throw n=zd,Ou=!1,zd=null,n}function Gt(n,e){var t=e[$d];t===void 0&&(t=e[$d]=new Set);var i=n+"__bubble";t.has(i)||(jx(e,n,2,!1),t.add(i))}function uf(n,e,t){var i=0;e&&(i|=4),jx(t,n,i,e)}var gc="_reactListening"+Math.random().toString(36).slice(2);function Cl(n){if(!n[gc]){n[gc]=!0,ox.forEach(function(t){t!=="selectionchange"&&(iw.has(t)||uf(t,!1,n),uf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[gc]||(e[gc]=!0,uf("selectionchange",!1,e))}}function jx(n,e,t,i){switch(Fx(e)){case 1:var r=vS;break;case 4:r=xS;break;default:r=R0}t=r.bind(null,e,t,n),r=void 0,!Od||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function hf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Hs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Sx(function(){var c=s,u=T0(t),f=[];e:{var h=Jx.get(n);if(h!==void 0){var p=L0,m=n;switch(n){case"keypress":if(vu(t)===0)break e;case"keydown":case"keyup":p=NS;break;case"focusin":m="focus",p=rf;break;case"focusout":m="blur",p=rf;break;case"beforeblur":case"afterblur":p=rf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=cg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=MS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=FS;break;case qx:case $x:case Kx:p=ES;break;case Zx:p=zS;break;case"scroll":p=_S;break;case"wheel":p=BS;break;case"copy":case"cut":case"paste":p=AS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=hg}var y=(e&4)!==0,g=!y&&n==="scroll",d=y?h!==null?h+"Capture":null:h;y=[];for(var v=c,_;v!==null;){_=v;var M=_.stateNode;if(_.tag===5&&M!==null&&(_=M,d!==null&&(M=Sl(v,d),M!=null&&y.push(Rl(v,M,_)))),g)break;v=v.return}0<y.length&&(h=new p(h,m,null,t,u),f.push({event:h,listeners:y}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==Ud&&(m=t.relatedTarget||t.fromElement)&&(Hs(m)||m[kr]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=c,m=m?Hs(m):null,m!==null&&(g=oo(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(y=cg,M="onMouseLeave",d="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(y=hg,M="onPointerLeave",d="onPointerEnter",v="pointer"),g=p==null?h:Oo(p),_=m==null?h:Oo(m),h=new y(M,v+"leave",p,t,u),h.target=g,h.relatedTarget=_,M=null,Hs(u)===c&&(y=new y(d,v+"enter",m,t,u),y.target=_,y.relatedTarget=g,M=y),g=M,p&&m)t:{for(y=p,d=m,v=0,_=y;_;_=co(_))v++;for(_=0,M=d;M;M=co(M))_++;for(;0<v-_;)y=co(y),v--;for(;0<_-v;)d=co(d),_--;for(;v--;){if(y===d||d!==null&&y===d.alternate)break t;y=co(y),d=co(d)}y=null}else y=null;p!==null&&Sg(f,h,p,y,!1),m!==null&&g!==null&&Sg(f,g,m,y,!0)}}e:{if(h=c?Oo(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var w=qS;else if(pg(h))if(Gx)w=JS;else{w=KS;var E=$S}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=ZS);if(w&&(w=w(n,c))){Hx(f,w,t,u);break e}E&&E(n,h,c),n==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&Pd(h,"number",h.value)}switch(E=c?Oo(c):window,n){case"focusin":(pg(E)||E.contentEditable==="true")&&(Uo=E,Gd=c,cl=null);break;case"focusout":cl=Gd=Uo=null;break;case"mousedown":Vd=!0;break;case"contextmenu":case"mouseup":case"dragend":Vd=!1,_g(f,t,u);break;case"selectionchange":if(ew)break;case"keydown":case"keyup":_g(f,t,u)}var x;if(N0)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Do?kx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(zx&&t.locale!=="ko"&&(Do||S!=="onCompositionStart"?S==="onCompositionEnd"&&Do&&(x=Ox()):(as=u,P0="value"in as?as.value:as.textContent,Do=!0)),E=Gu(c,S),0<E.length&&(S=new ug(S,n,null,t,u),f.push({event:S,listeners:E}),x?S.data=x:(x=Bx(t),x!==null&&(S.data=x)))),(x=GS?VS(n,t):WS(n,t))&&(c=Gu(c,"onBeforeInput"),0<c.length&&(u=new ug("onBeforeInput","beforeinput",null,t,u),f.push({event:u,listeners:c}),u.data=x))}Qx(f,e)})}function Rl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Gu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Sl(n,t),s!=null&&i.unshift(Rl(n,s,r)),s=Sl(n,e),s!=null&&i.push(Rl(n,s,r))),n=n.return}return i}function co(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Sg(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Sl(t,s),l!=null&&o.unshift(Rl(t,l,a))):r||(l=Sl(t,s),l!=null&&o.push(Rl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var rw=/\r\n?/g,sw=/\u0000|\uFFFD/g;function wg(n){return(typeof n=="string"?n:""+n).replace(rw,`
`).replace(sw,"")}function vc(n,e,t){if(e=wg(e),wg(n)!==e&&t)throw Error(Ee(425))}function Vu(){}var Wd=null,Xd=null;function Yd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var qd=typeof setTimeout=="function"?setTimeout:void 0,ow=typeof clearTimeout=="function"?clearTimeout:void 0,Eg=typeof Promise=="function"?Promise:void 0,aw=typeof queueMicrotask=="function"?queueMicrotask:typeof Eg<"u"?function(n){return Eg.resolve(null).then(n).catch(lw)}:qd;function lw(n){setTimeout(function(){throw n})}function ff(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Tl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Tl(e)}function ms(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Tg(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var xa=Math.random().toString(36).slice(2),hr="__reactFiber$"+xa,Pl="__reactProps$"+xa,kr="__reactContainer$"+xa,$d="__reactEvents$"+xa,cw="__reactListeners$"+xa,uw="__reactHandles$"+xa;function Hs(n){var e=n[hr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[kr]||t[hr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Tg(n);n!==null;){if(t=n[hr])return t;n=Tg(n)}return e}n=t,t=n.parentNode}return null}function jl(n){return n=n[hr]||n[kr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Oo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Ee(33))}function Ch(n){return n[Pl]||null}var Kd=[],zo=-1;function Ts(n){return{current:n}}function Wt(n){0>zo||(n.current=Kd[zo],Kd[zo]=null,zo--)}function Ht(n,e){zo++,Kd[zo]=n.current,n.current=e}var Ms={},Wn=Ts(Ms),ci=Ts(!1),Ks=Ms;function ta(n,e){var t=n.type.contextTypes;if(!t)return Ms;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ui(n){return n=n.childContextTypes,n!=null}function Wu(){Wt(ci),Wt(Wn)}function Ag(n,e,t){if(Wn.current!==Ms)throw Error(Ee(168));Ht(Wn,e),Ht(ci,t)}function e_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ee(108,$M(n)||"Unknown",r));return en({},t,i)}function Xu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Ms,Ks=Wn.current,Ht(Wn,n),Ht(ci,ci.current),!0}function bg(n,e,t){var i=n.stateNode;if(!i)throw Error(Ee(169));t?(n=e_(n,e,Ks),i.__reactInternalMemoizedMergedChildContext=n,Wt(ci),Wt(Wn),Ht(Wn,n)):Wt(ci),Ht(ci,t)}var Pr=null,Rh=!1,df=!1;function t_(n){Pr===null?Pr=[n]:Pr.push(n)}function hw(n){Rh=!0,t_(n)}function As(){if(!df&&Pr!==null){df=!0;var n=0,e=Nt;try{var t=Pr;for(Nt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Pr=null,Rh=!1}catch(r){throw Pr!==null&&(Pr=Pr.slice(n+1)),Ax(A0,As),r}finally{Nt=e,df=!1}}return null}var ko=[],Bo=0,Yu=null,qu=0,Ni=[],Di=0,Zs=null,Lr=1,Ir="";function zs(n,e){ko[Bo++]=qu,ko[Bo++]=Yu,Yu=n,qu=e}function n_(n,e,t){Ni[Di++]=Lr,Ni[Di++]=Ir,Ni[Di++]=Zs,Zs=n;var i=Lr;n=Ir;var r=32-er(i)-1;i&=~(1<<r),t+=1;var s=32-er(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Lr=1<<32-er(e)+r|t<<r|i,Ir=s+n}else Lr=1<<s|t<<r|i,Ir=n}function U0(n){n.return!==null&&(zs(n,1),n_(n,1,0))}function F0(n){for(;n===Yu;)Yu=ko[--Bo],ko[Bo]=null,qu=ko[--Bo],ko[Bo]=null;for(;n===Zs;)Zs=Ni[--Di],Ni[Di]=null,Ir=Ni[--Di],Ni[Di]=null,Lr=Ni[--Di],Ni[Di]=null}var Ei=null,Si=null,Yt=!1,Ki=null;function i_(n,e){var t=Fi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Cg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Ei=n,Si=ms(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Ei=n,Si=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Zs!==null?{id:Lr,overflow:Ir}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Fi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Ei=n,Si=null,!0):!1;default:return!1}}function Zd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Jd(n){if(Yt){var e=Si;if(e){var t=e;if(!Cg(n,e)){if(Zd(n))throw Error(Ee(418));e=ms(t.nextSibling);var i=Ei;e&&Cg(n,e)?i_(i,t):(n.flags=n.flags&-4097|2,Yt=!1,Ei=n)}}else{if(Zd(n))throw Error(Ee(418));n.flags=n.flags&-4097|2,Yt=!1,Ei=n}}}function Rg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Ei=n}function xc(n){if(n!==Ei)return!1;if(!Yt)return Rg(n),Yt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Yd(n.type,n.memoizedProps)),e&&(e=Si)){if(Zd(n))throw r_(),Error(Ee(418));for(;e;)i_(n,e),e=ms(e.nextSibling)}if(Rg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Ee(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Si=ms(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Si=null}}else Si=Ei?ms(n.stateNode.nextSibling):null;return!0}function r_(){for(var n=Si;n;)n=ms(n.nextSibling)}function na(){Si=Ei=null,Yt=!1}function O0(n){Ki===null?Ki=[n]:Ki.push(n)}var fw=Wr.ReactCurrentBatchConfig;function Ca(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Ee(309));var i=t.stateNode}if(!i)throw Error(Ee(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Ee(284));if(!t._owner)throw Error(Ee(290,n))}return n}function _c(n,e){throw n=Object.prototype.toString.call(e),Error(Ee(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Pg(n){var e=n._init;return e(n._payload)}function s_(n){function e(d,v){if(n){var _=d.deletions;_===null?(d.deletions=[v],d.flags|=16):_.push(v)}}function t(d,v){if(!n)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=_s(d,v),d.index=0,d.sibling=null,d}function s(d,v,_){return d.index=_,n?(_=d.alternate,_!==null?(_=_.index,_<v?(d.flags|=2,v):_):(d.flags|=2,v)):(d.flags|=1048576,v)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,v,_,M){return v===null||v.tag!==6?(v=yf(_,d.mode,M),v.return=d,v):(v=r(v,_),v.return=d,v)}function l(d,v,_,M){var w=_.type;return w===No?u(d,v,_.props.children,M,_.key):v!==null&&(v.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ts&&Pg(w)===v.type)?(M=r(v,_.props),M.ref=Ca(d,v,_),M.return=d,M):(M=Eu(_.type,_.key,_.props,null,d.mode,M),M.ref=Ca(d,v,_),M.return=d,M)}function c(d,v,_,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=Mf(_,d.mode,M),v.return=d,v):(v=r(v,_.children||[]),v.return=d,v)}function u(d,v,_,M,w){return v===null||v.tag!==7?(v=Ys(_,d.mode,M,w),v.return=d,v):(v=r(v,_),v.return=d,v)}function f(d,v,_){if(typeof v=="string"&&v!==""||typeof v=="number")return v=yf(""+v,d.mode,_),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case lc:return _=Eu(v.type,v.key,v.props,null,d.mode,_),_.ref=Ca(d,null,v),_.return=d,_;case Io:return v=Mf(v,d.mode,_),v.return=d,v;case ts:var M=v._init;return f(d,M(v._payload),_)}if(Ka(v)||wa(v))return v=Ys(v,d.mode,_,null),v.return=d,v;_c(d,v)}return null}function h(d,v,_,M){var w=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return w!==null?null:a(d,v,""+_,M);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case lc:return _.key===w?l(d,v,_,M):null;case Io:return _.key===w?c(d,v,_,M):null;case ts:return w=_._init,h(d,v,w(_._payload),M)}if(Ka(_)||wa(_))return w!==null?null:u(d,v,_,M,null);_c(d,_)}return null}function p(d,v,_,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(_)||null,a(v,d,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case lc:return d=d.get(M.key===null?_:M.key)||null,l(v,d,M,w);case Io:return d=d.get(M.key===null?_:M.key)||null,c(v,d,M,w);case ts:var E=M._init;return p(d,v,_,E(M._payload),w)}if(Ka(M)||wa(M))return d=d.get(_)||null,u(v,d,M,w,null);_c(v,M)}return null}function m(d,v,_,M){for(var w=null,E=null,x=v,S=v=0,R=null;x!==null&&S<_.length;S++){x.index>S?(R=x,x=null):R=x.sibling;var C=h(d,x,_[S],M);if(C===null){x===null&&(x=R);break}n&&x&&C.alternate===null&&e(d,x),v=s(C,v,S),E===null?w=C:E.sibling=C,E=C,x=R}if(S===_.length)return t(d,x),Yt&&zs(d,S),w;if(x===null){for(;S<_.length;S++)x=f(d,_[S],M),x!==null&&(v=s(x,v,S),E===null?w=x:E.sibling=x,E=x);return Yt&&zs(d,S),w}for(x=i(d,x);S<_.length;S++)R=p(x,d,S,_[S],M),R!==null&&(n&&R.alternate!==null&&x.delete(R.key===null?S:R.key),v=s(R,v,S),E===null?w=R:E.sibling=R,E=R);return n&&x.forEach(function(U){return e(d,U)}),Yt&&zs(d,S),w}function y(d,v,_,M){var w=wa(_);if(typeof w!="function")throw Error(Ee(150));if(_=w.call(_),_==null)throw Error(Ee(151));for(var E=w=null,x=v,S=v=0,R=null,C=_.next();x!==null&&!C.done;S++,C=_.next()){x.index>S?(R=x,x=null):R=x.sibling;var U=h(d,x,C.value,M);if(U===null){x===null&&(x=R);break}n&&x&&U.alternate===null&&e(d,x),v=s(U,v,S),E===null?w=U:E.sibling=U,E=U,x=R}if(C.done)return t(d,x),Yt&&zs(d,S),w;if(x===null){for(;!C.done;S++,C=_.next())C=f(d,C.value,M),C!==null&&(v=s(C,v,S),E===null?w=C:E.sibling=C,E=C);return Yt&&zs(d,S),w}for(x=i(d,x);!C.done;S++,C=_.next())C=p(x,d,S,C.value,M),C!==null&&(n&&C.alternate!==null&&x.delete(C.key===null?S:C.key),v=s(C,v,S),E===null?w=C:E.sibling=C,E=C);return n&&x.forEach(function(L){return e(d,L)}),Yt&&zs(d,S),w}function g(d,v,_,M){if(typeof _=="object"&&_!==null&&_.type===No&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case lc:e:{for(var w=_.key,E=v;E!==null;){if(E.key===w){if(w=_.type,w===No){if(E.tag===7){t(d,E.sibling),v=r(E,_.props.children),v.return=d,d=v;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ts&&Pg(w)===E.type){t(d,E.sibling),v=r(E,_.props),v.ref=Ca(d,E,_),v.return=d,d=v;break e}t(d,E);break}else e(d,E);E=E.sibling}_.type===No?(v=Ys(_.props.children,d.mode,M,_.key),v.return=d,d=v):(M=Eu(_.type,_.key,_.props,null,d.mode,M),M.ref=Ca(d,v,_),M.return=d,d=M)}return o(d);case Io:e:{for(E=_.key;v!==null;){if(v.key===E)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){t(d,v.sibling),v=r(v,_.children||[]),v.return=d,d=v;break e}else{t(d,v);break}else e(d,v);v=v.sibling}v=Mf(_,d.mode,M),v.return=d,d=v}return o(d);case ts:return E=_._init,g(d,v,E(_._payload),M)}if(Ka(_))return m(d,v,_,M);if(wa(_))return y(d,v,_,M);_c(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,v!==null&&v.tag===6?(t(d,v.sibling),v=r(v,_),v.return=d,d=v):(t(d,v),v=yf(_,d.mode,M),v.return=d,d=v),o(d)):t(d,v)}return g}var ia=s_(!0),o_=s_(!1),$u=Ts(null),Ku=null,Ho=null,z0=null;function k0(){z0=Ho=Ku=null}function B0(n){var e=$u.current;Wt($u),n._currentValue=e}function Qd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Jo(n,e){Ku=n,z0=Ho=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(ai=!0),n.firstContext=null)}function ki(n){var e=n._currentValue;if(z0!==n)if(n={context:n,memoizedValue:e,next:null},Ho===null){if(Ku===null)throw Error(Ee(308));Ho=n,Ku.dependencies={lanes:0,firstContext:n}}else Ho=Ho.next=n;return e}var Gs=null;function H0(n){Gs===null?Gs=[n]:Gs.push(n)}function a_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,H0(e)):(t.next=r.next,r.next=t),e.interleaved=t,Br(n,i)}function Br(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var ns=!1;function G0(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function l_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ur(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function gs(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Rt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Br(n,t)}return r=i.interleaved,r===null?(e.next=e,H0(i)):(e.next=r.next,r.next=e),i.interleaved=e,Br(n,t)}function xu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,b0(n,t)}}function Lg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Zu(n,e,t,i){var r=n.updateQueue;ns=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,y=a;switch(h=e,p=t,y.tag){case 1:if(m=y.payload,typeof m=="function"){f=m.call(p,f,h);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,h=typeof m=="function"?m.call(p,f,h):m,h==null)break e;f=en({},f,h);break e;case 2:ns=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Qs|=o,n.lanes=o,n.memoizedState=f}}function Ig(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Ee(191,r));r.call(i)}}}var ec={},pr=Ts(ec),Ll=Ts(ec),Il=Ts(ec);function Vs(n){if(n===ec)throw Error(Ee(174));return n}function V0(n,e){switch(Ht(Il,e),Ht(Ll,n),Ht(pr,ec),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Id(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Id(e,n)}Wt(pr),Ht(pr,e)}function ra(){Wt(pr),Wt(Ll),Wt(Il)}function c_(n){Vs(Il.current);var e=Vs(pr.current),t=Id(e,n.type);e!==t&&(Ht(Ll,n),Ht(pr,t))}function W0(n){Ll.current===n&&(Wt(pr),Wt(Ll))}var Kt=Ts(0);function Ju(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var pf=[];function X0(){for(var n=0;n<pf.length;n++)pf[n]._workInProgressVersionPrimary=null;pf.length=0}var _u=Wr.ReactCurrentDispatcher,mf=Wr.ReactCurrentBatchConfig,Js=0,Qt=null,fn=null,Sn=null,Qu=!1,ul=!1,Nl=0,dw=0;function Dn(){throw Error(Ee(321))}function Y0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ir(n[t],e[t]))return!1;return!0}function q0(n,e,t,i,r,s){if(Js=s,Qt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,_u.current=n===null||n.memoizedState===null?vw:xw,n=t(i,r),ul){s=0;do{if(ul=!1,Nl=0,25<=s)throw Error(Ee(301));s+=1,Sn=fn=null,e.updateQueue=null,_u.current=_w,n=t(i,r)}while(ul)}if(_u.current=ju,e=fn!==null&&fn.next!==null,Js=0,Sn=fn=Qt=null,Qu=!1,e)throw Error(Ee(300));return n}function $0(){var n=Nl!==0;return Nl=0,n}function cr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?Qt.memoizedState=Sn=n:Sn=Sn.next=n,Sn}function Bi(){if(fn===null){var n=Qt.alternate;n=n!==null?n.memoizedState:null}else n=fn.next;var e=Sn===null?Qt.memoizedState:Sn.next;if(e!==null)Sn=e,fn=n;else{if(n===null)throw Error(Ee(310));fn=n,n={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},Sn===null?Qt.memoizedState=Sn=n:Sn=Sn.next=n}return Sn}function Dl(n,e){return typeof e=="function"?e(n):e}function gf(n){var e=Bi(),t=e.queue;if(t===null)throw Error(Ee(311));t.lastRenderedReducer=n;var i=fn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Js&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Qt.lanes|=u,Qs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,ir(i,e.memoizedState)||(ai=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Qt.lanes|=s,Qs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function vf(n){var e=Bi(),t=e.queue;if(t===null)throw Error(Ee(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);ir(s,e.memoizedState)||(ai=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function u_(){}function h_(n,e){var t=Qt,i=Bi(),r=e(),s=!ir(i.memoizedState,r);if(s&&(i.memoizedState=r,ai=!0),i=i.queue,K0(p_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Sn!==null&&Sn.memoizedState.tag&1){if(t.flags|=2048,Ul(9,d_.bind(null,t,i,r,e),void 0,null),En===null)throw Error(Ee(349));Js&30||f_(t,e,r)}return r}function f_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Qt.updateQueue,e===null?(e={lastEffect:null,stores:null},Qt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function d_(n,e,t,i){e.value=t,e.getSnapshot=i,m_(e)&&g_(n)}function p_(n,e,t){return t(function(){m_(e)&&g_(n)})}function m_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ir(n,t)}catch{return!0}}function g_(n){var e=Br(n,1);e!==null&&tr(e,n,1,-1)}function Ng(n){var e=cr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Dl,lastRenderedState:n},e.queue=n,n=n.dispatch=gw.bind(null,Qt,n),[e.memoizedState,n]}function Ul(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Qt.updateQueue,e===null?(e={lastEffect:null,stores:null},Qt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function v_(){return Bi().memoizedState}function yu(n,e,t,i){var r=cr();Qt.flags|=n,r.memoizedState=Ul(1|e,t,void 0,i===void 0?null:i)}function Ph(n,e,t,i){var r=Bi();i=i===void 0?null:i;var s=void 0;if(fn!==null){var o=fn.memoizedState;if(s=o.destroy,i!==null&&Y0(i,o.deps)){r.memoizedState=Ul(e,t,s,i);return}}Qt.flags|=n,r.memoizedState=Ul(1|e,t,s,i)}function Dg(n,e){return yu(8390656,8,n,e)}function K0(n,e){return Ph(2048,8,n,e)}function x_(n,e){return Ph(4,2,n,e)}function __(n,e){return Ph(4,4,n,e)}function y_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function M_(n,e,t){return t=t!=null?t.concat([n]):null,Ph(4,4,y_.bind(null,e,n),t)}function Z0(){}function S_(n,e){var t=Bi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Y0(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function w_(n,e){var t=Bi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Y0(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function E_(n,e,t){return Js&21?(ir(t,e)||(t=Rx(),Qt.lanes|=t,Qs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,ai=!0),n.memoizedState=t)}function pw(n,e){var t=Nt;Nt=t!==0&&4>t?t:4,n(!0);var i=mf.transition;mf.transition={};try{n(!1),e()}finally{Nt=t,mf.transition=i}}function T_(){return Bi().memoizedState}function mw(n,e,t){var i=xs(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},A_(n))b_(e,t);else if(t=a_(n,e,t,i),t!==null){var r=jn();tr(t,n,i,r),C_(t,e,i)}}function gw(n,e,t){var i=xs(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(A_(n))b_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,ir(a,o)){var l=e.interleaved;l===null?(r.next=r,H0(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=a_(n,e,r,i),t!==null&&(r=jn(),tr(t,n,i,r),C_(t,e,i))}}function A_(n){var e=n.alternate;return n===Qt||e!==null&&e===Qt}function b_(n,e){ul=Qu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function C_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,b0(n,t)}}var ju={readContext:ki,useCallback:Dn,useContext:Dn,useEffect:Dn,useImperativeHandle:Dn,useInsertionEffect:Dn,useLayoutEffect:Dn,useMemo:Dn,useReducer:Dn,useRef:Dn,useState:Dn,useDebugValue:Dn,useDeferredValue:Dn,useTransition:Dn,useMutableSource:Dn,useSyncExternalStore:Dn,useId:Dn,unstable_isNewReconciler:!1},vw={readContext:ki,useCallback:function(n,e){return cr().memoizedState=[n,e===void 0?null:e],n},useContext:ki,useEffect:Dg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,yu(4194308,4,y_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return yu(4194308,4,n,e)},useInsertionEffect:function(n,e){return yu(4,2,n,e)},useMemo:function(n,e){var t=cr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=cr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=mw.bind(null,Qt,n),[i.memoizedState,n]},useRef:function(n){var e=cr();return n={current:n},e.memoizedState=n},useState:Ng,useDebugValue:Z0,useDeferredValue:function(n){return cr().memoizedState=n},useTransition:function(){var n=Ng(!1),e=n[0];return n=pw.bind(null,n[1]),cr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Qt,r=cr();if(Yt){if(t===void 0)throw Error(Ee(407));t=t()}else{if(t=e(),En===null)throw Error(Ee(349));Js&30||f_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Dg(p_.bind(null,i,s,n),[n]),i.flags|=2048,Ul(9,d_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=cr(),e=En.identifierPrefix;if(Yt){var t=Ir,i=Lr;t=(i&~(1<<32-er(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Nl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=dw++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},xw={readContext:ki,useCallback:S_,useContext:ki,useEffect:K0,useImperativeHandle:M_,useInsertionEffect:x_,useLayoutEffect:__,useMemo:w_,useReducer:gf,useRef:v_,useState:function(){return gf(Dl)},useDebugValue:Z0,useDeferredValue:function(n){var e=Bi();return E_(e,fn.memoizedState,n)},useTransition:function(){var n=gf(Dl)[0],e=Bi().memoizedState;return[n,e]},useMutableSource:u_,useSyncExternalStore:h_,useId:T_,unstable_isNewReconciler:!1},_w={readContext:ki,useCallback:S_,useContext:ki,useEffect:K0,useImperativeHandle:M_,useInsertionEffect:x_,useLayoutEffect:__,useMemo:w_,useReducer:vf,useRef:v_,useState:function(){return vf(Dl)},useDebugValue:Z0,useDeferredValue:function(n){var e=Bi();return fn===null?e.memoizedState=n:E_(e,fn.memoizedState,n)},useTransition:function(){var n=vf(Dl)[0],e=Bi().memoizedState;return[n,e]},useMutableSource:u_,useSyncExternalStore:h_,useId:T_,unstable_isNewReconciler:!1};function qi(n,e){if(n&&n.defaultProps){e=en({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function jd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:en({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Lh={isMounted:function(n){return(n=n._reactInternals)?oo(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=jn(),r=xs(n),s=Ur(i,r);s.payload=e,t!=null&&(s.callback=t),e=gs(n,s,r),e!==null&&(tr(e,n,r,i),xu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=jn(),r=xs(n),s=Ur(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=gs(n,s,r),e!==null&&(tr(e,n,r,i),xu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=jn(),i=xs(n),r=Ur(t,i);r.tag=2,e!=null&&(r.callback=e),e=gs(n,r,i),e!==null&&(tr(e,n,i,t),xu(e,n,i))}};function Ug(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!bl(t,i)||!bl(r,s):!0}function R_(n,e,t){var i=!1,r=Ms,s=e.contextType;return typeof s=="object"&&s!==null?s=ki(s):(r=ui(e)?Ks:Wn.current,i=e.contextTypes,s=(i=i!=null)?ta(n,r):Ms),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Lh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Fg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Lh.enqueueReplaceState(e,e.state,null)}function ep(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},G0(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ki(s):(s=ui(e)?Ks:Wn.current,r.context=ta(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(jd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Lh.enqueueReplaceState(r,r.state,null),Zu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function sa(n,e){try{var t="",i=e;do t+=qM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function xf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function tp(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var yw=typeof WeakMap=="function"?WeakMap:Map;function P_(n,e,t){t=Ur(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){th||(th=!0,hp=i),tp(n,e)},t}function L_(n,e,t){t=Ur(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){tp(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){tp(n,e),typeof i!="function"&&(vs===null?vs=new Set([this]):vs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Og(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new yw;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=Dw.bind(null,n,e,t),e.then(n,n))}function zg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function kg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Ur(-1,1),e.tag=2,gs(t,e,1))),t.lanes|=1),n)}var Mw=Wr.ReactCurrentOwner,ai=!1;function Qn(n,e,t,i){e.child=n===null?o_(e,null,t,i):ia(e,n.child,t,i)}function Bg(n,e,t,i,r){t=t.render;var s=e.ref;return Jo(e,r),i=q0(n,e,t,i,s,r),t=$0(),n!==null&&!ai?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Hr(n,e,r)):(Yt&&t&&U0(e),e.flags|=1,Qn(n,e,i,r),e.child)}function Hg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!rm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,I_(n,e,s,i,r)):(n=Eu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:bl,t(o,i)&&n.ref===e.ref)return Hr(n,e,r)}return e.flags|=1,n=_s(s,i),n.ref=e.ref,n.return=e,e.child=n}function I_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(bl(s,i)&&n.ref===e.ref)if(ai=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(ai=!0);else return e.lanes=n.lanes,Hr(n,e,r)}return np(n,e,t,i,r)}function N_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(Vo,gi),gi|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ht(Vo,gi),gi|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ht(Vo,gi),gi|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ht(Vo,gi),gi|=i;return Qn(n,e,r,t),e.child}function D_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function np(n,e,t,i,r){var s=ui(t)?Ks:Wn.current;return s=ta(e,s),Jo(e,r),t=q0(n,e,t,i,s,r),i=$0(),n!==null&&!ai?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Hr(n,e,r)):(Yt&&i&&U0(e),e.flags|=1,Qn(n,e,t,r),e.child)}function Gg(n,e,t,i,r){if(ui(t)){var s=!0;Xu(e)}else s=!1;if(Jo(e,r),e.stateNode===null)Mu(n,e),R_(e,t,i),ep(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=ki(c):(c=ui(t)?Ks:Wn.current,c=ta(e,c));var u=t.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Fg(e,o,i,c),ns=!1;var h=e.memoizedState;o.state=h,Zu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||ci.current||ns?(typeof u=="function"&&(jd(e,t,u,i),l=e.memoizedState),(a=ns||Ug(e,t,a,i,h,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,l_(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:qi(e.type,a),o.props=c,f=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ki(l):(l=ui(t)?Ks:Wn.current,l=ta(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&Fg(e,o,i,l),ns=!1,h=e.memoizedState,o.state=h,Zu(e,i,o,r);var m=e.memoizedState;a!==f||h!==m||ci.current||ns?(typeof p=="function"&&(jd(e,t,p,i),m=e.memoizedState),(c=ns||Ug(e,t,c,i,h,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return ip(n,e,t,i,s,r)}function ip(n,e,t,i,r,s){D_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&bg(e,t,!1),Hr(n,e,s);i=e.stateNode,Mw.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=ia(e,n.child,null,s),e.child=ia(e,null,a,s)):Qn(n,e,a,s),e.memoizedState=i.state,r&&bg(e,t,!0),e.child}function U_(n){var e=n.stateNode;e.pendingContext?Ag(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Ag(n,e.context,!1),V0(n,e.containerInfo)}function Vg(n,e,t,i,r){return na(),O0(r),e.flags|=256,Qn(n,e,t,i),e.child}var rp={dehydrated:null,treeContext:null,retryLane:0};function sp(n){return{baseLanes:n,cachePool:null,transitions:null}}function F_(n,e,t){var i=e.pendingProps,r=Kt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ht(Kt,r&1),n===null)return Jd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Dh(o,i,0,null),n=Ys(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=sp(t),e.memoizedState=rp,n):J0(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Sw(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=_s(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=_s(a,s):(s=Ys(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?sp(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=rp,i}return s=n.child,n=s.sibling,i=_s(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function J0(n,e){return e=Dh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function yc(n,e,t,i){return i!==null&&O0(i),ia(e,n.child,null,t),n=J0(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Sw(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=xf(Error(Ee(422))),yc(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Dh({mode:"visible",children:i.children},r,0,null),s=Ys(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ia(e,n.child,null,o),e.child.memoizedState=sp(o),e.memoizedState=rp,s);if(!(e.mode&1))return yc(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ee(419)),i=xf(s,i,void 0),yc(n,e,o,i)}if(a=(o&n.childLanes)!==0,ai||a){if(i=En,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Br(n,r),tr(i,n,r,-1))}return im(),i=xf(Error(Ee(421))),yc(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=Uw.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Si=ms(r.nextSibling),Ei=e,Yt=!0,Ki=null,n!==null&&(Ni[Di++]=Lr,Ni[Di++]=Ir,Ni[Di++]=Zs,Lr=n.id,Ir=n.overflow,Zs=e),e=J0(e,i.children),e.flags|=4096,e)}function Wg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Qd(n.return,e,t)}function _f(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function O_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Qn(n,e,i.children,t),i=Kt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Wg(n,t,e);else if(n.tag===19)Wg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ht(Kt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Ju(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),_f(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Ju(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}_f(e,!0,t,null,s);break;case"together":_f(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Mu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Hr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Qs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Ee(153));if(e.child!==null){for(n=e.child,t=_s(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=_s(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function ww(n,e,t){switch(e.tag){case 3:U_(e),na();break;case 5:c_(e);break;case 1:ui(e.type)&&Xu(e);break;case 4:V0(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ht($u,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ht(Kt,Kt.current&1),e.flags|=128,null):t&e.child.childLanes?F_(n,e,t):(Ht(Kt,Kt.current&1),n=Hr(n,e,t),n!==null?n.sibling:null);Ht(Kt,Kt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return O_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ht(Kt,Kt.current),i)break;return null;case 22:case 23:return e.lanes=0,N_(n,e,t)}return Hr(n,e,t)}var z_,op,k_,B_;z_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};op=function(){};k_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Vs(pr.current);var s=null;switch(t){case"input":r=Cd(n,r),i=Cd(n,i),s=[];break;case"select":r=en({},r,{value:void 0}),i=en({},i,{value:void 0}),s=[];break;case"textarea":r=Ld(n,r),i=Ld(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Vu)}Nd(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(yl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(yl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Gt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};B_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ra(n,e){if(!Yt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Un(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function Ew(n,e,t){var i=e.pendingProps;switch(F0(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(e),null;case 1:return ui(e.type)&&Wu(),Un(e),null;case 3:return i=e.stateNode,ra(),Wt(ci),Wt(Wn),X0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(xc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ki!==null&&(pp(Ki),Ki=null))),op(n,e),Un(e),null;case 5:W0(e);var r=Vs(Il.current);if(t=e.type,n!==null&&e.stateNode!=null)k_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ee(166));return Un(e),null}if(n=Vs(pr.current),xc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[hr]=e,i[Pl]=s,n=(e.mode&1)!==0,t){case"dialog":Gt("cancel",i),Gt("close",i);break;case"iframe":case"object":case"embed":Gt("load",i);break;case"video":case"audio":for(r=0;r<Ja.length;r++)Gt(Ja[r],i);break;case"source":Gt("error",i);break;case"img":case"image":case"link":Gt("error",i),Gt("load",i);break;case"details":Gt("toggle",i);break;case"input":jm(i,s),Gt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Gt("invalid",i);break;case"textarea":tg(i,s),Gt("invalid",i)}Nd(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&vc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&vc(i.textContent,a,n),r=["children",""+a]):yl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Gt("scroll",i)}switch(t){case"input":cc(i),eg(i,s,!0);break;case"textarea":cc(i),ng(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Vu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=px(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[hr]=e,n[Pl]=i,z_(n,e,!1,!1),e.stateNode=n;e:{switch(o=Dd(t,i),t){case"dialog":Gt("cancel",n),Gt("close",n),r=i;break;case"iframe":case"object":case"embed":Gt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ja.length;r++)Gt(Ja[r],n);r=i;break;case"source":Gt("error",n),r=i;break;case"img":case"image":case"link":Gt("error",n),Gt("load",n),r=i;break;case"details":Gt("toggle",n),r=i;break;case"input":jm(n,i),r=Cd(n,i),Gt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=en({},i,{value:void 0}),Gt("invalid",n);break;case"textarea":tg(n,i),r=Ld(n,i),Gt("invalid",n);break;default:r=i}Nd(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?vx(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&mx(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ml(n,l):typeof l=="number"&&Ml(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(yl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Gt("scroll",n):l!=null&&M0(n,s,l,o))}switch(t){case"input":cc(n),eg(n,i,!1);break;case"textarea":cc(n),ng(n);break;case"option":i.value!=null&&n.setAttribute("value",""+ys(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?qo(n,!!i.multiple,s,!1):i.defaultValue!=null&&qo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Vu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Un(e),null;case 6:if(n&&e.stateNode!=null)B_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ee(166));if(t=Vs(Il.current),Vs(pr.current),xc(e)){if(i=e.stateNode,t=e.memoizedProps,i[hr]=e,(s=i.nodeValue!==t)&&(n=Ei,n!==null))switch(n.tag){case 3:vc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&vc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[hr]=e,e.stateNode=i}return Un(e),null;case 13:if(Wt(Kt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&Si!==null&&e.mode&1&&!(e.flags&128))r_(),na(),e.flags|=98560,s=!1;else if(s=xc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Ee(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ee(317));s[hr]=e}else na(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Un(e),s=!1}else Ki!==null&&(pp(Ki),Ki=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Kt.current&1?gn===0&&(gn=3):im())),e.updateQueue!==null&&(e.flags|=4),Un(e),null);case 4:return ra(),op(n,e),n===null&&Cl(e.stateNode.containerInfo),Un(e),null;case 10:return B0(e.type._context),Un(e),null;case 17:return ui(e.type)&&Wu(),Un(e),null;case 19:if(Wt(Kt),s=e.memoizedState,s===null)return Un(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ra(s,!1);else{if(gn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Ju(n),o!==null){for(e.flags|=128,Ra(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ht(Kt,Kt.current&1|2),e.child}n=n.sibling}s.tail!==null&&on()>oa&&(e.flags|=128,i=!0,Ra(s,!1),e.lanes=4194304)}else{if(!i)if(n=Ju(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ra(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Yt)return Un(e),null}else 2*on()-s.renderingStartTime>oa&&t!==1073741824&&(e.flags|=128,i=!0,Ra(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=on(),e.sibling=null,t=Kt.current,Ht(Kt,i?t&1|2:t&1),e):(Un(e),null);case 22:case 23:return nm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?gi&1073741824&&(Un(e),e.subtreeFlags&6&&(e.flags|=8192)):Un(e),null;case 24:return null;case 25:return null}throw Error(Ee(156,e.tag))}function Tw(n,e){switch(F0(e),e.tag){case 1:return ui(e.type)&&Wu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ra(),Wt(ci),Wt(Wn),X0(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return W0(e),null;case 13:if(Wt(Kt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Ee(340));na()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Wt(Kt),null;case 4:return ra(),null;case 10:return B0(e.type._context),null;case 22:case 23:return nm(),null;case 24:return null;default:return null}}var Mc=!1,zn=!1,Aw=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function Go(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){tn(n,e,i)}else t.current=null}function ap(n,e,t){try{t()}catch(i){tn(n,e,i)}}var Xg=!1;function bw(n,e){if(Wd=Bu,n=Xx(),D0(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=n,h=null;t:for(;;){for(var p;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===n)break t;if(h===t&&++c===r&&(a=o),h===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Xd={focusedElem:n,selectionRange:t},Bu=!1,Xe=e;Xe!==null;)if(e=Xe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Xe=n;else for(;Xe!==null;){e=Xe;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,g=m.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:qi(e.type,y),g);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ee(163))}}catch(M){tn(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Xe=n;break}Xe=e.return}return m=Xg,Xg=!1,m}function hl(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&ap(e,t,s)}r=r.next}while(r!==i)}}function Ih(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function lp(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function H_(n){var e=n.alternate;e!==null&&(n.alternate=null,H_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[hr],delete e[Pl],delete e[$d],delete e[cw],delete e[uw])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function G_(n){return n.tag===5||n.tag===3||n.tag===4}function Yg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||G_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function cp(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Vu));else if(i!==4&&(n=n.child,n!==null))for(cp(n,e,t),n=n.sibling;n!==null;)cp(n,e,t),n=n.sibling}function up(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(up(n,e,t),n=n.sibling;n!==null;)up(n,e,t),n=n.sibling}var bn=null,$i=!1;function qr(n,e,t){for(t=t.child;t!==null;)V_(n,e,t),t=t.sibling}function V_(n,e,t){if(dr&&typeof dr.onCommitFiberUnmount=="function")try{dr.onCommitFiberUnmount(Eh,t)}catch{}switch(t.tag){case 5:zn||Go(t,e);case 6:var i=bn,r=$i;bn=null,qr(n,e,t),bn=i,$i=r,bn!==null&&($i?(n=bn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):bn.removeChild(t.stateNode));break;case 18:bn!==null&&($i?(n=bn,t=t.stateNode,n.nodeType===8?ff(n.parentNode,t):n.nodeType===1&&ff(n,t),Tl(n)):ff(bn,t.stateNode));break;case 4:i=bn,r=$i,bn=t.stateNode.containerInfo,$i=!0,qr(n,e,t),bn=i,$i=r;break;case 0:case 11:case 14:case 15:if(!zn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&ap(t,e,o),r=r.next}while(r!==i)}qr(n,e,t);break;case 1:if(!zn&&(Go(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){tn(t,e,a)}qr(n,e,t);break;case 21:qr(n,e,t);break;case 22:t.mode&1?(zn=(i=zn)||t.memoizedState!==null,qr(n,e,t),zn=i):qr(n,e,t);break;default:qr(n,e,t)}}function qg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Aw),e.forEach(function(i){var r=Fw.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Vi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:bn=a.stateNode,$i=!1;break e;case 3:bn=a.stateNode.containerInfo,$i=!0;break e;case 4:bn=a.stateNode.containerInfo,$i=!0;break e}a=a.return}if(bn===null)throw Error(Ee(160));V_(s,o,r),bn=null,$i=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){tn(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)W_(e,n),e=e.sibling}function W_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Vi(e,n),or(n),i&4){try{hl(3,n,n.return),Ih(3,n)}catch(y){tn(n,n.return,y)}try{hl(5,n,n.return)}catch(y){tn(n,n.return,y)}}break;case 1:Vi(e,n),or(n),i&512&&t!==null&&Go(t,t.return);break;case 5:if(Vi(e,n),or(n),i&512&&t!==null&&Go(t,t.return),n.flags&32){var r=n.stateNode;try{Ml(r,"")}catch(y){tn(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&fx(r,s),Dd(a,o);var c=Dd(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?vx(r,f):u==="dangerouslySetInnerHTML"?mx(r,f):u==="children"?Ml(r,f):M0(r,u,f,c)}switch(a){case"input":Rd(r,s);break;case"textarea":dx(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?qo(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?qo(r,!!s.multiple,s.defaultValue,!0):qo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Pl]=s}catch(y){tn(n,n.return,y)}}break;case 6:if(Vi(e,n),or(n),i&4){if(n.stateNode===null)throw Error(Ee(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){tn(n,n.return,y)}}break;case 3:if(Vi(e,n),or(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Tl(e.containerInfo)}catch(y){tn(n,n.return,y)}break;case 4:Vi(e,n),or(n);break;case 13:Vi(e,n),or(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(em=on())),i&4&&qg(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(zn=(c=zn)||u,Vi(e,n),zn=c):Vi(e,n),or(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Xe=n,u=n.child;u!==null;){for(f=Xe=u;Xe!==null;){switch(h=Xe,p=h.child,h.tag){case 0:case 11:case 14:case 15:hl(4,h,h.return);break;case 1:Go(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){tn(i,t,y)}}break;case 5:Go(h,h.return);break;case 22:if(h.memoizedState!==null){Kg(f);continue}}p!==null?(p.return=h,Xe=p):Kg(f)}u=u.sibling}e:for(u=null,f=n;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=gx("display",o))}catch(y){tn(n,n.return,y)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(y){tn(n,n.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Vi(e,n),or(n),i&4&&qg(n);break;case 21:break;default:Vi(e,n),or(n)}}function or(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(G_(t)){var i=t;break e}t=t.return}throw Error(Ee(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ml(r,""),i.flags&=-33);var s=Yg(n);up(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Yg(n);cp(n,a,o);break;default:throw Error(Ee(161))}}catch(l){tn(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Cw(n,e,t){Xe=n,X_(n)}function X_(n,e,t){for(var i=(n.mode&1)!==0;Xe!==null;){var r=Xe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Mc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||zn;a=Mc;var c=zn;if(Mc=o,(zn=l)&&!c)for(Xe=r;Xe!==null;)o=Xe,l=o.child,o.tag===22&&o.memoizedState!==null?Zg(r):l!==null?(l.return=o,Xe=l):Zg(r);for(;s!==null;)Xe=s,X_(s),s=s.sibling;Xe=r,Mc=a,zn=c}$g(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Xe=s):$g(n)}}function $g(n){for(;Xe!==null;){var e=Xe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:zn||Ih(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!zn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:qi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Ig(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Ig(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&Tl(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ee(163))}zn||e.flags&512&&lp(e)}catch(h){tn(e,e.return,h)}}if(e===n){Xe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Xe=t;break}Xe=e.return}}function Kg(n){for(;Xe!==null;){var e=Xe;if(e===n){Xe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Xe=t;break}Xe=e.return}}function Zg(n){for(;Xe!==null;){var e=Xe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Ih(4,e)}catch(l){tn(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){tn(e,r,l)}}var s=e.return;try{lp(e)}catch(l){tn(e,s,l)}break;case 5:var o=e.return;try{lp(e)}catch(l){tn(e,o,l)}}}catch(l){tn(e,e.return,l)}if(e===n){Xe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Xe=a;break}Xe=e.return}}var Rw=Math.ceil,eh=Wr.ReactCurrentDispatcher,Q0=Wr.ReactCurrentOwner,zi=Wr.ReactCurrentBatchConfig,Rt=0,En=null,un=null,Rn=0,gi=0,Vo=Ts(0),gn=0,Fl=null,Qs=0,Nh=0,j0=0,fl=null,oi=null,em=0,oa=1/0,Ar=null,th=!1,hp=null,vs=null,Sc=!1,ls=null,nh=0,dl=0,fp=null,Su=-1,wu=0;function jn(){return Rt&6?on():Su!==-1?Su:Su=on()}function xs(n){return n.mode&1?Rt&2&&Rn!==0?Rn&-Rn:fw.transition!==null?(wu===0&&(wu=Rx()),wu):(n=Nt,n!==0||(n=window.event,n=n===void 0?16:Fx(n.type)),n):1}function tr(n,e,t,i){if(50<dl)throw dl=0,fp=null,Error(Ee(185));Jl(n,t,i),(!(Rt&2)||n!==En)&&(n===En&&(!(Rt&2)&&(Nh|=t),gn===4&&ss(n,Rn)),hi(n,i),t===1&&Rt===0&&!(e.mode&1)&&(oa=on()+500,Rh&&As()))}function hi(n,e){var t=n.callbackNode;fS(n,e);var i=ku(n,n===En?Rn:0);if(i===0)t!==null&&sg(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&sg(t),e===1)n.tag===0?hw(Jg.bind(null,n)):t_(Jg.bind(null,n)),aw(function(){!(Rt&6)&&As()}),t=null;else{switch(Px(i)){case 1:t=A0;break;case 4:t=bx;break;case 16:t=zu;break;case 536870912:t=Cx;break;default:t=zu}t=j_(t,Y_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Y_(n,e){if(Su=-1,wu=0,Rt&6)throw Error(Ee(327));var t=n.callbackNode;if(Qo()&&n.callbackNode!==t)return null;var i=ku(n,n===En?Rn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=ih(n,i);else{e=i;var r=Rt;Rt|=2;var s=$_();(En!==n||Rn!==e)&&(Ar=null,oa=on()+500,Xs(n,e));do try{Iw();break}catch(a){q_(n,a)}while(!0);k0(),eh.current=s,Rt=r,un!==null?e=0:(En=null,Rn=0,e=gn)}if(e!==0){if(e===2&&(r=kd(n),r!==0&&(i=r,e=dp(n,r))),e===1)throw t=Fl,Xs(n,0),ss(n,i),hi(n,on()),t;if(e===6)ss(n,i);else{if(r=n.current.alternate,!(i&30)&&!Pw(r)&&(e=ih(n,i),e===2&&(s=kd(n),s!==0&&(i=s,e=dp(n,s))),e===1))throw t=Fl,Xs(n,0),ss(n,i),hi(n,on()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Ee(345));case 2:ks(n,oi,Ar);break;case 3:if(ss(n,i),(i&130023424)===i&&(e=em+500-on(),10<e)){if(ku(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){jn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=qd(ks.bind(null,n,oi,Ar),e);break}ks(n,oi,Ar);break;case 4:if(ss(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-er(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=on()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Rw(i/1960))-i,10<i){n.timeoutHandle=qd(ks.bind(null,n,oi,Ar),i);break}ks(n,oi,Ar);break;case 5:ks(n,oi,Ar);break;default:throw Error(Ee(329))}}}return hi(n,on()),n.callbackNode===t?Y_.bind(null,n):null}function dp(n,e){var t=fl;return n.current.memoizedState.isDehydrated&&(Xs(n,e).flags|=256),n=ih(n,e),n!==2&&(e=oi,oi=t,e!==null&&pp(e)),n}function pp(n){oi===null?oi=n:oi.push.apply(oi,n)}function Pw(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!ir(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ss(n,e){for(e&=~j0,e&=~Nh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-er(e),i=1<<t;n[t]=-1,e&=~i}}function Jg(n){if(Rt&6)throw Error(Ee(327));Qo();var e=ku(n,0);if(!(e&1))return hi(n,on()),null;var t=ih(n,e);if(n.tag!==0&&t===2){var i=kd(n);i!==0&&(e=i,t=dp(n,i))}if(t===1)throw t=Fl,Xs(n,0),ss(n,e),hi(n,on()),t;if(t===6)throw Error(Ee(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ks(n,oi,Ar),hi(n,on()),null}function tm(n,e){var t=Rt;Rt|=1;try{return n(e)}finally{Rt=t,Rt===0&&(oa=on()+500,Rh&&As())}}function js(n){ls!==null&&ls.tag===0&&!(Rt&6)&&Qo();var e=Rt;Rt|=1;var t=zi.transition,i=Nt;try{if(zi.transition=null,Nt=1,n)return n()}finally{Nt=i,zi.transition=t,Rt=e,!(Rt&6)&&As()}}function nm(){gi=Vo.current,Wt(Vo)}function Xs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,ow(t)),un!==null)for(t=un.return;t!==null;){var i=t;switch(F0(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Wu();break;case 3:ra(),Wt(ci),Wt(Wn),X0();break;case 5:W0(i);break;case 4:ra();break;case 13:Wt(Kt);break;case 19:Wt(Kt);break;case 10:B0(i.type._context);break;case 22:case 23:nm()}t=t.return}if(En=n,un=n=_s(n.current,null),Rn=gi=e,gn=0,Fl=null,j0=Nh=Qs=0,oi=fl=null,Gs!==null){for(e=0;e<Gs.length;e++)if(t=Gs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Gs=null}return n}function q_(n,e){do{var t=un;try{if(k0(),_u.current=ju,Qu){for(var i=Qt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Qu=!1}if(Js=0,Sn=fn=Qt=null,ul=!1,Nl=0,Q0.current=null,t===null||t.return===null){gn=1,Fl=e,un=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Rn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=zg(o);if(p!==null){p.flags&=-257,kg(p,o,a,s,e),p.mode&1&&Og(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){Og(s,c,e),im();break e}l=Error(Ee(426))}}else if(Yt&&a.mode&1){var g=zg(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),kg(g,o,a,s,e),O0(sa(l,a));break e}}s=l=sa(l,a),gn!==4&&(gn=2),fl===null?fl=[s]:fl.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=P_(s,l,e);Lg(s,d);break e;case 1:a=l;var v=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(vs===null||!vs.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=L_(s,a,e);Lg(s,M);break e}}s=s.return}while(s!==null)}Z_(t)}catch(w){e=w,un===t&&t!==null&&(un=t=t.return);continue}break}while(!0)}function $_(){var n=eh.current;return eh.current=ju,n===null?ju:n}function im(){(gn===0||gn===3||gn===2)&&(gn=4),En===null||!(Qs&268435455)&&!(Nh&268435455)||ss(En,Rn)}function ih(n,e){var t=Rt;Rt|=2;var i=$_();(En!==n||Rn!==e)&&(Ar=null,Xs(n,e));do try{Lw();break}catch(r){q_(n,r)}while(!0);if(k0(),Rt=t,eh.current=i,un!==null)throw Error(Ee(261));return En=null,Rn=0,gn}function Lw(){for(;un!==null;)K_(un)}function Iw(){for(;un!==null&&!iS();)K_(un)}function K_(n){var e=Q_(n.alternate,n,gi);n.memoizedProps=n.pendingProps,e===null?Z_(n):un=e,Q0.current=null}function Z_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=Tw(t,e),t!==null){t.flags&=32767,un=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{gn=6,un=null;return}}else if(t=Ew(t,e,gi),t!==null){un=t;return}if(e=e.sibling,e!==null){un=e;return}un=e=n}while(e!==null);gn===0&&(gn=5)}function ks(n,e,t){var i=Nt,r=zi.transition;try{zi.transition=null,Nt=1,Nw(n,e,t,i)}finally{zi.transition=r,Nt=i}return null}function Nw(n,e,t,i){do Qo();while(ls!==null);if(Rt&6)throw Error(Ee(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Ee(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(dS(n,s),n===En&&(un=En=null,Rn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Sc||(Sc=!0,j_(zu,function(){return Qo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=zi.transition,zi.transition=null;var o=Nt;Nt=1;var a=Rt;Rt|=4,Q0.current=null,bw(n,t),W_(t,n),jS(Xd),Bu=!!Wd,Xd=Wd=null,n.current=t,Cw(t),rS(),Rt=a,Nt=o,zi.transition=s}else n.current=t;if(Sc&&(Sc=!1,ls=n,nh=r),s=n.pendingLanes,s===0&&(vs=null),aS(t.stateNode),hi(n,on()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(th)throw th=!1,n=hp,hp=null,n;return nh&1&&n.tag!==0&&Qo(),s=n.pendingLanes,s&1?n===fp?dl++:(dl=0,fp=n):dl=0,As(),null}function Qo(){if(ls!==null){var n=Px(nh),e=zi.transition,t=Nt;try{if(zi.transition=null,Nt=16>n?16:n,ls===null)var i=!1;else{if(n=ls,ls=null,nh=0,Rt&6)throw Error(Ee(331));var r=Rt;for(Rt|=4,Xe=n.current;Xe!==null;){var s=Xe,o=s.child;if(Xe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Xe=c;Xe!==null;){var u=Xe;switch(u.tag){case 0:case 11:case 15:hl(8,u,s)}var f=u.child;if(f!==null)f.return=u,Xe=f;else for(;Xe!==null;){u=Xe;var h=u.sibling,p=u.return;if(H_(u),u===c){Xe=null;break}if(h!==null){h.return=p,Xe=h;break}Xe=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}Xe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Xe=o;else e:for(;Xe!==null;){if(s=Xe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:hl(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Xe=d;break e}Xe=s.return}}var v=n.current;for(Xe=v;Xe!==null;){o=Xe;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Xe=_;else e:for(o=v;Xe!==null;){if(a=Xe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ih(9,a)}}catch(w){tn(a,a.return,w)}if(a===o){Xe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Xe=M;break e}Xe=a.return}}if(Rt=r,As(),dr&&typeof dr.onPostCommitFiberRoot=="function")try{dr.onPostCommitFiberRoot(Eh,n)}catch{}i=!0}return i}finally{Nt=t,zi.transition=e}}return!1}function Qg(n,e,t){e=sa(t,e),e=P_(n,e,1),n=gs(n,e,1),e=jn(),n!==null&&(Jl(n,1,e),hi(n,e))}function tn(n,e,t){if(n.tag===3)Qg(n,n,t);else for(;e!==null;){if(e.tag===3){Qg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(vs===null||!vs.has(i))){n=sa(t,n),n=L_(e,n,1),e=gs(e,n,1),n=jn(),e!==null&&(Jl(e,1,n),hi(e,n));break}}e=e.return}}function Dw(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=jn(),n.pingedLanes|=n.suspendedLanes&t,En===n&&(Rn&t)===t&&(gn===4||gn===3&&(Rn&130023424)===Rn&&500>on()-em?Xs(n,0):j0|=t),hi(n,e)}function J_(n,e){e===0&&(n.mode&1?(e=fc,fc<<=1,!(fc&130023424)&&(fc=4194304)):e=1);var t=jn();n=Br(n,e),n!==null&&(Jl(n,e,t),hi(n,t))}function Uw(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),J_(n,t)}function Fw(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Ee(314))}i!==null&&i.delete(e),J_(n,t)}var Q_;Q_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ci.current)ai=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return ai=!1,ww(n,e,t);ai=!!(n.flags&131072)}else ai=!1,Yt&&e.flags&1048576&&n_(e,qu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Mu(n,e),n=e.pendingProps;var r=ta(e,Wn.current);Jo(e,t),r=q0(null,e,i,n,r,t);var s=$0();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ui(i)?(s=!0,Xu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,G0(e),r.updater=Lh,e.stateNode=r,r._reactInternals=e,ep(e,i,n,t),e=ip(null,e,i,!0,s,t)):(e.tag=0,Yt&&s&&U0(e),Qn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Mu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=zw(i),n=qi(i,n),r){case 0:e=np(null,e,i,n,t);break e;case 1:e=Gg(null,e,i,n,t);break e;case 11:e=Bg(null,e,i,n,t);break e;case 14:e=Hg(null,e,i,qi(i.type,n),t);break e}throw Error(Ee(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:qi(i,r),np(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:qi(i,r),Gg(n,e,i,r,t);case 3:e:{if(U_(e),n===null)throw Error(Ee(387));i=e.pendingProps,s=e.memoizedState,r=s.element,l_(n,e),Zu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=sa(Error(Ee(423)),e),e=Vg(n,e,i,t,r);break e}else if(i!==r){r=sa(Error(Ee(424)),e),e=Vg(n,e,i,t,r);break e}else for(Si=ms(e.stateNode.containerInfo.firstChild),Ei=e,Yt=!0,Ki=null,t=o_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(na(),i===r){e=Hr(n,e,t);break e}Qn(n,e,i,t)}e=e.child}return e;case 5:return c_(e),n===null&&Jd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Yd(i,r)?o=null:s!==null&&Yd(i,s)&&(e.flags|=32),D_(n,e),Qn(n,e,o,t),e.child;case 6:return n===null&&Jd(e),null;case 13:return F_(n,e,t);case 4:return V0(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ia(e,null,i,t):Qn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:qi(i,r),Bg(n,e,i,r,t);case 7:return Qn(n,e,e.pendingProps,t),e.child;case 8:return Qn(n,e,e.pendingProps.children,t),e.child;case 12:return Qn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ht($u,i._currentValue),i._currentValue=o,s!==null)if(ir(s.value,o)){if(s.children===r.children&&!ci.current){e=Hr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ur(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Qd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ee(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Qd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Qn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Jo(e,t),r=ki(r),i=i(r),e.flags|=1,Qn(n,e,i,t),e.child;case 14:return i=e.type,r=qi(i,e.pendingProps),r=qi(i.type,r),Hg(n,e,i,r,t);case 15:return I_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:qi(i,r),Mu(n,e),e.tag=1,ui(i)?(n=!0,Xu(e)):n=!1,Jo(e,t),R_(e,i,r),ep(e,i,r,t),ip(null,e,i,!0,n,t);case 19:return O_(n,e,t);case 22:return N_(n,e,t)}throw Error(Ee(156,e.tag))};function j_(n,e){return Ax(n,e)}function Ow(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fi(n,e,t,i){return new Ow(n,e,t,i)}function rm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function zw(n){if(typeof n=="function")return rm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===w0)return 11;if(n===E0)return 14}return 2}function _s(n,e){var t=n.alternate;return t===null?(t=Fi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Eu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")rm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case No:return Ys(t.children,r,s,e);case S0:o=8,r|=8;break;case Ed:return n=Fi(12,t,e,r|2),n.elementType=Ed,n.lanes=s,n;case Td:return n=Fi(13,t,e,r),n.elementType=Td,n.lanes=s,n;case Ad:return n=Fi(19,t,e,r),n.elementType=Ad,n.lanes=s,n;case cx:return Dh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case ax:o=10;break e;case lx:o=9;break e;case w0:o=11;break e;case E0:o=14;break e;case ts:o=16,i=null;break e}throw Error(Ee(130,n==null?n:typeof n,""))}return e=Fi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ys(n,e,t,i){return n=Fi(7,n,i,e),n.lanes=t,n}function Dh(n,e,t,i){return n=Fi(22,n,i,e),n.elementType=cx,n.lanes=t,n.stateNode={isHidden:!1},n}function yf(n,e,t){return n=Fi(6,n,null,e),n.lanes=t,n}function Mf(n,e,t){return e=Fi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function kw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ef(0),this.expirationTimes=ef(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ef(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function sm(n,e,t,i,r,s,o,a,l){return n=new kw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Fi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},G0(s),n}function Bw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Io,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ey(n){if(!n)return Ms;n=n._reactInternals;e:{if(oo(n)!==n||n.tag!==1)throw Error(Ee(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ui(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ee(171))}if(n.tag===1){var t=n.type;if(ui(t))return e_(n,t,e)}return e}function ty(n,e,t,i,r,s,o,a,l){return n=sm(t,i,!0,n,r,s,o,a,l),n.context=ey(null),t=n.current,i=jn(),r=xs(t),s=Ur(i,r),s.callback=e??null,gs(t,s,r),n.current.lanes=r,Jl(n,r,i),hi(n,i),n}function Uh(n,e,t,i){var r=e.current,s=jn(),o=xs(r);return t=ey(t),e.context===null?e.context=t:e.pendingContext=t,e=Ur(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=gs(r,e,o),n!==null&&(tr(n,r,o,s),xu(n,r,o)),o}function rh(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function jg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function om(n,e){jg(n,e),(n=n.alternate)&&jg(n,e)}function Hw(){return null}var ny=typeof reportError=="function"?reportError:function(n){console.error(n)};function am(n){this._internalRoot=n}Fh.prototype.render=am.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Ee(409));Uh(n,e,null,null)};Fh.prototype.unmount=am.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;js(function(){Uh(null,n,null,null)}),e[kr]=null}};function Fh(n){this._internalRoot=n}Fh.prototype.unstable_scheduleHydration=function(n){if(n){var e=Nx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<rs.length&&e!==0&&e<rs[t].priority;t++);rs.splice(t,0,n),t===0&&Ux(n)}};function lm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Oh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function ev(){}function Gw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=rh(o);s.call(c)}}var o=ty(e,i,n,0,null,!1,!1,"",ev);return n._reactRootContainer=o,n[kr]=o.current,Cl(n.nodeType===8?n.parentNode:n),js(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=rh(l);a.call(c)}}var l=sm(n,0,!1,null,null,!1,!1,"",ev);return n._reactRootContainer=l,n[kr]=l.current,Cl(n.nodeType===8?n.parentNode:n),js(function(){Uh(e,l,t,i)}),l}function zh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=rh(o);a.call(l)}}Uh(e,o,n,r)}else o=Gw(t,e,n,r,i);return rh(o)}Lx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Za(e.pendingLanes);t!==0&&(b0(e,t|1),hi(e,on()),!(Rt&6)&&(oa=on()+500,As()))}break;case 13:js(function(){var i=Br(n,1);if(i!==null){var r=jn();tr(i,n,1,r)}}),om(n,1)}};C0=function(n){if(n.tag===13){var e=Br(n,134217728);if(e!==null){var t=jn();tr(e,n,134217728,t)}om(n,134217728)}};Ix=function(n){if(n.tag===13){var e=xs(n),t=Br(n,e);if(t!==null){var i=jn();tr(t,n,e,i)}om(n,e)}};Nx=function(){return Nt};Dx=function(n,e){var t=Nt;try{return Nt=n,e()}finally{Nt=t}};Fd=function(n,e,t){switch(e){case"input":if(Rd(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Ch(i);if(!r)throw Error(Ee(90));hx(i),Rd(i,r)}}}break;case"textarea":dx(n,t);break;case"select":e=t.value,e!=null&&qo(n,!!t.multiple,e,!1)}};yx=tm;Mx=js;var Vw={usingClientEntryPoint:!1,Events:[jl,Oo,Ch,xx,_x,tm]},Pa={findFiberByHostInstance:Hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ww={bundleType:Pa.bundleType,version:Pa.version,rendererPackageName:Pa.rendererPackageName,rendererConfig:Pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Wr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Ex(n),n===null?null:n.stateNode},findFiberByHostInstance:Pa.findFiberByHostInstance||Hw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wc.isDisabled&&wc.supportsFiber)try{Eh=wc.inject(Ww),dr=wc}catch{}}bi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vw;bi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!lm(e))throw Error(Ee(200));return Bw(n,e,null,t)};bi.createRoot=function(n,e){if(!lm(n))throw Error(Ee(299));var t=!1,i="",r=ny;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=sm(n,1,!1,null,null,t,!1,i,r),n[kr]=e.current,Cl(n.nodeType===8?n.parentNode:n),new am(e)};bi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Ee(188)):(n=Object.keys(n).join(","),Error(Ee(268,n)));return n=Ex(e),n=n===null?null:n.stateNode,n};bi.flushSync=function(n){return js(n)};bi.hydrate=function(n,e,t){if(!Oh(e))throw Error(Ee(200));return zh(null,n,e,!0,t)};bi.hydrateRoot=function(n,e,t){if(!lm(n))throw Error(Ee(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=ny;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=ty(e,null,n,1,t??null,r,!1,s,o),n[kr]=e.current,Cl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Fh(e)};bi.render=function(n,e,t){if(!Oh(e))throw Error(Ee(200));return zh(null,n,e,!1,t)};bi.unmountComponentAtNode=function(n){if(!Oh(n))throw Error(Ee(40));return n._reactRootContainer?(js(function(){zh(null,null,n,!1,function(){n._reactRootContainer=null,n[kr]=null})}),!0):!1};bi.unstable_batchedUpdates=tm;bi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Oh(t))throw Error(Ee(200));if(n==null||n._reactInternals===void 0)throw Error(Ee(38));return zh(n,e,t,!1,i)};bi.version="18.3.1-next-f1338f8080-20240426";function iy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(iy)}catch(n){console.error(n)}}iy(),ix.exports=bi;var Xw=ix.exports,ry,tv=Xw;ry=tv.createRoot,tv.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cm="187",Yw=0,nv=1,qw=2,Tu=1,sy=2,Qa=3,eo=0,Gn=1,mn=2,qs=0,pl=1,rr=2,iv=3,rv=4,$w=5,Lo=100,Kw=101,Zw=102,Jw=103,Qw=104,jw=200,e2=201,t2=202,n2=203,oy=204,ay=205,i2=206,r2=207,s2=208,o2=209,a2=210,l2=211,c2=212,u2=213,h2=214,mp=0,gp=1,vp=2,Ol=3,xp=4,_p=5,yp=6,Mp=7,kh=0,f2=1,d2=2,Fr=0,um=1,hm=2,fm=3,Bh=4,dm=5,pm=6,mm=7,ly=300,aa=301,zl=302,Sf=303,wf=304,kl=1e3,Nr=1001,Sp=1002,Cn=1003,p2=1004,Ec=1005,li=1006,Ef=1007,cs=1008,Mi=1009,cy=1010,uy=1011,Bl=1012,gm=1013,vr=1014,Qi=1015,ei=1016,vm=1017,xm=1018,la=1020,hy=35902,fy=35899,dy=1021,py=1022,fr=1023,Ss=1026,us=1027,_m=1028,ym=1029,to=1030,Mm=1031,Sm=1033,Au=33776,bu=33777,Cu=33778,Ru=33779,wp=35840,Ep=35841,Tp=35842,Ap=35843,bp=36196,Cp=37492,Rp=37496,Pp=37488,Lp=37489,sh=37490,Ip=37491,Np=37808,Dp=37809,Up=37810,Fp=37811,Op=37812,zp=37813,kp=37814,Bp=37815,Hp=37816,Gp=37817,Vp=37818,Wp=37819,Xp=37820,Yp=37821,qp=36492,$p=36494,Kp=36495,Zp=36283,Jp=36284,oh=36285,Qp=36286,m2=3200,ca=0,g2=1,os="",vi="srgb",ah="srgb-linear",lh="linear",Lt="srgb",Tf=7680,v2=519,x2=512,_2=513,y2=514,my=515,M2=516,S2=517,gy=518,vy=519,xy=35044,sv="300 es",ji=2e3,Hl=2001;function w2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ch(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function E2(){const n=ch("canvas");return n.style.display="block",n}const ov={};function uh(...n){const e="THREE."+n.shift();console.log(e,...n)}function _y(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=_y(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function bt(...n){n=_y(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Pu(...n){const e=n.join(" ");e in ov||(ov[e]=!0,st(...n))}function T2(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const A2={[mp]:mp,[vp]:yp,[xp]:xp,[Ol]:_p,[gp]:gp,[yp]:vp,[Mp]:Mp,[_p]:Ol};class ao{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=Math.PI/180,jp=180/Math.PI;function bs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function b2(n,e){return(n%e+e)%e}function bf(n,e,t){return(1-t)*n+t*e}function C2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yy(n,e){if(e.constructor===Float32Array)return n;const t=Hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function My(n,e){if(e.constructor===Float32Array)return n;const t=Hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Hm=class Hm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hm.prototype.isVector2=!0;let de=Hm;class Hi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(f!==y||l!==h||c!==p||u!==m){let g=l*h+c*p+u*m+f*y;g<0&&(h=-h,p=-p,m=-m,y=-y,g=-g);let d=1-a;if(g<.9995){const v=Math.acos(g),_=Math.sin(v);d=Math.sin(d*v)/_,a=Math.sin(a*v)/_,l=l*d+h*a,c=c*d+p*a,u=u*d+m*a,f=f*d+y*a}else{l=l*d+h*a,c=c*d+p*a,u=u*d+m*a,f=f*d+y*a;const v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*p-c*h,e[t+1]=l*m+u*h+c*f-a*p,e[t+2]=c*m+u*p+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"YXZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"ZXY":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"ZYX":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"YZX":this._x=h*u*f+c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f-h*p*m;break;case"XZY":this._x=h*u*f-c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f+h*p*m;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gm=class Gm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(av.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(av.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cf.copy(this).projectOnVector(e),this.sub(Cf)}reflect(e){return this.sub(Cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gm.prototype.isVector3=!0;let O=Gm;const Cf=new O,av=new Hi,Vm=class Vm{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],m=i[8],y=r[0],g=r[3],d=r[6],v=r[1],_=r[4],M=r[7],w=r[2],E=r[5],x=r[8];return s[0]=o*y+a*v+l*w,s[3]=o*g+a*_+l*E,s[6]=o*d+a*M+l*x,s[1]=c*y+u*v+f*w,s[4]=c*g+u*_+f*E,s[7]=c*d+u*M+f*x,s[2]=h*y+p*v+m*w,s[5]=h*g+p*_+m*E,s[8]=h*d+p*M+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,m=t*f+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=f*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=h*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Pu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rf.makeScale(e,t)),this}rotate(e){return Pu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rf.makeRotation(-e)),this}translate(e,t){return Pu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vm.prototype.isMatrix3=!0;let ht=Vm;const Rf=new ht,lv=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cv=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R2(){const n={enabled:!0,workingColorSpace:ah,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(r.r=jo(r.r),r.g=jo(r.g),r.b=jo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===os?lh:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ah]:{primaries:e,whitePoint:i,transfer:lh,toXYZ:lv,fromXYZ:cv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:lv,fromXYZ:cv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}const Et=R2();function Or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let uo;class P2{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{uo===void 0&&(uo=ch("canvas")),uo.width=e.width,uo.height=e.height;const r=uo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=uo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ch("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Or(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Or(t[i]/255)*255):t[i]=Or(t[i]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let L2=0;class wm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pf(r[o].image)):s.push(Pf(r[o]))}else s=Pf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?P2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}let I2=0;const Lf=new O;class Vn extends ao{constructor(e=Vn.DEFAULT_IMAGE,t=Vn.DEFAULT_MAPPING,i=Nr,r=Nr,s=li,o=cs,a=fr,l=Mi,c=Vn.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=bs(),this.name="",this.source=new wm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lf).x}get height(){return this.source.getSize(Lf).y}get depth(){return this.source.getSize(Lf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ly)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kl:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case Sp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kl:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case Sp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=ly;Vn.DEFAULT_ANISOTROPY=1;const Wm=class Wm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],m=l[9],y=l[2],g=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,M=(p+1)/2,w=(d+1)/2,E=(u+h)/4,x=(f+y)/4,S=(m+g)/4;return _>M&&_>w?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=x/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=x/s,r=S/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wm.prototype.isVector4=!0;let Zt=Wm;class N2 extends ao{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Vn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new wm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends N2{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Sy extends Vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class D2 extends Vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Sh=class Sh{constructor(e,t,i,r,s,o,a,l,c,u,f,h,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,p,m,y,g)}set(e,t,i,r,s,o,a,l,c,u,f,h,p,m,y,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=m,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sh().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ho.setFromMatrixColumn(e,0).length(),s=1/ho.setFromMatrixColumn(e,1).length(),o=1/ho.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*f,m=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,m=c*u,y=c*f;t[0]=h+y*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,m=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*f,m=a*u,y=a*f;t[0]=l*u,t[4]=m*c-p,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=m*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+m,t[10]=h-y*f}else if(e.order==="XZY"){const h=o*l,p=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U2,e,F2)}lookAt(e,t,i){const r=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),$r.crossVectors(i,pi),$r.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),$r.crossVectors(i,pi)),$r.normalize(),Tc.crossVectors(pi,$r),r[0]=$r.x,r[4]=Tc.x,r[8]=pi.x,r[1]=$r.y,r[5]=Tc.y,r[9]=pi.y,r[2]=$r.z,r[6]=Tc.z,r[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],m=i[2],y=i[6],g=i[10],d=i[14],v=i[3],_=i[7],M=i[11],w=i[15],E=r[0],x=r[4],S=r[8],R=r[12],C=r[1],U=r[5],L=r[9],D=r[13],b=r[2],P=r[6],z=r[10],k=r[14],G=r[3],F=r[7],W=r[11],q=r[15];return s[0]=o*E+a*C+l*b+c*G,s[4]=o*x+a*U+l*P+c*F,s[8]=o*S+a*L+l*z+c*W,s[12]=o*R+a*D+l*k+c*q,s[1]=u*E+f*C+h*b+p*G,s[5]=u*x+f*U+h*P+p*F,s[9]=u*S+f*L+h*z+p*W,s[13]=u*R+f*D+h*k+p*q,s[2]=m*E+y*C+g*b+d*G,s[6]=m*x+y*U+g*P+d*F,s[10]=m*S+y*L+g*z+d*W,s[14]=m*R+y*D+g*k+d*q,s[3]=v*E+_*C+M*b+w*G,s[7]=v*x+_*U+M*P+w*F,s[11]=v*S+_*L+M*z+w*W,s[15]=v*R+_*D+M*k+w*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],m=e[3],y=e[7],g=e[11],d=e[15],v=l*p-c*h,_=a*p-c*f,M=a*h-l*f,w=o*p-c*u,E=o*h-l*u,x=o*f-a*u;return t*(y*v-g*_+d*M)-i*(m*v-g*w+d*E)+r*(m*_-y*w+d*x)-s*(m*M-y*E+g*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],m=e[12],y=e[13],g=e[14],d=e[15],v=t*a-i*o,_=t*l-r*o,M=t*c-s*o,w=i*l-r*a,E=i*c-s*a,x=r*c-s*l,S=u*y-f*m,R=u*g-h*m,C=u*d-p*m,U=f*g-h*y,L=f*d-p*y,D=h*d-p*g,b=v*D-_*L+M*U+w*C-E*R+x*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/b;return e[0]=(a*D-l*L+c*U)*P,e[1]=(r*L-i*D-s*U)*P,e[2]=(y*x-g*E+d*w)*P,e[3]=(h*E-f*x-p*w)*P,e[4]=(l*C-o*D-c*R)*P,e[5]=(t*D-r*C+s*R)*P,e[6]=(g*M-m*x-d*_)*P,e[7]=(u*x-h*M+p*_)*P,e[8]=(o*L-a*C+c*S)*P,e[9]=(i*C-t*L-s*S)*P,e[10]=(m*E-y*M+d*v)*P,e[11]=(f*M-u*E-p*v)*P,e[12]=(a*R-o*U-l*S)*P,e[13]=(t*U-i*R+r*S)*P,e[14]=(y*_-m*w-g*v)*P,e[15]=(u*w-f*_+h*v)*P,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,m=s*f,y=o*u,g=o*f,d=a*f,v=l*c,_=l*u,M=l*f,w=i.x,E=i.y,x=i.z;return r[0]=(1-(y+d))*w,r[1]=(p+M)*w,r[2]=(m-_)*w,r[3]=0,r[4]=(p-M)*E,r[5]=(1-(h+d))*E,r[6]=(g+v)*E,r[7]=0,r[8]=(m+_)*x,r[9]=(g-v)*x,r[10]=(1-(h+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ho.set(r[0],r[1],r[2]).length();const a=ho.set(r[4],r[5],r[6]).length(),l=ho.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Wi.copy(this);const c=1/o,u=1/a,f=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=f,Wi.elements[9]*=f,Wi.elements[10]*=f,t.setFromRotationMatrix(Wi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ji,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===ji)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Hl)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ji,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===ji)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===Hl)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Sh.prototype.isMatrix4=!0;let Tt=Sh;const ho=new O,Wi=new Tt,U2=new O(0,0,0),F2=new O(1,1,1),$r=new O,Tc=new O,pi=new O,uv=new Tt,hv=new Hi;class Ai{constructor(e=0,t=0,i=0,r=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hv.setFromEuler(this),this.setFromQuaternion(hv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class Em{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let O2=0;const fv=new O,fo=new Hi,yr=new Tt,Ac=new O,La=new O,z2=new O,k2=new Hi,dv=new O(1,0,0),pv=new O(0,1,0),mv=new O(0,0,1),gv={type:"added"},B2={type:"removed"},po={type:"childadded",child:null},If={type:"childremoved",child:null};class jt extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new O,t=new Ai,i=new Hi,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ht}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Em,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(dv,e)}rotateY(e){return this.rotateOnAxis(pv,e)}rotateZ(e){return this.rotateOnAxis(mv,e)}translateOnAxis(e,t){return fv.copy(e).applyQuaternion(this.quaternion),this.position.add(fv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dv,e)}translateY(e){return this.translateOnAxis(pv,e)}translateZ(e){return this.translateOnAxis(mv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ac.copy(e):Ac.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(La,Ac,this.up):yr.lookAt(Ac,La,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),fo.setFromRotationMatrix(yr),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gv),po.child=e,this.dispatchEvent(po),po.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B2),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gv),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,z2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,k2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}jt.DEFAULT_UP=new O(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class It extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const H2={type:"move"};class Nf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,i),d=this._getHandJoint(c,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const wy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kr={h:0,s:0,l:0},bc={h:0,s:0,l:0};function Df(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Pe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Et.workingColorSpace){if(e=b2(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Df(o,s,e+1/3),this.g=Df(o,s,e),this.b=Df(o,s,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=vi){function i(s){s!==void 0&&parseFloat(s)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){const i=wy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}copyLinearToSRGB(e){return this.r=jo(e.r),this.g=jo(e.g),this.b=jo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Et.workingToColorSpace(On.copy(this),e),Math.round(yt(On.r*255,0,255))*65536+Math.round(yt(On.g*255,0,255))*256+Math.round(yt(On.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(On.copy(this),t);const i=On.r,r=On.g,s=On.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=vi){Et.workingToColorSpace(On.copy(this),e);const t=On.r,i=On.g,r=On.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Kr),this.setHSL(Kr.h+e,Kr.s+t,Kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kr),e.getHSL(bc);const i=bf(Kr.h,bc.h,t),r=bf(Kr.s,bc.s,t),s=bf(Kr.l,bc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Pe;Pe.NAMES=wy;class Tm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new Tm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Am extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Xi=new O,Mr=new O,Uf=new O,Sr=new O,mo=new O,go=new O,vv=new O,Ff=new O,Of=new O,zf=new O,kf=new Zt,Bf=new Zt,Hf=new Zt;class Ui{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Xi.subVectors(e,t),r.cross(Xi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Xi.subVectors(r,t),Mr.subVectors(i,t),Uf.subVectors(e,t);const o=Xi.dot(Xi),a=Xi.dot(Mr),l=Xi.dot(Uf),c=Mr.dot(Mr),u=Mr.dot(Uf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(c*l-a*u)*h,m=(o*u-a*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Sr.x),l.addScaledVector(o,Sr.y),l.addScaledVector(a,Sr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return kf.setScalar(0),Bf.setScalar(0),Hf.setScalar(0),kf.fromBufferAttribute(e,t),Bf.fromBufferAttribute(e,i),Hf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(kf,s.x),o.addScaledVector(Bf,s.y),o.addScaledVector(Hf,s.z),o}static isFrontFacing(e,t,i,r){return Xi.subVectors(i,t),Mr.subVectors(e,t),Xi.cross(Mr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),Xi.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ui.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;mo.subVectors(r,i),go.subVectors(s,i),Ff.subVectors(e,i);const l=mo.dot(Ff),c=go.dot(Ff);if(l<=0&&c<=0)return t.copy(i);Of.subVectors(e,r);const u=mo.dot(Of),f=go.dot(Of);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(mo,o);zf.subVectors(e,s);const p=mo.dot(zf),m=go.dot(zf);if(m>=0&&p<=m)return t.copy(s);const y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(go,a);const g=u*m-p*f;if(g<=0&&f-u>=0&&p-m>=0)return vv.subVectors(s,r),a=(f-u)/(f-u+(p-m)),t.copy(r).addScaledVector(vv,a);const d=1/(g+y+h);return o=y*d,a=h*d,t.copy(i).addScaledVector(mo,o).addScaledVector(go,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Cs{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yi):Yi.fromBufferAttribute(s,o),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cc.copy(i.boundingBox)),Cc.applyMatrix4(e.matrixWorld),this.union(Cc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),Rc.subVectors(this.max,Ia),vo.subVectors(e.a,Ia),xo.subVectors(e.b,Ia),_o.subVectors(e.c,Ia),Zr.subVectors(xo,vo),Jr.subVectors(_o,xo),Ls.subVectors(vo,_o);let t=[0,-Zr.z,Zr.y,0,-Jr.z,Jr.y,0,-Ls.z,Ls.y,Zr.z,0,-Zr.x,Jr.z,0,-Jr.x,Ls.z,0,-Ls.x,-Zr.y,Zr.x,0,-Jr.y,Jr.x,0,-Ls.y,Ls.x,0];return!Gf(t,vo,xo,_o,Rc)||(t=[1,0,0,0,1,0,0,0,1],!Gf(t,vo,xo,_o,Rc))?!1:(Pc.crossVectors(Zr,Jr),t=[Pc.x,Pc.y,Pc.z],Gf(t,vo,xo,_o,Rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wr=[new O,new O,new O,new O,new O,new O,new O,new O],Yi=new O,Cc=new Cs,vo=new O,xo=new O,_o=new O,Zr=new O,Jr=new O,Ls=new O,Ia=new O,Rc=new O,Pc=new O,Is=new O;function Gf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Is.fromArray(n,s);const a=r.x*Math.abs(Is.x)+r.y*Math.abs(Is.y)+r.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),u=i.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const cn=new O,Lc=new de;let G2=0;class Vt extends ao{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xy,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=e!==void 0?Hh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lc.fromBufferAttribute(this,t),Lc.applyMatrix3(e),this.setXY(t,Lc.x,Lc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):My(e,this.array)}}class Ey extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ty extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const V2=new Cs,Na=new O,Vf=new O;class lo{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):V2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);const t=Na.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(Vf)),this.expandByPoint(Na.copy(e.center).sub(Vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let W2=0;const Li=new Tt,Wf=new jt,yo=new O,mi=new Cs,Da=new Cs,Mn=new O;class zt extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W2++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w2(e)?Ty:Ey)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,i){return Li.makeTranslation(e,t,i),this.applyMatrix4(Li),this}scale(e,t,i){return Li.makeScale(e,t,i),this.applyMatrix4(Li),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Da.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(mi.min,Da.min),mi.expandByPoint(Mn),Mn.addVectors(mi.max,Da.max),mi.expandByPoint(Mn)):(mi.expandByPoint(Da.min),mi.expandByPoint(Da.max))}mi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(yo.fromBufferAttribute(e,c),Mn.add(yo)),r=Math.max(r,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new O,l[R]=new O;const u=new O,f=new O,h=new O,p=new de,m=new de,y=new de,g=new O,d=new O;function v(R,C,U){c[R]=c[C]=c[U]=1,u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,C),y.fromBufferAttribute(s,U),f.sub(u),h.sub(u),m.sub(p),y.sub(p);const L=1/(m.x*y.y-y.x*m.y);isFinite(L)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(L),d.copy(h).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(L),a[R].add(g),a[C].add(g),a[U].add(g),l[R].add(d),l[C].add(d),l[U].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,C=_.length;R<C;++R){const U=_[R],L=U.start,D=U.count;for(let b=L,P=L+D;b<P;b+=3)v(e.getX(b+0),e.getX(b+1),e.getX(b+2))}const M=new O,w=new O,E=new O,x=new O;function S(R){E.fromBufferAttribute(r,R),x.copy(E);const C=a[R];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(x,C);const L=w.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,C=i.count;R<C;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let d=0;d<u;d++)h[m++]=c[p++]}return new Vt(h,u,f)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class X2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xy,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function xv(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const $n=new O;class hh{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Hh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){uh("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){uh("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yy(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):My(e,this.data.array)}}const Xf=new O,Y2=new O,q2=new ht;class is{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Xf.subVectors(i,t).cross(Y2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Xf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||q2.getNormalMatrix(e),r=this.coplanarPoint(Xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $2=0;class sr extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$2++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=pl,this.side=eo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oy,this.blendDst=ay,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tf,this.stencilZFail=Tf,this.stencilZPass=Tf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new is().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ua extends sr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Mo;const Ua=new O,So=new O,wo=new O,Eo=new de,Fa=new de,Ay=new Tt,Ic=new O,Oa=new O,Nc=new O,_v=new de,Yf=new de,yv=new de;class Gl extends jt{constructor(e=new ua){if(super(),this.isSprite=!0,this.type="Sprite",Mo===void 0){Mo=new zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new X2(t,5);Mo.setIndex([0,1,2,0,2,3]),Mo.setAttribute("position",new hh(i,3,0,!1)),Mo.setAttribute("uv",new hh(i,2,3,!1))}this.geometry=Mo,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),So.setFromMatrixScale(this.matrixWorld),Ay.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&So.multiplyScalar(-wo.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Dc(Ic.set(-.5,-.5,0),wo,o,So,r,s),Dc(Oa.set(.5,-.5,0),wo,o,So,r,s),Dc(Nc.set(.5,.5,0),wo,o,So,r,s),_v.set(0,0),Yf.set(1,0),yv.set(1,1);let a=e.ray.intersectTriangle(Ic,Oa,Nc,!1,Ua);if(a===null&&(Dc(Oa.set(-.5,.5,0),wo,o,So,r,s),Yf.set(0,1),a=e.ray.intersectTriangle(Ic,Nc,Oa,!1,Ua),a===null))return;const l=e.ray.origin.distanceTo(Ua);l<e.near||l>e.far||t.push({distance:l,point:Ua.clone(),uv:Ui.getInterpolation(Ua,Ic,Oa,Nc,_v,Yf,yv,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Dc(n,e,t,i,r,s){Eo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Fa.x=s*Eo.x-r*Eo.y,Fa.y=r*Eo.x+s*Eo.y):Fa.copy(Eo),n.copy(e),n.x+=Fa.x,n.y+=Fa.y,n.applyMatrix4(Ay)}const Er=new O,qf=new O,Uc=new O,Fc=new O;class Gh{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Er.copy(this.origin).addScaledVector(this.direction,t),Er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){qf.copy(e).add(t).multiplyScalar(.5),Uc.copy(t).sub(e).normalize(),Fc.copy(this.origin).sub(qf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Uc),a=Fc.dot(this.direction),l=-Fc.dot(Uc),c=Fc.lengthSq(),u=Math.abs(1-o*o);let f,h,p,m;if(u>0)if(f=o*l-a,h=o*a-l,m=s*u,f>=0)if(h>=-m)if(h<=m){const y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(qf).addScaledVector(Uc,h),p}intersectSphere(e,t){if(e.radius<0)return null;Er.subVectors(e.center,this.origin);const i=Er.dot(this.direction),r=Er.dot(Er)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Er)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,d=i.x-o.x,v=i.y-o.y,_=i.z-o.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let x,S,R,C,U,L,D,b,P,z,k,G;if(M>=w&&M>=E?(R=l,L=f,P=m,G=d,l>=0?(x=c,S=u,C=h,U=p,D=y,b=g,z=v,k=_):(x=u,S=c,C=p,U=h,D=g,b=y,z=_,k=v)):w>=E?(R=c,L=h,P=y,G=v,c>=0?(x=u,S=l,C=p,U=f,D=g,b=m,z=_,k=d):(x=l,S=u,C=f,U=p,D=m,b=g,z=d,k=_)):(R=u,L=p,P=g,G=_,u>=0?(x=l,S=c,C=f,U=h,D=m,b=y,z=d,k=v):(x=c,S=l,C=h,U=f,D=y,b=m,z=v,k=d)),R===0)return null;const F=x/R,W=S/R,q=1/R,le=C-F*L,De=U-W*L,J=D-F*P,ve=b-W*P,Te=z-F*G,be=k-W*G,ye=Te*ve-be*J,Ue=le*be-De*Te,at=J*De-ve*le;if(r){if(ye<0||Ue<0||at<0)return null}else if((ye<0||Ue<0||at<0)&&(ye>0||Ue>0||at>0))return null;const Be=ye+Ue+at;if(Be===0)return null;const et=q*(ye*L+Ue*P+at*G);return(Be>0?et<0:et>0)?null:this.at(et/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oi extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mv=new Tt,Ns=new Gh,Oc=new lo,Sv=new O,zc=new O,kc=new O,Bc=new O,$f=new O,Hc=new O,wv=new O,Gc=new O;class it extends jt{constructor(e=new zt,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Hc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&($f.fromBufferAttribute(f,e),o?Hc.addScaledVector($f,u):Hc.addScaledVector($f.sub(t),u))}t.add(Hc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(s),Ns.copy(e.ray).recast(e.near),!(Oc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Oc,Sv)===null||Ns.origin.distanceToSquared(Sv)>(e.far-e.near)**2))&&(Mv.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(Mv),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){const g=h[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,w=_;M<w;M+=3){const E=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);r=Vc(this,d,e,i,c,u,f,E,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){const v=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);r=Vc(this,o,e,i,c,u,f,v,_,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){const g=h[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,w=_;M<w;M+=3){const E=M,x=M+1,S=M+2;r=Vc(this,d,e,i,c,u,f,E,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){const v=g,_=g+1,M=g+2;r=Vc(this,o,e,i,c,u,f,v,_,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function K2(n,e,t,i,r,s,o,a){let l;if(e.side===Gn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===eo,a),l===null)return null;Gc.copy(a),Gc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Gc);return c<t.near||c>t.far?null:{distance:c,point:Gc.clone(),object:n}}function Vc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,zc),n.getVertexPosition(l,kc),n.getVertexPosition(c,Bc);const u=K2(n,e,t,i,zc,kc,Bc,wv);if(u){const f=new O;Ui.getBarycoord(wv,zc,kc,Bc,f),r&&(u.uv=Ui.getInterpolatedAttribute(r,a,l,c,f,new de)),s&&(u.uv1=Ui.getInterpolatedAttribute(s,a,l,c,f,new de)),o&&(u.normal=Ui.getInterpolatedAttribute(o,a,l,c,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new O,materialIndex:0};Ui.getNormal(zc,kc,Bc,h.normal),u.face=h,u.barycoord=f}return u}class by extends Vn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Cn,u=Cn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ev extends Vt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const To=new Tt,Tv=new Tt,Wc=[],Av=new Cs,Z2=new Tt,za=new it,ka=new lo;class no extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ev(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Z2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,To),Av.copy(e.boundingBox).applyMatrix4(To),this.boundingBox.union(Av)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,To),ka.copy(e.boundingSphere).applyMatrix4(To),this.boundingSphere.union(ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),e.ray.intersectsSphere(ka)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,To),Tv.multiplyMatrices(i,To),za.matrixWorld=Tv,za.raycast(e,Wc);for(let o=0,a=Wc.length;o<a;o++){const l=Wc[o];l.instanceId=s,l.object=this,t.push(l)}Wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ev(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new by(new Float32Array(r*this.count),r,this.count,_m,Qi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ds=new lo,J2=new de(.5,.5),Xc=new O;class Vl{constructor(e=new is,t=new is,i=new is,r=new is,s=new is,o=new is){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],p=s[7],m=s[8],y=s[9],g=s[10],d=s[11],v=s[12],_=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-o,p-u,d-m,w-v).normalize(),r[1].setComponents(c+o,p+u,d+m,w+v).normalize(),r[2].setComponents(c+a,p+f,d+y,w+_).normalize(),r[3].setComponents(c-a,p-f,d-y,w-_).normalize(),i)r[4].setComponents(l,h,g,M).normalize(),r[5].setComponents(c-l,p-h,d-g,w-M).normalize();else if(r[4].setComponents(c-l,p-h,d-g,w-M).normalize(),t===ji)r[5].setComponents(c+l,p+h,d+g,w+M).normalize();else if(t===Hl)r[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);const t=J2.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xc.x=r.normal.x>0?e.max.x:e.min.x,Xc.y=r.normal.y>0?e.max.y:e.min.y,Xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bv=new Tt;class bm{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];bv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Vl),i[r].setFromProjectionMatrix(bv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Vl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new bm().copy(this)}}class Q2 extends sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const fh=new O,dh=new O,Cv=new Tt,Ba=new Gh,Yc=new lo,Kf=new O,Rv=new O;class j2 extends jt{constructor(e=new zt,t=new Q2){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)fh.fromBufferAttribute(t,r-1),dh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=fh.distanceTo(dh);e.setAttribute("lineDistance",new ut(i,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(r),Yc.radius+=s,e.ray.intersectsSphere(Yc)===!1)return;Cv.copy(r).invert(),Ba.copy(e.ray).applyMatrix4(Cv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){const d=u.getX(y),v=u.getX(y+1),_=qc(this,e,Ba,l,d,v,y);_&&t.push(_)}if(this.isLineLoop){const y=u.getX(m-1),g=u.getX(p),d=qc(this,e,Ba,l,y,g,m-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){const d=qc(this,e,Ba,l,y,y+1,y);d&&t.push(d)}if(this.isLineLoop){const y=qc(this,e,Ba,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function qc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(fh.fromBufferAttribute(a,r),dh.fromBufferAttribute(a,s),t.distanceSqToSegment(fh,dh,Kf,Rv)>i)return;Kf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Kf);if(!(c<e.near||c>e.far))return{distance:c,point:Rv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Pv=new O,Lv=new O;class eE extends j2{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Pv.fromBufferAttribute(t,r),Lv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Pv.distanceTo(Lv);e.setAttribute("lineDistance",new ut(i,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tE extends sr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Iv=new Tt,e0=new Gh,$c=new lo,Kc=new O;class Cy extends jt{constructor(e=new zt,t=new tE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),$c.radius+=s,e.ray.intersectsSphere($c)===!1)return;Iv.copy(r).invert(),e0.copy(e.ray).applyMatrix4(Iv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=h,y=p;m<y;m++){const g=c.getX(m);Kc.fromBufferAttribute(f,g),Nv(Kc,g,l,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=h,y=p;m<y;m++)Kc.fromBufferAttribute(f,m),Nv(Kc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Nv(n,e,t,i,r,s,o){const a=e0.distanceSqToPoint(n);if(a<t){const l=new O;e0.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ry extends Vn{constructor(e=[],t=aa,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nE extends Vn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ha extends Vn{constructor(e,t,i=vr,r,s,o,a=Cn,l=Cn,c,u=Ss,f=1){if(u!==Ss&&u!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Py extends ha{constructor(e,t=vr,i=aa,r,s,o=Cn,a=Cn,l,c=Ss){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ly extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nr extends zt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function m(y,g,d,v,_,M,w,E,x,S,R){const C=M/x,U=w/S,L=M/2,D=w/2,b=E/2,P=x+1,z=S+1;let k=0,G=0;const F=new O;for(let W=0;W<z;W++){const q=W*U-D;for(let le=0;le<P;le++){const De=le*C-L;F[y]=De*v,F[g]=q*_,F[d]=b,c.push(F.x,F.y,F.z),F[y]=0,F[g]=0,F[d]=E>0?1:-1,u.push(F.x,F.y,F.z),f.push(le/x),f.push(1-W/S),k+=1}}for(let W=0;W<S;W++)for(let q=0;q<x;q++){const le=h+q+P*W,De=h+q+P*(W+1),J=h+(q+1)+P*(W+1),ve=h+(q+1)+P*W;l.push(le,De,ve),l.push(De,J,ve),G+=6}a.addGroup(p,G,R),p+=G,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class dn extends zt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,m=i*2+s,y=r+1,g=new O,d=new O;for(let v=0;v<=m;v++){let _=0,M=0,w=0,E=0;if(v<=i){const R=v/i,C=R*Math.PI/2;M=-u-e*Math.cos(C),w=e*Math.sin(C),E=-e*Math.cos(C),_=R*f}else if(v<=i+s){const R=(v-i)/s;M=-u+R*t,w=e,E=0,_=f+R*h}else{const R=(v-i-s)/i,C=R*Math.PI/2;M=u+e*Math.sin(C),w=e*Math.cos(C),E=e*Math.sin(C),_=f+h+R*f}const x=Math.max(0,Math.min(1,_/p));let S=0;v===0?S=.5/r:v===m&&(S=-.5/r);for(let R=0;R<=r;R++){const C=R/r,U=C*Math.PI*2,L=Math.sin(U),D=Math.cos(U);d.x=-w*D,d.y=M,d.z=w*L,a.push(d.x,d.y,d.z),g.set(-w*D,E,w*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+S,x)}if(v>0){const R=(v-1)*y;for(let C=0;C<r;C++){const U=R+C,L=R+C+1,D=v*y+C,b=v*y+C+1;o.push(U,L,D),o.push(L,b,D)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class tc extends zt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new O,u=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=i+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mt extends zt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],p=[];let m=0;const y=[],g=i/2;let d=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(p,2));function v(){const M=new O,w=new O;let E=0;const x=(t-e)/i;for(let S=0;S<=s;S++){const R=[],C=S/s,U=C*(t-e)+e;for(let L=0;L<=r;L++){const D=L/r,b=D*l+a,P=Math.sin(b),z=Math.cos(b);w.x=U*P,w.y=-C*i+g,w.z=U*z,f.push(w.x,w.y,w.z),M.set(P,x,z).normalize(),h.push(M.x,M.y,M.z),p.push(D,1-C),R.push(m++)}y.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const C=y[R][S],U=y[R+1][S],L=y[R+1][S+1],D=y[R][S+1];(e>0||R!==0)&&(u.push(C,U,D),E+=3),(t>0||R!==s-1)&&(u.push(U,L,D),E+=3)}c.addGroup(d,E,0),d+=E}function _(M){const w=m,E=new de,x=new O;let S=0;const R=M===!0?e:t,C=M===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,g*C,0),h.push(0,C,0),p.push(.5,.5),m++;const U=m;for(let L=0;L<=r;L++){const b=L/r*l+a,P=Math.cos(b),z=Math.sin(b);x.x=R*z,x.y=g*C,x.z=R*P,f.push(x.x,x.y,x.z),h.push(0,C,0),E.x=P*.5+.5,E.y=z*.5*C+.5,p.push(E.x,E.y),m++}for(let L=0;L<r;L++){const D=w+L,b=U+L;M===!0?u.push(b,b+1,D):u.push(b+1,b,D),S+=3}c.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gr extends mt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cm extends zt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const _=new O,M=new O,w=new O;for(let E=0;E<t.length;E+=3)p(t[E+0],_),p(t[E+1],M),p(t[E+2],w),l(_,M,w,v)}function l(v,_,M,w){const E=w+1,x=[];for(let S=0;S<=E;S++){x[S]=[];const R=v.clone().lerp(M,S/E),C=_.clone().lerp(M,S/E),U=E-S;for(let L=0;L<=U;L++)L===0&&S===E?x[S][L]=R:x[S][L]=R.clone().lerp(C,L/U)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const C=Math.floor(R/2);R%2===0?(h(x[S][C+1]),h(x[S+1][C]),h(x[S][C])):(h(x[S][C+1]),h(x[S+1][C+1]),h(x[S+1][C]))}}function c(v){const _=new O;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(v),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function u(){const v=new O;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];const M=g(v)/2/Math.PI+.5,w=d(v)/Math.PI+.5;o.push(M,1-w)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){const _=o[v+0],M=o[v+2],w=o[v+4],E=Math.max(_,M,w),x=Math.min(_,M,w);E>.9&&x<.1&&(_<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function p(v,_){const M=v*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function m(){const v=new O,_=new O,M=new O,w=new O,E=new de,x=new de,S=new de;for(let R=0,C=0;R<s.length;R+=9,C+=6){v.set(s[R+0],s[R+1],s[R+2]),_.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),E.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),w.copy(v).add(_).add(M).divideScalar(3);const U=g(w);y(E,C+0,v,U),y(x,C+2,_,U),y(S,C+4,M,U)}}function y(v,_,M,w){w<0&&v.x===1&&(o[_]=v.x-1),M.x===0&&M.z===0&&(o[_]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cm(e.vertices,e.indices,e.radius,e.detail)}}class xr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new de:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,r=[],s=[],o=[],a=new O,l=new Tt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(yt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(yt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Rm extends xr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class iE extends Rm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Dv=new O,Uv=new O,Zf=new Pm,Jf=new Pm,Qf=new Pm;class Iy extends xr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Uv.subVectors(r[0],r[1]).add(r[0]),c=Uv);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Dv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Dv),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Zf.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,y,g),Jf.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,y,g),Qf.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Zf.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Jf.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Qf.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Zf.calc(l),Jf.calc(l),Qf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function rE(n,e){const t=1-n;return t*t*e}function sE(n,e){return 2*(1-n)*n*e}function oE(n,e){return n*n*e}function ml(n,e,t,i){return rE(n,e)+sE(n,t)+oE(n,i)}function aE(n,e){const t=1-n;return t*t*t*e}function lE(n,e){const t=1-n;return 3*t*t*n*e}function cE(n,e){return 3*(1-n)*n*n*e}function uE(n,e){return n*n*n*e}function gl(n,e,t,i,r){return aE(n,e)+lE(n,t)+cE(n,i)+uE(n,r)}class Ny extends xr{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(gl(e,r.x,s.x,o.x,a.x),gl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hE extends xr{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(gl(e,r.x,s.x,o.x,a.x),gl(e,r.y,s.y,o.y,a.y),gl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dy extends xr{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fE extends xr{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uy extends xr{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ml(e,r.x,s.x,o.x),ml(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fy extends xr{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ml(e,r.x,s.x,o.x),ml(e,r.y,s.y,o.y),ml(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oy extends xr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Fv(a,l.x,c.x,u.x,f.x),Fv(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new de().fromArray(r))}return this}}var ph=Object.freeze({__proto__:null,ArcCurve:iE,CatmullRomCurve3:Iy,CubicBezierCurve:Ny,CubicBezierCurve3:hE,EllipseCurve:Rm,LineCurve:Dy,LineCurve3:fE,QuadraticBezierCurve:Uy,QuadraticBezierCurve3:Fy,SplineCurve:Oy});class dE extends xr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new ph[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class t0 extends dE{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Dy(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Uy(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Ny(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Oy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Rm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _a extends t0{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new t0().fromJSON(r))}return this}}function pE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=zy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=_E(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,f=l;for(let h=t;h<r;h+=t){const p=n[h],m=n[h+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Wl(s,o,t,a,l,c,0),o}function zy(n,e,t,i,r){let s;if(r===PE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Ov(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Ov(o/i|0,n[o],n[o+1],s);return s&&fa(s,s.next)&&(Yl(s),s=s.next),s}function io(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(fa(t,t.next)||Jt(t.prev,t,t.next)===0)){if(Yl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&EE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?gE(n,i,r,s):mE(n)){e.push(l.i,n.i,c.i),Yl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=vE(io(n),e),Wl(n,e,t,i,r,s,2)):o===2&&xE(n,e,t,i,r,s):Wl(io(n),e,t,i,r,s,1);break}}}function mE(n){const e=n.prev,t=n,i=n.next;if(Jt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),p=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=p&&ja(r,a,s,l,o,c,m.x,m.y)&&Jt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Jt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(a,l,c),m=Math.min(u,f,h),y=Math.max(a,l,c),g=Math.max(u,f,h),d=n0(p,m,e,t,i),v=n0(y,g,e,t,i);let _=n.prevZ,M=n.nextZ;for(;_&&_.z>=d&&M&&M.z<=v;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&ja(a,u,l,f,c,h,_.x,_.y)&&Jt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&ja(a,u,l,f,c,h,M.x,M.y)&&Jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&ja(a,u,l,f,c,h,_.x,_.y)&&Jt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&ja(a,u,l,f,c,h,M.x,M.y)&&Jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!fa(i,r)&&By(i,t,t.next,r)&&Xl(i,r)&&Xl(r,i)&&(e.push(i.i,t.i,r.i),Yl(t),Yl(t.next),t=n=r),t=t.next}while(t!==n);return io(t)}function xE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bE(o,a)){let l=Hy(o,a);o=io(o,o.next),l=io(l,l.next),Wl(o,e,t,i,r,s,0),Wl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function _E(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=zy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(AE(c))}r.sort(yE);for(let s=0;s<r.length;s++)t=ME(r[s],t);return t}function yE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function ME(n,e){const t=SE(n,e);if(!t)return e;const i=Hy(t,n);return io(i,i.next),io(t,t.next)}function SE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(fa(n,t))return t;do{if(fa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ky(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Xl(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&wE(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function wE(n,e){return Jt(n.prev,n,e.prev)<0&&Jt(e.next,n,n.next)<0}function EE(n,e,t,i){let r=n;do r.z===0&&(r.z=n0(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,TE(r)}function TE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function n0(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function AE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ky(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ja(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&ky(n,e,t,i,r,s,o,a)}function bE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!CE(n,e)&&(Xl(n,e)&&Xl(e,n)&&RE(n,e)&&(Jt(n.prev,n,e.prev)||Jt(n,e.prev,e))||fa(n,e)&&Jt(n.prev,n,n.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function fa(n,e){return n.x===e.x&&n.y===e.y}function By(n,e,t,i){const r=Jc(Jt(n,e,t)),s=Jc(Jt(n,e,i)),o=Jc(Jt(t,i,n)),a=Jc(Jt(t,i,e));return!!(r!==s&&o!==a||r===0&&Zc(n,t,e)||s===0&&Zc(n,i,e)||o===0&&Zc(t,n,i)||a===0&&Zc(t,e,i))}function Zc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jc(n){return n>0?1:n<0?-1:0}function CE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&By(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xl(n,e){return Jt(n.prev,n,n.next)<0?Jt(n,e,n.next)>=0&&Jt(n,n.prev,e)>=0:Jt(n,e,n.prev)<0||Jt(n,n.next,e)<0}function RE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Hy(n,e){const t=i0(n.i,n.x,n.y),i=i0(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Ov(n,e,t,i){const r=i0(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Yl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function i0(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function PE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class LE{static triangulate(e,t,i=2){return pE(e,t,i)}}class Dr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Dr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];zv(e),kv(i,e);let o=e.length;t.forEach(zv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,kv(i,t[l]);const a=LE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function zv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class nc extends zt{constructor(e=new _a([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:IE;let _,M=!1,w,E,x,S;if(d){_=d.getSpacedPoints(u),M=!0,h=!1;const re=d.isCatmullRomCurve3?d.closed:!1;w=d.computeFrenetFrames(u,re),E=new O,x=new O,S=new O}h||(g=0,p=0,m=0,y=0);const R=a.extractPoints(c);let C=R.shape;const U=R.holes;if(!Dr.isClockWise(C)){C=C.reverse();for(let re=0,ae=U.length;re<ae;re++){const fe=U[re];Dr.isClockWise(fe)&&(U[re]=fe.reverse())}}function D(re){const fe=10000000000000001e-36;let ue=re[0];for(let he=1;he<=re.length;he++){const Ge=he%re.length,Ce=re[Ge],Ve=Ce.x-ue.x,Qe=Ce.y-ue.y,nt=Ve*Ve+Qe*Qe,Y=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(ue.x),Math.abs(ue.y)),Dt=fe*Y*Y;if(nt<=Dt){re.splice(Ge,1),he--;continue}ue=Ce}}D(C),U.forEach(D);const b=U.length,P=C;for(let re=0;re<b;re++){const ae=U[re];C=C.concat(ae)}function z(re,ae,fe){return ae||bt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ae,fe)}const k=C.length;function G(re,ae,fe){let ue,he,Ge;const Ce=re.x-ae.x,Ve=re.y-ae.y,Qe=fe.x-re.x,nt=fe.y-re.y,Y=Ce*Ce+Ve*Ve,Dt=Ce*nt-Ve*Qe;if(Math.abs(Dt)>Number.EPSILON){const je=Math.sqrt(Y),lt=Math.sqrt(Qe*Qe+nt*nt),_e=ae.x-Ve/je,vt=ae.y+Ce/je,Fe=fe.x-nt/lt,Je=fe.y+Qe/lt,I=((Fe-_e)*nt-(Je-vt)*Qe)/(Ce*nt-Ve*Qe);ue=_e+Ce*I-re.x,he=vt+Ve*I-re.y;const T=ue*ue+he*he;if(T<=2)return new de(ue,he);Ge=Math.sqrt(T/2)}else{let je=!1;Ce>Number.EPSILON?Qe>Number.EPSILON&&(je=!0):Ce<-Number.EPSILON?Qe<-Number.EPSILON&&(je=!0):Math.sign(Ve)===Math.sign(nt)&&(je=!0),je?(ue=-Ve,he=Ce,Ge=Math.sqrt(Y)):(ue=Ce,he=Ve,Ge=Math.sqrt(Y/2))}return new de(ue/Ge,he/Ge)}const F=[];for(let re=0,ae=P.length,fe=ae-1,ue=re+1;re<ae;re++,fe++,ue++)fe===ae&&(fe=0),ue===ae&&(ue=0),F[re]=G(P[re],P[fe],P[ue]);const W=[];let q,le=F.concat();for(let re=0,ae=b;re<ae;re++){const fe=U[re];q=[];for(let ue=0,he=fe.length,Ge=he-1,Ce=ue+1;ue<he;ue++,Ge++,Ce++)Ge===he&&(Ge=0),Ce===he&&(Ce=0),q[ue]=G(fe[ue],fe[Ge],fe[Ce]);W.push(q),le=le.concat(q)}let De;if(g===0)De=Dr.triangulateShape(P,U);else{const re=[],ae=[];for(let fe=0;fe<g;fe++){const ue=fe/g,he=p*Math.cos(ue*Math.PI/2),Ge=m*Math.sin(ue*Math.PI/2)+y;for(let Ce=0,Ve=P.length;Ce<Ve;Ce++){const Qe=z(P[Ce],F[Ce],Ge);Ue(Qe.x,Qe.y,-he),ue===0&&re.push(Qe)}for(let Ce=0,Ve=b;Ce<Ve;Ce++){const Qe=U[Ce];q=W[Ce];const nt=[];for(let Y=0,Dt=Qe.length;Y<Dt;Y++){const je=z(Qe[Y],q[Y],Ge);Ue(je.x,je.y,-he),ue===0&&nt.push(je)}ue===0&&ae.push(nt)}}De=Dr.triangulateShape(re,ae)}const J=De.length,ve=m+y;for(let re=0;re<k;re++){const ae=h?z(C[re],le[re],ve):C[re];M?(x.copy(w.normals[0]).multiplyScalar(ae.x),E.copy(w.binormals[0]).multiplyScalar(ae.y),S.copy(_[0]).add(x).add(E),Ue(S.x,S.y,S.z)):Ue(ae.x,ae.y,0)}for(let re=1;re<=u;re++)for(let ae=0;ae<k;ae++){const fe=h?z(C[ae],le[ae],ve):C[ae];M?(x.copy(w.normals[re]).multiplyScalar(fe.x),E.copy(w.binormals[re]).multiplyScalar(fe.y),S.copy(_[re]).add(x).add(E),Ue(S.x,S.y,S.z)):Ue(fe.x,fe.y,f/u*re)}for(let re=g-1;re>=0;re--){const ae=re/g,fe=p*Math.cos(ae*Math.PI/2),ue=m*Math.sin(ae*Math.PI/2)+y;for(let he=0,Ge=P.length;he<Ge;he++){const Ce=z(P[he],F[he],ue);Ue(Ce.x,Ce.y,f+fe)}for(let he=0,Ge=U.length;he<Ge;he++){const Ce=U[he];q=W[he];for(let Ve=0,Qe=Ce.length;Ve<Qe;Ve++){const nt=z(Ce[Ve],q[Ve],ue);M?Ue(nt.x,nt.y+_[u-1].y,_[u-1].x+fe):Ue(nt.x,nt.y,f+fe)}}}Te(),be();function Te(){const re=r.length/3;if(h){let ae=0,fe=k*ae;for(let ue=0;ue<J;ue++){const he=De[ue];at(he[2]+fe,he[1]+fe,he[0]+fe)}ae=u+g*2,fe=k*ae;for(let ue=0;ue<J;ue++){const he=De[ue];at(he[0]+fe,he[1]+fe,he[2]+fe)}}else{for(let ae=0;ae<J;ae++){const fe=De[ae];at(fe[2],fe[1],fe[0])}for(let ae=0;ae<J;ae++){const fe=De[ae];at(fe[0]+k*u,fe[1]+k*u,fe[2]+k*u)}}i.addGroup(re,r.length/3-re,0)}function be(){const re=r.length/3;let ae=0;ye(P,ae),ae+=P.length;for(let fe=0,ue=U.length;fe<ue;fe++){const he=U[fe];ye(he,ae),ae+=he.length}i.addGroup(re,r.length/3-re,1)}function ye(re,ae){let fe=re.length;for(;--fe>=0;){const ue=fe;let he=fe-1;he<0&&(he=re.length-1);for(let Ge=0,Ce=u+g*2;Ge<Ce;Ge++){const Ve=k*Ge,Qe=k*(Ge+1),nt=ae+ue+Ve,Y=ae+he+Ve,Dt=ae+he+Qe,je=ae+ue+Qe;Be(nt,Y,Dt,je)}}}function Ue(re,ae,fe){l.push(re),l.push(ae),l.push(fe)}function at(re,ae,fe){et(re),et(ae),et(fe);const ue=r.length/3,he=v.generateTopUV(i,r,ue-3,ue-2,ue-1);ze(he[0]),ze(he[1]),ze(he[2])}function Be(re,ae,fe,ue){et(re),et(ae),et(ue),et(ae),et(fe),et(ue);const he=r.length/3,Ge=v.generateSideWallUV(i,r,he-6,he-3,he-2,he-1);ze(Ge[0]),ze(Ge[1]),ze(Ge[3]),ze(Ge[1]),ze(Ge[2]),ze(Ge[3])}function et(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function ze(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return NE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ph[r.type]().fromJSON(r)),new nc(i,e.options)}}const IE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new de(s,o),new de(a,l),new de(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[r*3],p=e[r*3+1],m=e[r*3+2],y=e[s*3],g=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-f),new de(h,1-m),new de(y,1-d)]:[new de(a,1-l),new de(u,1-f),new de(p,1-m),new de(g,1-d)]}};function NE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Lm extends Cm{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Lm(e.radius,e.detail)}}class Bn extends zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,p=[],m=[],y=[],g=[];for(let d=0;d<u;d++){const v=d*h-o;for(let _=0;_<c;_++){const M=_*f-s;m.push(M,-v,0),y.push(0,0,1),g.push(_/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const _=v+c*d,M=v+c*(d+1),w=v+1+c*(d+1),E=v+1+c*d;p.push(_,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vh extends zt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const h=(t-e)/r,p=new O,m=new de;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){const d=s+g/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}f+=h}for(let y=0;y<r;y++){const g=y*(i+1);for(let d=0;d<i;d++){const v=d+g,_=v,M=v+i+1,w=v+i+2,E=v+1;a.push(_,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Im extends zt{constructor(e=new _a([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(s,3)),this.setAttribute("uv",new ut(o,2));function c(u){const f=r.length/3,h=u.extractPoints(t);let p=h.shape;const m=h.holes;Dr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=m.length;g<d;g++){const v=m[g];Dr.isClockWise(v)===!0&&(m[g]=v.reverse())}const y=Dr.triangulateShape(p,m);for(let g=0,d=m.length;g<d;g++){const v=m[g];p=p.concat(v)}for(let g=0,d=p.length;g<d;g++){const v=p[g];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,d=y.length;g<d;g++){const v=y[g],_=v[0]+f,M=v[1]+f,w=v[2]+f;i.push(_,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return DE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new Im(i,e.curveSegments)}}function DE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class dt extends zt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new O,h=new O,p=[],m=[],y=[],g=[];for(let d=0;d<=i;d++){const v=[],_=d/i,M=o+_*a,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let x=0;d===0&&o===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const R=S/t,C=r+R*s;f.x=-E*Math.cos(C),f.y=w,f.z=E*Math.sin(C),m.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(R+x,1-_),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const _=u[d][v+1],M=u[d][v],w=u[d+1][v],E=u[d+1][v+1];(d!==0||o>0)&&p.push(_,M,E),(d!==i-1||l<Math.PI)&&p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ql extends zt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],f=[],h=new O,p=new O,m=new O;for(let y=0;y<=i;y++){const g=o+y/i*a;for(let d=0;d<=r;d++){const v=d/r*s;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(p,h).normalize(),u.push(m.x,m.y,m.z),f.push(d/r),f.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){const d=(r+1)*y+g-1,v=(r+1)*(y-1)+g-1,_=(r+1)*(y-1)+g,M=(r+1)*y+g;l.push(d,v,M),l.push(v,_,M)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ql(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Nm extends zt{constructor(e=new Fy(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,l=new O,c=new de;let u=new O;const f=[],h=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(p,2));function y(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),v(),d()}function g(_){u=e.getPointAt(_/t,u);const M=o.normals[_],w=o.binormals[_];for(let E=0;E<=r;E++){const x=E/r*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+S*w.x,l.y=R*M.y+S*w.y,l.z=R*M.z+S*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=t;_++)for(let M=1;M<=r;M++){const w=(r+1)*(_-1)+(M-1),E=(r+1)*_+(M-1),x=(r+1)*_+M,S=(r+1)*(_-1)+M;m.push(w,E,S),m.push(E,x,S)}}function v(){for(let _=0;_<=t;_++)for(let M=0;M<=r;M++)c.x=_/t,c.y=M/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nm(new ph[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function da(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Bv(r))r.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Bv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Jn(n){const e={};for(let t=0;t<n.length;t++){const i=da(n[t]);for(const r in i)e[r]=i[r]}return e}function Bv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function UE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const $l={clone:da,merge:Jn};var FE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FE,this.fragmentShader=OE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=UE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[i].value=new de().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ht().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Vy extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zi extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zE extends sr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hv extends sr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class kE extends sr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class BE extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class HE extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wh extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Wy extends Wh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const jf=new Tt,Gv=new O,Vv=new O;class Xy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gv),Vv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){jf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Hl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(jf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Qc=new O,jc=new Hi,ar=new O;class Yy extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qc,jc,ar),ar.x===1&&ar.y===1&&ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,jc,ar.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Qc,jc,ar),ar.x===1&&ar.y===1&&ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,jc,ar.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qr=new O,Wv=new de,Xv=new de;class yi extends Yy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Af*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jp*2*Math.atan(Math.tan(Af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,Wv,Xv),t.subVectors(Xv,Wv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Af*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class GE extends Xy{constructor(){super(new yi(90,1,.5,500)),this.isPointLightShadow=!0}}class eu extends Wh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new GE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Dm extends Yy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class VE extends Xy{constructor(){super(new Dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class r0 extends Wh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new VE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ao=-90,bo=1;class s0 extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yi(Ao,bo,e,t);r.layers=this.layers,this.add(r);const s=new yi(Ao,bo,e,t);s.layers=this.layers,this.add(s);const o=new yi(Ao,bo,e,t);o.layers=this.layers,this.add(o);const a=new yi(Ao,bo,e,t);a.layers=this.layers,this.add(a);const l=new yi(Ao,bo,e,t);l.layers=this.layers,this.add(l);const c=new yi(Ao,bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class WE extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class XE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=YE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function YE(){this._document.hidden===!1&&this.reset()}const Yv=new Tt;class qE{constructor(e,t,i=0,r=1/0){this.ray=new Gh(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Em,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yv),this}intersectObject(e,t=!0,i=[]){return o0(e,this,i,t),i.sort(qv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)o0(e[r],this,i,t);return i.sort(qv),i}}function qv(n,e){return n.distance-e.distance}function o0(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)o0(s[o],e,t,!0)}}function $v(n,e,t,i){const r=$E(i);switch(t){case dy:return n*e;case _m:return n*e/r.components*r.byteLength;case ym:return n*e/r.components*r.byteLength;case to:return n*e*2/r.components*r.byteLength;case Mm:return n*e*2/r.components*r.byteLength;case py:return n*e*3/r.components*r.byteLength;case fr:return n*e*4/r.components*r.byteLength;case Sm:return n*e*4/r.components*r.byteLength;case Au:case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cu:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ep:case Ap:return Math.max(n,16)*Math.max(e,8)/4;case wp:case Tp:return Math.max(n,8)*Math.max(e,8)/2;case bp:case Cp:case Pp:case Lp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rp:case sh:case Ip:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Np:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Up:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Op:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qp:case $p:case Kp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zp:case Jp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oh:case Qp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $E(n){switch(n){case Mi:case cy:return{byteLength:1,components:1};case Bl:case uy:case ei:return{byteLength:2,components:1};case vm:case xm:return{byteLength:2,components:4};case vr:case gm:case Qi:return{byteLength:4,components:1};case hy:case fy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cm}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function KE(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<f.length;p++){const m=f[h],y=f[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,m=f.length;p<m;p++){const y=f[p];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ZE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JE=`#ifdef USE_ALPHAHASH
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
#endif`,QE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nT=`#ifdef USE_AOMAP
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
#endif`,iT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rT=`#ifdef USE_BATCHING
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
#endif`,sT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cT=`#ifdef USE_IRIDESCENCE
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
#endif`,uT=`#ifdef USE_BUMPMAP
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
#endif`,hT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_T=`#define PI 3.141592653589793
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
} // validated`,yT=`vec3 transformedNormal = objectNormal;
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
#endif`,MT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ST=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ET=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TT="gl_FragColor = linearToOutputTexel( gl_FragColor );",AT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bT=`#ifdef USE_ENVMAP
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
#endif`,CT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RT=`#ifdef USE_ENVMAP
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
#endif`,PT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LT=`#ifdef USE_ENVMAP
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
#endif`,IT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FT=`#ifdef USE_GRADIENTMAP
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
}`,OT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,HT=`#ifdef USE_ENVMAP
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
#endif`,GT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,WT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YT=`PhysicalMaterial material;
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
#endif`,qT=`uniform sampler2D dfgLUT;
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
}`,$T=`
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
#endif`,KT=`#if defined( RE_IndirectDiffuse )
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
#endif`,ZT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,QT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s3=`#if defined( USE_POINTS_UV )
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
#endif`,o3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c3=`#if defined( USE_MORPHCOLORS )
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
#endif`,u3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h3=`#ifdef USE_MORPHTARGETS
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
#endif`,f3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x3=`#ifdef USE_NORMALMAP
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
#endif`,_3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D3=`float getShadowMask() {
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
}`,U3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F3=`#ifdef USE_SKINNING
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
#endif`,O3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z3=`#ifdef USE_SKINNING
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
#endif`,k3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V3=`#ifdef USE_TRANSMISSION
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
#endif`,W3=`#ifdef USE_TRANSMISSION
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z3=`uniform sampler2D t2D;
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
}`,J3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q3=`uniform float backgroundBlurriness;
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
}`,j3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tA=`#include <common>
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
}`,nA=`#if DEPTH_PACKING == 3200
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
}`,iA=`#define DISTANCE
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
}`,rA=`#define DISTANCE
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
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aA=`uniform float scale;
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
}`,lA=`uniform vec3 diffuse;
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
}`,cA=`#include <common>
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
}`,uA=`uniform vec3 diffuse;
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
}`,hA=`#define LAMBERT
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
}`,fA=`#define LAMBERT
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
}`,dA=`#define MATCAP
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
}`,pA=`#define MATCAP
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
}`,mA=`#define NORMAL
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
}`,gA=`#define NORMAL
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
}`,vA=`#define PHONG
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
}`,xA=`#define PHONG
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
}`,_A=`#define STANDARD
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
}`,yA=`#define STANDARD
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
}`,MA=`#define TOON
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
}`,SA=`#define TOON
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
}`,wA=`uniform float size;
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
}`,EA=`uniform vec3 diffuse;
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
}`,TA=`#include <common>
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
}`,AA=`uniform vec3 color;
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
}`,bA=`uniform float rotation;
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
}`,CA=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:ZE,alphahash_pars_fragment:JE,alphamap_fragment:QE,alphamap_pars_fragment:jE,alphatest_fragment:eT,alphatest_pars_fragment:tT,aomap_fragment:nT,aomap_pars_fragment:iT,batching_pars_vertex:rT,batching_vertex:sT,begin_vertex:oT,beginnormal_vertex:aT,bsdfs:lT,iridescence_fragment:cT,bumpmap_pars_fragment:uT,clipping_planes_fragment:hT,clipping_planes_pars_fragment:fT,clipping_planes_pars_vertex:dT,clipping_planes_vertex:pT,color_fragment:mT,color_pars_fragment:gT,color_pars_vertex:vT,color_vertex:xT,common:_T,defaultnormal_vertex:yT,displacementmap_pars_vertex:MT,displacementmap_vertex:ST,emissivemap_fragment:wT,emissivemap_pars_fragment:ET,colorspace_fragment:TT,colorspace_pars_fragment:AT,envmap_fragment:bT,envmap_common_pars_fragment:CT,envmap_pars_fragment:RT,envmap_pars_vertex:PT,envmap_physical_pars_fragment:HT,envmap_vertex:LT,fog_vertex:IT,fog_pars_vertex:NT,fog_fragment:DT,fog_pars_fragment:UT,gradientmap_pars_fragment:FT,lightmap_pars_fragment:OT,lights_lambert_fragment:zT,lights_lambert_pars_fragment:kT,lights_pars_begin:BT,lights_toon_fragment:GT,lights_toon_pars_fragment:VT,lights_phong_fragment:WT,lights_phong_pars_fragment:XT,lights_physical_fragment:YT,lights_physical_pars_fragment:qT,lights_fragment_begin:$T,lights_fragment_maps:KT,lights_fragment_end:ZT,lightprobes_pars_fragment:JT,logdepthbuf_fragment:QT,logdepthbuf_pars_fragment:jT,logdepthbuf_pars_vertex:e3,logdepthbuf_vertex:t3,map_fragment:n3,map_pars_fragment:i3,map_particle_fragment:r3,map_particle_pars_fragment:s3,metalnessmap_fragment:o3,metalnessmap_pars_fragment:a3,morphinstance_vertex:l3,morphcolor_vertex:c3,morphnormal_vertex:u3,morphtarget_pars_vertex:h3,morphtarget_vertex:f3,normal_fragment_begin:d3,normal_fragment_maps:p3,normal_pars_fragment:m3,normal_pars_vertex:g3,normal_vertex:v3,normalmap_pars_fragment:x3,clearcoat_normal_fragment_begin:_3,clearcoat_normal_fragment_maps:y3,clearcoat_pars_fragment:M3,iridescence_pars_fragment:S3,opaque_fragment:w3,packing:E3,premultiplied_alpha_fragment:T3,project_vertex:A3,dithering_fragment:b3,dithering_pars_fragment:C3,roughnessmap_fragment:R3,roughnessmap_pars_fragment:P3,shadowmap_pars_fragment:L3,shadowmap_pars_vertex:I3,shadowmap_vertex:N3,shadowmask_pars_fragment:D3,skinbase_vertex:U3,skinning_pars_vertex:F3,skinning_vertex:O3,skinnormal_vertex:z3,specularmap_fragment:k3,specularmap_pars_fragment:B3,tonemapping_fragment:H3,tonemapping_pars_fragment:G3,transmission_fragment:V3,transmission_pars_fragment:W3,uv_pars_fragment:X3,uv_pars_vertex:Y3,uv_vertex:q3,worldpos_vertex:$3,background_vert:K3,background_frag:Z3,backgroundCube_vert:J3,backgroundCube_frag:Q3,cube_vert:j3,cube_frag:eA,depth_vert:tA,depth_frag:nA,distance_vert:iA,distance_frag:rA,equirect_vert:sA,equirect_frag:oA,linedashed_vert:aA,linedashed_frag:lA,meshbasic_vert:cA,meshbasic_frag:uA,meshlambert_vert:hA,meshlambert_frag:fA,meshmatcap_vert:dA,meshmatcap_frag:pA,meshnormal_vert:mA,meshnormal_frag:gA,meshphong_vert:vA,meshphong_frag:xA,meshphysical_vert:_A,meshphysical_frag:yA,meshtoon_vert:MA,meshtoon_frag:SA,points_vert:wA,points_frag:EA,shadow_vert:TA,shadow_frag:AA,sprite_vert:bA,sprite_frag:CA},ke={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ur={basic:{uniforms:Jn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Jn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Jn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Jn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Jn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Pe(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Jn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Jn([ke.points,ke.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Jn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Jn([ke.common,ke.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Jn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Jn([ke.sprite,ke.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Jn([ke.common,ke.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Jn([ke.lights,ke.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};ur.physical={uniforms:Jn([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const tu={r:0,b:0,g:0},RA=new Tt,$y=new ht;$y.set(-1,0,0,0,1,0,0,0,1);function PA(n,e,t,i,r,s){const o=new Pe(0);let a=r===!0?0:1,l,c,u=null,f=0,h=null;function p(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){const M=v.backgroundBlurriness>0;_=e.get(_,M)}return _}function m(v){let _=!1;const M=p(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(v,_){const M=p(_);M&&M.isCubeTexture?(c===void 0&&(c=new it(new nr(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:da(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RA.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($y),c.material.toneMapped=Et.getTransfer(M.colorSpace)!==Lt,(u!==M||f!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new it(new Bn(2,2),new wn({name:"BackgroundMaterial",uniforms:da(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:eo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Et.getTransfer(M.colorSpace)!==Lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,_){v.getRGB(tu,Gy(n)),t.buffers.color.setClear(tu.r,tu.g,tu.b,_,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:y,dispose:d}}function LA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(U,L,D,b,P){let z=!1;const k=f(U,b,D,L);s!==k&&(s=k,c(s.object)),z=p(U,b,D,P),z&&m(U,b,D,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(U,L,D,b),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function f(U,L,D,b){const P=b.wireframe===!0;let z=i[L.id];z===void 0&&(z={},i[L.id]=z);const k=U.isInstancedMesh===!0?U.id:0;let G=z[k];G===void 0&&(G={},z[k]=G);let F=G[D.id];F===void 0&&(F={},G[D.id]=F);let W=F[P];return W===void 0&&(W=h(l()),F[P]=W),W}function h(U){const L=[],D=[],b=[];for(let P=0;P<t;P++)L[P]=0,D[P]=0,b[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:b,object:U,attributes:{},index:null}}function p(U,L,D,b){const P=s.attributes,z=L.attributes;let k=0;const G=D.getAttributes();for(const F in G)if(G[F].location>=0){const q=P[F];let le=z[F];if(le===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(le=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(le=U.instanceColor)),q===void 0||q.attribute!==le||le&&q.data!==le.data)return!0;k++}return s.attributesNum!==k||s.index!==b}function m(U,L,D,b){const P={},z=L.attributes;let k=0;const G=D.getAttributes();for(const F in G)if(G[F].location>=0){let q=z[F];q===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(q=U.instanceColor));const le={};le.attribute=q,q&&q.data&&(le.data=q.data),P[F]=le,k++}s.attributes=P,s.attributesNum=k,s.index=b}function y(){const U=s.newAttributes;for(let L=0,D=U.length;L<D;L++)U[L]=0}function g(U){d(U,0)}function d(U,L){const D=s.newAttributes,b=s.enabledAttributes,P=s.attributeDivisors;D[U]=1,b[U]===0&&(n.enableVertexAttribArray(U),b[U]=1),P[U]!==L&&(n.vertexAttribDivisor(U,L),P[U]=L)}function v(){const U=s.newAttributes,L=s.enabledAttributes;for(let D=0,b=L.length;D<b;D++)L[D]!==U[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function _(U,L,D,b,P,z,k){k===!0?n.vertexAttribIPointer(U,L,D,P,z):n.vertexAttribPointer(U,L,D,b,P,z)}function M(U,L,D,b){y();const P=b.attributes,z=D.getAttributes(),k=L.defaultAttributeValues;for(const G in z){const F=z[G];if(F.location>=0){let W=P[G];if(W===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),W!==void 0){const q=W.normalized,le=W.itemSize,De=e.get(W);if(De===void 0)continue;const J=De.buffer,ve=De.type,Te=De.bytesPerElement,be=ve===n.INT||ve===n.UNSIGNED_INT||W.gpuType===gm;if(W.isInterleavedBufferAttribute){const ye=W.data,Ue=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,at=W.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Be=0;Be<F.locationSize;Be++)d(F.location+Be,ye.meshPerAttribute);U.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Be=0;Be<F.locationSize;Be++)g(F.location+Be);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Be=0;Be<F.locationSize;Be++)_(F.location+Be,le/F.locationSize,ve,q,Ue*Te,(at+le/F.locationSize*Be)*Te,be)}else{if(W.isInstancedBufferAttribute){for(let ye=0;ye<F.locationSize;ye++)d(F.location+ye,W.meshPerAttribute);U.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ye=0;ye<F.locationSize;ye++)g(F.location+ye);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ye=0;ye<F.locationSize;ye++)_(F.location+ye,le/F.locationSize,ve,q,le*Te,le/F.locationSize*ye*Te,be)}}else if(k!==void 0){const q=k[G];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(F.location,q);break;case 3:n.vertexAttrib3fv(F.location,q);break;case 4:n.vertexAttrib4fv(F.location,q);break;default:n.vertexAttrib1fv(F.location,q)}}}}v()}function w(){R();for(const U in i){const L=i[U];for(const D in L){const b=L[D];for(const P in b){const z=b[P];for(const k in z)u(z[k].object),delete z[k];delete b[P]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const L=i[U.id];for(const D in L){const b=L[D];for(const P in b){const z=b[P];for(const k in z)u(z[k].object),delete z[k];delete b[P]}}delete i[U.id]}function x(U){for(const L in i){const D=i[L];for(const b in D){const P=D[b];if(P[U.id]===void 0)continue;const z=P[U.id];for(const k in z)u(z[k].object),delete z[k];delete P[U.id]}}}function S(U){for(const L in i){const D=i[L],b=U.isInstancedMesh===!0?U.id:0,P=D[b];if(P!==void 0){for(const z in P){const k=P[z];for(const G in k)u(k[G].object),delete k[G];delete P[z]}delete D[b],Object.keys(D).length===0&&delete i[L]}}}function R(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function IA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function NA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==fr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mi&&x!==Qi&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:E}}function DA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new is,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const v=s?0:i,_=v*4;let M=d.clippingState||null;l.value=M,M=u(m,h,_,p);for(let w=0;w!==_;++w)M[w]=t[w];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,m){const y=f!==null?f.length:0;let g=null;if(y!==0){if(g=l.value,m!==!0||g===null){const d=p+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,M=p;_!==y;++_,M+=4)o.copy(f[_]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class Um extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ry(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new wn({name:"CubemapFromEquirect",uniforms:da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:qs});s.uniforms.tEquirect.value=t;const o=new it(r,s),a=t.minFilter;return t.minFilter===cs&&(t.minFilter=li),new s0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Kv=256,UA=3,FA=20,Ky=256,Zy=16,OA=3,zA=new O,kA=new Pe;class Kl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new s0(1,10,null),this._boxMesh=new it(new nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=zA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(kA));const g=new s0(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kv,C2(e))}_fromTexture(e,t){e.mapping===aa||e.mapping===zl?this._setSize(e.image.length===0?Kv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Zv(e,!1,!1),i=Math.log2(e)-UA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===aa||e.mapping===zl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=BA(),this._integrationMaterial=HA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Zy);for(let o=0;o<=i;o++){const a=Kl.lodToRoughness(o,i);if(o>i-OA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Ky*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=GA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Zv(n,e,t){return new Um(n,{minFilter:cs,generateMipmaps:e,type:ei,colorSpace:ah,depthBuffer:t})}function ic(n,e,t){return new wn({name:n,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:Gn,blending:qs,depthTest:!1,depthWrite:!1})}function BA(){return ic("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ky}u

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
	`)}function HA(){return ic("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zy}},`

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
	`)}function GA(){return ic("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FA}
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
	`)}function Jv(){return ic("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qv(){return ic("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function VA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===Sf||p===wf)if(e.has(h)){const m=e.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const y=new Um(m.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,m=p===Sf||p===wf,y=p===aa||p===zl;if(m||y){let g=t.get(h);const d=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Kl(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Kl(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,p){return p===Sf?h.mapping=aa:p===wf&&(h.mapping=zl),h}function l(h){let p=0;const m=6;for(let y=0;y<m;y++)h[y]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function WA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Pu("WebGLRenderer: "+i+" extension not supported."),r}}}function XA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){const y=m.attributes;for(const g in y)e.update(y[g],n.ARRAY_BUFFER)}function f(m){const y=m.index,g=m.attributes.position;let d=0;if(g===void 0)return;const v=y!==null?y.array.length:g.array.length/3-1,_=g.count>=65535?Ty:Ey,M=new _(Math.ceil(v/3)*6,1),w=M.array;if(y!==null){const x=y.array;d=y.version;for(let S=0,R=0;S<v;S+=3){const C=x[S+0],U=x[S+1],L=x[S+2];w[R++]=C,w[R++]=U,w[R++]=U,w[R++]=L,w[R++]=L,w[R++]=C}}else{d=g.version;for(let x=0,S=0;x<v;x+=3){const R=x+0,C=x+1,U=x+2;w[S++]=R,w[S++]=C,w[S++]=C,w[S++]=U,w[S++]=U,w[S++]=R}}M.version=d;const E=s.get(m);E&&e.remove(E),s.set(m,M)}function h(m){const y=s.get(m);if(y){const g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return s.get(m)}function p(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function YA(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,f*o,p),t.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,p);let y=0;for(let g=0;g<p;g++)y+=h[g];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:bt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $A(n,e,t){const i=new WeakMap,r=new Zt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let C=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var p=C;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let w=a.attributes.position.count*M,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const x=new Float32Array(w*E*4*f),S=new Sy(x,w,E,f);S.type=Qi,S.needsUpdate=!0;const R=M*4;for(let U=0;U<f;U++){const L=d[U],D=v[U],b=_[U],P=w*E*4*U;for(let z=0;z<L.count;z++){const k=z*R;m===!0&&(r.fromBufferAttribute(L,z),x[P+k+0]=r.x,x[P+k+1]=r.y,x[P+k+2]=r.z,x[P+k+3]=0),y===!0&&(r.fromBufferAttribute(D,z),x[P+k+4]=r.x,x[P+k+5]=r.y,x[P+k+6]=r.z,x[P+k+7]=0),g===!0&&(r.fromBufferAttribute(b,z),x[P+k+8]=r.x,x[P+k+9]=r.y,x[P+k+10]=r.z,x[P+k+11]=b.itemSize===4?r.w:1)}}h={count:f,texture:S,size:new de(w,E)},i.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function KA(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const ZA={[um]:"LINEAR_TONE_MAPPING",[hm]:"REINHARD_TONE_MAPPING",[fm]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[pm]:"AGX_TONE_MAPPING",[mm]:"NEUTRAL_TONE_MAPPING",[dm]:"CUSTOM_TONE_MAPPING"};function JA(n,e,t,i,r,s){const o=new ti(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new zt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));const f=new Vy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new it(u,f),p=new Dm(-1,1,1,-1,0,1);let m=null,y=null,g=!1,d,v=null,_=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<_.length;x++){const S=_[x];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;const E=o.width,x=o.height;_.length>0&&a===null&&(a=new ti(E,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new ti(E,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ha(E,x),s===!0&&(c.format=us,c.type=la)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<_.length;R++){const C=_[R];C.setSize&&C.setSize(E,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===Fr&&_.length===0)return!1;if(v=E,E!==null){const x=E.width,S=E.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=Fr,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=d,g=!0;let x=o,S=a;for(let R=0;R<_.length;R++){const C=_[R];C.enabled!==!1&&(C.render(w,S,x,E),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,f.defines={},Et.getTransfer(m)===Lt&&(f.defines.SRGB_TRANSFER="");const R=ZA[y];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(h,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const Jy=new Vn,Qy=new ha(1,1),jy=new Py(1),eM=new Sy,tM=new D2,nM=new Ry,jv=[],e1=[],t1=new Float32Array(16),n1=new Float32Array(9),i1=new Float32Array(4);function ya(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=jv[r];if(s===void 0&&(s=new Float32Array(r),jv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xh(n,e){let t=e1[e];t===void 0&&(t=new Int32Array(e),e1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function QA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function nb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;i1.set(i),n.uniformMatrix2fv(this.addr,!1,i1),xn(t,i)}}function ib(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;n1.set(i),n.uniformMatrix3fv(this.addr,!1,n1),xn(t,i)}}function rb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;t1.set(i),n.uniformMatrix4fv(this.addr,!1,t1),xn(t,i)}}function sb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function cb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function Yh(n){return n.version===0&&(n.compareFunction=vy,n.needsUpdate=!0),n}function db(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Yh(Qy):s=Jy,t.setTexture2D(e||s,r)}function pb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||tM,r)}function mb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Yh(jy):s=nM,t.setTextureCube(e||s,r)}function gb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||eM,r)}function vb(n){switch(n){case 5126:return QA;case 35664:return jA;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return rb;case 5124:case 35670:return sb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return ub;case 36295:return hb;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function xb(n,e){n.uniform1fv(this.addr,e)}function _b(n,e){const t=ya(e,this.size,2);n.uniform2fv(this.addr,t)}function yb(n,e){const t=ya(e,this.size,3);n.uniform3fv(this.addr,t)}function Mb(n,e){const t=ya(e,this.size,4);n.uniform4fv(this.addr,t)}function Sb(n,e){const t=ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wb(n,e){const t=ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Eb(n,e){const t=ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Tb(n,e){n.uniform1iv(this.addr,e)}function Ab(n,e){n.uniform2iv(this.addr,e)}function bb(n,e){n.uniform3iv(this.addr,e)}function Cb(n,e){n.uniform4iv(this.addr,e)}function Rb(n,e){n.uniform1uiv(this.addr,e)}function Pb(n,e){n.uniform2uiv(this.addr,e)}function Lb(n,e){n.uniform3uiv(this.addr,e)}function Ib(n,e){n.uniform4uiv(this.addr,e)}function Nb(n,e,t){const i=this.cache,r=e.length,s=Xh(t,r);vn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Yh(Qy):o=Jy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Db(n,e,t){const i=this.cache,r=e.length,s=Xh(t,r);vn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||tM,s[o])}function Ub(n,e,t){const i=this.cache,r=e.length,s=Xh(t,r);vn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Yh(jy):o=nM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Fb(n,e,t){const i=this.cache,r=e.length,s=Xh(t,r);vn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||eM,s[o])}function Ob(n){switch(n){case 5126:return xb;case 35664:return _b;case 35665:return yb;case 35666:return Mb;case 35674:return Sb;case 35675:return wb;case 35676:return Eb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return bb;case 35669:case 35673:return Cb;case 5125:return Rb;case 36294:return Pb;case 36295:return Lb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Nb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Fb}}class zb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vb(t.type)}}class kb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ob(t.type)}}class Bb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ed=/(\w+)(\])?(\[|\.)?/g;function r1(n,e){n.seq.push(e),n.map[e.id]=e}function Hb(n,e,t){const i=n.name,r=i.length;for(ed.lastIndex=0;;){const s=ed.exec(i),o=ed.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){r1(t,c===void 0?new zb(a,n,e):new kb(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Bb(a),r1(t,f)),t=f}}}class Lu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Hb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function s1(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Gb=37297;let Vb=0;function Wb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const o1=new ht;function Xb(n){Et._getMatrix(o1,Et.workingColorSpace,n);const e=`mat3( ${o1.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case lh:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function a1(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Wb(n.getShaderSource(e),a)}else return s}function Yb(n,e){const t=Xb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qb={[um]:"Linear",[hm]:"Reinhard",[fm]:"Cineon",[Bh]:"ACESFilmic",[pm]:"AgX",[mm]:"Neutral",[dm]:"Custom"};function $b(n,e){const t=qb[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nu=new O;function Kb(){Et.getLuminanceCoefficients(nu);const n=nu.x.toFixed(4),e=nu.y.toFixed(4),t=nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function Jb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function el(n){return n!==""}function l1(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function c1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function a0(n){return n.replace(jb,eC)}function eC(n,e){const t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return a0(t)}const tC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u1(n){return n.replace(tC,nC)}function nC(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function h1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const iC={[Tu]:"SHADOWMAP_TYPE_PCF",[Qa]:"SHADOWMAP_TYPE_VSM"};function rC(n){return iC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sC={[zl]:"ENVMAP_MODE_REFRACTION"};function oC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const aC={[kh]:"ENVMAP_BLENDING_MULTIPLY",[f2]:"ENVMAP_BLENDING_MIX",[d2]:"ENVMAP_BLENDING_ADD"};function lC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aC[n.combine]||"ENVMAP_BLENDING_NONE"}function cC(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=rC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oC(t),f=lC(t),h=Zb(t),p=Jb(s),m=r.createProgram();let y,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(el).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(el).join(`
`),g.length>0&&(g+=`
`)):(y=[h1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),g=[h1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?gt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?$b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Yb("linearToOutputTexel",t.outputColorSpace),Kb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),o=a0(o),o=l1(o,t),o=c1(o,t),a=a0(a),a=l1(a,t),a=c1(a,t),o=u1(o),a=u1(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===sv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=d+y+o,_=d+g+a,M=s1(r,r.VERTEX_SHADER,v),w=s1(r,r.FRAGMENT_SHADER,_);r.attachShader(m,M),r.attachShader(m,w),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(C){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(m)||"",L=r.getShaderInfoLog(M)||"",D=r.getShaderInfoLog(w)||"",b=U.trim(),P=L.trim(),z=D.trim();let k=!0,G=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,w);else{const F=a1(r,M,"vertex"),W=a1(r,w,"fragment");bt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+b+`
`+F+`
`+W)}else b!==""?st("WebGLProgram: Program Info Log:",b):(P===""||z==="")&&(G=!1);G&&(C.diagnostics={runnable:k,programLog:b,vertexShader:{log:P,prefix:y},fragmentShader:{log:z,prefix:g}})}r.deleteShader(M),r.deleteShader(w),x=new Lu(r,m),S=Qb(r,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,Gb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}let uC=0;class hC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fC(e),t.set(e,i)),i}}class fC{constructor(e){this.id=uC++,this.code=e,this.usedTimes=0}}function dC(n){return n===to||n===sh||n===oh}function pC(n,e,t,i,r,s){const o=new Em,a=new hC,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,R,C,U,L){const D=C.fog,b=U.geometry,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||P,z),G=h[x.type];let F=i.precision;x.precision!==null&&(F=i.getMaxPrecision(x.precision),F!==x.precision&&st("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));const W=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,q=W!==void 0?W.length:0;let le=0;b.morphAttributes.position!==void 0&&(le=1),b.morphAttributes.normal!==void 0&&(le=2),b.morphAttributes.color!==void 0&&(le=3);let De,J,ve,Te;if(G){const we=ur[G];De=we.vertexShader,J=we.fragmentShader}else{De=x.vertexShader,J=x.fragmentShader;const we=a.getVertexShaderStage(x),ct=a.getFragmentShaderStage(x);a.update(x,we,ct),ve=we.id,Te=ct.id}const be=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ue=U.isInstancedMesh===!0,at=U.isBatchedMesh===!0,Be=!!x.map,et=!!x.matcap,ze=!!k,re=ze&&k.isPMREMTexture===!0,ae=!!x.aoMap,fe=!!x.lightMap,ue=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,Ge=!!x.displacementMap,Ce=!!x.emissiveMap,Ve=!!x.metalnessMap,Qe=!!x.roughnessMap,nt=x.anisotropy>0,Y=x.clearcoat>0,Dt=x.diffuseRoughness>0,je=x.dispersion>0,lt=x.retroreflectivity>0,_e=x.iridescence>0,vt=x.sheen>0,Fe=x.transmission>0,Je=nt&&!!x.anisotropyMap,I=Y&&!!x.clearcoatMap,T=Y&&!!x.clearcoatNormalMap,Q=Y&&!!x.clearcoatRoughnessMap,me=Dt&&!!x.diffuseRoughnessMap,ce=_e&&!!x.iridescenceMap,Me=_e&&!!x.iridescenceThicknessMap,Ae=vt&&!!x.sheenColorMap,oe=vt&&!!x.sheenRoughnessMap,H=!!x.specularMap,ne=!!x.specularColorMap,N=!!x.specularIntensityMap,K=Fe&&!!x.transmissionMap,ee=Fe&&!!x.thicknessMap,xe=!!x.gradientMap,ge=!!x.alphaMap,B=x.alphaTest>0,te=!!x.alphaHash,pe=!!x.extensions;let $=Fr;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&($=n.toneMapping);const Se=re?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,We={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:J,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:at,batchingColor:at&&U._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&U.instanceColor!==null,instancingMorph:Ue&&U.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:et,envMap:ze,envMapMode:ze&&k.mapping,envMapPMREM:re,envMapMaxLod:re?Se.length-1:null,envMapSize:re?Se[0].width:null,aoMap:ae,lightMap:fe,bumpMap:ue,normalMap:he,displacementMap:Ge,emissiveMap:Ce,normalMapObjectSpace:he&&x.normalMapType===g2,normalMapTangentSpace:he&&x.normalMapType===ca,packedNormalMap:he&&x.normalMapType===ca&&dC(x.normalMap.format),metalnessMap:Ve,roughnessMap:Qe,anisotropy:nt,anisotropyMap:Je,clearcoat:Y,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Dt,diffuseRoughnessMap:me,dispersion:je,retroreflection:lt,iridescence:_e,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:vt,sheenColorMap:Ae,sheenRoughnessMap:oe,specularMap:H,specularColorMap:ne,specularIntensityMap:N,transmission:Fe,transmissionMap:K,thicknessMap:ee,gradientMap:xe,opaque:x.transparent===!1&&x.blending===pl&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:B,alphaHash:te,combine:x.combine,mapUv:Be&&p(x.map.channel),aoMapUv:ae&&p(x.aoMap.channel),lightMapUv:fe&&p(x.lightMap.channel),bumpMapUv:ue&&p(x.bumpMap.channel),normalMapUv:he&&p(x.normalMap.channel),displacementMapUv:Ge&&p(x.displacementMap.channel),emissiveMapUv:Ce&&p(x.emissiveMap.channel),metalnessMapUv:Ve&&p(x.metalnessMap.channel),roughnessMapUv:Qe&&p(x.roughnessMap.channel),anisotropyMapUv:Je&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&p(x.sheenRoughnessMap.channel),specularMapUv:H&&p(x.specularMap.channel),specularColorMapUv:ne&&p(x.specularColorMap.channel),specularIntensityMapUv:N&&p(x.specularIntensityMap.channel),transmissionMapUv:K&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:ge&&p(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(he||nt),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!b.attributes.uv&&(Be||ge),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Lt,decodeVideoTextureEmissive:Ce&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&x.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(S,x),d(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function d(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const S=h[x.type];let R;if(S){const C=ur[S];R=$l.clone(C.uniforms)}else R=x.uniforms;return R}function _(x,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new cC(n,S,x,r),c.push(R),u.set(S,R)),R}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function mC(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function gC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function f1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function d1(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,m,y,g,d){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:m,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:d},n[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=m,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=g,v.group=d),e++,v}function l(h,p,m,y,g,d,v){v.reversedDepth===!0&&(g=-g);const _=a(h,p,m,y,g,d);m.transmission>0?i.push(_):m.transparent===!0?r.push(_):t.push(_)}function c(h,p,m,y,g,d){const v=a(h,p,m,y,g,d);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,p){t.length>1&&t.sort(h||gC),i.length>1&&i.sort(p||f1),r.length>1&&r.sort(p||f1)}function f(){for(let h=e,p=n.length;h<p;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function vC(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new d1,n.set(i,[o])):r>=s.length?(o=new d1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Pe};break;case"SpotLight":t={position:new O,direction:new O,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function _C(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let yC=0;function MC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SC(n){const e=new xC,t=_C(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const r=new O,s=new Tt,o=new Tt;function a(c){let u=0,f=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,m=0,y=0,g=0,d=0,v=0,_=0,M=0,w=0,E=0,x=0,S=0,R=0,C=0;c.sort(MC);for(let L=0,D=c.length;L<D;L++){const b=c[L],P=b.color,z=b.intensity,k=b.distance;let G=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===to?G=b.shadow.map.texture:G=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)u+=P.r*z,f+=P.g*z,h+=P.b*z;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],z);C++}else if(b.isSunLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const W=b.shadow,q=t.get(b);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=G;const le=W.getViewportCount();for(let De=0;De<le;De++)i.sunShadowMatrix[y+De]=W.getMatrix(De),i.sunShadowCascade[y+De]=W._cascadeData[De];y+=le,m++}i.sun[p]=F,p++}else if(b.isDirectionalLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const W=b.shadow,q=t.get(b);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=b.shadow.matrix,w++}i.directional[g]=F,g++}else if(b.isSpotLight){const F=e.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(P).multiplyScalar(z),F.distance=k,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[v]=F;const W=b.shadow;if(b.map&&(i.spotLightMap[S]=b.map,S++,W.updateMatrices(b),b.castShadow&&R++),i.spotLightMatrix[v]=W.matrix,b.castShadow){const q=t.get(b);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=G,x++}v++}else if(b.isRectAreaLight){const F=e.get(b);F.color.copy(P).multiplyScalar(z),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[_]=F,_++}else if(b.isPointLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const W=b.shadow,q=t.get(b);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=b.shadow.matrix,E++}i.point[d]=F,d++}else if(b.isHemisphereLight){const F=e.get(b);F.skyColor.copy(b.color).multiplyScalar(z),F.groundColor.copy(b.groundColor).multiplyScalar(z),i.hemi[M]=F,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const U=i.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==d||U.spotLength!==v||U.rectAreaLength!==_||U.hemiLength!==M||U.numSunShadows!==m||U.numDirectionalShadows!==w||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==S||U.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=_,i.point.length=d,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,U.sunLength=p,U.directionalLength=g,U.pointLength=d,U.spotLength=v,U.rectAreaLength=_,U.hemiLength=M,U.numSunShadows=m,U.numDirectionalShadows=w,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=S,U.numLightProbes=C,i.version=yC++)}function l(c,u){let f=0,h=0,p=0,m=0,y=0,g=0;const d=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){const M=c[v];if(M.isSunLight){const w=i.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),f++}else if(M.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),h++}else if(M.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),m++}else if(M.isRectAreaLight){const w=i.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function p1(n){const e=new SC(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wC(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new p1(n),e.set(r,[a])):s>=o.length?(a=new p1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const EC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TC=`uniform sampler2D shadow_pass;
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
}`,AC=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],bC=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],m1=new Tt,Ha=new O,td=new O;function CC(n,e,t){let i=new Vl;const r=new de,s=new de,o=new Zt,a=new BE,l=new HE,c={},u=t.maxTextureSize,f={[eo]:Gn,[Gn]:eo,[mn]:mn},h=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:EC,fragmentShader:TC}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new zt;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new it(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let d=this.type;this.render=function(E,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===sy&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tu);const R=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),L=n.state;L.setBlending(qs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=d!==this.type;D&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(P=>P.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,P=E.length;b<P;b++){const z=E[b],k=z.shadow;if(k===void 0){st("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const G=k.getFrameExtents();r.multiply(G),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,k.mapSize.y=s.y));const F=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Qa){if(z.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ti(r.x,r.y,{format:to,type:ei,minFilter:li,magFilter:li,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new ha(r.x,r.y,Qi),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Ss,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Cn,k.map.depthTexture.magFilter=Cn}else z.isPointLight?(k.map=new Um(r.x),k.map.depthTexture=new Py(r.x,vr)):(k.map=new ti(r.x,r.y),k.map.depthTexture=new ha(r.x,r.y,vr)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Ss,this.type===Tu?(k.map.depthTexture.compareFunction=F?gy:my,k.map.depthTexture.minFilter=li,k.map.depthTexture.magFilter=li):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Cn,k.map.depthTexture.magFilter=Cn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,S);const q=k.camera.layers.mask&4294967294?k.camera.layers:S.layers;for(let le=0;le<W;le++){const De=k.getCamera(le);if(z.isPointLight){const J=k.camera,ve=k.matrix,Te=z.distance||J.far;Te!==J.far&&(J.far=Te,J.updateProjectionMatrix()),Ha.setFromMatrixPosition(z.matrixWorld),J.position.copy(Ha),td.copy(J.position),td.add(AC[le]),J.up.copy(bC[le]),J.lookAt(td),J.updateMatrixWorld(),ve.makeTranslation(-Ha.x,-Ha.y,-Ha.z),m1.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(m1,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,le),n.clear();else{le===0&&(n.setRenderTarget(k.map),n.clear());const J=k.getViewport(le);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),L.viewport(o)}i=k.getFrustum(le),M(x,S,De,z,q,this.type)}k.isPointLightShadow!==!0&&this.type===Qa&&v(k,S),k.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(R,C,U)};function v(E,x){const S=e.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ti(r.x,r.y,{format:to,type:ei}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,S,h,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,S,p,y,null)}function _(E,x,S,R){let C=null;const U=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const L=C.uuid,D=x.uuid;let b=c[L];b===void 0&&(b={},c[L]=b);let P=b[D];P===void 0&&(P=C.clone(),b[D]=P,x.addEventListener("dispose",w)),C=P}if(C.visible=x.visible,C.wireframe=x.wireframe,R===Qa?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const L=n.properties.get(C);L.light=S}return C}function M(E,x,S,R,C,U){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Qa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const b=e.update(E),P=E.material;if(Array.isArray(P)){const z=b.groups;for(let k=0,G=z.length;k<G;k++){const F=z[k],W=P[F.materialIndex];if(W&&W.visible){const q=_(E,W,R,U);E.onBeforeShadow(n,E,x,S,b,q,F),n.renderBufferDirect(S,null,b,q,E,F),E.onAfterShadow(n,E,x,S,b,q,F)}}}else if(P.visible){const z=_(E,P,R,U);E.onBeforeShadow(n,E,x,S,b,z,null),n.renderBufferDirect(S,null,b,z,E,null),E.onAfterShadow(n,E,x,S,b,z,null)}}const D=E.children;for(let b=0,P=D.length;b<P;b++)M(D[b],x,S,R,C,U)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],C=E.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function RC(n,e){function t(){let N=!1;const K=new Zt;let ee=null;const xe=new Zt(0,0,0,0);return{setMask:function(ge){ee!==ge&&!N&&(n.colorMask(ge,ge,ge,ge),ee=ge)},setLocked:function(ge){N=ge},setClear:function(ge,B,te,pe,$){$===!0&&(ge*=pe,B*=pe,te*=pe),K.set(ge,B,te,pe),xe.equals(K)===!1&&(n.clearColor(ge,B,te,pe),xe.copy(K))},reset:function(){N=!1,ee=null,xe.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,ee=null,xe=null,ge=null;return{setReversed:function(B){if(K!==B){const te=e.get("EXT_clip_control");B?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),K=B;const pe=ge;ge=null,this.setClear(pe)}},getReversed:function(){return K},setTest:function(B){B?ye(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(B){ee!==B&&!N&&(n.depthMask(B),ee=B)},setFunc:function(B){if(K&&(B=A2[B]),xe!==B){switch(B){case mp:n.depthFunc(n.NEVER);break;case gp:n.depthFunc(n.ALWAYS);break;case vp:n.depthFunc(n.LESS);break;case Ol:n.depthFunc(n.LEQUAL);break;case xp:n.depthFunc(n.EQUAL);break;case _p:n.depthFunc(n.GEQUAL);break;case yp:n.depthFunc(n.GREATER);break;case Mp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=B}},setLocked:function(B){N=B},setClear:function(B){ge!==B&&(ge=B,K&&(B=1-B),n.clearDepth(B))},reset:function(){N=!1,ee=null,xe=null,ge=null,K=!1}}}function r(){let N=!1,K=null,ee=null,xe=null,ge=null,B=null,te=null,pe=null,$=null;return{setTest:function(Se){N||(Se?ye(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Se){K!==Se&&!N&&(n.stencilMask(Se),K=Se)},setFunc:function(Se,We,we){(ee!==Se||xe!==We||ge!==we)&&(n.stencilFunc(Se,We,we),ee=Se,xe=We,ge=we)},setOp:function(Se,We,we){(B!==Se||te!==We||pe!==we)&&(n.stencilOp(Se,We,we),B=Se,te=We,pe=we)},setLocked:function(Se){N=Se},setClear:function(Se){$!==Se&&(n.clearStencil(Se),$=Se)},reset:function(){N=!1,K=null,ee=null,xe=null,ge=null,B=null,te=null,pe=null,$=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},f={},h={},p=new WeakMap,m=[],y=null,g=!1,d=null,v=null,_=null,M=null,w=null,E=null,x=null,S=new Pe(0,0,0),R=0,C=!1,U=null,L=null,D=null,b=null,P=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,G=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=G>=2);let W=null,q={};const le=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),J=new Zt().fromArray(le),ve=new Zt().fromArray(De);function Te(N,K,ee,xe){const ge=new Uint8Array(4),B=n.createTexture();n.bindTexture(N,B),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<ee;te++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(K+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return B}const be={};be[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc(Ol),ue(!1),he(nv),ye(n.CULL_FACE),ae(qs);function ye(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Ue(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function at(N,K){return h[N]!==K?(n.bindFramebuffer(N,K),h[N]=K,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=K),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Be(N,K){let ee=m,xe=!1;if(N){ee=p.get(K),ee===void 0&&(ee=[],p.set(K,ee));const ge=N.textures;if(ee.length!==ge.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let B=0,te=ge.length;B<te;B++)ee[B]=n.COLOR_ATTACHMENT0+B;ee.length=ge.length,xe=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,xe=!0);xe&&n.drawBuffers(ee)}function et(N){return y!==N?(n.useProgram(N),y=N,!0):!1}const ze={[Lo]:n.FUNC_ADD,[Kw]:n.FUNC_SUBTRACT,[Zw]:n.FUNC_REVERSE_SUBTRACT};ze[Jw]=n.MIN,ze[Qw]=n.MAX;const re={[jw]:n.ZERO,[e2]:n.ONE,[t2]:n.SRC_COLOR,[oy]:n.SRC_ALPHA,[a2]:n.SRC_ALPHA_SATURATE,[s2]:n.DST_COLOR,[i2]:n.DST_ALPHA,[n2]:n.ONE_MINUS_SRC_COLOR,[ay]:n.ONE_MINUS_SRC_ALPHA,[o2]:n.ONE_MINUS_DST_COLOR,[r2]:n.ONE_MINUS_DST_ALPHA,[l2]:n.CONSTANT_COLOR,[c2]:n.ONE_MINUS_CONSTANT_COLOR,[u2]:n.CONSTANT_ALPHA,[h2]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(N,K,ee,xe,ge,B,te,pe,$,Se){if(N===qs){g===!0&&(Ue(n.BLEND),g=!1);return}if(g===!1&&(ye(n.BLEND),g=!0),N!==$w){if(N!==d||Se!==C){if((v!==Lo||w!==Lo)&&(n.blendEquation(n.FUNC_ADD),v=Lo,w=Lo),Se)switch(N){case pl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFunc(n.ONE,n.ONE);break;case iv:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rv:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:bt("WebGLState: Invalid blending: ",N);break}else switch(N){case pl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iv:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rv:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",N);break}_=null,M=null,E=null,x=null,S.set(0,0,0),R=0,d=N,C=Se}return}ge=ge||K,B=B||ee,te=te||xe,(K!==v||ge!==w)&&(n.blendEquationSeparate(ze[K],ze[ge]),v=K,w=ge),(ee!==_||xe!==M||B!==E||te!==x)&&(n.blendFuncSeparate(re[ee],re[xe],re[B],re[te]),_=ee,M=xe,E=B,x=te),(pe.equals(S)===!1||$!==R)&&(n.blendColor(pe.r,pe.g,pe.b,$),S.copy(pe),R=$),d=N,C=!1}function fe(N,K){N.side===mn?Ue(n.CULL_FACE):ye(n.CULL_FACE);let ee=N.side===Gn;K&&(ee=!ee),ue(ee),N.blending===pl&&N.transparent===!1?ae(qs):ae(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const xe=N.stencilWrite;a.setTest(xe),xe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ce(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(N){U!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),U=N)}function he(N){N!==Yw?(ye(n.CULL_FACE),N!==L&&(N===nv?n.cullFace(n.BACK):N===qw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),L=N}function Ge(N){N!==D&&(k&&n.lineWidth(N),D=N)}function Ce(N,K,ee){N?(ye(n.POLYGON_OFFSET_FILL),(b!==K||P!==ee)&&(b=K,P=ee,o.getReversed()&&(K=-K,ee=-ee),n.polygonOffset(K,ee))):Ue(n.POLYGON_OFFSET_FILL)}function Ve(N){N?ye(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function Qe(N){N===void 0&&(N=n.TEXTURE0+z-1),W!==N&&(n.activeTexture(N),W=N)}function nt(N,K,ee){ee===void 0&&(W===null?ee=n.TEXTURE0+z-1:ee=W);let xe=q[ee];xe===void 0&&(xe={type:void 0,texture:void 0},q[ee]=xe),(xe.type!==N||xe.texture!==K)&&(W!==ee&&(n.activeTexture(ee),W=ee),n.bindTexture(N,K||be[N]),xe.type=N,xe.texture=K)}function Y(){const N=q[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function je(){try{n.compressedTexImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function lt(){try{n.texSubImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function _e(){try{n.texSubImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function Je(){try{n.texStorage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function T(){try{n.texImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function Q(){try{n.texImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function me(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function ce(N,K){f[N]!==K&&(n.pixelStorei(N,K),f[N]=K)}function Me(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Ae(N){ve.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ve.copy(N))}function oe(N,K){let ee=c.get(K);ee===void 0&&(ee=new WeakMap,c.set(K,ee));let xe=ee.get(N);xe===void 0&&(xe=n.getUniformBlockIndex(K,N.name),n.uniformBlockBinding(K,xe,xe),ee.set(N,xe))}function H(N,K,ee){const ge=c.get(K).get(N);l[ge]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,ee),l[ge]=ee)}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},W=null,q={},h={},l={},p=new WeakMap,m=[],y=null,g=!1,d=null,v=null,_=null,M=null,w=null,E=null,x=null,S=new Pe(0,0,0),R=0,C=!1,U=null,L=null,D=null,b=null,P=null,J.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:Ue,bindFramebuffer:at,drawBuffers:Be,useProgram:et,setBlending:ae,setMaterial:fe,setFlipSided:ue,setCullFace:he,setLineWidth:Ge,setPolygonOffset:Ce,setScissorTest:Ve,activeTexture:Qe,bindTexture:nt,unbindTexture:Y,compressedTexImage2D:Dt,compressedTexImage3D:je,texImage2D:T,texImage3D:Q,pixelStorei:ce,getParameter:me,updateUBOMapping:oe,uniformBlockBinding:H,texStorage2D:Je,texStorage3D:I,texSubImage2D:lt,texSubImage3D:_e,compressedTexSubImage2D:vt,compressedTexSubImage3D:Fe,scissor:Me,viewport:Ae,reset:ne}}function PC(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,f=new Set;let h;const p=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,T){return g?new OffscreenCanvas(I,T):ch("canvas")}function v(I,T,Q){let me=1;const ce=Je(I);if((ce.width>Q||ce.height>Q)&&(me=Q/Math.max(ce.width,ce.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Me=Math.floor(me*ce.width),Ae=Math.floor(me*ce.height);h===void 0&&(h=d(Me,Ae));const oe=T?d(Me,Ae):h;return oe.width=Me,oe.height=Ae,oe.getContext("2d").drawImage(I,0,0,Me,Ae),st("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Ae+")."),oe}else return"data"in I&&st("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function _(I){return I.generateMipmaps}function M(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,T,Q,me,ce,Me=!1){if(I!==null){if(n[I]!==void 0)return n[I];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ae;me&&(Ae=e.get("EXT_texture_norm16"),Ae||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=T;if(T===n.RED&&(Q===n.FLOAT&&(oe=n.R32F),Q===n.HALF_FLOAT&&(oe=n.R16F),Q===n.UNSIGNED_BYTE&&(oe=n.R8),Q===n.UNSIGNED_SHORT&&Ae&&(oe=Ae.R16_EXT),Q===n.SHORT&&Ae&&(oe=Ae.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(oe=n.R8UI),Q===n.UNSIGNED_SHORT&&(oe=n.R16UI),Q===n.UNSIGNED_INT&&(oe=n.R32UI),Q===n.BYTE&&(oe=n.R8I),Q===n.SHORT&&(oe=n.R16I),Q===n.INT&&(oe=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(oe=n.RG32F),Q===n.HALF_FLOAT&&(oe=n.RG16F),Q===n.UNSIGNED_BYTE&&(oe=n.RG8),Q===n.UNSIGNED_SHORT&&Ae&&(oe=Ae.RG16_EXT),Q===n.SHORT&&Ae&&(oe=Ae.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(oe=n.RG8UI),Q===n.UNSIGNED_SHORT&&(oe=n.RG16UI),Q===n.UNSIGNED_INT&&(oe=n.RG32UI),Q===n.BYTE&&(oe=n.RG8I),Q===n.SHORT&&(oe=n.RG16I),Q===n.INT&&(oe=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),Q===n.UNSIGNED_INT&&(oe=n.RGB32UI),Q===n.BYTE&&(oe=n.RGB8I),Q===n.SHORT&&(oe=n.RGB16I),Q===n.INT&&(oe=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),Q===n.UNSIGNED_INT&&(oe=n.RGBA32UI),Q===n.BYTE&&(oe=n.RGBA8I),Q===n.SHORT&&(oe=n.RGBA16I),Q===n.INT&&(oe=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&Ae&&(oe=Ae.RGB16_EXT),Q===n.SHORT&&Ae&&(oe=Ae.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),T===n.RGBA){const H=Me?lh:Et.getTransfer(ce);Q===n.FLOAT&&(oe=n.RGBA32F),Q===n.HALF_FLOAT&&(oe=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(oe=H===Lt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Ae&&(oe=Ae.RGBA16_EXT),Q===n.SHORT&&Ae&&(oe=Ae.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(I,T){let Q;return I?T===null||T===vr||T===la?Q=n.DEPTH24_STENCIL8:T===Qi?Q=n.DEPTH32F_STENCIL8:T===Bl&&(Q=n.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vr||T===la?Q=n.DEPTH_COMPONENT24:T===Qi?Q=n.DEPTH_COMPONENT32F:T===Bl&&(Q=n.DEPTH_COMPONENT16),Q}function S(I,T){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Cn&&I.minFilter!==li?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){const T=new WeakRef(I);i.get(I).__ref=T,m.add(T),y.register(I,T,T)}function C(I){const T=i.get(I).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function U(I){D(I.target)}function L(I){b(I.target)}function D(I){I.removeEventListener("dispose",U),C(I),z(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function b(I){I.removeEventListener("dispose",L),C(I),G(I)}function P(){for(const I of m){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?b(T):D(T))}m.clear(),f.clear()}function z(I){const T=i.get(I);if(T.__webglInit===void 0)return;const Q=I.source,me=p.get(Q);if(me){const ce=me[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&k(I),Object.keys(me).length===0&&p.delete(Q)}i.remove(I)}function k(I){const T=i.get(I);n.deleteTexture(T.__webglTexture);const Q=I.source,me=p.get(Q);delete me[T.__cacheKey],o.memory.textures--}function G(I){const T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=I.depthTexture;if(Q&&Q.renderTarget===I&&D(Q),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let Me=0;Me<T.__webglFramebuffer[ce].length;Me++)n.deleteFramebuffer(T.__webglFramebuffer[ce][Me]);else n.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ce]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const me=I.textures;for(let ce=0,Me=me.length;ce<Me;ce++){const Ae=i.get(me[ce]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),o.memory.textures--),i.remove(me[ce])}i.remove(I)}let F=0;function W(){F=0}function q(){return F}function le(I){F=I}function De(){const I=F;return I>=r.maxTextures&&st("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,I}function J(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ve(I,T){const Q=i.get(I);if(I.isVideoTexture&&vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){const me=I.image;if(me===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Q,I,T);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function Te(I,T){const Q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){fe(Q,I,T);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function be(I,T){const Q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){fe(Q,I,T);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function ye(I,T){const Q=i.get(I);if(I.version>0&&Q.__version!==I.version){ue(Q,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}const Ue={[kl]:n.REPEAT,[Nr]:n.CLAMP_TO_EDGE,[Sp]:n.MIRRORED_REPEAT},at={[Cn]:n.NEAREST,[p2]:n.NEAREST_MIPMAP_NEAREST,[Ec]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[Ef]:n.LINEAR_MIPMAP_NEAREST,[cs]:n.LINEAR_MIPMAP_LINEAR},Be={[x2]:n.NEVER,[vy]:n.ALWAYS,[_2]:n.LESS,[my]:n.LEQUAL,[y2]:n.EQUAL,[gy]:n.GEQUAL,[M2]:n.GREATER,[S2]:n.NOTEQUAL};function et(I,T){if(T.type===Qi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===li||T.magFilter===Ef||T.magFilter===Ec||T.magFilter===cs||T.minFilter===li||T.minFilter===Ef||T.minFilter===Ec||T.minFilter===cs)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ue[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ue[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ue[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,at[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Cn||T.minFilter!==Ec&&T.minFilter!==cs||T.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ze(I,T){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",U),R(T));const me=T.source;let ce=p.get(me);ce===void 0&&(ce={},p.set(me,ce));const Me=J(T);if(Me!==I.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ce[Me].usedTimes++;const Ae=ce[I.__cacheKey];Ae!==void 0&&(ce[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&k(T)),I.__cacheKey=Me,I.__webglTexture=ce[Me].texture}return Q}function re(I,T,Q){return Math.floor(Math.floor(I/Q)/T)}function ae(I,T,Q,me){const Me=I.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,me,T.data);else{Me.sort((N,K)=>N.start-K.start);let Ae=0;for(let N=1;N<Me.length;N++){const K=Me[Ae],ee=Me[N],xe=K.start+K.count,ge=re(ee.start,T.width,4),B=re(K.start,T.width,4);ee.start<=xe+1&&ge===B&&re(ee.start+ee.count-1,T.width,4)===ge?K.count=Math.max(K.count,ee.start+ee.count-K.start):(++Ae,Me[Ae]=ee)}Me.length=Ae+1;const oe=t.getParameter(n.UNPACK_ROW_LENGTH),H=t.getParameter(n.UNPACK_SKIP_PIXELS),ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let N=0,K=Me.length;N<K;N++){const ee=Me[N],xe=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),B=xe%T.width,te=Math.floor(xe/T.width),pe=ge,$=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,te),t.texSubImage2D(n.TEXTURE_2D,0,B,te,pe,$,Q,me,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,H),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function fe(I,T,Q){let me=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=n.TEXTURE_3D);const ce=ze(I,T),Me=T.source;t.bindTexture(me,I.__webglTexture,n.TEXTURE0+Q);const Ae=i.get(Me);if(Me.version!==Ae.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const $=Et.getPrimaries(Et.workingColorSpace),Se=T.colorSpace===os?null:Et.getPrimaries(T.colorSpace),We=T.colorSpace===os||$===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let H=v(T.image,!1,r.maxTextureSize);H=Fe(T,H);const ne=s.convert(T.format,T.colorSpace),N=s.convert(T.type);let K=E(T.internalFormat,ne,N,T.normalized,T.colorSpace,T.isVideoTexture);et(me,T);let ee;const xe=T.mipmaps,ge=T.isVideoTexture!==!0,B=Ae.__version===void 0||ce===!0,te=Me.dataReady,pe=S(T,H);if(T.isDepthTexture)K=x(T.format===us,T.type),B&&(ge?t.texStorage2D(n.TEXTURE_2D,1,K,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,K,H.width,H.height,0,ne,N,null));else if(T.isDataTexture)if(xe.length>0){ge&&B&&t.texStorage2D(n.TEXTURE_2D,pe,K,xe[0].width,xe[0].height);for(let $=0,Se=xe.length;$<Se;$++)ee=xe[$],ge?te&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ee.width,ee.height,ne,N,ee.data):t.texImage2D(n.TEXTURE_2D,$,K,ee.width,ee.height,0,ne,N,ee.data);T.generateMipmaps=!1}else ge?(B&&t.texStorage2D(n.TEXTURE_2D,pe,K,H.width,H.height),te&&ae(T,H,ne,N)):t.texImage2D(n.TEXTURE_2D,0,K,H.width,H.height,0,ne,N,H.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,K,xe[0].width,xe[0].height,H.depth);for(let $=0,Se=xe.length;$<Se;$++)if(ee=xe[$],T.format!==fr)if(ne!==null)if(ge){if(te)if(T.layerUpdates.size>0){const We=$v(ee.width,ee.height,T.format,T.type);for(const we of T.layerUpdates){const ct=ee.data.subarray(we*We/ee.data.BYTES_PER_ELEMENT,(we+1)*We/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,we,ee.width,ee.height,1,ne,ct)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ee.width,ee.height,H.depth,ne,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,K,ee.width,ee.height,H.depth,0,ee.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ee.width,ee.height,H.depth,ne,N,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,K,ee.width,ee.height,H.depth,0,ne,N,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&B&&t.texStorage2D(n.TEXTURE_2D,pe,K,xe[0].width,xe[0].height);for(let $=0,Se=xe.length;$<Se;$++)ee=xe[$],T.format!==fr?ne!==null?ge?te&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,ee.width,ee.height,ne,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,$,K,ee.width,ee.height,0,ee.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?te&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ee.width,ee.height,ne,N,ee.data):t.texImage2D(n.TEXTURE_2D,$,K,ee.width,ee.height,0,ne,N,ee.data)}else if(T.isDataArrayTexture)if(ge){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,K,H.width,H.height,H.depth),te)if(T.layerUpdates.size>0){const $=$v(H.width,H.height,T.format,T.type);for(const Se of T.layerUpdates){const We=H.data.subarray(Se*$/H.data.BYTES_PER_ELEMENT,(Se+1)*$/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,H.width,H.height,1,ne,N,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ne,N,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,H.width,H.height,H.depth,0,ne,N,H.data);else if(T.isData3DTexture)ge?(B&&t.texStorage3D(n.TEXTURE_3D,pe,K,H.width,H.height,H.depth),te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ne,N,H.data)):t.texImage3D(n.TEXTURE_3D,0,K,H.width,H.height,H.depth,0,ne,N,H.data);else if(T.isFramebufferTexture){if(B)if(ge)t.texStorage2D(n.TEXTURE_2D,pe,K,H.width,H.height);else{let $=H.width,Se=H.height;for(let We=0;We<pe;We++)t.texImage2D(n.TEXTURE_2D,We,K,$,Se,0,ne,N,null),$>>=1,Se>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const $=n.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),H.parentNode!==$){$.appendChild(H),f.add(T),$.onpaint=Se=>{const We=Se.changedElements;for(const we of f)We.includes(we.image)&&(we.needsUpdate=!0)},$.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,H);else{const We=n.RGBA,we=n.RGBA,ct=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,we,ct,H)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ge&&B){const $=Je(xe[0]);t.texStorage2D(n.TEXTURE_2D,pe,K,$.width,$.height)}for(let $=0,Se=xe.length;$<Se;$++)ee=xe[$],ge?te&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ne,N,ee):t.texImage2D(n.TEXTURE_2D,$,K,ne,N,ee);T.generateMipmaps=!1}else if(ge){if(B){const $=Je(H);t.texStorage2D(n.TEXTURE_2D,pe,K,$.width,$.height)}te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,N,H)}else t.texImage2D(n.TEXTURE_2D,0,K,ne,N,H);_(T)&&T.mipmapsAutoUpdate===!0&&M(me),Ae.__version=Me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ue(I,T,Q){if(T.image.length!==6)return;const me=ze(I,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Q);const Me=i.get(ce);if(ce.version!==Me.__version||me===!0){t.activeTexture(n.TEXTURE0+Q);const Ae=Et.getPrimaries(Et.workingColorSpace),oe=T.colorSpace===os?null:Et.getPrimaries(T.colorSpace),H=T.colorSpace===os||Ae===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const ne=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,K=[];for(let we=0;we<6;we++)!ne&&!N?K[we]=v(T.image[we],!0,r.maxCubemapSize):K[we]=N?T.image[we].image:T.image[we],K[we]=Fe(T,K[we]);const ee=K[0],xe=s.convert(T.format,T.colorSpace),ge=s.convert(T.type);let B=E(T.internalFormat,xe,ge,T.normalized,T.colorSpace);const te=T.isVideoTexture!==!0,pe=Me.__version===void 0||me===!0,$=ce.dataReady;let Se=S(T,ee);et(n.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(B=x(T.format===us,T.type),pe)if(te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,ee.width,ee.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,B,ee.width,ee.height,0,xe,ge,null)}else if(ne){te&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,B,ee.width,ee.height);for(let we=0;we<6;we++){We=K[we].mipmaps;for(let ct=0;ct<We.length;ct++){const At=We[ct];T.format!==fr?xe!==null?te?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ct,0,0,At.width,At.height,xe,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ct,B,At.width,At.height,0,At.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ct,0,0,At.width,At.height,xe,ge,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ct,B,At.width,At.height,0,xe,ge,At.data)}}}else{if(We=T.mipmaps,te&&pe){We.length>0&&Se++;const we=Je(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,B,we.width,we.height)}for(let we=0;we<6;we++)if(N){te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,K[we].width,K[we].height,xe,ge,K[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,B,K[we].width,K[we].height,0,xe,ge,K[we].data);for(let ct=0;ct<We.length;ct++){const Ut=We[ct].image[we].image;te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ct+1,0,0,Ut.width,Ut.height,xe,ge,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ct+1,B,Ut.width,Ut.height,0,xe,ge,Ut.data)}}else{te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,xe,ge,K[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,B,xe,ge,K[we]);for(let ct=0;ct<We.length;ct++){const At=We[ct];te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ct+1,0,0,xe,ge,At.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ct+1,B,xe,ge,At.image[we])}}}_(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Me.__version=ce.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function he(I,T,Q,me,ce,Me){const Ae=s.convert(Q.format,Q.colorSpace),oe=s.convert(Q.type),H=E(Q.internalFormat,Ae,oe,Q.normalized,Q.colorSpace),ne=i.get(T),N=i.get(Q);if(N.__renderTarget=T,!ne.__hasExternalTextures){const K=Math.max(1,T.width>>Me),ee=Math.max(1,T.height>>Me);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,H,K,ee,T.depth,0,Ae,oe,null):t.texImage2D(ce,Me,H,K,ee,0,Ae,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ce,N.__webglTexture,0,lt(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ce,N.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(I,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){const me=T.depthTexture,ce=me&&me.isDepthTexture?me.type:null,Me=x(T.stencilBuffer,ce),Ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(T),Me,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(T),Me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,I)}else{const me=T.textures;for(let ce=0;ce<me.length;ce++){const Me=me[ce],Ae=s.convert(Me.format,Me.colorSpace),oe=s.convert(Me.type),H=E(Me.internalFormat,Ae,oe,Me.normalized,Me.colorSpace);_e(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(T),H,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(T),H,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,H,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(I,T,Q){const me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=i.get(T.depthTexture);ce.__renderTarget=T;const Me=me?T.depthTexture.image[0]:T.depthTexture.image;(!ce.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),me?ye(T.depthTexture,0):ve(T.depthTexture,0);const Ae=ce.__webglTexture,oe=lt(T),H=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,ne=T.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ss)_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,H,Ae,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,ne,H,Ae,0);else if(T.depthTexture.format===us)_e(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,H,Ae,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,ne,H,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(I){const T=i.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const me=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),me){const ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,me.removeEventListener("dispose",ce)};me.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=me}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let me=0;me<6;me++)Ce(T.__webglFramebuffer[me],I,me);else I.texture.mipmaps.length>0?Ce(T.__webglFramebuffer[0],I,0):Ce(T.__webglFramebuffer,I,0);else if(Q){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]===void 0)T.__webglDepthbuffer[me]=n.createRenderbuffer(),Ge(T.__webglDepthbuffer[me],I,!1);else{const ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ge(T.__webglDepthbuffer,I,!1);else{const ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(I,T,Q){const me=i.get(I);T!==void 0&&he(me.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Ve(I)}function nt(I){const T=I.texture,Q=i.get(I),me=i.get(T);I.addEventListener("dispose",L),R(I);const ce=I.textures,Me=I.isWebGLCubeRenderTarget===!0,Ae=ce.length>1;if(Ae||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=T.version,o.memory.textures++),Me){Q.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0){Q.__webglFramebuffer[oe]=[];for(let H=0;H<T.mipmaps.length;H++)Q.__webglFramebuffer[oe][H]=n.createFramebuffer()}else Q.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)Q.__webglFramebuffer[oe]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let oe=0,H=ce.length;oe<H;oe++){const ne=i.get(ce[oe]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&_e(I)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let oe=0;oe<ce.length;oe++){const H=ce[oe];Q.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[oe]);const ne=s.convert(H.format,H.colorSpace),N=s.convert(H.type),K=E(H.internalFormat,ne,N,H.normalized,H.colorSpace,I.isXRRenderTarget===!0),ee=lt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,K,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Q.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ge(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),et(n.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0)for(let H=0;H<T.mipmaps.length;H++)he(Q.__webglFramebuffer[oe][H],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,H);else he(Q.__webglFramebuffer[oe],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);_(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let oe=0,H=ce.length;oe<H;oe++){const ne=ce[oe],N=i.get(ne);let K=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,N.__webglTexture),et(K,ne),he(Q.__webglFramebuffer,I,ne,n.COLOR_ATTACHMENT0+oe,K,0),_(ne)&&M(K)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,me.__webglTexture),et(oe,T),T.mipmaps.length>0)for(let H=0;H<T.mipmaps.length;H++)he(Q.__webglFramebuffer[H],I,T,n.COLOR_ATTACHMENT0,oe,H);else he(Q.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,oe,0);_(T)?M(oe):T.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ve(I)}function Y(I){const T=I.textures;for(let Q=0,me=T.length;Q<me;Q++){const ce=T[Q];if(_(ce)&&ce.mipmapsAutoUpdate===!0){const Me=w(I),Ae=i.get(ce).__webglTexture;t.bindTexture(Me,Ae),M(Me),t.unbindTexture()}}}const Dt=[];function je(I){if(I.samples>0){if(_e(I)===!1){const T=I.textures,Q=I.width,me=I.height;let ce=n.COLOR_BUFFER_BIT;const Me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(I),oe=T.length>1;if(oe)for(let ne=0;ne<T.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ne=0;ne<T.length;ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ne]);const N=i.get(T[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,Q,me,0,0,Q,me,ce,n.NEAREST),l===!0&&(Dt.length=0,Dt.push(n.COLOR_ATTACHMENT0+ne),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Dt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let ne=0;ne<T.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ne]);const N=i.get(T[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function lt(I){return Math.min(r.maxSamples,I.samples)}function _e(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(I){const T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Fe(I,T){const Q=I.colorSpace,me=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==ah&&Q!==os&&(Et.getTransfer(Q)===Lt?(me!==fr||ce!==Mi)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",Q)),T}function Je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=W,this.getTextureUnits=q,this.setTextureUnits=le,this.setTexture2D=ve,this.setTexture2DArray=Te,this.setTexture3D=be,this.setTextureCube=ye,this.rebindTextures=Qe,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=_e,this.dispose=P}function LC(n,e){function t(i,r=os){let s;const o=Et.getTransfer(r);if(i===Mi)return n.UNSIGNED_BYTE;if(i===vm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cy)return n.BYTE;if(i===uy)return n.SHORT;if(i===Bl)return n.UNSIGNED_SHORT;if(i===gm)return n.INT;if(i===vr)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===ei)return n.HALF_FLOAT;if(i===dy)return n.ALPHA;if(i===py)return n.RGB;if(i===fr)return n.RGBA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===_m)return n.RED;if(i===ym)return n.RED_INTEGER;if(i===to)return n.RG;if(i===Mm)return n.RG_INTEGER;if(i===Sm)return n.RGBA_INTEGER;if(i===Au||i===bu||i===Cu||i===Ru)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Au)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Au)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ru)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wp||i===Ep||i===Tp||i===Ap)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ep)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ap)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bp||i===Cp||i===Rp||i===Pp||i===Lp||i===sh||i===Ip)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bp||i===Cp)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Rp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pp)return s.COMPRESSED_R11_EAC;if(i===Lp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===sh)return s.COMPRESSED_RG11_EAC;if(i===Ip)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Np||i===Dp||i===Up||i===Fp||i===Op||i===zp||i===kp||i===Bp||i===Hp||i===Gp||i===Vp||i===Wp||i===Xp||i===Yp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Np)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Up)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Op)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yp)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qp||i===$p||i===Kp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qp)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$p)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zp||i===Jp||i===oh||i===Qp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Jp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===la?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const IC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NC=`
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

}`;class DC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ly(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wn({vertexShader:IC,fragmentShader:NC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class UC extends ao{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,m=null;const y=typeof XRWebGLBinding<"u",g=new DC,d={},v=t.getContextAttributes();let _=null,M=null;const w=[],E=[],x=new de;let S=null,R=null;const C=new yi;C.viewport=new Zt;const U=new yi;U.viewport=new Zt;const L=[C,U],D=new WE;let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=w[J];return ve===void 0&&(ve=new Nf,w[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=w[J];return ve===void 0&&(ve=new Nf,w[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=w[J];return ve===void 0&&(ve=new Nf,w[J]=ve),ve.getHandSpace()};function z(J){const ve=E.indexOf(J.inputSource);if(ve===-1)return;const Te=w[ve];Te!==void 0&&(Te.update(J.inputSource,J.frame,c||o),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",G);for(let J=0;J<w.length;J++){const ve=E[J];ve!==null&&(E[J]=null,w[J].disconnect(ve))}b=null,P=null,g.reset();for(const J in d)delete d[J];if(e.setRenderTarget(_),p=null,h=null,f=null,r=null,M=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){const J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,be=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?us:Ss,be=v.stencil?la:vr);const Ue={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new ti(h.textureWidth,h.textureHeight,{format:fr,type:Mi,depthTexture:new ha(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ti(p.framebufferWidth,p.framebufferHeight,{format:fr,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(J){for(let ve=0;ve<J.removed.length;ve++){const Te=J.removed[ve],be=E.indexOf(Te);be>=0&&(E[be]=null,w[be].disconnect(Te))}for(let ve=0;ve<J.added.length;ve++){const Te=J.added[ve];let be=E.indexOf(Te);if(be===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=E.length){E.push(Te),be=Ue;break}else if(E[Ue]===null){E[Ue]=Te,be=Ue;break}if(be===-1)break}const ye=w[be];ye&&ye.connect(Te)}}function F(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ve=J.near,Te=J.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),D.near=U.near=C.near=ve,D.far=U.far=C.far=Te,(b!==D.near||P!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),b=D.near,P=D.far),D.layers.mask=J.layers.mask|6,C.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const be=J.parent,ye=D.cameras;F(D,be);for(let Ue=0;Ue<ye.length;Ue++)F(ye[Ue],be);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),W(J,D,be)};function W(J,ve,Te){Te===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=jp*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(J){return d[J]};let q=null;function le(J,ve){if(u=ve.getViewerPose(c||o),m=ve,u!==null){const Te=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let be=!1;Te.length!==D.cameras.length&&(D.cameras.length=0,be=!0);for(let Be=0;Be<Te.length;Be++){const et=Te[Be];let ze=null;if(p!==null)ze=p.getViewport(et);else{const ae=f.getViewSubImage(h,et);ze=ae.viewport,Be===0&&(e.setRenderTargetTextures(M,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(M))}let re=L[Be];re===void 0&&(re=new yi,re.layers.enable(Be),re.viewport=new Zt,L[Be]=re),re.matrix.fromArray(et.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(et.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ze.x,ze.y,ze.width,ze.height),Be===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),be===!0&&D.cameras.push(re)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();const Be=f.getDepthInformation(Te[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,r.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Be=0;Be<Te.length;Be++){const et=Te[Be].camera;if(et){let ze=d[et];ze||(ze=new Ly,d[et]=ze);const re=f.getCameraImage(et);ze.sourceTexture=re}}}}for(let Te=0;Te<w.length;Te++){const be=E[Te],ye=w[Te];be!==null&&ye!==void 0&&ye.update(be,ve,c||o)}q&&q(J,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),m=null}const De=new qy;De.setAnimationLoop(le),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}}const FC=new Tt,iM=new ht;iM.set(-1,0,0,0,1,0,0,0,1);function OC(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Gy(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,_,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),h(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),y(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,_):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Gn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Gn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=e.get(d),_=v.envMap,M=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(FC.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(iM),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=_*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){const v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function zC(n,e,t,i){let r={},s={};function o(v,_){const M=_.program;i.uniformBlockBinding(v,M,r[v.id])}function a(v,_){let M=r[v.id];M===void 0&&(m(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",g));const w=_.program;i.updateUBOMapping(v,w);const E=e.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){const _=n.createBuffer(),M=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(v){const _=r[v.id],M=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,x=M.length;E<x;E++){const S=M[E];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)u(S[R],E,R,w);else u(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,M,w){if(h(v,_,M,w)===!0){const E=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){const C=x[R],U=y(C,!0);f(C,v.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function f(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function h(v,_,M,w){const E=v.value,x=_+"_"+M;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);const S=w[x];let R=!1;for(let C=0;C<E.length;C++)p(E[C],S,C)===!0&&(R=!0);return R}return p(E,w,x)}function p(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{const w=_[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){const _=v.uniforms;let M=0;const w=16;for(let x=0,S=_.length;x<S;x++){const R=Array.isArray(_[x])?_[x]:[_[x]];for(let C=0,U=R.length;C<U;C++){const L=R[C],D=Array.isArray(L.value)?L.value:[L.value],b=Array.isArray(_[x])||Array.isArray(L.value);let P=M;for(let k=0,G=D.length;k<G;k++){const F=D[k],W=y(F,b),q=M%w,le=q%W.boundary,De=q+le;M+=le,De!==0&&w-De<W.storage&&(M+=w-De),k===0&&(P=M),M+=W.storage}const z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((M-P)/Float32Array.BYTES_PER_ELEMENT),L.__offset=P}}const E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function y(v,_){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):st("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){const _=v.target;_.removeEventListener("dispose",g),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:d}}const kC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let lr=null;function BC(){return lr===null&&(lr=new by(kC,16,16,to,ei),lr.name="DFG_LUT",lr.minFilter=li,lr.magFilter=li,lr.wrapS=Nr,lr.wrapT=Nr,lr.generateMipmaps=!1,lr.needsUpdate=!0),lr}class HC{constructor(e={}){const{canvas:t=E2(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Mi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const y=p,g=new Set([Sm,Mm,ym]),d=new Set([Mi,vr,Bl,la,vm,xm]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const x=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,L=null,D=null,b=null,P=null;this._outputColorSpace=vi;let z=0,k=0,G=null,F=-1,W=null;const q=new Zt,le=new Zt;let De=null;const J=new Pe(0);let ve=0,Te=t.width,be=t.height,ye=1,Ue=null,at=null;const Be=new Zt(0,0,Te,be),et=new Zt(0,0,Te,be);let ze=!1;const re=new Vl,ae=new bm;let fe=!1,ue=!1;const he=new Tt,Ge=new O,Ce=new Zt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function nt(){return G===null?ye:1}let Y=i;function Dt(A,X){return t.getContext(A,X)}let je,lt,_e,vt,Fe,Je,I,T,Q,me,ce,Me,Ae,oe,H,ne,N,K,ee,xe,ge,B,te;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cm}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",we,!1),Y===null){const X="webgl2";if(Y=Dt(X,A),Y===null)throw Dt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(A){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",we,!1),bt("WebGLRenderer: "+A.message),A}function pe(){je=new WA(Y),je.init(),ge=new LC(Y,je),lt=new NA(Y,je,e,ge),_e=new RC(Y,je),lt.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),D=Y.createFramebuffer(),b=Y.createFramebuffer(),P=Y.createFramebuffer(),vt=new qA(Y),Fe=new mC,Je=new PC(Y,je,_e,Fe,lt,ge,vt),I=new VA(C),T=new KE(Y),B=new LA(Y,T),Q=new XA(Y,T,vt,B),me=new KA(Y,Q,T,B,vt),K=new $A(Y,lt,Je),H=new DA(Fe),ce=new pC(C,I,je,lt,B,H),Me=new OC(C,Fe),Ae=new vC,oe=new wC(je),N=new PA(C,I,_e,me,m,l),ne=new CC(C,me,lt),te=new zC(Y,vt,lt,_e),ee=new IA(Y,je,vt),xe=new YA(Y,je,vt),vt.programs=ce.programs,C.capabilities=lt,C.extensions=je,C.properties=Fe,C.renderLists=Ae,C.shadowMap=ne,C.state=_e,C.info=vt}y!==Mi&&(R=new JA(y,t.width,t.height,a,r,s));const $=new UC(C,Y);this.xr=$,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A!==void 0&&(ye=A,this.setSize(Te,be,!1))},this.getSize=function(A){return A.set(Te,be)},this.setSize=function(A,X,ie=!0){if($.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,be=X,t.width=Math.floor(A*ye),t.height=Math.floor(X*ye),ie===!0&&(t.style.width=A+"px",t.style.height=X+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(Te*ye,be*ye).floor()},this.setDrawingBufferSize=function(A,X,ie){Te=A,be=X,ye=ie,t.width=Math.floor(A*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(y===Mi){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,X,ie,Z){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,X,ie,Z),_e.viewport(q.copy(Be).multiplyScalar(nt()).round())},this.getScissor=function(A){return A.copy(et)},this.setScissor=function(A,X,ie,Z){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,X,ie,Z),_e.scissor(le.copy(et).multiplyScalar(nt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){_e.setScissorTest(ze=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ie=!0){let Z=0;if(A){let j=!1;if(G!==null){const Re=G.texture.format;j=g.has(Re)}if(j){const Re=G.texture.type,Ie=d.has(Re),Ne=N.getClearColor(),He=N.getClearAlpha(),Ke=Ne.r,ft=Ne.g,St=Ne.b;Ie?(v[0]=Ke,v[1]=ft,v[2]=St,v[3]=He,Y.clearBufferuiv(Y.COLOR,0,v)):(_[0]=Ke,_[1]=ft,_[2]=St,_[3]=He,Y.clearBufferiv(Y.COLOR,0,_))}else Z|=Y.COLOR_BUFFER_BIT}X&&(Z|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Z|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&Y.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),Ae.dispose(),oe.dispose(),Je.dispose(),Fe.dispose(),I.dispose(),me.dispose(),Q.dispose(),B.dispose(),te.dispose(),ce.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ri),$.removeEventListener("sessionend",Pi),qt.stop()};function Se(A){A.preventDefault(),uh("WebGLRenderer: Context Lost."),U=!0}function We(){uh("WebGLRenderer: Context Restored."),U=!1;const A=vt.autoReset,X=ne.enabled,ie=ne.autoUpdate,Z=ne.needsUpdate,j=ne.type;pe(),vt.autoReset=A,ne.enabled=X,ne.autoUpdate=ie,ne.needsUpdate=Z,ne.type=j}function we(A){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){const X=A.target;X.removeEventListener("dispose",ct),At(X)}function At(A){Ut(A),Fe.remove(A)}function Ut(A){const X=Fe.get(A).programs;X!==void 0&&(X.forEach(function(ie){ce.releaseProgram(ie)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ie,Z,j,Re){X===null&&(X=Ve);const Ie=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ne=pt(A,X,ie,Z,j);_e.setMaterial(Z,Ie);let He=ie.index,Ke=1;if(Z.wireframe===!0){if(He=Q.getWireframeAttribute(ie),He===void 0)return;Ke=2}const ft=ie.drawRange,St=ie.attributes.position;let Ye=ft.start*Ke,wt=(ft.start+ft.count)*Ke;Re!==null&&(Ye=Math.max(Ye,Re.start*Ke),wt=Math.min(wt,(Re.start+Re.count)*Ke)),He!==null?(Ye=Math.max(Ye,0),wt=Math.min(wt,He.count)):St!=null&&(Ye=Math.max(Ye,0),wt=Math.min(wt,St.count));const ln=wt-Ye;if(ln<0||ln===1/0)return;B.setup(j,Z,Ne,ie,He);let kt,Ot=ee;if(He!==null&&(kt=T.get(He),Ot=xe,Ot.setIndex(kt)),j.isMesh)Z.wireframe===!0?(_e.setLineWidth(Z.wireframeLinewidth*nt()),Ot.setMode(Y.LINES)):Ot.setMode(Y.TRIANGLES);else if(j.isLine){let Ln=Z.linewidth;Ln===void 0&&(Ln=1),_e.setLineWidth(Ln*nt()),j.isLineSegments?Ot.setMode(Y.LINES):j.isLineLoop?Ot.setMode(Y.LINE_LOOP):Ot.setMode(Y.LINE_STRIP)}else j.isPoints?Ot.setMode(Y.POINTS):j.isSprite&&Ot.setMode(Y.TRIANGLES);if(j.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Ot.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ln=j._multiDrawStarts,qe=j._multiDrawCounts,qn=j._multiDrawCount,Pt=He?T.get(He).bytesPerElement:1,Rs=Fe.get(Z).currentProgram.getUniforms();for(let In=0;In<qn;In++)Rs.setValue(Y,"_gl_DrawID",In),Ot.render(Ln[In]/Pt,qe[In])}else if(j.isInstancedMesh)Ot.renderInstances(Ye,ln,j.count);else if(ie.isInstancedBufferGeometry){const Ln=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,qe=Math.min(ie.instanceCount,Ln);Ot.renderInstances(Ye,ln,qe)}else Ot.render(Ye,ln)};function Xt(A,X,ie,Z){L!==null&&A.isNodeMaterial&&L.setObject(Z,A),fe===!0&&H.setState(A,ie,!1),A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=Gn,A.needsUpdate=!0,Xr(A,X,Z),A.side=eo,A.needsUpdate=!0,Xr(A,X,Z),A.side=mn):Xr(A,X,Z)}this.compile=function(A,X,ie=null){ie===null&&(ie=A),L!==null&&L.renderStart(A,X,ie),E=oe.get(ie),E.init(X),S.push(E),ie.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),A!==ie&&A.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),ue=this.localClippingEnabled,fe=H.init(this.clippingPlanes,ue),fe===!0&&H.setGlobalState(this.clippingPlanes,X),L!==null&&ne.render(E.state.shadowsArray,ie,X);const Z=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Re=j.material;if(Re)if(Array.isArray(Re))for(let Ie=0;Ie<Re.length;Ie++){const Ne=Re[Ie];Xt(Ne,ie,X,j),Z.add(Ne)}else Xt(Re,ie,X,j),Z.add(Re)}),E=S.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(A,X,ie=null){const Z=this.compile(A,X,ie);return new Promise(j=>{function Re(){if(Z.forEach(function(Ie){const He=Fe.get(Ie).currentProgram;(He===void 0||He.isReady())&&Z.delete(Ie)}),Z.size===0){j(A);return}setTimeout(Re,10)}je.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Tn=null;function rn(A){Tn&&Tn(A)}function Ri(){qt.stop()}function Pi(){qt.start()}const qt=new qy;qt.setAnimationLoop(rn),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(A){Tn=A,$.setAnimationLoop(A),A===null?qt.stop():qt.start()},$.addEventListener("sessionstart",Ri),$.addEventListener("sessionend",Pi),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;L!==null&&L.renderStart(A,X);const ie=$.enabled===!0&&$.isPresenting===!0,Z=R!==null&&(G===null||ie)&&R.begin(C,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(X),X=$.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,X,G),E=oe.get(A,S.length),E.init(X),E.state.textureUnits=Je.getTextureUnits(),S.push(E),he.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ae.setFromArrayCamera(X):re.setFromProjectionMatrix(he,ji,X.reversedDepth),ue=this.localClippingEnabled,fe=H.init(this.clippingPlanes,ue),w=Ae.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Ie=C.xr.getDepthSensingMesh();Ie!==null&&Xn(Ie,X,-1/0,C.sortObjects)}Xn(A,X,0,C.sortObjects),w.finish(),L!==null&&L.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Ue,at),Qe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Qe&&N.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),fe===!0&&H.beginShadows();const j=E.state.shadowsArray;if(ne.render(j,A,X),fe===!0&&H.endShadows(),(Z&&R.hasRenderPass())===!1){const Ie=w.opaque,Ne=w.transmissive;if(E.setupLights(),X.isArrayCamera){const He=X.cameras;if(Ne.length>0)for(let Ke=0,ft=He.length;Ke<ft;Ke++){const St=He[Ke];ri(Ie,Ne,A,St)}Qe&&N.render(A);for(let Ke=0,ft=He.length;Ke<ft;Ke++){const St=He[Ke];Yn(w,A,St,St.viewport)}}else Ne.length>0&&ri(Ie,Ne,A,X),Qe&&N.render(A),Yn(w,A,X)}G!==null&&k===0&&(Je.updateMultisampleRenderTarget(G),Je.updateRenderTargetMipmap(G)),Z&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,X),B.resetDefaultState(),F=-1,W=null,S.pop(),S.length>0?(E=S[S.length-1],Je.setTextureUnits(E.state.textureUnits),fe===!0&&H.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,L!==null&&L.renderEnd()};function Xn(A,X,ie,Z){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Ie=X.isArrayCamera?ae:re;if(!A.frustumCulled||A.intersectsFrustum(Ie)){Z&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);const Ne=me.update(A),He=A.material;He.visible&&w.push(A,Ne,He,ie,Ce.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const Ie=X.isArrayCamera?ae:re;if(!A.frustumCulled||A.intersectsFrustum(Ie)){const Ne=me.update(A),He=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ce.copy(Ne.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(He)){const Ke=Ne.groups;for(let ft=0,St=Ke.length;ft<St;ft++){const Ye=Ke[ft],wt=He[Ye.materialIndex];wt&&wt.visible&&w.push(A,Ne,wt,ie,Ce.z,Ye,X)}}else He.visible&&w.push(A,Ne,He,ie,Ce.z,null,X)}}}const Re=A.children;for(let Ie=0,Ne=Re.length;Ie<Ne;Ie++)Xn(Re[Ie],X,ie,Z)}function Yn(A,X,ie,Z){const{opaque:j,transmissive:Re,transparent:Ie}=A;E.setupLightsView(ie),fe===!0&&H.setGlobalState(C.clippingPlanes,ie),Z&&_e.viewport(q.copy(Z)),j.length>0&&di(j,X,ie),Re.length>0&&di(Re,X,ie),Ie.length>0&&di(Ie,X,ie),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ri(A,X,ie,Z){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){const Ye=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new ti(1,1,{generateMipmaps:!0,type:Ye?ei:Mi,minFilter:cs,samples:Math.max(4,lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Re=E.state.transmissionRenderTarget[Z.id],Ie=Z.viewport||q;Re.setSize(Ie.z*C.transmissionResolutionScale,Ie.w*C.transmissionResolutionScale);const Ne=C.getRenderTarget(),He=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(Re),C.getClearColor(J),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),Qe&&N.render(ie);const ft=C.toneMapping;C.toneMapping=Fr;const St=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),fe===!0&&H.setGlobalState(C.clippingPlanes,Z),di(A,ie,Z),Je.updateMultisampleRenderTarget(Re),Je.updateRenderTargetMipmap(Re),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let wt=0,ln=X.length;wt<ln;wt++){const kt=X[wt],{object:Ot,geometry:Ln,material:qe,group:qn}=kt;if(qe.side===mn&&Ot.layers.test(Z.layers)){const Pt=qe.side;qe.side=Gn,qe.needsUpdate=!0,sc(Ot,ie,Z,Ln,qe,qn),qe.side=Pt,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Je.updateMultisampleRenderTarget(Re),Je.updateRenderTargetMipmap(Re))}C.setRenderTarget(Ne,He,Ke),C.setClearColor(J,ve),St!==void 0&&(Z.viewport=St),C.toneMapping=ft}function di(A,X,ie){const Z=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Re=A.length;j<Re;j++){const Ie=A[j],{object:Ne,geometry:He,group:Ke}=Ie;let ft=Ie.material;ft.allowOverride===!0&&Z!==null&&(ft=Z),Ne.layers.test(ie.layers)&&sc(Ne,X,ie,He,ft,Ke)}}function sc(A,X,ie,Z,j,Re){L!==null&&j.isNodeMaterial&&L.setObject(A,j),A.onBeforeRender(C,X,ie,Z,j,Re),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(C,X,ie,Z,A,Re),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=Gn,j.needsUpdate=!0,C.renderBufferDirect(ie,X,Z,j,A,Re),j.side=eo,j.needsUpdate=!0,C.renderBufferDirect(ie,X,Z,j,A,Re),j.side=mn):C.renderBufferDirect(ie,X,Z,j,A,Re),A.onAfterRender(C,X,ie,Z,j,Re)}function Sa(A){let X=0;for(const ie of A)ie.texture!==null&&X++;return X}function Xr(A,X,ie){X.isScene!==!0&&(X=Ve);const Z=Fe.get(A),j=E.state.lights,Re=E.state.shadowsArray,Ie=j.state.version,Ne=ce.getParameters(A,j.state,Re,X,ie,E.state.lightProbeGridArray),He=ce.getProgramCacheKey(Ne);let Ke=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,Z.fog=X.fog;const ft=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=I.get(A.envMap||Z.environment,ft),Z.envMapRotation=Z.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",ct),Ke=new Map,Z.programs=Ke,Z.programVariants=new Map);let St=Ke.get(He);if(St!==void 0){if(Z.currentProgram===St&&Z.lightsStateVersion===Ie)return Le(A,Ne),St}else Ne.uniforms=ce.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,ie,Ne),A.onBeforeCompile(Ne,C),St=ce.acquireProgram(Ne,He),Ke.set(He,St),Z.uniforms=Ne.uniforms;const Ye=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=H.uniform),Le(A,Ne),Z.needsLights=sn(A),Z.lightsStateVersion=Ie,Z.needsLights&&(Ye.ambientLightColor.value=j.state.ambient,Ye.lightProbe.value=j.state.probe,Ye.sunLights.value=j.state.sun,Ye.sunLightShadows.value=j.state.sunShadow,Ye.directionalLights.value=j.state.directional,Ye.directionalLightShadows.value=j.state.directionalShadow,Ye.spotLights.value=j.state.spot,Ye.spotLightShadows.value=j.state.spotShadow,Ye.rectAreaLights.value=j.state.rectArea,Ye.ltc_1.value=j.state.rectAreaLTC1,Ye.ltc_2.value=j.state.rectAreaLTC2,Ye.pointLights.value=j.state.point,Ye.pointLightShadows.value=j.state.pointShadow,Ye.hemisphereLights.value=j.state.hemi,Ye.sunShadowMatrix.value=j.state.sunShadowMatrix,Ye.sunShadowCascade.value=j.state.sunShadowCascade,Ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ye.spotLightMatrix.value=j.state.spotLightMatrix,Ye.spotLightMap.value=j.state.spotLightMap,Ye.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=Sa(E.state.lightProbeGridArray),Z.currentProgram=St,Z.uniformsList=null,St}function V(A,X,ie,Z,j){const Re=Fe.get(A),Ie=Re.currentProgram.id+","+Z+","+j;let Ne=Re.programVariants.get(Ie);return Ne===void 0?(Ne=Xr(A,X,ie),Re.programVariants.set(Ie,Ne)):(Re.currentProgram=Ne,Re.uniformsList=null,Re.outputColorSpace=Z,Re.toneMapping=j),Ne}function se(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Lu.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Le(A,X){const ie=Fe.get(A);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function pt(A,X,ie,Z,j){X.isScene!==!0&&(X=Ve),Je.resetTextureUnits();const Re=X.fog,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?X.environment:null,Ne=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Et.workingColorSpace,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ke=I.get(Z.envMap||Ie,He),ft=Z.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,St=!!ie.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ye=!!ie.morphAttributes.position,wt=!!ie.morphAttributes.normal,ln=!!ie.morphAttributes.color;let kt=Fr;Z.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(kt=C.toneMapping);const Ot=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Ln=Ot!==void 0?Ot.length:0,qe=Fe.get(Z),qn=E.state.lights;if(fe===!0&&(ue===!0||A!==W)){const $t=A===W&&Z.id===F;H.setState(Z,A,$t)}let Pt=!1,Rs=!1;Z.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==qn.state.version||j.isBatchedMesh&&qe.batching===!1||!j.isBatchedMesh&&qe.batching===!0||j.isBatchedMesh&&qe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&qe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&qe.instancing===!1||!j.isInstancedMesh&&qe.instancing===!0||j.isSkinnedMesh&&qe.skinning===!1||!j.isSkinnedMesh&&qe.skinning===!0||j.isInstancedMesh&&qe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&qe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&qe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&qe.instancingMorph===!1&&j.morphTexture!==null||qe.envMap!==Ke||Z.fog===!0&&qe.fog!==Re||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==H.numPlanes||qe.numIntersection!==H.numIntersection)||qe.vertexAlphas!==ft||qe.vertexTangents!==St||qe.morphTargets!==Ye||qe.morphNormals!==wt||qe.morphColors!==ln||qe.morphTargetsCount!==Ln||qe.numLightProbeGrids!==Sa(E.state.lightProbeGridArray)?Pt=!0:(qe.outputColorSpace!==Ne||qe.toneMapping!==kt)&&(Rs=!0):(Pt=!0,qe.__version=Z.version);let In=qe.currentProgram;(Pt===!0||Rs===!0)&&(In=Rs===!0?V(Z,X,j,Ne,kt):Xr(Z,X,j),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,In,qe));let oc=!1,Yr=!1,Ps=!1;const Ct=In.getUniforms(),An=qe.uniforms;if(_e.useProgram(In.program)&&(oc=!0,Yr=!0,Ps=!0),Z.id!==F&&(F=Z.id,Yr=!0),oc||W!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ct.setValue(Y,"projectionMatrix",A.projectionMatrix),Ct.setValue(Y,"viewMatrix",A.matrixWorldInverse);const yn=Ct.map.cameraPosition;yn!==void 0&&yn.setValue(Y,Ge.setFromMatrixPosition(A.matrixWorld)),lt.logarithmicDepthBuffer&&Ct.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ct.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Yr=!0,Ps=!0)}if(qe.needsLights&&(qn.state.sunShadowMap.length>0&&Ct.setValue(Y,"sunShadowMap",qn.state.sunShadowMap,Je),qn.state.directionalShadowMap.length>0&&Ct.setValue(Y,"directionalShadowMap",qn.state.directionalShadowMap,Je),qn.state.spotShadowMap.length>0&&Ct.setValue(Y,"spotShadowMap",qn.state.spotShadowMap,Je),qn.state.pointShadowMap.length>0&&Ct.setValue(Y,"pointShadowMap",qn.state.pointShadowMap,Je)),j.isSkinnedMesh){Ct.setOptional(Y,j,"bindMatrix"),Ct.setOptional(Y,j,"bindMatrixInverse");const $t=j.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Ct.setValue(Y,"boneTexture",$t.boneTexture,Je))}j.isBatchedMesh&&(Ct.setOptional(Y,j,"batchingTexture"),Ct.setValue(Y,"batchingTexture",j._matricesTexture,Je),Ct.setOptional(Y,j,"batchingIdTexture"),Ct.setValue(Y,"batchingIdTexture",j._indirectTexture,Je),Ct.setOptional(Y,j,"batchingColorTexture"),j._colorsTexture!==null&&Ct.setValue(Y,"batchingColorTexture",j._colorsTexture,Je));const Gi=ie.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&K.update(j,ie,In),(Yr||qe.receiveShadow!==j.receiveShadow)&&(qe.receiveShadow=j.receiveShadow,Ct.setValue(Y,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&X.environment!==null&&(An.envMapIntensity.value=X.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=BC()),Yr){if(Ct.setValue(Y,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&xt(An,Ps),Re&&Z.fog===!0&&Me.refreshFogUniforms(An,Re),Me.refreshMaterialUniforms(An,Z,ye,be,E.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){const $t=M;let yn=0;for(const _r of E.state.lightProbeGridArray)_r.texture!==null&&($t.textures[yn]=_r.texture,$t.min[yn]=_r.boundingBox.min,$t.max[yn]=_r.boundingBox.max,$t.resolution[yn]=_r.resolution,yn++);for(const _r in $t)$t[_r].length=yn;An.probesSH.value=$t.textures,An.probesMin.value=$t.min,An.probesMax.value=$t.max,An.probesResolution.value=$t.resolution}Lu.upload(Y,se(qe),An,Je)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Lu.upload(Y,se(qe),An,Je),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ct.setValue(Y,"center",j.center),Ct.setValue(Y,"modelViewMatrix",j.modelViewMatrix),Ct.setValue(Y,"normalMatrix",j.normalMatrix),Ct.setValue(Y,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){const $t=Z.uniformsGroups;for(let yn=0,_r=$t.length;yn<_r;yn++){const Xm=$t[yn];te.update(Xm,In),te.bind(Xm,In)}}return In}function xt(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function sn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,X,ie){const Z=Fe.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=X,Fe.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ie,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const ie=Fe.get(A);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ie=0){G=A,z=X,k=ie;let Z=null,j=!1,Re=!1;if(A){const Ne=Fe.get(A);if(Ne.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(Y.FRAMEBUFFER,Ne.__webglFramebuffer),q.copy(A.viewport),le.copy(A.scissor),De=A.scissorTest,_e.viewport(q),_e.scissor(le),_e.setScissorTest(De),F=-1;return}else if(Ne.__webglFramebuffer===void 0)Je.setupRenderTarget(A);else if(Ne.__hasExternalTextures)Je.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ft=A.depthTexture;if(Ne.__boundDepthTexture!==ft){if(ft!==null&&Fe.has(ft)&&(A.width!==ft.image.width||A.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(A)}}const He=A.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Re=!0);const Ke=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?Z=Ke[X][ie]:Z=Ke[X],j=!0):A.samples>0&&Je.useMultisampledRTT(A)===!1?Z=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[ie]:Z=Ke,q.copy(A.viewport),le.copy(A.scissor),De=A.scissorTest}else q.copy(Be).multiplyScalar(ye).floor(),le.copy(et).multiplyScalar(ye).floor(),De=ze;if(ie!==0&&(Z=D),_e.bindFramebuffer(Y.FRAMEBUFFER,Z)&&_e.drawBuffers(A,Z),_e.viewport(q),_e.scissor(le),_e.setScissorTest(De),j){const Ne=Fe.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ne.__webglTexture,ie)}else if(Re){const Ne=X;for(let He=0;He<A.textures.length;He++){const Ke=Fe.get(A.textures[He]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+He,Ke.__webglTexture,ie,Ne)}}else if(A!==null&&ie!==0){const Ne=Fe.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ne.__webglTexture,ie)}F=-1};function $e(A){const X=Fe.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=lt.textureFormatReadable(A.format),X.__typeReadable=lt.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ie,Z,j,Re,Ie,Ne=0){if(!(A&&A.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(He=He[Ie],Array.isArray(He)&&(He=He[0])),He){_e.bindFramebuffer(Y.FRAMEBUFFER,He);try{const Ke=A.textures[Ne],ft=Ke.format,St=Ke.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);const Ye=$e(Ke);if(Ye.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-Z&&ie>=0&&ie<=A.height-j&&Y.readPixels(X,ie,Z,j,ge.convert(ft),ge.convert(St),Re)}finally{const Ke=G!==null?Fe.get(G).__webglFramebuffer:null;_e.bindFramebuffer(Y.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,X,ie,Z,j,Re,Ie,Ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(He=He[Ie],Array.isArray(He)&&(He=He[0])),He)if(X>=0&&X<=A.width-Z&&ie>=0&&ie<=A.height-j){_e.bindFramebuffer(Y.FRAMEBUFFER,He);const Ke=A.textures[Ne],ft=Ke.format,St=Ke.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);const Ye=$e(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,wt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Re.byteLength,Y.STREAM_READ),Y.readPixels(X,ie,Z,j,ge.convert(ft),ge.convert(St),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const ln=G!==null?Fe.get(G).__webglFramebuffer:null;_e.bindFramebuffer(Y.FRAMEBUFFER,ln);const kt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await T2(Y,kt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,wt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Re),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(wt),Y.deleteSync(kt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ie=0){const Z=Math.pow(2,-ie),j=Math.floor(A.image.width*Z),Re=Math.floor(A.image.height*Z),Ie=X!==null?X.x:0,Ne=X!==null?X.y:0;Je.setTexture2D(A,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ie,0,0,Ie,Ne,j,Re),_e.unbindTexture()},this.copyTextureToTexture=function(A,X,ie=null,Z=null,j=0,Re=0){let Ie,Ne,He,Ke,ft,St,Ye,wt,ln;const kt=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(ie!==null)Ie=ie.max.x-ie.min.x,Ne=ie.max.y-ie.min.y,He=ie.isBox3?ie.max.z-ie.min.z:1,Ke=ie.min.x,ft=ie.min.y,St=ie.isBox3?ie.min.z:0;else{const Ct=Math.pow(2,-j);Ie=Math.floor(kt.width*Ct),Ne=Math.floor(kt.height*Ct),A.isDataArrayTexture?He=kt.depth:A.isData3DTexture?He=Math.floor(kt.depth*Ct):He=1,Ke=0,ft=0,St=0}Z!==null?(Ye=Z.x,wt=Z.y,ln=Z.z):(Ye=0,wt=0,ln=0);const Ot=ge.convert(X.format),Ln=ge.convert(X.type);let qe;X.isData3DTexture?(Je.setTexture3D(X,0),qe=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Je.setTexture2DArray(X,0),qe=Y.TEXTURE_2D_ARRAY):(Je.setTexture2D(X,0),qe=Y.TEXTURE_2D),_e.activeTexture(Y.TEXTURE0),_e.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),_e.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),_e.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);const qn=_e.getParameter(Y.UNPACK_ROW_LENGTH),Pt=_e.getParameter(Y.UNPACK_IMAGE_HEIGHT),Rs=_e.getParameter(Y.UNPACK_SKIP_PIXELS),In=_e.getParameter(Y.UNPACK_SKIP_ROWS),oc=_e.getParameter(Y.UNPACK_SKIP_IMAGES);_e.pixelStorei(Y.UNPACK_ROW_LENGTH,kt.width),_e.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,kt.height),_e.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ke),_e.pixelStorei(Y.UNPACK_SKIP_ROWS,ft),_e.pixelStorei(Y.UNPACK_SKIP_IMAGES,St);const Yr=A.isDataArrayTexture||A.isData3DTexture,Ps=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const Ct=Fe.get(A),An=Fe.get(X),Gi=Fe.get(Ct.__renderTarget),$t=Fe.get(An.__renderTarget);_e.bindFramebuffer(Y.READ_FRAMEBUFFER,Gi.__webglFramebuffer),_e.bindFramebuffer(Y.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let yn=0;yn<He;yn++)Yr&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,j,St+yn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.get(X).__webglTexture,Re,ln+yn)),Y.blitFramebuffer(Ke,ft,Ke+Ie,ft+Ne,Ye,wt,Ye+Ie,wt+Ne,Y.DEPTH_BUFFER_BIT,Y.NEAREST);_e.bindFramebuffer(Y.READ_FRAMEBUFFER,null),_e.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Fe.has(A)){const Ct=Fe.get(A),An=Fe.get(X);_e.bindFramebuffer(Y.READ_FRAMEBUFFER,b),_e.bindFramebuffer(Y.DRAW_FRAMEBUFFER,P);for(let Gi=0;Gi<He;Gi++)Yr?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ct.__webglTexture,j,St+Gi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ct.__webglTexture,j),Ps?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,An.__webglTexture,Re,ln+Gi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,An.__webglTexture,Re),j!==0?Y.blitFramebuffer(Ke,ft,Ke+Ie,ft+Ne,Ye,wt,Ye+Ie,wt+Ne,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ps?Y.copyTexSubImage3D(qe,Re,Ye,wt,ln+Gi,Ke,ft,Ie,Ne):Y.copyTexSubImage2D(qe,Re,Ye,wt,Ke,ft,Ie,Ne);_e.bindFramebuffer(Y.READ_FRAMEBUFFER,null),_e.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ps?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(qe,Re,Ye,wt,ln,Ie,Ne,He,Ot,Ln,kt.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(qe,Re,Ye,wt,ln,Ie,Ne,He,Ot,kt.data):Y.texSubImage3D(qe,Re,Ye,wt,ln,Ie,Ne,He,Ot,Ln,kt):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Re,Ye,wt,Ie,Ne,Ot,Ln,kt.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Re,Ye,wt,kt.width,kt.height,Ot,kt.data):Y.texSubImage2D(Y.TEXTURE_2D,Re,Ye,wt,Ie,Ne,Ot,Ln,kt);_e.pixelStorei(Y.UNPACK_ROW_LENGTH,qn),_e.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Pt),_e.pixelStorei(Y.UNPACK_SKIP_PIXELS,Rs),_e.pixelStorei(Y.UNPACK_SKIP_ROWS,In),_e.pixelStorei(Y.UNPACK_SKIP_IMAGES,oc),Re===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(qe),_e.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&Je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Je.setTextureCube(A,0):A.isData3DTexture?Je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Je.setTexture2DArray(A,0):Je.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){z=0,k=0,G=null,_e.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}const Iu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ma{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const GC=new Dm(-1,1,1,-1,0,1);class VC extends zt{constructor(){super(),this.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ut([0,2,0,0,2,0],2))}}const WC=new VC;class Fm{constructor(e){this._mesh=new it(WC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,GC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class XC extends Ma{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$l.clone(e.uniforms),this.material=new wn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class g1 extends Ma{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class YC extends Ma{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class qC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new de);this._width=i.width,this._height=i.height,t=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new XC(Iu),this.copyPass.material.blending=qs,this.timer=new XE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}g1!==void 0&&(o instanceof g1?i=!0:o instanceof YC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $C extends Ma{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const KC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class pa extends Ma{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(s,o,{type:ei,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new ti(s,o,{type:ei,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new ti(s,o,{type:ei,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=KC;this.highPassUniforms=$l.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$l.clone(Iu.uniforms),this.blendMaterial=new wn({uniforms:this.copyUniforms,vertexShader:Iu.vertexShader,fragmentShader:Iu.fragmentShader,premultipliedAlpha:!0,blending:rr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new Oi,this._fsQuad=new Fm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=pa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=pa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new wn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new wn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}pa.BlurDirectionX=new de(1,0);pa.BlurDirectionY=new de(0,1);const iu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ZC extends Ma{constructor(){super(),this.isOutputPass=!0,this.uniforms=$l.clone(iu.uniforms),this.material=new Vy({name:iu.name,uniforms:this.uniforms,vertexShader:iu.vertexShader,fragmentShader:iu.fragmentShader}),this._fsQuad=new Fm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Et.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===um?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===dm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const jr=[{text:"Grow a wood",short:"Trees",need:12,have:n=>n.trees,next:()=>"Grow your wood a little more",say:"Twelve trees. That is a proper wood, and it is yours."},{text:"Mix new colours",short:"Colours",need:4,have:n=>n.mixed,next:()=>"Mix a colour you have not tried",say:"Four colours that were not here this morning. Well done."},{text:"Feed the squirrel",short:"Acorns",need:3,have:n=>n.fed,next:n=>n.carried?"Give the squirrel an acorn":"Look for acorns on the deck",say:"She will remember you, that one. Three acorns is a feast."},{text:"Make paint from petals",short:"Petals",need:2,have:n=>n.petals,next:n=>n.open?"Pick the open flower":n.dryBeds?"Water the seed in the window box":n.growing?"Paint while the flower opens":n.seeds?"Plant a seed in the window box":"Trade an acorn for a seed",say:"Paint you grew yourself. You cannot get closer to a colour than that."},{text:"Meet the visitors",short:"Visitors",need:3,have:n=>n.seen,next:n=>n.guest?`Look out at ${n.guest}`:"Paint something new and see who comes",say:"Three visitors in one day. Word gets about when a place is kind."}],an=(n,e,t)=>Math.max(e,Math.min(t,n)),hn=n=>an(n,0,1),Ze=(n,e,t)=>n+(e-n)*t,ot=(n,e,t)=>{const i=hn((t-n)/(e-n));return i*i*(3-2*i)},kn=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),mh=n=>{const e=hn(n)-1;return 1+2.4*e*e*e+1.4*e*e};function _n(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ws(n,e,t,i,r){const s=new Float32Array(n*n),o=_n(r);let a=.5,l=0,c=e,u=t;for(let f=0;f<i&&c<=n&&u<=n;f+=1){const h=new Float32Array(c*u);for(let p=0;p<h.length;p+=1)h[p]=o();for(let p=0;p<n;p+=1){const m=p/n*u,y=Math.floor(m),g=(y+1)%u,d=ot(0,1,m-y);for(let v=0;v<n;v+=1){const _=v/n*c,M=Math.floor(_),w=(M+1)%c,E=ot(0,1,_-M),x=Ze(h[y*c+M],h[y*c+w],E),S=Ze(h[g*c+M],h[g*c+w],E);s[p*n+v]+=a*Ze(x,S,d)}}l+=a,a*=.5,c*=2,u*=2}for(let f=0;f<s.length;f+=1)s[f]/=l;return s}const JC=(n,e)=>n[Math.min(n.length-1,Math.floor(e*n.length))],Kn=n=>196*Math.pow(2,n/12),QC=[[-12,0,4,7,12],[-15,-3,4,7,12],[-7,0,5,9,12],[-5,2,7,11,14]],jC=[0,1,2,3,0,2,1,3],Ga=[12,14,16,19,21,24,26,28],eR=.46;function tR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let D=0;D<2;D+=1){const b=s.getChannelData(D);let P=0;for(let z=0;z<b.length;z+=1)P=Ze(P,Math.random()*2-1,.45),b[z]=P*Math.pow(1-z/b.length,3)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.45,o.connect(a).connect(t);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let D=0;D<c.length;D+=1)c[D]=Math.random()*2-1;const u=(D,b,P,z)=>{const k=e.createBiquadFilter();k.type=D,k.frequency.value=b,k.Q.value=P;const G=e.createGain();return G.gain.value=z,k.connect(G).connect(i),{filter:k,gain:G}},f=D=>{const b=e.createBufferSource();b.buffer=l,b.loop=!0,b.connect(D),b.start()},h=u("bandpass",380,.5,.03);f(h.filter);const p=u("lowpass",420,.6,0);f(p.filter);const m=u("bandpass",2600,.35,0);f(m.filter);const y=u("lowpass",520,.4,0);f(y.filter);const g=e.createOscillator();g.frequency.value=4350;const d=e.createGain();d.gain.value=0;const v=e.createOscillator();v.type="square",v.frequency.value=27;const _=e.createGain();_.gain.value=.5,v.connect(_).connect(d.gain);const M=e.createGain();M.gain.value=0,g.connect(d).connect(M).connect(i),M.connect(o),g.start(),v.start();const w=(D,b,P,z,k)=>{const G=e.createOscillator();G.type="triangle",G.frequency.value=D;const F=e.createOscillator();F.frequency.value=D*2.005;const W=e.createGain();W.gain.setValueAtTime(k,z),W.gain.exponentialRampToValueAtTime(1e-4,z+P*.35);const q=e.createGain();q.gain.setValueAtTime(1e-4,z),q.gain.exponentialRampToValueAtTime(b,z+.008),q.gain.exponentialRampToValueAtTime(1e-4,z+P);const le=e.createBiquadFilter();le.type="lowpass",le.frequency.setValueAtTime(900+D*4,z),le.frequency.exponentialRampToValueAtTime(300+D,z+P*.6),G.connect(q),F.connect(W).connect(q),q.connect(le),le.connect(i),le.connect(o),G.start(z),F.start(z),G.stop(z+P+.05),F.stop(z+P+.05)},E=(D,b,P,z,k,G=0)=>{const F=e.currentTime+G,W=e.createBufferSource();W.buffer=l;const q=e.createBiquadFilter();q.type="bandpass",q.Q.value=k,q.frequency.setValueAtTime(D,F),q.frequency.exponentialRampToValueAtTime(b,F+P);const le=e.createGain();le.gain.setValueAtTime(1e-4,F),le.gain.exponentialRampToValueAtTime(z,F+P*.25),le.gain.exponentialRampToValueAtTime(1e-4,F+P),W.connect(q).connect(le).connect(i),W.start(F,Math.random()*1.5,P+.05)},x=(D,b,P,z,k=0)=>{const G=e.currentTime+k,F=e.createOscillator();F.frequency.setValueAtTime(D,G),F.frequency.exponentialRampToValueAtTime(b,G+P);const W=e.createGain();W.gain.setValueAtTime(1e-4,G),W.gain.exponentialRampToValueAtTime(z,G+Math.min(.01,P*.2)),W.gain.exponentialRampToValueAtTime(1e-4,G+P),F.connect(W),W.connect(i),W.connect(o),F.start(G),F.stop(G+P+.02)};let S=0,R=0,C=3,U=1.5,L=.5;return{bloom(D,b){const P=Ga[Math.min(Ga.length-1,Math.floor(D*Ga.length))]-(b?12:0),z=e.currentTime;w(Kn(P),.16,1.8,z,.7),w(Kn(P+12),.05,1.2,z+.07,.6)},play(D){const b=e.currentTime;if(D==="dab")E(1500+Math.random()*500,700,.12,.3,.8),E(2600,1200,.08,.12,1,.05);else if(D==="cloud")E(700,1300,.26,.24,.6);else if(D==="knife")E(2600,900,.3,.26,2.4),x(2100,1500,.12,.012);else if(D==="dip")x(240,130,.12,.2),E(500,260,.14,.24,1.5);else if(D==="wash"){for(let P=0;P<5;P+=1)E(500+P%2*500,900-P%2*350,.17,.26,2,P*.13);for(let P=0;P<4;P+=1)x(900+Math.random()*900,1700,.05,.035,.1+P*.16);x(2400,2380,.4,.03,.66)}else if(D==="take")x(1100,820,.06,.09),E(1800,2400,.07,.1,2);else if(D==="dry")E(3200,2400,.12,.08,1.2);else if(D==="gather")x(620,940,.09,.12),w(Kn(24),.07,.7,b+.05,.4);else if(D==="nibble")for(let P=0;P<14;P+=1)E(3e3+Math.random()*1200,2200,.035,.12,3,.25+P*.085+Math.random()*.02);else if(D==="log")x(150,70,.22,.32),E(700,260,.5,.26,.7,.08);else if(D==="step")x(105+Math.random()*18,62,.07,.1),E(420,220,.05,.05,1);else if(D==="deck")x(150+Math.random()*25,90,.08,.1),E(800,400,.05,.05,1);else if(D==="idea")[0,4,7,12].forEach((P,z)=>w(Kn(12+P),.09,1.3,b+z*.09,.5));else if(D==="sow")x(190,95,.1,.18),E(420,210,.2,.26,1.1);else if(D==="pour"){E(900,1700,1.05,.16,1.1,.45);for(let P=0;P<9;P+=1)x(700+Math.random()*1200,1500,.04,.03,.5+P*.1+Math.random()*.04);[7,12].forEach((P,z)=>w(Kn(P),.07,1.2,b+.62+z*.1,.4))}else if(D==="open")[12,16,19,24,28].forEach((P,z)=>w(Kn(P),.08,1.8,b+z*.075,.45));else if(D==="pick")x(520,300,.06,.12),E(2200,1100,.2,.12,1.4),[19,26].forEach((P,z)=>w(Kn(P),.08,1.1,b+.35+z*.09,.4));else if(D==="meet"){for(let P=0;P<4;P+=1)E(3400,2300,.07,.07,1.6,P*.09);[7,14,19,23].forEach((P,z)=>w(Kn(P),.08,2,b+.1+z*.12,.3))}else D==="aim"?[0,7,12,16,19,24].forEach((P,z)=>w(Kn(P),.11,2.6,b+z*.1,.5)):D==="fall"?(x(420,210,.06,.07),x(380,220,.05,.04,.16),x(360,230,.04,.02,.27)):D==="seed"?(x(760,1180,.08,.09),w(Kn(19),.07,.8,b+.08,.4)):D==="hello"?[7,12].forEach((P,z)=>w(Kn(P),.08,1,b+z*.12,.3)):(x(130,85,.2,.3,2.75),[-12,0,4,7,11,14,19].forEach((P,z)=>w(Kn(P),.13,4.5,b+2.9+z*.13,.5)))},update(D,b){const P=e.currentTime;if(e.state==="running"){if(h.gain.gain.setTargetAtTime(Ze(.02,.1,b.outside)*(.75+Math.sin(P*.31)*.35),P,.4),h.filter.frequency.setTargetAtTime(340+Math.sin(P*.23)*130,P,.5),p.gain.gain.setTargetAtTime(.02+b.fire*.16,P,.3),m.gain.gain.setTargetAtTime(b.rain*Ze(.045,.12,b.outside),P,.5),y.gain.gain.setTargetAtTime(b.rain*Ze(.2,.06,b.outside)*(.9+Math.sin(P*1.7)*.1),P,.5),M.gain.setTargetAtTime(b.evening*Ze(.012,.028,b.outside)*(.6+Math.sin(P*2.1)*.4),P,.1),L-=D,L<=0&&(L=.12+Math.random()*.9,E(1500+Math.random()*2500,900,.018+Math.random()*.02,.05+b.fire*.22,1.5)),U-=D,U<=0)if(U=2.2+Math.random()*5+b.evening*9+b.rain*8,b.evening>.6&&Math.random()<.6)x(392,380,.22,.05),x(330,322,.5,.055,.38),U+=3;else{const z=2300+Math.random()*1500,k=Ze(.016,.034,b.outside),G=Math.random(),F=2+Math.floor(Math.random()*4);for(let W=0;W<F;W+=1)x(z*(G>.5?1+W%2*.22:1.25-W*.05),z*(G>.5?1.18:.96),.09+G*.07,k,W*(.13+G*.07))}for(S<P&&(S=P+.05);S<P+.25;){const z=Math.floor(R/8),k=R%8,G=QC[jC[z%8]],F=S+Math.random()*.018;k===0&&w(Kn(G[0]),.13,3.4,F,.12),[2,3,5,6].includes(k)&&Math.random()<.72&&w(Kn(G[1+(k+z)%4]),.05,1.9,F,.25),z%4!==3&&Math.random()<.2+b.life*.28-b.evening*.08&&(C=Math.max(0,Math.min(Ga.length-1,C+Math.round((Math.random()-.5)*4))),w(Kn(Ga[C]),.055+b.life*.02,2.2,F,.35)),S+=eR*(1+b.evening*.16),R+=1}}}}}function Hn(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in s){const f=v1(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][h]);const m=v1(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function v1(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Vt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,p=u.count;h<p;h++)for(let m=0;m<t;m++){const y=u.getComponent(h,m);a.setComponent(h+f,m,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function nR(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l=[],c=new Map,u=[],f=["getX","getY","getZ","getW"],h=e*.5,p=Math.log10(1/e),m=Math.pow(10,p),y=h*m;for(let d=0;d<s;d++){const v=i?i.getX(d):d;let _="";for(let M=0,w=a.length;M<w;M++){const E=a[M],x=n.getAttribute(E),S=x.itemSize;for(let R=0;R<S;R++)_+=`${Math.trunc(x[f[R]](v)*m+y)},`}_ in t?u.push(t[_]):(l.push(v),t[_]=o,u.push(o),o++)}const g=n.clone();for(const d in n.attributes)g.setAttribute(d,x1(n.attributes[d],l,c));for(const d in n.morphAttributes)g.morphAttributes[d]=n.morphAttributes[d].map(v=>x1(v,l,c));return g.setIndex(u),g}function x1(n,e,t=new Map){const i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize;let o=i?t.get(r):void 0;if(o===void 0){const l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let u=0;u<s;u++)l[c*s+u]=r.array[e[c]*s+u];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}const a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function tt(n,e,t,i=1.2){return new Zi({map:n.map,bumpMap:n.bump,bumpScale:i,color:e,roughness:t})}function rt(n,e,t,i,r,s=0){const o=new nr(n,e,t),a=o.attributes.position,l=o.attributes.normal,c=o.attributes.uv;for(let u=0;u<a.count;u+=1){const f={x:a.getX(u),y:a.getY(u),z:a.getZ(u)},h=Math.abs(l.getX(u))>.5?"x":Math.abs(l.getY(u))>.5?"y":"z",p=["x","y","z"].filter(g=>g!==h),m=p.includes(i)?i:p[1],y=p[0]===m?p[1]:p[0];c.setXY(u,f[y]*r+s,f[m]*r+s*1.7)}return o}function Ii(n,e,t,i=0,r=12){const s=new mt(n,n,e,r,1),o=s.attributes.uv;for(let a=0;a<o.count;a+=1)o.setXY(a,o.getX(a)*.7+i,o.getY(a)*e*.45+i*2.3);return t==="x"&&s.rotateZ(Math.PI/2),t==="z"&&s.rotateX(Math.PI/2),s}class Ws{constructor(){this.shapes=new Map}add(e,t,i=0,r=0,s=0,o=0){const a=t.index?t.toNonIndexed():t;o&&a.rotateY(o),a.translate(i,r,s);const l=this.shapes.get(e);return l?l.push(a):this.shapes.set(e,[a]),this}into(e,t=!0,i=!0){for(const[r,s]of this.shapes){const o=new it(Hn(s),r);o.castShadow=t,o.receiveShadow=i,e.add(o)}this.shapes.clear()}}function mr(n,e,t){const i=n.attributes.position;for(let r=0;r<i.count;r+=1){const s=i.getX(r),o=i.getY(r),a=i.getZ(r),c=1+(Math.sin(s*7.1+t)*Math.cos(o*6.3+t*1.7)+Math.sin(a*8.7-t)*.6+Math.sin((s+o+a)*17+t)*.35)*e;i.setXYZ(r,s*c,o*c,a*c)}return n.computeVertexNormals(),n}function _t(n,e,t=0,i=0,r=0){const s=n.index?n.toNonIndexed():n,o=new Pe(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)a.set([o.r,o.g,o.b],l);return s.setAttribute("color",new Vt(a,3)),s.translate(t,i,r)}const Co=(n,e)=>({name:n,color:new Pe(e)}),l0=[Co("White",16184040),Co("Yellow",15907101),Co("Crimson",11739452),Co("Blue",2382e3),Co("Green",4880940),Co("Brown",5911840)],iR=5;class rR{constructor(){this.parts=[],this.load=0,this.color=new Pe(14208438),this.name="Clean"}dip(e){this.parts.push(e),this.parts.length>iR&&this.parts.shift(),this.load=1,sR(this.parts,this.color),this.name=aR(this.color)}wash(){this.parts=[],this.load=0,this.color.set(14208438),this.name="Clean"}get dirty(){return this.parts.length>0}}function sR(n,e){let t=0,i=0,r=0;for(const o of n){const a=o.color;t+=Math.log(a.r+.012),i+=Math.log(a.g+.012),r+=Math.log(a.b+.012)}const s=Math.max(1,n.length);return e.setRGB(Math.exp(t/s)-.012,Math.exp(i/s)-.012,Math.exp(r/s)-.012)}const oR=[["White",16184040],["Cream",15982504],["Yellow",15907101],["Marigold",14715426],["Butter",16045690],["Rust",11554847],["Autumn orange",13198111],["Crimson",11739452],["Rose",13660032],["Blush",15117744],["Plum",6236757],["Lavender",10128576],["Blue",2382e3],["Sky blue",7971026],["Pale blue",11848678],["Slate",4871272],["Storm grey",8226192],["Teal",3108200],["Sea green",6003328],["Green",4880940],["Spring green",9416252],["Moss",6514986],["Pine",2903347],["Sage",10334346],["Brown",5911840],["Umber",4008484],["Tan",11570536],["Olive",9075242],["Clay",9390644]],_1=oR.map(([n,e])=>({name:n,color:new Pe(e)}));function aR(n){let e=_1[0].name,t=1/0;for(const i of _1){const r=Math.sqrt(n.r)-Math.sqrt(i.color.r),s=Math.sqrt(n.g)-Math.sqrt(i.color.g),o=Math.sqrt(n.b)-Math.sqrt(i.color.b),a=r*r*1.1+s*s*1.6+o*o;a<t&&(t=a,e=i.name)}return e}const lR=n=>Math.sqrt(n.r*.3+n.g*.59+n.b*.11);function gh(n){return n.r>n.g*1.12&&n.r>n.b*1.5&&lR(n)>.3}const pn=n=>n.getContext("2d");function Vr(n,e,t=!0){const i=new nE(n);return t&&(i.wrapS=kl,i.wrapT=kl),e&&(i.colorSpace=vi),i.anisotropy=8,i}function rc(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=pn(i).createImageData(e,e),o=pn(r).createImageData(e,e),a=new Float32Array(4);for(let l=0;l<e;l+=1)for(let c=0;c<e;c+=1){const u=l*e+c;t(u,c,l,a);for(let f=0;f<3;f+=1)s.data[u*4+f]=hn(a[f])*255,o.data[u*4+f]=hn(a[3])*255;s.data[u*4+3]=255,o.data[u*4+3]=255}return pn(i).putImageData(s,0,0),pn(r).putImageData(o,0,0),{map:Vr(i,!0),bump:Vr(r,!1)}}function Ji(n,e,t,i){const s=ws(512,48,3,4,e),o=ws(512,6,2,3,e+3),a=_n(e+9),l=Array.from({length:Math.max(1,t)},()=>.82+a()*.36),c=Array.from({length:7},()=>({x:a()*512,y:a()*512,r:5+a()*9}));return rc(n,512,(u,f,h,p)=>{const m=f/512*Math.max(1,t),y=Math.floor(m),g=t?ot(0,.035,Math.min(m-y,1-m+y)):1;let d=0;for(const M of c){const w=Math.hypot(f-M.x,(h-M.y)*.6)/M.r;w<2.4&&(d=Math.max(d,(1-ot(.5,2.4,w))*(.75+.25*Math.sin(w*9))))}const v=Math.pow(s[u],1.4),_=(.6+v*.46+(o[u]-.5)*.36)*l[y]*(1-d*.4)*Ze(.25,1,g)*i;p[0]=.94*_,p[1]=.77*_,p[2]=.55*_,p[3]=(.35+v*.5-d*.2)*g})}function cR(n){const t=_n(77),i=6,r=Array.from({length:i*i},(o,a)=>({x:(a%i+.15+t()*.7)/i,y:(Math.floor(a/i)+.15+t()*.7)/i,t:.7+t()*.5,w:t()})),s=ws(512,12,12,5,78);return rc(n,512,(o,a,l,c)=>{const u=a/512+(s[o]-.5)*.05,f=l/512+(s[o]-.5)*.05;let h=9,p=9,m=r[0];for(const d of r){let v=Math.abs(u-d.x),_=Math.abs(f-d.y);v=Math.min(v,1-v),_=Math.min(_,1-_)*1.35;const M=v*v+_*_;M<h?(p=h,h=M,m=d):M<p&&(p=M)}const y=ot(.006,.04,Math.sqrt(p)-Math.sqrt(h)),g=m.t*(.55+s[o]*.6)*Ze(.32,1,y);c[0]=Ze(.52,.62,m.w)*g,c[1]=Ze(.5,.53,m.w)*g,c[2]=Ze(.5,.44,m.w)*g,c[3]=y*(.6+s[o]*.4)})}function Ft(n,e,t,i,r,s,o=1){const a=ws(i,t,t,4,e),l=ws(i,4,4,3,e+1);return rc(n,i,(c,u,f,h)=>{const p=hn(.5+(a[c]-.5)*1.8*o+(l[c]-.5)*.7);h[0]=Ze(r[0],s[0],p),h[1]=Ze(r[1],s[1],p),h[2]=Ze(r[2],s[2],p),h[3]=a[c]})}function c0(n,e,t){const r=ws(256,32,32,3,401);return rc(n,256,(s,o,a,l)=>{const c=o/256*e,u=a/256*e,f=(Math.floor(c)+Math.floor(u))%2===0,h=Math.sin(f?c%1*Math.PI:u%1*Math.PI)*.8+r[s]*.2,p=1-t+t*h+(r[s]-.5)*.12;l[0]=p,l[1]=p,l[2]=p,l[3]=h})}function uR(n){const t=[[.62,.24,.18],[.86,.72,.5],[.24,.36,.42],[.8,.62,.4],[.5,.2,.16],[.36,.42,.3],[.88,.76,.56]],i=ws(512,40,40,3,211);return rc(n,512,(r,s,o,a)=>{const l=s/512-.5,c=o/512-.5,u=Math.hypot(l,c)*2*14,f=Math.floor(u),h=Math.sin(Math.atan2(c,l)*(f+1)*7+f)*.5+.5,p=Math.sin(u%1*Math.PI),m=t[f%t.length],y=(.55+h*.25+i[r]*.3)*(.55+p*.45);a[0]=m[0]*y,a[1]=m[1]*y,a[2]=m[2]*y,a[3]=p*(.5+h*.5)})}function rM(n){const t=n.canvas2d(128,128),i=pn(t),r=i.createImageData(128,128),s=ws(128,5,5,4,55);for(let o=0;o<128*128;o+=1){const a=o%128/128-.5,l=Math.floor(o/128)/128-.5,c=Math.hypot(a,l)*2+(s[o]-.5)*.7;r.data[o*4]=255,r.data[o*4+1]=255,r.data[o*4+2]=255,r.data[o*4+3]=255*(1-ot(.3,.86,c))*(1-ot(.85,1,Math.hypot(a,l)*2))}return i.putImageData(r,0,0),Vr(t,!0,!1)}function ro(n,e){const t=n.canvas2d(64,64),i=pn(t),r=i.createRadialGradient(32,32,0,32,32,32);for(let s=0;s<=8;s+=1)r.addColorStop(s/8,`rgba(255,255,255,${Math.pow(1-s/8,e).toFixed(3)})`);return i.fillStyle=r,i.fillRect(0,0,64,64),Vr(t,!0,!1)}function hR(n){const i=n.canvas2d(64,128),r=pn(i),s=r.createImageData(64,128);for(let o=0;o<128;o+=1)for(let a=0;a<64;a+=1){const l=1-o/128,c=.42*Math.pow(1-l,.65)*ot(-.02,.16,l)+.01,u=Math.abs(a/64-.5+Math.sin(l*7)*.05*l)/c,f=1-ot(.2,1,u),h=f*(1-l*.75),p=(o*64+a)*4;s.data[p]=255,s.data[p+1]=110+140*h,s.data[p+2]=20+150*h*h,s.data[p+3]=255*f*(1-l*.4)}return r.putImageData(s,0,0),Vr(i,!0,!1)}const tl=1.38,Wo=.92,y1=new O(1.45,1.52,-1.35),M1=new O(4,.5,.65),nl=new O(3.7,2.14,.65),xi=new O(-1.75,.86,-3.36),fR=new O(-.1,.8,-1.35),br=new O(-2.85,0,-1.9),Bs=new O(-3.62,1.5,-2.6),Tr=2.7,es=4.4,sM={x0:-2.75,x1:1.95,y0:.72,y1:3.02},oM={x0:2.72,x1:3.88,y0:0,y1:2.2},S1=4;function dR(n,e,t,i){const r=_n(88),s=new Ws,o=tt(Ji(n,3,0,1),16179910,.82,3),a=tt(Ji(n,8,5,.95),15718840,.62,2),l=tt(Ji(n,12,0,1.05),14201998,.6,2),c=tt(Ji(n,15,0,1.2),16510683,.7,1.5),u=tt(cR(n),13221812,.95,6),f=c0(n,32,.25),h=tt(Ft(n,71,32,128,[.5,.5,.52],[.8,.8,.8]),3815478,.55,1);h.metalness=.6;const p=Ft(n,73,20,128,[.8,.8,.78],[1,1,1],.6),m=()=>r()*3;s.add(a,rt(9.3,.2,7.3,"z",.6),0,-.1,0);const y=(H,ne)=>{for(let N=.12;N<es-.15;N+=.27){const K=N<Tr?4.72:4.6*(1-(N-Tr)/(es-Tr));let ee=-K;const xe=ne.filter(ge=>N>ge.y0&&N<ge.y1).sort((ge,B)=>ge.x0-B.x0);for(const ge of[...xe,{x0:K,x1:K,y0:0,y1:0}]){const B=ge.x0-ee;B>.05&&s.add(o,Ii(.17,B,"x",m()),ee+B/2,N,H),ee=ge.x1}}},g=sM,d=oM;y(-3.62,[g,d]),y(3.62,[]);for(const H of[-4.62,4.62])for(let ne=.12;ne<Tr+.05;ne+=.27)s.add(o,Ii(.17,7.5,"z",m()),H,ne,0);for(const H of[-4.64,4.64])s.add(l,rt(.12,3.1,7.4,"z",1),H,1.22,0);for(const H of[-3.7,3.6]){const ne=new _a([new de(-4.7,-.3),new de(4.7,-.3),new de(4.7,Tr),new de(0,es+.05),new de(-4.7,Tr)]);if(H<0)for(const N of[g,d])ne.holes.push(new t0([new de(N.x0,N.y0),new de(N.x1,N.y0),new de(N.x1,N.y1),new de(N.x0,N.y1)]));s.add(l,new nc(ne,{depth:.1,bevelEnabled:!1}),0,0,H)}const v=Math.atan2(es-Tr,4.6),_=Math.hypot(es-Tr,4.6)+.55;for(const H of[-1,1]){const ne=rt(_,.12,8.6,"x",.7);ne.rotateZ(-H*v),s.add(a,ne,H*(Math.cos(v)*_*.5),es+.08-Math.sin(v)*_*.5,0);for(let N=-3;N<=3.01;N+=1.5){const K=rt(_-.5,.13,.1,"x",1,m());K.rotateZ(-H*v),s.add(l,K,H*(Math.cos(v)*(_-.5)*.5),es-.05-Math.sin(v)*(_-.5)*.5,N)}}s.add(l,Ii(.13,7.3,"z"),0,es-.15,0);for(const H of[-1.6,1.6])s.add(l,rt(9.2,.2,.18,"x",1,H),0,Tr+.05,H);const M=g.x1-g.x0,w=(g.x0+g.x1)/2,E=g.y1-g.y0;for(const H of[g.x0,g.x1])s.add(l,rt(.14,E+.1,.42,"y",1,m()),H,g.y0+E/2,-3.62);s.add(l,rt(M+.3,.14,.42,"x",1),w,g.y1,-3.62),s.add(c,rt(M+.34,.08,.62,"x",1),w,g.y0+.04,-3.5);for(const H of[g.x0+M/3,g.x0+M*2/3])s.add(l,rt(.055,E,.07,"y",1,m()),H,g.y0+E/2,-3.66);s.add(l,rt(M,.05,.06,"x",1),w,2.42,-3.66);for(const H of[d.x0,d.x1])s.add(l,rt(.12,2.25,.42,"y",1,m()),H,1.12,-3.62);s.add(l,rt(1.4,.13,.42,"x",1),3.3,2.22,-3.62),s.add(c,rt(.07,2.1,1.08,"y",1.3),3.98,1.07,-4.36),s.add(a,rt(4.6,.14,3.1,"x",.6),4.55,-.09,-5.2);for(const H of[2.35,4.55,6.75])s.add(o,Ii(.09,1.02,"y",m()),H,.45,-6.66);for(const H of[-5.2,-3.95])for(const ne of[2.35,6.75])s.add(o,Ii(.09,1.02,"y",m()),ne,.45,H);s.add(o,Ii(.075,4.6,"x"),4.55,.94,-6.66).add(o,Ii(.05,4.5,"x"),4.55,.5,-6.66);for(const H of[2.35,6.75])s.add(o,Ii(.075,2.8,"z"),H,.94,-5.27).add(o,Ii(.05,2.8,"z"),H,.5,-5.27);for(const H of[2.5,4.55,6.6])s.add(o,Ii(.14,5,"y"),H,-2.6,-6.4);s.add(u,rt(9.7,3,7.7,"y",.4),0,-1.71,0),s.add(c,rt(1.3,.07,.4,"x",1),5.6,.44,-4.35).add(l,rt(.08,.42,.36,"y",1),5.1,.2,-4.35).add(l,rt(.08,.42,.36,"y",1),6.1,.2,-4.35),s.add(u,rt(.75,.98,.55,"y",.95),4.12,.49,-.08).add(u,rt(.75,.98,.55,"y",.95,.3),4.12,.49,1.38).add(u,rt(.75,4.4,2.01,"y",.95,.6),4.12,3.16,.65).add(u,rt(.22,1,.94,"y",.95),4.4,.5,.65).add(u,rt(.65,.09,2.1,"z",.95,.2),3.48,.035,.65),s.add(h,new mt(.014,.014,.1,10).rotateZ(Math.PI/2-.3),nl.x+.01,nl.y+.3,nl.z),s.add(l,rt(.34,.13,2.2,"z",1),3.66,1.42,.65);for(const[H,ne,N]of[[3.98,.55,.2],[4.05,.78,-.3],[3.95,.68,1.3]])s.add(o,Ii(.06,.5,"z",m()).rotateX(.1),H,.16+Math.abs(N)*.08,ne,N);for(const[H,ne]of[[-.12,.2],[.02,.13],[1.44,.17]])s.add(ru(p,15787208,.5),new mt(.035,.038,ne,12),3.62,1.49+ne/2,H);for(let H=0;H<7;H+=1)s.add(o,Ii(.055,.42,"x",m()),4.05,.09+Math.floor(H/3)*.1,2.15+H%3*.12+Math.floor(H/3)%2*.06);const x=fR;s.add(a,rt(1.36,.06,.72,"x",.8),x.x,x.y-.03,x.z).add(l,rt(1.2,.1,.58,"x",1),x.x,x.y-.11,x.z);for(const H of[-.58,.58])for(const ne of[-.27,.27])s.add(l,rt(.07,.74,.07,"y",1,m()),x.x+H,.37,x.z+ne);for(const H of[.45,.95,1.45])s.add(l,rt(2.1,.05,.36,"x",1,H),1.9,H,3.25);for(const H of[.87,2.93])s.add(l,rt(.06,1.55,.36,"y",1,H),H,.77,3.25);const S=[11739452,2382e3,15907101,4880940,15327952,8014442,4157299,13198111].map(H=>ru(p,H,.45));for(let H=0;H<26;H+=1){const ne=[.475,.975,1.475][H%3],N=1.02+H/26*1.8+(r()-.5)*.04,K=S[Math.floor(r()*S.length)];if(r()>.45){const ee=.2+r()*.12;s.add(K,rt(.05,ee,.2,"y",2),N,ne+ee/2,3.24)}else s.add(K,new mt(.055,.055,.13,14),N,ne+.065,3.2)}const R=tt(f,8145466,.95,4),C=tt(f,14267514,.95,4),U=(H,ne,N)=>mr(new dn(.5,.35,6,14).scale(H,ne*.74,N),.006,2);s.add(R,U(.95,.42,.9),-3.15,.36,2.5).add(R,U(.95,1.05,.32),-3.32,.75,2.88,-.45).add(R,U(.26,.62,.85),-3.63,.46,2.28,-.45).add(R,U(.26,.62,.85),-2.78,.46,2.72,-.45).add(C,U(.46,.4,.18),-3.16,.76,2.62,-.45),s.add(h,new mt(.17,.2,.04,20),-4.05,.02,1.75).add(h,new mt(.016,.016,1.6,8),-4.05,.82,1.75);const L=ru(p,11822142,.85),D=tt(Ft(n,19,22,128,[.4,.5,.3],[.9,1,.7]),7313996,.8);D.side=mn;for(const[H,ne,N,K]of[[1.5,.8,-3.42,.75],[-4.1,0,.4,1.7],[2.42,0,-3.1,1.3]]){s.add(L,new mt(.12*K,.085*K,.17*K,16),H,ne+.085*K,N);for(let ee=0;ee<13;ee+=1){const xe=new dt(.05*K,6,5).scale(.55,3.4,.14).translate(0,.15*K,0);xe.rotateZ(.25+r()*.75),xe.rotateY(ee*2.4),s.add(D,xe,H,ne+.15*K,N)}}const b=new it(new mt(1.35,1.35,.025,64),tt(uR(n),16777215,.98,5));b.position.set(-.4,.013,1.35),b.receiveShadow=!0,e.add(b);const P=Math.atan2(-.52,.85),z=(H,ne)=>{const N=Math.sin(ne),K=Math.cos(ne),ee=(xe,ge,B,te)=>s.add(c,xe,H.x+ge*K+te*N,B,H.z-ge*N+te*K,ne);for(const xe of[-1,1])ee(rt(.05,2.15,.045,"y",1,xe).rotateX(-.12).rotateZ(xe*-.07),xe*.36,1.06,-.02);ee(rt(.05,2,.045,"y",1,.4).rotateX(.32),0,.96,-.54),ee(rt(1.05,.05,.12,"x",1),0,H.y-.52,.04),ee(rt(.7,.05,.05,"x",1),0,.45,.03)};z(y1,P);const k=Math.atan2(br.x-Bs.x,br.z-Bs.z);z(Bs,k),s.into(e);const G=c0(n,96,.12),F=H=>new Zi({map:H,color:14605010,bumpMap:G.bump,bumpScale:.18,roughness:.72}),W=new It,q=new it(new Bn(tl,Wo),F(t));q.position.z=.022,q.receiveShadow=!0;const le=new it(rt(tl,Wo,.04,"x",1),tt(f,15327176,.9));le.castShadow=!0;const De=new Ws,J=.09;for(const H of[-1,1])De.add(l,rt(tl+J*2,J,.075,"x",1.4),0,H*(Wo/2+J/2-.012),.016),De.add(l,rt(J,Wo,.07,"y",1.4),H*(tl/2+J/2-.012),0,.016);const ve=new It;De.into(ve),W.add(q,le,ve),e.add(W);const Te={position:y1.clone(),quaternion:new Hi().setFromEuler(new Ai(-.12,P,0,"YXZ"))},be={position:nl.clone(),quaternion:new Hi().setFromEuler(new Ai(0,-Math.PI/2,0))},ye=new it(new Bn(1.05,.7),F(i));ye.position.copy(Bs).add(new O(Math.sin(k)*.03,0,Math.cos(k)*.03)),ye.rotation.set(-.12,k,0,"YXZ"),e.add(ye);const Ue=new it(rt(1.05,.7,.03,"x",1),tt(f,15327176,.9));Ue.position.copy(Bs),Ue.rotation.copy(ye.rotation),Ue.castShadow=!0,e.add(Ue);const at=new It;at.position.set(x.x-.02,x.y+.1,x.z+.1),at.rotation.x=.36,e.add(at);const Be=new it(new mt(.5,.5,.022,48).scale(1.12,1,.52),tt(Ji(n,41,0,1.1),14262374,.4,1));Be.castShadow=!0,Be.receiveShadow=!0,at.add(Be);const et=Ft(n,87,16,128,[.82,.82,.82],[1,1,1],.8),ze=(H,ne,N,K,ee)=>{const xe=tt(et,H,.28,3),ge=new it(mr(new dt(K,20,14),.07,ee).scale(1,.42,.9),xe);return ge.position.set(ne,.014,N),ge.castShadow=!0,at.add(ge),ge},re=l0.map((H,ne)=>{const N=-.42+ne*.168,K=-.1-Math.sin(ne/5*Math.PI)*.06;return ze(H.color,N,K,.06,ne*3),new O(N,.03,K).applyEuler(at.rotation).add(at.position)}),ae=ze(14208438,.02,.1,.095,40).material;ae.roughness=.2;const fe=[[-.36,.055],[-.2,.13],[.24,.125],[.39,.045]].map(([H,ne],N)=>{const K=ze(16777215,H,ne,.05,50+N);return K.visible=!1,{mesh:K,age:9,at:new O(H,.03,ne).applyEuler(at.rotation).add(at.position)}}),ue=new O(x.x+.53,x.y+.12,x.z-.1),he=new Zi({map:p.map,bumpMap:p.bump,color:14675696,transparent:!0,opacity:.28,roughness:.08,envMapIntensity:2.5,depthWrite:!1,side:mn}),Ge=new it(new mt(.095,.085,.24,24,1,!0),he);Ge.position.copy(ue);const Ce=new Zi({map:p.map,bumpMap:p.bump,color:10405586,roughness:.08,transparent:!0,opacity:.82}),Ve=new it(new mt(.086,.079,.17,24),Ce);Ve.position.copy(ue).setY(ue.y-.03),e.add(Ve,Ge);const Qe=new Ws,nt=[],Y=[];for(let H=0;H<4;H+=1){const ne=x.x-.55+H*.25,N=x.z-.25;Qe.add(ru(p,[5208666,8363968,9144209,11032378][H],.4),new mt(.05,.045,.12,18),ne,x.y+.06,N);const K=Om(n,H);K.group.position.set(ne,x.y+.27,N),K.group.rotation.set(-.12,H*.8,.1-H*.07),e.add(K.group),Y.push(K.group),nt.push(new O(ne,x.y+.26,N))}Qe.into(e);const Dt=hR(n),je=[];for(let H=0;H<6;H+=1){const ne=new Gl(new ua({map:Dt,blending:rr,depthWrite:!1,transparent:!0,color:16777215}));ne.center.set(.5,.05),ne.position.set(3.93+H%2*.07,.2,.42+H*.09),e.add(ne),je.push(ne)}const lt=new eu(16747068,6,9,1.8);lt.position.set(3.35,.65,.65),e.add(lt);const _e=new Zi({map:f.map,bumpMap:f.bump,color:15916208,emissive:16758886,emissiveIntensity:.1,side:mn,roughness:.9}),vt=new it(new mt(.15,.27,.3,28,1,!0),_e);vt.position.set(-4.05,1.68,1.75),e.add(vt);const Fe=new eu(16761466,0,8,1.7);Fe.position.set(-3.8,1.62,1.8);const Je=new eu(16763274,0,7,1.6);Je.position.set(.5,2.45,-.9);const I=new it(new dt(.075,16,12),new Zi({map:p.map,color:16773328,emissive:16760432,emissiveIntensity:.2,roughness:.4}));I.position.copy(Je.position);const T=new Ws().add(h,new Gr(.17,.12,24,1,!0).translate(0,.08,0),.5,2.47,-.9).add(h,new mt(.006,.006,1.5,6),.5,3.33,-.9);h.side=mn,T.into(e,!1),e.add(Fe,Je,I);const Q=I.material,me=new Gl(new ua({map:ro(n,1.6),color:16742954,blending:rr,depthWrite:!1,transparent:!0,opacity:.6}));me.position.set(3.9,.35,.65),me.scale.set(1.5,1.1,1),e.add(me);const ce=new eu(16770756,5,14,1.2);ce.position.set(-.6,2.35,.9),e.add(ce);let Me=1;const Ae=new Pe(14208438),oe=new Pe(10405586);return{walls:[{x0:-9,x1:-4.42,z0:-4,z1:4},{x0:4.42,x1:9,z0:-3.4,z1:4},{x0:-9,x1:9,z0:3.42,z1:6},{x0:-9,x1:2.8,z0:-9,z1:-3.38},{x0:3.8,x1:9,z0:-3.86,z1:-3.38},{x0:2,x1:9,z0:-9,z1:-6.55},{x0:6.65,x1:9,z0:-7,z1:-3},{x0:1,x1:2.45,z0:-7,z1:-3.38},{x0:3.9,x1:4.06,z0:-4.9,z1:-3.8},{x0:4.9,x1:6.3,z0:-4.56,z1:-4.14},{x0:3.2,x1:5,z0:-.42,z1:2.55},{x0:x.x-.68,x1:x.x+.68,z0:x.z-.36,z1:x.z+.36},{x0:.95,x1:2,z0:-1.95,z1:-1.05},{x0:.8,x1:3,z0:3.02,z1:4},{x0:-4.6,x1:-2.55,z0:1.55,z1:4},{x0:-4.5,x1:-2.5,z0:-4,z1:-1.6}],picture:W,canvas:q,easelPose:Te,hookPose:be,pigments:re,jar:ue,brushes:nt,stood:Y,mixture:Ae,water:oe,bobCanvas:ye,frame:ve,wells:fe.map(H=>H.at),fillWell(H,ne){const N=fe[H];N.mesh.visible=ne!==null,ne&&(N.mesh.material.color.copy(ne),N.age=0)},hangEarlier(H,ne){const N=new It,K=new it(new Bn(.96,.64),F(ne));K.position.z=.03;const ee=new it(rt(1.08,.76,.05,"x",1.4),l);ee.castShadow=!0,N.add(K,ee),N.position.set(.1-H*1.25,1.9,3.41),N.rotation.y=Math.PI,e.add(N)},update(H,ne,N,K){Me=kn(Me,N,2,H),je.forEach((xe,ge)=>{const B=.75+Math.sin(ne*(7+ge)+ge*2)*.16+Math.sin(ne*15.3+ge*5)*.1;xe.scale.set((.17+Me*.1)*(.9+B*.2),(.16+Me*.42)*B,1),xe.material.color.setScalar(.5+Me*.75)});const ee=.9+Math.sin(ne*9.1)*.05+Math.sin(ne*23)*.05;lt.intensity=(1.6+Me*6)*ee*Ze(.75,1.15,K),me.material.opacity=.3+Me*.4,ce.intensity=Ze(5,1.6,K),Fe.intensity=K*8,Je.intensity=2.6+K*6,_e.emissiveIntensity=.08+K*1.1,Q.emissiveIntensity=.5+K*3;for(const xe of fe)xe.age+=H,xe.mesh.scale.setScalar(Math.max(.01,mh((xe.age-.5)/.6)));ae.color.lerp(Ae,1-Math.exp(-H*9)),Ce.color.lerp(oe,1-Math.exp(-H*3))}}}const w1=new Map;function ru(n,e,t){const i=`${n.map.uuid}${e}`,r=w1.get(i);if(r)return r;const s=tt(n,e,t,.8);return w1.set(i,s),s}let E1=null,Va=null,nd=null;function Om(n,e){E1??(E1=tt(Ji(n,52,0,1.1),12876092,.35,.6)),nd??(nd=Ft(n,53,48,128,[.62,.6,.56],[1,1,1],1.4)),Va||(Va=tt(nd,13225168,.3,.4),Va.metalness=.85);const t=new It,i=(s,o,a)=>{const l=new it(s,o);l.position.y=a,l.castShadow=!0,t.add(l)},r=tt(nd,14208438,.55,2);if(i(new mt(.008,.0125,.3,10),E1,-.05),e===2){i(new mt(.004,.006,.06,8),Va,.125);const s=new mt(.004,.032,.13,3,1).scale(1,1,.12);i(s,r,.2)}else i(new mt(.012,.0095,.045,12).scale(e===0?1.5:1,1,1),Va,.115),e===0?i(new mt(.058,.015,.075,18).scale(1,1,.2),r,.172):e===1?i(new dt(.03,16,12).scale(1,1.35,1),r,.17):i(new mt(.013,.013,.062,12).scale(1,1,.45),r,.165);return{group:t,tip:r}}const su=[new O(3.2,0,-5.6),new O(5.2,0,-5.9),new O(6.2,0,-5.1),new O(4.5,0,-4.6),new O(-1.7,0,2.3),new O(3.2,0,2.9),new O(-3.9,0,-.6),new O(2.7,0,-2.5),new O(2.95,0,-4.75),new O(5.7,0,-5.45)],T1=[0,3,6,9,0,0,0,0,5,12],aM=(n,e,t,i)=>{const r=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+r*(1-Math.exp(-t*i))};function pR(n,e){const t=c0(n,30,.22),i=tt(t,9417942,.9,2),r=tt(t,4018807,.92,2.5),s=tt(Ft(n,101,28,128,[.9,.86,.84],[1,1,1],.6),14920582,.65,.5),o=Ft(n,102,14,256,[.45,.4,.36],[1,.95,.9],1.7),a=tt(o,11563071,.95,5),l=tt(Ft(n,103,20,128,[.6,.6,.6],[1,1,1]),5913126,.6),c=tt(Ft(n,104,8,64,[.95,.95,.95],[1,1,1]),16777215,.3,.1),u=tt(Ft(n,105,8,64,[.8,.8,.8],[1,1,1]),2767434,.15,.1),f=new It;f.position.copy(br),e.add(f);const h=(D,b,P,z,k,G)=>{const F=new it(b,P);return F.position.set(z,k,G),F.castShadow=!0,F.receiveShadow=!0,D.add(F),F};for(const D of[-1,1])h(f,new dn(.083,.68,6,16),r,D*.1,.46,0),h(f,new dn(.06,.13,6,12).rotateX(Math.PI/2),l,D*.105,.05,.05);const p=new It;p.position.y=.88,f.add(p),h(p,new dn(.175,.32,8,22).scale(1.08,1,.74),i,0,.27,0),h(p,new mt(.178,.172,.05,22).scale(1.05,1,.78),l,0,.03,0),h(p,new mt(.062,.075,.13,14),s,0,.58,.005);for(const D of[-1,1])h(p,new nr(.085,.025,.11).rotateZ(D*.6).rotateY(D*.4),i,D*.06,.53,.07);const m=new It;m.position.set(0,.73,.015),p.add(m),h(m,new dt(.112,24,20).scale(.93,1.16,.98),s,0,.01,0),h(m,new dt(.02,12,10).scale(.85,1.35,1.2),s,0,-.005,.113);for(const D of[-1,1])h(m,new dt(.024,10,8).scale(.5,1.2,.9),s,D*.106,0,0);const y=[];for(const D of[-1,1])y.push(h(m,new dt(.0165,12,10),c,D*.038,.03,.092),h(m,new dt(.0095,10,8),u,D*.037,.03,.103)),h(m,new dn(.0065,.026,4,8).rotateZ(Math.PI/2-D*.16),a,D*.039,.061,.103);const g=[];for(let D=0;D<46;D+=1){const b=1-D/45*1.35,P=Math.sqrt(Math.max(0,1-b*b)),z=D*2.4,k=Math.cos(z)*P,G=Math.sin(z)*P;G>.3&&b<.52||g.push(mr(new dt(.072,12,9),.05,D).translate(k*.135,.062+b*.135,G*.13-.018))}h(m,Hn(g),a,0,0,0);const d=[];for(let D=0;D<11;D+=1){const b=(D-5)/5*1.45;d.push(mr(new dt(.036,10,8),.05,D+60).translate(Math.sin(b)*.088,-.068-Math.cos(b)*.026,Math.cos(b)*.075+.012))}for(const D of[-1,1])d.push(new dn(.0125,.034,4,8).rotateZ(Math.PI/2+D*.32).translate(D*.024,-.034,.112));h(m,Hn(d.map(D=>D.toNonIndexed())),a,0,0,0);const v=D=>{const b=new It;b.position.set(D*.215,.47,0),p.add(b),h(b,new dn(.054,.2,6,14),i,0,-.12,0);const P=new It;return P.position.y=-.27,b.add(P),h(P,new dn(.039,.18,6,12),s,0,-.11,0),h(P,new mt(.052,.05,.05,14),i,0,-.015,0),h(P,new dt(.046,14,10).scale(.85,1.15,.6),s,0,-.245,0),{upper:b,lower:P}},_=v(-1),M=v(1);M.upper.rotation.set(-.35,0,.12),M.lower.rotation.set(-1.25,0,-.35);const w=Om(n,0);w.group.rotation.x=Math.PI-.5,w.group.position.set(0,-.32,.03),_.lower.add(w.group);const E=h(M.lower,new mt(.17,.17,.012,28).scale(1.3,1,.85),l,.03,-.27,.07);E.rotation.x=1.35,[16184040,15907101,11739452,2382e3,4880940].forEach((D,b)=>h(E,new dt(.024,10,8).scale(1,.4,1),tt(o,D,.3,.5),Math.cos(b*.8+.4)*.15,.01,Math.sin(b*.8+.4)*.09));const S=Math.atan2(Bs.x-br.x,Bs.z-br.z);f.rotation.y=S;let R=0,C=0,U=0;return{head:new O(br.x,1.62,br.z),attend(D){R=Math.max(R,D)},tint(D){w.tip.color.copy(D)},update(D,b,P){R=Math.max(0,R-D);const z=Math.atan2(P.x-br.x,P.z-br.z),k=R>0?z:S;f.rotation.y=aM(f.rotation.y,R>0?S+Math.atan2(Math.sin(z-S),Math.cos(z-S))*.62:S,3,D);const G=Math.atan2(Math.sin(k-f.rotation.y),Math.cos(k-f.rotation.y));C=kn(C,an(G,-1.1,1.1),5,D),U=kn(U,R>0?Math.sin(b*5)*.045:.05,6,D),m.rotation.set(U,C,Math.sin(b*.7)*.025),p.scale.setScalar(1+Math.sin(b*1.4)*.006),p.rotation.z=Math.sin(b*.5)*.018;const F=R>0?0:ot(-.2,.4,Math.sin(b*.45)),W=Math.sin(b*6.5)*.09*F;_.upper.rotation.set(kn(_.upper.rotation.x,-.95-F*.45+W,6,D),0,kn(_.upper.rotation.z,-.2+Math.sin(b*.8)*.16*F,6,D)),_.lower.rotation.x=kn(_.lower.rotation.x,-1+F*.4+W,6,D),M.upper.rotation.x=-.35+Math.sin(b*.9)*.02;const q=b%4.1<.12?.1:.8;for(const le of y)le.scale.y=q}}}function mR(n,e){const t=tt(Ft(n,131,40,128,[.6,.55,.5],[1,1,1],1.5),11887148,.95,4),i=tt(Ft(n,132,40,128,[.8,.8,.78],[1,1,1],1),15785152,.95,3),r=tt(Ft(n,133,8,64,[.7,.7,.7],[1,1,1]),1511951,.12,.1),s=tt(Ft(n,134,14,64,[.7,.7,.7],[1,1,1]),10118448,.5,1),o=new It;o.position.copy(xi),e.add(o);const a=(y,g,d,v,_,M)=>{const w=new it(g,d);return w.position.set(v,_,M),w.castShadow=!0,y.add(w),w};a(o,new dt(.075,18,14).scale(.9,1.25,1),t,0,.085,0),a(o,new dt(.056,14,12).scale(.85,1.3,.8),i,0,.085,.032);for(const y of[-1,1])a(o,new dt(.036,12,10).scale(.8,1,1.4),t,y*.055,.035,.02);const l=new It;l.position.set(0,.205,.03),o.add(l),a(l,new dt(.05,16,14).scale(.92,.95,1.12),t,0,0,0),a(l,new dt(.026,12,10).scale(1,.8,1),i,0,-.014,.043),a(l,new dt(.0085,8,6),r,0,-.004,.068);for(const y of[-1,1])a(l,new dt(.0105,10,8),r,y*.034,.012,.036),a(l,new Gr(.016,.045,8).rotateZ(-y*.2),t,y*.029,.058,-.008);const c=new It;c.position.set(0,.13,.075),o.add(c);for(const y of[-1,1])a(c,new dn(.012,.045,4,8).rotateX(1.1),t,y*.026,0,-.012);const u=a(c,new dt(.02,12,10),s,0,.008,.018);u.visible=!1;const f=[];for(let y=0;y<10;y+=1)f.push(a(o,mr(new dt(.03+Math.sin(y/9*Math.PI*.85)*.038,12,10),.05,y),t,0,0,0));let h=0,p=0,m=0;return{at:xi.clone().add(new O(0,.14,0)),feed(){h=6,p=1},hop(){p=.5},update(y,g,d){h=Math.max(0,h-y),p=Math.max(0,p-y*1.7),u.visible=h>0,o.position.y=xi.y+Math.abs(Math.sin(p*Math.PI*2))*.09;const _=Math.hypot(d.x-xi.x,d.z-xi.z)<2.6?Math.atan2(d.x-xi.x,d.z-xi.z):Math.sin(Math.floor(g*.4)*2.3)*1.2;m=aM(m,_,7,y),o.rotation.y=m*.55,l.rotation.set(h>0?.25+Math.sin(g*24)*.05:Math.sin(g*1.1)*.06,m*.45,0),c.position.y=.13+(h>0?.035+Math.sin(g*24)*.004:0);const M=Math.max(0,Math.sin(g*1.7))*Math.sin(g*13)*.12;let w=0,E=.04,x=-.075,S=.25;for(let R=0;R<f.length;R+=1)f[R].position.set(w,E,x),S+=R<6?.17+M*.15:-.52,x-=Math.cos(S)*.034,E+=Math.sin(S)*.036+.004,w+=M*.015*R}}}const gR=32,Wa=1.7,id=5,vR=new Pe(15133946),xR=new O(1.13,.87,-3.4);function _R(n,e){const t=_n(77),i=tt(Ji(n,23,3,.95),11124916,.8,2),r=tt(Ft(n,140,24,128,[.45,.4,.36],[1,.95,.9],1.5),9069640,1,5),s=new Ws;s.add(i,rt(2.5,.25,.035,"x",1.2),-.05,.6,-4.13).add(i,rt(2.5,.25,.035,"x",1.2,.4),-.05,.6,-3.84).add(i,rt(2.5,.03,.3,"x",1.2),-.05,.49,-3.985);for(const b of[-1.29,1.19])s.add(i,rt(.035,.25,.3,"z",1.2),b,.6,-3.985);for(const b of[-.95,.85])s.add(i,rt(.05,.5,.05,"y",1.2),b,.24,-3.9);s.add(r,mr(new nr(2.44,.05,.26,40,1,6),.012,4),-.05,.69,-3.985),s.into(e);const o=Ft(n,141,20,128,[.62,.7,.5],[1,1,.85]),a=tt(o,16777215,.8);a.vertexColors=!0;const l=tt(o,15316026,.8),c=Ft(n,142,10,128,[.82,.82,.82],[1,1,1],.7),u=new dt(.03,10,6).scale(.62,.16,1.1).translate(0,0,.034),f=[];for(let b=0;b<13;b+=1){const P=u.clone();P.rotateX(b%2?-.25:-.55),b%2&&P.scale(.86,1,.86),P.rotateY(b/13*Math.PI*2),f.push(P)}const h=Hn(f).rotateX(.55),p=mr(new dt(.016,10,8),.05,2).scale(1,.7,1).translate(0,.008,0).rotateX(.55),m=b=>{const P=new O(-.95+b*.6,.71,-3.985),z=new It;z.position.copy(P),e.add(z);const k=Array.from({length:id},(J,ve)=>({x:(ve-2)*.075+(t()-.5)*.03,z:(t()-.5)*.12,h:.17+t()*.15,lean:(t()-.5)*.3})),G=[];for(const J of k){G.push(_t(new mt(.0035,.006,J.h,6).translate(0,J.h/2,0).rotateZ(J.lean),6130234,J.x,0,J.z));for(let ve=0;ve<3;ve+=1){const Te=new dt(.03,8,5).scale(.45,.12,1.5).translate(0,0,.045).rotateX(-.55-t()*.4).rotateY(t()*6.3);G.push(_t(Te,ve%2?5208626:7313988,J.x-Math.sin(J.lean)*J.h*.3,J.h*(.15+ve*.17),J.z))}}const F=new it(Hn(G),a);F.castShadow=!0;const W=tt(c,16777215,.7,1),q=new no(h,W,id);q.castShadow=!0;const le=new no(p,l,id),De=new it(mr(new dt(.075,16,8),.1,b).scale(1.2,.4,.9),r);return De.receiveShadow=!0,z.add(F,q,le,De),q.frustumCulled=!1,le.frustumCulled=!1,{at:P.clone().setY(.82),stage:"bare",grown:0,color:new Pe(1,1,1),name:"",since:9,green:F,petals:q,petalMaterial:W,hearts:le,mound:De,group:z,stems:k}},y=[0,1,2,3].map(m),g=tt(Ft(n,143,18,128,[.85,.85,.85],[1,1,1],.6),6000547,.35,.6);g.side=mn;const d=new It,v=new Ws;v.add(g,new mt(.06,.07,.13,24,1,!0)).add(g,new mt(.07,.07,.006,24),0,-.065,0).add(g,new mt(.011,.018,.19,12).rotateZ(.95),-.13,.03,0).add(g,new mt(.026,.012,.02,14).rotateZ(.95),-.212,.088,0).add(g,new ql(.055,.007,8,20,Math.PI*1.1).rotateZ(-Math.PI*.55),.06,.005,0).add(g,new ql(.056,.006,8,20,Math.PI),0,.062,0),v.into(d);const _=tt(c,10405586,.08,.2),M=new it(new tc(.058,20).rotateX(-Math.PI/2),_);M.position.y=.035,d.add(M),e.add(d);const w=[],E=new O,x=new Tt,S=new Hi,R=new Ai,C=new O,U=new O,L=(b,P,z)=>{b.stage==="sown"&&(b.stage="growing",b.grown=.05,b.since=0,b.color.copy(P),b.name=z,b.petalMaterial.color.copy(P).lerp(new Pe(1,1,1),.08).multiplyScalar(1.25))},D=(b,P)=>{const z=b.stage==="growing"||b.stage==="bloom",k=Math.max(0,1-b.since/.5);if(b.green.visible=z,b.petals.visible=z&&b.grown>.3,b.hearts.visible=z&&b.grown>.9,b.mound.visible=b.stage!=="bare",b.mound.scale.setScalar(b.stage==="sown"?mh(b.since/.45):.8),!z)return;const G=Ze(.16,1,ot(.04,.8,b.grown))*(1+Math.sin(k*Math.PI)*.22);b.green.scale.set(Ze(.45,1,b.grown),G,Ze(.45,1,b.grown)),b.group.rotation.z=Math.sin(P*1.1+b.at.x*3)*.035;const F=b.stage==="bloom"?mh(b.since/.7):0,W=ot(.3,.85,b.grown)*.3;b.stems.forEach((q,le)=>{const De=Ze(.45,1,b.grown);C.set((q.x-Math.sin(q.lean)*q.h)*De,Math.cos(q.lean)*q.h*G,q.z*De);const J=Ze(W,1+le%3*.16,F);R.set(0,le*1.7,-q.lean*.5),U.set(J*Ze(.6,1,F),J*Ze(2.6,1,F),J*Ze(.6,1,F)),x.compose(C,S.setFromEuler(R),U),b.petals.setMatrixAt(le,x),b.hearts.setMatrixAt(le,x)}),b.petals.instanceMatrix.needsUpdate=!0,b.hearts.instanceMatrix.needsUpdate=!0};return{beds:y,sow(b){const P=y[b];P.stage==="bare"&&(P.stage="sown",P.since=0)},water(b,P,z){return y[b].stage!=="sown"||w.some(k=>k.bed===b)?!1:(w.push({bed:b,color:P.clone(),name:z,time:0,done:!1}),!0)},pick(b){const P=y[b];return P.stage="bare",P.grown=0,P.since=0,{color:P.color.clone(),name:P.name}},fill(b){_.color.copy(b)},clear(){w.length=0;for(const b of y)b.stage="bare",b.grown=0,b.since=9},dress(b){b.forEach((P,z)=>{const k=y[z];k.stage="sown",L(k,P,""),k.stage="bloom",k.grown=1,k.since=9})},update(b,P,z){const k=[];y.forEach((W,q)=>{W.since+=b,z&&W.stage==="sown"&&L(W,vR,"Rain white"),W.stage==="growing"&&(W.grown=Math.min(1,W.grown+b/gR),W.grown>=1&&(W.stage="bloom",W.since=0,k.push(q))),D(W,P)});let G=null;d.position.copy(xR),d.rotation.set(0,0,0);const F=w[0];if(F){F.time+=b;const W=y[F.bed],q=ot(0,.38,F.time)*(1-ot(Wa-.4,Wa,F.time)),le=ot(.25,.55,F.time)*(1-ot(Wa-.6,Wa-.3,F.time));d.position.lerp(E.set(W.at.x+.22,1.22,-3.93),q),d.position.y+=Math.sin(q*Math.PI)*.12,d.rotation.z=le*.85,le>.6&&(G=E.set(W.at.x+.22-Math.cos(.45-le*.85)*.21+.02,1.22-le*.1,-3.96)),!F.done&&F.time>.6&&(F.done=!0,L(W,F.color,F.name)),F.time>=Wa&&w.shift()}return{opened:k,pouring:G}}}}const A1=()=>({trees:0,leafy:0,clouds:0,mist:0,mountains:0,cabins:0,dips:0,mixed:0,washes:0,found:0,carried:0,fed:0,logs:0,friends:0,seeds:0,sown:0,watered:0,bloomed:0,petals:0,dryBeds:0,growing:0,open:0,seen:0,guest:""}),b1=[{text:()=>"Dip the brush in a colour",done:n=>n.dips>0,say:"That is a fine colour. Now touch it to the canvas and see what turns up outside."},{text:()=>"Dab a tree on the canvas",done:n=>n.trees>0,say:"Look out the window. There it stands, as if it had always been there."},{text:()=>"Paint that tree a friend",done:n=>n.friends>0,say:"Now they have someone to talk to when the wind gets up."},{text:n=>`Look out at ${n.guest}`,done:n=>n.seen>0,ready:n=>n.guest!=="",say:"There is a page for them on the board by the door. Paint something new and see who else comes."},{text:()=>"Pick the flower for its colour",done:n=>n.petals>0,ready:n=>n.open>0,say:"That colour is on the palette now, ready mixed. You grew it."},{text:()=>"Water the seed with rinse water",done:n=>n.watered>0,ready:n=>n.dryBeds>0,say:"It drinks the colour in. Go and paint a while, and it will open."},{text:()=>"Plant the seed in the window box",done:n=>n.sown>0,ready:n=>n.seeds>0,say:"Snug as you like. The water you rinse your brush in is just the thing for it."},{text:()=>"Wash the brush in the jar",done:n=>n.washes>0,say:"A clean brush is a fresh start. Keep that water. Flowers love it."},{text:()=>"Dip in two colours to mix them",done:n=>n.mixed>0,say:"You made that colour. Nobody else has quite the same one."},{text:n=>n.carried?"Give the squirrel an acorn":"Find an acorn, indoors or out",done:n=>n.fed>0,say:"She has a seed for you. That is a good trade."},{text:()=>"Take the cloud brush to the sky",done:n=>n.clouds>0,say:"Clouds are very free. Let that one drift where it likes."},{text:()=>"Raise a mountain with the knife",done:n=>n.mountains>0,say:"A whole mountain, and it took you one breath."},{text:()=>"Build a little cabin",done:n=>n.cabins>0,say:"Somebody has the kettle on in there already."},{text:()=>"Try a tree in autumn colours",done:n=>n.leafy>0,say:"Warm colours grow a different kind of tree. I like that one."},{text:()=>"Lay some mist by the lake",done:n=>n.mist>0,say:"Mist is just a cloud that came down to rest."},{text:()=>"Put a log on the fire",done:n=>n.logs>0,ready:()=>!0,say:"That is better. A warm room makes a loose wrist."}],yR="Paint what you like until sunset";class MR{constructor(){this.left=[...b1],this.resting=new Map,this.now=null,this.shown=0}reset(){this.left=[...b1],this.resting.clear(),this.now=null,this.shown=0}update(e,t){const i=this.left.length,r=this.now&&this.now.done(t)?this.now.say:"";return this.left=this.left.filter(s=>!s.done(t)),this.resting.forEach((s,o)=>{s<=e?this.resting.delete(o):this.resting.set(o,s-e)}),this.shown+=e,this.now&&!this.left.includes(this.now)&&(this.now=null),this.now&&this.now.ready&&!this.now.ready(t)&&(this.now=null),this.now&&this.shown>38&&(this.resting.set(this.now,80),this.now=null),this.now||(this.now=this.left.find(s=>!this.resting.has(s)&&(!s.ready||s.ready(t)))??null,this.shown=0),{say:r,met:i-this.left.length}}text(e){return this.now?this.now.text(e):""}}const SR="Good morning. The mist will lift soon. The valley is bare, and it is all yours.",rd=[{at:.15,say:"There goes the mist. Look how far you can see now."},{at:.43,say:"A bit of weather coming over. It will not stay, and we are dry in here."},{at:.5,say:"Listen to that on the roof. The rain will see to anything you have planted."},{at:.61,say:"There it goes. And look what it left us, right over the lake."},{at:.785,say:"Here comes the good light. Everything looks finished in it."},{at:.88,say:"The fireflies are out. They always come for the last hour."},{at:.95,say:"The sun is nearly down. Anything else it needs? No? Then it is done."}],wR=["There are no mistakes in here. Only things we did not plan.","Take your time. The mountain has.","If you do not know where a tree goes, ask it. It will lean one way or the other.","I leave the hard edges for the furniture.","You can stand on the deck a while. Looking is half of painting.","Put a little dark in, and the light has somewhere to sit.","That lake has been waiting all morning for something to look at.","Nobody is counting. Paint for the pleasure of it.","My first hundred trees looked like bottle brushes. I was fond of every one.","A bit of white in the blue, and you have a whole summer.","The more trees you paint, the more acorns come down on the deck.","Hold a look at something far off, and it comes closer. Funny how that works."],ER={tree:["There is a proud one.","That one has a story.","Good. Let it lean if it wants to.","Room there for a bird or two."],cloud:["Soft as you like.","That one looks well rested.","Just a whisper. Lovely."],mountain:["Strong and quiet. That is all a mountain has to be.","Snow on the light side, shade on the other. There."],cabin:["I would live there.","Leave the door on the latch for them."]},TR=["Hello there. How is your painting coming along?","Mine is a slow one today. No hurry on it.","You have a good eye. I can tell by how long you look.","Go and see the squirrel. She trades seeds for acorns.","Everyone who visits gets a page on the board there. Paint something new and see who comes."],AR="Let us hang it up where we can see it.",bR="The brush has run dry. Dip it in a colour.",CR="That will do nicely. Let us watch the sun go down.",RR="She is after an acorn. They fall on the deck, through the door there.",PR="Your flower is open. That colour came off your own brush.";class LR{constructor(e){this.say=e,this.quiet=0,this.talking=0,this.last="",this.waiting=[],this.unsaid=new Map}reset(){this.quiet=0,this.talking=0,this.waiting=[]}tick(e){if(this.quiet=Math.max(0,this.quiet-e),this.talking=Math.max(0,this.talking-e),this.talking>0)return;const t=this.waiting.shift();t&&this.now(t,12)}now(e,t=14){const i=Math.max(4.5,2+e.length*.055);this.last=e,this.quiet=t,this.talking=i,this.say(e,i)}soon(e){this.waiting.length<4&&this.waiting.push(e)}painted(e){this.quiet<=0&&Math.random()<.4&&this.choose(ER[e],16)}idle(){this.quiet<=0&&this.choose(wR,32)}hello(){this.choose(TR,10)}choose(e,t){let i=this.unsaid.get(e)??[];i.length||(i=e.filter(s=>s!==this.last));const r=JC(i,Math.random());this.unsaid.set(e,i.filter(s=>s!==r)),this.now(r,t)}}const Bt={x:-.35,y:1.85,z:-3.2},lM=1.5,vl=Math.tan(34*Math.PI/360),cM=-2.2*Math.PI/180,vh=Math.cos(cM),xh=Math.sin(cM),nn={x:-13,z:-92,rx:36,rz:21,y:-14.2};function qh(n,e){const t=Math.atan2(e-nn.z,n-nn.x),i=1+Math.sin(t*3+.7)*.1+Math.sin(t*5-1.1)*.06;return Math.hypot((n-nn.x)/nn.rx,(e-nn.z)/nn.rz)/i}function fi(n,e){const t=-e;let i=-.55-13*ot(5,66,t);const r=Math.sin(n*.045+1.2)*Math.cos(e*.038)*1.3+Math.sin(n*.11+e*.07)*.45;i+=r*ot(7,40,t);const s=Math.sin(e*.012)*18;i+=ot(46,190,Math.abs(n-s))*(24+Math.sin(e*.021+n*.013)*7)*ot(10,90,t),i+=ot(130,330,t)*(14+Math.sin(n*.024+.8)*4.2+Math.sin(n*.061)*1.8);const o=qh(n,e);if(o<1.5){const a=1-ot(.8,1.45,o);i=i*(1-a)+(nn.y-1.8+o*1.5)*a}return i}function u0(n,e){const t=(n*2-1)*vl*lM,i=(e*2-1)*vl,r=i*vh+xh,s=-vh+i*xh,o=Math.hypot(t,r,s);return{x:t/o,y:r/o,z:s/o}}function Xo(n,e,t){const i=n-Bt.x,r=e-Bt.y,s=t-Bt.z,o=Math.max(.1,-s*vh+r*xh),a=r*vh+s*xh;return{u:(i/(o*vl*lM)+1)/2,v:(a/(o*vl)+1)/2,scale:1/(2*o*vl)}}const IR=335;function $h(n,e){const t=u0(n,e);let i=4;for(let r=5;r<IR;r+=1.2+r*.045){if(Bt.y+t.y*r<fi(Bt.x+t.x*r,Bt.z+t.z*r)){let s=i,o=r;for(let c=0;c<9;c+=1){const u=(s+o)/2;Bt.y+t.y*u<fi(Bt.x+t.x*u,Bt.z+t.z*u)?o=u:s=u}const a=Bt.x+t.x*o,l=Bt.z+t.z*o;return{x:a,y:fi(a,l),z:l,distance:o}}i=r}return null}const C1=new Map;function ma(n){const e=Math.round(an(n,0,1)*200),t=C1.get(e);if(t!==void 0)return t;let i=.2,r=.95;for(let s=0;s<12;s+=1){const o=(i+r)/2;$h(e/200,o)?i=o:r=o}return C1.set(e,i),i}function NR(n,e,t){const i=$h(n,Math.min(e,ma(n)-.004))??{x:Bt.x,z:-200,distance:200};let{x:r,z:s}=i;if(i.distance<t){const o=t/Math.max(1,i.distance);r=Bt.x+(r-Bt.x)*o,s=Bt.z+(s-Bt.z)*o}for(let o=0;o<40&&qh(r,s)<1.12;o+=1){const a=(r-nn.x)/nn.rx,l=(s-nn.z)/nn.rz,c=Math.hypot(a,l)||1;r+=a/c*1.6,s+=(l||-.2)/c*1.1}return{x:r,y:fi(r,s),z:s,distance:Math.hypot(r-Bt.x,s-Bt.z)}}const _h=["birds","deer","swans","eagle","boat","butterflies"];function uM(n,e,t,i,r,s){const o=s==="pencil",a=(f,h)=>o?h:f,l=(f,h,p)=>{n.strokeStyle=p,n.lineWidth=Math.max(.8,h*r),n.beginPath(),f.forEach(([m,y],g)=>{g?n.lineTo(m,y):n.moveTo(m,y)}),n.stroke()},c=(f,h,p=1,m=0,y=0)=>[t+(f*p+m)*r,i-(h*p+y)*r],u=(f,h,p,m,y,g,d=1,v=0,_=0)=>{const[M,w]=c(f,h,d,v,_);n.fillStyle=g,n.beginPath(),n.ellipse(M,w,Math.max(.6,p*d*r),Math.max(.6,m*d*r),y,0,Math.PI*2),n.fill()};if(n.save(),n.lineCap="round",n.lineJoin="round",e==="deer"){const f=(h,p,m,y)=>{const g=a("rgb(150,98,56)","rgba(92,80,72,.75)"),d=a("rgb(92,58,36)","rgba(60,52,48,.9)");for(const v of[-.24,-.16,.17,.25])l([c(v*y,.45,h,p),c(v*y+.01,0,h,p)],.045*h,d);if(u(0,.54,.33,.15,0,g,h,p),l([c(.24*y,.58,h,p),c(.4*y,.86,h,p)],.11*h,g),u(.48*y,.88,.12,.058,y*.25,g,h,p),l([c(.4*y,.92,h,p),c(.33*y,1,h,p)],.035*h,d),u(-.33*y,.6,.05,.07,0,a("rgb(240,226,204)","rgba(250,246,238,.9)"),h,p),m)for(const v of[-.08,.06])l([c(.41*y,.93,h,p),c((.36+v)*y,1.12,h,p),c((.44+v)*y,1.28,h,p)],.022,d),l([c((.36+v)*y,1.12,h,p),c((.27+v)*y,1.22,h,p)],.02,d)};f(1,0,!0,1),f(.72,-.85,!1,-1)}else if(e==="swans"){const f=(h,p)=>{const m=a("rgb(250,248,242)","rgba(255,255,255,.95)"),y=a("rgba(150,170,186,.9)","rgba(80,72,68,.85)");o&&u(0,.24,.45,.22,-.08,y,h,p),u(0,.24,.42,.19,-.08,m,h,p),l([c(.3,.3,h,p),c(.47,.5,h,p),c(.4,.72,h,p),c(.48,.86,h,p),c(.57,.82,h,p)],o?.05:.09*h,o?y:m),l([c(.58,.82,h,p),c(.67,.77,h,p)],.05*h,a("rgb(222,120,40)","rgba(60,52,48,.9)")),l([c(-.4,.04,h,p),c(.42,.04,h,p)],.03,y)};f(1,.2),f(.7,-.75)}else if(e==="birds"){const f=a("rgba(48,46,56,.92)","rgba(60,52,48,.9)");for(const[h,p,m]of[[0,.2,1],[.55,.42,.8],[-.6,.38,.8],[.95,.02,.65],[-.2,.72,.6],[-1,.05,.6]])l([c(-.24,.1,m,h,p),c(-.1,.13,m,h,p),c(0,0,m,h,p),c(.1,.13,m,h,p),c(.24,.1,m,h,p)],.045*m,f)}else if(e==="eagle"){const f=a("rgb(70,48,36)","rgba(70,60,56,.9)");l([c(-.95,.22),c(-.5,.2),c(0,0),c(.5,.2),c(.95,.22)],.15,f);for(const h of[-1,1])for(let p=0;p<4;p+=1)l([c(h*.88,.22),c(h*(1.02+p*.015),.32-p*.07)],.035,f);u(0,-.02,.1,.24,0,f),u(0,.2,.06,.07,0,a("rgb(244,238,226)","rgba(255,255,255,.95)"))}else if(e==="boat"){const f=a("rgb(132,66,42)","rgba(110,92,80,.85)");n.fillStyle=f,n.beginPath(),n.moveTo(...c(-.85,.3)),n.quadraticCurveTo(...c(-.55,-.02),...c(0,0)),n.quadraticCurveTo(...c(.6,-.02),...c(.9,.36)),n.quadraticCurveTo(...c(0,.18),...c(-.85,.3)),n.fill(),l([c(0,.24),c(.02,.52)],.2,a("rgb(196,72,52)","rgba(86,76,70,.85)")),u(.03,.76,.1,.11,0,a("rgb(226,172,136)","rgba(250,240,228,.95)")),l([c(-.09,.84),c(.17,.84)],.06,a("rgb(226,196,120)","rgba(70,60,56,.9)")),l([c(-.06,.5),c(.5,-.04)],.035,a("rgb(232,214,178)","rgba(60,52,48,.9)")),l([c(-.75,-.08),c(.75,-.08)],.03,a("rgba(236,240,240,.8)","rgba(60,52,48,.5)"))}else{const f=[a("rgb(236,142,44)","rgba(150,120,90,.8)"),a("rgb(246,226,120)","rgba(190,170,140,.8)"),a("rgb(120,150,220)","rgba(130,120,120,.8)")];[[0,.25,1],[.75,.7,.75],[-.7,.8,.65]].forEach(([h,p,m],y)=>{for(const g of[-1,1])u(g*.17,.12,.18,.13,g*-.6,f[y],m,h,p),u(g*.12,-.08,.12,.1,g*.5,f[y],m,h,p);l([c(0,.16,m,h,p),c(0,-.12,m,h,p)],.045*m,a("rgb(50,38,32)","rgba(60,52,48,.9)"))})}n.restore()}function hM(n,e,t,i){uM(n,e.id,e.u*t,(1-e.v)*i,Math.max(i*.034,e.tall*i),"paint")}const Cr=960,Rr=640,wi=(n,e,t,i=0)=>{const r=s=>{const o=Math.pow(hn(s),.45454545454545453);return Math.round(255*hn(e>1?Ze(o,1,e-1):o*e))};return`rgba(${Math.min(255,r(n.r)+i)},${r(n.g)},${Math.max(0,r(n.b)-i)},${t})`};function gr(n,e,t,i,r,s,o){n.strokeStyle=o,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(e+i*.5,t+r*.2,e+i,t+r),n.stroke()}function DR(n,e,t,i,r,s){const o=_n(s),a=i*.24;gr(n,e,t,o()*2-1,-i*.9,Math.max(1,i*.022),"rgba(52,36,26,.9)");const l=Math.round(an(i/7,7,26));for(let c=0;c<2;c+=1)for(let u=0;u<l;u+=1){const f=u/(l-1),h=a*(.06+Math.pow(f,.9)*.94)*(.8+o()*.35),p=t-i*(1-f*.9),m=c?5:9;for(let y=0;y<m;y+=1){const g=c?-o()*.9+.15:o()*2-1,d=c?1.05+o()*.45:.42+o()*.4;gr(n,e+g*h*.35,p+o()*2,g*h*.75,i*.035+Math.abs(g)*i*.035,Math.max(.8,i*.014),wi(r,d,c?.6:.85))}}}function UR(n,e,t,i,r,s){const o=_n(s);for(let l=0;l<4;l+=1)gr(n,e,t-i*.12*l,(o()-.5)*i*.34,-i*.42,Math.max(1,i*.022),l?"rgba(120,104,88,.9)":"rgba(205,196,180,.95)");gr(n,e,t,(o()-.5)*i*.08,-i*.75,Math.max(1.2,i*.034),"rgba(196,186,168,.95)");const a=Math.round(an(i*1.6,50,230));for(let l=0;l<a;l+=1){const c=l/a,u=o()*Math.PI*2,f=Math.sqrt(o()),h=e+Math.cos(u)*f*i*.27-c*i*.03,p=t-i*.64+Math.sin(u)*f*i*.34-c*i*.03;n.fillStyle=wi(r,.5+c*.75+o()*.25,.8),n.beginPath(),n.ellipse(h,p,i*.03+.8,i*.02+.6,o()*3,0,Math.PI*2),n.fill()}}function fM(n,e,t,i){for(let r=0;r<6;r+=1)gr(n,e-i*.5+r*i*.16,t+r%3,i*.3,0,Math.max(1,i*.05),"rgba(38,52,30,.28)")}function FR(n,e,t,i,r,s,o){const a=_n(s),l=i*(o?3.4:1.9);for(let c=0;c<34;c+=1){const u=a()*2-1,f=o?a()*.4:a()*(1-u*u),h=i*(.2+a()*.22)*(o?.7:1),p=e+u*l*.5,m=t+i*.22-f*i*.62,y=Ze(.82,1.55,hn(f*1.1+a()*.2)),g=n.createRadialGradient(p,m,0,p,m,h);g.addColorStop(0,wi(r,y,o?.34:.5)),g.addColorStop(.55,wi(r,y,o?.2:.32)),g.addColorStop(1,wi(r,y,0)),n.fillStyle=g,n.fillRect(p-h,m-h,h*2,h*2)}}function h0(n,e){const t=Math.abs(n),i=Math.pow(1-t,1.15),r=Math.sin(n*11+e)*.05+Math.sin(n*23+e*1.7)*.03+Math.sin(n*47+e*.6)*.014,s=Math.exp(-Math.pow((n-Math.sin(e)*.5)/.16,2))*.13;return Math.max(0,i+(r+s)*Math.min(1,(1-t)*3)*Math.min(1,t*5))}const dM=1.25;function OR(n,e,t,i,r,s){const o=_n(s*1e3+3),a=i*dM,l=()=>{n.beginPath(),n.moveTo(e-a,t);for(let u=0;u<=60;u+=1)n.lineTo(e-a+u/60*a*2,t-h0(u/30-1,s)*i);n.closePath()};n.save(),l(),n.clip(),n.fillStyle=wi(r,.95,1),n.fillRect(e-a,t-i*1.2,a*2,i*1.2);for(let u=0;u<170;u+=1){const f=o()*1.8-.9,h=h0(f,s)*i,p=o()*o(),m=t-h+p*i*.72,y=f+Math.sin(p*9+s)*.12<.02,g=i*(.05+o()*.11),d=y?-.55:.75,_=o()>p*1.5?y?wi(r,1.86,.88):wi(r,1.42,.7):wi(r,y?1.12:.72,.6);gr(n,e+f*a,m,d*g,g,Math.max(1,i*.022*(.5+o())),_)}n.restore(),n.save(),n.globalCompositeOperation="destination-out";const c=n.createLinearGradient(0,t-i*.34,0,t);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,.72)"),l(),n.clip(),n.fillStyle=c,n.fillRect(e-a,t-i*.34,a*2,i*.36),n.restore()}function zR(n,e,t,i,r,s){const o=_n(s),a=(l,c)=>{n.fillStyle=c,n.beginPath();for(let u=0;u<l.length;u+=2)n.lineTo(e+l[u]*i,t-l[u+1]*i);n.closePath(),n.fill()};fM(n,e,t+i*.04,i*1.9),a([-.15,0,.8,.03,.8,.55,-.15,.52],wi(r,.62,1)),a([-.7,.02,-.15,0,-.15,.52,-.42,.95,-.7,.52],wi(r,1.08,1));for(let l=0;l<9;l+=1){const c=t-i*(.05+l*.055);gr(n,e-i*.69,c,i*.53,1,Math.max(.7,i*.012),wi(r,.5+o()*.3,.6)),gr(n,e-i*.13,c,i*.92,0,Math.max(.7,i*.012),wi(r,.32+o()*.2,.6))}a([-.42,1.02,.6,.98,.88,.5,-.1,.46],"rgb(74,58,52)"),a([-.42,1.02,-.36,.97,-.74,.46,-.8,.5],"rgb(92,72,62)");for(let l=0;l<12;l+=1)gr(n,e+i*(-.36+l*.08),t-i*.98,i*.26,i*.42,Math.max(.8,i*.02),`rgba(${150+o()*60},${140+o()*50},${135+o()*50},.35)`);a([.34,.9,.5,.9,.5,1.2,.34,1.2],"rgb(120,108,102)"),a([-.54,.02,-.34,.01,-.34,.36,-.54,.36],"rgb(52,36,28)"),a([.12,.2,.34,.2,.34,.4,.12,.4],"rgb(252,206,112)"),a([.5,.21,.68,.21,.68,.4,.5,.4],"rgb(244,188,96)")}function zm(n,e,t,i){n.lineCap="round";const r=e.u*t,s=(1-e.v)*i,o=Math.max(6,e.tall*i);e.kind==="tree"?(fM(n,r,s,o*.5),gh(e.color)?UR(n,r,s,o,e.color,e.seed):DR(n,r,s,o,e.color,e.seed)):e.kind==="cloud"?FR(n,r,s,o,e.color,e.seed,e.v<ma(e.u)+.02):e.kind==="mountain"?OR(n,r,s,o,e.color,e.seed):zR(n,r,s,o,e.color,e.seed)}function km(n,e,t){const i=n.createLinearGradient(0,0,0,t*.5);i.addColorStop(0,"#86aed0"),i.addColorStop(.55,"#bcd0da"),i.addColorStop(1,"#ecdcc2"),n.fillStyle=i,n.fillRect(0,0,e,t);const r=_n(12);n.lineCap="round";for(let c=0;c<420;c+=1)gr(n,r()*e,r()*t*.55,(r()-.5)*90,(r()-.5)*26,5+r()*9,`rgba(255,252,242,${.03+r()*.07})`);const s=108,o=76,a=e/s,l=t/o;for(let c=Math.floor(o*.3);c<o;c+=1)for(let u=0;u<s;u+=1){const f=(u+.5)/s,h=1-(c+.5)/o,p=$h(f,h);if(!p)continue;const m=qh(p.x,p.z),y=hn(p.distance/300),g=r();if(m<1)n.fillStyle=`rgba(${150+g*34},${182+g*26},${198+g*22},.9)`;else{const v=Math.sin(p.x*.09)*Math.cos(p.z*.06)*12;n.fillStyle=`rgba(${Ze(158,176,y)+g*24+v},${Ze(166,190,y)+g*18+v},${Ze(112,182,y)+g*18},.88)`}const d=m<1?2.6:1.7;n.beginPath(),n.ellipse((u+r())*a,(c+.4+r()*.3)*l,a*d*.75,l*.95,(r()-.5)*(m<1?.05:.5),0,Math.PI*2),n.fill()}}class kR{constructor(e){this.kit=e,this.count=0,this.canvas=e.canvas2d(Cr,Rr),this.base=e.canvas2d(Cr,Rr),km(pn(this.base),Cr,Rr),this.layers=[0,1,2,3,4].map(()=>e.canvas2d(Cr,Rr)),this.texture=Vr(this.canvas,!0,!1),this.compose()}clear(){for(const e of this.layers)pn(e).clearRect(0,0,Cr,Rr);this.count=0,this.compose()}add(e){let t=0;e.kind==="cloud"?t=e.v<ma(e.u)+.02?3:1:e.kind!=="mountain"&&(t=Xo(e.x,e.y,e.z).scale>.022?3:2),zm(pn(this.layers[t]),e,Cr,Rr),this.count+=1,this.compose()}addGuest(e){hM(pn(this.layers[4]),e,Cr,Rr),this.compose()}copyTo(e){pn(e).drawImage(this.canvas,0,0,e.width,e.height)}compose(){const e=pn(this.canvas);e.drawImage(this.base,0,0);for(const t of this.layers)e.drawImage(t,0,0);this.texture.needsUpdate=!0}}const $s="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-+",f0=["tree","cloud","mountain","cabin"],R1=5,sd=24,d0=["last0","last1","last2","last3"],xl=n=>$s[an(Math.round(n*63),0,63)],od=n=>an(Math.round(Math.sqrt(an(n,0,1))*15),0,15),ad=n=>Math.pow(n%16/15,2);function BR(n,e){const t=e.slice(-sd*d0.length);d0.forEach((i,r)=>{let s="";for(const o of t.slice(r*sd,(r+1)*sd)){const a=od(o.color.r)*256+od(o.color.g)*16+od(o.color.b);s+=$s[f0.indexOf(o.kind)]+$s[Math.floor(a/64)]+$s[a%64]+xl(o.u)+xl(o.v)}n.store.set(i,s)})}function HR(n){const e=[];for(const t of d0){const i=n.store.get(t);if(typeof i=="string")for(let r=0;r+R1<=i.length;r+=R1){const s=[0,1,2,3,4].map(l=>$s.indexOf(i.charAt(r+l)));if(s.some(l=>l<0)||s[0]>=f0.length)continue;const o=s[1]*64+s[2],a=new Pe(ad(Math.floor(o/256)),ad(Math.floor(o/16)),ad(o));e.push({kind:f0[s[0]],u:s[3]/63,v:s[4]/63,color:a,seed:1+e.length*13})}}return e}const pM="guests";function GR(n,e){n.store.set(pM,e.map(t=>$s[_h.indexOf(t.id)]+xl(t.u)+xl(t.v)+xl(t.tall*4)).join(""))}function VR(n){const e=n.store.get(pM),t=[];if(typeof e!="string")return t;for(let i=0;i+4<=e.length;i+=4){const r=[0,1,2,3].map(s=>$s.indexOf(e.charAt(i+s)));r.some(s=>s<0)||r[0]>=_h.length||t.push({id:_h[r[0]],u:r[1]/63,v:r[2]/63,tall:r[3]/252})}return t}class WR{constructor(e,t){this.kit=e,this.studio=t,this.slots=[],this.next=0}hang(e){const t=this.next%3;if(this.next+=1,this.slots.length<=t){const i=this.kit.canvas2d(Cr/2,Rr/2),r=Vr(i,!0,!1);this.slots.push({canvas:i,texture:r}),this.studio.hangEarlier(t,r)}e(this.slots[t].canvas),this.slots[t].texture.needsUpdate=!0}keep(e){this.hang(t=>e.copyTo(t))}repaint(e,t,i){e.length&&this.hang(r=>{const s=pn(r);km(s,r.width,r.height);const o=e.map(l=>i.locate(l.kind,l.u,l.v,l.color,l.seed)),a=l=>l.kind==="mountain"?1e3:l.kind==="cloud"&&l.z<-280?900:-l.z;for(const l of o.sort((c,u)=>a(u)-a(c)))zm(s,l,r.width,r.height);for(const l of t)hM(s,l,r.width,r.height)})}}const si="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",Yo="#fbf3e2",yh="rgba(38, 25, 15, 0.86)",_l="rgba(251, 243, 226, 0.22)",Mh="#f4b860",mM="#26190f";function hs(n,e,t,i,r,s,o,a){n.beginPath(),n.roundRect(e,t,i,r,s),n.fillStyle=o,n.fill(),a&&(n.strokeStyle=a,n.lineWidth=1,n.stroke())}function P1(n,e,t,i,r){if(n.beginPath(),n.arc(e,t,i,0,Math.PI*2),!r){n.strokeStyle="rgba(251, 243, 226, 0.7)",n.lineWidth=1.5,n.stroke();return}n.fillStyle=Mh,n.fill(),n.strokeStyle=mM,n.lineWidth=2,n.beginPath(),n.moveTo(e-i*.45,t+i*.02),n.lineTo(e-i*.1,t+i*.38),n.lineTo(e+i*.5,t-i*.36),n.stroke()}function XR(n,e,t,i,r){const s=e.free,o=h=>`${Math.min(h.have,h.need)}/${h.need}`,a=s.left+i,l=s.top+12;if(e.shape==="wide"){n.font=`500 ${r}px ${si}`;const p="Today, if you like",y=Math.max(n.measureText(p).width,...t.map(d=>n.measureText(d.text).width))+98,g=25*(t.length+1)+14;if(g>(s.bottom-s.top)*.62)return;hs(n,a,l,y,g,12,yh,_l),n.fillStyle="rgba(251, 243, 226, 0.82)",n.fillText(p,a+14,l+8+25/2),t.forEach((d,v)=>{const _=l+8+25*(v+1);d.glow>.01&&hs(n,a+5,_+1,y-10,23,8,`rgba(244, 184, 96, ${(d.glow*.3).toFixed(3)})`),P1(n,a+22,_+25/2,7,d.have>=d.need),n.fillStyle=Yo,n.font=`500 ${r}px ${si}`,n.fillText(d.text,a+38,_+25/2+1),n.font=`700 ${r}px ${si}`,n.textAlign="right",n.fillText(o(d),a+y-14,_+25/2+1),n.textAlign="left"});return}const c=26;let u=a,f=l-4;n.font=`700 ${r}px ${si}`;for(const h of t){const p=`${h.short} ${o(h)}`,m=n.measureText(p).width+36;if(u+m>s.right-8&&u>a&&(u=a,f+=c+6),f+c>s.top+(s.bottom-s.top)*.42)return;hs(n,u,f,m,c,c/2,yh,h.have>=h.need?Mh:_l),h.glow>.01&&hs(n,u,f,m,c,c/2,`rgba(244, 184, 96, ${(h.glow*.3).toFixed(3)})`),P1(n,u+14,f+c/2,6,h.have>=h.need),n.fillStyle=Yo,n.fillText(p,u+25,f+c/2+1),u+=m+6}}function YR(n){pn(n).clearRect(0,0,n.width,n.height)}function L1(n,e,t){const i=pn(n);if(i.clearRect(0,0,n.width,n.height),t.show<=.01)return;const r=e.free,s=e.shape==="wide",o=e.shape==="upright"?12:s?20:14,a=s?15:13;i.save(),i.globalAlpha=t.show,i.textBaseline="middle",i.textAlign="left",XR(i,e,t.aims,o,a);const l=s?48:42;i.font=`700 ${a}px ${si}`;const c=i.measureText(t.brush).width;i.font=`500 ${a}px ${si}`;const u=Math.max(c,i.measureText(t.colour).width);i.font=`700 ${a}px ${si}`;const f=t.swap?Math.max(24,i.measureText(t.swap).width+14):0,h=l+14+u+(f?f+8:0),p=r.left+o,m=r.bottom-l-10,y=m>r.top+4&&p+h<r.right-8;if(y&&(hs(i,p,m,h,l,12,yh,_l),t.flash>.01&&(i.beginPath(),i.roundRect(p-2,m-2,h+4,l+4,14),i.strokeStyle=`rgba(244, 184, 96, ${t.flash.toFixed(3)})`,i.lineWidth=3,i.stroke()),i.beginPath(),i.arc(p+l/2,m+l/2,l*(.3+t.flash*.08),0,Math.PI*2),i.fillStyle=t.swatch,i.fill(),i.strokeStyle=Yo,i.lineWidth=1.5,i.stroke(),i.fillStyle=Yo,i.font=`700 ${a}px ${si}`,i.fillText(t.brush,p+l,m+l*.31),i.font=`500 ${a}px ${si}`,i.fillText(t.colour,p+l,m+l*.71),f&&(hs(i,p+h-f-10,m+l/2-12,f,24,12,"rgba(251, 243, 226, 0.14)",_l),i.fillStyle=Yo,i.font=`700 ${a}px ${si}`,i.textAlign="center",i.fillText(t.swap,p+h-f/2-10,m+l/2+1),i.textAlign="left")),t.gaze>0&&(i.beginPath(),i.arc(e.width/2,e.height/2,s?24:20,0,Math.PI*2),i.strokeStyle="rgba(38, 25, 15, 0.5)",i.lineWidth=5,i.stroke(),i.beginPath(),i.arc(e.width/2,e.height/2,s?24:20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.gaze)),i.strokeStyle=Mh,i.lineWidth=3,i.stroke()),t.prompt){const g=s?34:30;i.font=`700 ${a}px ${si}`;const d=t.prompt.key?i.measureText(t.prompt.key).width+14:-5;i.font=`500 ${a}px ${si}`;const v=d+i.measureText(t.prompt.text).width+26;let _=Math.max(r.left+o,Math.min(e.width/2-v/2,r.right-8-v)),M=Math.min(e.height/2+(s?44:30),r.bottom-g-10);y&&M+g>m-6&&_<p+h+8&&(p+h+12+v<r.right-8?_=p+h+12:M=m-g-8),M>r.top&&_+v<=r.right&&(hs(i,_,M,v,g,g/2,yh,_l),t.hold>0&&(i.save(),i.beginPath(),i.roundRect(_,M,v,g,g/2),i.clip(),i.fillStyle="rgba(244, 184, 96, 0.4)",i.fillRect(_,M,v*Math.min(1,t.hold),g),i.restore()),t.prompt.key&&(hs(i,_+5,M+5,d,g-10,(g-10)/2,Mh),i.fillStyle=mM,i.font=`700 ${a}px ${si}`,i.fillText(t.prompt.key,_+12,M+g/2+1)),i.fillStyle=Yo,i.font=`500 ${a}px ${si}`,i.fillText(t.prompt.text,_+d+13,M+g/2+1))}i.restore()}const Us=.27,qR=1.62,Nu=2.5;class $R{constructor(e,t,i){this.kit=e,this.camera=t,this.walls=i,this.position=new O,this.yaw=0,this.pitch=0,this.stepped=!1,this.velocity=new O,this.stride=0,this.settling=0,this.bob=0,this.hands=new It,this.dabbing=0,this.swap=1,this.sway={x:0,y:0},this.direction=new O,this.toward=new O,this.brushes=[0,1,2,3].map(r=>Om(e,r)),this.brushes.forEach((r,s)=>{r.group.visible=s===0,r.group.traverse(o=>{o.castShadow=!1}),this.hands.add(r.group)}),this.hands.scale.setScalar(.82),t.add(this.hands),t.rotation.order="YXZ"}place(e,t,i,r){this.position.set(e,0,t),this.velocity.set(0,0,0),this.yaw=i,this.pitch=r,this.settling=.35}hold(e){this.swap=0,this.brushes.forEach((t,i)=>{t.group.visible=i===e})}paint(e){for(const t of this.brushes)t.tip.color.copy(e)}dab(){this.dabbing=1}show(e){this.hands.visible=e}walk(e,t,i,r){const s=(i&&t.device!=="keyboard"?.6:1)*(1-r*.6);this.settling=Math.max(0,this.settling-e),this.settling<=0&&(this.yaw-=t.look.x*s,this.pitch=an(this.pitch+t.look.y*s,-1.35,1.35));const o=Math.sin(this.yaw),a=Math.cos(this.yaw),l=(a*t.move.x-o*t.move.y)*Nu,c=(-o*t.move.x-a*t.move.y)*Nu;this.velocity.x=kn(this.velocity.x,l,10,e),this.velocity.z=kn(this.velocity.z,c,10,e);const u=this.position.x,f=this.position.z;this.position.x+=this.velocity.x*e,this.position.z+=this.velocity.z*e;for(let m=0;m<2;m+=1)for(const y of this.walls)this.pushOut(y);const h=Math.hypot(this.position.x-u,this.position.z-f),p=this.stride;this.stride+=h*1.55,this.stepped=Math.floor(p)!==Math.floor(this.stride),this.bob=kn(this.bob,this.kit.reducedMotion||e<=0?0:Math.min(1,h/e/Nu),6,e),this.sway.x=kn(this.sway.x,an(t.look.x*1.2,-.06,.06),9,e),this.sway.y=kn(this.sway.y,an(t.look.y*1.2,-.06,.06),9,e)}pushOut(e){const t=this.position,i=an(t.x,e.x0,e.x1),r=an(t.z,e.z0,e.z1),s=t.x-i,o=t.z-r,a=Math.hypot(s,o);if(a>=Us)return;if(a>1e-4){t.x=i+s/a*Us,t.z=r+o/a*Us;return}const l=[t.x-e.x0,e.x1-t.x,t.z-e.z0,e.z1-t.z],c=l.indexOf(Math.min(...l));c===0?t.x=e.x0-Us:c===1?t.x=e.x1+Us:c===2?t.z=e.z0-Us:t.z=e.z1+Us}see(){this.camera.position.set(this.position.x,qR+Math.sin(this.stride*Math.PI*2)*.011*this.bob,this.position.z),this.camera.rotation.set(this.pitch,this.yaw,0)}animate(e,t,i){this.dabbing=Math.max(0,this.dabbing-e*4.2),this.swap=Math.min(1,this.swap+e*4.5);const r=Math.sin(this.dabbing*Math.PI),s=Math.min(1,this.camera.aspect/1.35),o=1-this.swap;this.hands.position.set(.23*s-.05*r-this.sway.x*.5,-.17+Math.sin(t*1.3)*.003-Math.abs(Math.sin(this.stride*Math.PI))*.012*this.bob-o*o*.25-i*.4+r*.055-this.sway.y*.4,-.46-r*.13),this.hands.rotation.set(-.95-r*.35,0,.42*s+.1+r*.12)}find(e,t){this.camera.getWorldDirection(this.direction);let i=null,r=1;for(const s of e){this.toward.copy(s.at).sub(this.camera.position);const o=this.toward.length();if(o>s.reach||o>t)continue;const a=this.direction.angleTo(this.toward)/(Math.atan(s.radius/o)+.02);a<r&&(r=a,i=s)}return i}}const KR=`
attribute float aSize;
attribute vec3 aColor;
uniform float uScale;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,ZR=`
varying vec3 vColor;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vColor * a * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class JR{constructor(e){this.capacity=e,this.motes=[],this.geometry=new zt,this.uniforms={uScale:{value:600}},this.position=new Vt(new Float32Array(e*3),3),this.color=new Vt(new Float32Array(e*3),3),this.size=new Vt(new Float32Array(e),1),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.color),this.geometry.setAttribute("aSize",this.size),this.points=new Cy(this.geometry,new wn({uniforms:this.uniforms,vertexShader:KR,fragmentShader:ZR,blending:rr,depthWrite:!1,transparent:!0})),this.points.frustumCulled=!1,this.points.renderOrder=6}emit(e,t,i,r,s,o,a,l,c,u,f=0){this.motes.length>=this.capacity||this.motes.push({x:e,y:t,z:i,vx:r,vy:s,vz:o,age:0,life:a,size:l,r:c.r*u,g:c.g*u,b:c.b*u,lift:f})}burst(e,t,i,r,s,o,a,l,c){for(let u=0;u<r;u+=1){const f=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*s;this.emit(e+Math.cos(f)*h*.4,t+Math.random()*s*.8,i+Math.sin(f)*h*.4,Math.cos(f)*h*.5,s*(.2+Math.random()*.5),Math.sin(f)*h*.5,a*(.5+Math.random()*.5),o*(.5+Math.random()),l,c)}}update(e,t,i){this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360));let r=0;for(const s of this.motes){if(s.age+=e,s.age>=s.life)continue;s.vy+=s.lift*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;const o=s.age/s.life,a=Math.min(1,o*6)*Math.min(1,(1-o)*2.5);this.position.setXYZ(r,s.x,s.y,s.z),this.color.setXYZ(r,s.r*a,s.g*a,s.b*a),this.size.setX(r,s.size),this.motes[r]=s,r+=1}this.motes.length=r,this.geometry.setDrawRange(0,r),this.position.needsUpdate=!0,this.color.needsUpdate=!0,this.size.needsUpdate=!0}}const ld=130,cd=34,Fs=11,ud=10,hd=8,Du=1.5,fd=-372;class ou{constructor(e,t,i){this.room=t,this.meshes=[],this.items=[],this.next=0,this.matrix=new Tt,this.spin=new Hi,this.at=new O,this.scale=new O;for(const r of i){const s=new no(r.geometry,r.material,t);s.count=0,s.frustumCulled=!1,s.setColorAt(0,new Pe(1,1,1)),e.add(s),this.meshes.push(s)}}add(e,t,i,r,s,o){const a=this.next%this.room;this.next+=1;const l={x:e,y:t,z:i,size:r,turn:s,age:0,at:a};return this.items[a]=l,this.meshes.forEach((c,u)=>{c.count=Math.min(this.room,this.next),c.setColorAt(a,o[Math.min(u,o.length-1)]),c.instanceColor&&(c.instanceColor.needsUpdate=!0)}),this.place(l,.001),l}clear(){this.items.length=0,this.next=0;for(const e of this.meshes)e.count=0}update(e){for(const t of this.items)t.age>=Du||(t.age=Math.min(Du,t.age+e),this.place(t,Math.max(.001,mh(t.age/Du))))}place(e,t){const i=e.size*t;this.spin.setFromAxisAngle(jt.DEFAULT_UP,e.turn),this.matrix.compose(this.at.set(e.x,e.y,e.z),this.spin,this.scale.set(i*(2-t),i,i*(2-t)));for(const r of this.meshes)r.setMatrixAt(e.at,this.matrix),r.instanceMatrix.needsUpdate=!0}}function gM(n,e){const t=n.attributes.position,i=new Float32Array(t.count*3);for(let r=0;r<t.count;r+=1)i.fill(e(t.getX(r),t.getY(r),t.getZ(r)),r*3,r*3+3);return n.setAttribute("color",new Vt(i,3)),n}function QR(){const n=[];for(let t=0;t<7;t+=1){const i=t/6,r=Ze(.235,.055,Math.pow(i,.85)),s=Ze(.24,.2,i),o=new Gr(r,s,14,2,!0),a=o.attributes.position;for(let l=0;l<a.count;l+=1){const c=.5-a.getY(l)/s,u=l%2===0?1.16:.78,f=Ze(1,u,c);a.setXYZ(l,a.getX(l)*f,a.getY(l)-c*c*(l%2===0?.035:0),a.getZ(l)*f)}for(let l=0;l<3;l+=1)a.setXYZ(l*15+14,a.getX(l*15),a.getY(l*15),a.getZ(l*15));o.rotateY(t*.7),o.translate(0,.19+i*.72,0),o.computeVertexNormals(),n.push(gM(o,(l,c,u)=>Ze(.4,1.2,hn(Math.hypot(l,u)/r))))}return Hn(n)}function jR(){const n=_n(6),e=[],t=19;for(let i=0;i<t;i+=1){const r=i*2.4,s=(i+.5)/t,o=Math.sin(Math.pow(s,.8)*Math.PI)*(.17+n()*.05),a=mr(nR(new Lm(.075+n()*.035,1).deleteAttribute("uv").deleteAttribute("normal")),.13,i);a.scale(1.15,.85,1.15),a.translate(Math.cos(r)*o,.36+s*.56,Math.sin(r)*o);const l=a.toNonIndexed(),c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f+=1)u[f*2]=(c.getX(f)+c.getZ(f))*3,u[f*2+1]=c.getY(f)*3;l.setAttribute("uv",new Vt(u,2)),e.push(gM(l,(f,h)=>Ze(.5,1.15,ot(.4,.95,h))))}return Hn(e)}function I1(n,e){const t=new mt(e*.45,e,n+.06,7,1);return t.translate(0,n/2-.03,0),t}function eP(){const n=new _a;n.moveTo(-.42,0),n.lineTo(.42,0),n.lineTo(.42,.52),n.lineTo(0,.98),n.lineTo(-.42,.52),n.closePath();const e=new nc(n,{depth:1.2,bevelEnabled:!1});return e.translate(0,0,-.6),e}function tP(){const n=[];for(const e of[-1,1]){const t=rt(.76,.05,1.42,"x",1.4);t.rotateZ(-e*.83),t.translate(e*.25,.755,0),n.push(t.toNonIndexed())}return n.push(rt(.16,.42,.16,"y",2).translate(.2,.98,-.25).toNonIndexed()),Hn(n)}function nP(){const n=[],e=(t,i,r,s,o,a)=>{const l=new Bn(t,i);l.rotateY(a),l.translate(r,s,o),n.push(l)};return e(.17,.17,.2,.32,.606,0),e(.13,.13,0,.66,.606,0),e(.2,.18,.426,.32,.2,Math.PI/2),e(.2,.18,.426,.32,-.25,Math.PI/2),e(.2,.18,-.426,.32,.2,-Math.PI/2),Hn(n)}class iP{constructor(e){this.group=new It,this.wind={value:0},this.flock=new O,this.billows=[],this.nextCloud=0,this.peaks=[],this.nextPeak=0,this.birdPoints=new Vt(new Float32Array(9*6*3),3),this.matrix=new Tt,this.clock=0;const t=Ft(e,31,36,256,[.5,.52,.46],[1,1,.92],1.4),i=tt(t,16777215,.92,2);i.vertexColors=!0,i.side=mn;const r=this.wind;i.onBeforeCompile=h=>{h.uniforms.uWind=r,h.vertexShader=`uniform float uWind;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float sway = sin(uWind * 1.3 + instanceMatrix[3][0] * 0.13 + instanceMatrix[3][2] * 0.09) + 0.4 * sin(uWind * 3.1 + instanceMatrix[3][0]);
  transformed.x += sway * 0.012 * position.y * position.y;`)};const s=tt(Ft(e,44,20,128,[.34,.24,.17],[.7,.55,.42]),16777215,.95);this.evergreens=new ou(this.group,ld,[{geometry:QR(),material:i},{geometry:I1(.5,.026),material:s}]),this.leaves=new ou(this.group,ld,[{geometry:jR(),material:i},{geometry:I1(.68,.032),material:s}]);const o=new Bn(1,1).rotateX(-Math.PI/2);this.patches=new ou(this.group,ld*2+ud,[{geometry:o,material:new Oi({map:ro(e,1.2),color:1054732,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40})}]);const a=tt(Ji(e,61,6,1.15),16777215,.85,2),l=tt(Ji(e,62,8,.62),12167066,.9,2);this.paneMaterial=new Zi({map:ro(e,.25),color:5587498,emissive:16757844,emissiveIntensity:.4,roughness:.3}),this.houses=new ou(this.group,ud,[{geometry:eP(),material:a},{geometry:tP(),material:l},{geometry:nP(),material:this.paneMaterial}]);const c=rM(e);this.cloudMaterial=new Oi({map:c,transparent:!0,opacity:.62,depthWrite:!1,fog:!1}),this.clouds=new no(new Bn(1,1),this.cloudMaterial,cd*Fs),this.clouds.frustumCulled=!1,this.clouds.count=0,this.clouds.renderOrder=2,this.group.add(this.clouds),this.smokeMaterial=new Oi({map:c,transparent:!0,opacity:.22,depthWrite:!1}),this.smoke=new no(new Bn(1,1),this.smokeMaterial,ud*8),this.smoke.frustumCulled=!1,this.smoke.count=0,this.smoke.renderOrder=3,this.group.add(this.smoke);const u=Ft(e,91,14,256,[.6,.6,.62],[1,1,1],1.2);for(let h=0;h<hd;h+=1){const p=tt(u,16777215,.95,6);p.vertexColors=!0,p.fog=!0;const m=new it(this.mountainShape(h*2.3+.4),p);m.visible=!1,this.group.add(m),this.peaks.push({mesh:m,age:0,height:1,used:!1})}const f=new zt;f.setAttribute("position",this.birdPoints),this.birds=new it(f,new Oi({color:2828848,side:mn})),this.birds.frustumCulled=!1,this.birds.visible=!1,this.group.add(this.birds)}mountainShape(e){const t=new Bn(2,1,72,26),i=t.attributes.position;for(let r=0;r<i.count;r+=1){const s=i.getX(r),o=i.getY(r)+.5,a=h0(an(s,-1,1),e),l=(Math.sin(s*19+o*5+e)*.5+Math.sin(s*41-o*9+e)*.3+Math.sin(s*9-o*13)*.4)*(1-o)*o*.34,c=Math.abs(s)*.35;i.setXYZ(r,s*dM,o*a,(1-o)*(.62-c)+l)}return t.computeVertexNormals(),t}paintPeak(e,t,i){const r=e.geometry,s=r.attributes.position,o=r.attributes.normal,a=new Float32Array(s.count*3),l=new Pe(.92,.94,1).lerp(t,.1),c=new Pe;for(let u=0;u<s.count;u+=1){const f=s.getY(u),h=s.getX(u),p=.47+Math.sin(h*13+i)*.08+Math.sin(h*31)*.05,m=ot(p-.05,p+.16,f+o.getY(u)*.22-Math.abs(o.getX(u))*.12);c.copy(t).multiplyScalar(1.3).lerp(l,m),a[u*3]=c.r,a[u*3+1]=c.g,a[u*3+2]=c.b}r.setAttribute("color",new Vt(a,3))}locate(e,t,i,r,s){const o=r.clone();if(e==="cloud"){const f=i<ma(t)-.01?$h(t,i):null;if(f){const v=an(f.distance*.035,1.6,7),_=f.y+v*.4,M=Xo(f.x,_,f.z);return{kind:e,u:M.u,v:M.v,tall:v*1.5*M.scale,x:f.x,y:_,z:f.z,size:v,color:o,seed:s}}const h=u0(t,i),p=300/-h.z,m=22+s%7*1.6,y=Bt.x+h.x*p,g=Bt.y+h.y*p,d=Bt.z+h.z*p;return{kind:e,u:t,v:i,tall:m*Xo(y,g,d).scale,x:y,y:g,z:d,size:m,color:o,seed:s}}if(e==="mountain"){const f=ma(t)-.035,h=Math.max(i,f+.12),p=u0(t,f),m=(Bt.z-fd)/-p.z,y=Bt.x+p.x*m,g=Bt.y+p.y*m,d=Xo(y,g,fd),v=h-f;return{kind:e,u:t,v:f,tall:v,x:y,y:g,z:fd,size:v/d.scale,color:o,seed:this.nextPeak%hd*2.3+.4}}const a=NR(t,i,e==="tree"?19:30),l=hn(a.distance/160),c=e==="tree"?Ze(4.6,10.5,Math.pow(l,.7))*(.82+s*7919%100/270):Ze(4.6,7.5,l),u=Xo(a.x,a.y,a.z);return{kind:e,u:u.u,v:u.v,tall:c*u.scale,x:a.x,y:a.y,z:a.z,size:c,color:o,seed:s}}add(e){if(e.kind==="tree"){const t=gh(e.color)?this.leaves:this.evergreens,i=gh(e.color)?new Pe(1.5,1.45,1.4):new Pe(1,1,1);t.add(e.x,e.y-.1,e.z,e.size,e.seed,[e.color.clone().multiplyScalar(1.35),i]),this.patches.add(e.x,e.y+.12,e.z,e.size*.62,0,[new Pe(1,1,1)])}else if(e.kind==="cabin"){const t=Math.atan2(Bt.x-e.x,Bt.z-e.z)-.6;this.houses.add(e.x,e.y-.25,e.z,e.size,t,[e.color.clone().multiplyScalar(1.5),new Pe(1,1,1)]),this.patches.add(e.x,e.y+.14,e.z,e.size*2.1,0,[new Pe(1,1,1)])}else if(e.kind==="cloud")this.addCloud(e);else{const t=this.peaks[this.nextPeak%hd];this.nextPeak+=1,t.used=!0,t.age=0,t.height=e.size,t.mesh.position.set(e.x,e.y,e.z+this.nextPeak%4*3),t.mesh.visible=!0,this.paintPeak(t.mesh,e.color,e.seed)}}addCloud(e){const t=this.nextCloud%cd;this.nextCloud+=1;const i=e.z>-292;this.billows[t]={x:e.x,y:e.y,z:e.z,w:e.size*(i?3.2:1.9),h:e.size,phase:e.seed%6.28,age:0,mist:i};const r=_n(e.seed),s=new Pe;for(let o=0;o<Fs;o+=1){const a=.78+o/Fs*.5+r()*.1;s.copy(e.color).multiplyScalar(a),this.clouds.setColorAt(t*Fs+o,s)}this.clouds.instanceColor&&(this.clouds.instanceColor.needsUpdate=!0),this.clouds.count=Math.min(cd,this.nextCloud)*Fs}get trees(){return[...this.evergreens.items,...this.leaves.items]}get treeCount(){return this.evergreens.items.length+this.leaves.items.length}clear(){for(const e of[this.evergreens,this.leaves,this.houses,this.patches])e.clear();this.billows.length=0,this.nextCloud=0,this.clouds.count=0,this.smoke.count=0,this.nextPeak=0;for(const e of this.peaks)e.used=!1,e.mesh.visible=!1;this.birds.visible=!1}update(e,t){this.clock+=e,this.wind.value+=e*t.wind;for(const i of[this.evergreens,this.leaves,this.houses,this.patches])i.update(e);for(const i of this.peaks){if(!i.used||i.age>=2.6)continue;i.age=Math.min(2.6,i.age+e);const r=1-Math.pow(1-i.age/2.6,3);i.mesh.scale.set(i.height*Ze(.7,1,r),Math.max(.01,i.height*r),i.height*.62)}this.cloudMaterial.color.copy(t.cloud),this.smokeMaterial.color.copy(t.cloud).multiplyScalar(.9),this.paneMaterial.emissiveIntensity=.35+t.evening*2.6,this.driftClouds(e),this.driftSmoke(),this.fly()}driftClouds(e){this.billows.length&&(this.billows.forEach((t,i)=>{t.age+=e;const r=1-Math.pow(1-hn(t.age/2.2),3),s=Math.sin(this.clock*.045+t.phase)*(t.mist?2:5),o=_n(Math.floor(t.phase*1e3)+7);for(let a=0;a<Fs;a+=1){const l=o()*2-1,c=t.mist?o()*.25:o()*(1-l*l)*.62,u=t.h*(.55+o()*.5)*(1+Math.sin(this.clock*.3+a+t.phase)*.04),f=t.mist?a<5?3.4:0:1.45;this.matrix.makeScale(u*f*r+.001,u*r+.001,1),this.matrix.setPosition(t.x+s+l*t.w*.5*r,t.y-t.h*.18+c*t.h,t.z+a*.12),this.clouds.setMatrixAt(i*Fs+a,this.matrix)}}),this.clouds.instanceMatrix.needsUpdate=!0)}driftSmoke(){let e=0;for(const t of this.houses.items){const i=Math.cos(t.turn),r=Math.sin(t.turn),s=t.x+(.2*i-.25*r)*t.size,o=t.z+(-.2*r-.25*i)*t.size;for(let a=0;a<8;a+=1){const l=(this.clock*.09+a/8+t.at*.13)%1,c=t.size*(.12+l*.75)*Math.min(1,(1-l)*3)*(t.age>=Du?1:.001);this.matrix.makeScale(c,c,1),this.matrix.setPosition(s+l*l*t.size*1.1+Math.sin(l*9+t.at)*t.size*.06,t.y+t.size*(1.2+l*1.7),o),this.smoke.setMatrixAt(e,this.matrix),e+=1}}this.smoke.count=e,e&&(this.smoke.instanceMatrix.needsUpdate=!0)}fly(){this.birds.visible=this.treeCount>=6;const e=this.clock*.09+.48;if(this.flock.set(-8+Math.cos(e)*45*1.3,fi(-8,-105)+26+Math.sin(e*3)*3,-105+Math.sin(e)*45),!!this.birds.visible){for(let t=0;t<9;t+=1){const i=this.clock*.09+t*.12,r=40+t%3*5,s=-8+Math.cos(i)*r*1.3+Math.sin(t*5)*5,o=-105+Math.sin(i)*r,a=fi(-8,-105)+24+Math.sin(i*3+t)*3+t%4*1.6,l=-Math.sin(i)*1.3,c=Math.cos(i),u=Math.sin(this.clock*7+t*1.9)*.55*(Math.sin(this.clock*.7+t)>-.3?1:.15)+.15;for(let f=0;f<2;f+=1){const h=f?1:-1,p=t*6+f*3;this.birdPoints.setXYZ(p,s+l*.5,a,o+c*.5),this.birdPoints.setXYZ(p+1,s-l*.35,a,o-c*.35),this.birdPoints.setXYZ(p+2,s+c*h*1.25,a+u,o-l*h*1.25)}}this.birdPoints.needsUpdate=!0}}}const rP=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,sP=`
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
}`,au=[{t:0,top:6262724,low:15782834,sun:16767400,power:2.5,fill:.95},{t:.14,top:4161478,low:13886186,sun:16773334,power:3.1,fill:1.15},{t:.52,top:3832e3,low:13623530,sun:16774111,power:3.3,fill:1.2},{t:.74,top:4487348,low:15784112,sun:16766357,power:3.1,fill:1.05},{t:.88,top:4874912,low:16230504,sun:16754262,power:2.7,fill:.95},{t:.97,top:3948408,low:15758926,sun:16742972,power:1.9,fill:.9},{t:1,top:3093096,low:14245978,sun:16738874,power:1.1,fill:.78}];function oP(n,e,t){const i=_n(5),r=150,s=170,o=new Bn(1,1,r,s),a=o.attributes.position,l=o.attributes.uv,c=new Float32Array(a.count*3),u=new Pe(9412686),f=new Pe(11773797),h=new Pe(6586431),p=new Pe(11048044),m=new Pe;for(let re=0;re<=s;re+=1)for(let ae=0;ae<=r;ae+=1){const fe=re*(r+1)+ae,ue=ae/r*2-1,he=(ue*.35+ue*ue*ue*.65)*330,Ge=1-re/s,Ce=40-(Ge*.42+Ge*Ge*.58)*460,Ve=fi(he,Ce);a.setXYZ(fe,he,Ve,Ce),l.setXY(fe,he*.061+Math.sin(Ce*.05)*.3,Ce*.061+Math.sin(he*.043)*.3);const Qe=Math.sin(he*.052+Math.sin(Ce*.031)*2)*Math.cos(Ce*.047-he*.02)*.5+.5;m.copy(u).lerp(f,Qe*.55).lerp(h,ot(.45,.95,Math.sin(he*.021-Ce*.017)*.5+.5)*.75),m.lerp(p,1-ot(.98,1.16,qh(he,Ce))),c.set([m.r,m.g,m.b],fe*3)}o.setAttribute("color",new Vt(c,3)),o.computeVertexNormals();const y=Ft(n,17,24,512,[.72,.76,.64],[1,1,.9],.9),g=tt(y,16777215,.98,.25);g.vertexColors=!0;const d=new it(o,g);d.receiveShadow=!0,e.add(d);const v=new zt,_=[],M=[],w=[];for(let re=0;re<6;re+=1){const ae=re*1.05,fe=.1+re%3*.07,ue=Math.cos(ae)*.09,he=Math.sin(ae)*.09,Ge=.34+re%4*.09,Ce=[ue-Math.sin(ae)*.028,0,he+Math.cos(ae)*.028],Ve=[ue+Math.sin(ae)*.028,0,he-Math.cos(ae)*.028],Qe=[ue+Math.cos(ae)*fe,Ge,he+Math.sin(ae)*fe];_.push(...Ce,...Ve,...Qe,...Ve,...Ce,...Qe);for(let nt=0;nt<2;nt+=1)M.push(.55,.55,.55,.55,.55,.55,1.2,1.2,1.05),w.push(0,0,1,0,.5,1)}v.setAttribute("position",new ut(_,3)),v.setAttribute("color",new ut(M,3)),v.setAttribute("uv",new ut(w,2)),v.setAttribute("normal",new ut(Array.from({length:_.length},(re,ae)=>ae%3===1?1:0),3));const E=tt(y,16777215,.95);E.vertexColors=!0,E.onBeforeCompile=re=>{re.uniforms.uWind=t,re.vertexShader=`uniform float uWind;
${re.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.x += sin(uWind * 1.6 + instanceMatrix[3][0] * 0.4 + instanceMatrix[3][2] * 0.3) * 0.2 * position.y;`)};const x=n.quality==="low"?2400:8500,S=new no(v,E,x),R=new Tt,C=new Hi,U=new O,L=new O;for(let re=0;re<x;re+=1){const ae=-4.4-Math.pow(i(),1.4)*62;let fe=(i()*2-1)*(8-ae*.62);ae>-7.2&&fe>1.7&&fe<7.4&&(fe-=7),C.setFromAxisAngle(jt.DEFAULT_UP,i()*6.3);const ue=.34+i()*.5+Math.min(.7,-ae*.012);R.compose(U.set(fe,fi(fe,ae)-.03,ae),C,L.set(ue,ue*(.7+i()*.6),ue)),S.setMatrixAt(re,R);const he=i();m.copy(u).lerp(he>.5?f:h,i()).multiplyScalar(1.05),he<.05&&m.setHex(he<.025?15262452:15780170),S.setColorAt(re,m)}S.receiveShadow=!0,e.add(S);const D=Ft(n,23,10,256,[.8,.86,.9],[1,1,1],.8),b=new Zi({color:5209235,roughness:.12,metalness:.35,bumpMap:D.bump,bumpScale:1.4,map:D.map,envMapIntensity:2.6});D.bump.repeat.set(9,14),D.map.repeat.set(9,14);const P=new it(new tc(1,72).rotateX(-Math.PI/2),b);P.scale.set(nn.rx*1.35,1,nn.rz*1.35),P.position.set(nn.x,nn.y,nn.z),P.receiveShadow=!0,e.add(P);const z={uTop:{value:new Pe},uLow:{value:new Pe},uGlow:{value:new Pe},uSun:{value:new O(0,1,0)},uGloom:{value:0},uStars:{value:0},uTime:{value:0}},k=new it(new dt(760,40,24),new wn({uniforms:z,vertexShader:rP,fragmentShader:sP,side:Gn,depthWrite:!1}));k.renderOrder=-2,e.add(k);const G=new Tm(16777215,.0016);e.fog=G;const F=new r0(16777215,3);F.castShadow=!0;const W=n.quality==="high"?2048:1024;F.shadow.mapSize.set(W,W),F.shadow.camera.left=-9,F.shadow.camera.right=9,F.shadow.camera.top=9,F.shadow.camera.bottom=-9,F.shadow.camera.near=1,F.shadow.camera.far=60,F.shadow.bias=-6e-4,F.shadow.normalBias=.03,F.shadow.radius=3,F.target.position.set(0,1,-1),e.add(F,F.target);const q=new Wy(16777215,10850156,1);e.add(q);const le=new Gl(new ua({map:ro(n,2.4),blending:rr,depthWrite:!1,fog:!1,transparent:!0}));le.scale.setScalar(190),e.add(le);const De=new Am,J=new dt(20,24,12),ve=new Vt(new Float32Array(J.attributes.position.count*3),3);J.setAttribute("color",ve),De.add(new it(J,new Oi({side:Gn,vertexColors:!0})));const Te=new it(new dt(2.2,12,8),new Oi);De.add(Te);const be=new Kl(n.renderer);let ye=null,Ue=-1;const at=()=>{const re=J.attributes.position;for(let fe=0;fe<re.count;fe+=1){const ue=re.getY(fe)/20;ue<0?m.setHex(5525551).lerp(z.uLow.value,hn(1+ue*3)*.5):m.copy(z.uLow.value).lerp(z.uTop.value,ot(0,.6,ue)),ve.setXYZ(fe,m.r,m.g,m.b)}ve.needsUpdate=!0,Te.position.copy(z.uSun.value).multiplyScalar(16),Te.material.color.copy(z.uGlow.value).multiplyScalar(6);const ae=be.fromScene(De,.03);e.environment=ae.texture,ye==null||ye.dispose(),ye=ae};e.environmentIntensity=.42;const Be=new Pe,et=new Pe,ze={sunDirection:z.uSun.value,evening:0,cloud:new Pe(1,1,1),lamps:0,low:z.uLow.value,update(re,ae,fe){let ue=0;for(;ue<au.length-2&&ae>au[ue+1].t;)ue+=1;const he=au[ue],Ge=au[ue+1],Ce=hn((ae-he.t)/(Ge.t-he.t));z.uTop.value.copy(Be.setHex(he.top)).lerp(et.setHex(Ge.top),Ce),z.uLow.value.copy(Be.setHex(he.low)).lerp(et.setHex(Ge.low),Ce);const{gloom:Ve}=fe;z.uTop.value.lerp(Be.setHex(7307150),Ve*.75),z.uLow.value.lerp(Be.setHex(10990520),Ve*.75),z.uGloom.value=Ve,z.uStars.value=ot(.9,1,ae),z.uTime.value+=re,F.color.copy(Be.setHex(he.sun)).lerp(et.setHex(Ge.sun),Ce),z.uGlow.value.copy(F.color),F.intensity=Ze(he.power,Ge.power,Ce)*(1-Ve*.8),q.intensity=Ze(he.fill,Ge.fill,Ce)*(1-Ve*.12),G.density=Ze(.0016,.0034,Math.max(fe.mist*.85,Ve*.6)),q.color.copy(z.uLow.value).lerp(z.uTop.value,.35).lerp(Be.setRGB(1,1,1),.35),G.color.copy(z.uLow.value).lerp(z.uTop.value,.12);const Qe=ae<.42?Ze(24,50,ot(0,.42,ae)):Ze(50,2.6,ot(.42,1.02,ae)),nt=Ze(-88,-11,ot(.25,1,ae))*(Math.PI/180),Y=Qe*(Math.PI/180);z.uSun.value.set(Math.sin(nt)*Math.cos(Y),Math.sin(Y),-Math.cos(nt)*Math.cos(Y)),F.position.copy(F.target.position).addScaledVector(z.uSun.value,30),le.position.copy(z.uSun.value).multiplyScalar(700),le.material.color.copy(F.color).multiplyScalar(Ze(.1,.5,ot(.7,.95,ae))*(1-Ve)),ze.evening=ot(.76,.96,ae),ze.lamps=Math.max(ze.evening,Ve*.5),ze.cloud.copy(F.color).lerp(Be.setRGB(1,1,1),.45*(1-ze.evening)).multiplyScalar(Ze(1.02,.8,ze.evening)*(1-Ve*.36)),D.bump.offset.x+=re*(.012+fe.rain*.05),D.bump.offset.y+=re*.02,Math.abs(ae-Ue)>.03&&(Ue=ae,at())}};return ze.update(0,0,{mist:1,gloom:0,rain:0}),ze}const aP={deer:n=>n.trees>=3,birds:n=>n.trees>=6,swans:n=>n.clouds>=3,eagle:n=>n.mountains>=1,boat:n=>n.cabins>=1,butterflies:n=>n.blooms>=1},lP=1.05;function cP(n){const r=[_t(new dn(.17,.5,6,14).rotateX(Math.PI/2).scale(.9,1.1,1),10512958,0,.84,0),_t(new dt(.16,12,10).scale(.9,1.15,1),10512958,0,.88,-.26),_t(new dt(.07,10,8).scale(1,1.4,.6),15127736,0,.92,-.42),_t(new dn(.12,.4,4,10).rotateX(Math.PI/2),15127736,0,.74,.02)];for(const o of[-.09,.09])for(const a of[-.29,.27])r.push(_t(new mt(.045,.022,.78,8),o<0?10512958:9329718,o,.4,a),_t(new mt(.026,.03,.06,8),6176040,o,.03,a));const s=[_t(new dn(.075,.4,5,12).rotateX(.6),10512958,0,.18,.13),_t(new dn(.058,.13,5,12).rotateX(1.35),10512958,0,.42,.34),_t(new dt(.036,8,6),6176040,0,.4,.46)];for(const o of[-1,1])s.push(_t(new dt(.05,8,6).scale(.4,1.5,.7).rotateZ(-o*1),10512958,o*.095,.5,.24)),n&&(s.push(_t(new mt(.008,.016,.34,6).rotateZ(-o*.45).rotateX(-.25),13482131,o*.11,.64,.2)),s.push(_t(new mt(.006,.011,.2,6).rotateZ(-o*.2).rotateX(.6),13482131,o*.13,.72,.26)),s.push(_t(new mt(.005,.01,.2,6).rotateZ(o*.35),13482131,o*.15,.86,.16)));return{body:Hn(r),neck:Hn(s)}}function uP(){const e=new Iy([new O(0,.2,.42),new O(0,.42,.62),new O(0,.72,.5),new O(0,.92,.56),new O(0,.92,.72)]),t=[_t(new dt(.3,18,12).scale(.85,.72,1.75),16316144,0,.16,0),_t(new Nm(e,18,.055,9),16316144),_t(new dt(.075,10,8).scale(.85,.9,1.2),16316144,0,.93,.73),_t(new Gr(.035,.15,8).rotateX(Math.PI/2+.25),14710826,0,.9,.86),_t(new Gr(.15,.4,10).rotateX(-2),16316144,0,.3,-.52)];for(const i of[-1,1])t.push(_t(new dt(.2,12,8).scale(.4,.8,2.1).rotateX(-.16),15330286,i*.2,.3,-.08));return Hn(t)}function hP(n){const e=[[0,.34],[.7,.44],[1.5,.3],[2.1,.22],[2.25,.02],[2.05,-.02],[2.12,-.16],[1.85,-.14],[1.85,-.3],[1.5,-.26],[.8,-.42],[0,-.34]],t=new _a(e.map(([i,r])=>new de(i*n,r)));return new nc(t,{depth:.03,bevelEnabled:!1}).rotateX(Math.PI/2)}function fP(n,e){const t=fi(n,e)+1.3;for(let i=1;i<24;i+=1){const r=i/24,s=Ze(-2.6,e,r);if(s<-5&&e-s<-2&&Ze(1.62,t,r)<fi(n*r,s)+.6)return!1}return!0}class dP{constructor(e,t){this.kit=e,this.group=new It,this.deer=[],this.swans=[],this.boat=new It,this.oars=[],this.eagle=new It,this.wings=[],this.flutter=[],this.home=new O(5,0,-40),this.came=new O,this.toward=new O,this.flower=new O(-.35,.95,-3.98),this.gaze=0,this.clock=0,this.pinned=[];const i=(g,d,v,_,M,w,E)=>({id:g,name:d,brings:v,comes:_,met:M,at:new O,radius:w,tall:E,here:!1,seen:!1,age:0});this.all=[i("deer","the deer","Deer come for three trees","There are deer by your trees. Come to the window and look a while.","They stood still for you. I have put them in the picture.",2.4,2.6),i("birds","the birds","Birds come for a wood of six trees","Hear that? The birds have found your trees.","A few little flicks of the brush, and there they fly.",9,5),i("swans","the swans","Swans come for three clouds","Swans, down on the lake. They followed your clouds in.","Now that lake has somebody to carry.",4.5,2.4),i("eagle","the eagle","An eagle comes for a mountain","Look up. That mountain of yours has an eagle already.","She has the best view of any of us.",4,4.6),i("boat","the neighbour in the boat","A neighbour comes for a cabin","Your cabin has a neighbour. They are out in the boat.","I gave them a wave from you.",4,3.4),i("butterflies","the butterflies","Butterflies come for an open flower","Butterflies on your flowers. Go gently.","Light as anything. They are in the picture now.",.3,0)],t.add(this.group);const r=new Oi({map:ro(e,1.1),color:1054732,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40}),s=(g,d,v,_)=>{const M=new it(new Bn(d,v).rotateX(-Math.PI/2),r);M.position.y=_,g.add(M)},o=tt(Ft(e,150,30,128,[.72,.7,.66],[1,1,1],1.2),16777215,.9,1.5);o.vertexColors=!0;const a=(g,d,v=0,_=0,M=0)=>{const w=new it(g,o);return w.position.set(v,_,M),d.add(w),w};[{antlers:!0,size:1.85,dx:0,dz:0},{antlers:!1,size:1.55,dx:-3.1,dz:1.2},{antlers:!1,size:1.05,dx:-1.6,dz:2.6}].forEach((g,d)=>{const{body:v,neck:_}=cP(g.antlers),M=new It;a(v,M);const w=a(_,M,0,.96,.26);s(M,1.1,1.8,.05),M.scale.setScalar(g.size),this.group.add(M),this.deer.push({group:M,neck:w,phase:d*2.1,dx:g.dx,dz:g.dz})});const l=uP();for(let g=0;g<3;g+=1){const d=new It;a(l,d),s(d,1.3,2.2,.04),d.scale.setScalar([2.3,2,1.7][g]),this.group.add(d),this.swans.push(d)}const c=new dt(1,22,10,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(.55,.42,1.5),u=tt(Ji(e,151,5,1.05),16777215,.75,1.5);u.vertexColors=!0,u.side=mn,this.boat.add(new it(Hn([_t(c,11030586,0,.36,0),_t(new ql(1,.045,6,40).rotateX(Math.PI/2).scale(.55,1,1.5),15127204,0,.37,0),_t(new nr(.95,.05,.28),14071428,0,.27,-.1),_t(new nr(.72,.05,.24),14071428,0,.27,.85)]),u)),a(Hn([_t(new dn(.17,.34,6,12),13059119,0,.66,-.12),_t(new dt(.125,14,12),14723716,0,1.08,-.1),_t(new mt(.24,.24,.025,18),14729328,0,1.17,-.1),_t(new mt(.11,.13,.11,14),14729328,0,1.23,-.1),_t(new dn(.07,.3,4,8).rotateX(Math.PI/2),4150128,-.1,.38,.12),_t(new dn(.07,.3,4,8).rotateX(Math.PI/2),4150128,.1,.38,.12)]),this.boat);for(const g of[-1,1]){const d=new it(Hn([_t(new mt(.02,.02,1.5,8).rotateZ(Math.PI/2),15522222,g*.75,0,0),_t(new nr(.34,.02,.13),15522222,g*1.6,0,0)]),u);d.position.set(g*.18,.62,.12),this.boat.add(d),this.oars.push(d)}s(this.boat,1.9,3.8,.05),this.boat.scale.setScalar(1.75),this.group.add(this.boat);const f=tt(Ft(e,152,26,128,[.55,.5,.46],[1,.95,.9],1.4),8016440,.85,1.5);for(const g of[-1,1]){const d=new it(hP(g),f);this.eagle.add(d),this.wings.push(d)}a(Hn([_t(new dn(.17,.75,6,12).rotateX(Math.PI/2),6176556),_t(new dt(.15,12,10),16052196,0,.03,.58),_t(new Gr(.06,.18,8).rotateX(Math.PI/2+.3),15249456,0,0,.76),_t(new Gr(.3,.55,10).scale(1,1,.18).rotateX(Math.PI/2),16052196,0,0,-.68)]),this.eagle),this.eagle.scale.setScalar(2.1),this.group.add(this.eagle),[15765806,16048762,8166880].forEach(g=>{const d=new It,v=tt(Ft(e,153,8,64,[.7,.7,.7],[1,1,1]),g,.7,.5);v.side=mn;const _=[-1,1].map(M=>{const w=new _a([[0,.02],[.03,.045],[.052,.036],[.044,.004],[.036,-.026],[.014,-.034],[0,-.012]].map(([x,S])=>new de(x*M,S))),E=new it(new Im(w).rotateX(-Math.PI/2),v);return d.add(E),E});d.scale.setScalar(.85),this.group.add(d),this.flutter.push({group:d,wings:_})}),this.glint=new Gl(new ua({map:ro(e,2.6),color:16768918,transparent:!0,opacity:0,blending:rr,depthWrite:!1,fog:!1})),this.glint.renderOrder=7,this.group.add(this.glint),this.page=e.canvas2d(384,528),this.pageTexture=Vr(this.page,!0,!1);const h=Ft(e,154,40,128,[.8,.8,.8],[1,1,1]),p=new it(new Bn(.56,.77),new Zi({map:this.pageTexture,bumpMap:h.bump,bumpScale:.6,roughness:.92}));p.position.set(2.34,1.62,-3.395),p.receiveShadow=!0,t.add(p);const m=tt(Ji(e,155,0,1),12159580,.6,1.5),y=new Ws;for(const g of[-1,1])y.add(m,rt(.62,.035,.03,"x",1.5),2.34,1.62+g*.39,-3.39).add(m,rt(.035,.75,.03,"y",1.5),2.34+g*.29,1.62,-3.39);y.add(m,rt(.6,.78,.02,"y",1),2.34,1.62,-3.42),y.into(t),this.clear()}clear(){for(const e of this.all)e.here=!1,e.seen=!1,e.age=0;this.gaze=0,this.pinned=[],this.drawBoard(),this.show()}get met(){return this.all.filter(e=>e.seen).length}get waiting(){return this.all.find(e=>e.here&&!e.seen&&e.age>3)??null}invite(e,t,i){if(i&&this.flower.copy(i),this.all.some(s=>s.here&&s.age<6))return null;const r=this.all.find(s=>!s.here&&aP[s.id](e));return r?(r.here=!0,r.age=0,r.id==="deer"&&this.findHome(t),r):null}findHome(e){let t=1/0;this.home.set(4,0,-23);for(const i of e){const r=Math.hypot(i.x,i.z+3);for(let s=18;s<=25;s+=1){const o=i.x/r*s+2.2,a=-3+(i.z+3)/r*s;if(!fP(o,a)||e.some(c=>Math.hypot(c.x-o+1.2,c.z-a-1)<3.4))continue;const l=Math.abs(s-21)+Math.min(20,Math.abs(r-s))*.15+Math.abs(o)*.6;l<t&&(t=l,this.home.set(o,0,a))}}this.came.set(this.home.x+8,0,this.home.z-7)}everyone(e){this.findHome(e);for(const t of this.all)t.here=!0,t.seen=!0,t.age=60}show(){const e=t=>this.all.some(i=>i.id===t&&i.here);for(const t of this.deer)t.group.visible=e("deer");for(const t of this.swans)t.visible=e("swans");this.boat.visible=e("boat"),this.eagle.visible=e("eagle");for(const t of this.flutter)t.group.visible=e("butterflies")}look(e,t,i,r,s){let o=null,a=1;if(s)for(const c of this.all){if(!c.here||c.age<1)continue;this.toward.copy(c.at).sub(t);const u=this.toward.length();if(!this.inSight(t,c.at))continue;const f=i.angleTo(this.toward)/(Math.atan(c.radius/u)+Ze(.045,.03,r));f<a&&(a=f,o=c)}if(!o)return this.gaze=Math.max(0,this.gaze-e*1.5),null;if(o.seen)return this.gaze=0,{who:o,k:0};this.gaze=Math.min(1,this.gaze+e/lP);const l=this.gaze;return l>=1&&(this.gaze=0),{who:o,k:l}}inSight(e,t){if(e.z<-3.62)return!0;const i=(-3.62-e.z)/Math.min(-.01,t.z-e.z),r=e.x+(t.x-e.x)*i,s=e.y+(t.y-e.y)*i;return[sM,oM].some(o=>r>o.x0&&r<o.x1&&s>o.y0&&s<o.y1)}pin(e){e.seen=!0,this.pinned.push({id:e.id,age:0}),this.drawBoard()}drawBoard(){const e=pn(this.page),t=_n(31);e.fillStyle="#b98d5e",e.fillRect(0,0,this.page.width,this.page.height);for(let i=0;i<2600;i+=1)e.fillStyle=t()>.5?"rgba(92,58,30,.28)":"rgba(236,200,148,.26)",e.fillRect(t()*384,t()*528,1+t()*3,1+t()*3);_h.forEach((i,r)=>{const s=100+r%2*184,o=94+Math.floor(r/2)*170,a=this.pinned.some(l=>l.id===i);e.save(),e.translate(s,o),e.rotate((t()-.5)*.14),a?(e.fillStyle="rgba(40,24,12,.35)",e.fillRect(-76,-66,160,142),e.fillStyle="#f6eedb",e.fillRect(-80,-72,160,142),uM(e,i,i==="deer"?12:0,i==="deer"?50:i==="boat"||i==="swans"?36:8,i==="deer"?84:i==="swans"?76:66,"pencil"),e.fillStyle="#b3213c",e.beginPath(),e.arc(0,-62,7,0,Math.PI*2),e.fill()):(e.strokeStyle="rgba(74,44,22,.55)",e.lineWidth=2.5,e.setLineDash([9,8]),e.strokeRect(-78,-70,156,138)),e.restore()}),this.pageTexture.needsUpdate=!0}update(e,t,i){this.clock+=e;const r=this.clock;this.show();let s=null;for(const a of this.all){if(!a.here)continue;a.age+=e,a.seen||(s??(s=a));const l=a.age;if(a.id==="deer"){const c=ot(0,9,l);for(const h of this.deer){const p=ot(h.phase*.5,9+h.phase*.5,l),m=Ze(this.came.x,this.home.x,p)+h.dx,y=Ze(this.came.z,this.home.z,p)+h.dz,g=p>.01&&p<.98;h.group.position.set(m,fi(m,y)+(g&&!this.kit.reducedMotion?Math.abs(Math.sin(l*5+h.phase))*.06:0),y),h.group.rotation.y=g?Math.atan2(this.home.x-this.came.x,this.home.z-this.came.z):kn(h.group.rotation.y,1+Math.sin(h.phase*2)*.9+Math.sin(r*.06+h.phase)*.4,1,e);const d=g?0:ot(-.1,.5,Math.sin(r*.32+h.phase));h.neck.rotation.x=kn(h.neck.rotation.x,d*1.75+Math.sin(r*5+h.phase)*.03*d,2.4,e),h.neck.rotation.y=Math.sin(r*.5+h.phase)*.5*(1-d)}const u=Ze(this.came.x,this.home.x,c)-1.2,f=Ze(this.came.z,this.home.z,c)+1;a.at.set(u,fi(u,f)+1.6,f)}else if(a.id==="swans"){const c=Math.pow(1-hn(l/7),2);this.swans.forEach((u,f)=>{const h=r*.028-f*.42+1.4;u.position.set(nn.x+6+Math.cos(h)*13+f*.7,nn.y+.02+c*17,nn.z+5+Math.sin(h)*8-c*30),u.rotation.set(-c*.3,Math.atan2(-Math.sin(h)*13,Math.cos(h)*8),0)}),a.at.copy(this.swans[1].position).setY(this.swans[1].position.y+.8)}else if(a.id==="boat"){const c=2.6-r*.022;this.boat.position.set(nn.x+Math.cos(c)*24,nn.y+.02+Math.sin(r*1.1)*.04,nn.z+Math.sin(c)*12.5),this.boat.rotation.y=Math.atan2(Math.sin(c)*24,-Math.cos(c)*12.5),this.boat.scale.setScalar(1.75*ot(0,1.6,l)),this.oars.forEach((u,f)=>{const h=f?1:-1,p=r*1.7;u.rotation.set(0,h*Math.cos(p)*.45,h*(-.36+Math.sin(p)*.13))}),a.at.copy(this.boat.position).setY(this.boat.position.y+1.2)}else if(a.id==="eagle"){const c=r*.13,u=Math.pow(1-hn(l/6),2)*60;this.eagle.position.set(6+Math.cos(c)*30,12+Math.sin(r*.21)*3+u*.4,-112+Math.sin(c)*22-u),this.eagle.rotation.set(.3,Math.atan2(-Math.sin(c)*30,Math.cos(c)*22),.42,"YXZ");const f=Math.max(0,Math.sin(r*.45))*Math.sin(r*5.5)*.35+.1;this.wings[0].rotation.z=-f,this.wings[1].rotation.z=f,a.at.copy(this.eagle.position)}else a.id==="birds"?a.at.copy(i):(this.flutter.forEach((c,u)=>{const f=r*(.7+u*.13)+u*2.1;c.group.position.set(this.flower.x+Math.cos(f)*(.13+u*.05)+Math.sin(f*2.3)*.04,this.flower.y+.2+Math.sin(f*1.9+u)*.09,this.flower.z+Math.sin(f)*.12),c.group.rotation.set(.35,-f,0);const h=.35+Math.sin(r*17+u*2)*.75;c.wings[0].rotation.z=-h,c.wings[1].rotation.z=h}),a.at.copy(this.flower).setY(this.flower.y+.16))}const o=s&&s.age>1.5?.5+(this.kit.reducedMotion?0:Math.sin(r*2.4)*.22):0;if(this.glint.material.opacity=kn(this.glint.material.opacity,o,3,e),this.glint.visible=this.glint.material.opacity>.01,s){const a=s.at.distanceTo(t);this.glint.position.copy(s.at),this.glint.scale.setScalar(Math.max(.2,a*.075))}}}function pP(n,e){return e.mist=Math.max(1-ot(.03,.15,n),.4*ot(.58,.62,n)*(1-ot(.64,.72,n))),e.gloom=ot(.41,.475,n)*(1-ot(.575,.64,n)),e.rain=ot(.455,.49,n)*(1-ot(.57,.605,n)),e.bow=ot(.59,.635,n)*(1-ot(.71,.78,n)),e.dusk=ot(.83,.95,n),e}const mP=()=>({mist:0,gloom:0,rain:0,bow:0,dusk:0});function gP(n){const e=Math.floor((480+Math.min(1,Math.max(0,n))*690)/10)*10,t=e%60;return`${Math.floor(e/60)}:${t<10?"0":""}${t}`}const vP=`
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
}`,xP=`
uniform float uAmount;
varying float vEnd;
void main() {
  gl_FragColor = vec4(0.82, 0.89, 0.95, uAmount * mix(0.5, 0.06, vEnd));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,_P=`
varying vec2 vAt;
void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,yP=`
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
}`,MP=`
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
}`,SP=`
varying float vLight;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vec3(1.0, 0.86, 0.32) * a * a * vLight * 2.2, 1.0);
}`;function wP(n,e){const t=_n(404),i={value:0},r=n.quality==="low"?420:1500,s=new Float32Array(r*6),o=new Float32Array(r*2),a=new Float32Array(r*2);for(let R=0;R<r;R+=1){const C=-4.65-Math.pow(t(),1.6)*30,U=(t()*2-1)*(10-C*.5),L=t()*17;s.set([U,L,C,U,L,C],R*6),o[R*2+1]=1,a.fill(9+t()*4,R*2,R*2+2)}const l=new zt;l.setAttribute("position",new Vt(s,3)),l.setAttribute("aEnd",new Vt(o,1)),l.setAttribute("aSpeed",new Vt(a,1));const c={value:0},u=new eE(l,new wn({uniforms:{uTime:i,uAmount:c},vertexShader:vP,fragmentShader:xP,transparent:!0,depthWrite:!1}));u.frustumCulled=!1,u.renderOrder=5,e.add(u);const f=14,h=new Oi({map:rM(n),transparent:!0,opacity:0,depthWrite:!1,fog:!1}),p=new no(new Bn(1,1),h,f),m=Array.from({length:f},(R,C)=>({x:(t()-.5)*120-8,z:-34-C/f*120,w:46+t()*40,h:6+t()*6,phase:t()*6})),y=new Tt;p.frustumCulled=!1,p.renderOrder=2,e.add(p);const g={value:0},d=new it(new Vh(115,130,120,1,0,Math.PI),new wn({uniforms:{uAmount:g},vertexShader:_P,fragmentShader:yP,transparent:!0,depthWrite:!1,blending:rr,side:mn}));d.position.set(-14,-26,-318),d.renderOrder=1,e.add(d);const v=n.quality==="low"?40:110,_=new Float32Array(v*3),M=new Float32Array(v);for(let R=0;R<v;R+=1){const C=R%9===0,U=C?-4.8-t()*2:-6.5-Math.pow(t(),1.4)*26,L=C?2.6+t()*4:(t()*2-1)*(5-U*.5);_.set([L,C?.7+t()*1.2:fi(L,U)+.5+t()*1.8,U],R*3),M[R]=t()}const w=new zt;w.setAttribute("position",new Vt(_,3)),w.setAttribute("aPhase",new Vt(M,1));const E={value:0},x={value:720},S=new Cy(w,new wn({uniforms:{uTime:i,uAmount:E,uScale:x},vertexShader:MP,fragmentShader:SP,transparent:!0,depthWrite:!1,blending:rr}));return S.frustumCulled=!1,S.renderOrder=6,e.add(S),{update(R,C,U,L){i.value+=R,c.value=C.rain,u.visible=C.rain>.01,h.opacity=Math.max(C.mist,C.rain*.45)*.62,h.color.copy(U).multiplyScalar(.96),p.visible=h.opacity>.01,p.visible&&(m.forEach((D,b)=>{y.makeScale(D.w,D.h,1),y.setPosition(D.x+Math.sin(i.value*.05+D.phase)*7,fi(D.x,D.z)+D.h*.3+(1-C.mist)*3,D.z),p.setMatrixAt(b,y)}),p.instanceMatrix.needsUpdate=!0),g.value=C.bow,d.visible=C.bow>.01,E.value=C.dusk,x.value=L,S.visible=C.dusk>.01}}}const EP=384,dd=7.5,N1=.8,TP=5,AP=14,Xa=["tree","cloud","mountain","cabin"],D1={tree:"Tree brush",cloud:"Cloud brush",mountain:"Mountain knife",cabin:"Cabin brush"},bP={tree:10,cloud:10,mountain:30,cabin:40},U1={tree:.3,cloud:.26,mountain:0,cabin:0},Ro=new Pe(1,.82,.5),F1=new Pe(1,.45,.1),O1=new Pe(1,.86,.62),z1=new Pe(.62,.74,.84),pd=10405586,md={name:"White",color:new Pe(16052194)},CP={deer:1.6,swans:.8,boat:1.2,birds:0,eagle:0,butterflies:0},_i=n=>new Pe(n);function RP(){const n=_n(300),e=[{kind:"mountain",u:.36,v:.86,color:_i(6123404),seed:1},{kind:"cloud",u:.75,v:.82,color:_i(16184040),seed:5},{kind:"mountain",u:.66,v:.76,color:_i(7174802),seed:2},{kind:"cloud",u:.16,v:.74,color:_i(15786200),seed:9}],t=[3493932,4876852,2901048,13205551];for(let i=0;i<34;i+=1)e.push({kind:"tree",u:n()<.5?n()*.34:.68+n()*.32,v:Ze(.5,.1,i/34*.8+n()*.2),color:_i(t[Math.floor(n()*4)]),seed:20+i});return e.splice(22,0,{kind:"cabin",u:.62,v:.3,color:_i(9067064),seed:77}),e}function PP(n){return n.cabins&&n.trees>=4?"Little Cabin in the Wood":n.mountains&&n.trees?n.leafy*2>n.trees?"Autumn Below the Mountain":"Trees Below the Mountain":n.trees>=12?n.leafy*2>n.trees?"The Autumn Wood":"The Happy Little Wood":n.mountains?"The Quiet Mountain":n.clouds>n.trees?"A Great Deal of Sky":n.cabins?"Somebody Is Home":n.trees>1?"A Few Good Friends":"The First Tree"}const Po=(n,e,t=`${e}s`)=>`${n} ${n===1?e:t}`;function LP(n){const e=new Am,t=new yi(60,16/9,.05,900);e.add(t),n.renderer.toneMappingExposure=1.05;const i=new iP(n);e.add(i.group);const r=oP(n,e,i.wind),s=wP(n,e),o=mP(),a=_R(n,e),l=new kR(n),c=n.canvas2d(Cr/2,Rr/2),u=Vr(c,!0,!1),f=dR(n,e,l.texture,u),h=pR(n,e),p=mR(n,e),m=new $R(n,t,f.walls),y=new dP(n,e),g=new JR(n.quality==="low"?320:900);e.add(g.points);const d=tR(n),v=new WR(n,f);v.repaint(HR(n),VR(n),i);const _=Ft(n,201,12,64,[.7,.66,.6],[1,1,1]),M=tt(_,11037744,.45),w=tt(_,6111272,.95,4),E=su.map((V,se)=>{const Le=new It,pt=new it(new dt(.034,14,10).scale(1,1.25,1),M),xt=new it(mr(new dt(.038,14,8,0,Math.PI*2,0,1.5),.02,se),w);xt.position.y=.008;for(const sn of[pt,xt])sn.castShadow=!0,Le.add(sn);return Le.position.copy(V).setY(V.y+.04),Le.rotation.set(1.1,se*1.9,.3),e.add(Le),{group:Le,away:0,drop:1,onDeck:V.z<-4}}),x=new it(new dt(.02,12,8).scale(.8,1.3,.5),tt(_,15257496,.6));x.visible=!1,e.add(x);const S=new it(new Vh(.84,1,40),new Oi({color:2758924,transparent:!0,opacity:.85,depthWrite:!1}));f.picture.add(S);const R=new Gl(new ua({map:ro(n,1.3),color:16769696,transparent:!0,opacity:.34,blending:rr,depthWrite:!1,fog:!1}));e.add(R);const C=[...f.pigments.map((V,se)=>({id:"pigment",index:se,at:V,radius:.075,reach:2.5})),{id:"jar",index:0,at:f.jar,radius:.11,reach:2.5},...f.wells.map((V,se)=>({id:"well",index:se,at:V,radius:.07,reach:2.5})),...f.brushes.map((V,se)=>({id:"brush",index:se,at:V,radius:.1,reach:2.6})),...a.beds.map((V,se)=>({id:"bed",index:se,at:V.at,radius:.2,reach:1.95})),{id:"board",index:0,at:new O(2.34,1.62,-3.39),radius:.34,reach:2.6},{id:"squirrel",index:0,at:p.at,radius:.24,reach:2.4},{id:"bob",index:0,at:h.head.clone().setY(1.4),radius:.4,reach:3.2},{id:"fire",index:0,at:M1,radius:.42,reach:2.7},{id:"hook",index:0,at:nl,radius:.42,reach:3},...su.map((V,se)=>({id:"acorn",index:se,at:V.clone().setY(V.y+.05),radius:.16,reach:2.6}))],U=new rR;let L=A1(),D=[];const b=new Set;let P=!1,z=!1,k=0,G=0,F=0,W=0,q=0;const le=new MR;let De=0,J=0,ve=md,Te=[],be=0,ye=[],Ue=[];const at=jr.map(()=>0),Be=jr.map(()=>0);let et=0,ze=0,re=60,ae=0,fe=0,ue={u:-1,v:-1},he=1,Ge=0,Ce=!1,Ve=0,Qe=0,nt=1,Y={tree:0,cloud:0,mountain:0,cabin:0};const Dt=new O,je={position:new O,quaternion:new Hi},lt=new de,_e=new LR((V,se)=>{n.hud.say(`Bob: ${V}`,se),h.attend(Math.min(5,se))}),vt=V=>{q=V,m.hold(V),f.stood.forEach((se,Le)=>{se.visible=Le!==V})},Fe=RP(),Je=()=>{Qe=0,km(pn(c),c.width,c.height),u.needsUpdate=!0},I=V=>{if(Qe>=Math.min(Fe.length,Math.floor(V*(Fe.length+1))))return;const se=Fe[Qe];Qe+=1,zm(pn(c),i.locate(se.kind,se.u,se.v,se.color,se.seed),c.width,c.height),h.tint(se.color),u.needsUpdate=!0},T=V=>{const se=i.locate(V.kind,V.u,V.v,V.color,V.seed);return l.add(se),i.add(se),se},Q=V=>{V.kind==="tree"?(D.some(se=>se!==V&&se.kind==="tree"&&Math.hypot(se.u-V.u,(se.v-V.v)*.7)<.16)&&(L.friends+=1),L.trees+=1,gh(V.color)&&(L.leafy+=1)):V.kind==="cloud"?(L.clouds+=1,V.v<ma(V.u)-.01&&(L.mist+=1)):V.kind==="mountain"?L.mountains+=1:L.cabins+=1},me=(V,se)=>{if(m.dab(),U.load<=0){d.play("dry"),_e.now(bR,10);return}const Le=Xa[q],pt={kind:Le,u:V,v:se,color:U.color.clone(),seed:1+D.length*13+Math.floor(V*97)},xt=T(pt);D.push(pt),Q(pt),ue={u:V,v:se},Y[Le]+=1,U.load-=(Le==="tree"||Le==="cloud"?1:2)/AP,U.load<.03&&(U.load=0),W+=bP[Le],d.play(Le==="cloud"?"cloud":Le==="mountain"?"knife":"dab"),d.bloom(V,Le==="mountain"||Le==="cabin"),Le!=="mountain"?g.burst(xt.x,xt.y+xt.size*.3,xt.z,22,xt.size*.7,an(-xt.z*.006,.12,1.6),1.6,Ro,1.4):g.burst(xt.x,xt.y+xt.size*.6,xt.z+30,26,xt.size*.6,2.4,2.2,Ro,1.1),J<=0&&_e.painted(Le)},ce=(V,se)=>V.device==="touch"?se?"Use":"Paint":V.device==="gamepad"?se?"X":"RT":se?"E":"Click",Me=V=>V.device==="touch"?"Closer":V.device==="gamepad"?"A":"Space",Ae=V=>V.device==="touch"?"":V.device==="gamepad"?"LT":"G",oe=V=>{if(V.id==="pigment")return{text:`${U.dirty?"Mix in":"Dip in"} ${l0[V.index].name.toLowerCase()}`,act:!0};if(V.id==="well"){const se=Te[V.index];return{text:se?`${U.dirty?"Mix in":"Dip in"} petal ${se.name.toLowerCase()}`:"",act:!0}}if(V.id==="bed"){const se=a.beds[V.index];return se.stage==="bare"?L.seeds>0?{text:"Plant a seed",act:!0}:{text:"The squirrel has seeds to trade",act:!1}:se.stage==="sown"?{text:ve===md?"Water the seed":`Water it with ${ve.name.toLowerCase()} rinse`,act:!0}:se.stage==="growing"?{text:"It will open in a little while",act:!1}:{text:"Pick the petals for paint",act:!0}}if(V.id==="board"){const se=y.waiting??y.all.find(Le=>!Le.seen);return{text:se?se.here?`Look out for ${se.name}`:se.brings:"Everybody came today",act:!1}}return V.id==="jar"?U.dirty?{text:"Wash the brush",act:!0}:{text:"The brush is clean",act:!1}:V.id==="brush"?{text:`Take the ${D1[Xa[V.index]].toLowerCase()}`,act:!0}:V.id==="squirrel"?L.carried>0?{text:"Give an acorn",act:!0}:{text:"She would like an acorn",act:!1}:V.id==="bob"?{text:"Say hello",act:!0}:V.id==="fire"?he>.85?{text:"The fire is burning well",act:!1}:{text:"Add a log",act:!0}:V.id==="acorn"?{text:"Pick up the acorn",act:!0}:k<N1?{text:"Your picture hangs here at sunset",act:!1}:Ce?{text:"The day is winding down",act:!1}:{text:"Hold to hang it now",act:!0}},H=V=>V.clone().lerp(new Pe(1,1,1),.18).multiplyScalar(1.3),ne=V=>{const se=E[V];se.away>0||se.drop<1||(se.away=se.onDeck?Math.max(28,62-L.trees*2):9999,se.group.visible=!1,g.burst(se.group.position.x,.12,se.group.position.z,14,.22,.02,.7,Ro,1.2),L.found+=1,L.carried+=1,W+=5,d.play("gather"))},N=(V,se)=>{U.dip(V),L.dips+=1,m.dab(),m.paint(U.color),d.play("dip"),g.burst(se.x,se.y+.02,se.z,12,.09,.014,.5,H(V.color),1),new Set(U.parts).size>1&&!b.has(U.name)&&(b.add(U.name),et=1,L.mixed=b.size,W+=15)},K=V=>{a.water(V,ve.color,ve.name)&&(L.watered+=1,W+=10,d.play("pour"))},ee=V=>{const se=a.pick(V),Le=a.beds[V].at,pt=be%S1;be+=1,Te[pt]=se,f.fillWell(pt,se.color);const xt=f.wells[pt],sn=H(se.color);for(let $e=0;$e<26;$e+=1){const A=.6+Math.random()*.35,X=Le.x+(Math.random()-.5)*.3,ie=Le.y+Math.random()*.2,Z=Le.z+(Math.random()-.5)*.15;g.emit(X,ie,Z,(xt.x-X)/A,(xt.y-ie)/A+1.2*A,(xt.z-Z)/A,A,.03,sn,1.1,-2.4)}L.petals+=1,W+=40,d.play("pick"),m.dab()},xe=V=>{if(V.id==="pigment")N(l0[V.index],V.at);else if(V.id==="well"){const se=Te[V.index];se&&N(se,V.at)}else if(V.id==="bed"){const{stage:se}=a.beds[V.index];se==="bare"&&L.seeds>0?(a.sow(V.index),L.seeds-=1,L.sown+=1,W+=10,d.play("sow"),g.burst(V.at.x,V.at.y-.06,V.at.z,18,.2,.02,.7,O1,.9)):se==="sown"?K(V.index):se==="bloom"&&ee(V.index)}else if(V.id==="jar"){if(!U.dirty)return;f.water.setHex(pd).lerp(U.color,.45),ve={name:U.name,color:U.color.clone()},a.fill(ve.color),g.burst(V.at.x,V.at.y+.1,V.at.z,20,.13,.016,.7,H(U.color),1),U.wash(),m.paint(U.color),m.dab(),L.washes+=1,d.play("wash")}else if(V.id==="brush")vt(V.index),d.play("take");else if(V.id==="squirrel"){if(L.carried<=0){_e.now(RR,8);return}L.carried-=1,L.fed+=1,W+=25,p.feed(),Ue.push(0),d.play("nibble"),g.burst(xi.x,xi.y+.2,xi.z,16,.18,.02,.8,Ro,1.2)}else if(V.id==="bob")d.play("hello"),_e.hello();else if(V.id==="fire"){if(he>.85)return;he=1,L.logs+=1,W+=10,d.play("log"),g.burst(3.9,.3,.65,40,.5,.03,1.4,F1,3)}else V.id==="acorn"&&ne(V.index)},ge=new qE;ge.far=3.6;const B=new de(0,0),te=()=>{t.updateMatrixWorld(),ge.setFromCamera(B,t);const V=ge.intersectObject(f.canvas,!1)[0];return V&&V.uv?{u:V.uv.x,v:V.uv.y,distance:V.distance}:null},pe=V=>{const{easelPose:se,hookPose:Le,picture:pt}=f,xt=ot(0,1,V);pt.position.lerpVectors(se.position,Le.position,xt),pt.position.y+=Math.sin(xt*Math.PI)*.25,pt.position.x-=Math.sin(xt*Math.PI)*.35,pt.quaternion.slerpQuaternions(se.quaternion,Le.quaternion,xt),f.frame.visible=V>.02},$=V=>{y.pin(V);const se=Xo(V.at.x,V.at.y-CP[V.id],V.at.z),Le=V.id==="butterflies"?{id:V.id,u:.62,v:.07,tall:.075}:{id:V.id,u:an(se.u,.08,.92),v:an(se.v,.05,.9),tall:V.tall*se.scale};ye.push(Le),l.addGuest(Le),L.seen=y.met,W+=50,d.play("meet");const pt=V.at.distanceTo(t.position);g.burst(V.at.x,V.at.y,V.at.z,26,V.radius*1.3,an(pt*.0055,.03,.7),1.6,Ro,1.4),L.seen>1&&_e.soon(V.met)},Se=V=>{var sn;E.forEach(($e,A)=>{const X=su[A];if($e.away>0){L.trees>=T1[A]&&($e.away-=V),$e.away<=0&&($e.group.visible=!0,$e.drop=0);return}if($e.drop<1){const ie=$e.drop;$e.drop=Math.min(1,$e.drop+V/.95);const Z=$e.drop/.55,j=($e.drop-.55)/.45;$e.group.position.y=X.y+.04+(Z<1?(1-Z*Z)*3.2:Math.sin(hn(j)*Math.PI)*.2),$e.group.rotation.x=1.1+(1-$e.drop)*9,ie<.55&&$e.drop>=.55&&m.position.distanceTo(X)<8&&d.play("fall")}else Math.hypot(X.x-m.position.x,X.z-m.position.z)<.55&&ne(A)}),Ue=Ue.map($e=>$e+V),x.visible=!1;for(const $e of Ue){const A=($e-1.5)/.75;$e-V<1.4&&$e>=1.4&&p.hop(),!(A<=0||A>=1)&&(x.visible=!0,x.position.set(xi.x,xi.y+.16,xi.z).lerp(Dt.copy(t.position).setY(1.15),A),x.position.y+=Math.sin(A*Math.PI)*.45,x.rotation.set(A*9,A*7,0))}const se=Ue.filter($e=>$e>=2.25).length;se&&(Ue=Ue.filter($e=>$e<2.25),L.seeds+=se,d.play("seed"));const Le=a.update(V,F,o.rain>.5);if(Le.pouring&&Math.random()<V*60){const $e=Le.pouring;for(let A=0;A<2;A+=1)g.emit($e.x+(Math.random()-.5)*.04,$e.y,$e.z+(Math.random()-.5)*.05,-.12,-.5,0,.42,.017,H(ve.color),1,-5)}for(const $e of Le.opened){const A=a.beds[$e].at;L.bloomed+=1,W+=30,d.play("open"),g.burst(A.x,A.y+.15,A.z,34,.35,.026,1.5,Ro,1.4),L.bloomed===1&&_e.soon(PR)}L.dryBeds=a.beds.filter($e=>$e.stage==="sown").length,L.growing=a.beds.filter($e=>$e.stage==="growing").length,L.open=a.beds.filter($e=>$e.stage==="bloom").length;const pt=a.beds.find($e=>$e.stage==="bloom"),xt=y.invite({trees:L.trees,clouds:L.clouds,mountains:L.mountains,cabins:L.cabins,blooms:L.bloomed},i.trees,pt?pt.at:null);xt&&_e.soon(xt.comes),L.guest=((sn=y.waiting)==null?void 0:sn.name)??""},We=V=>{if(o.rain<.05)return;const se=o.rain*(n.quality==="low"?.4:1);Math.random()<V*34*se&&g.emit(-2.8+Math.random()*7,2.72,-4.42,0,-.4,0,.62,.016,z1,.9,-9);for(let Le=0;Le<2;Le+=1)Math.random()<V*45*se&&g.emit(2.6+Math.random()*4,.01,-6.4+Math.random()*1.8,0,.55,0,.2,.016,z1,.8,-4)},we=(V,se)=>{F+=V,pP(se,o),r.update(V,se,o),n.renderer.getDrawingBufferSize(lt),s.update(V,o,r.low,lt.y),We(V),i.update(V,{evening:r.lamps,cloud:r.cloud,wind:1+o.gloom*.9}),y.update(V,t.position,i.flock),he=Math.max(.3,he-V/170),f.update(V,F,he,r.lamps),h.update(V,F,t.position),p.update(V,F,t.position),Math.random()<V*14&&g.emit(3.9+Math.random()*.15,.3,.45+Math.random()*.4,0,.5+Math.random()*.5,0,.9,.014,F1,3*he),Math.random()<V*9&&g.emit(-2.6+Math.random()*4.6,.6+Math.random()*1.9,-3+Math.random()*3,.02,-.012,.03,7,.011,O1,.5*(1-r.lamps*.6)),g.update(V,lt.y,t.fov);const Le=hn(1-t.position.distanceTo(M1)/6.5);d.update(V,{evening:r.evening,fire:Le*he,outside:t.position.z<-3.6?1:0,life:hn(l.count/40),rain:o.rain})},ct=()=>{re=t.aspect<1?Ze(78,60,hn((t.aspect-.45)/.55)):60,t.fov=re*Ze(1,.4,ze),t.updateProjectionMatrix()},At=new jt;At.rotation.order="YXZ";const Ut=V=>{const se=t.aspect<1;At.position.set(se?1.2:.75,1.68,se?.65:.1);const Le=3.7-At.position.x,pt=(se?1.5:1.85)-At.position.y,xt=(se?.65:-.45)-At.position.z;At.rotation.set(Math.atan2(pt,Math.hypot(Le,xt)),Math.atan2(-Le,-xt),0),t.position.lerpVectors(je.position,At.position,V),t.quaternion.slerpQuaternions(je.quaternion,At.quaternion,V)},Xt=()=>jr.filter(V=>V.have(L)>=V.need).length,Tn=()=>{z=!0,G=1,D.length&&(BR(n,D),GR(n,ye));const V=[];L.trees&&V.push(L.trees===1?"your tree":"your trees"),L.mountains&&V.push(L.mountains===1?"your mountain":"your mountains"),L.cabins&&V.push(L.cabins===1?"your cabin":"your cabins"),L.clouds&&V.push("your sky"),n.end({won:!0,title:D.length?"The painting is hung":"A quiet day",reason:D.length?`Bob calls it "${PP(L)}". The valley keeps ${V.slice(0,2).join(" and ")}, and the picture is over the hearth.`:"You watched the light cross the valley, and the bare canvas hangs over the hearth. That counts too.",results:[{label:"Aims met",value:`${Xt()} of ${jr.length}`},{label:"Land",value:`${Po(L.trees,"tree")}, ${Po(L.cabins,"cabin")}`},{label:"Sky",value:`${Po(L.mountains,"peak")}, ${Po(L.clouds,"cloud")}`},{label:"Colours mixed",value:L.petals?`${L.mixed}, and ${L.petals} grown`:String(L.mixed)},{label:"Garden",value:`${Po(L.fed,"acorn")}, ${Po(L.bloomed,"flower")}`},{label:"Visitors met",value:`${L.seen} of ${y.all.length}`}]})};let rn=null,Ri="";const Pi=V=>{if(n.quality==="low"){V.render(e,t);return}V.getDrawingBufferSize(lt),rn||(rn=new qC(V,new ti(lt.x,lt.y,{type:ei,samples:n.quality==="high"?4:0})),rn.addPass(new $C(e,t)),rn.addPass(new pa(new de(lt.x/2,lt.y/2),.28,.6,1)),rn.addPass(new ZC));const se=`${lt.x}x${lt.y}`;se!==Ri&&(Ri=se,rn.setSize(lt.x,lt.y)),rn.render()},qt=()=>{const V=n.reducedMotion?0:F,se=t.aspect<1;t.position.set((se?.35:2.3)+Math.sin(V*.11)*.16,1.66+Math.sin(V*.17)*.03,se?2.25:2.55),t.rotation.set(se?-.2:-.045,(se?.12:1.02)+Math.sin(V*.09)*.03,0)},Xn=()=>{const V=_n(9);T({kind:"mountain",u:.32,v:.84,color:_i(5662858),seed:1}),T({kind:"mountain",u:.7,v:.75,color:_i(6713999),seed:2});for(const[Le,pt]of[[.14,.86],[.55,.88],[.86,.82],[.42,.47]])T({kind:"cloud",u:Le,v:pt,color:_i(16183526),seed:Math.floor(Le*100)});const se=[3955244,5207092,3099194,13666864,12080682];for(let Le=0;Le<46;Le+=1)T({kind:"tree",u:V()<.5?V()*.4:.62+V()*.38,v:Ze(.52,.2,V()),color:_i(se[Math.floor(V()*5)]),seed:Le*7+3});T({kind:"cabin",u:.56,v:.36,color:_i(10117688),seed:4});for(let Le=0;Le<Fe.length;Le+=1)I(.62);i.update(5,{evening:0,cloud:r.cloud,wind:1}),a.dress([14707322,16042058,15788760,9076688].map(_i)),a.update(0,0,!1),y.everyone(i.trees)},Yn=()=>{m.show(!1),S.visible=!1,R.visible=!1},ri=V=>{ze=kn(ze,0,6,V),ct(),Ve===0&&(je.position.copy(t.position),je.quaternion.copy(t.quaternion),_e.now(AR,20),d.play("hang"),Yn(),n.hud.objective(""),n.hud.crosshair(!1),n.hud.meter("paint","",null)),Ve=Math.min(dd,Ve+V),pe((Ve-.5)/2.3),Ut(n.reducedMotion?1:ot(0,2.8,Ve)),Ve>=dd&&Tn()},di=V=>{_e.tick(V),J=Math.max(0,J-V);const se=le.update(V,L);De+=se.met,W+=se.met*50,se.say&&(d.play("idea"),_e.now(se.say,12),J=5),jr.forEach((Le,pt)=>{const xt=Le.have(L);Be[pt]=Math.max(0,Be[pt]-V*(n.reducedMotion?4:.7)),!(xt<=at[pt])&&(at[pt]<Le.need&&(Be[pt]=1),at[pt]<Le.need&&xt>=Le.need&&(Be[pt]=1.6,W+=150,d.play("aim"),_e.soon(Le.say)),at[pt]=xt)}),ae<rd.length&&k>=rd[ae].at&&(Ce||_e.soon(rd[ae].say),ae+=1),_e.idle()},sc=()=>{const V=le.text(L);if(V)return V;const se=jr.filter(Le=>Le.have(L)<Le.need).sort((Le,pt)=>pt.have(L)/pt.need-Le.have(L)/Le.need);return se.length?se[0].next(L):yR},Sa=()=>jr.map((V,se)=>({text:V.text,short:V.short,have:V.have(L),need:V.need,glow:Math.min(1,Be[se])})),Xr=()=>({brush:D1[Xa[q]],colour:U.dirty?U.name:"Clean",swatch:`#${U.color.getHexString()}`});return pe(0),vt(0),Je(),Xn(),Yn(),ct(),qt(),{scene:e,camera:t,render:Pi,resize(){ct(),z&&Ut(1)},start(){P&&D.length&&v.keep(l),P=!0,z=!1,l.clear(),i.clear(),Je(),ye=[],Ue=[],a.clear(),y.clear(),Te=Array.from({length:S1},()=>null),Te.forEach((V,se)=>f.fillWell(se,null)),be=0,ve=md,a.fill(_i(pd)),le.reset(),_e.reset(),at.fill(0),Be.fill(0),De=0,et=0,ze=0,ae=0,ct(),U.wash(),m.paint(U.color),f.water.setHex(pd),L=A1(),D=[],b.clear(),k=0,G=0,W=0,J=6,fe=0,he=1,Ge=0,Ve=0,nt=1,ue={u:-1,v:-1},Y={tree:0,cloud:0,mountain:0,cabin:0},Ce=!1,E.forEach((V,se)=>{const Le=T1[se]===0;V.away=Le?0:1+se*.3,V.drop=1,V.group.visible=Le,V.group.position.y=su[se].y+.04}),vt(0),pe(0),m.place(-.1,1.55,-.12,-.08),m.show(!0),m.see(),_e.now(SR,12)},update(V,se){const Le=n.hud;if(k=Math.min(1,k+V/EP*(Ce?TP:1)),we(V,k),I(k*1.06),et=Math.max(0,et-V*(n.reducedMotion?3:.9)),Le.counter("time","Time",gP(k)),Le.counter("aims","Aims",`${Xt()}/${jr.length}`),k>=1){nt=Math.max(0,nt-V*2),Le.meter("day","Day",1),L1(Le.canvas,Le.layout(),{...Xr(),swap:"",prompt:null,aims:Sa(),flash:0,gaze:0,hold:0,show:nt}),ri(V),G=Math.max(G,.98+Ve/dd*.02);return}G=Math.max(G,k*.98),ze=kn(ze,se.held("jump")?1:0,7,V),ze<.002&&(ze=0),ct(),m.walk(V,se,S.visible,ze),m.see(),m.animate(V,F,ze),m.stepped&&d.play(m.position.z<-3.6?"deck":"step"),Se(V);const pt=te(),xt=C.filter(Ie=>!(Ie.id==="acorn"&&!E[Ie.index].group.visible)&&!(Ie.id==="brush"&&Ie.index===q)&&!(Ie.id==="well"&&!Te[Ie.index])),sn=m.find(xt,pt?pt.distance:9),$e=sn?null:pt,A=se.pressed("primary")||se.pressed("use"),X=se.held("primary")||se.held("use");fe=Math.max(0,fe-V),se.pressed("secondary")&&(vt((q+1)%Xa.length),d.play("take"));const ie=Xa[q];let Z=null,j=0;const Re=y.look(V,t.position,t.getWorldDirection(Dt),ze,!$e&&(!sn||sn.id==="bed"));if(sn&&sn.id==="hook"&&k>=N1?(Ge=X&&!Ce?Ge+V/1.3:0,Ge>=1&&(Ce=!0,Ge=0,_e.now(CR,16))):Ge=0,sn){A&&xe(sn);const Ie=oe(sn);Z={key:Ie.act?ce(se,sn.id!=="pigment"&&sn.id!=="jar"&&sn.id!=="well"):"",text:Ie.text}}else if($e){const Ie=Math.hypot($e.u-ue.u,$e.v-ue.v)>.035;(A||X&&U1[ie]>0&&fe<=0&&Ie&&U.load>0)&&(me($e.u,$e.v),fe=U1[ie]),Z=U.load>0?Y[ie]<3?{key:ce(se,!1),text:`Paint a ${ie}`}:null:{key:"",text:"Dip the brush in a colour first"}}if(Re){j=Re.k,Re.k>=1&&(j=0,$(Re.who));const Ie=`${Re.who.name.charAt(0).toUpperCase()}${Re.who.name.slice(1)}`;Z??(Z=Re.who.id==="butterflies"||ze>.5?{key:"",text:Ie}:{key:Me(se),text:`Look closer at ${Re.who.name}`})}if(S.visible=$e!==null,R.visible=$e!==null&&U.load>0,$e){const Ie=i.locate(ie,$e.u,$e.v,U.color,3);S.position.set(($e.u-.5)*tl,($e.v-.5)*Wo,.03),S.scale.setScalar(an(Ie.tall*Wo*.2,.012,.05)),R.position.set(Ie.x,Ie.y+Ie.size*.3,Ie.z),R.scale.setScalar(Ie.size*(1+(n.reducedMotion?0:Math.sin(F*4)*.12)))}di(V),f.mixture.copy(U.color),Le.crosshair(!$e),Le.objective(sc()),Le.meter("day","Day",k),Le.meter("paint","Paint on the brush",U.load),Le.counter("acorns","Acorns",String(L.carried)),Le.counter("seeds","Seeds",String(L.seeds)),L1(Le.canvas,Le.layout(),{...Xr(),swap:Ae(se),prompt:Z,aims:Sa(),flash:et,gaze:j,hold:Ge,show:nt})},idle(V){Yn(),ze>0&&(ze=0,ct()),a.update(V,F,!1),z?(we(V,1),Ut(1)):(we(V,P?an(k,.1,.7):.66),qt()),YR(n.hud.canvas)},snapshot(){return{score:W,progress:G,health:1,stats:{trees:L.trees,clouds:L.clouds,mountains:L.mountains,cabins:L.cabins,colours:L.mixed,washes:L.washes,carried:L.carried,found:L.found,fed:L.fed,seeds:L.seeds,sown:L.sown,watered:L.watered,flowers:L.bloomed,petals:L.petals,visitors:L.seen,aims:Xt(),rain:Math.round(o.rain*100),evening:Math.round(r.evening*100),hour:Math.round(k*1e3)/1e3,ideas:De,brush:q,paint:Math.round(U.load*100),moveSpeed:Nu}}}}}const IP={title:"Happy Little Trees",tagline:"Paint a valley into being",briefing:"Spend a day at the easel beside Bob Ross, in a cabin above an empty valley. Whatever you paint grows outside the window, and brings company. There are no mistakes, and at sunset your painting goes up on the wall.",theme:{accent:"#f4b860",ink:"#fbf3e2",surface:"#26190f"},actions:{primary:"Paint",secondary:"Brush",use:"Use",jump:"Closer"},setup:LP},NP=["primary","secondary","jump","dash","use"],k1=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],B1={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},lu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},DP={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},gd=56,UP=.16;class FP{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,gd);this.stickVector={x:s/a*(l/gd),y:-o/a*(l/gd)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)lu[m]&&a.add(lu[m]);for(const m of this.tapped)lu[m]&&a.add(lu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const y=w=>Math.abs(m.axes[w]??0)>UP?m.axes[w]:0,g=y(0),d=y(1),v=y(2),_=y(3);let M=g!==0||d!==0||v!==0||_!==0;i+=g,r-=d,s+=v*2.6*e,o-=_*1.8*e;for(const[w,E]of Object.entries(DP))(h=m.buttons[Number(w)])!=null&&h.pressed&&(a.add(E),M=!0);(p=m.buttons[9])!=null&&p.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const OP=[],vd={items:OP},H1=vd==null?void 0:vd.items,Bm=(Array.isArray(H1)?H1:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),zP=new Set(Bm.map(n=>n.id)),G1=Bm.some(n=>n.kind==="coin"),cu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},kP={low:1,medium:1.5,high:2},BP={low:1e6,medium:16e5,high:16e5},p0=new Set,Zn=n=>(n&&p0.size<4e3&&p0.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...p0],writable:!1,configurable:!1});function Oe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function HP(n,e){var ge;await BM();let t={...cu},i={},r=0;try{const B=JSON.parse(Nn.loadSaved()||"{}");if(B&&typeof B=="object"){const te=B.settings||{};t={volume:typeof te.volume=="number"?Math.min(1,Math.max(0,te.volume)):cu.volume,sensitivity:typeof te.sensitivity=="number"?Math.min(3,Math.max(.2,te.sensitivity)):cu.sensitivity,invertY:te.invertY===!0,quality:["low","medium","high"].includes(te.quality)?te.quality:cu.quality,reducedMotion:typeof te.reducedMotion=="boolean"?te.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>Nn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Oe("canvas",{id:"toki-view",tabindex:0}),u=Oe("canvas",{id:"toki-hud-canvas"}),f=Oe("div",{class:"toki-objective"}),h=Oe("div",{class:"toki-meters"}),p=Oe("div",{class:"toki-counters"}),m=Oe("div",{class:"toki-say",role:"status"}),y=Oe("div",{class:"toki-crosshair",hidden:!0}),g=Oe("div",{class:"toki-say-room"},[m]),d=Oe("div",{id:"toki-hud"},[f,h,p,g,y]),v=Oe("div",{class:"toki-safe"}),_=Oe("div",{class:"toki-stick",hidden:!0},[Oe("div",{class:"toki-knob"})]),M=Oe("div",{class:"toki-touch-buttons",hidden:!0}),w=Oe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Qe()}),E=Oe("div",{id:"toki-screen",hidden:!0}),x=Oe("div",{id:"toki-shell"},[c,u,d,_,M,w,E,v]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const S=new HC({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=sy,S.toneMapping=Bh,S.info.autoReset=!1;let R=1,C=0,U=!1;const L=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),te=Math.sqrt(BP[t.quality]/B),pe=Math.min(window.devicePixelRatio||1,kP[t.quality],te)*R;Math.abs(pe-S.getPixelRatio())>.01&&S.setPixelRatio(pe)};L();const D=new AudioContext,b=D.createGain(),P=D.createAnalyser();P.fftSize=512,b.gain.value=t.volume,b.connect(P),P.connect(D.destination);const z=new Float32Array(P.fftSize);let k=0;const G=new Map,F=new Map;let W=0,q=null,le=!1;const De=[],J=()=>{const B=x.getBoundingClientRect(),te=e.clientWidth||1,pe=e.clientHeight||1,$=ri=>{const di=ri.getBoundingClientRect();return di.width<1||di.height<1?null:Object.freeze({left:Math.floor(di.left-B.left),top:Math.floor(di.top-B.top),right:Math.ceil(di.right-B.left),bottom:Math.ceil(di.bottom-B.top)})},Se=window.getComputedStyle(v),We=ri=>Math.max(0,Math.round(parseFloat(ri)||0)),we=Object.freeze({top:We(Se.paddingTop),right:We(Se.paddingRight),bottom:We(Se.paddingBottom),left:We(Se.paddingLeft)}),ct=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),At=$(f),Ut=$(h),Xt=$(p),Tn=$(g),rn=$(M),Ri=$(w);let Pi=we.left,qt=we.top,Xn=te-we.right,Yn=pe-we.bottom;for(const ri of[At,Ri,Xt,Ut,Tn])ri&&(ri.top+ri.bottom<pe?qt=Math.max(qt,ri.bottom):Yn=Math.min(Yn,ri.top));return rn&&rn.top<Yn&&rn.bottom>qt&&((rn.left-Pi)*(Yn-qt)>=(Xn-Pi)*(rn.top-qt)?Xn=Math.min(Xn,rn.left):Yn=rn.top),Xn=Math.max(Pi,Xn),Yn=Math.max(qt,Yn),Object.freeze({width:te,height:pe,shape:ct==="upright"||ct==="short"?ct:"wide",touch:!w.hidden,inset:we,objective:At,meters:Ut,counters:Xt,say:Tn,actions:rn,pause:Ri,free:Object.freeze({left:Pi,top:qt,right:Xn,bottom:Yn})})},ve={layout(){return q??(q=J())},onLayout(B){typeof B=="function"&&De.length<8&&De.push(B)},objective(B){f.textContent!==B&&(q=null),f.textContent=Zn(B),f.hidden=!B},meter(B,te,pe){let $=G.get(B);if(pe===null){$==null||$.row.remove(),G.delete(B),q=null;return}if(!$){q=null;const Se=Oe("div",{class:"toki-meter-fill"}),We=Oe("div",{class:"toki-meter"},[Oe("span",{text:Zn(te)}),Oe("div",{class:"toki-meter-track"},[Se])]);h.append(We),$={row:We,fill:Se},G.set(B,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,pe))*100)}%`},counter(B,te,pe){let $=F.get(B);if(pe===null){$==null||$.row.remove(),F.delete(B),q=null;return}if(!$){q=null;const Se=Oe("strong"),We=Oe("div",{class:"toki-counter"},[Oe("span",{text:Zn(te)}),Se]);p.append(We),$={row:We,value:Se},F.set(B,$)}$.value.textContent!==pe&&(($.value.textContent||"").length!==pe.length&&(q=null),$.value.textContent=Zn(pe))},say(B,te=4){m.textContent=Zn(B),m.hidden=!B,q=null,window.clearTimeout(W),B&&(W=window.setTimeout(()=>{m.hidden=!0,q=null},te*1e3))},crosshair(B){y.hidden=!B},canvas:u},Te=()=>{var B;ve.objective("");for(const te of[...G.keys()])ve.meter(te,"",null);for(const te of[...F.keys()])ve.counter(te,"",null);ve.say(""),ve.crosshair(!1),(B=u.getContext("2d"))==null||B.clearRect(0,0,u.width,u.height)};let be=a?"preview":"title",ye=!1,Ue={title:"",reason:"",results:[],newBest:!1};const at=(B,te)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,te):"",Be={renderer:S,audio:{ctx:D,out:b},hud:ve,owns:B=>zP.has(B)&&Nn.owns(B),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(B,te){const pe=document.createElement("canvas");return pe.width=Math.max(1,Math.min(4096,Math.floor(B))),pe.height=Math.max(1,Math.min(4096,Math.floor(te))),pe},end(B){if(be!=="playing")return;be="ended",ye=!!(B!=null&&B.won),ze.releaseAll(),fe();const te=Math.max(0,Math.floor(ue.snapshot().score||0)),pe=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(Se=>({label:at(Se==null?void 0:Se.label,24),value:at(Se==null?void 0:Se.value,24)})).filter(Se=>Se.label&&Se.value),$=te>r;$&&(r=te,s()),Ue={title:at(B==null?void 0:B.title,40),reason:at(B==null?void 0:B.reason,160),results:pe,newBest:$},Nn.gameOver(te,ye),me("ended")},store:{get:B=>i[B],set(B,te){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof te=="string"?te.slice(0,120):te,s())}}};if(a){const B=(o.get("preview")||"").split(",").filter(Boolean);Nn.setOwnedForPreview(B),d.hidden=!0;const te=new Am;te.background=new Pe(1645345),te.add(new Wy(14673663,2105898,1.1));const pe=new r0(16777215,2.4);pe.position.set(3,5,4),pe.castShadow=!0,te.add(pe);const $=new r0(10467327,1.2);$.position.set(-4,2,-3),te.add($);const Se=new it(new tc(1.6,48),new Zi({color:2369070,roughness:.9}));Se.rotation.x=-Math.PI/2,Se.receiveShadow=!0,te.add(Se);const We=n.preview?n.preview(Be,B):new It,we=new Cs().setFromObject(We),ct=we.getSize(new O),At=we.getCenter(new O),Ut=1.5/Math.max(ct.x,ct.y,ct.z,.001),Xt=new It;We.position.sub(At),Xt.add(We),Xt.scale.setScalar(Ut),Xt.position.y=ct.y*Ut/2+.02,te.add(Xt);const Tn=new yi(38,1,.1,50);Tn.position.set(2.1,1.5,2.6),Tn.lookAt(0,.7,0);const rn=()=>{const qt=e.clientWidth||1,Xn=e.clientHeight||1;S.setSize(qt,Xn,!1),Tn.aspect=qt/Xn,Tn.updateProjectionMatrix()};new ResizeObserver(rn).observe(e),rn();let Ri=0;const Pi=qt=>{l||(Xt.rotation.y=qt*6e-4),S.info.reset(),S.render(te,Tn),Ri+=1,Nn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ri,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:fu,audioPeak:0,camera:[Tn.position.x,Tn.position.y,Tn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ri===3&&Nn.ready(),window.requestAnimationFrame(Pi)};window.requestAnimationFrame(Pi);return}const et=NP.filter(B=>typeof n.actions[B]=="string"),ze=new FP({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{be==="playing"?Qe():be==="paused"&&je==="pause"&&nt()},onTouch:()=>{lt=!0,_e()},onStick:B=>{_.hidden=!B,B&&(_.style.left=`${B.x}px`,_.style.top=`${B.y}px`,_.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of et){const te=Oe("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:Zn(n.actions[B])}),pe=$=>Se=>{Se.preventDefault(),ze.setTouchAction(B,$)};te.addEventListener("pointerdown",pe(!0));for(const $ of["pointerup","pointercancel","pointerleave"])te.addEventListener($,pe(!1));M.append(te)}let re=!1;const ae=()=>{var B;if(ze.device==="keyboard")try{const te=c.requestPointerLock();(B=te==null?void 0:te.catch)==null||B.call(te,()=>{})}catch{}},fe=()=>{document.pointerLockElement&&document.exitPointerLock(),re=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?re=!0:re&&be==="playing"&&(re=!1,Qe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&be==="playing"&&Qe()}),c.addEventListener("pointerdown",B=>{window.focus(),be==="playing"&&B.pointerType==="mouse"&&ae()});const ue=n.setup(Be),he={};for(const B of n.options||[])he[B.id]=((ge=B.choices[0])==null?void 0:ge.id)??"";let Ge=0,Ce=0;const Ve=()=>{Te(),ze.releaseAll(),ue.start({...he}),Ge=0,Ce=0,k=0,be="playing",me(null),D.resume(),Nn.gameplayStart(),ae(),U=!1,C=0},Qe=()=>{be==="playing"&&(be="paused",ze.releaseAll(),fe(),D.suspend(),me("pause"))},nt=()=>{be==="paused"&&(be="playing",me(null),D.resume(),ae())},Y=()=>{Te(),be="title",D.resume(),me("title")};Nn.onPause(()=>Qe()),Nn.onContinue(()=>{be!=="ended"||ye||!G1||!ue.resume||(ze.releaseAll(),ue.resume(),be="playing",me(null),D.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||je!=="title"&&je!=="ended"&&je!=="pause"||(B.preventDefault(),je==="pause"?nt():Ve())});const Dt=B=>{var te;B&&(window.parent===window||(te=navigator.userActivation)!=null&&te.hasBeenActive)&&B.focus({preventScroll:!0})};let je=null,lt=!1;function _e(){const B=lt&&je===null;M.hidden===B&&(q=null,le=!0),M.hidden=!B,w.hidden=!B}let vt="title";const Fe=(B,te,pe,$=!1)=>Oe("button",{id:B,type:"button",class:$?"toki-button toki-primary":"toki-button",text:te,onclick:pe}),Je=(B,te,pe,$)=>Oe("div",{class:"toki-field"},[Oe("span",{class:"toki-label",text:B}),Oe("div",{class:"toki-segmented",role:"group","aria-label":B},te.map(Se=>Oe("button",{type:"button",class:"toki-segment","aria-pressed":String(pe()===Se.id),text:Se.label,onclick:()=>{$(Se.id),me(je)}})))]),I=(B,te,pe,$,Se,We)=>{const we=Oe("input",{type:"range",min:te,max:pe,step:$,value:Se,"aria-label":B,oninput:()=>{We(Number(we.value)),s()}});return Oe("label",{class:"toki-field"},[Oe("span",{class:"toki-label",text:B}),we])},T=(B,te,pe)=>{const $=Oe("input",{type:"checkbox","aria-label":B,oninput:()=>{pe($.checked),s()}});return $.checked=te,Oe("label",{class:"toki-field toki-toggle"},[Oe("span",{class:"toki-label",text:B}),$])},Q=()=>Bm.length>0&&Nn.hasStore()?Fe("toki-store","Store",()=>Nn.openStore()):null;function me(B){if(je=B,_e(),E.hidden=B===null,E.dataset.screen=B??"",d.hidden=be!=="playing"&&be!=="paused",q=null,B===null){E.replaceChildren(),Dt(c);return}let te;if(B==="title")te=Oe("div",{class:"toki-panel toki-title"},[Oe("h1",{text:Zn(n.title)}),Oe("p",{class:"toki-tagline",text:Zn(n.tagline)}),Oe("p",{class:"toki-briefing",text:Zn(n.briefing)}),...(n.options||[]).map(pe=>Je(Zn(pe.label),pe.choices.map($=>({id:$.id,label:Zn($.label)})),()=>he[pe.id],$=>{he[pe.id]=$})),Oe("div",{class:"toki-row"},[Fe("toki-play","Play",Ve,!0),Q(),Fe("toki-settings","Settings",()=>{vt="title",me("settings")}),Fe("toki-controls","Controls",()=>{vt="title",me("controls")})])]);else if(B==="pause")te=Oe("div",{class:"toki-panel"},[Oe("h2",{text:"Paused"}),Oe("div",{class:"toki-column"},[Fe("toki-resume","Resume",nt,!0),Q(),Fe("toki-settings","Settings",()=>{vt="pause",me("settings")}),Fe("toki-controls","Controls",()=>{vt="pause",me("controls")}),Fe("toki-restart","Restart",Ve),Fe("toki-title","Quit to title",Y)])]);else if(B==="ended"){const pe=Math.max(0,Math.floor(ue.snapshot().score||0)),$=Se=>Se.toLocaleString("en-US");te=Oe("div",{class:`toki-panel toki-ended ${ye?"toki-won":"toki-lost"}`},[Oe("p",{class:"toki-tagline",text:ye?"Run complete":"Run over"}),Oe("h2",{text:Zn(Ue.title)||(ye?"You made it":"Not this time")}),Ue.reason?Oe("p",{class:"toki-briefing",text:Zn(Ue.reason)}):null,Oe("div",{class:"toki-scoreline"},[Oe("div",{class:"toki-score"},[Oe("span",{class:"toki-label",text:"Score"}),Oe("strong",{text:$(pe)})]),Oe("div",{class:"toki-score toki-best"},[Oe("span",{class:"toki-label",text:Ue.newBest?"New best":"Best"}),Oe("strong",{text:$(Math.max(r,pe))})])]),Ue.results.length?Oe("dl",{class:"toki-results"},Ue.results.flatMap(Se=>[Oe("dt",{text:Zn(Se.label)}),Oe("dd",{text:Zn(Se.value)})])):null,Oe("div",{class:"toki-row"},[Fe("toki-again","Play again",Ve,!0),!ye&&G1&&ue.resume&&Nn.hasContinue()?Fe("toki-continue","Continue",()=>Nn.offerContinue()):null,Q(),Fe("toki-title","Title",Y)])])}else if(B==="settings")te=Oe("div",{class:"toki-panel"},[Oe("h2",{text:"Settings"}),I("Volume",0,1,.05,t.volume,pe=>{t.volume=pe,b.gain.value=pe}),I("Look sensitivity",.2,3,.1,t.sensitivity,pe=>{t.sensitivity=pe}),T("Invert look up and down",t.invertY,pe=>{t.invertY=pe}),Je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,pe=>{t.quality=pe,S.shadowMap.enabled=pe!=="low",R=1,U=!1,C=0,L(),s()}),T("Reduce motion",t.reducedMotion,pe=>{t.reducedMotion=pe}),Oe("div",{class:"toki-row"},[Fe("toki-back","Back",()=>me(vt),!0)])]);else{const pe=[["Move",k1[0][1],"Left stick"],["Look",k1[1][1],"Right stick"],...et.map($=>[n.actions[$],B1[$].keyboard,B1[$].controller]),["Pause","Esc or P","Start"]];te=Oe("div",{class:"toki-panel"},[Oe("h2",{text:"Controls"}),Oe("table",{class:"toki-table"},[Oe("thead",{},[Oe("tr",{},[Oe("th",{text:""}),Oe("th",{text:"Keyboard and mouse"}),Oe("th",{text:"Controller"})])]),Oe("tbody",{},pe.map(([$,Se,We])=>Oe("tr",{},[Oe("th",{text:$}),Oe("td",{text:Se}),Oe("td",{text:We})])))]),Oe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Oe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Oe("div",{class:"toki-row"},[Fe("toki-back","Back",()=>me(vt),!0)])])}E.replaceChildren(te),E.scrollTop=0,Dt(te.querySelector(".toki-primary"))}const ce=()=>{var pe;const B=e.clientWidth||1,te=e.clientHeight||1;L(),S.setSize(B,te,!1),ue.camera.aspect=B/te,ue.camera.updateProjectionMatrix(),u.width=B,u.height=te,q=null,le=!0,(pe=ue.resize)==null||pe.call(ue,B,te)};new ResizeObserver(ce).observe(e),ce();const Me=new O,Ae=new O;let oe=fu;const H=()=>{const B=ue.scene,te={...fu,environment:B.environment!==null,fog:B.fog!==null,post:typeof ue.render=="function"};return B.traverseVisible(pe=>{if(pe instanceof Wh){te.lights+=1,pe.castShadow&&(te.shadowLights+=1);return}if(!(pe instanceof it))return;te.meshes+=1,pe.castShadow&&(te.casters+=1);const $=Array.isArray(pe.material)?pe.material[0]:pe.material;$&&($ instanceof Zi?(te.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(te.textured+=1),($.bumpMap||$.normalMap)&&(te.relief+=1),(te.environment||$.envMap)&&(te.reflecting+=1)):$ instanceof kE||$ instanceof zE||$ instanceof Hv?(te.lit+=1,($.map||$.bumpMap||$.normalMap)&&(te.textured+=1),($.bumpMap||$.normalMap)&&(te.relief+=1),!($ instanceof Hv)&&$.envMap&&(te.reflecting+=1)):$ instanceof Oi?te.unlit+=1:te.custom+=1)}),te},ne=[];let N=performance.now(),K=0,ee=0;const xe=B=>{var At;const te=(B-N)/1e3;N=B;const pe=Math.min(Math.max(te,0),1/20);if(ee+=1,le){le=!1;const Ut=ve.layout();for(const Xt of De)Xt(Ut)}be==="playing"?(ze.beginFrame(pe),ue.update(pe,ze),Ge+=1,Ce+=pe):(be==="title"||be==="ended")&&((At=ue.idle)==null||At.call(ue,pe)),S.info.reset(),ue.render?ue.render(S):S.render(ue.scene,ue.camera);const $=te>.25;be!=="paused"&&!$&&(ne.push(te),ne.length>90&&ne.shift());const Se=ne.reduce((Ut,Xt)=>Ut+Xt,0)/Math.max(1,ne.length),We=Se>0?1/Se:0;if(ee%6===0&&D.state==="running"){P.getFloatTimeDomainData(z);let Ut=0;for(let Xt=0;Xt<z.length;Xt+=1)Ut+=z[Xt]*z[Xt];k=Math.max(k,Math.sqrt(Ut/z.length))}if($)K=0;else if(be!=="paused"&&ne.length>=45&&!U){if(C>0)We<C*1.1&&(U=!0,R=1,L(),ne.length=0),C=0,K=0;else if(K=We<50?K+te:0,K>1.5&&R>.5){const Ut=R===1;Ut&&(C=We),R=Math.max(.5,R*(Ut?.7:.85)),L(),K=0,ne.length=0}}(ee===2||ee%60===0)&&(oe=H());const we=ue.snapshot();ue.camera.getWorldPosition(Ae),ue.camera.getWorldDirection(Me);const ct={phase:be,score:Math.max(0,Math.floor(we.score||0)),progress:Math.min(1,Math.max(0,we.progress||0)),health:Math.min(1,Math.max(0,we.health??1)),stats:we.stats||{},tick:Ge,runSeconds:Ce,fps:We,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:oe,audioPeak:k,camera:[Ae.x,Ae.y,Ae.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:ze.device};Nn.report(ct),ee===2&&Nn.ready(),window.requestAnimationFrame(xe)};me("title"),window.requestAnimationFrame(xe)}function GP(){const n=il.useRef(null),e=il.useRef(!1);return il.useEffect(()=>{e.current||!n.current||(e.current=!0,HP(IP,n.current))},[]),ex.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}ry(document.getElementById("root")).render(ex.jsx(GP,{}));
