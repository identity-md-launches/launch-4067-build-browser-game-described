(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Tv={exports:{}},Sc={},Av={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rl=Symbol.for("react.element"),$y=Symbol.for("react.portal"),Ky=Symbol.for("react.fragment"),Zy=Symbol.for("react.strict_mode"),Jy=Symbol.for("react.profiler"),Qy=Symbol.for("react.provider"),jy=Symbol.for("react.context"),eS=Symbol.for("react.forward_ref"),tS=Symbol.for("react.suspense"),nS=Symbol.for("react.memo"),iS=Symbol.for("react.lazy"),Dm=Symbol.iterator;function rS(n){return n===null||typeof n!="object"?null:(n=Dm&&n[Dm]||n["@@iterator"],typeof n=="function"?n:null)}var bv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rv=Object.assign,Cv={};function Ro(n,e,t){this.props=n,this.context=e,this.refs=Cv,this.updater=t||bv}Ro.prototype.isReactComponent={};Ro.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ro.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Pv(){}Pv.prototype=Ro.prototype;function tp(n,e,t){this.props=n,this.context=e,this.refs=Cv,this.updater=t||bv}var np=tp.prototype=new Pv;np.constructor=tp;Rv(np,Ro.prototype);np.isPureReactComponent=!0;var Um=Array.isArray,Lv=Object.prototype.hasOwnProperty,ip={current:null},Nv={key:!0,ref:!0,__self:!0,__source:!0};function Iv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Lv.call(e,i)&&!Nv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:rl,type:n,key:s,ref:o,props:r,_owner:ip.current}}function sS(n,e){return{$$typeof:rl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function rp(n){return typeof n=="object"&&n!==null&&n.$$typeof===rl}function oS(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Fm=/\/+/g;function Xc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?oS(""+n.key):e.toString(36)}function mu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case rl:case $y:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Xc(o,0):i,Um(r)?(t="",n!=null&&(t=n.replace(Fm,"$&/")+"/"),mu(r,e,t,"",function(u){return u})):r!=null&&(rp(r)&&(r=sS(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Fm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Um(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Xc(s,a);o+=mu(s,e,t,l,r)}else if(l=rS(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Xc(s,a++),o+=mu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function vl(n,e,t){if(n==null)return n;var i=[],r=0;return mu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function aS(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var kn={current:null},gu={transition:null},lS={ReactCurrentDispatcher:kn,ReactCurrentBatchConfig:gu,ReactCurrentOwner:ip};function Dv(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:vl,forEach:function(n,e,t){vl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return vl(n,function(){e++}),e},toArray:function(n){return vl(n,function(e){return e})||[]},only:function(n){if(!rp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ot.Component=Ro;ot.Fragment=Ky;ot.Profiler=Jy;ot.PureComponent=tp;ot.StrictMode=Zy;ot.Suspense=tS;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=lS;ot.act=Dv;ot.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Rv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=ip.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Lv.call(e,l)&&!Nv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:rl,type:n.type,key:r,ref:s,props:i,_owner:o}};ot.createContext=function(n){return n={$$typeof:jy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Qy,_context:n},n.Consumer=n};ot.createElement=Iv;ot.createFactory=function(n){var e=Iv.bind(null,n);return e.type=n,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(n){return{$$typeof:eS,render:n}};ot.isValidElement=rp;ot.lazy=function(n){return{$$typeof:iS,_payload:{_status:-1,_result:n},_init:aS}};ot.memo=function(n,e){return{$$typeof:nS,type:n,compare:e===void 0?null:e}};ot.startTransition=function(n){var e=gu.transition;gu.transition={};try{n()}finally{gu.transition=e}};ot.unstable_act=Dv;ot.useCallback=function(n,e){return kn.current.useCallback(n,e)};ot.useContext=function(n){return kn.current.useContext(n)};ot.useDebugValue=function(){};ot.useDeferredValue=function(n){return kn.current.useDeferredValue(n)};ot.useEffect=function(n,e){return kn.current.useEffect(n,e)};ot.useId=function(){return kn.current.useId()};ot.useImperativeHandle=function(n,e,t){return kn.current.useImperativeHandle(n,e,t)};ot.useInsertionEffect=function(n,e){return kn.current.useInsertionEffect(n,e)};ot.useLayoutEffect=function(n,e){return kn.current.useLayoutEffect(n,e)};ot.useMemo=function(n,e){return kn.current.useMemo(n,e)};ot.useReducer=function(n,e,t){return kn.current.useReducer(n,e,t)};ot.useRef=function(n){return kn.current.useRef(n)};ot.useState=function(n){return kn.current.useState(n)};ot.useSyncExternalStore=function(n,e,t){return kn.current.useSyncExternalStore(n,e,t)};ot.useTransition=function(){return kn.current.useTransition()};ot.version="18.3.1";Av.exports=ot;var pa=Av.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uS=pa,cS=Symbol.for("react.element"),fS=Symbol.for("react.fragment"),hS=Object.prototype.hasOwnProperty,dS=uS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,pS={key:!0,ref:!0,__self:!0,__source:!0};function Uv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)hS.call(e,i)&&!pS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:cS,type:n,key:s,ref:o,props:r,_owner:dS.current}}Sc.Fragment=fS;Sc.jsx=Uv;Sc.jsxs=Uv;Tv.exports=Sc;var Fv=Tv.exports;const vu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},mS="arcade-sdk",gS="arcade-host",Ov=2,ch=/^[a-z][a-z0-9-]{1,23}$/,kv=4096;let _u={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:vu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Om=!1,fh=new Set,hh="",dh=null,ma=!1,ph=null,sa=!1,xu="",oa=null;function os(n){window.parent!==window&&window.parent.postMessage({ns:mS,v:Ov,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==gS||e.v!==Ov||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(fh=new Set(e.owned.filter(t=>typeof t=="string"&&ch.test(t))),typeof e.saved=="string"&&e.saved.length<=kv&&(hh=e.saved),sa=e.store===!0,xu=typeof e.coin=="string"&&ch.test(e.coin)?e.coin:"",oa==null||oa(),oa=null):e.type==="continue"&&ma&&dh?(ma=!1,dh()):e.type==="pause"&&ph&&ph())});function vS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);oa=()=>{window.clearTimeout(t),e()},os({type:"hello"})})}const mn={ready(){Om||(Om=!0,os({type:"ready"}))},gameplayStart(){ma=!1,os({type:"gameplayStart"})},gameOver(n,e){ma=!e,os({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){_u=n},owns(n){return fh.has(n)},setOwnedForPreview(n){fh=new Set(n.filter(e=>ch.test(e)))},onContinue(n){dh=n},onPause(n){ph=n},hasStore(){return sa},hasContinue(){return sa&&xu!==""},openStore(){sa&&os({type:"store"})},offerContinue(){sa&&xu&&ma&&os({type:"store",item:xu})},loadSaved(){return hh},save(n){n.length>kv||(hh=n,os({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({..._u,stats:{..._u.stats},camera:[..._u.camera]}),writable:!1,configurable:!1});var Bv={exports:{}},si={},zv={exports:{}},Hv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(X,z){var $=X.length;X.push(z);e:for(;0<$;){var J=$-1>>>1,ve=X[J];if(0<r(ve,z))X[J]=z,X[$]=ve,$=J;else break e}}function t(X){return X.length===0?null:X[0]}function i(X){if(X.length===0)return null;var z=X[0],$=X.pop();if($!==z){X[0]=$;e:for(var J=0,ve=X.length,Ie=ve>>>1;J<Ie;){var ee=2*(J+1)-1,ae=X[ee],Se=ee+1,pe=X[Se];if(0>r(ae,$))Se<ve&&0>r(pe,ae)?(X[J]=pe,X[Se]=$,J=Se):(X[J]=ae,X[ee]=$,J=ee);else if(Se<ve&&0>r(pe,$))X[J]=pe,X[Se]=$,J=Se;else break e}}return z}function r(X,z){var $=X.sortIndex-z.sortIndex;return $!==0?$:X.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],f=1,h=null,c=3,p=!1,g=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(X){for(var z=t(u);z!==null;){if(z.callback===null)i(u);else if(z.startTime<=X)i(u),z.sortIndex=z.expirationTime,e(l,z);else break;z=t(u)}}function x(X){if(S=!1,y(X),!g)if(t(l)!==null)g=!0,W(E);else{var z=t(u);z!==null&&H(x,z.startTime-X)}}function E(X,z){g=!1,S&&(S=!1,d(M),M=-1),p=!0;var $=c;try{for(y(z),h=t(l);h!==null&&(!(h.expirationTime>z)||X&&!C());){var J=h.callback;if(typeof J=="function"){h.callback=null,c=h.priorityLevel;var ve=J(h.expirationTime<=z);z=n.unstable_now(),typeof ve=="function"?h.callback=ve:h===t(l)&&i(l),y(z)}else i(l);h=t(l)}if(h!==null)var Ie=!0;else{var ee=t(u);ee!==null&&H(x,ee.startTime-z),Ie=!1}return Ie}finally{h=null,c=$,p=!1}}var w=!1,v=null,M=-1,R=5,A=-1;function C(){return!(n.unstable_now()-A<R)}function D(){if(v!==null){var X=n.unstable_now();A=X;var z=!0;try{z=v(!0,X)}finally{z?B():(w=!1,v=null)}}else w=!1}var B;if(typeof m=="function")B=function(){m(D)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,F=N.port2;N.port1.onmessage=D,B=function(){F.postMessage(null)}}else B=function(){_(D,0)};function W(X){v=X,w||(w=!0,B())}function H(X,z){M=_(function(){X(n.unstable_now())},z)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(X){X.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,W(E))},n.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<X?Math.floor(1e3/X):5},n.unstable_getCurrentPriorityLevel=function(){return c},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(X){switch(c){case 1:case 2:case 3:var z=3;break;default:z=c}var $=c;c=z;try{return X()}finally{c=$}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(X,z){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var $=c;c=X;try{return z()}finally{c=$}},n.unstable_scheduleCallback=function(X,z,$){var J=n.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?J+$:J):$=J,X){case 1:var ve=-1;break;case 2:ve=250;break;case 5:ve=1073741823;break;case 4:ve=1e4;break;default:ve=5e3}return ve=$+ve,X={id:f++,callback:z,priorityLevel:X,startTime:$,expirationTime:ve,sortIndex:-1},$>J?(X.sortIndex=$,e(u,X),t(l)===null&&X===t(u)&&(S?(d(M),M=-1):S=!0,H(x,$-J))):(X.sortIndex=ve,e(l,X),g||p||(g=!0,W(E))),X},n.unstable_shouldYield=C,n.unstable_wrapCallback=function(X){var z=c;return function(){var $=c;c=z;try{return X.apply(this,arguments)}finally{c=$}}}})(Hv);zv.exports=Hv;var _S=zv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xS=pa,ri=_S;function xe(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Gv=new Set,Pa={};function Es(n,e){ho(n,e),ho(n+"Capture",e)}function ho(n,e){for(Pa[n]=e,n=0;n<e.length;n++)Gv.add(e[n])}var hr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mh=Object.prototype.hasOwnProperty,yS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,km={},Bm={};function SS(n){return mh.call(Bm,n)?!0:mh.call(km,n)?!1:yS.test(n)?Bm[n]=!0:(km[n]=!0,!1)}function MS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function ES(n,e,t,i){if(e===null||typeof e>"u"||MS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){fn[n]=new Bn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];fn[e]=new Bn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){fn[n]=new Bn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){fn[n]=new Bn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){fn[n]=new Bn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){fn[n]=new Bn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){fn[n]=new Bn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){fn[n]=new Bn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){fn[n]=new Bn(n,5,!1,n.toLowerCase(),null,!1,!1)});var sp=/[\-:]([a-z])/g;function op(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(sp,op);fn[e]=new Bn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(sp,op);fn[e]=new Bn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(sp,op);fn[e]=new Bn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){fn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){fn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!0,!0)});function ap(n,e,t,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ES(e,t,r,i)&&(t=null),i||r===null?SS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var vr=xS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_l=Symbol.for("react.element"),Ys=Symbol.for("react.portal"),qs=Symbol.for("react.fragment"),lp=Symbol.for("react.strict_mode"),gh=Symbol.for("react.profiler"),Vv=Symbol.for("react.provider"),Wv=Symbol.for("react.context"),up=Symbol.for("react.forward_ref"),vh=Symbol.for("react.suspense"),_h=Symbol.for("react.suspense_list"),cp=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),Xv=Symbol.for("react.offscreen"),zm=Symbol.iterator;function Uo(n){return n===null||typeof n!="object"?null:(n=zm&&n[zm]||n["@@iterator"],typeof n=="function"?n:null)}var kt=Object.assign,Yc;function aa(n){if(Yc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Yc=e&&e[1]||""}return`
`+Yc+n}var qc=!1;function $c(n,e){if(!n||qc)return"";qc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{qc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?aa(n):""}function wS(n){switch(n.tag){case 5:return aa(n.type);case 16:return aa("Lazy");case 13:return aa("Suspense");case 19:return aa("SuspenseList");case 0:case 2:case 15:return n=$c(n.type,!1),n;case 11:return n=$c(n.type.render,!1),n;case 1:return n=$c(n.type,!0),n;default:return""}}function xh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case qs:return"Fragment";case Ys:return"Portal";case gh:return"Profiler";case lp:return"StrictMode";case vh:return"Suspense";case _h:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Wv:return(n.displayName||"Context")+".Consumer";case Vv:return(n._context.displayName||"Context")+".Provider";case up:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case cp:return e=n.displayName||null,e!==null?e:xh(n.type)||"Memo";case Rr:e=n._payload,n=n._init;try{return xh(n(e))}catch{}}return null}function TS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xh(e);case 8:return e===lp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Xr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Yv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function AS(n){var e=Yv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function xl(n){n._valueTracker||(n._valueTracker=AS(n))}function qv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Yv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function zu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function yh(n,e){var t=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Hm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Xr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function $v(n,e){e=e.checked,e!=null&&ap(n,"checked",e,!1)}function Sh(n,e){$v(n,e);var t=Xr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Mh(n,e.type,t):e.hasOwnProperty("defaultValue")&&Mh(n,e.type,Xr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Gm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Mh(n,e,t){(e!=="number"||zu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var la=Array.isArray;function so(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Xr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Eh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Vm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(xe(92));if(la(t)){if(1<t.length)throw Error(xe(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Xr(t)}}function Kv(n,e){var t=Xr(e.value),i=Xr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Wm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Zv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Zv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var yl,Jv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(yl=yl||document.createElement("div"),yl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=yl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function La(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ga={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},bS=["Webkit","ms","Moz","O"];Object.keys(ga).forEach(function(n){bS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ga[e]=ga[n]})});function Qv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ga.hasOwnProperty(n)&&ga[n]?(""+e).trim():e+"px"}function jv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Qv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var RS=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Th(n,e){if(e){if(RS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function Ah(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bh=null;function fp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Rh=null,oo=null,ao=null;function Xm(n){if(n=al(n)){if(typeof Rh!="function")throw Error(xe(280));var e=n.stateNode;e&&(e=Ac(e),Rh(n.stateNode,n.type,e))}}function e_(n){oo?ao?ao.push(n):ao=[n]:oo=n}function t_(){if(oo){var n=oo,e=ao;if(ao=oo=null,Xm(n),e)for(n=0;n<e.length;n++)Xm(e[n])}}function n_(n,e){return n(e)}function i_(){}var Kc=!1;function r_(n,e,t){if(Kc)return n(e,t);Kc=!0;try{return n_(n,e,t)}finally{Kc=!1,(oo!==null||ao!==null)&&(i_(),t_())}}function Na(n,e){var t=n.stateNode;if(t===null)return null;var i=Ac(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(xe(231,e,typeof t));return t}var Ch=!1;if(hr)try{var Fo={};Object.defineProperty(Fo,"passive",{get:function(){Ch=!0}}),window.addEventListener("test",Fo,Fo),window.removeEventListener("test",Fo,Fo)}catch{Ch=!1}function CS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(f){this.onError(f)}}var va=!1,Hu=null,Gu=!1,Ph=null,PS={onError:function(n){va=!0,Hu=n}};function LS(n,e,t,i,r,s,o,a,l){va=!1,Hu=null,CS.apply(PS,arguments)}function NS(n,e,t,i,r,s,o,a,l){if(LS.apply(this,arguments),va){if(va){var u=Hu;va=!1,Hu=null}else throw Error(xe(198));Gu||(Gu=!0,Ph=u)}}function ws(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function s_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Ym(n){if(ws(n)!==n)throw Error(xe(188))}function IS(n){var e=n.alternate;if(!e){if(e=ws(n),e===null)throw Error(xe(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Ym(r),n;if(s===i)return Ym(r),e;s=s.sibling}throw Error(xe(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(xe(189))}}if(t.alternate!==i)throw Error(xe(190))}if(t.tag!==3)throw Error(xe(188));return t.stateNode.current===t?n:e}function o_(n){return n=IS(n),n!==null?a_(n):null}function a_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=a_(n);if(e!==null)return e;n=n.sibling}return null}var l_=ri.unstable_scheduleCallback,qm=ri.unstable_cancelCallback,DS=ri.unstable_shouldYield,US=ri.unstable_requestPaint,zt=ri.unstable_now,FS=ri.unstable_getCurrentPriorityLevel,hp=ri.unstable_ImmediatePriority,u_=ri.unstable_UserBlockingPriority,Vu=ri.unstable_NormalPriority,OS=ri.unstable_LowPriority,c_=ri.unstable_IdlePriority,Mc=null,Yi=null;function kS(n){if(Yi&&typeof Yi.onCommitFiberRoot=="function")try{Yi.onCommitFiberRoot(Mc,n,void 0,(n.current.flags&128)===128)}catch{}}var Li=Math.clz32?Math.clz32:HS,BS=Math.log,zS=Math.LN2;function HS(n){return n>>>=0,n===0?32:31-(BS(n)/zS|0)|0}var Sl=64,Ml=4194304;function ua(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Wu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ua(a):(s&=o,s!==0&&(i=ua(s)))}else o=t&~r,o!==0?i=ua(o):s!==0&&(i=ua(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Li(e),r=1<<t,i|=n[t],e&=~r;return i}function GS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function VS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Li(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=GS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Lh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function f_(){var n=Sl;return Sl<<=1,!(Sl&4194240)&&(Sl=64),n}function Zc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function sl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Li(e),n[e]=t}function WS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Li(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function dp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Li(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Et=0;function h_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var d_,pp,p_,m_,g_,Nh=!1,El=[],Or=null,kr=null,Br=null,Ia=new Map,Da=new Map,Lr=[],XS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $m(n,e){switch(n){case"focusin":case"focusout":Or=null;break;case"dragenter":case"dragleave":kr=null;break;case"mouseover":case"mouseout":Br=null;break;case"pointerover":case"pointerout":Ia.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Da.delete(e.pointerId)}}function Oo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=al(e),e!==null&&pp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function YS(n,e,t,i,r){switch(e){case"focusin":return Or=Oo(Or,n,e,t,i,r),!0;case"dragenter":return kr=Oo(kr,n,e,t,i,r),!0;case"mouseover":return Br=Oo(Br,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ia.set(s,Oo(Ia.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Da.set(s,Oo(Da.get(s)||null,n,e,t,i,r)),!0}return!1}function v_(n){var e=cs(n.target);if(e!==null){var t=ws(e);if(t!==null){if(e=t.tag,e===13){if(e=s_(t),e!==null){n.blockedOn=e,g_(n.priority,function(){p_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function yu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Ih(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);bh=i,t.target.dispatchEvent(i),bh=null}else return e=al(t),e!==null&&pp(e),n.blockedOn=t,!1;e.shift()}return!0}function Km(n,e,t){yu(n)&&t.delete(e)}function qS(){Nh=!1,Or!==null&&yu(Or)&&(Or=null),kr!==null&&yu(kr)&&(kr=null),Br!==null&&yu(Br)&&(Br=null),Ia.forEach(Km),Da.forEach(Km)}function ko(n,e){n.blockedOn===e&&(n.blockedOn=null,Nh||(Nh=!0,ri.unstable_scheduleCallback(ri.unstable_NormalPriority,qS)))}function Ua(n){function e(r){return ko(r,n)}if(0<El.length){ko(El[0],n);for(var t=1;t<El.length;t++){var i=El[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Or!==null&&ko(Or,n),kr!==null&&ko(kr,n),Br!==null&&ko(Br,n),Ia.forEach(e),Da.forEach(e),t=0;t<Lr.length;t++)i=Lr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Lr.length&&(t=Lr[0],t.blockedOn===null);)v_(t),t.blockedOn===null&&Lr.shift()}var lo=vr.ReactCurrentBatchConfig,Xu=!0;function $S(n,e,t,i){var r=Et,s=lo.transition;lo.transition=null;try{Et=1,mp(n,e,t,i)}finally{Et=r,lo.transition=s}}function KS(n,e,t,i){var r=Et,s=lo.transition;lo.transition=null;try{Et=4,mp(n,e,t,i)}finally{Et=r,lo.transition=s}}function mp(n,e,t,i){if(Xu){var r=Ih(n,e,t,i);if(r===null)af(n,e,i,Yu,t),$m(n,i);else if(YS(r,n,e,t,i))i.stopPropagation();else if($m(n,i),e&4&&-1<XS.indexOf(n)){for(;r!==null;){var s=al(r);if(s!==null&&d_(s),s=Ih(n,e,t,i),s===null&&af(n,e,i,Yu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else af(n,e,i,null,t)}}var Yu=null;function Ih(n,e,t,i){if(Yu=null,n=fp(i),n=cs(n),n!==null)if(e=ws(n),e===null)n=null;else if(t=e.tag,t===13){if(n=s_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Yu=n,null}function __(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(FS()){case hp:return 1;case u_:return 4;case Vu:case OS:return 16;case c_:return 536870912;default:return 16}default:return 16}}var Ir=null,gp=null,Su=null;function x_(){if(Su)return Su;var n,e=gp,t=e.length,i,r="value"in Ir?Ir.value:Ir.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Su=r.slice(n,1<i?1-i:void 0)}function Mu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function wl(){return!0}function Zm(){return!1}function oi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?wl:Zm,this.isPropagationStopped=Zm,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),e}var Co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vp=oi(Co),ol=kt({},Co,{view:0,detail:0}),ZS=oi(ol),Jc,Qc,Bo,Ec=kt({},ol,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_p,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Bo&&(Bo&&n.type==="mousemove"?(Jc=n.screenX-Bo.screenX,Qc=n.screenY-Bo.screenY):Qc=Jc=0,Bo=n),Jc)},movementY:function(n){return"movementY"in n?n.movementY:Qc}}),Jm=oi(Ec),JS=kt({},Ec,{dataTransfer:0}),QS=oi(JS),jS=kt({},ol,{relatedTarget:0}),jc=oi(jS),eM=kt({},Co,{animationName:0,elapsedTime:0,pseudoElement:0}),tM=oi(eM),nM=kt({},Co,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),iM=oi(nM),rM=kt({},Co,{data:0}),Qm=oi(rM),sM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},aM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=aM[n])?!!e[n]:!1}function _p(){return lM}var uM=kt({},ol,{key:function(n){if(n.key){var e=sM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Mu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?oM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_p,charCode:function(n){return n.type==="keypress"?Mu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Mu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),cM=oi(uM),fM=kt({},Ec,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jm=oi(fM),hM=kt({},ol,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_p}),dM=oi(hM),pM=kt({},Co,{propertyName:0,elapsedTime:0,pseudoElement:0}),mM=oi(pM),gM=kt({},Ec,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),vM=oi(gM),_M=[9,13,27,32],xp=hr&&"CompositionEvent"in window,_a=null;hr&&"documentMode"in document&&(_a=document.documentMode);var xM=hr&&"TextEvent"in window&&!_a,y_=hr&&(!xp||_a&&8<_a&&11>=_a),e0=" ",t0=!1;function S_(n,e){switch(n){case"keyup":return _M.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function M_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var $s=!1;function yM(n,e){switch(n){case"compositionend":return M_(e);case"keypress":return e.which!==32?null:(t0=!0,e0);case"textInput":return n=e.data,n===e0&&t0?null:n;default:return null}}function SM(n,e){if($s)return n==="compositionend"||!xp&&S_(n,e)?(n=x_(),Su=gp=Ir=null,$s=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return y_&&e.locale!=="ko"?null:e.data;default:return null}}var MM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function n0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!MM[n.type]:e==="textarea"}function E_(n,e,t,i){e_(i),e=qu(e,"onChange"),0<e.length&&(t=new vp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var xa=null,Fa=null;function EM(n){D_(n,0)}function wc(n){var e=Js(n);if(qv(e))return n}function wM(n,e){if(n==="change")return e}var w_=!1;if(hr){var ef;if(hr){var tf="oninput"in document;if(!tf){var i0=document.createElement("div");i0.setAttribute("oninput","return;"),tf=typeof i0.oninput=="function"}ef=tf}else ef=!1;w_=ef&&(!document.documentMode||9<document.documentMode)}function r0(){xa&&(xa.detachEvent("onpropertychange",T_),Fa=xa=null)}function T_(n){if(n.propertyName==="value"&&wc(Fa)){var e=[];E_(e,Fa,n,fp(n)),r_(EM,e)}}function TM(n,e,t){n==="focusin"?(r0(),xa=e,Fa=t,xa.attachEvent("onpropertychange",T_)):n==="focusout"&&r0()}function AM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return wc(Fa)}function bM(n,e){if(n==="click")return wc(e)}function RM(n,e){if(n==="input"||n==="change")return wc(e)}function CM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Di=typeof Object.is=="function"?Object.is:CM;function Oa(n,e){if(Di(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!mh.call(e,r)||!Di(n[r],e[r]))return!1}return!0}function s0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function o0(n,e){var t=s0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=s0(t)}}function A_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?A_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function b_(){for(var n=window,e=zu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=zu(n.document)}return e}function yp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function PM(n){var e=b_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&A_(t.ownerDocument.documentElement,t)){if(i!==null&&yp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=o0(t,s);var o=o0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var LM=hr&&"documentMode"in document&&11>=document.documentMode,Ks=null,Dh=null,ya=null,Uh=!1;function a0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Uh||Ks==null||Ks!==zu(i)||(i=Ks,"selectionStart"in i&&yp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ya&&Oa(ya,i)||(ya=i,i=qu(Dh,"onSelect"),0<i.length&&(e=new vp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ks)))}function Tl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Zs={animationend:Tl("Animation","AnimationEnd"),animationiteration:Tl("Animation","AnimationIteration"),animationstart:Tl("Animation","AnimationStart"),transitionend:Tl("Transition","TransitionEnd")},nf={},R_={};hr&&(R_=document.createElement("div").style,"AnimationEvent"in window||(delete Zs.animationend.animation,delete Zs.animationiteration.animation,delete Zs.animationstart.animation),"TransitionEvent"in window||delete Zs.transitionend.transition);function Tc(n){if(nf[n])return nf[n];if(!Zs[n])return n;var e=Zs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in R_)return nf[n]=e[t];return n}var C_=Tc("animationend"),P_=Tc("animationiteration"),L_=Tc("animationstart"),N_=Tc("transitionend"),I_=new Map,l0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $r(n,e){I_.set(n,e),Es(e,[n])}for(var rf=0;rf<l0.length;rf++){var sf=l0[rf],NM=sf.toLowerCase(),IM=sf[0].toUpperCase()+sf.slice(1);$r(NM,"on"+IM)}$r(C_,"onAnimationEnd");$r(P_,"onAnimationIteration");$r(L_,"onAnimationStart");$r("dblclick","onDoubleClick");$r("focusin","onFocus");$r("focusout","onBlur");$r(N_,"onTransitionEnd");ho("onMouseEnter",["mouseout","mouseover"]);ho("onMouseLeave",["mouseout","mouseover"]);ho("onPointerEnter",["pointerout","pointerover"]);ho("onPointerLeave",["pointerout","pointerover"]);Es("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Es("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Es("onBeforeInput",["compositionend","keypress","textInput","paste"]);Es("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),DM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ca));function u0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,NS(i,e,void 0,n),n.currentTarget=null}function D_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;u0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;u0(r,a,u),s=l}}}if(Gu)throw n=Ph,Gu=!1,Ph=null,n}function Ct(n,e){var t=e[zh];t===void 0&&(t=e[zh]=new Set);var i=n+"__bubble";t.has(i)||(U_(e,n,2,!1),t.add(i))}function of(n,e,t){var i=0;e&&(i|=4),U_(t,n,i,e)}var Al="_reactListening"+Math.random().toString(36).slice(2);function ka(n){if(!n[Al]){n[Al]=!0,Gv.forEach(function(t){t!=="selectionchange"&&(DM.has(t)||of(t,!1,n),of(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Al]||(e[Al]=!0,of("selectionchange",!1,e))}}function U_(n,e,t,i){switch(__(e)){case 1:var r=$S;break;case 4:r=KS;break;default:r=mp}t=r.bind(null,e,t,n),r=void 0,!Ch||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function af(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=cs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}r_(function(){var u=s,f=fp(t),h=[];e:{var c=I_.get(n);if(c!==void 0){var p=vp,g=n;switch(n){case"keypress":if(Mu(t)===0)break e;case"keydown":case"keyup":p=cM;break;case"focusin":g="focus",p=jc;break;case"focusout":g="blur",p=jc;break;case"beforeblur":case"afterblur":p=jc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Jm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=QS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=dM;break;case C_:case P_:case L_:p=tM;break;case N_:p=mM;break;case"scroll":p=ZS;break;case"wheel":p=vM;break;case"copy":case"cut":case"paste":p=iM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=jm}var S=(e&4)!==0,_=!S&&n==="scroll",d=S?c!==null?c+"Capture":null:c;S=[];for(var m=u,y;m!==null;){y=m;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,d!==null&&(x=Na(m,d),x!=null&&S.push(Ba(m,x,y)))),_)break;m=m.return}0<S.length&&(c=new p(c,g,null,t,f),h.push({event:c,listeners:S}))}}if(!(e&7)){e:{if(c=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",c&&t!==bh&&(g=t.relatedTarget||t.fromElement)&&(cs(g)||g[dr]))break e;if((p||c)&&(c=f.window===f?f:(c=f.ownerDocument)?c.defaultView||c.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?cs(g):null,g!==null&&(_=ws(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(S=Jm,x="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(S=jm,x="onPointerLeave",d="onPointerEnter",m="pointer"),_=p==null?c:Js(p),y=g==null?c:Js(g),c=new S(x,m+"leave",p,t,f),c.target=_,c.relatedTarget=y,x=null,cs(f)===u&&(S=new S(d,m+"enter",g,t,f),S.target=y,S.relatedTarget=_,x=S),_=x,p&&g)t:{for(S=p,d=g,m=0,y=S;y;y=bs(y))m++;for(y=0,x=d;x;x=bs(x))y++;for(;0<m-y;)S=bs(S),m--;for(;0<y-m;)d=bs(d),y--;for(;m--;){if(S===d||d!==null&&S===d.alternate)break t;S=bs(S),d=bs(d)}S=null}else S=null;p!==null&&c0(h,c,p,S,!1),g!==null&&_!==null&&c0(h,_,g,S,!0)}}e:{if(c=u?Js(u):window,p=c.nodeName&&c.nodeName.toLowerCase(),p==="select"||p==="input"&&c.type==="file")var E=wM;else if(n0(c))if(w_)E=RM;else{E=AM;var w=TM}else(p=c.nodeName)&&p.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(E=bM);if(E&&(E=E(n,u))){E_(h,E,t,f);break e}w&&w(n,c,u),n==="focusout"&&(w=c._wrapperState)&&w.controlled&&c.type==="number"&&Mh(c,"number",c.value)}switch(w=u?Js(u):window,n){case"focusin":(n0(w)||w.contentEditable==="true")&&(Ks=w,Dh=u,ya=null);break;case"focusout":ya=Dh=Ks=null;break;case"mousedown":Uh=!0;break;case"contextmenu":case"mouseup":case"dragend":Uh=!1,a0(h,t,f);break;case"selectionchange":if(LM)break;case"keydown":case"keyup":a0(h,t,f)}var v;if(xp)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else $s?S_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(y_&&t.locale!=="ko"&&($s||M!=="onCompositionStart"?M==="onCompositionEnd"&&$s&&(v=x_()):(Ir=f,gp="value"in Ir?Ir.value:Ir.textContent,$s=!0)),w=qu(u,M),0<w.length&&(M=new Qm(M,n,null,t,f),h.push({event:M,listeners:w}),v?M.data=v:(v=M_(t),v!==null&&(M.data=v)))),(v=xM?yM(n,t):SM(n,t))&&(u=qu(u,"onBeforeInput"),0<u.length&&(f=new Qm("onBeforeInput","beforeinput",null,t,f),h.push({event:f,listeners:u}),f.data=v))}D_(h,e)})}function Ba(n,e,t){return{instance:n,listener:e,currentTarget:t}}function qu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Na(n,t),s!=null&&i.unshift(Ba(n,s,r)),s=Na(n,e),s!=null&&i.push(Ba(n,s,r))),n=n.return}return i}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function c0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Na(t,s),l!=null&&o.unshift(Ba(t,l,a))):r||(l=Na(t,s),l!=null&&o.push(Ba(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var UM=/\r\n?/g,FM=/\u0000|\uFFFD/g;function f0(n){return(typeof n=="string"?n:""+n).replace(UM,`
`).replace(FM,"")}function bl(n,e,t){if(e=f0(e),f0(n)!==e&&t)throw Error(xe(425))}function $u(){}var Fh=null,Oh=null;function kh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Bh=typeof setTimeout=="function"?setTimeout:void 0,OM=typeof clearTimeout=="function"?clearTimeout:void 0,h0=typeof Promise=="function"?Promise:void 0,kM=typeof queueMicrotask=="function"?queueMicrotask:typeof h0<"u"?function(n){return h0.resolve(null).then(n).catch(BM)}:Bh;function BM(n){setTimeout(function(){throw n})}function lf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ua(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ua(e)}function zr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function d0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Po=Math.random().toString(36).slice(2),Vi="__reactFiber$"+Po,za="__reactProps$"+Po,dr="__reactContainer$"+Po,zh="__reactEvents$"+Po,zM="__reactListeners$"+Po,HM="__reactHandles$"+Po;function cs(n){var e=n[Vi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[dr]||t[Vi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=d0(n);n!==null;){if(t=n[Vi])return t;n=d0(n)}return e}n=t,t=n.parentNode}return null}function al(n){return n=n[Vi]||n[dr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Js(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(xe(33))}function Ac(n){return n[za]||null}var Hh=[],Qs=-1;function Kr(n){return{current:n}}function Pt(n){0>Qs||(n.current=Hh[Qs],Hh[Qs]=null,Qs--)}function Rt(n,e){Qs++,Hh[Qs]=n.current,n.current=e}var Yr={},wn=Kr(Yr),Xn=Kr(!1),gs=Yr;function po(n,e){var t=n.type.contextTypes;if(!t)return Yr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Yn(n){return n=n.childContextTypes,n!=null}function Ku(){Pt(Xn),Pt(wn)}function p0(n,e,t){if(wn.current!==Yr)throw Error(xe(168));Rt(wn,e),Rt(Xn,t)}function F_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(xe(108,TS(n)||"Unknown",r));return kt({},t,i)}function Zu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Yr,gs=wn.current,Rt(wn,n),Rt(Xn,Xn.current),!0}function m0(n,e,t){var i=n.stateNode;if(!i)throw Error(xe(169));t?(n=F_(n,e,gs),i.__reactInternalMemoizedMergedChildContext=n,Pt(Xn),Pt(wn),Rt(wn,n)):Pt(Xn),Rt(Xn,t)}var rr=null,bc=!1,uf=!1;function O_(n){rr===null?rr=[n]:rr.push(n)}function GM(n){bc=!0,O_(n)}function Zr(){if(!uf&&rr!==null){uf=!0;var n=0,e=Et;try{var t=rr;for(Et=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}rr=null,bc=!1}catch(r){throw rr!==null&&(rr=rr.slice(n+1)),l_(hp,Zr),r}finally{Et=e,uf=!1}}return null}var js=[],eo=0,Ju=null,Qu=0,ui=[],ci=0,vs=null,or=1,ar="";function as(n,e){js[eo++]=Qu,js[eo++]=Ju,Ju=n,Qu=e}function k_(n,e,t){ui[ci++]=or,ui[ci++]=ar,ui[ci++]=vs,vs=n;var i=or;n=ar;var r=32-Li(i)-1;i&=~(1<<r),t+=1;var s=32-Li(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,or=1<<32-Li(e)+r|t<<r|i,ar=s+n}else or=1<<s|t<<r|i,ar=n}function Sp(n){n.return!==null&&(as(n,1),k_(n,1,0))}function Mp(n){for(;n===Ju;)Ju=js[--eo],js[eo]=null,Qu=js[--eo],js[eo]=null;for(;n===vs;)vs=ui[--ci],ui[ci]=null,ar=ui[--ci],ui[ci]=null,or=ui[--ci],ui[ci]=null}var ii=null,ti=null,Nt=!1,bi=null;function B_(n,e){var t=hi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function g0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ii=n,ti=zr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ii=n,ti=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=vs!==null?{id:or,overflow:ar}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=hi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ii=n,ti=null,!0):!1;default:return!1}}function Gh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Vh(n){if(Nt){var e=ti;if(e){var t=e;if(!g0(n,e)){if(Gh(n))throw Error(xe(418));e=zr(t.nextSibling);var i=ii;e&&g0(n,e)?B_(i,t):(n.flags=n.flags&-4097|2,Nt=!1,ii=n)}}else{if(Gh(n))throw Error(xe(418));n.flags=n.flags&-4097|2,Nt=!1,ii=n}}}function v0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ii=n}function Rl(n){if(n!==ii)return!1;if(!Nt)return v0(n),Nt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!kh(n.type,n.memoizedProps)),e&&(e=ti)){if(Gh(n))throw z_(),Error(xe(418));for(;e;)B_(n,e),e=zr(e.nextSibling)}if(v0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(xe(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ti=zr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ti=null}}else ti=ii?zr(n.stateNode.nextSibling):null;return!0}function z_(){for(var n=ti;n;)n=zr(n.nextSibling)}function mo(){ti=ii=null,Nt=!1}function Ep(n){bi===null?bi=[n]:bi.push(n)}var VM=vr.ReactCurrentBatchConfig;function zo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(xe(309));var i=t.stateNode}if(!i)throw Error(xe(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(xe(284));if(!t._owner)throw Error(xe(290,n))}return n}function Cl(n,e){throw n=Object.prototype.toString.call(e),Error(xe(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function _0(n){var e=n._init;return e(n._payload)}function H_(n){function e(d,m){if(n){var y=d.deletions;y===null?(d.deletions=[m],d.flags|=16):y.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=Wr(d,m),d.index=0,d.sibling=null,d}function s(d,m,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<m?(d.flags|=2,m):y):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,m,y,x){return m===null||m.tag!==6?(m=gf(y,d.mode,x),m.return=d,m):(m=r(m,y),m.return=d,m)}function l(d,m,y,x){var E=y.type;return E===qs?f(d,m,y.props.children,x,y.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Rr&&_0(E)===m.type)?(x=r(m,y.props),x.ref=zo(d,m,y),x.return=d,x):(x=Cu(y.type,y.key,y.props,null,d.mode,x),x.ref=zo(d,m,y),x.return=d,x)}function u(d,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=vf(y,d.mode,x),m.return=d,m):(m=r(m,y.children||[]),m.return=d,m)}function f(d,m,y,x,E){return m===null||m.tag!==7?(m=ps(y,d.mode,x,E),m.return=d,m):(m=r(m,y),m.return=d,m)}function h(d,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=gf(""+m,d.mode,y),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case _l:return y=Cu(m.type,m.key,m.props,null,d.mode,y),y.ref=zo(d,null,m),y.return=d,y;case Ys:return m=vf(m,d.mode,y),m.return=d,m;case Rr:var x=m._init;return h(d,x(m._payload),y)}if(la(m)||Uo(m))return m=ps(m,d.mode,y,null),m.return=d,m;Cl(d,m)}return null}function c(d,m,y,x){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(d,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _l:return y.key===E?l(d,m,y,x):null;case Ys:return y.key===E?u(d,m,y,x):null;case Rr:return E=y._init,c(d,m,E(y._payload),x)}if(la(y)||Uo(y))return E!==null?null:f(d,m,y,x,null);Cl(d,y)}return null}function p(d,m,y,x,E){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(y)||null,a(m,d,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case _l:return d=d.get(x.key===null?y:x.key)||null,l(m,d,x,E);case Ys:return d=d.get(x.key===null?y:x.key)||null,u(m,d,x,E);case Rr:var w=x._init;return p(d,m,y,w(x._payload),E)}if(la(x)||Uo(x))return d=d.get(y)||null,f(m,d,x,E,null);Cl(m,x)}return null}function g(d,m,y,x){for(var E=null,w=null,v=m,M=m=0,R=null;v!==null&&M<y.length;M++){v.index>M?(R=v,v=null):R=v.sibling;var A=c(d,v,y[M],x);if(A===null){v===null&&(v=R);break}n&&v&&A.alternate===null&&e(d,v),m=s(A,m,M),w===null?E=A:w.sibling=A,w=A,v=R}if(M===y.length)return t(d,v),Nt&&as(d,M),E;if(v===null){for(;M<y.length;M++)v=h(d,y[M],x),v!==null&&(m=s(v,m,M),w===null?E=v:w.sibling=v,w=v);return Nt&&as(d,M),E}for(v=i(d,v);M<y.length;M++)R=p(v,d,M,y[M],x),R!==null&&(n&&R.alternate!==null&&v.delete(R.key===null?M:R.key),m=s(R,m,M),w===null?E=R:w.sibling=R,w=R);return n&&v.forEach(function(C){return e(d,C)}),Nt&&as(d,M),E}function S(d,m,y,x){var E=Uo(y);if(typeof E!="function")throw Error(xe(150));if(y=E.call(y),y==null)throw Error(xe(151));for(var w=E=null,v=m,M=m=0,R=null,A=y.next();v!==null&&!A.done;M++,A=y.next()){v.index>M?(R=v,v=null):R=v.sibling;var C=c(d,v,A.value,x);if(C===null){v===null&&(v=R);break}n&&v&&C.alternate===null&&e(d,v),m=s(C,m,M),w===null?E=C:w.sibling=C,w=C,v=R}if(A.done)return t(d,v),Nt&&as(d,M),E;if(v===null){for(;!A.done;M++,A=y.next())A=h(d,A.value,x),A!==null&&(m=s(A,m,M),w===null?E=A:w.sibling=A,w=A);return Nt&&as(d,M),E}for(v=i(d,v);!A.done;M++,A=y.next())A=p(v,d,M,A.value,x),A!==null&&(n&&A.alternate!==null&&v.delete(A.key===null?M:A.key),m=s(A,m,M),w===null?E=A:w.sibling=A,w=A);return n&&v.forEach(function(D){return e(d,D)}),Nt&&as(d,M),E}function _(d,m,y,x){if(typeof y=="object"&&y!==null&&y.type===qs&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case _l:e:{for(var E=y.key,w=m;w!==null;){if(w.key===E){if(E=y.type,E===qs){if(w.tag===7){t(d,w.sibling),m=r(w,y.props.children),m.return=d,d=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Rr&&_0(E)===w.type){t(d,w.sibling),m=r(w,y.props),m.ref=zo(d,w,y),m.return=d,d=m;break e}t(d,w);break}else e(d,w);w=w.sibling}y.type===qs?(m=ps(y.props.children,d.mode,x,y.key),m.return=d,d=m):(x=Cu(y.type,y.key,y.props,null,d.mode,x),x.ref=zo(d,m,y),x.return=d,d=x)}return o(d);case Ys:e:{for(w=y.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){t(d,m.sibling),m=r(m,y.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=vf(y,d.mode,x),m.return=d,d=m}return o(d);case Rr:return w=y._init,_(d,m,w(y._payload),x)}if(la(y))return g(d,m,y,x);if(Uo(y))return S(d,m,y,x);Cl(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(t(d,m.sibling),m=r(m,y),m.return=d,d=m):(t(d,m),m=gf(y,d.mode,x),m.return=d,d=m),o(d)):t(d,m)}return _}var go=H_(!0),G_=H_(!1),ju=Kr(null),ec=null,to=null,wp=null;function Tp(){wp=to=ec=null}function Ap(n){var e=ju.current;Pt(ju),n._currentValue=e}function Wh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function uo(n,e){ec=n,wp=to=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Gn=!0),n.firstContext=null)}function mi(n){var e=n._currentValue;if(wp!==n)if(n={context:n,memoizedValue:e,next:null},to===null){if(ec===null)throw Error(xe(308));to=n,ec.dependencies={lanes:0,firstContext:n}}else to=to.next=n;return e}var fs=null;function bp(n){fs===null?fs=[n]:fs.push(n)}function V_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,bp(e)):(t.next=r.next,r.next=t),e.interleaved=t,pr(n,i)}function pr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Cr=!1;function Rp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function W_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ur(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Hr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,_t&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,pr(n,t)}return r=i.interleaved,r===null?(e.next=e,bp(i)):(e.next=r.next,r.next=e),i.interleaved=e,pr(n,t)}function Eu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,dp(n,t)}}function x0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function tc(n,e,t,i){var r=n.updateQueue;Cr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var f=n.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,f=u=l=null,a=s;do{var c=a.lane,p=a.eventTime;if((i&c)===c){f!==null&&(f=f.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,S=a;switch(c=e,p=t,S.tag){case 1:if(g=S.payload,typeof g=="function"){h=g.call(p,h,c);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,c=typeof g=="function"?g.call(p,h,c):g,c==null)break e;h=kt({},h,c);break e;case 2:Cr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,c=r.effects,c===null?r.effects=[a]:c.push(a))}else p={eventTime:p,lane:c,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=p,l=h):f=f.next=p,o|=c;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;c=a,a=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(f===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);xs|=o,n.lanes=o,n.memoizedState=h}}function y0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(xe(191,r));r.call(i)}}}var ll={},qi=Kr(ll),Ha=Kr(ll),Ga=Kr(ll);function hs(n){if(n===ll)throw Error(xe(174));return n}function Cp(n,e){switch(Rt(Ga,e),Rt(Ha,n),Rt(qi,ll),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:wh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=wh(e,n)}Pt(qi),Rt(qi,e)}function vo(){Pt(qi),Pt(Ha),Pt(Ga)}function X_(n){hs(Ga.current);var e=hs(qi.current),t=wh(e,n.type);e!==t&&(Rt(Ha,n),Rt(qi,t))}function Pp(n){Ha.current===n&&(Pt(qi),Pt(Ha))}var Dt=Kr(0);function nc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var cf=[];function Lp(){for(var n=0;n<cf.length;n++)cf[n]._workInProgressVersionPrimary=null;cf.length=0}var wu=vr.ReactCurrentDispatcher,ff=vr.ReactCurrentBatchConfig,_s=0,Ot=null,$t=null,en=null,ic=!1,Sa=!1,Va=0,WM=0;function gn(){throw Error(xe(321))}function Np(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Di(n[t],e[t]))return!1;return!0}function Ip(n,e,t,i,r,s){if(_s=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,wu.current=n===null||n.memoizedState===null?$M:KM,n=t(i,r),Sa){s=0;do{if(Sa=!1,Va=0,25<=s)throw Error(xe(301));s+=1,en=$t=null,e.updateQueue=null,wu.current=ZM,n=t(i,r)}while(Sa)}if(wu.current=rc,e=$t!==null&&$t.next!==null,_s=0,en=$t=Ot=null,ic=!1,e)throw Error(xe(300));return n}function Dp(){var n=Va!==0;return Va=0,n}function zi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Ot.memoizedState=en=n:en=en.next=n,en}function gi(){if($t===null){var n=Ot.alternate;n=n!==null?n.memoizedState:null}else n=$t.next;var e=en===null?Ot.memoizedState:en.next;if(e!==null)en=e,$t=n;else{if(n===null)throw Error(xe(310));$t=n,n={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},en===null?Ot.memoizedState=en=n:en=en.next=n}return en}function Wa(n,e){return typeof e=="function"?e(n):e}function hf(n){var e=gi(),t=e.queue;if(t===null)throw Error(xe(311));t.lastRenderedReducer=n;var i=$t,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var f=u.lane;if((_s&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ot.lanes|=f,xs|=f}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Di(i,e.memoizedState)||(Gn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ot.lanes|=s,xs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function df(n){var e=gi(),t=e.queue;if(t===null)throw Error(xe(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Di(s,e.memoizedState)||(Gn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Y_(){}function q_(n,e){var t=Ot,i=gi(),r=e(),s=!Di(i.memoizedState,r);if(s&&(i.memoizedState=r,Gn=!0),i=i.queue,Up(Z_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||en!==null&&en.memoizedState.tag&1){if(t.flags|=2048,Xa(9,K_.bind(null,t,i,r,e),void 0,null),tn===null)throw Error(xe(349));_s&30||$_(t,e,r)}return r}function $_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function K_(n,e,t,i){e.value=t,e.getSnapshot=i,J_(e)&&Q_(n)}function Z_(n,e,t){return t(function(){J_(e)&&Q_(n)})}function J_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Di(n,t)}catch{return!0}}function Q_(n){var e=pr(n,1);e!==null&&Ni(e,n,1,-1)}function S0(n){var e=zi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wa,lastRenderedState:n},e.queue=n,n=n.dispatch=qM.bind(null,Ot,n),[e.memoizedState,n]}function Xa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function j_(){return gi().memoizedState}function Tu(n,e,t,i){var r=zi();Ot.flags|=n,r.memoizedState=Xa(1|e,t,void 0,i===void 0?null:i)}function Rc(n,e,t,i){var r=gi();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&Np(i,o.deps)){r.memoizedState=Xa(e,t,s,i);return}}Ot.flags|=n,r.memoizedState=Xa(1|e,t,s,i)}function M0(n,e){return Tu(8390656,8,n,e)}function Up(n,e){return Rc(2048,8,n,e)}function ex(n,e){return Rc(4,2,n,e)}function tx(n,e){return Rc(4,4,n,e)}function nx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function ix(n,e,t){return t=t!=null?t.concat([n]):null,Rc(4,4,nx.bind(null,e,n),t)}function Fp(){}function rx(n,e){var t=gi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Np(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function sx(n,e){var t=gi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Np(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function ox(n,e,t){return _s&21?(Di(t,e)||(t=f_(),Ot.lanes|=t,xs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Gn=!0),n.memoizedState=t)}function XM(n,e){var t=Et;Et=t!==0&&4>t?t:4,n(!0);var i=ff.transition;ff.transition={};try{n(!1),e()}finally{Et=t,ff.transition=i}}function ax(){return gi().memoizedState}function YM(n,e,t){var i=Vr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},lx(n))ux(e,t);else if(t=V_(n,e,t,i),t!==null){var r=In();Ni(t,n,i,r),cx(t,e,i)}}function qM(n,e,t){var i=Vr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(lx(n))ux(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Di(a,o)){var l=e.interleaved;l===null?(r.next=r,bp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=V_(n,e,r,i),t!==null&&(r=In(),Ni(t,n,i,r),cx(t,e,i))}}function lx(n){var e=n.alternate;return n===Ot||e!==null&&e===Ot}function ux(n,e){Sa=ic=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function cx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,dp(n,t)}}var rc={readContext:mi,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},$M={readContext:mi,useCallback:function(n,e){return zi().memoizedState=[n,e===void 0?null:e],n},useContext:mi,useEffect:M0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Tu(4194308,4,nx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Tu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Tu(4,2,n,e)},useMemo:function(n,e){var t=zi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=zi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=YM.bind(null,Ot,n),[i.memoizedState,n]},useRef:function(n){var e=zi();return n={current:n},e.memoizedState=n},useState:S0,useDebugValue:Fp,useDeferredValue:function(n){return zi().memoizedState=n},useTransition:function(){var n=S0(!1),e=n[0];return n=XM.bind(null,n[1]),zi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ot,r=zi();if(Nt){if(t===void 0)throw Error(xe(407));t=t()}else{if(t=e(),tn===null)throw Error(xe(349));_s&30||$_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,M0(Z_.bind(null,i,s,n),[n]),i.flags|=2048,Xa(9,K_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=zi(),e=tn.identifierPrefix;if(Nt){var t=ar,i=or;t=(i&~(1<<32-Li(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Va++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=WM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},KM={readContext:mi,useCallback:rx,useContext:mi,useEffect:Up,useImperativeHandle:ix,useInsertionEffect:ex,useLayoutEffect:tx,useMemo:sx,useReducer:hf,useRef:j_,useState:function(){return hf(Wa)},useDebugValue:Fp,useDeferredValue:function(n){var e=gi();return ox(e,$t.memoizedState,n)},useTransition:function(){var n=hf(Wa)[0],e=gi().memoizedState;return[n,e]},useMutableSource:Y_,useSyncExternalStore:q_,useId:ax,unstable_isNewReconciler:!1},ZM={readContext:mi,useCallback:rx,useContext:mi,useEffect:Up,useImperativeHandle:ix,useInsertionEffect:ex,useLayoutEffect:tx,useMemo:sx,useReducer:df,useRef:j_,useState:function(){return df(Wa)},useDebugValue:Fp,useDeferredValue:function(n){var e=gi();return $t===null?e.memoizedState=n:ox(e,$t.memoizedState,n)},useTransition:function(){var n=df(Wa)[0],e=gi().memoizedState;return[n,e]},useMutableSource:Y_,useSyncExternalStore:q_,useId:ax,unstable_isNewReconciler:!1};function Ti(n,e){if(n&&n.defaultProps){e=kt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Xh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:kt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Cc={isMounted:function(n){return(n=n._reactInternals)?ws(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=In(),r=Vr(n),s=ur(i,r);s.payload=e,t!=null&&(s.callback=t),e=Hr(n,s,r),e!==null&&(Ni(e,n,r,i),Eu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=In(),r=Vr(n),s=ur(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Hr(n,s,r),e!==null&&(Ni(e,n,r,i),Eu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=In(),i=Vr(n),r=ur(t,i);r.tag=2,e!=null&&(r.callback=e),e=Hr(n,r,i),e!==null&&(Ni(e,n,i,t),Eu(e,n,i))}};function E0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Oa(t,i)||!Oa(r,s):!0}function fx(n,e,t){var i=!1,r=Yr,s=e.contextType;return typeof s=="object"&&s!==null?s=mi(s):(r=Yn(e)?gs:wn.current,i=e.contextTypes,s=(i=i!=null)?po(n,r):Yr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Cc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function w0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Cc.enqueueReplaceState(e,e.state,null)}function Yh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Rp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=mi(s):(s=Yn(e)?gs:wn.current,r.context=po(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Xh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Cc.enqueueReplaceState(r,r.state,null),tc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function _o(n,e){try{var t="",i=e;do t+=wS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function pf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function qh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var JM=typeof WeakMap=="function"?WeakMap:Map;function hx(n,e,t){t=ur(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){oc||(oc=!0,id=i),qh(n,e)},t}function dx(n,e,t){t=ur(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){qh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){qh(n,e),typeof i!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function T0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new JM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=f1.bind(null,n,e,t),e.then(n,n))}function A0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function b0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=ur(-1,1),e.tag=2,Hr(t,e,1))),t.lanes|=1),n)}var QM=vr.ReactCurrentOwner,Gn=!1;function Ln(n,e,t,i){e.child=n===null?G_(e,null,t,i):go(e,n.child,t,i)}function R0(n,e,t,i,r){t=t.render;var s=e.ref;return uo(e,r),i=Ip(n,e,t,i,s,r),t=Dp(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,mr(n,e,r)):(Nt&&t&&Sp(e),e.flags|=1,Ln(n,e,i,r),e.child)}function C0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Wp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,px(n,e,s,i,r)):(n=Cu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Oa,t(o,i)&&n.ref===e.ref)return mr(n,e,r)}return e.flags|=1,n=Wr(s,i),n.ref=e.ref,n.return=e,e.child=n}function px(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Oa(s,i)&&n.ref===e.ref)if(Gn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Gn=!0);else return e.lanes=n.lanes,mr(n,e,r)}return $h(n,e,t,i,r)}function mx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(io,Qn),Qn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Rt(io,Qn),Qn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Rt(io,Qn),Qn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Rt(io,Qn),Qn|=i;return Ln(n,e,r,t),e.child}function gx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function $h(n,e,t,i,r){var s=Yn(t)?gs:wn.current;return s=po(e,s),uo(e,r),t=Ip(n,e,t,i,s,r),i=Dp(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,mr(n,e,r)):(Nt&&i&&Sp(e),e.flags|=1,Ln(n,e,t,r),e.child)}function P0(n,e,t,i,r){if(Yn(t)){var s=!0;Zu(e)}else s=!1;if(uo(e,r),e.stateNode===null)Au(n,e),fx(e,t,i),Yh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=mi(u):(u=Yn(t)?gs:wn.current,u=po(e,u));var f=t.getDerivedStateFromProps,h=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&w0(e,o,i,u),Cr=!1;var c=e.memoizedState;o.state=c,tc(e,i,o,r),l=e.memoizedState,a!==i||c!==l||Xn.current||Cr?(typeof f=="function"&&(Xh(e,t,f,i),l=e.memoizedState),(a=Cr||E0(e,t,a,i,c,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,W_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ti(e.type,a),o.props=u,h=e.pendingProps,c=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=mi(l):(l=Yn(t)?gs:wn.current,l=po(e,l));var p=t.getDerivedStateFromProps;(f=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||c!==l)&&w0(e,o,i,l),Cr=!1,c=e.memoizedState,o.state=c,tc(e,i,o,r);var g=e.memoizedState;a!==h||c!==g||Xn.current||Cr?(typeof p=="function"&&(Xh(e,t,p,i),g=e.memoizedState),(u=Cr||E0(e,t,u,i,c,g,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&c===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&c===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&c===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&c===n.memoizedState||(e.flags|=1024),i=!1)}return Kh(n,e,t,i,s,r)}function Kh(n,e,t,i,r,s){gx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&m0(e,t,!1),mr(n,e,s);i=e.stateNode,QM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=go(e,n.child,null,s),e.child=go(e,null,a,s)):Ln(n,e,a,s),e.memoizedState=i.state,r&&m0(e,t,!0),e.child}function vx(n){var e=n.stateNode;e.pendingContext?p0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&p0(n,e.context,!1),Cp(n,e.containerInfo)}function L0(n,e,t,i,r){return mo(),Ep(r),e.flags|=256,Ln(n,e,t,i),e.child}var Zh={dehydrated:null,treeContext:null,retryLane:0};function Jh(n){return{baseLanes:n,cachePool:null,transitions:null}}function _x(n,e,t){var i=e.pendingProps,r=Dt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Rt(Dt,r&1),n===null)return Vh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Nc(o,i,0,null),n=ps(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Jh(t),e.memoizedState=Zh,n):Op(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return jM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Wr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Wr(a,s):(s=ps(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Jh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Zh,i}return s=n.child,n=s.sibling,i=Wr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Op(n,e){return e=Nc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Pl(n,e,t,i){return i!==null&&Ep(i),go(e,n.child,null,t),n=Op(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function jM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=pf(Error(xe(422))),Pl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Nc({mode:"visible",children:i.children},r,0,null),s=ps(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&go(e,n.child,null,o),e.child.memoizedState=Jh(o),e.memoizedState=Zh,s);if(!(e.mode&1))return Pl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(xe(419)),i=pf(s,i,void 0),Pl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Gn||a){if(i=tn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,pr(n,r),Ni(i,n,r,-1))}return Vp(),i=pf(Error(xe(421))),Pl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=h1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ti=zr(r.nextSibling),ii=e,Nt=!0,bi=null,n!==null&&(ui[ci++]=or,ui[ci++]=ar,ui[ci++]=vs,or=n.id,ar=n.overflow,vs=e),e=Op(e,i.children),e.flags|=4096,e)}function N0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Wh(n.return,e,t)}function mf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function xx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Ln(n,e,i.children,t),i=Dt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&N0(n,t,e);else if(n.tag===19)N0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Rt(Dt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&nc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),mf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&nc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}mf(e,!0,t,null,s);break;case"together":mf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Au(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function mr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),xs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(xe(153));if(e.child!==null){for(n=e.child,t=Wr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Wr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function e1(n,e,t){switch(e.tag){case 3:vx(e),mo();break;case 5:X_(e);break;case 1:Yn(e.type)&&Zu(e);break;case 4:Cp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(ju,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Dt,Dt.current&1),e.flags|=128,null):t&e.child.childLanes?_x(n,e,t):(Rt(Dt,Dt.current&1),n=mr(n,e,t),n!==null?n.sibling:null);Rt(Dt,Dt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return xx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,mx(n,e,t)}return mr(n,e,t)}var yx,Qh,Sx,Mx;yx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Qh=function(){};Sx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,hs(qi.current);var s=null;switch(t){case"input":r=yh(n,r),i=yh(n,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=Eh(n,r),i=Eh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=$u)}Th(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Pa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Pa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Ct("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Mx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ho(n,e){if(!Nt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function vn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function t1(n,e,t){var i=e.pendingProps;switch(Mp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(e),null;case 1:return Yn(e.type)&&Ku(),vn(e),null;case 3:return i=e.stateNode,vo(),Pt(Xn),Pt(wn),Lp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Rl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,bi!==null&&(od(bi),bi=null))),Qh(n,e),vn(e),null;case 5:Pp(e);var r=hs(Ga.current);if(t=e.type,n!==null&&e.stateNode!=null)Sx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return vn(e),null}if(n=hs(qi.current),Rl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Vi]=e,i[za]=s,n=(e.mode&1)!==0,t){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<ca.length;r++)Ct(ca[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":Hm(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":Vm(i,s),Ct("invalid",i)}Th(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,n),r=["children",""+a]):Pa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ct("scroll",i)}switch(t){case"input":xl(i),Gm(i,s,!0);break;case"textarea":xl(i),Wm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=$u)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Zv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Vi]=e,n[za]=i,yx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Ah(t,i),t){case"dialog":Ct("cancel",n),Ct("close",n),r=i;break;case"iframe":case"object":case"embed":Ct("load",n),r=i;break;case"video":case"audio":for(r=0;r<ca.length;r++)Ct(ca[r],n);r=i;break;case"source":Ct("error",n),r=i;break;case"img":case"image":case"link":Ct("error",n),Ct("load",n),r=i;break;case"details":Ct("toggle",n),r=i;break;case"input":Hm(n,i),r=yh(n,i),Ct("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),Ct("invalid",n);break;case"textarea":Vm(n,i),r=Eh(n,i),Ct("invalid",n);break;default:r=i}Th(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?jv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Jv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&La(n,l):typeof l=="number"&&La(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Pa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ct("scroll",n):l!=null&&ap(n,s,l,o))}switch(t){case"input":xl(n),Gm(n,i,!1);break;case"textarea":xl(n),Wm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Xr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?so(n,!!i.multiple,s,!1):i.defaultValue!=null&&so(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=$u)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return vn(e),null;case 6:if(n&&e.stateNode!=null)Mx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(t=hs(Ga.current),hs(qi.current),Rl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Vi]=e,(s=i.nodeValue!==t)&&(n=ii,n!==null))switch(n.tag){case 3:bl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&bl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Vi]=e,e.stateNode=i}return vn(e),null;case 13:if(Pt(Dt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Nt&&ti!==null&&e.mode&1&&!(e.flags&128))z_(),mo(),e.flags|=98560,s=!1;else if(s=Rl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(xe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(xe(317));s[Vi]=e}else mo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;vn(e),s=!1}else bi!==null&&(od(bi),bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Dt.current&1?Kt===0&&(Kt=3):Vp())),e.updateQueue!==null&&(e.flags|=4),vn(e),null);case 4:return vo(),Qh(n,e),n===null&&ka(e.stateNode.containerInfo),vn(e),null;case 10:return Ap(e.type._context),vn(e),null;case 17:return Yn(e.type)&&Ku(),vn(e),null;case 19:if(Pt(Dt),s=e.memoizedState,s===null)return vn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ho(s,!1);else{if(Kt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=nc(n),o!==null){for(e.flags|=128,Ho(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Rt(Dt,Dt.current&1|2),e.child}n=n.sibling}s.tail!==null&&zt()>xo&&(e.flags|=128,i=!0,Ho(s,!1),e.lanes=4194304)}else{if(!i)if(n=nc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ho(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Nt)return vn(e),null}else 2*zt()-s.renderingStartTime>xo&&t!==1073741824&&(e.flags|=128,i=!0,Ho(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=zt(),e.sibling=null,t=Dt.current,Rt(Dt,i?t&1|2:t&1),e):(vn(e),null);case 22:case 23:return Gp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Qn&1073741824&&(vn(e),e.subtreeFlags&6&&(e.flags|=8192)):vn(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function n1(n,e){switch(Mp(e),e.tag){case 1:return Yn(e.type)&&Ku(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return vo(),Pt(Xn),Pt(wn),Lp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Pp(e),null;case 13:if(Pt(Dt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));mo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Pt(Dt),null;case 4:return vo(),null;case 10:return Ap(e.type._context),null;case 22:case 23:return Gp(),null;case 24:return null;default:return null}}var Ll=!1,Mn=!1,i1=typeof WeakSet=="function"?WeakSet:Set,Ue=null;function no(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Bt(n,e,i)}else t.current=null}function jh(n,e,t){try{t()}catch(i){Bt(n,e,i)}}var I0=!1;function r1(n,e){if(Fh=Xu,n=b_(),yp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,f=0,h=n,c=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)c=h,h=p;for(;;){if(h===n)break t;if(c===t&&++u===r&&(a=o),c===s&&++f===i&&(l=o),(p=h.nextSibling)!==null)break;h=c,c=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Oh={focusedElem:n,selectionRange:t},Xu=!1,Ue=e;Ue!==null;)if(e=Ue,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ue=n;else for(;Ue!==null;){e=Ue;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var S=g.memoizedProps,_=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?S:Ti(e.type,S),_);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(x){Bt(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,Ue=n;break}Ue=e.return}return g=I0,I0=!1,g}function Ma(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&jh(e,t,s)}r=r.next}while(r!==i)}}function Pc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function ed(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Ex(n){var e=n.alternate;e!==null&&(n.alternate=null,Ex(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Vi],delete e[za],delete e[zh],delete e[zM],delete e[HM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function wx(n){return n.tag===5||n.tag===3||n.tag===4}function D0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||wx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function td(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=$u));else if(i!==4&&(n=n.child,n!==null))for(td(n,e,t),n=n.sibling;n!==null;)td(n,e,t),n=n.sibling}function nd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(nd(n,e,t),n=n.sibling;n!==null;)nd(n,e,t),n=n.sibling}var an=null,Ai=!1;function Sr(n,e,t){for(t=t.child;t!==null;)Tx(n,e,t),t=t.sibling}function Tx(n,e,t){if(Yi&&typeof Yi.onCommitFiberUnmount=="function")try{Yi.onCommitFiberUnmount(Mc,t)}catch{}switch(t.tag){case 5:Mn||no(t,e);case 6:var i=an,r=Ai;an=null,Sr(n,e,t),an=i,Ai=r,an!==null&&(Ai?(n=an,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):an.removeChild(t.stateNode));break;case 18:an!==null&&(Ai?(n=an,t=t.stateNode,n.nodeType===8?lf(n.parentNode,t):n.nodeType===1&&lf(n,t),Ua(n)):lf(an,t.stateNode));break;case 4:i=an,r=Ai,an=t.stateNode.containerInfo,Ai=!0,Sr(n,e,t),an=i,Ai=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&jh(t,e,o),r=r.next}while(r!==i)}Sr(n,e,t);break;case 1:if(!Mn&&(no(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Bt(t,e,a)}Sr(n,e,t);break;case 21:Sr(n,e,t);break;case 22:t.mode&1?(Mn=(i=Mn)||t.memoizedState!==null,Sr(n,e,t),Mn=i):Sr(n,e,t);break;default:Sr(n,e,t)}}function U0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new i1),e.forEach(function(i){var r=d1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Si(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:an=a.stateNode,Ai=!1;break e;case 3:an=a.stateNode.containerInfo,Ai=!0;break e;case 4:an=a.stateNode.containerInfo,Ai=!0;break e}a=a.return}if(an===null)throw Error(xe(160));Tx(s,o,r),an=null,Ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Bt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Ax(e,n),e=e.sibling}function Ax(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Si(e,n),Oi(n),i&4){try{Ma(3,n,n.return),Pc(3,n)}catch(S){Bt(n,n.return,S)}try{Ma(5,n,n.return)}catch(S){Bt(n,n.return,S)}}break;case 1:Si(e,n),Oi(n),i&512&&t!==null&&no(t,t.return);break;case 5:if(Si(e,n),Oi(n),i&512&&t!==null&&no(t,t.return),n.flags&32){var r=n.stateNode;try{La(r,"")}catch(S){Bt(n,n.return,S)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&$v(r,s),Ah(a,o);var u=Ah(a,s);for(o=0;o<l.length;o+=2){var f=l[o],h=l[o+1];f==="style"?jv(r,h):f==="dangerouslySetInnerHTML"?Jv(r,h):f==="children"?La(r,h):ap(r,f,h,u)}switch(a){case"input":Sh(r,s);break;case"textarea":Kv(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?so(r,!!s.multiple,p,!1):c!==!!s.multiple&&(s.defaultValue!=null?so(r,!!s.multiple,s.defaultValue,!0):so(r,!!s.multiple,s.multiple?[]:"",!1))}r[za]=s}catch(S){Bt(n,n.return,S)}}break;case 6:if(Si(e,n),Oi(n),i&4){if(n.stateNode===null)throw Error(xe(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(S){Bt(n,n.return,S)}}break;case 3:if(Si(e,n),Oi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ua(e.containerInfo)}catch(S){Bt(n,n.return,S)}break;case 4:Si(e,n),Oi(n);break;case 13:Si(e,n),Oi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(zp=zt())),i&4&&U0(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(Mn=(u=Mn)||f,Si(e,n),Mn=u):Si(e,n),Oi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!f&&n.mode&1)for(Ue=n,f=n.child;f!==null;){for(h=Ue=f;Ue!==null;){switch(c=Ue,p=c.child,c.tag){case 0:case 11:case 14:case 15:Ma(4,c,c.return);break;case 1:no(c,c.return);var g=c.stateNode;if(typeof g.componentWillUnmount=="function"){i=c,t=c.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(S){Bt(i,t,S)}}break;case 5:no(c,c.return);break;case 22:if(c.memoizedState!==null){O0(h);continue}}p!==null?(p.return=c,Ue=p):O0(h)}f=f.sibling}e:for(f=null,h=n;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Qv("display",o))}catch(S){Bt(n,n.return,S)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(S){Bt(n,n.return,S)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Si(e,n),Oi(n),i&4&&U0(n);break;case 21:break;default:Si(e,n),Oi(n)}}function Oi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(wx(t)){var i=t;break e}t=t.return}throw Error(xe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(La(r,""),i.flags&=-33);var s=D0(n);nd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=D0(n);td(n,a,o);break;default:throw Error(xe(161))}}catch(l){Bt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function s1(n,e,t){Ue=n,bx(n)}function bx(n,e,t){for(var i=(n.mode&1)!==0;Ue!==null;){var r=Ue,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ll;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Mn;a=Ll;var u=Mn;if(Ll=o,(Mn=l)&&!u)for(Ue=r;Ue!==null;)o=Ue,l=o.child,o.tag===22&&o.memoizedState!==null?k0(r):l!==null?(l.return=o,Ue=l):k0(r);for(;s!==null;)Ue=s,bx(s),s=s.sibling;Ue=r,Ll=a,Mn=u}F0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ue=s):F0(n)}}function F0(n){for(;Ue!==null;){var e=Ue;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||Pc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ti(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&y0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}y0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&Ua(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}Mn||e.flags&512&&ed(e)}catch(c){Bt(e,e.return,c)}}if(e===n){Ue=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ue=t;break}Ue=e.return}}function O0(n){for(;Ue!==null;){var e=Ue;if(e===n){Ue=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ue=t;break}Ue=e.return}}function k0(n){for(;Ue!==null;){var e=Ue;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Pc(4,e)}catch(l){Bt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Bt(e,r,l)}}var s=e.return;try{ed(e)}catch(l){Bt(e,s,l)}break;case 5:var o=e.return;try{ed(e)}catch(l){Bt(e,o,l)}}}catch(l){Bt(e,e.return,l)}if(e===n){Ue=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ue=a;break}Ue=e.return}}var o1=Math.ceil,sc=vr.ReactCurrentDispatcher,kp=vr.ReactCurrentOwner,di=vr.ReactCurrentBatchConfig,_t=0,tn=null,Xt=null,cn=0,Qn=0,io=Kr(0),Kt=0,Ya=null,xs=0,Lc=0,Bp=0,Ea=null,Hn=null,zp=0,xo=1/0,ir=null,oc=!1,id=null,Gr=null,Nl=!1,Dr=null,ac=0,wa=0,rd=null,bu=-1,Ru=0;function In(){return _t&6?zt():bu!==-1?bu:bu=zt()}function Vr(n){return n.mode&1?_t&2&&cn!==0?cn&-cn:VM.transition!==null?(Ru===0&&(Ru=f_()),Ru):(n=Et,n!==0||(n=window.event,n=n===void 0?16:__(n.type)),n):1}function Ni(n,e,t,i){if(50<wa)throw wa=0,rd=null,Error(xe(185));sl(n,t,i),(!(_t&2)||n!==tn)&&(n===tn&&(!(_t&2)&&(Lc|=t),Kt===4&&Nr(n,cn)),qn(n,i),t===1&&_t===0&&!(e.mode&1)&&(xo=zt()+500,bc&&Zr()))}function qn(n,e){var t=n.callbackNode;VS(n,e);var i=Wu(n,n===tn?cn:0);if(i===0)t!==null&&qm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&qm(t),e===1)n.tag===0?GM(B0.bind(null,n)):O_(B0.bind(null,n)),kM(function(){!(_t&6)&&Zr()}),t=null;else{switch(h_(i)){case 1:t=hp;break;case 4:t=u_;break;case 16:t=Vu;break;case 536870912:t=c_;break;default:t=Vu}t=Ux(t,Rx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Rx(n,e){if(bu=-1,Ru=0,_t&6)throw Error(xe(327));var t=n.callbackNode;if(co()&&n.callbackNode!==t)return null;var i=Wu(n,n===tn?cn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=lc(n,i);else{e=i;var r=_t;_t|=2;var s=Px();(tn!==n||cn!==e)&&(ir=null,xo=zt()+500,ds(n,e));do try{u1();break}catch(a){Cx(n,a)}while(!0);Tp(),sc.current=s,_t=r,Xt!==null?e=0:(tn=null,cn=0,e=Kt)}if(e!==0){if(e===2&&(r=Lh(n),r!==0&&(i=r,e=sd(n,r))),e===1)throw t=Ya,ds(n,0),Nr(n,i),qn(n,zt()),t;if(e===6)Nr(n,i);else{if(r=n.current.alternate,!(i&30)&&!a1(r)&&(e=lc(n,i),e===2&&(s=Lh(n),s!==0&&(i=s,e=sd(n,s))),e===1))throw t=Ya,ds(n,0),Nr(n,i),qn(n,zt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:ls(n,Hn,ir);break;case 3:if(Nr(n,i),(i&130023424)===i&&(e=zp+500-zt(),10<e)){if(Wu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){In(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Bh(ls.bind(null,n,Hn,ir),e);break}ls(n,Hn,ir);break;case 4:if(Nr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Li(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=zt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*o1(i/1960))-i,10<i){n.timeoutHandle=Bh(ls.bind(null,n,Hn,ir),i);break}ls(n,Hn,ir);break;case 5:ls(n,Hn,ir);break;default:throw Error(xe(329))}}}return qn(n,zt()),n.callbackNode===t?Rx.bind(null,n):null}function sd(n,e){var t=Ea;return n.current.memoizedState.isDehydrated&&(ds(n,e).flags|=256),n=lc(n,e),n!==2&&(e=Hn,Hn=t,e!==null&&od(e)),n}function od(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function a1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Di(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Nr(n,e){for(e&=~Bp,e&=~Lc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Li(e),i=1<<t;n[t]=-1,e&=~i}}function B0(n){if(_t&6)throw Error(xe(327));co();var e=Wu(n,0);if(!(e&1))return qn(n,zt()),null;var t=lc(n,e);if(n.tag!==0&&t===2){var i=Lh(n);i!==0&&(e=i,t=sd(n,i))}if(t===1)throw t=Ya,ds(n,0),Nr(n,e),qn(n,zt()),t;if(t===6)throw Error(xe(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ls(n,Hn,ir),qn(n,zt()),null}function Hp(n,e){var t=_t;_t|=1;try{return n(e)}finally{_t=t,_t===0&&(xo=zt()+500,bc&&Zr())}}function ys(n){Dr!==null&&Dr.tag===0&&!(_t&6)&&co();var e=_t;_t|=1;var t=di.transition,i=Et;try{if(di.transition=null,Et=1,n)return n()}finally{Et=i,di.transition=t,_t=e,!(_t&6)&&Zr()}}function Gp(){Qn=io.current,Pt(io)}function ds(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,OM(t)),Xt!==null)for(t=Xt.return;t!==null;){var i=t;switch(Mp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ku();break;case 3:vo(),Pt(Xn),Pt(wn),Lp();break;case 5:Pp(i);break;case 4:vo();break;case 13:Pt(Dt);break;case 19:Pt(Dt);break;case 10:Ap(i.type._context);break;case 22:case 23:Gp()}t=t.return}if(tn=n,Xt=n=Wr(n.current,null),cn=Qn=e,Kt=0,Ya=null,Bp=Lc=xs=0,Hn=Ea=null,fs!==null){for(e=0;e<fs.length;e++)if(t=fs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}fs=null}return n}function Cx(n,e){do{var t=Xt;try{if(Tp(),wu.current=rc,ic){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ic=!1}if(_s=0,en=$t=Ot=null,Sa=!1,Va=0,kp.current=null,t===null||t.return===null){Kt=1,Ya=e,Xt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=cn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var c=f.alternate;c?(f.updateQueue=c.updateQueue,f.memoizedState=c.memoizedState,f.lanes=c.lanes):(f.updateQueue=null,f.memoizedState=null)}var p=A0(o);if(p!==null){p.flags&=-257,b0(p,o,a,s,e),p.mode&1&&T0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var S=new Set;S.add(l),e.updateQueue=S}else g.add(l);break e}else{if(!(e&1)){T0(s,u,e),Vp();break e}l=Error(xe(426))}}else if(Nt&&a.mode&1){var _=A0(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),b0(_,o,a,s,e),Ep(_o(l,a));break e}}s=l=_o(l,a),Kt!==4&&(Kt=2),Ea===null?Ea=[s]:Ea.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=hx(s,l,e);x0(s,d);break e;case 1:a=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Gr===null||!Gr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=dx(s,a,e);x0(s,x);break e}}s=s.return}while(s!==null)}Nx(t)}catch(E){e=E,Xt===t&&t!==null&&(Xt=t=t.return);continue}break}while(!0)}function Px(){var n=sc.current;return sc.current=rc,n===null?rc:n}function Vp(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),tn===null||!(xs&268435455)&&!(Lc&268435455)||Nr(tn,cn)}function lc(n,e){var t=_t;_t|=2;var i=Px();(tn!==n||cn!==e)&&(ir=null,ds(n,e));do try{l1();break}catch(r){Cx(n,r)}while(!0);if(Tp(),_t=t,sc.current=i,Xt!==null)throw Error(xe(261));return tn=null,cn=0,Kt}function l1(){for(;Xt!==null;)Lx(Xt)}function u1(){for(;Xt!==null&&!DS();)Lx(Xt)}function Lx(n){var e=Dx(n.alternate,n,Qn);n.memoizedProps=n.pendingProps,e===null?Nx(n):Xt=e,kp.current=null}function Nx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=n1(t,e),t!==null){t.flags&=32767,Xt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Kt=6,Xt=null;return}}else if(t=t1(t,e,Qn),t!==null){Xt=t;return}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=n}while(e!==null);Kt===0&&(Kt=5)}function ls(n,e,t){var i=Et,r=di.transition;try{di.transition=null,Et=1,c1(n,e,t,i)}finally{di.transition=r,Et=i}return null}function c1(n,e,t,i){do co();while(Dr!==null);if(_t&6)throw Error(xe(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(xe(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(WS(n,s),n===tn&&(Xt=tn=null,cn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Nl||(Nl=!0,Ux(Vu,function(){return co(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=di.transition,di.transition=null;var o=Et;Et=1;var a=_t;_t|=4,kp.current=null,r1(n,t),Ax(t,n),PM(Oh),Xu=!!Fh,Oh=Fh=null,n.current=t,s1(t),US(),_t=a,Et=o,di.transition=s}else n.current=t;if(Nl&&(Nl=!1,Dr=n,ac=r),s=n.pendingLanes,s===0&&(Gr=null),kS(t.stateNode),qn(n,zt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(oc)throw oc=!1,n=id,id=null,n;return ac&1&&n.tag!==0&&co(),s=n.pendingLanes,s&1?n===rd?wa++:(wa=0,rd=n):wa=0,Zr(),null}function co(){if(Dr!==null){var n=h_(ac),e=di.transition,t=Et;try{if(di.transition=null,Et=16>n?16:n,Dr===null)var i=!1;else{if(n=Dr,Dr=null,ac=0,_t&6)throw Error(xe(331));var r=_t;for(_t|=4,Ue=n.current;Ue!==null;){var s=Ue,o=s.child;if(Ue.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ue=u;Ue!==null;){var f=Ue;switch(f.tag){case 0:case 11:case 15:Ma(8,f,s)}var h=f.child;if(h!==null)h.return=f,Ue=h;else for(;Ue!==null;){f=Ue;var c=f.sibling,p=f.return;if(Ex(f),f===u){Ue=null;break}if(c!==null){c.return=p,Ue=c;break}Ue=p}}}var g=s.alternate;if(g!==null){var S=g.child;if(S!==null){g.child=null;do{var _=S.sibling;S.sibling=null,S=_}while(S!==null)}}Ue=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ue=o;else e:for(;Ue!==null;){if(s=Ue,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ma(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ue=d;break e}Ue=s.return}}var m=n.current;for(Ue=m;Ue!==null;){o=Ue;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Ue=y;else e:for(o=m;Ue!==null;){if(a=Ue,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Pc(9,a)}}catch(E){Bt(a,a.return,E)}if(a===o){Ue=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,Ue=x;break e}Ue=a.return}}if(_t=r,Zr(),Yi&&typeof Yi.onPostCommitFiberRoot=="function")try{Yi.onPostCommitFiberRoot(Mc,n)}catch{}i=!0}return i}finally{Et=t,di.transition=e}}return!1}function z0(n,e,t){e=_o(t,e),e=hx(n,e,1),n=Hr(n,e,1),e=In(),n!==null&&(sl(n,1,e),qn(n,e))}function Bt(n,e,t){if(n.tag===3)z0(n,n,t);else for(;e!==null;){if(e.tag===3){z0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Gr===null||!Gr.has(i))){n=_o(t,n),n=dx(e,n,1),e=Hr(e,n,1),n=In(),e!==null&&(sl(e,1,n),qn(e,n));break}}e=e.return}}function f1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=In(),n.pingedLanes|=n.suspendedLanes&t,tn===n&&(cn&t)===t&&(Kt===4||Kt===3&&(cn&130023424)===cn&&500>zt()-zp?ds(n,0):Bp|=t),qn(n,e)}function Ix(n,e){e===0&&(n.mode&1?(e=Ml,Ml<<=1,!(Ml&130023424)&&(Ml=4194304)):e=1);var t=In();n=pr(n,e),n!==null&&(sl(n,e,t),qn(n,t))}function h1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Ix(n,t)}function d1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),Ix(n,t)}var Dx;Dx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Xn.current)Gn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Gn=!1,e1(n,e,t);Gn=!!(n.flags&131072)}else Gn=!1,Nt&&e.flags&1048576&&k_(e,Qu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Au(n,e),n=e.pendingProps;var r=po(e,wn.current);uo(e,t),r=Ip(null,e,i,n,r,t);var s=Dp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Yn(i)?(s=!0,Zu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Rp(e),r.updater=Cc,e.stateNode=r,r._reactInternals=e,Yh(e,i,n,t),e=Kh(null,e,i,!0,s,t)):(e.tag=0,Nt&&s&&Sp(e),Ln(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Au(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=m1(i),n=Ti(i,n),r){case 0:e=$h(null,e,i,n,t);break e;case 1:e=P0(null,e,i,n,t);break e;case 11:e=R0(null,e,i,n,t);break e;case 14:e=C0(null,e,i,Ti(i.type,n),t);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),$h(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),P0(n,e,i,r,t);case 3:e:{if(vx(e),n===null)throw Error(xe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,W_(n,e),tc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=_o(Error(xe(423)),e),e=L0(n,e,i,t,r);break e}else if(i!==r){r=_o(Error(xe(424)),e),e=L0(n,e,i,t,r);break e}else for(ti=zr(e.stateNode.containerInfo.firstChild),ii=e,Nt=!0,bi=null,t=G_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(mo(),i===r){e=mr(n,e,t);break e}Ln(n,e,i,t)}e=e.child}return e;case 5:return X_(e),n===null&&Vh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,kh(i,r)?o=null:s!==null&&kh(i,s)&&(e.flags|=32),gx(n,e),Ln(n,e,o,t),e.child;case 6:return n===null&&Vh(e),null;case 13:return _x(n,e,t);case 4:return Cp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=go(e,null,i,t):Ln(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),R0(n,e,i,r,t);case 7:return Ln(n,e,e.pendingProps,t),e.child;case 8:return Ln(n,e,e.pendingProps.children,t),e.child;case 12:return Ln(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt(ju,i._currentValue),i._currentValue=o,s!==null)if(Di(s.value,o)){if(s.children===r.children&&!Xn.current){e=mr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ur(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Wh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(xe(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Wh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Ln(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,uo(e,t),r=mi(r),i=i(r),e.flags|=1,Ln(n,e,i,t),e.child;case 14:return i=e.type,r=Ti(i,e.pendingProps),r=Ti(i.type,r),C0(n,e,i,r,t);case 15:return px(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Au(n,e),e.tag=1,Yn(i)?(n=!0,Zu(e)):n=!1,uo(e,t),fx(e,i,r),Yh(e,i,r,t),Kh(null,e,i,!0,n,t);case 19:return xx(n,e,t);case 22:return mx(n,e,t)}throw Error(xe(156,e.tag))};function Ux(n,e){return l_(n,e)}function p1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(n,e,t,i){return new p1(n,e,t,i)}function Wp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function m1(n){if(typeof n=="function")return Wp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===up)return 11;if(n===cp)return 14}return 2}function Wr(n,e){var t=n.alternate;return t===null?(t=hi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Cu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Wp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case qs:return ps(t.children,r,s,e);case lp:o=8,r|=8;break;case gh:return n=hi(12,t,e,r|2),n.elementType=gh,n.lanes=s,n;case vh:return n=hi(13,t,e,r),n.elementType=vh,n.lanes=s,n;case _h:return n=hi(19,t,e,r),n.elementType=_h,n.lanes=s,n;case Xv:return Nc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Vv:o=10;break e;case Wv:o=9;break e;case up:o=11;break e;case cp:o=14;break e;case Rr:o=16,i=null;break e}throw Error(xe(130,n==null?n:typeof n,""))}return e=hi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ps(n,e,t,i){return n=hi(7,n,i,e),n.lanes=t,n}function Nc(n,e,t,i){return n=hi(22,n,i,e),n.elementType=Xv,n.lanes=t,n.stateNode={isHidden:!1},n}function gf(n,e,t){return n=hi(6,n,null,e),n.lanes=t,n}function vf(n,e,t){return e=hi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function g1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zc(0),this.expirationTimes=Zc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Xp(n,e,t,i,r,s,o,a,l){return n=new g1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=hi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rp(s),n}function v1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ys,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Fx(n){if(!n)return Yr;n=n._reactInternals;e:{if(ws(n)!==n||n.tag!==1)throw Error(xe(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Yn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(n.tag===1){var t=n.type;if(Yn(t))return F_(n,t,e)}return e}function Ox(n,e,t,i,r,s,o,a,l){return n=Xp(t,i,!0,n,r,s,o,a,l),n.context=Fx(null),t=n.current,i=In(),r=Vr(t),s=ur(i,r),s.callback=e??null,Hr(t,s,r),n.current.lanes=r,sl(n,r,i),qn(n,i),n}function Ic(n,e,t,i){var r=e.current,s=In(),o=Vr(r);return t=Fx(t),e.context===null?e.context=t:e.pendingContext=t,e=ur(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Hr(r,e,o),n!==null&&(Ni(n,r,o,s),Eu(n,r,o)),o}function uc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function H0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Yp(n,e){H0(n,e),(n=n.alternate)&&H0(n,e)}function _1(){return null}var kx=typeof reportError=="function"?reportError:function(n){console.error(n)};function qp(n){this._internalRoot=n}Dc.prototype.render=qp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(xe(409));Ic(n,e,null,null)};Dc.prototype.unmount=qp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ys(function(){Ic(null,n,null,null)}),e[dr]=null}};function Dc(n){this._internalRoot=n}Dc.prototype.unstable_scheduleHydration=function(n){if(n){var e=m_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Lr.length&&e!==0&&e<Lr[t].priority;t++);Lr.splice(t,0,n),t===0&&v_(n)}};function $p(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Uc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function G0(){}function x1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=uc(o);s.call(u)}}var o=Ox(e,i,n,0,null,!1,!1,"",G0);return n._reactRootContainer=o,n[dr]=o.current,ka(n.nodeType===8?n.parentNode:n),ys(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=uc(l);a.call(u)}}var l=Xp(n,0,!1,null,null,!1,!1,"",G0);return n._reactRootContainer=l,n[dr]=l.current,ka(n.nodeType===8?n.parentNode:n),ys(function(){Ic(e,l,t,i)}),l}function Fc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=uc(o);a.call(l)}}Ic(e,o,n,r)}else o=x1(t,e,n,r,i);return uc(o)}d_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ua(e.pendingLanes);t!==0&&(dp(e,t|1),qn(e,zt()),!(_t&6)&&(xo=zt()+500,Zr()))}break;case 13:ys(function(){var i=pr(n,1);if(i!==null){var r=In();Ni(i,n,1,r)}}),Yp(n,1)}};pp=function(n){if(n.tag===13){var e=pr(n,134217728);if(e!==null){var t=In();Ni(e,n,134217728,t)}Yp(n,134217728)}};p_=function(n){if(n.tag===13){var e=Vr(n),t=pr(n,e);if(t!==null){var i=In();Ni(t,n,e,i)}Yp(n,e)}};m_=function(){return Et};g_=function(n,e){var t=Et;try{return Et=n,e()}finally{Et=t}};Rh=function(n,e,t){switch(e){case"input":if(Sh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Ac(i);if(!r)throw Error(xe(90));qv(i),Sh(i,r)}}}break;case"textarea":Kv(n,t);break;case"select":e=t.value,e!=null&&so(n,!!t.multiple,e,!1)}};n_=Hp;i_=ys;var y1={usingClientEntryPoint:!1,Events:[al,Js,Ac,e_,t_,Hp]},Go={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},S1={bundleType:Go.bundleType,version:Go.version,rendererPackageName:Go.rendererPackageName,rendererConfig:Go.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=o_(n),n===null?null:n.stateNode},findFiberByHostInstance:Go.findFiberByHostInstance||_1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{Mc=Il.inject(S1),Yi=Il}catch{}}si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=y1;si.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$p(e))throw Error(xe(200));return v1(n,e,null,t)};si.createRoot=function(n,e){if(!$p(n))throw Error(xe(299));var t=!1,i="",r=kx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Xp(n,1,!1,null,null,t,!1,i,r),n[dr]=e.current,ka(n.nodeType===8?n.parentNode:n),new qp(e)};si.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(xe(188)):(n=Object.keys(n).join(","),Error(xe(268,n)));return n=o_(e),n=n===null?null:n.stateNode,n};si.flushSync=function(n){return ys(n)};si.hydrate=function(n,e,t){if(!Uc(e))throw Error(xe(200));return Fc(null,n,e,!0,t)};si.hydrateRoot=function(n,e,t){if(!$p(n))throw Error(xe(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=kx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ox(e,null,n,1,t??null,r,!1,s,o),n[dr]=e.current,ka(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Dc(e)};si.render=function(n,e,t){if(!Uc(e))throw Error(xe(200));return Fc(null,n,e,!1,t)};si.unmountComponentAtNode=function(n){if(!Uc(n))throw Error(xe(40));return n._reactRootContainer?(ys(function(){Fc(null,null,n,!1,function(){n._reactRootContainer=null,n[dr]=null})}),!0):!1};si.unstable_batchedUpdates=Hp;si.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Uc(t))throw Error(xe(200));if(n==null||n._reactInternals===void 0)throw Error(xe(38));return Fc(n,e,t,!1,i)};si.version="18.3.1-next-f1338f8080-20240426";function Bx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bx)}catch(n){console.error(n)}}Bx(),Bv.exports=si;var M1=Bv.exports,zx,V0=M1;zx=V0.createRoot,V0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kp="187",E1=0,W0=1,w1=2,Pu=1,Hx=2,fa=3,gr=0,Dn=1,Ri=2,ms=0,Ta=1,cc=2,X0=3,Y0=4,T1=5,Xs=100,A1=101,b1=102,R1=103,C1=104,P1=200,L1=201,N1=202,I1=203,Gx=204,Vx=205,D1=206,U1=207,F1=208,O1=209,k1=210,B1=211,z1=212,H1=213,G1=214,ad=0,ld=1,ud=2,qa=3,cd=4,fd=5,hd=6,dd=7,Oc=0,V1=1,W1=2,cr=0,Zp=1,Jp=2,Qp=3,kc=4,jp=5,em=6,tm=7,Wx=300,yo=301,$a=302,_f=303,xf=304,Ka=1e3,lr=1001,pd=1002,un=1003,X1=1004,Dl=1005,Vn=1006,yf=1007,Ur=1008,ei=1009,Xx=1010,Yx=1011,Za=1012,nm=1013,$i=1014,Ci=1015,Un=1016,im=1017,rm=1018,So=1020,qx=35902,$x=35899,Kx=1021,Zx=1022,Xi=1023,qr=1026,Fr=1027,sm=1028,om=1029,Ss=1030,am=1031,lm=1033,Lu=33776,Nu=33777,Iu=33778,Du=33779,md=35840,gd=35841,vd=35842,_d=35843,xd=36196,yd=37492,Sd=37496,Md=37488,Ed=37489,fc=37490,wd=37491,Td=37808,Ad=37809,bd=37810,Rd=37811,Cd=37812,Pd=37813,Ld=37814,Nd=37815,Id=37816,Dd=37817,Ud=37818,Fd=37819,Od=37820,kd=37821,Bd=36492,zd=36494,Hd=36495,Gd=36283,Vd=36284,hc=36285,Wd=36286,Y1=3200,Mo=0,q1=1,sr="",zn="srgb",dc="srgb-linear",pc="linear",Mt="srgb",Sf=7680,$1=519,K1=512,Z1=513,J1=514,Jx=515,Q1=516,j1=517,Qx=518,jx=519,ey=35044,eE=35048,q0="300 es",Pi=2e3,Ja=2001;function tE(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nE(){const n=mc("canvas");return n.style.display="block",n}const $0={};function gc(...n){const e="THREE."+n.shift();console.log(e,...n)}function ty(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=ty(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=ty(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Uu(...n){const e=n.join(" ");e in $0||($0[e]=!0,Je(...n))}function iE(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const rE={[ad]:ad,[ud]:hd,[cd]:cd,[qa]:fd,[ld]:ld,[hd]:ud,[dd]:dd,[fd]:qa};class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=Math.PI/180,Xd=180/Math.PI;function Jr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function sE(n,e){return(n%e+e)%e}function Ef(n,e,t){return(1-t)*n+t*e}function oE(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ny(n,e){if(e.constructor===Float32Array)return n;const t=Bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function iy(n,e){if(e.constructor===Float32Array)return n;const t=Bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const wm=class wm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wm.prototype.isVector2=!0;let ce=wm;class Ui{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],f=i[r+2],h=i[r+3],c=s[o+0],p=s[o+1],g=s[o+2],S=s[o+3];if(h!==S||l!==c||u!==p||f!==g){let _=l*c+u*p+f*g+h*S;_<0&&(c=-c,p=-p,g=-g,S=-S,_=-_);let d=1-a;if(_<.9995){const m=Math.acos(_),y=Math.sin(m);d=Math.sin(d*m)/y,a=Math.sin(a*m)/y,l=l*d+c*a,u=u*d+p*a,f=f*d+g*a,h=h*d+S*a}else{l=l*d+c*a,u=u*d+p*a,f=f*d+g*a,h=h*d+S*a;const m=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=m,u*=m,f*=m,h*=m}}e[t]=l,e[t+1]=u,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],h=s[o],c=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+f*h+l*p-u*c,e[t+1]=l*g+f*c+u*h-a*p,e[t+2]=u*g+f*p+a*c-l*h,e[t+3]=f*g-a*h-l*c-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),h=a(s/2),c=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=c*f*h+u*p*g,this._y=u*p*h-c*f*g,this._z=u*f*g+c*p*h,this._w=u*f*h-c*p*g;break;case"YXZ":this._x=c*f*h+u*p*g,this._y=u*p*h-c*f*g,this._z=u*f*g-c*p*h,this._w=u*f*h+c*p*g;break;case"ZXY":this._x=c*f*h-u*p*g,this._y=u*p*h+c*f*g,this._z=u*f*g+c*p*h,this._w=u*f*h-c*p*g;break;case"ZYX":this._x=c*f*h-u*p*g,this._y=u*p*h+c*f*g,this._z=u*f*g-c*p*h,this._w=u*f*h+c*p*g;break;case"YZX":this._x=c*f*h+u*p*g,this._y=u*p*h+c*f*g,this._z=u*f*g-c*p*h,this._w=u*f*h-c*p*g;break;case"XZY":this._x=c*f*h-u*p*g,this._y=u*p*h-c*f*g,this._z=u*f*g+c*p*h,this._w=u*f*h+c*p*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],f=t[6],h=t[10],c=i+a+h;if(c>0){const p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(f-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,f=t._w;return this._x=i*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-i*u,this._z=s*f+o*u+i*l-r*a,this._w=o*f-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,t=Math.sin(t*u)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Tm=class Tm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(K0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(K0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),f=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*f,this.y=i+l*f+a*u-s*h,this.z=r+l*h+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wf.copy(this).projectOnVector(e),this.sub(wf)}reflect(e){return this.sub(wf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tm.prototype.isVector3=!0;let U=Tm;const wf=new U,K0=new Ui,Am=class Am{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],f=i[4],h=i[7],c=i[2],p=i[5],g=i[8],S=r[0],_=r[3],d=r[6],m=r[1],y=r[4],x=r[7],E=r[2],w=r[5],v=r[8];return s[0]=o*S+a*m+l*E,s[3]=o*_+a*y+l*w,s[6]=o*d+a*x+l*v,s[1]=u*S+f*m+h*E,s[4]=u*_+f*y+h*w,s[7]=u*d+f*x+h*v,s[2]=c*S+p*m+g*E,s[5]=c*_+p*y+g*w,s[8]=c*d+p*x+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-i*s*f+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],h=f*o-a*u,c=a*l-f*s,p=u*s-o*l,g=t*h+i*c+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=h*S,e[1]=(r*u-f*i)*S,e[2]=(a*i-r*o)*S,e[3]=c*S,e[4]=(f*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=p*S,e[7]=(i*l-u*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Uu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tf.makeScale(e,t)),this}rotate(e){return Uu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tf.makeRotation(-e)),this}translate(e,t){return Uu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Am.prototype.isMatrix3=!0;let Qe=Am;const Tf=new Qe,Z0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function aE(){const n={enabled:!0,workingColorSpace:dc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=fo(r.r),r.g=fo(r.g),r.b=fo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sr?pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dc]:{primaries:e,whitePoint:i,transfer:pc,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}const ct=aE();function fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class lE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=mc("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fr(t[i]/255)*255):t[i]=fr(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uE=0;class um{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Af(r[o].image)):s.push(Af(r[o]))}else s=Af(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Af(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lE.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let cE=0;const bf=new U;class En extends Ts{constructor(e=En.DEFAULT_IMAGE,t=En.DEFAULT_MAPPING,i=lr,r=lr,s=Vn,o=Ur,a=Xi,l=ei,u=En.DEFAULT_ANISOTROPY,f=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=Jr(),this.name="",this.source=new um(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bf).x}get height(){return this.source.getSize(bf).y}get depth(){return this.source.getSize(bf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ka:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case pd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ka:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case pd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Wx;En.DEFAULT_ANISOTROPY=1;const bm=class bm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],f=l[4],h=l[8],c=l[1],p=l[5],g=l[9],S=l[2],_=l[6],d=l[10];if(Math.abs(f-c)<.01&&Math.abs(h-S)<.01&&Math.abs(g-_)<.01){if(Math.abs(f+c)<.1&&Math.abs(h+S)<.1&&Math.abs(g+_)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,x=(p+1)/2,E=(d+1)/2,w=(f+c)/4,v=(h+S)/4,M=(g+_)/4;return y>x&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=v/i):x>E?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=v/s,r=M/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-g)*(_-g)+(h-S)*(h-S)+(c-f)*(c-f));return Math.abs(m)<.001&&(m=1),this.x=(_-g)/m,this.y=(h-S)/m,this.z=(c-f)/m,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bm.prototype.isVector4=!0;let Ut=bm;class fE extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new En({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new um(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends fE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ry extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hE extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const yc=class yc{constructor(e,t,i,r,s,o,a,l,u,f,h,c,p,g,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,f,h,c,p,g,S,_)}set(e,t,i,r,s,o,a,l,u,f,h,c,p,g,S,_){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=f,d[10]=h,d[14]=c,d[3]=p,d[7]=g,d[11]=S,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const c=o*f,p=o*h,g=a*f,S=a*h;t[0]=l*f,t[4]=-l*h,t[8]=u,t[1]=p+g*u,t[5]=c-S*u,t[9]=-a*l,t[2]=S-c*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const c=l*f,p=l*h,g=u*f,S=u*h;t[0]=c+S*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=S+c*a,t[10]=o*l}else if(e.order==="ZXY"){const c=l*f,p=l*h,g=u*f,S=u*h;t[0]=c-S*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=S-c*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const c=o*f,p=o*h,g=a*f,S=a*h;t[0]=l*f,t[4]=g*u-p,t[8]=c*u+S,t[1]=l*h,t[5]=S*u+c,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const c=o*l,p=o*u,g=a*l,S=a*u;t[0]=l*f,t[4]=S-c*h,t[8]=g*h+p,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=p*h+g,t[10]=c-S*h}else if(e.order==="XZY"){const c=o*l,p=o*u,g=a*l,S=a*u;t[0]=l*f,t[4]=-h,t[8]=u*f,t[1]=c*h+S,t[5]=o*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*f,t[10]=S*h+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dE,e,pE)}lookAt(e,t,i){const r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Mr.crossVectors(i,Zn),Mr.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Mr.crossVectors(i,Zn)),Mr.normalize(),Ul.crossVectors(Zn,Mr),r[0]=Mr.x,r[4]=Ul.x,r[8]=Zn.x,r[1]=Mr.y,r[5]=Ul.y,r[9]=Zn.y,r[2]=Mr.z,r[6]=Ul.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],f=i[1],h=i[5],c=i[9],p=i[13],g=i[2],S=i[6],_=i[10],d=i[14],m=i[3],y=i[7],x=i[11],E=i[15],w=r[0],v=r[4],M=r[8],R=r[12],A=r[1],C=r[5],D=r[9],B=r[13],N=r[2],F=r[6],W=r[10],H=r[14],X=r[3],z=r[7],$=r[11],J=r[15];return s[0]=o*w+a*A+l*N+u*X,s[4]=o*v+a*C+l*F+u*z,s[8]=o*M+a*D+l*W+u*$,s[12]=o*R+a*B+l*H+u*J,s[1]=f*w+h*A+c*N+p*X,s[5]=f*v+h*C+c*F+p*z,s[9]=f*M+h*D+c*W+p*$,s[13]=f*R+h*B+c*H+p*J,s[2]=g*w+S*A+_*N+d*X,s[6]=g*v+S*C+_*F+d*z,s[10]=g*M+S*D+_*W+d*$,s[14]=g*R+S*B+_*H+d*J,s[3]=m*w+y*A+x*N+E*X,s[7]=m*v+y*C+x*F+E*z,s[11]=m*M+y*D+x*W+E*$,s[15]=m*R+y*B+x*H+E*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],h=e[6],c=e[10],p=e[14],g=e[3],S=e[7],_=e[11],d=e[15],m=l*p-u*c,y=a*p-u*h,x=a*c-l*h,E=o*p-u*f,w=o*c-l*f,v=o*h-a*f;return t*(S*m-_*y+d*x)-i*(g*m-_*E+d*w)+r*(g*y-S*E+d*v)-s*(g*x-S*w+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return t*(o*f-a*u)-i*(s*f-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],h=e[9],c=e[10],p=e[11],g=e[12],S=e[13],_=e[14],d=e[15],m=t*a-i*o,y=t*l-r*o,x=t*u-s*o,E=i*l-r*a,w=i*u-s*a,v=r*u-s*l,M=f*S-h*g,R=f*_-c*g,A=f*d-p*g,C=h*_-c*S,D=h*d-p*S,B=c*d-p*_,N=m*B-y*D+x*C+E*A-w*R+v*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/N;return e[0]=(a*B-l*D+u*C)*F,e[1]=(r*D-i*B-s*C)*F,e[2]=(S*v-_*w+d*E)*F,e[3]=(c*w-h*v-p*E)*F,e[4]=(l*A-o*B-u*R)*F,e[5]=(t*B-r*A+s*R)*F,e[6]=(_*x-g*v-d*y)*F,e[7]=(f*v-c*x+p*y)*F,e[8]=(o*D-a*A+u*M)*F,e[9]=(i*A-t*D-s*M)*F,e[10]=(g*w-S*x+d*m)*F,e[11]=(h*x-f*w-p*m)*F,e[12]=(a*R-o*C-l*M)*F,e[13]=(t*C-i*R+r*M)*F,e[14]=(S*y-g*E-_*m)*F,e[15]=(f*E-h*y+c*m)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,f=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,f=o+o,h=a+a,c=s*u,p=s*f,g=s*h,S=o*f,_=o*h,d=a*h,m=l*u,y=l*f,x=l*h,E=i.x,w=i.y,v=i.z;return r[0]=(1-(S+d))*E,r[1]=(p+x)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(p-x)*w,r[5]=(1-(c+d))*w,r[6]=(_+m)*w,r[7]=0,r[8]=(g+y)*v,r[9]=(_-m)*v,r[10]=(1-(c+S))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Cs.set(r[0],r[1],r[2]).length();const a=Cs.set(r[4],r[5],r[6]).length(),l=Cs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Mi.copy(this);const u=1/o,f=1/a,h=1/l;return Mi.elements[0]*=u,Mi.elements[1]*=u,Mi.elements[2]*=u,Mi.elements[4]*=f,Mi.elements[5]*=f,Mi.elements[6]*=f,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,f=2*s/(t-e),h=2*s/(i-r),c=(t+e)/(t-e),p=(i+r)/(i-r);let g,S;if(l)g=s/(o-s),S=o*s/(o-s);else if(a===Pi)g=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===Ja)g=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,f=2/(t-e),h=2/(i-r),c=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,S;if(l)g=1/(o-s),S=o/(o-s);else if(a===Pi)g=-2/(o-s),S=-(o+s)/(o-s);else if(a===Ja)g=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};yc.prototype.isMatrix4=!0;let ft=yc;const Cs=new U,Mi=new ft,dE=new U(0,0,0),pE=new U(1,1,1),Mr=new U,Ul=new U,Zn=new U,Q0=new ft,j0=new Ui;class On{constructor(e=0,t=0,i=0,r=On.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],h=r[2],c=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return j0.setFromEuler(this),this.setFromQuaternion(j0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class sy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mE=0;const eg=new U,Ps=new Ui,Qi=new ft,Fl=new U,Vo=new U,gE=new U,vE=new Ui,tg=new U(1,0,0),ng=new U(0,1,0),ig=new U(0,0,1),rg={type:"added"},_E={type:"removed"},Ls={type:"childadded",child:null},Rf={type:"childremoved",child:null};class nn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new U,t=new On,i=new Ui,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Qe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(tg,e)}rotateY(e){return this.rotateOnAxis(ng,e)}rotateZ(e){return this.rotateOnAxis(ig,e)}translateOnAxis(e,t){return eg.copy(e).applyQuaternion(this.quaternion),this.position.add(eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tg,e)}translateY(e){return this.translateOnAxis(ng,e)}translateZ(e){return this.translateOnAxis(ig,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fl.copy(e):Fl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Vo,Fl,this.up):Qi.lookAt(Fl,Vo,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ps.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_E),Rf.child=e,this.dispatchEvent(Rf),Rf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,gE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,vE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),h=o(e.shapes),c=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}nn.DEFAULT_UP=new U(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Wn extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xE={type:"move"};class Cf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const S of e.hand.values()){const _=t.getJointPose(S,i),d=this._getHandJoint(u,S);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],c=f.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&c>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const oy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function Pf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Oe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=sE(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Pf(o,s,e+1/3),this.g=Pf(o,s,e),this.b=Pf(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=zn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){const i=oy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return ct.workingToColorSpace(xn.copy(this),e),Math.round(st(xn.r*255,0,255))*65536+Math.round(st(xn.g*255,0,255))*256+Math.round(st(xn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(xn.copy(this),t);const i=xn.r,r=xn.g,s=xn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=zn){ct.workingToColorSpace(xn.copy(this),e);const t=xn.r,i=xn.g,r=xn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+t,Er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Er),e.getHSL(Ol);const i=Ef(Er.h,Ol.h,t),r=Ef(Er.s,Ol.s,t),s=Ef(Er.l,Ol.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Oe;Oe.NAMES=oy;class cm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new cm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fm extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ei=new U,ji=new U,Lf=new U,er=new U,Ns=new U,Is=new U,sg=new U,Nf=new U,If=new U,Df=new U,Uf=new Ut,Ff=new Ut,Of=new Ut;class fi{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ei.subVectors(e,t),r.cross(Ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ei.subVectors(r,t),ji.subVectors(i,t),Lf.subVectors(e,t);const o=Ei.dot(Ei),a=Ei.dot(ji),l=Ei.dot(Lf),u=ji.dot(ji),f=ji.dot(Lf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const c=1/h,p=(u*l-a*f)*c,g=(o*f-a*l)*c;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Uf.setScalar(0),Ff.setScalar(0),Of.setScalar(0),Uf.fromBufferAttribute(e,t),Ff.fromBufferAttribute(e,i),Of.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Uf,s.x),o.addScaledVector(Ff,s.y),o.addScaledVector(Of,s.z),o}static isFrontFacing(e,t,i,r){return Ei.subVectors(i,t),ji.subVectors(e,t),Ei.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ei.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return fi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ns.subVectors(r,i),Is.subVectors(s,i),Nf.subVectors(e,i);const l=Ns.dot(Nf),u=Is.dot(Nf);if(l<=0&&u<=0)return t.copy(i);If.subVectors(e,r);const f=Ns.dot(If),h=Is.dot(If);if(f>=0&&h<=f)return t.copy(r);const c=l*h-f*u;if(c<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(i).addScaledVector(Ns,o);Df.subVectors(e,s);const p=Ns.dot(Df),g=Is.dot(Df);if(g>=0&&p<=g)return t.copy(s);const S=p*u-l*g;if(S<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Is,a);const _=f*g-p*h;if(_<=0&&h-f>=0&&p-g>=0)return sg.subVectors(s,r),a=(h-f)/(h-f+(p-g)),t.copy(r).addScaledVector(sg,a);const d=1/(_+S+c);return o=S*d,a=c*d,t.copy(i).addScaledVector(Ns,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Qr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(s,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kl.copy(i.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wo),Bl.subVectors(this.max,Wo),Ds.subVectors(e.a,Wo),Us.subVectors(e.b,Wo),Fs.subVectors(e.c,Wo),wr.subVectors(Us,Ds),Tr.subVectors(Fs,Us),ts.subVectors(Ds,Fs);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-ts.z,ts.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,ts.z,0,-ts.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-ts.y,ts.x,0];return!kf(t,Ds,Us,Fs,Bl)||(t=[1,0,0,0,1,0,0,0,1],!kf(t,Ds,Us,Fs,Bl))?!1:(zl.crossVectors(wr,Tr),t=[zl.x,zl.y,zl.z],kf(t,Ds,Us,Fs,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const tr=[new U,new U,new U,new U,new U,new U,new U,new U],wi=new U,kl=new Qr,Ds=new U,Us=new U,Fs=new U,wr=new U,Tr=new U,ts=new U,Wo=new U,Bl=new U,zl=new U,ns=new U;function kf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ns.fromArray(n,s);const a=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),l=e.dot(ns),u=t.dot(ns),f=i.dot(ns);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const Wt=new U,Hl=new ce;let yE=0;class pi extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ey,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Bc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ny(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):iy(e,this.array)}}class ay extends pi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ly extends pi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends pi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const SE=new Qr,Xo=new U,Bf=new U;class ul{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):SE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);const t=Xo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Xo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(Bf)),this.expandByPoint(Xo.copy(e.center).sub(Bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ME=0;const li=new ft,zf=new nn,Os=new U,Jn=new Qr,Yo=new Qr,jt=new U;class hn extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tE(e)?ly:ay)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ul);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Jn.min,Yo.min),Jn.expandByPoint(jt),jt.addVectors(Jn.max,Yo.max),Jn.expandByPoint(jt)):(Jn.expandByPoint(Yo.min),Jn.expandByPoint(Yo.max))}Jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)jt.fromBufferAttribute(a,u),l&&(Os.fromBufferAttribute(e,u),jt.add(Os)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new U,l[R]=new U;const f=new U,h=new U,c=new U,p=new ce,g=new ce,S=new ce,_=new U,d=new U;function m(R,A,C){u[R]=u[A]=u[C]=1,f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,A),c.fromBufferAttribute(i,C),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,A),S.fromBufferAttribute(s,C),h.sub(f),c.sub(f),g.sub(p),S.sub(p);const D=1/(g.x*S.y-S.x*g.y);isFinite(D)&&(_.copy(h).multiplyScalar(S.y).addScaledVector(c,-g.y).multiplyScalar(D),d.copy(c).multiplyScalar(g.x).addScaledVector(h,-S.x).multiplyScalar(D),a[R].add(_),a[A].add(_),a[C].add(_),l[R].add(d),l[A].add(d),l[C].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,A=y.length;R<A;++R){const C=y[R],D=C.start,B=C.count;for(let N=D,F=D+B;N<F;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new U,E=new U,w=new U,v=new U;function M(R){w.fromBufferAttribute(r,R),v.copy(w);const A=a[R];x.copy(A),x.sub(w.multiplyScalar(w.dot(A))).normalize(),E.crossVectors(v,A);const D=E.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,A=i.count;R<A;++R)u[R]&&M(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,u=new U,f=new U,h=new U;if(e)for(let c=0,p=e.count;c<p;c+=3){const g=e.getX(c+0),S=e.getX(c+1),_=e.getX(c+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,_),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),a.add(f),l.add(f),u.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let c=0,p=t.count;c<p;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(c+0,f.x,f.y,f.z),i.setXYZ(c+1,f.x,f.y,f.z),i.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,h=a.normalized,c=new u.constructor(l.length*f);let p=0,g=0;for(let S=0,_=l.length;S<_;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*f;for(let d=0;d<f;d++)c[g++]=u[p++]}return new pi(c,f,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,h=u.length;f<h;f++){const c=u[f],p=e(c,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let h=0,c=u.length;h<c;h++){const p=u[h];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(t))}const s=e.morphAttributes;for(const u in s){const f=[],h=s[u];for(let c=0,p=h.length;c<p;c++)f.push(h[c].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class EE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ey,this.updateRanges=[],this.version=0,this.uuid=Jr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function og(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Jr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Rn=new U;class vc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Bc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){gc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new pi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new vc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ny(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):iy(e,this.data.array)}}const Hf=new U,wE=new U,TE=new Qe;class Pr{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Hf.subVectors(i,t).cross(wE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Hf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||TE.getNormalMatrix(e),r=this.coplanarPoint(Hf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let AE=0;class _r extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AE++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Ta,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gx,this.blendDst=Vx,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sf,this.stencilZFail=Sf,this.stencilZPass=Sf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class cl extends _r{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ks;const qo=new U,Bs=new U,zs=new U,Hs=new ce,$o=new ce,uy=new ft,Gl=new U,Ko=new U,Vl=new U,ag=new ce,Gf=new ce,lg=new ce;class zc extends nn{constructor(e=new cl){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new EE(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new vc(i,3,0,!1)),ks.setAttribute("uv",new vc(i,2,3,!1))}this.geometry=ks,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),uy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Wl(Gl.set(-.5,-.5,0),zs,o,Bs,r,s),Wl(Ko.set(.5,-.5,0),zs,o,Bs,r,s),Wl(Vl.set(.5,.5,0),zs,o,Bs,r,s),ag.set(0,0),Gf.set(1,0),lg.set(1,1);let a=e.ray.intersectTriangle(Gl,Ko,Vl,!1,qo);if(a===null&&(Wl(Ko.set(-.5,.5,0),zs,o,Bs,r,s),Gf.set(0,1),a=e.ray.intersectTriangle(Gl,Vl,Ko,!1,qo),a===null))return;const l=e.ray.origin.distanceTo(qo);l<e.near||l>e.far||t.push({distance:l,point:qo.clone(),uv:fi.getInterpolation(qo,Gl,Ko,Vl,ag,Gf,lg,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Wl(n,e,t,i,r,s){Hs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?($o.x=s*Hs.x-r*Hs.y,$o.y=r*Hs.x+s*Hs.y):$o.copy(Hs),n.copy(e),n.x+=$o.x,n.y+=$o.y,n.applyMatrix4(uy)}const nr=new U,Vf=new U,Xl=new U,Yl=new U;class bE{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vf.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),Yl.copy(this.origin).sub(Vf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Xl),a=Yl.dot(this.direction),l=-Yl.dot(Xl),u=Yl.lengthSq(),f=Math.abs(1-o*o);let h,c,p,g;if(f>0)if(h=o*l-a,c=o*a-l,g=s*f,h>=0)if(c>=-g)if(c<=g){const S=1/f;h*=S,c*=S,p=h*(h+o*c+2*a)+c*(o*h+c+2*l)+u}else c=s,h=Math.max(0,-(o*c+a)),p=-h*h+c*(c+2*l)+u;else c=-s,h=Math.max(0,-(o*c+a)),p=-h*h+c*(c+2*l)+u;else c<=-g?(h=Math.max(0,-(-o*s+a)),c=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+c*(c+2*l)+u):c<=g?(h=0,c=Math.min(Math.max(-s,-l),s),p=c*(c+2*l)+u):(h=Math.max(0,-(o*s+a)),c=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+c*(c+2*l)+u);else c=o>0?-s:s,h=Math.max(0,-(o*c+a)),p=-h*h+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Vf).addScaledVector(Xl,c),p}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);const i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),f>=0?(s=(e.min.y-c.y)*f,o=(e.max.y-c.y)*f):(s=(e.max.y-c.y)*f,o=(e.min.y-c.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-c.z)*h,l=(e.max.z-c.z)*h):(a=(e.max.z-c.z)*h,l=(e.min.z-c.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,h=e.x-o.x,c=e.y-o.y,p=e.z-o.z,g=t.x-o.x,S=t.y-o.y,_=t.z-o.z,d=i.x-o.x,m=i.y-o.y,y=i.z-o.z,x=Math.abs(l),E=Math.abs(u),w=Math.abs(f);let v,M,R,A,C,D,B,N,F,W,H,X;if(x>=E&&x>=w?(R=l,D=h,F=g,X=d,l>=0?(v=u,M=f,A=c,C=p,B=S,N=_,W=m,H=y):(v=f,M=u,A=p,C=c,B=_,N=S,W=y,H=m)):E>=w?(R=u,D=c,F=S,X=m,u>=0?(v=f,M=l,A=p,C=h,B=_,N=g,W=y,H=d):(v=l,M=f,A=h,C=p,B=g,N=_,W=d,H=y)):(R=f,D=p,F=_,X=y,f>=0?(v=l,M=u,A=h,C=c,B=g,N=S,W=d,H=m):(v=u,M=l,A=c,C=h,B=S,N=g,W=m,H=d)),R===0)return null;const z=v/R,$=M/R,J=1/R,ve=A-z*D,Ie=C-$*D,ee=B-z*F,ae=N-$*F,Se=W-z*X,pe=H-$*X,we=Se*ae-pe*ee,De=ve*pe-Ie*Se,ht=ee*Ie-ae*ve;if(r){if(we<0||De<0||ht<0)return null}else if((we<0||De<0||ht<0)&&(we>0||De>0||ht>0))return null;const Ge=we+De+ht;if(Ge===0)return null;const Ke=J*(we*D+De*F+ht*X);return(Ge>0?Ke<0:Ke>0)?null:this.at(Ke/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fl extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ug=new ft,is=new bE,ql=new ul,cg=new U,$l=new U,Kl=new U,Zl=new U,Wf=new U,Jl=new U,fg=new U,Ql=new U;class Tn extends nn{constructor(e=new hn,t=new fl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Jl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],h=s[l];f!==0&&(Wf.fromBufferAttribute(h,e),o?Jl.addScaledVector(Wf,f):Jl.addScaledVector(Wf.sub(t),f))}t.add(Jl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(ql.containsPoint(is.origin)===!1&&(is.intersectSphere(ql,cg)===null||is.origin.distanceToSquared(cg)>(e.far-e.near)**2))&&(ug.copy(s).invert(),is.copy(e.ray).applyMatrix4(ug),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,c=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=c.length;g<S;g++){const _=c[g],d=o[_.materialIndex],m=Math.max(_.start,p.start),y=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let x=m,E=y;x<E;x+=3){const w=a.getX(x),v=a.getX(x+1),M=a.getX(x+2);r=jl(this,d,e,i,u,f,h,w,v,M),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let _=g,d=S;_<d;_+=3){const m=a.getX(_),y=a.getX(_+1),x=a.getX(_+2);r=jl(this,o,e,i,u,f,h,m,y,x),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=c.length;g<S;g++){const _=c[g],d=o[_.materialIndex],m=Math.max(_.start,p.start),y=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let x=m,E=y;x<E;x+=3){const w=x,v=x+1,M=x+2;r=jl(this,d,e,i,u,f,h,w,v,M),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let _=g,d=S;_<d;_+=3){const m=_,y=_+1,x=_+2;r=jl(this,o,e,i,u,f,h,m,y,x),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function RE(n,e,t,i,r,s,o,a){let l;if(e.side===Dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===gr,a),l===null)return null;Ql.copy(a),Ql.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Ql);return u<t.near||u>t.far?null:{distance:u,point:Ql.clone(),object:n}}function jl(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,$l),n.getVertexPosition(l,Kl),n.getVertexPosition(u,Zl);const f=RE(n,e,t,i,$l,Kl,Zl,fg);if(f){const h=new U;fi.getBarycoord(fg,$l,Kl,Zl,h),r&&(f.uv=fi.getInterpolatedAttribute(r,a,l,u,h,new ce)),s&&(f.uv1=fi.getInterpolatedAttribute(s,a,l,u,h,new ce)),o&&(f.normal=fi.getInterpolatedAttribute(o,a,l,u,h,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new U,materialIndex:0};fi.getNormal($l,Kl,Zl,c.normal),f.face=c,f.barycoord=h}return f}class cy extends En{constructor(e=null,t=1,i=1,r,s,o,a,l,u=un,f=un,h,c){super(null,o,a,l,u,f,r,s,h,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hg extends pi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new ft,dg=new ft,eu=[],pg=new Qr,CE=new ft,Zo=new Tn,Jo=new ul;class hl extends Tn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,CE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),pg.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(pg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ul),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),Jo.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),e.ray.intersectsSphere(Jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Gs),dg.multiplyMatrices(i,Gs),Zo.matrixWorld=dg,Zo.raycast(e,eu);for(let o=0,a=eu.length;o<a;o++){const l=eu[o];l.instanceId=s,l.object=this,t.push(l)}eu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new cy(new Float32Array(r*this.count),r,this.count,sm,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rs=new ul,PE=new ce(.5,.5),tu=new U;class Qa{constructor(e=new Pr,t=new Pr,i=new Pr,r=new Pr,s=new Pr,o=new Pr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],f=s[4],h=s[5],c=s[6],p=s[7],g=s[8],S=s[9],_=s[10],d=s[11],m=s[12],y=s[13],x=s[14],E=s[15];if(r[0].setComponents(u-o,p-f,d-g,E-m).normalize(),r[1].setComponents(u+o,p+f,d+g,E+m).normalize(),r[2].setComponents(u+a,p+h,d+S,E+y).normalize(),r[3].setComponents(u-a,p-h,d-S,E-y).normalize(),i)r[4].setComponents(l,c,_,x).normalize(),r[5].setComponents(u-l,p-c,d-_,E-x).normalize();else if(r[4].setComponents(u-l,p-c,d-_,E-x).normalize(),t===Pi)r[5].setComponents(u+l,p+c,d+_,E+x).normalize();else if(t===Ja)r[5].setComponents(l,c,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=PE.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(tu.x=r.normal.x>0?e.max.x:e.min.x,tu.y=r.normal.y>0?e.max.y:e.min.y,tu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mg=new ft;class hm{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];mg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Qa),i[r].setFromProjectionMatrix(mg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qa),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new hm().copy(this)}}class fy extends En{constructor(e=[],t=yo,i,r,s,o,a,l,u,f){super(e,t,i,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hy extends En{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Eo extends En{constructor(e,t,i=$i,r,s,o,a=un,l=un,u,f=qr,h=1){if(f!==qr&&f!==Fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:h};super(c,r,s,o,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new um(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class dy extends Eo{constructor(e,t=$i,i=yo,r,s,o=un,a=un,l,u=qr){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class py extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class As extends hn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],h=[];let c=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(h,2));function g(S,_,d,m,y,x,E,w,v,M,R){const A=x/v,C=E/M,D=x/2,B=E/2,N=w/2,F=v+1,W=M+1;let H=0,X=0;const z=new U;for(let $=0;$<W;$++){const J=$*C-B;for(let ve=0;ve<F;ve++){const Ie=ve*A-D;z[S]=Ie*m,z[_]=J*y,z[d]=N,u.push(z.x,z.y,z.z),z[S]=0,z[_]=0,z[d]=w>0?1:-1,f.push(z.x,z.y,z.z),h.push(ve/v),h.push(1-$/M),H+=1}}for(let $=0;$<M;$++)for(let J=0;J<v;J++){const ve=c+J+F*$,Ie=c+J+F*($+1),ee=c+(J+1)+F*($+1),ae=c+(J+1)+F*$;l.push(ve,Ie,ae),l.push(Ie,ee,ae),X+=6}a.addGroup(p,X,R),p+=X,c+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ln extends hn{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],f=t/2,h=Math.PI/2*e,c=t,p=2*h+c,g=i*2+s,S=r+1,_=new U,d=new U;for(let m=0;m<=g;m++){let y=0,x=0,E=0,w=0;if(m<=i){const R=m/i,A=R*Math.PI/2;x=-f-e*Math.cos(A),E=e*Math.sin(A),w=-e*Math.cos(A),y=R*h}else if(m<=i+s){const R=(m-i)/s;x=-f+R*t,E=e,w=0,y=h+R*c}else{const R=(m-i-s)/i,A=R*Math.PI/2;x=f+e*Math.sin(A),E=e*Math.cos(A),w=e*Math.sin(A),y=h+c+R*h}const v=Math.max(0,Math.min(1,y/p));let M=0;m===0?M=.5/r:m===g&&(M=-.5/r);for(let R=0;R<=r;R++){const A=R/r,C=A*Math.PI*2,D=Math.sin(C),B=Math.cos(C);d.x=-E*B,d.y=x,d.z=E*D,a.push(d.x,d.y,d.z),_.set(-E*B,w,E*D),_.normalize(),l.push(_.x,_.y,_.z),u.push(A+M,v)}if(m>0){const R=(m-1)*S;for(let A=0;A<r;A++){const C=R+A,D=R+A+1,B=m*S+A,N=m*S+A+1;o.push(C,D,B),o.push(D,N,B)}}}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class dm extends hn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new U,f=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,c=3;h<=t;h++,c+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[c]/e+1)/2,f.y=(o[c+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rn extends hn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],c=[],p=[];let g=0;const S=[],_=i/2;let d=0;m(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(p,2));function m(){const x=new U,E=new U;let w=0;const v=(t-e)/i;for(let M=0;M<=s;M++){const R=[],A=M/s,C=A*(t-e)+e;for(let D=0;D<=r;D++){const B=D/r,N=B*l+a,F=Math.sin(N),W=Math.cos(N);E.x=C*F,E.y=-A*i+_,E.z=C*W,h.push(E.x,E.y,E.z),x.set(F,v,W).normalize(),c.push(x.x,x.y,x.z),p.push(B,1-A),R.push(g++)}S.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){const A=S[R][M],C=S[R+1][M],D=S[R+1][M+1],B=S[R][M+1];(e>0||R!==0)&&(f.push(A,C,B),w+=3),(t>0||R!==s-1)&&(f.push(C,D,B),w+=3)}u.addGroup(d,w,0),d+=w}function y(x){const E=g,w=new ce,v=new U;let M=0;const R=x===!0?e:t,A=x===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,_*A,0),c.push(0,A,0),p.push(.5,.5),g++;const C=g;for(let D=0;D<=r;D++){const N=D/r*l+a,F=Math.cos(N),W=Math.sin(N);v.x=R*W,v.y=_*A,v.z=R*F,h.push(v.x,v.y,v.z),c.push(0,A,0),w.x=F*.5+.5,w.y=W*.5*A+.5,p.push(w.x,w.y),g++}for(let D=0;D<r;D++){const B=E+D,N=C+D;x===!0?f.push(N,N+1,B):f.push(N+1,N,B),M+=3}u.addGroup(d,M,x===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _c extends rn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new _c(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const f=i[r],c=i[r+1]-f,p=(o-f)/c;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ce:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],o=[],a=new U,l=new ft;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let u=Number.MAX_VALUE;const f=Math.abs(r[0].x),h=Math.abs(r[0].y),c=Math.abs(r[0].z);f<=u&&(u=f,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),c<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(st(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(st(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class pm extends Ki{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=l-this.aX,p=u-this.aY;l=c*f-p*h+this.aX,u=c*h+p*f+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class LE extends pm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function mm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,f,h){let c=(o-s)/u-(a-s)/(u+f)+(a-o)/f,p=(a-o)/f-(l-o)/(f+h)+(l-a)/h;c*=f,p*=f,r(o,a,c,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const gg=new U,vg=new U,Xf=new mm,Yf=new mm,qf=new mm;class NE extends Ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,f;this.closed||a>0?u=r[(a-1)%s]:(vg.subVectors(r[0],r[1]).add(r[0]),u=vg);const h=r[a%s],c=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(gg.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=gg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),S=Math.pow(h.distanceToSquared(c),p),_=Math.pow(c.distanceToSquared(f),p);S<1e-4&&(S=1),g<1e-4&&(g=S),_<1e-4&&(_=S),Xf.initNonuniformCatmullRom(u.x,h.x,c.x,f.x,g,S,_),Yf.initNonuniformCatmullRom(u.y,h.y,c.y,f.y,g,S,_),qf.initNonuniformCatmullRom(u.z,h.z,c.z,f.z,g,S,_)}else this.curveType==="catmullrom"&&(Xf.initCatmullRom(u.x,h.x,c.x,f.x,this.tension),Yf.initCatmullRom(u.y,h.y,c.y,f.y,this.tension),qf.initCatmullRom(u.z,h.z,c.z,f.z,this.tension));return i.set(Xf.calc(l),Yf.calc(l),qf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _g(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function IE(n,e){const t=1-n;return t*t*e}function DE(n,e){return 2*(1-n)*n*e}function UE(n,e){return n*n*e}function Aa(n,e,t,i){return IE(n,e)+DE(n,t)+UE(n,i)}function FE(n,e){const t=1-n;return t*t*t*e}function OE(n,e){const t=1-n;return 3*t*t*n*e}function kE(n,e){return 3*(1-n)*n*n*e}function BE(n,e){return n*n*n*e}function ba(n,e,t,i,r){return FE(n,e)+OE(n,t)+kE(n,i)+BE(n,r)}class my extends Ki{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ba(e,r.x,s.x,o.x,a.x),ba(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zE extends Ki{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ba(e,r.x,s.x,o.x,a.x),ba(e,r.y,s.y,o.y,a.y),ba(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gy extends Ki{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class HE extends Ki{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vy extends Ki{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Aa(e,r.x,s.x,o.x),Aa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class GE extends Ki{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Aa(e,r.x,s.x,o.x),Aa(e,r.y,s.y,o.y),Aa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _y extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],f=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(_g(a,l.x,u.x,f.x,h.x),_g(a,l.y,u.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var Yd=Object.freeze({__proto__:null,ArcCurve:LE,CatmullRomCurve3:NE,CubicBezierCurve:my,CubicBezierCurve3:zE,EllipseCurve:pm,LineCurve:gy,LineCurve3:HE,QuadraticBezierCurve:vy,QuadraticBezierCurve3:GE,SplineCurve:_y});class VE extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const f=l[u];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Yd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class xg extends VE{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new gy(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new vy(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new my(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new _y(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new pm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gm extends xg{constructor(e){super(e),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new xg().fromJSON(r))}return this}}function WE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=xy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=KE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let f=a,h=l;for(let c=t;c<r;c+=t){const p=n[c],g=n[c+1];p<a&&(a=p),g<l&&(l=g),p>f&&(f=p),g>h&&(h=g)}u=Math.max(f-a,h-l),u=u!==0?32767/u:0}return ja(s,o,t,a,l,u,0),o}function xy(n,e,t,i,r){let s;if(r===ow(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=yg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=yg(o/i|0,n[o],n[o+1],s);return s&&wo(s,s.next)&&(tl(s),s=s.next),s}function Ms(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wo(t,t.next)||Ft(t.prev,t,t.next)===0)){if(tl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ja(n,e,t,i,r,s,o){if(!n)return;!o&&s&&ew(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?YE(n,i,r,s):XE(n)){e.push(l.i,n.i,u.i),tl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=qE(Ms(n),e),ja(n,e,t,i,r,s,2)):o===2&&$E(n,e,t,i,r,s):ja(Ms(n),e,t,i,r,s,1);break}}}function XE(n){const e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,f=Math.min(r,s,o),h=Math.min(a,l,u),c=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=c&&g.y>=h&&g.y<=p&&ha(r,a,s,l,o,u,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function YE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ft(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,f=r.y,h=s.y,c=o.y,p=Math.min(a,l,u),g=Math.min(f,h,c),S=Math.max(a,l,u),_=Math.max(f,h,c),d=qd(p,g,e,t,i),m=qd(S,_,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=d&&x&&x.z<=m;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=_&&y!==r&&y!==o&&ha(a,f,l,h,u,c,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=S&&x.y>=g&&x.y<=_&&x!==r&&x!==o&&ha(a,f,l,h,u,c,x.x,x.y)&&Ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=_&&y!==r&&y!==o&&ha(a,f,l,h,u,c,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=m;){if(x.x>=p&&x.x<=S&&x.y>=g&&x.y<=_&&x!==r&&x!==o&&ha(a,f,l,h,u,c,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!wo(i,r)&&Sy(i,t,t.next,r)&&el(i,r)&&el(r,i)&&(e.push(i.i,t.i,r.i),tl(t),tl(t.next),t=n=r),t=t.next}while(t!==n);return Ms(t)}function $E(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iw(o,a)){let l=My(o,a);o=Ms(o,o.next),l=Ms(l,l.next),ja(o,e,t,i,r,s,0),ja(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function KE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=xy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(nw(u))}r.sort(ZE);for(let s=0;s<r.length;s++)t=JE(r[s],t);return t}function ZE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function JE(n,e){const t=QE(n,e);if(!t)return e;const i=My(t,n);return Ms(i,i.next),Ms(t,t.next)}function QE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(wo(n,t))return t;do{if(wo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let f=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&yy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);el(t,n)&&(h<f||h===f&&(t.x>o.x||t.x===o.x&&jE(o,t)))&&(o=t,f=h)}t=t.next}while(t!==a);return o}function jE(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function ew(n,e,t,i){let r=n;do r.z===0&&(r.z=qd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,tw(r)}function tw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function qd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function nw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function yy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ha(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&yy(n,e,t,i,r,s,o,a)}function iw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!rw(n,e)&&(el(n,e)&&el(e,n)&&sw(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||wo(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wo(n,e){return n.x===e.x&&n.y===e.y}function Sy(n,e,t,i){const r=iu(Ft(n,e,t)),s=iu(Ft(n,e,i)),o=iu(Ft(t,i,n)),a=iu(Ft(t,i,e));return!!(r!==s&&o!==a||r===0&&nu(n,t,e)||s===0&&nu(n,i,e)||o===0&&nu(t,n,i)||a===0&&nu(t,e,i))}function nu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function iu(n){return n>0?1:n<0?-1:0}function rw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Sy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function el(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function sw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function My(n,e){const t=$d(n.i,n.x,n.y),i=$d(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function yg(n,e,t,i){const r=$d(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function tl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $d(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ow(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class aw{static triangulate(e,t,i=2){return WE(e,t,i)}}class ro{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ro.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Sg(e),Mg(i,e);let o=e.length;t.forEach(Sg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Mg(i,t[l]);const a=aw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Sg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Hc extends hn{constructor(e=new gm([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:lw;let y,x=!1,E,w,v,M;if(d){y=d.getSpacedPoints(f),x=!0,c=!1;const se=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(f,se),w=new U,v=new U,M=new U}c||(_=0,p=0,g=0,S=0);const R=a.extractPoints(u);let A=R.shape;const C=R.holes;if(!ro.isClockWise(A)){A=A.reverse();for(let se=0,_e=C.length;se<_e;se++){const fe=C[se];ro.isClockWise(fe)&&(C[se]=fe.reverse())}}function B(se){const fe=10000000000000001e-36;let he=se[0];for(let Me=1;Me<=se.length;Me++){const qe=Me%se.length,Re=se[qe],Ze=Re.x-he.x,We=Re.y-he.y,nt=Ze*Ze+We*We,O=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(he.x),Math.abs(he.y)),Tt=fe*O*O;if(nt<=Tt){se.splice(qe,1),Me--;continue}he=Re}}B(A),C.forEach(B);const N=C.length,F=A;for(let se=0;se<N;se++){const _e=C[se];A=A.concat(_e)}function W(se,_e,fe){return _e||gt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(_e,fe)}const H=A.length;function X(se,_e,fe){let he,Me,qe;const Re=se.x-_e.x,Ze=se.y-_e.y,We=fe.x-se.x,nt=fe.y-se.y,O=Re*Re+Ze*Ze,Tt=Re*nt-Ze*We;if(Math.abs(Tt)>Number.EPSILON){const $e=Math.sqrt(O),pt=Math.sqrt(We*We+nt*nt),Te=_e.x-Ze/$e,at=_e.y+Re/$e,Le=fe.x-nt/pt,Xe=fe.y+We/pt,P=((Le-Te)*nt-(Xe-at)*We)/(Re*nt-Ze*We);he=Te+Re*P-se.x,Me=at+Ze*P-se.y;const T=he*he+Me*Me;if(T<=2)return new ce(he,Me);qe=Math.sqrt(T/2)}else{let $e=!1;Re>Number.EPSILON?We>Number.EPSILON&&($e=!0):Re<-Number.EPSILON?We<-Number.EPSILON&&($e=!0):Math.sign(Ze)===Math.sign(nt)&&($e=!0),$e?(he=-Ze,Me=Re,qe=Math.sqrt(O)):(he=Re,Me=Ze,qe=Math.sqrt(O/2))}return new ce(he/qe,Me/qe)}const z=[];for(let se=0,_e=F.length,fe=_e-1,he=se+1;se<_e;se++,fe++,he++)fe===_e&&(fe=0),he===_e&&(he=0),z[se]=X(F[se],F[fe],F[he]);const $=[];let J,ve=z.concat();for(let se=0,_e=N;se<_e;se++){const fe=C[se];J=[];for(let he=0,Me=fe.length,qe=Me-1,Re=he+1;he<Me;he++,qe++,Re++)qe===Me&&(qe=0),Re===Me&&(Re=0),J[he]=X(fe[he],fe[qe],fe[Re]);$.push(J),ve=ve.concat(J)}let Ie;if(_===0)Ie=ro.triangulateShape(F,C);else{const se=[],_e=[];for(let fe=0;fe<_;fe++){const he=fe/_,Me=p*Math.cos(he*Math.PI/2),qe=g*Math.sin(he*Math.PI/2)+S;for(let Re=0,Ze=F.length;Re<Ze;Re++){const We=W(F[Re],z[Re],qe);De(We.x,We.y,-Me),he===0&&se.push(We)}for(let Re=0,Ze=N;Re<Ze;Re++){const We=C[Re];J=$[Re];const nt=[];for(let O=0,Tt=We.length;O<Tt;O++){const $e=W(We[O],J[O],qe);De($e.x,$e.y,-Me),he===0&&nt.push($e)}he===0&&_e.push(nt)}}Ie=ro.triangulateShape(se,_e)}const ee=Ie.length,ae=g+S;for(let se=0;se<H;se++){const _e=c?W(A[se],ve[se],ae):A[se];x?(v.copy(E.normals[0]).multiplyScalar(_e.x),w.copy(E.binormals[0]).multiplyScalar(_e.y),M.copy(y[0]).add(v).add(w),De(M.x,M.y,M.z)):De(_e.x,_e.y,0)}for(let se=1;se<=f;se++)for(let _e=0;_e<H;_e++){const fe=c?W(A[_e],ve[_e],ae):A[_e];x?(v.copy(E.normals[se]).multiplyScalar(fe.x),w.copy(E.binormals[se]).multiplyScalar(fe.y),M.copy(y[se]).add(v).add(w),De(M.x,M.y,M.z)):De(fe.x,fe.y,h/f*se)}for(let se=_-1;se>=0;se--){const _e=se/_,fe=p*Math.cos(_e*Math.PI/2),he=g*Math.sin(_e*Math.PI/2)+S;for(let Me=0,qe=F.length;Me<qe;Me++){const Re=W(F[Me],z[Me],he);De(Re.x,Re.y,h+fe)}for(let Me=0,qe=C.length;Me<qe;Me++){const Re=C[Me];J=$[Me];for(let Ze=0,We=Re.length;Ze<We;Ze++){const nt=W(Re[Ze],J[Ze],he);x?De(nt.x,nt.y+y[f-1].y,y[f-1].x+fe):De(nt.x,nt.y,h+fe)}}}Se(),pe();function Se(){const se=r.length/3;if(c){let _e=0,fe=H*_e;for(let he=0;he<ee;he++){const Me=Ie[he];ht(Me[2]+fe,Me[1]+fe,Me[0]+fe)}_e=f+_*2,fe=H*_e;for(let he=0;he<ee;he++){const Me=Ie[he];ht(Me[0]+fe,Me[1]+fe,Me[2]+fe)}}else{for(let _e=0;_e<ee;_e++){const fe=Ie[_e];ht(fe[2],fe[1],fe[0])}for(let _e=0;_e<ee;_e++){const fe=Ie[_e];ht(fe[0]+H*f,fe[1]+H*f,fe[2]+H*f)}}i.addGroup(se,r.length/3-se,0)}function pe(){const se=r.length/3;let _e=0;we(F,_e),_e+=F.length;for(let fe=0,he=C.length;fe<he;fe++){const Me=C[fe];we(Me,_e),_e+=Me.length}i.addGroup(se,r.length/3-se,1)}function we(se,_e){let fe=se.length;for(;--fe>=0;){const he=fe;let Me=fe-1;Me<0&&(Me=se.length-1);for(let qe=0,Re=f+_*2;qe<Re;qe++){const Ze=H*qe,We=H*(qe+1),nt=_e+he+Ze,O=_e+Me+Ze,Tt=_e+Me+We,$e=_e+he+We;Ge(nt,O,Tt,$e)}}}function De(se,_e,fe){l.push(se),l.push(_e),l.push(fe)}function ht(se,_e,fe){Ke(se),Ke(_e),Ke(fe);const he=r.length/3,Me=m.generateTopUV(i,r,he-3,he-2,he-1);Ve(Me[0]),Ve(Me[1]),Ve(Me[2])}function Ge(se,_e,fe,he){Ke(se),Ke(_e),Ke(he),Ke(_e),Ke(fe),Ke(he);const Me=r.length/3,qe=m.generateSideWallUV(i,r,Me-6,Me-3,Me-2,Me-1);Ve(qe[0]),Ve(qe[1]),Ve(qe[3]),Ve(qe[1]),Ve(qe[2]),Ve(qe[3])}function Ke(se){r.push(l[se*3+0]),r.push(l[se*3+1]),r.push(l[se*3+2])}function Ve(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return uw(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Yd[r.type]().fromJSON(r)),new Hc(i,e.options)}}const lw={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],f=e[r*3+1];return[new ce(s,o),new ce(a,l),new ce(u,f)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],f=e[i*3+1],h=e[i*3+2],c=e[r*3],p=e[r*3+1],g=e[r*3+2],S=e[s*3],_=e[s*3+1],d=e[s*3+2];return Math.abs(a-f)<Math.abs(o-u)?[new ce(o,1-l),new ce(u,1-h),new ce(c,1-g),new ce(S,1-d)]:[new ce(a,1-l),new ce(f,1-h),new ce(p,1-g),new ce(_,1-d)]}};function uw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class vm extends hn{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],f=1/t,h=new U,c=new ce,p=new U,g=new U,S=new U;let _=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:_=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-_,p.z=d*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:_=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-_,p.z=d*0,g.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(g)}for(let m=0;m<=t;m++){const y=i+m*f*r,x=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*x,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),c.x=m/t,c.y=w/(e.length-1),a.push(c.x,c.y);const v=l[3*w+0]*x,M=l[3*w+1],R=l[3*w+0]*E;u.push(v,M,R)}}for(let m=0;m<t;m++)for(let y=0;y<e.length-1;y++){const x=y+m*e.length,E=x,w=x+e.length,v=x+e.length+1,M=x+1;s.push(E,w,M),s.push(v,M,w)}this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vm(e.points,e.segments,e.phiStart,e.phiLength)}}class xr extends hn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,h=e/a,c=t/l,p=[],g=[],S=[],_=[];for(let d=0;d<f;d++){const m=d*c-o;for(let y=0;y<u;y++){const x=y*h-s;g.push(x,-m,0),S.push(0,0,1),_.push(y/a),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const y=m+u*d,x=m+u*(d+1),E=m+1+u*(d+1),w=m+1+u*d;p.push(y,x,w),p.push(x,E,w)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(S,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.width,e.height,e.widthSegments,e.heightSegments)}}class vt extends hn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const f=[],h=new U,c=new U,p=[],g=[],S=[],_=[];for(let d=0;d<=i;d++){const m=[],y=d/i,x=o+y*a,E=e*Math.cos(x),w=Math.sqrt(e*e-E*E);let v=0;d===0&&o===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const R=M/t,A=r+R*s;h.x=-w*Math.cos(A),h.y=E,h.z=w*Math.sin(A),g.push(h.x,h.y,h.z),c.copy(h).normalize(),S.push(c.x,c.y,c.z),_.push(R+v,1-y),m.push(u++)}f.push(m)}for(let d=0;d<i;d++)for(let m=0;m<t;m++){const y=f[d][m+1],x=f[d][m],E=f[d+1][m],w=f[d+1][m+1];(d!==0||o>0)&&p.push(y,x,w),(d!==i-1||l<Math.PI)&&p.push(x,E,w)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(S,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ii extends hn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],h=[],c=new U,p=new U,g=new U;for(let S=0;S<=i;S++){const _=o+S/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+t*Math.cos(_))*Math.cos(m),p.y=(e+t*Math.cos(_))*Math.sin(m),p.z=t*Math.sin(_),u.push(p.x,p.y,p.z),c.x=e*Math.cos(m),c.y=e*Math.sin(m),g.subVectors(p,c).normalize(),f.push(g.x,g.y,g.z),h.push(d/r),h.push(S/i)}}for(let S=1;S<=i;S++)for(let _=1;_<=r;_++){const d=(r+1)*S+_-1,m=(r+1)*(S-1)+_-1,y=(r+1)*(S-1)+_,x=(r+1)*S+_;l.push(d,m,x),l.push(m,y,x)}this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function To(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Eg(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Eg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pn(n){const e={};for(let t=0;t<n.length;t++){const i=To(n[t]);for(const r in i)e[r]=i[r]}return e}function Eg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ey(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const nl={clone:To,merge:Pn};var fw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fw,this.fragmentShader=hw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=cw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wy extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xc extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dw extends _r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wg extends _r{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class pw extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mw extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gw extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gc extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ty extends Gc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const $f=new ft,Tg=new U,Ag=new U;class Ay{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qa,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tg),Ag.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ag),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){$f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($f,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Ja||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply($f)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ru=new U,su=new Ui,ki=new U;class by extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ru,su,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,su,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ru,su,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,su,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new U,bg=new ce,Rg=new ce;class jn extends by{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xd*2*Math.atan(Math.tan(Mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,bg,Rg),t.subVectors(Rg,bg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vw extends Ay{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ry extends Gc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new vw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class _m extends by{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _w extends Ay{constructor(){super(new _m(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kd extends Gc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new _w}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Vs=-90,Ws=1;class Zd extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jn(Vs,Ws,e,t);r.layers=this.layers,this.add(r);const s=new jn(Vs,Ws,e,t);s.layers=this.layers,this.add(s);const o=new jn(Vs,Ws,e,t);o.layers=this.layers,this.add(o);const a=new jn(Vs,Ws,e,t);a.layers=this.layers,this.add(a);const l=new jn(Vs,Ws,e,t);l.layers=this.layers,this.add(l);const u=new jn(Vs,Ws,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,f]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,c,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class xw extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class yw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Sw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Sw(){this._document.hidden===!1&&this.reset()}function Cg(n,e,t,i){const r=Mw(i);switch(t){case Kx:return n*e;case sm:return n*e/r.components*r.byteLength;case om:return n*e/r.components*r.byteLength;case Ss:return n*e*2/r.components*r.byteLength;case am:return n*e*2/r.components*r.byteLength;case Zx:return n*e*3/r.components*r.byteLength;case Xi:return n*e*4/r.components*r.byteLength;case lm:return n*e*4/r.components*r.byteLength;case Lu:case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Iu:case Du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gd:case _d:return Math.max(n,16)*Math.max(e,8)/4;case md:case vd:return Math.max(n,8)*Math.max(e,8)/2;case xd:case yd:case Md:case Ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sd:case fc:case wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Od:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bd:case zd:case Hd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gd:case Vd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hc:case Wd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mw(n){switch(n){case ei:case Xx:return{byteLength:1,components:1};case Za:case Yx:case Un:return{byteLength:2,components:1};case im:case rm:return{byteLength:2,components:4};case $i:case nm:case Ci:return{byteLength:4,components:1};case qx:case $x:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ew(n){const e=new WeakMap;function t(a,l){const u=a.array,f=a.usage,h=u.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,u,f),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const f=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,f);else{h.sort((p,g)=>p.start-g.start);let c=0;for(let p=1;p<h.length;p++){const g=h[c],S=h[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++c,h[c]=S)}h.length=c+1;for(let p=0,g=h.length;p<g;p++){const S=h[p];n.bufferSubData(u,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var ww=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tw=`#ifdef USE_ALPHAHASH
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
#endif`,Aw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pw=`#ifdef USE_AOMAP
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
#endif`,Lw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nw=`#ifdef USE_BATCHING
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
#endif`,Iw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ow=`#ifdef USE_IRIDESCENCE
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
#endif`,kw=`#ifdef USE_BUMPMAP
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
#endif`,Bw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qw=`#define PI 3.141592653589793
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
} // validated`,$w=`vec3 transformedNormal = objectNormal;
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
#endif`,Kw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jw="gl_FragColor = linearToOutputTexel( gl_FragColor );",eT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tT=`#ifdef USE_ENVMAP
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
#endif`,nT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iT=`#ifdef USE_ENVMAP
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
#endif`,rT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sT=`#ifdef USE_ENVMAP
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
#endif`,oT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cT=`#ifdef USE_GRADIENTMAP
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
}`,fT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mT=`#ifdef USE_ENVMAP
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
#endif`,gT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_T=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yT=`PhysicalMaterial material;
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
#endif`,ST=`uniform sampler2D dfgLUT;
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
}`,MT=`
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
#endif`,ET=`#if defined( RE_IndirectDiffuse )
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
#endif`,wT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,AT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,PT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,IT=`#if defined( USE_POINTS_UV )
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
#endif`,DT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,UT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,OT=`#if defined( USE_MORPHCOLORS )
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
#endif`,kT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BT=`#ifdef USE_MORPHTARGETS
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
#endif`,zT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,GT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,VT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,YT=`#ifdef USE_NORMALMAP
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
#endif`,qT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$T=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lA=`float getShadowMask() {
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
}`,uA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cA=`#ifdef USE_SKINNING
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
#endif`,fA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hA=`#ifdef USE_SKINNING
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
#endif`,dA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vA=`#ifdef USE_TRANSMISSION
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
#endif`,_A=`#ifdef USE_TRANSMISSION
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
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const EA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wA=`uniform sampler2D t2D;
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
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`uniform float backgroundBlurriness;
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
}`,bA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CA=`#include <common>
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
}`,PA=`#if DEPTH_PACKING == 3200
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
}`,LA=`#define DISTANCE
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
}`,NA=`#define DISTANCE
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
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`uniform float scale;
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
}`,FA=`uniform vec3 diffuse;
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
}`,OA=`#include <common>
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
}`,kA=`uniform vec3 diffuse;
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
}`,BA=`#define LAMBERT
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
}`,zA=`#define LAMBERT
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
}`,HA=`#define MATCAP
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
}`,GA=`#define MATCAP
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
}`,VA=`#define NORMAL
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
}`,WA=`#define NORMAL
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
}`,XA=`#define PHONG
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
}`,YA=`#define PHONG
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
}`,qA=`#define STANDARD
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
}`,$A=`#define STANDARD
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
}`,KA=`#define TOON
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
}`,ZA=`#define TOON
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
}`,JA=`uniform float size;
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
}`,QA=`uniform vec3 diffuse;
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
}`,jA=`#include <common>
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
}`,e2=`uniform vec3 color;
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
}`,t2=`uniform float rotation;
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
}`,n2=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:ww,alphahash_pars_fragment:Tw,alphamap_fragment:Aw,alphamap_pars_fragment:bw,alphatest_fragment:Rw,alphatest_pars_fragment:Cw,aomap_fragment:Pw,aomap_pars_fragment:Lw,batching_pars_vertex:Nw,batching_vertex:Iw,begin_vertex:Dw,beginnormal_vertex:Uw,bsdfs:Fw,iridescence_fragment:Ow,bumpmap_pars_fragment:kw,clipping_planes_fragment:Bw,clipping_planes_pars_fragment:zw,clipping_planes_pars_vertex:Hw,clipping_planes_vertex:Gw,color_fragment:Vw,color_pars_fragment:Ww,color_pars_vertex:Xw,color_vertex:Yw,common:qw,defaultnormal_vertex:$w,displacementmap_pars_vertex:Kw,displacementmap_vertex:Zw,emissivemap_fragment:Jw,emissivemap_pars_fragment:Qw,colorspace_fragment:jw,colorspace_pars_fragment:eT,envmap_fragment:tT,envmap_common_pars_fragment:nT,envmap_pars_fragment:iT,envmap_pars_vertex:rT,envmap_physical_pars_fragment:mT,envmap_vertex:sT,fog_vertex:oT,fog_pars_vertex:aT,fog_fragment:lT,fog_pars_fragment:uT,gradientmap_pars_fragment:cT,lightmap_pars_fragment:fT,lights_lambert_fragment:hT,lights_lambert_pars_fragment:dT,lights_pars_begin:pT,lights_toon_fragment:gT,lights_toon_pars_fragment:vT,lights_phong_fragment:_T,lights_phong_pars_fragment:xT,lights_physical_fragment:yT,lights_physical_pars_fragment:ST,lights_fragment_begin:MT,lights_fragment_maps:ET,lights_fragment_end:wT,lightprobes_pars_fragment:TT,logdepthbuf_fragment:AT,logdepthbuf_pars_fragment:bT,logdepthbuf_pars_vertex:RT,logdepthbuf_vertex:CT,map_fragment:PT,map_pars_fragment:LT,map_particle_fragment:NT,map_particle_pars_fragment:IT,metalnessmap_fragment:DT,metalnessmap_pars_fragment:UT,morphinstance_vertex:FT,morphcolor_vertex:OT,morphnormal_vertex:kT,morphtarget_pars_vertex:BT,morphtarget_vertex:zT,normal_fragment_begin:HT,normal_fragment_maps:GT,normal_pars_fragment:VT,normal_pars_vertex:WT,normal_vertex:XT,normalmap_pars_fragment:YT,clearcoat_normal_fragment_begin:qT,clearcoat_normal_fragment_maps:$T,clearcoat_pars_fragment:KT,iridescence_pars_fragment:ZT,opaque_fragment:JT,packing:QT,premultiplied_alpha_fragment:jT,project_vertex:eA,dithering_fragment:tA,dithering_pars_fragment:nA,roughnessmap_fragment:iA,roughnessmap_pars_fragment:rA,shadowmap_pars_fragment:sA,shadowmap_pars_vertex:oA,shadowmap_vertex:aA,shadowmask_pars_fragment:lA,skinbase_vertex:uA,skinning_pars_vertex:cA,skinning_vertex:fA,skinnormal_vertex:hA,specularmap_fragment:dA,specularmap_pars_fragment:pA,tonemapping_fragment:mA,tonemapping_pars_fragment:gA,transmission_fragment:vA,transmission_pars_fragment:_A,uv_pars_fragment:xA,uv_pars_vertex:yA,uv_vertex:SA,worldpos_vertex:MA,background_vert:EA,background_frag:wA,backgroundCube_vert:TA,backgroundCube_frag:AA,cube_vert:bA,cube_frag:RA,depth_vert:CA,depth_frag:PA,distance_vert:LA,distance_frag:NA,equirect_vert:IA,equirect_frag:DA,linedashed_vert:UA,linedashed_frag:FA,meshbasic_vert:OA,meshbasic_frag:kA,meshlambert_vert:BA,meshlambert_frag:zA,meshmatcap_vert:HA,meshmatcap_frag:GA,meshnormal_vert:VA,meshnormal_frag:WA,meshphong_vert:XA,meshphong_frag:YA,meshphysical_vert:qA,meshphysical_frag:$A,meshtoon_vert:KA,meshtoon_frag:ZA,points_vert:JA,points_frag:QA,shadow_vert:jA,shadow_frag:e2,sprite_vert:t2,sprite_frag:n2},Pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Hi={basic:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Pn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Pn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Pn([Pe.points,Pe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Pn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Pn([Pe.common,Pe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Pn([Pe.sprite,Pe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Pn([Pe.common,Pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Pn([Pe.lights,Pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Hi.physical={uniforms:Pn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const ou={r:0,b:0,g:0},i2=new ft,Py=new Qe;Py.set(-1,0,0,0,1,0,0,0,1);function r2(n,e,t,i,r,s){const o=new Oe(0);let a=r===!0?0:1,l,u,f=null,h=0,c=null;function p(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const x=m.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(m){let y=!1;const x=p(m);x===null?_(o,a):x&&x.isColor&&(_(x,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(m,y){const x=p(y);x&&x.isCubeTexture?(u===void 0&&(u=new Tn(new As(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:To(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(i2.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Py),u.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,(f!==x||h!==x.version||c!==n.toneMapping)&&(u.material.needsUpdate=!0,f=x,h=x.version,c=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tn(new xr(2,2),new ni({name:"BackgroundMaterial",uniforms:To(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||c!==n.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,c=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,y){m.getRGB(ou,Ey(n)),t.buffers.color.setClear(ou.r,ou.g,ou.b,y,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,_(o,a)},render:g,addToRenderList:S,dispose:d}}function s2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,o=!1;function a(C,D,B,N,F){let W=!1;const H=h(C,N,B,D);s!==H&&(s=H,u(s.object)),W=p(C,N,B,F),W&&g(C,N,B,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(C,D,B,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function u(C){return n.bindVertexArray(C)}function f(C){return n.deleteVertexArray(C)}function h(C,D,B,N){const F=N.wireframe===!0;let W=i[D.id];W===void 0&&(W={},i[D.id]=W);const H=C.isInstancedMesh===!0?C.id:0;let X=W[H];X===void 0&&(X={},W[H]=X);let z=X[B.id];z===void 0&&(z={},X[B.id]=z);let $=z[F];return $===void 0&&($=c(l()),z[F]=$),$}function c(C){const D=[],B=[],N=[];for(let F=0;F<t;F++)D[F]=0,B[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:N,object:C,attributes:{},index:null}}function p(C,D,B,N){const F=s.attributes,W=D.attributes;let H=0;const X=B.getAttributes();for(const z in X)if(X[z].location>=0){const J=F[z];let ve=W[z];if(ve===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(ve=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(ve=C.instanceColor)),J===void 0||J.attribute!==ve||ve&&J.data!==ve.data)return!0;H++}return s.attributesNum!==H||s.index!==N}function g(C,D,B,N){const F={},W=D.attributes;let H=0;const X=B.getAttributes();for(const z in X)if(X[z].location>=0){let J=W[z];J===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));const ve={};ve.attribute=J,J&&J.data&&(ve.data=J.data),F[z]=ve,H++}s.attributes=F,s.attributesNum=H,s.index=N}function S(){const C=s.newAttributes;for(let D=0,B=C.length;D<B;D++)C[D]=0}function _(C){d(C,0)}function d(C,D){const B=s.newAttributes,N=s.enabledAttributes,F=s.attributeDivisors;B[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),F[C]!==D&&(n.vertexAttribDivisor(C,D),F[C]=D)}function m(){const C=s.newAttributes,D=s.enabledAttributes;for(let B=0,N=D.length;B<N;B++)D[B]!==C[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function y(C,D,B,N,F,W,H){H===!0?n.vertexAttribIPointer(C,D,B,F,W):n.vertexAttribPointer(C,D,B,N,F,W)}function x(C,D,B,N){S();const F=N.attributes,W=B.getAttributes(),H=D.defaultAttributeValues;for(const X in W){const z=W[X];if(z.location>=0){let $=F[X];if($===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){const J=$.normalized,ve=$.itemSize,Ie=e.get($);if(Ie===void 0)continue;const ee=Ie.buffer,ae=Ie.type,Se=Ie.bytesPerElement,pe=ae===n.INT||ae===n.UNSIGNED_INT||$.gpuType===nm;if($.isInterleavedBufferAttribute){const we=$.data,De=we.isInterleavedBuffer===!0?we.stride:we.itemSize,ht=$.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ge=0;Ge<z.locationSize;Ge++)d(z.location+Ge,we.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ge=0;Ge<z.locationSize;Ge++)_(z.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ge=0;Ge<z.locationSize;Ge++)y(z.location+Ge,ve/z.locationSize,ae,J,De*Se,(ht+ve/z.locationSize*Ge)*Se,pe)}else{if($.isInstancedBufferAttribute){for(let we=0;we<z.locationSize;we++)d(z.location+we,$.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let we=0;we<z.locationSize;we++)_(z.location+we);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let we=0;we<z.locationSize;we++)y(z.location+we,ve/z.locationSize,ae,J,ve*Se,ve/z.locationSize*we*Se,pe)}}else if(H!==void 0){const J=H[X];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}m()}function E(){R();for(const C in i){const D=i[C];for(const B in D){const N=D[B];for(const F in N){const W=N[F];for(const H in W)f(W[H].object),delete W[H];delete N[F]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const B in D){const N=D[B];for(const F in N){const W=N[F];for(const H in W)f(W[H].object),delete W[H];delete N[F]}}delete i[C.id]}function v(C){for(const D in i){const B=i[D];for(const N in B){const F=B[N];if(F[C.id]===void 0)continue;const W=F[C.id];for(const H in W)f(W[H].object),delete W[H];delete F[C.id]}}}function M(C){for(const D in i){const B=i[D],N=C.isInstancedMesh===!0?C.id:0,F=B[N];if(F!==void 0){for(const W in F){const H=F[W];for(const X in H)f(H[X].object),delete H[X];delete F[W]}delete B[N],Object.keys(B).length===0&&delete i[D]}}}function R(){A(),o=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:m}}function o2(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let c=0;for(let p=0;p<f;p++)c+=u[p];t.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function a2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==Xi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const M=v===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ei&&v!==Ci&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const f=l(u);f!==u&&(Je("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:w}}function l2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Pr,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const p=h.length!==0||c||i!==0||r;return r=c,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,c){t=f(h,c,0)},this.setState=function(h,c,p){const g=h.clippingPlanes,S=h.clipIntersection,_=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!_)s?f(null):u();else{const m=s?0:i,y=m*4;let x=d.clippingState||null;l.value=x,x=f(g,c,y,p);for(let E=0;E!==y;++E)x[E]=t[E];d.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,c,p,g){const S=h!==null?h.length:0;let _=null;if(S!==0){if(_=l.value,g!==!0||_===null){const d=p+S*4,m=c.matrixWorldInverse;a.getNormalMatrix(m),(_===null||_.length<d)&&(_=new Float32Array(d));for(let y=0,x=p;y!==S;++y,x+=4)o.copy(h[y]).applyMatrix4(m,a),o.normal.toArray(_,x),_[x+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}class xm extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new As(5,5,5),s=new ni({name:"CubemapFromEquirect",uniforms:To(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:ms});s.uniforms.tEquirect.value=t;const o=new Tn(r,s),a=t.minFilter;return t.minFilter===Ur&&(t.minFilter=Vn),new Zd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Pg=256,u2=3,c2=20,Ly=256,Ny=16,f2=3,h2=new U,d2=new Oe;class il{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zd(1,10,null),this._boxMesh=new Tn(new As(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=h2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,c=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(d2));const _=new Zd(i,r,f);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=c,l.autoClearDepth=p,l.autoClearStencil=g,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ng(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pg,oE(e))}_fromTexture(e,t){e.mapping===yo||e.mapping===$a?this._setSize(e.image.length===0?Pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Lg(e,!1,!1),i=Math.log2(e)-u2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yo||e.mapping===$a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ig()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ng()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p2(),this._integrationMaterial=m2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ny);for(let o=0;o<=i;o++){const a=il.lodToRoughness(o,i);if(o>i-f2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Ly*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Lg(n,e,t){return new xm(n,{minFilter:Ur,generateMipmaps:e,type:Un,colorSpace:dc,depthBuffer:t})}function dl(n,e,t){return new ni({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Dn,blending:ms,depthTest:!1,depthWrite:!1})}function p2(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ly}u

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
	`)}function m2(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ny}},`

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
	`)}function g2(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c2}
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
	`)}function Ng(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ig(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function v2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(c,p=!1){return c==null?null:p?o(c):s(c)}function s(c){if(c&&c.isTexture){const p=c.mapping;if(p===_f||p===xf)if(e.has(c)){const g=e.get(c).texture;return a(g,c.mapping)}else{const g=c.image;if(g&&g.height>0){const S=new xm(g.height);return S.fromEquirectangularTexture(n,c),e.set(c,S),c.addEventListener("dispose",u),a(S.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const p=c.mapping,g=p===_f||p===xf,S=p===yo||p===$a;if(g||S){let _=t.get(c);const d=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new il(n)),_=g?i.fromEquirectangular(c,_):i.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),_.texture;if(_!==void 0)return _.texture;{const m=c.image;return g&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new il(n)),_=g?i.fromEquirectangular(c):i.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),c.addEventListener("dispose",f),_.texture):null}}}return c}function a(c,p){return p===_f?c.mapping=yo:p===xf&&(c.mapping=$a),c}function l(c){let p=0;const g=6;for(let S=0;S<g;S++)c[S]!==void 0&&p++;return p===g}function u(c){const p=c.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(c){const p=c.target;p.removeEventListener("dispose",f);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function _2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Uu("WebGLRenderer: "+i+" extension not supported."),r}}}function x2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const S=s.get(g);S&&(e.remove(S),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function f(g){const S=g.attributes;for(const _ in S)e.update(S[_],n.ARRAY_BUFFER)}function h(g){const S=g.index,_=g.attributes.position;let d=0;if(_===void 0)return;const m=S!==null?S.array.length:_.array.length/3-1,y=_.count>=65535?ly:ay,x=new y(Math.ceil(m/3)*6,1),E=x.array;if(S!==null){const v=S.array;d=S.version;for(let M=0,R=0;M<m;M+=3){const A=v[M+0],C=v[M+1],D=v[M+2];E[R++]=A,E[R++]=C,E[R++]=C,E[R++]=D,E[R++]=D,E[R++]=A}}else{d=_.version;for(let v=0,M=0;v<m;v+=3){const R=v+0,A=v+1,C=v+2;E[M++]=R,E[M++]=A,E[M++]=A,E[M++]=C,E[M++]=C,E[M++]=R}}x.version=d;const w=s.get(g);w&&e.remove(w),s.set(g,x)}function c(g){const S=s.get(g);if(S){const _=g.index;_!==null&&S.version<_.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const S=r[g].deref();S!==void 0&&l(S)}}return{get:u,update:f,getWireframeAttribute:c,dispose:p}}function y2(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,c){n.drawElements(i,c,s,h*o),t.update(c,i,1)}function u(h,c,p){p!==0&&(n.drawElementsInstanced(i,c,s,h*o,p),t.update(c,i,p))}function f(h,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,h,0,p);let S=0;for(let _=0;_<p;_++)S+=c[_];t.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function S2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function M2(n,e,t){const i=new WeakMap,r=new Ut;function s(o,a,l){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let c=i.get(a);if(c===void 0||c.count!==h){let A=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var p=A;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),S===!0&&(x=2),_===!0&&(x=3);let E=a.attributes.position.count*x,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*w*4*h),M=new ry(v,E,w,h);M.type=Ci,M.needsUpdate=!0;const R=x*4;for(let C=0;C<h;C++){const D=d[C],B=m[C],N=y[C],F=E*w*4*C;for(let W=0;W<D.count;W++){const H=W*R;g===!0&&(r.fromBufferAttribute(D,W),v[F+H+0]=r.x,v[F+H+1]=r.y,v[F+H+2]=r.z,v[F+H+3]=0),S===!0&&(r.fromBufferAttribute(B,W),v[F+H+4]=r.x,v[F+H+5]=r.y,v[F+H+6]=r.z,v[F+H+7]=0),_===!0&&(r.fromBufferAttribute(N,W),v[F+H+8]=r.x,v[F+H+9]=r.y,v[F+H+10]=r.z,v[F+H+11]=N.itemSize===4?r.w:1)}}c={count:h,texture:M,size:new ce(E,w)},i.set(a,c),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let _=0;_<u.length;_++)g+=u[_];const S=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:s}}function E2(n,e,t,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,h=u.geometry,c=e.get(u,h);if(s.get(c)!==f&&(e.update(c),s.set(c,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return c}function a(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const w2={[Zp]:"LINEAR_TONE_MAPPING",[Jp]:"REINHARD_TONE_MAPPING",[Qp]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[em]:"AGX_TONE_MAPPING",[tm]:"NEUTRAL_TONE_MAPPING",[jp]:"CUSTOM_TONE_MAPPING"};function T2(n,e,t,i,r,s){const o=new Fn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const f=new hn;f.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new St([0,2,0,0,2,0],2));const h=new wy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Tn(f,h),p=new _m(-1,1,1,-1,0,1);let g=null,S=null,_=!1,d,m=null,y=[],x=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let v=0;v<y.length;v++){const M=y[v];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;const w=o.width,v=o.height;y.length>0&&a===null&&(a=new Fn(w,v,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(w,v,{type:Un,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(R=>R.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new Eo(w,v),s===!0&&(u.format=Fr,u.type=So)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let R=0;R<y.length;R++){const A=y[R];A.setSize&&A.setSize(w,v),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(E,w){if(_||E.toneMapping===cr&&y.length===0)return!1;if(m=w,w!==null){const v=w.width,M=w.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return x===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=cr,!0},this.hasRenderPass=function(){return x},this.end=function(E,w){E.toneMapping=d,_=!0;let v=o,M=a;for(let R=0;R<y.length;R++){const A=y[R];A.enabled!==!1&&(A.render(E,M,v,w),A.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(g!==E.outputColorSpace||S!==E.toneMapping){g=E.outputColorSpace,S=E.toneMapping,h.defines={},ct.getTransfer(g)===Mt&&(h.defines.SRGB_TRANSFER="");const R=w2[S];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(m),E.render(c,p),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const Iy=new En,Dy=new Eo(1,1),Uy=new dy(1),Fy=new ry,Oy=new hE,ky=new fy,Dg=[],Ug=[],Fg=new Float32Array(16),Og=new Float32Array(9),kg=new Float32Array(4);function Lo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Dg[r];if(s===void 0&&(s=new Float32Array(r),Dg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vc(n,e){let t=Ug[e];t===void 0&&(t=new Int32Array(e),Ug[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function A2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function b2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function R2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function C2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function P2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;kg.set(i),n.uniformMatrix2fv(this.addr,!1,kg),Jt(t,i)}}function L2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Og.set(i),n.uniformMatrix3fv(this.addr,!1,Og),Jt(t,i)}}function N2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Fg.set(i),n.uniformMatrix4fv(this.addr,!1,Fg),Jt(t,i)}}function I2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function D2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function U2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function F2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function O2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function k2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function B2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function Wc(n){return n.version===0&&(n.compareFunction=jx,n.needsUpdate=!0),n}function H2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Wc(Dy):s=Iy,t.setTexture2D(e||s,r)}function G2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Oy,r)}function V2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Wc(Uy):s=ky,t.setTextureCube(e||s,r)}function W2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Fy,r)}function X2(n){switch(n){case 5126:return A2;case 35664:return b2;case 35665:return R2;case 35666:return C2;case 35674:return P2;case 35675:return L2;case 35676:return N2;case 5124:case 35670:return I2;case 35667:case 35671:return D2;case 35668:case 35672:return U2;case 35669:case 35673:return F2;case 5125:return O2;case 36294:return k2;case 36295:return B2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return G2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return W2}}function Y2(n,e){n.uniform1fv(this.addr,e)}function q2(n,e){const t=Lo(e,this.size,2);n.uniform2fv(this.addr,t)}function $2(n,e){const t=Lo(e,this.size,3);n.uniform3fv(this.addr,t)}function K2(n,e){const t=Lo(e,this.size,4);n.uniform4fv(this.addr,t)}function Z2(n,e){const t=Lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function J2(n,e){const t=Lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Q2(n,e){const t=Lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j2(n,e){n.uniform1iv(this.addr,e)}function eb(n,e){n.uniform2iv(this.addr,e)}function tb(n,e){n.uniform3iv(this.addr,e)}function nb(n,e){n.uniform4iv(this.addr,e)}function ib(n,e){n.uniform1uiv(this.addr,e)}function rb(n,e){n.uniform2uiv(this.addr,e)}function sb(n,e){n.uniform3uiv(this.addr,e)}function ob(n,e){n.uniform4uiv(this.addr,e)}function ab(n,e,t){const i=this.cache,r=e.length,s=Vc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Wc(Dy):o=Iy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function lb(n,e,t){const i=this.cache,r=e.length,s=Vc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Oy,s[o])}function ub(n,e,t){const i=this.cache,r=e.length,s=Vc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Wc(Uy):o=ky;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function cb(n,e,t){const i=this.cache,r=e.length,s=Vc(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Fy,s[o])}function fb(n){switch(n){case 5126:return Y2;case 35664:return q2;case 35665:return $2;case 35666:return K2;case 35674:return Z2;case 35675:return J2;case 35676:return Q2;case 5124:case 35670:return j2;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return rb;case 36295:return sb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return cb}}class hb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X2(t.type)}}class db{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fb(t.type)}}class pb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Kf=/(\w+)(\])?(\[|\.)?/g;function Bg(n,e){n.seq.push(e),n.map[e.id]=e}function mb(n,e,t){const i=n.name,r=i.length;for(Kf.lastIndex=0;;){const s=Kf.exec(i),o=Kf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Bg(t,u===void 0?new hb(a,n,e):new db(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new pb(a),Bg(t,h)),t=h}}}class Fu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);mb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function zg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const gb=37297;let vb=0;function _b(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Hg=new Qe;function xb(n){ct._getMatrix(Hg,ct.workingColorSpace,n);const e=`mat3( ${Hg.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case pc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+_b(n.getShaderSource(e),a)}else return s}function yb(n,e){const t=xb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Sb={[Zp]:"Linear",[Jp]:"Reinhard",[Qp]:"Cineon",[kc]:"ACESFilmic",[em]:"AgX",[tm]:"Neutral",[jp]:"Custom"};function Mb(n,e){const t=Sb[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const au=new U;function Eb(){ct.getLuminanceCoefficients(au);const n=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Tb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ab(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function da(n){return n!==""}function Vg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(n){return n.replace(bb,Rb)}function Rb(n,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jd(t)}const Cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xg(n){return n.replace(Cb,Pb)}function Pb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Lb={[Pu]:"SHADOWMAP_TYPE_PCF",[fa]:"SHADOWMAP_TYPE_VSM"};function Nb(n){return Lb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ib={[$a]:"ENVMAP_MODE_REFRACTION"};function Db(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ib[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ub={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[V1]:"ENVMAP_BLENDING_MIX",[W1]:"ENVMAP_BLENDING_ADD"};function Fb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ub[n.combine]||"ENVMAP_BLENDING_NONE"}function Ob(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Nb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Db(t),h=Fb(t),c=wb(t),p=Tb(s),g=r.createProgram();let S,_,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(da).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(da).join(`
`),_.length>0&&(_+=`
`)):(S=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),_=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cr?"#define TONE_MAPPING":"",t.toneMapping!==cr?rt.tonemapping_pars_fragment:"",t.toneMapping!==cr?Mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,yb("linearToOutputTexel",t.outputColorSpace),Eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=Jd(o),o=Vg(o,t),o=Wg(o,t),a=Jd(a),a=Vg(a,t),a=Wg(a,t),o=Xg(o),a=Xg(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===q0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===q0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=d+S+o,y=d+_+a,x=zg(r,r.VERTEX_SHADER,m),E=zg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,x),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(A){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(x)||"",B=r.getShaderInfoLog(E)||"",N=C.trim(),F=D.trim(),W=B.trim();let H=!0,X=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,E);else{const z=Gg(r,x,"vertex"),$=Gg(r,E,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+z+`
`+$)}else N!==""?Je("WebGLProgram: Program Info Log:",N):(F===""||W==="")&&(X=!1);X&&(A.diagnostics={runnable:H,programLog:N,vertexShader:{log:F,prefix:S},fragmentShader:{log:W,prefix:_}})}r.deleteShader(x),r.deleteShader(E),v=new Fu(r,g),M=Ab(r,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,gb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=E,this}let kb=0;class Bb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new zb(e),t.set(e,i)),i}}class zb{constructor(e){this.id=kb++,this.code=e,this.usedTimes=0}}function Hb(n){return n===Ss||n===fc||n===hc}function Gb(n,e,t,i,r,s){const o=new sy,a=new Bb,l=new Set,u=[],f=new Map,h=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,R,A,C,D){const B=A.fog,N=C.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||F,W),X=c[v.type];let z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));const $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=$!==void 0?$.length:0;let ve=0;N.morphAttributes.position!==void 0&&(ve=1),N.morphAttributes.normal!==void 0&&(ve=2),N.morphAttributes.color!==void 0&&(ve=3);let Ie,ee,ae,Se;if(X){const ye=Hi[X];Ie=ye.vertexShader,ee=ye.fragmentShader}else{Ie=v.vertexShader,ee=v.fragmentShader;const ye=a.getVertexShaderStage(v),it=a.getFragmentShaderStage(v);a.update(v,ye,it),ae=ye.id,Se=it.id}const pe=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),De=C.isInstancedMesh===!0,ht=C.isBatchedMesh===!0,Ge=!!v.map,Ke=!!v.matcap,Ve=!!H,se=Ve&&H.isPMREMTexture===!0,_e=!!v.aoMap,fe=!!v.lightMap,he=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,qe=!!v.displacementMap,Re=!!v.emissiveMap,Ze=!!v.metalnessMap,We=!!v.roughnessMap,nt=v.anisotropy>0,O=v.clearcoat>0,Tt=v.diffuseRoughness>0,$e=v.dispersion>0,pt=v.retroreflectivity>0,Te=v.iridescence>0,at=v.sheen>0,Le=v.transmission>0,Xe=nt&&!!v.anisotropyMap,P=O&&!!v.clearcoatMap,T=O&&!!v.clearcoatNormalMap,K=O&&!!v.clearcoatRoughnessMap,le=Tt&&!!v.diffuseRoughnessMap,re=Te&&!!v.iridescenceMap,de=Te&&!!v.iridescenceThicknessMap,Ee=at&&!!v.sheenColorMap,ne=at&&!!v.sheenRoughnessMap,ie=!!v.specularMap,G=!!v.specularColorMap,L=!!v.specularIntensityMap,V=Le&&!!v.transmissionMap,j=Le&&!!v.thicknessMap,me=!!v.gradientMap,ue=!!v.alphaMap,I=v.alphaTest>0,q=!!v.alphaHash,oe=!!v.extensions;let Y=cr;v.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Y=n.toneMapping);const ge=se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Fe={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:ee,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:Se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:ht,batchingColor:ht&&C._colorsTexture!==null,instancing:De,instancingColor:De&&C.instanceColor!==null,instancingMorph:De&&C.morphTexture!==null,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ge,matcap:Ke,envMap:Ve,envMapMode:Ve&&H.mapping,envMapPMREM:se,envMapMaxLod:se?ge.length-1:null,envMapSize:se?ge[0].width:null,aoMap:_e,lightMap:fe,bumpMap:he,normalMap:Me,displacementMap:qe,emissiveMap:Re,normalMapObjectSpace:Me&&v.normalMapType===q1,normalMapTangentSpace:Me&&v.normalMapType===Mo,packedNormalMap:Me&&v.normalMapType===Mo&&Hb(v.normalMap.format),metalnessMap:Ze,roughnessMap:We,anisotropy:nt,anisotropyMap:Xe,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Tt,diffuseRoughnessMap:le,dispersion:$e,retroreflection:pt,iridescence:Te,iridescenceMap:re,iridescenceThicknessMap:de,sheen:at,sheenColorMap:Ee,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:G,specularIntensityMap:L,transmission:Le,transmissionMap:V,thicknessMap:j,gradientMap:me,opaque:v.transparent===!1&&v.blending===Ta&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:I,alphaHash:q,combine:v.combine,mapUv:Ge&&p(v.map.channel),aoMapUv:_e&&p(v.aoMap.channel),lightMapUv:fe&&p(v.lightMap.channel),bumpMapUv:he&&p(v.bumpMap.channel),normalMapUv:Me&&p(v.normalMap.channel),displacementMapUv:qe&&p(v.displacementMap.channel),emissiveMapUv:Re&&p(v.emissiveMap.channel),metalnessMapUv:Ze&&p(v.metalnessMap.channel),roughnessMapUv:We&&p(v.roughnessMap.channel),anisotropyMapUv:Xe&&p(v.anisotropyMap.channel),clearcoatMapUv:P&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(v.sheenRoughnessMap.channel),specularMapUv:ie&&p(v.specularMap.channel),specularColorMapUv:G&&p(v.specularColorMap.channel),specularIntensityMapUv:L&&p(v.specularIntensityMap.channel),transmissionMapUv:V&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:ue&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Me||nt),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Ge||ue),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ve,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:Ge&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:Re&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ri,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:oe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&v.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function S(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(_(M,v),d(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function _(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function d(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){const M=c[v.type];let R;if(M){const A=Hi[M];R=nl.clone(A.uniforms)}else R=v.uniforms;return R}function y(v,M){let R=f.get(M);return R!==void 0?++R.usedTimes:(R=new Ob(n,M,v,r),u.push(R),f.set(M,R)),R}function x(v){if(--v.usedTimes===0){const M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:u,dispose:w}}function Vb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Wb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $g(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function a(c,p,g,S,_,d){let m=n[e];return m===void 0?(m={id:c.id,object:c,geometry:p,material:g,materialVariant:o(c),groupOrder:S,renderOrder:c.renderOrder,z:_,group:d},n[e]=m):(m.id=c.id,m.object=c,m.geometry=p,m.material=g,m.materialVariant=o(c),m.groupOrder=S,m.renderOrder=c.renderOrder,m.z=_,m.group=d),e++,m}function l(c,p,g,S,_,d,m){m.reversedDepth===!0&&(_=-_);const y=a(c,p,g,S,_,d);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function u(c,p,g,S,_,d){const m=a(c,p,g,S,_,d);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function f(c,p){t.length>1&&t.sort(c||Wb),i.length>1&&i.sort(p||qg),r.length>1&&r.sort(p||qg)}function h(){for(let c=e,p=n.length;c<p;c++){const g=n[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:f}}function Xb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new $g,n.set(i,[o])):r>=s.length?(o=new $g,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Oe};break;case"SpotLight":t={position:new U,direction:new U,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function qb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let $b=0;function Kb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zb(n){const e=new Yb,t=qb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new U);const r=new U,s=new ft,o=new ft;function a(u){let f=0,h=0,c=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,g=0,S=0,_=0,d=0,m=0,y=0,x=0,E=0,w=0,v=0,M=0,R=0,A=0;u.sort(Kb);for(let D=0,B=u.length;D<B;D++){const N=u[D],F=N.color,W=N.intensity,H=N.distance;let X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ss?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=F.r*W,h+=F.g*W,c+=F.b*W;else if(N.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(N.sh.coefficients[z],W);A++}else if(N.isSunLight){const z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const $=N.shadow,J=t.get(N);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=X;const ve=$.getViewportCount();for(let Ie=0;Ie<ve;Ie++)i.sunShadowMatrix[S+Ie]=$.getMatrix(Ie),i.sunShadowCascade[S+Ie]=$._cascadeData[Ie];S+=ve,g++}i.sun[p]=z,p++}else if(N.isDirectionalLight){const z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const $=N.shadow,J=t.get(N);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,i.directionalShadow[_]=J,i.directionalShadowMap[_]=X,i.directionalShadowMatrix[_]=N.shadow.matrix,E++}i.directional[_]=z,_++}else if(N.isSpotLight){const z=e.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(F).multiplyScalar(W),z.distance=H,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,i.spot[m]=z;const $=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,$.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[m]=$.matrix,N.castShadow){const J=t.get(N);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,i.spotShadow[m]=J,i.spotShadowMap[m]=X,v++}m++}else if(N.isRectAreaLight){const z=e.get(N);z.color.copy(F).multiplyScalar(W),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=z,y++}else if(N.isPointLight){const z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){const $=N.shadow,J=t.get(N);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,J.shadowCameraNear=$.camera.near,J.shadowCameraFar=$.camera.far,i.pointShadow[d]=J,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=N.shadow.matrix,w++}i.point[d]=z,d++}else if(N.isHemisphereLight){const z=e.get(N);z.skyColor.copy(N.color).multiplyScalar(W),z.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[x]=z,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=c;const C=i.hash;(C.sunLength!==p||C.directionalLength!==_||C.pointLength!==d||C.spotLength!==m||C.rectAreaLength!==y||C.hemiLength!==x||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=_,i.spot.length=m,i.rectArea.length=y,i.point.length=d,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,C.sunLength=p,C.directionalLength=_,C.pointLength=d,C.spotLength=m,C.rectAreaLength=y,C.hemiLength=x,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=A,i.version=$b++)}function l(u,f){let h=0,c=0,p=0,g=0,S=0,_=0;const d=f.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const x=u[m];if(x.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(d),h++}else if(x.isDirectionalLight){const E=i.directional[c];E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),c++}else if(x.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(x.isRectAreaLight){const E=i.rectArea[S];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),S++}else if(x.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(d),_++}}}return{setup:a,setupView:l,state:i}}function Kg(n){const e=new Zb(n),t=[],i=[],r=[];function s(h){f.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,c)=>h.priority-c.priority||h.id-c.id)}function u(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Jb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Kg(n),e.set(r,[a])):s>=o.length?(a=new Kg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jb=`uniform sampler2D shadow_pass;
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
}`,eR=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],tR=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zg=new ft,Qo=new U,Zf=new U;function nR(n,e,t){let i=new Qa;const r=new ce,s=new ce,o=new Ut,a=new mw,l=new gw,u={},f=t.maxTextureSize,h={[gr]:Dn,[Dn]:gr,[Ri]:Ri},c=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Qb,fragmentShader:jb}),p=c.clone();p.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Tn(g,c),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let d=this.type;this.render=function(w,v,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Hx&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pu);const R=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ms),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=d!==this.type;B&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=w.length;N<F;N++){const W=w[N],H=W.shadow;if(H===void 0){Je("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const X=H.getFrameExtents();r.multiply(X),s.copy(H.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/X.x),r.x=s.x*X.x,H.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/X.y),r.y=s.y*X.y,H.mapSize.y=s.y));const z=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===fa){if(W.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Fn(r.x,r.y,{format:Ss,type:Un,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Eo(r.x,r.y,Ci),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=qr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=un,H.map.depthTexture.magFilter=un}else W.isPointLight?(H.map=new xm(r.x),H.map.depthTexture=new dy(r.x,$i)):(H.map=new Fn(r.x,r.y),H.map.depthTexture=new Eo(r.x,r.y,$i)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=qr,this.type===Pu?(H.map.depthTexture.compareFunction=z?Qx:Jx,H.map.depthTexture.minFilter=Vn,H.map.depthTexture.magFilter=Vn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=un,H.map.depthTexture.magFilter=un);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,M);const J=H.camera.layers.mask&4294967294?H.camera.layers:M.layers;for(let ve=0;ve<$;ve++){const Ie=H.getCamera(ve);if(W.isPointLight){const ee=H.camera,ae=H.matrix,Se=W.distance||ee.far;Se!==ee.far&&(ee.far=Se,ee.updateProjectionMatrix()),Qo.setFromMatrixPosition(W.matrixWorld),ee.position.copy(Qo),Zf.copy(ee.position),Zf.add(eR[ve]),ee.up.copy(tR[ve]),ee.lookAt(Zf),ee.updateMatrixWorld(),ae.makeTranslation(-Qo.x,-Qo.y,-Qo.z),Zg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Zg,ee.coordinateSystem,ee.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(H.map),n.clear());const ee=H.getViewport(ve);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),D.viewport(o)}i=H.getFrustum(ve),x(v,M,Ie,W,J,this.type)}H.isPointLightShadow!==!0&&this.type===fa&&m(H,M),H.needsUpdate=!1}d=this.type,_.needsUpdate=!1,n.setRenderTarget(R,A,C)};function m(w,v){const M=e.update(S);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Fn(r.x,r.y,{format:Ss,type:Un}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,M,c,S,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,M,p,S,null)}function y(w,v,M,R){let A=null;const C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=A.uuid,B=v.uuid;let N=u[D];N===void 0&&(N={},u[D]=N);let F=N[B];F===void 0&&(F=A.clone(),N[B]=F,v.addEventListener("dispose",E)),A=F}if(A.visible=v.visible,A.wireframe=v.wireframe,R===fa?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=n.properties.get(A);D.light=M}return A}function x(w,v,M,R,A,C){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===fa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const N=e.update(w),F=w.material;if(Array.isArray(F)){const W=N.groups;for(let H=0,X=W.length;H<X;H++){const z=W[H],$=F[z.materialIndex];if($&&$.visible){const J=y(w,$,R,C);w.onBeforeShadow(n,w,v,M,N,J,z),n.renderBufferDirect(M,null,N,J,w,z),w.onAfterShadow(n,w,v,M,N,J,z)}}}else if(F.visible){const W=y(w,F,R,C);w.onBeforeShadow(n,w,v,M,N,W,null),n.renderBufferDirect(M,null,N,W,w,null),w.onAfterShadow(n,w,v,M,N,W,null)}}const B=w.children;for(let N=0,F=B.length;N<F;N++)x(B[N],v,M,R,A,C)}function E(w){w.target.removeEventListener("dispose",E);for(const M in u){const R=u[M],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function iR(n,e){function t(){let L=!1;const V=new Ut;let j=null;const me=new Ut(0,0,0,0);return{setMask:function(ue){j!==ue&&!L&&(n.colorMask(ue,ue,ue,ue),j=ue)},setLocked:function(ue){L=ue},setClear:function(ue,I,q,oe,Y){Y===!0&&(ue*=oe,I*=oe,q*=oe),V.set(ue,I,q,oe),me.equals(V)===!1&&(n.clearColor(ue,I,q,oe),me.copy(V))},reset:function(){L=!1,j=null,me.set(-1,0,0,0)}}}function i(){let L=!1,V=!1,j=null,me=null,ue=null;return{setReversed:function(I){if(V!==I){const q=e.get("EXT_clip_control");I?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),V=I;const oe=ue;ue=null,this.setClear(oe)}},getReversed:function(){return V},setTest:function(I){I?we(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(I){j!==I&&!L&&(n.depthMask(I),j=I)},setFunc:function(I){if(V&&(I=rE[I]),me!==I){switch(I){case ad:n.depthFunc(n.NEVER);break;case ld:n.depthFunc(n.ALWAYS);break;case ud:n.depthFunc(n.LESS);break;case qa:n.depthFunc(n.LEQUAL);break;case cd:n.depthFunc(n.EQUAL);break;case fd:n.depthFunc(n.GEQUAL);break;case hd:n.depthFunc(n.GREATER);break;case dd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=I}},setLocked:function(I){L=I},setClear:function(I){ue!==I&&(ue=I,V&&(I=1-I),n.clearDepth(I))},reset:function(){L=!1,j=null,me=null,ue=null,V=!1}}}function r(){let L=!1,V=null,j=null,me=null,ue=null,I=null,q=null,oe=null,Y=null;return{setTest:function(ge){L||(ge?we(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(ge){V!==ge&&!L&&(n.stencilMask(ge),V=ge)},setFunc:function(ge,Fe,ye){(j!==ge||me!==Fe||ue!==ye)&&(n.stencilFunc(ge,Fe,ye),j=ge,me=Fe,ue=ye)},setOp:function(ge,Fe,ye){(I!==ge||q!==Fe||oe!==ye)&&(n.stencilOp(ge,Fe,ye),I=ge,q=Fe,oe=ye)},setLocked:function(ge){L=ge},setClear:function(ge){Y!==ge&&(n.clearStencil(ge),Y=ge)},reset:function(){L=!1,V=null,j=null,me=null,ue=null,I=null,q=null,oe=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let f={},h={},c={},p=new WeakMap,g=[],S=null,_=!1,d=null,m=null,y=null,x=null,E=null,w=null,v=null,M=new Oe(0,0,0),R=0,A=!1,C=null,D=null,B=null,N=null,F=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=X>=2);let $=null,J={};const ve=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),ee=new Ut().fromArray(ve),ae=new Ut().fromArray(Ie);function Se(L,V,j,me){const ue=new Uint8Array(4),I=n.createTexture();n.bindTexture(L,I),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let q=0;q<j;q++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(V+q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return I}const pe={};pe[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(n.DEPTH_TEST),o.setFunc(qa),he(!1),Me(W0),we(n.CULL_FACE),_e(ms);function we(L){f[L]!==!0&&(n.enable(L),f[L]=!0)}function De(L){f[L]!==!1&&(n.disable(L),f[L]=!1)}function ht(L,V){return c[L]!==V?(n.bindFramebuffer(L,V),c[L]=V,L===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=V),L===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=V),!0):!1}function Ge(L,V){let j=g,me=!1;if(L){j=p.get(V),j===void 0&&(j=[],p.set(V,j));const ue=L.textures;if(j.length!==ue.length||j[0]!==n.COLOR_ATTACHMENT0){for(let I=0,q=ue.length;I<q;I++)j[I]=n.COLOR_ATTACHMENT0+I;j.length=ue.length,me=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,me=!0);me&&n.drawBuffers(j)}function Ke(L){return S!==L?(n.useProgram(L),S=L,!0):!1}const Ve={[Xs]:n.FUNC_ADD,[A1]:n.FUNC_SUBTRACT,[b1]:n.FUNC_REVERSE_SUBTRACT};Ve[R1]=n.MIN,Ve[C1]=n.MAX;const se={[P1]:n.ZERO,[L1]:n.ONE,[N1]:n.SRC_COLOR,[Gx]:n.SRC_ALPHA,[k1]:n.SRC_ALPHA_SATURATE,[F1]:n.DST_COLOR,[D1]:n.DST_ALPHA,[I1]:n.ONE_MINUS_SRC_COLOR,[Vx]:n.ONE_MINUS_SRC_ALPHA,[O1]:n.ONE_MINUS_DST_COLOR,[U1]:n.ONE_MINUS_DST_ALPHA,[B1]:n.CONSTANT_COLOR,[z1]:n.ONE_MINUS_CONSTANT_COLOR,[H1]:n.CONSTANT_ALPHA,[G1]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(L,V,j,me,ue,I,q,oe,Y,ge){if(L===ms){_===!0&&(De(n.BLEND),_=!1);return}if(_===!1&&(we(n.BLEND),_=!0),L!==T1){if(L!==d||ge!==A){if((m!==Xs||E!==Xs)&&(n.blendEquation(n.FUNC_ADD),m=Xs,E=Xs),ge)switch(L){case Ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFunc(n.ONE,n.ONE);break;case X0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Y0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case X0:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Y0:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",L);break}y=null,x=null,w=null,v=null,M.set(0,0,0),R=0,d=L,A=ge}return}ue=ue||V,I=I||j,q=q||me,(V!==m||ue!==E)&&(n.blendEquationSeparate(Ve[V],Ve[ue]),m=V,E=ue),(j!==y||me!==x||I!==w||q!==v)&&(n.blendFuncSeparate(se[j],se[me],se[I],se[q]),y=j,x=me,w=I,v=q),(oe.equals(M)===!1||Y!==R)&&(n.blendColor(oe.r,oe.g,oe.b,Y),M.copy(oe),R=Y),d=L,A=!1}function fe(L,V){L.side===Ri?De(n.CULL_FACE):we(n.CULL_FACE);let j=L.side===Dn;V&&(j=!j),he(j),L.blending===Ta&&L.transparent===!1?_e(ms):_e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const me=L.stencilWrite;a.setTest(me),me&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Re(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(L){C!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),C=L)}function Me(L){L!==E1?(we(n.CULL_FACE),L!==D&&(L===W0?n.cullFace(n.BACK):L===w1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),D=L}function qe(L){L!==B&&(H&&n.lineWidth(L),B=L)}function Re(L,V,j){L?(we(n.POLYGON_OFFSET_FILL),(N!==V||F!==j)&&(N=V,F=j,o.getReversed()&&(V=-V,j=-j),n.polygonOffset(V,j))):De(n.POLYGON_OFFSET_FILL)}function Ze(L){L?we(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function We(L){L===void 0&&(L=n.TEXTURE0+W-1),$!==L&&(n.activeTexture(L),$=L)}function nt(L,V,j){j===void 0&&($===null?j=n.TEXTURE0+W-1:j=$);let me=J[j];me===void 0&&(me={type:void 0,texture:void 0},J[j]=me),(me.type!==L||me.texture!==V)&&($!==j&&(n.activeTexture(j),$=j),n.bindTexture(L,V||pe[L]),me.type=L,me.texture=V)}function O(){const L=J[$];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(L){gt("WebGLState:",L)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(L){gt("WebGLState:",L)}}function pt(){try{n.texSubImage2D(...arguments)}catch(L){gt("WebGLState:",L)}}function Te(){try{n.texSubImage3D(...arguments)}catch(L){gt("WebGLState:",L)}}function at(){try{n.compressedTexSubImage2D(...arguments)}catch(L){gt("WebGLState:",L)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(L){gt("WebGLState:",L)}}function Xe(){try{n.texStorage2D(...arguments)}catch(L){gt("WebGLState:",L)}}function P(){try{n.texStorage3D(...arguments)}catch(L){gt("WebGLState:",L)}}function T(){try{n.texImage2D(...arguments)}catch(L){gt("WebGLState:",L)}}function K(){try{n.texImage3D(...arguments)}catch(L){gt("WebGLState:",L)}}function le(L){return h[L]!==void 0?h[L]:n.getParameter(L)}function re(L,V){h[L]!==V&&(n.pixelStorei(L,V),h[L]=V)}function de(L){ee.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function Ee(L){ae.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function ne(L,V){let j=u.get(V);j===void 0&&(j=new WeakMap,u.set(V,j));let me=j.get(L);me===void 0&&(me=n.getUniformBlockIndex(V,L.name),n.uniformBlockBinding(V,me,me),j.set(L,me))}function ie(L,V,j){const ue=u.get(V).get(L);l[ue]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,j),l[ue]=j)}function G(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},$=null,J={},c={},l={},p=new WeakMap,g=[],S=null,_=!1,d=null,m=null,y=null,x=null,E=null,w=null,v=null,M=new Oe(0,0,0),R=0,A=!1,C=null,D=null,B=null,N=null,F=null,ee.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:we,disable:De,bindFramebuffer:ht,drawBuffers:Ge,useProgram:Ke,setBlending:_e,setMaterial:fe,setFlipSided:he,setCullFace:Me,setLineWidth:qe,setPolygonOffset:Re,setScissorTest:Ze,activeTexture:We,bindTexture:nt,unbindTexture:O,compressedTexImage2D:Tt,compressedTexImage3D:$e,texImage2D:T,texImage3D:K,pixelStorei:re,getParameter:le,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Xe,texStorage3D:P,texSubImage2D:pt,texSubImage3D:Te,compressedTexSubImage2D:at,compressedTexSubImage3D:Le,scissor:de,viewport:Ee,reset:G}}function rR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ce,f=new WeakMap,h=new Set;let c;const p=new WeakMap,g=new Set,S=new FinalizationRegistry(P=>g.delete(P));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return _?new OffscreenCanvas(P,T):mc("canvas")}function m(P,T,K){let le=1;const re=Xe(P);if((re.width>K||re.height>K)&&(le=K/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const de=Math.floor(le*re.width),Ee=Math.floor(le*re.height);c===void 0&&(c=d(de,Ee));const ne=T?d(de,Ee):c;return ne.width=de,ne.height=Ee,ne.getContext("2d").drawImage(P,0,0,de,Ee),Je("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+de+"x"+Ee+")."),ne}else return"data"in P&&Je("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function y(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,K,le,re,de=!1){if(P!==null){if(n[P]!==void 0)return n[P];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;le&&(Ee=e.get("EXT_texture_norm16"),Ee||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===n.RED&&(K===n.FLOAT&&(ne=n.R32F),K===n.HALF_FLOAT&&(ne=n.R16F),K===n.UNSIGNED_BYTE&&(ne=n.R8),K===n.UNSIGNED_SHORT&&Ee&&(ne=Ee.R16_EXT),K===n.SHORT&&Ee&&(ne=Ee.R16_SNORM_EXT)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ne=n.R8UI),K===n.UNSIGNED_SHORT&&(ne=n.R16UI),K===n.UNSIGNED_INT&&(ne=n.R32UI),K===n.BYTE&&(ne=n.R8I),K===n.SHORT&&(ne=n.R16I),K===n.INT&&(ne=n.R32I)),T===n.RG&&(K===n.FLOAT&&(ne=n.RG32F),K===n.HALF_FLOAT&&(ne=n.RG16F),K===n.UNSIGNED_BYTE&&(ne=n.RG8),K===n.UNSIGNED_SHORT&&Ee&&(ne=Ee.RG16_EXT),K===n.SHORT&&Ee&&(ne=Ee.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ne=n.RG8UI),K===n.UNSIGNED_SHORT&&(ne=n.RG16UI),K===n.UNSIGNED_INT&&(ne=n.RG32UI),K===n.BYTE&&(ne=n.RG8I),K===n.SHORT&&(ne=n.RG16I),K===n.INT&&(ne=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),K===n.UNSIGNED_INT&&(ne=n.RGB32UI),K===n.BYTE&&(ne=n.RGB8I),K===n.SHORT&&(ne=n.RGB16I),K===n.INT&&(ne=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),K===n.UNSIGNED_INT&&(ne=n.RGBA32UI),K===n.BYTE&&(ne=n.RGBA8I),K===n.SHORT&&(ne=n.RGBA16I),K===n.INT&&(ne=n.RGBA32I)),T===n.RGB&&(K===n.UNSIGNED_SHORT&&Ee&&(ne=Ee.RGB16_EXT),K===n.SHORT&&Ee&&(ne=Ee.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),T===n.RGBA){const ie=de?pc:ct.getTransfer(re);K===n.FLOAT&&(ne=n.RGBA32F),K===n.HALF_FLOAT&&(ne=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ne=ie===Mt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Ee&&(ne=Ee.RGBA16_EXT),K===n.SHORT&&Ee&&(ne=Ee.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(P,T){let K;return P?T===null||T===$i||T===So?K=n.DEPTH24_STENCIL8:T===Ci?K=n.DEPTH32F_STENCIL8:T===Za&&(K=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$i||T===So?K=n.DEPTH_COMPONENT24:T===Ci?K=n.DEPTH_COMPONENT32F:T===Za&&(K=n.DEPTH_COMPONENT16),K}function M(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),S.register(P,T,T)}function A(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),S.unregister(T))}function C(P){B(P.target)}function D(P){N(P.target)}function B(P){P.removeEventListener("dispose",C),A(P),W(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&h.delete(P)}function N(P){P.removeEventListener("dispose",D),A(P),X(P)}function F(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):B(T))}g.clear(),h.clear()}function W(P){const T=i.get(P);if(T.__webglInit===void 0)return;const K=P.source,le=p.get(K);if(le){const re=le[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&H(P),Object.keys(le).length===0&&p.delete(K)}i.remove(P)}function H(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const K=P.source,le=p.get(K);delete le[T.__cacheKey],o.memory.textures--}function X(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=P.depthTexture;if(K&&K.renderTarget===P&&B(K),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let de=0;de<T.__webglFramebuffer[re].length;de++)n.deleteFramebuffer(T.__webglFramebuffer[re][de]);else n.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)n.deleteFramebuffer(T.__webglFramebuffer[re]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const le=P.textures;for(let re=0,de=le.length;re<de;re++){const Ee=i.get(le[re]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(le[re])}i.remove(P)}let z=0;function $(){z=0}function J(){return z}function ve(P){z=P}function Ie(){const P=z;return P>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,P}function ee(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ae(P,T){const K=i.get(P);if(P.isVideoTexture&&at(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){const le=P.image;if(le===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(K,P,T);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function Se(P,T){const K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){fe(K,P,T);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function pe(P,T){const K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){fe(K,P,T);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function we(P,T){const K=i.get(P);if(P.version>0&&K.__version!==P.version){he(K,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}const De={[Ka]:n.REPEAT,[lr]:n.CLAMP_TO_EDGE,[pd]:n.MIRRORED_REPEAT},ht={[un]:n.NEAREST,[X1]:n.NEAREST_MIPMAP_NEAREST,[Dl]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[yf]:n.LINEAR_MIPMAP_NEAREST,[Ur]:n.LINEAR_MIPMAP_LINEAR},Ge={[K1]:n.NEVER,[jx]:n.ALWAYS,[Z1]:n.LESS,[Jx]:n.LEQUAL,[J1]:n.EQUAL,[Qx]:n.GEQUAL,[Q1]:n.GREATER,[j1]:n.NOTEQUAL};function Ke(P,T){if(T.type===Ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===yf||T.magFilter===Dl||T.magFilter===Ur||T.minFilter===Vn||T.minFilter===yf||T.minFilter===Dl||T.minFilter===Ur)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,De[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,De[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,De[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ht[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ht[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==Dl&&T.minFilter!==Ur||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ve(P,T){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C),R(T));const le=T.source;let re=p.get(le);re===void 0&&(re={},p.set(le,re));const de=ee(T);if(de!==P.__cacheKey){re[de]===void 0&&(re[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),re[de].usedTimes++;const Ee=re[P.__cacheKey];Ee!==void 0&&(re[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&H(T)),P.__cacheKey=de,P.__webglTexture=re[de].texture}return K}function se(P,T,K){return Math.floor(Math.floor(P/K)/T)}function _e(P,T,K,le){const de=P.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,K,le,T.data);else{de.sort((L,V)=>L.start-V.start);let Ee=0;for(let L=1;L<de.length;L++){const V=de[Ee],j=de[L],me=V.start+V.count,ue=se(j.start,T.width,4),I=se(V.start,T.width,4);j.start<=me+1&&ue===I&&se(j.start+j.count-1,T.width,4)===ue?V.count=Math.max(V.count,j.start+j.count-V.start):(++Ee,de[Ee]=j)}de.length=Ee+1;const ne=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),G=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let L=0,V=de.length;L<V;L++){const j=de[L],me=Math.floor(j.start/4),ue=Math.ceil(j.count/4),I=me%T.width,q=Math.floor(me/T.width),oe=ue,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,I),t.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,I,q,oe,Y,K,le,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function fe(P,T,K){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);const re=Ve(P,T),de=T.source;t.bindTexture(le,P.__webglTexture,n.TEXTURE0+K);const Ee=i.get(de);if(de.version!==Ee.__version||re===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Y=ct.getPrimaries(ct.workingColorSpace),ge=T.colorSpace===sr?null:ct.getPrimaries(T.colorSpace),Fe=T.colorSpace===sr||Y===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=m(T.image,!1,r.maxTextureSize);ie=Le(T,ie);const G=s.convert(T.format,T.colorSpace),L=s.convert(T.type);let V=w(T.internalFormat,G,L,T.normalized,T.colorSpace,T.isVideoTexture);Ke(le,T);let j;const me=T.mipmaps,ue=T.isVideoTexture!==!0,I=Ee.__version===void 0||re===!0,q=de.dataReady,oe=M(T,ie);if(T.isDepthTexture)V=v(T.format===Fr,T.type),I&&(ue?t.texStorage2D(n.TEXTURE_2D,1,V,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,V,ie.width,ie.height,0,G,L,null));else if(T.isDataTexture)if(me.length>0){ue&&I&&t.texStorage2D(n.TEXTURE_2D,oe,V,me[0].width,me[0].height);for(let Y=0,ge=me.length;Y<ge;Y++)j=me[Y],ue?q&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,j.width,j.height,G,L,j.data):t.texImage2D(n.TEXTURE_2D,Y,V,j.width,j.height,0,G,L,j.data);T.generateMipmaps=!1}else ue?(I&&t.texStorage2D(n.TEXTURE_2D,oe,V,ie.width,ie.height),q&&_e(T,ie,G,L)):t.texImage2D(n.TEXTURE_2D,0,V,ie.width,ie.height,0,G,L,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&I&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,V,me[0].width,me[0].height,ie.depth);for(let Y=0,ge=me.length;Y<ge;Y++)if(j=me[Y],T.format!==Xi)if(G!==null)if(ue){if(q)if(T.layerUpdates.size>0){const Fe=Cg(j.width,j.height,T.format,T.type);for(const ye of T.layerUpdates){const it=j.data.subarray(ye*Fe/j.data.BYTES_PER_ELEMENT,(ye+1)*Fe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ye,j.width,j.height,1,G,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,j.width,j.height,ie.depth,G,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,V,j.width,j.height,ie.depth,0,j.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,j.width,j.height,ie.depth,G,L,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,V,j.width,j.height,ie.depth,0,G,L,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ue&&I&&t.texStorage2D(n.TEXTURE_2D,oe,V,me[0].width,me[0].height);for(let Y=0,ge=me.length;Y<ge;Y++)j=me[Y],T.format!==Xi?G!==null?ue?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,j.width,j.height,G,j.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,V,j.width,j.height,0,j.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?q&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,j.width,j.height,G,L,j.data):t.texImage2D(n.TEXTURE_2D,Y,V,j.width,j.height,0,G,L,j.data)}else if(T.isDataArrayTexture)if(ue){if(I&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,V,ie.width,ie.height,ie.depth),q)if(T.layerUpdates.size>0){const Y=Cg(ie.width,ie.height,T.format,T.type);for(const ge of T.layerUpdates){const Fe=ie.data.subarray(ge*Y/ie.data.BYTES_PER_ELEMENT,(ge+1)*Y/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,ie.width,ie.height,1,G,L,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,G,L,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,ie.width,ie.height,ie.depth,0,G,L,ie.data);else if(T.isData3DTexture)ue?(I&&t.texStorage3D(n.TEXTURE_3D,oe,V,ie.width,ie.height,ie.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,G,L,ie.data)):t.texImage3D(n.TEXTURE_3D,0,V,ie.width,ie.height,ie.depth,0,G,L,ie.data);else if(T.isFramebufferTexture){if(I)if(ue)t.texStorage2D(n.TEXTURE_2D,oe,V,ie.width,ie.height);else{let Y=ie.width,ge=ie.height;for(let Fe=0;Fe<oe;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,V,Y,ge,0,G,L,null),Y>>=1,ge>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),ie.parentNode!==Y){Y.appendChild(ie),h.add(T),Y.onpaint=ge=>{const Fe=ge.changedElements;for(const ye of h)Fe.includes(ye.image)&&(ye.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const Fe=n.RGBA,ye=n.RGBA,it=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Fe,ye,it,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ue&&I){const Y=Xe(me[0]);t.texStorage2D(n.TEXTURE_2D,oe,V,Y.width,Y.height)}for(let Y=0,ge=me.length;Y<ge;Y++)j=me[Y],ue?q&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,G,L,j):t.texImage2D(n.TEXTURE_2D,Y,V,G,L,j);T.generateMipmaps=!1}else if(ue){if(I){const Y=Xe(ie);t.texStorage2D(n.TEXTURE_2D,oe,V,Y.width,Y.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,G,L,ie)}else t.texImage2D(n.TEXTURE_2D,0,V,G,L,ie);y(T)&&T.mipmapsAutoUpdate===!0&&x(le),Ee.__version=de.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function he(P,T,K){if(T.image.length!==6)return;const le=Ve(P,T),re=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);const de=i.get(re);if(re.version!==de.__version||le===!0){t.activeTexture(n.TEXTURE0+K);const Ee=ct.getPrimaries(ct.workingColorSpace),ne=T.colorSpace===sr?null:ct.getPrimaries(T.colorSpace),ie=T.colorSpace===sr||Ee===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const G=T.isCompressedTexture||T.image[0].isCompressedTexture,L=T.image[0]&&T.image[0].isDataTexture,V=[];for(let ye=0;ye<6;ye++)!G&&!L?V[ye]=m(T.image[ye],!0,r.maxCubemapSize):V[ye]=L?T.image[ye].image:T.image[ye],V[ye]=Le(T,V[ye]);const j=V[0],me=s.convert(T.format,T.colorSpace),ue=s.convert(T.type);let I=w(T.internalFormat,me,ue,T.normalized,T.colorSpace);const q=T.isVideoTexture!==!0,oe=de.__version===void 0||le===!0,Y=re.dataReady;let ge=M(T,j);Ke(n.TEXTURE_CUBE_MAP,T);let Fe;if(T.isDepthTexture){if(I=v(T.format===Fr,T.type),oe)if(q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,I,j.width,j.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,I,j.width,j.height,0,me,ue,null)}else if(G){q&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,I,j.width,j.height);for(let ye=0;ye<6;ye++){Fe=V[ye].mipmaps;for(let it=0;it<Fe.length;it++){const At=Fe[it];T.format!==Xi?me!==null?q?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,0,0,At.width,At.height,me,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,I,At.width,At.height,0,At.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,0,0,At.width,At.height,me,ue,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,I,At.width,At.height,0,me,ue,At.data)}}}else{if(Fe=T.mipmaps,q&&oe){Fe.length>0&&ge++;const ye=Xe(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,I,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(L){q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,V[ye].width,V[ye].height,me,ue,V[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,I,V[ye].width,V[ye].height,0,me,ue,V[ye].data);for(let it=0;it<Fe.length;it++){const Lt=Fe[it].image[ye].image;q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,0,0,Lt.width,Lt.height,me,ue,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,I,Lt.width,Lt.height,0,me,ue,Lt.data)}}else{q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,me,ue,V[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,I,me,ue,V[ye]);for(let it=0;it<Fe.length;it++){const At=Fe[it];q?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,0,0,me,ue,At.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,I,me,ue,At.image[ye])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),de.__version=re.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Me(P,T,K,le,re,de){const Ee=s.convert(K.format,K.colorSpace),ne=s.convert(K.type),ie=w(K.internalFormat,Ee,ne,K.normalized,K.colorSpace),G=i.get(T),L=i.get(K);if(L.__renderTarget=T,!G.__hasExternalTextures){const V=Math.max(1,T.width>>de),j=Math.max(1,T.height>>de);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,de,ie,V,j,T.depth,0,Ee,ne,null):t.texImage2D(re,de,ie,V,j,0,Ee,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,re,L.__webglTexture,0,pt(T)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,re,L.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(P,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const le=T.depthTexture,re=le&&le.isDepthTexture?le.type:null,de=v(T.stencilBuffer,re),Ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(T),de,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(T),de,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,de,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,P)}else{const le=T.textures;for(let re=0;re<le.length;re++){const de=le[re],Ee=s.convert(de.format,de.colorSpace),ne=s.convert(de.type),ie=w(de.internalFormat,Ee,ne,de.normalized,de.colorSpace);Te(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(T),ie,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(T),ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ie,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(P,T,K){const le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(T.depthTexture);re.__renderTarget=T;const de=le?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||de.width!==T.width||de.height!==T.height)&&(de.width=T.width,de.height=T.height,T.depthTexture.needsUpdate=!0),le?we(T.depthTexture,0):ae(T.depthTexture,0);const Ee=re.__webglTexture,ne=pt(T),ie=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,G=T.depthTexture.format===Fr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===qr)Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,ie,Ee,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,G,ie,Ee,0);else if(T.depthTexture.format===Fr)Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,ie,Ee,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,G,ie,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(P){const T=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=le}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let le=0;le<6;le++)Re(T.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?Re(T.__webglFramebuffer[0],P,0):Re(T.__webglFramebuffer,P,0);else if(K){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=n.createRenderbuffer(),qe(T.__webglDepthbuffer[le],P,!1);else{const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),qe(T.__webglDepthbuffer,P,!1);else{const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(P,T,K){const le=i.get(P);T!==void 0&&Me(le.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Ze(P)}function nt(P){const T=P.texture,K=i.get(P),le=i.get(T);P.addEventListener("dispose",D),R(P);const re=P.textures,de=P.isWebGLCubeRenderTarget===!0,Ee=re.length>1;if(Ee||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,o.memory.textures++),de){K.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){K.__webglFramebuffer[ne]=[];for(let ie=0;ie<T.mipmaps.length;ie++)K.__webglFramebuffer[ne][ie]=n.createFramebuffer()}else K.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)K.__webglFramebuffer[ne]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let ne=0,ie=re.length;ne<ie;ne++){const G=i.get(re[ne]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Te(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){const ie=re[ne];K.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ne]);const G=s.convert(ie.format,ie.colorSpace),L=s.convert(ie.type),V=w(ie.internalFormat,G,L,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),j=pt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,V,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,K.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Me(K.__webglFramebuffer[ne][ie],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else Me(K.__webglFramebuffer[ne],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);y(T)?x(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let ne=0,ie=re.length;ne<ie;ne++){const G=re[ne],L=i.get(G);let V=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(V=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,L.__webglTexture),Ke(V,G),Me(K.__webglFramebuffer,P,G,n.COLOR_ATTACHMENT0+ne,V,0),y(G)&&x(V)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,le.__webglTexture),Ke(ne,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Me(K.__webglFramebuffer[ie],P,T,n.COLOR_ATTACHMENT0,ne,ie);else Me(K.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ne,0);y(T)?x(ne):T.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ze(P)}function O(P){const T=P.textures;for(let K=0,le=T.length;K<le;K++){const re=T[K];if(y(re)&&re.mipmapsAutoUpdate===!0){const de=E(P),Ee=i.get(re).__webglTexture;t.bindTexture(de,Ee),x(de),t.unbindTexture()}}}const Tt=[];function $e(P){if(P.samples>0){if(Te(P)===!1){const T=P.textures,K=P.width,le=P.height;let re=n.COLOR_BUFFER_BIT;const de=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(P),ne=T.length>1;if(ne)for(let G=0;G<T.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let G=0;G<T.length;G++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[G]);const L=i.get(T[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,K,le,0,0,K,le,re,n.NEAREST),l===!0&&(Tt.length=0,Tt.push(n.COLOR_ATTACHMENT0+G),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Tt.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let G=0;G<T.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[G]);const L=i.get(T[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function pt(P){return Math.min(r.maxSamples,P.samples)}function Te(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function at(P){const T=o.render.frame;f.get(P)!==T&&(f.set(P,T),P.update())}function Le(P,T){const K=P.colorSpace,le=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==dc&&K!==sr&&(ct.getTransfer(K)===Mt?(le!==Xi||re!==ei)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",K)),T}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Ie,this.resetTextureUnits=$,this.getTextureUnits=J,this.setTextureUnits=ve,this.setTexture2D=ae,this.setTexture2DArray=Se,this.setTexture3D=pe,this.setTextureCube=we,this.rebindTextures=We,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Te,this.dispose=F}function sR(n,e){function t(i,r=sr){let s;const o=ct.getTransfer(r);if(i===ei)return n.UNSIGNED_BYTE;if(i===im)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$x)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xx)return n.BYTE;if(i===Yx)return n.SHORT;if(i===Za)return n.UNSIGNED_SHORT;if(i===nm)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===Kx)return n.ALPHA;if(i===Zx)return n.RGB;if(i===Xi)return n.RGBA;if(i===qr)return n.DEPTH_COMPONENT;if(i===Fr)return n.DEPTH_STENCIL;if(i===sm)return n.RED;if(i===om)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===am)return n.RG_INTEGER;if(i===lm)return n.RGBA_INTEGER;if(i===Lu||i===Nu||i===Iu||i===Du)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Lu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Lu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Du)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===md||i===gd||i===vd||i===_d)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===md)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_d)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xd||i===yd||i===Sd||i===Md||i===Ed||i===fc||i===wd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===xd||i===yd)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Sd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Md)return s.COMPRESSED_R11_EAC;if(i===Ed)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fc)return s.COMPRESSED_RG11_EAC;if(i===wd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Nd||i===Id||i===Dd||i===Ud||i===Fd||i===Od||i===kd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Td)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ad)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ld)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Id)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ud)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Od)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bd||i===zd||i===Hd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Bd)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gd||i===Vd||i===hc||i===Wd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const oR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aR=`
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

}`;class lR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new py(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ni({vertexShader:oR,fragmentShader:aR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tn(new xr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uR extends Ts{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,h=null,c=null,p=null,g=null;const S=typeof XRWebGLBinding<"u",_=new lR,d={},m=t.getContextAttributes();let y=null,x=null;const E=[],w=[],v=new ce;let M=null,R=null;const A=new jn;A.viewport=new Ut;const C=new jn;C.viewport=new Ut;const D=[A,C],B=new xw;let N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ae=E[ee];return ae===void 0&&(ae=new Cf,E[ee]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ee){let ae=E[ee];return ae===void 0&&(ae=new Cf,E[ee]=ae),ae.getGripSpace()},this.getHand=function(ee){let ae=E[ee];return ae===void 0&&(ae=new Cf,E[ee]=ae),ae.getHandSpace()};function W(ee){const ae=w.indexOf(ee.inputSource);if(ae===-1)return;const Se=E[ae];Se!==void 0&&(Se.update(ee.inputSource,ee.frame,u||o),Se.dispatchEvent({type:ee.type,data:ee.inputSource}))}function H(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",X);for(let ee=0;ee<E.length;ee++){const ae=w[ee];ae!==null&&(w[ee]=null,E[ee].disconnect(ae))}N=null,F=null,_.reset();for(const ee in d)delete d[ee];if(e.setRenderTarget(y),p=null,c=null,h=null,r=null,x=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),R!==null){const ee=R.camera;ee.fov=R.fov,ee.zoom=R.zoom,ee.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ee){u=ee},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",H),r.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,pe=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=m.stencil?Fr:qr,pe=m.stencil?So:$i);const De={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};h=this.getBinding(),c=h.createProjectionLayer(De),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),x=new Fn(c.textureWidth,c.textureHeight,{format:Xi,type:ei,depthTexture:new Eo(c.textureWidth,c.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const Se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Xi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(ee){for(let ae=0;ae<ee.removed.length;ae++){const Se=ee.removed[ae],pe=w.indexOf(Se);pe>=0&&(w[pe]=null,E[pe].disconnect(Se))}for(let ae=0;ae<ee.added.length;ae++){const Se=ee.added[ae];let pe=w.indexOf(Se);if(pe===-1){for(let De=0;De<E.length;De++)if(De>=w.length){w.push(Se),pe=De;break}else if(w[De]===null){w[De]=Se,pe=De;break}if(pe===-1)break}const we=E[pe];we&&we.connect(Se)}}function z(ee,ae){ae===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ae.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ae=ee.near,Se=ee.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(Se=_.depthFar)),B.near=C.near=A.near=ae,B.far=C.far=A.far=Se,(N!==B.near||F!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,F=B.far),B.layers.mask=ee.layers.mask|6,A.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;const pe=ee.parent,we=B.cameras;z(B,pe);for(let De=0;De<we.length;De++)z(we[De],pe);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&ee.isPerspectiveCamera&&(R={camera:ee,fov:ee.fov,zoom:ee.zoom}),$(ee,B,pe)};function $(ee,ae,Se){Se===null?ee.matrix.copy(ae.matrixWorld):(ee.matrix.copy(Se.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ae.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Xd*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(c===null&&p===null))return l},this.setFoveation=function(ee){l=ee,c!==null&&(c.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(B)},this.getCameraTexture=function(ee){return d[ee]};let J=null;function ve(ee,ae){if(f=ae.getViewerPose(u||o),g=ae,f!==null){const Se=f.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let pe=!1;Se.length!==B.cameras.length&&(B.cameras.length=0,pe=!0);for(let Ge=0;Ge<Se.length;Ge++){const Ke=Se[Ge];let Ve=null;if(p!==null)Ve=p.getViewport(Ke);else{const _e=h.getViewSubImage(c,Ke);Ve=_e.viewport,Ge===0&&(e.setRenderTargetTextures(x,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(x))}let se=D[Ge];se===void 0&&(se=new jn,se.layers.enable(Ge),se.viewport=new Ut,D[Ge]=se),se.matrix.fromArray(Ke.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Ke.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Ge===0&&(B.matrix.copy(se.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),pe===!0&&B.cameras.push(se)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const Ge=h.getDepthInformation(Se[0]);Ge&&Ge.isValid&&Ge.texture&&_.init(Ge,r.renderState)}if(we&&we.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let Ge=0;Ge<Se.length;Ge++){const Ke=Se[Ge].camera;if(Ke){let Ve=d[Ke];Ve||(Ve=new py,d[Ke]=Ve);const se=h.getCameraImage(Ke);Ve.sourceTexture=se}}}}for(let Se=0;Se<E.length;Se++){const pe=w[Se],we=E[Se];pe!==null&&we!==void 0&&we.update(pe,ae,u||o)}J&&J(ee,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}const Ie=new Cy;Ie.setAnimationLoop(ve),this.setAnimationLoop=function(ee){J=ee},this.dispose=function(){}}}const cR=new ft,By=new Qe;By.set(-1,0,0,0,1,0,0,0,1);function fR(n,e){function t(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,Ey(n)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,m,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),h(_,d)):d.isMeshPhongMaterial?(s(_,d),f(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),c(_,d),d.isMeshPhysicalMaterial&&p(_,d,x)):d.isMeshMatcapMaterial?(s(_,d),g(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),S(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(o(_,d),d.isLineDashedMaterial&&a(_,d)):d.isPointsMaterial?l(_,d,m,y):d.isSpriteMaterial?u(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,t(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===Dn&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,t(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===Dn&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,t(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,t(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const m=e.get(d),y=m.envMap,x=m.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(cR.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(By),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,_.aoMapTransform))}function o(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform))}function a(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,m,y){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*m,_.scale.value=y*.5,d.map&&(_.map.value=d.map,t(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function f(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function h(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function c(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function p(_,d,m){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dn&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,d){d.matcap&&(_.matcap.value=d.matcap)}function S(_,d){const m=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hR(n,e,t,i){let r={},s={};function o(m,y){const x=y.program;i.uniformBlockBinding(m,x,r[m.id])}function a(m,y){let x=r[m.id];x===void 0&&(g(m),x=l(m),r[m.id]=x,m.addEventListener("dispose",_));const E=y.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function l(m){const y=n.createBuffer(),x=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(m){const y=r[m.id],x=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,v=x.length;w<v;w++){const M=x[w];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)f(M[R],w,R,E);else f(M,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(m,y,x,E){if(c(m,y,x,E)===!0){const w=m.__offset,v=m.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){const A=v[R],C=S(A,!0);h(A,m.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,m.__data)}}function h(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function c(m,y,x,E){const w=m.value,v=y+"_"+x;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);const M=E[v];let R=!1;for(let A=0;A<w.length;A++)p(w[A],M,A)===!0&&(R=!0);return R}return p(w,E,v)}function p(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{const E=y[x];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let x=0;const E=16;for(let v=0,M=y.length;v<M;v++){const R=Array.isArray(y[v])?y[v]:[y[v]];for(let A=0,C=R.length;A<C;A++){const D=R[A],B=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(y[v])||Array.isArray(D.value);let F=x;for(let H=0,X=B.length;H<X;H++){const z=B[H],$=S(z,N),J=x%E,ve=J%$.boundary,Ie=J+ve;x+=ve,Ie!==0&&E-Ie<$.storage&&(x+=E-Ie),H===0&&(F=x),x+=$.storage}const W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((x-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}const w=x%E;return w>0&&(x+=E-w),m.__size=x,m.__cache={},this}function S(m,y){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function _(m){const y=m.target;y.removeEventListener("dispose",_),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const dR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function pR(){return Bi===null&&(Bi=new cy(dR,16,16,Ss,Un),Bi.name="DFG_LUT",Bi.minFilter=Vn,Bi.magFilter=Vn,Bi.wrapS=lr,Bi.wrapT=lr,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class mR{constructor(e={}){const{canvas:t=nE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:p=ei}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const S=p,_=new Set([lm,am,om]),d=new Set([ei,$i,Za,So,im,rm]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const v=[],M=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let C=!1,D=null,B=null,N=null,F=null;this._outputColorSpace=zn;let W=0,H=0,X=null,z=-1,$=null;const J=new Ut,ve=new Ut;let Ie=null;const ee=new Oe(0);let ae=0,Se=t.width,pe=t.height,we=1,De=null,ht=null;const Ge=new Ut(0,0,Se,pe),Ke=new Ut(0,0,Se,pe);let Ve=!1;const se=new Qa,_e=new hm;let fe=!1,he=!1;const Me=new ft,qe=new U,Re=new Ut,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function nt(){return X===null?we:1}let O=i;function Tt(b,k){return t.getContext(b,k)}let $e,pt,Te,at,Le,Xe,P,T,K,le,re,de,Ee,ne,ie,G,L,V,j,me,ue,I,q;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kp}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){const k="webgl2";if(O=Tt(k,b),O===null)throw Tt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(b){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),gt("WebGLRenderer: "+b.message),b}function oe(){$e=new _2(O),$e.init(),ue=new sR(O,$e),pt=new a2(O,$e,e,ue),Te=new iR(O,$e),pt.reversedDepthBuffer&&c&&Te.buffers.depth.setReversed(!0),B=O.createFramebuffer(),N=O.createFramebuffer(),F=O.createFramebuffer(),at=new S2(O),Le=new Vb,Xe=new rR(O,$e,Te,Le,pt,ue,at),P=new v2(A),T=new Ew(O),I=new s2(O,T),K=new x2(O,T,at,I),le=new E2(O,K,T,I,at),V=new M2(O,pt,Xe),ie=new l2(Le),re=new Gb(A,P,$e,pt,I,ie),de=new fR(A,Le),Ee=new Xb,ne=new Jb($e),L=new r2(A,P,Te,le,g,l),G=new nR(A,le,pt),q=new hR(O,at,pt,Te),j=new o2(O,$e,at),me=new y2(O,$e,at),at.programs=re.programs,A.capabilities=pt,A.extensions=$e,A.properties=Le,A.renderLists=Ee,A.shadowMap=G,A.state=Te,A.info=at}S!==ei&&(R=new T2(S,t.width,t.height,a,r,s));const Y=new uR(A,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=$e.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=$e.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(b){b!==void 0&&(we=b,this.setSize(Se,pe,!1))},this.getSize=function(b){return b.set(Se,pe)},this.setSize=function(b,k,te=!0){if(Y.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=b,pe=k,t.width=Math.floor(b*we),t.height=Math.floor(k*we),te===!0&&(t.style.width=b+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(Se*we,pe*we).floor()},this.setDrawingBufferSize=function(b,k,te){Se=b,pe=k,we=te,t.width=Math.floor(b*te),t.height=Math.floor(k*te),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(S===ei){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(J)},this.getViewport=function(b){return b.copy(Ge)},this.setViewport=function(b,k,te,Z){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,k,te,Z),Te.viewport(J.copy(Ge).multiplyScalar(nt()).round())},this.getScissor=function(b){return b.copy(Ke)},this.setScissor=function(b,k,te,Z){b.isVector4?Ke.set(b.x,b.y,b.z,b.w):Ke.set(b,k,te,Z),Te.scissor(ve.copy(Ke).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(b){Te.setScissorTest(Ve=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,te=!0){let Z=0;if(b){let Q=!1;if(X!==null){const be=X.texture.format;Q=_.has(be)}if(Q){const be=X.texture.type,ke=d.has(be),Ae=L.getClearColor(),Ne=L.getClearAlpha(),He=Ae.r,je=Ae.g,lt=Ae.b;ke?(m[0]=He,m[1]=je,m[2]=lt,m[3]=Ne,O.clearBufferuiv(O.COLOR,0,m)):(y[0]=He,y[1]=je,y[2]=lt,y[3]=Ne,O.clearBufferiv(O.COLOR,0,y))}else Z|=O.COLOR_BUFFER_BIT}k&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),L.dispose(),Ee.dispose(),ne.dispose(),Xe.dispose(),Le.dispose(),P.dispose(),le.dispose(),K.dispose(),I.dispose(),q.dispose(),re.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Zi),Y.removeEventListener("sessionend",Fi),Gt.stop()};function ge(b){b.preventDefault(),gc("WebGLRenderer: Context Lost."),C=!0}function Fe(){gc("WebGLRenderer: Context Restored."),C=!1;const b=at.autoReset,k=G.enabled,te=G.autoUpdate,Z=G.needsUpdate,Q=G.type;oe(),at.autoReset=b,G.enabled=k,G.autoUpdate=te,G.needsUpdate=Z,G.type=Q}function ye(b){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function it(b){const k=b.target;k.removeEventListener("dispose",it),At(k)}function At(b){Lt(b),Le.remove(b)}function Lt(b){const k=Le.get(b).programs;k!==void 0&&(k.forEach(function(te){re.releaseProgram(te)}),b.isShaderMaterial&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,te,Z,Q,be){k===null&&(k=Ze);const ke=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ae=Xy(b,k,te,Z,Q);Te.setMaterial(Z,ke);let Ne=te.index,He=1;if(Z.wireframe===!0){if(Ne=K.getWireframeAttribute(te),Ne===void 0)return;He=2}const je=te.drawRange,lt=te.attributes.position;let Be=je.start*He,ut=(je.start+je.count)*He;be!==null&&(Be=Math.max(Be,be.start*He),ut=Math.min(ut,(be.start+be.count)*He)),Ne!==null?(Be=Math.max(Be,0),ut=Math.min(ut,Ne.count)):lt!=null&&(Be=Math.max(Be,0),ut=Math.min(ut,lt.count));const Vt=ut-Be;if(Vt<0||Vt===1/0)return;I.setup(Q,Z,Ae,te,Ne);let bt,wt=j;if(Ne!==null&&(bt=T.get(Ne),wt=me,wt.setIndex(bt)),Q.isMesh)Z.wireframe===!0?(Te.setLineWidth(Z.wireframeLinewidth*nt()),wt.setMode(O.LINES)):wt.setMode(O.TRIANGLES);else if(Q.isLine){let dn=Z.linewidth;dn===void 0&&(dn=1),Te.setLineWidth(dn*nt()),Q.isLineSegments?wt.setMode(O.LINES):Q.isLineLoop?wt.setMode(O.LINE_LOOP):wt.setMode(O.LINE_STRIP)}else Q.isPoints?wt.setMode(O.POINTS):Q.isSprite&&wt.setMode(O.TRIANGLES);if(Q.isBatchedMesh)if($e.get("WEBGL_multi_draw"))wt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const dn=Q._multiDrawStarts,ze=Q._multiDrawCounts,bn=Q._multiDrawCount,xt=Ne?T.get(Ne).bytesPerElement:1,jr=Le.get(Z).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)jr.setValue(O,"_gl_DrawID",pn),wt.render(dn[pn]/xt,ze[pn])}else if(Q.isInstancedMesh)wt.renderInstances(Be,Vt,Q.count);else if(te.isInstancedBufferGeometry){const dn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ze=Math.min(te.instanceCount,dn);wt.renderInstances(Be,Vt,ze)}else wt.render(Be,Vt)};function Ht(b,k,te,Z){D!==null&&b.isNodeMaterial&&D.setObject(Z,b),fe===!0&&ie.setState(b,te,!1),b.transparent===!0&&b.side===Ri&&b.forceSinglePass===!1?(b.side=Dn,b.needsUpdate=!0,Do(b,k,Z),b.side=gr,b.needsUpdate=!0,Do(b,k,Z),b.side=Ri):Do(b,k,Z)}this.compile=function(b,k,te=null){te===null&&(te=b),D!==null&&D.renderStart(b,k,te),w=ne.get(te),w.init(k),M.push(w),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),b!==te&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),he=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,he),fe===!0&&ie.setGlobalState(this.clippingPlanes,k),D!==null&&G.render(w.state.shadowsArray,te,k);const Z=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const be=Q.material;if(be)if(Array.isArray(be))for(let ke=0;ke<be.length;ke++){const Ae=be[ke];Ht(Ae,te,k,Q),Z.add(Ae)}else Ht(be,te,k,Q),Z.add(be)}),w=M.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(b,k,te=null){const Z=this.compile(b,k,te);return new Promise(Q=>{function be(){if(Z.forEach(function(ke){const Ne=Le.get(ke).currentProgram;(Ne===void 0||Ne.isReady())&&Z.delete(ke)}),Z.size===0){Q(b);return}setTimeout(be,10)}$e.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let An=null;function $n(b){An&&An(b)}function Zi(){Gt.stop()}function Fi(){Gt.start()}const Gt=new Cy;Gt.setAnimationLoop($n),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(b){An=b,Y.setAnimationLoop(b),b===null?Gt.stop():Gt.start()},Y.addEventListener("sessionstart",Zi),Y.addEventListener("sessionend",Fi),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(b,k);const te=Y.enabled===!0&&Y.isPresenting===!0,Z=R!==null&&(X===null||te)&&R.begin(A,X);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,k,X),w=ne.get(b,M.length),w.init(k),w.state.textureUnits=Xe.getTextureUnits(),M.push(w),Me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?_e.setFromArrayCamera(k):se.setFromProjectionMatrix(Me,Pi,k.reversedDepth),he=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,he),E=Ee.get(b,v.length),E.init(),v.push(E),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const ke=A.xr.getDepthSensingMesh();ke!==null&&Kn(ke,k,-1/0,A.sortObjects)}Kn(b,k,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(De,ht),We=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,We&&L.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ie.beginShadows();const Q=w.state.shadowsArray;if(G.render(Q,b,k),fe===!0&&ie.endShadows(),(Z&&R.hasRenderPass())===!1){const ke=E.opaque,Ae=E.transmissive;if(w.setupLights(),k.isArrayCamera){const Ne=k.cameras;if(Ae.length>0)for(let He=0,je=Ne.length;He<je;He++){const lt=Ne[He];ai(ke,Ae,b,lt)}We&&L.render(b);for(let He=0,je=Ne.length;He<je;He++){const lt=Ne[He];_i(E,b,lt,lt.viewport)}}else Ae.length>0&&ai(ke,Ae,b,k),We&&L.render(b),_i(E,b,k)}X!==null&&H===0&&(Xe.updateMultisampleRenderTarget(X),Xe.updateRenderTargetMipmap(X)),Z&&R.end(A),b.isScene===!0&&b.onAfterRender(A,b,k),I.resetDefaultState(),z=-1,$=null,M.pop(),M.length>0?(w=M[M.length-1],Xe.setTextureUnits(w.state.textureUnits),fe===!0&&ie.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,D!==null&&D.renderEnd()};function Kn(b,k,te,Z){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)te=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const ke=k.isArrayCamera?_e:se;if(!b.frustumCulled||b.intersectsFrustum(ke)){Z&&Re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Me);const Ae=le.update(b),Ne=b.material;Ne.visible&&E.push(b,Ae,Ne,te,Re.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){const ke=k.isArrayCamera?_e:se;if(!b.frustumCulled||b.intersectsFrustum(ke)){const Ae=le.update(b),Ne=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Re.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Re.copy(Ae.boundingSphere.center)),Re.applyMatrix4(b.matrixWorld).applyMatrix4(Me)),Array.isArray(Ne)){const He=Ae.groups;for(let je=0,lt=He.length;je<lt;je++){const Be=He[je],ut=Ne[Be.materialIndex];ut&&ut.visible&&E.push(b,Ae,ut,te,Re.z,Be,k)}}else Ne.visible&&E.push(b,Ae,Ne,te,Re.z,null,k)}}}const be=b.children;for(let ke=0,Ae=be.length;ke<Ae;ke++)Kn(be[ke],k,te,Z)}function _i(b,k,te,Z){const{opaque:Q,transmissive:be,transparent:ke}=b;w.setupLightsView(te),fe===!0&&ie.setGlobalState(A.clippingPlanes,te),Z&&Te.viewport(J.copy(Z)),Q.length>0&&xi(Q,k,te),be.length>0&&xi(be,k,te),ke.length>0&&xi(ke,k,te),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ai(b,k,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const Be=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Fn(1,1,{generateMipmaps:!0,type:Be?Un:ei,minFilter:Ur,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const be=w.state.transmissionRenderTarget[Z.id],ke=Z.viewport||J;be.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);const Ae=A.getRenderTarget(),Ne=A.getActiveCubeFace(),He=A.getActiveMipmapLevel();A.setRenderTarget(be),A.getClearColor(ee),ae=A.getClearAlpha(),ae<1&&A.setClearColor(16777215,.5),A.clear(),We&&L.render(te);const je=A.toneMapping;A.toneMapping=cr;const lt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),fe===!0&&ie.setGlobalState(A.clippingPlanes,Z),xi(b,te,Z),Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ut=0,Vt=k.length;ut<Vt;ut++){const bt=k[ut],{object:wt,geometry:dn,material:ze,group:bn}=bt;if(ze.side===Ri&&wt.layers.test(Z.layers)){const xt=ze.side;ze.side=Dn,ze.needsUpdate=!0,Rm(wt,te,Z,dn,ze,bn),ze.side=xt,ze.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be))}A.setRenderTarget(Ae,Ne,He),A.setClearColor(ee,ae),lt!==void 0&&(Z.viewport=lt),A.toneMapping=je}function xi(b,k,te){const Z=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,be=b.length;Q<be;Q++){const ke=b[Q],{object:Ae,geometry:Ne,group:He}=ke;let je=ke.material;je.allowOverride===!0&&Z!==null&&(je=Z),Ae.layers.test(te.layers)&&Rm(Ae,k,te,Ne,je,He)}}function Rm(b,k,te,Z,Q,be){D!==null&&Q.isNodeMaterial&&D.setObject(b,Q),b.onBeforeRender(A,k,te,Z,Q,be),b.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(A,k,te,Z,b,be),Q.transparent===!0&&Q.side===Ri&&Q.forceSinglePass===!1?(Q.side=Dn,Q.needsUpdate=!0,A.renderBufferDirect(te,k,Z,Q,b,be),Q.side=gr,Q.needsUpdate=!0,A.renderBufferDirect(te,k,Z,Q,b,be),Q.side=Ri):A.renderBufferDirect(te,k,Z,Q,b,be),b.onAfterRender(A,k,te,Z,Q,be)}function Cm(b){let k=0;for(const te of b)te.texture!==null&&k++;return k}function Do(b,k,te){k.isScene!==!0&&(k=Ze);const Z=Le.get(b),Q=w.state.lights,be=w.state.shadowsArray,ke=Q.state.version,Ae=re.getParameters(b,Q.state,be,k,te,w.state.lightProbeGridArray),Ne=re.getProgramCacheKey(Ae);let He=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;const je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=P.get(b.envMap||Z.environment,je),Z.envMapRotation=Z.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",it),He=new Map,Z.programs=He,Z.programVariants=new Map);let lt=He.get(Ne);if(lt!==void 0){if(Z.currentProgram===lt&&Z.lightsStateVersion===ke)return Lm(b,Ae),lt}else Ae.uniforms=re.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,te,Ae),b.onBeforeCompile(Ae,A),lt=re.acquireProgram(Ae,Ne),He.set(Ne,lt),Z.uniforms=Ae.uniforms;const Be=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=ie.uniform),Lm(b,Ae),Z.needsLights=qy(b),Z.lightsStateVersion=ke,Z.needsLights&&(Be.ambientLightColor.value=Q.state.ambient,Be.lightProbe.value=Q.state.probe,Be.sunLights.value=Q.state.sun,Be.sunLightShadows.value=Q.state.sunShadow,Be.directionalLights.value=Q.state.directional,Be.directionalLightShadows.value=Q.state.directionalShadow,Be.spotLights.value=Q.state.spot,Be.spotLightShadows.value=Q.state.spotShadow,Be.rectAreaLights.value=Q.state.rectArea,Be.ltc_1.value=Q.state.rectAreaLTC1,Be.ltc_2.value=Q.state.rectAreaLTC2,Be.pointLights.value=Q.state.point,Be.pointLightShadows.value=Q.state.pointShadow,Be.hemisphereLights.value=Q.state.hemi,Be.sunShadowMatrix.value=Q.state.sunShadowMatrix,Be.sunShadowCascade.value=Q.state.sunShadowCascade,Be.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Be.spotLightMatrix.value=Q.state.spotLightMatrix,Be.spotLightMap.value=Q.state.spotLightMap,Be.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=Cm(w.state.lightProbeGridArray),Z.currentProgram=lt,Z.uniformsList=null,lt}function Wy(b,k,te,Z,Q){const be=Le.get(b),ke=be.currentProgram.id+","+Z+","+Q;let Ae=be.programVariants.get(ke);return Ae===void 0?(Ae=Do(b,k,te),be.programVariants.set(ke,Ae)):(be.currentProgram=Ae,be.uniformsList=null,be.outputColorSpace=Z,be.toneMapping=Q),Ae}function Pm(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=Fu.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Lm(b,k){const te=Le.get(b);te.outputColorSpace=k.outputColorSpace,te.batching=k.batching,te.batchingColor=k.batchingColor,te.instancing=k.instancing,te.instancingColor=k.instancingColor,te.instancingMorph=k.instancingMorph,te.skinning=k.skinning,te.morphTargets=k.morphTargets,te.morphNormals=k.morphNormals,te.morphColors=k.morphColors,te.morphTargetsCount=k.morphTargetsCount,te.numClippingPlanes=k.numClippingPlanes,te.numIntersection=k.numClipIntersection,te.vertexAlphas=k.vertexAlphas,te.vertexTangents=k.vertexTangents,te.toneMapping=k.toneMapping}function Xy(b,k,te,Z,Q){k.isScene!==!0&&(k=Ze),Xe.resetTextureUnits();const be=k.fog,ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,Ae=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ct.workingColorSpace,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,He=P.get(Z.envMap||ke,Ne),je=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,lt=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!te.morphAttributes.position,ut=!!te.morphAttributes.normal,Vt=!!te.morphAttributes.color;let bt=cr;Z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(bt=A.toneMapping);const wt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,dn=wt!==void 0?wt.length:0,ze=Le.get(Z),bn=w.state.lights;if(fe===!0&&(he===!0||b!==$)){const It=b===$&&Z.id===z;ie.setState(Z,b,It)}let xt=!1,jr=!1;Z.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==bn.state.version||Q.isBatchedMesh&&ze.batching===!1||!Q.isBatchedMesh&&ze.batching===!0||Q.isBatchedMesh&&ze.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&ze.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&ze.instancing===!1||!Q.isInstancedMesh&&ze.instancing===!0||Q.isSkinnedMesh&&ze.skinning===!1||!Q.isSkinnedMesh&&ze.skinning===!0||Q.isInstancedMesh&&ze.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ze.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ze.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ze.instancingMorph===!1&&Q.morphTexture!==null||ze.envMap!==He||Z.fog===!0&&ze.fog!==be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ie.numPlanes||ze.numIntersection!==ie.numIntersection)||ze.vertexAlphas!==je||ze.vertexTangents!==lt||ze.morphTargets!==Be||ze.morphNormals!==ut||ze.morphColors!==Vt||ze.morphTargetsCount!==dn||ze.numLightProbeGrids!==Cm(w.state.lightProbeGridArray)?xt=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==bt)&&(jr=!0):(xt=!0,ze.__version=Z.version);let pn=ze.currentProgram;(xt===!0||jr===!0)&&(pn=jr===!0?Wy(Z,k,Q,Ae,bt):Do(Z,k,Q),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,pn,ze));let gl=!1,yr=!1,es=!1;const mt=pn.getUniforms(),sn=ze.uniforms;if(Te.useProgram(pn.program)&&(gl=!0,yr=!0,es=!0),Z.id!==z&&(z=Z.id,yr=!0),gl||$!==b){Te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",b.projectionMatrix),mt.setValue(O,"viewMatrix",b.matrixWorldInverse);const Qt=mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(O,qe.setFromMatrixPosition(b.matrixWorld)),pt.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&mt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,yr=!0,es=!0)}if(ze.needsLights&&(bn.state.sunShadowMap.length>0&&mt.setValue(O,"sunShadowMap",bn.state.sunShadowMap,Xe),bn.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",bn.state.directionalShadowMap,Xe),bn.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",bn.state.spotShadowMap,Xe),bn.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",bn.state.pointShadowMap,Xe)),Q.isSkinnedMesh){mt.setOptional(O,Q,"bindMatrix"),mt.setOptional(O,Q,"bindMatrixInverse");const It=Q.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(O,"boneTexture",It.boneTexture,Xe))}Q.isBatchedMesh&&(mt.setOptional(O,Q,"batchingTexture"),mt.setValue(O,"batchingTexture",Q._matricesTexture,Xe),mt.setOptional(O,Q,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",Q._indirectTexture,Xe),mt.setOptional(O,Q,"batchingColorTexture"),Q._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",Q._colorsTexture,Xe));const yi=te.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&V.update(Q,te,pn),(yr||ze.receiveShadow!==Q.receiveShadow)&&(ze.receiveShadow=Q.receiveShadow,mt.setValue(O,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(sn.envMapIntensity.value=k.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=pR()),yr){if(mt.setValue(O,"toneMappingExposure",A.toneMappingExposure),ze.needsLights&&Yy(sn,es),be&&Z.fog===!0&&de.refreshFogUniforms(sn,be),de.refreshMaterialUniforms(sn,Z,we,pe,w.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){const It=x;let Qt=0;for(const Ji of w.state.lightProbeGridArray)Ji.texture!==null&&(It.textures[Qt]=Ji.texture,It.min[Qt]=Ji.boundingBox.min,It.max[Qt]=Ji.boundingBox.max,It.resolution[Qt]=Ji.resolution,Qt++);for(const Ji in It)It[Ji].length=Qt;sn.probesSH.value=It.textures,sn.probesMin.value=It.min,sn.probesMax.value=It.max,sn.probesResolution.value=It.resolution}Fu.upload(O,Pm(ze),sn,Xe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fu.upload(O,Pm(ze),sn,Xe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&mt.setValue(O,"center",Q.center),mt.setValue(O,"modelViewMatrix",Q.modelViewMatrix),mt.setValue(O,"normalMatrix",Q.normalMatrix),mt.setValue(O,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){const It=Z.uniformsGroups;for(let Qt=0,Ji=It.length;Qt<Ji;Qt++){const Im=It[Qt];q.update(Im,pn),q.bind(Im,pn)}}return pn}function Yy(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function qy(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,k,te){const Z=Le.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Le.get(b.texture).__webglTexture=k,Le.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){const te=Le.get(b);te.__webglFramebuffer=k,te.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,te=0){X=b,W=k,H=te;let Z=null,Q=!1,be=!1;if(b){const Ae=Le.get(b);if(Ae.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(O.FRAMEBUFFER,Ae.__webglFramebuffer),J.copy(b.viewport),ve.copy(b.scissor),Ie=b.scissorTest,Te.viewport(J),Te.scissor(ve),Te.setScissorTest(Ie),z=-1;return}else if(Ae.__webglFramebuffer===void 0)Xe.setupRenderTarget(b);else if(Ae.__hasExternalTextures)Xe.rebindTextures(b,Le.get(b.texture).__webglTexture,Le.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const je=b.depthTexture;if(Ae.__boundDepthTexture!==je){if(je!==null&&Le.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(b)}}const Ne=b.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(be=!0);const He=Le.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[k])?Z=He[k][te]:Z=He[k],Q=!0):b.samples>0&&Xe.useMultisampledRTT(b)===!1?Z=Le.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?Z=He[te]:Z=He,J.copy(b.viewport),ve.copy(b.scissor),Ie=b.scissorTest}else J.copy(Ge).multiplyScalar(we).floor(),ve.copy(Ke).multiplyScalar(we).floor(),Ie=Ve;if(te!==0&&(Z=B),Te.bindFramebuffer(O.FRAMEBUFFER,Z)&&Te.drawBuffers(b,Z),Te.viewport(J),Te.scissor(ve),Te.setScissorTest(Ie),Q){const Ae=Le.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ae.__webglTexture,te)}else if(be){const Ae=k;for(let Ne=0;Ne<b.textures.length;Ne++){const He=Le.get(b.textures[Ne]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ne,He.__webglTexture,te,Ae)}}else if(b!==null&&te!==0){const Ae=Le.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ae.__webglTexture,te)}z=-1};function Nm(b){const k=Le.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=pt.textureFormatReadable(b.format),k.__typeReadable=pt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,te,Z,Q,be,ke,Ae=0){if(!(b&&b.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Te.bindFramebuffer(O.FRAMEBUFFER,Ne);try{const He=b.textures[Ae],je=He.format,lt=He.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae);const Be=Nm(He);if(Be.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-Z&&te>=0&&te<=b.height-Q&&O.readPixels(k,te,Z,Q,ue.convert(je),ue.convert(lt),be)}finally{const He=X!==null?Le.get(X).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,k,te,Z,Q,be,ke,Ae=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(k>=0&&k<=b.width-Z&&te>=0&&te<=b.height-Q){Te.bindFramebuffer(O.FRAMEBUFFER,Ne);const He=b.textures[Ae],je=He.format,lt=He.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae);const Be=Nm(He);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),O.readPixels(k,te,Z,Q,ue.convert(je),ue.convert(lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Vt=X!==null?Le.get(X).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,Vt);const bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await iE(O,bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ut),O.deleteSync(bt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,te=0){const Z=Math.pow(2,-te),Q=Math.floor(b.image.width*Z),be=Math.floor(b.image.height*Z),ke=k!==null?k.x:0,Ae=k!==null?k.y:0;Xe.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,ke,Ae,Q,be),Te.unbindTexture()},this.copyTextureToTexture=function(b,k,te=null,Z=null,Q=0,be=0){let ke,Ae,Ne,He,je,lt,Be,ut,Vt;const bt=b.isCompressedTexture?b.mipmaps[be]:b.image;if(te!==null)ke=te.max.x-te.min.x,Ae=te.max.y-te.min.y,Ne=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,je=te.min.y,lt=te.isBox3?te.min.z:0;else{const mt=Math.pow(2,-Q);ke=Math.floor(bt.width*mt),Ae=Math.floor(bt.height*mt),b.isDataArrayTexture?Ne=bt.depth:b.isData3DTexture?Ne=Math.floor(bt.depth*mt):Ne=1,He=0,je=0,lt=0}Z!==null?(Be=Z.x,ut=Z.y,Vt=Z.z):(Be=0,ut=0,Vt=0);const wt=ue.convert(k.format),dn=ue.convert(k.type);let ze;k.isData3DTexture?(Xe.setTexture3D(k,0),ze=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xe.setTexture2DArray(k,0),ze=O.TEXTURE_2D_ARRAY):(Xe.setTexture2D(k,0),ze=O.TEXTURE_2D),Te.activeTexture(O.TEXTURE0),Te.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),Te.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Te.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const bn=Te.getParameter(O.UNPACK_ROW_LENGTH),xt=Te.getParameter(O.UNPACK_IMAGE_HEIGHT),jr=Te.getParameter(O.UNPACK_SKIP_PIXELS),pn=Te.getParameter(O.UNPACK_SKIP_ROWS),gl=Te.getParameter(O.UNPACK_SKIP_IMAGES);Te.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),Te.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),Te.pixelStorei(O.UNPACK_SKIP_PIXELS,He),Te.pixelStorei(O.UNPACK_SKIP_ROWS,je),Te.pixelStorei(O.UNPACK_SKIP_IMAGES,lt);const yr=b.isDataArrayTexture||b.isData3DTexture,es=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){const mt=Le.get(b),sn=Le.get(k),yi=Le.get(mt.__renderTarget),It=Le.get(sn.__renderTarget);Te.bindFramebuffer(O.READ_FRAMEBUFFER,yi.__webglFramebuffer),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Qt=0;Qt<Ne;Qt++)yr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(b).__webglTexture,Q,lt+Qt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(k).__webglTexture,be,Vt+Qt)),O.blitFramebuffer(He,je,He+ke,je+Ae,Be,ut,Be+ke,ut+Ae,O.DEPTH_BUFFER_BIT,O.NEAREST);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||Le.has(b)){const mt=Le.get(b),sn=Le.get(k);Te.bindFramebuffer(O.READ_FRAMEBUFFER,N),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let yi=0;yi<Ne;yi++)yr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.__webglTexture,Q,lt+yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,Q),es?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,be,Vt+yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,be),Q!==0?O.blitFramebuffer(He,je,He+ke,je+Ae,Be,ut,Be+ke,ut+Ae,O.COLOR_BUFFER_BIT,O.NEAREST):es?O.copyTexSubImage3D(ze,be,Be,ut,Vt+yi,He,je,ke,Ae):O.copyTexSubImage2D(ze,be,Be,ut,He,je,ke,Ae);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else es?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(ze,be,Be,ut,Vt,ke,Ae,Ne,wt,dn,bt.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,be,Be,ut,Vt,ke,Ae,Ne,wt,bt.data):O.texSubImage3D(ze,be,Be,ut,Vt,ke,Ae,Ne,wt,dn,bt):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,Be,ut,ke,Ae,wt,dn,bt.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,Be,ut,bt.width,bt.height,wt,bt.data):O.texSubImage2D(O.TEXTURE_2D,be,Be,ut,ke,Ae,wt,dn,bt);Te.pixelStorei(O.UNPACK_ROW_LENGTH,bn),Te.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),Te.pixelStorei(O.UNPACK_SKIP_PIXELS,jr),Te.pixelStorei(O.UNPACK_SKIP_ROWS,pn),Te.pixelStorei(O.UNPACK_SKIP_IMAGES,gl),be===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(ze),Te.unbindTexture()},this.initRenderTarget=function(b){Le.get(b).__webglFramebuffer===void 0&&Xe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xe.setTextureCube(b,0):b.isData3DTexture?Xe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xe.setTexture2DArray(b,0):Xe.setTexture2D(b,0),Te.unbindTexture()},this.resetState=function(){W=0,H=0,X=null,Te.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Ou={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class No{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gR=new _m(-1,1,1,-1,0,1);class vR extends hn{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}}const _R=new vR;class ym{constructor(e){this._mesh=new Tn(_R,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class xR extends No{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ni?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nl.clone(e.uniforms),this.material=new ni({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ym(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jg extends No{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class yR extends No{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class SR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xR(Ou),this.copyPass.material.blending=ms,this.timer=new yw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Jg!==void 0&&(o instanceof Jg?i=!0:o instanceof yR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const lu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class MR extends No{constructor(){super(),this.isOutputPass=!0,this.uniforms=nl.clone(lu.uniforms),this.material=new wy({name:lu.name,uniforms:this.uniforms,vertexShader:lu.vertexShader,fragmentShader:lu.fragmentShader}),this._fsQuad=new ym(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===em?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ER extends No{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const wR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ao extends No{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(s,o,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Fn(s,o,{type:Un,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const c=new Fn(s,o,{type:Un,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+f,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),o=Math.round(o/2)}const a=wR;this.highPassUniforms=nl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ni({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ce(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nl.clone(Ou.uniforms),this.blendMaterial=new ni({uniforms:this.copyUniforms,vertexShader:Ou.vertexShader,fragmentShader:Ou.fragmentShader,premultipliedAlpha:!0,blending:cc,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new fl,this._fsQuad=new ym(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ao.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ao.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new ni({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ni({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ao.BlurDirectionX=new ce(1,0);Ao.BlurDirectionY=new ce(0,1);function pl(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new hn;l.morphTargetsRelative=a;let u=0;for(let f=0;f<n.length;++f){const h=n[f];let c=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,f),u+=g}}if(t){let f=0;const h=[];for(let c=0;c<n.length;++c){const p=n[c].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+f);f+=n[c].attributes.position.count}l.setIndex(h)}for(const f in s){const h=Qg(s[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let c=0;c<h;++c){const p=[];for(let S=0;S<o[f].length;++S)p.push(o[f][S][c]);const g=Qg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function Qg(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const f=n[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new pi(o,t,i);let l=0;for(let u=0;u<n.length;++u){const f=n[u];if(f.isInterleavedBufferAttribute){const h=l/t;for(let c=0,p=f.count;c<p;c++)for(let g=0;g<t;g++){const S=f.getComponent(c,g);a.setComponent(c+h,g,S)}}else o.set(f.array,l);l+=f.count*t}return r!==void 0&&(a.gpuType=r),a}function tt(n){const e=new xc({color:n.color,roughness:n.rough??.8,metalness:n.metal??0,emissive:n.glow??0,emissiveIntensity:n.glowBy??1,side:n.double?Ri:gr});return n.map&&(e.map=n.map),n.bump&&(e.bumpMap=n.bump,e.bumpScale=n.bumpScale??1),e}function Ye(n,e,t,i=0,r=0,s=0,o=0,a=0,l=0){const u=new Tn(e,t);return u.position.set(i,r,s),u.rotation.set(o,a,l),u.castShadow=!0,u.receiveShadow=!0,n.add(u),u}function Nn(n,e=0,t=0,i=0){const r=new Wn;return r.position.set(e,t,i),n.add(r),r}const uu=new U,TR=new U(0,1,0);function zy(n,e,t){uu.subVectors(t,e);const i=Math.max(.001,uu.length());n.position.copy(e).addScaledVector(uu,.5),n.scale.set(1,i,1),n.quaternion.setFromUnitVectors(TR,uu.divideScalar(i))}function AR(n){const e=new fm,t=(s,o,a,l,u,f,h,c=gr)=>{const p=new fl({side:c});p.color.setRGB(u,f,h);const g=new Tn(new vt(l,20,12),p);g.position.set(s,o,a),e.add(g)};t(0,0,0,40,.3,.2,.34,Dn),t(0,22,0,9,5,3.6,2),t(-22,6,-6,5,1.2,5,1.6),t(22,6,-6,5,6,1.4,1),t(6,9,24,5,3,2.6,2.2);const i=new il(n),r=i.fromScene(e,.04).texture;return i.dispose(),r}const Gi=30,jg=4.2,Sm=6.1,Wi=6.9,Mm=.62,bo=1.05,bR=50,RR=100,CR=5,PR=3.2,ev=75,tv=50,LR=10,NR=1e3,Hy=6,Ra=11,us=16,ml=21,Gy=26,jo=[{at:0,caption:"STAY ON!",goal:"Stay on the rug",noise:"start"},{at:Hy,caption:"SOMEONE ELSE JOINS!",goal:"Stay on. Two of them",noise:"join"},{at:Ra,caption:"THE RUG GREW!",goal:"Stay on. It grew",noise:"grow"},{at:us,caption:"EVERYONE JOINS!",goal:"Stay on. All of them",noise:"crowd"},{at:ml,caption:"DOORMAT STAMPEDE!",goal:"Stay on. Stampede",noise:"stampede"},{at:Gy,caption:"ALSO A CANDLE!",goal:"Stay on. Nearly",noise:"join"}],Ca=[{at:0,title:"Carpet Burn"},{at:200,title:"Tassel Hassle"},{at:600,title:"Doormat Deputy"},{at:1300,title:"Shag Wrangler"},{at:2500,title:"Persian Cowpoke"},{at:4200,title:"Sheriff of Shagpile"},{at:6500,title:"Rug Whisperer"}];function Jf(n){let e=0;for(let t=0;t<Ca.length;t+=1)n>=Ca[t].at&&(e=t);return e}const et=(n,e,t)=>n+(e-n)*t,yn=(n,e,t)=>Math.min(t,Math.max(e,n)),Sn=n=>{const e=yn(n,0,1);return e*e*(3-2*e)},yt=(n,e)=>1-Math.exp(-n*e),ku=n=>.55*Sn((n-Ra)/.7)+.45*Sn((n-ml)/1.2),Qd=n=>Sn((n-ml)/1.5),nv=.5,Vy=14,iv=11,Bu=10,Qf=2.65,IR=3.85;function DR(n){if(n.falling<0)return 0;const e=n.falling/bo;if(e<1)return Math.PI/2*Math.pow(e,2.4);const t=n.falling-bo;return Math.PI/2-Math.max(0,.1*Math.sin(t*12)*Math.exp(-t*6))}class UR{constructor(){this.moons=[],this.candles=[],this.lastX=0,this.lastAt=0,this.run=0,this.untilFall=5,this.fallSide=1,this.row=[],this.untilNext=0;for(let e=0;e<Vy;e+=1)this.moons.push({x:0,y:Qf,at:0,gold:!1,size:1,hung:!1});for(let e=0;e<iv*2;e+=1)this.candles.push({side:e%2?1:-1,at:0,colour:"green",height:Wi,falling:-1,hit:!1,passed:!1});this.reset(0)}reset(e){this.lastX=0,this.lastAt=e+9,this.run=2,this.untilFall=4.5,this.row.length=0,this.fallSide=Math.random()<.5?-1:1;for(const t of this.moons)this.hang(t,(this.lastAt-e)/10.5);this.candles.forEach((t,i)=>this.stand(t,e-12+Math.floor(i/2)*Bu+(i%2?Bu/2:0),i))}stand(e,t,i){e.at=t,e.colour=(Math.floor(i/2)+i)%2?"red":"green",e.height=Wi*(.86+.2*Math.abs(Math.sin(i*5.3))),e.falling=-1,e.hit=!1,e.passed=!1}hang(e,t){const i=yn(t/Gi,0,1),r=t>ml;if(this.run>0)this.run-=1,this.lastAt+=r?5.6:et(6.5,7.5,i);else{this.run=(r?2:1)+Math.floor(Math.random()*2),this.lastAt+=r?9:et(11,13,i);const s=et(1.6,r?2.4:3.2,Math.random())*(Math.random()<.5?-1:1);this.lastX=Math.abs(this.lastX+s)>3.6?this.lastX-s:this.lastX+s,this.lastX=yn(this.lastX,-3.6,3.6)}e.at=this.lastAt,e.x=this.lastX,e.gold=this.run===0&&i>.08&&Math.random()<.5,e.size=et(1,1.75,i*i),e.y=e.gold?IR:Qf,e.hung=!0}furnish(e){const{distance:t,time:i}=e;for(const r of this.moons)r.at<t-7&&this.hang(r,i+(this.lastAt-t)/Math.max(9,e.speed));this.candles.forEach((r,s)=>{r.at<t-14&&this.stand(r,r.at+iv*Bu,s)})}topple(e,t){for(const o of this.candles)o.falling>=0&&(o.falling+=e);if(this.untilNext-=e,this.row.length>0&&this.untilNext<=0){const o=this.row.shift();o&&this.tip(o),this.untilNext=.3}if(this.untilFall-=e,this.untilFall>0||t.time>Gi-2)return 0;const i=t.distance+t.speed*et(2.6,2.05,t.level),r=this.candles.filter(o=>o.side===this.fallSide&&o.falling<0&&o.at>=i).sort((o,a)=>o.at-a.at);if(r.length===0)return 0;const s=t.time>us&&t.time<Gi-4&&Math.random()<.55?3:1;return this.tip(r[0]),this.row=r.slice(1,s),this.untilNext=.3,this.fallSide=Math.random()<.65?this.fallSide===1?-1:1:this.fallSide,this.untilFall=et(4.6,2.1,t.level)+(s>1?1.5:0),Math.min(s,r.length)}tip(e){e.falling=0,e.height=Wi}blocks(e,t){if(e.falling<0)return!1;const i=Sm-e.height;return t*e.side>i-.95}struck(e){for(const t of this.candles){const i=t.at-e.distance;if(!(t.falling<bo*.8||t.hit||i>1.5+Mm*.5||i<-.6)&&e.hop<.42&&this.blocks(t,e.x))return t.hit=!0,t}return null}danger(e){let t=1/0;for(const i of this.candles){const r=(i.at-1.8-e.distance)/Math.max(1,e.speed);r>0&&r<t&&this.blocks(i,e.x)&&(t=r)}return t}grab(e){const t=e.x+e.leanX*1.3,i=Qf-.05+e.hop-e.lean*.3;for(const r of this.moons)if(!(!r.hung||Math.abs(r.at-e.distance)>.8)&&!(Math.abs(r.x-t)>.6+.45*r.size||Math.abs(r.y-i)>.85))return r.hung=!1,r;return null}}const rv={green:new Oe(.42,1,.4),red:new Oe(1,.3,.2)};function FR(){const n=Mm,e=[new rn(n,n*1.06,Wi,20).translate(0,Wi/2,0)];e.push(new Ii(n*.86,.15,8,20).rotateX(Math.PI/2).translate(0,Wi,0));for(let s=0;s<9;s+=1){const o=s*.7+Math.sin(s*9.1)*.2,a=.5+1.7*Math.abs(Math.sin(s*3.7));e.push(new ln(.13,a,4,8).translate(Math.cos(o)*n,Wi-a/2-.05,Math.sin(o)*n))}const t=pl(e),i=t.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1){const o=.5+.9*Math.pow(Math.max(0,i.getY(s)/Wi),3);r[s*3]=o,r[s*3+1]=o,r[s*3+2]=o}return t.setAttribute("color",new pi(r,3)),t}class OR{constructor(e,t,i,r){this.sticks=[],this.lights=[],this.clock=0,this.spot=new U,this.green=tt({color:2076235,rough:.35,bump:i,bumpScale:.8,glow:809504,glowBy:.8}),this.red=tt({color:14689850,rough:.35,bump:i,bumpScale:.8,glow:7998742,glowBy:.8}),this.green.vertexColors=!0,this.red.vertexColors=!0;const s=tt({color:16761165,rough:.3,metal:.85,bump:i,bumpScale:.4}),o=tt({color:2101264,bump:i}),a=new fl;a.color.setRGB(4.2,2.3,.6);const l=FR(),u=pl([new rn(1.15,.85,.22,24).translate(0,.11,0),new Ii(1.12,.08,8,24).rotateX(Math.PI/2).translate(0,.22,0)]),f=new vm([0,.16,.25,.27,.2,.1,0].map((h,c)=>new ce(h,c*.19)),14);for(let h=0;h<t;h+=1){const c=new Wn;e.add(c),Ye(c,u,s);const p=Nn(c,0,.1,0),g=Ye(p,l,this.green),S=Nn(p,0,Wi,0);Ye(S,new rn(.05,.06,.4,6),o,0,.12,0);const _=Ye(S,f,a,0,.2,0);_.castShadow=!1,_.receiveShadow=!1;const d=new cl({map:r,blending:cc,depthWrite:!1,transparent:!0,opacity:.34}),m=new zc(d);m.position.y=.7,m.scale.setScalar(4.2),S.add(m),this.sticks.push({base:c,lean:p,wax:g,tip:S,flame:_,halo:m,haloLook:d,seed:h*2.3})}for(let h=0;h<4;h+=1){const c=new Ry(16777215,0,26,1.7);e.add(c),this.lights.push(c)}}draw(e,t,i,r,s,o){this.clock+=i;for(const a of this.lights)a.intensity=0;e.forEach((a,l)=>{const u=this.sticks[l],f=t-a.at;u.base.position.set(a.side*Sm,f>.8?-s*9:0,f),u.base.visible=f>-84,u.wax.material=a.colour==="green"?this.green:this.red;const h=a.height/Wi;u.wax.scale.y=h,u.tip.position.y=a.height;const c=DR(a),p=a.falling>=0&&a.falling<bo*.5?Math.sin(this.clock*40)*.012:0;u.lean.rotation.z=a.side*c+p,u.lean.position.y=.1+Math.sin(c)*(Mm-.05);const g=r?1:1+Math.sin(this.clock*13+u.seed)*.07+Math.sin(this.clock*23+u.seed*3)*.05;if(u.flame.rotation.z=-a.side*c,u.flame.scale.set(2-g+o*.5,g*1.25+o*.7,2-g+o*.5),u.halo.scale.setScalar(4.2+o*2.4),u.haloLook.color.copy(rv[a.colour]).lerp(kR,.45),f<-30||f>7)return;const S=this.lights[(a.side>0?2:0)+Math.floor(l/2)%2],_=Sn((f+2*Bu-5)/5)*Sn((5-f)/5);_<=0||(u.base.updateMatrixWorld(),u.tip.getWorldPosition(this.spot),S.position.set(this.spot.x*.82,Math.max(1.4,this.spot.y+.4),f),S.color.copy(rv[a.colour]),S.intensity=46*_*g*(1+o*.45))})}}const kR=new Oe(1,.72,.35),jd=[{at:Hy,robe:10185727,hair:5909268,skin:13206613,wide:.86,tall:1.2,tag:0},{at:us,robe:3130546,hair:15909194,skin:16762010,wide:1.2,tall:.84},{at:us+.14,robe:16752957,hair:2889254,skin:9262388,wide:.75,tall:.62},{at:us+.28,robe:16117990,hair:14172975,skin:16766904,wide:.82,tall:1.42,tag:1},{at:us+.42,robe:16768858,hair:15262450,skin:14721136,wide:1.32,tall:1},{at:us+.56,robe:8836170,hair:3811946,skin:13206613,wide:.72,tall:.72},{at:Gy,robe:2076235,hair:2076235,skin:2076235,wide:.95,tall:1.1,wax:!0,tag:2}],BR=1.05,zR=n=>n===jd.length-1?0:(n%2?1:-1)*(1.15+Math.floor(n/2)*.6),sv=.5,ov=2.6;function Yt(n,e,t,i,r,s=0,o=0,a=1,l=1,u=1){const f=n.index?n.toNonIndexed():n;f.applyMatrix4(new ft().compose(new U(t,i,r),new Ui().setFromEuler(new On(s,0,o)),new U(a,l,u)));const h=f.attributes.position.count,c=new Float32Array(h*3);for(let p=0;p<h;p+=1)e.toArray(c,p*3);return f.setAttribute("color",new pi(c,3)),f}function HR(n){const e=new Oe(n.robe),t=new Oe(n.skin),i=new Oe(n.hair),r=new Oe(16777215),s=new Oe(2889254),o=[],a=(l,u)=>{for(const f of[-1,1])o.push(Yt(new vt(.16,10,8),r,f*.18,l+.12,u)),o.push(Yt(new vt(.065,6,6),s,f*.17,l+.1,u+.13)),o.push(Yt(new ln(.05,.22,3,6),s,f*.19,l+.33,u+.05,0,Math.PI/2-f*.5));o.push(Yt(new vt(.17,10,8),s,0,l-.25,u,0,0,1.15,.85,.6))};if(n.wax){o.push(Yt(new rn(.5,.54,2,18),e,0,.86,0)),o.push(Yt(new Ii(.42,.12,6,18),e,0,1.86,0,Math.PI/2));for(let l=0;l<6;l+=1)o.push(Yt(new ln(.1,.3+l%3*.2,3,6),e,Math.cos(l*1.05)*.5,1.6-l%3*.1,Math.sin(l*1.05)*.5));o.push(Yt(new vt(.24,10,8),new Oe(5,2.6,.6),0,2.3,0,0,0,1,1.7,1)),a(1.2,.46)}else o.push(Yt(new vt(.62,16,12),e,0,.42,0,0,0,1,1.05,.9)),o.push(Yt(new rn(.48,.74,.55,16),e,0,.02,0)),o.push(Yt(new Ii(.6,.06,6,18),r,0,.3,0,Math.PI/2)),o.push(Yt(new vt(.46,16,12),t,0,1.36,.04)),o.push(Yt(new vt(.49,14,8,0,Math.PI*2,0,1.3),i,0,1.4,-.03)),o.push(Yt(new vt(.2,10,8),i,0,1.94,0)),o.push(Yt(new vt(.11,8,6),new Oe(16734780),0,1.32,.5)),a(1.42,.38);for(const l of[-1,1])o.push(Yt(new ln(.15,.5,4,8),e,l*.38,.78,.42,1.35,l*.35)),o.push(Yt(new vt(.17,8,8),t,l*.18,.72,.8));return pl(o)}class GR{constructor(e,t,i){this.group=new Wn,this.landed=[],this.pulling=0,this.helpers=[],this.clock=0,this.flop=0,this.at=new ft,this.place=new U,this.turn=new Ui,this.angle=new On,this.size=new U,this.base=new ft;const r=tt({color:16777215,rough:.9,bump:e,bumpScale:.8});r.vertexColors=!0;const s=tt({color:16758062,rough:.8,bump:e,bumpScale:2}),o=new rn(.07,.07,1,8);for(const u of jd){const f=Ye(this.group,HR(u),r);let h=null;u.tag!==void 0&&(h=new zc(new cl({map:i[u.tag],transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1})),h.scale.set(3.6,.9,1),this.group.add(h)),this.helpers.push({look:u,body:f,tag:h,x:0,wait:0,down:!1,hold:new U,rope:Ye(this.group,o,s)})}const a=pl([Yt(new ln(.13,.36,3,8),new Oe(14721136),0,-.26,0),Yt(new vt(.24,10,8),new Oe(8052946),0,-.56,.1,0,0,.9,.6,1.35)]),l=tt({color:16777215,rough:.9,bump:t});l.vertexColors=!0,this.legs=new hl(a,l,jd.length*2),this.legs.castShadow=!0,this.legs.frustumCulled=!1,Nn(this.group).add(this.legs),this.home()}home(){this.pulling=0,this.flop=0,this.landed.length=0,this.group.position.set(0,0,0);for(const e of this.helpers)e.down=!1,e.x=0}act(e,t,i,r,s){this.group.position.set(0,0,0),this.clock+=i*(.5+e.speed*.13),this.flop+=((t==="flop"?1:0)-this.flop)*yt(5,i);let o=r.group.position.x,l=r.hands;this.pulling=0,this.helpers.forEach((u,f)=>{const{look:h,body:c,tag:p,rope:g}=u,S=e.time-h.at,_=S>0;c.visible=_,g.visible=_,p&&(p.visible=_&&S<ov);const d=f%2?1:-1,m=zR(f);if(!_){this.at.makeScale(0,0,0),this.legs.setMatrixAt(f*2,this.at),this.legs.setMatrixAt(f*2+1,this.at),u.x=o;return}u.x+=(o-u.x)*yt(8,i);const y=Math.min(1,S/sv),x=r.group.position.z-BR*(f+1),E=t==="gloat"?Math.abs(Math.sin(this.clock*9+f))*.6:0,w=this.clock*7+f*1.3,v=this.flop>.4?0:1,M=10*(1-y*y)+(y<1?0:Math.abs(Math.sin(w))*.18*v+s(x)+E);y>=1&&(this.pulling+=1,u.down||(u.down=!0,this.landed.push(new U(u.x+m,.2,x))));const R=1+(y<1?.25:.35*Math.exp(-(S-sv)*9)*-1),A=e.windup;this.place.set(u.x+m,.72*h.tall+M,x+A*.4-e.jerk*.7),this.angle.set(-.16+A*.22-e.jerk*.5-this.flop*1.3,-d*.12,-A*e.side*.4+Math.sin(w)*.07*v+d*this.flop*.5),this.size.set(h.wide,h.tall*R,h.wide),c.position.copy(this.place),c.rotation.copy(this.angle),c.scale.copy(this.size),p&&(p.position.set(u.x+m,M+h.tall*2.4+1.5,x),p.material.opacity=Math.min(1,(ov-S)*4)),this.base.compose(this.place,this.turn.setFromEuler(this.angle),this.size);for(const C of[0,1])this.angle.set(Math.sin(w+C*Math.PI)*1.05*v-this.flop*.4,0,0),this.at.compose(this.place.set((C?1:-1)*.26,0,0),this.turn.setFromEuler(this.angle),this.size.set(1,1,1)).premultiply(this.base),this.legs.setMatrixAt(f*2+C,this.at);u.hold.set(0,.72,.85).applyMatrix4(this.base),u.hold.y+=(.08-u.hold.y)*this.flop,zy(g,l,u.hold),l=u.hold,o=u.x}),this.legs.instanceMatrix.needsUpdate=!0}}const on=16,av=6,ea=9.6,qt=13,jf=4.4,eh=124;function VR(n,e){const t=e.floor;t.repeat.set(ea*2/jf,eh/jf);const i=new Tn(new xr(ea*2,eh),tt({color:16777215,map:t,rough:.34,bump:t,bumpScale:.4}));i.rotation.x=-Math.PI/2,i.position.z=-eh/2+22,i.receiveShadow=!0,n.add(i);const r=e.paper;r.repeat.set(6,4);const s=tt({color:16777215,map:r,rough:.9,bump:e.plaster}),o=tt({color:15125414,rough:.6,bump:e.plaster}),a=tt({color:16761165,rough:.3,metal:.85,bump:e.plaster,bumpScale:.4}),l=tt({color:9314122,rough:.9,bump:e.threads,bumpScale:1.4}),u=tt({color:2109546,rough:.25,glow:3100624,glowBy:.5,bump:e.plaster,bumpScale:.3}),f=tt({color:4858704,rough:.95,bump:e.plaster}),h=tt({color:16773312,glow:16766602,glowBy:1.7,rough:.4,bump:e.plaster,bumpScale:.1}),c=(x,E,w,v)=>{const M=x.index?x.toNonIndexed():x;return M.translate(E,w,v),M},p=(x,E,w,v,M,R)=>c(new As(x,E,w),v,M,R),g=(x,E,w,v,M,R,A=16)=>c(new rn(x,E,w,A),v,M,R),S=(x,E,w,v,M,R)=>{const A=new gm;A.moveTo(-x/2,0),A.lineTo(x/2,0),A.lineTo(x/2,E-x/2),A.absarc(0,E-x/2,x/2,0,Math.PI,!1),A.lineTo(-x/2,0);const C=new Hc(A,{depth:w,bevelEnabled:!1,curveSegments:12});return C.translate(0,0,-w/2),C.rotateY(Math.PI/2),c(C,v,M,R)},_=new Map,d=(x,...E)=>{_.set(x,(_.get(x)??[]).concat(E))};for(const x of[-1,1]){const E=x*ea;d(s,p(.3,qt,on,E+x*.15,qt/2,0)),d(o,p(.25,1.9,on,E,.95,0),p(.55,.18,on,E,1.95,0),p(.7,.4,on,E,qt-1.4,0)),d(a,p(.5,.12,on,E,.35,0),p(.8,.14,on,E,qt-1.12,0)),d(o,g(.62,.7,qt-2,E-x*.45,qt/2,-on/2,14),p(1.9,.7,1.9,E-x*.4,.35,-on/2)),d(a,g(.95,.66,.8,E-x*.45,qt-1.7,-on/2,14),g(.8,.86,.3,E-x*.45,.85,-on/2,14)),d(o,S(5.4,8.6,.3,E-x*.1,2.05,0)),d(u,S(4.6,8,.4,E-x*.15,2.2,0)),d(o,p(.5,8,.16,E-x*.2,6,0),p(.5,.16,4.6,E-x*.2,4.6,0),p(.5,.16,4.6,E-x*.2,7.2,0));for(const w of[-1,1])for(let v=0;v<4;v+=1)d(l,g(.2,.3,8.6,E-x*(.45+v%2*.12),6.4,w*(2.1+v*.42),9));d(l,p(.5,.9,7.2,E-x*.5,10.5,0)),d(a,g(.09,.09,7.8,0,0,0,8).rotateX(Math.PI/2).translate(E-x*.55,11,0))}d(f,p(ea*2+1,.3,on,0,qt+.15,0)),d(o,p(ea*2,.5,.7,0,qt-.25,-on/2),p(.6,.35,on,-3.4,qt-.15,0),p(.6,.35,on,3.4,qt-.15,0)),d(a,g(.05,.05,2.6,0,qt-1.3,0,8),g(1.5,1.2,.18,0,qt-2.6,0,20),g(.2,.5,.8,0,qt-2.4,0,12));for(let x=0;x<8;x+=1){const E=x/8*Math.PI*2;d(h,c(new vt(.16,8,6),Math.cos(E)*1.35,qt-2.35,Math.sin(E)*1.35))}const m=[];_.forEach((x,E)=>{const w=pl(x),v=new hl(w,E,av);v.receiveShadow=!0,v.frustumCulled=!1,n.add(v),m.push(v)});const y=new ft;return x=>{t.offset.y=x/jf%1;const E=x%on;for(let w=0;w<av;w+=1){y.makeTranslation(0,0,on-w*on+E);for(const v of m)v.setMatrixAt(w,y)}for(const w of m)w.instanceMatrix.needsUpdate=!0}}const lv=18;class WR{constructor(e,t,i){this.clock=0,this.near=0,this.at=new ft,this.place=new U,this.turn=new Ui,this.angle=new On,this.size=new U;const r=new xr(1.6,2.5,3,14);r.rotateX(-Math.PI/2);const s=r.attributes.position;for(let o=0;o<s.count;o+=1)s.setY(o,.08+1.05*Math.cos(s.getZ(o)*Math.PI/2.5));r.computeVertexNormals(),this.mesh=new hl(r,tt({color:16777215,map:t,bump:i,bumpScale:2,rough:1,double:!0}),lv),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}clear(){this.near=0,this.mesh.visible=!1}draw(e,t){if(t){this.mesh.visible=!0,this.clock+=e,this.near+=(1-this.near)*yt(1.5,e);for(let i=0;i<lv;i+=1){const r=i%2?1:-1,s=Math.floor(i/2),o=this.clock*15+i*1.7,a=Math.max(0,Math.sin(o)),l=Math.sin(o+1),u=-1.5-s*3.8+Math.sin(this.clock*1.6+i*2.1)*1.8;this.place.set(r*(7.3+Math.sin(this.clock*3+i)*.35),a*1.1,u+(1-this.near)*46),this.angle.set(Math.cos(o)*.35,Math.sin(this.clock*4+i)*.16,0),this.size.set(1,.75-l*.45,1.05+l*.2),this.mesh.setMatrixAt(i,this.at.compose(this.place,this.turn.setFromEuler(this.angle),this.size))}this.mesh.instanceMatrix.needsUpdate=!0}}}function XR(){const n=new gm,e=.98;n.absarc(0,0,.62,e,Math.PI*2-e,!1);const t=Math.cos(e)*.62,i=Math.sin(e)*.62;n.quadraticCurveTo(-.24,0,t,i);const r=new Hc(n,{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:20});r.translate(0,0,-.035);const s=r.attributes.position,o=r.attributes.uv;for(let a=0;a<s.count;a+=1)o.setXY(a,s.getX(a)/1.3+.5,s.getY(a)/1.3+.5);return r}function uv(n,e,t){const i=tt({color:16777215,map:n,rough:t?.4:.9,bump:e,bumpScale:.5,glow:16777215,glowBy:.55});return i.emissiveMap=n,i}class YR{constructor(e,t,i,r,s){this.paper=i,this.gilt=r,this.hung=[],this.clock=0;const o=tt({color:16773584,bump:s,glow:9075296,glowBy:.5}),a=new rn(.018,.018,1,5).translate(0,-.5,0);for(let l=0;l<Vy;l+=1){const u=Nn(e,0,qt,0),f=Ye(u,a,o);f.castShadow=!1,this.hung.push({swing:u,thread:f,moon:Ye(u,t,i)})}}draw(e,t,i,r,s){this.clock+=i,e.forEach((o,a)=>{const{swing:l,moon:u,thread:f}=this.hung[a],h=t-o.at;l.visible=h>-80,u.visible=o.hung;const c=(o.gold?1.12:1)*o.size,p=qt-o.y-s-.58*c;f.scale.y=o.hung?p:Math.max(.4,f.scale.y-i*16),l.position.set(o.x,qt+(h>-1.5?r*8:0),h),l.rotation.z=Math.sin(this.clock*1.4+a*1.9)*.014,u.position.y=-(qt-o.y-s),u.rotation.y=Math.sin(this.clock*1.1+a)*.4,u.scale.setScalar(c)})}}const th="Rubik, ui-sans-serif, system-ui, sans-serif",ta="#fff4d6",cv="#ffc53d",fv="#ff5138",cu="#2a1030";class qR{constructor(e){this.kit=e,this.text="",this.colour=ta,this.age=9,this.lasts=1.1,this.big=!1,this.tilt=1,this.clock=0,this.drawn=!1}shout(e,t="cream"){this.big&&this.age<this.lasts-.35||this.set(e,t,!1,1.1)}caption(e,t="cream",i=1.7){this.big&&this.lasts>1&&this.age<.9||this.set(e,t,!0,i)}set(e,t,i,r){this.text=e,this.colour=t==="gold"?cv:t==="hot"?fv:ta,this.big=i,this.lasts=r,this.age=0,this.tilt=-this.tilt}clear(){var t;this.age=9;const e=this.kit.hud.canvas;this.drawn&&((t=e.getContext("2d"))==null||t.clearRect(0,0,e.width,e.height)),this.drawn=!1}draw(e,t){const i=this.kit.hud.canvas,r=i.getContext("2d");if(!r)return;this.age+=e,this.clock+=e,r.clearRect(0,0,i.width,i.height),this.drawn=!0;const s=this.kit.hud.layout(),o=s.shape==="wide"?20:12,a=s.free.left+o,l=s.free.right-o,u=s.free.top+o,f=s.free.bottom-o,h=l-a,c=f-u;if(h<80||c<60)return;const p=Math.min(1.25,h/420,c/330),g=Math.min(150*p,c*.34),S=Math.max(38,62*p);if(r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",this.age<this.lasts&&this.words(r,(a+l)/2,u,h,g,this.big?104*p:68*p),!t)return;const _=u+g+6,d=f-S-10,m=t.y>0&&t.x===0,y=Math.min((m?62:92)*p,(d-_)*.42);if(t.urgency>0&&y>14){const E=(this.kit.reducedMotion?0:Math.sin(this.clock*18)*.5+.5)*y*.16,w=t.urgency>.6;if(r.save(),m)r.translate((a+l)/2,_+y*.75-E);else{const v=Math.min(h/2-y*.9,y*3.1)+E*.6;r.translate((a+l)/2+t.x*v,(_+d)/2)}if(r.save(),r.rotate(t.x<0?Math.PI:t.x>0?0:-Math.PI/2),this.arrow(r,y,w?fv:cv),r.restore(),t.teach){const v=t.device==="keyboard"?t.x<0?"A":t.x>0?"D":"W":"";t.x!==0?r.translate(0,y*1.05):r.translate(y*1.25,0),v?this.keycap(r,v,y*.62,y*.62):this.stick(r,y*.36,t.x,t.y)}r.restore()}if(t.hop){const x=t.device==="keyboard"?"SPACE":t.device==="gamepad"?"A":"YEEHAW!";r.save(),r.translate((a+l)/2,f-S/2),this.keycap(r,x,S*(x.length>1?2.7:1),S*.8),r.restore()}}words(e,t,i,r,s,o){const a=_=>(e.font=`800 100px ${th}`,e.measureText(_).width/100+.24);let l=[this.text],u=Math.min(o,s*.72,r*.94/a(this.text));const f=this.text.split(" ");for(let _=1;_<f.length;_+=1){const d=[f.slice(0,_).join(" "),f.slice(_).join(" ")],m=Math.min(o,s*.43,r*.94/Math.max(a(d[0]),a(d[1])));m>u*1.1&&(u=m,l=d)}const h=this.kit.reducedMotion,c=r*.98/(Math.max(...l.map(a))*u),p=h?1:1+.55*Math.max(0,1-this.age*8),g=h?0:this.tilt*Math.min(.045,s*.1/(r*.5))*(1+.6*Math.sin(this.age*22)*Math.exp(-this.age*5)),S=u*.98;e.save(),e.globalAlpha=yn((this.lasts-this.age)*5,0,1),e.translate(t,i+s/2),e.rotate(g),e.scale(Math.min(p,Math.max(1,c)),Math.min(p,Math.max(1,s/(l.length*S*1.3)))),e.font=`800 ${u}px ${th}`,e.lineWidth=u*.22,e.strokeStyle=cu,e.fillStyle=this.colour,l.forEach((_,d)=>e.strokeText(_,0,(d-(l.length-1)/2)*S)),l.forEach((_,d)=>e.fillText(_,0,(d-(l.length-1)/2)*S)),e.restore()}arrow(e,t,i){e.beginPath(),e.moveTo(t*.68,0),e.lineTo(t*.05,-t*.6),e.lineTo(t*.05,-t*.27),e.lineTo(-t*.62,-t*.27),e.lineTo(-t*.62,t*.27),e.lineTo(t*.05,t*.27),e.lineTo(t*.05,t*.6),e.closePath(),e.lineWidth=t*.17,e.strokeStyle=cu,e.stroke(),e.fillStyle=i,e.fill()}keycap(e,t,i,r){const s=Math.min(12,r*.25);e.fillStyle=cu,e.beginPath(),e.roundRect(-i/2,-r/2+r*.12,i,r,s),e.fill(),e.fillStyle=ta,e.beginPath(),e.roundRect(-i/2,-r/2,i,r*.94,s),e.fill(),e.fillStyle=cu,e.font=`800 ${Math.min(r*.6,i/Math.max(1,t.length)*1.15)}px ${th}`,e.fillText(t,0,r*.01)}stick(e,t,i,r){e.lineWidth=Math.max(3,t*.16),e.strokeStyle=ta,e.fillStyle="rgba(42, 16, 48, .6)",e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=ta,e.beginPath(),e.arc(i*t*.55,-r*t*.55,t*.45,0,Math.PI*2),e.fill()}}const ss=512,na=144;class $R{constructor(e,t){this.kit=t,this.pops=[],this.next=0;for(let i=0;i<5;i+=1){const r=t.canvas2d(ss,na),s=new hy(r);s.colorSpace=zn;const o=new cl({map:s,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),a=new zc(o);a.renderOrder=10,a.visible=!1,e.add(a),this.pops.push({pen:r.getContext("2d"),map:s,look:o,sprite:a,age:9,size:1})}}show(e,t,i,r){const s=this.pops[this.next];this.next=(this.next+1)%this.pops.length;const{pen:o}=s;if(o){o.clearRect(0,0,ss,na),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round",o.font="800 104px Rubik, system-ui, sans-serif",o.lineWidth=26,o.strokeStyle="#2a1030",o.strokeText(e,ss/2,na/2+4,ss-34),o.fillStyle=t,o.fillText(e,ss/2,na/2+4,ss-34),s.map.needsUpdate=!0;for(const a of this.pops)a.sprite.visible&&Math.abs(a.sprite.position.x-i.x)<3&&(a.sprite.position.y+=r*.95);s.sprite.position.copy(i),s.sprite.visible=!0,s.age=0,s.size=r}}clear(){for(const e of this.pops)e.age=9,e.sprite.visible=!1}step(e){for(const t of this.pops){if(!t.sprite.visible)continue;if(t.age+=e,t.age>.8){t.sprite.visible=!1;continue}t.sprite.position.y+=e*1.5;const i=this.kit.reducedMotion?1:Sn(t.age*14)*(1+.5*Math.max(0,1-t.age*5)),r=t.size*Math.max(.01,i);t.sprite.scale.set(r*ss/na,r,1),t.look.opacity=Math.min(1,(.8-t.age)*4)}}}const KR=14,hv=4.2,dv=.5,ZR=5.4,JR=14,QR=.16;class jR{constructor(){this.leanX=0,this.leanY=0,this.spinX=0,this.spinY=0,this.x=0,this.slide=0,this.distance=0,this.speed=0,this.hop=0,this.hopSpeed=0,this.hopRest=0,this.hopAsked=0,this.teetering=!1,this.jerk=0,this.bump=0,this.phase=0,this.time=0,this.side=0,this.windup=0,this.windupFor=.8,this.windingUp=!1,this.untilWindup=1.5,this.quick=!1,this.pulls=0,this.off=!1,this.events=[]}reset(){this.leanX=(Math.random()<.5?-1:1)*.08,this.leanY=0,this.spinX=0,this.spinY=0,this.x=0,this.slide=0,this.speed=7,this.hop=0,this.hopSpeed=0,this.hopRest=0,this.hopAsked=0,this.teetering=!1,this.jerk=0,this.bump=0,this.time=0,this.side=0,this.windup=0,this.windingUp=!1,this.untilWindup=1.5,this.quick=!1,this.pulls=0,this.off=!1,this.events.length=0}get lean(){return Math.hypot(this.leanX,this.leanY)}get nerve(){return et(.6,1,Sn(this.time/6))}get level(){return yn(this.time/Gi,0,1)}step(e,t,i,r){this.time+=e;const s=this.level,o=KR*(this.hop>.05?.45:1),a=o*Math.min(1,Math.abs(t)+Math.abs(i)*.12),l=o*Math.min(1,Math.abs(i)+Math.abs(t)*.35),u=et(1.9,4.8,s)*this.nerve;this.spinX+=(u*this.leanX+a*(t*dv-this.leanX)-hv*this.spinX)*e,this.spinY+=(u*.7*this.leanY+l*(i*dv*.7-this.leanY)-hv*this.spinY)*e,this.leanX+=this.spinX*e,this.leanY+=this.spinY*e;const f=Math.floor(this.phase/(Math.PI*2));if(this.phase+=e*Math.PI*2*et(1.5,2.5,s),Math.floor(this.phase/(Math.PI*2))!==f&&this.hop<=0){const h=et(.28,1.1,s);this.spinX+=(Math.random()<.5?-1:1)*h*et(.5,1,Math.random()),this.spinY+=(Math.random()-.5)*h,this.events.push("buck")}if(this.pull(e,s),this.hopRest-=e,this.hopAsked=r?QR:this.hopAsked-e,this.hopAsked>0&&this.hop<=0&&this.hopRest<=0&&(this.hopAsked=0,this.hopSpeed=ZR,this.hop=.001,this.events.push("hop")),this.hop>0&&(this.hopSpeed-=JR*e,this.hop+=this.hopSpeed*e,this.hop<=0&&(this.hop=0,this.hopRest=.22,this.spinX+=(Math.random()-.5)*1.1,this.events.push("land"))),this.speed+=(et(9.5,13.5,s)+Qd(this.time)*3+this.leanY*3-this.speed)*yt(2,e),this.distance+=this.speed*e,this.slide+=(this.leanX*8.5-this.slide)*yt(6,e),this.x+=this.slide*e,Math.abs(this.x)>jg){const h=Math.sign(this.x);this.x=h*jg,this.slide*h>2.2&&(this.spinX+=h*.9,this.events.push("edge")),this.slide=0}this.jerk*=1-yt(5,e),this.bump*=1-yt(6,e),this.lean>=1?this.off=!0:this.lean>.8?this.teetering=!0:this.teetering&&this.lean<.45&&(this.teetering=!1,this.events.push("save"))}crash(){const e=Math.abs(this.leanX)>.1?Math.sign(this.leanX):Math.random()<.5?-1:1;this.spinX+=e*et(1.9,2.7,this.level),this.spinY+=1.6,this.bump=1,this.events.push("crash")}pull(e,t){if(!this.windingUp){if(this.windup=Math.max(0,this.windup-e*5),this.untilWindup-=e,this.untilWindup>0)return;this.windingUp=!0,this.windupFor=this.quick?.42:et(.85,.55,t),this.windup=0;const r=Math.random();this.quick?this.side=this.side===0?r<.5?-1:1:-this.side:this.side=this.pulls>1&&r<.24?0:r<.62?-1:1,this.events.push("windup");return}if(this.windup=Math.min(1,this.windup+e/this.windupFor),this.windup<1)return;if(this.windingUp=!1,this.pulls+=1,this.jerk=1,this.quick=!this.quick&&t>.5&&Math.random()<.5,this.untilWindup=this.quick?.12:et(1.5,.6,t)*et(.8,1.2,Math.random()),this.hop>.2){this.events.push("dodge");return}const i=et(1.5,4.7,t)*(this.quick?.9:1)*this.nerve;this.side===0?this.spinY-=i:(this.spinX-=this.side*i,this.spinY-=i*.15,this.slide+=this.side*3),this.events.push("pull")}}const pv=26,eC=2.1;function tC(n){const e=new Wn,t=tt({color:15771768,rough:.6,bump:n.hide,bumpScale:.3}),i=tt({color:16777215,map:n.shirt,bump:n.threads,rough:.85}),r=tt({color:4161476,rough:.9,bump:n.threads}),s=tt({color:8010524,rough:.5,bump:n.hide}),o=tt({color:15914656,rough:.9,bump:n.threads,bumpScale:.6}),a=tt({color:3807768,rough:.8,bump:n.hide}),l=tt({color:16777215,rough:.35,bump:n.hide,bumpScale:.1});Ye(e,new vt(.36,16,12),r,0,.14,0).scale.set(1.1,.8,1);const u=[-1,1].map(R=>{const A=Nn(e,R*.26,.14,-.02);A.rotation.z=R*1.12,Ye(A,new ln(.16,.5,5,12),r,0,-.34,0);const C=Nn(A,0,-.66,0);return C.rotation.z=-R*.85,Ye(C,new ln(.15,.3,5,12),s,0,-.18,0),Ye(C,new ln(.13,.26,5,10),s,0,-.42,-.14,Math.PI/2),A}),f=Nn(e,0,.2,0);Ye(f,new ln(.33,.42,6,16),i,0,.42,0),Ye(f,new Ii(.33,.06,8,20),s,0,.12,0,Math.PI/2);const h=R=>{const A=Nn(f,R*.36,.72,0);Ye(A,new ln(.115,.4,5,12),i,0,-.24,0);const C=Nn(A,0,-.52,0);return C.rotation.x=.35,Ye(C,new ln(.1,.26,5,12),t,0,-.17,0),Ye(C,new vt(.15,12,10),t,0,-.42,0),A},c=h(-1),p=h(1),g=Nn(f,0,.92,0);Ye(g,new vt(.33,18,14),t,0,.24,0).scale.set(1,1.08,.96),Ye(g,new vt(.085,10,8),t,0,.22,-.34),Ye(g,new ln(.06,.26,4,10),a,0,.1,-.32,0,0,Math.PI/2);for(const R of[-1,1])Ye(g,new vt(.1,12,10),l,R*.13,.34,-.26),Ye(g,new vt(.045,8,8),a,R*.12,.34,-.35),Ye(g,new vt(.09,8,8),t,R*.33,.22,0);const S=Nn(g,0,.48,0),_=Ye(S,new rn(.62,.58,.06,24),o);_.scale.z=.8,Ye(S,new rn(.25,.34,.36,18),o,0,.2,0),Ye(S,new rn(.345,.35,.08,18),s,0,.07,0);const d=[];for(let R=0;R<pv;R+=1){const A=Ye(S,n.moon,n.paper,0,.6+R*.3,0);A.scale.setScalar(.42+R*.006),A.visible=!1,d.push(A)}let m=0,y=.27,x=0,E=0,w=0,v=0;const M=()=>{y+=(Math.min(.27,eC/Math.max(1,m))-y)*.15,d.forEach((R,A)=>{const C=A*y/.27,D=(C+1)*(C+2)*.011;R.position.set(-x*D*2.4,.56+A*y+(A===m-1?v*.5:0),E*D*1.6),R.rotation.set(0,Math.sin(w*2+A)*.35,x*.16*Math.min(C,9)+(A%2?.3:-.3))})};return{group:e,sit(){m=0;for(const R of d)R.visible=!1;e.rotation.set(0,0,0),e.scale.setScalar(1),f.rotation.set(0,0,0),g.rotation.set(0,0,0)},wear(R){m<pv&&(d[m].visible=!0,d[m].material=R?n.gilt:n.paper,m+=1),v=1},ride(R,A,C){w+=A,v*=1-yt(9,A);const D=Math.sin(R.phase+.9),B=Math.min(1,R.hop*1.6);e.rotation.set(-R.leanY*.75-R.jerk*.12,0,-R.leanX*.8),f.rotation.set(-R.leanY*.4+D*.1-.12,0,-R.leanX*.42),g.rotation.set(D*-.14,-R.leanX*.3,R.leanX*.55),S.position.y=.48+Math.max(0,D)*.07+B*.22;const N=Math.min(1,R.lean*1.3);c.rotation.set(.95+D*.12,0,-.18-C*.6),c.rotation.x+=C*1.6,p.rotation.set(2.75+Math.sin(w*(7+N*9))*(.12+N*.3),0,.25+R.leanX*.7+v*.3+Math.sin(w*5)*.12),u.forEach((F,W)=>{const H=W?1:-1;F.rotation.z=H*(1.12+B*.35+D*.07)-R.leanX*.35}),x+=(R.leanX*1.2-x)*yt(4,A),E+=(R.leanY+R.jerk*.5-E)*yt(4,A),M()},tumble(R,A){w+=R;const C=.4+.6*A;c.rotation.set(2.6+Math.sin(w*21)*.7*A,0,-.7*C),p.rotation.set(2.6+Math.cos(w*19)*.7*A,0,.7*C),u.forEach((D,B)=>{D.rotation.z=(B?1:-1)*(.35+.8*A)+Math.sin(w*17+B*2)*.4*A}),f.rotation.set(0,0,0),x=Math.sin(w*9)*A,M()}}}const nh=2.8,br=4.4,nC=12,iC=26,ia=15,fu=.12;function rC(n,e){const t=new Wn,i=e.clone();i.repeat.set(7,11);const r=new xr(nh,br,nC,iC);r.rotateX(-Math.PI/2);const s=r.attributes.position;s.setUsage(eE);const o=new Float32Array(s.array),a=Ye(t,r,tt({color:16777215,map:n,bump:i,bumpScale:1.5,rough:.95,double:!0}));a.frustumCulled=!1;const l=new hl(new _c(.06,.4,6),tt({color:16767370,rough:.9,bump:e}),ia*2);l.castShadow=!0,l.frustumCulled=!1,t.add(l);const u=tt({color:16758062,rough:.7,bump:e}),f=[-1,1].map(()=>{const R=new Wn;return Ye(R,new _c(.17,.75,9),u,0,.36,0),Ye(R,new vt(.19,10,8),u),t.add(R),R}),h=Ye(t,new Ii(.2,.05,8,18),tt({color:16765527,metal:.9,rough:.25}));let c=1,p=0,g=0,S=0,_=0,d=0;const m=(R,A)=>{const C=.17+.2*c*(1+d*1.3)*(1+Math.sin(A*4.6-p)),D=.38*c*(1+d*.6)*Math.exp(-Math.pow((A-fu)*3.4,2)),B=Sn((-A-.5)/.5)*c*(1+d*.12)*(.85+.35*Math.sin(p+.6)+S*.5)*(1+.25*R*R),N=-R*g*.34*(.4+.6*c);return Math.max(.04,C*(.25+.75*c)+D+B+N+_*.7)},y=new ft,x=new U,E=new Ui,w=new On,v=new U(1,1,1),M={group:t,seat:1,seatZ:fu*br/2,ring:new U,shape(R,A,C,D){d=C;const B=et(1,1.2,d),N=et(1,1.45,d);c+=(A-c)*Math.min(1,D*5),p=R.phase,g=R.leanX,S=R.jerk,_=R.bump;for(let F=0;F<s.count;F+=1){const W=o[F*3],H=o[F*3+2],X=W/(nh/2),z=H/(br/2),$=Sn((-z-.5)/.5)*c;s.setXYZ(F,W*B*(1-.08*$),m(X,z),H*N+$*.5)}s.needsUpdate=!0,r.computeVertexNormals();for(let F=0;F<ia*2;F+=1){const W=F<ia,H=F%ia/(ia-1)*1.94-.97,X=W?-1:1,z=Math.sin(p*1.7+F)*.35*c;x.set(H*B*nh/2*(W?.92:1),m(H,X)+(W?.12*c:0),W?-N*br/2+c*.45:N*br/2+.17),w.set(W?-Math.PI/2+c*1.1+z:Math.PI/2-z*.6,0,0),l.setMatrixAt(F,y.compose(x,E.setFromEuler(w),v))}l.instanceMatrix.needsUpdate=!0,f.forEach((F,W)=>{const H=W?1:-1;F.position.set(H*1.22*B,m(H,-.94),-N*br/2+.5*c),F.rotation.set(-.25,0,-H*(.55+.15*Math.sin(p))),F.scale.setScalar((.35+.65*c)*(1+d*1.3))}),h.position.set(0,m(0,-1)-.1,-N*br/2+.38*c-.1),t.position.set(R.x,R.hop,-R.jerk*.5),t.rotation.set(R.hop>0?.12:0,-R.slide*.045,0),t.updateMatrixWorld(),M.ring.copy(h.position).applyMatrix4(t.matrixWorld),M.seat=m(0,fu),M.seatZ=fu*N*br/2}};return M}const ih=260;class sC{constructor(e,t,i){this.kit=t,this.pool=[],this.next=0,this.at=new ft,this.place=new U,this.turn=new Ui,this.angle=new On,this.size=new U,this.tint=new Oe;const r=new xc({side:Ri,roughness:.8,bumpMap:i});this.mesh=new hl(new xr(1,1),r,ih),this.mesh.frustumCulled=!1;for(let s=0;s<ih;s+=1)this.pool.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,size:0,spin:0,light:!1}),this.mesh.setColorAt(s,this.tint.set(16777215));e.add(this.mesh)}burst(e,t,i,r,s,o){const a=this.kit.quality==="low"?Math.ceil(i/3):i;for(let l=0;l<a;l+=1){const u=this.pool[this.next],f=Math.random()*Math.PI*2,h=r*(.3+Math.random()*.7);u.x=e.x,u.y=e.y,u.z=e.z,u.vx=Math.cos(f)*h,u.vz=Math.sin(f)*h,u.vy=r*(.4+Math.random()*.8),u.life=(o?1.5:.7)*(.6+Math.random()*.6),u.size=s*(.6+Math.random()*.8),u.spin=Math.random()*6,u.light=o,this.mesh.setColorAt(this.next,this.tint.set(t[l%t.length])),this.next=(this.next+1)%ih}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}step(e,t){this.pool.forEach((i,r)=>{if(i.life>0){i.life-=e;const o=Math.exp(-e*(i.light?3.2:1));i.vy=i.vy*o-(i.light?4:11)*e,i.vx*=o,i.vz*=o,i.x+=i.vx*e,i.y=Math.max(.05,i.y+i.vy*e),i.z+=(i.vz+t*.6)*e,i.spin+=e*9}const s=i.life>0?i.size*Math.min(1,i.life*4):0;this.angle.set(i.spin,i.spin*.7+r,0),this.mesh.setMatrixAt(r,this.at.compose(this.place.set(i.x,i.y,i.z),this.turn.setFromEuler(this.angle),this.size.setScalar(s)))}),this.mesh.instanceMatrix.needsUpdate=!0}}const rh=38,sh=3,oh=9.4,oC=8.7;function aC(n,e,t){const i=tt({color:16777215,map:e,bump:t,bumpScale:.6,rough:.9,glow:16777215,glowBy:.3});i.emissiveMap=e;const r=tt({color:16758062,rough:.8,bump:t}),s=new xr(oh,2.65,18,1),o=s.attributes.position;for(let u=0;u<o.count;u+=1){const f=o.getX(u)/(oh/2);o.setY(u,o.getY(u)-.55*(1-f*f)),o.setZ(u,.35*(1-f*f))}s.computeVertexNormals();const a=new rn(.05,.05,1,6),l=[];for(let u=0;u<sh;u+=1){const f=new Wn;for(const h of[0,1]){const c=Ye(f,s,i,0,0,h?-.03:.03,0,h*Math.PI);h&&(c.scale.z=-1)}for(const h of[-1,1])Ye(f,a,r,h*(oh/2+2.5),2.2,0,0,0,h*-1.02).scale.y=5.8;n.add(f),l.push(f)}return(u,f,h)=>{l.forEach((c,p)=>{const g=(u+p*rh)%(rh*sh)-rh*(sh-1)+16;c.position.set(0,oC+h*.35,g),c.rotation.x=Math.sin(f*2.1+p)*.05+h*.3})}}const mv=-6.2;function lC(n,e,t,i){const r=new Wn,s=tt({color:16748484,rough:.95,bump:n,bumpScale:.8}),o=tt({color:16773623,rough:1,bump:n}),a=tt({color:16762010,rough:.6,bump:e,bumpScale:.3}),l=tt({color:15262450,rough:.9,bump:n}),u=tt({color:2889254,rough:.7,bump:e}),f=tt({color:16777215,rough:.3,bump:e,bumpScale:.1}),h=tt({color:8052946,rough:1,bump:n}),c=tt({color:16734780,rough:.6,bump:e,bumpScale:.2}),p=[-1,1].map(N=>{const F=Nn(r,N*.26,.72,0);return Ye(F,new ln(.13,.36,4,10),a,0,-.26,0),Ye(F,new vt(.24,12,10),h,0,-.56,.1).scale.set(.9,.6,1.35),Ye(F,new vt(.11,8,8),o,0,-.45,.32),F}),g=Nn(r,0,.72,0);Ye(g,new vt(.66,20,16),s,0,.42,0).scale.set(1,1.05,.9),Ye(g,new rn(.5,.78,.55,20),s,0,.02,0),Ye(g,new Ii(.75,.09,8,24),o,0,-.24,0,Math.PI/2),Ye(g,new Ii(.62,.05,8,24),o,0,.3,0,Math.PI/2),Ye(g,new As(.86,.33,.04),tt({color:16777215,map:t,rough:.5}),0,.62,.6,-.22);const S=Nn(g,0,1.18,.04);Ye(S,new vt(.46,20,16),a,0,.22,0).scale.set(1.08,.98,.95),Ye(S,new vt(.48,18,12,0,Math.PI*2,0,1.35),l,0,.26,-.05);const _=new rn(.13,.13,.32,12);for(const[N,F,W]of[[0,.76,0],[-.32,.64,0],[.32,.64,0],[-.44,.38,-.1],[.44,.38,-.1]])Ye(S,_,h,N,F,W,0,0,Math.PI/2);Ye(S,new vt(.13,12,10),c,0,.18,.47);const d=Ye(S,new vt(.17,14,10),u,0,-.06,.38),m=[-1,1].map(N=>Ye(S,new vt(.15,14,12),f,N*.18,.34,.36));for(const N of m)Ye(N,new vt(.06,8,8),u,0,-.02,.12);const y=[-1,1].map(N=>Ye(S,new ln(.055,.24,4,8),u,N*.19,.55,.42,0,0,Math.PI/2-N*.45)),x=new zc(new cl({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}));x.scale.set(2.2,.55,1),x.position.y=1.18+1.35,g.add(x);const E=[-1,1].map(N=>{const F=Nn(g,N*.52,.74,.15);return Ye(F,new ln(.17,.4,5,12),s,0,-.26,0),Ye(F,new Ii(.17,.06,8,14),o,0,-.52,0,Math.PI/2),Ye(F,new vt(.17,12,10),a,0,-.64,0),F}),w=n.clone();w.repeat.set(1,14);const v=new Tn(new rn(.07,.07,1,8),tt({color:16758062,rough:.8,bump:w,bumpScale:2}));v.castShadow=!0;let M=0,R=0,A=0,C=0;const D=new U,B=new U;return{group:r,braid:v,hands:D,home(){A=0,C=0,R=0,r.position.set(0,0,mv)},act(N,F,W,H,X){M+=W*(.5+N.speed*.13);const z=F==="haul"?1:F==="gloat"?.6:0;R+=(N.windup-R)*yt(16,W),A+=((F==="flop"?1:0)-A)*yt(5,W),C+=((F==="gloat"?1:0)-C)*yt(1.2,W);const $=R*N.side,J=N.x*.75+N.side*(R*1.5+N.jerk*2.1);r.position.x+=(J-r.position.x)*yt(9,W),r.position.z=mv-ku(N.time)*1.9+R*.7-N.jerk*1.5-C*3.5;const ve=M*7;r.position.y=Math.abs(Math.sin(ve))*.16*z+H+A*.12+(F==="gloat"?Math.abs(Math.sin(M*9))*.4:0),r.rotation.set(-.12-N.jerk*.5+R*.22-A*1.35,0,-$*.42),g.scale.set(1+R*.1,1-R*.18+N.jerk*.12,1+R*.1),p.forEach((ae,Se)=>{ae.rotation.x=Math.sin(ve+Se*Math.PI)*.95*z-A*.5});const Ie=F==="gloat"?1:0;E.forEach((ae,Se)=>{const pe=Se?1:-1;ae.rotation.x=Ie?-2.9+Math.sin(M*12+Se)*.3:-1.35+R*.45-N.jerk*.7-A*1.2,ae.rotation.z=Ie?pe*.35:-pe*(.42-A*1.6)});const ee=Math.max(R*.8,N.jerk,Ie,A*.7);d.scale.set(1+ee*.3,.35+ee*1.1,.7);for(const ae of m)ae.scale.setScalar(1+R*.4+N.jerk*.2);y.forEach((ae,Se)=>{const pe=Se?1:-1;ae.rotation.z=Math.PI/2-pe*(.3+R*.45-Ie*.6-A*.8),ae.position.y=.55-R*.06+Ie*.1}),S.rotation.set(N.jerk*-.35+A*.3,0,Math.sin(M*5)*.05+$*.2),r.updateMatrixWorld(),D.set(0,1.12,.78).applyMatrix4(r.matrixWorld),B.set(X.x,.08,X.z-1.5),F==="flop"&&D.lerp(B,A),zy(v,X,D)}}}const dt=n=>196*Math.pow(2,n/12),uC=[0,4,7,12,9,7,4,7,0,4,7,14,12,9,7,4,5,9,12,17,14,12,9,5,2,6,9,14,11,9,7,99],gv=[-24,-17,-24,-17,-19,-12,-22,-15];function cC(n){const{ctx:e,out:t}=n.audio,i=e.createBuffer(1,e.sampleRate,e.sampleRate),r=i.getChannelData(0);for(let m=0;m<r.length;m+=1)r[m]=Math.random()*2-1;const s=e.createDynamicsCompressor();s.threshold.value=-16,s.ratio.value=5,s.connect(t);const o=e.createGain();o.gain.value=.9,o.connect(s);const a=e.createGain();a.gain.value=0,a.connect(s);const l=e.createBufferSource();l.buffer=i,l.loop=!0;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=300,u.Q.value=.8;const f=e.createGain();f.gain.value=0,l.connect(u).connect(f).connect(s),l.start();const h=(m,y,x,E,w,v,M=0)=>{const R=Math.max(e.currentTime,M||e.currentTime),A=e.createOscillator();A.type=m,A.frequency.setValueAtTime(y,R),x!==y&&A.frequency.exponentialRampToValueAtTime(Math.max(20,x),R+E);const C=e.createGain();C.gain.setValueAtTime(1e-4,R),C.gain.exponentialRampToValueAtTime(w,R+.008),C.gain.exponentialRampToValueAtTime(1e-4,R+E),A.connect(C).connect(v),A.start(R),A.stop(R+E+.02)},c=(m,y,x,E,w,v=0,M=1)=>{const R=Math.max(e.currentTime,v||e.currentTime),A=e.createBufferSource();A.buffer=i;const C=e.createBiquadFilter();C.type="bandpass",C.Q.value=M,C.frequency.setValueAtTime(m,R),C.frequency.exponentialRampToValueAtTime(y,R+x);const D=e.createGain();D.gain.setValueAtTime(E,R),D.gain.exponentialRampToValueAtTime(1e-4,R+x),A.connect(C).connect(D).connect(w),A.start(R,Math.random()*.5),A.stop(R+x+.02)},p=(m,y,x,E,w,v=0)=>{const M=Math.max(e.currentTime,v||e.currentTime),R=e.createOscillator();R.type="sawtooth",R.frequency.setValueAtTime(m,M),R.frequency.exponentialRampToValueAtTime(y,M+x);const A=e.createGain();A.gain.setValueAtTime(1e-4,M),A.gain.exponentialRampToValueAtTime(E,M+.03),A.gain.setValueAtTime(E,M+x*.6),A.gain.exponentialRampToValueAtTime(1e-4,M+x);for(let C=0;C<2;C+=1){const D=e.createBiquadFilter();D.type="bandpass",D.Q.value=7,D.frequency.setValueAtTime(w[C],M),D.frequency.linearRampToValueAtTime(w[C+2],M+x),R.connect(D).connect(A)}A.connect(o),R.start(M),R.stop(M+x+.02)};let g=0,S=0,_=0;const d=(m,y,x)=>{const E=g%32,w=uC[E];w!==99&&(h("triangle",dt(w),dt(w),.2,.2,a,m),h("sawtooth",dt(w)*2.005,dt(w)*2,.07,.05,a,m)),E%4===0&&h("triangle",dt(gv[E/4]),dt(gv[E/4])*.98,y*2.6,.42,a,m),E%4===2&&c(1800,1200,.09,.32,a,m),E%4===0&&h("sine",120,45,.12,.4,a,m),x>.35&&c(7e3,6e3,.03,.12,a,m),x>.66&&w!==99&&h("sawtooth",dt(w+12),dt(w+12)*1.01,y*.9,.06,a,m),S>.1&&(h("sine",95+E%3*18,42,.09,.5*S,a,m),h("sine",85+E%2*22,40,.08,.36*S,a,m+y*.5),c(420,160,.07,.3*S,a,m+y*.25)),g+=1};return{update(m,y,x,E,w,v){S=v;const M=e.currentTime,R=Math.min(1,m*6);a.gain.value+=(x-a.gain.value)*R,f.gain.value+=(E*.3-f.gain.value)*R,u.frequency.value+=(240+E*420+w*500-u.frequency.value)*R;const A=60/(128+y*62)/2;_<M&&(_=M+.04);let C=0;for(;_<M+.13&&C<4;)d(_,A,y),_+=A,C+=1},play(m,y=0){const x=e.currentTime;switch(m){case"moon":case"gold":{const E=[0,4,7,12,16][Math.min(4,Math.max(0,y-1))]+(m==="gold"?7:0);c(3e3,6500,.12,.5,o),h("sine",dt(24+E),dt(24+E),.35,.3,o),h("triangle",dt(31+E),dt(31+E),.3,.16,o,x+.06),m==="gold"&&h("sine",dt(36+E),dt(36+E),.5,.2,o,x+.12);break}case"windup":p(150,270,.4,.55,[400,900,520,1500]);break;case"pull":p(290,130,.32,.9,[800,1300,500,900]);for(let E=1;E<Math.min(4,y);E+=1)p(290*(.62+E*.27),130*(.62+E*.27),.34,.45,[800,1300,500,900],x+E*.03);c(500,2600,.22,.8,o),h("sine",170,50,.2,.6,o);break;case"dodge":h("square",dt(12),dt(24),.16,.12,o),h("sine",dt(19),dt(31),.25,.25,o,x+.07);break;case"hop":h("sine",150,520,.24,.4,o),p(330,520,.2,.55,[300,2300,330,2400]),p(500,260,.34,.6,[700,1150,620,950],x+.2);break;case"land":h("sine",130,50,.14,.5,o),c(500,200,.12,.45,o);break;case"edge":h("triangle",240,90,.16,.5,o);break;case"crash":c(900,160,.4,1.1,o,0,.6),h("sine",110,34,.4,.9,o),p(420,240,.35,.7,[800,1200,500,900],x+.05);break;case"creak":h("sawtooth",70,190,.55,.12,o),c(400,1300,.7,.3,o,0,6);break;case"thud":h("sine",90,28,.55,1,o),c(700,120,.4,.8,o,0,.6);break;case"fall":h("sine",1300,180,.75,.32,o),p(520,190,.7,.7,[800,1300,700,1100]);break;case"splat":h("sine",120,36,.3,.9,o),c(1500,250,.3,.9,o),h("sawtooth",dt(-5),dt(-6),.22,.2,o,x+.25),h("sawtooth",dt(-9),dt(-14),.6,.22,o,x+.5);break;case"win":[0,4,7,12,16,19,24].forEach((E,w)=>h("triangle",dt(E+12),dt(E+12),w===6?.9:.24,.32,o,x+w*.085));break;case"join":h("sine",1500,260,.45,.25,o),p(210,420,.4,.6,[450,900,800,1400],x+.1);break;case"crowd":h("sine",1700,220,.6,.25,o);for(let E=0;E<4;E+=1)p(170+E*70,330+E*90,.55,.42,[450,900,850,1500],x+.05+E*.1);break;case"grow":h("sawtooth",46,170,.8,.4,o),h("sine",60,240,.8,.5,o),c(200,1500,.8,.7,o,0,.7);break;case"stampede":[0,5,9,12,9,12].forEach((E,w)=>h("sawtooth",dt(E+12),dt(E+12),.13,.2,o,x+w*.1)),c(90,300,1.2,1,o,0,.6);break;case"thump":h("sine",140,40,.22,.7,o),c(600,150,.16,.5,o);break;case"save":h("sine",dt(7),dt(24),.3,.3,o),h("triangle",dt(28),dt(28),.22,.2,o,x+.16);break;case"tick":h("square",dt(y===1?24:12),dt(y===1?24:12),.14,.16,o);break;case"rank":[12,16,19].forEach((E,w)=>h("triangle",dt(E+12),dt(E+12),.16,.2,o,x+w*.07));break;case"start":p(300,480,.24,.5,[300,2300,330,2400]),c(400,2400,.25,.6,o);break}}}}function vi(n,e,t,i,r=!0,s=!1){const o=n.canvas2d(e,t),a=o.getContext("2d");a&&i(a);const l=new hy(o);return l.colorSpace=r?zn:sr,l.anisotropy=8,s&&(l.wrapS=Ka,l.wrapT=Ka),l}function Io(n,e,t,i,r,s,o,a=1){for(let l=0;l<i;l+=1){const u=Math.floor(r+Math.random()*(s-r));n.fillStyle=`rgba(${u},${u},${u},${o})`,n.fillRect(Math.random()*e,Math.random()*t,a*(.5+Math.random()),1+Math.random())}}function fC(n){return vi(n,512,512,e=>{for(let t=0;t<4;t+=1){const i=t%2*256,r=Math.floor(t/2)*256,s=t===0||t===3;for(let o=0;o<4;o+=1){const a=(s?62:38)+(o*7+t*3)%5*1.6;e.fillStyle=`hsl(${s?35:22}, 58%, ${a}%)`,s?e.fillRect(i+o*64,r,64,256):e.fillRect(i,r+o*64,256,64),e.fillStyle="rgba(50, 22, 12, .5)",s?e.fillRect(i+o*64,r,2,256):e.fillRect(i,r+o*64,256,2)}for(let o=0;o<90;o+=1)e.fillStyle=`rgba(70, 30, 10, ${.04+Math.random()*.09})`,s?e.fillRect(i+Math.random()*254,r+Math.random()*200,1.4,56):e.fillRect(i+Math.random()*200,r+Math.random()*254,56,1.4)}e.fillStyle="#5a2740";for(const[t,i]of[[0,0],[256,256],[512,0],[0,512],[512,512],[256,0],[0,256],[512,256],[256,512]])e.beginPath(),e.moveTo(t,i-34),e.lineTo(t+34,i),e.lineTo(t,i+34),e.lineTo(t-34,i),e.fill()},!0,!0)}function hC(n){return vi(n,128,128,e=>{e.fillStyle="#777",e.fillRect(0,0,128,128);for(let t=0;t<16;t+=1)for(let i=0;i<16;i+=1){const r=(i+t)%2===0;e.fillStyle=r?"#d8d8d8":"#3c3c3c",r?e.fillRect(i*8,t*8+1,8,6):e.fillRect(i*8+1,t*8,6,8)}},!1,!0)}function dC(n){return vi(n,256,256,e=>{e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let t=0;t<240;t+=1){const i=Math.random()*256,r=Math.random()*256,s=6+Math.random()*26,o=Math.random()<.5?60:200,a=e.createRadialGradient(i,r,0,i,r,s);a.addColorStop(0,`rgba(${o},${o},${o},.22)`),a.addColorStop(1,`rgba(${o},${o},${o},0)`),e.fillStyle=a,e.fillRect(i-s,r-s,s*2,s*2)}Io(e,256,256,2600,40,220,.14)},!1,!0)}function pC(n){return vi(n,512,800,e=>{const t="#2433a6",i="#fff0cf",r="#ffb52e",s="#ff6a55",o="#141a5c";e.fillStyle=o,e.fillRect(0,0,512,800),e.fillStyle=i,e.fillRect(16,16,480,768),e.fillStyle=s;for(let l=16;l<784;l+=32)e.beginPath(),e.moveTo(16,l),e.lineTo(52,l+16),e.lineTo(16,l+32),e.fill(),e.beginPath(),e.moveTo(496,l),e.lineTo(460,l+16),e.lineTo(496,l+32),e.fill();for(let l=16;l<496;l+=32)e.beginPath(),e.moveTo(l,16),e.lineTo(l+16,48),e.lineTo(l+32,16),e.fill(),e.beginPath(),e.moveTo(l,784),e.lineTo(l+16,752),e.lineTo(l+32,784),e.fill();e.fillStyle=r,e.fillRect(58,56,396,688),e.fillStyle=t,e.fillRect(68,66,376,668);const a=(l,u,f,h,c)=>{e.fillStyle=c,e.beginPath(),e.moveTo(l,u-h),e.lineTo(l+f,u),e.lineTo(l,u+h),e.lineTo(l-f,u),e.fill()};a(256,470,172,220,r),a(256,470,152,196,s),a(256,470,116,150,i),a(256,470,84,108,t),a(256,470,40,52,r);for(const l of[112,400])for(const u of[316,610])a(l,u,30,38,i),a(l,u,15,19,s);for(const l of[-1,1]){const u=256+l*92;e.fillStyle=i,e.beginPath(),e.ellipse(u,176,66,58,0,0,Math.PI*2),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(u-l*20,188,26,0,Math.PI*2),e.fill(),e.fillStyle=i,e.beginPath(),e.arc(u-l*26,178,8,0,Math.PI*2),e.fill(),e.strokeStyle=s,e.lineWidth=26,e.lineCap="round",e.beginPath(),e.moveTo(u+l*66,92),e.lineTo(u-l*50,134),e.stroke()}e.fillStyle=r,e.fillRect(58,648,396,96),e.textAlign="center",e.textBaseline="middle",e.fillStyle=o,e.font="800 78px Rubik, system-ui, sans-serif",e.fillText("RUG RODEO",256,700,378),Io(e,512,800,9e3,0,255,.07,4)})}function mC(n){return vi(n,128,128,e=>{e.fillStyle="#fff6e4",e.fillRect(0,0,128,128),e.fillStyle="rgba(255, 128, 20, .62)";for(let t=0;t<4;t+=1)e.fillRect(t*32,0,16,128),e.fillRect(0,t*32,128,16)},!0,!0)}function gC(n){return vi(n,512,192,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,512,192),e.fillStyle="#d5243c",e.fillRect(0,0,512,58),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffffff",e.font="700 34px Rubik, system-ui, sans-serif",e.fillText("HELLO I AM",256,31),e.fillStyle="#1c1420",e.font="800 84px Rubik, system-ui, sans-serif",e.fillText("SOMEONE",256,128,470)})}function hu(n,e){return vi(n,512,128,t=>{t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="800 84px Rubik, system-ui, sans-serif",t.lineWidth=22,t.strokeStyle="#2a1030",t.strokeText(e,256,66,480),t.fillStyle="#ffffff",t.fillText(e,256,66,480)})}function vv(n,e){return vi(n,256,256,t=>{t.fillStyle=e?"#ffb01f":"#ffe7a0",t.fillRect(0,0,256,256),Io(t,256,256,1500,90,255,.12,5),t.strokeStyle="#4a2a55",t.lineCap="round",t.lineWidth=9,t.beginPath(),t.arc(82,112,17,.15,Math.PI-.15),t.stroke(),t.beginPath(),t.arc(92,160,24,.5,Math.PI-.9),t.stroke(),t.fillStyle="rgba(255, 90, 90, .5)",t.beginPath(),t.arc(54,150,15,0,Math.PI*2),t.fill()})}function vC(n){return vi(n,256,256,e=>{e.fillStyle="#6a2f63",e.fillRect(0,0,256,256),e.strokeStyle="rgba(255, 205, 150, .32)",e.lineWidth=5;for(let t=-256;t<=512;t+=128)e.beginPath(),e.moveTo(t,0),e.lineTo(t+256,256),e.stroke(),e.beginPath(),e.moveTo(t+256,0),e.lineTo(t,256),e.stroke();e.fillStyle="rgba(255, 205, 150, .5)";for(const[t,i]of[[0,0],[128,0],[256,0],[64,64],[192,64],[0,128],[128,128],[256,128],[64,192],[192,192],[0,256],[128,256],[256,256]])e.beginPath(),e.arc(t,i,11,0,Math.PI*2),e.fill();Io(e,256,256,2200,0,255,.05,3)},!0,!0)}function _C(n){return vi(n,128,128,e=>{const t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)})}function xC(n){return vi(n,1024,288,e=>{e.fillStyle="#d5243c",e.fillRect(0,0,1024,288),e.fillStyle="#ffc53d",e.fillRect(14,14,996,260),e.fillStyle="#fff0cf",e.fillRect(26,26,972,236),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.font="800 168px Rubik, system-ui, sans-serif",e.lineWidth=26,e.strokeStyle="#2a1030",e.strokeText("RUG RODEO",512,154,890),e.fillStyle="#ff5138",e.fillText("RUG RODEO",512,154,890),e.fillStyle="#2433a6";for(const t of[58,966])for(const i of[62,144,226])e.beginPath(),e.moveTo(t,i-20),e.lineTo(t+15,i),e.lineTo(t,i+20),e.lineTo(t-15,i),e.fill();Io(e,1024,288,5e3,0,255,.05,4)})}function yC(n){return vi(n,256,384,e=>{e.fillStyle="#b5792f",e.fillRect(0,0,256,384),Io(e,256,384,5e3,30,255,.16,4),e.strokeStyle="#3a1a18",e.lineWidth=12,e.strokeRect(16,16,224,352),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#3a1a18",e.font="800 60px Rubik, system-ui, sans-serif",e.fillText("WELCOME",256/2,290,196);for(const t of[84,172])e.fillStyle="#fff6e4",e.beginPath(),e.arc(t,104,36,0,Math.PI*2),e.fill(),e.fillStyle="#3a1a18",e.beginPath(),e.arc(t,92,15,0,Math.PI*2),e.fill()})}const _v=[16774089,16766826,16777215,16751994],SC=[16762173,16738901,5951594,5929215,16777215,16748484],MC=[16777215,16049919],ra=[14203274,15850676,11569760],xv=3.2,EC=["","","","MOON HOG!","MOONSTRUCK!","LUNATIC!"],wC=["Someone","Someone and Someone Else","Someone and Someone Else","Everyone","Everyone","Everyone, and a candle,"],ah={sky:new Oe(3479871),haze:new Oe(4858704)},yv={sky:new Oe(6953014),haze:new Oe(10104896)};function TC(n){const e=new fm,t=ah.sky.clone(),i=new cm(4858704,30,82);e.background=t,e.fog=i,e.environment=AR(n.renderer),e.environmentIntensity=.26;const r=new jn(58,16/9,.1,130);e.add(new Ty(16767424,6961766,.42));const s=new Kd(16771532,1.25);s.position.set(-5,14,7),s.target.position.set(0,0,-5),s.castShadow=!0;const o=n.quality==="high"?2048:1024;s.shadow.mapSize.set(o,o),s.shadow.camera.left=-13,s.shadow.camera.right=13,s.shadow.camera.top=17,s.shadow.camera.bottom=-13,s.shadow.camera.near=1,s.shadow.camera.far=42,s.shadow.bias=-6e-4,s.shadow.normalBias=.03,e.add(s,s.target);const a=new Ry(16777215,0,20,1.5);e.add(a);const l=hC(n),u=dC(n),f=l.clone();f.repeat.set(5,3);const h=VR(e,{floor:fC(n),paper:vC(n),plaster:u,threads:l}),c=new jR,p=new UR,g=new OR(e,p.candles.length,u,_C(n)),S=XR(),_=uv(vv(n,!1),u,!1),d=uv(vv(n,!0),u,!0),m=new YR(e,S,_,d,l),y=rC(pC(n),l),x=tC({shirt:mC(n),threads:f,hide:u,moon:S,paper:_,gilt:d}),E=lC(f,u,gC(n),hu(n,"SOMEONE")),w=new GR(f,u,[hu(n,"SOMEONE ELSE"),hu(n,"EVERYONE"),hu(n,"A CANDLE")]),v=new WR(e,yC(n),f),M=aC(e,xC(n),f),R=new $R(e,n),A=new sC(e,n,u);e.add(y.group,x.group,E.group,E.braid,w.group);const C=cC(n),D=new qR(n);let B="show",N=0,F=0,W=0,H=0,X=0,z=9,$=0,J=0,ve=!1,Ie=0,ee=0,ae=0,Se=0,pe=0,we=4,De=0,ht=!1,Ge=0,Ke=0,Ve="pull";const se=new U;let _e=!1;const fe=new U,he=new U,Me=new U,qe=new U(0,1.5,-4),Re={x:0,y:0,urgency:0,hop:!1,teach:!0,device:"keyboard"},Ze=()=>Math.floor(N+Math.min(c.time,Gi)*LR),We=(G,L)=>{n.reducedMotion||(a.color.set(G),a.intensity=34*L,Ke=Math.max(Ke,L))},nt=(G,L,V,j,me)=>{N+=G,R.show(L,"#ffc53d",fe.set(V,j,.4),me)},O=()=>{n.hud.objective(jo[pe].goal),n.hud.meter("balance","Balance",yn(1-c.lean,0,1)),n.hud.counter("time","Seconds",String(Math.max(0,Math.ceil(Gi-c.time))).padStart(2,"0")),n.hud.counter("moons","Moons",String(F)),n.hud.counter("score","Score",Ze().toLocaleString("en-US"))},Tt=G=>{if(G==="pull"){C.play("pull",1+w.pulling),D.shout(w.pulling>1?"HEEEAVE!":"HEAVE!","hot"),ae=.6+w.pulling*.12,Ve="pull",We(16742986,.55+w.pulling*.06);return}if(C.play(G==="buck"?"land":G),G==="dodge"&&($+=1,nt(ev,`+${ev}`,c.x-2.3,2.2,.7),D.shout("NICE TRY!","gold"),We(9109424,.7)),G==="save"&&(nt(tv,`+${tv}`,c.x+2.3,2.2,.7),D.shout("STILL ON!","gold"),We(16769162,.5)),G==="hop"&&(D.shout("YEEHAW!"),We(16773312,.35)),G==="edge"&&(ae=Math.max(ae,.5),A.burst(fe.set(Math.sign(c.x)*5.4,.4,0),ra,12,4,.16,!1)),G==="buck"&&c.time>Ra)for(const L of[-1,1])A.burst(fe.set(c.x+L*1.1,1.7+c.hop,-2.5),MC,4,3,.2,!0);(G==="land"||G==="crash")&&A.burst(fe.set(c.x,.2,.4),ra,G==="crash"?26:10,G==="crash"?5:3,.16,!1)},$e=()=>{if(pe+1<jo.length&&c.time>=jo[pe+1].at){pe+=1;const V=jo[pe];D.caption(V.caption,pe%2?"gold":"hot"),C.play(V.noise),ae=Math.max(ae,.9),We(16765040,1),V.at===Ra&&A.burst(fe.set(c.x,.6,0),ra,40,7,.24,!1)}for(const V of w.landed)C.play("thump"),ae=Math.max(ae,.7),A.burst(V,ra,12,4,.18,!1);w.landed.length=0;const G=Math.ceil(Gi-c.time);G<we&&G>=1&&(we=G,D.caption(String(G),"gold",.8),C.play("tick",G));const L=Jf(Ze());L>De&&(De=L,n.hud.say(`You are now: ${Ca[De].title}`,1.8),C.play("rank"))},pt=G=>{let L=0;for(const V of p.candles){const j=c.distance-V.at-G;V.falling>bo*.7&&Math.abs(j)<1.9&&(L=Math.max(L,Math.cos(j/1.9*Math.PI/2)*1.7))}return L},Te=()=>{B="thrown",J=0,_e=!1,x.group.getWorldPosition(fe),y.group.remove(x.group),e.add(x.group),x.group.position.copy(fe),se.set(c.leanX*4+c.slide*.4,5.2,-c.leanY*3),C.play("fall"),D.caption("AAAAAH!","hot",.9),We(16732472,1)},at=(G,L,V,j)=>{Se+=G;const me=B==="show"?0:ku(c.time);y.shape(c,L,me,G),B!=="thrown"&&(x.group.position.set(0,y.seat,y.seatZ),x.ride(c,G,j)),E.act(c,V,G,pt(E.group.position.z),y.ring),w.act(c,V,G,E,pt),v.draw(G,B!=="show"&&c.time>ml),M(c.distance,Se,B==="ride"?c.jerk:0),R.step(G),Ke*=1-yt(5,G),a.intensity*=1-yt(7,G),a.position.set(c.x,4.6+c.hop,2);const ue=B==="show"?0:Sn((c.time-Ra)/14);t.lerpColors(ah.sky,yv.sky,ue),i.color.lerpColors(ah.haze,yv.haze,ue),h(c.distance);const I=B==="thrown"||B==="tamed"?Sn(J/.7):0;g.draw(p.candles,c.distance,G,n.reducedMotion,I,Ke),m.draw(p.moons,c.distance,G,I,me*nv),A.step(G,c.speed)},Le=(G,L)=>{const V=Sn((1.25-r.aspect)/.7),j=B==="show"?0:ku(c.time)*1.5;if(B==="show"){const q=n.reducedMotion?0:Math.sin(Se*.35)*.7;Me.set(et(3.5,4.5,V)+q,et(3,5,V),et(-12.4,-16,V)),he.set(et(2.5,-.2,V),et(1.6,8,V),-3)}else if(B==="thrown"){const q=x.group.position;Me.set(yn(q.x*.75,-3.2,3.2),3.5,q.z+et(7.2,8.8,V)),he.set(q.x*.8-et(2.4,0,V)*Sn(J),et(.9,5.6,V*Sn(J-.7)),q.z-2.4)}else if(B==="tamed"){const q=Sn(J/1.6);Me.set(c.x+et(.6,1.2,V)*q,et(4,5.9,V),et(7,8.8,V)),he.set(c.x-et(4.2,0,V)*q,et(1.7,et(1.2,5.8,q),V),et(-3,-3.4,V))}else Me.set(c.x*et(.86,.92,V),et(5,5.9,V)+c.hop*.25+j*.95,et(7.4,8.8,V)+c.windup*.3+j),he.set(c.x*et(.82,.92,V),et(1.5,1.2,V)+c.hop*.2,et(-4,-3.4,V));const me=L?1:yt(B==="ride"?9:3.4,G);r.position.lerp(Me,me),qe.lerp(he,me),ae*=1-yt(7,G);const I=et(58,72,V)+(n.reducedMotion?0:(B==="ride"?c.level*5+Qd(c.time)*5:0)+c.jerk*3);Math.abs(r.fov-I)>.05&&(r.fov=I,r.updateProjectionMatrix()),r.lookAt(qe),!n.reducedMotion&&B==="ride"&&(r.rotateZ(-c.leanX*.05+Math.sin(Se*47)*ae*.012),r.rotateX(Math.sin(Se*53)*ae*.01))},Xe=G=>{Re.device=G,Re.teach=c.time<12,Re.x=0,Re.y=0,Re.urgency=0;const L=Math.abs(c.leanX);c.lean>.52?L>Math.abs(c.leanY)?(Re.x=-Math.sign(c.leanX),Re.urgency=c.lean):c.leanY<0&&(Re.y=1,Re.urgency=c.lean):c.windup>.08&&c.hop<=0&&(Re.x=c.side,Re.y=c.side===0?1:0,Re.urgency=.3),Re.hop=c.hop<=0&&p.danger(c)<.62},P=(G,L)=>{Ie=yn(Ie+L.look.x*xv,-1,1)*Math.exp(-G*1.5),ee=yn(ee+L.look.y*xv,-1,1)*Math.exp(-G*1.5);const V=yn(L.move.x+Ie,-1,1),j=yn(L.move.y+ee,-1,1);c.step(G,V,j,L.pressed("jump"));for(const I of c.events)Tt(I);c.events.length=0;const me=p.topple(G,c);me&&(C.play("creak"),D.shout(me>1?"DOMINOES!":"TIMBER!","hot"));for(const I of p.candles)I.falling>bo&&!I.passed&&(I.passed=!0,C.play("thud"),ae=.8,fe.set(I.side*Sm*.25,.3,c.distance-I.at),A.burst(fe,I.colour==="green"?[2076235,8380554]:[14689850,16747136],20,5,.2,!1));p.struck(c)&&(c.crash(),c.events.length=0,Tt("crash"),Ve="candle",W=0,ae=1.4,Ge=.09,We(16724e3,1),D.caption("BONK!","hot",.8)),z+=G,z>PR&&(W=0),W===0&&(X=0);const ue=p.grab(c);if(ue){F+=1,W=Math.min(CR,W+1),H=Math.max(H,W),z=0;const I=(ue.gold?RR:bR)*W,q=ue.y+ku(c.time)*nv;nt(I,W>1?`+${I} x${W}`:`+${I}`,ue.x,q+.5,.75+W*.12),We(ue.gold?16758062:16773296,.3+W*.08),x.wear(ue.gold),C.play(ue.gold?"gold":"moon",W),A.burst(fe.set(ue.x,q,0),_v,12+W*5,4,.17,!0);const oe=EC[W];oe&&W>X&&D.shout(oe,"gold"),X=W}if($e(),p.furnish(c),c.off){Te();return}c.time>=Gi&&(B="tamed",J=0,N+=NR,C.play("win"),D.caption("GOOD RUG!","gold",.9),We(16765040,1),A.burst(fe.set(c.x,3,-1),SC,130,9,.2,!0))},T=G=>{const L=x.group;se.y-=15*G,L.position.addScaledVector(se,G),L.position.x=yn(L.position.x,-4.9,4.9),L.position.y<.38&&(L.position.y=.38,_e||(_e=!0,C.play("splat"),ae=1,A.burst(fe.copy(L.position),ra,34,5,.2,!1),A.burst(fe,_v,Math.min(40,F*5),5,.24,!0)),se.y=Math.abs(se.y)>3?-se.y*.32:0,se.x*=1-yt(5,G),se.z*=1-yt(5,G));const V=yt(_e?12:4,G);L.rotation.x+=(-Math.PI/2-.12-(_e?0:1.2)-L.rotation.x)*V,L.rotation.z+=((_e?-Math.sign(c.leanX)*.35:L.rotation.z)-L.rotation.z)*V,_e?L.rotation.y+=(Math.round(L.rotation.y/(Math.PI*2))*Math.PI*2-L.rotation.y)*V:L.rotation.y+=G*7,x.tumble(G,_e?Math.max(0,1-(J-.8)*1.4):1)},K=()=>{if(ve)return;ve=!0,D.clear();const G=B==="tamed",L=Ze(),V=Math.min(Gi,c.time);n.end({won:G,title:Ca[Jf(L)].title,reason:G?"Thirty seconds on a wild rug. Everyone needs a lie down.":`${Ve==="candle"?"You met a candle.":"You got the floor."} ${wC[pe]} got the rug.`,results:[{label:"Time on the rug",value:`${V.toFixed(1)} s`},{label:"Paper moons",value:String(F)},{label:"Best moon streak",value:`x${H}`},{label:"Pulls hopped",value:String($)}]})},le=G=>{if(J+=G,!ht&&J>.95&&(ht=!0,D.caption(`${Ca[Jf(Ze())].title.toUpperCase()}!`,"gold",3),C.play("rank")),c.jerk*=1-yt(4,G),c.windup*=1-yt(8,G),c.bump*=1-yt(6,G),c.hop=Math.max(0,c.hop-G*4),c.speed*=1-yt(B==="thrown"?3.2:2.6,G),c.distance+=c.speed*G,c.phase+=G*(B==="thrown"?9:5*Math.exp(-J*2)),B==="tamed")c.leanX*=1-yt(5,G),c.leanY*=1-yt(5,G),c.slide*=1-yt(5,G),at(G,Math.max(.12,1-J*1.6),"flop",Sn(J*2));else{T(G),at(G,.8,"gloat",0);const L=Math.min(26,J*J*3.2);y.group.position.z-=L,E.group.position.z-=L,E.braid.position.z-=L,w.group.position.z-=L}C.update(G,c.level,.1,0,0,0)};let re=null;const de=new ce;let Ee="";const ne=G=>{if(n.quality==="low"){G.render(e,r);return}G.getDrawingBufferSize(de),re||(re=new SR(G,new Fn(de.x,de.y,{type:Un,samples:4})),re.setPixelRatio(1),re.addPass(new ER(e,r)),re.addPass(new Ao(new ce(de.x/2,de.y/2),.32,.5,1.6)),re.addPass(new MR));const L=`${de.x}x${de.y}`;L!==Ee&&(Ee=L,re.setSize(de.x,de.y)),re.render()},ie=()=>{y.group.add(x.group),x.sit(),E.home(),w.home(),v.clear(),R.clear(),c.reset(),c.distance=0,p.reset(0)};return ie(),c.speed=4,at(.016,1,"haul",0),Le(0,!0),{scene:e,camera:r,start(){const G=B==="show";ie(),B="ride",N=0,F=0,W=0,H=0,z=9,$=0,J=0,ve=!1,Ie=0,ee=0,ae=0,Ve="pull",pe=0,we=4,De=0,X=0,ht=!1,Ge=0,Ke=0,a.intensity=0,D.clear(),O(),at(.016,1,"haul",0),Le(0,!G||n.reducedMotion),C.play("start"),D.caption(jo[0].caption,"cream",1.4)},update(G,L){const V=Ge>0?G*.12:G;Ge-=G,B==="ride"&&(P(V,L),O()),B==="ride"?(at(V,1,"haul",0),C.update(V,c.level,.5,yn(c.speed/13,0,1),yn(c.lean,0,1),Qd(c.time)),Xe(L.device),D.draw(V,Re)):(le(V),D.draw(V,null),J>(B==="tamed"?2.5:2.2)&&K()),Le(V,!1)},idle(G){B==="thrown"||B==="tamed"?le(G):(B==="ride"&&(D.clear(),ie(),B="show"),c.phase+=G*6,c.distance+=c.speed*G,c.speed=4,c.leanX=Math.sin(Se*1.3)*.22,c.leanY=Math.sin(Se*.9)*.1,c.windup=0,c.jerk*=1-yt(5,G),c.hop=0,c.bump=0,c.x*=1-yt(2,G),p.furnish(c),at(G,1,"haul",0),C.update(G,0,.22,.25,0,0)),Le(G,!1)},render:ne,snapshot(){return{score:Ze(),progress:yn(c.time/Gi,0,1),health:B==="thrown"?0:yn(1-c.lean,0,1),stats:{speed:Math.round(c.speed*10)/10,lean:Math.round(c.leanX*100),pitch:Math.round(c.leanY*100),lane:Math.round(c.x*100)/100,pull:c.windup>0?c.side:0,combo:W,moons:F,pulls:c.pulls,hopped:$,act:pe,pullers:1+w.pulling}}}}}const AC={title:"Rug Rodeo",tagline:"Someone wants this rug back",briefing:"Lean to stay on while Someone tries to pull the rug out from under you. Grab paper moons, dodge the falling candles, and last 30 seconds.",theme:{accent:"#ffc53d",ink:"#fff4d6",surface:"#2a1030"},actions:{jump:"Yeehaw"},setup:TC},bC=["primary","secondary","jump","dash","use"],Sv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Mv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},du={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},RC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},lh=56,CC=.16;class PC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,lh);this.stickVector={x:s/a*(l/lh),y:-o/a*(l/lh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)du[g]&&a.add(du[g]);for(const g of this.tapped)du[g]&&a.add(du[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const S=E=>Math.abs(g.axes[E]??0)>CC?g.axes[E]:0,_=S(0),d=S(1),m=S(2),y=S(3);let x=_!==0||d!==0||m!==0||y!==0;i+=_,r-=d,s+=m*2.6*e,o-=y*1.8*e;for(const[E,w]of Object.entries(RC))(c=g.buttons[Number(E)])!=null&&c.pressed&&(a.add(w),x=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),x&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const LC=[],uh={items:LC},Ev=uh==null?void 0:uh.items,Em=(Array.isArray(Ev)?Ev:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),NC=new Set(Em.map(n=>n.id)),wv=Em.some(n=>n.kind==="coin"),pu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},IC={low:1,medium:1.5,high:2},DC={low:1e6,medium:16e5,high:16e5},ep=new Set,Cn=n=>(n&&ep.size<4e3&&ep.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...ep],writable:!1,configurable:!1});function Ce(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function UC(n,e){var ue;await vS();let t={...pu},i={},r=0;try{const I=JSON.parse(mn.loadSaved()||"{}");if(I&&typeof I=="object"){const q=I.settings||{};t={volume:typeof q.volume=="number"?Math.min(1,Math.max(0,q.volume)):pu.volume,sensitivity:typeof q.sensitivity=="number"?Math.min(3,Math.max(.2,q.sensitivity)):pu.sensitivity,invertY:q.invertY===!0,quality:["low","medium","high"].includes(q.quality)?q.quality:pu.quality,reducedMotion:typeof q.reducedMotion=="boolean"?q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},I.store&&typeof I.store=="object"&&(i=I.store),typeof I.best=="number"&&Number.isFinite(I.best)&&(r=Math.max(0,Math.floor(I.best)))}}catch{}const s=()=>mn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ce("canvas",{id:"toki-view",tabindex:0}),f=Ce("canvas",{id:"toki-hud-canvas"}),h=Ce("div",{class:"toki-objective"}),c=Ce("div",{class:"toki-meters"}),p=Ce("div",{class:"toki-counters"}),g=Ce("div",{class:"toki-say",role:"status"}),S=Ce("div",{class:"toki-crosshair",hidden:!0}),_=Ce("div",{class:"toki-say-room"},[g]),d=Ce("div",{id:"toki-hud"},[h,c,p,_,S]),m=Ce("div",{class:"toki-safe"}),y=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),x=Ce("div",{class:"toki-touch-buttons",hidden:!0}),E=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>We()}),w=Ce("div",{id:"toki-screen",hidden:!0}),v=Ce("div",{id:"toki-shell"},[u,f,d,y,x,E,w,m]);v.style.setProperty("--accent",n.theme.accent),v.style.setProperty("--ink",n.theme.ink),v.style.setProperty("--surface",n.theme.surface),e.replaceChildren(v),document.title=n.title;const M=new mR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=Hx,M.toneMapping=kc,M.info.autoReset=!1;let R=1,A=0,C=!1;const D=()=>{const I=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),q=Math.sqrt(DC[t.quality]/I),oe=Math.min(window.devicePixelRatio||1,IC[t.quality],q)*R;Math.abs(oe-M.getPixelRatio())>.01&&M.setPixelRatio(oe)};D();const B=new AudioContext,N=B.createGain(),F=B.createAnalyser();F.fftSize=512,N.gain.value=t.volume,N.connect(F),F.connect(B.destination);const W=new Float32Array(F.fftSize);let H=0;const X=new Map,z=new Map;let $=0,J=null,ve=!1;const Ie=[],ee=()=>{const I=v.getBoundingClientRect(),q=e.clientWidth||1,oe=e.clientHeight||1,Y=ai=>{const xi=ai.getBoundingClientRect();return xi.width<1||xi.height<1?null:Object.freeze({left:Math.floor(xi.left-I.left),top:Math.floor(xi.top-I.top),right:Math.ceil(xi.right-I.left),bottom:Math.ceil(xi.bottom-I.top)})},ge=window.getComputedStyle(m),Fe=ai=>Math.max(0,Math.round(parseFloat(ai)||0)),ye=Object.freeze({top:Fe(ge.paddingTop),right:Fe(ge.paddingRight),bottom:Fe(ge.paddingBottom),left:Fe(ge.paddingLeft)}),it=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),At=Y(h),Lt=Y(c),Ht=Y(p),An=Y(_),$n=Y(x),Zi=Y(E);let Fi=ye.left,Gt=ye.top,Kn=q-ye.right,_i=oe-ye.bottom;for(const ai of[At,Zi,Ht,Lt,An])ai&&(ai.top+ai.bottom<oe?Gt=Math.max(Gt,ai.bottom):_i=Math.min(_i,ai.top));return $n&&$n.top<_i&&$n.bottom>Gt&&(($n.left-Fi)*(_i-Gt)>=(Kn-Fi)*($n.top-Gt)?Kn=Math.min(Kn,$n.left):_i=$n.top),Kn=Math.max(Fi,Kn),_i=Math.max(Gt,_i),Object.freeze({width:q,height:oe,shape:it==="upright"||it==="short"?it:"wide",touch:!E.hidden,inset:ye,objective:At,meters:Lt,counters:Ht,say:An,actions:$n,pause:Zi,free:Object.freeze({left:Fi,top:Gt,right:Kn,bottom:_i})})},ae={layout(){return J??(J=ee())},onLayout(I){typeof I=="function"&&Ie.length<8&&Ie.push(I)},objective(I){h.textContent!==I&&(J=null),h.textContent=Cn(I),h.hidden=!I},meter(I,q,oe){let Y=X.get(I);if(oe===null){Y==null||Y.row.remove(),X.delete(I),J=null;return}if(!Y){J=null;const ge=Ce("div",{class:"toki-meter-fill"}),Fe=Ce("div",{class:"toki-meter"},[Ce("span",{text:Cn(q)}),Ce("div",{class:"toki-meter-track"},[ge])]);c.append(Fe),Y={row:Fe,fill:ge},X.set(I,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,oe))*100)}%`},counter(I,q,oe){let Y=z.get(I);if(oe===null){Y==null||Y.row.remove(),z.delete(I),J=null;return}if(!Y){J=null;const ge=Ce("strong"),Fe=Ce("div",{class:"toki-counter"},[Ce("span",{text:Cn(q)}),ge]);p.append(Fe),Y={row:Fe,value:ge},z.set(I,Y)}Y.value.textContent!==oe&&((Y.value.textContent||"").length!==oe.length&&(J=null),Y.value.textContent=Cn(oe))},say(I,q=4){g.textContent=Cn(I),g.hidden=!I,J=null,window.clearTimeout($),I&&($=window.setTimeout(()=>{g.hidden=!0,J=null},q*1e3))},crosshair(I){S.hidden=!I},canvas:f},Se=()=>{var I;ae.objective("");for(const q of[...X.keys()])ae.meter(q,"",null);for(const q of[...z.keys()])ae.counter(q,"",null);ae.say(""),ae.crosshair(!1),(I=f.getContext("2d"))==null||I.clearRect(0,0,f.width,f.height)};let pe=a?"preview":"title",we=!1,De={title:"",reason:"",results:[],newBest:!1};const ht=(I,q)=>typeof I=="string"||typeof I=="number"?String(I).replace(/\s+/g," ").trim().slice(0,q):"",Ge={renderer:M,audio:{ctx:B,out:N},hud:ae,owns:I=>NC.has(I)&&mn.owns(I),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(I,q){const oe=document.createElement("canvas");return oe.width=Math.max(1,Math.min(4096,Math.floor(I))),oe.height=Math.max(1,Math.min(4096,Math.floor(q))),oe},end(I){if(pe!=="playing")return;pe="ended",we=!!(I!=null&&I.won),Ve.releaseAll(),fe();const q=Math.max(0,Math.floor(he.snapshot().score||0)),oe=(Array.isArray(I==null?void 0:I.results)?I.results:[]).slice(0,6).map(ge=>({label:ht(ge==null?void 0:ge.label,24),value:ht(ge==null?void 0:ge.value,24)})).filter(ge=>ge.label&&ge.value),Y=q>r;Y&&(r=q,s()),De={title:ht(I==null?void 0:I.title,40),reason:ht(I==null?void 0:I.reason,160),results:oe,newBest:Y},mn.gameOver(q,we),le("ended")},store:{get:I=>i[I],set(I,q){I.length>32||Object.keys(i).length>=16&&!(I in i)||(i[I]=typeof q=="string"?q.slice(0,120):q,s())}}};if(a){const I=(o.get("preview")||"").split(",").filter(Boolean);mn.setOwnedForPreview(I),d.hidden=!0;const q=new fm;q.background=new Oe(1645345),q.add(new Ty(14673663,2105898,1.1));const oe=new Kd(16777215,2.4);oe.position.set(3,5,4),oe.castShadow=!0,q.add(oe);const Y=new Kd(10467327,1.2);Y.position.set(-4,2,-3),q.add(Y);const ge=new Tn(new dm(1.6,48),new xc({color:2369070,roughness:.9}));ge.rotation.x=-Math.PI/2,ge.receiveShadow=!0,q.add(ge);const Fe=n.preview?n.preview(Ge,I):new Wn,ye=new Qr().setFromObject(Fe),it=ye.getSize(new U),At=ye.getCenter(new U),Lt=1.5/Math.max(it.x,it.y,it.z,.001),Ht=new Wn;Fe.position.sub(At),Ht.add(Fe),Ht.scale.setScalar(Lt),Ht.position.y=it.y*Lt/2+.02,q.add(Ht);const An=new jn(38,1,.1,50);An.position.set(2.1,1.5,2.6),An.lookAt(0,.7,0);const $n=()=>{const Gt=e.clientWidth||1,Kn=e.clientHeight||1;M.setSize(Gt,Kn,!1),An.aspect=Gt/Kn,An.updateProjectionMatrix()};new ResizeObserver($n).observe(e),$n();let Zi=0;const Fi=Gt=>{l||(Ht.rotation.y=Gt*6e-4),M.info.reset(),M.render(q,An),Zi+=1,mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Zi,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:vu,audioPeak:0,camera:[An.position.x,An.position.y,An.position.z],yaw:0,pitch:0,device:"keyboard"}),Zi===3&&mn.ready(),window.requestAnimationFrame(Fi)};window.requestAnimationFrame(Fi);return}const Ke=bC.filter(I=>typeof n.actions[I]=="string"),Ve=new PC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{pe==="playing"?We():pe==="paused"&&$e==="pause"&&nt()},onTouch:()=>{pt=!0,Te()},onStick:I=>{y.hidden=!I,I&&(y.style.left=`${I.x}px`,y.style.top=`${I.y}px`,y.firstElementChild.style.transform=`translate(${I.dx}px, ${I.dy}px)`)}});for(const I of Ke){const q=Ce("button",{type:"button",class:`toki-touch toki-touch-${I}`,text:Cn(n.actions[I])}),oe=Y=>ge=>{ge.preventDefault(),Ve.setTouchAction(I,Y)};q.addEventListener("pointerdown",oe(!0));for(const Y of["pointerup","pointercancel","pointerleave"])q.addEventListener(Y,oe(!1));x.append(q)}let se=!1;const _e=()=>{var I;if(Ve.device==="keyboard")try{const q=u.requestPointerLock();(I=q==null?void 0:q.catch)==null||I.call(q,()=>{})}catch{}},fe=()=>{document.pointerLockElement&&document.exitPointerLock(),se=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?se=!0:se&&pe==="playing"&&(se=!1,We())}),document.addEventListener("visibilitychange",()=>{document.hidden&&pe==="playing"&&We()}),u.addEventListener("pointerdown",I=>{window.focus(),pe==="playing"&&I.pointerType==="mouse"&&_e()});const he=n.setup(Ge),Me={};for(const I of n.options||[])Me[I.id]=((ue=I.choices[0])==null?void 0:ue.id)??"";let qe=0,Re=0;const Ze=()=>{Se(),Ve.releaseAll(),he.start({...Me}),qe=0,Re=0,H=0,pe="playing",le(null),B.resume(),mn.gameplayStart(),_e(),C=!1,A=0},We=()=>{pe==="playing"&&(pe="paused",Ve.releaseAll(),fe(),B.suspend(),le("pause"))},nt=()=>{pe==="paused"&&(pe="playing",le(null),B.resume(),_e())},O=()=>{Se(),pe="title",B.resume(),le("title")};mn.onPause(()=>We()),mn.onContinue(()=>{pe!=="ended"||we||!wv||!he.resume||(Ve.releaseAll(),he.resume(),pe="playing",le(null),B.resume())}),window.addEventListener("keydown",I=>{I.code!=="Enter"||I.repeat||$e!=="title"&&$e!=="ended"&&$e!=="pause"||(I.preventDefault(),$e==="pause"?nt():Ze())});const Tt=I=>{var q;I&&(window.parent===window||(q=navigator.userActivation)!=null&&q.hasBeenActive)&&I.focus({preventScroll:!0})};let $e=null,pt=!1;function Te(){const I=pt&&$e===null;x.hidden===I&&(J=null,ve=!0),x.hidden=!I,E.hidden=!I}let at="title";const Le=(I,q,oe,Y=!1)=>Ce("button",{id:I,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:q,onclick:oe}),Xe=(I,q,oe,Y)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:I}),Ce("div",{class:"toki-segmented",role:"group","aria-label":I},q.map(ge=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(oe()===ge.id),text:ge.label,onclick:()=>{Y(ge.id),le($e)}})))]),P=(I,q,oe,Y,ge,Fe)=>{const ye=Ce("input",{type:"range",min:q,max:oe,step:Y,value:ge,"aria-label":I,oninput:()=>{Fe(Number(ye.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:I}),ye])},T=(I,q,oe)=>{const Y=Ce("input",{type:"checkbox","aria-label":I,oninput:()=>{oe(Y.checked),s()}});return Y.checked=q,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:I}),Y])},K=()=>Em.length>0&&mn.hasStore()?Le("toki-store","Store",()=>mn.openStore()):null;function le(I){if($e=I,Te(),w.hidden=I===null,w.dataset.screen=I??"",d.hidden=pe!=="playing"&&pe!=="paused",J=null,I===null){w.replaceChildren(),Tt(u);return}let q;if(I==="title")q=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Cn(n.title)}),Ce("p",{class:"toki-tagline",text:Cn(n.tagline)}),Ce("p",{class:"toki-briefing",text:Cn(n.briefing)}),...(n.options||[]).map(oe=>Xe(Cn(oe.label),oe.choices.map(Y=>({id:Y.id,label:Cn(Y.label)})),()=>Me[oe.id],Y=>{Me[oe.id]=Y})),Ce("div",{class:"toki-row"},[Le("toki-play","Play",Ze,!0),K(),Le("toki-settings","Settings",()=>{at="title",le("settings")}),Le("toki-controls","Controls",()=>{at="title",le("controls")})])]);else if(I==="pause")q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[Le("toki-resume","Resume",nt,!0),K(),Le("toki-settings","Settings",()=>{at="pause",le("settings")}),Le("toki-controls","Controls",()=>{at="pause",le("controls")}),Le("toki-restart","Restart",Ze),Le("toki-title","Quit to title",O)])]);else if(I==="ended"){const oe=Math.max(0,Math.floor(he.snapshot().score||0)),Y=ge=>ge.toLocaleString("en-US");q=Ce("div",{class:`toki-panel toki-ended ${we?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:we?"Run complete":"Run over"}),Ce("h2",{text:Cn(De.title)||(we?"You made it":"Not this time")}),De.reason?Ce("p",{class:"toki-briefing",text:Cn(De.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:Y(oe)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:De.newBest?"New best":"Best"}),Ce("strong",{text:Y(Math.max(r,oe))})])]),De.results.length?Ce("dl",{class:"toki-results"},De.results.flatMap(ge=>[Ce("dt",{text:Cn(ge.label)}),Ce("dd",{text:Cn(ge.value)})])):null,Ce("div",{class:"toki-row"},[Le("toki-again","Play again",Ze,!0),!we&&wv&&he.resume&&mn.hasContinue()?Le("toki-continue","Continue",()=>mn.offerContinue()):null,K(),Le("toki-title","Title",O)])])}else if(I==="settings")q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,oe=>{t.volume=oe,N.gain.value=oe}),P("Look sensitivity",.2,3,.1,t.sensitivity,oe=>{t.sensitivity=oe}),T("Invert look up and down",t.invertY,oe=>{t.invertY=oe}),Xe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,oe=>{t.quality=oe,M.shadowMap.enabled=oe!=="low",R=1,C=!1,A=0,D(),s()}),T("Reduce motion",t.reducedMotion,oe=>{t.reducedMotion=oe}),Ce("div",{class:"toki-row"},[Le("toki-back","Back",()=>le(at),!0)])]);else{const oe=[["Move",Sv[0][1],"Left stick"],["Look",Sv[1][1],"Right stick"],...Ke.map(Y=>[n.actions[Y],Mv[Y].keyboard,Mv[Y].controller]),["Pause","Esc or P","Start"]];q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},oe.map(([Y,ge,Fe])=>Ce("tr",{},[Ce("th",{text:Y}),Ce("td",{text:ge}),Ce("td",{text:Fe})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[Le("toki-back","Back",()=>le(at),!0)])])}w.replaceChildren(q),w.scrollTop=0,Tt(q.querySelector(".toki-primary"))}const re=()=>{var oe;const I=e.clientWidth||1,q=e.clientHeight||1;D(),M.setSize(I,q,!1),he.camera.aspect=I/q,he.camera.updateProjectionMatrix(),f.width=I,f.height=q,J=null,ve=!0,(oe=he.resize)==null||oe.call(he,I,q)};new ResizeObserver(re).observe(e),re();const de=new U,Ee=new U;let ne=vu;const ie=()=>{const I=he.scene,q={...vu,environment:I.environment!==null,fog:I.fog!==null,post:typeof he.render=="function"};return I.traverseVisible(oe=>{if(oe instanceof Gc){q.lights+=1,oe.castShadow&&(q.shadowLights+=1);return}if(!(oe instanceof Tn))return;q.meshes+=1,oe.castShadow&&(q.casters+=1);const Y=Array.isArray(oe.material)?oe.material[0]:oe.material;Y&&(Y instanceof xc?(q.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(q.textured+=1),(Y.bumpMap||Y.normalMap)&&(q.relief+=1),(q.environment||Y.envMap)&&(q.reflecting+=1)):Y instanceof pw||Y instanceof dw||Y instanceof wg?(q.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(q.textured+=1),(Y.bumpMap||Y.normalMap)&&(q.relief+=1),!(Y instanceof wg)&&Y.envMap&&(q.reflecting+=1)):Y instanceof fl?q.unlit+=1:q.custom+=1)}),q},G=[];let L=performance.now(),V=0,j=0;const me=I=>{var At;const q=(I-L)/1e3;L=I;const oe=Math.min(Math.max(q,0),1/20);if(j+=1,ve){ve=!1;const Lt=ae.layout();for(const Ht of Ie)Ht(Lt)}pe==="playing"?(Ve.beginFrame(oe),he.update(oe,Ve),qe+=1,Re+=oe):(pe==="title"||pe==="ended")&&((At=he.idle)==null||At.call(he,oe)),M.info.reset(),he.render?he.render(M):M.render(he.scene,he.camera);const Y=q>.25;pe!=="paused"&&!Y&&(G.push(q),G.length>90&&G.shift());const ge=G.reduce((Lt,Ht)=>Lt+Ht,0)/Math.max(1,G.length),Fe=ge>0?1/ge:0;if(j%6===0&&B.state==="running"){F.getFloatTimeDomainData(W);let Lt=0;for(let Ht=0;Ht<W.length;Ht+=1)Lt+=W[Ht]*W[Ht];H=Math.max(H,Math.sqrt(Lt/W.length))}if(Y)V=0;else if(pe!=="paused"&&G.length>=45&&!C){if(A>0)Fe<A*1.1&&(C=!0,R=1,D(),G.length=0),A=0,V=0;else if(V=Fe<50?V+q:0,V>1.5&&R>.5){const Lt=R===1;Lt&&(A=Fe),R=Math.max(.5,R*(Lt?.7:.85)),D(),V=0,G.length=0}}(j===2||j%60===0)&&(ne=ie());const ye=he.snapshot();he.camera.getWorldPosition(Ee),he.camera.getWorldDirection(de);const it={phase:pe,score:Math.max(0,Math.floor(ye.score||0)),progress:Math.min(1,Math.max(0,ye.progress||0)),health:Math.min(1,Math.max(0,ye.health??1)),stats:ye.stats||{},tick:qe,runSeconds:Re,fps:Fe,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:ne,audioPeak:H,camera:[Ee.x,Ee.y,Ee.z],yaw:Math.atan2(de.x,de.z),pitch:Math.asin(Math.max(-1,Math.min(1,de.y))),device:Ve.device};mn.report(it),j===2&&mn.ready(),window.requestAnimationFrame(me)};le("title"),window.requestAnimationFrame(me)}function FC(){const n=pa.useRef(null),e=pa.useRef(!1);return pa.useEffect(()=>{e.current||!n.current||(e.current=!0,UC(AC,n.current))},[]),Fv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}zx(document.getElementById("root")).render(Fv.jsx(FC,{}));
