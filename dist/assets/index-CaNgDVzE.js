(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Lv={exports:{}},Tc={},Nv={exports:{}},ut={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ol=Symbol.for("react.element"),eS=Symbol.for("react.portal"),tS=Symbol.for("react.fragment"),nS=Symbol.for("react.strict_mode"),iS=Symbol.for("react.profiler"),rS=Symbol.for("react.provider"),sS=Symbol.for("react.context"),oS=Symbol.for("react.forward_ref"),aS=Symbol.for("react.suspense"),lS=Symbol.for("react.memo"),uS=Symbol.for("react.lazy"),zm=Symbol.iterator;function cS(n){return n===null||typeof n!="object"?null:(n=zm&&n[zm]||n["@@iterator"],typeof n=="function"?n:null)}var Iv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Dv=Object.assign,Uv={};function Co(n,e,t){this.props=n,this.context=e,this.refs=Uv,this.updater=t||Iv}Co.prototype.isReactComponent={};Co.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Co.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Ov(){}Ov.prototype=Co.prototype;function ap(n,e,t){this.props=n,this.context=e,this.refs=Uv,this.updater=t||Iv}var lp=ap.prototype=new Ov;lp.constructor=ap;Dv(lp,Co.prototype);lp.isPureReactComponent=!0;var Hm=Array.isArray,Fv=Object.prototype.hasOwnProperty,up={current:null},kv={key:!0,ref:!0,__self:!0,__source:!0};function Bv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Fv.call(e,i)&&!kv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ol,type:n,key:s,ref:o,props:r,_owner:up.current}}function fS(n,e){return{$$typeof:ol,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function cp(n){return typeof n=="object"&&n!==null&&n.$$typeof===ol}function hS(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Gm=/\/+/g;function Kc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?hS(""+n.key):e.toString(36)}function _u(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ol:case eS:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Kc(o,0):i,Hm(r)?(t="",n!=null&&(t=n.replace(Gm,"$&/")+"/"),_u(r,e,t,"",function(u){return u})):r!=null&&(cp(r)&&(r=fS(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Gm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Hm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Kc(s,a);o+=_u(s,e,t,l,r)}else if(l=cS(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Kc(s,a++),o+=_u(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function vl(n,e,t){if(n==null)return n;var i=[],r=0;return _u(n,i,"","",function(s){return e.call(t,s,r++)}),i}function dS(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Bn={current:null},xu={transition:null},pS={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:xu,ReactCurrentOwner:up};function zv(){throw Error("act(...) is not supported in production builds of React.")}ut.Children={map:vl,forEach:function(n,e,t){vl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return vl(n,function(){e++}),e},toArray:function(n){return vl(n,function(e){return e})||[]},only:function(n){if(!cp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ut.Component=Co;ut.Fragment=tS;ut.Profiler=iS;ut.PureComponent=ap;ut.StrictMode=nS;ut.Suspense=aS;ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pS;ut.act=zv;ut.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Dv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=up.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Fv.call(e,l)&&!kv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:ol,type:n.type,key:r,ref:s,props:i,_owner:o}};ut.createContext=function(n){return n={$$typeof:sS,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:rS,_context:n},n.Consumer=n};ut.createElement=Bv;ut.createFactory=function(n){var e=Bv.bind(null,n);return e.type=n,e};ut.createRef=function(){return{current:null}};ut.forwardRef=function(n){return{$$typeof:oS,render:n}};ut.isValidElement=cp;ut.lazy=function(n){return{$$typeof:uS,_payload:{_status:-1,_result:n},_init:dS}};ut.memo=function(n,e){return{$$typeof:lS,type:n,compare:e===void 0?null:e}};ut.startTransition=function(n){var e=xu.transition;xu.transition={};try{n()}finally{xu.transition=e}};ut.unstable_act=zv;ut.useCallback=function(n,e){return Bn.current.useCallback(n,e)};ut.useContext=function(n){return Bn.current.useContext(n)};ut.useDebugValue=function(){};ut.useDeferredValue=function(n){return Bn.current.useDeferredValue(n)};ut.useEffect=function(n,e){return Bn.current.useEffect(n,e)};ut.useId=function(){return Bn.current.useId()};ut.useImperativeHandle=function(n,e,t){return Bn.current.useImperativeHandle(n,e,t)};ut.useInsertionEffect=function(n,e){return Bn.current.useInsertionEffect(n,e)};ut.useLayoutEffect=function(n,e){return Bn.current.useLayoutEffect(n,e)};ut.useMemo=function(n,e){return Bn.current.useMemo(n,e)};ut.useReducer=function(n,e,t){return Bn.current.useReducer(n,e,t)};ut.useRef=function(n){return Bn.current.useRef(n)};ut.useState=function(n){return Bn.current.useState(n)};ut.useSyncExternalStore=function(n,e,t){return Bn.current.useSyncExternalStore(n,e,t)};ut.useTransition=function(){return Bn.current.useTransition()};ut.version="18.3.1";Nv.exports=ut;var ga=Nv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mS=ga,gS=Symbol.for("react.element"),vS=Symbol.for("react.fragment"),_S=Object.prototype.hasOwnProperty,xS=mS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,yS={key:!0,ref:!0,__self:!0,__source:!0};function Hv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)_S.call(e,i)&&!yS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:gS,type:n,key:s,ref:o,props:r,_owner:xS.current}}Tc.Fragment=vS;Tc.jsx=Hv;Tc.jsxs=Hv;Lv.exports=Tc;var Gv=Lv.exports;const yu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},SS="arcade-sdk",MS="arcade-host",Vv=2,vh=/^[a-z][a-z0-9-]{1,23}$/,Wv=4096;let Su={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:yu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Vm=!1,_h=new Set,xh="",yh=null,va=!1,Sh=null,aa=!1,Mu="",la=null;function ls(n){window.parent!==window&&window.parent.postMessage({ns:SS,v:Vv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==MS||e.v!==Vv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(_h=new Set(e.owned.filter(t=>typeof t=="string"&&vh.test(t))),typeof e.saved=="string"&&e.saved.length<=Wv&&(xh=e.saved),aa=e.store===!0,Mu=typeof e.coin=="string"&&vh.test(e.coin)?e.coin:"",la==null||la(),la=null):e.type==="continue"&&va&&yh?(va=!1,yh()):e.type==="pause"&&Sh&&Sh())});function ES(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);la=()=>{window.clearTimeout(t),e()},ls({type:"hello"})})}const yn={ready(){Vm||(Vm=!0,ls({type:"ready"}))},gameplayStart(){va=!1,ls({type:"gameplayStart"})},gameOver(n,e){va=!e,ls({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Su=n},owns(n){return _h.has(n)},setOwnedForPreview(n){_h=new Set(n.filter(e=>vh.test(e)))},onContinue(n){yh=n},onPause(n){Sh=n},hasStore(){return aa},hasContinue(){return aa&&Mu!==""},openStore(){aa&&ls({type:"store"})},offerContinue(){aa&&Mu&&va&&ls({type:"store",item:Mu})},loadSaved(){return xh},save(n){n.length>Wv||(xh=n,ls({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Su,stats:{...Su.stats},camera:[...Su.camera]}),writable:!1,configurable:!1});var Xv={exports:{}},si={},Yv={exports:{}},qv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(G,H){var W=G.length;G.push(H);e:for(;0<W;){var J=W-1>>>1,pe=G[J];if(0<r(pe,H))G[J]=H,G[W]=pe,W=J;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var H=G[0],W=G.pop();if(W!==H){G[0]=W;e:for(var J=0,pe=G.length,be=pe>>>1;J<be;){var Q=2*(J+1)-1,me=G[Q],Ee=Q+1,ue=G[Ee];if(0>r(me,W))Ee<pe&&0>r(ue,me)?(G[J]=ue,G[Ee]=W,J=Ee):(G[J]=me,G[Q]=W,J=Q);else if(Ee<pe&&0>r(ue,W))G[J]=ue,G[Ee]=W,J=Ee;else break e}}return H}function r(G,H){var W=G.sortIndex-H.sortIndex;return W!==0?W:G.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],f=1,c=null,h=3,p=!1,g=!1,S=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(G){for(var H=t(u);H!==null;){if(H.callback===null)i(u);else if(H.startTime<=G)i(u),H.sortIndex=H.expirationTime,e(l,H);else break;H=t(u)}}function x(G){if(S=!1,y(G),!g)if(t(l)!==null)g=!0,X(w);else{var H=t(u);H!==null&&k(x,H.startTime-G)}}function w(G,H){g=!1,S&&(S=!1,d(M),M=-1),p=!0;var W=h;try{for(y(H),c=t(l);c!==null&&(!(c.expirationTime>H)||G&&!R());){var J=c.callback;if(typeof J=="function"){c.callback=null,h=c.priorityLevel;var pe=J(c.expirationTime<=H);H=n.unstable_now(),typeof pe=="function"?c.callback=pe:c===t(l)&&i(l),y(H)}else i(l);c=t(l)}if(c!==null)var be=!0;else{var Q=t(u);Q!==null&&k(x,Q.startTime-H),be=!1}return be}finally{c=null,h=W,p=!1}}var E=!1,_=null,M=-1,D=5,b=-1;function R(){return!(n.unstable_now()-b<D)}function L(){if(_!==null){var G=n.unstable_now();b=G;var H=!0;try{H=_(!0,G)}finally{H?I():(E=!1,_=null)}}else E=!1}var I;if(typeof m=="function")I=function(){m(L)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,U=C.port2;C.port1.onmessage=L,I=function(){U.postMessage(null)}}else I=function(){v(L,0)};function X(G){_=G,E||(E=!0,I())}function k(G,H){M=v(function(){G(n.unstable_now())},H)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,X(w))},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(G){switch(h){case 1:case 2:case 3:var H=3;break;default:H=h}var W=h;h=H;try{return G()}finally{h=W}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(G,H){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var W=h;h=G;try{return H()}finally{h=W}},n.unstable_scheduleCallback=function(G,H,W){var J=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?J+W:J):W=J,G){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=W+pe,G={id:f++,callback:H,priorityLevel:G,startTime:W,expirationTime:pe,sortIndex:-1},W>J?(G.sortIndex=W,e(u,G),t(l)===null&&G===t(u)&&(S?(d(M),M=-1):S=!0,k(x,W-J))):(G.sortIndex=pe,e(l,G),g||p||(g=!0,X(w))),G},n.unstable_shouldYield=R,n.unstable_wrapCallback=function(G){var H=h;return function(){var W=h;h=H;try{return G.apply(this,arguments)}finally{h=W}}}})(qv);Yv.exports=qv;var wS=Yv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var TS=ga,ri=wS;function Se(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var $v=new Set,Na={};function Ts(n,e){mo(n,e),mo(n+"Capture",e)}function mo(n,e){for(Na[n]=e,n=0;n<e.length;n++)$v.add(e[n])}var pr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mh=Object.prototype.hasOwnProperty,AS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Wm={},Xm={};function bS(n){return Mh.call(Xm,n)?!0:Mh.call(Wm,n)?!1:AS.test(n)?Xm[n]=!0:(Wm[n]=!0,!1)}function RS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function CS(n,e,t,i){if(e===null||typeof e>"u"||RS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function zn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){mn[n]=new zn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];mn[e]=new zn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){mn[n]=new zn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){mn[n]=new zn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){mn[n]=new zn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){mn[n]=new zn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){mn[n]=new zn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){mn[n]=new zn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){mn[n]=new zn(n,5,!1,n.toLowerCase(),null,!1,!1)});var fp=/[\-:]([a-z])/g;function hp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(fp,hp);mn[e]=new zn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(fp,hp);mn[e]=new zn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(fp,hp);mn[e]=new zn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){mn[n]=new zn(n,1,!1,n.toLowerCase(),null,!1,!1)});mn.xlinkHref=new zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){mn[n]=new zn(n,1,!1,n.toLowerCase(),null,!0,!0)});function dp(n,e,t,i){var r=mn.hasOwnProperty(e)?mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(CS(e,t,r,i)&&(t=null),i||r===null?bS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var xr=TS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_l=Symbol.for("react.element"),$s=Symbol.for("react.portal"),Ks=Symbol.for("react.fragment"),pp=Symbol.for("react.strict_mode"),Eh=Symbol.for("react.profiler"),Kv=Symbol.for("react.provider"),Zv=Symbol.for("react.context"),mp=Symbol.for("react.forward_ref"),wh=Symbol.for("react.suspense"),Th=Symbol.for("react.suspense_list"),gp=Symbol.for("react.memo"),Cr=Symbol.for("react.lazy"),Jv=Symbol.for("react.offscreen"),Ym=Symbol.iterator;function ko(n){return n===null||typeof n!="object"?null:(n=Ym&&n[Ym]||n["@@iterator"],typeof n=="function"?n:null)}var zt=Object.assign,Zc;function ua(n){if(Zc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Zc=e&&e[1]||""}return`
`+Zc+n}var Jc=!1;function Qc(n,e){if(!n||Jc)return"";Jc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Jc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ua(n):""}function PS(n){switch(n.tag){case 5:return ua(n.type);case 16:return ua("Lazy");case 13:return ua("Suspense");case 19:return ua("SuspenseList");case 0:case 2:case 15:return n=Qc(n.type,!1),n;case 11:return n=Qc(n.type.render,!1),n;case 1:return n=Qc(n.type,!0),n;default:return""}}function Ah(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ks:return"Fragment";case $s:return"Portal";case Eh:return"Profiler";case pp:return"StrictMode";case wh:return"Suspense";case Th:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Zv:return(n.displayName||"Context")+".Consumer";case Kv:return(n._context.displayName||"Context")+".Provider";case mp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case gp:return e=n.displayName||null,e!==null?e:Ah(n.type)||"Memo";case Cr:e=n._payload,n=n._init;try{return Ah(n(e))}catch{}}return null}function LS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ah(e);case 8:return e===pp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Qv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function NS(n){var e=Qv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function xl(n){n._valueTracker||(n._valueTracker=NS(n))}function jv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Qv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Wu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function bh(n,e){var t=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function qm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Yr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function e_(n,e){e=e.checked,e!=null&&dp(n,"checked",e,!1)}function Rh(n,e){e_(n,e);var t=Yr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Ch(n,e.type,t):e.hasOwnProperty("defaultValue")&&Ch(n,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function $m(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Ch(n,e,t){(e!=="number"||Wu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ca=Array.isArray;function ao(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Yr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Ph(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Se(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Km(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Se(92));if(ca(t)){if(1<t.length)throw Error(Se(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Yr(t)}}function t_(n,e){var t=Yr(e.value),i=Yr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Zm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function n_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Lh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?n_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var yl,i_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(yl=yl||document.createElement("div"),yl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=yl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ia(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var _a={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},IS=["Webkit","ms","Moz","O"];Object.keys(_a).forEach(function(n){IS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),_a[e]=_a[n]})});function r_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||_a.hasOwnProperty(n)&&_a[n]?(""+e).trim():e+"px"}function s_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=r_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var DS=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Nh(n,e){if(e){if(DS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Se(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Se(62))}}function Ih(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dh=null;function vp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Uh=null,lo=null,uo=null;function Jm(n){if(n=ul(n)){if(typeof Uh!="function")throw Error(Se(280));var e=n.stateNode;e&&(e=Pc(e),Uh(n.stateNode,n.type,e))}}function o_(n){lo?uo?uo.push(n):uo=[n]:lo=n}function a_(){if(lo){var n=lo,e=uo;if(uo=lo=null,Jm(n),e)for(n=0;n<e.length;n++)Jm(e[n])}}function l_(n,e){return n(e)}function u_(){}var jc=!1;function c_(n,e,t){if(jc)return n(e,t);jc=!0;try{return l_(n,e,t)}finally{jc=!1,(lo!==null||uo!==null)&&(u_(),a_())}}function Da(n,e){var t=n.stateNode;if(t===null)return null;var i=Pc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Se(231,e,typeof t));return t}var Oh=!1;if(pr)try{var Bo={};Object.defineProperty(Bo,"passive",{get:function(){Oh=!0}}),window.addEventListener("test",Bo,Bo),window.removeEventListener("test",Bo,Bo)}catch{Oh=!1}function US(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(f){this.onError(f)}}var xa=!1,Xu=null,Yu=!1,Fh=null,OS={onError:function(n){xa=!0,Xu=n}};function FS(n,e,t,i,r,s,o,a,l){xa=!1,Xu=null,US.apply(OS,arguments)}function kS(n,e,t,i,r,s,o,a,l){if(FS.apply(this,arguments),xa){if(xa){var u=Xu;xa=!1,Xu=null}else throw Error(Se(198));Yu||(Yu=!0,Fh=u)}}function As(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function f_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Qm(n){if(As(n)!==n)throw Error(Se(188))}function BS(n){var e=n.alternate;if(!e){if(e=As(n),e===null)throw Error(Se(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Qm(r),n;if(s===i)return Qm(r),e;s=s.sibling}throw Error(Se(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Se(189))}}if(t.alternate!==i)throw Error(Se(190))}if(t.tag!==3)throw Error(Se(188));return t.stateNode.current===t?n:e}function h_(n){return n=BS(n),n!==null?d_(n):null}function d_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=d_(n);if(e!==null)return e;n=n.sibling}return null}var p_=ri.unstable_scheduleCallback,jm=ri.unstable_cancelCallback,zS=ri.unstable_shouldYield,HS=ri.unstable_requestPaint,Vt=ri.unstable_now,GS=ri.unstable_getCurrentPriorityLevel,_p=ri.unstable_ImmediatePriority,m_=ri.unstable_UserBlockingPriority,qu=ri.unstable_NormalPriority,VS=ri.unstable_LowPriority,g_=ri.unstable_IdlePriority,Ac=null,qi=null;function WS(n){if(qi&&typeof qi.onCommitFiberRoot=="function")try{qi.onCommitFiberRoot(Ac,n,void 0,(n.current.flags&128)===128)}catch{}}var Ni=Math.clz32?Math.clz32:qS,XS=Math.log,YS=Math.LN2;function qS(n){return n>>>=0,n===0?32:31-(XS(n)/YS|0)|0}var Sl=64,Ml=4194304;function fa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function $u(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=fa(a):(s&=o,s!==0&&(i=fa(s)))}else o=t&~r,o!==0?i=fa(o):s!==0&&(i=fa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ni(e),r=1<<t,i|=n[t],e&=~r;return i}function $S(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function KS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ni(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=$S(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function kh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function v_(){var n=Sl;return Sl<<=1,!(Sl&4194240)&&(Sl=64),n}function ef(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function al(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ni(e),n[e]=t}function ZS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ni(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function xp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ni(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Rt=0;function __(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var x_,yp,y_,S_,M_,Bh=!1,El=[],kr=null,Br=null,zr=null,Ua=new Map,Oa=new Map,Nr=[],JS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function e0(n,e){switch(n){case"focusin":case"focusout":kr=null;break;case"dragenter":case"dragleave":Br=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":Ua.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oa.delete(e.pointerId)}}function zo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ul(e),e!==null&&yp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function QS(n,e,t,i,r){switch(e){case"focusin":return kr=zo(kr,n,e,t,i,r),!0;case"dragenter":return Br=zo(Br,n,e,t,i,r),!0;case"mouseover":return zr=zo(zr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ua.set(s,zo(Ua.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Oa.set(s,zo(Oa.get(s)||null,n,e,t,i,r)),!0}return!1}function E_(n){var e=hs(n.target);if(e!==null){var t=As(e);if(t!==null){if(e=t.tag,e===13){if(e=f_(t),e!==null){n.blockedOn=e,M_(n.priority,function(){y_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Eu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=zh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Dh=i,t.target.dispatchEvent(i),Dh=null}else return e=ul(t),e!==null&&yp(e),n.blockedOn=t,!1;e.shift()}return!0}function t0(n,e,t){Eu(n)&&t.delete(e)}function jS(){Bh=!1,kr!==null&&Eu(kr)&&(kr=null),Br!==null&&Eu(Br)&&(Br=null),zr!==null&&Eu(zr)&&(zr=null),Ua.forEach(t0),Oa.forEach(t0)}function Ho(n,e){n.blockedOn===e&&(n.blockedOn=null,Bh||(Bh=!0,ri.unstable_scheduleCallback(ri.unstable_NormalPriority,jS)))}function Fa(n){function e(r){return Ho(r,n)}if(0<El.length){Ho(El[0],n);for(var t=1;t<El.length;t++){var i=El[t];i.blockedOn===n&&(i.blockedOn=null)}}for(kr!==null&&Ho(kr,n),Br!==null&&Ho(Br,n),zr!==null&&Ho(zr,n),Ua.forEach(e),Oa.forEach(e),t=0;t<Nr.length;t++)i=Nr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Nr.length&&(t=Nr[0],t.blockedOn===null);)E_(t),t.blockedOn===null&&Nr.shift()}var co=xr.ReactCurrentBatchConfig,Ku=!0;function eM(n,e,t,i){var r=Rt,s=co.transition;co.transition=null;try{Rt=1,Sp(n,e,t,i)}finally{Rt=r,co.transition=s}}function tM(n,e,t,i){var r=Rt,s=co.transition;co.transition=null;try{Rt=4,Sp(n,e,t,i)}finally{Rt=r,co.transition=s}}function Sp(n,e,t,i){if(Ku){var r=zh(n,e,t,i);if(r===null)ff(n,e,i,Zu,t),e0(n,i);else if(QS(r,n,e,t,i))i.stopPropagation();else if(e0(n,i),e&4&&-1<JS.indexOf(n)){for(;r!==null;){var s=ul(r);if(s!==null&&x_(s),s=zh(n,e,t,i),s===null&&ff(n,e,i,Zu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else ff(n,e,i,null,t)}}var Zu=null;function zh(n,e,t,i){if(Zu=null,n=vp(i),n=hs(n),n!==null)if(e=As(n),e===null)n=null;else if(t=e.tag,t===13){if(n=f_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Zu=n,null}function w_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(GS()){case _p:return 1;case m_:return 4;case qu:case VS:return 16;case g_:return 536870912;default:return 16}default:return 16}}var Dr=null,Mp=null,wu=null;function T_(){if(wu)return wu;var n,e=Mp,t=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return wu=r.slice(n,1<i?1-i:void 0)}function Tu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function wl(){return!0}function n0(){return!1}function oi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?wl:n0,this.isPropagationStopped=n0,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),e}var Po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ep=oi(Po),ll=zt({},Po,{view:0,detail:0}),nM=oi(ll),tf,nf,Go,bc=zt({},ll,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Go&&(Go&&n.type==="mousemove"?(tf=n.screenX-Go.screenX,nf=n.screenY-Go.screenY):nf=tf=0,Go=n),tf)},movementY:function(n){return"movementY"in n?n.movementY:nf}}),i0=oi(bc),iM=zt({},bc,{dataTransfer:0}),rM=oi(iM),sM=zt({},ll,{relatedTarget:0}),rf=oi(sM),oM=zt({},Po,{animationName:0,elapsedTime:0,pseudoElement:0}),aM=oi(oM),lM=zt({},Po,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),uM=oi(lM),cM=zt({},Po,{data:0}),r0=oi(cM),fM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=dM[n])?!!e[n]:!1}function wp(){return pM}var mM=zt({},ll,{key:function(n){if(n.key){var e=fM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Tu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?hM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wp,charCode:function(n){return n.type==="keypress"?Tu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Tu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),gM=oi(mM),vM=zt({},bc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),s0=oi(vM),_M=zt({},ll,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wp}),xM=oi(_M),yM=zt({},Po,{propertyName:0,elapsedTime:0,pseudoElement:0}),SM=oi(yM),MM=zt({},bc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),EM=oi(MM),wM=[9,13,27,32],Tp=pr&&"CompositionEvent"in window,ya=null;pr&&"documentMode"in document&&(ya=document.documentMode);var TM=pr&&"TextEvent"in window&&!ya,A_=pr&&(!Tp||ya&&8<ya&&11>=ya),o0=" ",a0=!1;function b_(n,e){switch(n){case"keyup":return wM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function R_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Zs=!1;function AM(n,e){switch(n){case"compositionend":return R_(e);case"keypress":return e.which!==32?null:(a0=!0,o0);case"textInput":return n=e.data,n===o0&&a0?null:n;default:return null}}function bM(n,e){if(Zs)return n==="compositionend"||!Tp&&b_(n,e)?(n=T_(),wu=Mp=Dr=null,Zs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return A_&&e.locale!=="ko"?null:e.data;default:return null}}var RM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function l0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!RM[n.type]:e==="textarea"}function C_(n,e,t,i){o_(i),e=Ju(e,"onChange"),0<e.length&&(t=new Ep("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Sa=null,ka=null;function CM(n){z_(n,0)}function Rc(n){var e=js(n);if(jv(e))return n}function PM(n,e){if(n==="change")return e}var P_=!1;if(pr){var sf;if(pr){var of="oninput"in document;if(!of){var u0=document.createElement("div");u0.setAttribute("oninput","return;"),of=typeof u0.oninput=="function"}sf=of}else sf=!1;P_=sf&&(!document.documentMode||9<document.documentMode)}function c0(){Sa&&(Sa.detachEvent("onpropertychange",L_),ka=Sa=null)}function L_(n){if(n.propertyName==="value"&&Rc(ka)){var e=[];C_(e,ka,n,vp(n)),c_(CM,e)}}function LM(n,e,t){n==="focusin"?(c0(),Sa=e,ka=t,Sa.attachEvent("onpropertychange",L_)):n==="focusout"&&c0()}function NM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Rc(ka)}function IM(n,e){if(n==="click")return Rc(e)}function DM(n,e){if(n==="input"||n==="change")return Rc(e)}function UM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ui=typeof Object.is=="function"?Object.is:UM;function Ba(n,e){if(Ui(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Mh.call(e,r)||!Ui(n[r],e[r]))return!1}return!0}function f0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function h0(n,e){var t=f0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=f0(t)}}function N_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?N_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function I_(){for(var n=window,e=Wu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Wu(n.document)}return e}function Ap(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function OM(n){var e=I_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&N_(t.ownerDocument.documentElement,t)){if(i!==null&&Ap(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=h0(t,s);var o=h0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var FM=pr&&"documentMode"in document&&11>=document.documentMode,Js=null,Hh=null,Ma=null,Gh=!1;function d0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Gh||Js==null||Js!==Wu(i)||(i=Js,"selectionStart"in i&&Ap(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ma&&Ba(Ma,i)||(Ma=i,i=Ju(Hh,"onSelect"),0<i.length&&(e=new Ep("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Js)))}function Tl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Qs={animationend:Tl("Animation","AnimationEnd"),animationiteration:Tl("Animation","AnimationIteration"),animationstart:Tl("Animation","AnimationStart"),transitionend:Tl("Transition","TransitionEnd")},af={},D_={};pr&&(D_=document.createElement("div").style,"AnimationEvent"in window||(delete Qs.animationend.animation,delete Qs.animationiteration.animation,delete Qs.animationstart.animation),"TransitionEvent"in window||delete Qs.transitionend.transition);function Cc(n){if(af[n])return af[n];if(!Qs[n])return n;var e=Qs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in D_)return af[n]=e[t];return n}var U_=Cc("animationend"),O_=Cc("animationiteration"),F_=Cc("animationstart"),k_=Cc("transitionend"),B_=new Map,p0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Kr(n,e){B_.set(n,e),Ts(e,[n])}for(var lf=0;lf<p0.length;lf++){var uf=p0[lf],kM=uf.toLowerCase(),BM=uf[0].toUpperCase()+uf.slice(1);Kr(kM,"on"+BM)}Kr(U_,"onAnimationEnd");Kr(O_,"onAnimationIteration");Kr(F_,"onAnimationStart");Kr("dblclick","onDoubleClick");Kr("focusin","onFocus");Kr("focusout","onBlur");Kr(k_,"onTransitionEnd");mo("onMouseEnter",["mouseout","mouseover"]);mo("onMouseLeave",["mouseout","mouseover"]);mo("onPointerEnter",["pointerout","pointerover"]);mo("onPointerLeave",["pointerout","pointerover"]);Ts("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ts("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ts("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ts("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ha="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ha));function m0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,kS(i,e,void 0,n),n.currentTarget=null}function z_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;m0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;m0(r,a,u),s=l}}}if(Yu)throw n=Fh,Yu=!1,Fh=null,n}function Nt(n,e){var t=e[qh];t===void 0&&(t=e[qh]=new Set);var i=n+"__bubble";t.has(i)||(H_(e,n,2,!1),t.add(i))}function cf(n,e,t){var i=0;e&&(i|=4),H_(t,n,i,e)}var Al="_reactListening"+Math.random().toString(36).slice(2);function za(n){if(!n[Al]){n[Al]=!0,$v.forEach(function(t){t!=="selectionchange"&&(zM.has(t)||cf(t,!1,n),cf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Al]||(e[Al]=!0,cf("selectionchange",!1,e))}}function H_(n,e,t,i){switch(w_(e)){case 1:var r=eM;break;case 4:r=tM;break;default:r=Sp}t=r.bind(null,e,t,n),r=void 0,!Oh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function ff(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=hs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}c_(function(){var u=s,f=vp(t),c=[];e:{var h=B_.get(n);if(h!==void 0){var p=Ep,g=n;switch(n){case"keypress":if(Tu(t)===0)break e;case"keydown":case"keyup":p=gM;break;case"focusin":g="focus",p=rf;break;case"focusout":g="blur",p=rf;break;case"beforeblur":case"afterblur":p=rf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=i0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=rM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=xM;break;case U_:case O_:case F_:p=aM;break;case k_:p=SM;break;case"scroll":p=nM;break;case"wheel":p=EM;break;case"copy":case"cut":case"paste":p=uM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=s0}var S=(e&4)!==0,v=!S&&n==="scroll",d=S?h!==null?h+"Capture":null:h;S=[];for(var m=u,y;m!==null;){y=m;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,d!==null&&(x=Da(m,d),x!=null&&S.push(Ha(m,x,y)))),v)break;m=m.return}0<S.length&&(h=new p(h,g,null,t,f),c.push({event:h,listeners:S}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==Dh&&(g=t.relatedTarget||t.fromElement)&&(hs(g)||g[mr]))break e;if((p||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?hs(g):null,g!==null&&(v=As(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(S=i0,x="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(S=s0,x="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?h:js(p),y=g==null?h:js(g),h=new S(x,m+"leave",p,t,f),h.target=v,h.relatedTarget=y,x=null,hs(f)===u&&(S=new S(d,m+"enter",g,t,f),S.target=y,S.relatedTarget=v,x=S),v=x,p&&g)t:{for(S=p,d=g,m=0,y=S;y;y=Cs(y))m++;for(y=0,x=d;x;x=Cs(x))y++;for(;0<m-y;)S=Cs(S),m--;for(;0<y-m;)d=Cs(d),y--;for(;m--;){if(S===d||d!==null&&S===d.alternate)break t;S=Cs(S),d=Cs(d)}S=null}else S=null;p!==null&&g0(c,h,p,S,!1),g!==null&&v!==null&&g0(c,v,g,S,!0)}}e:{if(h=u?js(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var w=PM;else if(l0(h))if(P_)w=DM;else{w=NM;var E=LM}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=IM);if(w&&(w=w(n,u))){C_(c,w,t,f);break e}E&&E(n,h,u),n==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&Ch(h,"number",h.value)}switch(E=u?js(u):window,n){case"focusin":(l0(E)||E.contentEditable==="true")&&(Js=E,Hh=u,Ma=null);break;case"focusout":Ma=Hh=Js=null;break;case"mousedown":Gh=!0;break;case"contextmenu":case"mouseup":case"dragend":Gh=!1,d0(c,t,f);break;case"selectionchange":if(FM)break;case"keydown":case"keyup":d0(c,t,f)}var _;if(Tp)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Zs?b_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(A_&&t.locale!=="ko"&&(Zs||M!=="onCompositionStart"?M==="onCompositionEnd"&&Zs&&(_=T_()):(Dr=f,Mp="value"in Dr?Dr.value:Dr.textContent,Zs=!0)),E=Ju(u,M),0<E.length&&(M=new r0(M,n,null,t,f),c.push({event:M,listeners:E}),_?M.data=_:(_=R_(t),_!==null&&(M.data=_)))),(_=TM?AM(n,t):bM(n,t))&&(u=Ju(u,"onBeforeInput"),0<u.length&&(f=new r0("onBeforeInput","beforeinput",null,t,f),c.push({event:f,listeners:u}),f.data=_))}z_(c,e)})}function Ha(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Ju(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Da(n,t),s!=null&&i.unshift(Ha(n,s,r)),s=Da(n,e),s!=null&&i.push(Ha(n,s,r))),n=n.return}return i}function Cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function g0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Da(t,s),l!=null&&o.unshift(Ha(t,l,a))):r||(l=Da(t,s),l!=null&&o.push(Ha(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var HM=/\r\n?/g,GM=/\u0000|\uFFFD/g;function v0(n){return(typeof n=="string"?n:""+n).replace(HM,`
`).replace(GM,"")}function bl(n,e,t){if(e=v0(e),v0(n)!==e&&t)throw Error(Se(425))}function Qu(){}var Vh=null,Wh=null;function Xh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Yh=typeof setTimeout=="function"?setTimeout:void 0,VM=typeof clearTimeout=="function"?clearTimeout:void 0,_0=typeof Promise=="function"?Promise:void 0,WM=typeof queueMicrotask=="function"?queueMicrotask:typeof _0<"u"?function(n){return _0.resolve(null).then(n).catch(XM)}:Yh;function XM(n){setTimeout(function(){throw n})}function hf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Fa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Fa(e)}function Hr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function x0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Lo=Math.random().toString(36).slice(2),Xi="__reactFiber$"+Lo,Ga="__reactProps$"+Lo,mr="__reactContainer$"+Lo,qh="__reactEvents$"+Lo,YM="__reactListeners$"+Lo,qM="__reactHandles$"+Lo;function hs(n){var e=n[Xi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[mr]||t[Xi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=x0(n);n!==null;){if(t=n[Xi])return t;n=x0(n)}return e}n=t,t=n.parentNode}return null}function ul(n){return n=n[Xi]||n[mr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function js(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Se(33))}function Pc(n){return n[Ga]||null}var $h=[],eo=-1;function Zr(n){return{current:n}}function It(n){0>eo||(n.current=$h[eo],$h[eo]=null,eo--)}function Lt(n,e){eo++,$h[eo]=n.current,n.current=e}var qr={},bn=Zr(qr),qn=Zr(!1),_s=qr;function go(n,e){var t=n.type.contextTypes;if(!t)return qr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function $n(n){return n=n.childContextTypes,n!=null}function ju(){It(qn),It(bn)}function y0(n,e,t){if(bn.current!==qr)throw Error(Se(168));Lt(bn,e),Lt(qn,t)}function G_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Se(108,LS(n)||"Unknown",r));return zt({},t,i)}function ec(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||qr,_s=bn.current,Lt(bn,n),Lt(qn,qn.current),!0}function S0(n,e,t){var i=n.stateNode;if(!i)throw Error(Se(169));t?(n=G_(n,e,_s),i.__reactInternalMemoizedMergedChildContext=n,It(qn),It(bn),Lt(bn,n)):It(qn),Lt(qn,t)}var sr=null,Lc=!1,df=!1;function V_(n){sr===null?sr=[n]:sr.push(n)}function $M(n){Lc=!0,V_(n)}function Jr(){if(!df&&sr!==null){df=!0;var n=0,e=Rt;try{var t=sr;for(Rt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}sr=null,Lc=!1}catch(r){throw sr!==null&&(sr=sr.slice(n+1)),p_(_p,Jr),r}finally{Rt=e,df=!1}}return null}var to=[],no=0,tc=null,nc=0,ui=[],ci=0,xs=null,ar=1,lr="";function us(n,e){to[no++]=nc,to[no++]=tc,tc=n,nc=e}function W_(n,e,t){ui[ci++]=ar,ui[ci++]=lr,ui[ci++]=xs,xs=n;var i=ar;n=lr;var r=32-Ni(i)-1;i&=~(1<<r),t+=1;var s=32-Ni(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ar=1<<32-Ni(e)+r|t<<r|i,lr=s+n}else ar=1<<s|t<<r|i,lr=n}function bp(n){n.return!==null&&(us(n,1),W_(n,1,0))}function Rp(n){for(;n===tc;)tc=to[--no],to[no]=null,nc=to[--no],to[no]=null;for(;n===xs;)xs=ui[--ci],ui[ci]=null,lr=ui[--ci],ui[ci]=null,ar=ui[--ci],ui[ci]=null}var ii=null,ni=null,Dt=!1,bi=null;function X_(n,e){var t=hi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function M0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ii=n,ni=Hr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ii=n,ni=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=xs!==null?{id:ar,overflow:lr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=hi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ii=n,ni=null,!0):!1;default:return!1}}function Kh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Zh(n){if(Dt){var e=ni;if(e){var t=e;if(!M0(n,e)){if(Kh(n))throw Error(Se(418));e=Hr(t.nextSibling);var i=ii;e&&M0(n,e)?X_(i,t):(n.flags=n.flags&-4097|2,Dt=!1,ii=n)}}else{if(Kh(n))throw Error(Se(418));n.flags=n.flags&-4097|2,Dt=!1,ii=n}}}function E0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ii=n}function Rl(n){if(n!==ii)return!1;if(!Dt)return E0(n),Dt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Xh(n.type,n.memoizedProps)),e&&(e=ni)){if(Kh(n))throw Y_(),Error(Se(418));for(;e;)X_(n,e),e=Hr(e.nextSibling)}if(E0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Se(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ni=Hr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ni=null}}else ni=ii?Hr(n.stateNode.nextSibling):null;return!0}function Y_(){for(var n=ni;n;)n=Hr(n.nextSibling)}function vo(){ni=ii=null,Dt=!1}function Cp(n){bi===null?bi=[n]:bi.push(n)}var KM=xr.ReactCurrentBatchConfig;function Vo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Se(309));var i=t.stateNode}if(!i)throw Error(Se(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Se(284));if(!t._owner)throw Error(Se(290,n))}return n}function Cl(n,e){throw n=Object.prototype.toString.call(e),Error(Se(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function w0(n){var e=n._init;return e(n._payload)}function q_(n){function e(d,m){if(n){var y=d.deletions;y===null?(d.deletions=[m],d.flags|=16):y.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=Xr(d,m),d.index=0,d.sibling=null,d}function s(d,m,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<m?(d.flags|=2,m):y):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,m,y,x){return m===null||m.tag!==6?(m=yf(y,d.mode,x),m.return=d,m):(m=r(m,y),m.return=d,m)}function l(d,m,y,x){var w=y.type;return w===Ks?f(d,m,y.props.children,x,y.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Cr&&w0(w)===m.type)?(x=r(m,y.props),x.ref=Vo(d,m,y),x.return=d,x):(x=Nu(y.type,y.key,y.props,null,d.mode,x),x.ref=Vo(d,m,y),x.return=d,x)}function u(d,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Sf(y,d.mode,x),m.return=d,m):(m=r(m,y.children||[]),m.return=d,m)}function f(d,m,y,x,w){return m===null||m.tag!==7?(m=gs(y,d.mode,x,w),m.return=d,m):(m=r(m,y),m.return=d,m)}function c(d,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=yf(""+m,d.mode,y),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case _l:return y=Nu(m.type,m.key,m.props,null,d.mode,y),y.ref=Vo(d,null,m),y.return=d,y;case $s:return m=Sf(m,d.mode,y),m.return=d,m;case Cr:var x=m._init;return c(d,x(m._payload),y)}if(ca(m)||ko(m))return m=gs(m,d.mode,y,null),m.return=d,m;Cl(d,m)}return null}function h(d,m,y,x){var w=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return w!==null?null:a(d,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _l:return y.key===w?l(d,m,y,x):null;case $s:return y.key===w?u(d,m,y,x):null;case Cr:return w=y._init,h(d,m,w(y._payload),x)}if(ca(y)||ko(y))return w!==null?null:f(d,m,y,x,null);Cl(d,y)}return null}function p(d,m,y,x,w){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(y)||null,a(m,d,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case _l:return d=d.get(x.key===null?y:x.key)||null,l(m,d,x,w);case $s:return d=d.get(x.key===null?y:x.key)||null,u(m,d,x,w);case Cr:var E=x._init;return p(d,m,y,E(x._payload),w)}if(ca(x)||ko(x))return d=d.get(y)||null,f(m,d,x,w,null);Cl(m,x)}return null}function g(d,m,y,x){for(var w=null,E=null,_=m,M=m=0,D=null;_!==null&&M<y.length;M++){_.index>M?(D=_,_=null):D=_.sibling;var b=h(d,_,y[M],x);if(b===null){_===null&&(_=D);break}n&&_&&b.alternate===null&&e(d,_),m=s(b,m,M),E===null?w=b:E.sibling=b,E=b,_=D}if(M===y.length)return t(d,_),Dt&&us(d,M),w;if(_===null){for(;M<y.length;M++)_=c(d,y[M],x),_!==null&&(m=s(_,m,M),E===null?w=_:E.sibling=_,E=_);return Dt&&us(d,M),w}for(_=i(d,_);M<y.length;M++)D=p(_,d,M,y[M],x),D!==null&&(n&&D.alternate!==null&&_.delete(D.key===null?M:D.key),m=s(D,m,M),E===null?w=D:E.sibling=D,E=D);return n&&_.forEach(function(R){return e(d,R)}),Dt&&us(d,M),w}function S(d,m,y,x){var w=ko(y);if(typeof w!="function")throw Error(Se(150));if(y=w.call(y),y==null)throw Error(Se(151));for(var E=w=null,_=m,M=m=0,D=null,b=y.next();_!==null&&!b.done;M++,b=y.next()){_.index>M?(D=_,_=null):D=_.sibling;var R=h(d,_,b.value,x);if(R===null){_===null&&(_=D);break}n&&_&&R.alternate===null&&e(d,_),m=s(R,m,M),E===null?w=R:E.sibling=R,E=R,_=D}if(b.done)return t(d,_),Dt&&us(d,M),w;if(_===null){for(;!b.done;M++,b=y.next())b=c(d,b.value,x),b!==null&&(m=s(b,m,M),E===null?w=b:E.sibling=b,E=b);return Dt&&us(d,M),w}for(_=i(d,_);!b.done;M++,b=y.next())b=p(_,d,M,b.value,x),b!==null&&(n&&b.alternate!==null&&_.delete(b.key===null?M:b.key),m=s(b,m,M),E===null?w=b:E.sibling=b,E=b);return n&&_.forEach(function(L){return e(d,L)}),Dt&&us(d,M),w}function v(d,m,y,x){if(typeof y=="object"&&y!==null&&y.type===Ks&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case _l:e:{for(var w=y.key,E=m;E!==null;){if(E.key===w){if(w=y.type,w===Ks){if(E.tag===7){t(d,E.sibling),m=r(E,y.props.children),m.return=d,d=m;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Cr&&w0(w)===E.type){t(d,E.sibling),m=r(E,y.props),m.ref=Vo(d,E,y),m.return=d,d=m;break e}t(d,E);break}else e(d,E);E=E.sibling}y.type===Ks?(m=gs(y.props.children,d.mode,x,y.key),m.return=d,d=m):(x=Nu(y.type,y.key,y.props,null,d.mode,x),x.ref=Vo(d,m,y),x.return=d,d=x)}return o(d);case $s:e:{for(E=y.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){t(d,m.sibling),m=r(m,y.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=Sf(y,d.mode,x),m.return=d,d=m}return o(d);case Cr:return E=y._init,v(d,m,E(y._payload),x)}if(ca(y))return g(d,m,y,x);if(ko(y))return S(d,m,y,x);Cl(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(t(d,m.sibling),m=r(m,y),m.return=d,d=m):(t(d,m),m=yf(y,d.mode,x),m.return=d,d=m),o(d)):t(d,m)}return v}var _o=q_(!0),$_=q_(!1),ic=Zr(null),rc=null,io=null,Pp=null;function Lp(){Pp=io=rc=null}function Np(n){var e=ic.current;It(ic),n._currentValue=e}function Jh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function fo(n,e){rc=n,Pp=io=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Vn=!0),n.firstContext=null)}function mi(n){var e=n._currentValue;if(Pp!==n)if(n={context:n,memoizedValue:e,next:null},io===null){if(rc===null)throw Error(Se(308));io=n,rc.dependencies={lanes:0,firstContext:n}}else io=io.next=n;return e}var ds=null;function Ip(n){ds===null?ds=[n]:ds.push(n)}function K_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Ip(e)):(t.next=r.next,r.next=t),e.interleaved=t,gr(n,i)}function gr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Pr=!1;function Dp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Z_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Gr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,St&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,gr(n,t)}return r=i.interleaved,r===null?(e.next=e,Ip(i)):(e.next=r.next,r.next=e),i.interleaved=e,gr(n,t)}function Au(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,xp(n,t)}}function T0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function sc(n,e,t,i){var r=n.updateQueue;Pr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var f=n.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(s!==null){var c=r.baseState;o=0,f=u=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){f!==null&&(f=f.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,S=a;switch(h=e,p=t,S.tag){case 1:if(g=S.payload,typeof g=="function"){c=g.call(p,c,h);break e}c=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,h=typeof g=="function"?g.call(p,c,h):g,h==null)break e;c=zt({},c,h);break e;case 2:Pr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=p,l=c):f=f.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(f===null&&(l=c),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ss|=o,n.lanes=o,n.memoizedState=c}}function A0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Se(191,r));r.call(i)}}}var cl={},$i=Zr(cl),Va=Zr(cl),Wa=Zr(cl);function ps(n){if(n===cl)throw Error(Se(174));return n}function Up(n,e){switch(Lt(Wa,e),Lt(Va,n),Lt($i,cl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Lh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Lh(e,n)}It($i),Lt($i,e)}function xo(){It($i),It(Va),It(Wa)}function J_(n){ps(Wa.current);var e=ps($i.current),t=Lh(e,n.type);e!==t&&(Lt(Va,n),Lt($i,t))}function Op(n){Va.current===n&&(It($i),It(Va))}var Ot=Zr(0);function oc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var pf=[];function Fp(){for(var n=0;n<pf.length;n++)pf[n]._workInProgressVersionPrimary=null;pf.length=0}var bu=xr.ReactCurrentDispatcher,mf=xr.ReactCurrentBatchConfig,ys=0,Bt=null,Zt=null,sn=null,ac=!1,Ea=!1,Xa=0,ZM=0;function Sn(){throw Error(Se(321))}function kp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ui(n[t],e[t]))return!1;return!0}function Bp(n,e,t,i,r,s){if(ys=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,bu.current=n===null||n.memoizedState===null?e1:t1,n=t(i,r),Ea){s=0;do{if(Ea=!1,Xa=0,25<=s)throw Error(Se(301));s+=1,sn=Zt=null,e.updateQueue=null,bu.current=n1,n=t(i,r)}while(Ea)}if(bu.current=lc,e=Zt!==null&&Zt.next!==null,ys=0,sn=Zt=Bt=null,ac=!1,e)throw Error(Se(300));return n}function zp(){var n=Xa!==0;return Xa=0,n}function Gi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Bt.memoizedState=sn=n:sn=sn.next=n,sn}function gi(){if(Zt===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=Zt.next;var e=sn===null?Bt.memoizedState:sn.next;if(e!==null)sn=e,Zt=n;else{if(n===null)throw Error(Se(310));Zt=n,n={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},sn===null?Bt.memoizedState=sn=n:sn=sn.next=n}return sn}function Ya(n,e){return typeof e=="function"?e(n):e}function gf(n){var e=gi(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=Zt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var f=u.lane;if((ys&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var c={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=c,o=i):l=l.next=c,Bt.lanes|=f,Ss|=f}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ui(i,e.memoizedState)||(Vn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Bt.lanes|=s,Ss|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function vf(n){var e=gi(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ui(s,e.memoizedState)||(Vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Q_(){}function j_(n,e){var t=Bt,i=gi(),r=e(),s=!Ui(i.memoizedState,r);if(s&&(i.memoizedState=r,Vn=!0),i=i.queue,Hp(nx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||sn!==null&&sn.memoizedState.tag&1){if(t.flags|=2048,qa(9,tx.bind(null,t,i,r,e),void 0,null),on===null)throw Error(Se(349));ys&30||ex(t,e,r)}return r}function ex(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function tx(n,e,t,i){e.value=t,e.getSnapshot=i,ix(e)&&rx(n)}function nx(n,e,t){return t(function(){ix(e)&&rx(n)})}function ix(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ui(n,t)}catch{return!0}}function rx(n){var e=gr(n,1);e!==null&&Ii(e,n,1,-1)}function b0(n){var e=Gi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:n},e.queue=n,n=n.dispatch=jM.bind(null,Bt,n),[e.memoizedState,n]}function qa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function sx(){return gi().memoizedState}function Ru(n,e,t,i){var r=Gi();Bt.flags|=n,r.memoizedState=qa(1|e,t,void 0,i===void 0?null:i)}function Nc(n,e,t,i){var r=gi();i=i===void 0?null:i;var s=void 0;if(Zt!==null){var o=Zt.memoizedState;if(s=o.destroy,i!==null&&kp(i,o.deps)){r.memoizedState=qa(e,t,s,i);return}}Bt.flags|=n,r.memoizedState=qa(1|e,t,s,i)}function R0(n,e){return Ru(8390656,8,n,e)}function Hp(n,e){return Nc(2048,8,n,e)}function ox(n,e){return Nc(4,2,n,e)}function ax(n,e){return Nc(4,4,n,e)}function lx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function ux(n,e,t){return t=t!=null?t.concat([n]):null,Nc(4,4,lx.bind(null,e,n),t)}function Gp(){}function cx(n,e){var t=gi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&kp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function fx(n,e){var t=gi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&kp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function hx(n,e,t){return ys&21?(Ui(t,e)||(t=v_(),Bt.lanes|=t,Ss|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Vn=!0),n.memoizedState=t)}function JM(n,e){var t=Rt;Rt=t!==0&&4>t?t:4,n(!0);var i=mf.transition;mf.transition={};try{n(!1),e()}finally{Rt=t,mf.transition=i}}function dx(){return gi().memoizedState}function QM(n,e,t){var i=Wr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},px(n))mx(e,t);else if(t=K_(n,e,t,i),t!==null){var r=Dn();Ii(t,n,i,r),gx(t,e,i)}}function jM(n,e,t){var i=Wr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(px(n))mx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ui(a,o)){var l=e.interleaved;l===null?(r.next=r,Ip(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=K_(n,e,r,i),t!==null&&(r=Dn(),Ii(t,n,i,r),gx(t,e,i))}}function px(n){var e=n.alternate;return n===Bt||e!==null&&e===Bt}function mx(n,e){Ea=ac=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function gx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,xp(n,t)}}var lc={readContext:mi,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},e1={readContext:mi,useCallback:function(n,e){return Gi().memoizedState=[n,e===void 0?null:e],n},useContext:mi,useEffect:R0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Ru(4194308,4,lx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Ru(4194308,4,n,e)},useInsertionEffect:function(n,e){return Ru(4,2,n,e)},useMemo:function(n,e){var t=Gi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Gi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=QM.bind(null,Bt,n),[i.memoizedState,n]},useRef:function(n){var e=Gi();return n={current:n},e.memoizedState=n},useState:b0,useDebugValue:Gp,useDeferredValue:function(n){return Gi().memoizedState=n},useTransition:function(){var n=b0(!1),e=n[0];return n=JM.bind(null,n[1]),Gi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Bt,r=Gi();if(Dt){if(t===void 0)throw Error(Se(407));t=t()}else{if(t=e(),on===null)throw Error(Se(349));ys&30||ex(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,R0(nx.bind(null,i,s,n),[n]),i.flags|=2048,qa(9,tx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Gi(),e=on.identifierPrefix;if(Dt){var t=lr,i=ar;t=(i&~(1<<32-Ni(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Xa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=ZM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},t1={readContext:mi,useCallback:cx,useContext:mi,useEffect:Hp,useImperativeHandle:ux,useInsertionEffect:ox,useLayoutEffect:ax,useMemo:fx,useReducer:gf,useRef:sx,useState:function(){return gf(Ya)},useDebugValue:Gp,useDeferredValue:function(n){var e=gi();return hx(e,Zt.memoizedState,n)},useTransition:function(){var n=gf(Ya)[0],e=gi().memoizedState;return[n,e]},useMutableSource:Q_,useSyncExternalStore:j_,useId:dx,unstable_isNewReconciler:!1},n1={readContext:mi,useCallback:cx,useContext:mi,useEffect:Hp,useImperativeHandle:ux,useInsertionEffect:ox,useLayoutEffect:ax,useMemo:fx,useReducer:vf,useRef:sx,useState:function(){return vf(Ya)},useDebugValue:Gp,useDeferredValue:function(n){var e=gi();return Zt===null?e.memoizedState=n:hx(e,Zt.memoizedState,n)},useTransition:function(){var n=vf(Ya)[0],e=gi().memoizedState;return[n,e]},useMutableSource:Q_,useSyncExternalStore:j_,useId:dx,unstable_isNewReconciler:!1};function Ti(n,e){if(n&&n.defaultProps){e=zt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Qh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:zt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ic={isMounted:function(n){return(n=n._reactInternals)?As(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=Wr(n),s=cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Gr(n,s,r),e!==null&&(Ii(e,n,r,i),Au(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=Wr(n),s=cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Gr(n,s,r),e!==null&&(Ii(e,n,r,i),Au(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Dn(),i=Wr(n),r=cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Gr(n,r,i),e!==null&&(Ii(e,n,i,t),Au(e,n,i))}};function C0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ba(t,i)||!Ba(r,s):!0}function vx(n,e,t){var i=!1,r=qr,s=e.contextType;return typeof s=="object"&&s!==null?s=mi(s):(r=$n(e)?_s:bn.current,i=e.contextTypes,s=(i=i!=null)?go(n,r):qr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ic,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function P0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Ic.enqueueReplaceState(e,e.state,null)}function jh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Dp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=mi(s):(s=$n(e)?_s:bn.current,r.context=go(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Qh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ic.enqueueReplaceState(r,r.state,null),sc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function yo(n,e){try{var t="",i=e;do t+=PS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function _f(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function ed(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var i1=typeof WeakMap=="function"?WeakMap:Map;function _x(n,e,t){t=cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){cc||(cc=!0,cd=i),ed(n,e)},t}function xx(n,e,t){t=cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){ed(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){ed(n,e),typeof i!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function L0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new i1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=v1.bind(null,n,e,t),e.then(n,n))}function N0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function I0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=cr(-1,1),e.tag=2,Gr(t,e,1))),t.lanes|=1),n)}var r1=xr.ReactCurrentOwner,Vn=!1;function Nn(n,e,t,i){e.child=n===null?$_(e,null,t,i):_o(e,n.child,t,i)}function D0(n,e,t,i,r){t=t.render;var s=e.ref;return fo(e,r),i=Bp(n,e,t,i,s,r),t=zp(),n!==null&&!Vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,vr(n,e,r)):(Dt&&t&&bp(e),e.flags|=1,Nn(n,e,i,r),e.child)}function U0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Zp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,yx(n,e,s,i,r)):(n=Nu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ba,t(o,i)&&n.ref===e.ref)return vr(n,e,r)}return e.flags|=1,n=Xr(s,i),n.ref=e.ref,n.return=e,e.child=n}function yx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ba(s,i)&&n.ref===e.ref)if(Vn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Vn=!0);else return e.lanes=n.lanes,vr(n,e,r)}return td(n,e,t,i,r)}function Sx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(so,jn),jn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Lt(so,jn),jn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Lt(so,jn),jn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Lt(so,jn),jn|=i;return Nn(n,e,r,t),e.child}function Mx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function td(n,e,t,i,r){var s=$n(t)?_s:bn.current;return s=go(e,s),fo(e,r),t=Bp(n,e,t,i,s,r),i=zp(),n!==null&&!Vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,vr(n,e,r)):(Dt&&i&&bp(e),e.flags|=1,Nn(n,e,t,r),e.child)}function O0(n,e,t,i,r){if($n(t)){var s=!0;ec(e)}else s=!1;if(fo(e,r),e.stateNode===null)Cu(n,e),vx(e,t,i),jh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=mi(u):(u=$n(t)?_s:bn.current,u=go(e,u));var f=t.getDerivedStateFromProps,c=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&P0(e,o,i,u),Pr=!1;var h=e.memoizedState;o.state=h,sc(e,i,o,r),l=e.memoizedState,a!==i||h!==l||qn.current||Pr?(typeof f=="function"&&(Qh(e,t,f,i),l=e.memoizedState),(a=Pr||C0(e,t,a,i,h,l,u))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Z_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ti(e.type,a),o.props=u,c=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=mi(l):(l=$n(t)?_s:bn.current,l=go(e,l));var p=t.getDerivedStateFromProps;(f=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==c||h!==l)&&P0(e,o,i,l),Pr=!1,h=e.memoizedState,o.state=h,sc(e,i,o,r);var g=e.memoizedState;a!==c||h!==g||qn.current||Pr?(typeof p=="function"&&(Qh(e,t,p,i),g=e.memoizedState),(u=Pr||C0(e,t,u,i,h,g,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return nd(n,e,t,i,s,r)}function nd(n,e,t,i,r,s){Mx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&S0(e,t,!1),vr(n,e,s);i=e.stateNode,r1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=_o(e,n.child,null,s),e.child=_o(e,null,a,s)):Nn(n,e,a,s),e.memoizedState=i.state,r&&S0(e,t,!0),e.child}function Ex(n){var e=n.stateNode;e.pendingContext?y0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&y0(n,e.context,!1),Up(n,e.containerInfo)}function F0(n,e,t,i,r){return vo(),Cp(r),e.flags|=256,Nn(n,e,t,i),e.child}var id={dehydrated:null,treeContext:null,retryLane:0};function rd(n){return{baseLanes:n,cachePool:null,transitions:null}}function wx(n,e,t){var i=e.pendingProps,r=Ot.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Lt(Ot,r&1),n===null)return Zh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Oc(o,i,0,null),n=gs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=rd(t),e.memoizedState=id,n):Vp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return s1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Xr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Xr(a,s):(s=gs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?rd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=id,i}return s=n.child,n=s.sibling,i=Xr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Vp(n,e){return e=Oc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Pl(n,e,t,i){return i!==null&&Cp(i),_o(e,n.child,null,t),n=Vp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function s1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=_f(Error(Se(422))),Pl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Oc({mode:"visible",children:i.children},r,0,null),s=gs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&_o(e,n.child,null,o),e.child.memoizedState=rd(o),e.memoizedState=id,s);if(!(e.mode&1))return Pl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Se(419)),i=_f(s,i,void 0),Pl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Vn||a){if(i=on,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,gr(n,r),Ii(i,n,r,-1))}return Kp(),i=_f(Error(Se(421))),Pl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=_1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ni=Hr(r.nextSibling),ii=e,Dt=!0,bi=null,n!==null&&(ui[ci++]=ar,ui[ci++]=lr,ui[ci++]=xs,ar=n.id,lr=n.overflow,xs=e),e=Vp(e,i.children),e.flags|=4096,e)}function k0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Jh(n.return,e,t)}function xf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Tx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(n,e,i.children,t),i=Ot.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&k0(n,t,e);else if(n.tag===19)k0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Lt(Ot,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&oc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),xf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&oc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}xf(e,!0,t,null,s);break;case"together":xf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Cu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function vr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ss|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Se(153));if(e.child!==null){for(n=e.child,t=Xr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Xr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function o1(n,e,t){switch(e.tag){case 3:Ex(e),vo();break;case 5:J_(e);break;case 1:$n(e.type)&&ec(e);break;case 4:Up(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Lt(ic,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(Ot,Ot.current&1),e.flags|=128,null):t&e.child.childLanes?wx(n,e,t):(Lt(Ot,Ot.current&1),n=vr(n,e,t),n!==null?n.sibling:null);Lt(Ot,Ot.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Tx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Lt(Ot,Ot.current),i)break;return null;case 22:case 23:return e.lanes=0,Sx(n,e,t)}return vr(n,e,t)}var Ax,sd,bx,Rx;Ax=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};sd=function(){};bx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ps($i.current);var s=null;switch(t){case"input":r=bh(n,r),i=bh(n,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=Ph(n,r),i=Ph(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Qu)}Nh(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Na.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Na.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Nt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Rx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Wo(n,e){if(!Dt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Mn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function a1(n,e,t){var i=e.pendingProps;switch(Rp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(e),null;case 1:return $n(e.type)&&ju(),Mn(e),null;case 3:return i=e.stateNode,xo(),It(qn),It(bn),Fp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Rl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,bi!==null&&(dd(bi),bi=null))),sd(n,e),Mn(e),null;case 5:Op(e);var r=ps(Wa.current);if(t=e.type,n!==null&&e.stateNode!=null)bx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Se(166));return Mn(e),null}if(n=ps($i.current),Rl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Xi]=e,i[Ga]=s,n=(e.mode&1)!==0,t){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<ha.length;r++)Nt(ha[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":qm(i,s),Nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Nt("invalid",i);break;case"textarea":Km(i,s),Nt("invalid",i)}Nh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,n),r=["children",""+a]):Na.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Nt("scroll",i)}switch(t){case"input":xl(i),$m(i,s,!0);break;case"textarea":xl(i),Zm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Qu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=n_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Xi]=e,n[Ga]=i,Ax(n,e,!1,!1),e.stateNode=n;e:{switch(o=Ih(t,i),t){case"dialog":Nt("cancel",n),Nt("close",n),r=i;break;case"iframe":case"object":case"embed":Nt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ha.length;r++)Nt(ha[r],n);r=i;break;case"source":Nt("error",n),r=i;break;case"img":case"image":case"link":Nt("error",n),Nt("load",n),r=i;break;case"details":Nt("toggle",n),r=i;break;case"input":qm(n,i),r=bh(n,i),Nt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),Nt("invalid",n);break;case"textarea":Km(n,i),r=Ph(n,i),Nt("invalid",n);break;default:r=i}Nh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?s_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&i_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ia(n,l):typeof l=="number"&&Ia(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Na.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Nt("scroll",n):l!=null&&dp(n,s,l,o))}switch(t){case"input":xl(n),$m(n,i,!1);break;case"textarea":xl(n),Zm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Yr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?ao(n,!!i.multiple,s,!1):i.defaultValue!=null&&ao(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Qu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Mn(e),null;case 6:if(n&&e.stateNode!=null)Rx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Se(166));if(t=ps(Wa.current),ps($i.current),Rl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Xi]=e,(s=i.nodeValue!==t)&&(n=ii,n!==null))switch(n.tag){case 3:bl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&bl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Xi]=e,e.stateNode=i}return Mn(e),null;case 13:if(It(Ot),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Dt&&ni!==null&&e.mode&1&&!(e.flags&128))Y_(),vo(),e.flags|=98560,s=!1;else if(s=Rl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Se(317));s[Xi]=e}else vo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Mn(e),s=!1}else bi!==null&&(dd(bi),bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ot.current&1?Qt===0&&(Qt=3):Kp())),e.updateQueue!==null&&(e.flags|=4),Mn(e),null);case 4:return xo(),sd(n,e),n===null&&za(e.stateNode.containerInfo),Mn(e),null;case 10:return Np(e.type._context),Mn(e),null;case 17:return $n(e.type)&&ju(),Mn(e),null;case 19:if(It(Ot),s=e.memoizedState,s===null)return Mn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Wo(s,!1);else{if(Qt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=oc(n),o!==null){for(e.flags|=128,Wo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Lt(Ot,Ot.current&1|2),e.child}n=n.sibling}s.tail!==null&&Vt()>So&&(e.flags|=128,i=!0,Wo(s,!1),e.lanes=4194304)}else{if(!i)if(n=oc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Wo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Dt)return Mn(e),null}else 2*Vt()-s.renderingStartTime>So&&t!==1073741824&&(e.flags|=128,i=!0,Wo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Vt(),e.sibling=null,t=Ot.current,Lt(Ot,i?t&1|2:t&1),e):(Mn(e),null);case 22:case 23:return $p(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?jn&1073741824&&(Mn(e),e.subtreeFlags&6&&(e.flags|=8192)):Mn(e),null;case 24:return null;case 25:return null}throw Error(Se(156,e.tag))}function l1(n,e){switch(Rp(e),e.tag){case 1:return $n(e.type)&&ju(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return xo(),It(qn),It(bn),Fp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Op(e),null;case 13:if(It(Ot),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Se(340));vo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return It(Ot),null;case 4:return xo(),null;case 10:return Np(e.type._context),null;case 22:case 23:return $p(),null;case 24:return null;default:return null}}var Ll=!1,Tn=!1,u1=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function ro(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Gt(n,e,i)}else t.current=null}function od(n,e,t){try{t()}catch(i){Gt(n,e,i)}}var B0=!1;function c1(n,e){if(Vh=Ku,n=I_(),Ap(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,f=0,c=n,h=null;t:for(;;){for(var p;c!==t||r!==0&&c.nodeType!==3||(a=o+r),c!==s||i!==0&&c.nodeType!==3||(l=o+i),c.nodeType===3&&(o+=c.nodeValue.length),(p=c.firstChild)!==null;)h=c,c=p;for(;;){if(c===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++f===i&&(l=o),(p=c.nextSibling)!==null)break;c=h,h=c.parentNode}c=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Wh={focusedElem:n,selectionRange:t},Ku=!1,Oe=e;Oe!==null;)if(e=Oe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Oe=n;else for(;Oe!==null;){e=Oe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var S=g.memoizedProps,v=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?S:Ti(e.type,S),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Se(163))}}catch(x){Gt(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,Oe=n;break}Oe=e.return}return g=B0,B0=!1,g}function wa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&od(e,t,s)}r=r.next}while(r!==i)}}function Dc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function ad(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Cx(n){var e=n.alternate;e!==null&&(n.alternate=null,Cx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Xi],delete e[Ga],delete e[qh],delete e[YM],delete e[qM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Px(n){return n.tag===5||n.tag===3||n.tag===4}function z0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Px(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ld(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Qu));else if(i!==4&&(n=n.child,n!==null))for(ld(n,e,t),n=n.sibling;n!==null;)ld(n,e,t),n=n.sibling}function ud(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(ud(n,e,t),n=n.sibling;n!==null;)ud(n,e,t),n=n.sibling}var fn=null,Ai=!1;function Mr(n,e,t){for(t=t.child;t!==null;)Lx(n,e,t),t=t.sibling}function Lx(n,e,t){if(qi&&typeof qi.onCommitFiberUnmount=="function")try{qi.onCommitFiberUnmount(Ac,t)}catch{}switch(t.tag){case 5:Tn||ro(t,e);case 6:var i=fn,r=Ai;fn=null,Mr(n,e,t),fn=i,Ai=r,fn!==null&&(Ai?(n=fn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):fn.removeChild(t.stateNode));break;case 18:fn!==null&&(Ai?(n=fn,t=t.stateNode,n.nodeType===8?hf(n.parentNode,t):n.nodeType===1&&hf(n,t),Fa(n)):hf(fn,t.stateNode));break;case 4:i=fn,r=Ai,fn=t.stateNode.containerInfo,Ai=!0,Mr(n,e,t),fn=i,Ai=r;break;case 0:case 11:case 14:case 15:if(!Tn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&od(t,e,o),r=r.next}while(r!==i)}Mr(n,e,t);break;case 1:if(!Tn&&(ro(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Gt(t,e,a)}Mr(n,e,t);break;case 21:Mr(n,e,t);break;case 22:t.mode&1?(Tn=(i=Tn)||t.memoizedState!==null,Mr(n,e,t),Tn=i):Mr(n,e,t);break;default:Mr(n,e,t)}}function H0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new u1),e.forEach(function(i){var r=x1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Si(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:fn=a.stateNode,Ai=!1;break e;case 3:fn=a.stateNode.containerInfo,Ai=!0;break e;case 4:fn=a.stateNode.containerInfo,Ai=!0;break e}a=a.return}if(fn===null)throw Error(Se(160));Lx(s,o,r),fn=null,Ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Gt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Nx(e,n),e=e.sibling}function Nx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Si(e,n),Bi(n),i&4){try{wa(3,n,n.return),Dc(3,n)}catch(S){Gt(n,n.return,S)}try{wa(5,n,n.return)}catch(S){Gt(n,n.return,S)}}break;case 1:Si(e,n),Bi(n),i&512&&t!==null&&ro(t,t.return);break;case 5:if(Si(e,n),Bi(n),i&512&&t!==null&&ro(t,t.return),n.flags&32){var r=n.stateNode;try{Ia(r,"")}catch(S){Gt(n,n.return,S)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&e_(r,s),Ih(a,o);var u=Ih(a,s);for(o=0;o<l.length;o+=2){var f=l[o],c=l[o+1];f==="style"?s_(r,c):f==="dangerouslySetInnerHTML"?i_(r,c):f==="children"?Ia(r,c):dp(r,f,c,u)}switch(a){case"input":Rh(r,s);break;case"textarea":t_(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ao(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?ao(r,!!s.multiple,s.defaultValue,!0):ao(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ga]=s}catch(S){Gt(n,n.return,S)}}break;case 6:if(Si(e,n),Bi(n),i&4){if(n.stateNode===null)throw Error(Se(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(S){Gt(n,n.return,S)}}break;case 3:if(Si(e,n),Bi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Fa(e.containerInfo)}catch(S){Gt(n,n.return,S)}break;case 4:Si(e,n),Bi(n);break;case 13:Si(e,n),Bi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Yp=Vt())),i&4&&H0(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(Tn=(u=Tn)||f,Si(e,n),Tn=u):Si(e,n),Bi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!f&&n.mode&1)for(Oe=n,f=n.child;f!==null;){for(c=Oe=f;Oe!==null;){switch(h=Oe,p=h.child,h.tag){case 0:case 11:case 14:case 15:wa(4,h,h.return);break;case 1:ro(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(S){Gt(i,t,S)}}break;case 5:ro(h,h.return);break;case 22:if(h.memoizedState!==null){V0(c);continue}}p!==null?(p.return=h,Oe=p):V0(c)}f=f.sibling}e:for(f=null,c=n;;){if(c.tag===5){if(f===null){f=c;try{r=c.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=c.stateNode,l=c.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=r_("display",o))}catch(S){Gt(n,n.return,S)}}}else if(c.tag===6){if(f===null)try{c.stateNode.nodeValue=u?"":c.memoizedProps}catch(S){Gt(n,n.return,S)}}else if((c.tag!==22&&c.tag!==23||c.memoizedState===null||c===n)&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===n)break e;for(;c.sibling===null;){if(c.return===null||c.return===n)break e;f===c&&(f=null),c=c.return}f===c&&(f=null),c.sibling.return=c.return,c=c.sibling}}break;case 19:Si(e,n),Bi(n),i&4&&H0(n);break;case 21:break;default:Si(e,n),Bi(n)}}function Bi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Px(t)){var i=t;break e}t=t.return}throw Error(Se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ia(r,""),i.flags&=-33);var s=z0(n);ud(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=z0(n);ld(n,a,o);break;default:throw Error(Se(161))}}catch(l){Gt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function f1(n,e,t){Oe=n,Ix(n)}function Ix(n,e,t){for(var i=(n.mode&1)!==0;Oe!==null;){var r=Oe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ll;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Tn;a=Ll;var u=Tn;if(Ll=o,(Tn=l)&&!u)for(Oe=r;Oe!==null;)o=Oe,l=o.child,o.tag===22&&o.memoizedState!==null?W0(r):l!==null?(l.return=o,Oe=l):W0(r);for(;s!==null;)Oe=s,Ix(s),s=s.sibling;Oe=r,Ll=a,Tn=u}G0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Oe=s):G0(n)}}function G0(n){for(;Oe!==null;){var e=Oe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Tn||Dc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Tn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ti(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&A0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}A0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var c=f.dehydrated;c!==null&&Fa(c)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Se(163))}Tn||e.flags&512&&ad(e)}catch(h){Gt(e,e.return,h)}}if(e===n){Oe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function V0(n){for(;Oe!==null;){var e=Oe;if(e===n){Oe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function W0(n){for(;Oe!==null;){var e=Oe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Dc(4,e)}catch(l){Gt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Gt(e,r,l)}}var s=e.return;try{ad(e)}catch(l){Gt(e,s,l)}break;case 5:var o=e.return;try{ad(e)}catch(l){Gt(e,o,l)}}}catch(l){Gt(e,e.return,l)}if(e===n){Oe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Oe=a;break}Oe=e.return}}var h1=Math.ceil,uc=xr.ReactCurrentDispatcher,Wp=xr.ReactCurrentOwner,di=xr.ReactCurrentBatchConfig,St=0,on=null,qt=null,pn=0,jn=0,so=Zr(0),Qt=0,$a=null,Ss=0,Uc=0,Xp=0,Ta=null,Gn=null,Yp=0,So=1/0,rr=null,cc=!1,cd=null,Vr=null,Nl=!1,Ur=null,fc=0,Aa=0,fd=null,Pu=-1,Lu=0;function Dn(){return St&6?Vt():Pu!==-1?Pu:Pu=Vt()}function Wr(n){return n.mode&1?St&2&&pn!==0?pn&-pn:KM.transition!==null?(Lu===0&&(Lu=v_()),Lu):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:w_(n.type)),n):1}function Ii(n,e,t,i){if(50<Aa)throw Aa=0,fd=null,Error(Se(185));al(n,t,i),(!(St&2)||n!==on)&&(n===on&&(!(St&2)&&(Uc|=t),Qt===4&&Ir(n,pn)),Kn(n,i),t===1&&St===0&&!(e.mode&1)&&(So=Vt()+500,Lc&&Jr()))}function Kn(n,e){var t=n.callbackNode;KS(n,e);var i=$u(n,n===on?pn:0);if(i===0)t!==null&&jm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&jm(t),e===1)n.tag===0?$M(X0.bind(null,n)):V_(X0.bind(null,n)),WM(function(){!(St&6)&&Jr()}),t=null;else{switch(__(i)){case 1:t=_p;break;case 4:t=m_;break;case 16:t=qu;break;case 536870912:t=g_;break;default:t=qu}t=Hx(t,Dx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Dx(n,e){if(Pu=-1,Lu=0,St&6)throw Error(Se(327));var t=n.callbackNode;if(ho()&&n.callbackNode!==t)return null;var i=$u(n,n===on?pn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=hc(n,i);else{e=i;var r=St;St|=2;var s=Ox();(on!==n||pn!==e)&&(rr=null,So=Vt()+500,ms(n,e));do try{m1();break}catch(a){Ux(n,a)}while(!0);Lp(),uc.current=s,St=r,qt!==null?e=0:(on=null,pn=0,e=Qt)}if(e!==0){if(e===2&&(r=kh(n),r!==0&&(i=r,e=hd(n,r))),e===1)throw t=$a,ms(n,0),Ir(n,i),Kn(n,Vt()),t;if(e===6)Ir(n,i);else{if(r=n.current.alternate,!(i&30)&&!d1(r)&&(e=hc(n,i),e===2&&(s=kh(n),s!==0&&(i=s,e=hd(n,s))),e===1))throw t=$a,ms(n,0),Ir(n,i),Kn(n,Vt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Se(345));case 2:cs(n,Gn,rr);break;case 3:if(Ir(n,i),(i&130023424)===i&&(e=Yp+500-Vt(),10<e)){if($u(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Dn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Yh(cs.bind(null,n,Gn,rr),e);break}cs(n,Gn,rr);break;case 4:if(Ir(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ni(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*h1(i/1960))-i,10<i){n.timeoutHandle=Yh(cs.bind(null,n,Gn,rr),i);break}cs(n,Gn,rr);break;case 5:cs(n,Gn,rr);break;default:throw Error(Se(329))}}}return Kn(n,Vt()),n.callbackNode===t?Dx.bind(null,n):null}function hd(n,e){var t=Ta;return n.current.memoizedState.isDehydrated&&(ms(n,e).flags|=256),n=hc(n,e),n!==2&&(e=Gn,Gn=t,e!==null&&dd(e)),n}function dd(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function d1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ui(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(n,e){for(e&=~Xp,e&=~Uc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ni(e),i=1<<t;n[t]=-1,e&=~i}}function X0(n){if(St&6)throw Error(Se(327));ho();var e=$u(n,0);if(!(e&1))return Kn(n,Vt()),null;var t=hc(n,e);if(n.tag!==0&&t===2){var i=kh(n);i!==0&&(e=i,t=hd(n,i))}if(t===1)throw t=$a,ms(n,0),Ir(n,e),Kn(n,Vt()),t;if(t===6)throw Error(Se(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,cs(n,Gn,rr),Kn(n,Vt()),null}function qp(n,e){var t=St;St|=1;try{return n(e)}finally{St=t,St===0&&(So=Vt()+500,Lc&&Jr())}}function Ms(n){Ur!==null&&Ur.tag===0&&!(St&6)&&ho();var e=St;St|=1;var t=di.transition,i=Rt;try{if(di.transition=null,Rt=1,n)return n()}finally{Rt=i,di.transition=t,St=e,!(St&6)&&Jr()}}function $p(){jn=so.current,It(so)}function ms(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,VM(t)),qt!==null)for(t=qt.return;t!==null;){var i=t;switch(Rp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ju();break;case 3:xo(),It(qn),It(bn),Fp();break;case 5:Op(i);break;case 4:xo();break;case 13:It(Ot);break;case 19:It(Ot);break;case 10:Np(i.type._context);break;case 22:case 23:$p()}t=t.return}if(on=n,qt=n=Xr(n.current,null),pn=jn=e,Qt=0,$a=null,Xp=Uc=Ss=0,Gn=Ta=null,ds!==null){for(e=0;e<ds.length;e++)if(t=ds[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ds=null}return n}function Ux(n,e){do{var t=qt;try{if(Lp(),bu.current=lc,ac){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ac=!1}if(ys=0,sn=Zt=Bt=null,Ea=!1,Xa=0,Wp.current=null,t===null||t.return===null){Qt=1,$a=e,qt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=pn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,c=f.tag;if(!(f.mode&1)&&(c===0||c===11||c===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var p=N0(o);if(p!==null){p.flags&=-257,I0(p,o,a,s,e),p.mode&1&&L0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var S=new Set;S.add(l),e.updateQueue=S}else g.add(l);break e}else{if(!(e&1)){L0(s,u,e),Kp();break e}l=Error(Se(426))}}else if(Dt&&a.mode&1){var v=N0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),I0(v,o,a,s,e),Cp(yo(l,a));break e}}s=l=yo(l,a),Qt!==4&&(Qt=2),Ta===null?Ta=[s]:Ta.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=_x(s,l,e);T0(s,d);break e;case 1:a=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Vr===null||!Vr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=xx(s,a,e);T0(s,x);break e}}s=s.return}while(s!==null)}kx(t)}catch(w){e=w,qt===t&&t!==null&&(qt=t=t.return);continue}break}while(!0)}function Ox(){var n=uc.current;return uc.current=lc,n===null?lc:n}function Kp(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),on===null||!(Ss&268435455)&&!(Uc&268435455)||Ir(on,pn)}function hc(n,e){var t=St;St|=2;var i=Ox();(on!==n||pn!==e)&&(rr=null,ms(n,e));do try{p1();break}catch(r){Ux(n,r)}while(!0);if(Lp(),St=t,uc.current=i,qt!==null)throw Error(Se(261));return on=null,pn=0,Qt}function p1(){for(;qt!==null;)Fx(qt)}function m1(){for(;qt!==null&&!zS();)Fx(qt)}function Fx(n){var e=zx(n.alternate,n,jn);n.memoizedProps=n.pendingProps,e===null?kx(n):qt=e,Wp.current=null}function kx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=l1(t,e),t!==null){t.flags&=32767,qt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Qt=6,qt=null;return}}else if(t=a1(t,e,jn),t!==null){qt=t;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=n}while(e!==null);Qt===0&&(Qt=5)}function cs(n,e,t){var i=Rt,r=di.transition;try{di.transition=null,Rt=1,g1(n,e,t,i)}finally{di.transition=r,Rt=i}return null}function g1(n,e,t,i){do ho();while(Ur!==null);if(St&6)throw Error(Se(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Se(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(ZS(n,s),n===on&&(qt=on=null,pn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Nl||(Nl=!0,Hx(qu,function(){return ho(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=di.transition,di.transition=null;var o=Rt;Rt=1;var a=St;St|=4,Wp.current=null,c1(n,t),Nx(t,n),OM(Wh),Ku=!!Vh,Wh=Vh=null,n.current=t,f1(t),HS(),St=a,Rt=o,di.transition=s}else n.current=t;if(Nl&&(Nl=!1,Ur=n,fc=r),s=n.pendingLanes,s===0&&(Vr=null),WS(t.stateNode),Kn(n,Vt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(cc)throw cc=!1,n=cd,cd=null,n;return fc&1&&n.tag!==0&&ho(),s=n.pendingLanes,s&1?n===fd?Aa++:(Aa=0,fd=n):Aa=0,Jr(),null}function ho(){if(Ur!==null){var n=__(fc),e=di.transition,t=Rt;try{if(di.transition=null,Rt=16>n?16:n,Ur===null)var i=!1;else{if(n=Ur,Ur=null,fc=0,St&6)throw Error(Se(331));var r=St;for(St|=4,Oe=n.current;Oe!==null;){var s=Oe,o=s.child;if(Oe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Oe=u;Oe!==null;){var f=Oe;switch(f.tag){case 0:case 11:case 15:wa(8,f,s)}var c=f.child;if(c!==null)c.return=f,Oe=c;else for(;Oe!==null;){f=Oe;var h=f.sibling,p=f.return;if(Cx(f),f===u){Oe=null;break}if(h!==null){h.return=p,Oe=h;break}Oe=p}}}var g=s.alternate;if(g!==null){var S=g.child;if(S!==null){g.child=null;do{var v=S.sibling;S.sibling=null,S=v}while(S!==null)}}Oe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Oe=o;else e:for(;Oe!==null;){if(s=Oe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:wa(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Oe=d;break e}Oe=s.return}}var m=n.current;for(Oe=m;Oe!==null;){o=Oe;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Oe=y;else e:for(o=m;Oe!==null;){if(a=Oe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Dc(9,a)}}catch(w){Gt(a,a.return,w)}if(a===o){Oe=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,Oe=x;break e}Oe=a.return}}if(St=r,Jr(),qi&&typeof qi.onPostCommitFiberRoot=="function")try{qi.onPostCommitFiberRoot(Ac,n)}catch{}i=!0}return i}finally{Rt=t,di.transition=e}}return!1}function Y0(n,e,t){e=yo(t,e),e=_x(n,e,1),n=Gr(n,e,1),e=Dn(),n!==null&&(al(n,1,e),Kn(n,e))}function Gt(n,e,t){if(n.tag===3)Y0(n,n,t);else for(;e!==null;){if(e.tag===3){Y0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Vr===null||!Vr.has(i))){n=yo(t,n),n=xx(e,n,1),e=Gr(e,n,1),n=Dn(),e!==null&&(al(e,1,n),Kn(e,n));break}}e=e.return}}function v1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Dn(),n.pingedLanes|=n.suspendedLanes&t,on===n&&(pn&t)===t&&(Qt===4||Qt===3&&(pn&130023424)===pn&&500>Vt()-Yp?ms(n,0):Xp|=t),Kn(n,e)}function Bx(n,e){e===0&&(n.mode&1?(e=Ml,Ml<<=1,!(Ml&130023424)&&(Ml=4194304)):e=1);var t=Dn();n=gr(n,e),n!==null&&(al(n,e,t),Kn(n,t))}function _1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Bx(n,t)}function x1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Se(314))}i!==null&&i.delete(e),Bx(n,t)}var zx;zx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||qn.current)Vn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Vn=!1,o1(n,e,t);Vn=!!(n.flags&131072)}else Vn=!1,Dt&&e.flags&1048576&&W_(e,nc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Cu(n,e),n=e.pendingProps;var r=go(e,bn.current);fo(e,t),r=Bp(null,e,i,n,r,t);var s=zp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,$n(i)?(s=!0,ec(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Dp(e),r.updater=Ic,e.stateNode=r,r._reactInternals=e,jh(e,i,n,t),e=nd(null,e,i,!0,s,t)):(e.tag=0,Dt&&s&&bp(e),Nn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Cu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=S1(i),n=Ti(i,n),r){case 0:e=td(null,e,i,n,t);break e;case 1:e=O0(null,e,i,n,t);break e;case 11:e=D0(null,e,i,n,t);break e;case 14:e=U0(null,e,i,Ti(i.type,n),t);break e}throw Error(Se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),td(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),O0(n,e,i,r,t);case 3:e:{if(Ex(e),n===null)throw Error(Se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Z_(n,e),sc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=yo(Error(Se(423)),e),e=F0(n,e,i,t,r);break e}else if(i!==r){r=yo(Error(Se(424)),e),e=F0(n,e,i,t,r);break e}else for(ni=Hr(e.stateNode.containerInfo.firstChild),ii=e,Dt=!0,bi=null,t=$_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(vo(),i===r){e=vr(n,e,t);break e}Nn(n,e,i,t)}e=e.child}return e;case 5:return J_(e),n===null&&Zh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Xh(i,r)?o=null:s!==null&&Xh(i,s)&&(e.flags|=32),Mx(n,e),Nn(n,e,o,t),e.child;case 6:return n===null&&Zh(e),null;case 13:return wx(n,e,t);case 4:return Up(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=_o(e,null,i,t):Nn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),D0(n,e,i,r,t);case 7:return Nn(n,e,e.pendingProps,t),e.child;case 8:return Nn(n,e,e.pendingProps.children,t),e.child;case 12:return Nn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Lt(ic,i._currentValue),i._currentValue=o,s!==null)if(Ui(s.value,o)){if(s.children===r.children&&!qn.current){e=vr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Jh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Se(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Jh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Nn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,fo(e,t),r=mi(r),i=i(r),e.flags|=1,Nn(n,e,i,t),e.child;case 14:return i=e.type,r=Ti(i,e.pendingProps),r=Ti(i.type,r),U0(n,e,i,r,t);case 15:return yx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Cu(n,e),e.tag=1,$n(i)?(n=!0,ec(e)):n=!1,fo(e,t),vx(e,i,r),jh(e,i,r,t),nd(null,e,i,!0,n,t);case 19:return Tx(n,e,t);case 22:return Sx(n,e,t)}throw Error(Se(156,e.tag))};function Hx(n,e){return p_(n,e)}function y1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(n,e,t,i){return new y1(n,e,t,i)}function Zp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function S1(n){if(typeof n=="function")return Zp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===mp)return 11;if(n===gp)return 14}return 2}function Xr(n,e){var t=n.alternate;return t===null?(t=hi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Nu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Zp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ks:return gs(t.children,r,s,e);case pp:o=8,r|=8;break;case Eh:return n=hi(12,t,e,r|2),n.elementType=Eh,n.lanes=s,n;case wh:return n=hi(13,t,e,r),n.elementType=wh,n.lanes=s,n;case Th:return n=hi(19,t,e,r),n.elementType=Th,n.lanes=s,n;case Jv:return Oc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Kv:o=10;break e;case Zv:o=9;break e;case mp:o=11;break e;case gp:o=14;break e;case Cr:o=16,i=null;break e}throw Error(Se(130,n==null?n:typeof n,""))}return e=hi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function gs(n,e,t,i){return n=hi(7,n,i,e),n.lanes=t,n}function Oc(n,e,t,i){return n=hi(22,n,i,e),n.elementType=Jv,n.lanes=t,n.stateNode={isHidden:!1},n}function yf(n,e,t){return n=hi(6,n,null,e),n.lanes=t,n}function Sf(n,e,t){return e=hi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function M1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ef(0),this.expirationTimes=ef(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ef(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Jp(n,e,t,i,r,s,o,a,l){return n=new M1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=hi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dp(s),n}function E1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$s,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Gx(n){if(!n)return qr;n=n._reactInternals;e:{if(As(n)!==n||n.tag!==1)throw Error(Se(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if($n(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Se(171))}if(n.tag===1){var t=n.type;if($n(t))return G_(n,t,e)}return e}function Vx(n,e,t,i,r,s,o,a,l){return n=Jp(t,i,!0,n,r,s,o,a,l),n.context=Gx(null),t=n.current,i=Dn(),r=Wr(t),s=cr(i,r),s.callback=e??null,Gr(t,s,r),n.current.lanes=r,al(n,r,i),Kn(n,i),n}function Fc(n,e,t,i){var r=e.current,s=Dn(),o=Wr(r);return t=Gx(t),e.context===null?e.context=t:e.pendingContext=t,e=cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Gr(r,e,o),n!==null&&(Ii(n,r,o,s),Au(n,r,o)),o}function dc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function q0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Qp(n,e){q0(n,e),(n=n.alternate)&&q0(n,e)}function w1(){return null}var Wx=typeof reportError=="function"?reportError:function(n){console.error(n)};function jp(n){this._internalRoot=n}kc.prototype.render=jp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Se(409));Fc(n,e,null,null)};kc.prototype.unmount=jp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ms(function(){Fc(null,n,null,null)}),e[mr]=null}};function kc(n){this._internalRoot=n}kc.prototype.unstable_scheduleHydration=function(n){if(n){var e=S_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Nr.length&&e!==0&&e<Nr[t].priority;t++);Nr.splice(t,0,n),t===0&&E_(n)}};function em(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Bc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function $0(){}function T1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=dc(o);s.call(u)}}var o=Vx(e,i,n,0,null,!1,!1,"",$0);return n._reactRootContainer=o,n[mr]=o.current,za(n.nodeType===8?n.parentNode:n),Ms(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=dc(l);a.call(u)}}var l=Jp(n,0,!1,null,null,!1,!1,"",$0);return n._reactRootContainer=l,n[mr]=l.current,za(n.nodeType===8?n.parentNode:n),Ms(function(){Fc(e,l,t,i)}),l}function zc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=dc(o);a.call(l)}}Fc(e,o,n,r)}else o=T1(t,e,n,r,i);return dc(o)}x_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=fa(e.pendingLanes);t!==0&&(xp(e,t|1),Kn(e,Vt()),!(St&6)&&(So=Vt()+500,Jr()))}break;case 13:Ms(function(){var i=gr(n,1);if(i!==null){var r=Dn();Ii(i,n,1,r)}}),Qp(n,1)}};yp=function(n){if(n.tag===13){var e=gr(n,134217728);if(e!==null){var t=Dn();Ii(e,n,134217728,t)}Qp(n,134217728)}};y_=function(n){if(n.tag===13){var e=Wr(n),t=gr(n,e);if(t!==null){var i=Dn();Ii(t,n,e,i)}Qp(n,e)}};S_=function(){return Rt};M_=function(n,e){var t=Rt;try{return Rt=n,e()}finally{Rt=t}};Uh=function(n,e,t){switch(e){case"input":if(Rh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Pc(i);if(!r)throw Error(Se(90));jv(i),Rh(i,r)}}}break;case"textarea":t_(n,t);break;case"select":e=t.value,e!=null&&ao(n,!!t.multiple,e,!1)}};l_=qp;u_=Ms;var A1={usingClientEntryPoint:!1,Events:[ul,js,Pc,o_,a_,qp]},Xo={findFiberByHostInstance:hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},b1={bundleType:Xo.bundleType,version:Xo.version,rendererPackageName:Xo.rendererPackageName,rendererConfig:Xo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=h_(n),n===null?null:n.stateNode},findFiberByHostInstance:Xo.findFiberByHostInstance||w1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{Ac=Il.inject(b1),qi=Il}catch{}}si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=A1;si.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!em(e))throw Error(Se(200));return E1(n,e,null,t)};si.createRoot=function(n,e){if(!em(n))throw Error(Se(299));var t=!1,i="",r=Wx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Jp(n,1,!1,null,null,t,!1,i,r),n[mr]=e.current,za(n.nodeType===8?n.parentNode:n),new jp(e)};si.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Se(188)):(n=Object.keys(n).join(","),Error(Se(268,n)));return n=h_(e),n=n===null?null:n.stateNode,n};si.flushSync=function(n){return Ms(n)};si.hydrate=function(n,e,t){if(!Bc(e))throw Error(Se(200));return zc(null,n,e,!0,t)};si.hydrateRoot=function(n,e,t){if(!em(n))throw Error(Se(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Wx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Vx(e,null,n,1,t??null,r,!1,s,o),n[mr]=e.current,za(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new kc(e)};si.render=function(n,e,t){if(!Bc(e))throw Error(Se(200));return zc(null,n,e,!1,t)};si.unmountComponentAtNode=function(n){if(!Bc(n))throw Error(Se(40));return n._reactRootContainer?(Ms(function(){zc(null,null,n,!1,function(){n._reactRootContainer=null,n[mr]=null})}),!0):!1};si.unstable_batchedUpdates=qp;si.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Bc(t))throw Error(Se(200));if(n==null||n._reactInternals===void 0)throw Error(Se(38));return zc(n,e,t,!1,i)};si.version="18.3.1-next-f1338f8080-20240426";function Xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xx)}catch(n){console.error(n)}}Xx(),Xv.exports=si;var R1=Xv.exports,Yx,K0=R1;Yx=K0.createRoot,K0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tm="187",C1=0,Z0=1,P1=2,Iu=1,qx=2,da=3,_r=0,Un=1,Ri=2,vs=0,ba=1,pc=2,J0=3,Q0=4,L1=5,qs=100,N1=101,I1=102,D1=103,U1=104,O1=200,F1=201,k1=202,B1=203,$x=204,Kx=205,z1=206,H1=207,G1=208,V1=209,W1=210,X1=211,Y1=212,q1=213,$1=214,pd=0,md=1,gd=2,Ka=3,vd=4,_d=5,xd=6,yd=7,Hc=0,K1=1,Z1=2,fr=0,nm=1,im=2,rm=3,Gc=4,sm=5,om=6,am=7,Zx=300,Mo=301,Za=302,Mf=303,Ef=304,Ja=1e3,ur=1001,Sd=1002,dn=1003,J1=1004,Dl=1005,Wn=1006,wf=1007,Or=1008,ti=1009,Jx=1010,Qx=1011,Qa=1012,lm=1013,Ki=1014,Pi=1015,On=1016,um=1017,cm=1018,Eo=1020,jx=35902,ey=35899,ty=1021,ny=1022,Yi=1023,$r=1026,Fr=1027,fm=1028,hm=1029,Es=1030,dm=1031,pm=1033,Du=33776,Uu=33777,Ou=33778,Fu=33779,Md=35840,Ed=35841,wd=35842,Td=35843,Ad=36196,bd=37492,Rd=37496,Cd=37488,Pd=37489,mc=37490,Ld=37491,Nd=37808,Id=37809,Dd=37810,Ud=37811,Od=37812,Fd=37813,kd=37814,Bd=37815,zd=37816,Hd=37817,Gd=37818,Vd=37819,Wd=37820,Xd=37821,Yd=36492,qd=36494,$d=36495,Kd=36283,Zd=36284,gc=36285,Jd=36286,Q1=3200,wo=0,j1=1,or="",Hn="srgb",vc="srgb-linear",_c="linear",At="srgb",Tf=7680,eE=519,tE=512,nE=513,iE=514,iy=515,rE=516,sE=517,ry=518,sy=519,oy=35044,oE=35048,j0="300 es",Li=2e3,ja=2001;function aE(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lE(){const n=xc("canvas");return n.style.display="block",n}const eg={};function yc(...n){const e="THREE."+n.shift();console.log(e,...n)}function ay(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=ay(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=ay(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ku(...n){const e=n.join(" ");e in eg||(eg[e]=!0,Ze(...n))}function uE(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const cE={[pd]:pd,[gd]:xd,[vd]:vd,[Ka]:_d,[md]:md,[xd]:gd,[yd]:yd,[_d]:Ka};class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=Math.PI/180,Qd=180/Math.PI;function Qr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function fE(n,e){return(n%e+e)%e}function bf(n,e,t){return(1-t)*n+t*e}function hE(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ly(n,e){if(e.constructor===Float32Array)return n;const t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function uy(n,e){if(e.constructor===Float32Array)return n;const t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Pm=class Pm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pm.prototype.isVector2=!0;let ce=Pm;class Oi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],f=i[r+2],c=i[r+3],h=s[o+0],p=s[o+1],g=s[o+2],S=s[o+3];if(c!==S||l!==h||u!==p||f!==g){let v=l*h+u*p+f*g+c*S;v<0&&(h=-h,p=-p,g=-g,S=-S,v=-v);let d=1-a;if(v<.9995){const m=Math.acos(v),y=Math.sin(m);d=Math.sin(d*m)/y,a=Math.sin(a*m)/y,l=l*d+h*a,u=u*d+p*a,f=f*d+g*a,c=c*d+S*a}else{l=l*d+h*a,u=u*d+p*a,f=f*d+g*a,c=c*d+S*a;const m=1/Math.sqrt(l*l+u*u+f*f+c*c);l*=m,u*=m,f*=m,c*=m}}e[t]=l,e[t+1]=u,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],c=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+f*c+l*p-u*h,e[t+1]=l*g+f*h+u*c-a*p,e[t+2]=u*g+f*p+a*h-l*c,e[t+3]=f*g-a*c-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),c=a(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*f*c+u*p*g,this._y=u*p*c-h*f*g,this._z=u*f*g+h*p*c,this._w=u*f*c-h*p*g;break;case"YXZ":this._x=h*f*c+u*p*g,this._y=u*p*c-h*f*g,this._z=u*f*g-h*p*c,this._w=u*f*c+h*p*g;break;case"ZXY":this._x=h*f*c-u*p*g,this._y=u*p*c+h*f*g,this._z=u*f*g+h*p*c,this._w=u*f*c-h*p*g;break;case"ZYX":this._x=h*f*c-u*p*g,this._y=u*p*c+h*f*g,this._z=u*f*g-h*p*c,this._w=u*f*c+h*p*g;break;case"YZX":this._x=h*f*c+u*p*g,this._y=u*p*c+h*f*g,this._z=u*f*g-h*p*c,this._w=u*f*c-h*p*g;break;case"XZY":this._x=h*f*c-u*p*g,this._y=u*p*c-h*f*g,this._z=u*f*g+h*p*c,this._w=u*f*c+h*p*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],f=t[6],c=t[10],h=i+a+c;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>c){const p=2*Math.sqrt(1+i-a-c);this._w=(f-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>c){const p=2*Math.sqrt(1+a-i-c);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+c-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,f=t._w;return this._x=i*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-i*u,this._z=s*f+o*u+i*l-r*a,this._w=o*f-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,t=Math.sin(t*u)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Lm=class Lm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),f=2*(a*t-s*r),c=2*(s*i-o*t);return this.x=t+l*u+o*c-a*f,this.y=i+l*f+a*u-s*c,this.z=r+l*c+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rf.copy(this).projectOnVector(e),this.sub(Rf)}reflect(e){return this.sub(Rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lm.prototype.isVector3=!0;let z=Lm;const Rf=new z,tg=new Oi,Nm=class Nm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],f=i[4],c=i[7],h=i[2],p=i[5],g=i[8],S=r[0],v=r[3],d=r[6],m=r[1],y=r[4],x=r[7],w=r[2],E=r[5],_=r[8];return s[0]=o*S+a*m+l*w,s[3]=o*v+a*y+l*E,s[6]=o*d+a*x+l*_,s[1]=u*S+f*m+c*w,s[4]=u*v+f*y+c*E,s[7]=u*d+f*x+c*_,s[2]=h*S+p*m+g*w,s[5]=h*v+p*y+g*E,s[8]=h*d+p*x+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-i*s*f+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],c=f*o-a*u,h=a*l-f*s,p=u*s-o*l,g=t*c+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=c*S,e[1]=(r*u-f*i)*S,e[2]=(a*i-r*o)*S,e[3]=h*S,e[4]=(f*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=p*S,e[7]=(i*l-u*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return ku("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cf.makeScale(e,t)),this}rotate(e){return ku("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cf.makeRotation(-e)),this}translate(e,t){return ku("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nm.prototype.isMatrix3=!0;let et=Nm;const Cf=new et,ng=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ig=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dE(){const n={enabled:!0,workingColorSpace:vc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=po(r.r),r.g=po(r.g),r.b=po(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===or?_c:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vc]:{primaries:e,whitePoint:i,transfer:_c,toXYZ:ng,fromXYZ:ig,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:ng,fromXYZ:ig,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}const dt=dE();function hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class pE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=xc("canvas")),Ps.width=e.width,Ps.height=e.height;const r=Ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hr(t[i]/255)*255):t[i]=hr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mE=0;class mm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=Qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pf(r[o].image)):s.push(Pf(r[o]))}else s=Pf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pE.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let gE=0;const Lf=new z;class An extends bs{constructor(e=An.DEFAULT_IMAGE,t=An.DEFAULT_MAPPING,i=ur,r=ur,s=Wn,o=Or,a=Yi,l=ti,u=An.DEFAULT_ANISOTROPY,f=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gE++}),this.uuid=Qr(),this.name="",this.source=new mm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lf).x}get height(){return this.source.getSize(Lf).y}get depth(){return this.source.getSize(Lf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ja:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case Sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ja:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case Sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Zx;An.DEFAULT_ANISOTROPY=1;const Im=class Im{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],f=l[4],c=l[8],h=l[1],p=l[5],g=l[9],S=l[2],v=l[6],d=l[10];if(Math.abs(f-h)<.01&&Math.abs(c-S)<.01&&Math.abs(g-v)<.01){if(Math.abs(f+h)<.1&&Math.abs(c+S)<.1&&Math.abs(g+v)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,x=(p+1)/2,w=(d+1)/2,E=(f+h)/4,_=(c+S)/4,M=(g+v)/4;return y>x&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=_/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=M/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(c-S)*(c-S)+(h-f)*(h-f));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(c-S)/m,this.z=(h-f)/m,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Im.prototype.isVector4=!0;let Ft=Im;class vE extends bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new mm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends vE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class cy extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _E extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const wc=class wc{constructor(e,t,i,r,s,o,a,l,u,f,c,h,p,g,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,f,c,h,p,g,S,v)}set(e,t,i,r,s,o,a,l,u,f,c,h,p,g,S,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=f,d[10]=c,d[14]=h,d[3]=p,d[7]=g,d[11]=S,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){const h=o*f,p=o*c,g=a*f,S=a*c;t[0]=l*f,t[4]=-l*c,t[8]=u,t[1]=p+g*u,t[5]=h-S*u,t[9]=-a*l,t[2]=S-h*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*f,p=l*c,g=u*f,S=u*c;t[0]=h+S*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*c,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=S+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*f,p=l*c,g=u*f,S=u*c;t[0]=h-S*a,t[4]=-o*c,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=S-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*f,p=o*c,g=a*f,S=a*c;t[0]=l*f,t[4]=g*u-p,t[8]=h*u+S,t[1]=l*c,t[5]=S*u+h,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*u,g=a*l,S=a*u;t[0]=l*f,t[4]=S-h*c,t[8]=g*c+p,t[1]=c,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=p*c+g,t[10]=h-S*c}else if(e.order==="XZY"){const h=o*l,p=o*u,g=a*l,S=a*u;t[0]=l*f,t[4]=-c,t[8]=u*f,t[1]=h*c+S,t[5]=o*f,t[9]=p*c-g,t[2]=g*c-p,t[6]=a*f,t[10]=S*c+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xE,e,yE)}lookAt(e,t,i){const r=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Er.crossVectors(i,Jn),Er.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Er.crossVectors(i,Jn)),Er.normalize(),Ul.crossVectors(Jn,Er),r[0]=Er.x,r[4]=Ul.x,r[8]=Jn.x,r[1]=Er.y,r[5]=Ul.y,r[9]=Jn.y,r[2]=Er.z,r[6]=Ul.z,r[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],f=i[1],c=i[5],h=i[9],p=i[13],g=i[2],S=i[6],v=i[10],d=i[14],m=i[3],y=i[7],x=i[11],w=i[15],E=r[0],_=r[4],M=r[8],D=r[12],b=r[1],R=r[5],L=r[9],I=r[13],C=r[2],U=r[6],X=r[10],k=r[14],G=r[3],H=r[7],W=r[11],J=r[15];return s[0]=o*E+a*b+l*C+u*G,s[4]=o*_+a*R+l*U+u*H,s[8]=o*M+a*L+l*X+u*W,s[12]=o*D+a*I+l*k+u*J,s[1]=f*E+c*b+h*C+p*G,s[5]=f*_+c*R+h*U+p*H,s[9]=f*M+c*L+h*X+p*W,s[13]=f*D+c*I+h*k+p*J,s[2]=g*E+S*b+v*C+d*G,s[6]=g*_+S*R+v*U+d*H,s[10]=g*M+S*L+v*X+d*W,s[14]=g*D+S*I+v*k+d*J,s[3]=m*E+y*b+x*C+w*G,s[7]=m*_+y*R+x*U+w*H,s[11]=m*M+y*L+x*X+w*W,s[15]=m*D+y*I+x*k+w*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],c=e[6],h=e[10],p=e[14],g=e[3],S=e[7],v=e[11],d=e[15],m=l*p-u*h,y=a*p-u*c,x=a*h-l*c,w=o*p-u*f,E=o*h-l*f,_=o*c-a*f;return t*(S*m-v*y+d*x)-i*(g*m-v*w+d*E)+r*(g*y-S*w+d*_)-s*(g*x-S*E+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return t*(o*f-a*u)-i*(s*f-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],c=e[9],h=e[10],p=e[11],g=e[12],S=e[13],v=e[14],d=e[15],m=t*a-i*o,y=t*l-r*o,x=t*u-s*o,w=i*l-r*a,E=i*u-s*a,_=r*u-s*l,M=f*S-c*g,D=f*v-h*g,b=f*d-p*g,R=c*v-h*S,L=c*d-p*S,I=h*d-p*v,C=m*I-y*L+x*R+w*b-E*D+_*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/C;return e[0]=(a*I-l*L+u*R)*U,e[1]=(r*L-i*I-s*R)*U,e[2]=(S*_-v*E+d*w)*U,e[3]=(h*E-c*_-p*w)*U,e[4]=(l*b-o*I-u*D)*U,e[5]=(t*I-r*b+s*D)*U,e[6]=(v*x-g*_-d*y)*U,e[7]=(f*_-h*x+p*y)*U,e[8]=(o*L-a*b+u*M)*U,e[9]=(i*b-t*L-s*M)*U,e[10]=(g*E-S*x+d*m)*U,e[11]=(c*x-f*E-p*m)*U,e[12]=(a*D-o*R-l*M)*U,e[13]=(t*R-i*D+r*M)*U,e[14]=(S*y-g*w-v*m)*U,e[15]=(f*w-c*y+h*m)*U,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,f=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,f=o+o,c=a+a,h=s*u,p=s*f,g=s*c,S=o*f,v=o*c,d=a*c,m=l*u,y=l*f,x=l*c,w=i.x,E=i.y,_=i.z;return r[0]=(1-(S+d))*w,r[1]=(p+x)*w,r[2]=(g-y)*w,r[3]=0,r[4]=(p-x)*E,r[5]=(1-(h+d))*E,r[6]=(v+m)*E,r[7]=0,r[8]=(g+y)*_,r[9]=(v-m)*_,r[10]=(1-(h+S))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ls.set(r[0],r[1],r[2]).length();const a=Ls.set(r[4],r[5],r[6]).length(),l=Ls.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Mi.copy(this);const u=1/o,f=1/a,c=1/l;return Mi.elements[0]*=u,Mi.elements[1]*=u,Mi.elements[2]*=u,Mi.elements[4]*=f,Mi.elements[5]*=f,Mi.elements[6]*=f,Mi.elements[8]*=c,Mi.elements[9]*=c,Mi.elements[10]*=c,t.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Li,l=!1){const u=this.elements,f=2*s/(t-e),c=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let g,S;if(l)g=s/(o-s),S=o*s/(o-s);else if(a===Li)g=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===ja)g=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=c,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Li,l=!1){const u=this.elements,f=2/(t-e),c=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,S;if(l)g=1/(o-s),S=o/(o-s);else if(a===Li)g=-2/(o-s),S=-(o+s)/(o-s);else if(a===ja)g=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=c,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wc.prototype.isMatrix4=!0;let pt=wc;const Ls=new z,Mi=new pt,xE=new z(0,0,0),yE=new z(1,1,1),Er=new z,Ul=new z,Jn=new z,rg=new pt,sg=new Oi;class kn{constructor(e=0,t=0,i=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],c=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sg.setFromEuler(this),this.setFromQuaternion(sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class fy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let SE=0;const og=new z,Ns=new Oi,ji=new pt,Ol=new z,Yo=new z,ME=new z,EE=new Oi,ag=new z(1,0,0),lg=new z(0,1,0),ug=new z(0,0,1),cg={type:"added"},wE={type:"removed"},Is={type:"childadded",child:null},Nf={type:"childremoved",child:null};class an extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:SE++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const e=new z,t=new kn,i=new Oi,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new et}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=an.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(ag,e)}rotateY(e){return this.rotateOnAxis(lg,e)}rotateZ(e){return this.rotateOnAxis(ug,e)}translateOnAxis(e,t){return og.copy(e).applyQuaternion(this.quaternion),this.position.add(og.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ag,e)}translateY(e){return this.translateOnAxis(lg,e)}translateZ(e){return this.translateOnAxis(ug,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ol.copy(e):Ol.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Yo,Ol,this.up):ji.lookAt(Ol,Yo,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(ji),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cg),Is.child=e,this.dispatchEvent(Is),Is.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wE),Nf.child=e,this.dispatchEvent(Nf),Nf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cg),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,ME),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,EE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const c=l[u];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),c=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}an.DEFAULT_UP=new z(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xn extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const TE={type:"move"};class If{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const S of e.hand.values()){const v=t.getJointPose(S,i),d=this._getHandJoint(u,S);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const f=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],h=f.position.distanceTo(c.position),p=.02,g=.005;u.inputState.pinching&&h>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(TE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const hy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Df(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Fe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=fE(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Df(o,s,e+1/3),this.g=Df(o,s,e),this.b=Df(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Hn){function i(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){const i=hy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return dt.workingToColorSpace(wn.copy(this),e),Math.round(at(wn.r*255,0,255))*65536+Math.round(at(wn.g*255,0,255))*256+Math.round(at(wn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(wn.copy(this),t);const i=wn.r,r=wn.g,s=wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const c=o-a;switch(u=f<=.5?c/(o+a):c/(2-o-a),o){case i:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-i)/c+2;break;case s:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Hn){dt.workingToColorSpace(wn.copy(this),e);const t=wn.r,i=wn.g,r=wn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Fl);const i=bf(wr.h,Fl.h,t),r=bf(wr.s,Fl.s,t),s=bf(wr.l,Fl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Fe;Fe.NAMES=hy;class gm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=i}clone(){return new gm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vm extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ei=new z,er=new z,Uf=new z,tr=new z,Ds=new z,Us=new z,fg=new z,Of=new z,Ff=new z,kf=new z,Bf=new Ft,zf=new Ft,Hf=new Ft;class fi{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ei.subVectors(e,t),r.cross(Ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ei.subVectors(r,t),er.subVectors(i,t),Uf.subVectors(e,t);const o=Ei.dot(Ei),a=Ei.dot(er),l=Ei.dot(Uf),u=er.dot(er),f=er.dot(Uf),c=o*u-a*a;if(c===0)return s.set(0,0,0),null;const h=1/c,p=(u*l-a*f)*h,g=(o*f-a*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tr.x),l.addScaledVector(o,tr.y),l.addScaledVector(a,tr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Bf.setScalar(0),zf.setScalar(0),Hf.setScalar(0),Bf.fromBufferAttribute(e,t),zf.fromBufferAttribute(e,i),Hf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Bf,s.x),o.addScaledVector(zf,s.y),o.addScaledVector(Hf,s.z),o}static isFrontFacing(e,t,i,r){return Ei.subVectors(i,t),er.subVectors(e,t),Ei.cross(er).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),er.subVectors(this.a,this.b),Ei.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return fi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ds.subVectors(r,i),Us.subVectors(s,i),Of.subVectors(e,i);const l=Ds.dot(Of),u=Us.dot(Of);if(l<=0&&u<=0)return t.copy(i);Ff.subVectors(e,r);const f=Ds.dot(Ff),c=Us.dot(Ff);if(f>=0&&c<=f)return t.copy(r);const h=l*c-f*u;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(i).addScaledVector(Ds,o);kf.subVectors(e,s);const p=Ds.dot(kf),g=Us.dot(kf);if(g>=0&&p<=g)return t.copy(s);const S=p*u-l*g;if(S<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Us,a);const v=f*g-p*c;if(v<=0&&c-f>=0&&p-g>=0)return fg.subVectors(s,r),a=(c-f)/(c-f+(p-g)),t.copy(r).addScaledVector(fg,a);const d=1/(v+S+h);return o=S*d,a=h*d,t.copy(i).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class jr{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(s,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kl.copy(i.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Bl.subVectors(this.max,qo),Os.subVectors(e.a,qo),Fs.subVectors(e.b,qo),ks.subVectors(e.c,qo),Tr.subVectors(Fs,Os),Ar.subVectors(ks,Fs),ns.subVectors(Os,ks);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-ns.z,ns.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,ns.z,0,-ns.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-ns.y,ns.x,0];return!Gf(t,Os,Fs,ks,Bl)||(t=[1,0,0,0,1,0,0,0,1],!Gf(t,Os,Fs,ks,Bl))?!1:(zl.crossVectors(Tr,Ar),t=[zl.x,zl.y,zl.z],Gf(t,Os,Fs,ks,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const nr=[new z,new z,new z,new z,new z,new z,new z,new z],wi=new z,kl=new jr,Os=new z,Fs=new z,ks=new z,Tr=new z,Ar=new z,ns=new z,qo=new z,Bl=new z,zl=new z,is=new z;function Gf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){is.fromArray(n,s);const a=r.x*Math.abs(is.x)+r.y*Math.abs(is.y)+r.z*Math.abs(is.z),l=e.dot(is),u=t.dot(is),f=i.dot(is);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const Yt=new z,Hl=new ce;let AE=0;class pi extends bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:AE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oy,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?Vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ly(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):uy(e,this.array)}}class dy extends pi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class py extends pi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Tt extends pi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const bE=new jr,$o=new z,Vf=new z;class fl{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):bE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);const t=$o.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($o,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(Vf)),this.expandByPoint($o.copy(e.center).sub(Vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let RE=0;const li=new pt,Wf=new an,Bs=new z,Qn=new jr,Ko=new jr,nn=new z;class vn extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(aE(e)?py:dy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Qn.min,Ko.min),Qn.expandByPoint(nn),nn.addVectors(Qn.max,Ko.max),Qn.expandByPoint(nn)):(Qn.expandByPoint(Ko.min),Qn.expandByPoint(Ko.max))}Qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)nn.fromBufferAttribute(a,u),l&&(Bs.fromBufferAttribute(e,u),nn.add(Bs)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new z,l[D]=new z;const f=new z,c=new z,h=new z,p=new ce,g=new ce,S=new ce,v=new z,d=new z;function m(D,b,R){u[D]=u[b]=u[R]=1,f.fromBufferAttribute(i,D),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,R),p.fromBufferAttribute(s,D),g.fromBufferAttribute(s,b),S.fromBufferAttribute(s,R),c.sub(f),h.sub(f),g.sub(p),S.sub(p);const L=1/(g.x*S.y-S.x*g.y);isFinite(L)&&(v.copy(c).multiplyScalar(S.y).addScaledVector(h,-g.y).multiplyScalar(L),d.copy(h).multiplyScalar(g.x).addScaledVector(c,-S.x).multiplyScalar(L),a[D].add(v),a[b].add(v),a[R].add(v),l[D].add(d),l[b].add(d),l[R].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,b=y.length;D<b;++D){const R=y[D],L=R.start,I=R.count;for(let C=L,U=L+I;C<U;C+=3)m(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const x=new z,w=new z,E=new z,_=new z;function M(D){E.fromBufferAttribute(r,D),_.copy(E);const b=a[D];x.copy(b),x.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(_,b);const L=w.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,L)}for(let D=0,b=i.count;D<b;++D)u[D]&&M(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,u=new z,f=new z,c=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),S=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,v),f.subVectors(o,s),c.subVectors(r,s),f.cross(c),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,v),a.add(f),l.add(f),u.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,s),c.subVectors(r,s),f.cross(c),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,c=a.normalized,h=new u.constructor(l.length*f);let p=0,g=0;for(let S=0,v=l.length;S<v;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*f;for(let d=0;d<f;d++)h[g++]=u[p++]}return new pi(h,f,c)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,c=u.length;f<c;f++){const h=u[f],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let c=0,h=u.length;c<h;c++){const p=u[c];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(t))}const s=e.morphAttributes;for(const u in s){const f=[],c=s[u];for(let h=0,p=c.length;h<p;h++)f.push(c[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class CE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oy,this.updateRanges=[],this.version=0,this.uuid=Qr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=hg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=hg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function hg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Cn=new z;class Sc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Vc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){yc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new pi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Sc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ly(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):uy(e,this.data.array)}}const Xf=new z,PE=new z,LE=new et;class Lr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Xf.subVectors(i,t).cross(PE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Xf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||LE.getNormalMatrix(e),r=this.coplanarPoint(Xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let NE=0;class yr extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NE++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=ba,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$x,this.blendDst=Kx,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tf,this.stencilZFail=Tf,this.stencilZPass=Tf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Lr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class hl extends yr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const Zo=new z,Hs=new z,Gs=new z,Vs=new ce,Jo=new ce,my=new pt,Gl=new z,Qo=new z,Vl=new z,dg=new ce,Yf=new ce,pg=new ce;class Wc extends an{constructor(e=new hl){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new vn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new CE(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Sc(i,3,0,!1)),zs.setAttribute("uv",new Sc(i,2,3,!1))}this.geometry=zs,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),my.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Wl(Gl.set(-.5,-.5,0),Gs,o,Hs,r,s),Wl(Qo.set(.5,-.5,0),Gs,o,Hs,r,s),Wl(Vl.set(.5,.5,0),Gs,o,Hs,r,s),dg.set(0,0),Yf.set(1,0),pg.set(1,1);let a=e.ray.intersectTriangle(Gl,Qo,Vl,!1,Zo);if(a===null&&(Wl(Qo.set(-.5,.5,0),Gs,o,Hs,r,s),Yf.set(0,1),a=e.ray.intersectTriangle(Gl,Vl,Qo,!1,Zo),a===null))return;const l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:fi.getInterpolation(Zo,Gl,Qo,Vl,dg,Yf,pg,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Wl(n,e,t,i,r,s){Vs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Jo.x=s*Vs.x-r*Vs.y,Jo.y=r*Vs.x+s*Vs.y):Jo.copy(Vs),n.copy(e),n.x+=Jo.x,n.y+=Jo.y,n.applyMatrix4(my)}const ir=new z,qf=new z,Xl=new z,Yl=new z;class IE{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){qf.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),Yl.copy(this.origin).sub(qf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Xl),a=Yl.dot(this.direction),l=-Yl.dot(Xl),u=Yl.lengthSq(),f=Math.abs(1-o*o);let c,h,p,g;if(f>0)if(c=o*l-a,h=o*a-l,g=s*f,c>=0)if(h>=-g)if(h<=g){const S=1/f;c*=S,h*=S,p=c*(c+o*h+2*a)+h*(o*c+h+2*l)+u}else h=s,c=Math.max(0,-(o*h+a)),p=-c*c+h*(h+2*l)+u;else h=-s,c=Math.max(0,-(o*h+a)),p=-c*c+h*(h+2*l)+u;else h<=-g?(c=Math.max(0,-(-o*s+a)),h=c>0?-s:Math.min(Math.max(-s,-l),s),p=-c*c+h*(h+2*l)+u):h<=g?(c=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+u):(c=Math.max(0,-(o*s+a)),h=c>0?s:Math.min(Math.max(-s,-l),s),p=-c*c+h*(h+2*l)+u);else h=o>0?-s:s,c=Math.max(0,-(o*h+a)),p=-c*c+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(qf).addScaledVector(Xl,h),p}intersectSphere(e,t){if(e.radius<0)return null;ir.subVectors(e.center,this.origin);const i=ir.dot(this.direction),r=ir.dot(ir)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),c>=0?(a=(e.min.z-h.z)*c,l=(e.max.z-h.z)*c):(a=(e.max.z-h.z)*c,l=(e.min.z-h.z)*c),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,c=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,S=t.y-o.y,v=t.z-o.z,d=i.x-o.x,m=i.y-o.y,y=i.z-o.z,x=Math.abs(l),w=Math.abs(u),E=Math.abs(f);let _,M,D,b,R,L,I,C,U,X,k,G;if(x>=w&&x>=E?(D=l,L=c,U=g,G=d,l>=0?(_=u,M=f,b=h,R=p,I=S,C=v,X=m,k=y):(_=f,M=u,b=p,R=h,I=v,C=S,X=y,k=m)):w>=E?(D=u,L=h,U=S,G=m,u>=0?(_=f,M=l,b=p,R=c,I=v,C=g,X=y,k=d):(_=l,M=f,b=c,R=p,I=g,C=v,X=d,k=y)):(D=f,L=p,U=v,G=y,f>=0?(_=l,M=u,b=c,R=h,I=g,C=S,X=d,k=m):(_=u,M=l,b=h,R=c,I=S,C=g,X=m,k=d)),D===0)return null;const H=_/D,W=M/D,J=1/D,pe=b-H*L,be=R-W*L,Q=I-H*U,me=C-W*U,Ee=X-H*G,ue=k-W*G,ge=Ee*me-ue*Q,De=pe*ue-be*Ee,gt=Q*be-me*pe;if(r){if(ge<0||De<0||gt<0)return null}else if((ge<0||De<0||gt<0)&&(ge>0||De>0||gt>0))return null;const Ge=ge+De+gt;if(Ge===0)return null;const Je=J*(ge*L+De*U+gt*G);return(Ge>0?Je<0:Je>0)?null:this.at(Je/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class No extends yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mg=new pt,rs=new IE,ql=new fl,gg=new z,$l=new z,Kl=new z,Zl=new z,$f=new z,Jl=new z,vg=new z,Ql=new z;class gn extends an{constructor(e=new vn,t=new No){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Jl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],c=s[l];f!==0&&($f.fromBufferAttribute(c,e),o?Jl.addScaledVector($f,f):Jl.addScaledVector($f.sub(t),f))}t.add(Jl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),rs.copy(e.ray).recast(e.near),!(ql.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ql,gg)===null||rs.origin.distanceToSquared(gg)>(e.far-e.near)**2))&&(mg.copy(s).invert(),rs.copy(e.ray).applyMatrix4(mg),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,c=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=h.length;g<S;g++){const v=h[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,w=y;x<w;x+=3){const E=a.getX(x),_=a.getX(x+1),M=a.getX(x+2);r=jl(this,d,e,i,u,f,c,E,_,M),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let v=g,d=S;v<d;v+=3){const m=a.getX(v),y=a.getX(v+1),x=a.getX(v+2);r=jl(this,o,e,i,u,f,c,m,y,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=h.length;g<S;g++){const v=h[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,w=y;x<w;x+=3){const E=x,_=x+1,M=x+2;r=jl(this,d,e,i,u,f,c,E,_,M),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let v=g,d=S;v<d;v+=3){const m=v,y=v+1,x=v+2;r=jl(this,o,e,i,u,f,c,m,y,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function DE(n,e,t,i,r,s,o,a){let l;if(e.side===Un?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===_r,a),l===null)return null;Ql.copy(a),Ql.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Ql);return u<t.near||u>t.far?null:{distance:u,point:Ql.clone(),object:n}}function jl(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,$l),n.getVertexPosition(l,Kl),n.getVertexPosition(u,Zl);const f=DE(n,e,t,i,$l,Kl,Zl,vg);if(f){const c=new z;fi.getBarycoord(vg,$l,Kl,Zl,c),r&&(f.uv=fi.getInterpolatedAttribute(r,a,l,u,c,new ce)),s&&(f.uv1=fi.getInterpolatedAttribute(s,a,l,u,c,new ce)),o&&(f.normal=fi.getInterpolatedAttribute(o,a,l,u,c,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new z,materialIndex:0};fi.getNormal($l,Kl,Zl,h.normal),f.face=h,f.barycoord=c}return f}class gy extends An{constructor(e=null,t=1,i=1,r,s,o,a,l,u=dn,f=dn,c,h){super(null,o,a,l,u,f,r,s,c,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _g extends pi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new pt,xg=new pt,eu=[],yg=new jr,UE=new pt,jo=new gn,ea=new fl;class Io extends gn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _g(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,UE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),yg.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(yg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),ea.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ws),xg.multiplyMatrices(i,Ws),jo.matrixWorld=xg,jo.raycast(e,eu);for(let o=0,a=eu.length;o<a;o++){const l=eu[o];l.instanceId=s,l.object=this,t.push(l)}eu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _g(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new gy(new Float32Array(r*this.count),r,this.count,fm,Pi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ss=new fl,OE=new ce(.5,.5),tu=new z;class el{constructor(e=new Lr,t=new Lr,i=new Lr,r=new Lr,s=new Lr,o=new Lr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],f=s[4],c=s[5],h=s[6],p=s[7],g=s[8],S=s[9],v=s[10],d=s[11],m=s[12],y=s[13],x=s[14],w=s[15];if(r[0].setComponents(u-o,p-f,d-g,w-m).normalize(),r[1].setComponents(u+o,p+f,d+g,w+m).normalize(),r[2].setComponents(u+a,p+c,d+S,w+y).normalize(),r[3].setComponents(u-a,p-c,d-S,w-y).normalize(),i)r[4].setComponents(l,h,v,x).normalize(),r[5].setComponents(u-l,p-h,d-v,w-x).normalize();else if(r[4].setComponents(u-l,p-h,d-v,w-x).normalize(),t===Li)r[5].setComponents(u+l,p+h,d+v,w+x).normalize();else if(t===ja)r[5].setComponents(l,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);const t=OE.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(tu.x=r.normal.x>0?e.max.x:e.min.x,tu.y=r.normal.y>0?e.max.y:e.min.y,tu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sg=new pt;class _m{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Sg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new el),i[r].setFromProjectionMatrix(Sg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new _m().copy(this)}}class vy extends An{constructor(e=[],t=Mo,i,r,s,o,a,l,u,f){super(e,t,i,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _y extends An{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class To extends An{constructor(e,t,i=Ki,r,s,o,a=dn,l=dn,u,f=$r,c=1){if(f!==$r&&f!==Fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:c};super(h,r,s,o,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xy extends To{constructor(e,t=Ki,i=Mo,r,s,o=dn,a=dn,l,u=$r){const f={width:e,height:e,depth:1},c=[f,f,f,f,f,f];super(e,e,t,i,r,s,o,a,l,u),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class yy extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rs extends vn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],c=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(c,2));function g(S,v,d,m,y,x,w,E,_,M,D){const b=x/_,R=w/M,L=x/2,I=w/2,C=E/2,U=_+1,X=M+1;let k=0,G=0;const H=new z;for(let W=0;W<X;W++){const J=W*R-I;for(let pe=0;pe<U;pe++){const be=pe*b-L;H[S]=be*m,H[v]=J*y,H[d]=C,u.push(H.x,H.y,H.z),H[S]=0,H[v]=0,H[d]=E>0?1:-1,f.push(H.x,H.y,H.z),c.push(pe/_),c.push(1-W/M),k+=1}}for(let W=0;W<M;W++)for(let J=0;J<_;J++){const pe=h+J+U*W,be=h+J+U*(W+1),Q=h+(J+1)+U*(W+1),me=h+(J+1)+U*W;l.push(pe,be,me),l.push(be,Q,me),G+=6}a.addGroup(p,G,D),p+=G,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hn extends vn{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],f=t/2,c=Math.PI/2*e,h=t,p=2*c+h,g=i*2+s,S=r+1,v=new z,d=new z;for(let m=0;m<=g;m++){let y=0,x=0,w=0,E=0;if(m<=i){const D=m/i,b=D*Math.PI/2;x=-f-e*Math.cos(b),w=e*Math.sin(b),E=-e*Math.cos(b),y=D*c}else if(m<=i+s){const D=(m-i)/s;x=-f+D*t,w=e,E=0,y=c+D*h}else{const D=(m-i-s)/i,b=D*Math.PI/2;x=f+e*Math.sin(b),w=e*Math.cos(b),E=e*Math.sin(b),y=c+h+D*c}const _=Math.max(0,Math.min(1,y/p));let M=0;m===0?M=.5/r:m===g&&(M=-.5/r);for(let D=0;D<=r;D++){const b=D/r,R=b*Math.PI*2,L=Math.sin(R),I=Math.cos(R);d.x=-w*I,d.y=x,d.z=w*L,a.push(d.x,d.y,d.z),v.set(-w*I,E,w*L),v.normalize(),l.push(v.x,v.y,v.z),u.push(b+M,_)}if(m>0){const D=(m-1)*S;for(let b=0;b<r;b++){const R=D+b,L=D+b+1,I=m*S+b,C=m*S+b+1;o.push(R,L,I),o.push(L,C,I)}}}this.setIndex(o),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class xm extends vn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new z,f=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let c=0,h=3;c<=t;c++,h+=3){const p=i+c/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(a,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ln extends vn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],c=[],h=[],p=[];let g=0;const S=[],v=i/2;let d=0;m(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(p,2));function m(){const x=new z,w=new z;let E=0;const _=(t-e)/i;for(let M=0;M<=s;M++){const D=[],b=M/s,R=b*(t-e)+e;for(let L=0;L<=r;L++){const I=L/r,C=I*l+a,U=Math.sin(C),X=Math.cos(C);w.x=R*U,w.y=-b*i+v,w.z=R*X,c.push(w.x,w.y,w.z),x.set(U,_,X).normalize(),h.push(x.x,x.y,x.z),p.push(I,1-b),D.push(g++)}S.push(D)}for(let M=0;M<r;M++)for(let D=0;D<s;D++){const b=S[D][M],R=S[D+1][M],L=S[D+1][M+1],I=S[D][M+1];(e>0||D!==0)&&(f.push(b,R,I),E+=3),(t>0||D!==s-1)&&(f.push(R,L,I),E+=3)}u.addGroup(d,E,0),d+=E}function y(x){const w=g,E=new ce,_=new z;let M=0;const D=x===!0?e:t,b=x===!0?1:-1;for(let L=1;L<=r;L++)c.push(0,v*b,0),h.push(0,b,0),p.push(.5,.5),g++;const R=g;for(let L=0;L<=r;L++){const C=L/r*l+a,U=Math.cos(C),X=Math.sin(C);_.x=D*X,_.y=v*b,_.z=D*U,c.push(_.x,_.y,_.z),h.push(0,b,0),E.x=U*.5+.5,E.y=X*.5*b+.5,p.push(E.x,E.y),g++}for(let L=0;L<r;L++){const I=w+L,C=R+L;x===!0?f.push(C,C+1,I):f.push(C+1,C,I),M+=3}u.addGroup(d,M,x===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mc extends ln{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Mc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const f=i[r],h=i[r+1]-f,p=(o-f)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ce:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,r=[],s=[],o=[],a=new z,l=new pt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let u=Number.MAX_VALUE;const f=Math.abs(r[0].x),c=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=u&&(u=f,i.set(1,0,0)),c<=u&&(u=c,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(at(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(at(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ym extends Zi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),h=l-this.aX,p=u-this.aY;l=h*f-p*c+this.aX,u=h*c+p*f+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class FE extends ym{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,f,c){let h=(o-s)/u-(a-s)/(u+f)+(a-o)/f,p=(a-o)/f-(l-o)/(f+c)+(l-a)/c;h*=f,p*=f,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Mg=new z,Eg=new z,Kf=new Sm,Zf=new Sm,Jf=new Sm;class kE extends Zi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,f;this.closed||a>0?u=r[(a-1)%s]:(Eg.subVectors(r[0],r[1]).add(r[0]),u=Eg);const c=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Mg.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Mg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(c),p),S=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p);S<1e-4&&(S=1),g<1e-4&&(g=S),v<1e-4&&(v=S),Kf.initNonuniformCatmullRom(u.x,c.x,h.x,f.x,g,S,v),Zf.initNonuniformCatmullRom(u.y,c.y,h.y,f.y,g,S,v),Jf.initNonuniformCatmullRom(u.z,c.z,h.z,f.z,g,S,v)}else this.curveType==="catmullrom"&&(Kf.initCatmullRom(u.x,c.x,h.x,f.x,this.tension),Zf.initCatmullRom(u.y,c.y,h.y,f.y,this.tension),Jf.initCatmullRom(u.z,c.z,h.z,f.z,this.tension));return i.set(Kf.calc(l),Zf.calc(l),Jf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function wg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function BE(n,e){const t=1-n;return t*t*e}function zE(n,e){return 2*(1-n)*n*e}function HE(n,e){return n*n*e}function Ra(n,e,t,i){return BE(n,e)+zE(n,t)+HE(n,i)}function GE(n,e){const t=1-n;return t*t*t*e}function VE(n,e){const t=1-n;return 3*t*t*n*e}function WE(n,e){return 3*(1-n)*n*n*e}function XE(n,e){return n*n*n*e}function Ca(n,e,t,i,r){return GE(n,e)+VE(n,t)+WE(n,i)+XE(n,r)}class Sy extends Zi{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ca(e,r.x,s.x,o.x,a.x),Ca(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class YE extends Zi{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ca(e,r.x,s.x,o.x,a.x),Ca(e,r.y,s.y,o.y,a.y),Ca(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class My extends Zi{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qE extends Zi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ey extends Zi{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ra(e,r.x,s.x,o.x),Ra(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $E extends Zi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ra(e,r.x,s.x,o.x),Ra(e,r.y,s.y,o.y),Ra(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wy extends Zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],f=r[o>r.length-2?r.length-1:o+1],c=r[o>r.length-3?r.length-1:o+2];return i.set(wg(a,l.x,u.x,f.x,c.x),wg(a,l.y,u.y,f.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var jd=Object.freeze({__proto__:null,ArcCurve:FE,CatmullRomCurve3:kE,CubicBezierCurve:Sy,CubicBezierCurve3:YE,EllipseCurve:ym,LineCurve:My,LineCurve3:qE,QuadraticBezierCurve:Ey,QuadraticBezierCurve3:$E,SplineCurve:wy});class KE extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const f=l[u];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new jd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Tg extends KE{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new My(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Ey(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Sy(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new wy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new ym(e,t,i,r,s,o,a,l);if(this.curves.length>0){const c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);const f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Mm extends Tg{constructor(e){super(e),this.uuid=Qr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Tg().fromJSON(r))}return this}}function ZE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Ty(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=tw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let f=a,c=l;for(let h=t;h<r;h+=t){const p=n[h],g=n[h+1];p<a&&(a=p),g<l&&(l=g),p>f&&(f=p),g>c&&(c=g)}u=Math.max(f-a,c-l),u=u!==0?32767/u:0}return tl(s,o,t,a,l,u,0),o}function Ty(n,e,t,i,r){let s;if(r===hw(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Ag(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Ag(o/i|0,n[o],n[o+1],s);return s&&Ao(s,s.next)&&(il(s),s=s.next),s}function ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ao(t,t.next)||kt(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function tl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&ow(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?QE(n,i,r,s):JE(n)){e.push(l.i,n.i,u.i),il(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=jE(ws(n),e),tl(n,e,t,i,r,s,2)):o===2&&ew(n,e,t,i,r,s):tl(ws(n),e,t,i,r,s,1);break}}}function JE(n){const e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,f=Math.min(r,s,o),c=Math.min(a,l,u),h=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=h&&g.y>=c&&g.y<=p&&pa(r,a,s,l,o,u,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function QE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(kt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,f=r.y,c=s.y,h=o.y,p=Math.min(a,l,u),g=Math.min(f,c,h),S=Math.max(a,l,u),v=Math.max(f,c,h),d=ep(p,g,e,t,i),m=ep(S,v,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=d&&x&&x.z<=m;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&pa(a,f,l,c,u,h,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=S&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&pa(a,f,l,c,u,h,x.x,x.y)&&kt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&pa(a,f,l,c,u,h,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=m;){if(x.x>=p&&x.x<=S&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&pa(a,f,l,c,u,h,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function jE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ao(i,r)&&by(i,t,t.next,r)&&nl(i,r)&&nl(r,i)&&(e.push(i.i,t.i,r.i),il(t),il(t.next),t=n=r),t=t.next}while(t!==n);return ws(t)}function ew(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uw(o,a)){let l=Ry(o,a);o=ws(o,o.next),l=ws(l,l.next),tl(o,e,t,i,r,s,0),tl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function tw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Ty(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(lw(u))}r.sort(nw);for(let s=0;s<r.length;s++)t=iw(r[s],t);return t}function nw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function iw(n,e){const t=rw(n,e);if(!t)return e;const i=Ry(t,n);return ws(i,i.next),ws(t,t.next)}function rw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Ao(n,t))return t;do{if(Ao(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const c=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=i&&c>s&&(s=c,o=t.x<t.next.x?t:t.next,c===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let f=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ay(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const c=Math.abs(r-t.y)/(i-t.x);nl(t,n)&&(c<f||c===f&&(t.x>o.x||t.x===o.x&&sw(o,t)))&&(o=t,f=c)}t=t.next}while(t!==a);return o}function sw(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function ow(n,e,t,i){let r=n;do r.z===0&&(r.z=ep(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,aw(r)}function aw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function ep(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function lw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ay(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function pa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Ay(n,e,t,i,r,s,o,a)}function uw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!cw(n,e)&&(nl(n,e)&&nl(e,n)&&fw(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Ao(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ao(n,e){return n.x===e.x&&n.y===e.y}function by(n,e,t,i){const r=iu(kt(n,e,t)),s=iu(kt(n,e,i)),o=iu(kt(t,i,n)),a=iu(kt(t,i,e));return!!(r!==s&&o!==a||r===0&&nu(n,t,e)||s===0&&nu(n,i,e)||o===0&&nu(t,n,i)||a===0&&nu(t,e,i))}function nu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function iu(n){return n>0?1:n<0?-1:0}function cw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&by(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function nl(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function fw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ry(n,e){const t=tp(n.i,n.x,n.y),i=tp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Ag(n,e,t,i){const r=tp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hw(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class dw{static triangulate(e,t,i=2){return ZE(e,t,i)}}class oo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return oo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];bg(e),Rg(i,e);let o=e.length;t.forEach(bg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Rg(i,t[l]);const a=dw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function bg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Rg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Xc extends vn{constructor(e=new Mm([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new Tt(r,3)),this.setAttribute("uv",new Tt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:pw;let y,x=!1,w,E,_,M;if(d){y=d.getSpacedPoints(f),x=!0,h=!1;const re=d.isCatmullRomCurve3?d.closed:!1;w=d.computeFrenetFrames(f,re),E=new z,_=new z,M=new z}h||(v=0,p=0,g=0,S=0);const D=a.extractPoints(u);let b=D.shape;const R=D.holes;if(!oo.isClockWise(b)){b=b.reverse();for(let re=0,Me=R.length;re<Me;re++){const we=R[re];oo.isClockWise(we)&&(R[re]=we.reverse())}}function I(re){const we=10000000000000001e-36;let ve=re[0];for(let Ae=1;Ae<=re.length;Ae++){const Ve=Ae%re.length,Ue=re[Ve],Qe=Ue.x-ve.x,Ke=Ue.y-ve.y,je=Qe*Qe+Ke*Ke,F=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ve.x),Math.abs(ve.y)),bt=we*F*F;if(je<=bt){re.splice(Ve,1),Ae--;continue}ve=Ue}}I(b),R.forEach(I);const C=R.length,U=b;for(let re=0;re<C;re++){const Me=R[re];b=b.concat(Me)}function X(re,Me,we){return Me||xt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Me,we)}const k=b.length;function G(re,Me,we){let ve,Ae,Ve;const Ue=re.x-Me.x,Qe=re.y-Me.y,Ke=we.x-re.x,je=we.y-re.y,F=Ue*Ue+Qe*Qe,bt=Ue*je-Qe*Ke;if(Math.abs(bt)>Number.EPSILON){const We=Math.sqrt(F),vt=Math.sqrt(Ke*Ke+je*je),de=Me.x-Qe/We,mt=Me.y+Ue/We,Ce=we.x-je/vt,Ye=we.y+Ke/vt,P=((Ce-de)*je-(Ye-mt)*Ke)/(Ue*je-Qe*Ke);ve=de+Ue*P-re.x,Ae=mt+Qe*P-re.y;const T=ve*ve+Ae*Ae;if(T<=2)return new ce(ve,Ae);Ve=Math.sqrt(T/2)}else{let We=!1;Ue>Number.EPSILON?Ke>Number.EPSILON&&(We=!0):Ue<-Number.EPSILON?Ke<-Number.EPSILON&&(We=!0):Math.sign(Qe)===Math.sign(je)&&(We=!0),We?(ve=-Qe,Ae=Ue,Ve=Math.sqrt(F)):(ve=Ue,Ae=Qe,Ve=Math.sqrt(F/2))}return new ce(ve/Ve,Ae/Ve)}const H=[];for(let re=0,Me=U.length,we=Me-1,ve=re+1;re<Me;re++,we++,ve++)we===Me&&(we=0),ve===Me&&(ve=0),H[re]=G(U[re],U[we],U[ve]);const W=[];let J,pe=H.concat();for(let re=0,Me=C;re<Me;re++){const we=R[re];J=[];for(let ve=0,Ae=we.length,Ve=Ae-1,Ue=ve+1;ve<Ae;ve++,Ve++,Ue++)Ve===Ae&&(Ve=0),Ue===Ae&&(Ue=0),J[ve]=G(we[ve],we[Ve],we[Ue]);W.push(J),pe=pe.concat(J)}let be;if(v===0)be=oo.triangulateShape(U,R);else{const re=[],Me=[];for(let we=0;we<v;we++){const ve=we/v,Ae=p*Math.cos(ve*Math.PI/2),Ve=g*Math.sin(ve*Math.PI/2)+S;for(let Ue=0,Qe=U.length;Ue<Qe;Ue++){const Ke=X(U[Ue],H[Ue],Ve);De(Ke.x,Ke.y,-Ae),ve===0&&re.push(Ke)}for(let Ue=0,Qe=C;Ue<Qe;Ue++){const Ke=R[Ue];J=W[Ue];const je=[];for(let F=0,bt=Ke.length;F<bt;F++){const We=X(Ke[F],J[F],Ve);De(We.x,We.y,-Ae),ve===0&&je.push(We)}ve===0&&Me.push(je)}}be=oo.triangulateShape(re,Me)}const Q=be.length,me=g+S;for(let re=0;re<k;re++){const Me=h?X(b[re],pe[re],me):b[re];x?(_.copy(w.normals[0]).multiplyScalar(Me.x),E.copy(w.binormals[0]).multiplyScalar(Me.y),M.copy(y[0]).add(_).add(E),De(M.x,M.y,M.z)):De(Me.x,Me.y,0)}for(let re=1;re<=f;re++)for(let Me=0;Me<k;Me++){const we=h?X(b[Me],pe[Me],me):b[Me];x?(_.copy(w.normals[re]).multiplyScalar(we.x),E.copy(w.binormals[re]).multiplyScalar(we.y),M.copy(y[re]).add(_).add(E),De(M.x,M.y,M.z)):De(we.x,we.y,c/f*re)}for(let re=v-1;re>=0;re--){const Me=re/v,we=p*Math.cos(Me*Math.PI/2),ve=g*Math.sin(Me*Math.PI/2)+S;for(let Ae=0,Ve=U.length;Ae<Ve;Ae++){const Ue=X(U[Ae],H[Ae],ve);De(Ue.x,Ue.y,c+we)}for(let Ae=0,Ve=R.length;Ae<Ve;Ae++){const Ue=R[Ae];J=W[Ae];for(let Qe=0,Ke=Ue.length;Qe<Ke;Qe++){const je=X(Ue[Qe],J[Qe],ve);x?De(je.x,je.y+y[f-1].y,y[f-1].x+we):De(je.x,je.y,c+we)}}}Ee(),ue();function Ee(){const re=r.length/3;if(h){let Me=0,we=k*Me;for(let ve=0;ve<Q;ve++){const Ae=be[ve];gt(Ae[2]+we,Ae[1]+we,Ae[0]+we)}Me=f+v*2,we=k*Me;for(let ve=0;ve<Q;ve++){const Ae=be[ve];gt(Ae[0]+we,Ae[1]+we,Ae[2]+we)}}else{for(let Me=0;Me<Q;Me++){const we=be[Me];gt(we[2],we[1],we[0])}for(let Me=0;Me<Q;Me++){const we=be[Me];gt(we[0]+k*f,we[1]+k*f,we[2]+k*f)}}i.addGroup(re,r.length/3-re,0)}function ue(){const re=r.length/3;let Me=0;ge(U,Me),Me+=U.length;for(let we=0,ve=R.length;we<ve;we++){const Ae=R[we];ge(Ae,Me),Me+=Ae.length}i.addGroup(re,r.length/3-re,1)}function ge(re,Me){let we=re.length;for(;--we>=0;){const ve=we;let Ae=we-1;Ae<0&&(Ae=re.length-1);for(let Ve=0,Ue=f+v*2;Ve<Ue;Ve++){const Qe=k*Ve,Ke=k*(Ve+1),je=Me+ve+Qe,F=Me+Ae+Qe,bt=Me+Ae+Ke,We=Me+ve+Ke;Ge(je,F,bt,We)}}}function De(re,Me,we){l.push(re),l.push(Me),l.push(we)}function gt(re,Me,we){Je(re),Je(Me),Je(we);const ve=r.length/3,Ae=m.generateTopUV(i,r,ve-3,ve-2,ve-1);Xe(Ae[0]),Xe(Ae[1]),Xe(Ae[2])}function Ge(re,Me,we,ve){Je(re),Je(Me),Je(ve),Je(Me),Je(we),Je(ve);const Ae=r.length/3,Ve=m.generateSideWallUV(i,r,Ae-6,Ae-3,Ae-2,Ae-1);Xe(Ve[0]),Xe(Ve[1]),Xe(Ve[3]),Xe(Ve[1]),Xe(Ve[2]),Xe(Ve[3])}function Je(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function Xe(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return mw(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new jd[r.type]().fromJSON(r)),new Xc(i,e.options)}}const pw={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],f=e[r*3+1];return[new ce(s,o),new ce(a,l),new ce(u,f)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],f=e[i*3+1],c=e[i*3+2],h=e[r*3],p=e[r*3+1],g=e[r*3+2],S=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-f)<Math.abs(o-u)?[new ce(o,1-l),new ce(u,1-c),new ce(h,1-g),new ce(S,1-d)]:[new ce(a,1-l),new ce(f,1-c),new ce(p,1-g),new ce(v,1-d)]}};function mw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Em extends vn{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],f=1/t,c=new z,h=new ce,p=new z,g=new z,S=new z;let v=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,g.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(g)}for(let m=0;m<=t;m++){const y=i+m*f*r,x=Math.sin(y),w=Math.cos(y);for(let E=0;E<=e.length-1;E++){c.x=e[E].x*x,c.y=e[E].y,c.z=e[E].x*w,o.push(c.x,c.y,c.z),h.x=m/t,h.y=E/(e.length-1),a.push(h.x,h.y);const _=l[3*E+0]*x,M=l[3*E+1],D=l[3*E+0]*w;u.push(_,M,D)}}for(let m=0;m<t;m++)for(let y=0;y<e.length-1;y++){const x=y+m*e.length,w=x,E=x+e.length,_=x+e.length+1,M=x+1;s.push(w,E,M),s.push(_,M,E)}this.setIndex(s),this.setAttribute("position",new Tt(o,3)),this.setAttribute("uv",new Tt(a,2)),this.setAttribute("normal",new Tt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Em(e.points,e.segments,e.phiStart,e.phiLength)}}class Fi extends vn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,c=e/a,h=t/l,p=[],g=[],S=[],v=[];for(let d=0;d<f;d++){const m=d*h-o;for(let y=0;y<u;y++){const x=y*c-s;g.push(x,-m,0),S.push(0,0,1),v.push(y/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const y=m+u*d,x=m+u*(d+1),w=m+1+u*(d+1),E=m+1+u*d;p.push(y,x,E),p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(S,3)),this.setAttribute("uv",new Tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class yt extends vn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const f=[],c=new z,h=new z,p=[],g=[],S=[],v=[];for(let d=0;d<=i;d++){const m=[],y=d/i,x=o+y*a,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w);let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const D=M/t,b=r+D*s;c.x=-E*Math.cos(b),c.y=w,c.z=E*Math.sin(b),g.push(c.x,c.y,c.z),h.copy(c).normalize(),S.push(h.x,h.y,h.z),v.push(D+_,1-y),m.push(u++)}f.push(m)}for(let d=0;d<i;d++)for(let m=0;m<t;m++){const y=f[d][m+1],x=f[d][m],w=f[d+1][m],E=f[d+1][m+1];(d!==0||o>0)&&p.push(y,x,E),(d!==i-1||l<Math.PI)&&p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(S,3)),this.setAttribute("uv",new Tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Di extends vn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],c=[],h=new z,p=new z,g=new z;for(let S=0;S<=i;S++){const v=o+S/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),g.subVectors(p,h).normalize(),f.push(g.x,g.y,g.z),c.push(d/r),c.push(S/i)}}for(let S=1;S<=i;S++)for(let v=1;v<=r;v++){const d=(r+1)*S+v-1,m=(r+1)*(S-1)+v-1,y=(r+1)*(S-1)+v,x=(r+1)*S+v;l.push(d,m,x),l.push(m,y,x)}this.setIndex(l),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function bo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Cg(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Cg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Ln(n){const e={};for(let t=0;t<n.length;t++){const i=bo(n[t]);for(const r in i)e[r]=i[r]}return e}function Cg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const rl={clone:bo,merge:Ln};var vw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_w=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vw,this.fragmentShader=_w,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=gw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Py extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ec extends yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xw extends yr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Fe(16777215),this.specular=new Fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pg extends yr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Fe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class yw extends yr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sw extends yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mw extends yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yc extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ly extends Yc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Qf=new pt,Lg=new z,Ng=new z;class Ny{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Lg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lg),Ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ng),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===ja||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ru=new z,su=new Oi,zi=new z;class Iy extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ru,su,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,su,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ru,su,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,su,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const br=new z,Ig=new ce,Dg=new ce;class ei extends Iy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Af*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qd*2*Math.atan(Math.tan(Af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Ig,Dg),t.subVectors(Dg,Ig)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Af*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ew extends Ny{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}}class Dy extends Yc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ew}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class wm extends Iy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ww extends Ny{constructor(){super(new wm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class np extends Yc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new ww}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Xs=-90,Ys=1;class ip extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ei(Xs,Ys,e,t);r.layers=this.layers,this.add(r);const s=new ei(Xs,Ys,e,t);s.layers=this.layers,this.add(s);const o=new ei(Xs,Ys,e,t);o.layers=this.layers,this.add(o);const a=new ei(Xs,Ys,e,t);a.layers=this.layers,this.add(a);const l=new ei(Xs,Ys,e,t);l.layers=this.layers,this.add(l);const u=new ei(Xs,Ys,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,f]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(c,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Tw extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Aw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function bw(){this._document.hidden===!1&&this.reset()}function Ug(n,e,t,i){const r=Rw(i);switch(t){case ty:return n*e;case fm:return n*e/r.components*r.byteLength;case hm:return n*e/r.components*r.byteLength;case Es:return n*e*2/r.components*r.byteLength;case dm:return n*e*2/r.components*r.byteLength;case ny:return n*e*3/r.components*r.byteLength;case Yi:return n*e*4/r.components*r.byteLength;case pm:return n*e*4/r.components*r.byteLength;case Du:case Uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ou:case Fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ed:case Td:return Math.max(n,16)*Math.max(e,8)/4;case Md:case wd:return Math.max(n,8)*Math.max(e,8)/2;case Ad:case bd:case Cd:case Pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rd:case mc:case Ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Id:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Od:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yd:case qd:case $d:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kd:case Zd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gc:case Jd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rw(n){switch(n){case ti:case Jx:return{byteLength:1,components:1};case Qa:case Qx:case On:return{byteLength:2,components:1};case um:case cm:return{byteLength:2,components:4};case Ki:case lm:case Pi:return{byteLength:4,components:1};case jx:case ey:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tm}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Cw(n){const e=new WeakMap;function t(a,l){const u=a.array,f=a.usage,c=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,f),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function i(a,l,u){const f=l.array,c=l.updateRanges;if(n.bindBuffer(u,a),c.length===0)n.bufferSubData(u,0,f);else{c.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<c.length;p++){const g=c[h],S=c[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,c[h]=S)}c.length=h+1;for(let p=0,g=c.length;p<g;p++){const S=c[p];n.bufferSubData(u,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var Pw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lw=`#ifdef USE_ALPHAHASH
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
#endif`,Nw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ow=`#ifdef USE_AOMAP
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
#endif`,Fw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kw=`#ifdef USE_BATCHING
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
#endif`,Bw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vw=`#ifdef USE_IRIDESCENCE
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
#endif`,Ww=`#ifdef USE_BUMPMAP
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
#endif`,Xw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$w=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jw=`#define PI 3.141592653589793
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
} // validated`,eT=`vec3 transformedNormal = objectNormal;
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
#endif`,tT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sT="gl_FragColor = linearToOutputTexel( gl_FragColor );",oT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aT=`#ifdef USE_ENVMAP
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
#endif`,lT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uT=`#ifdef USE_ENVMAP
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
#endif`,cT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fT=`#ifdef USE_ENVMAP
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
#endif`,hT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gT=`#ifdef USE_GRADIENTMAP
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
}`,vT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_T=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ST=`#ifdef USE_ENVMAP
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
#endif`,MT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ET=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AT=`PhysicalMaterial material;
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
#endif`,bT=`uniform sampler2D dfgLUT;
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
}`,RT=`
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
#endif`,CT=`#if defined( RE_IndirectDiffuse )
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
#endif`,PT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BT=`#if defined( USE_POINTS_UV )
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
#endif`,zT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,VT=`#if defined( USE_MORPHCOLORS )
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
#endif`,WT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XT=`#ifdef USE_MORPHTARGETS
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
#endif`,YT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$T=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QT=`#ifdef USE_NORMALMAP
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
#endif`,jT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p2=`float getShadowMask() {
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
}`,m2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,v2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,x2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P2=`uniform sampler2D t2D;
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform float backgroundBlurriness;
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`#include <common>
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
}`,O2=`#if DEPTH_PACKING == 3200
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
}`,F2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H2=`uniform float scale;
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
}`,G2=`uniform vec3 diffuse;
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
}`,V2=`#include <common>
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#define LAMBERT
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
}`,Y2=`#define LAMBERT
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
}`,q2=`#define MATCAP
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
}`,$2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,Z2=`#define NORMAL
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
}`,J2=`#define PHONG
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
}`,Q2=`#define PHONG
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
}`,j2=`#define STANDARD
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
}`,eA=`#define STANDARD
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
}`,tA=`#define TOON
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
}`,nA=`#define TOON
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
}`,iA=`uniform float size;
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
}`,rA=`uniform vec3 diffuse;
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
}`,sA=`#include <common>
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
}`,oA=`uniform vec3 color;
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
}`,aA=`uniform float rotation;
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
}`,lA=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Pw,alphahash_pars_fragment:Lw,alphamap_fragment:Nw,alphamap_pars_fragment:Iw,alphatest_fragment:Dw,alphatest_pars_fragment:Uw,aomap_fragment:Ow,aomap_pars_fragment:Fw,batching_pars_vertex:kw,batching_vertex:Bw,begin_vertex:zw,beginnormal_vertex:Hw,bsdfs:Gw,iridescence_fragment:Vw,bumpmap_pars_fragment:Ww,clipping_planes_fragment:Xw,clipping_planes_pars_fragment:Yw,clipping_planes_pars_vertex:qw,clipping_planes_vertex:$w,color_fragment:Kw,color_pars_fragment:Zw,color_pars_vertex:Jw,color_vertex:Qw,common:jw,defaultnormal_vertex:eT,displacementmap_pars_vertex:tT,displacementmap_vertex:nT,emissivemap_fragment:iT,emissivemap_pars_fragment:rT,colorspace_fragment:sT,colorspace_pars_fragment:oT,envmap_fragment:aT,envmap_common_pars_fragment:lT,envmap_pars_fragment:uT,envmap_pars_vertex:cT,envmap_physical_pars_fragment:ST,envmap_vertex:fT,fog_vertex:hT,fog_pars_vertex:dT,fog_fragment:pT,fog_pars_fragment:mT,gradientmap_pars_fragment:gT,lightmap_pars_fragment:vT,lights_lambert_fragment:_T,lights_lambert_pars_fragment:xT,lights_pars_begin:yT,lights_toon_fragment:MT,lights_toon_pars_fragment:ET,lights_phong_fragment:wT,lights_phong_pars_fragment:TT,lights_physical_fragment:AT,lights_physical_pars_fragment:bT,lights_fragment_begin:RT,lights_fragment_maps:CT,lights_fragment_end:PT,lightprobes_pars_fragment:LT,logdepthbuf_fragment:NT,logdepthbuf_pars_fragment:IT,logdepthbuf_pars_vertex:DT,logdepthbuf_vertex:UT,map_fragment:OT,map_pars_fragment:FT,map_particle_fragment:kT,map_particle_pars_fragment:BT,metalnessmap_fragment:zT,metalnessmap_pars_fragment:HT,morphinstance_vertex:GT,morphcolor_vertex:VT,morphnormal_vertex:WT,morphtarget_pars_vertex:XT,morphtarget_vertex:YT,normal_fragment_begin:qT,normal_fragment_maps:$T,normal_pars_fragment:KT,normal_pars_vertex:ZT,normal_vertex:JT,normalmap_pars_fragment:QT,clearcoat_normal_fragment_begin:jT,clearcoat_normal_fragment_maps:e2,clearcoat_pars_fragment:t2,iridescence_pars_fragment:n2,opaque_fragment:i2,packing:r2,premultiplied_alpha_fragment:s2,project_vertex:o2,dithering_fragment:a2,dithering_pars_fragment:l2,roughnessmap_fragment:u2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:f2,shadowmap_pars_vertex:h2,shadowmap_vertex:d2,shadowmask_pars_fragment:p2,skinbase_vertex:m2,skinning_pars_vertex:g2,skinning_vertex:v2,skinnormal_vertex:_2,specularmap_fragment:x2,specularmap_pars_fragment:y2,tonemapping_fragment:S2,tonemapping_pars_fragment:M2,transmission_fragment:E2,transmission_pars_fragment:w2,uv_pars_fragment:T2,uv_pars_vertex:A2,uv_vertex:b2,worldpos_vertex:R2,background_vert:C2,background_frag:P2,backgroundCube_vert:L2,backgroundCube_frag:N2,cube_vert:I2,cube_frag:D2,depth_vert:U2,depth_frag:O2,distance_vert:F2,distance_frag:k2,equirect_vert:B2,equirect_frag:z2,linedashed_vert:H2,linedashed_frag:G2,meshbasic_vert:V2,meshbasic_frag:W2,meshlambert_vert:X2,meshlambert_frag:Y2,meshmatcap_vert:q2,meshmatcap_frag:$2,meshnormal_vert:K2,meshnormal_frag:Z2,meshphong_vert:J2,meshphong_frag:Q2,meshphysical_vert:j2,meshphysical_frag:eA,meshtoon_vert:tA,meshtoon_frag:nA,points_vert:iA,points_frag:rA,shadow_vert:sA,shadow_frag:oA,sprite_vert:aA,sprite_frag:lA},Ne={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Vi={basic:{uniforms:Ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Ln([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Ln([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Ln([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Ln([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Ln([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Ln([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Ln([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Ln([Ne.lights,Ne.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Vi.physical={uniforms:Ln([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const ou={r:0,b:0,g:0},uA=new pt,Oy=new et;Oy.set(-1,0,0,0,1,0,0,0,1);function cA(n,e,t,i,r,s){const o=new Fe(0);let a=r===!0?0:1,l,u,f=null,c=0,h=null;function p(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const x=m.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(m){let y=!1;const x=p(m);x===null?v(o,a):x&&x.isColor&&(v(x,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(m,y){const x=p(y);x&&x.isCubeTexture?(u===void 0&&(u=new gn(new Rs(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:bo(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(uA.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Oy),u.material.toneMapped=dt.getTransfer(x.colorSpace)!==At,(f!==x||c!==x.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=x,c=x.version,h=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new gn(new Fi(2,2),new Yn({name:"BackgroundMaterial",uniforms:bo(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||c!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=x,c=x.version,h=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,y){m.getRGB(ou,Cy(n)),t.buffers.color.setClear(ou.r,ou.g,ou.b,y,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:S,dispose:d}}function fA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(R,L,I,C,U){let X=!1;const k=c(R,C,I,L);s!==k&&(s=k,u(s.object)),X=p(R,C,I,U),X&&g(R,C,I,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(R,L,I,C),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function u(R){return n.bindVertexArray(R)}function f(R){return n.deleteVertexArray(R)}function c(R,L,I,C){const U=C.wireframe===!0;let X=i[L.id];X===void 0&&(X={},i[L.id]=X);const k=R.isInstancedMesh===!0?R.id:0;let G=X[k];G===void 0&&(G={},X[k]=G);let H=G[I.id];H===void 0&&(H={},G[I.id]=H);let W=H[U];return W===void 0&&(W=h(l()),H[U]=W),W}function h(R){const L=[],I=[],C=[];for(let U=0;U<t;U++)L[U]=0,I[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:C,object:R,attributes:{},index:null}}function p(R,L,I,C){const U=s.attributes,X=L.attributes;let k=0;const G=I.getAttributes();for(const H in G)if(G[H].location>=0){const J=U[H];let pe=X[H];if(pe===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(pe=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(pe=R.instanceColor)),J===void 0||J.attribute!==pe||pe&&J.data!==pe.data)return!0;k++}return s.attributesNum!==k||s.index!==C}function g(R,L,I,C){const U={},X=L.attributes;let k=0;const G=I.getAttributes();for(const H in G)if(G[H].location>=0){let J=X[H];J===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));const pe={};pe.attribute=J,J&&J.data&&(pe.data=J.data),U[H]=pe,k++}s.attributes=U,s.attributesNum=k,s.index=C}function S(){const R=s.newAttributes;for(let L=0,I=R.length;L<I;L++)R[L]=0}function v(R){d(R,0)}function d(R,L){const I=s.newAttributes,C=s.enabledAttributes,U=s.attributeDivisors;I[R]=1,C[R]===0&&(n.enableVertexAttribArray(R),C[R]=1),U[R]!==L&&(n.vertexAttribDivisor(R,L),U[R]=L)}function m(){const R=s.newAttributes,L=s.enabledAttributes;for(let I=0,C=L.length;I<C;I++)L[I]!==R[I]&&(n.disableVertexAttribArray(I),L[I]=0)}function y(R,L,I,C,U,X,k){k===!0?n.vertexAttribIPointer(R,L,I,U,X):n.vertexAttribPointer(R,L,I,C,U,X)}function x(R,L,I,C){S();const U=C.attributes,X=I.getAttributes(),k=L.defaultAttributeValues;for(const G in X){const H=X[G];if(H.location>=0){let W=U[G];if(W===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){const J=W.normalized,pe=W.itemSize,be=e.get(W);if(be===void 0)continue;const Q=be.buffer,me=be.type,Ee=be.bytesPerElement,ue=me===n.INT||me===n.UNSIGNED_INT||W.gpuType===lm;if(W.isInterleavedBufferAttribute){const ge=W.data,De=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,gt=W.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ge=0;Ge<H.locationSize;Ge++)d(H.location+Ge,ge.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ge=0;Ge<H.locationSize;Ge++)v(H.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Ge=0;Ge<H.locationSize;Ge++)y(H.location+Ge,pe/H.locationSize,me,J,De*Ee,(gt+pe/H.locationSize*Ge)*Ee,ue)}else{if(W.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)d(H.location+ge,W.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ge=0;ge<H.locationSize;ge++)v(H.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ge=0;ge<H.locationSize;ge++)y(H.location+ge,pe/H.locationSize,me,J,pe*Ee,pe/H.locationSize*ge*Ee,ue)}}else if(k!==void 0){const J=k[G];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(H.location,J);break;case 3:n.vertexAttrib3fv(H.location,J);break;case 4:n.vertexAttrib4fv(H.location,J);break;default:n.vertexAttrib1fv(H.location,J)}}}}m()}function w(){D();for(const R in i){const L=i[R];for(const I in L){const C=L[I];for(const U in C){const X=C[U];for(const k in X)f(X[k].object),delete X[k];delete C[U]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;const L=i[R.id];for(const I in L){const C=L[I];for(const U in C){const X=C[U];for(const k in X)f(X[k].object),delete X[k];delete C[U]}}delete i[R.id]}function _(R){for(const L in i){const I=i[L];for(const C in I){const U=I[C];if(U[R.id]===void 0)continue;const X=U[R.id];for(const k in X)f(X[k].object),delete X[k];delete U[R.id]}}}function M(R){for(const L in i){const I=i[L],C=R.isInstancedMesh===!0?R.id:0,U=I[C];if(U!==void 0){for(const X in U){const k=U[X];for(const G in k)f(k[G].object),delete k[G];delete U[X]}delete I[C],Object.keys(I).length===0&&delete i[L]}}}function D(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:v,disableUnusedAttributes:m}}function hA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let p=0;p<f;p++)h+=u[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function dA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Yi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const M=_===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ti&&_!==Pi&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const f=l(u);f!==u&&(Ze("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:E}}function pA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Lr,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){const p=c.length!==0||h||i!==0||r;return r=h,i=c.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,h){t=f(c,h,0)},this.setState=function(c,h,p){const g=c.clippingPlanes,S=c.clipIntersection,v=c.clipShadows,d=n.get(c);if(!r||g===null||g.length===0||s&&!v)s?f(null):u();else{const m=s?0:i,y=m*4;let x=d.clippingState||null;l.value=x,x=f(g,h,y,p);for(let w=0;w!==y;++w)x[w]=t[w];d.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,h,p,g){const S=c!==null?c.length:0;let v=null;if(S!==0){if(v=l.value,g!==!0||v===null){const d=p+S*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let y=0,x=p;y!==S;++y,x+=4)o.copy(c[y]).applyMatrix4(m,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}class Tm extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rs(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:vs});s.uniforms.tEquirect.value=t;const o=new gn(r,s),a=t.minFilter;return t.minFilter===Or&&(t.minFilter=Wn),new ip(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Og=256,mA=3,gA=20,Fy=256,ky=16,vA=3,_A=new z,xA=new Fe;class sl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ip(1,10,null),this._boxMesh=new gn(new Rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=_A}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const c=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(xA));const v=new ip(i,r,f);return v.position.copy(a),v.update(l,e),l.autoClear=c,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Og,hE(e))}_fromTexture(e,t){e.mapping===Mo||e.mapping===Za?this._setSize(e.image.length===0?Og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Fg(e,!1,!1),i=Math.log2(e)-mA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Mo||e.mapping===Za?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yA(),this._integrationMaterial=SA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ky);for(let o=0;o<=i;o++){const a=sl.lodToRoughness(o,i);if(o>i-vA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Fy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=MA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Fg(n,e,t){return new Tm(n,{minFilter:Or,generateMipmaps:e,type:On,colorSpace:vc,depthBuffer:t})}function dl(n,e,t){return new Yn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Un,blending:vs,depthTest:!1,depthWrite:!1})}function yA(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fy}u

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
	`)}function SA(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ky}},`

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
	`)}function MA(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gA}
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
	`)}function kg(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bg(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function EA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===Mf||p===Ef)if(e.has(h)){const g=e.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const S=new Tm(g.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",u),a(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,g=p===Mf||p===Ef,S=p===Mo||p===Za;if(g||S){let v=t.get(h);const d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new sl(n)),v=g?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const m=h.image;return g&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new sl(n)),v=g?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",f),v.texture):null}}}return h}function a(h,p){return p===Mf?h.mapping=Mo:p===Ef&&(h.mapping=Za),h}function l(h){let p=0;const g=6;for(let S=0;S<g;S++)h[S]!==void 0&&p++;return p===g}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(h){const p=h.target;p.removeEventListener("dispose",f);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function c(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:c}}function wA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ku("WebGLRenderer: "+i+" extension not supported."),r}}}function TA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const S=s.get(g);S&&(e.remove(S),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function f(g){const S=g.attributes;for(const v in S)e.update(S[v],n.ARRAY_BUFFER)}function c(g){const S=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const m=S!==null?S.array.length:v.array.length/3-1,y=v.count>=65535?py:dy,x=new y(Math.ceil(m/3)*6,1),w=x.array;if(S!==null){const _=S.array;d=S.version;for(let M=0,D=0;M<m;M+=3){const b=_[M+0],R=_[M+1],L=_[M+2];w[D++]=b,w[D++]=R,w[D++]=R,w[D++]=L,w[D++]=L,w[D++]=b}}else{d=v.version;for(let _=0,M=0;_<m;_+=3){const D=_+0,b=_+1,R=_+2;w[M++]=D,w[M++]=b,w[M++]=b,w[M++]=R,w[M++]=R,w[M++]=D}}x.version=d;const E=s.get(g);E&&e.remove(E),s.set(g,x)}function h(g){const S=s.get(g);if(S){const v=g.index;v!==null&&S.version<v.version&&c(g)}else c(g);return s.get(g)}function p(){for(const g in r){const S=r[g].deref();S!==void 0&&l(S)}}return{get:u,update:f,getWireframeAttribute:h,dispose:p}}function AA(n,e,t){let i;function r(c){i=c}let s,o;function a(c){s=c.type,o=c.bytesPerElement}function l(c,h){n.drawElements(i,h,s,c*o),t.update(h,i,1)}function u(c,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,c*o,p),t.update(h,i,p))}function f(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,c,0,p);let S=0;for(let v=0;v<p;v++)S+=h[v];t.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function bA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function RA(n,e,t){const i=new WeakMap,r=new Ft;function s(o,a,l){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==c){let b=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),S===!0&&(x=2),v===!0&&(x=3);let w=a.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*c),M=new cy(_,w,E,c);M.type=Pi,M.needsUpdate=!0;const D=x*4;for(let R=0;R<c;R++){const L=d[R],I=m[R],C=y[R],U=w*E*4*R;for(let X=0;X<L.count;X++){const k=X*D;g===!0&&(r.fromBufferAttribute(L,X),_[U+k+0]=r.x,_[U+k+1]=r.y,_[U+k+2]=r.z,_[U+k+3]=0),S===!0&&(r.fromBufferAttribute(I,X),_[U+k+4]=r.x,_[U+k+5]=r.y,_[U+k+6]=r.z,_[U+k+7]=0),v===!0&&(r.fromBufferAttribute(C,X),_[U+k+8]=r.x,_[U+k+9]=r.y,_[U+k+10]=r.z,_[U+k+11]=C.itemSize===4?r.w:1)}}h={count:c,texture:M,size:new ce(w,E)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const S=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function CA(n,e,t,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,c=u.geometry,h=e.get(u,c);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return h}function a(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const PA={[nm]:"LINEAR_TONE_MAPPING",[im]:"REINHARD_TONE_MAPPING",[rm]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[om]:"AGX_TONE_MAPPING",[am]:"NEUTRAL_TONE_MAPPING",[sm]:"CUSTOM_TONE_MAPPING"};function LA(n,e,t,i,r,s){const o=new Fn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const f=new vn;f.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Tt([0,2,0,0,2,0],2));const c=new Py({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new gn(f,c),p=new wm(-1,1,1,-1,0,1);let g=null,S=null,v=!1,d,m=null,y=[],x=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<y.length;_++){const M=y[_];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;const E=o.width,_=o.height;y.length>0&&a===null&&(a=new Fn(E,_,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(E,_,{type:On,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(D=>D.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new To(E,_),s===!0&&(u.format=Fr,u.type=Eo)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let D=0;D<y.length;D++){const b=y[D];b.setSize&&b.setSize(E,_),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(w,E){if(v||w.toneMapping===fr&&y.length===0)return!1;if(m=E,E!==null){const _=E.width,M=E.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return x===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=fr,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=d,v=!0;let _=o,M=a;for(let D=0;D<y.length;D++){const b=y[D];b.enabled!==!1&&(b.render(w,M,_,E),b.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(g!==w.outputColorSpace||S!==w.toneMapping){g=w.outputColorSpace,S=w.toneMapping,c.defines={},dt.getTransfer(g)===At&&(c.defines.SRGB_TRANSFER="");const D=PA[S];D&&(c.defines[D]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(m),w.render(h,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),c.dispose()}}const By=new An,zy=new To(1,1),Hy=new xy(1),Gy=new cy,Vy=new _E,Wy=new vy,zg=[],Hg=[],Gg=new Float32Array(16),Vg=new Float32Array(9),Wg=new Float32Array(4);function Do(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=zg[r];if(s===void 0&&(s=new Float32Array(r),zg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qc(n,e){let t=Hg[e];t===void 0&&(t=new Int32Array(e),Hg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function NA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function IA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function DA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function UA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function OA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;Wg.set(i),n.uniformMatrix2fv(this.addr,!1,Wg),en(t,i)}}function FA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;Vg.set(i),n.uniformMatrix3fv(this.addr,!1,Vg),en(t,i)}}function kA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;Gg.set(i),n.uniformMatrix4fv(this.addr,!1,Gg),en(t,i)}}function BA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function HA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function GA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function VA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function WA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function XA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function YA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function $c(n){return n.version===0&&(n.compareFunction=sy,n.needsUpdate=!0),n}function qA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=$c(zy):s=By,t.setTexture2D(e||s,r)}function $A(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vy,r)}function KA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=$c(Hy):s=Wy,t.setTextureCube(e||s,r)}function ZA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Gy,r)}function JA(n){switch(n){case 5126:return NA;case 35664:return IA;case 35665:return DA;case 35666:return UA;case 35674:return OA;case 35675:return FA;case 35676:return kA;case 5124:case 35670:return BA;case 35667:case 35671:return zA;case 35668:case 35672:return HA;case 35669:case 35673:return GA;case 5125:return VA;case 36294:return WA;case 36295:return XA;case 36296:return YA;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return $A;case 35680:case 36300:case 36308:case 36293:return KA;case 36289:case 36303:case 36311:case 36292:return ZA}}function QA(n,e){n.uniform1fv(this.addr,e)}function jA(n,e){const t=Do(e,this.size,2);n.uniform2fv(this.addr,t)}function eb(n,e){const t=Do(e,this.size,3);n.uniform3fv(this.addr,t)}function tb(n,e){const t=Do(e,this.size,4);n.uniform4fv(this.addr,t)}function nb(n,e){const t=Do(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ib(n,e){const t=Do(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rb(n,e){const t=Do(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sb(n,e){n.uniform1iv(this.addr,e)}function ob(n,e){n.uniform2iv(this.addr,e)}function ab(n,e){n.uniform3iv(this.addr,e)}function lb(n,e){n.uniform4iv(this.addr,e)}function ub(n,e){n.uniform1uiv(this.addr,e)}function cb(n,e){n.uniform2uiv(this.addr,e)}function fb(n,e){n.uniform3uiv(this.addr,e)}function hb(n,e){n.uniform4uiv(this.addr,e)}function db(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=$c(zy):o=By;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function pb(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Vy,s[o])}function mb(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=$c(Hy):o=Wy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function gb(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gy,s[o])}function vb(n){switch(n){case 5126:return QA;case 35664:return jA;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return rb;case 5124:case 35670:return sb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return ub;case 36294:return cb;case 36295:return fb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}class _b{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=JA(t.type)}}class xb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}}class yb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const jf=/(\w+)(\])?(\[|\.)?/g;function Xg(n,e){n.seq.push(e),n.map[e.id]=e}function Sb(n,e,t){const i=n.name,r=i.length;for(jf.lastIndex=0;;){const s=jf.exec(i),o=jf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Xg(t,u===void 0?new _b(a,n,e):new xb(a,n,e));break}else{let c=t.map[a];c===void 0&&(c=new yb(a),Xg(t,c)),t=c}}}class Bu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Sb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Yg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Mb=37297;let Eb=0;function wb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const qg=new et;function Tb(n){dt._getMatrix(qg,dt.workingColorSpace,n);const e=`mat3( ${qg.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case _c:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $g(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+wb(n.getShaderSource(e),a)}else return s}function Ab(n,e){const t=Tb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const bb={[nm]:"Linear",[im]:"Reinhard",[rm]:"Cineon",[Gc]:"ACESFilmic",[om]:"AgX",[am]:"Neutral",[sm]:"Custom"};function Rb(n,e){const t=bb[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const au=new z;function Cb(){dt.getLuminanceCoefficients(au);const n=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function Lb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Nb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ma(n){return n!==""}function Kg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function rp(n){return n.replace(Ib,Db)}function Db(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rp(t)}const Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jg(n){return n.replace(Ub,Ob)}function Ob(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Fb={[Iu]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function kb(n){return Fb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Bb={[Za]:"ENVMAP_MODE_REFRACTION"};function zb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Bb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hb={[Hc]:"ENVMAP_BLENDING_MULTIPLY",[K1]:"ENVMAP_BLENDING_MIX",[Z1]:"ENVMAP_BLENDING_ADD"};function Gb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hb[n.combine]||"ENVMAP_BLENDING_NONE"}function Vb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=kb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=zb(t),c=Gb(t),h=Pb(t),p=Lb(s),g=r.createProgram();let S,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ma).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ma).join(`
`),v.length>0&&(v+=`
`)):(S=[Qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),v=[Qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?st.tonemapping_pars_fragment:"",t.toneMapping!==fr?Rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),Cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=rp(o),o=Kg(o,t),o=Zg(o,t),a=rp(a),a=Kg(a,t),a=Zg(a,t),o=Jg(o),a=Jg(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",t.glslVersion===j0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===j0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+S+o,y=d+v+a,x=Yg(r,r.VERTEX_SHADER,m),w=Yg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,x),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(b){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(g)||"",L=r.getShaderInfoLog(x)||"",I=r.getShaderInfoLog(w)||"",C=R.trim(),U=L.trim(),X=I.trim();let k=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,w);else{const H=$g(r,x,"vertex"),W=$g(r,w,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+C+`
`+H+`
`+W)}else C!==""?Ze("WebGLProgram: Program Info Log:",C):(U===""||X==="")&&(G=!1);G&&(b.diagnostics={runnable:k,programLog:C,vertexShader:{log:U,prefix:S},fragmentShader:{log:X,prefix:v}})}r.deleteShader(x),r.deleteShader(w),_=new Bu(r,g),M=Nb(r,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(g,Mb)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}let Wb=0;class Xb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Yb(e),t.set(e,i)),i}}class Yb{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}}function qb(n){return n===Es||n===mc||n===gc}function $b(n,e,t,i,r,s){const o=new fy,a=new Xb,l=new Set,u=[],f=new Map,c=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,D,b,R,L){const I=b.fog,C=R.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||U,X),G=h[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,J=W!==void 0?W.length:0;let pe=0;C.morphAttributes.position!==void 0&&(pe=1),C.morphAttributes.normal!==void 0&&(pe=2),C.morphAttributes.color!==void 0&&(pe=3);let be,Q,me,Ee;if(G){const fe=Vi[G];be=fe.vertexShader,Q=fe.fragmentShader}else{be=_.vertexShader,Q=_.fragmentShader;const fe=a.getVertexShaderStage(_),qe=a.getFragmentShaderStage(_);a.update(_,fe,qe),me=fe.id,Ee=qe.id}const ue=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),De=R.isInstancedMesh===!0,gt=R.isBatchedMesh===!0,Ge=!!_.map,Je=!!_.matcap,Xe=!!k,re=Xe&&k.isPMREMTexture===!0,Me=!!_.aoMap,we=!!_.lightMap,ve=!!_.bumpMap&&_.wireframe===!1,Ae=!!_.normalMap,Ve=!!_.displacementMap,Ue=!!_.emissiveMap,Qe=!!_.metalnessMap,Ke=!!_.roughnessMap,je=_.anisotropy>0,F=_.clearcoat>0,bt=_.diffuseRoughness>0,We=_.dispersion>0,vt=_.retroreflectivity>0,de=_.iridescence>0,mt=_.sheen>0,Ce=_.transmission>0,Ye=je&&!!_.anisotropyMap,P=F&&!!_.clearcoatMap,T=F&&!!_.clearcoatNormalMap,Y=F&&!!_.clearcoatRoughnessMap,le=bt&&!!_.diffuseRoughnessMap,se=de&&!!_.iridescenceMap,Te=de&&!!_.iridescenceThicknessMap,ye=mt&&!!_.sheenColorMap,te=mt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,xe=!!_.specularColorMap,O=!!_.specularIntensityMap,ne=Ce&&!!_.transmissionMap,ee=Ce&&!!_.thicknessMap,_e=!!_.gradientMap,he=!!_.alphaMap,B=_.alphaTest>0,K=!!_.alphaHash,ae=!!_.extensions;let N=fr;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(N=n.toneMapping);const $=re?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,oe={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:be,fragmentShader:Q,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:gt,batchingColor:gt&&R._colorsTexture!==null,instancing:De,instancingColor:De&&R.instanceColor!==null,instancingMorph:De&&R.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:Je,envMap:Xe,envMapMode:Xe&&k.mapping,envMapPMREM:re,envMapMaxLod:re?$.length-1:null,envMapSize:re?$[0].width:null,aoMap:Me,lightMap:we,bumpMap:ve,normalMap:Ae,displacementMap:Ve,emissiveMap:Ue,normalMapObjectSpace:Ae&&_.normalMapType===j1,normalMapTangentSpace:Ae&&_.normalMapType===wo,packedNormalMap:Ae&&_.normalMapType===wo&&qb(_.normalMap.format),metalnessMap:Qe,roughnessMap:Ke,anisotropy:je,anisotropyMap:Ye,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:bt,diffuseRoughnessMap:le,dispersion:We,retroreflection:vt,iridescence:de,iridescenceMap:se,iridescenceThicknessMap:Te,sheen:mt,sheenColorMap:ye,sheenRoughnessMap:te,specularMap:ie,specularColorMap:xe,specularIntensityMap:O,transmission:Ce,transmissionMap:ne,thicknessMap:ee,gradientMap:_e,opaque:_.transparent===!1&&_.blending===ba&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:B,alphaHash:K,combine:_.combine,mapUv:Ge&&p(_.map.channel),aoMapUv:Me&&p(_.aoMap.channel),lightMapUv:we&&p(_.lightMap.channel),bumpMapUv:ve&&p(_.bumpMap.channel),normalMapUv:Ae&&p(_.normalMap.channel),displacementMapUv:Ve&&p(_.displacementMap.channel),emissiveMapUv:Ue&&p(_.emissiveMap.channel),metalnessMapUv:Qe&&p(_.metalnessMap.channel),roughnessMapUv:Ke&&p(_.roughnessMap.channel),anisotropyMapUv:Ye&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(_.sheenRoughnessMap.channel),specularMapUv:ie&&p(_.specularMap.channel),specularColorMapUv:xe&&p(_.specularColorMap.channel),specularIntensityMapUv:O&&p(_.specularIntensityMap.channel),transmissionMapUv:ne&&p(_.transmissionMap.channel),thicknessMapUv:ee&&p(_.thicknessMap.channel),alphaMapUv:he&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ae||je),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Ge||he),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ge,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:pe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(fe=>fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:N,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===At,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===At,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ri,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function S(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)M.push(D),M.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(v(M,_),d(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function d(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function m(_){const M=h[_.type];let D;if(M){const b=Vi[M];D=rl.clone(b.uniforms)}else D=_.uniforms;return D}function y(_,M){let D=f.get(M);return D!==void 0?++D.usedTimes:(D=new Vb(n,M,_,r),u.push(D),f.set(M,D)),D}function x(_){if(--_.usedTimes===0){const M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),f.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:u,dispose:E}}function Kb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Zb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function jg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ev(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,S,v,d){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:v,group:d},n[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=g,m.materialVariant=o(h),m.groupOrder=S,m.renderOrder=h.renderOrder,m.z=v,m.group=d),e++,m}function l(h,p,g,S,v,d,m){m.reversedDepth===!0&&(v=-v);const y=a(h,p,g,S,v,d);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function u(h,p,g,S,v,d){const m=a(h,p,g,S,v,d);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function f(h,p){t.length>1&&t.sort(h||Zb),i.length>1&&i.sort(p||jg),r.length>1&&r.sort(p||jg)}function c(){for(let h=e,p=n.length;h<p;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:c,sort:f}}function Jb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new ev,n.set(i,[o])):r>=s.length?(o=new ev,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Qb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function jb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let eR=0;function tR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function nR(n){const e=new Qb,t=jb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new pt,o=new pt;function a(u){let f=0,c=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,g=0,S=0,v=0,d=0,m=0,y=0,x=0,w=0,E=0,_=0,M=0,D=0,b=0;u.sort(tR);for(let L=0,I=u.length;L<I;L++){const C=u[L],U=C.color,X=C.intensity,k=C.distance;let G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Es?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=U.r*X,c+=U.g*X,h+=U.b*X;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],X);b++}else if(C.isSunLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,J=t.get(C);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=G;const pe=W.getViewportCount();for(let be=0;be<pe;be++)i.sunShadowMatrix[S+be]=W.getMatrix(be),i.sunShadowCascade[S+be]=W._cascadeData[be];S+=pe,g++}i.sun[p]=H,p++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,J=t.get(C);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[v]=J,i.directionalShadowMap[v]=G,i.directionalShadowMatrix[v]=C.shadow.matrix,w++}i.directional[v]=H,v++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(U).multiplyScalar(X),H.distance=k,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[m]=H;const W=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,W.updateMatrices(C),C.castShadow&&D++),i.spotLightMatrix[m]=W.matrix,C.castShadow){const J=t.get(C);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[m]=J,i.spotShadowMap[m]=G,_++}m++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(U).multiplyScalar(X),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=H,y++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const W=C.shadow,J=t.get(C);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[d]=J,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=C.shadow.matrix,E++}i.point[d]=H,d++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(X),H.groundColor.copy(C.groundColor).multiplyScalar(X),i.hemi[x]=H,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=c,i.ambient[2]=h;const R=i.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==d||R.spotLength!==m||R.rectAreaLength!==y||R.hemiLength!==x||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==_||R.numSpotMaps!==M||R.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=y,i.point.length=d,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=b,R.sunLength=p,R.directionalLength=v,R.pointLength=d,R.spotLength=m,R.rectAreaLength=y,R.hemiLength=x,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=_,R.numSpotMaps=M,R.numLightProbes=b,i.version=eR++)}function l(u,f){let c=0,h=0,p=0,g=0,S=0,v=0;const d=f.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const x=u[m];if(x.isSunLight){const w=i.sun[c];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(d),c++}else if(x.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),h++}else if(x.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),g++}else if(x.isRectAreaLight){const w=i.rectArea[S];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),S++}else if(x.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function tv(n){const e=new nR(n),t=[],i=[],r=[];function s(c){f.camera=c,t.length=0,i.length=0,r.length=0}function o(c){c.isLightProbeGrid?r.push(c):t.push(c)}function a(c){i.push(c)}function l(){e.setup(t),r.sort((c,h)=>c.priority-h.priority||c.id-h.id)}function u(c){e.setupView(t,c)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function iR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new tv(n),e.set(r,[a])):s>=o.length?(a=new tv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const rR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sR=`uniform sampler2D shadow_pass;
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
}`,oR=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],aR=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],nv=new pt,ta=new z,eh=new z;function lR(n,e,t){let i=new el;const r=new ce,s=new ce,o=new Ft,a=new Sw,l=new Mw,u={},f=t.maxTextureSize,c={[_r]:Un,[Un]:_r,[Ri]:Ri},h=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:rR,fragmentShader:sR}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new gn(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let d=this.type;this.render=function(E,_,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===qx&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Iu);const D=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(vs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=d!==this.type;I&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=E.length;C<U;C++){const X=E[C],k=X.shadow;if(k===void 0){Ze("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const G=k.getFrameExtents();r.multiply(G),s.copy(k.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,k.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,k.mapSize.y=s.y));const H=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===da){if(X.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Fn(r.x,r.y,{format:Es,type:On,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new To(r.x,r.y,Pi),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=$r,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=dn,k.map.depthTexture.magFilter=dn}else X.isPointLight?(k.map=new Tm(r.x),k.map.depthTexture=new xy(r.x,Ki)):(k.map=new Fn(r.x,r.y),k.map.depthTexture=new To(r.x,r.y,Ki)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=$r,this.type===Iu?(k.map.depthTexture.compareFunction=H?ry:iy,k.map.depthTexture.minFilter=Wn,k.map.depthTexture.magFilter=Wn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=dn,k.map.depthTexture.magFilter=dn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,M);const J=k.camera.layers.mask&4294967294?k.camera.layers:M.layers;for(let pe=0;pe<W;pe++){const be=k.getCamera(pe);if(X.isPointLight){const Q=k.camera,me=k.matrix,Ee=X.distance||Q.far;Ee!==Q.far&&(Q.far=Ee,Q.updateProjectionMatrix()),ta.setFromMatrixPosition(X.matrixWorld),Q.position.copy(ta),eh.copy(Q.position),eh.add(oR[pe]),Q.up.copy(aR[pe]),Q.lookAt(eh),Q.updateMatrixWorld(),me.makeTranslation(-ta.x,-ta.y,-ta.z),nv.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(nv,Q.coordinateSystem,Q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(k.map),n.clear());const Q=k.getViewport(pe);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),L.viewport(o)}i=k.getFrustum(pe),x(_,M,be,X,J,this.type)}k.isPointLightShadow!==!0&&this.type===da&&m(k,M),k.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(D,b,R)};function m(E,_){const M=e.update(S);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Fn(r.x,r.y,{format:Es,type:On}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,M,h,S,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,M,p,S,null)}function y(E,_,M,D){let b=null;const R=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=b.uuid,I=_.uuid;let C=u[L];C===void 0&&(C={},u[L]=C);let U=C[I];U===void 0&&(U=b.clone(),C[I]=U,_.addEventListener("dispose",w)),b=U}if(b.visible=_.visible,b.wireframe=_.wireframe,D===da?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:c[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=n.properties.get(b);L.light=M}return b}function x(E,_,M,D,b,R){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===da)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const C=e.update(E),U=E.material;if(Array.isArray(U)){const X=C.groups;for(let k=0,G=X.length;k<G;k++){const H=X[k],W=U[H.materialIndex];if(W&&W.visible){const J=y(E,W,D,R);E.onBeforeShadow(n,E,_,M,C,J,H),n.renderBufferDirect(M,null,C,J,E,H),E.onAfterShadow(n,E,_,M,C,J,H)}}}else if(U.visible){const X=y(E,U,D,R);E.onBeforeShadow(n,E,_,M,C,X,null),n.renderBufferDirect(M,null,C,X,E,null),E.onAfterShadow(n,E,_,M,C,X,null)}}const I=E.children;for(let C=0,U=I.length;C<U;C++)x(I[C],_,M,D,b,R)}function w(E){E.target.removeEventListener("dispose",w);for(const M in u){const D=u[M],b=E.target.uuid;b in D&&(D[b].dispose(),delete D[b])}}}function uR(n,e){function t(){let O=!1;const ne=new Ft;let ee=null;const _e=new Ft(0,0,0,0);return{setMask:function(he){ee!==he&&!O&&(n.colorMask(he,he,he,he),ee=he)},setLocked:function(he){O=he},setClear:function(he,B,K,ae,N){N===!0&&(he*=ae,B*=ae,K*=ae),ne.set(he,B,K,ae),_e.equals(ne)===!1&&(n.clearColor(he,B,K,ae),_e.copy(ne))},reset:function(){O=!1,ee=null,_e.set(-1,0,0,0)}}}function i(){let O=!1,ne=!1,ee=null,_e=null,he=null;return{setReversed:function(B){if(ne!==B){const K=e.get("EXT_clip_control");B?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),ne=B;const ae=he;he=null,this.setClear(ae)}},getReversed:function(){return ne},setTest:function(B){B?ge(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(B){ee!==B&&!O&&(n.depthMask(B),ee=B)},setFunc:function(B){if(ne&&(B=cE[B]),_e!==B){switch(B){case pd:n.depthFunc(n.NEVER);break;case md:n.depthFunc(n.ALWAYS);break;case gd:n.depthFunc(n.LESS);break;case Ka:n.depthFunc(n.LEQUAL);break;case vd:n.depthFunc(n.EQUAL);break;case _d:n.depthFunc(n.GEQUAL);break;case xd:n.depthFunc(n.GREATER);break;case yd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=B}},setLocked:function(B){O=B},setClear:function(B){he!==B&&(he=B,ne&&(B=1-B),n.clearDepth(B))},reset:function(){O=!1,ee=null,_e=null,he=null,ne=!1}}}function r(){let O=!1,ne=null,ee=null,_e=null,he=null,B=null,K=null,ae=null,N=null;return{setTest:function($){O||($?ge(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function($){ne!==$&&!O&&(n.stencilMask($),ne=$)},setFunc:function($,oe,fe){(ee!==$||_e!==oe||he!==fe)&&(n.stencilFunc($,oe,fe),ee=$,_e=oe,he=fe)},setOp:function($,oe,fe){(B!==$||K!==oe||ae!==fe)&&(n.stencilOp($,oe,fe),B=$,K=oe,ae=fe)},setLocked:function($){O=$},setClear:function($){N!==$&&(n.clearStencil($),N=$)},reset:function(){O=!1,ne=null,ee=null,_e=null,he=null,B=null,K=null,ae=null,N=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let f={},c={},h={},p=new WeakMap,g=[],S=null,v=!1,d=null,m=null,y=null,x=null,w=null,E=null,_=null,M=new Fe(0,0,0),D=0,b=!1,R=null,L=null,I=null,C=null,U=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,G=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=G>=2);let W=null,J={};const pe=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Q=new Ft().fromArray(pe),me=new Ft().fromArray(be);function Ee(O,ne,ee,_e){const he=new Uint8Array(4),B=n.createTexture();n.bindTexture(O,B),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let K=0;K<ee;K++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ne+K,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return B}const ue={};ue[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(Ka),ve(!1),Ae(Z0),ge(n.CULL_FACE),Me(vs);function ge(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function De(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function gt(O,ne){return h[O]!==ne?(n.bindFramebuffer(O,ne),h[O]=ne,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ge(O,ne){let ee=g,_e=!1;if(O){ee=p.get(ne),ee===void 0&&(ee=[],p.set(ne,ee));const he=O.textures;if(ee.length!==he.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let B=0,K=he.length;B<K;B++)ee[B]=n.COLOR_ATTACHMENT0+B;ee.length=he.length,_e=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,_e=!0);_e&&n.drawBuffers(ee)}function Je(O){return S!==O?(n.useProgram(O),S=O,!0):!1}const Xe={[qs]:n.FUNC_ADD,[N1]:n.FUNC_SUBTRACT,[I1]:n.FUNC_REVERSE_SUBTRACT};Xe[D1]=n.MIN,Xe[U1]=n.MAX;const re={[O1]:n.ZERO,[F1]:n.ONE,[k1]:n.SRC_COLOR,[$x]:n.SRC_ALPHA,[W1]:n.SRC_ALPHA_SATURATE,[G1]:n.DST_COLOR,[z1]:n.DST_ALPHA,[B1]:n.ONE_MINUS_SRC_COLOR,[Kx]:n.ONE_MINUS_SRC_ALPHA,[V1]:n.ONE_MINUS_DST_COLOR,[H1]:n.ONE_MINUS_DST_ALPHA,[X1]:n.CONSTANT_COLOR,[Y1]:n.ONE_MINUS_CONSTANT_COLOR,[q1]:n.CONSTANT_ALPHA,[$1]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(O,ne,ee,_e,he,B,K,ae,N,$){if(O===vs){v===!0&&(De(n.BLEND),v=!1);return}if(v===!1&&(ge(n.BLEND),v=!0),O!==L1){if(O!==d||$!==b){if((m!==qs||w!==qs)&&(n.blendEquation(n.FUNC_ADD),m=qs,w=qs),$)switch(O){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pc:n.blendFunc(n.ONE,n.ONE);break;case J0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Q0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",O);break}else switch(O){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case J0:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Q0:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",O);break}y=null,x=null,E=null,_=null,M.set(0,0,0),D=0,d=O,b=$}return}he=he||ne,B=B||ee,K=K||_e,(ne!==m||he!==w)&&(n.blendEquationSeparate(Xe[ne],Xe[he]),m=ne,w=he),(ee!==y||_e!==x||B!==E||K!==_)&&(n.blendFuncSeparate(re[ee],re[_e],re[B],re[K]),y=ee,x=_e,E=B,_=K),(ae.equals(M)===!1||N!==D)&&(n.blendColor(ae.r,ae.g,ae.b,N),M.copy(ae),D=N),d=O,b=!1}function we(O,ne){O.side===Ri?De(n.CULL_FACE):ge(n.CULL_FACE);let ee=O.side===Un;ne&&(ee=!ee),ve(ee),O.blending===ba&&O.transparent===!1?Me(vs):Me(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const _e=O.stencilWrite;a.setTest(_e),_e&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ue(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(O){R!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),R=O)}function Ae(O){O!==C1?(ge(n.CULL_FACE),O!==L&&(O===Z0?n.cullFace(n.BACK):O===P1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),L=O}function Ve(O){O!==I&&(k&&n.lineWidth(O),I=O)}function Ue(O,ne,ee){O?(ge(n.POLYGON_OFFSET_FILL),(C!==ne||U!==ee)&&(C=ne,U=ee,o.getReversed()&&(ne=-ne,ee=-ee),n.polygonOffset(ne,ee))):De(n.POLYGON_OFFSET_FILL)}function Qe(O){O?ge(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function Ke(O){O===void 0&&(O=n.TEXTURE0+X-1),W!==O&&(n.activeTexture(O),W=O)}function je(O,ne,ee){ee===void 0&&(W===null?ee=n.TEXTURE0+X-1:ee=W);let _e=J[ee];_e===void 0&&(_e={type:void 0,texture:void 0},J[ee]=_e),(_e.type!==O||_e.texture!==ne)&&(W!==ee&&(n.activeTexture(ee),W=ee),n.bindTexture(O,ne||ue[O]),_e.type=O,_e.texture=ne)}function F(){const O=J[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function bt(){try{n.compressedTexImage2D(...arguments)}catch(O){xt("WebGLState:",O)}}function We(){try{n.compressedTexImage3D(...arguments)}catch(O){xt("WebGLState:",O)}}function vt(){try{n.texSubImage2D(...arguments)}catch(O){xt("WebGLState:",O)}}function de(){try{n.texSubImage3D(...arguments)}catch(O){xt("WebGLState:",O)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){xt("WebGLState:",O)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(O){xt("WebGLState:",O)}}function Ye(){try{n.texStorage2D(...arguments)}catch(O){xt("WebGLState:",O)}}function P(){try{n.texStorage3D(...arguments)}catch(O){xt("WebGLState:",O)}}function T(){try{n.texImage2D(...arguments)}catch(O){xt("WebGLState:",O)}}function Y(){try{n.texImage3D(...arguments)}catch(O){xt("WebGLState:",O)}}function le(O){return c[O]!==void 0?c[O]:n.getParameter(O)}function se(O,ne){c[O]!==ne&&(n.pixelStorei(O,ne),c[O]=ne)}function Te(O){Q.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function ye(O){me.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),me.copy(O))}function te(O,ne){let ee=u.get(ne);ee===void 0&&(ee=new WeakMap,u.set(ne,ee));let _e=ee.get(O);_e===void 0&&(_e=n.getUniformBlockIndex(ne,O.name),n.uniformBlockBinding(ne,_e,_e),ee.set(O,_e))}function ie(O,ne,ee){const he=u.get(ne).get(O);l[he]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,ee),l[he]=ee)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},c={},W=null,J={},h={},l={},p=new WeakMap,g=[],S=null,v=!1,d=null,m=null,y=null,x=null,w=null,E=null,_=null,M=new Fe(0,0,0),D=0,b=!1,R=null,L=null,I=null,C=null,U=null,Q.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:De,bindFramebuffer:gt,drawBuffers:Ge,useProgram:Je,setBlending:Me,setMaterial:we,setFlipSided:ve,setCullFace:Ae,setLineWidth:Ve,setPolygonOffset:Ue,setScissorTest:Qe,activeTexture:Ke,bindTexture:je,unbindTexture:F,compressedTexImage2D:bt,compressedTexImage3D:We,texImage2D:T,texImage3D:Y,pixelStorei:se,getParameter:le,updateUBOMapping:te,uniformBlockBinding:ie,texStorage2D:Ye,texStorage3D:P,texSubImage2D:vt,texSubImage3D:de,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ce,scissor:Te,viewport:ye,reset:xe}}function cR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ce,f=new WeakMap,c=new Set;let h;const p=new WeakMap,g=new Set,S=new FinalizationRegistry(P=>g.delete(P));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return v?new OffscreenCanvas(P,T):xc("canvas")}function m(P,T,Y){let le=1;const se=Ye(P);if((se.width>Y||se.height>Y)&&(le=Y/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Te=Math.floor(le*se.width),ye=Math.floor(le*se.height);h===void 0&&(h=d(Te,ye));const te=T?d(Te,ye):h;return te.width=Te,te.height=ye,te.getContext("2d").drawImage(P,0,0,Te,ye),Ze("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Te+"x"+ye+")."),te}else return"data"in P&&Ze("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function y(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(P,T,Y,le,se,Te=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;le&&(ye=e.get("EXT_texture_norm16"),ye||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===n.RED&&(Y===n.FLOAT&&(te=n.R32F),Y===n.HALF_FLOAT&&(te=n.R16F),Y===n.UNSIGNED_BYTE&&(te=n.R8),Y===n.UNSIGNED_SHORT&&ye&&(te=ye.R16_EXT),Y===n.SHORT&&ye&&(te=ye.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.R8UI),Y===n.UNSIGNED_SHORT&&(te=n.R16UI),Y===n.UNSIGNED_INT&&(te=n.R32UI),Y===n.BYTE&&(te=n.R8I),Y===n.SHORT&&(te=n.R16I),Y===n.INT&&(te=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(te=n.RG32F),Y===n.HALF_FLOAT&&(te=n.RG16F),Y===n.UNSIGNED_BYTE&&(te=n.RG8),Y===n.UNSIGNED_SHORT&&ye&&(te=ye.RG16_EXT),Y===n.SHORT&&ye&&(te=ye.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RG8UI),Y===n.UNSIGNED_SHORT&&(te=n.RG16UI),Y===n.UNSIGNED_INT&&(te=n.RG32UI),Y===n.BYTE&&(te=n.RG8I),Y===n.SHORT&&(te=n.RG16I),Y===n.INT&&(te=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGB16UI),Y===n.UNSIGNED_INT&&(te=n.RGB32UI),Y===n.BYTE&&(te=n.RGB8I),Y===n.SHORT&&(te=n.RGB16I),Y===n.INT&&(te=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),Y===n.UNSIGNED_INT&&(te=n.RGBA32UI),Y===n.BYTE&&(te=n.RGBA8I),Y===n.SHORT&&(te=n.RGBA16I),Y===n.INT&&(te=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&ye&&(te=ye.RGB16_EXT),Y===n.SHORT&&ye&&(te=ye.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),T===n.RGBA){const ie=Te?_c:dt.getTransfer(se);Y===n.FLOAT&&(te=n.RGBA32F),Y===n.HALF_FLOAT&&(te=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(te=ie===At?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&ye&&(te=ye.RGBA16_EXT),Y===n.SHORT&&ye&&(te=ye.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(P,T){let Y;return P?T===null||T===Ki||T===Eo?Y=n.DEPTH24_STENCIL8:T===Pi?Y=n.DEPTH32F_STENCIL8:T===Qa&&(Y=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===Eo?Y=n.DEPTH_COMPONENT24:T===Pi?Y=n.DEPTH_COMPONENT32F:T===Qa&&(Y=n.DEPTH_COMPONENT16),Y}function M(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==Wn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function D(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),S.register(P,T,T)}function b(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),S.unregister(T))}function R(P){I(P.target)}function L(P){C(P.target)}function I(P){P.removeEventListener("dispose",R),b(P),X(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&c.delete(P)}function C(P){P.removeEventListener("dispose",L),b(P),G(P)}function U(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):I(T))}g.clear(),c.clear()}function X(P){const T=i.get(P);if(T.__webglInit===void 0)return;const Y=P.source,le=p.get(Y);if(le){const se=le[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(P),Object.keys(le).length===0&&p.delete(Y)}i.remove(P)}function k(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const Y=P.source,le=p.get(Y);delete le[T.__cacheKey],o.memory.textures--}function G(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Y=P.depthTexture;if(Y&&Y.renderTarget===P&&I(Y),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let Te=0;Te<T.__webglFramebuffer[se].length;Te++)n.deleteFramebuffer(T.__webglFramebuffer[se][Te]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const le=P.textures;for(let se=0,Te=le.length;se<Te;se++){const ye=i.get(le[se]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(le[se])}i.remove(P)}let H=0;function W(){H=0}function J(){return H}function pe(P){H=P}function be(){const P=H;return P>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,P}function Q(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function me(P,T){const Y=i.get(P);if(P.isVideoTexture&&mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){const le=P.image;if(le===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{we(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function Ee(P,T){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){we(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function ue(P,T){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){we(Y,P,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function ge(P,T){const Y=i.get(P);if(P.version>0&&Y.__version!==P.version){ve(Y,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}const De={[Ja]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Sd]:n.MIRRORED_REPEAT},gt={[dn]:n.NEAREST,[J1]:n.NEAREST_MIPMAP_NEAREST,[Dl]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[wf]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},Ge={[tE]:n.NEVER,[sy]:n.ALWAYS,[nE]:n.LESS,[iy]:n.LEQUAL,[iE]:n.EQUAL,[ry]:n.GEQUAL,[rE]:n.GREATER,[sE]:n.NOTEQUAL};function Je(P,T){if(T.type===Pi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Wn||T.magFilter===wf||T.magFilter===Dl||T.magFilter===Or||T.minFilter===Wn||T.minFilter===wf||T.minFilter===Dl||T.minFilter===Or)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,De[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,De[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,De[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,gt[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,gt[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn||T.minFilter!==Dl&&T.minFilter!==Or||T.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Xe(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",R),D(T));const le=T.source;let se=p.get(le);se===void 0&&(se={},p.set(le,se));const Te=Q(T);if(Te!==P.__cacheKey){se[Te]===void 0&&(se[Te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),se[Te].usedTimes++;const ye=se[P.__cacheKey];ye!==void 0&&(se[P.__cacheKey].usedTimes--,ye.usedTimes===0&&k(T)),P.__cacheKey=Te,P.__webglTexture=se[Te].texture}return Y}function re(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function Me(P,T,Y,le){const Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,le,T.data);else{Te.sort((O,ne)=>O.start-ne.start);let ye=0;for(let O=1;O<Te.length;O++){const ne=Te[ye],ee=Te[O],_e=ne.start+ne.count,he=re(ee.start,T.width,4),B=re(ne.start,T.width,4);ee.start<=_e+1&&he===B&&re(ee.start+ee.count-1,T.width,4)===he?ne.count=Math.max(ne.count,ee.start+ee.count-ne.start):(++ye,Te[ye]=ee)}Te.length=ye+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let O=0,ne=Te.length;O<ne;O++){const ee=Te[O],_e=Math.floor(ee.start/4),he=Math.ceil(ee.count/4),B=_e%T.width,K=Math.floor(_e/T.width),ae=he,N=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,K),t.texSubImage2D(n.TEXTURE_2D,0,B,K,ae,N,Y,le,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function we(P,T,Y){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);const se=Xe(P,T),Te=T.source;t.bindTexture(le,P.__webglTexture,n.TEXTURE0+Y);const ye=i.get(Te);if(Te.version!==ye.__version||se===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const N=dt.getPrimaries(dt.workingColorSpace),$=T.colorSpace===or?null:dt.getPrimaries(T.colorSpace),oe=T.colorSpace===or||N===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=m(T.image,!1,r.maxTextureSize);ie=Ce(T,ie);const xe=s.convert(T.format,T.colorSpace),O=s.convert(T.type);let ne=E(T.internalFormat,xe,O,T.normalized,T.colorSpace,T.isVideoTexture);Je(le,T);let ee;const _e=T.mipmaps,he=T.isVideoTexture!==!0,B=ye.__version===void 0||se===!0,K=Te.dataReady,ae=M(T,ie);if(T.isDepthTexture)ne=_(T.format===Fr,T.type),B&&(he?t.texStorage2D(n.TEXTURE_2D,1,ne,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,ne,ie.width,ie.height,0,xe,O,null));else if(T.isDataTexture)if(_e.length>0){he&&B&&t.texStorage2D(n.TEXTURE_2D,ae,ne,_e[0].width,_e[0].height);for(let N=0,$=_e.length;N<$;N++)ee=_e[N],he?K&&t.texSubImage2D(n.TEXTURE_2D,N,0,0,ee.width,ee.height,xe,O,ee.data):t.texImage2D(n.TEXTURE_2D,N,ne,ee.width,ee.height,0,xe,O,ee.data);T.generateMipmaps=!1}else he?(B&&t.texStorage2D(n.TEXTURE_2D,ae,ne,ie.width,ie.height),K&&Me(T,ie,xe,O)):t.texImage2D(n.TEXTURE_2D,0,ne,ie.width,ie.height,0,xe,O,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,ne,_e[0].width,_e[0].height,ie.depth);for(let N=0,$=_e.length;N<$;N++)if(ee=_e[N],T.format!==Yi)if(xe!==null)if(he){if(K)if(T.layerUpdates.size>0){const oe=Ug(ee.width,ee.height,T.format,T.type);for(const fe of T.layerUpdates){const qe=ee.data.subarray(fe*oe/ee.data.BYTES_PER_ELEMENT,(fe+1)*oe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,N,0,0,fe,ee.width,ee.height,1,xe,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,N,0,0,0,ee.width,ee.height,ie.depth,xe,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,N,ne,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,N,0,0,0,ee.width,ee.height,ie.depth,xe,O,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,N,ne,ee.width,ee.height,ie.depth,0,xe,O,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{he&&B&&t.texStorage2D(n.TEXTURE_2D,ae,ne,_e[0].width,_e[0].height);for(let N=0,$=_e.length;N<$;N++)ee=_e[N],T.format!==Yi?xe!==null?he?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,N,0,0,ee.width,ee.height,xe,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,N,ne,ee.width,ee.height,0,ee.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?K&&t.texSubImage2D(n.TEXTURE_2D,N,0,0,ee.width,ee.height,xe,O,ee.data):t.texImage2D(n.TEXTURE_2D,N,ne,ee.width,ee.height,0,xe,O,ee.data)}else if(T.isDataArrayTexture)if(he){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,ne,ie.width,ie.height,ie.depth),K)if(T.layerUpdates.size>0){const N=Ug(ie.width,ie.height,T.format,T.type);for(const $ of T.layerUpdates){const oe=ie.data.subarray($*N/ie.data.BYTES_PER_ELEMENT,($+1)*N/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,ie.width,ie.height,1,xe,O,oe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,O,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,ie.width,ie.height,ie.depth,0,xe,O,ie.data);else if(T.isData3DTexture)he?(B&&t.texStorage3D(n.TEXTURE_3D,ae,ne,ie.width,ie.height,ie.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,O,ie.data)):t.texImage3D(n.TEXTURE_3D,0,ne,ie.width,ie.height,ie.depth,0,xe,O,ie.data);else if(T.isFramebufferTexture){if(B)if(he)t.texStorage2D(n.TEXTURE_2D,ae,ne,ie.width,ie.height);else{let N=ie.width,$=ie.height;for(let oe=0;oe<ae;oe++)t.texImage2D(n.TEXTURE_2D,oe,ne,N,$,0,xe,O,null),N>>=1,$>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const N=n.canvas;if(N.hasAttribute("layoutsubtree")||N.setAttribute("layoutsubtree","true"),ie.parentNode!==N){N.appendChild(ie),c.add(T),N.onpaint=$=>{const oe=$.changedElements;for(const fe of c)oe.includes(fe.image)&&(fe.needsUpdate=!0)},N.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const oe=n.RGBA,fe=n.RGBA,qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,oe,fe,qe,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(he&&B){const N=Ye(_e[0]);t.texStorage2D(n.TEXTURE_2D,ae,ne,N.width,N.height)}for(let N=0,$=_e.length;N<$;N++)ee=_e[N],he?K&&t.texSubImage2D(n.TEXTURE_2D,N,0,0,xe,O,ee):t.texImage2D(n.TEXTURE_2D,N,ne,xe,O,ee);T.generateMipmaps=!1}else if(he){if(B){const N=Ye(ie);t.texStorage2D(n.TEXTURE_2D,ae,ne,N.width,N.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,O,ie)}else t.texImage2D(n.TEXTURE_2D,0,ne,xe,O,ie);y(T)&&T.mipmapsAutoUpdate===!0&&x(le),ye.__version=Te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ve(P,T,Y){if(T.image.length!==6)return;const le=Xe(P,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);const Te=i.get(se);if(se.version!==Te.__version||le===!0){t.activeTexture(n.TEXTURE0+Y);const ye=dt.getPrimaries(dt.workingColorSpace),te=T.colorSpace===or?null:dt.getPrimaries(T.colorSpace),ie=T.colorSpace===or||ye===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const xe=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let fe=0;fe<6;fe++)!xe&&!O?ne[fe]=m(T.image[fe],!0,r.maxCubemapSize):ne[fe]=O?T.image[fe].image:T.image[fe],ne[fe]=Ce(T,ne[fe]);const ee=ne[0],_e=s.convert(T.format,T.colorSpace),he=s.convert(T.type);let B=E(T.internalFormat,_e,he,T.normalized,T.colorSpace);const K=T.isVideoTexture!==!0,ae=Te.__version===void 0||le===!0,N=se.dataReady;let $=M(T,ee);Je(n.TEXTURE_CUBE_MAP,T);let oe;if(T.isDepthTexture){if(B=_(T.format===Fr,T.type),ae)if(K)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,ee.width,ee.height);else for(let fe=0;fe<6;fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,B,ee.width,ee.height,0,_e,he,null)}else if(xe){K&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$,B,ee.width,ee.height);for(let fe=0;fe<6;fe++){oe=ne[fe].mipmaps;for(let qe=0;qe<oe.length;qe++){const ct=oe[qe];T.format!==Yi?_e!==null?K?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe,0,0,ct.width,ct.height,_e,ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe,B,ct.width,ct.height,0,ct.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe,0,0,ct.width,ct.height,_e,he,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe,B,ct.width,ct.height,0,_e,he,ct.data)}}}else{if(oe=T.mipmaps,K&&ae){oe.length>0&&$++;const fe=Ye(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$,B,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(O){K?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ne[fe].width,ne[fe].height,_e,he,ne[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,B,ne[fe].width,ne[fe].height,0,_e,he,ne[fe].data);for(let qe=0;qe<oe.length;qe++){const ot=oe[qe].image[fe].image;K?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe+1,0,0,ot.width,ot.height,_e,he,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe+1,B,ot.width,ot.height,0,_e,he,ot.data)}}else{K?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,_e,he,ne[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,B,_e,he,ne[fe]);for(let qe=0;qe<oe.length;qe++){const ct=oe[qe];K?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe+1,0,0,_e,he,ct.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,qe+1,B,_e,he,ct.image[fe])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),Te.__version=se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ae(P,T,Y,le,se,Te){const ye=s.convert(Y.format,Y.colorSpace),te=s.convert(Y.type),ie=E(Y.internalFormat,ye,te,Y.normalized,Y.colorSpace),xe=i.get(T),O=i.get(Y);if(O.__renderTarget=T,!xe.__hasExternalTextures){const ne=Math.max(1,T.width>>Te),ee=Math.max(1,T.height>>Te);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Te,ie,ne,ee,T.depth,0,ye,te,null):t.texImage2D(se,Te,ie,ne,ee,0,ye,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),de(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,se,O.__webglTexture,0,vt(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,se,O.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(P,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const le=T.depthTexture,se=le&&le.isDepthTexture?le.type:null,Te=_(T.stencilBuffer,se),ye=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(T),Te,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(T),Te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,P)}else{const le=T.textures;for(let se=0;se<le.length;se++){const Te=le[se],ye=s.convert(Te.format,Te.colorSpace),te=s.convert(Te.type),ie=E(Te.internalFormat,ye,te,Te.normalized,Te.colorSpace);de(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(T),ie,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(T),ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ie,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(P,T,Y){const le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(T.depthTexture);se.__renderTarget=T;const Te=le?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),le?ge(T.depthTexture,0):me(T.depthTexture,0);const ye=se.__webglTexture,te=vt(T),ie=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,xe=T.depthTexture.format===Fr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===$r)de(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ie,ye,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ie,ye,0);else if(T.depthTexture.format===Fr)de(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ie,ye,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ie,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(P){const T=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=le}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let le=0;le<6;le++)Ue(T.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?Ue(T.__webglFramebuffer[0],P,0):Ue(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=n.createRenderbuffer(),Ve(T.__webglDepthbuffer[le],P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Te)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ve(T.__webglDepthbuffer,P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(P,T,Y){const le=i.get(P);T!==void 0&&Ae(le.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Qe(P)}function je(P){const T=P.texture,Y=i.get(P),le=i.get(T);P.addEventListener("dispose",L),D(P);const se=P.textures,Te=P.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,o.memory.textures++),Te){Y.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps.length>0){Y.__webglFramebuffer[te]=[];for(let ie=0;ie<T.mipmaps.length;ie++)Y.__webglFramebuffer[te][ie]=n.createFramebuffer()}else Y.__webglFramebuffer[te]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)Y.__webglFramebuffer[te]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ye)for(let te=0,ie=se.length;te<ie;te++){const xe=i.get(se[te]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&de(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){const ie=se[te];Y.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[te]);const xe=s.convert(ie.format,ie.colorSpace),O=s.convert(ie.type),ne=E(ie.internalFormat,xe,O,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),ee=vt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ne,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Y.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Je(n.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Ae(Y.__webglFramebuffer[te][ie],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else Ae(Y.__webglFramebuffer[te],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);y(T)?x(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let te=0,ie=se.length;te<ie;te++){const xe=se[te],O=i.get(xe);let ne=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,O.__webglTexture),Je(ne,xe),Ae(Y.__webglFramebuffer,P,xe,n.COLOR_ATTACHMENT0+te,ne,0),y(xe)&&x(ne)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,le.__webglTexture),Je(te,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Ae(Y.__webglFramebuffer[ie],P,T,n.COLOR_ATTACHMENT0,te,ie);else Ae(Y.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,te,0);y(T)?x(te):T.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Qe(P)}function F(P){const T=P.textures;for(let Y=0,le=T.length;Y<le;Y++){const se=T[Y];if(y(se)&&se.mipmapsAutoUpdate===!0){const Te=w(P),ye=i.get(se).__webglTexture;t.bindTexture(Te,ye),x(Te),t.unbindTexture()}}}const bt=[];function We(P){if(P.samples>0){if(de(P)===!1){const T=P.textures,Y=P.width,le=P.height;let se=n.COLOR_BUFFER_BIT;const Te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(P),te=T.length>1;if(te)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);const O=i.get(T[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Y,le,0,0,Y,le,se,n.NEAREST),l===!0&&(bt.length=0,bt.push(n.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bt.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);const O=i.get(T[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function vt(P){return Math.min(r.maxSamples,P.samples)}function de(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(P){const T=o.render.frame;f.get(P)!==T&&(f.set(P,T),P.update())}function Ce(P,T){const Y=P.colorSpace,le=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==vc&&Y!==or&&(dt.getTransfer(Y)===At?(le!==Yi||se!==ti)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Y)),T}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=be,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=pe,this.setTexture2D=me,this.setTexture2DArray=Ee,this.setTexture3D=ue,this.setTextureCube=ge,this.rebindTextures=Ke,this.setupRenderTarget=je,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=de,this.dispose=U}function fR(n,e){function t(i,r=or){let s;const o=dt.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===um)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ey)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jx)return n.BYTE;if(i===Qx)return n.SHORT;if(i===Qa)return n.UNSIGNED_SHORT;if(i===lm)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===ty)return n.ALPHA;if(i===ny)return n.RGB;if(i===Yi)return n.RGBA;if(i===$r)return n.DEPTH_COMPONENT;if(i===Fr)return n.DEPTH_STENCIL;if(i===fm)return n.RED;if(i===hm)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===dm)return n.RG_INTEGER;if(i===pm)return n.RGBA_INTEGER;if(i===Du||i===Uu||i===Ou||i===Fu)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Du)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ou)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Du)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ou)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Md||i===Ed||i===wd||i===Td)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Md)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ed)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Td)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===mc||i===Ld)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ad||i===bd)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Rd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cd)return s.COMPRESSED_R11_EAC;if(i===Pd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===mc)return s.COMPRESSED_RG11_EAC;if(i===Ld)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nd||i===Id||i===Dd||i===Ud||i===Od||i===Fd||i===kd||i===Bd||i===zd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Id)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ud)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Od)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yd||i===qd||i===$d)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Yd)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$d)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kd||i===Zd||i===gc||i===Jd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const hR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dR=`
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

}`;class pR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new yy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yn({vertexShader:hR,fragmentShader:dR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gn(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mR extends bs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,c=null,h=null,p=null,g=null;const S=typeof XRWebGLBinding<"u",v=new pR,d={},m=t.getContextAttributes();let y=null,x=null;const w=[],E=[],_=new ce;let M=null,D=null;const b=new ei;b.viewport=new Ft;const R=new ei;R.viewport=new Ft;const L=[b,R],I=new Tw;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let me=w[Q];return me===void 0&&(me=new If,w[Q]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Q){let me=w[Q];return me===void 0&&(me=new If,w[Q]=me),me.getGripSpace()},this.getHand=function(Q){let me=w[Q];return me===void 0&&(me=new If,w[Q]=me),me.getHandSpace()};function X(Q){const me=E.indexOf(Q.inputSource);if(me===-1)return;const Ee=w[me];Ee!==void 0&&(Ee.update(Q.inputSource,Q.frame,u||o),Ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",G);for(let Q=0;Q<w.length;Q++){const me=E[Q];me!==null&&(E[Q]=null,w[Q].disconnect(me))}C=null,U=null,v.reset();for(const Q in d)delete d[Q];if(e.setRenderTarget(y),p=null,h=null,c=null,r=null,x=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),D!==null){const Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return c===null&&S&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,ue=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=m.stencil?Fr:$r,ue=m.stencil?Eo:Ki);const De={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};c=this.getBinding(),h=c.createProjectionLayer(De),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Fn(h.textureWidth,h.textureHeight,{format:Yi,type:ti,depthTexture:new To(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Yi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),be.setContext(r),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Q){for(let me=0;me<Q.removed.length;me++){const Ee=Q.removed[me],ue=E.indexOf(Ee);ue>=0&&(E[ue]=null,w[ue].disconnect(Ee))}for(let me=0;me<Q.added.length;me++){const Ee=Q.added[me];let ue=E.indexOf(Ee);if(ue===-1){for(let De=0;De<w.length;De++)if(De>=E.length){E.push(Ee),ue=De;break}else if(E[De]===null){E[De]=Ee,ue=De;break}if(ue===-1)break}const ge=w[ue];ge&&ge.connect(Ee)}}function H(Q,me){me===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(me.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let me=Q.near,Ee=Q.far;v.texture!==null&&(v.depthNear>0&&(me=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),I.near=R.near=b.near=me,I.far=R.far=b.far=Ee,(C!==I.near||U!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,U=I.far),I.layers.mask=Q.layers.mask|6,b.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;const ue=Q.parent,ge=I.cameras;H(I,ue);for(let De=0;De<ge.length;De++)H(ge[De],ue);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),W(Q,I,ue)};function W(Q,me,Ee){Ee===null?Q.matrix.copy(me.matrixWorld):(Q.matrix.copy(Ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(me.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(me.projectionMatrix),Q.projectionMatrixInverse.copy(me.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Qd*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(Q){return d[Q]};let J=null;function pe(Q,me){if(f=me.getViewerPose(u||o),g=me,f!==null){const Ee=f.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ue=!1;Ee.length!==I.cameras.length&&(I.cameras.length=0,ue=!0);for(let Ge=0;Ge<Ee.length;Ge++){const Je=Ee[Ge];let Xe=null;if(p!==null)Xe=p.getViewport(Je);else{const Me=c.getViewSubImage(h,Je);Xe=Me.viewport,Ge===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let re=L[Ge];re===void 0&&(re=new ei,re.layers.enable(Ge),re.viewport=new Ft,L[Ge]=re),re.matrix.fromArray(Je.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Je.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ge===0&&(I.matrix.copy(re.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ue===!0&&I.cameras.push(re)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){c=i.getBinding();const Ge=c.getDepthInformation(Ee[0]);Ge&&Ge.isValid&&Ge.texture&&v.init(Ge,r.renderState)}if(ge&&ge.includes("camera-access")&&S){e.state.unbindTexture(),c=i.getBinding();for(let Ge=0;Ge<Ee.length;Ge++){const Je=Ee[Ge].camera;if(Je){let Xe=d[Je];Xe||(Xe=new yy,d[Je]=Xe);const re=c.getCameraImage(Je);Xe.sourceTexture=re}}}}for(let Ee=0;Ee<w.length;Ee++){const ue=E[Ee],ge=w[Ee];ue!==null&&ge!==void 0&&ge.update(ue,me,u||o)}J&&J(Q,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}const be=new Uy;be.setAnimationLoop(pe),this.setAnimationLoop=function(Q){J=Q},this.dispose=function(){}}}const gR=new pt,Xy=new et;Xy.set(-1,0,0,0,1,0,0,0,1);function vR(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Cy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,m,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),c(v,d)):d.isMeshPhongMaterial?(s(v,d),f(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),h(v,d),d.isMeshPhysicalMaterial&&p(v,d,x)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),S(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,m,y):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Un&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Un&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),y=m.envMap,x=m.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(gR.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Xy),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,y){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=y*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function f(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function c(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Un&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function S(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function _R(n,e,t,i){let r={},s={};function o(m,y){const x=y.program;i.uniformBlockBinding(m,x,r[m.id])}function a(m,y){let x=r[m.id];x===void 0&&(g(m),x=l(m),r[m.id]=x,m.addEventListener("dispose",v));const w=y.program;i.updateUBOMapping(m,w);const E=e.render.frame;s[m.id]!==E&&(u(m),s[m.id]=E)}function l(m){const y=n.createBuffer(),x=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(m){const y=r[m.id],x=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,_=x.length;E<_;E++){const M=x[E];if(Array.isArray(M))for(let D=0,b=M.length;D<b;D++)f(M[D],E,D,w);else f(M,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(m,y,x,w){if(h(m,y,x,w)===!0){const E=m.__offset,_=m.value;if(Array.isArray(_)){let M=0;for(let D=0;D<_.length;D++){const b=_[D],R=S(b,!0);c(b,m.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else c(_,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,m.__data)}}function c(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function h(m,y,x,w){const E=m.value,_=y+"_"+x;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const M=w[_];let D=!1;for(let b=0;b<E.length;b++)p(E[b],M,b)===!0&&(D=!0);return D}return p(E,w,_)}function p(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{const w=y[x];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let x=0;const w=16;for(let _=0,M=y.length;_<M;_++){const D=Array.isArray(y[_])?y[_]:[y[_]];for(let b=0,R=D.length;b<R;b++){const L=D[b],I=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(y[_])||Array.isArray(L.value);let U=x;for(let k=0,G=I.length;k<G;k++){const H=I[k],W=S(H,C),J=x%w,pe=J%W.boundary,be=J+pe;x+=pe,be!==0&&w-be<W.storage&&(x+=w-be),k===0&&(U=x),x+=W.storage}const X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((x-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}const E=x%w;return E>0&&(x+=w-E),m.__size=x,m.__cache={},this}function S(m,y){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(m){const y=m.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const xR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function yR(){return Hi===null&&(Hi=new gy(xR,16,16,Es,On),Hi.name="DFG_LUT",Hi.minFilter=Wn,Hi.magFilter=Wn,Hi.wrapS=ur,Hi.wrapT=ur,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class SR{constructor(e={}){const{canvas:t=lE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:h=!1,outputBufferType:p=ti}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const S=p,v=new Set([pm,dm,hm]),d=new Set([ti,Ki,Qa,Eo,um,cm]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],M=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let R=!1,L=null,I=null,C=null,U=null;this._outputColorSpace=Hn;let X=0,k=0,G=null,H=-1,W=null;const J=new Ft,pe=new Ft;let be=null;const Q=new Fe(0);let me=0,Ee=t.width,ue=t.height,ge=1,De=null,gt=null;const Ge=new Ft(0,0,Ee,ue),Je=new Ft(0,0,Ee,ue);let Xe=!1;const re=new el,Me=new _m;let we=!1,ve=!1;const Ae=new pt,Ve=new z,Ue=new Ft,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function je(){return G===null?ge:1}let F=i;function bt(A,V){return t.getContext(A,V)}let We,vt,de,mt,Ce,Ye,P,T,Y,le,se,Te,ye,te,ie,xe,O,ne,ee,_e,he,B,K;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tm}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),F===null){const V="webgl2";if(F=bt(V,A),F===null)throw bt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(A){throw t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),xt("WebGLRenderer: "+A.message),A}function ae(){We=new wA(F),We.init(),he=new fR(F,We),vt=new dA(F,We,e,he),de=new uR(F,We),vt.reversedDepthBuffer&&h&&de.buffers.depth.setReversed(!0),I=F.createFramebuffer(),C=F.createFramebuffer(),U=F.createFramebuffer(),mt=new bA(F),Ce=new Kb,Ye=new cR(F,We,de,Ce,vt,he,mt),P=new EA(b),T=new Cw(F),B=new fA(F,T),Y=new TA(F,T,mt,B),le=new CA(F,Y,T,B,mt),ne=new RA(F,vt,Ye),ie=new pA(Ce),se=new $b(b,P,We,vt,B,ie),Te=new vR(b,Ce),ye=new Jb,te=new iR(We),O=new cA(b,P,de,le,g,l),xe=new lR(b,le,vt),K=new _R(F,mt,vt,de),ee=new hA(F,We,mt),_e=new AA(F,We,mt),mt.programs=se.programs,b.capabilities=vt,b.extensions=We,b.properties=Ce,b.renderLists=ye,b.shadowMap=xe,b.state=de,b.info=mt}S!==ti&&(D=new LA(S,t.width,t.height,a,r,s));const N=new mR(b,F);this.xr=N,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=We.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=We.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(A){A!==void 0&&(ge=A,this.setSize(Ee,ue,!1))},this.getSize=function(A){return A.set(Ee,ue)},this.setSize=function(A,V,j=!0){if(N.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=A,ue=V,t.width=Math.floor(A*ge),t.height=Math.floor(V*ge),j===!0&&(t.style.width=A+"px",t.style.height=V+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Ee*ge,ue*ge).floor()},this.setDrawingBufferSize=function(A,V,j){Ee=A,ue=V,ge=j,t.width=Math.floor(A*j),t.height=Math.floor(V*j),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(S===ti){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Ge)},this.setViewport=function(A,V,j,q){A.isVector4?Ge.set(A.x,A.y,A.z,A.w):Ge.set(A,V,j,q),de.viewport(J.copy(Ge).multiplyScalar(je()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,V,j,q){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,V,j,q),de.scissor(pe.copy(Je).multiplyScalar(je()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(A){de.setScissorTest(Xe=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){gt=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,j=!0){let q=0;if(A){let Z=!1;if(G!==null){const Pe=G.texture.format;Z=v.has(Pe)}if(Z){const Pe=G.texture.type,ke=d.has(Pe),Re=O.getClearColor(),Ie=O.getClearAlpha(),He=Re.r,tt=Re.g,ft=Re.b;ke?(m[0]=He,m[1]=tt,m[2]=ft,m[3]=Ie,F.clearBufferuiv(F.COLOR,0,m)):(y[0]=He,y[1]=tt,y[2]=ft,y[3]=Ie,F.clearBufferiv(F.COLOR,0,y))}else q|=F.COLOR_BUFFER_BIT}V&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),O.dispose(),ye.dispose(),te.dispose(),Ye.dispose(),Ce.dispose(),P.dispose(),le.dispose(),Y.dispose(),B.dispose(),K.dispose(),se.dispose(),N.dispose(),N.removeEventListener("sessionstart",Ji),N.removeEventListener("sessionend",ki),Wt.stop()};function $(A){A.preventDefault(),yc("WebGLRenderer: Context Lost."),R=!0}function oe(){yc("WebGLRenderer: Context Restored."),R=!1;const A=mt.autoReset,V=xe.enabled,j=xe.autoUpdate,q=xe.needsUpdate,Z=xe.type;ae(),mt.autoReset=A,xe.enabled=V,xe.autoUpdate=j,xe.needsUpdate=q,xe.type=Z}function fe(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qe(A){const V=A.target;V.removeEventListener("dispose",qe),ct(V)}function ct(A){ot(A),Ce.remove(A)}function ot(A){const V=Ce.get(A).programs;V!==void 0&&(V.forEach(function(j){se.releaseProgram(j)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,j,q,Z,Pe){V===null&&(V=Qe);const ke=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Re=Jy(A,V,j,q,Z);de.setMaterial(q,ke);let Ie=j.index,He=1;if(q.wireframe===!0){if(Ie=Y.getWireframeAttribute(j),Ie===void 0)return;He=2}const tt=j.drawRange,ft=j.attributes.position;let Be=tt.start*He,ht=(tt.start+tt.count)*He;Pe!==null&&(Be=Math.max(Be,Pe.start*He),ht=Math.min(ht,(Pe.start+Pe.count)*He)),Ie!==null?(Be=Math.max(Be,0),ht=Math.min(ht,Ie.count)):ft!=null&&(Be=Math.max(Be,0),ht=Math.min(ht,ft.count));const Xt=ht-Be;if(Xt<0||Xt===1/0)return;B.setup(Z,q,Re,j,Ie);let Pt,Ct=ee;if(Ie!==null&&(Pt=T.get(Ie),Ct=_e,Ct.setIndex(Pt)),Z.isMesh)q.wireframe===!0?(de.setLineWidth(q.wireframeLinewidth*je()),Ct.setMode(F.LINES)):Ct.setMode(F.TRIANGLES);else if(Z.isLine){let _n=q.linewidth;_n===void 0&&(_n=1),de.setLineWidth(_n*je()),Z.isLineSegments?Ct.setMode(F.LINES):Z.isLineLoop?Ct.setMode(F.LINE_LOOP):Ct.setMode(F.LINE_STRIP)}else Z.isPoints?Ct.setMode(F.POINTS):Z.isSprite&&Ct.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const _n=Z._multiDrawStarts,ze=Z._multiDrawCounts,Rn=Z._multiDrawCount,wt=Ie?T.get(Ie).bytesPerElement:1,es=Ce.get(q).currentProgram.getUniforms();for(let xn=0;xn<Rn;xn++)es.setValue(F,"_gl_DrawID",xn),Ct.render(_n[xn]/wt,ze[xn])}else if(Z.isInstancedMesh)Ct.renderInstances(Be,Xt,Z.count);else if(j.isInstancedBufferGeometry){const _n=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ze=Math.min(j.instanceCount,_n);Ct.renderInstances(Be,Xt,ze)}else Ct.render(Be,Xt)};function rt(A,V,j,q){L!==null&&A.isNodeMaterial&&L.setObject(q,A),we===!0&&ie.setState(A,j,!1),A.transparent===!0&&A.side===Ri&&A.forceSinglePass===!1?(A.side=Un,A.needsUpdate=!0,Fo(A,V,q),A.side=_r,A.needsUpdate=!0,Fo(A,V,q),A.side=Ri):Fo(A,V,q)}this.compile=function(A,V,j=null){j===null&&(j=A),L!==null&&L.renderStart(A,V,j),E=te.get(j),E.init(V),M.push(E),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),A!==j&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),ve=this.localClippingEnabled,we=ie.init(this.clippingPlanes,ve),we===!0&&ie.setGlobalState(this.clippingPlanes,V),L!==null&&xe.render(E.state.shadowsArray,j,V);const q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let ke=0;ke<Pe.length;ke++){const Re=Pe[ke];rt(Re,j,V,Z),q.add(Re)}else rt(Pe,j,V,Z),q.add(Pe)}),E=M.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(A,V,j=null){const q=this.compile(A,V,j);return new Promise(Z=>{function Pe(){if(q.forEach(function(ke){const Ie=Ce.get(ke).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(ke)}),q.size===0){Z(A);return}setTimeout(Pe,10)}We.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Mt=null;function Ht(A){Mt&&Mt(A)}function Ji(){Wt.stop()}function ki(){Wt.start()}const Wt=new Uy;Wt.setAnimationLoop(Ht),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(A){Mt=A,N.setAnimationLoop(A),A===null?Wt.stop():Wt.start()},N.addEventListener("sessionstart",Ji),N.addEventListener("sessionend",ki),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(A,V);const j=N.enabled===!0&&N.isPresenting===!0,q=D!==null&&(G===null||j)&&D.begin(b,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(N.cameraAutoUpdate===!0&&N.updateCamera(V),V=N.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,V,G),E=te.get(A,M.length),E.init(V),E.state.textureUnits=Ye.getTextureUnits(),M.push(E),Ae.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Me.setFromArrayCamera(V):re.setFromProjectionMatrix(Ae,Li,V.reversedDepth),ve=this.localClippingEnabled,we=ie.init(this.clippingPlanes,ve),w=ye.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,N.enabled===!0&&N.isPresenting===!0){const ke=b.xr.getDepthSensingMesh();ke!==null&&Zn(ke,V,-1/0,b.sortObjects)}Zn(A,V,0,b.sortObjects),w.finish(),L!==null&&L.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(De,gt),Ke=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,Ke&&O.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),we===!0&&ie.beginShadows();const Z=E.state.shadowsArray;if(xe.render(Z,A,V),we===!0&&ie.endShadows(),(q&&D.hasRenderPass())===!1){const ke=w.opaque,Re=w.transmissive;if(E.setupLights(),V.isArrayCamera){const Ie=V.cameras;if(Re.length>0)for(let He=0,tt=Ie.length;He<tt;He++){const ft=Ie[He];ai(ke,Re,A,ft)}Ke&&O.render(A);for(let He=0,tt=Ie.length;He<tt;He++){const ft=Ie[He];_i(w,A,ft,ft.viewport)}}else Re.length>0&&ai(ke,Re,A,V),Ke&&O.render(A),_i(w,A,V)}G!==null&&k===0&&(Ye.updateMultisampleRenderTarget(G),Ye.updateRenderTargetMipmap(G)),q&&D.end(b),A.isScene===!0&&A.onAfterRender(b,A,V),B.resetDefaultState(),H=-1,W=null,M.pop(),M.length>0?(E=M[M.length-1],Ye.setTextureUnits(E.state.textureUnits),we===!0&&ie.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,L!==null&&L.renderEnd()};function Zn(A,V,j,q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const ke=V.isArrayCamera?Me:re;if(!A.frustumCulled||A.intersectsFrustum(ke)){q&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ae);const Re=le.update(A),Ie=A.material;Ie.visible&&w.push(A,Re,Ie,j,Ue.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const ke=V.isArrayCamera?Me:re;if(!A.frustumCulled||A.intersectsFrustum(ke)){const Re=le.update(A),Ie=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ue.copy(Re.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ie)){const He=Re.groups;for(let tt=0,ft=He.length;tt<ft;tt++){const Be=He[tt],ht=Ie[Be.materialIndex];ht&&ht.visible&&w.push(A,Re,ht,j,Ue.z,Be,V)}}else Ie.visible&&w.push(A,Re,Ie,j,Ue.z,null,V)}}}const Pe=A.children;for(let ke=0,Re=Pe.length;ke<Re;ke++)Zn(Pe[ke],V,j,q)}function _i(A,V,j,q){const{opaque:Z,transmissive:Pe,transparent:ke}=A;E.setupLightsView(j),we===!0&&ie.setGlobalState(b.clippingPlanes,j),q&&de.viewport(J.copy(q)),Z.length>0&&xi(Z,V,j),Pe.length>0&&xi(Pe,V,j),ke.length>0&&xi(ke,V,j),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ai(A,V,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){const Be=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new Fn(1,1,{generateMipmaps:!0,type:Be?On:ti,minFilter:Or,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Pe=E.state.transmissionRenderTarget[q.id],ke=q.viewport||J;Pe.setSize(ke.z*b.transmissionResolutionScale,ke.w*b.transmissionResolutionScale);const Re=b.getRenderTarget(),Ie=b.getActiveCubeFace(),He=b.getActiveMipmapLevel();b.setRenderTarget(Pe),b.getClearColor(Q),me=b.getClearAlpha(),me<1&&b.setClearColor(16777215,.5),b.clear(),Ke&&O.render(j);const tt=b.toneMapping;b.toneMapping=fr;const ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),we===!0&&ie.setGlobalState(b.clippingPlanes,q),xi(A,j,q),Ye.updateMultisampleRenderTarget(Pe),Ye.updateRenderTargetMipmap(Pe),We.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ht=0,Xt=V.length;ht<Xt;ht++){const Pt=V[ht],{object:Ct,geometry:_n,material:ze,group:Rn}=Pt;if(ze.side===Ri&&Ct.layers.test(q.layers)){const wt=ze.side;ze.side=Un,ze.needsUpdate=!0,Dm(Ct,j,q,_n,ze,Rn),ze.side=wt,ze.needsUpdate=!0,Be=!0}}Be===!0&&(Ye.updateMultisampleRenderTarget(Pe),Ye.updateRenderTargetMipmap(Pe))}b.setRenderTarget(Re,Ie,He),b.setClearColor(Q,me),ft!==void 0&&(q.viewport=ft),b.toneMapping=tt}function xi(A,V,j){const q=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,Pe=A.length;Z<Pe;Z++){const ke=A[Z],{object:Re,geometry:Ie,group:He}=ke;let tt=ke.material;tt.allowOverride===!0&&q!==null&&(tt=q),Re.layers.test(j.layers)&&Dm(Re,V,j,Ie,tt,He)}}function Dm(A,V,j,q,Z,Pe){L!==null&&Z.isNodeMaterial&&L.setObject(A,Z),A.onBeforeRender(b,V,j,q,Z,Pe),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(b,V,j,q,A,Pe),Z.transparent===!0&&Z.side===Ri&&Z.forceSinglePass===!1?(Z.side=Un,Z.needsUpdate=!0,b.renderBufferDirect(j,V,q,Z,A,Pe),Z.side=_r,Z.needsUpdate=!0,b.renderBufferDirect(j,V,q,Z,A,Pe),Z.side=Ri):b.renderBufferDirect(j,V,q,Z,A,Pe),A.onAfterRender(b,V,j,q,Z,Pe)}function Um(A){let V=0;for(const j of A)j.texture!==null&&V++;return V}function Fo(A,V,j){V.isScene!==!0&&(V=Qe);const q=Ce.get(A),Z=E.state.lights,Pe=E.state.shadowsArray,ke=Z.state.version,Re=se.getParameters(A,Z.state,Pe,V,j,E.state.lightProbeGridArray),Ie=se.getProgramCacheKey(Re);let He=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,q.fog=V.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=P.get(A.envMap||q.environment,tt),q.envMapRotation=q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",qe),He=new Map,q.programs=He,q.programVariants=new Map);let ft=He.get(Ie);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===ke)return Fm(A,Re),ft}else Re.uniforms=se.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,j,Re),A.onBeforeCompile(Re,b),ft=se.acquireProgram(Re,Ie),He.set(Ie,ft),q.uniforms=Re.uniforms;const Be=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=ie.uniform),Fm(A,Re),q.needsLights=jy(A),q.lightsStateVersion=ke,q.needsLights&&(Be.ambientLightColor.value=Z.state.ambient,Be.lightProbe.value=Z.state.probe,Be.sunLights.value=Z.state.sun,Be.sunLightShadows.value=Z.state.sunShadow,Be.directionalLights.value=Z.state.directional,Be.directionalLightShadows.value=Z.state.directionalShadow,Be.spotLights.value=Z.state.spot,Be.spotLightShadows.value=Z.state.spotShadow,Be.rectAreaLights.value=Z.state.rectArea,Be.ltc_1.value=Z.state.rectAreaLTC1,Be.ltc_2.value=Z.state.rectAreaLTC2,Be.pointLights.value=Z.state.point,Be.pointLightShadows.value=Z.state.pointShadow,Be.hemisphereLights.value=Z.state.hemi,Be.sunShadowMatrix.value=Z.state.sunShadowMatrix,Be.sunShadowCascade.value=Z.state.sunShadowCascade,Be.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Be.spotLightMatrix.value=Z.state.spotLightMatrix,Be.spotLightMap.value=Z.state.spotLightMap,Be.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Um(E.state.lightProbeGridArray),q.currentProgram=ft,q.uniformsList=null,ft}function Zy(A,V,j,q,Z){const Pe=Ce.get(A),ke=Pe.currentProgram.id+","+q+","+Z;let Re=Pe.programVariants.get(ke);return Re===void 0?(Re=Fo(A,V,j),Pe.programVariants.set(ke,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=q,Pe.toneMapping=Z),Re}function Om(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Bu.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Fm(A,V){const j=Ce.get(A);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Jy(A,V,j,q,Z){V.isScene!==!0&&(V=Qe),Ye.resetTextureUnits();const Pe=V.fog,ke=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?V.environment:null,Re=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:dt.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,He=P.get(q.envMap||ke,Ie),tt=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ft=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!j.morphAttributes.position,ht=!!j.morphAttributes.normal,Xt=!!j.morphAttributes.color;let Pt=fr;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Pt=b.toneMapping);const Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_n=Ct!==void 0?Ct.length:0,ze=Ce.get(q),Rn=E.state.lights;if(we===!0&&(ve===!0||A!==W)){const Ut=A===W&&q.id===H;ie.setState(q,A,Ut)}let wt=!1,es=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Rn.state.version||Z.isBatchedMesh&&ze.batching===!1||!Z.isBatchedMesh&&ze.batching===!0||Z.isBatchedMesh&&ze.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ze.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ze.instancing===!1||!Z.isInstancedMesh&&ze.instancing===!0||Z.isSkinnedMesh&&ze.skinning===!1||!Z.isSkinnedMesh&&ze.skinning===!0||Z.isInstancedMesh&&ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ze.instancingMorph===!1&&Z.morphTexture!==null||ze.envMap!==He||q.fog===!0&&ze.fog!==Pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ie.numPlanes||ze.numIntersection!==ie.numIntersection)||ze.vertexAlphas!==tt||ze.vertexTangents!==ft||ze.morphTargets!==Be||ze.morphNormals!==ht||ze.morphColors!==Xt||ze.morphTargetsCount!==_n||ze.numLightProbeGrids!==Um(E.state.lightProbeGridArray)?wt=!0:(ze.outputColorSpace!==Re||ze.toneMapping!==Pt)&&(es=!0):(wt=!0,ze.__version=q.version);let xn=ze.currentProgram;(wt===!0||es===!0)&&(xn=es===!0?Zy(q,V,Z,Re,Pt):Fo(q,V,Z),L&&q.isNodeMaterial&&L.onUpdateProgram(q,xn,ze));let gl=!1,Sr=!1,ts=!1;const _t=xn.getUniforms(),un=ze.uniforms;if(de.useProgram(xn.program)&&(gl=!0,Sr=!0,ts=!0),q.id!==H&&(H=q.id,Sr=!0),gl||W!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(F,"projectionMatrix",A.projectionMatrix),_t.setValue(F,"viewMatrix",A.matrixWorldInverse);const tn=_t.map.cameraPosition;tn!==void 0&&tn.setValue(F,Ve.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&_t.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_t.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Sr=!0,ts=!0)}if(ze.needsLights&&(Rn.state.sunShadowMap.length>0&&_t.setValue(F,"sunShadowMap",Rn.state.sunShadowMap,Ye),Rn.state.directionalShadowMap.length>0&&_t.setValue(F,"directionalShadowMap",Rn.state.directionalShadowMap,Ye),Rn.state.spotShadowMap.length>0&&_t.setValue(F,"spotShadowMap",Rn.state.spotShadowMap,Ye),Rn.state.pointShadowMap.length>0&&_t.setValue(F,"pointShadowMap",Rn.state.pointShadowMap,Ye)),Z.isSkinnedMesh){_t.setOptional(F,Z,"bindMatrix"),_t.setOptional(F,Z,"bindMatrixInverse");const Ut=Z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),_t.setValue(F,"boneTexture",Ut.boneTexture,Ye))}Z.isBatchedMesh&&(_t.setOptional(F,Z,"batchingTexture"),_t.setValue(F,"batchingTexture",Z._matricesTexture,Ye),_t.setOptional(F,Z,"batchingIdTexture"),_t.setValue(F,"batchingIdTexture",Z._indirectTexture,Ye),_t.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&_t.setValue(F,"batchingColorTexture",Z._colorsTexture,Ye));const yi=j.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ne.update(Z,j,xn),(Sr||ze.receiveShadow!==Z.receiveShadow)&&(ze.receiveShadow=Z.receiveShadow,_t.setValue(F,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&V.environment!==null&&(un.envMapIntensity.value=V.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=yR()),Sr){if(_t.setValue(F,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&Qy(un,ts),Pe&&q.fog===!0&&Te.refreshFogUniforms(un,Pe),Te.refreshMaterialUniforms(un,q,ge,ue,E.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Ut=x;let tn=0;for(const Qi of E.state.lightProbeGridArray)Qi.texture!==null&&(Ut.textures[tn]=Qi.texture,Ut.min[tn]=Qi.boundingBox.min,Ut.max[tn]=Qi.boundingBox.max,Ut.resolution[tn]=Qi.resolution,tn++);for(const Qi in Ut)Ut[Qi].length=tn;un.probesSH.value=Ut.textures,un.probesMin.value=Ut.min,un.probesMax.value=Ut.max,un.probesResolution.value=Ut.resolution}Bu.upload(F,Om(ze),un,Ye)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Bu.upload(F,Om(ze),un,Ye),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_t.setValue(F,"center",Z.center),_t.setValue(F,"modelViewMatrix",Z.modelViewMatrix),_t.setValue(F,"normalMatrix",Z.normalMatrix),_t.setValue(F,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){const Ut=q.uniformsGroups;for(let tn=0,Qi=Ut.length;tn<Qi;tn++){const Bm=Ut[tn];K.update(Bm,xn),K.bind(Bm,xn)}}return xn}function Qy(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function jy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,V,j){const q=Ce.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ce.get(A.texture).__webglTexture=V,Ce.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const j=Ce.get(A);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,j=0){G=A,X=V,k=j;let q=null,Z=!1,Pe=!1;if(A){const Re=Ce.get(A);if(Re.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(F.FRAMEBUFFER,Re.__webglFramebuffer),J.copy(A.viewport),pe.copy(A.scissor),be=A.scissorTest,de.viewport(J),de.scissor(pe),de.setScissorTest(be),H=-1;return}else if(Re.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(Re.__hasExternalTextures)Ye.rebindTextures(A,Ce.get(A.texture).__webglTexture,Ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Re.__boundDepthTexture!==tt){if(tt!==null&&Ce.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Pe=!0);const He=Ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[V])?q=He[V][j]:q=He[V],Z=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?q=Ce.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?q=He[j]:q=He,J.copy(A.viewport),pe.copy(A.scissor),be=A.scissorTest}else J.copy(Ge).multiplyScalar(ge).floor(),pe.copy(Je).multiplyScalar(ge).floor(),be=Xe;if(j!==0&&(q=I),de.bindFramebuffer(F.FRAMEBUFFER,q)&&de.drawBuffers(A,q),de.viewport(J),de.scissor(pe),de.setScissorTest(be),Z){const Re=Ce.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Re.__webglTexture,j)}else if(Pe){const Re=V;for(let Ie=0;Ie<A.textures.length;Ie++){const He=Ce.get(A.textures[Ie]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ie,He.__webglTexture,j,Re)}}else if(A!==null&&j!==0){const Re=Ce.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Re.__webglTexture,j)}H=-1};function km(A){const V=Ce.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=vt.textureFormatReadable(A.format),V.__typeReadable=vt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,j,q,Z,Pe,ke,Re=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){de.bindFramebuffer(F.FRAMEBUFFER,Ie);try{const He=A.textures[Re],tt=He.format,ft=He.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Re);const Be=km(He);if(Be.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-q&&j>=0&&j<=A.height-Z&&F.readPixels(V,j,q,Z,he.convert(tt),he.convert(ft),Pe)}finally{const He=G!==null?Ce.get(G).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,V,j,q,Z,Pe,ke,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(V>=0&&V<=A.width-q&&j>=0&&j<=A.height-Z){de.bindFramebuffer(F.FRAMEBUFFER,Ie);const He=A.textures[Re],tt=He.format,ft=He.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Re);const Be=km(He);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),F.readPixels(V,j,q,Z,he.convert(tt),he.convert(ft),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Xt=G!==null?Ce.get(G).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,Xt);const Pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await uE(F,Pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ht),F.deleteSync(Pt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,j=0){const q=Math.pow(2,-j),Z=Math.floor(A.image.width*q),Pe=Math.floor(A.image.height*q),ke=V!==null?V.x:0,Re=V!==null?V.y:0;Ye.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,ke,Re,Z,Pe),de.unbindTexture()},this.copyTextureToTexture=function(A,V,j=null,q=null,Z=0,Pe=0){let ke,Re,Ie,He,tt,ft,Be,ht,Xt;const Pt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(j!==null)ke=j.max.x-j.min.x,Re=j.max.y-j.min.y,Ie=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,tt=j.min.y,ft=j.isBox3?j.min.z:0;else{const _t=Math.pow(2,-Z);ke=Math.floor(Pt.width*_t),Re=Math.floor(Pt.height*_t),A.isDataArrayTexture?Ie=Pt.depth:A.isData3DTexture?Ie=Math.floor(Pt.depth*_t):Ie=1,He=0,tt=0,ft=0}q!==null?(Be=q.x,ht=q.y,Xt=q.z):(Be=0,ht=0,Xt=0);const Ct=he.convert(V.format),_n=he.convert(V.type);let ze;V.isData3DTexture?(Ye.setTexture3D(V,0),ze=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ye.setTexture2DArray(V,0),ze=F.TEXTURE_2D_ARRAY):(Ye.setTexture2D(V,0),ze=F.TEXTURE_2D),de.activeTexture(F.TEXTURE0),de.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),de.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),de.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const Rn=de.getParameter(F.UNPACK_ROW_LENGTH),wt=de.getParameter(F.UNPACK_IMAGE_HEIGHT),es=de.getParameter(F.UNPACK_SKIP_PIXELS),xn=de.getParameter(F.UNPACK_SKIP_ROWS),gl=de.getParameter(F.UNPACK_SKIP_IMAGES);de.pixelStorei(F.UNPACK_ROW_LENGTH,Pt.width),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pt.height),de.pixelStorei(F.UNPACK_SKIP_PIXELS,He),de.pixelStorei(F.UNPACK_SKIP_ROWS,tt),de.pixelStorei(F.UNPACK_SKIP_IMAGES,ft);const Sr=A.isDataArrayTexture||A.isData3DTexture,ts=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const _t=Ce.get(A),un=Ce.get(V),yi=Ce.get(_t.__renderTarget),Ut=Ce.get(un.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,yi.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let tn=0;tn<Ie;tn++)Sr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(A).__webglTexture,Z,ft+tn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(V).__webglTexture,Pe,Xt+tn)),F.blitFramebuffer(He,tt,He+ke,tt+Re,Be,ht,Be+ke,ht+Re,F.DEPTH_BUFFER_BIT,F.NEAREST);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ce.has(A)){const _t=Ce.get(A),un=Ce.get(V);de.bindFramebuffer(F.READ_FRAMEBUFFER,C),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let yi=0;yi<Ie;yi++)Sr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.__webglTexture,Z,ft+yi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,Z),ts?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,un.__webglTexture,Pe,Xt+yi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,un.__webglTexture,Pe),Z!==0?F.blitFramebuffer(He,tt,He+ke,tt+Re,Be,ht,Be+ke,ht+Re,F.COLOR_BUFFER_BIT,F.NEAREST):ts?F.copyTexSubImage3D(ze,Pe,Be,ht,Xt+yi,He,tt,ke,Re):F.copyTexSubImage2D(ze,Pe,Be,ht,He,tt,ke,Re);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ts?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(ze,Pe,Be,ht,Xt,ke,Re,Ie,Ct,_n,Pt.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(ze,Pe,Be,ht,Xt,ke,Re,Ie,Ct,Pt.data):F.texSubImage3D(ze,Pe,Be,ht,Xt,ke,Re,Ie,Ct,_n,Pt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pe,Be,ht,ke,Re,Ct,_n,Pt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pe,Be,ht,Pt.width,Pt.height,Ct,Pt.data):F.texSubImage2D(F.TEXTURE_2D,Pe,Be,ht,ke,Re,Ct,_n,Pt);de.pixelStorei(F.UNPACK_ROW_LENGTH,Rn),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt),de.pixelStorei(F.UNPACK_SKIP_PIXELS,es),de.pixelStorei(F.UNPACK_SKIP_ROWS,xn),de.pixelStorei(F.UNPACK_SKIP_IMAGES,gl),Pe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&F.generateMipmap(ze),de.unbindTexture()},this.initRenderTarget=function(A){Ce.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){X=0,k=0,G=null,de.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const zu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const MR=new wm(-1,1,1,-1,0,1);class ER extends vn{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}}const wR=new ER;class Am{constructor(e){this._mesh=new gn(wR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,MR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class TR extends Uo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rl.clone(e.uniforms),this.material=new Yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Am(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class iv extends Uo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class AR extends Uo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class bR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new TR(zu),this.copyPass.material.blending=vs,this.timer=new Aw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}iv!==void 0&&(o instanceof iv?i=!0:o instanceof AR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const lu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class RR extends Uo{constructor(){super(),this.isOutputPass=!0,this.uniforms=rl.clone(lu.uniforms),this.material=new Py({name:lu.name,uniforms:this.uniforms,vertexShader:lu.vertexShader,fragmentShader:lu.fragmentShader}),this._fsQuad=new Am(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===im?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===om?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===am?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class CR extends Uo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const PR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ro extends Uo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(s,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const c=new Fn(s,o,{type:On,depthBuffer:!1});c.texture.name="UnrealBloomPass.h"+f,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const h=new Fn(s,o,{type:On,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=PR;this.highPassUniforms=rl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ce(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rl.clone(zu.uniforms),this.blendMaterial=new Yn({uniforms:this.copyUniforms,vertexShader:zu.vertexShader,fragmentShader:zu.fragmentShader,premultipliedAlpha:!0,blending:pc,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new No,this._fsQuad=new Am(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ro.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ro.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Yn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ro.BlurDirectionX=new ce(1,0);Ro.BlurDirectionY=new ce(0,1);function pl(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new vn;l.morphTargetsRelative=a;let u=0;for(let f=0;f<n.length;++f){const c=n[f];let h=0,p=0;if(t!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in c.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(c.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in c.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(c.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=c.index.count;else if(c.attributes.position!==void 0)g=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,f),u+=g}}if(t){let f=0;const c=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let g=0;g<p.count;++g)c.push(p.getX(g)+f);f+=n[h].attributes.position.count}l.setIndex(c)}for(const f in s){const c=rv(s[f]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,c)}for(const f in o){const c=o[f][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<c;++h){const p=[];for(let S=0;S<o[f].length;++S)p.push(o[f][S][h]);const g=rv(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function rv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const f=n[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new pi(o,t,i);let l=0;for(let u=0;u<n.length;++u){const f=n[u];if(f.isInterleavedBufferAttribute){const c=l/t;for(let h=0,p=f.count;h<p;h++)for(let g=0;g<t;g++){const S=f.getComponent(h,g);a.setComponent(h+c,g,S)}}else o.set(f.array,l);l+=f.count*t}return r!==void 0&&(a.gpuType=r),a}function it(n){const e=new Ec({color:n.color,roughness:n.rough??.8,metalness:n.metal??0,emissive:n.glow??0,emissiveIntensity:n.glowBy??1,side:n.double?Ri:_r});return n.map&&(e.map=n.map),n.bump&&(e.bumpMap=n.bump,e.bumpScale=n.bumpScale??1),e}function $e(n,e,t,i=0,r=0,s=0,o=0,a=0,l=0){const u=new gn(e,t);return u.position.set(i,r,s),u.rotation.set(o,a,l),u.castShadow=!0,u.receiveShadow=!0,n.add(u),u}function In(n,e=0,t=0,i=0){const r=new Xn;return r.position.set(e,t,i),n.add(r),r}const uu=new z,LR=new z(0,1,0);function Yy(n,e,t){uu.subVectors(t,e);const i=Math.max(.001,uu.length());n.position.copy(e).addScaledVector(uu,.5),n.scale.set(1,i,1),n.quaternion.setFromUnitVectors(LR,uu.divideScalar(i))}function NR(n){const e=new vm,t=(s,o,a,l,u,f,c,h=_r)=>{const p=new No({side:h});p.color.setRGB(u,f,c);const g=new gn(new yt(l,20,12),p);g.position.set(s,o,a),e.add(g)};t(0,0,0,40,.3,.2,.34,Un),t(0,22,0,9,5,3.6,2),t(-22,6,-6,5,1.2,5,1.6),t(22,6,-6,5,6,1.4,1),t(6,9,24,5,3,2.6,2.2);const i=new sl(n),r=i.fromScene(e,.04).texture;return i.dispose(),r}const Wi=30,sv=4.2,bm=6.1,Ci=6.9,Rm=.62,dr=1.05,IR=50,DR=100,UR=5,OR=3.2,cu=75,ov=50,FR=10,kR=1e3,qy=6,Pa=11,fs=16,ml=21,$y=26,na=[{at:0,caption:"STAY ON!",goal:"Stay on the rug",noise:"start"},{at:qy,caption:"SOMEONE ELSE JOINS!",goal:"Stay on. Two of them",noise:"join"},{at:Pa,caption:"THE RUG GREW!",goal:"Stay on. It grew",noise:"grow"},{at:fs,caption:"EVERYONE JOINS!",goal:"Stay on. All of them",noise:"crowd"},{at:ml,caption:"DOORMAT STAMPEDE!",goal:"Stay on. Stampede",noise:"stampede"},{at:$y,caption:"ALSO A CANDLE!",goal:"Stay on. Nearly",noise:"join"}],La=[{at:0,title:"Carpet Burn"},{at:200,title:"Tassel Hassle"},{at:600,title:"Doormat Deputy"},{at:1300,title:"Shag Wrangler"},{at:2500,title:"Persian Cowpoke"},{at:4200,title:"Sheriff of Shagpile"},{at:7e3,title:"Rug Whisperer"}];function th(n){let e=0;for(let t=0;t<La.length;t+=1)n>=La[t].at&&(e=t);return e}const nt=(n,e,t)=>n+(e-n)*t,rn=(n,e,t)=>Math.min(t,Math.max(e,n)),Jt=n=>{const e=rn(n,0,1);return e*e*(3-2*e)},Et=(n,e)=>1-Math.exp(-n*e),Hu=n=>.55*Jt((n-Pa)/.7)+.45*Jt((n-ml)/1.2),sp=n=>Jt((n-ml)/1.5),av=.5,Ky=14,lv=11,Gu=10,nh=2.65,BR=3.85;function zR(n){if(n.falling<0)return 0;const e=n.falling/dr;if(e<1)return Math.PI/2*Math.pow(e,2.4);const t=n.falling-dr;return Math.PI/2-Math.max(0,.1*Math.sin(t*12)*Math.exp(-t*6))}class HR{constructor(){this.moons=[],this.candles=[],this.lastX=0,this.lastAt=0,this.run=0,this.untilFall=5,this.fallSide=1,this.row=[],this.untilNext=0;for(let e=0;e<Ky;e+=1)this.moons.push({x:0,y:nh,at:0,gold:!1,size:1,hung:!1});for(let e=0;e<lv*2;e+=1)this.candles.push({side:e%2?1:-1,at:0,colour:"green",height:Ci,falling:-1,hit:!1,passed:!1,behind:!1});this.reset(0)}reset(e){this.lastX=0,this.lastAt=e+9,this.run=2,this.untilFall=4.5,this.row.length=0,this.fallSide=Math.random()<.5?-1:1;for(const t of this.moons)this.hang(t,(this.lastAt-e)/10.5);this.candles.forEach((t,i)=>this.stand(t,e-12+Math.floor(i/2)*Gu+(i%2?Gu/2:0),i))}stand(e,t,i){e.at=t,e.colour=(Math.floor(i/2)+i)%2?"red":"green",e.height=Ci*(.86+.2*Math.abs(Math.sin(i*5.3))),e.falling=-1,e.hit=!1,e.passed=!1,e.behind=!1}hang(e,t){const i=rn(t/Wi,0,1),r=t>ml;if(this.run>0)this.run-=1,this.lastAt+=r?5.6:nt(6.5,7.5,i);else{this.run=(r?2:1)+Math.floor(Math.random()*2),this.lastAt+=r?9:nt(11,13,i);const s=nt(1.6,r?2.4:3.2,Math.random())*(Math.random()<.5?-1:1);this.lastX=Math.abs(this.lastX+s)>3.6?this.lastX-s:this.lastX+s,this.lastX=rn(this.lastX,-3.6,3.6)}e.at=this.lastAt,e.x=this.lastX,e.gold=this.run===0&&i>.08&&Math.random()<.5,e.size=nt(1,1.75,i*i),e.y=e.gold?BR:nh,e.hung=!0}furnish(e){const{distance:t,time:i}=e;for(const r of this.moons)r.at<t-7&&this.hang(r,i+(this.lastAt-t)/Math.max(9,e.speed));this.candles.forEach((r,s)=>{r.at<t-14&&this.stand(r,r.at+lv*Gu,s)})}topple(e,t){for(const o of this.candles)o.falling>=0&&(o.falling+=e);if(this.untilNext-=e,this.row.length>0&&this.untilNext<=0){const o=this.row.shift();o&&this.tip(o),this.untilNext=.3}if(this.untilFall-=e,this.untilFall>0||t.time>Wi-2)return 0;const i=t.distance+t.speed*nt(2.6,2.05,t.level),r=this.candles.filter(o=>o.side===this.fallSide&&o.falling<0&&o.at>=i).sort((o,a)=>o.at-a.at);if(r.length===0)return 0;const s=t.time>fs&&t.time<Wi-4&&Math.random()<.55?3:1;return this.tip(r[0]),this.row=r.slice(1,s),this.untilNext=.3,this.fallSide=Math.random()<.65?this.fallSide===1?-1:1:this.fallSide,this.untilFall=nt(4.6,2.1,t.level)+(s>1?1.5:0),Math.min(s,r.length)}tip(e){e.falling=0,e.height=Ci}blocks(e,t){if(e.falling<0)return!1;const i=bm-e.height;return t*e.side>i-.95}struck(e){for(const t of this.candles){const i=t.at-e.distance;if(!(t.falling<dr*.8||t.hit||i>1.5+Rm*.5||i<-.6)&&e.hop<.42&&this.blocks(t,e.x))return t.hit=!0,t}return null}cleared(e){let t=!1;for(const i of this.candles)i.behind||i.at-e.distance>-.6||(i.behind=!0,i.falling>=dr*.8&&!i.hit&&this.blocks(i,e.x)&&(t=!0));return t}danger(e){let t=1/0;for(const i of this.candles){const r=(i.at-1.8-e.distance)/Math.max(1,e.speed);r>0&&r<t&&this.blocks(i,e.x)&&(t=r)}return t}grab(e){const t=e.x+e.leanX*1.3,i=nh-.05+e.hop-e.lean*.3;for(const r of this.moons)if(!(!r.hung||Math.abs(r.at-e.distance)>.8)&&!(Math.abs(r.x-t)>.6+.45*r.size||Math.abs(r.y-i)>.85))return r.hung=!1,r;return null}}const uv={green:new Fe(.42,1,.4),red:new Fe(1,.3,.2)};function GR(){const n=Rm,e=[new ln(n,n*1.06,Ci,20).translate(0,Ci/2,0)];e.push(new Di(n*.86,.15,8,20).rotateX(Math.PI/2).translate(0,Ci,0));for(let s=0;s<9;s+=1){const o=s*.7+Math.sin(s*9.1)*.2,a=.5+1.7*Math.abs(Math.sin(s*3.7));e.push(new hn(.13,a,4,8).translate(Math.cos(o)*n,Ci-a/2-.05,Math.sin(o)*n))}const t=pl(e),i=t.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1){const o=.5+.9*Math.pow(Math.max(0,i.getY(s)/Ci),3);r[s*3]=o,r[s*3+1]=o,r[s*3+2]=o}return t.setAttribute("color",new pi(r,3)),t}class VR{constructor(e,t,i,r){this.sticks=[],this.lights=[],this.clock=0,this.spot=new z,this.green=it({color:2076235,rough:.35,bump:i,bumpScale:.8,glow:809504,glowBy:.8}),this.red=it({color:14689850,rough:.35,bump:i,bumpScale:.8,glow:7998742,glowBy:.8}),this.green.vertexColors=!0,this.red.vertexColors=!0;const s=it({color:16761165,rough:.3,metal:.85,bump:i,bumpScale:.4}),o=it({color:2101264,bump:i}),a=new No;a.color.setRGB(4.2,2.3,.6);const l=GR(),u=pl([new ln(1.15,.85,.22,24).translate(0,.11,0),new Di(1.12,.08,8,24).rotateX(Math.PI/2).translate(0,.22,0)]),f=new Em([0,.16,.25,.27,.2,.1,0].map((c,h)=>new ce(c,h*.19)),14);for(let c=0;c<t;c+=1){const h=new Xn;e.add(h),$e(h,u,s);const p=In(h,0,.1,0),g=$e(p,l,this.green),S=In(p,0,Ci,0);$e(S,new ln(.05,.06,.4,6),o,0,.12,0);const v=$e(S,f,a,0,.2,0);v.castShadow=!1,v.receiveShadow=!1;const d=new hl({map:r,blending:pc,depthWrite:!1,transparent:!0,opacity:.34}),m=new Wc(d);m.position.y=.7,m.scale.setScalar(4.2),S.add(m),this.sticks.push({base:h,lean:p,wax:g,tip:S,flame:v,halo:m,haloLook:d,seed:c*2.3})}for(let c=0;c<4;c+=1){const h=new Dy(16777215,0,26,1.7);e.add(h),this.lights.push(h)}}draw(e,t,i,r,s,o,a,l){this.clock+=i;for(const u of this.lights)u.intensity=0;e.forEach((u,f)=>{const c=this.sticks[f],h=t-u.at;c.base.position.set(u.side*bm,h>.8?-s*9:0,h),c.base.visible=h>-l,c.wax.material=u.colour==="green"?this.green:this.red;const p=u.falling<0&&!r?a:0,g=Math.sin(this.clock*13+(u.side>0?0:Math.PI)),S=u.falling>dr&&!r?Math.exp(-(u.falling-dr)*7)*.3:0,v=u.height/Ci*(1+g*.055*p+S*.25),d=1-g*.05*p;c.wax.scale.set(d*(1-S),v,d*(1+S)),c.tip.position.y=Ci*v;const m=zR(u),y=u.falling>=0&&u.falling<dr*.5?Math.sin(this.clock*40)*(r?.012:.035):0;c.lean.rotation.z=u.side*m+y+Math.sin(this.clock*6.5+(u.side>0?0:1.4))*.035*p,c.lean.position.y=.1+Math.sin(m)*(Rm-.05);const x=r?1:1+Math.sin(this.clock*13+c.seed)*.07+Math.sin(this.clock*23+c.seed*3)*.05;if(c.flame.rotation.z=-u.side*m,c.flame.scale.set(2-x+o*.5,x*1.25+o*.7,2-x+o*.5),c.halo.scale.setScalar(4.2+o*2.4),c.haloLook.color.copy(uv[u.colour]).lerp(WR,.45),h<-30||h>7)return;const w=this.lights[(u.side>0?2:0)+Math.floor(f/2)%2],E=Jt((h+2*Gu-5)/5)*Jt((5-h)/5);E<=0||(c.base.updateMatrixWorld(),c.tip.getWorldPosition(this.spot),w.position.set(this.spot.x*.82,Math.max(1.4,this.spot.y+.4),h),w.color.copy(uv[u.colour]),w.intensity=46*E*x*(1+o*.45))})}}const WR=new Fe(1,.72,.35),Vu=[{at:qy,robe:10185727,hair:5909268,skin:13206613,wide:.86,tall:1.2,tag:0},{at:fs,robe:3130546,hair:15909194,skin:16762010,wide:1.2,tall:.84},{at:fs+.14,robe:16752957,hair:2889254,skin:9262388,wide:.75,tall:.62},{at:fs+.28,robe:16117990,hair:14172975,skin:16766904,wide:.82,tall:1.42,tag:1},{at:fs+.42,robe:16768858,hair:15262450,skin:14721136,wide:1.32,tall:1},{at:fs+.56,robe:8836170,hair:3811946,skin:13206613,wide:.72,tall:.72},{at:$y,robe:2076235,hair:2076235,skin:2076235,wide:.95,tall:1.1,wax:!0,tag:2}],XR=1.05,YR=n=>n===Vu.length-1?0:(n%2?1:-1)*(1.15+Math.floor(n/2)*.6),cv=.5,fv=2.6;function $t(n,e,t,i,r,s=0,o=0,a=1,l=1,u=1){const f=n.index?n.toNonIndexed():n;f.applyMatrix4(new pt().compose(new z(t,i,r),new Oi().setFromEuler(new kn(s,0,o)),new z(a,l,u)));const c=f.attributes.position.count,h=new Float32Array(c*3);for(let p=0;p<c;p+=1)e.toArray(h,p*3);return f.setAttribute("color",new pi(h,3)),f}function qR(n){const e=new Fe(n.robe),t=new Fe(n.skin),i=new Fe(n.hair),r=new Fe(16777215),s=new Fe(2889254),o=[],a=(l,u)=>{for(const f of[-1,1])o.push($t(new yt(.16,10,8),r,f*.18,l+.12,u)),o.push($t(new yt(.065,6,6),s,f*.17,l+.1,u+.13)),o.push($t(new hn(.05,.22,3,6),s,f*.19,l+.33,u+.05,0,Math.PI/2-f*.5));o.push($t(new yt(.17,10,8),s,0,l-.25,u,0,0,1.15,.85,.6))};if(n.wax){o.push($t(new ln(.5,.54,2,18),e,0,.86,0)),o.push($t(new Di(.42,.12,6,18),e,0,1.86,0,Math.PI/2));for(let l=0;l<6;l+=1)o.push($t(new hn(.1,.3+l%3*.2,3,6),e,Math.cos(l*1.05)*.5,1.6-l%3*.1,Math.sin(l*1.05)*.5));o.push($t(new yt(.24,10,8),new Fe(5,2.6,.6),0,2.3,0,0,0,1,1.7,1)),a(1.2,.46)}else o.push($t(new yt(.62,16,12),e,0,.42,0,0,0,1,1.05,.9)),o.push($t(new ln(.48,.74,.55,16),e,0,.02,0)),o.push($t(new Di(.6,.06,6,18),r,0,.3,0,Math.PI/2)),o.push($t(new yt(.46,16,12),t,0,1.36,.04)),o.push($t(new yt(.49,14,8,0,Math.PI*2,0,1.3),i,0,1.4,-.03)),o.push($t(new yt(.2,10,8),i,0,1.94,0)),o.push($t(new yt(.11,8,6),new Fe(16734780),0,1.32,.5)),a(1.42,.38);for(const l of[-1,1])o.push($t(new hn(.15,.5,4,8),e,l*.38,.78,.42,1.35,l*.35)),o.push($t(new yt(.17,8,8),t,l*.18,.72,.8));return pl(o)}class $R{constructor(e,t,i){this.group=new Xn,this.landed=[],this.pulling=0,this.spots=Vu.map(()=>new z),this.standing=0,this.helpers=[],this.clock=0,this.flop=0,this.at=new pt,this.place=new z,this.turn=new Oi,this.angle=new kn,this.size=new z,this.base=new pt;const r=it({color:16777215,rough:.9,bump:e,bumpScale:.8});r.vertexColors=!0;const s=it({color:16758062,rough:.8,bump:e,bumpScale:2}),o=new ln(.07,.07,1,8);for(const u of Vu){const f=$e(this.group,qR(u),r);let c=null;u.tag!==void 0&&(c=new Wc(new hl({map:i[u.tag],transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1})),c.scale.set(3.6,.9,1),this.group.add(c)),this.helpers.push({look:u,body:f,tag:c,x:0,wait:0,down:!1,hold:new z,rope:$e(this.group,o,s)})}const a=pl([$t(new hn(.13,.36,3,8),new Fe(14721136),0,-.26,0),$t(new yt(.24,10,8),new Fe(8052946),0,-.56,.1,0,0,.9,.6,1.35)]),l=it({color:16777215,rough:.9,bump:t});l.vertexColors=!0,this.legs=new Io(a,l,Vu.length*2),this.legs.castShadow=!0,this.legs.frustumCulled=!1,In(this.group).add(this.legs),this.home()}home(){this.pulling=0,this.flop=0,this.landed.length=0,this.group.position.set(0,0,0);for(const e of this.helpers)e.down=!1,e.x=0}act(e,t,i,r,s){this.group.position.set(0,0,0),this.clock+=i*(.5+e.speed*.13),this.flop+=((t==="flop"?1:0)-this.flop)*Et(5,i);let o=r.group.position.x,l=r.hands;this.pulling=0,this.standing=0,this.helpers.forEach((u,f)=>{const{look:c,body:h,tag:p,rope:g}=u,S=e.time-c.at,v=S>0;h.visible=v,g.visible=v,p&&(p.visible=v&&S<fv);const d=f%2?1:-1,m=YR(f);if(!v){this.at.makeScale(0,0,0),this.legs.setMatrixAt(f*2,this.at),this.legs.setMatrixAt(f*2+1,this.at),u.x=o;return}u.x+=(o-u.x)*Et(8,i);const y=Math.min(1,S/cv),x=r.group.position.z-XR*(f+1),w=t==="gloat"?Math.abs(Math.sin(this.clock*9+f))*.6:0,E=this.clock*7+f*1.3,_=this.flop>.4?0:1,M=10*(1-y*y)+(y<1?0:Math.abs(Math.sin(E))*.18*_+s(x)+w);y>=1&&(this.pulling+=1,u.down||(u.down=!0,this.landed.push(new z(u.x+m,.2,x)))),this.spots[this.standing].set(u.x+m,M,x),this.standing+=1;const D=1+(y<1?.25:.35*Math.exp(-(S-cv)*9)*-1),b=e.windup;this.place.set(u.x+m,.72*c.tall+M,x+b*.6-e.jerk*1),this.angle.set(-.16+b*.32-e.jerk*.7-this.flop*1.3,-d*.12,-b*e.side*.4+Math.sin(E)*.07*_+d*this.flop*.5),this.size.set(c.wide,c.tall*D,c.wide),h.position.copy(this.place),h.rotation.copy(this.angle),h.scale.copy(this.size),p&&(p.position.set(u.x+m,M+c.tall*2.4+1.5,x),p.material.opacity=Math.min(1,(fv-S)*4)),this.base.compose(this.place,this.turn.setFromEuler(this.angle),this.size);for(const R of[0,1])this.angle.set(Math.sin(E+R*Math.PI)*1.05*_-this.flop*.4,0,0),this.at.compose(this.place.set((R?1:-1)*.26,0,0),this.turn.setFromEuler(this.angle),this.size.set(1,1,1)).premultiply(this.base),this.legs.setMatrixAt(f*2+R,this.at);u.hold.set(0,.72,.85).applyMatrix4(this.base),u.hold.y+=(.08-u.hold.y)*this.flop,Yy(g,l,u.hold),l=u.hold,o=u.x}),this.legs.instanceMatrix.needsUpdate=!0}}const cn=16,hv=6,ia=9.6,Kt=13,ih=4.4,fu=124;function KR(n,e){const t=e.floor;t.repeat.set(ia*2/ih,fu/ih);const i=new gn(new Fi(ia*2,fu),it({color:16777215,map:t,rough:.34,bump:t,bumpScale:.4}));i.rotation.x=-Math.PI/2,i.position.z=-fu/2+22,i.receiveShadow=!0,n.add(i);const r=e.paper;r.repeat.set(6,4);const s=it({color:16777215,map:r,rough:.9,bump:e.plaster}),o=it({color:15125414,rough:.6,bump:e.plaster}),a=it({color:16761165,rough:.3,metal:.85,bump:e.plaster,bumpScale:.4}),l=it({color:9314122,rough:.9,bump:e.threads,bumpScale:1.4}),u=it({color:2109546,rough:.25,glow:3100624,glowBy:.5,bump:e.plaster,bumpScale:.3}),f=it({color:4858704,rough:.95,bump:e.plaster}),c=it({color:16773312,glow:16766602,glowBy:1.7,rough:.4,bump:e.plaster,bumpScale:.1}),h=(x,w,E,_)=>{const M=x.index?x.toNonIndexed():x;return M.translate(w,E,_),M},p=(x,w,E,_,M,D)=>h(new Rs(x,w,E),_,M,D),g=(x,w,E,_,M,D,b=16)=>h(new ln(x,w,E,b),_,M,D),S=(x,w,E,_,M,D)=>{const b=new Mm;b.moveTo(-x/2,0),b.lineTo(x/2,0),b.lineTo(x/2,w-x/2),b.absarc(0,w-x/2,x/2,0,Math.PI,!1),b.lineTo(-x/2,0);const R=new Xc(b,{depth:E,bevelEnabled:!1,curveSegments:12});return R.translate(0,0,-E/2),R.rotateY(Math.PI/2),h(R,_,M,D)},v=new Map,d=(x,...w)=>{v.set(x,(v.get(x)??[]).concat(w))};for(const x of[-1,1]){const w=x*ia;d(s,p(.3,Kt,cn,w+x*.15,Kt/2,0)),d(o,p(.25,1.9,cn,w,.95,0),p(.55,.18,cn,w,1.95,0),p(.7,.4,cn,w,Kt-1.4,0)),d(a,p(.5,.12,cn,w,.35,0),p(.8,.14,cn,w,Kt-1.12,0)),d(o,g(.62,.7,Kt-2,w-x*.45,Kt/2,-cn/2,14),p(1.9,.7,1.9,w-x*.4,.35,-cn/2)),d(a,g(.95,.66,.8,w-x*.45,Kt-1.7,-cn/2,14),g(.8,.86,.3,w-x*.45,.85,-cn/2,14)),d(o,S(5.4,8.6,.3,w-x*.1,2.05,0)),d(u,S(4.6,8,.4,w-x*.15,2.2,0)),d(o,p(.5,8,.16,w-x*.2,6,0),p(.5,.16,4.6,w-x*.2,4.6,0),p(.5,.16,4.6,w-x*.2,7.2,0));for(const E of[-1,1])for(let _=0;_<4;_+=1)d(l,g(.2,.3,8.6,w-x*(.45+_%2*.12),6.4,E*(2.1+_*.42),9));d(l,p(.5,.9,7.2,w-x*.5,10.5,0)),d(a,g(.09,.09,7.8,0,0,0,8).rotateX(Math.PI/2).translate(w-x*.55,11,0))}d(f,p(ia*2+1,.3,cn,0,Kt+.15,0)),d(o,p(ia*2,.5,.7,0,Kt-.25,-cn/2),p(.6,.35,cn,-3.4,Kt-.15,0),p(.6,.35,cn,3.4,Kt-.15,0)),d(a,g(.05,.05,2.6,0,Kt-1.3,0,8),g(1.5,1.2,.18,0,Kt-2.6,0,20),g(.2,.5,.8,0,Kt-2.4,0,12));for(let x=0;x<8;x+=1){const w=x/8*Math.PI*2;d(c,h(new yt(.16,8,6),Math.cos(w)*1.35,Kt-2.35,Math.sin(w)*1.35))}const m=[];v.forEach((x,w)=>{const E=pl(x),_=new Io(E,w,hv);_.receiveShadow=!0,_.frustumCulled=!1,n.add(_),m.push(_)});const y=new pt;return(x,w)=>{i.position.z=-fu/2+22+w,t.offset.y=x/ih%1;const E=x%cn;for(let _=0;_<hv;_+=1){y.makeTranslation(0,0,cn-_*cn+E+w);for(const M of m)M.setMatrixAt(_,y)}for(const _ of m)_.instanceMatrix.needsUpdate=!0}}const dv=18;class ZR{constructor(e,t,i){this.clock=0,this.near=0,this.at=new pt,this.place=new z,this.turn=new Oi,this.angle=new kn,this.size=new z;const r=new Fi(1.6,2.5,3,14);r.rotateX(-Math.PI/2);const s=r.attributes.position;for(let o=0;o<s.count;o+=1)s.setY(o,.08+1.05*Math.cos(s.getZ(o)*Math.PI/2.5));r.computeVertexNormals(),this.mesh=new Io(r,it({color:16777215,map:t,bump:i,bumpScale:2,rough:1,double:!0}),dv),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}clear(){this.near=0,this.mesh.visible=!1}draw(e,t){if(t){this.mesh.visible=!0,this.clock+=e,this.near+=(1-this.near)*Et(1.5,e);for(let i=0;i<dv;i+=1){const r=i%2?1:-1,s=Math.floor(i/2),o=this.clock*15+i*1.7,a=Math.max(0,Math.sin(o)),l=Math.sin(o+1),u=-1.5-s*3.8+Math.sin(this.clock*1.6+i*2.1)*1.8;this.place.set(r*(7.3+Math.sin(this.clock*3+i)*.35),a*1.1,u+(1-this.near)*46),this.angle.set(Math.cos(o)*.35,Math.sin(this.clock*4+i)*.16,0),this.size.set(1,.75-l*.45,1.05+l*.2),this.mesh.setMatrixAt(i,this.at.compose(this.place,this.turn.setFromEuler(this.angle),this.size))}this.mesh.instanceMatrix.needsUpdate=!0}}}function JR(){const n=new Mm,e=.98;n.absarc(0,0,.62,e,Math.PI*2-e,!1);const t=Math.cos(e)*.62,i=Math.sin(e)*.62;n.quadraticCurveTo(-.24,0,t,i);const r=new Xc(n,{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:20});r.translate(0,0,-.035);const s=r.attributes.position,o=r.attributes.uv;for(let a=0;a<s.count;a+=1)o.setXY(a,s.getX(a)/1.3+.5,s.getY(a)/1.3+.5);return r}function pv(n,e,t){const i=it({color:16777215,map:n,rough:t?.4:.9,bump:e,bumpScale:.5,glow:16777215,glowBy:.42});return i.emissiveMap=n,i}class QR{constructor(e,t,i,r,s){this.paper=i,this.gilt=r,this.hung=[],this.clock=0;const o=it({color:16773584,bump:s,glow:9075296,glowBy:.5}),a=new ln(.018,.018,1,5).translate(0,-.5,0);for(let l=0;l<Ky;l+=1){const u=In(e,0,Kt,0),f=$e(u,a,o);f.castShadow=!1,this.hung.push({swing:u,thread:f,moon:$e(u,t,i)})}}draw(e,t,i,r,s,o,a){this.clock+=i;const l=a>0&&s<1.5?1:0;e.forEach((u,f)=>{const{swing:c,moon:h,thread:p}=this.hung[f],g=t-u.at;c.visible=g>-a,h.visible=u.hung;const S=(u.gold?1.12:1)*u.size,v=Kt-u.y-s-.58*S;p.scale.y=u.hung?v:Math.max(.4,p.scale.y-i*16),c.position.set(u.x,Kt+(g>-1.5?r*8:0)+Jt((g-.9)/3.2)*9*l,g),c.rotation.z=Math.sin(this.clock*1.4+f*1.9)*.026,h.position.y=-(Kt-u.y-s),h.rotation.y=Math.sin(this.clock*1.9+f)*.6,h.rotation.z=Math.sin(this.clock*3.1+f*1.3)*.16*o,h.scale.set(S*(1+Math.sin(this.clock*13)*.05*o),S*(1-Math.sin(this.clock*13)*.07*o),S)})}}const rh="Rubik, ui-sans-serif, system-ui, sans-serif",ra="#fff4d6",mv="#ffc53d",gv="#ff5138",hu="#2a1030";class jR{constructor(e){this.kit=e,this.text="",this.colour=ra,this.age=9,this.lasts=1.1,this.big=!1,this.tilt=1,this.clock=0,this.drawn=!1}shout(e,t="cream"){this.big&&this.age<this.lasts-.35||this.set(e,t,!1,1.1)}caption(e,t="cream",i=1.7){this.big&&this.lasts>1&&this.age<.9||this.set(e,t,!0,i)}set(e,t,i,r){this.text=e,this.colour=t==="gold"?mv:t==="hot"?gv:ra,this.big=i,this.lasts=r,this.age=0,this.tilt=-this.tilt}clear(){var t;this.age=9;const e=this.kit.hud.canvas;this.drawn&&((t=e.getContext("2d"))==null||t.clearRect(0,0,e.width,e.height)),this.drawn=!1}draw(e,t){const i=this.kit.hud.canvas,r=i.getContext("2d");if(!r)return;this.age+=e,this.clock+=e,r.clearRect(0,0,i.width,i.height),this.drawn=!0;const s=this.kit.hud.layout(),o=s.shape==="wide"?20:12,a=s.free.left+o,l=s.free.right-o,u=s.free.top+o,f=s.free.bottom-o,c=l-a,h=f-u;if(c<80||h<60)return;const p=Math.min(1.25,c/420,h/330),g=Math.min(150*p,h*.34),S=Math.max(38,62*p);if(r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",this.age<this.lasts&&this.words(r,(a+l)/2,u,c,g,this.big?104*p:68*p),!t)return;const v=u+g+6,d=f-S-10,m=t.y>0&&t.x===0,y=Math.min((m?62:92)*p,(d-v)*.42);if(t.urgency>0&&y>14){const w=(this.kit.reducedMotion?0:Math.sin(this.clock*18)*.5+.5)*y*.16,E=t.urgency>.6;if(r.save(),m)r.translate((a+l)/2,v+y*.75-w);else{const _=Math.min(c/2-y*.9,y*3.1)+w*.6;r.translate((a+l)/2+t.x*_,(v+d)/2)}if(r.save(),r.rotate(t.x<0?Math.PI:t.x>0?0:-Math.PI/2),this.arrow(r,y,E?gv:mv),r.restore(),t.teach){const _=t.device==="keyboard"?t.x<0?"A":t.x>0?"D":"W":"";t.x!==0?r.translate(0,y*1.05):r.translate(y*1.25,0),_?this.keycap(r,_,y*.62,y*.62):this.stick(r,y*.36,t.x,t.y)}r.restore()}if(t.hop){const x=t.device==="keyboard"?"SPACE":t.device==="gamepad"?"A":"YEEHAW!";r.save(),r.translate((a+l)/2,f-S/2),this.keycap(r,x,S*(x.length>1?2.7:1),S*.8),r.restore()}}words(e,t,i,r,s,o){const a=v=>(e.font=`800 100px ${rh}`,e.measureText(v).width/100+.24);let l=[this.text],u=Math.min(o,s*.72,r*.94/a(this.text));const f=this.text.split(" ");for(let v=1;v<f.length;v+=1){const d=[f.slice(0,v).join(" "),f.slice(v).join(" ")],m=Math.min(o,s*.43,r*.94/Math.max(a(d[0]),a(d[1])));m>u*1.1&&(u=m,l=d)}const c=this.kit.reducedMotion,h=r*.98/(Math.max(...l.map(a))*u),p=c?1:1+.55*Math.max(0,1-this.age*8),g=c?0:this.tilt*Math.min(.045,s*.1/(r*.5))*(1+.6*Math.sin(this.age*22)*Math.exp(-this.age*5)),S=u*.98;e.save(),e.globalAlpha=rn((this.lasts-this.age)*5,0,1),e.translate(t,i+s/2),e.rotate(g),e.scale(Math.min(p,Math.max(1,h)),Math.min(p,Math.max(1,s/(l.length*S*1.3)))),e.font=`800 ${u}px ${rh}`,e.lineWidth=u*.22,e.strokeStyle=hu,e.fillStyle=this.colour,l.forEach((v,d)=>e.strokeText(v,0,(d-(l.length-1)/2)*S)),l.forEach((v,d)=>e.fillText(v,0,(d-(l.length-1)/2)*S)),e.restore()}arrow(e,t,i){e.beginPath(),e.moveTo(t*.68,0),e.lineTo(t*.05,-t*.6),e.lineTo(t*.05,-t*.27),e.lineTo(-t*.62,-t*.27),e.lineTo(-t*.62,t*.27),e.lineTo(t*.05,t*.27),e.lineTo(t*.05,t*.6),e.closePath(),e.lineWidth=t*.17,e.strokeStyle=hu,e.stroke(),e.fillStyle=i,e.fill()}keycap(e,t,i,r){const s=Math.min(12,r*.25);e.fillStyle=hu,e.beginPath(),e.roundRect(-i/2,-r/2+r*.12,i,r,s),e.fill(),e.fillStyle=ra,e.beginPath(),e.roundRect(-i/2,-r/2,i,r*.94,s),e.fill(),e.fillStyle=hu,e.font=`800 ${Math.min(r*.6,i/Math.max(1,t.length)*1.15)}px ${rh}`,e.fillText(t,0,r*.01)}stick(e,t,i,r){e.lineWidth=Math.max(3,t*.16),e.strokeStyle=ra,e.fillStyle="rgba(42, 16, 48, .6)",e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=ra,e.beginPath(),e.arc(i*t*.55,-r*t*.55,t*.45,0,Math.PI*2),e.fill()}}const os=512,sa=144;class eC{constructor(e,t){this.kit=t,this.pops=[],this.next=0;for(let i=0;i<8;i+=1){const r=t.canvas2d(os,sa),s=new _y(r);s.colorSpace=Hn;const o=new hl({map:s,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),a=new Wc(o);a.renderOrder=10,a.visible=!1,e.add(a),this.pops.push({pen:r.getContext("2d"),map:s,look:o,sprite:a,age:9,size:1})}}show(e,t,i,r){const s=this.pops[this.next];this.next=(this.next+1)%this.pops.length;const{pen:o}=s;if(o){o.clearRect(0,0,os,sa),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round",o.font="800 104px Rubik, system-ui, sans-serif",o.lineWidth=26,o.strokeStyle="#2a1030",o.strokeText(e,os/2,sa/2+4,os-34),o.fillStyle=t,o.fillText(e,os/2,sa/2+4,os-34),s.map.needsUpdate=!0;for(const a of this.pops)!a.sprite.visible||Math.abs(a.sprite.position.x-i.x)>3||(a.sprite.position.y+=r*.95,a.age=Math.max(a.age,.6));s.sprite.position.copy(i),s.sprite.visible=!0,s.age=0,s.size=r}}clear(){for(const e of this.pops)e.age=9,e.sprite.visible=!1}step(e){for(const t of this.pops){if(!t.sprite.visible)continue;if(t.age+=e,t.age>.8){t.sprite.visible=!1;continue}t.sprite.position.y+=e*1.5;const i=this.kit.reducedMotion?1:Jt(t.age*14)*(1+.5*Math.max(0,1-t.age*5)),r=t.size*Math.max(.01,i);t.sprite.scale.set(r*os/sa,r,1),t.look.opacity=Math.min(1,(.8-t.age)*4)}}}const tC=14,vv=4.2,_v=.5,nC=5.4,iC=14,rC=.16;class sC{constructor(){this.leanX=0,this.leanY=0,this.spinX=0,this.spinY=0,this.x=0,this.slide=0,this.distance=0,this.speed=0,this.hop=0,this.hopSpeed=0,this.hopRest=0,this.hopAsked=0,this.teetering=!1,this.thrown=0,this.skidRest=0,this.urging=!1,this.urgeRest=0,this.jerk=0,this.bump=0,this.phase=0,this.time=0,this.side=0,this.windup=0,this.windupFor=.8,this.windingUp=!1,this.untilWindup=1.5,this.quick=!1,this.pulls=0,this.off=!1,this.events=[]}reset(){this.leanX=(Math.random()<.5?-1:1)*.08,this.leanY=0,this.spinX=0,this.spinY=0,this.x=0,this.slide=0,this.speed=7,this.hop=0,this.hopSpeed=0,this.hopRest=0,this.hopAsked=0,this.teetering=!1,this.thrown=0,this.skidRest=0,this.urging=!1,this.urgeRest=0,this.jerk=0,this.bump=0,this.time=0,this.side=0,this.windup=0,this.windingUp=!1,this.untilWindup=1.5,this.quick=!1,this.pulls=0,this.off=!1,this.events.length=0}get lean(){return Math.hypot(this.leanX,this.leanY)}get nerve(){return nt(.6,1,Jt(this.time/6))}get level(){return rn(this.time/Wi,0,1)}step(e,t,i,r){this.time+=e;const s=this.level;this.skidRest-=e,this.urgeRest-=e;const o=Math.abs(t)>.45?Math.sign(t):0;o!==0&&o!==this.thrown&&this.skidRest<=0&&(this.thrown=o,this.skidRest=.3,this.events.push("skid")),o===0&&(this.thrown=0);const a=i>.6;a&&!this.urging&&this.urgeRest<=0&&(this.urgeRest=2.4,this.events.push("giddy")),this.urging=a;const l=tC*(this.hop>.05?.45:1),u=l*Math.min(1,Math.abs(t)+Math.abs(i)*.12),f=l*Math.min(1,Math.abs(i)+Math.abs(t)*.35),c=nt(1.9,4.8,s)*this.nerve;this.spinX+=(c*this.leanX+u*(t*_v-this.leanX)-vv*this.spinX)*e,this.spinY+=(c*.7*this.leanY+f*(i*_v*.7-this.leanY)-vv*this.spinY)*e,this.leanX+=this.spinX*e,this.leanY+=this.spinY*e;const h=Math.floor(this.phase/(Math.PI*2));if(this.phase+=e*Math.PI*2*nt(1.5,2.5,s),Math.floor(this.phase/(Math.PI*2))!==h&&this.hop<=0){const p=nt(.28,1.1,s);this.spinX+=(Math.random()<.5?-1:1)*p*nt(.5,1,Math.random()),this.spinY+=(Math.random()-.5)*p,this.events.push("buck")}if(this.pull(e,s),this.hopRest-=e,this.hopAsked=r?rC:this.hopAsked-e,this.hopAsked>0&&this.hop<=0&&this.hopRest<=0&&(this.hopAsked=0,this.hopSpeed=nC,this.hop=.001,this.events.push("hop")),this.hop>0&&(this.hopSpeed-=iC*e,this.hop+=this.hopSpeed*e,this.hop<=0&&(this.hop=0,this.hopRest=.22,this.spinX+=(Math.random()-.5)*1.1,this.events.push("land"))),this.speed+=(nt(9.5,13.5,s)+sp(this.time)*3+this.leanY*3-this.speed)*Et(2,e),this.distance+=this.speed*e,this.slide+=(this.leanX*8.5-this.slide)*Et(6,e),this.x+=this.slide*e,Math.abs(this.x)>sv){const p=Math.sign(this.x);this.x=p*sv,this.slide*p>2.2&&(this.spinX+=p*.9,this.events.push("edge")),this.slide=0}this.jerk*=1-Et(5,e),this.bump*=1-Et(6,e),this.lean>=1?this.off=!0:this.lean>.8?(this.teetering||this.events.push("teeter"),this.teetering=!0):this.teetering&&this.lean<.45&&(this.teetering=!1,this.events.push("save"))}crash(){const e=Math.abs(this.leanX)>.1?Math.sign(this.leanX):Math.random()<.5?-1:1;this.spinX+=e*nt(1.9,2.7,this.level),this.spinY+=1.6,this.bump=1,this.events.push("crash")}pull(e,t){if(!this.windingUp){if(this.windup=Math.max(0,this.windup-e*5),this.untilWindup-=e,this.untilWindup>0)return;this.windingUp=!0,this.windupFor=this.quick?.42:nt(.85,.55,t),this.windup=0;const r=Math.random();this.quick?this.side=this.side===0?r<.5?-1:1:-this.side:this.side=this.pulls>1&&r<.24?0:r<.62?-1:1,this.events.push("windup");return}if(this.windup=Math.min(1,this.windup+e/this.windupFor),this.windup<1)return;if(this.windingUp=!1,this.pulls+=1,this.jerk=1,this.quick=!this.quick&&t>.5&&Math.random()<.5,this.untilWindup=this.quick?.12:nt(1.5,.6,t)*nt(.8,1.2,Math.random()),this.hop>.2){this.events.push("dodge");return}const i=nt(1.5,4.7,t)*(this.quick?.9:1)*this.nerve;this.side===0?this.spinY-=i:(this.spinX-=this.side*i,this.spinY-=i*.15,this.slide+=this.side*3),this.events.push("pull")}}const xv=26,oC=2.1;function aC(n){const e=new Xn,t=it({color:15771768,rough:.6,bump:n.hide,bumpScale:.3}),i=it({color:16777215,map:n.shirt,bump:n.threads,rough:.85}),r=it({color:4161476,rough:.9,bump:n.threads}),s=it({color:8010524,rough:.5,bump:n.hide}),o=it({color:15914656,rough:.9,bump:n.threads,bumpScale:.6}),a=it({color:3807768,rough:.8,bump:n.hide}),l=it({color:16777215,rough:.35,bump:n.hide,bumpScale:.1});$e(e,new yt(.36,16,12),r,0,.14,0).scale.set(1.1,.8,1);const u=[-1,1].map(R=>{const L=In(e,R*.26,.14,-.02);L.rotation.z=R*1.12,$e(L,new hn(.16,.5,5,12),r,0,-.34,0);const I=In(L,0,-.66,0);return I.rotation.z=-R*.85,$e(I,new hn(.15,.3,5,12),s,0,-.18,0),$e(I,new hn(.13,.26,5,10),s,0,-.42,-.14,Math.PI/2),L}),f=In(e,0,.2,0);$e(f,new hn(.33,.42,6,16),i,0,.42,0),$e(f,new Di(.33,.06,8,20),s,0,.12,0,Math.PI/2);const c=R=>{const L=In(f,R*.36,.72,0);$e(L,new hn(.115,.4,5,12),i,0,-.24,0);const I=In(L,0,-.52,0);return I.rotation.x=.35,$e(I,new hn(.1,.26,5,12),t,0,-.17,0),$e(I,new yt(.15,12,10),t,0,-.42,0),L},h=c(-1),p=c(1),g=In(f,0,.92,0);$e(g,new yt(.33,18,14),t,0,.24,0).scale.set(1,1.08,.96),$e(g,new yt(.085,10,8),t,0,.22,-.34),$e(g,new hn(.06,.26,4,10),a,0,.1,-.32,0,0,Math.PI/2);for(const R of[-1,1])$e(g,new yt(.1,12,10),l,R*.13,.34,-.26),$e(g,new yt(.045,8,8),a,R*.12,.34,-.35),$e(g,new yt(.09,8,8),t,R*.33,.22,0);const S=In(g,0,.48,0),v=$e(S,new ln(.62,.58,.06,24),o);v.scale.z=.8,$e(S,new ln(.25,.34,.36,18),o,0,.2,0),$e(S,new ln(.345,.35,.08,18),s,0,.07,0);const d=[];for(let R=0;R<xv;R+=1){const L=$e(S,n.moon,n.paper,0,.6+R*.3,0);L.scale.setScalar(.42+R*.006),L.visible=!1,d.push(L)}let m=0,y=.27,x=0,w=0,E=0,_=0,M=0,D=!1;const b=()=>{y+=(Math.min(.27,oC/Math.max(1,m))-y)*.15,d.forEach((R,L)=>{const I=L*y/.27,C=(I+1)*(I+2)*.011;R.position.set(-x*C*2.4,.56+L*y+(L===m-1?_*.5:0),w*C*1.6),R.rotation.set(0,Math.sin(E*2+L)*.35,x*.16*Math.min(I,9)+(L%2?.3:-.3))})};return{group:e,sit(){m=0;for(const R of d)R.visible=!1;e.rotation.set(0,0,0),e.scale.setScalar(1),f.rotation.set(0,0,0),g.rotation.set(0,0,0)},wear(R){m<xv&&(d[m].visible=!0,d[m].material=R?n.gilt:n.paper,m+=1),_=1},ride(R,L,I){E+=L,_*=1-Et(9,L);const C=Math.sin(R.phase+.9),U=Math.min(1,R.hop*1.6);D&&R.hop<=0&&(M=1),D=R.hop>0,M*=1-Et(8,L);const X=1+U*.2-M*.34+_*.1+R.jerk*.08;e.scale.set(1+M*.24-U*.07,X,1+M*.24-U*.07),e.rotation.set(-R.leanY*.75-R.jerk*.12,0,-R.leanX*.8),f.rotation.set(-R.leanY*.4+C*.1-.12,0,-R.leanX*.42),g.rotation.set(C*-.14,-R.leanX*.3,R.leanX*.55),S.position.y=.48+Math.max(0,C)*.07+U*.5;const k=Math.min(1,R.lean*1.3);h.rotation.set(.95+C*.12,0,-.18-I*.6),h.rotation.x+=I*1.6,p.rotation.set(2.75+Math.sin(E*(7+k*9))*(.12+k*.3),0,.25+R.leanX*.7+_*.3+Math.sin(E*5)*.12),u.forEach((G,H)=>{const W=H?1:-1;G.rotation.z=W*(1.12+U*.35+C*.07)-R.leanX*.35}),x+=(R.leanX*1.2-x)*Et(4,L),w+=(R.leanY+R.jerk*.5-w)*Et(4,L),b()},tumble(R,L){e.scale.setScalar(1),E+=R;const I=.4+.6*L;h.rotation.set(2.6+Math.sin(E*21)*.7*L,0,-.7*I),p.rotation.set(2.6+Math.cos(E*19)*.7*L,0,.7*I),u.forEach((C,U)=>{C.rotation.z=(U?1:-1)*(.35+.8*L)+Math.sin(E*17+U*2)*.4*L}),f.rotation.set(0,0,0),x=Math.sin(E*9)*L,b()}}}const sh=2.8,Rr=4.4,lC=12,uC=26,oa=15,du=.12;function cC(n,e){const t=new Xn,i=e.clone();i.repeat.set(7,11);const r=new Fi(sh,Rr,lC,uC);r.rotateX(-Math.PI/2);const s=r.attributes.position;s.setUsage(oE);const o=new Float32Array(s.array),a=$e(t,r,it({color:16777215,map:n,bump:i,bumpScale:1.5,rough:.95,double:!0}));a.frustumCulled=!1;const l=new Io(new Mc(.06,.4,6),it({color:16767370,rough:.9,bump:e}),oa*2);l.castShadow=!0,l.frustumCulled=!1,t.add(l);const u=it({color:16758062,rough:.7,bump:e}),f=[-1,1].map(()=>{const D=new Xn;return $e(D,new Mc(.17,.75,9),u,0,.36,0),$e(D,new yt(.19,10,8),u),t.add(D),D}),c=$e(t,new Di(.2,.05,8,18),it({color:16765527,metal:.9,rough:.25}));let h=1,p=0,g=0,S=0,v=0,d=0;const m=(D,b)=>{const R=.17+.2*h*(1+d*1.3)*(1+Math.sin(b*4.6-p)),L=.38*h*(1+d*.6)*Math.exp(-Math.pow((b-du)*3.4,2)),I=Jt((-b-.5)/.5)*h*(1+d*.12)*(.85+.35*Math.sin(p+.6)+S*.5)*(1+.25*D*D),C=-D*g*.34*(.4+.6*h);return Math.max(.04,R*(.25+.75*h)+L+I+C+v*.7)},y=new pt,x=new z,w=new Oi,E=new kn,_=new z(1,1,1),M={group:t,seat:1,seatZ:du*Rr/2,ring:new z,shape(D,b,R,L){d=R;const I=nt(1,1.2,d),C=nt(1,1.45,d);h+=(b-h)*Math.min(1,L*5),p=D.phase,g=D.leanX,S=D.jerk,v=D.bump;for(let U=0;U<s.count;U+=1){const X=o[U*3],k=o[U*3+2],G=X/(sh/2),H=k/(Rr/2),W=Jt((-H-.5)/.5)*h;s.setXYZ(U,X*I*(1-.08*W),m(G,H),k*C+W*.5)}s.needsUpdate=!0,r.computeVertexNormals();for(let U=0;U<oa*2;U+=1){const X=U<oa,k=U%oa/(oa-1)*1.94-.97,G=X?-1:1,H=Math.sin(p*1.7+U)*.35*h;x.set(k*I*sh/2*(X?.92:1),m(k,G)+(X?.12*h:0),X?-C*Rr/2+h*.45:C*Rr/2+.17),E.set(X?-Math.PI/2+h*1.1+H:Math.PI/2-H*.6,0,0),l.setMatrixAt(U,y.compose(x,w.setFromEuler(E),_))}l.instanceMatrix.needsUpdate=!0,f.forEach((U,X)=>{const k=X?1:-1;U.position.set(k*1.22*I,m(k,-.94),-C*Rr/2+.5*h),U.rotation.set(-.25,0,-k*(.55+.15*Math.sin(p))),U.scale.setScalar((.35+.65*h)*(1+d*1.3))}),c.position.set(0,m(0,-1)-.1,-C*Rr/2+.38*h-.1),t.position.set(D.x,D.hop,-D.jerk*.5),t.rotation.set(D.hop>0?.12:0,-D.slide*.045,0),t.updateMatrixWorld(),M.ring.copy(c.position).applyMatrix4(t.matrixWorld),M.seat=m(0,du),M.seatZ=du*C*Rr/2}};return M}const oh=260;class fC{constructor(e,t,i){this.kit=t,this.pool=[],this.next=0,this.at=new pt,this.place=new z,this.turn=new Oi,this.angle=new kn,this.size=new z,this.tint=new Fe;const r=new Ec({side:Ri,roughness:.8,bumpMap:i});this.mesh=new Io(new Fi(1,1),r,oh),this.mesh.frustumCulled=!1;for(let s=0;s<oh;s+=1)this.pool.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,size:0,spin:0,light:!1}),this.mesh.setColorAt(s,this.tint.set(16777215));e.add(this.mesh)}burst(e,t,i,r,s,o){const a=this.kit.quality==="low"?Math.ceil(i/3):i;for(let l=0;l<a;l+=1){const u=this.pool[this.next],f=Math.random()*Math.PI*2,c=r*(.3+Math.random()*.7);u.x=e.x,u.y=e.y,u.z=e.z,u.vx=Math.cos(f)*c,u.vz=Math.sin(f)*c,u.vy=r*(.4+Math.random()*.8),u.life=(o?1.5:.7)*(.6+Math.random()*.6),u.size=s*(.6+Math.random()*.8),u.spin=Math.random()*6,u.light=o,this.mesh.setColorAt(this.next,this.tint.set(t[l%t.length])),this.next=(this.next+1)%oh}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}step(e,t){this.pool.forEach((i,r)=>{if(i.life>0){i.life-=e;const o=Math.exp(-e*(i.light?3.2:1));i.vy=i.vy*o-(i.light?4:11)*e,i.vx*=o,i.vz*=o,i.x+=i.vx*e,i.y=Math.max(.05,i.y+i.vy*e),i.z+=(i.vz+t*.6)*e,i.spin+=e*9}const s=i.life>0?i.size*Math.min(1,i.life*4):0;this.angle.set(i.spin,i.spin*.7+r,0),this.mesh.setMatrixAt(r,this.at.compose(this.place.set(i.x,i.y,i.z),this.turn.setFromEuler(this.angle),this.size.setScalar(s)))}),this.mesh.instanceMatrix.needsUpdate=!0}}const ah=10;class hC{constructor(e){this.uniforms={uTop:{value:.1},uLow:{value:.1},uDeep:{value:0}};const t=new Yn({uniforms:this.uniforms,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying float vHigh; void main() { vHigh = position.y * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float uTop; uniform float uLow; uniform float uDeep; varying float vHigh;
        void main() {
          float top = smoothstep(1.0 - uTop, 1.0 - uTop * 0.35, vHigh);
          float low = 1.0 - smoothstep(uLow * 0.45, uLow, vHigh);
          gl_FragColor = vec4(0.03, 0.008, 0.04, max(top * 0.62, low * 0.74) * uDeep);
        }`}),i=new gn(new Fi(2,2),t);i.frustumCulled=!1,i.renderOrder=9,e.add(i)}draw(e,t){const{height:i}=e;let r=0,s=0;for(const o of[e.objective,e.counters,e.meters])o&&(o.top+o.bottom<i?r=Math.max(r,o.bottom+26):s=Math.max(s,i-o.top+30));this.uniforms.uTop.value=Math.max(.001,r/i),this.uniforms.uLow.value=Math.max(.001,s/i),this.uniforms.uDeep.value=t}}class dC{constructor(e,t){this.next=0,this.at=new pt;const i=new Fi(1,1).rotateX(-Math.PI/2),r=new No({color:1180687,map:t,transparent:!0,opacity:.85,depthWrite:!1});this.mesh=new Io(i,r,ah),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}begin(e){this.mesh.visible=e;for(let t=0;t<ah;t+=1)this.mesh.setMatrixAt(t,this.at.makeScale(0,0,0));return this.next=0,this.mesh.instanceMatrix.needsUpdate=!0,e}under(e,t,i,r,s){if(this.next>=ah)return;const o=1/(1+Math.max(0,s)*.35);this.mesh.setMatrixAt(this.next,this.at.makeScale(i*o,1,r*o).setPosition(e,.025+this.next*.002,t)),this.next+=1}}const lh=38,uh=3,ch=9.4,pC=8.7;function mC(n,e,t){const i=it({color:16777215,map:e,bump:t,bumpScale:.6,rough:.9,glow:16777215,glowBy:.3});i.emissiveMap=e;const r=it({color:16758062,rough:.8,bump:t}),s=new Fi(ch,2.65,18,1),o=s.attributes.position;for(let u=0;u<o.count;u+=1){const f=o.getX(u)/(ch/2);o.setY(u,o.getY(u)-.55*(1-f*f)),o.setZ(u,.35*(1-f*f))}s.computeVertexNormals();const a=new ln(.05,.05,1,6),l=[];for(let u=0;u<uh;u+=1){const f=new Xn;for(const c of[0,1]){const h=$e(f,s,i,0,0,c?-.03:.03,0,c*Math.PI);c&&(h.scale.z=-1)}for(const c of[-1,1])$e(f,a,r,c*(ch/2+2.5),2.2,0,0,0,c*-1.02).scale.y=5.8;n.add(f),l.push(f)}return(u,f,c)=>{l.forEach((h,p)=>{const g=(u+p*lh)%(lh*uh)-lh*(uh-1)+16,S=Jt((g+30)/15)*(1-Jt((g-4)/6));h.position.set(0,pC+c*.35+S*3.6,g),h.rotation.x=Math.sin(f*2.1+p)*.07+c*.4-S*1.45})}}const yv=-6.2;function gC(n,e,t,i){const r=new Xn,s=it({color:16748484,rough:.95,bump:n,bumpScale:.8}),o=it({color:16773623,rough:1,bump:n}),a=it({color:16762010,rough:.6,bump:e,bumpScale:.3}),l=it({color:15262450,rough:.9,bump:n}),u=it({color:2889254,rough:.7,bump:e}),f=it({color:16777215,rough:.3,bump:e,bumpScale:.1}),c=it({color:8052946,rough:1,bump:n}),h=it({color:16734780,rough:.6,bump:e,bumpScale:.2}),p=[-1,1].map(C=>{const U=In(r,C*.26,.72,0);return $e(U,new hn(.13,.36,4,10),a,0,-.26,0),$e(U,new yt(.24,12,10),c,0,-.56,.1).scale.set(.9,.6,1.35),$e(U,new yt(.11,8,8),o,0,-.45,.32),U}),g=In(r,0,.72,0);$e(g,new yt(.66,20,16),s,0,.42,0).scale.set(1,1.05,.9),$e(g,new ln(.5,.78,.55,20),s,0,.02,0),$e(g,new Di(.75,.09,8,24),o,0,-.24,0,Math.PI/2),$e(g,new Di(.62,.05,8,24),o,0,.3,0,Math.PI/2),$e(g,new Rs(.86,.33,.04),it({color:16777215,map:t,rough:.5}),0,.62,.6,-.22);const S=In(g,0,1.18,.04);$e(S,new yt(.46,20,16),a,0,.22,0).scale.set(1.08,.98,.95),$e(S,new yt(.48,18,12,0,Math.PI*2,0,1.35),l,0,.26,-.05);const v=new ln(.13,.13,.32,12);for(const[C,U,X]of[[0,.76,0],[-.32,.64,0],[.32,.64,0],[-.44,.38,-.1],[.44,.38,-.1]])$e(S,v,c,C,U,X,0,0,Math.PI/2);$e(S,new yt(.13,12,10),h,0,.18,.47);const d=$e(S,new yt(.17,14,10),u,0,-.06,.38),m=[-1,1].map(C=>$e(S,new yt(.15,14,12),f,C*.18,.34,.36));for(const C of m)$e(C,new yt(.06,8,8),u,0,-.02,.12);const y=[-1,1].map(C=>$e(S,new hn(.055,.24,4,8),u,C*.19,.55,.42,0,0,Math.PI/2-C*.45)),x=new Wc(new hl({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}));x.scale.set(2.2,.55,1),x.position.y=1.18+1.35,g.add(x);const w=[-1,1].map(C=>{const U=In(g,C*.52,.74,.15);return $e(U,new hn(.17,.4,5,12),s,0,-.26,0),$e(U,new Di(.17,.06,8,14),o,0,-.52,0,Math.PI/2),$e(U,new yt(.17,12,10),a,0,-.64,0),U}),E=n.clone();E.repeat.set(1,14);const _=new gn(new ln(.07,.07,1,8),it({color:16758062,rough:.8,bump:E,bumpScale:2}));_.castShadow=!0;let M=0,D=0,b=0,R=0;const L=new z,I=new z;return{group:r,braid:_,hands:L,home(){b=0,R=0,D=0,r.position.set(0,0,yv)},act(C,U,X,k,G){M+=X*(.5+C.speed*.13);const H=U==="haul"?1:U==="gloat"?.6:0;D+=(C.windup-D)*Et(16,X),b+=((U==="flop"?1:0)-b)*Et(5,X),R+=((U==="gloat"?1:0)-R)*Et(1.2,X);const W=D*C.side,J=Math.sin(M*1.7)*1.1*(1-D)*H,pe=C.x*.75+C.side*(D*2.5+C.jerk*2.4)+J;r.position.x+=(pe-r.position.x)*Et(9,X),r.position.z=yv-Hu(C.time)*1.9+D*.7-C.jerk*1.5-R*3.5;const be=M*7;r.position.y=Math.abs(Math.sin(be))*.16*H+k+b*.12+(U==="gloat"?Math.abs(Math.sin(M*9))*.4:0),r.rotation.set(-.12-C.jerk*.5+D*.22-b*1.35,0,-W*.42),g.scale.set(1+D*.18,1-D*.28+C.jerk*.3,1+D*.18),p.forEach((Ee,ue)=>{Ee.rotation.x=Math.sin(be+ue*Math.PI)*.95*H-b*.5});const Q=U==="gloat"?1:0;w.forEach((Ee,ue)=>{const ge=ue?1:-1;Ee.rotation.x=Q?-2.9+Math.sin(M*12+ue)*.3:-1.35+D*.45-C.jerk*.7-b*1.2,Ee.rotation.z=Q?ge*.35:-ge*(.42-b*1.6)});const me=Math.max(D*.8,C.jerk,Q,b*.7);d.scale.set(1+me*.5,.35+me*1.5,.7);for(const Ee of m)Ee.scale.setScalar(1+D*.75+C.jerk*.3);y.forEach((Ee,ue)=>{const ge=ue?1:-1;Ee.rotation.z=Math.PI/2-ge*(.3+D*.45-Q*.6-b*.8),Ee.position.y=.55-D*.06+Q*.1}),S.rotation.set(C.jerk*-.35+b*.3,0,Math.sin(M*5)*.05+W*.2),r.updateMatrixWorld(),L.set(0,1.12,.78).applyMatrix4(r.matrixWorld),I.set(G.x,.08,G.z-1.5),U==="flop"&&L.lerp(I,b),Yy(_,G,L)}}}const lt=n=>196*Math.pow(2,n/12),Sv=[0,4,7,12,9,7,4,7,0,4,7,14,12,9,7,4,5,9,12,17,14,12,9,5,2,6,9,14,11,9,7,99],vC=[-24,-17,-24,-17,-19,-12,-22,-15],fh=[0,0,2,3,5,7],_C=new Set(["pull","crash","fall","splat","win","join","crowd","grow","stampede","over","thud"]);function xC(n){const{ctx:e,out:t}=n.audio,i=e.createBuffer(1,e.sampleRate,e.sampleRate),r=i.getChannelData(0);for(let b=0;b<r.length;b+=1)r[b]=Math.random()*2-1;const s=e.createDynamicsCompressor();s.threshold.value=-16,s.ratio.value=5;const o=e.createGain();o.gain.value=1.7;const a=e.createDynamicsCompressor();a.threshold.value=-5,a.knee.value=2,a.ratio.value=20,a.attack.value=.002,a.release.value=.12,s.connect(o).connect(a).connect(t);const l=e.createGain();l.gain.value=1.9,l.connect(s);const u=e.createGain();u.gain.value=0,u.connect(s);const f=e.createBufferSource();f.buffer=i,f.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=300,c.Q.value=.8;const h=e.createGain();h.gain.value=0,f.connect(c).connect(h).connect(s),f.start();const p=e.createBufferSource();p.buffer=i,p.loop=!0,p.playbackRate.value=.5;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=210;const S=e.createGain();S.gain.value=.09,p.connect(g).connect(S).connect(s),p.start();const v=(b,R,L,I,C,U,X=0)=>{const k=Math.max(e.currentTime,X||e.currentTime),G=e.createOscillator();G.type=b,G.frequency.setValueAtTime(R,k),L!==R&&G.frequency.exponentialRampToValueAtTime(Math.max(20,L),k+I);const H=e.createGain();H.gain.setValueAtTime(1e-4,k),H.gain.exponentialRampToValueAtTime(C,k+.008),H.gain.exponentialRampToValueAtTime(1e-4,k+I),G.connect(H).connect(U),G.start(k),G.stop(k+I+.02)},d=(b,R,L,I,C,U=0,X=1)=>{const k=Math.max(e.currentTime,U||e.currentTime),G=e.createBufferSource();G.buffer=i;const H=e.createBiquadFilter();H.type="bandpass",H.Q.value=X,H.frequency.setValueAtTime(b,k),H.frequency.exponentialRampToValueAtTime(R,k+L);const W=e.createGain();W.gain.setValueAtTime(I,k),W.gain.exponentialRampToValueAtTime(1e-4,k+L),G.connect(H).connect(W).connect(C),G.start(k,Math.random()*.5),G.stop(k+L+.02)},m=(b,R,L,I,C,U=0,X=l)=>{const k=Math.max(e.currentTime,U||e.currentTime),G=e.createOscillator();G.type="sawtooth",G.frequency.setValueAtTime(b,k),G.frequency.exponentialRampToValueAtTime(R,k+L);const H=e.createGain();H.gain.setValueAtTime(1e-4,k),H.gain.exponentialRampToValueAtTime(I,k+.03),H.gain.setValueAtTime(I,k+L*.6),H.gain.exponentialRampToValueAtTime(1e-4,k+L);for(let W=0;W<2;W+=1){const J=e.createBiquadFilter();J.type="bandpass",J.Q.value=7,J.frequency.setValueAtTime(C[W],k),J.frequency.linearRampToValueAtTime(C[W+2],k+L),G.connect(J).connect(H)}H.connect(X),G.start(k),G.stop(k+L+.02)};let y=0,x=0,w=0,E=0,_=0,M=0;const D=(b,R,L)=>{const I=y%32,C=Sv[I]===99,U=Sv[I]+fh[w],X=lt(vC[Math.floor(I/4)]+fh[w]);if(C||(v("triangle",lt(U),lt(U),.2,.2,u,b),v("sawtooth",lt(U)*2.005,lt(U)*2,.07,.05,u,b)),I%4===0&&v("triangle",X,X*.98,R*2.6,.42,u,b),I%4===2&&d(1800,1200,.09,.32,u,b),I%4===0&&v("sine",120,45,.12,.4,u,b),L>.35&&d(7e3,6e3,.03,.12,u,b),L>.66&&!C&&v("sawtooth",lt(U+12),lt(U+12)*1.01,R*.9,.06,u,b),w>=3&&I%8===4)for(const k of[1,1.34,.72])m(230*k,170*k,.13,.3,[600,1900,420,1500],b,u);x>.1&&(v("sine",95+I%3*18,42,.09,.5*x,u,b),v("sine",85+I%2*22,40,.08,.36*x,u,b+R*.5),d(420,160,.07,.3*x,u,b+R*.25)),y+=1};return{update(b,R,L,I,C,U,X){x=U,w=Math.min(fh.length-1,Math.max(0,X));const k=e.currentTime,G=Math.min(1,b*6);_=Math.max(0,_-b*2.4),u.gain.value+=(L*(1-_*.6)-u.gain.value)*Math.min(1,b*14),h.gain.value+=(I*.3-h.gain.value)*G,c.frequency.value+=(240+I*420+C*500-c.frequency.value)*G;const H=60/(128+R*62)/2;M<k&&(M=k+.04),E-=b,E<=0&&(E=.05+Math.random()*.4,d(2500+Math.random()*5e3,1800,.018+Math.random()*.03,.1+Math.random()*.16,s,0,2));let W=0;for(;M<k+.13&&W<4;)D(M,H,R),M+=H,W+=1},play(b,R=0){const L=e.currentTime;switch(_C.has(b)&&(_=1),b){case"moon":case"gold":{const I=[0,4,7,12,16][Math.min(4,Math.max(0,R-1))]+(b==="gold"?7:0);d(3e3,6500,.12,.7,l),v("sine",lt(24+I),lt(24+I),.35,.42,l),v("triangle",lt(31+I),lt(31+I),.3,.16,l,L+.06),b==="gold"&&v("sine",lt(36+I),lt(36+I),.5,.2,l,L+.12);break}case"windup":m(150,270,.4,.55,[400,900,520,1500]);break;case"pull":m(290,130,.32,.9,[800,1300,500,900]);for(let I=1;I<Math.min(4,R);I+=1)m(290*(.62+I*.27),130*(.62+I*.27),.34,.45,[800,1300,500,900],L+I*.03);d(500,2600,.22,.8,l),v("sine",170,50,.2,.6,l);break;case"dodge":v("square",lt(12),lt(24),.16,.12,l),v("sine",lt(19),lt(31),.25,.25,l,L+.07);break;case"hop":v("sine",150,520,.24,.4,l),m(330,520,.2,.55,[300,2300,330,2400]),m(500,260,.34,.6,[700,1150,620,950],L+.2);break;case"land":v("sine",130,50,.14,.5,l),d(500,200,.12,.45,l);break;case"edge":for(let I=0;I<4;I+=1)v("triangle",130+I*30,380-I*60,.11,.55-I*.1,l,L+I*.085);v("sine",120,45,.16,.6,l);break;case"skid":d(1400,3800,.15,1.2,l,0,2),v("sawtooth",620,880,.1,.1,l);break;case"giddy":v("square",1500,700,.035,.16,l),v("square",1700,800,.035,.16,l,L+.09),d(900,5200,.1,.9,l,L+.2,.8);break;case"teeter":m(260,460,.16,.6,[350,750,420,900]),m(450,300,.3,.65,[420,850,800,1250],L+.14),v("sine",900,500,.3,.14,l);break;case"over":v("sine",260,1100,.3,.32,l),[12,16,19,24].forEach((I,C)=>v("triangle",lt(I+7),lt(I+7),.12,.22,l,L+.1+C*.05));break;case"popper":d(2600,700,.16,1,l,0,.7),v("sine",420,90,.1,.5,l),d(6e3,4e3,.5,.12,l,L+.08);break;case"crash":d(900,160,.4,1.1,l,0,.6),v("sine",110,34,.4,.9,l),m(420,240,.35,.7,[800,1200,500,900],L+.05);break;case"creak":v("sawtooth",70,190,.55,.34,l),d(400,1300,.7,1,l,0,6);break;case"thud":v("sine",90,28,.55,1,l),d(700,120,.4,.8,l,0,.6);break;case"fall":d(700,5200,.09,.9,l,0,3),d(5200,500,.16,.9,l,L+.09,3),v("sine",1300,180,.75,.32,l),m(520,190,.7,.7,[800,1300,700,1100]);break;case"splat":v("sine",120,36,.3,.9,l),d(1500,250,.3,.9,l),v("sawtooth",lt(-5),lt(-6),.22,.2,l,L+.25),v("sawtooth",lt(-9),lt(-14),.6,.22,l,L+.5);break;case"win":d(900,1700,1.3,.5,l,0,.5);for(let I=0;I<3;I+=1)m(300+I*110,420+I*130,.7,.4,[500,1500,800,1300],L+I*.07);[0,4,7,12,16,19,24].forEach((I,C)=>v("triangle",lt(I+12),lt(I+12),C===6?.9:.24,.32,l,L+C*.085));break;case"join":v("sine",1500,260,.45,.25,l),m(210,420,.4,.6,[450,900,800,1400],L+.1);break;case"crowd":v("sine",1700,220,.6,.25,l);for(let I=0;I<4;I+=1)m(170+I*70,330+I*90,.55,.42,[450,900,850,1500],L+.05+I*.1);break;case"grow":v("sawtooth",46,170,.8,.4,l),v("sine",60,240,.8,.5,l),d(200,1500,.8,.7,l,0,.7);break;case"stampede":[0,5,9,12,9,12].forEach((I,C)=>v("sawtooth",lt(I+12),lt(I+12),.13,.34,l,L+C*.1)),d(90,300,1.2,1.6,l,0,.6);break;case"thump":v("sine",140,40,.22,.7,l),d(600,150,.16,.5,l);break;case"save":v("sine",lt(7),lt(24),.3,.3,l),v("triangle",lt(28),lt(28),.22,.2,l,L+.16);break;case"tick":v("square",lt(R===1?24:12),lt(R===1?24:12),.16,.4,l),v("triangle",lt(R===1?12:0),lt(R===1?12:0),.2,.5,l);break;case"rank":[12,16,19].forEach((I,C)=>v("triangle",lt(I+12),lt(I+12),.16,.2,l,L+C*.07));break;case"start":m(300,480,.24,.5,[300,2300,330,2400]),d(400,2400,.25,.6,l);break}}}}function vi(n,e,t,i,r=!0,s=!1){const o=n.canvas2d(e,t),a=o.getContext("2d");a&&i(a);const l=new _y(o);return l.colorSpace=r?Hn:or,l.anisotropy=8,s&&(l.wrapS=Ja,l.wrapT=Ja),l}function Oo(n,e,t,i,r,s,o,a=1){for(let l=0;l<i;l+=1){const u=Math.floor(r+Math.random()*(s-r));n.fillStyle=`rgba(${u},${u},${u},${o})`,n.fillRect(Math.random()*e,Math.random()*t,a*(.5+Math.random()),1+Math.random())}}function yC(n){return vi(n,512,512,e=>{for(let t=0;t<4;t+=1){const i=t%2*256,r=Math.floor(t/2)*256,s=t===0||t===3;for(let o=0;o<4;o+=1){const a=(s?62:38)+(o*7+t*3)%5*1.6;e.fillStyle=`hsl(${s?35:22}, 58%, ${a}%)`,s?e.fillRect(i+o*64,r,64,256):e.fillRect(i,r+o*64,256,64),e.fillStyle="rgba(50, 22, 12, .5)",s?e.fillRect(i+o*64,r,2,256):e.fillRect(i,r+o*64,256,2)}for(let o=0;o<90;o+=1)e.fillStyle=`rgba(70, 30, 10, ${.04+Math.random()*.09})`,s?e.fillRect(i+Math.random()*254,r+Math.random()*200,1.4,56):e.fillRect(i+Math.random()*200,r+Math.random()*254,56,1.4)}e.fillStyle="#5a2740";for(const[t,i]of[[0,0],[256,256],[512,0],[0,512],[512,512],[256,0],[0,256],[512,256],[256,512]])e.beginPath(),e.moveTo(t,i-34),e.lineTo(t+34,i),e.lineTo(t,i+34),e.lineTo(t-34,i),e.fill()},!0,!0)}function SC(n){return vi(n,128,128,e=>{e.fillStyle="#777",e.fillRect(0,0,128,128);for(let t=0;t<16;t+=1)for(let i=0;i<16;i+=1){const r=(i+t)%2===0;e.fillStyle=r?"#d8d8d8":"#3c3c3c",r?e.fillRect(i*8,t*8+1,8,6):e.fillRect(i*8+1,t*8,6,8)}},!1,!0)}function MC(n){return vi(n,256,256,e=>{e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let t=0;t<240;t+=1){const i=Math.random()*256,r=Math.random()*256,s=6+Math.random()*26,o=Math.random()<.5?60:200,a=e.createRadialGradient(i,r,0,i,r,s);a.addColorStop(0,`rgba(${o},${o},${o},.22)`),a.addColorStop(1,`rgba(${o},${o},${o},0)`),e.fillStyle=a,e.fillRect(i-s,r-s,s*2,s*2)}Oo(e,256,256,2600,40,220,.14)},!1,!0)}function EC(n){return vi(n,512,800,e=>{const t="#2433a6",i="#fff0cf",r="#ffb52e",s="#ff6a55",o="#141a5c";e.fillStyle=o,e.fillRect(0,0,512,800),e.fillStyle=i,e.fillRect(16,16,480,768),e.fillStyle=s;for(let l=16;l<784;l+=32)e.beginPath(),e.moveTo(16,l),e.lineTo(52,l+16),e.lineTo(16,l+32),e.fill(),e.beginPath(),e.moveTo(496,l),e.lineTo(460,l+16),e.lineTo(496,l+32),e.fill();for(let l=16;l<496;l+=32)e.beginPath(),e.moveTo(l,16),e.lineTo(l+16,48),e.lineTo(l+32,16),e.fill(),e.beginPath(),e.moveTo(l,784),e.lineTo(l+16,752),e.lineTo(l+32,784),e.fill();e.fillStyle=r,e.fillRect(58,56,396,688),e.fillStyle=t,e.fillRect(68,66,376,668);const a=(l,u,f,c,h)=>{e.fillStyle=h,e.beginPath(),e.moveTo(l,u-c),e.lineTo(l+f,u),e.lineTo(l,u+c),e.lineTo(l-f,u),e.fill()};a(256,470,172,220,r),a(256,470,152,196,s),a(256,470,116,150,i),a(256,470,84,108,t),a(256,470,40,52,r);for(const l of[112,400])for(const u of[316,610])a(l,u,30,38,i),a(l,u,15,19,s);for(const l of[-1,1]){const u=256+l*92;e.fillStyle=i,e.beginPath(),e.ellipse(u,176,66,58,0,0,Math.PI*2),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(u-l*20,188,26,0,Math.PI*2),e.fill(),e.fillStyle=i,e.beginPath(),e.arc(u-l*26,178,8,0,Math.PI*2),e.fill(),e.strokeStyle=s,e.lineWidth=26,e.lineCap="round",e.beginPath(),e.moveTo(u+l*66,92),e.lineTo(u-l*50,134),e.stroke()}e.fillStyle=r,e.fillRect(58,648,396,96),e.textAlign="center",e.textBaseline="middle",e.fillStyle=o,e.font="800 78px Rubik, system-ui, sans-serif",e.fillText("RUG RODEO",256,700,378),Oo(e,512,800,9e3,0,255,.07,4)})}function wC(n){return vi(n,128,128,e=>{e.fillStyle="#fff6e4",e.fillRect(0,0,128,128),e.fillStyle="rgba(255, 128, 20, .62)";for(let t=0;t<4;t+=1)e.fillRect(t*32,0,16,128),e.fillRect(0,t*32,128,16)},!0,!0)}function TC(n){return vi(n,512,192,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,512,192),e.fillStyle="#d5243c",e.fillRect(0,0,512,58),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffffff",e.font="700 34px Rubik, system-ui, sans-serif",e.fillText("HELLO I AM",256,31),e.fillStyle="#1c1420",e.font="800 84px Rubik, system-ui, sans-serif",e.fillText("SOMEONE",256,128,470)})}function pu(n,e){return vi(n,512,128,t=>{t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="800 84px Rubik, system-ui, sans-serif",t.lineWidth=22,t.strokeStyle="#2a1030",t.strokeText(e,256,66,480),t.fillStyle="#ffffff",t.fillText(e,256,66,480)})}function Mv(n,e){return vi(n,256,256,t=>{t.fillStyle=e?"#ffb01f":"#ffe7a0",t.fillRect(0,0,256,256),Oo(t,256,256,1500,90,255,.12,5),t.strokeStyle="#4a2a55",t.lineCap="round",t.lineWidth=9,t.beginPath(),t.arc(82,112,17,.15,Math.PI-.15),t.stroke(),t.beginPath(),t.arc(92,160,24,.5,Math.PI-.9),t.stroke(),t.fillStyle="rgba(255, 90, 90, .5)",t.beginPath(),t.arc(54,150,15,0,Math.PI*2),t.fill()})}function AC(n){return vi(n,256,256,e=>{e.fillStyle="#6a2f63",e.fillRect(0,0,256,256),e.strokeStyle="rgba(255, 205, 150, .32)",e.lineWidth=5;for(let t=-256;t<=512;t+=128)e.beginPath(),e.moveTo(t,0),e.lineTo(t+256,256),e.stroke(),e.beginPath(),e.moveTo(t+256,0),e.lineTo(t,256),e.stroke();e.fillStyle="rgba(255, 205, 150, .5)";for(const[t,i]of[[0,0],[128,0],[256,0],[64,64],[192,64],[0,128],[128,128],[256,128],[64,192],[192,192],[0,256],[128,256],[256,256]])e.beginPath(),e.arc(t,i,11,0,Math.PI*2),e.fill();Oo(e,256,256,2200,0,255,.05,3)},!0,!0)}function bC(n){return vi(n,128,128,e=>{const t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)})}function RC(n){return vi(n,1024,288,e=>{e.fillStyle="#d5243c",e.fillRect(0,0,1024,288),e.fillStyle="#ffc53d",e.fillRect(14,14,996,260),e.fillStyle="#fff0cf",e.fillRect(26,26,972,236),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.font="800 168px Rubik, system-ui, sans-serif",e.lineWidth=26,e.strokeStyle="#2a1030",e.strokeText("RUG RODEO",512,154,890),e.fillStyle="#ff5138",e.fillText("RUG RODEO",512,154,890),e.fillStyle="#2433a6";for(const t of[58,966])for(const i of[62,144,226])e.beginPath(),e.moveTo(t,i-20),e.lineTo(t+15,i),e.lineTo(t,i+20),e.lineTo(t-15,i),e.fill();Oo(e,1024,288,5e3,0,255,.05,4)})}function CC(n){return vi(n,256,384,e=>{e.fillStyle="#b5792f",e.fillRect(0,0,256,384),Oo(e,256,384,5e3,30,255,.16,4),e.strokeStyle="#3a1a18",e.lineWidth=12,e.strokeRect(16,16,224,352),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#3a1a18",e.font="800 60px Rubik, system-ui, sans-serif",e.fillText("WELCOME",256/2,290,196);for(const t of[84,172])e.fillStyle="#fff6e4",e.beginPath(),e.arc(t,104,36,0,Math.PI*2),e.fill(),e.fillStyle="#3a1a18",e.beginPath(),e.arc(t,92,15,0,Math.PI*2),e.fill()})}const Ev=[16774089,16766826,16777215,16751994],hh=[16762173,16738901,5951594,5929215,16777215,16748484],PC=[16777215,16049919],as=[14203274,15850676,11569760],dh="#fff4d6",LC="#ffc53d",NC="#ff5138",wv=["MINE!","GIMME!","MY RUG!","OFF!","LET GO!"],IC=64,Tv=[.45,.85,1.2,1.65,2.1],DC=3.2,mu=.14,UC=["","","","MOON HOG!","MOONSTRUCK!","LUNATIC!"],OC=["Someone","Someone and Someone Else","Someone and Someone Else","Everyone","Everyone","Everyone, and a candle,"],ph={sky:new Fe(3479871),haze:new Fe(4858704)},Av={sky:new Fe(6953014),haze:new Fe(10104896)};function FC(n){const e=new vm,t=ph.sky.clone(),i=new gm(4858704,30,82);e.background=t,e.fog=i,e.environment=NR(n.renderer),e.environmentIntensity=.26;const r=new ei(58,16/9,.1,130);e.add(new Ly(16767424,6961766,.42));const s=new np(16771532,1.25);s.position.set(-5,14,7),s.target.position.set(0,0,-5),s.castShadow=!0,s.shadow.camera.left=-13,s.shadow.camera.right=13,s.shadow.camera.top=17,s.shadow.camera.bottom=-13,s.shadow.camera.near=1,s.shadow.camera.far=42,s.shadow.bias=-6e-4,s.shadow.normalBias=.03,e.add(s,s.target);const o=new Dy(16777215,0,20,1.5);e.add(o);const a=SC(n),l=MC(n),u=a.clone();u.repeat.set(5,3);const f=KR(e,{floor:yC(n),paper:AC(n),plaster:l,threads:a}),c=new sC,h=new HR,p=bC(n),g=new VR(e,h.candles.length,l,p),S=new dC(e,p),v=new hC(e),d=JR(),m=pv(Mv(n,!1),l,!1),y=pv(Mv(n,!0),l,!0),x=new QR(e,d,m,y,a),w=cC(EC(n),a),E=aC({shirt:wC(n),threads:u,hide:l,moon:d,paper:m,gilt:y}),_=gC(u,l,TC(n),pu(n,"SOMEONE")),M=new $R(u,l,[pu(n,"SOMEONE ELSE"),pu(n,"EVERYONE"),pu(n,"A CANDLE")]),D=new ZR(e,CC(n),u),b=mC(e,RC(n),u),R=new eC(e,n),L=new fC(e,n,l);e.add(w.group,E.group,_.group,_.braid,M.group);const I=xC(n),C=new jR(n);let U="show",X=0,k=0,G=0,H=0,W=0,J=9,pe=0,be=0,Q=!1,me=0,Ee=0,ue=0,ge=0,De=0,gt=4,Ge=0,Je=!1,Xe=0,re=0,Me="pull",we=-9,ve=-9,Ae=0,Ve=0,Ue=84,Qe="";const Ke=new z;let je=!1;const F=new z,bt=new z,We=new z,vt=new z(0,1.5,-4),de={x:0,y:0,urgency:0,hop:!1,teach:!0,device:"keyboard"},mt=()=>Math.floor(X+Math.min(c.time,Wi)*FR),Ce=(N,$)=>{n.reducedMotion||(o.color.set(N),o.intensity=34*$,re=Math.max(re,$))},Ye=()=>{var oe;if(Qe===n.quality)return;Qe=n.quality;const N=n.quality==="high"?2048:1024;s.shadow.mapSize.set(N,N),(oe=s.shadow.map)==null||oe.dispose(),s.shadow.map=null;const $=n.quality==="low";Ue=$?54:84,i.near=$?20:30,i.far=$?52:82},P=(N,$,oe,fe,qe)=>{X+=N,R.show($,LC,F.set(oe,fe,.4),qe)},T=()=>{n.hud.objective(na[De].goal),n.hud.meter("balance","Balance",rn(1-c.lean,0,1)),n.hud.counter("time","Seconds",String(Math.max(0,Math.ceil(Wi-c.time))).padStart(2,"0")),n.hud.counter("moons","Moons",String(k)),n.hud.counter("score","Score",mt().toLocaleString("en-US"))},Y=N=>{if(N==="pull"){I.play("pull",1+M.pulling),C.shout(M.pulling>1?"HEEEAVE!":"HEAVE!","hot"),ue=.6+M.pulling*.12,Me="pull",Ce(16742986,.55+M.pulling*.06);return}if(I.play(N==="buck"?"land":N),N==="windup"&&(Ae=(Ae+1+Math.floor(Math.random()*3))%wv.length,R.show(wv[Ae],NC,F.set(_.group.position.x+(c.side||1)*2.9,2.5,_.group.position.z),1.15)),N==="skid"){const $=Math.sign(c.leanX-c.slide*.1)||1;L.burst(F.set(c.x+$*1.5,.25,1.4),as,7,3.4,.16,!1),c.time-we>3.2&&(we=c.time,R.show("SKRRT!",dh,F.set(c.x+$*2.1,.5,2),.55))}if(N==="giddy"&&(R.show("GIDDYUP!",dh,F.set(c.x+2.1,.5,2),.6),L.burst(F.set(c.x,.3,2.3),as,14,5,.18,!1)),N==="teeter"&&(C.shout("WHOA!","hot"),ue=Math.max(ue,.4),L.burst(F.set(c.x,3.4,.2),[12577023,16777215],9,4,.13,!1)),N==="dodge"&&(pe+=1,P(cu,`+${cu}`,c.x-2,1.1,.7),C.shout("NICE TRY!","gold"),Ce(9109424,.7)),N==="save"&&(P(ov,`+${ov}`,c.x+2,1.1,.7),C.shout("STILL ON!","gold"),Ce(16769162,.5)),N==="hop"&&(C.shout("YEEHAW!"),Ce(16773312,.35)),N==="edge"&&(C.shout("BOING!"),Ce(16769216,.4),ue=Math.max(ue,.5),L.burst(F.set(Math.sign(c.x)*5.4,.4,0),as,12,4,.16,!1)),N==="buck"&&c.time>Pa)for(const $ of[-1,1])L.burst(F.set(c.x+$*1.1,1.7+c.hop,-2.5),PC,4,3,.2,!0);N==="land"&&c.time-ve>2.2&&(ve=c.time,R.show("FLUMP!",dh,F.set(c.x-2.1,.5,2),.55)),(N==="land"||N==="crash")&&L.burst(F.set(c.x,.2,.4),as,N==="crash"?26:10,N==="crash"?5:3,.16,!1)},le=()=>{if(De+1<na.length&&c.time>=na[De+1].at){De+=1;const oe=na[De];C.caption(oe.caption,De%2?"gold":"hot"),I.play(oe.noise),ue=Math.max(ue,.9),Ce(16765040,1),oe.at===Pa&&L.burst(F.set(c.x,.6,0),as,40,7,.24,!1)}for(const oe of M.landed)I.play("thump"),ue=Math.max(ue,.7),L.burst(oe,as,12,4,.18,!1);M.landed.length=0;const N=Math.ceil(Wi-c.time);N<gt&&N>=1&&(gt=N,C.caption(String(N),"gold",.8),I.play("tick",N));const $=th(mt());$>Ge&&(Ge=$,n.hud.say(`You are now: ${La[Ge].title}`,1.8),I.play("rank"))},se=N=>{let $=0;for(const oe of h.candles){const fe=c.distance-oe.at-N;oe.falling>dr*.7&&Math.abs(fe)<1.9&&($=Math.max($,Math.cos(fe/1.9*Math.PI/2)*1.7))}return $},Te=()=>{U="thrown",be=0,je=!1,E.group.getWorldPosition(F),w.group.remove(E.group),e.add(E.group),E.group.position.copy(F),Ke.set(c.leanX*4+c.slide*.4,5.2,-c.leanY*3),I.play("fall"),C.caption("AAAAAH!","hot",.9),Ce(16732472,1)},ye=(N,$,oe,fe)=>{ge+=N;const qe=U==="show"?0:Hu(c.time);w.shape(c,$,qe,N),U!=="thrown"&&(E.group.position.set(0,w.seat,w.seatZ),E.ride(c,N,fe)),_.act(c,oe,N,se(_.group.position.z),w.ring),M.act(c,oe,N,_,se),D.draw(N,U!=="show"&&c.time>ml),b(c.distance,ge,U==="ride"?c.jerk:0),R.step(N),re*=1-Et(5,N),o.intensity*=1-Et(7,N),o.position.set(c.x,4.6+c.hop,2);const ct=U==="show"?0:Jt((c.time-Pa)/14);t.lerpColors(ph.sky,Av.sky,ct),i.color.lerpColors(ph.haze,Av.haze,ct),Ye();const ot=U==="show",rt=ot?IC:0;f(c.distance,rt);const Mt=U==="thrown"||U==="tamed"?Jt(be/.7):0;if(g.draw(h.candles,c.distance+rt,N,n.reducedMotion,Mt,re,.45+ct*.55,Ue),x.draw(h.moons,c.distance+rt,N,Mt,ot?1.7:qe*av,n.reducedMotion?0:1,Ue),L.step(N,c.speed),v.draw(n.hud.layout(),ot||Q?0:1),S.begin(n.quality==="low")){S.under(c.x,w.group.position.z,4*(1+qe*.2),6*(1+qe*.45),c.hop),S.under(_.group.position.x,_.group.position.z,2.3,2,_.group.position.y),U==="thrown"&&S.under(E.group.position.x,E.group.position.z,2,2.4,E.group.position.y);for(let Ht=0;Ht<M.standing;Ht+=1)S.under(M.spots[Ht].x,M.spots[Ht].z+M.group.position.z,1.9,1.7,M.spots[Ht].y)}},te=(N,$)=>{const oe=Jt((1.25-r.aspect)/.7),fe=n.hud.layout().shape==="short",qe=U==="show"?0:Hu(c.time)*1.5;if(U==="show"){const Mt=n.reducedMotion?0:Math.sin(ge*.35)*.7;We.set(nt(3.5,4.5,oe)+Mt,nt(3,5,oe),nt(-12.4,-16,oe)),bt.set(nt(fe?5:2.5,-.2,oe),nt(1.6,8,oe),-3)}else if(U==="thrown"){const Mt=E.group.position;We.set(rn(Mt.x*.75,-3.2,3.2),3.5,Mt.z+nt(7.2,8.8,oe)),bt.set(Mt.x*.8-nt(2.4,0,oe)*Jt(be),nt(.9,5.6,oe*Jt(be-.7)),Mt.z-2.4)}else if(U==="tamed"){const Mt=Jt(be/1.6);We.set(c.x+nt(.6,1.2,oe)*Mt,nt(4,5.9,oe),nt(7,8.8,oe)),bt.set(c.x-nt(4.2,0,oe)*Mt,nt(1.7,nt(1.2,5.8,Mt),oe),nt(-3,-3.4,oe))}else We.set(c.x*nt(.86,.92,oe),nt(5.5,6.1,oe)+c.hop*.25+qe*.95,nt(7.4,8.8,oe)+c.windup*.3+qe),bt.set(c.x*nt(.82,.92,oe),nt(1.5,1.2,oe)+c.hop*.2,nt(-4,-3.4,oe));const ct=$?1:Et(U==="ride"?9:3.4,N);r.position.lerp(We,ct),vt.lerp(bt,ct),ue*=1-Et(7,N);const rt=nt(58,72,oe)+(n.reducedMotion?0:(U==="ride"?c.level*5+sp(c.time)*5:0)+c.jerk*3);Math.abs(r.fov-rt)>.05&&(r.fov=rt,r.updateProjectionMatrix()),r.lookAt(vt),!n.reducedMotion&&U==="ride"&&(r.rotateZ(-c.leanX*.05+Math.sin(ge*47)*ue*.012),r.rotateX(Math.sin(ge*53)*ue*.01))},ie=N=>{de.device=N,de.teach=c.time<12,de.x=0,de.y=0,de.urgency=0;const $=Math.abs(c.leanX);c.lean>.52?$>Math.abs(c.leanY)?(de.x=-Math.sign(c.leanX),de.urgency=c.lean):c.leanY<0&&(de.y=1,de.urgency=c.lean):c.windup>.08&&c.hop<=0&&(de.x=c.side,de.y=c.side===0?1:0,de.urgency=.3),de.hop=c.hop<=0&&h.danger(c)<.62},xe=(N,$)=>{const oe=c.time<.4?0:DC;me=rn(me+rn($.look.x,-mu,mu)*oe,-1,1)*Math.exp(-N*1.5),Ee=rn(Ee+rn($.look.y,-mu,mu)*oe,-1,1)*Math.exp(-N*1.5);const fe=rn($.move.x+me,-1,1),qe=rn($.move.y+Ee,-1,1);c.step(N,fe,qe,$.pressed("jump"));for(const rt of c.events)Y(rt);c.events.length=0;const ct=h.topple(N,c);ct&&(I.play("creak"),C.shout(ct>1?"DOMINOES!":"TIMBER!","hot"));for(const rt of h.candles)rt.falling>dr&&!rt.passed&&(rt.passed=!0,I.play("thud"),ue=.8,F.set(rt.side*bm*.25,.3,c.distance-rt.at),L.burst(F,rt.colour==="green"?[2076235,8380554]:[14689850,16747136],20,5,.2,!1));h.struck(c)&&(c.crash(),c.events.length=0,Y("crash"),Me="candle",G=0,ue=1.4,Xe=.09,Ce(16724e3,1),C.caption("BONK!","hot",.8)),h.cleared(c)&&(pe+=1,P(cu,`+${cu}`,c.x-2,1.1,.8),C.shout("OVER EASY!","gold"),I.play("over"),Ce(16769162,.7),L.burst(F.set(c.x,.6,1.5),[16751164,16769162],16,5,.17,!1)),J+=N,J>OR&&(G=0),G===0&&(W=0);const ot=h.grab(c);if(ot){k+=1,G=Math.min(UR,G+1),H=Math.max(H,G),J=0;const rt=(ot.gold?DR:IR)*G,Mt=ot.y+Hu(c.time)*av;P(rt,G>1?`+${rt} x${G}`:`+${rt}`,ot.x+.9,Mt+.5,.64+G*.07),Ce(ot.gold?16758062:16773296,.3+G*.08),E.wear(ot.gold),I.play(ot.gold?"gold":"moon",G),L.burst(F.set(ot.x,Mt,0),Ev,12+G*5,4,.17,!0);const Ht=UC[G];Ht&&G>W&&C.shout(Ht,"gold"),W=G}if(le(),h.furnish(c),c.off){Te();return}c.time>=Wi&&(U="tamed",be=0,X+=kR,I.play("win"),C.caption("GOOD RUG!","gold",.9),Ce(16765040,1),L.burst(F.set(c.x,3,-1),hh,130,9,.2,!0))},O=N=>{const $=E.group;Ke.y-=15*N,$.position.addScaledVector(Ke,N),$.position.x=rn($.position.x,-4.9,4.9),$.position.y<.38&&($.position.y=.38,je||(je=!0,I.play("splat"),ue=1,L.burst(F.copy($.position),as,34,5,.2,!1),L.burst(F,Ev,Math.min(40,k*5),5,.24,!0)),Ke.y=Math.abs(Ke.y)>3?-Ke.y*.32:0,Ke.x*=1-Et(5,N),Ke.z*=1-Et(5,N));const oe=Et(je?12:4,N);$.rotation.x+=(-Math.PI/2-.12-(je?0:1.2)-$.rotation.x)*oe,$.rotation.z+=((je?-Math.sign(c.leanX)*.35:$.rotation.z)-$.rotation.z)*oe,je?$.rotation.y+=(Math.round($.rotation.y/(Math.PI*2))*Math.PI*2-$.rotation.y)*oe:$.rotation.y+=N*7,E.tumble(N,je?Math.max(0,1-(be-.8)*1.4):1)},ne=()=>{if(Q)return;Q=!0,C.clear();const N=U==="tamed",$=mt(),oe=Math.min(Wi,c.time);n.end({won:N,title:La[th($)].title,reason:N?"Thirty seconds on a wild rug. Everyone needs a lie down.":`${Me==="candle"?"You met a candle.":"You got the floor."} ${OC[De]} got the rug.`,results:[{label:"Time on the rug",value:`${oe.toFixed(1)} s`},{label:"Paper moons",value:String(k)},{label:"Best moon streak",value:`x${H}`},{label:"Hopped clear",value:String(pe)}]})},ee=N=>{if(be+=N,!Je&&be>.95&&(Je=!0,C.caption(`${La[th(mt())].title.toUpperCase()}!`,"gold",3),I.play("rank")),U==="tamed"&&Ve<Tv.length&&be>Tv[Ve]){I.play("popper");const $=Ve%2?1:-1;L.burst(F.set(c.x+$*(1.6+Ve*.3),1.2,-1.5),hh,46,9,.2,!0),Ce(hh[Ve],.6),Ve+=1}if(c.jerk*=1-Et(4,N),c.windup*=1-Et(8,N),c.bump*=1-Et(6,N),c.hop=Math.max(0,c.hop-N*4),c.speed*=1-Et(U==="thrown"?3.2:2.6,N),c.distance+=c.speed*N,c.phase+=N*(U==="thrown"?9:5*Math.exp(-be*2)),U==="tamed")c.leanX*=1-Et(5,N),c.leanY*=1-Et(5,N),c.slide*=1-Et(5,N),ye(N,Math.max(.12,1-be*1.6),"flop",Jt(be*2));else{O(N),ye(N,.8,"gloat",0);const $=Math.min(26,be*be*3.2);w.group.position.z-=$,_.group.position.z-=$,_.braid.position.z-=$,M.group.position.z-=$}I.update(N,c.level,U==="tamed"?.34:.1,0,0,0,0)};let _e=null;const he=new ce;let B="";const K=N=>{if(n.quality==="low"){N.render(e,r);return}N.getDrawingBufferSize(he),_e||(_e=new bR(N,new Fn(he.x,he.y,{type:On,samples:4})),_e.setPixelRatio(1),_e.addPass(new CR(e,r)),_e.addPass(new Ro(new ce(he.x/2,he.y/2),.32,.5,1.6)),_e.addPass(new RR));const $=`${he.x}x${he.y}`;$!==B&&(B=$,_e.setSize(he.x,he.y)),_e.render()},ae=()=>{w.group.add(E.group),E.sit(),_.home(),M.home(),D.clear(),R.clear(),c.reset(),c.distance=0,h.reset(0)};return ae(),c.speed=4,ye(.016,1,"haul",0),te(0,!0),{scene:e,camera:r,start(){ae(),U="ride",X=0,k=0,G=0,H=0,J=9,pe=0,be=0,Q=!1,me=0,Ee=0,ue=0,Me="pull",De=0,gt=4,Ge=0,W=0,Je=!1,Xe=0,re=0,o.intensity=0,we=-9,ve=-9,Ve=0,C.clear(),T(),ye(.016,1,"haul",0),te(0,!0),n.reducedMotion||r.position.add(F.set(0,2.2,6)),I.play("start"),C.caption(na[0].caption,"cream",1.4)},update(N,$){const oe=Xe>0?N*.12:N;Xe-=N,U==="ride"&&(xe(oe,$),T()),U==="ride"?(ye(oe,1,"haul",0),I.update(oe,c.level,.5,rn(c.speed/13,0,1),rn(c.lean,0,1),sp(c.time),De),ie($.device),C.draw(oe,de)):(ee(oe),C.draw(oe,null),be>(U==="tamed"?2.5:2.2)&&ne()),te(oe,!1)},idle(N){U==="thrown"||U==="tamed"?ee(N):(U==="ride"&&(C.clear(),ae(),U="show"),c.phase+=N*6,c.distance+=c.speed*N,c.speed=4,c.leanX=Math.sin(ge*1.3)*.22,c.leanY=Math.sin(ge*.9)*.1,c.windup=0,c.jerk*=1-Et(5,N),c.hop=0,c.bump=0,c.x*=1-Et(2,N),h.furnish(c),ye(N,1,"haul",0),I.update(N,0,.22,.25,0,0,0)),te(N,!1)},render:K,resize(){te(0,!0)},snapshot(){return{score:mt(),progress:rn(c.time/Wi,0,1),health:U==="thrown"?0:rn(1-c.lean,0,1),stats:{speed:Math.round(c.speed*10)/10,lean:Math.round(c.leanX*100),pitch:Math.round(c.leanY*100),lane:Math.round(c.x*100)/100,pull:c.windup>0?c.side:0,combo:G,moons:k,pulls:c.pulls,hopped:pe,act:De,pullers:1+M.pulling}}}}}const kC={title:"Rug Rodeo",tagline:"Someone wants this rug back",briefing:"Your living room rug has gone wild, and Someone keeps trying to pull it out from under you. Lean to stay on, hop the pulls and the falling candles, and grab paper moons. Last 30 seconds.",theme:{accent:"#ffc53d",ink:"#fff4d6",surface:"#2a1030"},actions:{jump:"Yeehaw"},setup:FC},BC=["primary","secondary","jump","dash","use"],bv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Rv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},gu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},zC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},mh=56,HC=.16;class GC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,mh);this.stickVector={x:s/a*(l/mh),y:-o/a*(l/mh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)gu[g]&&a.add(gu[g]);for(const g of this.tapped)gu[g]&&a.add(gu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const S=w=>Math.abs(g.axes[w]??0)>HC?g.axes[w]:0,v=S(0),d=S(1),m=S(2),y=S(3);let x=v!==0||d!==0||m!==0||y!==0;i+=v,r-=d,s+=m*2.6*e,o-=y*1.8*e;for(const[w,E]of Object.entries(zC))(h=g.buttons[Number(w)])!=null&&h.pressed&&(a.add(E),x=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),x&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const c=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*c,y:o*c*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const VC=[],gh={items:VC},Cv=gh==null?void 0:gh.items,Cm=(Array.isArray(Cv)?Cv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),WC=new Set(Cm.map(n=>n.id)),Pv=Cm.some(n=>n.kind==="coin"),vu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},XC={low:1,medium:1.5,high:2},YC={low:1e6,medium:16e5,high:16e5},op=new Set,Pn=n=>(n&&op.size<4e3&&op.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...op],writable:!1,configurable:!1});function Le(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function qC(n,e){var he;await ES();let t={...vu},i={},r=0;try{const B=JSON.parse(yn.loadSaved()||"{}");if(B&&typeof B=="object"){const K=B.settings||{};t={volume:typeof K.volume=="number"?Math.min(1,Math.max(0,K.volume)):vu.volume,sensitivity:typeof K.sensitivity=="number"?Math.min(3,Math.max(.2,K.sensitivity)):vu.sensitivity,invertY:K.invertY===!0,quality:["low","medium","high"].includes(K.quality)?K.quality:vu.quality,reducedMotion:typeof K.reducedMotion=="boolean"?K.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>yn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Le("canvas",{id:"toki-view",tabindex:0}),f=Le("canvas",{id:"toki-hud-canvas"}),c=Le("div",{class:"toki-objective"}),h=Le("div",{class:"toki-meters"}),p=Le("div",{class:"toki-counters"}),g=Le("div",{class:"toki-say",role:"status"}),S=Le("div",{class:"toki-crosshair",hidden:!0}),v=Le("div",{class:"toki-say-room"},[g]),d=Le("div",{id:"toki-hud"},[c,h,p,v,S]),m=Le("div",{class:"toki-safe"}),y=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),x=Le("div",{class:"toki-touch-buttons",hidden:!0}),w=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ke()}),E=Le("div",{id:"toki-screen",hidden:!0}),_=Le("div",{id:"toki-shell"},[u,f,d,y,x,w,E,m]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const M=new SR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=qx,M.toneMapping=Gc,M.info.autoReset=!1;let D=1,b=0,R=!1;const L=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),K=Math.sqrt(YC[t.quality]/B),ae=Math.min(window.devicePixelRatio||1,XC[t.quality],K)*D;Math.abs(ae-M.getPixelRatio())>.01&&M.setPixelRatio(ae)};L();const I=new AudioContext,C=I.createGain(),U=I.createAnalyser();U.fftSize=512,C.gain.value=t.volume,C.connect(U),U.connect(I.destination);const X=new Float32Array(U.fftSize);let k=0;const G=new Map,H=new Map;let W=0,J=null,pe=!1;const be=[],Q=()=>{const B=_.getBoundingClientRect(),K=e.clientWidth||1,ae=e.clientHeight||1,N=ai=>{const xi=ai.getBoundingClientRect();return xi.width<1||xi.height<1?null:Object.freeze({left:Math.floor(xi.left-B.left),top:Math.floor(xi.top-B.top),right:Math.ceil(xi.right-B.left),bottom:Math.ceil(xi.bottom-B.top)})},$=window.getComputedStyle(m),oe=ai=>Math.max(0,Math.round(parseFloat(ai)||0)),fe=Object.freeze({top:oe($.paddingTop),right:oe($.paddingRight),bottom:oe($.paddingBottom),left:oe($.paddingLeft)}),qe=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),ct=N(c),ot=N(h),rt=N(p),Mt=N(v),Ht=N(x),Ji=N(w);let ki=fe.left,Wt=fe.top,Zn=K-fe.right,_i=ae-fe.bottom;for(const ai of[ct,Ji,rt,ot,Mt])ai&&(ai.top+ai.bottom<ae?Wt=Math.max(Wt,ai.bottom):_i=Math.min(_i,ai.top));return Ht&&Ht.top<_i&&Ht.bottom>Wt&&((Ht.left-ki)*(_i-Wt)>=(Zn-ki)*(Ht.top-Wt)?Zn=Math.min(Zn,Ht.left):_i=Ht.top),Zn=Math.max(ki,Zn),_i=Math.max(Wt,_i),Object.freeze({width:K,height:ae,shape:qe==="upright"||qe==="short"?qe:"wide",touch:!w.hidden,inset:fe,objective:ct,meters:ot,counters:rt,say:Mt,actions:Ht,pause:Ji,free:Object.freeze({left:ki,top:Wt,right:Zn,bottom:_i})})},me={layout(){return J??(J=Q())},onLayout(B){typeof B=="function"&&be.length<8&&be.push(B)},objective(B){c.textContent!==B&&(J=null),c.textContent=Pn(B),c.hidden=!B},meter(B,K,ae){let N=G.get(B);if(ae===null){N==null||N.row.remove(),G.delete(B),J=null;return}if(!N){J=null;const $=Le("div",{class:"toki-meter-fill"}),oe=Le("div",{class:"toki-meter"},[Le("span",{text:Pn(K)}),Le("div",{class:"toki-meter-track"},[$])]);h.append(oe),N={row:oe,fill:$},G.set(B,N)}N.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ae))*100)}%`},counter(B,K,ae){let N=H.get(B);if(ae===null){N==null||N.row.remove(),H.delete(B),J=null;return}if(!N){J=null;const $=Le("strong"),oe=Le("div",{class:"toki-counter"},[Le("span",{text:Pn(K)}),$]);p.append(oe),N={row:oe,value:$},H.set(B,N)}N.value.textContent!==ae&&((N.value.textContent||"").length!==ae.length&&(J=null),N.value.textContent=Pn(ae))},say(B,K=4){g.textContent=Pn(B),g.hidden=!B,J=null,window.clearTimeout(W),B&&(W=window.setTimeout(()=>{g.hidden=!0,J=null},K*1e3))},crosshair(B){S.hidden=!B},canvas:f},Ee=()=>{var B;me.objective("");for(const K of[...G.keys()])me.meter(K,"",null);for(const K of[...H.keys()])me.counter(K,"",null);me.say(""),me.crosshair(!1),(B=f.getContext("2d"))==null||B.clearRect(0,0,f.width,f.height)};let ue=a?"preview":"title",ge=!1,De={title:"",reason:"",results:[],newBest:!1};const gt=(B,K)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,K):"",Ge={renderer:M,audio:{ctx:I,out:C},hud:me,owns:B=>WC.has(B)&&yn.owns(B),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(B,K){const ae=document.createElement("canvas");return ae.width=Math.max(1,Math.min(4096,Math.floor(B))),ae.height=Math.max(1,Math.min(4096,Math.floor(K))),ae},end(B){if(ue!=="playing")return;ue="ended",ge=!!(B!=null&&B.won),Xe.releaseAll(),we();const K=Math.max(0,Math.floor(ve.snapshot().score||0)),ae=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map($=>({label:gt($==null?void 0:$.label,24),value:gt($==null?void 0:$.value,24)})).filter($=>$.label&&$.value),N=K>r;N&&(r=K,s()),De={title:gt(B==null?void 0:B.title,40),reason:gt(B==null?void 0:B.reason,160),results:ae,newBest:N},yn.gameOver(K,ge),le("ended")},store:{get:B=>i[B],set(B,K){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof K=="string"?K.slice(0,120):K,s())}}};if(a){const B=(o.get("preview")||"").split(",").filter(Boolean);yn.setOwnedForPreview(B),d.hidden=!0;const K=new vm;K.background=new Fe(1645345),K.add(new Ly(14673663,2105898,1.1));const ae=new np(16777215,2.4);ae.position.set(3,5,4),ae.castShadow=!0,K.add(ae);const N=new np(10467327,1.2);N.position.set(-4,2,-3),K.add(N);const $=new gn(new xm(1.6,48),new Ec({color:2369070,roughness:.9}));$.rotation.x=-Math.PI/2,$.receiveShadow=!0,K.add($);const oe=n.preview?n.preview(Ge,B):new Xn,fe=new jr().setFromObject(oe),qe=fe.getSize(new z),ct=fe.getCenter(new z),ot=1.5/Math.max(qe.x,qe.y,qe.z,.001),rt=new Xn;oe.position.sub(ct),rt.add(oe),rt.scale.setScalar(ot),rt.position.y=qe.y*ot/2+.02,K.add(rt);const Mt=new ei(38,1,.1,50);Mt.position.set(2.1,1.5,2.6),Mt.lookAt(0,.7,0);const Ht=()=>{const Wt=e.clientWidth||1,Zn=e.clientHeight||1;M.setSize(Wt,Zn,!1),Mt.aspect=Wt/Zn,Mt.updateProjectionMatrix()};new ResizeObserver(Ht).observe(e),Ht();let Ji=0;const ki=Wt=>{l||(rt.rotation.y=Wt*6e-4),M.info.reset(),M.render(K,Mt),Ji+=1,yn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ji,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:yu,audioPeak:0,camera:[Mt.position.x,Mt.position.y,Mt.position.z],yaw:0,pitch:0,device:"keyboard"}),Ji===3&&yn.ready(),window.requestAnimationFrame(ki)};window.requestAnimationFrame(ki);return}const Je=BC.filter(B=>typeof n.actions[B]=="string"),Xe=new GC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ue==="playing"?Ke():ue==="paused"&&We==="pause"&&je()},onTouch:()=>{vt=!0,de()},onStick:B=>{y.hidden=!B,B&&(y.style.left=`${B.x}px`,y.style.top=`${B.y}px`,y.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of Je){const K=Le("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:Pn(n.actions[B])}),ae=N=>$=>{$.preventDefault(),Xe.setTouchAction(B,N)};K.addEventListener("pointerdown",ae(!0));for(const N of["pointerup","pointercancel","pointerleave"])K.addEventListener(N,ae(!1));x.append(K)}let re=!1;const Me=()=>{var B;if(Xe.device==="keyboard")try{const K=u.requestPointerLock();(B=K==null?void 0:K.catch)==null||B.call(K,()=>{})}catch{}},we=()=>{document.pointerLockElement&&document.exitPointerLock(),re=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?re=!0:re&&ue==="playing"&&(re=!1,Ke())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ue==="playing"&&Ke()}),u.addEventListener("pointerdown",B=>{window.focus(),ue==="playing"&&B.pointerType==="mouse"&&Me()});const ve=n.setup(Ge),Ae={};for(const B of n.options||[])Ae[B.id]=((he=B.choices[0])==null?void 0:he.id)??"";let Ve=0,Ue=0;const Qe=()=>{Ee(),Xe.releaseAll(),ve.start({...Ae}),Ve=0,Ue=0,k=0,ue="playing",le(null),I.resume(),yn.gameplayStart(),Me(),R=!1,b=0},Ke=()=>{ue==="playing"&&(ue="paused",Xe.releaseAll(),we(),I.suspend(),le("pause"))},je=()=>{ue==="paused"&&(ue="playing",le(null),I.resume(),Me())},F=()=>{Ee(),ue="title",I.resume(),le("title")};yn.onPause(()=>Ke()),yn.onContinue(()=>{ue!=="ended"||ge||!Pv||!ve.resume||(Xe.releaseAll(),ve.resume(),ue="playing",le(null),I.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||We!=="title"&&We!=="ended"&&We!=="pause"||(B.preventDefault(),We==="pause"?je():Qe())});const bt=B=>{var K;B&&(window.parent===window||(K=navigator.userActivation)!=null&&K.hasBeenActive)&&B.focus({preventScroll:!0})};let We=null,vt=!1;function de(){const B=vt&&We===null;x.hidden===B&&(J=null,pe=!0),x.hidden=!B,w.hidden=!B}let mt="title";const Ce=(B,K,ae,N=!1)=>Le("button",{id:B,type:"button",class:N?"toki-button toki-primary":"toki-button",text:K,onclick:ae}),Ye=(B,K,ae,N)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:B}),Le("div",{class:"toki-segmented",role:"group","aria-label":B},K.map($=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(ae()===$.id),text:$.label,onclick:()=>{N($.id),le(We)}})))]),P=(B,K,ae,N,$,oe)=>{const fe=Le("input",{type:"range",min:K,max:ae,step:N,value:$,"aria-label":B,oninput:()=>{oe(Number(fe.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:B}),fe])},T=(B,K,ae)=>{const N=Le("input",{type:"checkbox","aria-label":B,oninput:()=>{ae(N.checked),s()}});return N.checked=K,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:B}),N])},Y=()=>Cm.length>0&&yn.hasStore()?Ce("toki-store","Store",()=>yn.openStore()):null;function le(B){if(We=B,de(),E.hidden=B===null,E.dataset.screen=B??"",d.hidden=ue!=="playing"&&ue!=="paused",J=null,B===null){E.replaceChildren(),bt(u);return}let K;if(B==="title")K=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:Pn(n.title)}),Le("p",{class:"toki-tagline",text:Pn(n.tagline)}),Le("p",{class:"toki-briefing",text:Pn(n.briefing)}),...(n.options||[]).map(ae=>Ye(Pn(ae.label),ae.choices.map(N=>({id:N.id,label:Pn(N.label)})),()=>Ae[ae.id],N=>{Ae[ae.id]=N})),Le("div",{class:"toki-row"},[Ce("toki-play","Play",Qe,!0),Y(),Ce("toki-settings","Settings",()=>{mt="title",le("settings")}),Ce("toki-controls","Controls",()=>{mt="title",le("controls")})])]);else if(B==="pause")K=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[Ce("toki-resume","Resume",je,!0),Y(),Ce("toki-settings","Settings",()=>{mt="pause",le("settings")}),Ce("toki-controls","Controls",()=>{mt="pause",le("controls")}),Ce("toki-restart","Restart",Qe),Ce("toki-title","Quit to title",F)])]);else if(B==="ended"){const ae=Math.max(0,Math.floor(ve.snapshot().score||0)),N=$=>$.toLocaleString("en-US");K=Le("div",{class:`toki-panel toki-ended ${ge?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:ge?"Run complete":"Run over"}),Le("h2",{text:Pn(De.title)||(ge?"You made it":"Not this time")}),De.reason?Le("p",{class:"toki-briefing",text:Pn(De.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:N(ae)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:De.newBest?"New best":"Best"}),Le("strong",{text:N(Math.max(r,ae))})])]),De.results.length?Le("dl",{class:"toki-results"},De.results.flatMap($=>[Le("dt",{text:Pn($.label)}),Le("dd",{text:Pn($.value)})])):null,Le("div",{class:"toki-row"},[Ce("toki-again","Play again",Qe,!0),!ge&&Pv&&ve.resume&&yn.hasContinue()?Ce("toki-continue","Continue",()=>yn.offerContinue()):null,Y(),Ce("toki-title","Title",F)])])}else if(B==="settings")K=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,ae=>{t.volume=ae,C.gain.value=ae}),P("Look sensitivity",.2,3,.1,t.sensitivity,ae=>{t.sensitivity=ae}),T("Invert look up and down",t.invertY,ae=>{t.invertY=ae}),Ye("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ae=>{t.quality=ae,M.shadowMap.enabled=ae!=="low",D=1,R=!1,b=0,L(),s()}),T("Reduce motion",t.reducedMotion,ae=>{t.reducedMotion=ae}),Le("div",{class:"toki-row"},[Ce("toki-back","Back",()=>le(mt),!0)])]);else{const ae=[["Move",bv[0][1],"Left stick"],["Look",bv[1][1],"Right stick"],...Je.map(N=>[n.actions[N],Rv[N].keyboard,Rv[N].controller]),["Pause","Esc or P","Start"]];K=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},ae.map(([N,$,oe])=>Le("tr",{},[Le("th",{text:N}),Le("td",{text:$}),Le("td",{text:oe})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[Ce("toki-back","Back",()=>le(mt),!0)])])}E.replaceChildren(K),E.scrollTop=0,bt(K.querySelector(".toki-primary"))}const se=()=>{var ae;const B=e.clientWidth||1,K=e.clientHeight||1;L(),M.setSize(B,K,!1),ve.camera.aspect=B/K,ve.camera.updateProjectionMatrix(),f.width=B,f.height=K,J=null,pe=!0,(ae=ve.resize)==null||ae.call(ve,B,K)};new ResizeObserver(se).observe(e),se();const Te=new z,ye=new z;let te=yu;const ie=()=>{const B=ve.scene,K={...yu,environment:B.environment!==null,fog:B.fog!==null,post:typeof ve.render=="function"};return B.traverseVisible(ae=>{if(ae instanceof Yc){K.lights+=1,ae.castShadow&&(K.shadowLights+=1);return}if(!(ae instanceof gn))return;K.meshes+=1,ae.castShadow&&(K.casters+=1);const N=Array.isArray(ae.material)?ae.material[0]:ae.material;N&&(N instanceof Ec?(K.lit+=1,(N.map||N.bumpMap||N.normalMap||N.roughnessMap)&&(K.textured+=1),(N.bumpMap||N.normalMap)&&(K.relief+=1),(K.environment||N.envMap)&&(K.reflecting+=1)):N instanceof yw||N instanceof xw||N instanceof Pg?(K.lit+=1,(N.map||N.bumpMap||N.normalMap)&&(K.textured+=1),(N.bumpMap||N.normalMap)&&(K.relief+=1),!(N instanceof Pg)&&N.envMap&&(K.reflecting+=1)):N instanceof No?K.unlit+=1:K.custom+=1)}),K},xe=[];let O=performance.now(),ne=0,ee=0;const _e=B=>{var ct;const K=(B-O)/1e3;O=B;const ae=Math.min(Math.max(K,0),1/20);if(ee+=1,pe){pe=!1;const ot=me.layout();for(const rt of be)rt(ot)}ue==="playing"?(Xe.beginFrame(ae),ve.update(ae,Xe),Ve+=1,Ue+=ae):(ue==="title"||ue==="ended")&&((ct=ve.idle)==null||ct.call(ve,ae)),M.info.reset(),ve.render?ve.render(M):M.render(ve.scene,ve.camera);const N=K>.25;ue!=="paused"&&!N&&(xe.push(K),xe.length>90&&xe.shift());const $=xe.reduce((ot,rt)=>ot+rt,0)/Math.max(1,xe.length),oe=$>0?1/$:0;if(ee%6===0&&I.state==="running"){U.getFloatTimeDomainData(X);let ot=0;for(let rt=0;rt<X.length;rt+=1)ot+=X[rt]*X[rt];k=Math.max(k,Math.sqrt(ot/X.length))}if(N)ne=0;else if(ue!=="paused"&&xe.length>=45&&!R){if(b>0)oe<b*1.1&&(R=!0,D=1,L(),xe.length=0),b=0,ne=0;else if(ne=oe<50?ne+K:0,ne>1.5&&D>.5){const ot=D===1;ot&&(b=oe),D=Math.max(.5,D*(ot?.7:.85)),L(),ne=0,xe.length=0}}(ee===2||ee%60===0)&&(te=ie());const fe=ve.snapshot();ve.camera.getWorldPosition(ye),ve.camera.getWorldDirection(Te);const qe={phase:ue,score:Math.max(0,Math.floor(fe.score||0)),progress:Math.min(1,Math.max(0,fe.progress||0)),health:Math.min(1,Math.max(0,fe.health??1)),stats:fe.stats||{},tick:Ve,runSeconds:Ue,fps:oe,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:te,audioPeak:k,camera:[ye.x,ye.y,ye.z],yaw:Math.atan2(Te.x,Te.z),pitch:Math.asin(Math.max(-1,Math.min(1,Te.y))),device:Xe.device};yn.report(qe),ee===2&&yn.ready(),window.requestAnimationFrame(_e)};le("title"),window.requestAnimationFrame(_e)}function $C(){const n=ga.useRef(null),e=ga.useRef(!1);return ga.useEffect(()=>{e.current||!n.current||(e.current=!0,qC(kC,n.current))},[]),Gv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Yx(document.getElementById("root")).render(Gv.jsx($C,{}));
