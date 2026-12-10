(function(){const window={matchMedia:()=>({matches:false}),addEventListener(){}},localStorage={getItem:()=>null,setItem(){},removeItem(){}};var Ra=Object.defineProperty;var La=(t,e,s)=>e in t?Ra(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var B=(t,e,s)=>La(t,typeof e!="symbol"?e+"":e,s);
var g0,L,$s,Es,xe,$t,Ns,Hs,D0,G1,w1,Os,vt,Q0,K0,t0={},s0=[],ja=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,w0=Array.isArray;function Me(t,e){for(var s in e)t[s]=e[s];return t}function It(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function za(t,e,s){var a,n,l,i={};for(l in e)l=="key"?a=e[l]:l=="ref"?n=e[l]:i[l]=e[l];if(arguments.length>2&&(i.children=arguments.length>3?g0.call(arguments,2):s),typeof t=="function"&&t.defaultProps!=null)for(l in t.defaultProps)i[l]===void 0&&(i[l]=t.defaultProps[l]);return Y1(t,i,a,n,null)}function Y1(t,e,s,a,n){var l={type:t,props:e,key:s,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:n??++$s,__i:-1,__u:0};return n==null&&L.vnode!=null&&L.vnode(l),l}function R(t){return t.children}function b1(t,e){this.props=t,this.context=e}function Qe(t,e){if(e==null)return t.__?Qe(t.__,t.__i+1):null;for(var s;e<t.__k.length;e++)if((s=t.__k[e])!=null&&s.__e!=null)return s.__e;return typeof t.type=="function"?Qe(t):null}function Ua(t){if(t.__P&&t.__d){var e=t.__v,s=e.__e,a=[],n=[],l=Me({},e);l.__v=e.__v+1,L.vnode&&L.vnode(l),gt(t.__P,l,e,t.__n,t.__P.namespaceURI,32&e.__u?[s]:null,a,s??Qe(e),!!(32&e.__u),n),l.__v=e.__v,l.__.__k[l.__i]=l,Us(a,l,n),e.__e=e.__=null,l.__e!=s&&Rs(l)}}function Rs(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(e){if(e!=null&&e.__e!=null)return t.__e=t.__c.base=e.__e}),Rs(t)}function Et(t){(!t.__d&&(t.__d=!0)&&xe.push(t)&&!a0.__r++||$t!=L.debounceRendering)&&(($t=L.debounceRendering)||Ns)(a0)}function a0(){try{for(var t,e=1;xe.length;)xe.length>e&&xe.sort(Hs),t=xe.shift(),e=xe.length,Ua(t)}finally{xe.length=a0.__r=0}}function Ls(t,e,s,a,n,l,i,o,c,u,f){var v,d,m,A,h,b,I=a&&a.__k||s0,y=e.length;for(c=Ga(s,e,I,c,y),v=0;v<y;v++)(m=s.__k[v])!=null&&(d=m.__i!=-1&&I[m.__i]||t0,m.__i=v,b=gt(t,m,d,n,l,i,o,c,u,f),A=m.__e,m.ref&&d.ref!=m.ref&&(d.ref&&wt(d.ref,null,m),f.push(m.ref,m.__c||A,m)),h==null&&A!=null&&(h=A),4&m.__u?(c=js(m,c,t),d.__e&&(d.__e=null)):typeof m.type=="function"&&b!==void 0?c=b:A&&(c=A.nextSibling),m.__u&=-7);return s.__e=h,c}function Ga(t,e,s,a,n){var l,i,o,c,u,f=s.length,v=f,d=0;for(t.__k=new Array(n),l=0;l<n;l++)(i=e[l])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=t.__k[l]=Y1(null,i,null,null,null):w0(i)?i=t.__k[l]=Y1(R,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=t.__k[l]=Y1(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):t.__k[l]=i,c=l+d,i.__=t,i.__b=t.__b+1,o=null,(u=i.__i=Ya(i,s,c,v))!=-1&&(v--,(o=s[u])&&(o.__u|=2)),o==null||o.__v==null?(u==-1&&(n>f?d--:n<f&&d++),typeof i.type!="function"&&(i.__u|=4)):u!=c&&(u==c-1?d--:u==c+1?d++:(u>c?d--:d++,i.__u|=4))):t.__k[l]=null;if(v)for(l=0;l<f;l++)(o=s[l])!=null&&(2&o.__u)==0&&(o.__e==a&&(a=Qe(o)),Ys(o,o));return a}function js(t,e,s){var a,n;if(typeof t.type=="function"){for(a=t.__k,n=0;a&&n<a.length;n++)a[n]&&(a[n].__=t,e=js(a[n],e,s));return e}t.__e!=e&&(e&&t.type&&!e.parentNode&&(e=Qe(t)),e=s.insertBefore(t.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Ya(t,e,s,a){var n,l,i,o=t.key,c=t.type,u=e[s],f=u!=null&&(2&u.__u)==0;if(u===null&&o==null||f&&o==u.key&&c==u.type)return s;if(a>(f?1:0)){for(n=s-1,l=s+1;n>=0||l<e.length;)if((u=e[i=n>=0?n--:l++])!=null&&(2&u.__u)==0&&o==u.key&&c==u.type)return i}return-1}function Nt(t,e,s){e[0]=="-"?t.setProperty(e,s??""):t[e]=s==null?"":typeof s!="number"||ja.test(e)?s:s+"px"}function j1(t,e,s,a,n){var l,i;e:if(e=="style")if(typeof s=="string")t.style.cssText=s;else{if(typeof a=="string"&&(t.style.cssText=a=""),a)for(e in a)s&&e in s||Nt(t.style,e,"");if(s)for(e in s)a&&s[e]==a[e]||Nt(t.style,e,s[e])}else if(e[0]=="o"&&e[1]=="n")l=e!=(e=e.replace(Os,"$1")),i=e.toLowerCase(),e=i in t||e=="onFocusOut"||e=="onFocusIn"?i.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+l]=s,s?a?s[w1]=a[w1]:(s[w1]=vt,t.addEventListener(e,l?K0:Q0,l)):t.removeEventListener(e,l?K0:Q0,l);else{if(n=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=s??"";break e}catch{}typeof s=="function"||(s==null||s===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&s==1?"":s))}}function Ht(t){return function(e){if(this.l){var s=this.l[e.type+t];if(e[G1]==null)e[G1]=vt++;else if(e[G1]<s[w1])return;return s(L.event?L.event(e):e)}}}function gt(t,e,s,a,n,l,i,o,c,u){var f,v,d,m,A,h,b,I,y,S,O,E,N,D,_,p,g=e.type;if(e.constructor!==void 0)return null;128&s.__u&&(c=!!(32&s.__u),l=[o=e.__e=s.__e]),(f=L.__b)&&f(e);e:if(typeof g=="function"){v=i.length;try{if(y=e.props,S=g.prototype&&g.prototype.render,O=(f=g.contextType)&&a[f.__c],E=f?O?O.props.value:f.__:a,s.__c?I=(d=e.__c=s.__c).__=d.__E:(S?e.__c=d=new g(y,E):(e.__c=d=new b1(y,E),d.constructor=g,d.render=Qa),O&&O.sub(d),d.state||(d.state={}),d.__n=a,m=d.__d=!0,d.__h=[],d._sb=[]),S&&d.__s==null&&(d.__s=d.state),S&&g.getDerivedStateFromProps!=null&&(d.__s==d.state&&(d.__s=Me({},d.__s)),Me(d.__s,g.getDerivedStateFromProps(y,d.__s))),A=d.props,h=d.state,d.__v=e,m)S&&g.getDerivedStateFromProps==null&&d.componentWillMount!=null&&d.componentWillMount(),S&&d.componentDidMount!=null&&d.__h.push(d.componentDidMount);else{if(S&&g.getDerivedStateFromProps==null&&y!==A&&d.componentWillReceiveProps!=null&&d.componentWillReceiveProps(y,E),e.__v==s.__v||!d.__e&&d.shouldComponentUpdate!=null&&d.shouldComponentUpdate(y,d.__s,E)===!1){e.__v!=s.__v&&(d.props=y,d.state=d.__s,d.__d=!1),e.__e=s.__e,e.__k=s.__k,e.__k.some(function(w){w&&(w.__=e)}),s0.push.apply(d.__h,d._sb),d._sb=[],d.__h.length&&i.push(d),o=Qe(s);break e}d.componentWillUpdate!=null&&d.componentWillUpdate(y,d.__s,E),S&&d.componentDidUpdate!=null&&d.__h.push(function(){d.componentDidUpdate(A,h,b)})}if(d.context=E,d.props=y,d.__P=t,d.__e=!1,N=L.__r,D=0,S)d.state=d.__s,d.__d=!1,N&&N(e),f=d.render(d.props,d.state,d.context),s0.push.apply(d.__h,d._sb),d._sb=[];else do d.__d=!1,N&&N(e),f=d.render(d.props,d.state,d.context),d.state=d.__s;while(d.__d&&++D<25);d.state=d.__s,d.getChildContext!=null&&(a=Me(Me({},a),d.getChildContext())),S&&!m&&d.getSnapshotBeforeUpdate!=null&&(b=d.getSnapshotBeforeUpdate(A,h)),_=f!=null&&f.type===R&&f.key==null?Gs(f.props.children):f,o=Ls(t,w0(_)?_:[_],e,s,a,n,l,i,o,c,u),d.base=e.__e,e.__u&=-161,d.__h.length&&i.push(d),I&&(d.__E=d.__=null)}catch(w){if(i.length=v,e.__v=null,c||l!=null){if(w.then){for(e.__u|=c?160:128;o&&o.nodeType==8&&o.nextSibling;)o=o.nextSibling;l!=null&&(l[l.indexOf(o)]=null),e.__e=o}else if(l!=null)for(p=l.length;p--;)It(l[p])}else e.__e=s.__e;e.__k==null&&(e.__k=s.__k||[]),w.then||zs(e),L.__e(w,e,s)}}else l==null&&e.__v==s.__v?(e.__k=s.__k,e.__e=s.__e):o=e.__e=Wa(s.__e,e,s,a,n,l,i,c,u);return(f=L.diffed)&&f(e),128&e.__u?void 0:o}function zs(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(zs))}function Us(t,e,s){for(var a=0;a<s.length;a++)wt(s[a],s[++a],s[++a]);L.__c&&L.__c(e,t),t.some(function(n){try{t=n.__h,n.__h=[],t.some(function(l){l.call(n)})}catch(l){L.__e(l,n.__v)}})}function Gs(t){return typeof t!="object"||t==null||t.__b>0?t:w0(t)?t.map(Gs):t.constructor!==void 0?null:Me({},t)}function Wa(t,e,s,a,n,l,i,o,c){var u,f,v,d,m,A,h,b=s.props||t0,I=e.props,y=e.type;if(y=="svg"?n="http://www.w3.org/2000/svg":y=="math"?n="http://www.w3.org/1998/Math/MathML":n||(n="http://www.w3.org/1999/xhtml"),l!=null){for(u=0;u<l.length;u++)if((m=l[u])&&"setAttribute"in m==!!y&&(y?m.localName==y:m.nodeType==3)){t=m,l[u]=null;break}}if(t==null){if(y==null)return document.createTextNode(I);t=document.createElementNS(n,y,I.is&&I),o&&(L.__m&&L.__m(e,l),o=!1),l=null}if(y==null)b===I||o&&t.data==I||(t.data=I);else{if(l=y=="textarea"&&I.defaultValue!=null?null:l&&g0.call(t.childNodes),!o&&l!=null)for(b={},u=0;u<t.attributes.length;u++)b[(m=t.attributes[u]).name]=m.value;for(u in b)m=b[u],u=="dangerouslySetInnerHTML"?v=m:u=="children"||u in I||u=="value"&&"defaultValue"in I||u=="checked"&&"defaultChecked"in I||j1(t,u,null,m,n);for(u in I)m=I[u],u=="children"?d=m:u=="dangerouslySetInnerHTML"?f=m:u=="value"?A=m:u=="checked"?h=m:o&&typeof m!="function"||b[u]===m||j1(t,u,m,b[u],n);if(f)o||v&&(f.__html==v.__html||f.__html==t.innerHTML)||(t.innerHTML=f.__html),e.__k=[];else if(v&&(t.innerHTML=""),Ls(e.type=="template"?t.content:t,w0(d)?d:[d],e,s,a,y=="foreignObject"?"http://www.w3.org/1999/xhtml":n,l,i,l?l[0]:s.__k&&Qe(s,0),o,c),l!=null)for(u=l.length;u--;)It(l[u]);o&&y!="textarea"||(u="value",y=="progress"&&A==null?t.removeAttribute("value"):A!=null&&(A!==t[u]||y=="progress"&&!A||y=="option"&&A!=b[u])&&j1(t,u,A,b[u],n),u="checked",h!=null&&h!=t[u]&&j1(t,u,h,b[u],n))}return t}function wt(t,e,s){try{if(typeof t=="function"){var a=typeof t.__u=="function";a&&t.__u(),a&&e==null||(t.__u=t(e))}else t.current=e}catch(n){L.__e(n,s)}}function Ys(t,e,s){var a,n;if(L.unmount&&L.unmount(t),(a=t.ref)&&(a.current&&a.current!=t.__e||wt(a,null,e)),(a=t.__c)!=null){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(l){L.__e(l,e)}a.base=a.__P=a.__n=null}if(a=t.__k)for(n=0;n<a.length;n++)a[n]&&Ys(a[n],e,s||typeof t.type!="function");s||It(t.__e),t.__c=t.__=t.__e=void 0}function Qa(t,e,s){return this.constructor(t,s)}function Ka(t,e,s){var a,n,l,i;e==document&&(e=document.documentElement),L.__&&L.__(t,e),n=(a=!1)?null:e.__k,l=[],i=[],gt(e,t=e.__k=za(R,null,[t]),n||t0,t0,e.namespaceURI,n?null:e.firstChild?g0.call(e.childNodes):null,l,n?n.__e:e.firstChild,a,i),Us(l,t,i),t.props.children=null}g0=s0.slice,L={__e:function(t,e,s,a){for(var n,l,i;e=e.__;)if((n=e.__c)&&!n.__)try{if((l=n.constructor)&&l.getDerivedStateFromError!=null&&(n.setState(l.getDerivedStateFromError(t)),i=n.__d),n.componentDidCatch!=null&&(n.componentDidCatch(t,a||{}),i=n.__d),i)return n.__E=n}catch(o){t=o}throw t}},$s=0,Es=function(t){return t!=null&&t.constructor===void 0},b1.prototype.setState=function(t,e){var s;s=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Me({},this.state),typeof t=="function"&&(t=t(Me({},s),this.props)),t&&Me(s,t),t!=null&&this.__v&&(e&&this._sb.push(e),Et(this))},b1.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),Et(this))},b1.prototype.render=R,xe=[],Ns=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Hs=function(t,e){return t.__v.__b-e.__v.__b},a0.__r=0,D0=Math.random().toString(8),G1="__d"+D0,w1="__a"+D0,Os=/(PointerCapture)$|Capture$/i,vt=0,Q0=Ht(!1),K0=Ht(!0);var Xa=0;function r(t,e,s,a,n,l){e||(e={});var i,o,c=e;if("ref"in c)for(o in c={},e)o=="ref"?i=e[o]:c[o]=e[o];var u={type:t,props:c,key:s,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Xa,__i:-1,__u:0,__source:n,__self:l};if(typeof t=="function"&&(i=t.defaultProps))for(o in i)c[o]===void 0&&(c[o]=i[o]);return L.vnode&&L.vnode(u),u}var X0,ne,T0,Ot,Rt=0,Ws=[],Q=L,Lt=Q.__b,jt=Q.__r,zt=Q.diffed,Ut=Q.__c,Gt=Q.unmount,Yt=Q.__;function Va(t,e){Q.__h&&Q.__h(ne,t,Rt||e),Rt=0;var s=ne.__H||(ne.__H={__:[],__h:[]});return t>=s.__.length&&s.__.push({}),s.__[t]}function Qs(t,e){var s=Va(X0++,7);return en(s.__H,e)&&(s.__=t(),s.__H=e,s.__h=t),s.__}function Ja(){for(var t;t=Ws.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(W1),e.__h.some(V0),e.__h=[]}catch(s){e.__h=[],Q.__e(s,t.__v)}}}Q.__b=function(t){ne=null,Lt&&Lt(t)},Q.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),Yt&&Yt(t,e)},Q.__r=function(t){jt&&jt(t),X0=0;var e=(ne=t.__c).__H;e&&(T0===ne?(e.__h=[],ne.__h=[],e.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})):(e.__h.some(W1),e.__h.some(V0),e.__h=[],X0=0)),T0=ne},Q.diffed=function(t){zt&&zt(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&(Ws.push(e)!==1&&Ot===Q.requestAnimationFrame||((Ot=Q.requestAnimationFrame)||Za)(Ja)),e.__H.__.some(function(s){s.u&&(s.__H=s.u,s.u=void 0)})),T0=ne=null},Q.__c=function(t,e){e.some(function(s){try{s.__h.some(W1),s.__h=s.__h.filter(function(a){return!a.__||V0(a)})}catch(a){e.some(function(n){n.__h&&(n.__h=[])}),e=[],Q.__e(a,s.__v)}}),Ut&&Ut(t,e)},Q.unmount=function(t){Gt&&Gt(t);var e,s=t.__c;s&&s.__H&&(s.__H.__.some(function(a){try{W1(a)}catch(n){e=n}}),s.__H=void 0,e&&Q.__e(e,s.__v))};var Wt=typeof requestAnimationFrame=="function";function Za(t){var e,s=function(){clearTimeout(a),Wt&&cancelAnimationFrame(e),setTimeout(t)},a=setTimeout(s,35);Wt&&(e=requestAnimationFrame(s))}function W1(t){var e=ne,s=t.__c;typeof s=="function"&&(t.__c=void 0,s()),ne=e}function V0(t){var e=ne;t.__c=t.__(),ne=e}function en(t,e){return!t||t.length!==e.length||e.some(function(s,a){return s!==t[a]})}var tn=Symbol.for("preact-signals");function b0(){if(Se>1)Se--;else{var t,e=!1;for((function(){var n=r0;for(r0=void 0;n!==void 0;){var l=n.S;if(l.v===n.v)for(var i=l.t;i!==void 0;i=i.x)i.i===n.i&&(i.i=l.i);n=n.o}})();k1!==void 0;){var s=k1;for(k1=void 0,n0++;s!==void 0;){var a=s.u;if(s.u=void 0,s.f&=-3,!(8&s.f)&&Xs(s))try{s.c()}catch(n){e||(t=n,e=!0)}s=a}}if(n0=0,Se--,e)throw t}}function sn(t){if(Se>0)return t();J0=++an,Se++;try{return t()}finally{b0()}}var y1,G=void 0;function y0(t){var e=G,s=y1;G=void 0,y1=void 0;try{return t()}finally{G=e,y1=s}}var k1=void 0,Se=0,n0=0,an=0,J0=0,r0=void 0,l0=0;function Ks(t){if(G!==void 0){var e=t.n;if(e===void 0||e.t!==G)return e={i:0,S:t,p:G.s,n:void 0,t:G,e:void 0,x:void 0,r:e},G.s!==void 0&&(G.s.n=e),G.s=e,t.n=e,32&G.f&&t.S(e),e;if(e.i===-1)return e.i=0,e.n!==void 0&&(e.n.p=e.p,e.p!==void 0&&(e.p.n=e.n),e.p=G.s,e.n=void 0,G.s.n=e,G.s=e),e}}function Z(t,e){this.v=t,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=e?.watched,this.Z=e?.unwatched,this.name=e?.name}Z.prototype.brand=tn;Z.prototype.h=function(){return!0};Z.prototype.S=function(t){var e=this,s=this.t;s!==t&&t.e===void 0&&(t.x=s,this.t=t,s!==void 0?s.e=t:y0(function(){var a;(a=e.W)==null||a.call(e)}))};Z.prototype.U=function(t){var e=this;if(this.t!==void 0){var s=t.e,a=t.x;s!==void 0&&(s.x=a,t.e=void 0),a!==void 0&&(a.e=s,t.x=void 0),t===this.t&&(this.t=a,a===void 0&&y0(function(){var n;(n=e.Z)==null||n.call(e)}))}};Z.prototype.subscribe=function(t){var e=this;return H1(function(){var s=e.value;y0(function(){return t(s)})},{name:"sub"})};Z.prototype.valueOf=function(){return this.value};Z.prototype.toString=function(){return this.value+""};Z.prototype.toJSON=function(){return this.value};Z.prototype.peek=function(){var t=this;return y0(function(){return t.value})};Object.defineProperty(Z.prototype,"value",{get:function(){var t=Ks(this);return t!==void 0&&(t.i=this.i),this.v},set:function(t){if(t!==this.v){if(n0>100)throw new Error("Cycle detected");(function(s){Se!==0&&n0===0&&s.l!==J0&&(s.l=J0,r0={S:s,v:s.v,i:s.i,o:r0})})(this),this.v=t,this.i++,l0++,Se++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{b0()}}}});function C(t,e){return new Z(t,e)}function Xs(t){for(var e=t.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function Vs(t){for(var e=t.s;e!==void 0;e=e.n){var s=e.S.n;if(s!==void 0&&(e.r=s),e.S.n=e,e.i=-1,e.n===void 0){t.s=e;break}}}function Js(t){for(var e=t.s,s=void 0;e!==void 0;){var a=e.p;e.i===-1?(e.S.U(e),a!==void 0&&(a.n=e.n),e.n!==void 0&&(e.n.p=a)):s=e,e.S.n=e.r,e.r!==void 0&&(e.r=void 0),e=a}t.s=s}function Ze(t,e){Z.call(this,void 0,e),this.x=t,this.s=void 0,this.g=l0-1,this.f=4}Ze.prototype=new Z;Ze.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===l0))return!0;if(this.g=l0,this.f|=1,this.i>0&&!Xs(this))return this.f&=-2,!0;var t=G;try{Vs(this),G=this;var e=this.x();(16&this.f||this.v!==e||this.i===0)&&(this.v=e,this.f&=-17,this.i++)}catch(s){this.v=s,this.f|=16,this.i++}return G=t,Js(this),this.f&=-2,!0};Ze.prototype.S=function(t){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}Z.prototype.S.call(this,t)};Ze.prototype.U=function(t){if(this.t!==void 0&&(Z.prototype.U.call(this,t),this.t===void 0)){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}};Ze.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var t=this.t;t!==void 0;t=t.x)t.t.N()}};Object.defineProperty(Ze.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var t=Ks(this);if(this.h(),t!==void 0&&(t.i=this.i),16&this.f)throw this.v;return this.v}});function te(t,e){return new Ze(t,e)}function Zs(t){var e=t.m;if(t.m=void 0,typeof e=="function"){Se++;var s=G;G=void 0;try{e()}catch(a){throw t.f&=-2,t.f|=8,bt(t),a}finally{G=s,b0()}}}function bt(t){for(var e=t.s;e!==void 0;e=e.n)e.S.U(e);t.x=void 0,t.s=void 0,Zs(t)}function nn(t){if(G!==this)throw new Error("Out-of-order effect");Js(this),G=t,this.f&=-2,8&this.f&&bt(this),b0()}function h1(t,e){this.x=t,this.m=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=e?.name,y1&&y1.push(this)}h1.prototype.c=function(){var t=this.S();try{if(8&this.f||this.x===void 0)return;var e=this.x();typeof e=="function"&&(this.m=e)}finally{t()}};h1.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,Zs(this),Vs(this),Se++;var t=G;return G=this,nn.bind(this,t)};h1.prototype.N=function(){2&this.f||(this.f|=2,this.u=k1,k1=this)};h1.prototype.d=function(){this.f|=8,1&this.f||bt(this)};h1.prototype.dispose=function(){this.d()};function H1(t,e){var s=new h1(t,e);try{s.c()}catch(n){throw s.d(),n}var a=s.d.bind(s);return a[Symbol.dispose]=a,a}var ea,z1,rn=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__,ta=[];H1(function(){ea=this.N})();function m1(t,e){L[t]=e.bind(null,L[t]||function(){})}function i0(t){if(z1){var e=z1;z1=void 0,e()}z1=t&&t.S()}function sa(t){var e=this,s=t.data,a=on(s);a.name="ReactiveDom",a.value=s;var n=Qs(function(){for(var o=e,c=e.__v;c=c.__;)if(c.__c){c.__c.__$f|=4;break}var u=te(function(){var m=a.value.value;return m===0?0:m===!0?"":m||""}),f=te(function(){return!Array.isArray(u.value)&&!Es(u.value)}),v=H1(function(){if(this.N=aa,f.value){var m=u.value;o.__v&&o.__v.__e&&o.__v.__e.nodeType===3&&(o.__v.__e.data=m)}}),d=e.__$u.d;return e.__$u.d=function(){v(),d.call(this)},[f,u]},[]),l=n[0],i=n[1];return l.value?i.peek():i.value}sa.displayName="ReactiveTextNode";Object.defineProperties(Z.prototype,{constructor:{configurable:!0,value:void 0},type:{configurable:!0,value:sa},props:{configurable:!0,get:function(){var t=this;return{data:{get value(){return t.value}}}}},__b:{configurable:!0,value:1}});m1("__b",function(t,e){if(typeof e.type=="string"){var s,a=e.props;for(var n in a)if(n!=="children"){var l=a[n];l instanceof Z&&(s||(e.__np=s={}),s[n]=l,a[n]=l.peek())}}t(e)});m1("__r",function(t,e){if(t(e),e.type!==R){i0();var s,a=e.__c;a&&(a.__$f&=-2,(s=a.__$u)===void 0&&(a.__$u=s=(function(n,l){var i;return H1(function(){i=this},{name:l}),i.c=n,i})((function(n){return function(){var l;rn&&((l=this.y)==null||l.call(this)),n.__$f|=1,n.setState({})}})(a),typeof e.type=="function"?e.type.displayName||e.type.name:""))),i0(s)}});m1("__e",function(t,e,s,a){i0(),t(e,s,a)});m1("diffed",function(t,e){i0();var s;if(typeof e.type=="string"&&(s=e.__e)){var a=e.__np,n=e.props,l=s.U;if(l)for(var i in l){var o=l[i];o===void 0||a&&i in a||(o.d(),l[i]=void 0)}if(a){l||(l={},s.U=l);for(var c in a){var u=l[c],f=a[c];u===void 0?(u=ln(s,c,f,n),l[c]=u):u.o(f,n)}}}t(e)});function ln(t,e,s,a){var n=e in t&&t.ownerSVGElement===void 0,l=C(s);return{o:function(i,o){l.value=i,a=o},d:H1(function(){this.N=aa;var i=l.value.value;a[e]!==i&&(a[e]=i,n?t[e]=i:i!=null&&(i!==!1||e[4]==="-")?t.setAttribute(e,i):t.removeAttribute(e))})}}m1("unmount",function(t,e){if(typeof e.type=="string"){var s=e.__e;if(s){var a=s.U;if(a){s.U=void 0;for(var n in a){var l=a[n];l&&l.d()}}}var i=e.__np;if(i){var o=e.props;for(var c in i)o[c]=i[c]}e.__np=void 0}else{var u=e.__c;if(u){var f=u.__$u;f&&(u.__$u=void 0,f.d())}}t(e)});m1("__h",function(t,e,s,a){a<3&&(e.__$f|=2),t(e,s,a)});b1.prototype.shouldComponentUpdate=function(t,e){if(this.__R)return!0;var s=this.__$u,a=s&&s.s!==void 0;for(var n in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var l=2&this.__$f;if(!(a||l||4&this.__$f)||1&this.__$f)return!0}else if(!(a||4&this.__$f)||3&this.__$f)return!0;for(var i in t)if(i!=="__source"&&t[i]!==this.props[i])return!0;for(var o in this.props)if(!(o in t))return!0;return!1};function on(t,e){return Qs(function(){return C(t,e)},[])}var dn=function(t){queueMicrotask(function(){queueMicrotask(t)})};function un(){sn(function(){for(var t;t=ta.shift();)ea.call(t)})}function aa(){ta.push(this)===1&&(L.requestAnimationFrame||dn)(un)}
const solverJsonAWDB='{"150103":{"teacherId":23101,"teacherName":"魁拔","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[10501],"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：每有一件相邻金系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[10501,10502],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻金系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【蕴金戒】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[10501,10503],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻金系法宝攻防血增加15%"}},"missingEffects":[]},"150104":{"teacherId":24101,"teacherName":"杨戬","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[1045,10101],"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：每有一件相邻金系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":6,"attr":2004,"value":1500,"excludeSource":true},{"form":6,"attr":2005,"value":1500,"excludeSource":true},{"form":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有枪法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【蕴金戒】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":1,"attr":2004,"value":1500,"excludeSource":true},{"element":1,"attr":2005,"value":1500,"excludeSource":true},{"element":1,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有金属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150105":{"teacherId":23102,"teacherName":"夜游仙","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[10701],"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：每有一件相邻金系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[10701,10702],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻金系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【蕴金戒】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[10701,10703],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻金系法宝攻防血增加15%"}},"missingEffects":[]},"150106":{"teacherId":24102,"teacherName":"酒剑仙","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[1065,10301],"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：每有一件相邻金系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":2,"attr":2004,"value":1500,"excludeSource":true},{"form":2,"attr":2005,"value":1500,"excludeSource":true},{"form":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有剑法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【蕴金戒】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":1,"attr":2004,"value":1500,"excludeSource":true},{"element":1,"attr":2005,"value":1500,"excludeSource":true},{"element":1,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有金属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150107":{"teacherId":23103,"teacherName":"邓婵玉","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[10801],"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：每有一件相邻金系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[10801,10802],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻金系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【蕴金戒】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[10801,10803],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻金系法宝攻防血增加15%"}},"missingEffects":[]},"150108":{"teacherId":24103,"teacherName":"白虎","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[1085,10401],"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：每有一件相邻金系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":7,"attr":2004,"value":1500,"excludeSource":true},{"form":7,"attr":2005,"value":1500,"excludeSource":true},{"form":7,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有刀法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【蕴金戒】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":1,"attr":2004,"value":1500,"excludeSource":true},{"element":1,"attr":2005,"value":1500,"excludeSource":true},{"element":1,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有金属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150109":{"teacherId":22101,"teacherName":"大鹏","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【蕴金戒】"},"5":{"baseBonus":{},"skillIds":[10901],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻金系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150110":{"teacherId":22102,"teacherName":"亢金龙","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【蕴金戒】"},"5":{"baseBonus":{},"skillIds":[11001],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻金系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150203":{"teacherId":23201,"teacherName":"刑天","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[20601],"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：每有一件相邻木系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[20601,20602],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻木系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【枯荣种】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[20601,20603],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻木系法宝攻防血增加15%"}},"missingEffects":[]},"150204":{"teacherId":24201,"teacherName":"句芒","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[2045,20101],"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：每有一件相邻木系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":2,"attr":2004,"value":1500,"excludeSource":true},{"form":2,"attr":2005,"value":1500,"excludeSource":true},{"form":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有剑法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【枯荣种】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":2,"attr":2004,"value":1500,"excludeSource":true},{"element":2,"attr":2005,"value":1500,"excludeSource":true},{"element":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有木属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150205":{"teacherId":23203,"teacherName":"瓶灵","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[21001],"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：每有一件相邻木系法宝给本法宝提供30%生命值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[21001,21002],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻木系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【枯荣种】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[21001,21003],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻木系法宝攻防血增加15%"}},"missingEffects":[]},"150206":{"teacherId":24203,"teacherName":"蛊神","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[2085,20501],"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：每有一件相邻木系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":4,"attr":2004,"value":1500,"excludeSource":true},{"form":4,"attr":2005,"value":1500,"excludeSource":true},{"form":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有异法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【枯荣种】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":2,"attr":2004,"value":1500,"excludeSource":true},{"element":2,"attr":2005,"value":1500,"excludeSource":true},{"element":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有木属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150207":{"teacherId":23202,"teacherName":"七色鹿","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[20801],"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：每有一件相邻木系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[20801,20802],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻木系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【枯荣种】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[20801,20803],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻木系法宝攻防血增加15%"}},"missingEffects":[]},"150208":{"teacherId":24202,"teacherName":"灵山巫祖","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[2065,20301],"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：每有一件相邻木系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":3,"attr":2004,"value":1500,"excludeSource":true},{"form":3,"attr":2005,"value":1500,"excludeSource":true},{"form":3,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有乐法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【枯荣种】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":2,"attr":2004,"value":1500,"excludeSource":true},{"element":2,"attr":2005,"value":1500,"excludeSource":true},{"element":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有木属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150209":{"teacherId":22201,"teacherName":"木吒","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【枯荣种】"},"5":{"baseBonus":{},"skillIds":[21101],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻木系法宝给本法宝提供120%生命值加成"}},"missingEffects":[]},"150210":{"teacherId":22202,"teacherName":"韩湘子","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【枯荣种】"},"5":{"baseBonus":{},"skillIds":[21201],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻木系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150303":{"teacherId":23301,"teacherName":"洛神","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[30601],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[30601,30602],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻水系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[30601,30603],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻水系法宝攻防血增加15%"}},"missingEffects":[]},"150304":{"teacherId":24301,"teacherName":"嫦娥","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[3045,30101],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":2,"attr":2004,"value":1500,"excludeSource":true},{"form":2,"attr":2005,"value":1500,"excludeSource":true},{"form":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有剑法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":3,"attr":2004,"value":1500,"excludeSource":true},{"element":3,"attr":2005,"value":1500,"excludeSource":true},{"element":3,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有水属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150305":{"teacherId":23302,"teacherName":"玄女","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[30801],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供10%护盾值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[30801,30802],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻水系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[30801,30803],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻水系法宝攻防血增加15%"}},"missingEffects":[]},"150306":{"teacherId":24302,"teacherName":"姜子牙","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[3065,30301],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":5,"attr":2004,"value":1500,"excludeSource":true},{"form":5,"attr":2005,"value":1500,"excludeSource":true},{"form":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有御法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":3,"attr":2004,"value":1500,"excludeSource":true},{"element":3,"attr":2005,"value":1500,"excludeSource":true},{"element":3,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有水属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150307":{"teacherId":23303,"teacherName":"龙女","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[31001],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供75%防御加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[31001,31002],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻水系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[31001,31003],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻水系法宝攻防血增加15%"}},"missingEffects":[]},"150308":{"teacherId":24303,"teacherName":"玄冥","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[3085,30501],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":8,"attr":2004,"value":1500,"excludeSource":true},{"form":8,"attr":2005,"value":1500,"excludeSource":true},{"form":8,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有锤法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":3,"attr":2004,"value":1500,"excludeSource":true},{"element":3,"attr":2005,"value":1500,"excludeSource":true},{"element":3,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有水属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150309":{"teacherId":22301,"teacherName":"谛听","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【流水散】"},"5":{"baseBonus":{},"skillIds":[31101],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻水系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150310":{"teacherId":22302,"teacherName":"冰夷","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【流水散】"},"5":{"baseBonus":{},"skillIds":[31201],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻水系法宝给本法宝提供120%生命值加成"}},"missingEffects":[]},"150403":{"teacherId":23401,"teacherName":"燧人氏","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[40601],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[40601,40602],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻火系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[40601,40603],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻火系法宝攻防血增加15%"}},"missingEffects":[]},"150404":{"teacherId":24401,"teacherName":"妲己","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[4065,40101],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":4,"attr":2004,"value":1500,"excludeSource":true},{"form":4,"attr":2005,"value":1500,"excludeSource":true},{"form":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有异法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":4,"attr":2004,"value":1500,"excludeSource":true},{"element":4,"attr":2005,"value":1500,"excludeSource":true},{"element":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有火属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150405":{"teacherId":23402,"teacherName":"日游仙","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[40801],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[40801,40802],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻火系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[40801,40803],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻火系法宝攻防血增加15%"}},"missingEffects":[]},"150406":{"teacherId":24402,"teacherName":"朱雀","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[4045,40301],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":7,"attr":2004,"value":1500,"excludeSource":true},{"form":7,"attr":2005,"value":1500,"excludeSource":true},{"form":7,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有刀法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":4,"attr":2004,"value":1500,"excludeSource":true},{"element":4,"attr":2005,"value":1500,"excludeSource":true},{"element":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有火属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150407":{"teacherId":23403,"teacherName":"焰中仙","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[41001],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[41001,41002],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻火系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[41001,41003],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻火系法宝攻防血增加15%"}},"missingEffects":[]},"150408":{"teacherId":24403,"teacherName":"祝融","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[4085,40501],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":3,"attr":2004,"value":1500,"excludeSource":true},{"form":3,"attr":2005,"value":1500,"excludeSource":true},{"form":3,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有乐法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":4,"attr":2004,"value":1500,"excludeSource":true},{"element":4,"attr":2005,"value":1500,"excludeSource":true},{"element":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有火属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150409":{"teacherId":22401,"teacherName":"赤烟驹","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【炎脉髓】"},"5":{"baseBonus":{},"skillIds":[41101],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻火系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150410":{"teacherId":22402,"teacherName":"天照","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【炎脉髓】"},"5":{"baseBonus":{},"skillIds":[41201],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻火系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150503":{"teacherId":23501,"teacherName":"柳土獐","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[50501],"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：每有一件相邻土系法宝给本法宝提供75%防御加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[50501,50502],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻土系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【玄黄令】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[50501,50503],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻土系法宝攻防血增加15%"}},"missingEffects":[]},"150504":{"teacherId":24501,"teacherName":"土地","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[5045,50101],"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：每有一件相邻土系法宝给本法宝提供100%防御加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":8,"attr":2004,"value":1500,"excludeSource":true},{"form":8,"attr":2005,"value":1500,"excludeSource":true},{"form":8,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有锤法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【玄黄令】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":5,"attr":2004,"value":1500,"excludeSource":true},{"element":5,"attr":2005,"value":1500,"excludeSource":true},{"element":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有土属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150505":{"teacherId":23503,"teacherName":"土行孙","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[50701],"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：每有一件相邻土系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[50701,50702],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻土系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【玄黄令】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[50701,50703],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻土系法宝攻防血增加15%"}},"missingEffects":[]},"150506":{"teacherId":24502,"teacherName":"女娲","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[5065,50301],"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：每有一件相邻土系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":5,"attr":2004,"value":1500,"excludeSource":true},{"form":5,"attr":2005,"value":1500,"excludeSource":true},{"form":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有御法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【玄黄令】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":5,"attr":2004,"value":1500,"excludeSource":true},{"element":5,"attr":2005,"value":1500,"excludeSource":true},{"element":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有土属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150507":{"teacherId":23502,"teacherName":"夸父","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[50801],"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：每有一件相邻土系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[50801,50802],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻土系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【玄黄令】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[50801,50803],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻土系法宝攻防血增加15%"}},"missingEffects":[]},"150508":{"teacherId":24503,"teacherName":"泰山府君","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[5085,50401],"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：每有一件相邻土系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":9,"attr":2004,"value":1500,"excludeSource":true},{"form":9,"attr":2005,"value":1500,"excludeSource":true},{"form":9,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有幡法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【玄黄令】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":5,"attr":2004,"value":1500,"excludeSource":true},{"element":5,"attr":2005,"value":1500,"excludeSource":true},{"element":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有土属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150509":{"teacherId":22501,"teacherName":"山鬼","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【玄黄令】"},"5":{"baseBonus":{},"skillIds":[50901],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻土系法宝给本法宝提供200%防御加成"}},"missingEffects":[]},"150510":{"teacherId":22502,"teacherName":"石敢当","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【玄黄令】"},"5":{"baseBonus":{},"skillIds":[51001],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻土系法宝给本法宝提供200%防御加成"}},"missingEffects":[]},"150603":{"teacherId":23601,"teacherName":"雷兽","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[60501],"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：每有一件相邻雷系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[60501,60502],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻雷系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【雷灵珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[60501,60503],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻雷系法宝攻防血增加15%"}},"missingEffects":[]},"150604":{"teacherId":24601,"teacherName":"申公豹","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[6025,60101],"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：每有一件相邻雷系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":6,"attr":2004,"value":1500,"excludeSource":true},{"form":6,"attr":2005,"value":1500,"excludeSource":true},{"form":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有枪法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【雷灵珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":6,"attr":2004,"value":1500,"excludeSource":true},{"element":6,"attr":2005,"value":1500,"excludeSource":true},{"element":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有雷属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150605":{"teacherId":23602,"teacherName":"碧霄","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[60701],"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：每有一件相邻雷系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[60701,60702],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻雷系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【雷灵珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[60701,60703],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻雷系法宝攻防血增加15%"}},"missingEffects":[]},"150606":{"teacherId":24602,"teacherName":"电母","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[6065,60301],"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：每有一件相邻雷系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":3,"attr":2004,"value":1500,"excludeSource":true},{"form":3,"attr":2005,"value":1500,"excludeSource":true},{"form":3,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有乐法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【雷灵珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":6,"attr":2004,"value":1500,"excludeSource":true},{"element":6,"attr":2005,"value":1500,"excludeSource":true},{"element":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有雷属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150607":{"teacherId":23603,"teacherName":"李天王","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[60801],"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：每有一件相邻雷系法宝给本法宝提供30%生命值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[60801,60802],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻雷系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【雷灵珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[60801,60803],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻雷系法宝攻防血增加15%"}},"missingEffects":[]},"150608":{"teacherId":24603,"teacherName":"雷声天尊","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[6085,60401],"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：每有一件相邻雷系法宝给本法宝提供10%护盾值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":9,"attr":2004,"value":1500,"excludeSource":true},{"form":9,"attr":2005,"value":1500,"excludeSource":true},{"form":9,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有幡法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【雷灵珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":6,"attr":2004,"value":1500,"excludeSource":true},{"element":6,"attr":2005,"value":1500,"excludeSource":true},{"element":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有雷属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150609":{"teacherId":22601,"teacherName":"辛环","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【雷灵珠】"},"5":{"baseBonus":{},"skillIds":[60901],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻雷系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150610":{"teacherId":22602,"teacherName":"妙音天","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【雷灵珠】"},"5":{"baseBonus":{},"skillIds":[61001],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻雷系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150703":{"teacherId":23701,"teacherName":"夜叉","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[70401],"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：每有一件相邻邪系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[70401,70402],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻邪系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【邪源珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[70401,70403],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻邪系法宝攻防血增加15%"}},"missingEffects":[]},"150704":{"teacherId":24701,"teacherName":"罗喉","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[7045,70101],"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：每有一件相邻邪系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":6,"attr":2004,"value":1500,"excludeSource":true},{"form":6,"attr":2005,"value":1500,"excludeSource":true},{"form":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有枪法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【邪源珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":7,"attr":2004,"value":1500,"excludeSource":true},{"element":7,"attr":2005,"value":1500,"excludeSource":true},{"element":7,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有邪属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150705":{"teacherId":23702,"teacherName":"画皮","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[70501],"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：每有一件相邻邪系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[70501,70502],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻邪系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【邪源珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[70501,70503],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻邪系法宝攻防血增加15%"}},"missingEffects":[]},"150706":{"teacherId":24702,"teacherName":"羲和与望舒","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[7065,70201],"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：每有一件相邻邪系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":7,"attr":2004,"value":1500,"excludeSource":true},{"form":7,"attr":2005,"value":1500,"excludeSource":true},{"form":7,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有刀法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【邪源珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":7,"attr":2004,"value":1500,"excludeSource":true},{"element":7,"attr":2005,"value":1500,"excludeSource":true},{"element":7,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有邪属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150707":{"teacherId":23703,"teacherName":"白无常","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[70601],"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：每有一件相邻邪系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[70601,70602],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻邪系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【邪源珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[70601,70603],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻邪系法宝攻防血增加15%"}},"missingEffects":[]},"150708":{"teacherId":24703,"teacherName":"北阴","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[7085,70301],"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：每有一件相邻邪系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":9,"attr":2004,"value":1500,"excludeSource":true},{"form":9,"attr":2005,"value":1500,"excludeSource":true},{"form":9,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有幡法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【邪源珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":7,"attr":2004,"value":1500,"excludeSource":true},{"element":7,"attr":2005,"value":1500,"excludeSource":true},{"element":7,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有邪属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150709":{"teacherId":22701,"teacherName":"罗刹","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【邪源珠】"},"5":{"baseBonus":{},"skillIds":[70701],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻邪系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150710":{"teacherId":22702,"teacherName":"桃妖","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【邪源珠】"},"5":{"baseBonus":{},"skillIds":[70801],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻邪系法宝给本法宝提供40%攻击力加成"}},"missingEffects":[]},"150803":{"teacherId":23801,"teacherName":"姬发","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[80501],"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：每有一件相邻体系法宝给本法宝提供30%生命值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[80501,80502],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻体系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【大力丸】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[80501,80503],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻体系法宝攻防血增加15%"}},"missingEffects":[]},"150804":{"teacherId":24801,"teacherName":"玄武","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[8025,80101],"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：每有一件相邻体系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":5,"attr":2004,"value":1500,"excludeSource":true},{"form":5,"attr":2005,"value":1500,"excludeSource":true},{"form":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有御法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【大力丸】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":8,"attr":2004,"value":1500,"excludeSource":true},{"element":8,"attr":2005,"value":1500,"excludeSource":true},{"element":8,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有体属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150805":{"teacherId":23803,"teacherName":"无艳","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[80701],"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：每有一件相邻体系法宝给本法宝提供75%防御加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[80701,80702],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻体系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【大力丸】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[80701,80703],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻体系法宝攻防血增加15%"}},"missingEffects":[]},"150806":{"teacherId":24803,"teacherName":"巨灵","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[8045,80301],"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：每有一件相邻体系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":8,"attr":2004,"value":1500,"excludeSource":true},{"form":8,"attr":2005,"value":1500,"excludeSource":true},{"form":8,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有锤法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【大力丸】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":8,"attr":2004,"value":1500,"excludeSource":true},{"element":8,"attr":2005,"value":1500,"excludeSource":true},{"element":8,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有体属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150807":{"teacherId":23802,"teacherName":"杜康","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[80801],"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：每有一件相邻体系法宝给本法宝提供30%生命值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[80801,80802],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻体系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【大力丸】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[80801,80803],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻体系法宝攻防血增加15%"}},"missingEffects":[]},"150808":{"teacherId":24802,"teacherName":"金刚手","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[8065,80401],"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：每有一件相邻体系法宝给本法宝提供60%生命值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":4,"attr":2004,"value":1500,"excludeSource":true},{"form":4,"attr":2005,"value":1500,"excludeSource":true},{"form":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有异法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【大力丸】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":8,"attr":2004,"value":1500,"excludeSource":true},{"element":8,"attr":2005,"value":1500,"excludeSource":true},{"element":8,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有体属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"150809":{"teacherId":22801,"teacherName":"哈将","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【大力丸】"},"5":{"baseBonus":{},"skillIds":[80901],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻体系法宝给本法宝提供120%生命值加成"}},"missingEffects":[]},"150810":{"teacherId":22802,"teacherName":"哼将","maxLevel":5,"levels":{"1":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：本法宝攻防血提升20%"},"2":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】"},"3":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"觉醒后本法宝攻防血提升30%（与其他觉醒效果叠加）"},"4":{"baseBonus":{},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【大力丸】"},"5":{"baseBonus":{},"skillIds":[81001],"globalBuffs":[],"description":"法宝觉醒后获得额外效果：每有一件相邻体系法宝给本法宝提供200%防御加成"}},"missingEffects":[]},"250103":{"teacherId":23104,"teacherName":"斗姆元君","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[10601],"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：每有一件相邻金系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[10601,10602],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻金系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【蕴金戒】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[10601,10603],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻金系法宝攻防血增加15%"}},"missingEffects":[]},"250104":{"teacherId":24104,"teacherName":"孙悟空","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[1046,10201],"globalBuffs":[],"description":"吞噬【蕴金戒】觉醒后获得效果：每有一件相邻金系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【蕴金戒】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":6,"attr":2004,"value":1500,"excludeSource":true},{"form":6,"attr":2005,"value":1500,"excludeSource":true},{"form":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有枪、斗法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【蕴金戒】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":1,"attr":2004,"value":1500,"excludeSource":true},{"element":1,"attr":2005,"value":1500,"excludeSource":true},{"element":1,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有金属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"250203":{"teacherId":23204,"teacherName":"若木","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[20701],"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：每有一件相邻木系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[20701,20702],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻木系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【枯荣种】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[20701,20703],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻木系法宝攻防血增加15%"}},"missingEffects":[]},"250204":{"teacherId":24204,"teacherName":"青帝","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[2046,20201],"globalBuffs":[],"description":"吞噬【枯荣种】觉醒后获得效果：每有一件相邻木系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【枯荣种】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":2,"attr":2004,"value":1500,"excludeSource":true},{"form":2,"attr":2005,"value":1500,"excludeSource":true},{"form":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有剑法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【枯荣种】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":2,"attr":2004,"value":1500,"excludeSource":true},{"element":2,"attr":2005,"value":1500,"excludeSource":true},{"element":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有木属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"250303":{"teacherId":23304,"teacherName":"鲲","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[30901],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供10%护盾值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[30901,30902],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻水系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[30901,30903],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻水系法宝攻防血增加15%"}},"missingEffects":[]},"250304":{"teacherId":24304,"teacherName":"共工","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[3065,30401],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供40%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":5,"attr":2004,"value":1500,"excludeSource":true},{"form":5,"attr":2005,"value":1500,"excludeSource":true},{"form":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有御法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":3,"attr":2004,"value":1500,"excludeSource":true},{"element":3,"attr":2005,"value":1500,"excludeSource":true},{"element":3,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有水属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"250305":{"teacherId":23305,"teacherName":"玉兔","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[31301],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[31301,31302],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻水系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[31301,31303],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻水系法宝攻防血增加15%"}}},"250306":{"teacherId":24305,"teacherName":"天蓬","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[3046,31401],"globalBuffs":[],"description":"吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【流水散】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":2,"attr":2004,"value":1500,"excludeSource":true},{"form":2,"attr":2005,"value":1500,"excludeSource":true},{"form":2,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有剑法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【流水散】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":3,"attr":2004,"value":1500,"excludeSource":true},{"element":3,"attr":2005,"value":1500,"excludeSource":true},{"element":3,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有水属性法宝攻防血提升15%（本法宝除外）"}}},"250403":{"teacherId":23404,"teacherName":"灶神","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[40701],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[40701,40702],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻火系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[40701,40703],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻火系法宝攻防血增加15%"}},"missingEffects":[]},"250404":{"teacherId":24404,"teacherName":"哪吒","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[4115,40201],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝提供1%汲取率"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":4,"attr":2004,"value":1500,"excludeSource":true},{"form":4,"attr":2005,"value":1500,"excludeSource":true},{"form":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有异法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":4,"attr":2004,"value":1500,"excludeSource":true},{"element":4,"attr":2005,"value":1500,"excludeSource":true},{"element":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有火属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"250405":{"teacherId":23405,"teacherName":"火麒麟","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[40901],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[40901,40902],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻火系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[40901,40903],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻火系法宝攻防血增加15%"}},"missingEffects":[]},"250406":{"teacherId":24405,"teacherName":"荧惑","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[4046,40401],"globalBuffs":[],"description":"吞噬【炎脉髓】觉醒后获得效果：每有一件相邻火系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【炎脉髓】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":7,"attr":2004,"value":1500,"excludeSource":true},{"form":7,"attr":2005,"value":1500,"excludeSource":true},{"form":7,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有刀法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【炎脉髓】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":4,"attr":2004,"value":1500,"excludeSource":true},{"element":4,"attr":2005,"value":1500,"excludeSource":true},{"element":4,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有火属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"250503":{"teacherId":23504,"teacherName":"大禹","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[50601],"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：每有一件相邻土系法宝给本法宝提供75%防御加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[50601,50602],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻土系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【玄黄令】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[50601,50603],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻土系法宝攻防血增加15%"}},"missingEffects":[]},"250504":{"teacherId":24504,"teacherName":"后土","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[5115,50201],"globalBuffs":[],"description":"吞噬【玄黄令】觉醒后获得效果：每有一件相邻土系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【玄黄令】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":8,"attr":2004,"value":1500,"excludeSource":true},{"form":8,"attr":2005,"value":1500,"excludeSource":true},{"form":8,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有锤法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【玄黄令】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":5,"attr":2004,"value":1500,"excludeSource":true},{"element":5,"attr":2005,"value":1500,"excludeSource":true},{"element":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有土属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"250603":{"teacherId":23604,"teacherName":"王灵官","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[60601],"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：每有一件相邻雷系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[60601,60602],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻雷系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【雷灵珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[60601,60603],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻雷系法宝攻防血增加15%"}},"missingEffects":[]},"250604":{"teacherId":24604,"teacherName":"玉枢雷","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[6045,60201],"globalBuffs":[],"description":"吞噬【雷灵珠】觉醒后获得效果：每有一件相邻雷系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【雷灵珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":6,"attr":2004,"value":1500,"excludeSource":true},{"form":6,"attr":2005,"value":1500,"excludeSource":true},{"form":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有枪法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【雷灵珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":6,"attr":2004,"value":1500,"excludeSource":true},{"element":6,"attr":2005,"value":1500,"excludeSource":true},{"element":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有雷属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"250703":{"teacherId":23704,"teacherName":"飞廉","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[71001],"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：每有一件相邻邪系法宝给本法宝提供30%攻击力加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[71001,71002],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻邪系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【邪源珠】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[71001,71003],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻邪系法宝攻防血增加15%"}},"missingEffects":[]},"250704":{"teacherId":24704,"teacherName":"蚩尤","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[7046,70901],"globalBuffs":[],"description":"吞噬【邪源珠】觉醒后获得效果：每有一件相邻邪系法宝给本法宝提供10%伤害加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【邪源珠】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":6,"attr":2004,"value":1500,"excludeSource":true},{"form":6,"attr":2005,"value":1500,"excludeSource":true},{"form":6,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有同形态法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后再额外返还一个【邪源珠】；本法宝攻防血提升30%"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":7,"attr":2004,"value":1500,"excludeSource":true},{"element":7,"attr":2005,"value":1500,"excludeSource":true},{"element":7,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有邪属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]},"250803":{"teacherId":23804,"teacherName":"武罗","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[80601],"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：每有一件相邻体系法宝给本法宝提供30%生命值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":[80601,80602],"globalBuffs":[],"description":"法宝觉醒后获得效果：使相邻体系法宝攻防血增加8%"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【大力丸】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":[80601,80603],"globalBuffs":[],"description":"法宝觉醒后原相邻效果强化：使相邻体系法宝攻防血增加15%"}},"missingEffects":[]},"250804":{"teacherId":24804,"teacherName":"执夷山主","maxLevel":5,"levels":{"1":{"baseBonus":{},"skillIds":[8105,80201],"globalBuffs":[],"description":"吞噬【大力丸】觉醒后获得效果：每有一件相邻体系法宝给本法宝提供10%护盾值加成"},"2":{"baseBonus":{"2001":2000,"2002":2000,"2003":2000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后返还一个【大力丸】；本法宝攻防血提升20%"},"3":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"form":5,"attr":2004,"value":1500,"excludeSource":true},{"form":5,"attr":2005,"value":1500,"excludeSource":true},{"form":5,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有御法宝攻防血提升15%（本法宝除外）"},"4":{"baseBonus":{"2001":3000,"2002":3000,"2003":3000},"skillIds":null,"globalBuffs":[],"description":"法宝觉醒后额外返还一个【大力丸】；本法宝攻防血提升30%（与其他觉醒效果叠加）"},"5":{"baseBonus":{},"skillIds":null,"globalBuffs":[{"element":8,"attr":2004,"value":1500,"excludeSource":true},{"element":8,"attr":2005,"value":1500,"excludeSource":true},{"element":8,"attr":2006,"value":1500,"excludeSource":true}],"description":"法宝觉醒后获得额外效果：背包内所有体属性法宝攻防血提升15%（本法宝除外）"}},"missingEffects":[]}}';
const AWDB=JSON.parse(solverJsonAWDB);
function awGlobalMatches(buff,eq){return (buff.form==null||buff.form===eq.weaponForm)&&(buff.element==null||buff.element===eq.element);}


function awIncumbentBetter(a,b,fillFirst){
  if(!a||!Number.isFinite(a.score))return false;
  if(!b||!Number.isFinite(b.score))return true;
  return fillFirst&&a.filledCells!==b.filledCells?a.filledCells>b.filledCells:a.score>b.score;
}
function awValidIncumbent(catalog,request,packet){
  const pieces=packet?.pieces,board=request?.board;
  if(!Array.isArray(pieces)||pieces.length===0||pieces.length>42||!board||
    !Number.isInteger(board.rows)||board.rows<1||board.rows>6||!Number.isInteger(board.cols)||board.cols<1||board.cols>7||
    !Array.isArray(board.blocked)||board.blocked.some(cell=>!Number.isInteger(cell)||cell<0||cell>=42)||!Array.isArray(request.holdings))return null;
  const equips=new Map(catalog.equips.map(eq=>[eq.id,eq])),shapes=new Map(catalog.shapes.map(shape=>[shape.id,shape]));
  const counts=new Map,blocked=new Set(board.blocked),occupied=new Set,used=new Set;
  for(const h of request.holdings){
    if(!h||!Number.isInteger(h.equipId)||!equips.has(h.equipId)||!Number.isSafeInteger(h.count)||h.count<0)return null;
    counts.set(h.equipId,(counts.get(h.equipId)||0)+h.count);
  }
  const current=packet.recalculateAwakening===true,prepared=[];
  // Reserve explicit identities before assigning old records without copyIndex.
  for(const piece of pieces){
    if(!piece||!Number.isInteger(piece.equipId)||!equips.has(piece.equipId)||!Array.isArray(piece.cells)||piece.cells.length===0)return null;
    const eq=equips.get(piece.equipId),shape=shapes.get(eq.shapeId),count=counts.get(eq.id)||0;
    if(!shape||piece.cells.length!==shape.cells.length||count===0)return null;
    if(piece.awakenLevel!==undefined&&(!Number.isInteger(piece.awakenLevel)||piece.awakenLevel<0||piece.awakenLevel>(AWDB[eq.id]?.maxLevel??0)))return null;
    const cells=[...piece.cells].sort((a,b)=>a-b);
    for(const cell of cells){
      if(!Number.isInteger(cell)||cell<0||cell>=42||Math.floor(cell/7)>=board.rows||cell%7>=board.cols||blocked.has(cell)||occupied.has(cell))return null;
      occupied.add(cell);
    }
    const row=Math.min(...cells.map(cell=>Math.floor(cell/7))),col=Math.min(...cells.map(cell=>cell%7));
    const shapeRow=Math.min(...shape.cells.map(cell=>cell[0])),shapeCol=Math.min(...shape.cells.map(cell=>cell[1]));
    const expected=shape.cells.map(([r,c])=>(row+r-shapeRow)*7+col+c-shapeCol).sort((a,b)=>a-b);
    if(expected.some((cell,i)=>cell!==cells[i]))return null;
    let copyIndex=piece.copyIndex;
    if(copyIndex!==undefined){
      if(!Number.isInteger(copyIndex)||copyIndex<0||copyIndex>=count||used.has(eq.id+':'+copyIndex))return null;
      used.add(eq.id+':'+copyIndex);
      if(!current&&piece.awakenLevel!==undefined&&piece.awakenLevel!==awLevel(request.objective,eq.id,copyIndex))return null;
    }
    prepared.push({equipId:eq.id,copyIndex,cells,previousLevel:piece.awakenLevel});
  }
  for(const piece of prepared){
    if(piece.copyIndex===undefined){
      const count=counts.get(piece.equipId);let copy=-1;
      for(let i=0;i<count;i++)if(!used.has(piece.equipId+':'+i)&&(current||piece.previousLevel===undefined||piece.previousLevel===awLevel(request.objective,piece.equipId,i))){copy=i;break;}
      if(copy<0)return null;piece.copyIndex=copy;used.add(piece.equipId+':'+copy);
    }
    piece.awakenLevel=awLevel(request.objective,piece.equipId,piece.copyIndex);delete piece.previousLevel;
  }
  return prepared;
}
function awValidIncumbents(catalog,request){
  if(!Array.isArray(request.incumbents))return [];
  return request.incumbents.slice(0,3).map(packet=>awValidIncumbent(catalog,request,packet)).filter(Boolean);
}
function awIncumbentCandidates(catalog,request,built,profileMap){
  const seeds=awValidIncumbents(catalog,request);
  if(!seeds.length)return built;
  const candidates=built.candidates.slice(),known=new Set(candidates.map(piece=>piece.equipId+':'+piece.copyIndex));
  const equips=new Map(catalog.equips.map(eq=>[eq.id,eq])),sizes=new Map(catalog.shapes.map(shape=>[shape.id,shape.cells.length]));
  for(const seed of seeds)for(const piece of seed){
    const key=piece.equipId+':'+piece.copyIndex;if(known.has(key))continue;
    const eq=equips.get(piece.equipId),equipIndex=profileMap.get(awProfileKey(eq.id,piece.awakenLevel));
    if(equipIndex===undefined)continue;
    candidates.push({index:candidates.length,equipId:eq.id,copyIndex:piece.copyIndex,awakenLevel:piece.awakenLevel,equipIndex,shapeId:eq.shapeId,name:eq.name,tier:eq.tier,element:eq.element,cells:sizes.get(eq.shapeId)});known.add(key);
  }
  return {candidates,prunedCount:Math.max(0,built.prunedCount-(candidates.length-built.candidates.length))};
}
function awIncumbentSnapshot(solver,pieces){
  const result=[],used=new Set,table=solver.table;
  for(const piece of pieces){
    const candidate=solver.candidates.find(c=>c.equipId===piece.equipId&&c.copyIndex===piece.copyIndex&&c.awakenLevel===piece.awakenLevel);
    if(!candidate||used.has(candidate.index))return null;
    const profile=solver.layout.scoring.ctx.profiles[candidate.equipIndex];
    if(!profile||profile.equipId!==piece.equipId||profile.awakenLevel!==piece.awakenLevel)return null;
    const range=table.byShape.get(candidate.shapeId);if(!range)return null;let placement=-1;
    for(let p=range.start;p<range.end;p++){
      const begin=table.cellStart[p],end=table.cellStart[p+1];
      if(end-begin===piece.cells.length&&piece.cells.every((cell,i)=>table.cells[begin+i]===cell)){placement=p;break;}
    }
    if(placement<0)return null;used.add(candidate.index);result.push(candidate.index,placement);
  }
  return Int32Array.from(result);
}
function awSeedSolver(solver,catalog,request){
  solver.awIncumbent=null;
  if(!solver.layout||!solver.table||solver.finished)return;
  const seeds=awValidIncumbents(catalog,request);if(!seeds.length)return;
  const layout=solver.layout,original=layout.snapshot(),originalStats={...solver.bestStats},fillFirst=solver.fillBonus>0;
  let best=null;
  for(const pieces of seeds){
    const snap=awIncumbentSnapshot(solver,pieces);if(!snap)continue;
    layout.clear();let valid=true;
    for(let i=0;i<snap.length;i+=2)if(!layout.place(snap[i],snap[i+1])){valid=false;break;}
    if(!valid)continue;
    layout.recomputeAll();solver.captureBestStats();
    const value={score:solver.trueScore(layout.total,solver.bestStats.filledCells),...solver.bestStats,snap:layout.snapshot(),augmentedScore:layout.total};
    if(awIncumbentBetter(value,best,fillFirst))best=value;
  }
  layout.restore(original);layout.recomputeAll();solver.bestStats=originalStats;
  if(!best)return;
  solver.awIncumbent=best;
  const greedy={score:solver.trueScore(solver.bestScore,originalStats.filledCells),filledCells:originalStats.filledCells};
  if(!awIncumbentBetter(best,greedy,fillFirst))return;
  solver.bestScore=best.augmentedScore;solver.bestSnap=best.snap;solver.bestStats={atk:best.atk,def:best.def,hp:best.hp,filledCells:best.filledCells};
  solver.milestones=[];solver.history=[{ms:0,score:solver.bestScore}];solver.recordMilestone(0);
  // All threads retain the incumbent; only thread zero starts searching from it.
  if(solver.thread===0){
    layout.restore(best.snap);layout.recomputeAll();solver.chunkBestScore=layout.total;solver.chunkBestFilled=laozuCalcFilled(layout);solver.chunkBestSnap=layout.snapshot();solver.chunkImproved=true;
    const scale=Math.max(1,Math.abs(best.score));solver.T0=scale*.03;solver.T1=scale*1e-5;
  }
}
function awIncumbentView(solver,view,materialize){
  const best=solver.awIncumbent;
  return awIncumbentBetter(best,view,solver.fillBonus>0)?{score:best.score,atk:best.atk,def:best.def,hp:best.hp,filledCells:best.filledCells,pieces:materialize(best.snap,solver.table,solver.candidates)}:view;
}
function awIncumbentFinish(solver,result,materialize,unused){
  const best=solver.awIncumbent;
  if(!awIncumbentBetter(best,result,solver.fillBonus>0))return result;
  solver.layout.restore(best.snap);solver.layout.recomputeAll();
  const pieces=materialize(best.snap,solver.table,solver.candidates);
  return {...result,pieces,score:solver.trueScore(solver.layout.total,best.filledCells),filledCells:best.filledCells,drift:0,unusedByEquip:unused(solver.candidates,pieces.map(piece=>piece.candidateIndex)),unplacedThatFit:solver.countUnplacedThatFit()};
}

function awProfileKey(id,level){return String(id)+':'+String(level);}
function awProfileEquips(eq,options){
  const selected=options?.awaken?.[eq.id],levels=Array.isArray(selected)&&selected.length
    ?[...new Set([0,...selected.map((_,copyIndex)=>awLevel(options,eq.id,copyIndex))])]
    :[awLevel(options,eq.id,0)];
  return levels.map(awakenLevel=>({...eq,awakenLevel}));
}
function awInstanceCandidates(catalog,holdings,usableCells,profileMap){
  const counts=laozuCalcHoldings(catalog,holdings);
  if(!Number.isSafeInteger(usableCells)||usableCells<0||usableCells>42)throw new Error('背包可用格数必须是 0–42 的整数');
  const equips=new Map(catalog.equips.map(eq=>[eq.id,eq]));
  const sizes=new Map(catalog.shapes.map(shape=>[shape.id,shape.cells.length]));
  const candidates=[];let prunedCount=0;
  for(const [equipId,count]of [...counts].sort((a,b)=>a[0]-b[0])){
    if(count===0)continue;
    const eq=equips.get(equipId),size=sizes.get(eq.shapeId);
    if(!Number.isSafeInteger(size)||size<1||size>42)throw new Error('法宝形状无效：'+equipId);
    const capacity=Math.floor(usableCells/size),keptByLevel=new Map();
    // Read the bounded inventory to choose identities, without first expanding
    // count objects. Only identical equipment/awakening profiles are equivalent.
    // Different levels can carry different auras, so neither dominates safely.
    for(let copyIndex=0;copyIndex<count;copyIndex++){
      const awakenLevel=awLevel({awaken:profileMap.awaken},equipId,copyIndex);
      const kept=keptByLevel.get(awakenLevel)||0;
      if(kept>=capacity){prunedCount++;continue;}
      const equipIndex=profileMap.get(awProfileKey(equipId,awakenLevel));
      if(equipIndex===undefined)throw new Error('法宝 '+equipId+' 的觉醒 '+awakenLevel+' 不在结算上下文中');
      keptByLevel.set(awakenLevel,kept+1);
      candidates.push({index:candidates.length,equipId,copyIndex,awakenLevel,equipIndex,
        shapeId:eq.shapeId,name:eq.name,tier:eq.tier,element:eq.element,cells:size});
    }
  }
  return {candidates,prunedCount};
}


function awBaseAttribute(raw,starMultiplier,baseBonus){
  const starBase=Math.floor(raw*starMultiplier);
  const boosted=Math.fround(Math.fround(starBase)*Math.fround(1+Math.fround(baseBonus)));
  return Math.trunc(Math.fround(boosted+.5));
}

function awEffects(eq,level){
  if(Number.isInteger(eq.awakenLevel))level=eq.awakenLevel;
  const data=AWDB[eq.id],out={baseBonus:{},skillIds:null,globalBuffs:[]};
  if(!data)return out;
  const limit=Math.min(data.maxLevel??5,Math.max(0,Number(level)||0));
  for(let lv=1;lv<=limit;lv++){
    const row=data.levels[lv];if(!row)continue;
    for(const [attr,value]of Object.entries(row.baseBonus||{}))out.baseBonus[attr]=(out.baseBonus[attr]||0)+value;
    if(Array.isArray(row.skillIds))out.skillIds=[...row.skillIds];out.globalBuffs.push(...(row.globalBuffs||[]));
  }
  return out;
}
function awSkills(eq,level){return [...new Set(awEffects(eq,level).skillIds??eq.skillIds)];}
function awLevel(options,id,copyIndex=0){const input=options?.awaken?.[id],lv=Array.isArray(input)?input[copyIndex]:input,max=AWDB[id]?.maxLevel??0;return Number.isInteger(lv)&&lv>=0&&lv<=max?lv:0;}
function awPieceLevel(piece,options){return Number.isInteger(piece.awakenLevel)?awLevel({awaken:{[piece.equipId]:piece.awakenLevel}},piece.equipId):awLevel(options,piece.equipId,piece.copyIndex??0);}
function awValidate(input){const out={};if(input&&typeof input==='object'&&!Array.isArray(input))for(const [id,lv]of Object.entries(input)){const max=AWDB[id]?.maxLevel??0;if(!AWDB[id])continue;if(Array.isArray(lv))out[id]=lv.slice(0,99).map(n=>Number.isInteger(n)&&n>=0&&n<=max?n:0);else if(Number.isInteger(lv)&&lv>=0&&lv<=max)out[id]=lv;}return out;}
function awRestore(input,holdings){const valid=awValidate(input),out={};for(const [id,count]of Object.entries(holdings||{})){if(!AWDB[id]||!Number.isInteger(count)||count<=0)continue;out[id]=Array.from({length:Math.min(99,count)},(_,copy)=>awLevel({awaken:valid},id,copy));}return out;}


const solverJsonACDB='[{"id":101001,"name":"五金店员","desc":"金系增伤+1%，木系抵抗+1%。","quality":2,"forms":[],"effects":[{"attr":2053,"value":100},{"attr":2056,"value":100}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":101002,"name":"好战分子","desc":"忽视闪避+2%，暴击增伤+2%。","quality":3,"forms":[],"effects":[{"attr":2018,"value":200},{"attr":2027,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":101003,"name":"背后捅刀","desc":"穿甲+3%，法宝增伤+3%。","quality":3,"forms":[],"effects":[{"attr":2082,"value":300},{"attr":2037,"value":300}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":101004,"name":"富家子弟","desc":"金系增伤+2%，木系抵抗+2%。","quality":3,"forms":[],"effects":[{"attr":2053,"value":200},{"attr":2056,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":101005,"name":"暗榜刺客","desc":"忽视闪避+4%，暴击增伤+4%。","quality":4,"forms":[],"effects":[{"attr":2018,"value":400},{"attr":2027,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":101006,"name":"破甲兵王","desc":"穿甲+6%，法宝增伤+6%。","quality":4,"forms":[],"effects":[{"attr":2082,"value":600},{"attr":2037,"value":600}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":101007,"name":"黄金斗士","desc":"金系增伤+4%，火系抵抗+4%。","quality":4,"forms":[],"effects":[{"attr":2053,"value":400},{"attr":2060,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":102001,"name":"捣药童子","desc":"木系增伤+1%，土系抵抗+1%。","quality":2,"forms":[],"effects":[{"attr":2055,"value":100},{"attr":2062,"value":100}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":102002,"name":"不倒药翁","desc":"忽视击晕+2%，治疗效果+2%。","quality":3,"forms":[],"effects":[{"attr":2020,"value":200},{"attr":2045,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":102003,"name":"炼蛊术士","desc":"毒增伤+3%，法宝减伤+3%。","quality":3,"forms":[],"effects":[{"attr":2126,"value":300},{"attr":2038,"value":300}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":102004,"name":"锄禾老农","desc":"木系增伤+2%，土系抵抗+2%。","quality":3,"forms":[],"effects":[{"attr":2055,"value":200},{"attr":2062,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":102005,"name":"药王传人","desc":"忽视击晕+4%，治疗效果+4%。","quality":4,"forms":[],"effects":[{"attr":2020,"value":400},{"attr":2045,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":102006,"name":"绝命毒师","desc":"毒增伤+6%，法宝减伤+6%。","quality":4,"forms":[],"effects":[{"attr":2126,"value":600},{"attr":2038,"value":600}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":102007,"name":"再世神农","desc":"木系增伤+4%，土系抵抗+4%。","quality":4,"forms":[],"effects":[{"attr":2055,"value":400},{"attr":2062,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":103001,"name":"浪里白条","desc":"水系增伤+1%，火系抵抗+1%。","quality":2,"forms":[],"effects":[{"attr":2057,"value":100},{"attr":2060,"value":100}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":103002,"name":"灌水狂徒","desc":"忽视连击+2%，反击增伤+2%。","quality":3,"forms":[],"effects":[{"attr":2024,"value":200},{"attr":2029,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":103003,"name":"问斧河伯","desc":"护盾效果+4%，普攻减伤+3%。","quality":3,"forms":[],"effects":[{"attr":2069,"value":400},{"attr":2036,"value":300}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":103004,"name":"澡堂宗师","desc":"水系增伤+2%，火系抵抗+2%。","quality":3,"forms":[],"effects":[{"attr":2057,"value":200},{"attr":2060,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":103005,"name":"海军大将","desc":"忽视连击+4%，反击增伤+4%。","quality":4,"forms":[],"effects":[{"attr":2024,"value":400},{"attr":2029,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":103006,"name":"千年玄武","desc":"护盾效果+8%，普攻减伤+6%。","quality":4,"forms":[],"effects":[{"attr":2069,"value":800},{"attr":2036,"value":600}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":103007,"name":"归位龙王","desc":"水系增伤+4%，火系抵抗+4%。","quality":4,"forms":[],"effects":[{"attr":2057,"value":400},{"attr":2060,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":104001,"name":"鬼火少年","desc":"火系增伤+1%，金系抵抗+1%。","quality":2,"forms":[],"effects":[{"attr":2059,"value":100},{"attr":2054,"value":100}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":104002,"name":"夜市烤官​","desc":"忽视暴击+2%，连击增伤+2%。","quality":3,"forms":[],"effects":[{"attr":2010,"value":200},{"attr":2031,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":104003,"name":"爆破鬼才","desc":"灼烧增伤+3%，普攻增伤+3%。","quality":3,"forms":[],"effects":[{"attr":2128,"value":300},{"attr":2035,"value":300}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":104004,"name":"火钳流民","desc":"火系增伤+2%，金系抵抗+2%。","quality":3,"forms":[],"effects":[{"attr":2059,"value":200},{"attr":2054,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":104005,"name":"火锅英雄","desc":"忽视暴击+4%，连击增伤+4%。","quality":4,"forms":[],"effects":[{"attr":2010,"value":400},{"attr":2031,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":104006,"name":"侥幸焚帝","desc":"灼烧增伤+6%，普攻增伤+6%。","quality":4,"forms":[],"effects":[{"attr":2128,"value":600},{"attr":2035,"value":600}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":104007,"name":"火云邪神","desc":"火系增伤+4%，金系抵抗+4%。","quality":4,"forms":[],"effects":[{"attr":2059,"value":400},{"attr":2054,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":105001,"name":"泥地打滚","desc":"土系增伤+1%，水系抵抗+1%。","quality":2,"forms":[],"effects":[{"attr":2061,"value":100},{"attr":2058,"value":100}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":105002,"name":"搬砖师傅","desc":"忽视反击+2%，击晕增伤+2%。","quality":3,"forms":[],"effects":[{"attr":2022,"value":200},{"attr":2033,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":105003,"name":"拆迁队长","desc":"破盾强化+4%，法宝增伤+3%。","quality":3,"forms":[],"effects":[{"attr":2070,"value":400},{"attr":2037,"value":300}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":105004,"name":"河坝监工","desc":"土系增伤+2%，水系抵抗+2%。","quality":3,"forms":[],"effects":[{"attr":2061,"value":200},{"attr":2058,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":105005,"name":"土木教授","desc":"忽视反击+4%，击晕增伤+4%。","quality":4,"forms":[],"effects":[{"attr":2022,"value":400},{"attr":2033,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":105006,"name":"地产大鳄","desc":"破盾强化+8%，法宝增伤+6%。","quality":4,"forms":[],"effects":[{"attr":2070,"value":800},{"attr":2037,"value":600}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":105007,"name":"基建狂魔","desc":"土系增伤+4%，木系抵抗+4%。","quality":4,"forms":[],"effects":[{"attr":2061,"value":400},{"attr":2056,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":106001,"name":"见习电工","desc":"雷系增伤+1%，邪系抵抗+1%。","quality":2,"forms":[],"effects":[{"attr":2051,"value":100},{"attr":2074,"value":100}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":106002,"name":"超载焊工","desc":"穿甲抵抗+2%，怒气技增伤+8%。","quality":3,"forms":[],"effects":[{"attr":2084,"value":200},{"attr":2039,"value":800}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":106003,"name":"阴雷老道","desc":"汲取率+2%，法宝增伤+3%。","quality":3,"forms":[],"effects":[{"attr":2047,"value":10000},{"attr":2049,"value":200},{"attr":2037,"value":300}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":106004,"name":"浑元雷师","desc":"雷系增伤+2%，邪系抵抗+2%。","quality":3,"forms":[],"effects":[{"attr":2051,"value":200},{"attr":2074,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":106005,"name":"十万伏特","desc":"穿甲抵抗+4%，怒气技增伤+16%。","quality":4,"forms":[],"effects":[{"attr":2084,"value":400},{"attr":2039,"value":1600}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":106006,"name":"线圈狂人","desc":"汲取率+4%，法宝增伤+6%。","quality":4,"forms":[],"effects":[{"attr":2047,"value":10000},{"attr":2049,"value":400},{"attr":2037,"value":600}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":106007,"name":"雷电法王","desc":"雷系增伤+4%，邪系抵抗+4%。","quality":4,"forms":[],"effects":[{"attr":2051,"value":400},{"attr":2074,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":107001,"name":"反派路人","desc":"邪系增伤+1%，体系抵抗+1%。","quality":2,"forms":[],"effects":[{"attr":2073,"value":100},{"attr":2076,"value":100}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":107002,"name":"吸血黄牛","desc":"穿甲+2%，汲取率+2%。","quality":3,"forms":[],"effects":[{"attr":2082,"value":200},{"attr":2047,"value":10000},{"attr":2049,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":107003,"name":"双花红棍","desc":"暴击+2%，法宝增伤+2%。","quality":3,"forms":[],"effects":[{"attr":2009,"value":200},{"attr":2037,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":107004,"name":"魔教护法","desc":"邪系增伤+2%，体系抵抗+2%。","quality":3,"forms":[],"effects":[{"attr":2073,"value":200},{"attr":2076,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":107005,"name":"黑市庄家","desc":"穿甲+4%，汲取率+4%。","quality":4,"forms":[],"effects":[{"attr":2082,"value":400},{"attr":2047,"value":10000},{"attr":2049,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":107006,"name":"极道教父","desc":"暴击+4%，法宝增伤+4%。","quality":4,"forms":[],"effects":[{"attr":2009,"value":400},{"attr":2037,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":107007,"name":"混世魔王","desc":"邪系增伤+4%，体系抵抗+4%。","quality":4,"forms":[],"effects":[{"attr":2073,"value":400},{"attr":2076,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":108001,"name":"体育委员","desc":"体系增伤+1%，雷系抵抗+1%。","quality":2,"forms":[],"effects":[{"attr":2075,"value":100},{"attr":2052,"value":100}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":108002,"name":"贴身保镖","desc":"治疗效果+2%，护盾效果+4%。","quality":3,"forms":[],"effects":[{"attr":2045,"value":200},{"attr":2069,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":108003,"name":"气功大师","desc":"法宝增伤+2%，怒气技减伤+8%。","quality":3,"forms":[],"effects":[{"attr":2037,"value":200},{"attr":2040,"value":800}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":108004,"name":"健美先生","desc":"体系增伤+2%，雷系抵抗+2%。","quality":3,"forms":[],"effects":[{"attr":2075,"value":200},{"attr":2052,"value":200}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":108005,"name":"大力水手","desc":"治疗效果+4%，护盾效果+8%。","quality":4,"forms":[],"effects":[{"attr":2045,"value":400},{"attr":2069,"value":800}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":108006,"name":"罗汉金刚","desc":"法宝增伤+4%，怒气技减伤+16%。","quality":4,"forms":[],"effects":[{"attr":2037,"value":400},{"attr":2040,"value":1600}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":108007,"name":"肉身成圣","desc":"体系增伤+4%，雷系抵抗+4%。","quality":4,"forms":[],"effects":[{"attr":2075,"value":400},{"attr":2052,"value":400}],"equipBaseEffects":[],"equipAdvancedEffects":[]},{"id":202001,"name":"剑窍","desc":"剑形态法宝：攻击+5%，生命+5%。","quality":2,"forms":[2],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":202002,"name":"剑道果","desc":"剑形态法宝：攻击、防御、生命各+7.5%。","quality":3,"forms":[2],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":202003,"name":"白虹剑胎","desc":"剑形态法宝：穿甲+3%，增伤+3%。","quality":3,"forms":[2],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2082,"value":300},{"attr":2025,"value":300}]},{"id":202004,"name":"青竹剑胎","desc":"剑形态法宝：治疗效果+3%，增伤+3%。","quality":3,"forms":[2],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2045,"value":300},{"attr":2025,"value":300}]},{"id":202005,"name":"剑心通明","desc":"剑形态法宝：攻击、防御、生命各+10%。","quality":4,"forms":[2],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000},{"attr":2005,"value":1000},{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":202006,"name":"誓约神剑","desc":"剑形态法宝：穿甲+6%，增伤+6%。","quality":4,"forms":[2],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2082,"value":600},{"attr":2025,"value":600}]},{"id":202007,"name":"剑道灵种","desc":"剑形态法宝：治疗效果+6%，增伤+6%。","quality":4,"forms":[2],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2045,"value":600},{"attr":2025,"value":600}]},{"id":203001,"name":"乐窍","desc":"乐形态法宝：攻击+5%，生命+5%。","quality":2,"forms":[3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":203002,"name":"乐道果","desc":"乐形态法宝：攻击、防御、生命各+7.5%。","quality":3,"forms":[3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":203003,"name":"惊鸿乐胎","desc":"乐形态法宝：攻击+7.5%，增伤+3%。","quality":3,"forms":[3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750}],"equipAdvancedEffects":[{"attr":2025,"value":300}]},{"id":203004,"name":"漱玉乐胎","desc":"乐形态法宝：汲取率+3%，增伤+3%。","quality":3,"forms":[3],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2047,"value":300},{"attr":2025,"value":300}]},{"id":203005,"name":"音心化境","desc":"乐形态法宝：攻击、防御、生命各+10%。","quality":4,"forms":[3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000},{"attr":2005,"value":1000},{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":203006,"name":"大音希声","desc":"乐形态法宝：攻击+10%，增伤+6%。","quality":4,"forms":[3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":600}]},{"id":203007,"name":"乐道灵种","desc":"乐形态法宝：汲取率+6%，增伤+6%。","quality":4,"forms":[3],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2049,"value":600},{"attr":2025,"value":600}]},{"id":204001,"name":"异窍","desc":"异形态法宝：攻击+5%，生命+5%。","quality":2,"forms":[4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":204002,"name":"异道果","desc":"异形态法宝：攻击、防御、生命各+7.5%。","quality":3,"forms":[4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":204003,"name":"千机异胎","desc":"异形态法宝：生命+7.5%，增伤+3%。","quality":3,"forms":[4],"effects":[],"equipBaseEffects":[{"attr":2006,"value":750}],"equipAdvancedEffects":[{"attr":2025,"value":300}]},{"id":204004,"name":"衔珠异胎","desc":"异形态法宝：攻击+7.5%，增伤+3%。","quality":3,"forms":[4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750}],"equipAdvancedEffects":[{"attr":2025,"value":300}]},{"id":204005,"name":"异宝千机","desc":"异形态法宝：攻击、防御、生命各+10%。","quality":4,"forms":[4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000},{"attr":2005,"value":1000},{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":204006,"name":"变形金刚","desc":"异形态法宝：生命+10%，增伤+6%。","quality":4,"forms":[4],"effects":[],"equipBaseEffects":[{"attr":2006,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":600}]},{"id":204007,"name":"异道灵种","desc":"异形态法宝：攻击+10%，增伤+6%。","quality":4,"forms":[4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":600}]},{"id":205001,"name":"御窍","desc":"御形态法宝：防御+5%，生命+5%。","quality":2,"forms":[5],"effects":[],"equipBaseEffects":[{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":205002,"name":"御道果","desc":"御形态法宝：攻击、防御、生命各+7.5%。","quality":3,"forms":[5],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":205003,"name":"天衣御胎","desc":"御形态法宝：护盾效果+6%，防御+7.5%。","quality":3,"forms":[5],"effects":[],"equipBaseEffects":[{"attr":2005,"value":750}],"equipAdvancedEffects":[{"attr":2069,"value":600}]},{"id":205004,"name":"逆鳞御胎","desc":"御形态法宝：护盾效果+6%，增伤+3%。","quality":3,"forms":[5],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2069,"value":600},{"attr":2025,"value":300}]},{"id":205005,"name":"御心守一","desc":"御形态法宝：攻击、防御、生命各+10%。","quality":4,"forms":[5],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000},{"attr":2005,"value":1000},{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":205006,"name":"不动如山","desc":"御形态法宝：护盾效果+12%，防御+10%。","quality":4,"forms":[5],"effects":[],"equipBaseEffects":[{"attr":2005,"value":1000}],"equipAdvancedEffects":[{"attr":2069,"value":1200}]},{"id":205007,"name":"御道灵种","desc":"御形态法宝：护盾效果+12%，增伤+6%。","quality":4,"forms":[5],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2069,"value":1200},{"attr":2025,"value":600}]},{"id":206001,"name":"枪窍","desc":"枪形态法宝：攻击+5%，生命+5%。","quality":2,"forms":[6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":206002,"name":"枪道果","desc":"枪形态法宝：攻击、防御、生命各+7.5%。","quality":3,"forms":[6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":206003,"name":"霸王枪胎","desc":"枪形态法宝：暴击+3%，暴击增伤+6%。","quality":3,"forms":[6],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2009,"value":300},{"attr":2027,"value":600}]},{"id":206004,"name":"沥泉枪胎","desc":"枪形态法宝：汲取率+3%，增伤+3%。","quality":3,"forms":[6],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2047,"value":300},{"attr":2025,"value":300}]},{"id":206005,"name":"枪意凌虚","desc":"枪形态法宝：攻击、防御、生命各+10%。","quality":4,"forms":[6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000},{"attr":2005,"value":1000},{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":206006,"name":"天翔龙闪","desc":"枪形态法宝：暴击+6%，暴击增伤+12%。","quality":4,"forms":[6],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2009,"value":600},{"attr":2027,"value":1200}]},{"id":206007,"name":"枪道灵种","desc":"枪形态法宝：汲取率+6%，增伤+6%。","quality":4,"forms":[6],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2049,"value":600},{"attr":2025,"value":600}]},{"id":207001,"name":"刀窍","desc":"刀形态法宝：攻击+5%，生命+5%。","quality":2,"forms":[7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":207002,"name":"刀道果","desc":"刀形态法宝：攻击、防御、生命各+7.5%。","quality":3,"forms":[7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":207003,"name":"偃月刀胎","desc":"刀形态法宝：攻击+7.5%，增伤+3%。","quality":3,"forms":[7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750}],"equipAdvancedEffects":[{"attr":2025,"value":300}]},{"id":207004,"name":"雪饮刀胎","desc":"刀形态法宝：汲取率+3%，增伤+3%。","quality":3,"forms":[7],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2047,"value":300},{"attr":2025,"value":300}]},{"id":207005,"name":"刀意归藏","desc":"刀形态法宝：攻击、防御、生命各+10%。","quality":4,"forms":[7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000},{"attr":2005,"value":1000},{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":207006,"name":"屠龙刀尊","desc":"刀形态法宝：攻击+10%，增伤+6%。","quality":4,"forms":[7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":600}]},{"id":207007,"name":"刀道灵种","desc":"刀形态法宝：汲取率+6%，增伤+6%。","quality":4,"forms":[7],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2049,"value":600},{"attr":2025,"value":600}]},{"id":208001,"name":"锤窍","desc":"锤形态法宝：攻击+5%，防御+5%。","quality":2,"forms":[8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500}],"equipAdvancedEffects":[]},{"id":208002,"name":"锤道果","desc":"锤形态法宝：攻击、防御、生命各+7.5%。","quality":3,"forms":[8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":208003,"name":"博浪锤胎","desc":"锤形态法宝：防御+7.5%，增伤+3%。","quality":3,"forms":[8],"effects":[],"equipBaseEffects":[{"attr":2005,"value":750}],"equipAdvancedEffects":[{"attr":2025,"value":300}]},{"id":208004,"name":"雷公锤胎","desc":"锤形态法宝：破盾强化+6%，增伤+3%。","quality":3,"forms":[8],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2070,"value":600},{"attr":2025,"value":300}]},{"id":208005,"name":"锤魂撼岳","desc":"锤形态法宝：攻击、防御、生命各+10%。","quality":4,"forms":[8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000},{"attr":2005,"value":1000},{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":208006,"name":"帝皇战锤","desc":"锤形态法宝：防御+10%，增伤+6%。","quality":4,"forms":[8],"effects":[],"equipBaseEffects":[{"attr":2005,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":600}]},{"id":208007,"name":"锤道灵种","desc":"锤形态法宝：破盾强化+12%，增伤+6%。","quality":4,"forms":[8],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2070,"value":1200},{"attr":2025,"value":600}]},{"id":209001,"name":"幡窍","desc":"幡形态法宝：攻击+5%，生命+5%。","quality":2,"forms":[9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":209002,"name":"幡道果","desc":"幡形态法宝：攻击、防御、生命各+7.5%。","quality":3,"forms":[9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":209003,"name":"垂云幡胎","desc":"幡形态法宝：生命+7.5%，增伤+3%。","quality":3,"forms":[9],"effects":[],"equipBaseEffects":[{"attr":2006,"value":750}],"equipAdvancedEffects":[{"attr":2025,"value":300}]},{"id":209004,"name":"招魂幡胎","desc":"幡形态法宝：汲取率+3%，增伤+3%。","quality":3,"forms":[9],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2047,"value":300},{"attr":2025,"value":300}]},{"id":209005,"name":"幡影通幽","desc":"幡形态法宝：攻击、防御、生命各+10%。","quality":4,"forms":[9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":1000},{"attr":2005,"value":1000},{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":209006,"name":"尊魂血幡","desc":"幡形态法宝：生命+10%，增伤+6%。","quality":4,"forms":[9],"effects":[],"equipBaseEffects":[{"attr":2006,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":600}]},{"id":209007,"name":"幡道灵种","desc":"幡形态法宝：汲取率+6%，增伤+6%。","quality":4,"forms":[9],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2049,"value":600},{"attr":2025,"value":600}]},{"id":301001,"name":"刀剑小成","desc":"【剑】【刀】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[2,7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301002,"name":"枪剑小成","desc":"【剑】【枪】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[2,6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301003,"name":"刀枪小成","desc":"【刀】【枪】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[7,6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301004,"name":"剑乐小成","desc":"【剑】【乐】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[2,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301005,"name":"剑异小成","desc":"【剑】【异】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[2,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301006,"name":"乐异小成","desc":"【乐】【异】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[3,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301007,"name":"剑御小成","desc":"【剑】【御】形态法宝：攻击+3%，防御+3%。","quality":2,"forms":[2,5],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2005,"value":300}],"equipAdvancedEffects":[]},{"id":301008,"name":"剑锤小成","desc":"【剑】【锤】形态法宝：攻击+3%，防御+3%。","quality":2,"forms":[2,8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2005,"value":300}],"equipAdvancedEffects":[]},{"id":301009,"name":"御锤小成","desc":"【御】【锤】形态法宝：防御+3%，生命+3%。","quality":2,"forms":[5,8],"effects":[],"equipBaseEffects":[{"attr":2005,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301010,"name":"刀乐小成","desc":"【刀】【乐】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[7,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301011,"name":"刀异小成","desc":"【刀】【异】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[7,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301014,"name":"御幡小成","desc":"【御】【幡】形态法宝：攻击+3%，防御+3%。","quality":2,"forms":[5,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2005,"value":300}],"equipAdvancedEffects":[]},{"id":301015,"name":"锤幡小成","desc":"【锤】【幡】形态法宝：攻击+3%，防御+3%。","quality":2,"forms":[8,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2005,"value":300}],"equipAdvancedEffects":[]},{"id":301016,"name":"枪幡小成","desc":"【枪】【幡】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[6,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301017,"name":"枪乐小成","desc":"【枪】【乐】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[6,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301018,"name":"乐幡小成","desc":"【幡】【乐】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[9,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301020,"name":"刀幡小成","desc":"【刀】【幡】形态法宝：攻击+3%，生命+3%。","quality":2,"forms":[7,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301023,"name":"御异小成","desc":"【御】【异】形态法宝：防御+3%，生命+3%。","quality":2,"forms":[5,4],"effects":[],"equipBaseEffects":[{"attr":2005,"value":300},{"attr":2006,"value":300}],"equipAdvancedEffects":[]},{"id":301024,"name":"锤异小成","desc":"【锤】【异】形态法宝：攻击+3%，防御+3%。","quality":2,"forms":[8,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":300},{"attr":2005,"value":300}],"equipAdvancedEffects":[]},{"id":302001,"name":"刀剑双绝","desc":"【刀】【剑】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[2,7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302002,"name":"枪剑双绝","desc":"【剑】【枪】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[2,6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302003,"name":"刀枪双绝","desc":"【刀】【枪】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[6,7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302004,"name":"剑乐双绝","desc":"【剑】【乐】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[2,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302005,"name":"剑异双绝","desc":"【剑】【异】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[2,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302006,"name":"乐异双绝","desc":"【乐】【异】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[3,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302007,"name":"剑御双绝","desc":"【剑】【御】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[2,5],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302008,"name":"剑锤双绝","desc":"【剑】【锤】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[2,8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302009,"name":"御锤双绝","desc":"【御】【锤】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[5,8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302010,"name":"刀乐双绝","desc":"【刀】【乐】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[3,7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302011,"name":"刀异双绝","desc":"【刀】【异】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[4,7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302014,"name":"御幡双绝","desc":"【御】【幡】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[5,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302015,"name":"锤幡双绝","desc":"【锤】【幡】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[8,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302016,"name":"枪幡双绝","desc":"【枪】【幡】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[6,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302017,"name":"枪乐双绝","desc":"【枪】【乐】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[3,6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302018,"name":"幡乐双绝","desc":"【幡】【乐】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[3,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302020,"name":"刀幡双绝","desc":"【刀】【幡】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[7,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302023,"name":"御异双绝","desc":"【御】【异】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[4,5],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":302024,"name":"锤异双绝","desc":"【锤】【异】形态法宝：攻击、防御、生命各+5%。","quality":3,"forms":[4,8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":500},{"attr":2005,"value":500},{"attr":2006,"value":500}],"equipAdvancedEffects":[]},{"id":303001,"name":"刀剑通神","desc":"【刀】【剑】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[2,7],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303002,"name":"枪剑通神","desc":"【剑】【枪】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[2,6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303003,"name":"刀枪通神","desc":"【刀】【枪】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[7,6],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303004,"name":"剑乐通神","desc":"【剑】【乐】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[2,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303005,"name":"剑异通神","desc":"【剑】【异】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[2,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303006,"name":"乐异通神","desc":"【乐】【异】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[3,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303007,"name":"剑御通神","desc":"【剑】【御】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[2,5],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303008,"name":"剑锤通神","desc":"【剑】【锤】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[2,8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303009,"name":"御锤通神","desc":"【御】【锤】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[5,8],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303010,"name":"刀乐通神","desc":"【刀】【乐】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[7,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303011,"name":"刀异通神","desc":"【刀】【异】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[7,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303012,"name":"御幡通神","desc":"【御】【幡】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[5,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303013,"name":"锤幡通神","desc":"【锤】【幡】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[8,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303014,"name":"枪幡通神","desc":"【枪】【幡】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[6,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303015,"name":"枪乐通神","desc":"【枪】【乐】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[6,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303016,"name":"乐幡通神","desc":"【幡】【乐】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[9,3],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303017,"name":"刀幡通神","desc":"【刀】【幡】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[7,9],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303018,"name":"御异通神","desc":"【御】【异】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[5,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303019,"name":"锤异通神","desc":"【锤】【异】形态法宝：攻击、防御、生命各+7.5%。","quality":4,"forms":[8,4],"effects":[],"equipBaseEffects":[{"attr":2004,"value":750},{"attr":2005,"value":750},{"attr":2006,"value":750}],"equipAdvancedEffects":[]},{"id":303101,"name":"鸣剑饮刀","desc":"【刀】【剑】形态法宝：穿甲+5%，汲取率+5%。","quality":4,"forms":[2,7],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2082,"value":500},{"attr":2049,"value":500}]},{"id":303102,"name":"金戈剑胆","desc":"【剑】【枪】形态法宝：穿甲+5%，暴击增伤+10%。","quality":4,"forms":[2,6],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2082,"value":500},{"attr":2027,"value":1000}]},{"id":303103,"name":"铩刃金枪","desc":"【刀】【枪】形态法宝：汲取率+5%，暴击增伤+10%。","quality":4,"forms":[6,7],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2049,"value":500},{"attr":2027,"value":1000}]},{"id":303104,"name":"刃影毒香","desc":"毒增伤+5%。【剑】【乐】形态法宝：增伤+5%。","quality":4,"forms":[2,3],"effects":[{"attr":2126,"value":500}],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2025,"value":500}]},{"id":303105,"name":"青芒枯荣","desc":"【剑】【异】形态法宝：增伤+5%，生命+10%。","quality":4,"forms":[2,4],"effects":[],"equipBaseEffects":[{"attr":2006,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":500}]},{"id":303106,"name":"森罗乐异","desc":"【乐】【异】形态法宝：毒增伤+5%，生命+10%。","quality":4,"forms":[3,4],"effects":[{"attr":2126,"value":500}],"equipBaseEffects":[{"attr":2006,"value":1000}],"equipAdvancedEffects":[]},{"id":303107,"name":"剑御潮生","desc":"【剑】【御】形态法宝：增伤+5%，护盾效果+5%。","quality":4,"forms":[2,5],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2025,"value":500},{"attr":2069,"value":500}]},{"id":303108,"name":"沧刃玄锤","desc":"【剑】【锤】形态法宝：增伤+5%，防御+10%。","quality":4,"forms":[2,8],"effects":[],"equipBaseEffects":[{"attr":2005,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":500}]},{"id":303109,"name":"玄水御镇","desc":"【御】【锤】形态法宝：护盾效果+5%，防御+10%。","quality":4,"forms":[5,8],"effects":[],"equipBaseEffects":[{"attr":2005,"value":1000}],"equipAdvancedEffects":[{"attr":2069,"value":500}]},{"id":303110,"name":"烈刃琴心","desc":"灼烧增伤+5%。【刀】【乐】形态法宝：增伤+5%。","quality":4,"forms":[3,7],"effects":[{"attr":2128,"value":500}],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2025,"value":500}]},{"id":303111,"name":"焚锋疾异","desc":"灼烧增伤+5%。【刀】【异】形态法宝：攻击力+10%。","quality":4,"forms":[4,7],"effects":[{"attr":2128,"value":500}],"equipBaseEffects":[{"attr":2004,"value":1000}],"equipAdvancedEffects":[]},{"id":303112,"name":"炎律燎异","desc":"连击增伤+10%。【乐】【异】形态法宝：增伤+5%。","quality":4,"forms":[3,4],"effects":[{"attr":2031,"value":1000}],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2025,"value":500}]},{"id":303113,"name":"磐石御锤","desc":"【御】【锤】形态法宝：治疗效果+5%，防御+10%。","quality":4,"forms":[5,8],"effects":[],"equipBaseEffects":[{"attr":2005,"value":1000}],"equipAdvancedEffects":[{"attr":2045,"value":500}]},{"id":303114,"name":"泰御灵幡","desc":"【御】【幡】形态法宝：治疗效果+5%，增伤+5%。","quality":4,"forms":[5,9],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2045,"value":500},{"attr":2025,"value":500}]},{"id":303115,"name":"锤幡定岳","desc":"【锤】【幡】形态法宝：增伤+5%，防御+10%。","quality":4,"forms":[8,9],"effects":[],"equipBaseEffects":[{"attr":2005,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":500}]},{"id":303116,"name":"雷锋怒幡","desc":"【枪】【幡】形态法宝：怒气回复效率+10%，增伤+5%。","quality":4,"forms":[6,9],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2072,"value":1000},{"attr":2025,"value":500}]},{"id":303117,"name":"霆律惊戈","desc":"【枪】【乐】形态法宝：怒气回复效率+10%，汲取率+5%。","quality":4,"forms":[3,6],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2072,"value":1000},{"attr":2049,"value":500}]},{"id":303118,"name":"雷铎神幡","desc":"【幡】【乐】形态法宝：增伤+5%，汲取率+5%。","quality":4,"forms":[3,9],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2025,"value":500},{"attr":2049,"value":500}]},{"id":303119,"name":"裂魂刀枪","desc":"【刀】【枪】形态法宝：破盾强化+10%，穿甲+5%。","quality":4,"forms":[7,6],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2070,"value":1000},{"attr":2082,"value":500}]},{"id":303120,"name":"邪刃魔幡","desc":"【刀】【幡】形态法宝：破盾强化+10%，增伤+5%。","quality":4,"forms":[7,9],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2070,"value":1000},{"attr":2025,"value":500}]},{"id":303121,"name":"冥枪诡旗","desc":"【枪】【幡】形态法宝：穿甲+5%，增伤+5%。","quality":4,"forms":[6,9],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2082,"value":500},{"attr":2025,"value":500}]},{"id":303122,"name":"百御千锤","desc":"【御】【锤】形态法宝：护盾效果+5%，增伤+5%。","quality":4,"forms":[5,8],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2069,"value":500},{"attr":2025,"value":500}]},{"id":303123,"name":"金刚御异","desc":"【御】【异】形态法宝：护盾效果+5%，治疗效果+5%。","quality":4,"forms":[4,5],"effects":[],"equipBaseEffects":[],"equipAdvancedEffects":[{"attr":2069,"value":500},{"attr":2045,"value":500}]},{"id":303124,"name":"无相撼异","desc":"【锤】【异】形态法宝：增伤+5%，生命+10%。","quality":4,"forms":[4,8],"effects":[],"equipBaseEffects":[{"attr":2006,"value":1000}],"equipAdvancedEffects":[{"attr":2025,"value":500}]}]';
const ACDB=JSON.parse(solverJsonACDB);
const solverJsonAC_ATTR_NAMES='{"1001":"力量","1002":"体质","1003":"耐力","1004":"敏捷","1005":"潜力","1006":"机缘","1007":"属性点","2001":"攻击力","2002":"防御","2003":"生命值","2004":"攻击力百分比","2005":"防御百分比","2006":"生命值百分比","2007":"怒气上限","2008":"速度","2009":"暴击","2010":"忽视暴击","2011":"普攻暴击","2012":"忽视普攻暴击","2013":"法宝暴击","2014":"忽视法宝暴击","2015":"怒气技暴击","2016":"忽视怒气技暴击","2017":"闪避","2018":"忽视闪避","2019":"击晕","2020":"忽视击晕","2021":"反击","2022":"忽视反击","2023":"连击","2024":"忽视连击","2025":"增伤","2026":"减伤","2027":"暴击增伤","2028":"暴击减伤","2029":"反击增伤","2030":"反击减伤","2031":"连击增伤","2032":"连击减伤","2033":"击晕增伤","2034":"击晕减伤","2035":"普攻增伤","2036":"普攻减伤","2037":"法宝增伤","2038":"法宝减伤","2039":"怒气技增伤","2040":"怒气技减伤","2041":"PVE增伤","2042":"PVE减伤","2043":"PVP增伤","2044":"PVP减伤","2045":"治疗效果","2046":"弱化治疗","2047":"汲取","2048":"忽视汲取","2049":"汲取率","2050":"汲取抵抗","2051":"雷系增伤","2052":"雷系抵抗","2053":"金系增伤","2054":"金系抵抗","2055":"木系增伤","2056":"木系抵抗","2057":"水系增伤","2058":"水系抵抗","2059":"火系增伤","2060":"火系抵抗","2061":"土系增伤","2062":"土系抵抗","2063":"最终攻击力百分比","2064":"最终防御百分比","2065":"最终生命值百分比","2066":"最终增伤","2067":"最终减伤","2068":"渡劫成功率","2069":"护盾效果","2070":"破盾强化","2071":"破盾抵抗","2072":"怒气回复效率","2073":"邪系增伤","2074":"邪系抵抗","2075":"体系增伤","2076":"体系抵抗","2077":"血池","2079":"灵宠增伤","2080":"灵宠抵抗","2081":"穿甲","2082":"穿甲百分比","2083":"穿甲抵抗","2084":"穿甲百分比抵抗","2085":"格挡","2086":"格挡抵抗","2087":"格挡强化","2088":"格挡弱化","2089":"普攻格挡","2090":"普攻格挡抵抗","2091":"普攻格挡强化","2092":"普攻格挡弱化","2093":"法宝格挡","2094":"法宝格挡抵抗","2095":"法宝格挡强化","2096":"法宝格挡弱化","2097":"怒气格挡","2098":"怒气格挡抵抗","2099":"怒气格挡强化","2100":"怒气格挡弱化","2101":"灵宠格挡","2102":"灵宠格挡抵抗","2103":"灵宠格挡强化","2104":"灵宠格挡弱化","2105":"启势","2106":"启势抵抗","2107":"恒势","2108":"恒势抵抗","2109":"叠势","2110":"叠势抵抗","2111":"暴击强化","2112":"暴击抵抗强化","2113":"连击强化","2114":"连击抵抗强化","2115":"闪避强化","2116":"闪避抵抗强化","2117":"反击强化","2118":"反击抵抗强化","2119":"击晕强化","2120":"击晕抵抗强化","2121":"回复强化","2122":"增伤强化","2123":"减伤强化","2124":"dot强化","2125":"dot弱化","2126":"毒强化","2127":"毒弱化","2128":"灼烧强化","2129":"灼烧弱化","2130":"dot3强化","2131":"dot3弱化","2132":"dot4强化","2133":"dot4弱化","2134":"dot5强化","2135":"dot5弱化","2136":"dot6强化","2137":"dot6弱化","2138":"dot7强化","2139":"dot7弱化","2140":"dot8强化","2141":"dot8弱化","3001":"当前生命值","3002":"当前怒气值","3003":"已损失血量","3004":"当前护盾值","3100":"攻击力_EFF","3101":"防御_EFF","3102":"生命值_EFF","3103":"攻击力百分比_EFF","3104":"防御百分比_EFF","3105":"生命值百分比_EFF","3106":"怒气上限_EFF","3107":"速度_EFF","3108":"暴击_EFF","3109":"忽视暴击_EFF","3110":"普攻暴击_EFF","3111":"忽视普攻暴击_EFF","3112":"技能暴击_EFF","3113":"忽视技能暴击_EFF","3114":"怒气技暴击_EFF","3115":"忽视怒气技暴击_EFF","3116":"闪避_EFF","3117":"忽视闪避_EFF","3118":"击晕_EFF","3119":"忽视击晕_EFF","3120":"反击_EFF","3121":"忽视反击_EFF","3122":"连击_EFF","3123":"忽视连击_EFF","3124":"增伤_EFF","3125":"减伤_EFF","3126":"暴击增伤_EFF","3127":"暴击减伤_EFF","3128":"反击增伤_EFF","3129":"反击减伤_EFF","3130":"连击增伤_EFF","3131":"连击减伤_EFF","3132":"击晕增伤_EFF","3133":"击晕减伤_EFF","3134":"普攻增伤_EFF","3135":"普攻减伤_EFF","3136":"法宝增伤_EFF","3137":"法宝减伤_EFF","3138":"怒气技增伤_EFF","3139":"怒气技减伤_EFF","3140":"PVE增伤_EFF","3141":"PVE减伤_EFF","3142":"PVP增伤_EFF","3143":"PVP减伤_EFF","3144":"强化治疗_EFF","3145":"弱化治疗_EFF","3146":"汲取_EFF","3147":"忽视汲取_EFF","3148":"汲取率_EFF","3149":"汲取抵抗_EFF","3150":"雷系增伤_EFF","3151":"雷系减伤_EFF","3152":"金系增伤_EFF","3153":"金系减伤_EFF","3154":"木系增伤_EFF","3155":"木系减伤_EFF","3156":"水系增伤_EFF","3157":"水系减伤_EFF","3158":"火系增伤_EFF","3159":"火系减伤_EFF","3160":"土系增伤_EFF","3161":"土系减伤_EFF","3162":"全局攻击力百分比_EFF","3163":"全局防御百分比_EFF","3164":"全局生命值百分比_EFF","3165":"最终增伤_EFF","3166":"最终减伤_EFF","3167":"护盾加成万份比_EFF","3169":"破盾强化_EFF","3170":"破盾抵抗_EFF","3171":"怒气回复效率_EFF","3172":"邪系增伤_EFF","3173":"邪系抵抗_EFF","3174":"体系增伤_EFF","3175":"体系抵抗_EFF","3176":"血池_EFF","3178":"强化灵兽_EFF","3179":"弱化灵兽_EFF","3180":"穿甲_EFF","3181":"穿甲百分比_EFF","3182":"穿甲抵抗_EFF","3183":"穿甲百分比抵抗_EFF","3184":"格挡_EFF","3185":"格挡抵抗_EFF","3186":"格挡强化_EFF","3187":"格挡弱化_EFF","3188":"普攻格挡_EFF","3189":"普攻格挡抵抗_EFF","3190":"普攻格挡强化_EFF","3191":"普攻格挡弱化_EFF","3192":"法宝格挡_EFF","3193":"法宝格挡抵抗_EFF","3194":"法宝格挡强化_EFF","3195":"法宝格挡弱化_EFF","3196":"怒气格挡_EFF","3197":"怒气格挡抵抗_EFF","3198":"怒气格挡强化_EFF","3199":"怒气格挡弱化_EFF","3200":"灵宠格挡_EFF","3201":"灵宠格挡抵抗_EFF","3202":"灵宠格挡强化_EFF","3203":"灵宠格挡弱化_EFF","3204":"启势_EFF","3205":"启势抵抗_EFF","3206":"恒势_EFF","3207":"恒势抵抗_EFF","3208":"叠势_EFF","3209":"叠势抵抗_EFF","3210":"暴击强化_EFF","3211":"暴击抵抗强化_EFF","3212":"连击强化_EFF","3213":"连击抵抗强化_EFF","3214":"闪避强化_EFF","3215":"闪避抵抗强化_EFF","3216":"反击强化_EFF","3217":"反击抵抗强化_EFF","3218":"击晕强化_EFF","3219":"击晕抵抗强化_EFF","3220":"回复强化_EFF","3221":"增伤强化_EFF","3222":"减伤强化_EFF","3223":"dot强化_EFF","3224":"dot弱化_EFF","3225":"毒强化_EFF","3226":"毒弱化_EFF","3227":"灼烧强化_EFF","3228":"灼烧弱化_EFF","3229":"dot3强化_EFF","3230":"dot3弱化_EFF","3231":"dot4强化_EFF","3232":"dot4弱化_EFF","3233":"dot5强化_EFF","3234":"dot5弱化_EFF","3235":"dot6强化_EFF","3236":"dot6弱化_EFF","3237":"dot7强化_EFF","3238":"dot7弱化_EFF","3239":"dot8强化_EFF","3240":"dot8弱化_EFF","4100":"攻击力_FIN","4101":"防御_FIN","4102":"生命值_FIN","4103":"攻击力百分比_FIN","4104":"防御百分比_FIN","4105":"生命值百分比_FIN","4106":"怒气上限_FIN","4107":"速度_FIN","4108":"暴击_FIN","4109":"忽视暴击_FIN","4110":"普攻暴击_FIN","4111":"忽视普攻暴击_FIN","4112":"技能暴击_FIN","4113":"忽视技能暴击_FIN","4114":"怒气技暴击_FIN","4115":"忽视怒气技暴击_FIN","4116":"闪避_FIN","4117":"忽视闪避_FIN","4118":"击晕_FIN","4119":"忽视击晕_FIN","4120":"反击_FIN","4121":"忽视反击_FIN","4122":"连击_FIN","4123":"忽视连击_FIN","4124":"增伤_FIN","4125":"减伤_FIN","4126":"暴击增伤_FIN","4127":"暴击减伤_FIN","4128":"反击增伤_FIN","4129":"反击减伤_FIN","4130":"连击增伤_FIN","4131":"连击减伤_FIN","4132":"击晕增伤_FIN","4133":"击晕减伤_FIN","4134":"普攻增伤_FIN","4135":"普攻减伤_FIN","4136":"法宝增伤_FIN","4137":"法宝减伤_FIN","4138":"怒气技增伤_FIN","4139":"怒气技减伤_FIN","4140":"PVE增伤_FIN","4141":"PVE减伤_FIN","4142":"PVP增伤_FIN","4143":"PVP减伤_FIN","4144":"强化治疗_FIN","4145":"弱化治疗_FIN","4146":"汲取_FIN","4147":"忽视汲取_FIN","4148":"汲取率_FIN","4149":"汲取抵抗_FIN","4150":"雷系增伤_FIN","4151":"雷系减伤_FIN","4152":"金系增伤_FIN","4153":"金系减伤_FIN","4154":"木系增伤_FIN","4155":"木系减伤_FIN","4156":"水系增伤_FIN","4157":"水系减伤_FIN","4158":"火系增伤_FIN","4159":"火系减伤_FIN","4160":"土系增伤_FIN","4161":"土系减伤_FIN","4162":"全局攻击力百分比_FIN","4163":"全局防御百分比_FIN","4164":"全局生命值百分比_FIN","4165":"最终增伤_FIN","4166":"最终减伤_FIN","4167":"护盾加成万份比_FIN","4169":"破盾强化_FIN","4170":"破盾抵抗_FIN","4171":"怒气回复效率_FIN","4172":"邪系增伤_FIN","4173":"邪系抵抗_FIN","4174":"体系增伤_FIN","4175":"体系抵抗_FIN","4176":"血池_FIN","4178":"强化灵兽_FIN","4179":"弱化灵兽_FIN","4180":"穿甲_FIN","4181":"穿甲百分比_FIN","4182":"穿甲抵抗_FIN","4183":"穿甲百分比抵抗_FIN","4184":"格挡_FIN","4185":"格挡抵抗_FIN","4186":"格挡强化_FIN","4187":"格挡弱化_FIN","4188":"普攻格挡_FIN","4189":"普攻格挡抵抗_FIN","4190":"普攻格挡强化_FIN","4191":"普攻格挡弱化_FIN","4192":"法宝格挡_FIN","4193":"法宝格挡抵抗_FIN","4194":"法宝格挡强化_FIN","4195":"法宝格挡弱化_FIN","4196":"怒气格挡_FIN","4197":"怒气格挡抵抗_FIN","4198":"怒气格挡强化_FIN","4199":"怒气格挡弱化_FIN","4200":"灵宠格挡_FIN","4201":"灵宠格挡抵抗_FIN","4202":"灵宠格挡强化_FIN","4203":"灵宠格挡弱化_FIN","4204":"启势_FIN","4205":"启势抵抗_FIN","4206":"恒势_FIN","4207":"恒势抵抗_FIN","4208":"叠势_FIN","4209":"叠势抵抗_FIN","4210":"暴击强化_FIN","4211":"暴击抵抗强化_FIN","4212":"连击强化_FIN","4213":"连击抵抗强化_FIN","4214":"闪避强化_FIN","4215":"闪避抵抗强化_FIN","4216":"反击强化_FIN","4217":"反击抵抗强化_FIN","4218":"击晕强化_FIN","4219":"击晕抵抗强化_FIN","4220":"回复强化_FIN","4221":"增伤强化_FIN","4222":"减伤强化_FIN","4223":"dot强化_FIN","4224":"dot弱化_FIN","4225":"毒强化_FIN","4226":"毒弱化_FIN","4227":"灼烧强化_FIN","4228":"灼烧弱化_FIN","4229":"dot3强化_FIN","4230":"dot3弱化_FIN","4231":"dot4强化_FIN","4232":"dot4弱化_FIN","4233":"dot5强化_FIN","4234":"dot5弱化_FIN","4235":"dot6强化_FIN","4236":"dot6弱化_FIN","4237":"dot7强化_FIN","4238":"dot7弱化_FIN","4239":"dot8强化_FIN","4240":"dot8弱化_FIN","5001":"通天塔增伤","5002":"通天塔减伤","5003":"竞技场增伤","5004":"竞技场减伤","5005":"游历增伤","5006":"游历减伤","5011":"灵石产出","5012":"仙玉产出","5013":"晶矿产出","5014":"铜钱产出","5021":"收菜加成","5022":"偷菜加成","5031":"灵石加成","5032":"晶矿产出","5033":"探险时间降低","5034":"福地商店价格降低","5035":"灵宠展示数增加","5036":"增伤","5037":"减伤","5038":"矿锤上限","5039":"矿锤恢复","5040":"打折概率"}';
const AC_ATTR_NAMES=JSON.parse(solverJsonAC_ATTR_NAMES);
const AC_BY_ID=new Map(ACDB.map(row=>[row.id,row]));
function acKey(row){
  const fields=['effects','equipBaseEffects','equipAdvancedEffects'];
  return JSON.stringify([row.quality,[...(row.forms||[])].sort((a,b)=>a-b),...fields.map(k=>(row[k]||[]).map(x=>[x.attr,x.value]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]))]);
}
function acValidate(input){
  const out=[],seen=new Set;
  if(!Array.isArray(input))return [0,0,0,0];
  for(const id of input.slice(0,193)){
    const row=AC_BY_ID.get(id),key=row&&acKey(row);
    if(!row||seen.has(key)){out.push(0);continue;}
    seen.add(key);out.push(id);
  }
  while(out.length<4)out.push(0);
  while(out.length>4&&out[out.length-1]===0)out.pop();
  return out;
}
// Existing surplus entries remain in storage for review, never in the model.
function acRows(ids){return acValidate(ids).slice(0,4).map(id=>AC_BY_ID.get(id)).filter(Boolean);}
function acMergeBase(talents,ids){
  const out={};for(const [form,attrs] of Object.entries(talents||{}))out[form]={...attrs};
  for(const row of acRows(ids))for(const form of row.forms||[])for(const effect of row.equipBaseEffects||[]){
    const attr=({2004:2001,2005:2002,2006:2003})[effect.attr];
    if(attr===undefined)throw Error('Unsupported acquired base attribute '+effect.attr);
    const entry=out[form]||(out[form]={});entry[attr]=(entry[attr]||0)+effect.value;
  }
  return out;
}
function acAdvanced(ids,form,index){
  const out=[];
  for(const row of acRows(ids))if((row.forms||[]).includes(form))for(const effect of row.equipAdvancedEffects||[]){
    const attrIndex=index.get(effect.attr);if(attrIndex===undefined)throw Error('Missing acquired attribute '+effect.attr);
    out.push({attrIndex,value:effect.value});
  }
  return out;
}
function acOptions(options){return {...options,productBaseCritMultiplier:laozuCalcProductBaseCritMultiplier(options),talents:acMergeBase(options.talents,options.acquiredTalentPicks)};}

/* state-ui-safety-v1 */
let stateUiReady=false,stateUiGeneration=0,stateUiRun=null,stateUiStoredOriginal=null,stateUiRestoreBlocked=false;
const stateUiWeightLimit=9999,stateUiZeroWeightPolicy=C("zero"),stateUiProductBaseCritMultiplier=C(2),stateUiSaveError=C(""),stateUiWeightNotice=C("");
function stateUiClone(value) { return JSON.parse(JSON.stringify(value)); }
function stateUiFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const item of Object.values(value)) stateUiFreeze(item);
    Object.freeze(value);
  }
  return value;
}
function stateUiKeyboardScrollDelta(rect, viewport) {
  if(!viewport?.keyboardOpen||Math.abs((viewport.scale??1)-1)>.02||!Number.isFinite(rect?.top)||!Number.isFinite(rect?.bottom))return 0;
  const top=viewport.top+12,bottom=viewport.top+viewport.height-12;
  if(bottom<=top)return 0;
  if(rect.bottom-rect.top>bottom-top)return rect.top-top;
  if(rect.bottom>bottom)return rect.bottom-bottom;
  if(rect.top<top)return rect.top-top;
  return 0;
}
function stateUiScrollFocusedIntoViewport(target,viewport,doc,win) {
  let remaining=stateUiKeyboardScrollDelta(target.getBoundingClientRect(),viewport);
  if(!remaining)return 0;
  const root=doc.scrollingElement||doc.documentElement;
  let moved=0,usedRoot=false;
  for(let parent=target.parentElement;parent&&Math.abs(remaining)>.5;parent=parent.parentElement){
    const isRoot=parent===root;
    if(!isRoot&&!/auto|scroll|overlay/.test(win.getComputedStyle(parent).overflowY))continue;
    if(parent.scrollHeight<=parent.clientHeight)continue;
    const before=parent.scrollTop;
    parent.scrollTop=Math.max(0,Math.min(parent.scrollHeight-parent.clientHeight,before+remaining));
    const consumed=parent.scrollTop-before;moved+=consumed;remaining-=consumed;
    if(isRoot)usedRoot=true;
  }
  if(!usedRoot&&Math.abs(remaining)>.5&&root){
    const before=root.scrollTop;
    root.scrollTop=Math.max(0,Math.min(root.scrollHeight-root.clientHeight,before+remaining));
    moved+=root.scrollTop-before;
  }
  return moved;
}
function stateUiInstallKeyboardViewport(doc,win) {
  if(!doc?.addEventListener||!win?.visualViewport?.addEventListener||typeof win.requestAnimationFrame!=='function')return null;
  if(win.__laozuKeyboardViewportDispose)return win.__laozuKeyboardViewportDispose;
  const vv=win.visualViewport,html=doc.documentElement;
  let session=null,frame=null,disposed=false;
  const editable=target=>target?.matches?.('input:not([type=button]):not([type=submit]):not([type=reset]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]):not([type=color]),textarea,[contenteditable=true]')&&!target.disabled&&!target.readOnly;
  const geometry=()=>{
    // Compare the current layout viewport with the visible viewport, never a
    // historical maximum: desktop resizing/rotation must not resemble a keyboard.
    const normalHeight=Math.max(win.innerHeight||0,html.clientHeight||0,vv.height);
    const keyboardOpen=!!session&&normalHeight-vv.height>Math.max(80,Math.min(120,normalHeight*.25));
    return {keyboardOpen,top:vv.offsetTop||0,height:vv.height,scale:vv.scale||1};
  };
  function update(){
    frame=null;if(disposed)return;
    if(session&&(!session.target.isConnected||doc.activeElement!==session.target))session=null;
    const view=geometry();
    html.classList.toggle('state-ui-keyboard-open',view.keyboardOpen);
    html.style.setProperty('--state-ui-visible-height',view.height+'px');
    html.style.setProperty('--state-ui-visible-top',view.top+'px');
    // A viewport expansion/keyboard dismissal never changes document scroll.
    // A new focus or further keyboard contraction can reveal the caret again.
    if(session&&view.keyboardOpen&&!session.userMoved&&(!session.keyboardSeen||view.height<=session.lastHeight))stateUiScrollFocusedIntoViewport(session.target,view,doc,win);
    if(session){session.keyboardSeen=view.keyboardOpen;session.lastHeight=view.height;}
  }
  function schedule(){if(disposed||frame!==null)return;frame=win.requestAnimationFrame(update);}
  function focus(event){if(editable(event.target)){session={target:event.target,userMoved:false,keyboardSeen:false,lastHeight:vv.height};schedule();}}
  function blur(){session=null;schedule();}
  function userScroll(){if(session)session.userMoved=true;}
  function pointer(event){if(session&&event.target!==session.target&&!session.target.contains?.(event.target))session.userMoved=true;}
  function pagehide(event){if(!event.persisted)dispose();}
  function dispose(){
    if(disposed)return;disposed=true;if(frame!==null)win.cancelAnimationFrame(frame);frame=null;
    doc.removeEventListener('focusin',focus,true);doc.removeEventListener('focusout',blur,true);
    doc.removeEventListener('touchmove',userScroll,true);doc.removeEventListener('wheel',userScroll,true);doc.removeEventListener('pointerdown',pointer,true);
    vv.removeEventListener('resize',schedule);vv.removeEventListener('scroll',schedule);win.removeEventListener('resize',schedule);win.removeEventListener('pagehide',pagehide);
    html.classList.remove('state-ui-keyboard-open');html.style.removeProperty('--state-ui-visible-height');html.style.removeProperty('--state-ui-visible-top');
    if(win.__laozuKeyboardViewportDispose===dispose)delete win.__laozuKeyboardViewportDispose;
  }
  doc.addEventListener('focusin',focus,true);doc.addEventListener('focusout',blur,true);
  doc.addEventListener('touchmove',userScroll,{capture:true,passive:true});doc.addEventListener('wheel',userScroll,{capture:true,passive:true});doc.addEventListener('pointerdown',pointer,true);
  vv.addEventListener('resize',schedule);vv.addEventListener('scroll',schedule);win.addEventListener('resize',schedule);win.addEventListener('pagehide',pagehide);
  win.__laozuKeyboardViewportDispose=dispose;return dispose;
}
function stateUiLayoutErrors(pieces, board, holdings) {
  const errors=[], occupied=new Set(), copies=new Set();
  const counts=new Map((holdings||[]).map(item=>[item.equipId,item.count]));
  const equips=new Map(z.equips.map(item=>[item.id,item]));
  const shapes=new Map(z.shapes.map(item=>[item.id,item]));
  const blocked=new Set(board.blocked||[]), nextCopy=new Map();
  if (!Array.isArray(pieces)||pieces.length>42) return ['摆盘法宝列表格式不正确或超过 42 件'];
  for (const piece of pieces) {
    const eq=equips.get(piece?.equipId), name=eq?.name||String(piece?.equipId);
    if (!eq) { errors.push('摆盘含未知法宝 '+name); continue; }
    if (!Array.isArray(piece.cells)||!piece.cells.length||piece.cells.length>42) { errors.push(name+' 没有有效占格或超过 42 格'); continue; }
    const validCells=piece.cells.every(cell=>Number.isInteger(cell)&&cell>=0&&cell<42);
    if (!validCells) { errors.push(name+' 的格位必须是 0–41 的整数'); continue; }
    const minRow=Math.min(...piece.cells.map(cell=>Math.floor(cell/7))), minCol=Math.min(...piece.cells.map(cell=>cell%7));
    const actual=piece.cells.map(cell=>[Math.floor(cell/7)-minRow,cell%7-minCol]).map(cell=>cell.join(',')).sort();
    const shape=shapes.get(eq.shapeId), expected=(shape?.cells||[]).map(cell=>cell.join(',')).sort();
    if (JSON.stringify(actual)!==JSON.stringify(expected)) errors.push(name+' 的占格与固定朝向形状不符');
    for (const cell of piece.cells) {
      if (Math.floor(cell/7)>=board.rows||cell%7>=board.cols) errors.push(name+' 越出当前背包');
      if (blocked.has(cell)) errors.push(name+' 占据未解锁格');
      if (occupied.has(cell)) errors.push(name+' 与其他法宝占格重叠');
      occupied.add(cell);
    }
    const copy=piece.copyIndex??(nextCopy.get(eq.id)||0);nextCopy.set(eq.id,Math.max(nextCopy.get(eq.id)||0,copy+1));
    if (!Number.isInteger(copy)||copy<0||copy>=99||copy>=(counts.get(eq.id)||0)) errors.push(name+' 的单件编号不在持有清单内');
    const key=eq.id+':'+copy;
    if (copies.has(key)) errors.push(name+' 的同一件法宝被重复使用');
    copies.add(key);
    if (piece.awakenLevel!==undefined&&(!Number.isInteger(piece.awakenLevel)||piece.awakenLevel<0||piece.awakenLevel>(AWDB[eq.id]?.maxLevel??0))) errors.push(name+' 的觉醒等级不合法');
  }
  return [...new Set(errors)];
}
function stateUiLegacyWeightTag(weights) {
  const high=Object.entries(weights).filter(([,value])=>value>stateUiWeightLimit);
  return high.length?{legacyHighWeights:Object.fromEntries(high)}:{};
}
function stateUiReadWeights(input, recover, issues) {
  const weights=q0(),known=new Set(Object.keys(weights)),values=input.weightMul;
  const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
  const previous=input.legacyHighWeights;
  // Old exported configurations carry these original serializer fields and
  // have no zero-policy marker. A partial, newly supplied object is not one.
  const oldExport=input.zeroWeightPolicy===undefined&&object(input.holdings)&&Array.isArray(input.talentPicks)
    &&typeof input.critRateTouched==='boolean'&&typeof input.budgetMs==='number'&&typeof input.objectiveKind==='string';
  if(previous!==undefined&&(!object(previous)||Object.entries(previous).some(([key,value])=>
    !known.has(key)||!Number.isSafeInteger(value)||value<=stateUiWeightLimit||value!==values?.[key]))){
    if(!recover)throw Error('历史超限权重标记与倍率不符');
    issues?.push('已忽略不匹配的历史权重标记');
  }
  if(values===undefined)return weights;
  if(!object(values)){
    if(!recover)throw Error('权重格式不正确');
    issues?.push('权重表格式异常，已恢复默认倍率 1');
    return weights;
  }
  for(const [key,raw] of Object.entries(values)){
    if(!known.has(key)){
      if(!recover)throw Error('未知权重属性 '+key);
      issues?.push('已忽略未知权重属性 '+key);continue;
    }
    const name=da(Number(key))?.name||key;
    const value=recover&&typeof raw==='number'&&raw>=0?Math.floor(raw):raw;
    if(!Number.isSafeInteger(value)||value<0){
      if(!recover)throw Error('权重倍率必须是 0–9999 的整数');
      issues?.push(name+' 的倍率无效，已恢复为 1');continue;
    }
    if(value>stateUiWeightLimit){
      if(!recover&&!oldExport&&previous?.[key]!==value)throw Error('权重倍率必须是 0–9999 的整数');
      if(previous?.[key]!==value)issues?.push(name+' 的历史倍率 '+value+' 按原值计分');
    }else if(raw!==value)issues?.push(name+' 的小数倍率按旧版规则取整为 '+value);
    weights[key]=value;
  }
  return weights;
}
function stateUiNormalize(input, allowLegacyOverflow=false, weightIssues) {
  const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
  if (!object(input)||input.version!==1) throw Error('配置版本或格式不正确');
  const integer=(key,fallback,min,max)=>{
    if (input[key]===undefined) return fallback;
    if (!Number.isSafeInteger(input[key])||input[key]<min||input[key]>max) throw Error(key+' 必须在 '+min+'–'+max+' 之间');
    return input[key];
  };
  const choice=(key,fallback,values)=>{const value=input[key]??fallback;if(!values.includes(value))throw Error(key+' 无效');return value;};
  const bool=(key,fallback)=>{if(input[key]===undefined)return fallback;if(typeof input[key]!=='boolean')throw Error(key+' 必须为布尔值');return input[key];};
  const equips=new Map(z.equips.map(item=>[item.id,item]));
  if (input.holdings!==undefined&&!object(input.holdings)) throw Error('持有清单格式不正确');
  const holdings={};
  for (const [key,count] of Object.entries(input.holdings||{})) {
    if (!equips.has(Number(key))) throw Error('持有清单含未知法宝 '+key);
    if (!Number.isInteger(count)||count<0||count>99) throw Error('每种法宝数量必须是 0–99 的整数');
    if(count)holdings[key]=count;
  }
  const boardRows=integer('boardRows',6,1,6),boardCols=integer('boardCols',7,1,7);
  if(input.blockedCells!==undefined&&!Array.isArray(input.blockedCells))throw Error('未解锁格格式不正确');
  const blockedCells=[...new Set(input.blockedCells||[])];
  if(blockedCells.some(cell=>!Number.isInteger(cell)||cell<0||cell>=42))throw Error('未解锁格必须是 0–41 的整数');
  const critRatePct=input.critRatePct??35;
  if(!Number.isFinite(critRatePct)||critRatePct<0||critRatePct>100)throw Error('基础暴击率必须在 0–100% 之间');
  const weightedMode=choice('weightedMode','linear',['linear','product']);
  const productBaseCritMultiplier=input.productBaseCritMultiplier===undefined?(weightedMode==='product'?1:2):input.productBaseCritMultiplier;
  laozuCalcProductBaseCritMultiplier({productBaseCritMultiplier});
  const weightMul=stateUiReadWeights(input,allowLegacyOverflow,weightIssues);
  const picks=(key,normal,label)=>{
    const value=input[key]??[0,0,0,0];
    if(!Array.isArray(value)||value.length>193||(!allowLegacyOverflow&&value.slice(4).some(Boolean)))throw Error(label+'最多四项；旧档多余项需先清理');
    if(value.some(id=>!Number.isInteger(id)||id<0))throw Error(label+'格式不正确');
    const normalized=normal(value);
    if(value.some((id,index)=>id!==(normalized[index]||0)))throw Error(label+'含未知或重复词条');
    return normalized;
  };
  const talentPicks=picks('talentPicks',ar,'先天天赋'),acquiredTalentPicks=picks('acquiredTalentPicks',acValidate,'后天天赋');
  if(input.elderStars!==undefined&&!object(input.elderStars))throw Error('长老星级格式不正确');
  const elderStars={};
  for(const [key,value] of Object.entries(input.elderStars||{})){
    if(equips.get(Number(key))?.quality!==5||!Number.isInteger(value)||value<0||value>5)throw Error('长老星级无效：'+key);
    if(value)elderStars[key]=value;
  }
  if(input.awaken!==undefined&&!object(input.awaken))throw Error('觉醒配置格式不正确');
  for(const [key,entry] of Object.entries(input.awaken||{})){
    const max=AWDB[key]?.maxLevel;
    if(max===undefined)throw Error('未知觉醒法宝 '+key);
    const levels=Array.isArray(entry)?entry:[entry];
    if(levels.length>99||levels.some(level=>!Number.isInteger(level)||level<0||level>max))throw Error('觉醒等级无效：'+key);
    if(Array.isArray(entry)&&levels.length>(holdings[key]||0))throw Error('觉醒实例超过持有数量：'+key);
  }
  const awaken=awRestore(input.awaken,holdings);
  let currentLayout=null;
  if(input.currentLayout!==undefined&&input.currentLayout!==null){
    const layout=input.currentLayout;
    if(!object(layout)||!Array.isArray(layout.pieces))throw Error('当前摆盘格式不正确');
    // Automatically restored/named configurations may retain a historical
    // screenshot after inventory or board edits. Validate its own geometry and
    // identities without mistaking that comparison baseline for current stock.
    // Explicit cross-address import remains strict against the supplied state.
    const baselineCounts=new Map();
    for(const piece of layout.pieces){const count=baselineCounts.get(piece?.equipId)||0;baselineCounts.set(piece?.equipId,Math.max(count,(piece?.copyIndex??count)+1));}
    const layoutBoard=allowLegacyOverflow?{rows:6,cols:7,blocked:[]}:{rows:boardRows,cols:boardCols,blocked:blockedCells};
    const layoutHoldings=allowLegacyOverflow?[...baselineCounts].map(([equipId,count])=>({equipId,count})):Object.entries(holdings).map(([id,count])=>({equipId:Number(id),count}));
    const errors=stateUiLayoutErrors(layout.pieces,layoutBoard,layoutHoldings);
    const previousShapes={"250305":"0,0|0,1|1,0|1,1","250306":"0,0|0,1|1,0|1,1|2,0"};
    const replaced=allowLegacyOverflow&&layout.pieces.filter(piece=>{
      const predecessor=previousShapes[piece?.equipId];
      if(!predecessor||!Array.isArray(piece.cells)||!piece.cells.length)return false;
      const row0=Math.min(...piece.cells.map(cell=>Math.floor(cell/7))),col0=Math.min(...piece.cells.map(cell=>cell%7));
      const footprint=piece.cells.map(cell=>[Math.floor(cell/7)-row0,cell%7-col0].join(',')).sort().join('|');
      return footprint===predecessor;
    });
    const oldShapeErrors=replaced&&replaced.length?new Set(replaced.map(piece=>
      z.equips.find(equip=>equip.id===piece.equipId).name+' 的占格与固定朝向形状不符')):new Set();
    if(errors.some(message=>!oldShapeErrors.has(message)))throw Error(errors.join('；'));
    if(layout.missing!==undefined&&(!Number.isInteger(layout.missing)||layout.missing<0))throw Error('未识别件数无效');
    if(layout.unexplainedCells!==undefined&&(!Array.isArray(layout.unexplainedCells)||layout.unexplainedCells.some(cell=>!Number.isInteger(cell)||cell<0||cell>=42)))throw Error('待核对格位无效');
    if(errors.length)weightIssues?.push('水系红宝格形已更新，旧摆盘需要重新计算');
    else currentLayout=rr(stateUiClone(layout));
  }
  return {version:1,holdings,boardRows,boardCols,blockedCells:blockedCells.sort((a,b)=>a-b),critRatePct,
    critRateTouched:bool('critRateTouched',false),weightMul,...stateUiLegacyWeightTag(weightMul),objectiveKind:choice('objectiveKind','power',['power','weighted']),
    weightedMode,productBaseCritMultiplier,fillFirst:bool('fillFirst',false),
    budgetMs:integer('budgetMs',20000,500,120000),budgetPresetVersion:1,seed:integer('seed',1,Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER),
    elementFilter:integer('elementFilter',1,1,8),threads:integer('threads',St(),1,15),currentLayout,elderStars,awaken,talentPicks,acquiredTalentPicks,
    zeroWeightPolicy:choice('zeroWeightPolicy','legacy-minimum',['zero','legacy-minimum'])};
}
function stateUiConfigurationKey() { return Ea.value; }
function stateUiFormatSavedAt(value) {
  if (!value) return '';
  // Builds before ISO storage wrote UTC to minute precision without a suffix.
  const legacy = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(value);
  const date = new Date(legacy ? value.replace(' ', 'T') + ':00Z' : value);
  if (!Number.isFinite(date.getTime())) return value;
  const pad = part => String(part).padStart(2, '0');
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
    ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
}
function stateUiOpenModal(dialog) {
  if (!dialog || dialog.open) return;
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else {
    dialog.setAttribute('open', '');
    dialog.querySelector('button')?.focus();
  }
}
function stateUiCloseModal(id) {
  if (typeof document !== 'undefined') document.getElementById(id)?.close?.();
}
function stateUiModalProps(id, close) {
  const cancel = event => { event.preventDefault(); close(); };
  return {id, class:'import-backdrop', role:'dialog', 'aria-modal':'true', 'aria-labelledby':id+'-title',
    ref:stateUiOpenModal, onCancel:cancel,
    onKeyDown:event=>{if(event.key==='Escape'&&typeof event.currentTarget.showModal!=='function')cancel(event);},
    onClick:event=>{if(event.target===event.currentTarget)close();}};
}
function stateUiCancelSolve(reason='已取消本次计算，未采用结果', clearResult=false) {
  if(!stateUiReady)return;
  stateUiGeneration++;
  const handle=r1;r1=null;stateUiRun=null;
  if(handle){try{if(typeof handle.cancel==='function')handle.cancel();else handle.stop();}catch{}}
  be.value=false;Ce.value=null;B1.value=null;s1.value=null;g1.value=null;
  if(clearResult){pe.value=null;t1.value=null;I0.value=[];Bt.value={};ye.value=[];}
  else if(handle)ye.value=[...ye.value,reason];
}
function stateUiBackupStored(key,raw) {
  if(localStorage.getItem(key)!==raw)throw Error('存档已在其他页面更改，请重新载入');
  const base=key+':recovery-original';
  for(let index=0;;index++){
    const backup=index?base+':'+index:base,previous=localStorage.getItem(backup);
    if(previous===raw)return;
    if(previous!==null)continue;
    localStorage.setItem(backup,raw);
    if(localStorage.getItem(backup)!==raw)throw Error('原始存档备份未能验证');
    return;
  }
}
function stateUiWriteCurrent(remove=false) {
  if(stateUiRestoreBlocked)return false;
  try{
    if(stateUiStoredOriginal!==null)stateUiBackupStored(A1,stateUiStoredOriginal);
    // An interrupted first migration can still copy a legacy state on reload.
    // Preserve an explicit reset there until the one-time marker is written.
    const migrationPending=remove&&A1.split(':')[1]==='official'&&localStorage.getItem(A1.replace(/state$/,'migration'))===null;
    if(remove&&!migrationPending)localStorage.removeItem(A1);else localStorage.setItem(A1,JSON.stringify(fa()));
    stateUiStoredOriginal=null;Ve.value=true;stateUiSaveError.value='';return true;
  }catch(error){
    Ve.value=false;stateUiSaveError.value='当前更改尚未保存：'+(error?.message||error?.name||'存储写入失败')+'。旧存档保留，可重试或导出当前配置。';return false;
  }
}
function stateUiRestoreCurrent() {
  let raw;
  try{raw=localStorage.getItem(A1);}
  catch{stateUiRestoreBlocked=true;Ve.value=false;stateUiSaveError.value='旧存档无法读取，已暂停写入。';return false;}
  try{localStorage.setItem(A1+':probe','1');localStorage.removeItem(A1+':probe');Ve.value=true;}catch{Ve.value=false;}
  if(raw===null){stateUiRestoreBlocked=false;stateUiStoredOriginal=null;stateUiSaveError.value='';return true;}
  try{
    const saved=JSON.parse(raw);
    stateUiLoad(saved);
    if(saved.budgetPresetVersion!==1)He.value=20000;
    // Migration stays in memory until the next user save.
    stateUiStoredOriginal=saved.zeroWeightPolicy===undefined||stateUiWeightNotice.value?raw:null;
    stateUiRestoreBlocked=false;stateUiSaveError.value='';return true;
  }catch(error){
    stateUiStoredOriginal=raw;stateUiRestoreBlocked=true;
    stateUiSaveError.value='旧存档未载入：'+error.message+'。已保留原文，暂停写入。';return false;
  }
}
function stateUiWritePlans(next) {
  try{
    const raw=localStorage.getItem(ba);
    if(raw!==null){
      let stored;try{stored=JSON.parse(raw);}catch{}
      const byName=new Map(next.map(plan=>[plan.name,plan]));
      const needsBackup=!Array.isArray(stored)||stored.some(plan=>{
        if(!plan||typeof plan.name!=='string'||plan.state?.version!==Ft)return true;
        if(JSON.stringify(plan.state)===JSON.stringify(byName.get(plan.name)?.state))return false;
        const issues=[];stateUiReadWeights(plan.state,true,issues);
        return plan.state.zeroWeightPolicy===undefined||issues.length>0;
      });
      if(needsBackup)stateUiBackupStored(ba,raw);
    }
    localStorage.setItem(ba,JSON.stringify(next));f1.value=next;
  }catch(error){alert('方案未保存：'+(error?.message||'存储写入失败')+'。原方案保留。');}
}
function stateUiSave() {
  if(stateUiReady){
    const key=stateUiConfigurationKey();
    if(stateUiRun&&stateUiRun.key!==key)stateUiCancelSolve('配置已更改，本次计算已取消；请重新开始');
  }
  return stateUiWriteCurrent();
}
function stateUiLoad(input,strict=false) {
  const issues=[],normalized=stateUiNormalize(input,!strict,issues);
  if(stateUiReady)stateUiCancelSolve('已载入另一份配置，本次计算已取消');
  stateUiApplyNormalized(normalized);stateUiZeroWeightPolicy.value=normalized.zeroWeightPolicy;
  stateUiProductBaseCritMultiplier.value=normalized.productBaseCritMultiplier;
  stateUiWeightNotice.value=issues.join('；');
  if(stateUiReady&&stateUiStoredOriginal!==null)stateUiRestoreBlocked=false;
  return stateUiClone(normalized);
}
function stateUiImport(input) { const state=stateUiLoad(input,true);return {state,saved:stateUiSave()}; }
function stateUiSourceRows(eq,piece,options,stars,attrName) {
  const rows=[],add=(kind,name,attr,value)=>{if(value)rows.push({kind,attr,attrName:attrName(attr),value,skillName:name,skillDesc:'对本件基础属性生效',fromName:name});};
  for(const attr of [2001,2002,2003])add('star',eq.elder?.name?'长老星级 · '+eq.elder.name:'长老星级',attr,_t(eq,stars)*de);
  const level=awPieceLevel(piece,options);
  for(const [attr,value] of Object.entries(awEffects(eq,level).baseBonus))add('awakening','本件觉醒 '+level,Number(attr),value);
  const acquired=acMergeBase({},options.acquiredTalentPicks);
  const innate=[...new Set((options.innateTalentPicks||[]).slice(0,x1))]
    .map(id=>z.talents.find(row=>row.id===id)).filter(row=>row&&innateMatchesForm(row,eq.weaponForm));
  if(innate.length){for(const row of innate)add('innate',row.name,({2004:2001,2005:2002,2006:2003})[row.attr],row.value);}
  else for(const attr of [2001,2002,2003])add('innate','先天天赋',attr,(options.talents?.[eq.weaponForm]?.[attr]||0)-(acquired[eq.weaponForm]?.[attr]||0));
  for(const row of acRows(options.acquiredTalentPicks))if((row.forms||[]).includes(eq.weaponForm))for(const effect of row.equipBaseEffects||[])add('acquired-base',row.name,({2004:2001,2005:2002,2006:2003})[effect.attr],effect.value);
  return rows;
}
function stateUiSourceText(source) {
  const labels={star:'长老星级',awakening:'觉醒基础加成',innate:'先天天赋','acquired-base':'后天天赋',acquired:'后天天赋',aura:'背包光环',neighbor:'相邻法宝'};
  if(source.kind==='self')return '本件技能「'+source.skillName+'」：每件 +'+_1(source.perUnit||0)+' × '+(source.matchedNames?.length||0)+' 件相邻（'+(source.matchedNames||[]).join('、')+'）';
  return (labels[source.kind]||'法宝效果')+' · '+(source.fromName||'')+'「'+source.skillName+'」';
}
function stateUiCompactBuffRows(eq) {
  // Keep the published compact preview and click-to-expand description. Like
  // the selected-list base stats, its preview follows the first owned copy;
  // full per-instance effects remain in the solve result's source details.
  const level=awLevel({awaken:Aw.value},eq.id,0);
  return awSkills(eq,level).flatMap(id=>{const skill=kr.get(id);return skill?_r(skill):[];});
}
function stateUiModelControls() {
  const legacy=stateUiZeroWeightPolicy.value==='legacy-minimum';
  return r('div',{class:'state-ui-model-controls',children:[
    r('p',{class:legacy?'warn small':'muted small',children:legacy?'此旧方案沿用旧口径：倍率 0 仍按 1% 权重计价。可主动转换，转换会改变结果。':'倍率 0 表示该项权重为零；填满要求请使用“强制填满背包”。'}),
    legacy?r('button',{type:'button',onClick:()=>{stateUiZeroWeightPolicy.value='zero';K();},children:'将此方案转换为真正零权重'}):null
  ]});
}
function stateUiPersistencePanel() {
  const failed=!Ve.value||!!stateUiSaveError.value,notice=stateUiWeightNotice.value;
  if(!failed&&!notice)return null;
  return r('div',{class:'state-ui-persistence warn small',role:'status',children:[notice,failed&&(stateUiSaveError.value||'当前配置尚未保存。'),
    failed&&r('button',{type:'button',onClick:()=>stateUiRestoreBlocked?stateUiRestoreCurrent():stateUiSave(),children:stateUiRestoreBlocked?'重新读取存档':'重试保存'}),
    failed&&r('button',{type:'button',onClick:()=>{if(typeof window.openTalentTransfer==='function')window.openTalentTransfer();else alert(JSON.stringify({format:'laozu-current-config-v1',state:fa()}));},children:'显示并导出当前配置'})]});
}
function stateUiResultNotice() {
  return e0.value?r('p',{class:'state-ui-result-stale warn',role:'status',children:'此结果使用上次计算的配置快照，已与当前输入不同；得分与明细保留原口径，暂停实时对照，请重新计算。'}):null;
}
function stateUiBoardOptions(best) { return best?.objectiveSnapshot||stateUiRun?.request.objective||We.value; }
function stateUiStartSolve() {
  if(be.value||at.value)return;
  let request;
  try {
    // A previous screenshot is a comparison baseline and may legitimately be
    // stale after inventory edits. It is independently checked as an incumbent.
    stateUiNormalize({...fa(),currentLayout:null});
    request=stateUiFreeze(stateUiClone(awPrepareIncumbentRequest({holdings:Te.value,board:c0.value,objective:We.value,budgetMs:He.value,seed:Xe.value},Ae.value,pe.value,Na.value===Ea.value)));
  }catch(error){ye.value=[...ye.value,'无法开始计算：'+error.message];return;}
  const generation=++stateUiGeneration,key=stateUiConfigurationKey();
  stateUiRun={generation,key,request};be.value=true;Ce.value=null;B1.value=null;g1.value=null;s1.value=null;I0.value=[];Be.value='layout';
  const current=()=>generation===stateUiGeneration&&stateUiRun?.generation===generation;
  const fillFirst=(request.objective.fillBonus??0)>0,usableCells=la(request.board);
  ye.value=['开始计算：'+request.holdings.reduce((sum,row)=>sum+row.count,0)+' 件候选 · 可用格 '+usableCells+' · 口径 '+(request.objective.kind==='power'?'战力':'自定义权重')+' · 预算 '+request.budgetMs/1000+' 秒 · 种子 '+request.seed];
  let lastScore=-Infinity,lastFilled=0,handle;
  const failure=error=>{if(!current())return;if(error?.name!=='AbortError')ye.value=[...ye.value,'计算失败：'+(error?.message||String(error))];};
  try {
    handle=Vn(z,request,{threads:c1.value,onProgress:progress=>{
      if(!current())return;
      Ce.value=progress;
      if(progress.best)B1.value={...progress.best,objectiveSnapshot:request.objective};
      if(progress.best&&u0(fillFirst,progress.best.filledCells,Math.round(progress.bestScore),lastFilled,Math.round(lastScore))){
        const filled=progress.best.filledCells,occupiedImprovement=fillFirst&&filled>lastFilled&&Math.round(progress.bestScore)<=Math.round(lastScore),thread=(progress.thread??0)+1;
        ye.value=[...ye.value,occupiedImprovement
          ?'['+(progress.elapsedMs/1000).toFixed(1)+'s] 占格提升（线程 '+thread+'）：'+lastFilled+'/'+usableCells+' → '+filled+'/'+usableCells+'，总分 '+Re(progress.bestScore)+'（较此前最优 '+Re(progress.bestScore-lastScore)+'，按「强制填满」取占格更多的方案）'
          :'['+(progress.elapsedMs/1000).toFixed(1)+'s] 新最优（线程 '+thread+'）：总分 '+Re(progress.bestScore)+'（攻 '+Re(progress.best.atk)+' / 防 '+Re(progress.best.def)+' / 血 '+Re(progress.best.hp)+'），占格 '+filled+'/'+usableCells];
        lastScore=progress.bestScore;lastFilled=filled;
      }
    }});
    r1=handle;
    Promise.resolve(handle.info).then(info=>{
      if(!current())return;Fl.value=info;
      ye.value=[...ye.value,info.mode==='worker'?'求解在 '+info.threads+' 个 Worker 线程中并行进行，各线程种子不同、取最优':'当前环境不支持 Worker，已回退主线程分片执行'];
    }).catch(()=>{});
    Promise.resolve(handle.promise).then(result=>{
      if(!current())return;
      if(!result||!Number.isFinite(result.score)||!Array.isArray(result.pieces))throw Error('求解器未返回有效结果');
      const errors=Jn(result.pieces,request.board,request.holdings);
      if(errors.length)throw Error('结果未通过合法性校验：'+errors.join('；'));
      const detail=Q1(z,result.pieces,request.objective),actual=request.objective.kind==='power'?detail.powerTotal:detail.weightedTotal;
      if(Math.abs(actual-result.score)>1e-6*Math.max(1,Math.abs(actual)))throw Error('结果分数与请求快照复算不一致');
      const completed={...result,score:actual,objectiveSnapshot:request.objective,requestSnapshot:request};
      awRememberIncumbent(request,completed);Na.value=key;pe.value=completed;t1.value=detail;B1.value=null;I0.value=[];
      const counts={};for(const piece of completed.pieces)counts[piece.equipId]=(counts[piece.equipId]||0)+1;Bt.value=counts;
      const completion=completed.warning?'计算结束，保留有效结果':completed.stopped?'已手动中断，返回当前最优':'已达耗时上限，自动停止';
      ye.value=[...ye.value,completion,...(completed.warning?[completed.warning]:[]),'最终解：总分 '+Re(actual)+'，共 '+completed.pieces.length+' 件，占格 '+completed.filledCells+'/'+completed.usableCells+'，累计迭代 '+completed.iterations.toLocaleString('zh-CN')+' 次'];
      be.value=false;awShowCompletedLayout(completed);
    }).catch(failure).finally(()=>{if(current()){be.value=false;Ce.value=null;B1.value=null;r1=null;stateUiRun=null;}});
  }catch(error){failure(error);if(current()){be.value=false;Ce.value=null;B1.value=null;r1=null;stateUiRun=null;}}
}
const z=(function withDeferredTiers(catalog, load) {
  let pending = true, rows;
  return Object.defineProperty(catalog, 'scoreTiers', {
    enumerable: true, configurable: true,
    get() {
      if (pending) { rows = load(); pending = false; }
      return rows;
    },
    set(value) { rows = value; pending = false; }
  });
})(Object.assign((function restoreCatalogRows(catalog, names) {
  for (const name of names) {
    const rows = [];
    for (const group of catalog[name]) {
      const columns = Object.entries(group);
      const start = rows.length, count = columns[0][1].length;
      for (let i = 0; i < count; i++) rows.push({});
      for (const [key, values] of columns) {
        for (let i = 0; i < count; i++) rows[start + i][key] = values[i];
      }
    }
    catalog[name] = rows;
  }
  return catalog;
})(JSON.parse('{"meta":{"extractedAt":"2026-12-07","resourceVersion":"2612051227 先遣局部配置","equipCount":379,"shapeCount":154,"skillCount":330,"shapeDeviations":[20110,20312],"awakeningCount":84,"awakeningTotal":84},"attrs":[{"id":2001,"name":"攻击力","kind":1,"nPower":10},{"id":2002,"name":"防御","kind":1,"nPower":10},{"id":2003,"name":"生命值","kind":1,"nPower":0.20000000298023224},{"id":2004,"name":"攻击力百分比","kind":2,"nPower":0},{"id":2005,"name":"防御百分比","kind":2,"nPower":0},{"id":2006,"name":"生命值百分比","kind":2,"nPower":0},{"id":2025,"name":"增伤","kind":2,"nPower":10},{"id":2027,"name":"暴击增伤","kind":2,"nPower":5},{"id":2045,"name":"治疗效果","kind":2,"nPower":10},{"id":2047,"name":"汲取","kind":2,"nPower":0},{"id":2049,"name":"汲取率","kind":2,"nPower":10},{"id":2069,"name":"护盾效果","kind":2,"nPower":5},{"id":2082,"name":"穿甲百分比","kind":2,"nPower":2.5},{"id":2009,"name":"暴击","kind":2,"nPower":10},{"id":2070,"name":"破盾强化","kind":2,"nPower":5},{"id":2072,"name":"怒气回复效率","kind":2,"nPower":2}],"shapes":[{"id":10101,"name":"金戒","cells":[[0,0]],"width":1,"height":1},{"id":10102,"name":"分金刀","cells":[[0,0],[0,1]],"width":2,"height":1},{"id":10103,"name":"重金短矛","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10104,"name":"重金破阵矛","cells":[[0,0],[1,0],[2,0],[3,0]],"width":1,"height":4},{"id":10105,"name":"玄金重剑","cells":[[0,0],[1,0],[2,0]],"width":1,"height":3},{"id":10106,"name":"玄金碎甲剑","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":10107,"name":"曜金寸刀","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10108,"name":"曜金战身刀","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":10109,"name":"蕴金枪","cells":[[0,0],[1,0]],"width":1,"height":2},{"id":10201,"name":"枯荣种","cells":[[0,0]],"width":1,"height":1},{"id":10202,"name":"老山参","cells":[[0,0],[1,0]],"width":1,"height":2},{"id":10203,"name":"木灵护臂（正式版）","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10204,"name":"木灵玉如意","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":10205,"name":"噬元喷菇","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10206,"name":"千瘴断魂琴","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":10207,"name":"千瘴短笛","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10208,"name":"噬元大丽花","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10209,"name":"静心木鱼","cells":[[0,0],[0,1]],"width":2,"height":1},{"id":10301,"name":"流水散","cells":[[0,0]],"width":1,"height":1},{"id":10302,"name":"净魂刃","cells":[[0,0],[1,0]],"width":1,"height":2},{"id":10303,"name":"霜华轻剑","cells":[[0,0],[1,0],[2,0]],"width":1,"height":3},{"id":10304,"name":"霜华千影剑","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":10305,"name":"冰魄护肩","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10306,"name":"冰魄凝神甲","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10307,"name":"急冻瓜锤","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10308,"name":"急冻流星锤","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":10309,"name":"净魂锤","cells":[[0,0],[0,1]],"width":2,"height":1},{"id":10401,"name":"炎脉髓","cells":[[0,0]],"width":1,"height":1},{"id":10402,"name":"燎魂唢呐","cells":[[0,0],[1,0]],"width":1,"height":2},{"id":10403,"name":"至阳火鉴","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10404,"name":"至阳风火轮","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10405,"name":"炽影长刀","cells":[[0,0],[1,0],[2,0]],"width":1,"height":3},{"id":10406,"name":"炽影破锋刃","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":10407,"name":"拜火铃铛","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10408,"name":"拜火焚星鼓","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":10409,"name":"燎魂刀","cells":[[0,0],[0,1]],"width":2,"height":1},{"id":10501,"name":"玄黄令","cells":[[0,0]],"width":1,"height":1},{"id":10502,"name":"破岩锤","cells":[[0,0],[0,1]],"width":2,"height":1},{"id":10503,"name":"撼地重锤","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10504,"name":"憾地震魄锤","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":10505,"name":"坤元大钟","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10506,"name":"坤元生息铠","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10507,"name":"崩山长枪","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10508,"name":"崩山裂魂枪","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":10509,"name":"破岩枪","cells":[[0,0],[1,0]],"width":1,"height":2},{"id":10601,"name":"雷灵珠","cells":[[0,0]],"width":1,"height":1},{"id":10602,"name":"天诛令","cells":[[0,0],[1,0]],"width":1,"height":2},{"id":10603,"name":"鸣雷长剑","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10604,"name":"鸣雷诛邪剑","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":10605,"name":"玄阴锁链（正式版）","cells":[[0,0],[0,1],[0,2]],"width":3,"height":1},{"id":10606,"name":"玄阴霹雳袋","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10607,"name":"雷元腿甲","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10608,"name":"雷元乌龙旗","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":10609,"name":"雷灵剑","cells":[[0,0],[0,1]],"width":2,"height":1},{"id":10701,"name":"邪源珠","cells":[[0,0]],"width":1,"height":1},{"id":10702,"name":"玄阴枪","cells":[[0,0],[1,0]],"width":1,"height":2},{"id":10703,"name":"血灵短矛","cells":[[0,0],[1,0],[2,0]],"width":1,"height":3},{"id":10704,"name":"血灵钻魂枪","cells":[[0,0],[1,0],[2,0],[3,0]],"width":1,"height":4},{"id":10705,"name":"欢愉短匕","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10706,"name":"欢愉蚀骨刃","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":10707,"name":"炼魂小幡","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10708,"name":"炼魂万千幡","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":10709,"name":"玄阴旗","cells":[[0,0],[0,1]],"width":2,"height":1},{"id":10801,"name":"大力丸","cells":[[0,0]],"width":1,"height":1},{"id":10802,"name":"灵兽肉","cells":[[0,0],[0,1]],"width":2,"height":1},{"id":10803,"name":"罡体腰带","cells":[[0,0],[0,1],[0,2]],"width":3,"height":1},{"id":10804,"name":"罡体不破甲","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10805,"name":"百炼短锤","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":10806,"name":"百炼成金锤","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":10807,"name":"无相念珠","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":10808,"name":"无相渡敌钵","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":10809,"name":"九宫牌","cells":[[0,0],[1,0]],"width":1,"height":2},{"id":20101,"name":"金辉裂穹","cells":[[0,0],[1,0],[2,0],[3,0]],"width":1,"height":4},{"id":20102,"name":"三尖两刃","cells":[[0,0],[0,1],[1,0],[2,0],[3,0]],"width":2,"height":4},{"id":20103,"name":"残虹断影","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20104,"name":"龙渊七星","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20105,"name":"朔气飞星","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20106,"name":"金锋无影","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20107,"name":"金翎荡云","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20108,"name":"亢金贯甲","cells":[[0,0],[1,0],[2,0]],"width":1,"height":3},{"id":20109,"name":"北斗天罡枪","cells":[[0,0],[1,0],[2,0],[3,0]],"width":1,"height":4},{"id":20110,"name":"如意金箍棒","cells":[[0,1],[1,1],[2,1],[3,0],[3,1]],"width":2,"height":4},{"id":20201,"name":"千嶂不破","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20202,"name":"青阳唤春","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20203,"name":"灵泽衔瑞","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20204,"name":"通幽震魄","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20205,"name":"掌天奇韵","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20206,"name":"五毒俱全","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20207,"name":"木3-1御","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":20208,"name":"木3-2乐","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20209,"name":"木4格剑","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20210,"name":"木5格剑","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20301,"name":"凌波惊鸿","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20302,"name":"月华清影","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20303,"name":"玄水护心","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20304,"name":"封神奇卷","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20305,"name":"沧溟凝冰","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20306,"name":"玄冥坠星","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20307,"name":"水3-1剑","cells":[[0,0],[1,0],[2,0]],"width":1,"height":3},{"id":20308,"name":"水3-2御","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":20309,"name":"月杵沉锋","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20310,"name":"上宝沁金","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20311,"name":"晴水华盖","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20312,"name":"弱水涓扇","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20401,"name":"燧火传薪","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20402,"name":"燃欲燎魂","cells":[[0,1],[1,1],[2,1],[3,0],[3,1]],"width":2,"height":4},{"id":20403,"name":"赤霄斩浪","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20404,"name":"烈阳灼心","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20405,"name":"祭火律令","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20406,"name":"南明离炎","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20407,"name":"食为天鼎(活动）","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20408,"name":"乾坤浑天(活动）","cells":[[0,1],[1,1],[2,1],[3,0],[3,1]],"width":2,"height":4},{"id":20409,"name":"火3-1异","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":20410,"name":"火3-2刀","cells":[[0,0],[1,0],[2,0]],"width":1,"height":3},{"id":20501,"name":"宣花裂地","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20502,"name":"十方大山","cells":[[0,1],[0,2],[1,1],[2,0],[2,1]],"width":3,"height":3},{"id":20503,"name":"逐日镇岳","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20504,"name":"五色炼天","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20505,"name":"遁地奇行","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20506,"name":"霸王崩山","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20507,"name":"土3-1锤","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":20508,"name":"土3-2御","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20509,"name":"限时土4格锤","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20510,"name":"限时土5格锤","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20601,"name":"神谕裁罪","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20602,"name":"阳雷裂空","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20603,"name":"截雷断运","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20604,"name":"阴雷回响","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20605,"name":"九霄镇魔","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20606,"name":"五雷号令","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20607,"name":"雷3-1剑","cells":[[0,0],[0,1],[1,0]],"width":2,"height":2},{"id":20608,"name":"雷3-2异","cells":[[0,0],[0,1],[0,2]],"width":3,"height":1},{"id":20701,"name":"邪4-1枪","cells":[[0,0],[1,0],[2,0],[3,0]],"width":1,"height":4},{"id":20702,"name":"邪5-1枪","cells":[[0,0],[0,1],[1,0],[2,0],[3,0]],"width":2,"height":4},{"id":20703,"name":"邪4-2刀","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20704,"name":"邪5-2刀","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20705,"name":"邪4-3幡","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20706,"name":"邪5-3幡","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20707,"name":"邪3-1枪","cells":[[0,0],[1,0],[2,0]],"width":1,"height":3},{"id":20708,"name":"邪3-2刀","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20801,"name":"体4-1御","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20802,"name":"体5-1御","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20803,"name":"体4-2锤","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20804,"name":"体5-2锤","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20805,"name":"体4-3异","cells":[[0,1],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20806,"name":"体5-3异","cells":[[0,0],[0,1],[1,0],[1,1],[2,0]],"width":2,"height":3},{"id":20807,"name":"体3-1御","cells":[[0,0],[0,1],[0,2]],"width":3,"height":1},{"id":20808,"name":"体3-2锤","cells":[[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20809,"name":"鸣玉无极","cells":[[0,0],[0,1],[1,0],[1,1]],"width":2,"height":2},{"id":20810,"name":"无相无我","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20709,"name":"八风箕伯","cells":[[0,0],[1,0],[2,0],[3,0]],"width":1,"height":4},{"id":20710,"name":"九黎兵主","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3},{"id":20411,"name":"无间辟邪","cells":[[0,0],[0,1],[1,0],[2,0]],"width":2,"height":3},{"id":20412,"name":"永劫焚罪","cells":[[0,1],[1,0],[1,1],[2,0],[2,1]],"width":2,"height":3}],"skills":[{"id":[1011,1012,1013,1014,1035,1041,1042,1043,1044,1045,1046,1061,1062,1063,1064,1065,1081,1082,1083,1084,1085,1135,2011,2012,2013,2014,2035,2041,2042,2043,2044,2045,2046,2061,2062,2063,2064,2065,2081,2082,2083,2084,2085,2135,3011,3012,3013,3014,3035,3041,3042,3043,3044,3045,3046,3061,3062,3063,3064,3065,3081,3082,3083,3084,3085,3095,3135,4011,4012,4013,4014,4021,4022,4023,4024,4031,4032,4033,4034,4035,4045,4046,4065,4081,4082,4083,4084,4085,4115,4135,5011,5012,5013,5014,5021,5022,5023,5024,5031,5032,5033,5034,5035,5045,5065,5081,5082,5083,5084,5085,5115,5135,6011,6012,6013,6014,6021,6022,6023,6024,6025,6031,6032,6033,6034,6035,6045,6065,6081,6082,6083,6084,6085,6135,7011,7012,7013,7014,7035,7041,7042,7043,7044,7045,7046,7061,7062,7063,7064,7065,7081,7082,7083,7084,7085,7135,8011,8012,8013,8014,8025,8041,8042,8043,8044,8045,8061,8062,8063,8064,8065,8075,8081,8082,8083,8084,8085,8105,10101,10201,10301,10401,10501,10502,10503,10601,10602,10603,10701,10702,10703,10801,10802,10803,10901,11001,20101,20201,20301,20501,20601,20602,20603,20701,20702,20703,20801,20802,20803,21001,21002,21003,21101,21201,30101,30301,30401,30501,30601,30602,30603,30801,30802,30803,30901,30902,30903,31001,31002,31003,31101,31201,31301,31302,31303,31401,40101,40201,40301,40401,40501,40601,40602,40603,40701,40702,40703,40801,40802,40803,40901,40902,40903,41001,41002,41003,41101,41201,50101,50201,50301,50401,50501,50502,50503,50601,50602,50603,50701,50702,50703,50801,50802,50803,50901,51001,60101,60201,60301,60401,60501,60502,60503,60601,60602,60603,60701,60702,60703,60801,60802,60803,60901,61001,70101,70201,70301,70401,70402,70403,70501,70502,70503,70601,70602,70603,70701,70801,70901,71001,71002,71003,80101,80201,80301,80401,80501,80502,80503,80601,80602,80603,80701,80702,80703,80801,80802,80803,80901,81001],"name":["蕴金戒1","蕴金戒2","蕴金戒3","蕴金戒4","金3-1","重金破阵矛1","重金破阵矛2","重金破阵矛3","重金破阵矛4","三尖两刃","如意金箍棒","玄金碎甲剑1","玄金碎甲剑2","玄金碎甲剑3","玄金碎甲剑4","龙渊七星","曜金战身刀1","曜金战身刀2","曜金战身刀3","曜金战身刀4","强攻","金3-2","枯荣种1","枯荣种2","枯荣种3","枯荣种4","木3-1","木灵玉如意1","木灵玉如意2","木灵玉如意3","木灵玉如意4","青阳唤春","青帝剑","千瘴断魂琴1","千瘴断魂琴2","千瘴断魂琴3","千瘴断魂琴4","五毒俱全","噬元大丽花1","噬元大丽花2","噬元大丽花3","噬元大丽花4","通幽震魄","木3-2","流水散1","流水散2","流水散3","流水散4","水3-1","霜华千影剑1","霜华千影剑2","霜华千影剑3","霜华千影剑4","月华清影","上宝沁金（天蓬）","冰魄凝神甲1","冰魄凝神甲2","冰魄凝神甲3","冰魄凝神甲4","封神奇卷","急冻流星锤1","急冻流星锤2","急冻流星锤3","急冻流星锤4","玄冥坠星","弱水涓扇","水3-2","炎脉髓1","炎脉髓2","炎脉髓3","炎脉髓4","炽影破锋刃1","炽影破锋刃2","炽影破锋刃3","炽影破锋刃4","至阳风火轮1","至阳风火轮2","至阳风火轮3","至阳风火轮4","火3-1","烈阳灼心","永劫焚罪","燃欲燎魂","拜火焚星鼓1","拜火焚星鼓2","拜火焚星鼓3","拜火焚星鼓4","南明离炎","乾坤浑天","火3-2","玄黄令1","玄黄令2","玄黄令3","玄黄令4","坤元生息铠1","坤元生息铠2","坤元生息铠3","坤元生息铠4","憾地震魄锤1","憾地震魄锤2","憾地震魄锤3","憾地震魄锤4","土3-1","十方大山","五色炼天","崩山裂魂枪1","崩山裂魂枪2","崩山裂魂枪3","崩山裂魂枪4","霸王崩山","庚辰龙脉","土3-2","雷灵珠1","雷灵珠2","雷灵珠3","雷灵珠4","玄阴霹雳袋1","玄阴霹雳袋2","玄阴霹雳袋3","玄阴霹雳袋4","阳雷裂空","鸣雷诛邪剑1","鸣雷诛邪剑2","鸣雷诛邪剑3","鸣雷诛邪剑4","雷3-1","感电","阴雷回响","雷元乌龙旗1","雷元乌龙旗2","雷元乌龙旗3","雷元乌龙旗4","雷神","雷3-2","邪源珠1","邪源珠2","邪源珠3","邪源珠4","邪3-1","血灵钻魂枪1","血灵钻魂枪2","血灵钻魂枪3","血灵钻魂枪4","邪5-1","邪5-2","欢愉蚀骨刃1","欢愉蚀骨刃2","欢愉蚀骨刃3","欢愉蚀骨刃4","邪5-2","炼魂万千幡1","炼魂万千幡2","炼魂万千幡3","炼魂万千幡4","邪5-3","邪3-2","大力丸1","大力丸2","大力丸3","大力丸4","体5-1","罡体不破甲1","罡体不破甲2","罡体不破甲3","罡体不破甲4","体5-2","百炼成金锤1","百炼成金锤2","百炼成金锤3","百炼成金锤4","体5-3","体3-1","无相渡敌钵1","无相渡敌钵2","无相渡敌钵3","无相渡敌钵4","体3-2","无相无我","三尖两刃","如意金箍棒","龙渊七星","金锋无影","金辉裂穹","金辉裂穹","金辉裂穹","北斗天罡枪","北斗天罡枪","北斗天罡枪","断虹残影","断虹残影","断虹残影","朔气飞星","朔气飞星","朔气飞星","金翎荡云","亢金贯甲","青阳唤春","太昊司春","五毒俱全","通幽震魄","蕴剑葫芦","蕴剑葫芦","蕴剑葫芦","青枝栖日","青枝栖日","青枝栖日","灵泽衔瑞","灵泽衔瑞","灵泽衔瑞","掌天奇韵","掌天奇韵","掌天奇韵","唤生吴钩","引仙破道","月华清影","封神奇卷","弱水涓扇","玄冥坠星","凌波惊鸿","凌波惊鸿","凌波惊鸿","玄水护心","玄水护心","玄水护心","晴水华盖","晴水华盖","晴水华盖","沧溟凝冰","沧溟凝冰","沧溟凝冰","断流绝响","逆流河珠","玉兔觉醒1","玉兔觉醒3","玉兔觉醒5","天蓬觉醒1","燃欲燎魂","乾坤浑天","烈阳灼心","永劫焚罪","南明离炎","燧火传薪","燧火传薪","燧火传薪","食为天鼎","食为天鼎","食为天鼎","日巡灼恶","日巡灼恶","日巡灼恶","无间辟邪","无间辟邪","无间辟邪","祭火律令","祭火律令","祭火律令","炎驹驰天","赤霄斩浪","十方大山","庚辰龙脉","五色炼天","泰山压顶","灵獐啸岩","灵獐啸岩","灵獐啸岩","九州定海","九州定海","九州定海","遁地奇行","遁地奇行","遁地奇行","逐日镇岳","逐日镇岳","逐日镇岳","萱花裂地","石钟灵佑","阳雷裂空","纠罚神雷(橙)","阴雷回响","五雷号令","惊雷兽吼","惊雷兽吼","惊雷兽吼","免罪阳雷(紫)","免罪阳雷(紫)","免罪阳雷(紫)","截雷断运","截雷断运","截雷断运","九霄镇魔","九霄镇魔","九霄镇魔","神谕裁罪","妙音止戈","凶神戮世","合欢极乐","酆都帝律","煞魔血叉","煞魔血叉","煞魔血叉","剖心夺爱","剖心夺爱","剖心夺爱","勾魂索命","勾魂索命","勾魂索命","恶鬼喋血","花妖魅匕","九黎兵主","八风箕伯","八风箕伯","八风箕伯","真武神镯","无相无我","巨灵擎天","佛门宝杵","天骄伟冠","天骄伟冠","天骄伟冠","鸣玉无极","鸣玉无极","鸣玉无极","丑将破阵","丑将破阵","丑将破阵","酒祖酿厄","酒祖酿厄","酒祖酿厄","叱咤玉革","叱咤玉锤"],"desc":["使相邻金系装备伤害增加2%","使相邻金系装备伤害增加4%","使相邻金系装备伤害增加6%","使相邻金系装备伤害增加10%","每有一件相邻金系装备给本装备提供20%攻击力加成","每有一件相邻金系装备给本装备提供7.5%暴击伤害","每有一件相邻金系装备给本装备提供7.5%暴击伤害","每有一件相邻金系装备给本装备提供7.5%暴击伤害","每有一件相邻金系装备给本装备提供15%暴击伤害","每有一件相邻金系装备给本装备提供15%暴击伤害","每有一件相邻金系装备给本装备提供15%暴击伤害","每有一件相邻金系装备给本装备提供5%伤害加成","每有一件相邻金系装备给本装备提供5%伤害加成","每有一件相邻金系装备给本装备提供5%伤害加成","每有一件相邻金系装备给本装备提供10%伤害加成","每有一件相邻金系装备给本装备提供10%伤害加成","每有一件相邻金系装备给本装备提供20%攻击力加成","每有一件相邻金系装备给本装备提供20%攻击力加成","每有一件相邻金系装备给本装备提供20%攻击力加成","每有一件相邻金系装备给本装备提供40%攻击力加成","每有一件相邻金系装备给本装备提供40%攻击力加成","每有一件相邻金系装备给本装备提供20%攻击力加成","使相邻木系装备生命值提高20%","使相邻木系装备生命值提高30%","使相邻木系装备生命值提高40%","使相邻木系装备生命值提高50%","每有一件相邻木系装备给本装备提供60%生命值加成","每有一件相邻木系装备给本装备提供5%治疗加成","每有一件相邻木系装备给本装备提供5%治疗加成","每有一件相邻木系装备给本装备提供5%治疗加成","每有一件相邻木系装备给本装备提供10%治疗加成","每有一件相邻木系装备给本装备提供10%治疗加成","每有一件相邻木系装备给本装备提供40%攻击力加成","每有一件相邻木系装备给本装备提供20%攻击力加成","每有一件相邻木系装备给本装备提供20%攻击力加成","每有一件相邻木系装备给本装备提供20%攻击力加成","每有一件相邻木系装备给本装备提供40%攻击力加成","每有一件相邻木系装备给本装备提供40%攻击力加成","每有一件相邻木系装备给本装备提供20%生命值加成","每有一件相邻木系装备给本装备提供20%生命值加成","每有一件相邻木系装备给本装备提供20%生命值加成","每有一件相邻木系装备给本装备提供40%生命值加成","每有一件相邻木系装备给本装备提供50%生命值加成","每有一件相邻木系装备给本装备提供20%攻击力加成","使相邻水系装备防御增加40%","使相邻水系装备防御增加60%","使相邻水系装备防御增加80%","使相邻水系装备防御增加100%","每有一件相邻水系装备给本装备提供20%攻击力加成","每有一件相邻水系装备给本装备提供20%攻击力加成","每有一件相邻水系装备给本装备提供20%攻击力加成","每有一件相邻水系装备给本装备提供20%攻击力加成","每有一件相邻水系装备给本装备提供40%攻击力加成","每有一件相邻水系装备给本装备提供40%攻击力加成","每有一件相邻水系装备给本装备提供50%攻击力加成","每有一件相邻水系装备给本装备提供10%护盾值加成","每有一件相邻水系装备给本装备提供10%护盾值加成","每有一件相邻水系装备给本装备提供10%护盾值加成","每有一件相邻水系装备给本装备提供10%护盾值加成","每有一件相邻水系装备给本装备提供10%护盾值加成","每有一件相邻水系装备给本装备提供50%防御加成","每有一件相邻水系装备给本装备提供50%防御加成","每有一件相邻水系装备给本装备提供50%防御加成","每有一件相邻水系装备给本装备提供100%防御加成","每有一件相邻水系装备给本装备提供100%防御加成","每有一件相邻水系装备给本装备提供50%攻击加成","每有一件相邻水系装备给本装备提供80%生命值加成","使相邻火系装备伤害增加2%","使相邻火系装备伤害增加4%","使相邻火系装备伤害增加6%","使相邻火系装备伤害增加8%","每有一件相邻火系装备给本装备提供5%伤害加成","每有一件相邻火系装备给本装备提供5%伤害加成","每有一件相邻火系装备给本装备提供5%伤害加成","每有一件相邻火系装备给本装备提供10%伤害加成","每有一件相邻火系装备给本装备提供20%攻击力加成","每有一件相邻火系装备给本装备提供20%攻击力加成","每有一件相邻火系装备给本装备提供20%攻击力加成","每有一件相邻火系装备给本装备提供40%攻击力加成","每有一件相邻火系装备给本装备提供20%攻击力加成","每有一件相邻火系装备给本装备提供10%伤害加成","每有一件相邻火系装备给本装备提供50%攻击力","每有一件相邻火系装备给本装备提供40%攻击力加成","相邻每件火系法宝提供0.5%强化汲取","相邻每件火系法宝提供0.5%强化汲取","相邻每件火系法宝提供0.5%强化汲取","相邻每件火系法宝提供1%强化汲取","相邻每件火系法宝提供1%强化汲取","每有一件相邻火系装备给本装备提供50%攻击力","每有一件相邻火系装备给本装备提供20%攻击力加成","使相邻土系装备伤害增加2%","使相邻土系装备伤害增加4%","使相邻土系装备伤害增加6%","使相邻土系装备伤害增加8%","每有一件相邻土系装备给本装备提供5%治疗加成","每有一件相邻土系装备给本装备提供5%治疗加成","每有一件相邻土系装备给本装备提供5%治疗加成","每有一件相邻土系装备给本装备提供10%治疗加成","每有一件相邻土系装备给本装备提供5%伤害加成","每有一件相邻土系装备给本装备提供5%伤害加成","每有一件相邻土系装备给本装备提供5%伤害加成","每有一件相邻土系装备给本装备提供10%伤害加成","每有一件相邻土系装备给本装备提供100%防御加成","每有一件相邻土系装备给本装备提供10%伤害加成","每有一件相邻土系装备给本装备提供10%治疗加成","每有一件相邻土系装备给本装备提供5%伤害加成","每有一件相邻土系装备给本装备提供5%伤害加成","每有一件相邻土系装备给本装备提供5%伤害加成","每有一件相邻土系装备给本装备提供10%伤害加成","每有一件相邻土系装备给本装备提供10%伤害加成","每有一件相邻土系装备给本装备提供100%防御加成","每有一件相邻土系装备给本装备提供100%防御加成","使相邻雷系装备伤害增加2%","使相邻雷系装备伤害增加4%","使相邻雷系装备伤害增加6%","使相邻雷系装备伤害增加8%","每有一件相邻雷系装备给本装备提供5%强化汲取","每有一件相邻雷系装备给本装备提供5%强化汲取","每有一件相邻雷系装备给本装备提供5%强化汲取","每有一件相邻雷系装备给本装备提供10%强化汲取","每有一件相邻雷系装备给本装备提供10%伤害加成","每有一件相邻雷系装备给本装备提供5%伤害加成","每有一件相邻雷系装备给本装备提供5%伤害加成","每有一件相邻雷系装备给本装备提供5%伤害加成","每有一件相邻雷系装备给本装备提供10%伤害加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","每有一件相邻雷系装备给本装备提供50%攻击力加成","每有一件相邻雷系装备给本装备提供10%伤害加成","每有一件相邻雷系装备给本装备提供50%生命值加成","每有一件相邻雷系装备给本装备提供50%生命值加成","每有一件相邻雷系装备给本装备提供50%生命值加成","每有一件相邻雷系装备给本装备提供100%生命值加成","每有一件相邻雷系装备给本装备提供100%生命值加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","使相邻邪系装备伤害增加2%","使相邻邪系装备伤害增加4%","使相邻邪系装备伤害增加6%","使相邻邪系装备伤害增加8%","每有一件相邻邪系装备给本装备提供20%攻击力加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","每有一件相邻邪系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","每有一件相邻邪系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供5%伤害加成","每有一件相邻邪系装备给本装备提供5%伤害加成","每有一件相邻邪系装备给本装备提供5%伤害加成","每有一件相邻邪系装备给本装备提供10%伤害加成","每有一件相邻邪系装备给本装备提供10%伤害加成","每有一件相邻邪系装备给本装备提供20%攻击力加成","使相邻体系装备防御增加40%","使相邻体系装备防御增加60%","使相邻体系装备防御增加80%","使相邻体系装备防御增加100%","每有一件相邻体修装备给本装备提供60%生命值加成","每有一件相邻体修装备给本装备提供30%生命值加成","每有一件相邻体修装备给本装备提供30%生命值加成","每有一件相邻体修装备给本装备提供30%生命值加成","每有一件相邻体修装备给本装备提供60%生命值加成","每有一件相邻体系装备给本装备提供100%防御加成","每有一件相邻体系装备给本装备提供50%防御加成","每有一件相邻体系装备给本装备提供50%防御加成","每有一件相邻体系装备给本装备提供50%防御加成","每有一件相邻体系装备给本装备提供50%防御加成","每有一件相邻体系装备给本装备提供10%伤害加成","每有一件相邻体系装备给本装备提供60%生命值加成","每有一件相邻体系装备给本装备提供5%伤害加成","每有一件相邻体系装备给本装备提供5%伤害加成","每有一件相邻体系装备给本装备提供5%伤害加成","每有一件相邻体系装备给本装备提供10%伤害加成","每有一件相邻体系装备给本装备提供100%防御加成","每有一件相邻体修装备给本装备提供60%生命值加成","每有一件相邻金系装备给本装备提供40%攻击力加成","每有一件相邻金系装备给本装备提供40%攻击力加成","每有一件相邻金系装备给本装备提供40%攻击力加成","每有一件相邻金系装备给本装备提供10%伤害加成","每有一件相邻金系装备给本装备提供30%攻击力加成","使相邻金系装备攻防血增加8%","使相邻金系装备攻防血增加15%","每有一件相邻金系装备给本装备提供30%攻击力加成","使相邻金系装备攻防血增加8%","使相邻金系装备攻防血增加15%","每有一件相邻金系装备给本装备提供30%攻击力加成","使相邻金系装备攻防血增加8%","使相邻金系装备攻防血增加15%","每有一件相邻金系装备给本装备提供30%攻击力加成","使相邻金系装备攻防血增加8%","使相邻金系装备攻防血增加15%","每有一件相邻金系装备给本装备提供40%攻击力加成","每有一件相邻金系装备给本装备提供40%攻击力加成","每有一件相邻木系装备给本装备提供40%攻击力加成","每有一件相邻木系装备给本装备提供10%伤害加成","每有一件相邻木系装备给本装备提供10%伤害加成","每有一件相邻木系装备给本装备提供10%伤害加成","每有一件相邻木系装备给本装备提供30%攻击力加成","使相邻木系装备攻防血增加8%","使相邻木系装备攻防血增加15%","每有一件相邻木系装备给本装备提供30%攻击力加成","使相邻木系装备攻防血增加8%","使相邻木系装备攻防血增加15%","每有一件相邻木系装备给本装备提供30%攻击力加成","使相邻木系装备攻防血增加8%","使相邻木系装备攻防血增加15%","每有一件相邻木系装备给本装备提供30%生命值加成","使相邻木系装备攻防血增加8%","使相邻木系装备攻防血增加15%","每有一件相邻木系装备给本装备提供120%生命值加成","每有一件相邻木系装备给本装备提供40%攻击力加成","每有一件相邻水系装备给本装备提供10%伤害加成","每有一件相邻水系装备给本装备提供40%攻击力加成","每有一件相邻水系装备给本装备提供40%攻击力加成","每有一件相邻水系装备给本装备提供10%伤害加成","每有一件相邻水系装备给本装备提供30%攻击力加成","使相邻水系装备攻防血增加8%","使相邻水系装备攻防血增加15%","每有一件相邻水系装备给本装备提供10%护盾值加成","使相邻水系装备攻防血增加8%","使相邻水系装备攻防血增加15%","每有一件相邻水系装备给本装备提供10%护盾值加成","使相邻水系装备攻防血增加8%","使相邻水系装备攻防血增加15%","每有一件相邻水系装备给本装备提供75%防御加成","使相邻水系装备攻防血增加8%","使相邻水系装备攻防血增加15%","每有一件相邻水系装备给本装备提供40%攻击力加成","每有一件相邻水系装备给本装备提供120%生命值加成","吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供30%攻击力加成","法宝觉醒后获得效果：使相邻水系法宝攻防血增加8%","法宝觉醒后原相邻效果强化：使相邻水系法宝攻防血增加15%","吞噬【流水散】觉醒后获得效果：每有一件相邻水系法宝给本法宝提供10%伤害加成","每有一件相邻火系装备给本装备提供10%伤害加成","相邻每件火系法宝提供1%强化汲取","每有一件相邻火系装备给本装备提供40%攻击力加成","每有一件相邻火系装备给本装备提供10%伤害加成","每有一件相邻火系装备给本装备提供40%攻击力加成","每有一件相邻火系装备给本装备提供30%攻击力加成","使相邻火系装备攻防血增加8%","使相邻火系装备攻防血增加15%","每有一件相邻火系装备给本装备提供30%攻击力加成","使相邻火系装备攻防血增加8%","使相邻火系装备攻防血增加15%","每有一件相邻火系装备给本装备提供30%攻击力加成","使相邻火系装备攻防血增加8%","使相邻火系装备攻防血增加15%","每有一件相邻火系装备给本装备提供30%攻击力加成","使相邻火系装备攻防血增加8%","使相邻火系装备攻防血增加15%","每有一件相邻火系装备给本装备提供30%攻击力加成","使相邻火系装备攻防血增加8%","使相邻火系装备攻防血增加15%","每有一件相邻火系装备给本装备提供40%攻击力加成","每有一件相邻火系装备给本装备提供40%攻击力加成","每有一件相邻土系装备给本装备提供100%防御加成","每有一件相邻土系装备给本装备提供10%伤害加成","每有一件相邻土系装备给本装备提供40%攻击力加成","每有一件相邻土系装备给本装备提供40%攻击力加成","每有一件相邻土系装备给本装备提供75%防御加成","使相邻土系装备攻防血增加8%","使相邻土系装备攻防血增加15%","每有一件相邻土系装备给本装备提供75%防御加成","使相邻土系装备攻防血增加8%","使相邻土系装备攻防血增加15%","每有一件相邻土系装备给本装备提供30%攻击力加成","使相邻土系装备攻防血增加8%","使相邻土系装备攻防血增加15%","每有一件相邻土系装备给本装备提供30%攻击力加成","使相邻土系装备攻防血增加8%","使相邻土系装备攻防血增加15%","每有一件相邻土系装备给本装备提供200%防御加成","每有一件相邻土系装备给本装备提供200%防御加成","每有一件相邻雷系装备给本装备提供40%攻击力加成","每有一件相邻雷系装备给本装备提供10%伤害加成","每有一件相邻雷系装备给本装备提供40%攻击力加成","每有一件相邻雷系装备给本装备提供10%护盾值加成","每有一件相邻雷系装备给本装备提供30%攻击力加成","使相邻雷系装备攻防血增加8%","使相邻雷系装备攻防血增加15%","每有一件相邻雷系装备给本装备提供30%攻击力加成","使相邻雷系装备攻防血增加8%","使相邻雷系装备攻防血增加15%","每有一件相邻雷系装备给本装备提供30%攻击力加成","使相邻雷系装备攻防血增加8%","使相邻雷系装备攻防血增加15%","每有一件相邻雷系装备给本装备提供30%生命值加成","使相邻雷系装备攻防血增加8%","使相邻雷系装备攻防血增加15%","每有一件相邻雷系装备给本装备提供40%攻击力加成","每有一件相邻雷系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供10%伤害加成","每有一件相邻邪系装备给本装备提供10%伤害加成","每有一件相邻邪系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供30%攻击力加成","使相邻邪系装备攻防血增加8%","使相邻邪系装备攻防血增加15%","每有一件相邻邪系装备给本装备提供30%攻击力加成","使相邻邪系装备攻防血增加8%","使相邻邪系装备攻防血增加15%","每有一件相邻邪系装备给本装备提供30%攻击力加成","使相邻邪系装备攻防血增加8%","使相邻邪系装备攻防血增加15%","每有一件相邻邪系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供40%攻击力加成","每有一件相邻邪系装备给本装备提供10%伤害加成","每有一件相邻邪系装备给本装备提供30%攻击力加成","使相邻邪系装备攻防血增加8%","使相邻邪系装备攻防血增加15%","每有一件相邻体系装备给本装备提供10%伤害加成","每有一件相邻体系装备给本装备提供10%护盾值加成","每有一件相邻体系装备给本装备提供10%伤害加成","每有一件相邻体系装备给本装备提供60%生命值加成","每有一件相邻体系装备给本装备提供30%生命值加成","使相邻体系装备攻防血增加8%","使相邻体系装备攻防血增加15%","每有一件相邻体系装备给本装备提供30%生命值加成","使相邻体系装备攻防血增加8%","使相邻体系装备攻防血增加15%","每有一件相邻体系装备给本装备提供75%防御加成","使相邻体系装备攻防血增加8%","使相邻体系装备攻防血增加15%","每有一件相邻体系装备给本装备提供30%生命值加成","使相邻体系装备攻防血增加8%","使相邻体系装备攻防血增加15%","每有一件相邻体系装备给本装备提供120%生命值加成","每有一件相邻体系装备给本装备提供200%防御加成"],"scope":["adjacent","adjacent","adjacent","adjacent","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","adjacent","adjacent","adjacent","adjacent","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","adjacent","adjacent","adjacent","adjacent","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","adjacent","adjacent","adjacent","adjacent","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","adjacent","adjacent","adjacent","adjacent","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","adjacent","adjacent","adjacent","adjacent","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","adjacent","adjacent","adjacent","adjacent","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","adjacent","adjacent","adjacent","adjacent","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","self","self","self","self","self","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","self","self","self","self","self","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","self","self","adjacent","adjacent","self","self","self","self","self","self","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","self","self","self","self","self","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","self","self","self","self","self","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","self","self","self","self","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","self","self","self","adjacent","adjacent","self","self","self","self","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","adjacent","adjacent","self","self"],"elementMask":[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,128,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256,256],"buffs":[[{"attr":2025,"value":200}],[{"attr":2025,"value":400}],[{"attr":2025,"value":600}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":2000}],[{"attr":2027,"value":750}],[{"attr":2027,"value":750}],[{"attr":2027,"value":750}],[{"attr":2027,"value":1500}],[{"attr":2027,"value":1500}],[{"attr":2027,"value":1500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":2000}],[{"attr":2006,"value":2000}],[{"attr":2006,"value":3000}],[{"attr":2006,"value":4000}],[{"attr":2006,"value":5000}],[{"attr":2006,"value":6000}],[{"attr":2045,"value":500}],[{"attr":2045,"value":500}],[{"attr":2045,"value":500}],[{"attr":2045,"value":1000}],[{"attr":2045,"value":1000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2006,"value":2000}],[{"attr":2006,"value":2000}],[{"attr":2006,"value":2000}],[{"attr":2006,"value":4000}],[{"attr":2006,"value":5000}],[{"attr":2004,"value":2000}],[{"attr":2005,"value":4000}],[{"attr":2005,"value":6000}],[{"attr":2005,"value":8000}],[{"attr":2005,"value":10000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":5000}],[{"attr":2069,"value":1000}],[{"attr":2069,"value":1000}],[{"attr":2069,"value":1000}],[{"attr":2069,"value":1000}],[{"attr":2069,"value":1000}],[{"attr":2005,"value":5000}],[{"attr":2005,"value":5000}],[{"attr":2005,"value":5000}],[{"attr":2005,"value":10000}],[{"attr":2005,"value":10000}],[{"attr":2004,"value":5000}],[{"attr":2006,"value":8000}],[{"attr":2025,"value":200}],[{"attr":2025,"value":400}],[{"attr":2025,"value":600}],[{"attr":2025,"value":800}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":2000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":5000}],[{"attr":2004,"value":4000}],[{"attr":2047,"value":10000},{"attr":2049,"value":50}],[{"attr":2047,"value":10000},{"attr":2049,"value":50}],[{"attr":2047,"value":10000},{"attr":2049,"value":50}],[{"attr":2047,"value":10000},{"attr":2049,"value":100}],[{"attr":2047,"value":10000},{"attr":2049,"value":100}],[{"attr":2004,"value":5000}],[{"attr":2004,"value":2000}],[{"attr":2025,"value":200}],[{"attr":2025,"value":400}],[{"attr":2025,"value":600}],[{"attr":2025,"value":800}],[{"attr":2045,"value":500}],[{"attr":2045,"value":500}],[{"attr":2045,"value":500}],[{"attr":2045,"value":1000}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":1000}],[{"attr":2005,"value":10000}],[{"attr":2025,"value":1000}],[{"attr":2045,"value":1000}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2005,"value":10000}],[{"attr":2005,"value":10000}],[{"attr":2025,"value":200}],[{"attr":2025,"value":400}],[{"attr":2025,"value":600}],[{"attr":2025,"value":800}],[{"attr":2047,"value":10000},{"attr":2049,"value":500}],[{"attr":2047,"value":10000},{"attr":2049,"value":500}],[{"attr":2047,"value":10000},{"attr":2049,"value":500}],[{"attr":2047,"value":10000},{"attr":2049,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":5000}],[{"attr":2025,"value":1000}],[{"attr":2006,"value":5000}],[{"attr":2006,"value":5000}],[{"attr":2006,"value":5000}],[{"attr":2006,"value":10000}],[{"attr":2006,"value":10000}],[{"attr":2004,"value":2000}],[{"attr":2025,"value":200}],[{"attr":2025,"value":400}],[{"attr":2025,"value":600}],[{"attr":2025,"value":800}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":2000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":2000}],[{"attr":2005,"value":4000}],[{"attr":2005,"value":6000}],[{"attr":2005,"value":8000}],[{"attr":2005,"value":10000}],[{"attr":2006,"value":6000}],[{"attr":2006,"value":3000}],[{"attr":2006,"value":3000}],[{"attr":2006,"value":3000}],[{"attr":2006,"value":6000}],[{"attr":2005,"value":10000}],[{"attr":2005,"value":5000}],[{"attr":2005,"value":5000}],[{"attr":2005,"value":5000}],[{"attr":2005,"value":5000}],[{"attr":2025,"value":1000}],[{"attr":2006,"value":6000}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":500}],[{"attr":2025,"value":1000}],[{"attr":2005,"value":10000}],[{"attr":2006,"value":6000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2006,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2006,"value":12000}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2069,"value":1000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2069,"value":1000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2005,"value":7500}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":4000}],[{"attr":2006,"value":12000}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2025,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2047,"value":10000},{"attr":2049,"value":100}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2005,"value":10000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2005,"value":7500}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2005,"value":7500}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2005,"value":20000}],[{"attr":2005,"value":20000}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":4000}],[{"attr":2069,"value":1000}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2006,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2004,"value":4000}],[{"attr":2004,"value":4000}],[{"attr":2025,"value":1000}],[{"attr":2004,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2025,"value":1000}],[{"attr":2069,"value":1000}],[{"attr":2025,"value":1000}],[{"attr":2006,"value":6000}],[{"attr":2006,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2006,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2005,"value":7500}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2006,"value":3000}],[{"attr":2004,"value":800},{"attr":2005,"value":800},{"attr":2006,"value":800}],[{"attr":2004,"value":1500},{"attr":2005,"value":1500},{"attr":2006,"value":1500}],[{"attr":2006,"value":12000}],[{"attr":2005,"value":20000}]]}],"equips":[{"id":[100001,100002,100003,100004,100005,100006,110101,110102,110103,110104,110105,110106,110107,110108,110109,110201,110202,110203,110204,110205,110206,110207,110208,110209,110301,110302,110303,110304,110305,110306,110307,110308,110309,110401,110402,110403,110404,110405,110406,110407,110408,110409,110501,110502,110503,110504,110505,110506,110507,110508,110509,110601,110602,110603,110604,110605,110606,110607,110608,110609,110701,110702,110703,110704,110705,110706,110707,110708,110709,110801,110802,110803,110804,110805,110806,110807,110808,110809,120101,120102,120103,120104,120105,120106,120107,120108,120109,120201,120202,120203,120204,120205,120206,120207,120208,120209,120301,120302,120303,120304,120305,120306,120307,120308,120309,120401,120402,120403,120404,120405,120406,120407,120408,120409,120501,120502,120503,120504,120505,120506,120507,120508,120509,120601,120602,120603,120604,120605,120606,120607,120608,120609,120701,120702,120703,120704,120705,120706,120707,120708,120709,120801,120802,120803,120804,120805,120806,120807,120808,120809,130101,130102,130103,130104,130105,130106,130107,130108,130109,130201,130202,130203,130204,130205,130206,130207,130208,130209,130301,130302,130303,130304,130305,130306,130307,130308,130309,130401,130402,130403,130404,130405,130406,130407,130408,130409,130501,130502,130503,130504,130505,130506,130507,130508,130509,130601,130602,130603,130604,130605,130606,130607,130608,130609,130701,130702,130703,130704,130705,130706,130707,130708,130709,130801,130802,130803,130804,130805,130806,130807,130808,130809,140101,140102,140103,140104,140105,140106,140107,140108,140109,140201,140202,140203,140204,140205,140206,140207,140208,140209,140301,140302,140303,140304,140305,140306,140307,140308,140309,140401,140402,140403,140404,140405,140406,140407,140408,140409,140501,140502,140503,140504,140505,140506,140507,140508,140509,140601,140602,140603,140604,140605,140606,140607,140608,140609,140701,140702,140703,140704,140705,140706,140707,140708,140709,140801,140802,140803,140804,140805,140806,140807,140808,140809],"name":["灵肘","灵羽","手镯","护腕","浮尘","砍刀","蕴金戒","分金刀","重金短矛","重金破阵矛","玄金重剑","玄金碎甲剑","曜金寸刀","曜金战身刀","蕴金枪","枯荣种","老山参","木灵短剑","木灵大宝剑","噬元喷菇","千瘴断魂琴","千瘴短笛","噬元大丽花","木灵匕首","流水散","净魂刃","霜华轻剑","霜华千影剑","冰魄护肩","冰魄凝神甲","急冻瓜锤","急冻流星锤","净魂锤","炎脉髓","燎魂唢呐","至阳火鉴","至阳风火轮","炽影长刀","炽影破锋刃","拜火金锣","拜火焚星笙","燎魂刀","玄黄令","破岩锤","撼地重锤","撼地震魄锤","坤元大钟","坤元生息铠","崩山短幡","崩山裂魂幡","破岩护臂","雷灵珠","雷灵幡","鸣雷长枪","鸣雷诛邪枪","玄阴古筝","玄阴霹雳鼓","雷元短幡","雷元乌龙旗","鸣雷鼓","邪源珠","玄阴枪","血灵短矛","血灵钻魂枪","欢愉短匕","欢愉蚀骨刃","炼魂小幡","炼魂万千幡","玄阴旗","大力丸","灵兽肉","罡体腰带","罡体不破甲","百炼短锤","百炼成金锤","无相念珠","无相渡敌钵","九宫牌","蕴金戒","分金刀","重金短矛","重金破阵矛","玄金重剑","玄金碎甲剑","曜金寸刀","曜金战身刀","蕴金枪","枯荣种","老山参","木灵短剑","木灵大宝剑","噬元喷菇","千瘴断魂琴","千瘴短笛","噬元大丽花","木灵匕首","流水散","净魂刃","霜华轻剑","霜华千影剑","冰魄护肩","冰魄凝神甲","急冻瓜锤","急冻流星锤","净魂锤","炎脉髓","燎魂唢呐","至阳火鉴","至阳风火轮","炽影长刀","炽影破锋刃","拜火金锣","拜火焚星笙","燎魂刀","玄黄令","破岩锤","撼地重锤","撼地震魄锤","坤元大钟","坤元生息铠","崩山短幡","崩山裂魂幡","破岩护臂","雷灵珠","雷灵幡","鸣雷长枪","鸣雷诛邪枪","玄阴古筝","玄阴霹雳鼓","雷元短幡","雷元乌龙旗","鸣雷鼓","邪源珠","玄阴枪","血灵短矛","血灵钻魂枪","欢愉短匕","欢愉蚀骨刃","炼魂小幡","炼魂万千幡","玄阴旗","大力丸","灵兽肉","罡体腰带","罡体不破甲","百炼短锤","百炼成金锤","无相念珠","无相渡敌钵","九宫牌","蕴金戒","分金刀","重金短矛","重金破阵矛","玄金重剑","玄金碎甲剑","曜金寸刀","曜金战身刀","蕴金枪","枯荣种","老山参","木灵短剑","木灵大宝剑","噬元喷菇","千瘴断魂琴","千瘴短笛","噬元大丽花","木灵匕首","流水散","净魂刃","霜华轻剑","霜华千影剑","冰魄护肩","冰魄凝神甲","急冻瓜锤","急冻流星锤","净魂锤","炎脉髓","燎魂唢呐","至阳火鉴","至阳风火轮","炽影长刀","炽影破锋刃","拜火金锣","拜火焚星笙","燎魂刀","玄黄令","破岩锤","撼地重锤","撼地震魄锤","坤元大钟","坤元生息铠","崩山短幡","崩山裂魂幡","破岩护臂","雷灵珠","雷灵幡","鸣雷长枪","鸣雷诛邪枪","玄阴古筝","玄阴霹雳鼓","雷元短幡","雷元乌龙旗","鸣雷鼓","邪源珠","玄阴枪","血灵短矛","血灵钻魂枪","欢愉短匕","欢愉蚀骨刃","炼魂小幡","炼魂万千幡","玄阴旗","大力丸","灵兽肉","罡体腰带","罡体不破甲","百炼短锤","百炼成金锤","无相念珠","无相渡敌钵","九宫牌","蕴金戒","分金刀","重金短矛","重金破阵矛","玄金重剑","玄金碎甲剑","曜金寸刀","曜金战身刀","蕴金枪","枯荣种","老山参","木灵短剑","木灵大宝剑","噬元喷菇","千瘴断魂琴","千瘴短笛","噬元大丽花","木灵匕首","流水散","净魂刃","霜华轻剑","霜华千影剑","冰魄护肩","冰魄凝神甲","急冻瓜锤","急冻流星锤","净魂锤","炎脉髓","燎魂唢呐","至阳火鉴","至阳风火轮","炽影长刀","炽影破锋刃","拜火金锣","拜火焚星笙","燎魂刀","玄黄令","破岩锤","撼地重锤","撼地震魄锤","坤元大钟","坤元生息铠","崩山短幡","崩山裂魂幡","破岩护臂","雷灵珠","雷灵幡","鸣雷长枪","鸣雷诛邪枪","玄阴古筝","玄阴霹雳鼓","雷元短幡","雷元乌龙旗","鸣雷鼓","邪源珠","玄阴枪","血灵短矛","血灵钻魂枪","欢愉短匕","欢愉蚀骨刃","炼魂小幡","炼魂万千幡","玄阴旗","大力丸","灵兽肉","罡体腰带","罡体不破甲","百炼短锤","百炼成金锤","无相念珠","无相渡敌钵","九宫牌"],"element":[6,6,6,6,6,6,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8],"tier":[5,5,5,5,5,5,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],"quality":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],"weaponForm":[5,5,5,5,5,5,0,7,6,6,2,2,7,7,6,0,4,2,2,4,3,3,4,2,0,2,2,2,5,5,8,8,8,0,3,4,4,7,7,3,3,7,0,8,8,8,5,5,9,9,5,0,9,6,6,3,3,9,9,3,0,6,6,6,7,7,9,9,9,0,4,5,5,8,8,4,4,5,0,7,6,6,2,2,7,7,6,0,4,2,2,4,3,3,4,2,0,2,2,2,5,5,8,8,8,0,3,4,4,7,7,3,3,7,0,8,8,8,5,5,9,9,5,0,9,6,6,3,3,9,9,3,0,6,6,6,7,7,9,9,9,0,4,5,5,8,8,4,4,5,0,7,6,6,2,2,7,7,6,0,4,2,2,4,3,3,4,2,0,2,2,2,5,5,8,8,8,0,3,4,4,7,7,3,3,7,0,8,8,8,5,5,9,9,5,0,9,6,6,3,3,9,9,3,0,6,6,6,7,7,9,9,9,0,4,5,5,8,8,4,4,5,0,7,6,6,2,2,7,7,6,0,4,2,2,4,3,3,4,2,0,2,2,2,5,5,8,8,8,0,3,4,4,7,7,3,3,7,0,8,8,8,5,5,9,9,5,0,9,6,6,3,3,9,9,3,0,6,6,6,7,7,9,9,9,0,4,5,5,8,8,4,4,5],"shapeId":[10101,10101,10101,10101,10101,10101,10101,10102,10103,10104,10105,10106,10107,10108,10109,10201,10202,10203,10204,10205,10206,10207,10208,10209,10301,10302,10303,10304,10305,10306,10307,10308,10309,10401,10402,10403,10404,10405,10406,10407,10408,10409,10501,10502,10503,10504,10505,10506,10507,10508,10509,10601,10602,10603,10604,10605,10606,10607,10608,10609,10701,10702,10703,10704,10705,10706,10707,10708,10709,10801,10802,10803,10804,10805,10806,10807,10808,10809,10101,10102,10103,10104,10105,10106,10107,10108,10109,10201,10202,10203,10204,10205,10206,10207,10208,10209,10301,10302,10303,10304,10305,10306,10307,10308,10309,10401,10402,10403,10404,10405,10406,10407,10408,10409,10501,10502,10503,10504,10505,10506,10507,10508,10509,10601,10602,10603,10604,10605,10606,10607,10608,10609,10701,10702,10703,10704,10705,10706,10707,10708,10709,10801,10802,10803,10804,10805,10806,10807,10808,10809,10101,10102,10103,10104,10105,10106,10107,10108,10109,10201,10202,10203,10204,10205,10206,10207,10208,10209,10301,10302,10303,10304,10305,10306,10307,10308,10309,10401,10402,10403,10404,10405,10406,10407,10408,10409,10501,10502,10503,10504,10505,10506,10507,10508,10509,10601,10602,10603,10604,10605,10606,10607,10608,10609,10701,10702,10703,10704,10705,10706,10707,10708,10709,10801,10802,10803,10804,10805,10806,10807,10808,10809,10101,10102,10103,10104,10105,10106,10107,10108,10109,10201,10202,10203,10204,10205,10206,10207,10208,10209,10301,10302,10303,10304,10305,10306,10307,10308,10309,10401,10402,10403,10404,10405,10406,10407,10408,10409,10501,10502,10503,10504,10505,10506,10507,10508,10509,10601,10602,10603,10604,10605,10606,10607,10608,10609,10701,10702,10703,10704,10705,10706,10707,10708,10709,10801,10802,10803,10804,10805,10806,10807,10808,10809],"base":[[{"attr":2001,"value":108},{"attr":2002,"value":18},{"attr":2003,"value":6640}],[{"attr":2001,"value":108},{"attr":2002,"value":18},{"attr":2003,"value":6640}],[{"attr":2001,"value":108},{"attr":2002,"value":18},{"attr":2003,"value":6640}],[{"attr":2001,"value":108},{"attr":2002,"value":18},{"attr":2003,"value":6640}],[{"attr":2001,"value":108},{"attr":2002,"value":18},{"attr":2003,"value":6640}],[{"attr":2001,"value":108},{"attr":2002,"value":18},{"attr":2003,"value":6640}],[{"attr":2001,"value":6},{"attr":2003,"value":113}],[{"attr":2001,"value":12},{"attr":2003,"value":225}],[{"attr":2001,"value":18},{"attr":2002,"value":3},{"attr":2003,"value":188}],[{"attr":2001,"value":25},{"attr":2002,"value":4},{"attr":2003,"value":200}],[{"attr":2001,"value":16},{"attr":2002,"value":2},{"attr":2003,"value":338}],[{"attr":2001,"value":22},{"attr":2002,"value":3},{"attr":2003,"value":400}],[{"attr":2001,"value":21},{"attr":2003,"value":188}],[{"attr":2001,"value":28},{"attr":2003,"value":250}],[{"attr":2001,"value":14},{"attr":2003,"value":125}],[{"attr":2003,"value":412}],[{"attr":2001,"value":12},{"attr":2003,"value":225}],[{"attr":2001,"value":18},{"attr":2002,"value":3},{"attr":2003,"value":188}],[{"attr":2001,"value":25},{"attr":2002,"value":5},{"attr":2003,"value":150}],[{"attr":2001,"value":12},{"attr":2002,"value":2},{"attr":2003,"value":538}],[{"attr":2001,"value":21},{"attr":2002,"value":4},{"attr":2003,"value":400}],[{"attr":2001,"value":15},{"attr":2002,"value":3},{"attr":2003,"value":338}],[{"attr":2001,"value":17},{"attr":2002,"value":3},{"attr":2003,"value":650}],[{"attr":2001,"value":14},{"attr":2003,"value":125}],[{"attr":2002,"value":5},{"attr":2003,"value":163}],[{"attr":2001,"value":11},{"attr":2002,"value":3},{"attr":2003,"value":125}],[{"attr":2001,"value":16},{"attr":2002,"value":4},{"attr":2003,"value":238}],[{"attr":2001,"value":22},{"attr":2002,"value":5},{"attr":2003,"value":300}],[{"attr":2001,"value":14},{"attr":2002,"value":4},{"attr":2003,"value":338}],[{"attr":2001,"value":18},{"attr":2002,"value":6},{"attr":2003,"value":450}],[{"attr":2001,"value":14},{"attr":2002,"value":5},{"attr":2003,"value":288}],[{"attr":2001,"value":19},{"attr":2002,"value":7},{"attr":2003,"value":350}],[{"attr":2001,"value":10},{"attr":2002,"value":4},{"attr":2003,"value":125}],[{"attr":2001,"value":6},{"attr":2003,"value":113}],[{"attr":2001,"value":12},{"attr":2003,"value":225}],[{"attr":2001,"value":18},{"attr":2002,"value":2},{"attr":2003,"value":238}],[{"attr":2001,"value":25},{"attr":2002,"value":3},{"attr":2003,"value":250}],[{"attr":2001,"value":21},{"attr":2002,"value":3},{"attr":2003,"value":38}],[{"attr":2001,"value":27},{"attr":2002,"value":3},{"attr":2003,"value":150}],[{"attr":2001,"value":21},{"attr":2002,"value":2},{"attr":2003,"value":88}],[{"attr":2001,"value":28},{"attr":2002,"value":3},{"attr":2003,"value":100}],[{"attr":2001,"value":13},{"attr":2003,"value":175}],[{"attr":2001,"value":2},{"attr":2003,"value":313}],[{"attr":2001,"value":5},{"attr":2003,"value":575}],[{"attr":2001,"value":7},{"attr":2002,"value":7},{"attr":2003,"value":538}],[{"attr":2001,"value":10},{"attr":2002,"value":10},{"attr":2003,"value":650}],[{"attr":2001,"value":6},{"attr":2002,"value":1},{"attr":2003,"value":888}],[{"attr":2001,"value":9},{"attr":2002,"value":2},{"attr":2003,"value":1100}],[{"attr":2001,"value":5},{"attr":2002,"value":2},{"attr":2003,"value":888}],[{"attr":2001,"value":8},{"attr":2002,"value":4},{"attr":2003,"value":1050}],[{"attr":2001,"value":5},{"attr":2003,"value":575}],[{"attr":2001,"value":6},{"attr":2003,"value":113}],[{"attr":2001,"value":13},{"attr":2003,"value":175}],[{"attr":2001,"value":19},{"attr":2002,"value":3},{"attr":2003,"value":138}],[{"attr":2001,"value":26},{"attr":2002,"value":4},{"attr":2003,"value":150}],[{"attr":2001,"value":17},{"attr":2002,"value":2},{"attr":2003,"value":288}],[{"attr":2001,"value":23},{"attr":2002,"value":3},{"attr":2003,"value":350}],[{"attr":2001,"value":15},{"attr":2002,"value":2},{"attr":2003,"value":388}],[{"attr":2001,"value":20},{"attr":2002,"value":3},{"attr":2003,"value":500}],[{"attr":2001,"value":11},{"attr":2003,"value":275}],[{"attr":2001,"value":6},{"attr":2003,"value":113}],[{"attr":2001,"value":13},{"attr":2003,"value":175}],[{"attr":2001,"value":20},{"attr":2002,"value":2},{"attr":2003,"value":138}],[{"attr":2001,"value":27},{"attr":2002,"value":2},{"attr":2003,"value":200}],[{"attr":2001,"value":22},{"attr":2002,"value":2},{"attr":2003,"value":38}],[{"attr":2001,"value":29},{"attr":2002,"value":2},{"attr":2003,"value":100}],[{"attr":2001,"value":19},{"attr":2002,"value":1},{"attr":2003,"value":238}],[{"attr":2001,"value":26},{"attr":2002,"value":2},{"attr":2003,"value":250}],[{"attr":2001,"value":14},{"attr":2003,"value":125}],[{"attr":2002,"value":5},{"attr":2003,"value":163}],[{"attr":2001,"value":10},{"attr":2002,"value":3},{"attr":2003,"value":175}],[{"attr":2001,"value":15},{"attr":2002,"value":3},{"attr":2003,"value":338}],[{"attr":2001,"value":20},{"attr":2002,"value":5},{"attr":2003,"value":400}],[{"attr":2001,"value":12},{"attr":2002,"value":6},{"attr":2003,"value":338}],[{"attr":2001,"value":16},{"attr":2002,"value":8},{"attr":2003,"value":450}],[{"attr":2001,"value":16},{"attr":2002,"value":4},{"attr":2003,"value":238}],[{"attr":2001,"value":22},{"attr":2002,"value":5},{"attr":2003,"value":300}],[{"attr":2001,"value":8},{"attr":2002,"value":3},{"attr":2003,"value":275}],[{"attr":2001,"value":9},{"attr":2003,"value":285}],[{"attr":2001,"value":19},{"attr":2003,"value":520}],[{"attr":2001,"value":28},{"attr":2002,"value":4},{"attr":2003,"value":605}],[{"attr":2001,"value":40},{"attr":2002,"value":6},{"attr":2003,"value":640}],[{"attr":2001,"value":25},{"attr":2002,"value":4},{"attr":2003,"value":755}],[{"attr":2001,"value":35},{"attr":2002,"value":5},{"attr":2003,"value":940}],[{"attr":2001,"value":33},{"attr":2003,"value":555}],[{"attr":2001,"value":44},{"attr":2003,"value":740}],[{"attr":2001,"value":22},{"attr":2003,"value":370}],[{"attr":2003,"value":735}],[{"attr":2001,"value":19},{"attr":2003,"value":520}],[{"attr":2001,"value":28},{"attr":2002,"value":5},{"attr":2003,"value":555}],[{"attr":2001,"value":40},{"attr":2002,"value":8},{"attr":2003,"value":540}],[{"attr":2001,"value":19},{"attr":2002,"value":3},{"attr":2003,"value":1105}],[{"attr":2001,"value":33},{"attr":2002,"value":6},{"attr":2003,"value":990}],[{"attr":2001,"value":24},{"attr":2002,"value":4},{"attr":2003,"value":805}],[{"attr":2001,"value":27},{"attr":2002,"value":5},{"attr":2003,"value":1340}],[{"attr":2001,"value":22},{"attr":2003,"value":370}],[{"attr":2002,"value":8},{"attr":2003,"value":335}],[{"attr":2001,"value":17},{"attr":2002,"value":5},{"attr":2003,"value":370}],[{"attr":2001,"value":25},{"attr":2002,"value":6},{"attr":2003,"value":655}],[{"attr":2001,"value":35},{"attr":2002,"value":8},{"attr":2003,"value":790}],[{"attr":2001,"value":22},{"attr":2002,"value":7},{"attr":2003,"value":755}],[{"attr":2001,"value":28},{"attr":2002,"value":9},{"attr":2003,"value":1090}],[{"attr":2001,"value":22},{"attr":2002,"value":8},{"attr":2003,"value":705}],[{"attr":2001,"value":30},{"attr":2002,"value":12},{"attr":2003,"value":840}],[{"attr":2001,"value":16},{"attr":2002,"value":6},{"attr":2003,"value":370}],[{"attr":2001,"value":9},{"attr":2003,"value":285}],[{"attr":2001,"value":19},{"attr":2003,"value":520}],[{"attr":2001,"value":28},{"attr":2002,"value":4},{"attr":2003,"value":605}],[{"attr":2001,"value":40},{"attr":2002,"value":5},{"attr":2003,"value":690}],[{"attr":2001,"value":33},{"attr":2002,"value":4},{"attr":2003,"value":355}],[{"attr":2001,"value":43},{"attr":2002,"value":6},{"attr":2003,"value":490}],[{"attr":2001,"value":33},{"attr":2002,"value":4},{"attr":2003,"value":355}],[{"attr":2001,"value":44},{"attr":2002,"value":5},{"attr":2003,"value":490}],[{"attr":2001,"value":20},{"attr":2003,"value":470}],[{"attr":2001,"value":3},{"attr":2003,"value":585}],[{"attr":2001,"value":8},{"attr":2003,"value":1070}],[{"attr":2001,"value":11},{"attr":2002,"value":11},{"attr":2003,"value":1105}],[{"attr":2001,"value":16},{"attr":2002,"value":16},{"attr":2003,"value":1340}],[{"attr":2001,"value":9},{"attr":2002,"value":2},{"attr":2003,"value":1655}],[{"attr":2001,"value":14},{"attr":2002,"value":3},{"attr":2003,"value":2090}],[{"attr":2001,"value":8},{"attr":2002,"value":4},{"attr":2003,"value":1605}],[{"attr":2001,"value":14},{"attr":2002,"value":7},{"attr":2003,"value":1890}],[{"attr":2001,"value":8},{"attr":2003,"value":1070}],[{"attr":2001,"value":9},{"attr":2003,"value":285}],[{"attr":2001,"value":20},{"attr":2003,"value":470}],[{"attr":2001,"value":30},{"attr":2002,"value":5},{"attr":2003,"value":455}],[{"attr":2001,"value":41},{"attr":2002,"value":6},{"attr":2003,"value":590}],[{"attr":2001,"value":27},{"attr":2002,"value":4},{"attr":2003,"value":655}],[{"attr":2001,"value":36},{"attr":2002,"value":6},{"attr":2003,"value":840}],[{"attr":2001,"value":24},{"attr":2002,"value":4},{"attr":2003,"value":805}],[{"attr":2001,"value":32},{"attr":2002,"value":5},{"attr":2003,"value":1090}],[{"attr":2001,"value":17},{"attr":2003,"value":620}],[{"attr":2001,"value":9},{"attr":2003,"value":285}],[{"attr":2001,"value":20},{"attr":2003,"value":470}],[{"attr":2001,"value":32},{"attr":2002,"value":3},{"attr":2003,"value":455}],[{"attr":2001,"value":43},{"attr":2002,"value":4},{"attr":2003,"value":590}],[{"attr":2001,"value":35},{"attr":2002,"value":3},{"attr":2003,"value":305}],[{"attr":2001,"value":46},{"attr":2002,"value":4},{"attr":2003,"value":440}],[{"attr":2001,"value":30},{"attr":2002,"value":3},{"attr":2003,"value":555}],[{"attr":2001,"value":41},{"attr":2002,"value":4},{"attr":2003,"value":690}],[{"attr":2001,"value":22},{"attr":2003,"value":370}],[{"attr":2002,"value":8},{"attr":2003,"value":335}],[{"attr":2001,"value":16},{"attr":2002,"value":5},{"attr":2003,"value":420}],[{"attr":2001,"value":24},{"attr":2002,"value":6},{"attr":2003,"value":705}],[{"attr":2001,"value":32},{"attr":2002,"value":8},{"attr":2003,"value":940}],[{"attr":2001,"value":19},{"attr":2002,"value":9},{"attr":2003,"value":805}],[{"attr":2001,"value":25},{"attr":2002,"value":12},{"attr":2003,"value":1090}],[{"attr":2001,"value":25},{"attr":2002,"value":6},{"attr":2003,"value":655}],[{"attr":2001,"value":35},{"attr":2002,"value":8},{"attr":2003,"value":790}],[{"attr":2001,"value":12},{"attr":2002,"value":4},{"attr":2003,"value":670}],[{"attr":2001,"value":13},{"attr":2003,"value":585}],[{"attr":2001,"value":28},{"attr":2003,"value":1070}],[{"attr":2001,"value":42},{"attr":2002,"value":7},{"attr":2003,"value":1255}],[{"attr":2001,"value":60},{"attr":2002,"value":10},{"attr":2003,"value":1440}],[{"attr":2001,"value":37},{"attr":2002,"value":6},{"attr":2003,"value":1555}],[{"attr":2001,"value":52},{"attr":2002,"value":8},{"attr":2003,"value":1940}],[{"attr":2001,"value":49},{"attr":2003,"value":1255}],[{"attr":2001,"value":66},{"attr":2003,"value":1640}],[{"attr":2001,"value":33},{"attr":2003,"value":820}],[{"attr":2003,"value":1235}],[{"attr":2001,"value":28},{"attr":2003,"value":1070}],[{"attr":2001,"value":42},{"attr":2002,"value":8},{"attr":2003,"value":1205}],[{"attr":2001,"value":60},{"attr":2002,"value":12},{"attr":2003,"value":1340}],[{"attr":2001,"value":28},{"attr":2002,"value":5},{"attr":2003,"value":2055}],[{"attr":2001,"value":49},{"attr":2002,"value":9},{"attr":2003,"value":2040}],[{"attr":2001,"value":36},{"attr":2002,"value":7},{"attr":2003,"value":1555}],[{"attr":2001,"value":40},{"attr":2002,"value":8},{"attr":2003,"value":2540}],[{"attr":2001,"value":33},{"attr":2003,"value":820}],[{"attr":2002,"value":12},{"attr":2003,"value":635}],[{"attr":2001,"value":25},{"attr":2002,"value":8},{"attr":2003,"value":820}],[{"attr":2001,"value":37},{"attr":2002,"value":9},{"attr":2003,"value":1405}],[{"attr":2001,"value":52},{"attr":2002,"value":13},{"attr":2003,"value":1690}],[{"attr":2001,"value":33},{"attr":2002,"value":11},{"attr":2003,"value":1505}],[{"attr":2001,"value":42},{"attr":2002,"value":14},{"attr":2003,"value":2140}],[{"attr":2001,"value":33},{"attr":2002,"value":13},{"attr":2003,"value":1405}],[{"attr":2001,"value":45},{"attr":2002,"value":18},{"attr":2003,"value":1790}],[{"attr":2001,"value":24},{"attr":2002,"value":9},{"attr":2003,"value":820}],[{"attr":2001,"value":13},{"attr":2003,"value":585}],[{"attr":2001,"value":28},{"attr":2003,"value":1070}],[{"attr":2001,"value":42},{"attr":2002,"value":6},{"attr":2003,"value":1305}],[{"attr":2001,"value":60},{"attr":2002,"value":8},{"attr":2003,"value":1540}],[{"attr":2001,"value":49},{"attr":2002,"value":7},{"attr":2003,"value":905}],[{"attr":2001,"value":64},{"attr":2002,"value":9},{"attr":2003,"value":1290}],[{"attr":2001,"value":49},{"attr":2002,"value":6},{"attr":2003,"value":955}],[{"attr":2001,"value":66},{"attr":2002,"value":8},{"attr":2003,"value":1240}],[{"attr":2001,"value":30},{"attr":2003,"value":970}],[{"attr":2001,"value":4},{"attr":2003,"value":1035}],[{"attr":2001,"value":12},{"attr":2003,"value":1870}],[{"attr":2001,"value":16},{"attr":2002,"value":16},{"attr":2003,"value":2105}],[{"attr":2001,"value":24},{"attr":2002,"value":24},{"attr":2003,"value":2540}],[{"attr":2001,"value":13},{"attr":2002,"value":3},{"attr":2003,"value":2905}],[{"attr":2001,"value":21},{"attr":2002,"value":5},{"attr":2003,"value":3640}],[{"attr":2001,"value":12},{"attr":2002,"value":6},{"attr":2003,"value":2805}],[{"attr":2001,"value":21},{"attr":2002,"value":10},{"attr":2003,"value":3390}],[{"attr":2001,"value":12},{"attr":2003,"value":1870}],[{"attr":2001,"value":13},{"attr":2003,"value":585}],[{"attr":2001,"value":30},{"attr":2003,"value":970}],[{"attr":2001,"value":45},{"attr":2002,"value":7},{"attr":2003,"value":1105}],[{"attr":2001,"value":61},{"attr":2002,"value":10},{"attr":2003,"value":1390}],[{"attr":2001,"value":40},{"attr":2002,"value":6},{"attr":2003,"value":1405}],[{"attr":2001,"value":54},{"attr":2002,"value":9},{"attr":2003,"value":1790}],[{"attr":2001,"value":36},{"attr":2002,"value":6},{"attr":2003,"value":1605}],[{"attr":2001,"value":48},{"attr":2002,"value":8},{"attr":2003,"value":2140}],[{"attr":2001,"value":25},{"attr":2003,"value":1220}],[{"attr":2001,"value":13},{"attr":2003,"value":585}],[{"attr":2001,"value":30},{"attr":2003,"value":970}],[{"attr":2001,"value":48},{"attr":2002,"value":4},{"attr":2003,"value":1105}],[{"attr":2001,"value":64},{"attr":2002,"value":6},{"attr":2003,"value":1440}],[{"attr":2001,"value":52},{"attr":2002,"value":5},{"attr":2003,"value":855}],[{"attr":2001,"value":69},{"attr":2002,"value":6},{"attr":2003,"value":1190}],[{"attr":2001,"value":45},{"attr":2002,"value":4},{"attr":2003,"value":1255}],[{"attr":2001,"value":61},{"attr":2002,"value":6},{"attr":2003,"value":1590}],[{"attr":2001,"value":33},{"attr":2003,"value":820}],[{"attr":2002,"value":12},{"attr":2003,"value":635}],[{"attr":2001,"value":24},{"attr":2002,"value":8},{"attr":2003,"value":870}],[{"attr":2001,"value":36},{"attr":2002,"value":9},{"attr":2003,"value":1455}],[{"attr":2001,"value":48},{"attr":2002,"value":12},{"attr":2003,"value":1940}],[{"attr":2001,"value":28},{"attr":2002,"value":14},{"attr":2003,"value":1605}],[{"attr":2001,"value":37},{"attr":2002,"value":18},{"attr":2003,"value":2190}],[{"attr":2001,"value":37},{"attr":2002,"value":9},{"attr":2003,"value":1405}],[{"attr":2001,"value":52},{"attr":2002,"value":13},{"attr":2003,"value":1690}],[{"attr":2001,"value":18},{"attr":2002,"value":7},{"attr":2003,"value":1220}],[{"attr":2001,"value":20},{"attr":2003,"value":1135}],[{"attr":2001,"value":44},{"attr":2003,"value":2070}],[{"attr":2001,"value":66},{"attr":2002,"value":11},{"attr":2003,"value":2555}],[{"attr":2001,"value":95},{"attr":2002,"value":15},{"attr":2003,"value":3040}],[{"attr":2001,"value":58},{"attr":2002,"value":9},{"attr":2003,"value":3055}],[{"attr":2001,"value":82},{"attr":2002,"value":13},{"attr":2003,"value":3790}],[{"attr":2001,"value":77},{"attr":2003,"value":2555}],[{"attr":2001,"value":104},{"attr":2003,"value":3340}],[{"attr":2001,"value":52},{"attr":2003,"value":1670}],[{"attr":2003,"value":2135}],[{"attr":2001,"value":44},{"attr":2003,"value":2070}],[{"attr":2001,"value":66},{"attr":2002,"value":13},{"attr":2003,"value":2455}],[{"attr":2001,"value":95},{"attr":2002,"value":19},{"attr":2003,"value":2840}],[{"attr":2001,"value":44},{"attr":2002,"value":8},{"attr":2003,"value":3805}],[{"attr":2001,"value":77},{"attr":2002,"value":15},{"attr":2003,"value":3940}],[{"attr":2001,"value":57},{"attr":2002,"value":11},{"attr":2003,"value":3005}],[{"attr":2001,"value":63},{"attr":2002,"value":12},{"attr":2003,"value":4790}],[{"attr":2001,"value":52},{"attr":2003,"value":1670}],[{"attr":2002,"value":20},{"attr":2003,"value":1135}],[{"attr":2001,"value":39},{"attr":2002,"value":13},{"attr":2003,"value":1670}],[{"attr":2001,"value":58},{"attr":2002,"value":14},{"attr":2003,"value":2805}],[{"attr":2001,"value":82},{"attr":2002,"value":20},{"attr":2003,"value":3440}],[{"attr":2001,"value":52},{"attr":2002,"value":17},{"attr":2003,"value":2955}],[{"attr":2001,"value":66},{"attr":2002,"value":22},{"attr":2003,"value":4140}],[{"attr":2001,"value":52},{"attr":2002,"value":20},{"attr":2003,"value":2805}],[{"attr":2001,"value":71},{"attr":2002,"value":28},{"attr":2003,"value":3590}],[{"attr":2001,"value":38},{"attr":2002,"value":15},{"attr":2003,"value":1620}],[{"attr":2001,"value":20},{"attr":2003,"value":1135}],[{"attr":2001,"value":44},{"attr":2003,"value":2070}],[{"attr":2001,"value":66},{"attr":2002,"value":9},{"attr":2003,"value":2655}],[{"attr":2001,"value":95},{"attr":2002,"value":13},{"attr":2003,"value":3140}],[{"attr":2001,"value":77},{"attr":2002,"value":11},{"attr":2003,"value":2005}],[{"attr":2001,"value":101},{"attr":2002,"value":14},{"attr":2003,"value":2790}],[{"attr":2001,"value":77},{"attr":2002,"value":9},{"attr":2003,"value":2105}],[{"attr":2001,"value":104},{"attr":2002,"value":13},{"attr":2003,"value":2690}],[{"attr":2001,"value":47},{"attr":2003,"value":1920}],[{"attr":2001,"value":6},{"attr":2003,"value":1835}],[{"attr":2001,"value":19},{"attr":2003,"value":3320}],[{"attr":2001,"value":25},{"attr":2002,"value":25},{"attr":2003,"value":3905}],[{"attr":2001,"value":38},{"attr":2002,"value":38},{"attr":2003,"value":4740}],[{"attr":2001,"value":20},{"attr":2002,"value":5},{"attr":2003,"value":5155}],[{"attr":2001,"value":33},{"attr":2002,"value":8},{"attr":2003,"value":6490}],[{"attr":2001,"value":19},{"attr":2002,"value":9},{"attr":2003,"value":5005}],[{"attr":2001,"value":33},{"attr":2002,"value":16},{"attr":2003,"value":6090}],[{"attr":2001,"value":19},{"attr":2003,"value":3320}],[{"attr":2001,"value":20},{"attr":2003,"value":1135}],[{"attr":2001,"value":47},{"attr":2003,"value":1920}],[{"attr":2001,"value":71},{"attr":2002,"value":11},{"attr":2003,"value":2305}],[{"attr":2001,"value":96},{"attr":2002,"value":16},{"attr":2003,"value":2940}],[{"attr":2001,"value":63},{"attr":2002,"value":10},{"attr":2003,"value":2755}],[{"attr":2001,"value":85},{"attr":2002,"value":14},{"attr":2003,"value":3590}],[{"attr":2001,"value":57},{"attr":2002,"value":9},{"attr":2003,"value":3105}],[{"attr":2001,"value":76},{"attr":2002,"value":12},{"attr":2003,"value":4140}],[{"attr":2001,"value":39},{"attr":2003,"value":2320}],[{"attr":2001,"value":20},{"attr":2003,"value":1135}],[{"attr":2001,"value":47},{"attr":2003,"value":1920}],[{"attr":2001,"value":76},{"attr":2002,"value":7},{"attr":2003,"value":2255}],[{"attr":2001,"value":101},{"attr":2002,"value":10},{"attr":2003,"value":2990}],[{"attr":2001,"value":82},{"attr":2002,"value":8},{"attr":2003,"value":1905}],[{"attr":2001,"value":109},{"attr":2002,"value":10},{"attr":2003,"value":2590}],[{"attr":2001,"value":71},{"attr":2002,"value":7},{"attr":2003,"value":2505}],[{"attr":2001,"value":96},{"attr":2002,"value":9},{"attr":2003,"value":3290}],[{"attr":2001,"value":52},{"attr":2003,"value":1670}],[{"attr":2002,"value":20},{"attr":2003,"value":1135}],[{"attr":2001,"value":38},{"attr":2002,"value":12},{"attr":2003,"value":1770}],[{"attr":2001,"value":57},{"attr":2002,"value":14},{"attr":2003,"value":2855}],[{"attr":2001,"value":76},{"attr":2002,"value":19},{"attr":2003,"value":3790}],[{"attr":2001,"value":44},{"attr":2002,"value":22},{"attr":2003,"value":3105}],[{"attr":2001,"value":58},{"attr":2002,"value":29},{"attr":2003,"value":4190}],[{"attr":2001,"value":58},{"attr":2002,"value":14},{"attr":2003,"value":2805}],[{"attr":2001,"value":82},{"attr":2002,"value":20},{"attr":2003,"value":3440}],[{"attr":2001,"value":28},{"attr":2002,"value":11},{"attr":2003,"value":2320}]],"skillIds":[[6085],[6085],[6085],[6085],[6085],[6085],[1011],[],[],[1041],[],[1061],[],[1081],[],[2011],[],[],[2041],[],[2061],[],[2081],[],[3011],[],[],[3041],[],[3061],[],[3081],[],[4011],[],[],[4031],[],[4021],[],[4081],[],[5011],[],[],[5031],[],[5021],[],[5081],[],[6011],[],[],[6031],[],[6021],[],[6081],[],[7011],[],[],[7041],[],[7061],[],[7081],[],[8011],[],[],[8041],[],[8061],[],[8081],[],[1012],[],[],[1042],[],[1062],[],[1082],[],[2012],[],[],[2042],[],[2062],[],[2082],[],[3012],[],[],[3042],[],[3062],[],[3082],[],[4012],[],[],[4032],[],[4022],[],[4082],[],[5012],[],[],[5032],[],[5022],[],[5082],[],[6012],[],[],[6032],[],[6022],[],[6082],[],[7012],[],[],[7042],[],[7062],[],[7082],[],[8012],[],[],[8042],[],[8062],[],[8082],[],[1013],[],[],[1043],[],[1063],[],[1083],[],[2013],[],[],[2043],[],[2063],[],[2083],[],[3013],[],[],[3043],[],[3063],[],[3083],[],[4013],[],[],[4033],[],[4023],[],[4083],[],[5013],[],[],[5033],[],[5023],[],[5083],[],[6013],[],[],[6033],[],[6023],[],[6083],[],[7013],[],[],[7043],[],[7063],[],[7083],[],[8013],[],[],[8043],[],[8063],[],[8083],[],[1014],[],[],[1044],[],[1064],[],[1084],[],[2014],[],[],[2044],[],[2064],[],[2084],[],[3014],[],[],[3044],[],[3064],[],[3084],[],[4014],[],[],[4034],[],[4024],[],[4084],[],[5014],[],[],[5034],[],[5024],[],[5084],[],[6014],[],[],[6034],[],[6024],[],[6084],[],[7014],[],[],[7044],[],[7064],[],[7084],[],[8014],[],[],[8044],[],[8064],[],[8084],[]],"reson":[64,64,64,64,64,64,2,3,4,5,4,5,4,5,3,2,3,4,5,4,5,4,5,3,2,3,4,5,4,5,4,5,3,2,3,4,5,4,5,4,5,3,2,3,4,5,4,5,4,5,3,2,3,4,5,4,5,4,5,3,2,3,4,5,4,5,4,5,3,2,3,4,5,4,5,4,5,3,4,6,8,10,8,10,8,10,6,4,6,8,10,8,10,8,10,6,4,6,8,10,8,10,8,10,6,4,6,8,10,8,10,8,10,6,4,6,8,10,8,10,8,10,6,4,6,8,10,8,10,8,10,6,4,6,8,10,8,10,8,10,6,4,6,8,10,8,10,8,10,6,8,12,16,20,16,20,16,20,12,8,12,16,20,16,20,16,20,12,8,12,16,20,16,20,16,20,12,8,12,16,20,16,20,16,20,12,8,12,16,20,16,20,16,20,12,8,12,16,20,16,20,16,20,12,8,12,16,20,16,20,16,20,12,8,12,16,20,16,20,16,20,12,16,24,32,40,32,40,32,40,24,16,24,32,40,32,40,32,40,24,16,24,32,40,32,40,32,40,24,16,24,32,40,32,40,32,40,24,16,24,32,40,32,40,32,40,24,16,24,32,40,32,40,32,40,24,16,24,32,40,32,40,32,40,24,16,24,32,40,32,40,32,40,24],"power":[56000,56000,56000,56000,56000,56000,1000,2000,3000,4000,3000,4000,3000,4000,2000,1000,2000,3000,4000,3000,4000,3000,4000,2000,1000,2000,3000,4000,3000,4000,3000,4000,2000,1000,2000,3000,4000,3000,4000,3000,4000,2000,1000,2000,3000,4000,3000,4000,3000,4000,2000,1000,2000,3000,4000,3000,4000,3000,4000,2000,1000,2000,3000,4000,3000,4000,3000,4000,2000,1000,2000,3000,4000,3000,4000,3000,4000,2000,1500,3000,4500,6000,4500,6000,4500,6000,3000,1500,3000,4500,6000,4500,6000,4500,6000,3000,1500,3000,4500,6000,4500,6000,4500,6000,3000,1500,3000,4500,6000,4500,6000,4500,6000,3000,1500,3000,4500,6000,4500,6000,4500,6000,3000,1500,3000,4500,6000,4500,6000,4500,6000,3000,1500,3000,4500,6000,4500,6000,4500,6000,3000,1500,3000,4500,6000,4500,6000,4500,6000,3000,3000,6000,9000,12000,9000,12000,9000,12000,6000,3000,6000,9000,12000,9000,12000,9000,12000,6000,3000,6000,9000,12000,9000,12000,9000,12000,6000,3000,6000,9000,12000,9000,12000,9000,12000,6000,3000,6000,9000,12000,9000,12000,9000,12000,6000,3000,6000,9000,12000,9000,12000,9000,12000,6000,3000,6000,9000,12000,9000,12000,9000,12000,6000,3000,6000,9000,12000,9000,12000,9000,12000,6000,7000,14000,21000,28000,21000,28000,21000,28000,14000,7000,14000,21000,28000,21000,28000,21000,28000,14000,7000,14000,21000,28000,21000,28000,21000,28000,14000,7000,14000,21000,28000,21000,28000,21000,28000,14000,7000,14000,21000,28000,21000,28000,21000,28000,14000,7000,14000,21000,28000,21000,28000,21000,28000,14000,7000,14000,21000,28000,21000,28000,21000,28000,14000,7000,14000,21000,28000,21000,28000,21000,28000,14000],"groupId":[0,0,0,0,0,0,10101,10102,10103,10104,10105,10106,10107,10108,10109,10201,10202,10203,10204,10205,10206,10207,10208,10209,10301,10302,10303,10304,10305,10306,10307,10308,10309,10401,10402,10403,10404,10405,10406,10407,10408,10409,10501,10502,10503,10504,10505,10506,10507,10508,10509,10601,10602,10603,10604,10605,10606,10607,10608,10609,10701,10702,10703,10704,10705,10706,10707,10708,10709,10801,10802,10803,10804,10805,10806,10807,10808,10809,10101,10102,10103,10104,10105,10106,10107,10108,10109,10201,10202,10203,10204,10205,10206,10207,10208,10209,10301,10302,10303,10304,10305,10306,10307,10308,10309,10401,10402,10403,10404,10405,10406,10407,10408,10409,10501,10502,10503,10504,10505,10506,10507,10508,10509,10601,10602,10603,10604,10605,10606,10607,10608,10609,10701,10702,10703,10704,10705,10706,10707,10708,10709,10801,10802,10803,10804,10805,10806,10807,10808,10809,10101,10102,10103,10104,10105,10106,10107,10108,10109,10201,10202,10203,10204,10205,10206,10207,10208,10209,10301,10302,10303,10304,10305,10306,10307,10308,10309,10401,10402,10403,10404,10405,10406,10407,10408,10409,10501,10502,10503,10504,10505,10506,10507,10508,10509,10601,10602,10603,10604,10605,10606,10607,10608,10609,10701,10702,10703,10704,10705,10706,10707,10708,10709,10801,10802,10803,10804,10805,10806,10807,10808,10809,10101,10102,10103,10104,10105,10106,10107,10108,10109,10201,10202,10203,10204,10205,10206,10207,10208,10209,10301,10302,10303,10304,10305,10306,10307,10308,10309,10401,10402,10403,10404,10405,10406,10407,10408,10409,10501,10502,10503,10504,10505,10506,10507,10508,10509,10601,10602,10603,10604,10605,10606,10607,10608,10609,10701,10702,10703,10704,10705,10706,10707,10708,10709,10801,10802,10803,10804,10805,10806,10807,10808,10809],"feature":["伤害，增益","伤害，增益","伤害，增益","伤害，增益","伤害，增益","伤害，增益","增益，减益","伤害","伤害","伤害","伤害，减益","伤害，减益","伤害，增益","伤害，增益","增益","增益，减益","治疗","治疗，伤害","治疗，伤害","伤害，减益","伤害，减益","伤害，减益","伤害，减益","治疗","增益，减益","伤害","伤害，减益","伤害，减益","伤害，护盾","伤害，护盾，增益","伤害，减益","伤害，减益","护盾","增益","增益，减益","伤害，增益","伤害，增益","伤害，减益","伤害，减益","伤害，增益","伤害，增益","伤害","增益","伤害","伤害","伤害","增益","治疗，增益","伤害，减益","伤害，减益","护盾","增益","伤害","伤害，减益","伤害，减益","伤害","伤害","护盾，增益","","增益","伤害，增益","伤害","伤害","伤害","伤害","伤害","伤害，增益","伤害，增益","增益，减益","增益","治疗","护盾","治疗，护盾","伤害，增益","伤害，增益","伤害，减益","伤害，减益","增益","增益，减益","伤害","伤害","伤害","伤害，减益","伤害，减益","伤害，增益","伤害，增益","增益","增益，减益","治疗","治疗，伤害","治疗，伤害","伤害，减益","伤害，减益","伤害，减益","伤害，减益","治疗","增益，减益","伤害","伤害，减益","伤害，减益","伤害，护盾","伤害，护盾，增益","伤害，减益","伤害，减益","护盾","增益","增益，减益","伤害，增益","伤害，增益","伤害，减益","伤害，减益","伤害，增益","伤害，增益","伤害","增益","伤害","伤害","伤害","增益","治疗，增益","伤害，减益","伤害，减益","护盾","增益","伤害","伤害，减益","伤害，减益","伤害","伤害","护盾，增益","护盾，增益","增益","伤害，增益","伤害","伤害","伤害","伤害","伤害","伤害，增益","伤害，增益","增益，减益","增益","治疗","护盾","治疗，护盾","伤害，增益","伤害，增益","伤害，减益","伤害，减益","增益","增益，减益","伤害","伤害","伤害","伤害，减益","伤害，减益","伤害，增益","伤害，增益","增益","增益，减益","治疗","治疗，伤害","治疗，伤害","伤害，减益","伤害，减益","伤害，减益","伤害，减益","治疗","增益，减益","伤害","伤害，减益","伤害，减益","伤害，护盾","伤害，护盾，增益","伤害，减益","伤害，减益","护盾","增益","增益，减益","伤害，增益","伤害，增益","伤害，减益","伤害，减益","伤害，增益","伤害，增益","伤害","增益","伤害","伤害","伤害","增益","治疗，增益","伤害，减益","伤害，减益","护盾","增益","伤害","伤害，减益","伤害，减益","伤害","伤害","护盾，增益","护盾，增益","增益","伤害，增益","伤害","伤害","伤害","伤害","伤害","伤害，增益","伤害，增益","增益，减益","增益","治疗","护盾","治疗，护盾","伤害，增益","伤害，增益","伤害，减益","伤害，减益","增益","增益，减益","伤害","伤害","伤害","伤害，减益","伤害，减益","伤害，增益","伤害，增益","增益","增益，减益","治疗","治疗，伤害","治疗，伤害","伤害，减益","伤害，减益","伤害，减益","伤害，减益","治疗","增益，减益","伤害","伤害，减益","伤害，减益","伤害，护盾","伤害，护盾，增益","伤害，减益","伤害，减益","护盾","增益","增益，减益","伤害，增益","伤害，增益","伤害，减益","伤害，减益","伤害，增益","伤害，增益","伤害","增益","伤害","伤害","伤害","增益","治疗，增益","伤害，减益","伤害，减益","护盾，增益","增益","伤害","伤害，减益","伤害，减益","伤害","伤害","护盾，增益","护盾，增益","增益","伤害，增益","伤害","伤害","伤害","伤害","伤害","伤害，增益","伤害，增益","增益，减益","增益","治疗","护盾","治疗，护盾","伤害，增益","伤害，增益","伤害，减益","伤害，减益","增益"],"desc":["每回合添加220%攻击力的护盾，并附加2层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+2,最多附加6层;同时附加2层【怒雷】，并附加4层【雷暴】\\n相邻每件雷系法宝使本法宝的生命值+100%","每回合添加220%攻击力的护盾，并附加2层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+2,最多附加6层;同时附加2层【怒雷】，并附加4层【雷暴】\\n相邻每件雷系法宝使本法宝的生命值+100%","每回合添加220%攻击力的护盾，并附加2层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+2,最多附加6层;同时附加2层【怒雷】，并附加4层【雷暴】\\n相邻每件雷系法宝使本法宝的生命值+100%","每回合添加220%攻击力的护盾，并附加2层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+2,最多附加6层;同时附加2层【怒雷】，并附加4层【雷暴】\\n相邻每件雷系法宝使本法宝的生命值+100%","每回合添加220%攻击力的护盾，并附加2层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+2,最多附加6层;同时附加2层【怒雷】，并附加4层【雷暴】\\n相邻每件雷系法宝使本法宝的生命值+100%","每回合添加220%攻击力的护盾，并附加2层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+2,最多附加6层;同时附加2层【怒雷】，并附加4层【雷暴】\\n相邻每件雷系法宝使本法宝的生命值+100%","使相邻金系法宝伤害提升2%，首回合给自身附加1层【穿甲】","首回合释放1道【飞刀】","每3回合释放1道【暴击矛】","每3回合释放1道【强化暴击矛】；\\n相邻每件金系法宝使本法宝的暴击伤害+7.5%","每3回合释放1道【穿甲剑】）","每3回合释放1道【强化穿甲剑】）；\\n相邻每件金系法宝使本法宝的伤害+5%","每3回合给自身附加2层【强攻】，释放1道【飞刀】","每3回合给自身附加3层【强攻】，释放1道【锋锐飞刀】；\\n相邻每件金系法宝使本法宝提供的攻击力属性提升20%","首回合释放1道【小金矛】，攻击力+3%，持续3回合（最多48%）","使相邻木系法宝提供的生命值提升20%，每回合给目标附加1层【中毒】","第3回合开始时施放，每回合恢复0.5%最大生命值的血量","每3回合恢复25%攻击力的血量，并造成攻击力20%的木系伤害","每3回合恢复25%攻击力的血量，对目标造成30%攻击力的木系伤害；\\n相邻每件木系法宝使本法宝治疗效果提升5%","每4回合释放1条【藤曼】，附加2层【孢子】","每4回合对目标造成50%攻击力的木系伤害，附加2层【中毒】和1层【剧毒】；\\n相邻每件木系法宝使本法宝提供的攻击力属性提升20%","每3回合造成40%攻击力的木系伤害并附加1层【中毒】","每4回合释放1条【强化藤曼】，附加3层【孢子】；\\n相邻每件木系法宝使本法宝提供的生命值提升20%","每3回合恢复15%攻击力的血量，对目标造成15%攻击力的木系伤害","使相邻水系法宝防御+40%，战斗开始时给敌人附加1层【寒冷】","每3回合释放，造成30%攻击力的水系伤害","每3回合释放1道【冰剑】，附加1层【寒冷】","每3回合释放1道【强化冰剑】，并附加1层【寒冷】\\n相邻每件水系法宝使本法宝提供的攻击力属性提升20%","每4回合获得1层【冰盾】","每4回合获得攻击力+5%（持续1回合，可叠加4层）和1层【冰盾】\\n相邻每件水系法宝使本法宝护盾值+10%","每3回合释放1把【冰锤】，附加1层【寒意】。【寒意】首次达到20/40/60层时附加【冻伤】。","每3回合释放1把【强化冰锤】，附加2层【寒意】。【寒意】达到20/40/60层时附加【冻伤】。\\n相邻每件水系法宝使本法宝防御+50%","首回合造成攻击力30%的水系伤害，获得50%攻击力的护盾","使相邻火系法宝伤害+2%，首回合获得2层【火热】","首回合获得攻击力+4%（最多16%，持续5回合），为目标附加1层【灼烧】","每3回合释放1道【火球】，给自己附加3层【火热】","每3回合释放【超大火球】，获得5层【火热】\\n相邻每件火系法宝使本法宝提供的攻击力属性提升20%","每3回合释放1道【火焰波】，","每3回合释放1道【终极火焰波】\\n相邻每件火系法宝使本法宝伤害+5%","每3回合召唤1个【陨石】攻击，并获得1层【炎祭】","每3回合召唤1个【陨石】攻击，并获得1层【炎祭】\\n相邻每件火系法宝提供0.5%汲取率","首回合释放1个【大火球】","使相邻土系法宝伤害+2%，每4回合附加1层【庇佑】","每4回合对目标释放1次【斧锤】","每3回合对目标释放1次【巨锤】，并附带1次【震荡】","每4回合对目标释放1次【超级巨锤】,同时附加1次【超级震荡】；\\n相邻每件土系法宝使本法宝的伤害+5%","每3回合添加30%攻击力的护盾，并附加1层【庇佑】","每4回合附加1层【庇佑】，同时恢复70%攻击力的血量；\\n相邻每件土系法宝使本法宝的治疗效果+5%","每4回合对目标造成攻击力30%的土系伤害，之后每回合提升30%,最高提升至150%;同时有40%概率触发1次【倾轧】","每4回合对目标造成30%攻击力的土系伤害，之后每回合提升30%,最高提升至150%;并有50%概率触发1次【倾轧】；\\n相邻每件土系法宝使本法宝的伤害+5%","第2回合开始，每回合获得攻击力15%的护盾","使相邻雷系法宝伤害+2%，战斗开始时给自身附加1层【聚雷】","第2回合释放1道【落雷】","每4回合释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道","每4回合释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道；\\n相邻每件雷系法宝使本法宝的伤害加成+5%","每4回合释放1道【阴雷】，并汲取本次伤害20%的血量,每过1回合使下次释放的道数+1,最多释放3道","每4回合释放1道【阴雷】，并汲取本次伤害50%的血量,每过1回合使下次释放的道数+1,最多释放3道\\n相邻每件雷系法宝使本法宝的汲取率+5%","每4回合添加100%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时有30%概率附加1层【怒雷】","每4回合添加120%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时有50%概率附加1层【怒雷】；\\n相邻每件雷系法宝使本法宝的生命值+50%","战斗开始时，减伤+4%，最多+60%(第3次行动前移除)","使相邻邪系法宝伤害增加2%，首回合造成攻击力15%的伤害","首回合释放1道【邪枪】","每3回合释放1道【短矛】，每道附加1层【血祭】","每3回合释放1道【血灵枪】，每道附加1层【血祭】。\\n相邻每件邪系法宝使本法宝攻击力+20%","每4回合消耗3%当前生命值，释放2道【匕首】，并有20%概率额外释放1道。","每4回合消耗3%当前生命值，释放3道【匕首】。有30%概率额外释放1道。\\n相邻每件邪系法宝使本法宝攻击力+20%","每3回合释放1次【驭鬼术】，75%概率附加1层【驭鬼】","每3回合释放1次【驭鬼术】，附加1层【驭鬼】\\n相邻每件邪系法宝使本法宝伤害+5%","首回合获得3%攻击力(最多24%)，持续2回合;并为目标附加2层【禁疗】","使相邻体系法宝防御+40%，每回合附加1层【炼体】","每回合恢复10%攻击力的血量","每3回合添加40%攻击力的护盾,并附加1层【炼体】","每3回合恢复30%攻击力的血量，并添加30%攻击力的护盾,同时附加1层【炼体】\\n相邻每件体修法宝使本法宝提供的生命值提升30%","每4回合释放1次【百炼短锤】，并有50%概率给自身附加2层【金身】","每4回合释放1道【百炼金锤】，给自身附加2层【金身】\\n相邻每件体系法宝使本法宝的防御力+50%","每3回合释放1次【无相念珠】,并随机给目标附加1层【灼烧】或【中毒】或【汲取衰弱】","每3回合释放1次【渡敌钵】，并随机给目标附加1层【寒冷】或【禁疗】\\n相邻每件体系法宝使本法宝的伤害+5%","第2回合开始,每回合获得3%减伤(最高45%),持续1回合","使相邻金系法宝伤害提升4%，首回合给自身附加1层【穿甲】","首回合释放2道【飞刀】","每2回合释放1道【暴击矛】","每2回合释放，释放1道【强化暴击矛】；\\n相邻每件金系法宝使本法宝的暴击伤害+7.5%","每2回合释放1道【穿甲剑】）","每2回合释放1道【强化穿甲剑】；\\n相邻每件金系法宝使本法宝的伤害+5%","每2回合给自身附加2层【强攻】，释放1道【飞刀】","每2回合给自身附加3层【强攻】，释放1道【锋锐飞刀】；\\n相邻每件金系法宝使本法宝提供的攻击力属性提升20%","首回合释放1道【小金矛】，攻击力+6%，持续3回合（最多48%）","使相邻木系法宝提供的生命值提升30%，每回合给目标附加1层【中毒】","第3回合开始时施放，每回合恢复1%最大生命值的血量","每2回合恢复25%攻击力的血量，并造成攻击力20%的木系伤害","每2回合恢复25%攻击力的血量，对目标造成30%攻击力的木系伤害；\\n相邻每件木系法宝使本法宝治疗效果提升5%","每3回合释放1条【藤曼】，附加2层【孢子】","每3回合对目标造成50%攻击力的木系伤害，附加2层【中毒】和1层【剧毒】；\\n相邻每件木系法宝使本法宝提供的攻击力属性提升20%","每2回合造成40%攻击力的木系伤害并附加1层【中毒】","每3回合释放1条【强化藤曼】，附加3层【孢子】；\\n相邻每件木系法宝使本法宝提供的生命值提升20%","每2回合恢复15%攻击力的血量，对目标造成15%攻击力的木系伤害","使相邻水系法宝防御+60%，战斗开始时给敌人附加2层【寒冷】","每2回合释放，造成30%攻击力的水系伤害","每2回合释放1道【冰剑】，附加1层【寒冷】","每2回合释放1道【强化冰剑】，并附加1层【寒冷】\\n相邻每件水系法宝使本法宝提供的攻击力属性提升20%","每3回合获得1层【冰盾】","每3回合获得攻击力+5%（持续1回合，可叠加4层）和1层【冰盾】\\n相邻每件水系法宝使本法宝护盾值+10%","每2回合释放1把【冰锤】，附加1层【寒意】。【寒意】首次达到20/40/60层时附加【冻伤】。","每2回合释放1把【强化冰锤】，附加2层【寒意】。【寒意】达到20/40/60层时附加【冻伤】。\\n相邻每件水系法宝使本法宝防御+50%","首回合造成攻击力30%的水系伤害，获得75%攻击力的护盾","使相邻火系法宝伤害+4%，首回合获得3层【火热】","首回合获得攻击力+4%（最多16%，持续5回合），为目标附加2层【灼烧】","每2回合释放1道【火球】，给自己附加3层【火热】","每2回合释放【超大火球】，获得5层【火热】\\n相邻每件火系法宝使本法宝提供的攻击力属性提升20%","每2回合释放1道【火焰波】","每2回合释放1道【终极火焰波】\\n相邻每件火系法宝使本法宝伤害+5%","每2回合召唤1个【陨石】攻击，并获得1层【炎祭】","每2回合召唤1个【陨石】攻击，并获得1层【炎祭】\\n相邻每件火系法宝提供0.5%汲取率","首回合释放2个【大火球】","使相邻土系法宝伤害+4%，每3回合附加1层【庇佑】","每3回合对目标释放1次【斧锤】","每2回合对目标释放1次【巨锤】，并附带1次【震荡】","每3回合对目标释放1次【超级巨锤】,同时附加1次【超级震荡】；\\n相邻每件土系法宝使本法宝的伤害+5%","每2回合添加30%攻击力的护盾，并附加1层【庇佑】","每3回合附加1层【庇佑】，同时恢复70%攻击力的血量；\\n相邻每件土系法宝使本法宝的治疗效果+5%","每3回合对目标造成攻击力30%的土系伤害，之后每回合提升30%,最高提升至150%;同时有40%概率触发1次【倾轧】","每3回合对目标造成30%攻击力的土系伤害，之后每回合提升30%,最高提升至150%;并有50%概率触发1次【倾轧】；\\n相邻每件土系法宝使本法宝的伤害+5%","第2回合开始，每回合获得攻击力22%的护盾","使相邻雷系法宝伤害+4%，战斗开始时给自身附加2层【聚雷】","第2回合释放2道【落雷】","每3回合释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道","每3回释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道；\\n相邻每件雷系法宝使本法宝的伤害加成+5%","每3回合释放1道【阴雷】，并汲取本次伤害20%的血量,每过1回合使下次释放的道数+1,最多释放3道","每3回合释放1道【阴雷】，并汲取本次伤害50%的血量,每过1回合使下次释放的道数+1,最多释放3道\\n相邻每件雷系法宝使本法宝的汲取率+5%","每3回合添加100%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时有30%概率附加1层【怒雷】","每3回合添加120%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时有50%概率附加1层【怒雷】；\\n相邻每件雷系法宝使本法宝的生命值+50%","战斗开始时，减伤+6%，最多+60%(第3次行动前移除)","使相邻邪系法宝伤害增加4%，首回合造成攻击力20%的伤害","首回合释放2道【邪枪】","每2回合释放1道【短矛】，每道附加1层【血祭】","每2回合释放1道【血灵枪】，每道附加1层【血祭】。\\n相邻每件邪系法宝使本法宝攻击力+20%","每3回合消耗3%当前生命值，释放2道【匕首】，并有50%概率额外释放1道。","每3回合消耗3%当前生命值，释放3道【匕首】。有50%概率额外释放1道。\\n相邻每件邪系法宝使本法宝攻击力+20%","每2回合释放1次【驭鬼术】，75%概率附加1层【驭鬼】","每2回合释放1次【驭鬼术】，附加1层【驭鬼】\\n相邻每件邪系法宝使本法宝伤害+5%","首回合获得4%攻击力(最多24%)，持续2回合;并为目标附加2层【禁疗】","使相邻体系法宝防御+60%，每回合附加1层【炼体】","每回合恢复15%攻击力的血量","每2回合添加40%攻击力的护盾,并附加1层【炼体】","每2回合恢复30%攻击力的血量，并添加30%攻击力的护盾,同时附加1层【炼体】\\n相邻每件体修法宝使本法宝提供的生命值提升30%","每3回合释放1次【百炼短锤】，并有60%概率给自身附加2层【金身】","每3回合释放1道【百炼金锤】，给自身附加2层【金身】\\n相邻每件体系法宝使本法宝的防御力+50%","每2回合释放1次【无相念珠】，随机给目标附加1层【灼烧】或【中毒】或【汲取衰弱】","每2回合释放1次【渡敌钵】，并随机给目标附加1层【寒冷】或【禁疗】\\n相邻每件体系法宝使本法宝的伤害+5%","第2回合开始,每回合获得4.5%减伤(最高45%),持续1回合","使相邻金系法宝伤害提升6%，首回合给自身附加1层【穿甲】","首回合释放4道【飞刀】","每回合释放1道【暴击矛】","每回合释放，释放1道【强化暴击矛】；\\n相邻每件金系法宝使本法宝的暴击伤害+7.5%","每回合释放1道【穿甲剑】）","每回合释放1道【强化穿甲剑】；\\n相邻每件金系法宝使本法宝的伤害+5%","每回合给自身附加2层【强攻】，释放1道【飞刀】","每回合给自身附加3层【强攻】，释放1道【锋锐飞刀】；\\n相邻每件金系法宝使本法宝提供的攻击力属性提升20%","首回合释放1道【小金矛】，攻击力+9%，持续3回合（最多48%）","使相邻木系法宝提供的生命值提升40%，每回合给目标附加1层【中毒】","第3回合开始时施放，每回合恢复1.5%最大生命值的血量","每回合恢复25%攻击力的血量，并造成攻击力20%的木系伤害","每回合恢复25%攻击力的血量，对目标造成30%攻击力的木系伤害；\\n相邻每件木系法宝使本法宝治疗效果提升5%","每2回合释放1条【藤曼】，附加2层【孢子】","每2回合对目标造成50%攻击力的木系伤害，附加2层【中毒】和1层【剧毒】；\\n相邻每件木系法宝使本法宝提供的攻击力属性提升20%","每回合造成40%攻击力的木系伤害并附加1层【中毒】","每2回合释放1条【强化藤曼】，附加3层【孢子】；\\n相邻每件木系法宝使本法宝提供的生命值提升20%","每回合恢复15%攻击力的血量，对目标造成15%攻击力的木系伤害","使相邻水系法宝防御+80%，战斗开始时给敌人附加3层【寒冷】","每回合释放，造成30%攻击力的水系伤害","每回合释放1道【冰剑】，附加1层【寒冷】","每回合释放1道【强化冰剑】，并附加1层【寒冷】\\n相邻每件水系法宝使本法宝提供的攻击力属性提升20%","每2回合获得1层【冰盾】","每2回合获得攻击力+5%（持续1回合，可叠加4层）和1层【冰盾】\\n相邻每件水系法宝使本法宝护盾值+10%","每回合释放1把【冰锤】，附加1层【寒意】。【寒意】首次达到20/40/60层时附加【冻伤】。","每回合释放1把【强化冰锤】，附加2层【寒意】。【寒意】达到20/40/60层时附加【冻伤】。\\n相邻每件水系法宝使本法宝防御+50%","首回合造成攻击力30%的水系伤害，获得150%攻击力的护盾","使相邻火系法宝伤害+6%，首回合获得4层【火热】","首回合获得攻击力+4%（最多16%，持续5回合），为目标附加3层【灼烧】","每回合释放1道【火球】，给自己附加3层【火热】","每回合释放【超大火球】，获得5层【火热】；\\n相邻每件火系法宝使本法宝提供的攻击力属性提升20%","每回合释放1道【火焰波】","每回合释放1道【终极火焰波】\\n相邻每件火系法宝使本法宝伤害+5%","每回合召唤1个【陨石】攻击，并获得1层【炎祭】","每回合召唤1个【陨石】攻击，并获得1层【炎祭】\\n相邻每件火系法宝提供0.5%汲取率","首回合释放3个【大火球】","使相邻土系法宝伤害+6%，每2回合附加1层【庇佑】","每2回合对目标释放1次【斧锤】","每回合对目标释放1次【巨锤】，并附带1次【震荡】","每2回合对目标释放1次【超级巨锤】,同时附加1次【超级震荡】；\\n相邻每件土系法宝使本法宝的伤害+5%","每回合添加30%攻击力的护盾，并附加1层【庇佑】","每2回合附加1层【庇佑】，同时恢复70%攻击力的血量；\\n相邻每件土系法宝使本法宝的治疗效果+5%","每2回合对目标造成攻击力30%的土系伤害，之后每回合提升30%,最高提升至150%;同时有40%概率触发1次【倾轧】","每2回合对目标造成30%攻击力的土系伤害，之后每回合提升30%,最高提升至150%;并有50%概率触发1次【倾轧】；\\n相邻每件土系法宝使本法宝的伤害+5%","第2回合开始，每回合获得攻击力40%的护盾","使相邻雷系法宝伤害+6%，战斗开始时给自身附加3层【聚雷】","第2回合释放4道【落雷】","每2回合释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道","每2回释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道；\\n相邻每件雷系法宝使本法宝的伤害加成+5%","每2回合释放1道【阴雷】，并汲取本次伤害20%的血量,每过1回合使下次释放的道数+1,最多释放3道","每2回合释放1道【阴雷】，并汲取本次伤害50%的血量,每过1回合使下次释放的道数+1,最多释放3道\\n相邻每件雷系法宝使本法宝的汲取率+5%","每2回合添加100%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时有30%概率附加1层【怒雷】","每2回合添加120%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时有50%概率附加1层【怒雷】；\\n相邻每件雷系法宝使本法宝的生命值+50%","战斗开始时，减伤+10%，最多+60%(第3次行动前移除)","使相邻邪系法宝伤害增加6%，首回合造成攻击力30%的伤害","首回合释放4道【邪枪】","每回合释放1道【短矛】，每道附加1层【血祭】","每回合释放1道【血灵枪】，每道附加1层【血祭】。\\n相邻每件邪系法宝使本法宝攻击力+20%","每2回合消耗3%当前生命值，释放2道【匕首】，并有100%概率额外释放1道。","每2回合消耗3%当前生命值，释放3道【匕首】。有100%概率额外释放1道。\\n相邻每件邪系法宝使本法宝攻击力+20%","每回合释放1次【驭鬼术】，75%概率附加1层【驭鬼】","每回合释放1次【驭鬼术】，附加1层【驭鬼】\\n相邻每件邪系法宝使本法宝伤害+5%","首回合获得5%攻击力(最多24%)，持续2回合;并为目标附加2层【禁疗】","使相邻体系法宝防御+80%，每回合附加1层【炼体】","每回合恢复30%攻击力的血量","每回合添加40%攻击力的护盾,并附加1层【炼体】","每回合恢复30%攻击力的血量，并添加30%攻击力的护盾,同时附加1层【炼体】\\n相邻每件体修法宝使本法宝提供的生命值提升30%","每2回合释放1次【百炼短锤】，并有80%概率给自身附加2层【金身】","每2回合释放1道【百炼金锤】，给自身附加2层【金身】\\n相邻每件体系法宝使本法宝的防御力+50%","每回合释放1次【无相念珠】，随机给目标附加1层【灼烧】或【中毒】或【汲取衰弱】","每回合释放1次【渡敌钵】，并随机给目标附加1层【寒冷】或【禁疗】\\n相邻每件体系法宝使本法宝的伤害+5%","第2回合开始,每回合获得9%减伤(最高45%),持续1回合","使相邻金系法宝伤害提升10%，首回合给自身附加2层【穿甲】","首回合释放6道【飞刀】；战斗开始时提高自身7.5%忽视闪避（最多30%）","每回合释放1道【强化暴击矛】，70%概率额外释放1道","每回合释放，释放2道【强化暴击矛】；\\n相邻每件金系法宝使本法宝的暴击伤害+15%","每回合释放2道【强化穿甲剑】；每道50%概率给目标附加1层【禁疗】）","每回合释放2道【强化穿甲剑】；每道给目标附加1层【禁疗】；\\n相邻每件金系法宝使本法宝的伤害+10%","每回合给自身附加3层【强攻】，释放2道【飞刀】","每回合给自身附加3层【强攻】，释放1道【锋锐飞刀】，本次伤害额外汲取率+50%。\\n相邻每件金系法宝使本法宝提供的攻击力属性提升40%","首回合释放1道【小金矛】，攻击力+12%，持续3回合（最多48%）；战斗开始时提高自身7.5%忽视闪避（最多30%）","使相邻木系法宝提供的生命值提升50%，每回合给目标附加2层【中毒】","第3回合开始时施放，每回合恢复2%最大生命值的血量；战斗开始时提高自身7.5%忽视击晕（最多30%）","每回合提升自身5%攻击力（持续1回合，叠加3层），恢复50%攻击力的血量，并造成攻击力30%的木系伤害","每回合提升自身5%攻击力（持续1回合，叠加3层），恢复35%攻击力的血量，对目标造成60%攻击力的木系伤害；\\n相邻每件木系法宝使本法宝治疗效果提升10%","每回合释放1条【藤曼】，附加2层【孢子】","每回合对目标造成80%攻击力的木系伤害，附加4层【中毒】和1层【剧毒】；\\n相邻每件木系法宝使本法宝提供的攻击力属性提升40%","每回合造成50%攻击力的木系伤害并附加3层【中毒】和1层【剧毒】","每回合释放1条【强化藤曼】，附加3层【孢子】；\\n相邻每件木系法宝使本法宝提供的生命值提升40%","每回合恢复30%攻击力的血量，对目标造成30%攻击力的木系伤害；战斗开始时提高自身7.5%忽视击晕（最多30%）","使相邻水系法宝防御+100%，战斗开始时给敌人附加3层【寒冷】，后续每回合附加1层【寒冷】","每回合释放，造成60%攻击力的水系伤害；战斗开始时提高自身7.5%普攻减伤（最多30%）","每回合释放2道【冰剑】，每道附加1层【寒冷】并有50%概率附加1层【虚弱】","每回合释放2道【强化冰剑】，每道附加1层【寒冷】并有50%概率附加1层【虚弱】\\n相邻每件水系法宝使本法宝提供的攻击力属性提升40%","每回合获得攻击力+5%（持续1回合，可叠加4层）和1层【冰盾】","每回合获得攻击力+5%（持续1回合，可叠加4层）和1层【冰盾】，同时恢复50%攻击力的血量\\n相邻每件水系法宝使本法宝护盾值+10%","每回合释放两把【冰锤】，附加1层【寒意】。【寒意】首次达到20/40/60层时附加【冻伤】。","每回合释放2把【超级冰锤】，每把附加2层【寒意】。【寒意】达到20/40/60层时附加【冻伤】。\\n相邻每件水系法宝使本法宝防御+100%","首回合造成攻击力30%的水系伤害，获得270%攻击力的护盾；战斗开始时提高自身7.5%普攻减伤（最多30%）","使相邻火系法宝伤害+8%，首回合获得6层【火热】","首回合获得攻击力+4%（最多16%，持续5回合），为目标附加5层【灼烧】；战斗开始时提高自身15%暴击减伤（最多60%）","每回合释放2道【火球】，给自己附加3层【火热】","每回合释放2个【超大火球】，获得5层【火热】；\\n相邻每件火系法宝使本法宝提供的攻击力属性提升40%","每回合释放2道【超级火焰波】","每回合释放2道【终极火焰波】\\n相邻每件火系法宝使本法宝伤害+10%","每回合召唤2个【陨石】攻击，并获得1层【炎祭】","每回合召唤2个【陨石】攻击，并获得1层【炎祭】\\n相邻每件火系法宝提供1%汲取率","首回合释放4个【大火球】；战斗开始时提高自身15%暴击减伤（最多60%）","使相邻土系法宝伤害+8%，每2回合附加2层【庇佑】","每回合对目标释放1次【斧锤】；战斗开始时提高自身7.5%忽视反击（最多30%）","每回合对目标释放1次【超级巨锤】，并附带1次【超级震荡】","每回合对目标释放1次【超级巨锤】,并附加1次【超级震荡】,有20%概率再释放1次【超级巨锤】和【超级震荡】；\\n相邻每件土系法宝使本法宝的伤害+10%","每回合添加30%攻击力的护盾，并附加2层【庇佑】，同时恢复50%攻击力的血量","每回合附加2层【庇佑】，同时恢复80%攻击力的血量；\\n相邻每件土系法宝使本法宝的治疗效果+10%","每回合对目标造成攻击力30%的土系伤害，之后每回合提升30%,最高提升至150%;同时有80%概率触发1次【倾轧】","每回合对目标造成30%攻击力的土系伤害，之后每回合提升30%,最高提升至150%;并触发1次【倾轧】；\\n相邻每件土系法宝使本法宝的伤害+10%","第2回合开始，每回合获得攻击力65%的护盾；战斗开始时提高自身7.5%忽视反击（最多30%）","使相邻雷系法宝伤害+8%，战斗开始时给自身附加3层【聚雷】,后续每回合给自身附加1层【聚雷】","第2回合释放6道【落雷】","每回合释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道;同时增加5点怒气值","每回合释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道；同时增加15点怒气值；\\n相邻每件雷系法宝使本法宝的伤害加成+10%","每回合释放1道【阴雷】，并汲取本次伤害20%的血量,每过1回合使下次释放的道数+1,最多释放3道","每回合释放1道【阴雷】，并汲取本次伤害50%的血量,每过1回合使下次释放的道数+1,最多释放3道\\n相邻每件雷系法宝使本法宝的汲取率+10%","每回合给自身添加100%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时有70%概率附加1层【怒雷】","每回合添加120%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时附加1层【怒雷】；\\n相邻每件雷系法宝使本法宝的生命值+100%","战斗开始时，减伤+20%，最多+60%(第3次行动前移除)","使相邻邪系法宝伤害增加8%，首回合造成攻击力50%的伤害","首回合释放6道【邪枪】","每回合释放2道【短矛】，每道附加1层【血祭】","每回合释放2道【血灵枪】，每道附加1层【血祭】。\\n相邻每件邪系法宝使本法宝攻击力+40%","每回合消耗3%当前生命值，释放2道【强化匕首】，并有100%概率额外释放1道。","每回合消耗3%当前生命值，释放3道【匕首】。有100%概率额外释放2道。\\n相邻每件邪系法宝使本法宝攻击力+40%","每回合释放2次【驭鬼术】，每次有75%概率附加1层【驭鬼】","每回合释放2次【驭鬼术】，每道附加1层【驭鬼】\\n相邻每件邪系法宝使本法宝伤害+10%","首回合获得6%攻击力(最多24%)，持续2回合;并为目标附加3层【禁疗】","使相邻体系法宝防御+100%，每回合附加2层【炼体】","每回合恢复60%攻击力的血量","每回合添加100%攻击力的护盾,并附加1层【炼体】","每回合恢复65%攻击力的血量，并添加65%攻击力的护盾,同时附加1层【炼体】\\n相邻每件体修法宝使本法宝提供的生命值提升60%","每回合释放1次【百炼短锤】，给自身附加2层【金身】","每回合释放1道【百炼金锤】，给自身附加2层【金身】\\n相邻每件体系法宝使本法宝的防御力+50%","每回合释放1次【强化无相念珠】，随机给目标附加2层【灼烧】或【中毒】或【汲取衰弱】","每回合释放1次【强化渡敌钵】，并随机给目标附加2层【寒冷】或【禁疗】\\n相邻每件体系法宝使本法宝的伤害+10%","第2回合开始,每回合获得15%减伤(最高45%),持续1回合"],"tipIds":[[43,52,51,228],[43,52,51,228],[43,52,51,228],[43,52,51,228],[43,52,51,228],[43,52,51,228],[1],[2],[27],[28],[31],[32],[44,2],[44,46],[85],[4],[],[],[],[76,48],[4,5],[4],[77,48],[],[6],[],[136,6],[140,6],[11],[11],[138,37,90],[141,37,90],[],[9],[10],[14,9],[15,9],[12],[226],[129,97],[129,97],[128],[16],[19],[17,230],[18,231],[16],[16],[40],[40],[],[20],[21],[33],[33],[22],[22],[43,52,51],[43,52,51],[],[],[135],[131,114],[134,114],[130],[130],[132,112],[132,112],[29],[68],[],[68],[68],[201,69],[209,69],[203,10,4,105],[215,6,29],[],[1],[2],[27],[28],[31],[32],[44,2],[44,46],[85],[4],[],[],[],[76,48],[4,5],[4],[77,48],[],[6],[],[136,6],[140,6],[11],[11],[138,37,90],[141,37,90],[],[9],[10],[14,9],[15,9],[12],[226],[129,97],[129,97],[128],[16],[19],[17,230],[18,231],[16],[16],[40],[40],[],[20],[21],[33],[33],[22],[22],[43,52,51],[43,52,51],[],[],[135],[131,114],[134,114],[130],[130],[132,112],[132,112],[29],[68],[],[68],[68],[201,69],[209,69],[203,10,4,105],[215,6,29],[],[1],[2],[27],[28],[31],[32],[44,2],[44,46],[85],[4],[],[],[],[76,48],[4,5],[4],[77,48],[],[6],[],[136,6],[140,6],[11],[11],[138,37,90],[141,37,90],[],[9],[10],[14,9],[15,9],[12],[226],[129,97],[129,97],[128],[16],[19],[17,230],[18,231],[16],[16],[40],[40],[],[20],[21],[33],[33],[22],[22],[43,52,51],[43,52,51],[],[],[135],[131,114],[134,114],[130],[130],[132,112],[132,112],[29],[68],[],[68],[68],[201,69],[209,69],[203,10,4,105],[215,6,29],[],[1],[2],[28],[28],[32,29],[32,29],[44,2],[44,46],[85],[4],[],[],[],[76,48],[4,5],[4,5],[77,48],[],[6],[],[136,6,8],[140,6,8],[11],[11],[138,37,90],[150,37,90],[],[9],[10],[14,9],[15,9],[13],[226],[129,97],[129,97],[128],[16],[19],[18,231],[18,231],[16],[16],[40],[40],[],[20],[21],[33],[33],[22],[22],[43,52,51],[43,52,51],[],[],[135],[131,114],[134,114],[306],[130],[132,112],[132,112],[29],[68],[],[68],[68],[201,69],[209,69],[204,10,4,105],[216,6,29],[]]},{"id":[150103,150104,150105,150106,150107,150108,150109,150110,150203,150204,150205,150206,150207,150208,150209,150210,150303,150304,150305,150306,150307,150308,150309,150310,150403,150404,150405,150406,150407,150408,150409,150410,150503,150504,150505,150506,150507,150508,150509,150510,150603,150604,150605,150606,150607,150608,150609,150610,150703,150704,150705,150706,150707,150708,150709,150710,150803,150804,150805,150806,150807,150808,150809,150810],"name":["金辉裂穹","三尖两刃","残虹断影","龙渊七星","朔气飞星","金锋无影","金翎荡云","亢金贯甲","蕴剑葫芦","青阳唤春","掌天奇韵","五毒俱全","灵泽衔瑞","通幽震魄","唤生吴钩","引仙破道","凌波惊鸿","月华清影","玄水护心","封神奇卷","沧溟凝冰","玄冥坠星","断流绝响","逆流河珠","燧火传薪","燃欲燎魂","日巡灼恶","烈阳灼心","祭火律令","南明离炎","炎驹驰天","赤霄斩浪","灵獐啸岩","十方大山","遁地奇行","五色炼天","逐日镇岳","泰山压顶","萱花裂地","石钟灵佑","惊雷兽吼","阳雷裂空","截雷断运","阴雷回响","九霄镇魔","五雷号令","神谕裁罪","妙音止戈","煞魔血叉","凶神戮世","剖心夺爱","合欢极乐","勾魂索命","酆都帝律","恶鬼喋血","花妖魅匕","天骄伟冠","真武神镯","丑将破阵","巨灵擎天","酒祖酿厄","佛门宝杵","叱咤玉革","叱咤玉锤"],"element":[1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],"tier":[5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],"quality":[5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],"weaponForm":[6,6,2,2,7,7,6,2,2,2,4,4,3,3,2,3,2,2,5,5,8,8,2,5,4,4,7,7,3,3,4,7,8,8,5,5,9,9,8,5,6,6,3,3,9,9,6,3,6,6,7,7,9,9,6,7,5,5,8,8,4,4,5,8],"shapeId":[20101,20102,20103,20104,20105,20106,20107,20108,20201,20202,20205,20204,20203,20206,20207,20208,20301,20302,20303,20304,20305,20306,20307,20308,20401,20402,20403,20404,20405,20406,20409,20410,20501,20502,20503,20504,20505,20506,20507,20508,20601,20602,20603,20604,20605,20606,20607,20608,20701,20702,20703,20704,20705,20706,20707,20708,20801,20802,20803,20804,20805,20806,20807,20808],"base":[[{"attr":2001,"value":93},{"attr":2002,"value":15},{"attr":2003,"value":5200}],[{"attr":2001,"value":135},{"attr":2002,"value":22},{"attr":2003,"value":5400}],[{"attr":2001,"value":82},{"attr":2002,"value":13},{"attr":2003,"value":5850}],[{"attr":2001,"value":116},{"attr":2002,"value":19},{"attr":2003,"value":6500}],[{"attr":2001,"value":109},{"attr":2003,"value":5150}],[{"attr":2001,"value":147},{"attr":2003,"value":5900}],[{"attr":2001,"value":79},{"attr":2002,"value":13},{"attr":2003,"value":3350}],[{"attr":2001,"value":70},{"attr":2002,"value":11},{"attr":2003,"value":3900}],[{"attr":2001,"value":93},{"attr":2002,"value":18},{"attr":2003,"value":5050}],[{"attr":2001,"value":135},{"attr":2002,"value":27},{"attr":2003,"value":5150}],[{"attr":2001,"value":62},{"attr":2002,"value":12},{"attr":2003,"value":6900}],[{"attr":2001,"value":109},{"attr":2002,"value":21},{"attr":2003,"value":6750}],[{"attr":2001,"value":81},{"attr":2002,"value":16},{"attr":2003,"value":5750}],[{"attr":2001,"value":89},{"attr":2002,"value":17},{"attr":2003,"value":7950}],[{"attr":2001,"value":79},{"attr":2002,"value":15},{"attr":2003,"value":3250}],[{"attr":2001,"value":68},{"attr":2002,"value":13},{"attr":2003,"value":3900}],[{"attr":2001,"value":82},{"attr":2002,"value":20},{"attr":2003,"value":5500}],[{"attr":2001,"value":116},{"attr":2002,"value":29},{"attr":2003,"value":6000}],[{"attr":2001,"value":73},{"attr":2002,"value":24},{"attr":2003,"value":5750}],[{"attr":2001,"value":93},{"attr":2002,"value":31},{"attr":2003,"value":7050}],[{"attr":2001,"value":73},{"attr":2002,"value":29},{"attr":2003,"value":5500}],[{"attr":2001,"value":100},{"attr":2002,"value":40},{"attr":2003,"value":6250}],[{"attr":2001,"value":70},{"attr":2002,"value":17},{"attr":2003,"value":3600}],[{"attr":2001,"value":62},{"attr":2002,"value":20},{"attr":2003,"value":3850}],[{"attr":2001,"value":93},{"attr":2002,"value":13},{"attr":2003,"value":5300}],[{"attr":2001,"value":135},{"attr":2002,"value":19},{"attr":2003,"value":5550}],[{"attr":2001,"value":109},{"attr":2002,"value":15},{"attr":2003,"value":4400}],[{"attr":2001,"value":143},{"attr":2002,"value":20},{"attr":2003,"value":5100}],[{"attr":2001,"value":109},{"attr":2002,"value":13},{"attr":2003,"value":4500}],[{"attr":2001,"value":147},{"attr":2002,"value":18},{"attr":2003,"value":5000}],[{"attr":2001,"value":112},{"attr":2002,"value":16},{"attr":2003,"value":1550}],[{"attr":2001,"value":93},{"attr":2002,"value":13},{"attr":2003,"value":2650}],[{"attr":2001,"value":35},{"attr":2002,"value":35},{"attr":2003,"value":7100}],[{"attr":2001,"value":54},{"attr":2002,"value":54},{"attr":2003,"value":7850}],[{"attr":2001,"value":28},{"attr":2002,"value":7},{"attr":2003,"value":8850}],[{"attr":2001,"value":46},{"attr":2002,"value":11},{"attr":2003,"value":10400}],[{"attr":2001,"value":27},{"attr":2002,"value":13},{"attr":2003,"value":8600}],[{"attr":2001,"value":46},{"attr":2002,"value":23},{"attr":2003,"value":9800}],[{"attr":2001,"value":18},{"attr":2002,"value":18},{"attr":2003,"value":6150}],[{"attr":2001,"value":24},{"attr":2002,"value":6},{"attr":2003,"value":6450}],[{"attr":2001,"value":100},{"attr":2002,"value":16},{"attr":2003,"value":4800}],[{"attr":2001,"value":136},{"attr":2002,"value":22},{"attr":2003,"value":5350}],[{"attr":2001,"value":89},{"attr":2002,"value":14},{"attr":2003,"value":5450}],[{"attr":2001,"value":120},{"attr":2002,"value":20},{"attr":2003,"value":6250}],[{"attr":2001,"value":81},{"attr":2002,"value":13},{"attr":2003,"value":5900}],[{"attr":2001,"value":108},{"attr":2002,"value":18},{"attr":2003,"value":6950}],[{"attr":2001,"value":85},{"attr":2002,"value":14},{"attr":2003,"value":3000}],[{"attr":2001,"value":76},{"attr":2002,"value":12},{"attr":2003,"value":3550}],[{"attr":2001,"value":108},{"attr":2002,"value":10},{"attr":2003,"value":4700}],[{"attr":2001,"value":143},{"attr":2002,"value":14},{"attr":2003,"value":5400}],[{"attr":2001,"value":116},{"attr":2002,"value":11},{"attr":2003,"value":4250}],[{"attr":2001,"value":154},{"attr":2002,"value":15},{"attr":2003,"value":4800}],[{"attr":2001,"value":100},{"attr":2002,"value":10},{"attr":2003,"value":5100}],[{"attr":2001,"value":136},{"attr":2002,"value":13},{"attr":2003,"value":5800}],[{"attr":2001,"value":91},{"attr":2002,"value":9},{"attr":2003,"value":2950}],[{"attr":2001,"value":99},{"attr":2002,"value":9},{"attr":2003,"value":2550}],[{"attr":2001,"value":81},{"attr":2002,"value":20},{"attr":2003,"value":5550}],[{"attr":2001,"value":108},{"attr":2002,"value":27},{"attr":2003,"value":6500}],[{"attr":2001,"value":62},{"attr":2002,"value":31},{"attr":2003,"value":5950}],[{"attr":2001,"value":82},{"attr":2002,"value":41},{"attr":2003,"value":7100}],[{"attr":2001,"value":82},{"attr":2002,"value":20},{"attr":2003,"value":5500}],[{"attr":2001,"value":116},{"attr":2002,"value":29},{"attr":2003,"value":6000}],[{"attr":2001,"value":68},{"attr":2002,"value":17},{"attr":2003,"value":3700}],[{"attr":2001,"value":53},{"attr":2002,"value":26},{"attr":2003,"value":4000}]],"skillIds":[[],[1045],[],[1065],[],[1085],[1035],[1135],[],[2045],[],[2085],[],[2065],[2035],[2135],[],[3045],[],[3065],[],[3085],[3035],[3135],[],[4065],[],[4045],[],[4085],[4035],[4135],[],[5045],[],[5065],[],[5085],[5035],[5135],[],[6025],[],[6065],[],[6085],[6035],[6135],[],[7045],[],[7065],[],[7085],[7035],[7135],[],[8025],[],[8045],[],[8065],[8075],[8085]],"reson":[56,64,56,64,56,64,32,32,56,64,56,64,56,64,32,32,56,64,56,64,56,64,32,32,56,64,56,64,56,64,32,32,56,64,56,64,56,64,32,32,56,64,56,64,56,64,32,32,56,64,56,64,56,64,32,32,56,64,56,64,56,64,32,32],"power":[42000,56000,42000,56000,42000,56000,24000,24000,42000,56000,42000,56000,42000,56000,24000,24000,42000,56000,42000,56000,42000,56000,24000,24000,42000,56000,42000,56000,42000,56000,24000,24000,42000,56000,42000,56000,42000,56000,24000,24000,42000,56000,42000,56000,28000,56000,24000,24000,42000,56000,42000,56000,42000,56000,24000,24000,42000,56000,42000,56000,42000,56000,24000,24000],"groupId":[20103,20104,20105,20106,20107,20108,20109,20110,20203,20204,20207,20206,20205,20208,20209,20210,20303,20304,20305,20306,20307,20308,20309,20310,20403,20404,20405,20406,20407,20408,20409,20410,20503,20504,20505,20506,20507,20508,20509,20510,20603,20604,20605,20606,20607,20608,20609,20610,20703,20704,20705,20706,20707,20708,20709,20710,20803,20804,20805,20806,20807,20808,20809,20810],"feature":["伤害","伤害","伤害，减益","伤害，减益","伤害，增益","伤害，增益","伤害","伤害，减益","治疗，增益","治疗，增益","伤害，治疗，减益","伤害，减益","伤害，减益","伤害，减益","伤害，增益","伤害，减益","伤害，减益","伤害，减益","护盾，增益","护盾，增益","伤害，减益","伤害，减益","伤害，减益","护盾，增益","伤害，增益","伤害","伤害，增益","伤害，增益","伤害，增益","伤害，增益","伤害，增益","伤害，减益","伤害，增益","伤害，增益","伤害，增益","伤害，增益","伤害，增益","伤害，增益","伤害，减益","治疗，增益","伤害","伤害","伤害，减益，增益","伤害，减益，增益","伤害，增益","伤害，增益","伤害，增益","伤害，减益","伤害","伤害，增益","伤害，治疗","伤害，增益","伤害，增益","伤害，增益","伤害","伤害","护盾，增益","伤害，护盾","伤害，增益","伤害，增益","伤害，减益，治疗","伤害，减益","护盾","伤害，增益"],"desc":["每回合释放4道【金矛】，【金矛】有60%概率升级成【强化暴击矛】","每回合释放5道【金矛】，金矛有40%概率升级成【终极暴击矛】，\\n相邻每件金系法宝使本法宝的暴击伤害+15%","每回合忽视闪避+5%（可叠加，持续1回合），释放2道【强化穿甲剑】；每道给目标附加1层【禁疗】；每次释放追加1把剑，最多一次性释放3道【强化穿甲剑】","每回合释放，给自己提升10%的忽视闪避（持续1回合），释放2道【强化穿甲剑】；每道给目标附加1层【禁疗】；每次释放追加1把剑，最多一次性释放4道【强化穿甲剑】\\n相邻每件金系法宝使本法宝的伤害+10%","每回合给自身附加3层【强攻】，释放4道【强金飞刀】","每回合给自身附加3层【强攻】，释放5道【究极强金飞刀】，本次伤害额外汲取率+20%；\\n相邻每件金系法宝使本法宝提供的攻击力属性提升40%","每回合释放1道【强化暴击矛】；70%概率额外释放1道\\n相邻每件金系法宝使本法宝提供的攻击力属性提升20%","每回合释放2道【强化破甲剑】;每道给目标附加1层【禁疗】\\n相邻每件金系法宝使本法宝提供的攻击力属性提升20%","每回合提升自身10%攻击力（持续2回合，最多5层），恢复2%最大生命值的血量，对目标造成攻击力30%的木系伤害，生命值低于30%时额外恢复2%最大生命值的血量","每回合提升自身10%攻击力（持续2回合，最多5层），对目标造成60%攻击力的木系伤害，给自身附加1层【悬壶】；\\n相邻每件木系法宝使本法宝治疗效果提升10%","每回合恢复1%生命值上限的血量，释放2条【藤曼】，每条附加2层【孢子】","每回合释放2条【强化藤曼】，每条附加3层【孢子】和1层【寄生虫】；\\n相邻每件木系法宝使本法宝提供的生命值提升50%","每回合造成50%攻击力的木系伤害并附加10层【中毒】和4层【剧毒】","每回合对目标造成120%攻击力的木系伤害，附加6层【中毒】，2层【剧毒】和1层【烈毒】；\\n相邻每件木系法宝使本法宝提供的攻击力属性提升40%","每回合提升自身10%攻击力（持续1回合），恢复30%攻击力的血量，并造成攻击力30%的木系伤害\\n相邻每件木系法宝使本法宝提供的生命值提升60%","每回合造成50%攻击力的伤害并附加3层【中毒】和1层【剧毒】\\n相邻每件木系法宝使本法宝提供的攻击力提升20%","每回合释放（2~5）道【极寒冰剑】，每道附加1层【寒冷】并有50%概率附加1层【虚弱】","每回合释放，召唤满月飞向目标。附加4层【寒冷】和1层【虚弱】并获得增伤+5%（最高10层）；随后爆炸造成145%攻击力的水系伤害，当自身攻击力高于目标时，造成双倍伤害。\\n相邻每件水系法宝使本法宝提供的攻击力属性提升40%","每回合获得攻击力+10%（持续1回合，可叠加2层）和1层【超级冰盾】","每回合获得1层【超级冰盾】；当血量高于50%时，获得攻击力+10%（持续2回合，可叠加4层）；低于50%时，则恢复150%攻击力的血量\\n相邻每件水系法宝使本法宝护盾值+10%","每回合释放两把【盘龙冰锤】，每把附加3层【寒意】。【寒意】首次达到20/40/60层时附加【冻伤】。","每回合释放【超级盘龙冰锤】，附加5层【寒意】。\\n当这件法宝存在时，【冻伤】升级为【强化冻伤】\\n相邻每件水系法宝使本法宝防御+100%","每回合释放2道【冰剑】，每道附加1层【寒冷】并有50%概率额外附加1层【虚弱】\\n相邻每件水系法宝使本法宝攻击力+20%","每回合获得攻击力+5%（持续1回合，可叠加4层）和1层【冰盾】\\n相邻每件水系法宝使本法宝生命值+80%","每回合获得连击伤害+50%（持续1回合，可叠加）。释放2道【超大火球】，每道给自身附加5层【火热】","每2回合释放，造成50%攻击力的火系伤害。为敌方附加【魅惑印记】；\\n同回合内，有另1件同名法宝释放时，额外造成500%攻击力的火系伤害\\n相邻每件火系法宝使本法宝提供的攻击力属性提升40%\\n","每回合释放3-5道【究极火焰波】","每回合释放3-6道【灼心烈焰】\\n相邻每件火系法宝使本法宝伤害+10%","每回合召唤3-5个【陨石】攻击，并获得1层【炎祭】","每回合召唤3-5个【陨石】攻击，获得1层【炎祭】和【炎怒】\\n相邻每件火系法宝提供1%汲取率","每回合释放2道火焰，每道造成攻击力35%的火系伤害，并给自己附加3层【火热】\\n相邻每件火系法宝使本法宝攻击力+20%","每回合释放2道【超级火焰波】\\n相邻每件火系法宝使本法宝攻击力+20%","每回合对目标释放3次【巨锤】，并附带3次【震荡】;有30%的概率使【巨锤】转化为【超级巨锤】,【震荡】转化为【超级震荡】","每回合释放1次【终极巨锤】,每次释放附加【终极震荡】；同时每回合忽视反击和防御力+10%，最多提升50%；\\n相邻每件土系法宝使本法宝的伤害+10%","每回合给自身附加2层【庇佑】，对目标造成90%攻击力的土系伤害，同时为自身添加90%攻击力的护盾，并恢复本次伤害50%的血量","每回合给自身附加2层【庇佑】和80%攻击力的护盾，同时恢复自身80%攻击力的血量，并对目标造成1次50%攻击力和1次50%防御力的土系伤害；\\n相邻每件土系法宝使本法宝的治疗效果+10%","每回合对目标造成2次攻击力30%的土系伤害，之后每回合提升30%,最高提升至150%;每次伤害触发1次【倾轧】；\\n此法宝不会被目标反击","每回合给目标附加1层【护盾弱化】；同时对目标造成2次30%攻击力的土系伤害，每回合提升30%攻击力的土系伤害,最高提升至150%;每次伤害会触发1次【倾轧】；\\n相邻每件土系法宝使本法宝的伤害+10%","每回合对目标释放1次【超级巨锤】，并附带1次【超级震荡】\\n相邻每件土系法宝使本法宝的防御力+100%","每回合添加30%攻击力的护盾，并附加2层【庇佑】，同时恢复50%攻击力的血量\\n相邻每件土系法宝使本法宝的防御力+100%","每回合释放1道【强化阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道","每回合释放1道【终极阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道；\\n相邻每件雷系法宝使本法宝的伤害加成+10%","每回合释放1道【强化阴雷】，并汲取本次伤害50%的血量,每过1回合使下次释放的道数+1,最多释放3道","每回合获得【雷泽】并释放1道【终极阴雷】每过1回合使下次释放的道数+1,最多释放3道；\\n相邻每件雷系法宝使本法宝的伤害+10%","每回合给自身添加140%攻击力的护盾，并附加1层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+1,最多附加3层;同时有70%概率附加2层【怒雷】，并附加2层【雷暴】","每回合添加220%攻击力的护盾，并附加2层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+2,最多附加6层;同时附加2层【怒雷】，并附加4层【雷暴】\\n相邻每件雷系法宝使本法宝的生命值+100%","每回合释放1道【阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道;同时增加5点怒气值\\n相邻每件雷系法宝使本法宝的攻击力+20%","每回合释放1道【阴雷】，并汲取本次伤害20%的血量,每过1回合使下次释放的道数+1,最多释放3道\\n相邻每件雷系法宝使本法宝的攻击力+20%","每回合获得1层【杀意】\\n随后释放2道【强化血灵枪】，每道附加1层【血祭】","每回合获得2层【杀意】和2层【血祭】；\\n随后释放1道【戮世神枪】\\n相邻每件邪系法宝使本法宝攻击力+40%","每回合消耗3%当前生命值，释放3-5道【怨锁环刃】。","每回合消耗3%当前生命值，释放3-6道【蚀骨邪刃】。\\n相邻每件邪系法宝使本法宝攻击力+40%","每回合释放2次【驭魂咒】，每道有75%概率附加【驭鬼】，最多可附加2层；同时有50%概率受到【反噬】","每回合获得1层【祭炼】；释放两道【强化驭鬼术】，每道附加2层【驭鬼】\\n相邻每件邪系法宝使本法宝伤害+10%","每回合释放2道【短矛】，每道附加1层【血祭】\\n相邻每件邪系法宝使本法宝攻击力+20%","每回合消耗3%当前生命值，释放2道【强化匕首】，并有100%概率额外释放1道。\\n相邻每件邪系法宝使本法宝攻击力+20%","每2回合添加250%攻击力的护盾，并附加1层【反震】,同时附加2层【炼体】","每2回合释放，首次释放【开山拳】，并附加2层【炼体】，第2次释放【翻海拳】，第3次及后续释放【破界拳】\\n相邻每件体修法宝使本法宝提供的生命值提升60%","每2回合释放1次【百炼锤】(该伤害有60%汲取率)，给自身附加4层【金身】","第3回合开始，每回合释放1次【暴风锤】，给自身附加5层【金身】和1层【法天象地】\\n相邻每件体系法宝使本法宝的防御力+100%","每回合释放1次【无相波】，随机给目标附加2层【灼烧】或【中毒】或【汲取衰弱】，并在之后给自身附加5层【返元】","每回合释放1次【无相渡敌波】，并随机给目标附加5层【寒冷】或【禁疗】\\n每次释放时追加1道【消业击】，最多追加5道。\\n相邻每件体系法宝使本法宝的伤害+10%","每回合添加100%攻击力的护盾,并附加1层【炼体】\\n相邻每件体系法宝使本法宝的生命值+60%","每回合释放1次【百炼短锤】，给自身附加2层【金身】\\n相邻每件体系法宝使本法宝的防御+100%"],"tipIds":[[61,28],[61,42],[32,29],[32,29],[44,45],[44,47],[28],[32,29],[],[53],[76,48],[77,48,49],[4,5],[4,5,50],[],[4,5],[137,6,8],[6,8],[35],[35],[139,37,90],[142,37,90,91],[136,6,8],[11],[15,9],[101],[225],[324],[129,97],[129,97,149],[9],[13],[17,230,18,231],[59,232],[16],[16],[40],[60,40],[18,231],[16],[34],[62],[23],[64,63],[43,52,51,228],[43,52,51,228],[33],[22],[151,143,114],[151,114,144],[111],[117],[133,112,113],[118,145,112],[131,114],[306],[104,68],[206,68,207,208],[202,69],[210,69,107],[205,10,4,105,106],[217,6,29,70],[68],[201,69]],"elder":[{"id":23101,"name":"魁拔","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24101,"name":"杨戬","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23102,"name":"夜游仙","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24102,"name":"酒剑仙","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23103,"name":"邓婵玉","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24103,"name":"白虎","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":22101,"name":"大鹏","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":22102,"name":"亢金龙","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":23201,"name":"刑天","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24201,"name":"句芒","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23203,"name":"瓶灵","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24203,"name":"蛊神","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23202,"name":"七色鹿","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24202,"name":"灵山巫祖","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":22201,"name":"木吒","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":22202,"name":"韩湘子","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":23301,"name":"洛神","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24301,"name":"嫦娥","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23302,"name":"玄女","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24302,"name":"姜子牙","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23303,"name":"龙女","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24303,"name":"玄冥","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":22301,"name":"谛听","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":22302,"name":"冰夷","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":23401,"name":"燧人氏","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24401,"name":"妲己","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23402,"name":"日游仙","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24402,"name":"朱雀","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23403,"name":"焰中仙","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24403,"name":"祝融","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":22401,"name":"赤烟驹","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":22402,"name":"天照","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":23501,"name":"柳土獐","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24501,"name":"土地","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23503,"name":"土行孙","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24502,"name":"女娲","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23502,"name":"夸父","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24503,"name":"泰山府君","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":22501,"name":"山鬼","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":22502,"name":"石敢当","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":23601,"name":"雷兽","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24601,"name":"申公豹","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23602,"name":"碧霄","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24602,"name":"电母","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23603,"name":"李天王","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24603,"name":"雷声天尊","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":22601,"name":"辛环","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":22602,"name":"妙音天","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":23701,"name":"夜叉","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24701,"name":"罗喉","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23702,"name":"画皮","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24702,"name":"羲和与望舒","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23703,"name":"白无常","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24703,"name":"北阴","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":22701,"name":"罗刹","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":22702,"name":"桃妖","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":23801,"name":"姬发","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24801,"name":"玄武","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23803,"name":"无艳","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24803,"name":"巨灵","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23802,"name":"杜康","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24802,"name":"金刚手","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":22801,"name":"哈将","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]},{"id":22802,"name":"哼将","quality":2,"starBonus":[[2,4000],[4,6000],[5,10000]]}]},{"id":[200001],"name":["默认格子"],"element":[6],"tier":[5],"quality":[1],"weaponForm":[5],"shapeId":[10101],"base":[[{"attr":2001,"value":108},{"attr":2002,"value":18},{"attr":2003,"value":6640}]],"skillIds":[[6085]],"reson":[64],"power":[56000],"groupId":[1001],"feature":["伤害，增益"],"desc":["每回合添加220%攻击力的护盾，并附加2层【雷神意志】（附加50层后进入【雷神化】）,每过1回合使下次附加的层数+2,最多附加6层;同时附加2层【怒雷】，并附加4层【雷暴】\\n相邻每件雷系法宝使本法宝的生命值+100%"],"tipIds":[[43,52,51,228]]},{"id":[250103,250104,250203,250204,250303,250304,250305,250306,250403,250404,250503,250504,250603,250604,250803,250804],"name":["北斗天罡枪","如意金箍棒","青枝栖日","太昊司春","晴水华盖","弱水涓扇","月杵沉锋","上宝沁金","食为天鼎","乾坤浑天","九州定海","庚辰龙脉","免罪阳雷","纠罚神雷","鸣玉无极","无相无我"],"element":[1,1,2,2,3,3,3,3,4,4,5,5,6,6,8,8],"tier":[5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],"quality":[5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],"weaponForm":[6,6,2,2,5,5,2,2,4,4,8,8,6,6,5,5],"shapeId":[20109,20110,20209,20210,20311,20312,20309,20310,20407,20408,20509,20510,20601,20602,20809,20810],"base":[[{"attr":2001,"value":98},{"attr":2002,"value":14},{"attr":2003,"value":5000}],[{"attr":2001,"value":140},{"attr":2002,"value":20},{"attr":2003,"value":5250}],[{"attr":2001,"value":103},{"attr":2002,"value":14},{"attr":2003,"value":4750}],[{"attr":2001,"value":148},{"attr":2002,"value":21},{"attr":2003,"value":4800}],[{"attr":2001,"value":77},{"attr":2002,"value":11},{"attr":2003,"value":6200}],[{"attr":2001,"value":122},{"attr":2002,"value":17},{"attr":2003,"value":6300}],[{"attr":2001,"value":90},{"attr":2002,"value":18},{"attr":2003,"value":5200}],[{"attr":2001,"value":128},{"attr":2002,"value":25},{"attr":2003,"value":5600}],[{"attr":2001,"value":93},{"attr":2002,"value":13},{"attr":2003,"value":5300}],[{"attr":2001,"value":135},{"attr":2002,"value":19},{"attr":2003,"value":5550}],[{"attr":2001,"value":42},{"attr":2002,"value":42},{"attr":2003,"value":6400}],[{"attr":2001,"value":64},{"attr":2002,"value":64},{"attr":2003,"value":6850}],[{"attr":2001,"value":105},{"attr":2002,"value":15},{"attr":2003,"value":4600}],[{"attr":2001,"value":143},{"attr":2002,"value":20},{"attr":2003,"value":5100}],[{"attr":2001,"value":89},{"attr":2002,"value":14},{"attr":2003,"value":5450}],[{"attr":2001,"value":118},{"attr":2002,"value":19},{"attr":2003,"value":6400}]],"skillIds":[[],[1046],[],[2046],[],[3065],[],[3046],[],[4115],[],[5115],[],[6045],[],[8105]],"reson":[56,64,56,64,56,64,56,64,56,64,56,64,56,64,56,64],"power":[42000,56000,42000,56000,42000,56000,42000,56000,42000,56000,42000,56000,42000,56000,42000,56000],"groupId":[30103,30104,30203,30204,30305,30306,30303,30304,30403,30404,30503,30504,30603,30604,30803,30804],"feature":["伤害","伤害","伤害，治疗，增益","伤害，治疗，增益","护盾，增益","护盾，增益","伤害，减益","伤害，减益","伤害，增益","伤害，增益","伤害","伤害","伤害","伤害","治疗，护盾，增益","治疗，护盾，增益"],"desc":["每回合末释放【天罡枪】。本回合内每暴击1次，本法宝提升10%攻击力的金系伤害，最高170%攻击力的金系伤害。","每回合末释放【如意金箍棒】。本回合内每暴击1次，本法宝提升10%攻击力的金系伤害，最高200%攻击力的金系伤害。\\n相邻每件金系法宝使本法宝的暴击伤害+15%","每回合提升自身10%攻击力（持续2回合，最多5层），对目标造成攻击力60%的木系伤害，生命值低于50%时额外恢复150%攻击力的血量","战斗开始获得【神木守护】，解封后每回合给自身附加1层【生息】；同时对目标释放【青帝生息剑】\\n相邻每件木系法宝使本法宝提供的攻击力提升40%","每回合释放，获得攻击力+2%（最高10%）和1层【超级冰盾】，并恢复自身100%攻击力的血量","每回合获得攻击力+2%（最高10%）、1层【超级冰盾】和2层【弱水】\\n相邻每件水系法宝使本法宝护盾值+10%","每回合释放一次【捣药沉锋】，释放后70%概率附加1层【浣月】","战斗开始后2回合解封，解封后每回合释放一次【上宝沁金剑】\\n每有一件相邻水系装备给本装备提供50%攻击力加成","每回合获得5层【火热】和【灵炎】（持续1回合）。\\n同回合内，有另1件同名法宝释放时，普攻额外恢复60%攻击力的血量（最多3次，持续1回合）","每回合释放，获得3层【火热】，并将本回合的火系普攻升级为【炎·枪袭】\\n同回合内，有另1件同名法宝释放时，获得普攻增伤+100%（不可叠加）\\n相邻每件火系法宝使本法宝攻击力+50%","每回合对目标释放【开山锤】和【定海锤】,同时有50%的概率额外附加1次【定海锤】并附加给自身1层【九州势】\\n【九州势】首次满层后,每造成5次土系伤害,对目标发射1枚【大地息壤】","每回合对目标释放【亢龙锤】和【磐龙锤】,并对自身附加5层【九州势】\\n【九州势】首次满层后,每造成5次土系伤害,对目标发射1枚【大地息壤】\\n相邻每件土系法宝使本法宝的防御力+100%","每回合释放1道【御·阳雷枪】,每过1回合使下次释放的道数+1,最多释放3道","每回合释放2道【气·阳雷枪】，每过1回合使下次释放的道数+2,最多释放6道；\\n相邻每件雷系法宝使本法宝的攻击力+50%","每回合添加40%攻击力的护盾,恢复40%攻击力的血量,并附加4层【炼体】,同时每有10层【炼体】添加0.5%最大生命值的护盾","每回合恢复50%攻击力的血量,并添加3%最大生命值的护盾,同时获得5层【无相】和2层【炼体】;当【无相】首次满层时,展开领域【无相无极】\\n相邻每件体修法宝使本法宝提供的生命值提升60%"],"tipIds":[[305],[304],[],[325,86,87],[35],[35,73],[80,81],[82],[9,100],[9,102],[311,312,310,315],[313,314,310,315],[71],[72],[68],[332,68,333]],"elder":[{"id":23104,"name":"斗姆元君","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24104,"name":"孙悟空","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23204,"name":"若木","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24204,"name":"青帝","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23304,"name":"鲲","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24304,"name":"共工","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23305,"name":"玉兔","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24305,"name":"天蓬","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23404,"name":"灶神","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24404,"name":"哪吒","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23504,"name":"大禹","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24504,"name":"后土","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23604,"name":"王灵官","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24604,"name":"玉枢雷","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":23804,"name":"武罗","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24804,"name":"执夷山主","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]}]},{"id":[250703,250704],"name":["八风箕伯","九黎兵主"],"skillIds":[[],[7046]],"tipIds":[[114,335],[336,114,337]],"desc":["每回合获得2层【血祭】，并用【血骨钩镰】锁定敌方。","被动：战斗中主动消耗血量达到10次时，获得1层【兵主战魂】\\n每回合获得2层【血祭】，随后释放1道【魔狼血戟】\\n相邻每件邪系法宝使本法宝攻击力+40%"],"element":[7,7],"tier":[5,5],"quality":[5,5],"weaponForm":[6,6],"shapeId":[20709,20710],"base":[[{"attr":2001,"value":113},{"attr":2002,"value":11},{"attr":2003,"value":4400}],[{"attr":2001,"value":150},{"attr":2002,"value":15},{"attr":2003,"value":5000}]],"reson":[56,64],"power":[42000,56000],"groupId":[30703,30704],"feature":["伤害","伤害"],"elder":[{"id":23704,"name":"飞廉","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24704,"name":"蚩尤","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]}]},{"id":[250405,250406],"name":["无间辟邪","永劫焚罪"],"element":[4,4],"tier":[5,5],"quality":[5,5],"weaponForm":[7,7],"shapeId":[20411,20412],"base":[[{"attr":2001,"value":120},{"attr":2002,"value":15},{"attr":2003,"value":3850}],[{"attr":2001,"value":157},{"attr":2002,"value":19},{"attr":2003,"value":4450}]],"skillIds":[[],[4046]],"reson":[56,64],"power":[42000,56000],"groupId":[30405,30406],"feature":["伤害，增益","伤害，增益"],"elder":[{"id":23405,"name":"火麒麟","quality":3,"starBonus":[[2,6000],[4,10000],[5,15000]]},{"id":24405,"name":"荧惑","quality":4,"starBonus":[[2,6000],[4,10000],[5,15000]]}],"desc":["每回合释放，70%概率立即结算所有【灼烧】效果，并释放3道【劫麟刀】","每回合释放，立即结算所有【灼烧】效果，并释放3道【焚罪陌刀】\\n相邻每件火系法宝使本法宝攻击力+50%"],"tipIds":[[10,319],[10,320]]}],"tips":[{"id":1,"name":"【穿甲】","desc":"每层提升自身2%穿甲百分比,最高叠加20层"},{"id":2,"name":"【飞刀】","desc":"造成自身30%攻击力的金系伤害"},{"id":4,"name":"【中毒】","desc":"每当目标回合开始时，每层中毒对其造成自身5%攻击力的木属性伤害，且每层降低目标1%的防御力,最高叠加100层"},{"id":5,"name":"【剧毒】","desc":"每当目标回合开始时，每层剧毒对其造成自身25%攻击力的木属性伤害，最高叠加20层"},{"id":6,"name":"【寒冷】","desc":"每层降低目标1.5%攻击力，最高降低60%"},{"id":8,"name":"【虚弱】","desc":"每层降低目标2%法宝增伤，最高降低60%"},{"id":9,"name":"【火热】","desc":"每层提升自身0.4%连击率，1点速度，最高叠加50层"},{"id":10,"name":"【灼烧】","desc":"目标回合开始时结算一次，每层灼烧对其造成自身15%攻击力的火属性伤害，最高叠加30层"},{"id":11,"name":"【冰盾】","desc":"增加自身60%攻击力的护盾值，反击强化提升10%，最高提升30%。（可与超级冰盾叠加）"},{"id":12,"name":"【火焰波】","desc":"造成自身30%攻击力的火系伤害，50%概率附加2层【灼烧】。【灼烧】：目标回合开始时结算一次，每层灼烧对其造成自身15%攻击力的火属性伤害，最高叠加30层"},{"id":13,"name":"【超级火焰波】","desc":"造成自身30%攻击力的火系伤害，75%概率附加2层【灼烧】。【灼烧】：目标回合开始时结算一次，每层灼烧对其造成自身15%攻击力的火属性伤害，最高叠加30层"},{"id":14,"name":"【火球】","desc":"造成自身35%攻击力的火系伤害"},{"id":15,"name":"【超大火球】","desc":"造成自身50%攻击力的火系伤害"},{"id":16,"name":"【庇佑】","desc":"每层提升自身2%攻击力和2%防御力，最高叠加40层"},{"id":17,"name":"【巨锤】","desc":"造成自身5%攻击力的土系伤害，之后每回合提升5%,最高提升至25%;额外击晕率+5%"},{"id":18,"name":"【超级巨锤】","desc":"造成自身10%攻击力的土系伤害，之后每回合提升10%,最高提升至50%;额外击晕率+10%"},{"id":19,"name":"【斧锤】","desc":"造成自身40%攻击力+40%防御力的土系伤害"},{"id":20,"name":"【聚雷】","desc":"每层使自身减伤+0.6%，最高提升24%"},{"id":21,"name":"【落雷】","desc":"造成自身35%攻击力的雷系伤害"},{"id":22,"name":"【阴雷】","desc":"造成自身35%攻击力的雷系伤害"},{"id":23,"name":"【强化阴雷】","desc":"造成自身55%攻击力的雷系伤害，25%概率缴械"},{"id":27,"name":"【暴击矛】","desc":"造成自身35%攻击力的金系伤害，额外暴击率+50%"},{"id":28,"name":"【强化暴击矛】","desc":"造成自身35%攻击力的金系伤害，额外暴击率+50%，额外暴击伤害+50%"},{"id":29,"name":"【禁疗】","desc":"每层降低目标强化治疗3%，最高降低60%"},{"id":31,"name":"【穿甲剑】","desc":"造成自身40%攻击力的金系伤害，附加1层【穿甲】。【穿甲】：每层提升自身2%穿甲百分比,最高叠加20层"},{"id":32,"name":"【强化穿甲剑】","desc":"造成自身50%攻击力的金系伤害，附加1层【穿甲】。【穿甲】：每层提升自身2%穿甲百分比,最高叠加20层"},{"id":33,"name":"【阳雷枪】","desc":"造成自身35%攻击力的雷系伤害，附加1层【聚雷】"},{"id":34,"name":"【强化阳雷枪】","desc":"造成自身80%攻击力的雷系伤害并增加5点怒气值，附加2层【聚雷】"},{"id":35,"name":"【超级冰盾】","desc":"增加自身100%攻击力的护盾值，反击强化提升15%，最高提升60%。（可与冰盾叠加）"},{"id":37,"name":"【寒意】","desc":"每层降低目标1点速度，最高60层。在20/40/60层时分别造成1/2/3级【冻伤】\\n【冻伤】：受到水系伤害时，额外受到基于敌方防御力的伤害"},{"id":40,"name":"【倾轧】","desc":"造成自身50%防御力的土系伤害，对护盾伤害提升50%"},{"id":42,"name":"【终极暴击矛】","desc":"造成自身35%攻击力的真实伤害，额外暴击率+30%，额外暴击伤害+50%"},{"id":43,"name":"【雷神意志】","desc":"每层提升自身1%防御力，最高叠加50层。满层后消耗所有层数进入【雷神化】"},{"id":44,"name":"【强攻】","desc":"每层使自身攻击力+5%，自身减伤-5%，持续1回合，最高叠加20层"},{"id":45,"name":"【强金飞刀】","desc":"造成自身30%攻击力的金系伤害，提升自身1%金系增伤，持续1回合，可叠加。汲取20%造成的伤害"},{"id":46,"name":"【锋锐飞刀】","desc":"造成自身40%攻击力的金系伤害"},{"id":47,"name":"【究极强金飞刀】","desc":"造成自身30%攻击力的金系伤害，提升自身2%金系增伤，持续1回合，可叠加。汲取20%造成的伤害"},{"id":48,"name":"【孢子】","desc":"每层偷取目标0.5%攻击力转化为自身攻击力，最高偷取50%"},{"id":49,"name":"【寄生虫】","desc":"每层偷取目标3%防御力转化为自身防御力，最高偷取30%"},{"id":50,"name":"【烈毒】","desc":"每当目标回合开始时，每层烈毒对其造成自身1%生命上限的木属性伤害，最高叠加10层"},{"id":51,"name":"【怒雷】","desc":"每层提升自身5%怒气技增伤，最高叠加10层"},{"id":52,"name":"【雷神化】","desc":"提升自身30%雷系伤害和60%怒气技增伤。此效果无法被驱散，持续3回合"},{"id":53,"name":"【悬壶】","desc":"每回合结束时，每层恢复自身2%已损失生命值的血量，最高叠加10层"},{"id":59,"name":"【终极巨锤】","desc":"造成自身20%攻击力的土系伤害，之后每回合提升20%,最高提升至100%;额外击晕率+15%"},{"id":60,"name":"【护盾弱化】","desc":"目标添加护盾的效果降低20%，最高叠加5层。一直持续"},{"id":61,"name":"【金矛】","desc":"造成自身30%攻击力的金系伤害，额外暴击率+50%，额外暴击伤害+50%"},{"id":62,"name":"【终极阳雷枪】","desc":"造成自身60%攻击力的雷系伤害，附加2层【聚雷】且增加自身10点怒气值；有20%概率触发【天罚】"},{"id":63,"name":"【终极阴雷】","desc":"造成自身40%攻击力的雷系伤害，25%概率缴械"},{"id":64,"name":"【雷泽】","desc":"提升自身20%汲取率，持续1回合，最高叠加2层"},{"id":68,"name":"【炼体】","desc":"每层提升自身1%攻击力和0.5%最大生命值，最高叠加60层"},{"id":69,"name":"【金身】","desc":"每层提升自身1%法宝增伤，最高叠加50层"},{"id":70,"name":"【消业击】","desc":"造成自身5%攻击力的伤害，目标每有1种负面效果使该伤害提升100%"},{"id":71,"name":"【御·阳雷枪】","desc":"造成70%攻击力的雷系伤害，附加1层【聚雷】且增加自身5点怒气并提升2%伤害减免，最高提升20%"},{"id":72,"name":"【气·阳雷枪】","desc":"造成50%攻击力的雷系伤害，附加2层【聚雷】且增加自身5点怒气;当敌方速度高于我方时额外增加3点怒气"},{"id":73,"name":"【弱水】","desc":"每层提升自身5%护盾加成，最高10层；使目标受到自身受到伤害量20%的伤害；弱水满层时增加100点怒气（允许溢出，只触发一次）"},{"id":76,"name":"【藤曼】","desc":"造成自身2%生命上限的木系伤害"},{"id":77,"name":"【强化藤曼】","desc":"造成自身2.5%生命上限的木系伤害"},{"id":80,"name":"【捣药沉锋】","desc":"造成自身100%攻击力的水系伤害，附加2层【寒冷】和1层【虚弱】"},{"id":81,"name":"【浣月】","desc":"每层降低目标15%的法宝减伤，最高降低45%"},{"id":82,"name":"【上宝沁金剑】","desc":"造成250%攻击力*释放次数的水系伤害，最高500%，附加3层虚弱并减少20点怒气值（可扣至负数）"},{"id":83,"name":"【止水】","desc":"清除目标身上1个正面效果"},{"id":85,"name":"【小金矛】","desc":"造成自身30%攻击力的金系伤害"},{"id":86,"name":"【生息】","desc":"每层提升自身40%攻击力和20%治疗效果，持续1回合。最高提升80%攻击力和40%治疗效果"},{"id":87,"name":"【青帝生息剑】","desc":"造成自身60%攻击力的木系伤害，额外附加30%攻击力的真实伤害（自身血量高于60%，真实伤害翻倍）"},{"id":90,"name":"【冻伤】","desc":"受到水系伤害时，额外受到基于敌方防御力的真实伤害【1级冻伤】：额外受到敌方10%防御力的真实伤害【2级冻伤】：额外受到敌方20%防御力的真实伤害【3级冻伤】：额外受到敌方30%防御力的真实伤害"},{"id":91,"name":"【强化冻伤】","desc":"【冻伤】效果触发时伤害翻倍"},{"id":97,"name":"【炎祭】","desc":"每层提高自身2%怒气技伤害，最高20层"},{"id":100,"name":"【灵炎】","desc":"每次普攻恢复自身已损失生命值15%的血量（最多触发3次）"},{"id":101,"name":"【魅惑印记】","desc":"唯一。每受到4次火系普攻，消耗该印记对目标造成自身500%攻击力的火系伤害，恢复自身100%攻击力的血量"},{"id":102,"name":"【炎·枪袭】","desc":"唯一。造成150%攻击力的火系伤害"},{"id":104,"name":"【反震】","desc":"每层使目标受到自身受到伤害10%的伤害，最高叠加5层,无法返还buff伤害和附加伤害"},{"id":105,"name":"【汲取衰弱】","desc":"每层使目标汲取率-2%，最高-60%"},{"id":106,"name":"【返元】","desc":"每对目标施加1次负面效果时，消耗1层返元，恢复自身最大生命值1%的血量，最高叠加10层"},{"id":107,"name":"【法天象地】","desc":"每层使攻击力和防御力+20%，最高叠加3层"},{"id":111,"name":"【怨锁环刃】","desc":"造成自身35%攻击力的邪系伤害，并恢复50%造成伤害的血量"},{"id":112,"name":"【驭鬼】","desc":"每层提升1%攻击力，持续1回合，最高30层。每3层召唤一个【小鬼】【小鬼】：回合结束时冲向敌方，造成自身30%攻击力（无视防御）+敌方1%已损生命值的伤害(该伤害最高不超过己方4%最大生命值)"},{"id":113,"name":"【反噬】","desc":"使用后将本法宝禁用2回合"},{"id":114,"name":"【血祭】","desc":"消耗3%当前生命值，怒气技增伤+2%，最高20层"},{"id":117,"name":"【蚀骨邪刃】","desc":"造成自身40%攻击力的邪系伤害，并恢复60%造成伤害的血量"},{"id":118,"name":"【祭炼】","desc":"提升【小鬼】和【鬼王】20%伤害，最多2层。持续1回合。【小鬼】：回合结束时冲向敌方，造成自身30%攻击力（无视防御）+敌方1%已损生命值的伤害(该伤害最高不超过己方4%最大生命值)【鬼王】：回合结束时冲向敌方，造成自身150%攻击力（无视防御）+敌方5%已损生命值的伤害(该伤害最高不超过己方20%最大生命值)"},{"id":128,"name":"【大火球】","desc":"造成自身40%攻击力的火系伤害"},{"id":129,"name":"【陨石】","desc":"造成自身45%攻击力的火系伤害"},{"id":130,"name":"【匕首】","desc":"造成自身30%攻击力的邪系伤害"},{"id":131,"name":"【短矛】","desc":"造成自身50%攻击力的邪系伤害"},{"id":132,"name":"【驭鬼术】","desc":"造成自身30%攻击力的邪系伤害"},{"id":133,"name":"【驭魂咒】","desc":"造成自身180%攻击力的邪系伤害"},{"id":134,"name":"【血灵枪】","desc":"造成自身60%攻击力的邪系伤害"},{"id":135,"name":"【邪枪】","desc":"造成自身35%攻击力的邪系伤害"},{"id":136,"name":"【冰剑】","desc":"造成自身40%攻击力的水系伤害"},{"id":137,"name":"【极寒冰剑】","desc":"造成自身50%攻击力的水系伤害"},{"id":138,"name":"【冰锤】","desc":"造成自身30%攻击力的水系伤害"},{"id":139,"name":"【盘龙冰锤】","desc":"造成自身70%攻击力+70%防御力的水系伤害"},{"id":140,"name":"【强化冰剑】","desc":"造成自身55%攻击力的水系伤害"},{"id":141,"name":"【强化冰锤】","desc":"造成自身35%攻击力的水系伤害"},{"id":142,"name":"【超级盘龙冰锤】","desc":"造成自身175%攻击力+175%防御力的水系伤害"},{"id":143,"name":"【强化血灵枪】","desc":"造成自身90%攻击力的邪系伤害"},{"id":144,"name":"【戮世神枪】","desc":"造成自身225%攻击力的邪系伤害"},{"id":145,"name":"【强化驭鬼术】","desc":"造成自身70%攻击力的邪系伤害"},{"id":149,"name":"【炎怒】","desc":"怒气技暴击率+10%、暴击伤害+20%，持续1回合，最高2层"},{"id":150,"name":"【超级冰锤】","desc":"造成自身40%攻击力的水系伤害"},{"id":151,"name":"【杀意】","desc":"每层提高自身10%穿甲百分比，持续1回合，最高6层"},{"id":201,"name":"【百炼短锤】","desc":"造成自身50%攻击力+200%防御力的体系伤害"},{"id":202,"name":"【百炼锤】","desc":"造成自身120%攻击力+480%防御力的体系伤害"},{"id":203,"name":"【无相念珠】","desc":"造成自身20%攻击力+1%生命上限的体系伤害"},{"id":204,"name":"【强化无相念珠】","desc":"造成自身30%攻击力+1.5%生命上限的体系伤害"},{"id":205,"name":"【无相波】","desc":"造成自身40%攻击力+1.5%生命上限的体系伤害"},{"id":206,"name":"【开山拳】","desc":"给自身添加400%攻击力的护盾"},{"id":207,"name":"【翻海拳】","desc":"造成自身200%攻击力的体系伤害,并附加自身10%最大生命值的体系伤害"},{"id":208,"name":"【破界拳】","desc":"造成自身400%攻击的体系伤害,并附加自身30%最大生命值和自身100%护盾值的体系伤害"},{"id":209,"name":"【百炼金锤】","desc":"造成自身60%攻击力+240%防御力的体系伤害"},{"id":210,"name":"【暴风锤】","desc":"造成自身120%攻击力+480%防御力的体系伤害"},{"id":215,"name":"【渡敌钵】","desc":"造成自身25%攻击力+1%生命上限的体系伤害"},{"id":216,"name":"【强化渡敌钵】","desc":"造成自身35%攻击力+1.5%生命上限的体系伤害"},{"id":217,"name":"【无相渡敌波】","desc":"造成自身45%攻击力+2%生命上限的体系伤害"},{"id":225,"name":"【究极火焰波】","desc":"造成自身35%攻击力的火系伤害，60%概率附加2层【灼烧】。【灼烧】：目标回合开始时结算一次，每层灼烧对其造成自身15%攻击力的火属性伤害，最高叠加30层"},{"id":226,"name":"【终极火焰波】","desc":"造成自身30%攻击力的火系伤害，附加2层【灼烧】。【灼烧】：目标回合开始时结算一次，每层灼烧对其造成自身15%攻击力的火属性伤害，最高叠加30层"},{"id":228,"name":"【雷暴】","desc":"每层提升自身怒气技暴击率5%,最高叠加8层,持续1回合"},{"id":230,"name":"【震荡】","desc":"造成自身5%防御力的伤害,之后每回合提升5%,最高提升至25%;该伤害无视防御且无法反击"},{"id":231,"name":"【超级震荡】","desc":"造成自身10%防御力的伤害,之后每回合提升10%,最高提升至50%;该伤害无视防御且无法反击"},{"id":232,"name":"【终极震荡】","desc":"造成自身20%防御力的伤害,之后每回合提升20%,最高提升至100%;该伤害无视防御且无法反击"},{"id":304,"name":"【如意金箍棒】","desc":"造成100%攻击力的金系伤害，额外暴击率+50%"},{"id":305,"name":"【天罡枪】","desc":"造成70%攻击力的金系伤害，额外暴击率+30%"},{"id":306,"name":"【强化匕首】","desc":"造成自身35%攻击力的邪系伤害"},{"id":310,"name":"【九州势】","desc":"每层提升自身1%减伤，最高30层"},{"id":311,"name":"【开山锤】","desc":"造成自身25%攻击力的土系伤害，之后每回合提升25%,最高提升至125%;本次伤害额外击晕率+10%"},{"id":312,"name":"【定海锤】","desc":"造成自身40%防御力的土系伤害,之后每回合提升40%,最高提升至200%;本次伤害额外击晕率+10%"},{"id":313,"name":"【亢龙锤】","desc":"造成自身30%攻击力的土系伤害，之后每回合提升30%,最高提升至150%;本次伤害额外击晕率+15%"},{"id":314,"name":"【磐龙锤】","desc":"造成自身50%防御力的土系伤害,之后每回合提升50%,最高提升至250%;本次伤害额外击晕率+15%"},{"id":315,"name":"【大地息壤】","desc":"造成自身50%防御力的土系伤害"},{"id":324,"name":"【灼心烈焰】","desc":"造成自身35%攻击力的火系伤害，50%概率附加3层【灼烧】。【灼烧】：目标回合开始时结算一次，每层灼烧对其造成自身15%攻击力的火属性伤害，最高叠加30层"},{"id":325,"name":"【神木守护】","desc":"战斗开始每件本装备提供5%闪避率，最高提供10%，持续1回合，战斗开始两回合后解封本装备"},{"id":332,"name":"【无相】","desc":"每层提升自身2%的护盾加成,最多30层"},{"id":333,"name":"【无相无极】","desc":"提升50%的攻击力和30%的最大生命值"},{"id":335,"name":"【血骨钩镰】","desc":"回合末尾造成90%攻击力的邪系伤害，回合内每次释放怒气技增加1段伤害，最多释放3段。"},{"id":336,"name":"【兵主战魂】","desc":"每层获得40%最大生命值的护盾和50%怒气技增伤，最多2层"},{"id":337,"name":"【魔狼血戟】","desc":"造成100%攻击力的邪系伤害"},{"id":319,"name":"【劫麟刀】","desc":"造成自身25%攻击力的火系伤害，每道附加3层【灼烧】"},{"id":320,"name":"【焚罪陌刀】","desc":"造成自身30%攻击力的火系伤害，每道附加2层【灼烧】和【强化灼烧】。【强化灼烧】：回合开始时结算，每层造成敌人15%攻击力的火系伤害，可被【炎爆】引爆。结算时额外降低5%减伤和持续伤害减伤，最多5层"}],"talents":[{"id":12001,"name":"从小爱剑","desc":"剑形态法宝攻击+3%。","quality":1,"form":2,"attr":2004,"value":300,"globalEffects":[]},{"id":12002,"name":"从小爱枪","desc":"枪形态法宝攻击+3%。","quality":1,"form":6,"attr":2004,"value":300,"globalEffects":[]},{"id":12003,"name":"异宝品鉴","desc":"异形态法宝生命+3%。","quality":1,"form":4,"attr":2006,"value":300,"globalEffects":[]},{"id":12004,"name":"精通乐理","desc":"乐形态法宝生命+3%。","quality":1,"form":3,"attr":2006,"value":300,"globalEffects":[]},{"id":12005,"name":"醉心防御","desc":"御形态法宝防御+3%。","quality":1,"form":5,"attr":2005,"value":300,"globalEffects":[]},{"id":12006,"name":"剑痴","desc":"剑形态法宝攻击+5%。","quality":2,"form":2,"attr":2004,"value":500,"globalEffects":[]},{"id":12007,"name":"枪痴","desc":"枪形态法宝攻击+5%。","quality":2,"form":6,"attr":2004,"value":500,"globalEffects":[]},{"id":12008,"name":"异痴","desc":"异形态法宝生命+5%。","quality":2,"form":4,"attr":2006,"value":500,"globalEffects":[]},{"id":12009,"name":"乐痴","desc":"乐形态法宝生命+5%。","quality":2,"form":3,"attr":2006,"value":500,"globalEffects":[]},{"id":12010,"name":"御痴","desc":"御形态法宝防御+5%。","quality":2,"form":5,"attr":2005,"value":500,"globalEffects":[]},{"id":12011,"name":"剑仙转世","desc":"剑形态法宝攻击+8%。","quality":3,"form":2,"attr":2004,"value":800,"globalEffects":[]},{"id":12012,"name":"枪仙转世","desc":"枪形态法宝攻击+8%。","quality":3,"form":6,"attr":2004,"value":800,"globalEffects":[]},{"id":12013,"name":"异仙转世","desc":"异形态法宝生命+8%。","quality":3,"form":4,"attr":2006,"value":800,"globalEffects":[]},{"id":12014,"name":"乐仙转世","desc":"乐形态法宝生命+8%。","quality":3,"form":3,"attr":2006,"value":800,"globalEffects":[]},{"id":12015,"name":"御仙转世","desc":"御形态法宝防御+8%。","quality":3,"form":5,"attr":2005,"value":800,"globalEffects":[]},{"id":12016,"name":"全能大师","desc":"暴击↑连击↑反击↑闪避↑眩晕↑。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2009,500,2023,500,2021,500,2017,500,2019,500]},{"id":12017,"name":"天生爱幡","desc":"幡形态法宝生命+3%。","quality":1,"form":9,"attr":2006,"value":300,"globalEffects":[]},{"id":12018,"name":"碧血映川","desc":"暴击增伤↑连击增伤↑反击增伤↑击晕增伤↑怒气技增伤↑。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2027,1000,2029,1000,2031,1000,2033,1000,2039,2000]},{"id":12019,"name":"丹心照夜","desc":"暴击减伤↑连击减伤↑反击减伤↑击晕减伤↑怒气技减伤↑。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2028,1000,2030,1000,2032,1000,2034,1000,2040,2000]},{"id":12020,"name":"全抗大师","desc":"忽视暴击↑忽视连击↑忽视反击↑忽视闪避↑忽视眩晕↑。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2010,500,2024,500,2022,500,2018,500,2020,500]},{"id":12021,"name":"天官赐福","desc":"弟子穿甲、毒强化、灼烧强化、破盾强化、法宝增伤各 +5%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2082,500,2128,500,2126,500,2070,500,2037,500]},{"id":12022,"name":"地官赦罪","desc":"弟子穿甲抵抗、毒弱化、灼烧弱化、破盾抵抗、法宝减伤各 +5%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2084,500,2129,500,2127,500,2071,500,2038,500]},{"id":12023,"name":"水官解厄","desc":"弟子攻击、防御、生命各 +5%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2004,500,2005,500,2006,500]},{"id":12101,"name":"天生爱刀","desc":"刀形态法宝攻击+3%。","quality":1,"form":7,"attr":2004,"value":300,"globalEffects":[]},{"id":12102,"name":"天生爱锤","desc":"锤形态法宝防御+3%。","quality":1,"form":8,"attr":2005,"value":300,"globalEffects":[]},{"id":12103,"name":"闯关利刃","desc":"对主线关卡怪物造成伤害+3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5001,300]},{"id":12104,"name":"闯关铁壁","desc":"受主线关卡怪物伤害-3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5002,300]},{"id":12105,"name":"竞技利刃","desc":"对竞技场弟子造成伤害+3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[2043,300]},{"id":12106,"name":"竞技铁壁","desc":"受竞技场弟子伤害-3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[2044,300]},{"id":12107,"name":"游历利刃","desc":"对游历怪物造成伤害+3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5005,300]},{"id":12108,"name":"游历铁壁","desc":"受游历怪物伤害-3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5006,300]},{"id":12109,"name":"摸石熟手","desc":"灵脉挖掘灵石收益+6%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5011,600]},{"id":12110,"name":"摸玉熟手","desc":"灵脉挖掘仙玉收益+6%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5012,600]},{"id":12111,"name":"摸矿熟手","desc":"灵脉挖掘晶矿收益+6%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5013,600]},{"id":12112,"name":"摸钱熟手","desc":"灵脉挖掘铜钱收益+6%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5014,600]},{"id":12113,"name":"种植熟手","desc":"灵田种植收益+2%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5021,200]},{"id":12114,"name":"小偷小摸","desc":"灵田偷取收益+3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5022,300]},{"id":12115,"name":"夺石小兵","desc":"探险获得灵石收益+3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5031,300]},{"id":12116,"name":"夺矿小兵","desc":"探险获得晶矿收益+3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5032,300]},{"id":12117,"name":"商业奇才","desc":"福地宝库打折概率+3%。","quality":2,"form":0,"attr":0,"value":0,"globalEffects":[5040,300]},{"id":12118,"name":"幡痴","desc":"幡形态法宝生命+5%。","quality":2,"form":9,"attr":2006,"value":500,"globalEffects":[]},{"id":12201,"name":"刀痴","desc":"刀形态法宝攻击+5%。","quality":2,"form":7,"attr":2004,"value":500,"globalEffects":[]},{"id":12202,"name":"锤痴","desc":"锤形态法宝防御+5%。","quality":2,"form":8,"attr":2005,"value":500,"globalEffects":[]},{"id":12203,"name":"闯关玄刃","desc":"对主线关卡怪物造成伤害+5%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5001,500]},{"id":12204,"name":"闯关玄壁","desc":"受主线关卡怪物伤害-5%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5002,500]},{"id":12205,"name":"竞技玄刃","desc":"对竞技场弟子造成伤害+5%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[2043,500]},{"id":12206,"name":"竞技玄壁","desc":"受竞技场弟子伤害-5%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[2044,500]},{"id":12207,"name":"威慑四方","desc":"对游历怪物造成伤害+5%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5005,500]},{"id":12208,"name":"稳扎稳打","desc":"受游历怪物伤害-5%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5006,500]},{"id":12209,"name":"摸石高手","desc":"灵脉挖掘灵石收益+12%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5011,1200]},{"id":12210,"name":"摸玉高手","desc":"灵脉挖掘仙玉收益+12%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5012,1200]},{"id":12211,"name":"摸矿高手","desc":"灵脉挖掘晶矿收益+12%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5013,1200]},{"id":12212,"name":"摸钱高手","desc":"灵脉挖掘铜钱收益+12%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5014,1200]},{"id":12213,"name":"种植高手","desc":"灵田种植收益+4%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5021,400]},{"id":12214,"name":"大偷大摸","desc":"灵田偷取收益+6%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5022,600]},{"id":12215,"name":"夺石大兵","desc":"探险获得灵石收益+6%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5031,600]},{"id":12216,"name":"夺矿大兵","desc":"探险获得晶矿收益+6%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5032,600]},{"id":12217,"name":"商业天才","desc":"福地宝库打折概率+6%。","quality":3,"form":0,"attr":0,"value":0,"globalEffects":[5040,600]},{"id":12218,"name":"幡仙转世","desc":"幡形态法宝生命+8%。","quality":3,"form":9,"attr":2006,"value":800,"globalEffects":[]},{"id":12219,"name":"枯荣传承","desc":"闪避率+2%，剑形态法宝攻击+8%。","quality":3,"form":2,"attr":2004,"value":800,"globalEffects":[2017,200]},{"id":12220,"name":"锐金传承","desc":"暴击率+2%，枪形态法宝攻击+8%。","quality":3,"form":6,"attr":2004,"value":800,"globalEffects":[2009,200]},{"id":12221,"name":"磐地传承","desc":"击晕率+2%，锤形态法宝防御+8%。","quality":3,"form":8,"attr":2005,"value":800,"globalEffects":[2019,200]},{"id":12222,"name":"蜚廉传承","desc":"破盾强化+5%，枪形态法宝攻击+8%。","quality":3,"form":6,"attr":2004,"value":800,"globalEffects":[2070,500]},{"id":12223,"name":"鸿蒙传承","desc":"生命+2%，御形态法宝防御+8%。","quality":3,"form":5,"attr":2005,"value":800,"globalEffects":[2006,200]},{"id":12224,"name":"劫麟传承","desc":"刀形态法宝攻击+8%，法宝增伤+2%。","quality":3,"form":7,"attr":2004,"value":800,"globalEffects":[2037,200]},{"id":12226,"name":"浣月传承","desc":"剑形态法宝攻击+8%、法宝增伤+2%","quality":3,"form":2,"attr":2004,"value":800,"globalEffects":[2037,200]},{"id":12301,"name":"刀仙转世","desc":"刀形态法宝攻击+8%。","quality":3,"form":7,"attr":2004,"value":800,"globalEffects":[]},{"id":12302,"name":"锤仙转世","desc":"锤形态法宝防御+8%。","quality":3,"form":8,"attr":2005,"value":800,"globalEffects":[]},{"id":12303,"name":"闯关圣刃","desc":"对主线关卡怪物造成伤害+8%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5001,800]},{"id":12304,"name":"闯关圣壁","desc":"受主线关卡怪物伤害-8%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5002,800]},{"id":12305,"name":"竞技圣刃","desc":"对竞技场弟子造成伤害+8%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2043,800]},{"id":12306,"name":"竞技圣壁","desc":"受竞技场弟子伤害-8%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2044,800]},{"id":12307,"name":"战无不胜","desc":"对游历怪物造成伤害+8%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5005,800]},{"id":12308,"name":"不动如山","desc":"受游历怪物伤害-8%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5006,800]},{"id":12309,"name":"摸石校尉","desc":"灵脉挖掘灵石收益+20%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5011,2000]},{"id":12310,"name":"摸玉校尉","desc":"灵脉挖掘仙玉收益+20%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5012,2000]},{"id":12311,"name":"摸矿校尉","desc":"灵脉挖掘晶矿收益+20%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5013,2000]},{"id":12312,"name":"摸钱校尉","desc":"灵脉挖掘铜钱收益+20%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5014,2000]},{"id":12313,"name":"种植圣手","desc":"灵田种植收益+6%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5021,600]},{"id":12314,"name":"再世盗圣","desc":"灵田偷取收益+10%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5022,1000]},{"id":12315,"name":"夺石奇兵","desc":"探险获得灵石收益+10%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5031,1000]},{"id":12316,"name":"夺矿奇兵","desc":"探险获得晶矿收益+10%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5032,1000]},{"id":12317,"name":"离火化身(废弃)","desc":"火属性增伤+10%，火属性抗性+3%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2059,1000,2060,300]},{"id":12318,"name":"离火传承","desc":"连击率+2%，异形态法宝生命+8%。","quality":3,"form":4,"attr":2006,"value":800,"globalEffects":[2023,200]},{"id":12319,"name":"雷部真传","desc":"汲取率+2%，枪形态法宝攻击+8%。","quality":3,"form":6,"attr":2004,"value":800,"globalEffects":[2047,10000,2049,200]},{"id":12320,"name":"柔水克刚","desc":"反击率+2%，御形态法宝防御+8%。","quality":3,"form":5,"attr":2005,"value":800,"globalEffects":[2021,200]},{"id":12321,"name":"商业鬼才","desc":"福地宝库打折概率+10%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[5040,1000]},{"id":12401,"name":"莲花化身(废弃)","desc":"火属性增伤+10%，最终伤害+2%。","quality":4,"form":0,"attr":0,"value":0,"globalEffects":[2059,1000,2066,200]},{"id":12402,"name":"灵珠转世","desc":"暴击率+3%，连击率+3%，异形态法宝生命+12%。","quality":4,"form":4,"attr":2006,"value":1200,"globalEffects":[2009,300,2023,300]},{"id":12403,"name":"先天神雷","desc":"攻击+3%，汲取率+3%，枪形态法宝攻击+12%。","quality":4,"form":6,"attr":2004,"value":1200,"globalEffects":[2004,300,2047,10000,2049,300]},{"id":12404,"name":"共工赐福","desc":"生命+3%，反击率+3%，御形态法宝防御+12%。","quality":4,"form":5,"attr":2005,"value":1200,"globalEffects":[2006,300,2021,300]},{"id":12405,"name":"剑圣转世","desc":"剑形态法宝攻击+12%。","quality":4,"form":2,"attr":2004,"value":1200,"globalEffects":[]},{"id":12406,"name":"枪圣转世","desc":"枪形态法宝攻击+12%。","quality":4,"form":6,"attr":2004,"value":1200,"globalEffects":[]},{"id":12407,"name":"异圣转世","desc":"异形态法宝生命+12%。","quality":4,"form":4,"attr":2006,"value":1200,"globalEffects":[]},{"id":12408,"name":"乐圣转世","desc":"乐形态法宝生命+12%。","quality":4,"form":3,"attr":2006,"value":1200,"globalEffects":[]},{"id":12409,"name":"御圣转世","desc":"御形态法宝防御+12%。","quality":4,"form":5,"attr":2005,"value":1200,"globalEffects":[]},{"id":12410,"name":"刀圣转世","desc":"刀形态法宝攻击+12%。","quality":4,"form":7,"attr":2004,"value":1200,"globalEffects":[]},{"id":12411,"name":"锤圣转世","desc":"锤形态法宝防御+12%。","quality":4,"form":8,"attr":2005,"value":1200,"globalEffects":[]},{"id":12412,"name":"幡圣转世","desc":"幡形态法宝生命+12%。","quality":4,"form":9,"attr":2006,"value":1200,"globalEffects":[]},{"id":12413,"name":"神木转世","desc":"闪避率+3%，生命+3%，剑形态法宝攻击+12%。","quality":4,"form":2,"attr":2004,"value":1200,"globalEffects":[2017,300,2006,300]},{"id":12414,"name":"帝器转世","desc":"暴击率+3%，穿甲+5%，枪形态法宝攻击+12%。","quality":4,"form":6,"attr":2004,"value":1200,"globalEffects":[2009,300,2082,500]},{"id":12415,"name":"土皇转世","desc":"击晕率+3%，攻击+3%，锤形态法宝防御+12%。","quality":4,"form":8,"attr":2005,"value":1200,"globalEffects":[2019,300,2004,300]},{"id":12416,"name":"兵主转世","desc":"破盾强化+8%，法宝伤害+4%，枪形态法宝攻击+12%。","quality":4,"form":6,"attr":2004,"value":1200,"globalEffects":[2070,800,2037,400]},{"id":12417,"name":"天枢转世","desc":"生命+3%，护盾+8%，御形态法宝防御+12%。","quality":4,"form":5,"attr":2005,"value":1200,"globalEffects":[2006,300,2069,800]},{"id":12418,"name":"荧惑转世","desc":"刀形态法宝攻击+12%，法宝增伤+4%，暴击率+3%。","quality":4,"form":7,"attr":2004,"value":1200,"globalEffects":[2037,400,2009,300]},{"id":12420,"name":"天蓬转世","desc":"剑形态法宝攻击+12%、法宝增伤+4%、减伤+3%","quality":4,"form":2,"attr":2004,"value":1200,"globalEffects":[2037,300,2026,300]}],"scoreTiers":null,"acquiredTalents":null}'),["equips","skills"]),{acquiredTalents:JSON.parse(solverJsonACDB)}),()=>{const keys=["id","name","min","max","sectProgress","rewardNum","adventureBonus","farmDefender","farmThief","mineBoost"];return JSON.parse('[[1,"丁",0,1000,100,100,2000,500,500,[1004,30]],[2,"丙",1001,1500,150,150,2000,500,500,[1004,30]],[3,"乙",1501,2000,200,200,2000,500,500,[1004,30]],[4,"乙+",2001,2500,250,250,2200,550,600,[1004,60]],[5,"甲-",2501,3000,300,300,2400,600,600,[1004,90]],[6,"甲",3001,3500,350,350,2600,650,700,[1004,120]],[7,"甲+",3501,4000,400,400,2800,700,700,[1004,150]],[8,"黄-",4001,4500,500,450,3000,750,800,[1004,180]],[9,"黄",4501,5000,600,500,3200,800,800,[1004,210]],[10,"黄+",5001,5500,700,550,3400,850,900,[1004,240]],[11,"玄-",5501,6000,800,600,3600,900,900,[1004,270]],[12,"玄",6001,6400,900,650,3800,950,1000,[1004,300]],[13,"玄+",6401,6800,1000,700,4000,1000,1000,[1004,330]],[14,"地-",6801,7100,1150,750,4200,1050,1100,[1004,360]],[15,"地",7101,7400,1300,800,4400,1100,1100,[1004,390]],[16,"地+",7401,7700,1450,850,4600,1150,1200,[1004,420]],[17,"天-",7701,8000,1680,900,4800,1200,1200,[1004,450]],[18,"天",8001,8300,1910,950,5000,1250,1300,[1004,480]],[19,"天+",8301,8600,2140,1000,5200,1300,1300,[1004,510]],[20,"荒-",8601,8900,2440,1050,5400,1350,1400,[1004,540]],[21,"荒",8901,9200,2740,1100,5600,1400,1400,[1004,570]],[22,"荒+",9201,9500,3040,1150,5800,1450,1500,[1004,600]],[23,"洪-",9501,9800,3390,1200,6000,1500,1500,[1004,630]],[24,"洪",9801,10200,3740,1250,6200,1550,1600,[1004,660]],[25,"洪+",10201,10600,4090,1300,6400,1600,1600,[1004,690]],[26,"宙-",10601,11000,4490,1350,6600,1650,1700,[1004,720]],[27,"宙",11001,11500,4890,1400,6800,1700,1700,[1004,750]],[28,"宙+",11501,12000,5290,1450,7000,1750,1800,[1004,780]],[29,"宇-",12001,12500,5740,1500,7200,1800,1800,[1004,810]],[30,"宇",12501,13000,6190,1550,7400,1850,1900,[1004,840]],[31,"宇+",13001,13500,6640,1600,7600,1900,1900,[1004,870]],[32,"虚-",13501,14000,7000,1650,7800,1950,2000,[1004,900]],[33,"虚",14001,14500,7500,1700,8000,2000,2000,[1004,930]],[34,"虚+",14501,15000,8000,1750,8200,2050,2100,[1004,960]],[35,"真-",15001,15500,8500,1800,8400,2100,2100,[1004,990]],[36,"真",15501,16000,9000,1850,8600,2150,2200,[1004,1020]],[37,"真+",16001,16500,9500,1900,8800,2200,2200,[1004,1050]],[38,"妙-",16501,17000,10000,1950,9000,2250,2300,[1004,1080]],[39,"妙",17001,17500,10500,2000,9200,2300,2300,[1004,1110]],[40,"妙+",17501,18000,11000,2050,9400,2350,2400,[1004,1140]],[41,"道-",18001,19000,12000,2100,9600,2400,2400,[1004,1170]],[42,"道",19001,20000,13000,2150,9800,2400,2400,[1004,1200]],[43,"道+",20001,21000,14000,2200,10000,2400,2400,[1004,1230]],[44,"始-",21001,22500,15000,2250,10000,2400,2400,[1004,1230]],[45,"始",22501,24000,16000,2300,10000,2400,2400,[1004,1230]],[46,"始+",24001,25500,17000,2350,10000,2400,2400,[1004,1230]],[47,"太-",25501,27500,18000,2400,10000,2400,2400,[1004,1230]],[48,"太",27501,29500,19000,2450,10000,2400,2400,[1004,1230]],[49,"太+",29501,31500,20000,2500,10000,2400,2400,[1004,1230]],[50,"初-",31501,34000,21000,2550,10000,2400,2400,[1004,1230]],[51,"初",34001,36500,22000,2600,10000,2400,2400,[1004,1230]],[52,"初+",36501,39000,23000,2650,10000,2400,2400,[1004,1230]],[53,"源-",39001,42000,24000,2700,10000,2400,2400,[1004,1230]],[54,"源",42001,45000,25000,2750,10000,2400,2400,[1004,1230]],[55,"源+",45001,48000,26000,2800,10000,2400,2400,[1004,1230]]]').map(values=>Object.fromEntries(keys.map((key,i)=>[key,values[i]])))}),Fe={1:"金",2:"木",3:"水",4:"火",5:"土",6:"雷",7:"邪",8:"体"},yt={0:"其他",2:"剑",3:"乐",4:"异",5:"御",6:"枪",7:"刀",8:"锤",9:"幡"},na=t=>yt[t]??"其他",a1=2001,o0=2002,d0=2003,kt=2004,At=2005,qt=2006,Z0=2025,et=2027,de=1e4,_t=(t,e)=>{if(t.quality!==5||e===void 0||!t.elder)return 0;let s=0;for(const[a,n]of t.elder.starBonus)a<=e&&(s=n);return s/de},k0=5,x1=4,cn={[kt]:a1,[At]:o0,[qt]:d0},innateEquipmentForms=[...new Set(z.equips.map(equip=>equip.weaponForm))],
  innateMatchesForm=(row,form)=>row.appliesToAllForms===true||row.form===form,
  pn=(rows,picks)=>{
    const byId=new Map(rows.map(row=>[row.id,row])), bonuses={};
    for(const id of new Set(picks.slice(0,x1))){
      const row=byId.get(id);
      if(!row||cn[row.attr]===undefined)continue;
      const attr=cn[row.attr];
      for(const form of innateEquipmentForms){
        if(!innateMatchesForm(row,form))continue;
        const attrs=bonuses[form]??(bonuses[form]={});
        attrs[attr]=(attrs[attr]??0)+row.value;
      }
    }
    return bonuses;
  },l1=(t,e,s,a,n,level=awLevel({awaken:Aw.value},t.id),extraGlobal=0)=>{const l=_t(t,e),i=(s?.[t.weaponForm]?.[a]??0)/de,o=i+(awEffects(t,level).baseBonus[a]||0)/de+extraGlobal;return l||o?awBaseAttribute(n,1+l,o):n},le=6,J=7,C1=le*J,X=(t,e)=>t*J+e,$e=t=>t/J|0,Ee=t=>t%J,hn=()=>({lo:0,hi:0}),mn=(t,e)=>{e<32?t.lo|=1<<e:t.hi|=1<<e-32},Qt=t=>{const e=hn();for(const s of t){if(s<0||s>=C1)throw new RangeError(`格索引 ${s} 越界（0~${C1-1}）`);mn(e,s)}return e},fn=(t,e,s)=>{const a=new Set(t),n=new Set;for(const l of t){const i=$e(l),o=Ee(l);i>0&&n.add(X(i-1,o)),i<e-1&&n.add(X(i+1,o)),o>0&&n.add(X(i,o-1)),o<s-1&&n.add(X(i,o+1))}for(const l of a)n.delete(l);return[...n].sort((l,i)=>l-i)},vn=(t,e)=>{for(const s of t){const a=$e(s),n=Ee(s);for(const l of e){const i=$e(l),o=Ee(l);if(Math.abs(a-i)+Math.abs(n-o)===1)return!0}}return!1},Q1=(t,e,s={kind:"power"})=>{s=acOptions(s);const a=new Map(t.equips.map(h=>[h.id,h])),n=new Map(t.skills.map(h=>[h.id,h])),l=new Map(t.attrs.map(h=>[h.id,h])),i=h=>l.get(h)?.name??`属性${h}`,o=h=>l.get(h)?.nPower??0,c=h=>s.kind==="power"?o(h):s.weights?.[h]??o(h),u=h=>l.get(h)?.kind===2?.01:1,f=s.critRate??0,v=s.kind==="weighted"&&s.mode==="product",d=e.map(()=>[]);for(let h=0;h<e.length;h++)for(let b=h+1;b<e.length;b++)vn(e[h].cells,e[b].cells)&&(d[h].push(b),d[b].push(h));const m=[],A=new Map;for(let h=0;h<e.length;h++){const b=e[h],I=a.get(b.equipId);if(!I)throw new Error(`方案引用了不存在的法宝 ${b.equipId}`);const y=new Map,S=[],O=(k,M)=>y.set(k,(y.get(k)??0)+M),E=s.elderStars?.[b.equipId];S.push(...stateUiSourceRows(I,b,s,E,i));for(const row of acRows(s.acquiredTalentPicks))if((row.forms||[]).includes(I.weaponForm))for(const effect of row.equipAdvancedEffects||[]){O(effect.attr,effect.value);S.push({attr:effect.attr,attrName:i(effect.attr),value:effect.value,kind:'acquired',skillName:row.name,skillDesc:row.desc,fromName:'后天天赋'});}for(const k of awSkills(I,awPieceLevel(b,s))){const M=n.get(k);if(M.scope!=="self")continue;const T=d[h].filter(P=>(1<<a.get(e[P].equipId).element&M.elementMask)!==0);if(T.length!==0)for(const P of M.buffs){const F=P.value*T.length;O(P.attr,F),S.push({attr:P.attr,attrName:i(P.attr),value:F,kind:"self",skillId:M.id,skillName:M.name,skillDesc:M.desc,perUnit:P.value,matchedNames:T.map(x=>e[x].name)})}}for(const k of d[h]){const M=a.get(e[k].equipId);for(const T of awSkills(M,awPieceLevel(e[k],s))){const P=n.get(T);if(P.scope==="adjacent"&&(1<<I.element&P.elementMask)!==0)for(const F of P.buffs)O(F.attr,F.value),S.push({attr:F.attr,attrName:i(F.attr),value:F.value,kind:"neighbor",skillId:P.id,skillName:P.name,skillDesc:P.desc,fromName:`${e[k].name} ${e[k].tier} 阶`})}}
const globalBase={};
for(let source=0;source<e.length;source++){
  const sourceEq=a.get(e[source].equipId);
  for(const buff of awEffects(sourceEq,awPieceLevel(e[source],s)).globalBuffs){
    if(!awGlobalMatches(buff,I)||(buff.excludeSource&&source===h))continue;
    const basic={2004:2001,2005:2002,2006:2003}[buff.attr]??buff.attr;globalBase[basic]=(globalBase[basic]||0)+buff.value;S.push({attr:buff.attr,attrName:i(buff.attr),value:buff.value,kind:'aura',skillId:0,skillName:'觉醒光环',skillDesc:buff.element==null?'背包内指定形态法宝基础属性提升':'背包内指定属性法宝基础属性提升',fromName:e[source].name});
  }
}
const N=k=>l1(I,E,s.talents,k,I.base.find(M=>M.attr===k)?.value??0,awPieceLevel(b,s),((globalBase[k]||0)+(y.get({2001:2004,2002:2005,2003:2006}[k])||0))/de),D=N(a1),_=N(o0),p=N(d0),g=k=>k===a1?D:k===o0?_:k===d0?p:y.get(k)??0;let w=0;for(const k of t.attrs)w+=g(k.id)*u(k.id)*k.nPower;let q=0;if(v){const k=D*(1+g(Z0)/de)*(1+Math.min(1,Math.max(0,f+g(2009)/de))*(s.productBaseCritMultiplier-1+g(et)/de));q=c(a1)*k;for(const M of t.attrs)M.id===a1||M.id===Z0||M.id===et||M.id===2009||(q+=g(M.id)*u(M.id)*c(M.id))}else for(const k of t.attrs)q+=g(k.id)*u(k.id)*c(k.id);for(const k of t.attrs){const M=g(k.id);M!==0&&A.set(k.id,(A.get(k.id)??0)+M)}m.push({piece:b,neighbors:d[h],base:I.base.map(k=>({attr:k.attr,attrName:i(k.attr),value:l1(I,E,s.talents,k.attr,k.value,awPieceLevel(b,s),(globalBase[k.attr]||0)/de)})),accumulated:[...y.entries()].filter(([,k])=>k!==0).sort((k,M)=>k[0]-M[0]).map(([k,M])=>({attr:k,attrName:i(k),value:M})),finalAtk:D,finalDef:_,finalHp:p,sources:S.sort((k,M)=>k.attr-M.attr),powerScore:w,weightedScore:q})}return{pieces:m,totals:[...A.entries()].sort((h,b)=>h[0]-b[0]).map(([h,b])=>({attr:h,attrName:i(h),value:b})),powerTotal:m.reduce((h,b)=>h+b.powerScore,0),weightedTotal:m.reduce((h,b)=>h+b.weightedScore,0)}},ra=/* compact-solver-tables-v1 */(()=>{let source;return ()=>source??=["var xt=Object.defineProperty;var Lt=(T,C,v)=>C in T?xt(T,C,{enumerable:!0,configurable:!0,writable:!0,value:v}):T[C]=v;var a=(T,C,v)=>Lt(T,typeof C!=\"symbol\"?C+\"\":C,v);(function(){\"use strict\";\nconst ACDB=",solverJsonACDB,";\nconst AC_ATTR_NAMES=",solverJsonAC_ATTR_NAMES,";\nconst AC_BY_ID=new Map(ACDB.map(row=>[row.id,row]));\nfunction acKey(row){\n  const fields=['effects','equipBaseEffects','equipAdvancedEffects'];\n  return JSON.stringify([row.quality,[...(row.forms||[])].sort((a,b)=>a-b),...fields.map(k=>(row[k]||[]).map(x=>[x.attr,x.value]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]))]);\n}\nfunction acValidate(input){\n  const out=[],seen=new Set;\n  if(!Array.isArray(input))return [0,0,0,0];\n  for(const id of input.slice(0,193)){\n    const row=AC_BY_ID.get(id),key=row&&acKey(row);\n    if(!row||seen.has(key)){out.push(0);continue;}\n    seen.add(key);out.push(id);\n  }\n  while(out.length<4)out.push(0);\n  while(out.length>4&&out[out.length-1]===0)out.pop();\n  return out;\n}\n// Existing surplus entries remain in storage for review, never in the model.\nfunction acRows(ids){return acValidate(ids).slice(0,4).map(id=>AC_BY_ID.get(id)).filter(Boolean);}\nfunction acMergeBase(talents,ids){\n  const out={};for(const [form,attrs] of Object.entries(talents||{}))out[form]={...attrs};\n  for(const row of acRows(ids))for(const form of row.forms||[])for(const effect of row.equipBaseEffects||[]){\n    const attr=({2004:2001,2005:2002,2006:2003})[effect.attr];\n    if(attr===undefined)throw Error('Unsupported acquired base attribute '+effect.attr);\n    const entry=out[form]||(out[form]={});entry[attr]=(entry[attr]||0)+effect.value;\n  }\n  return out;\n}\nfunction acAdvanced(ids,form,index){\n  const out=[];\n  for(const row of acRows(ids))if((row.forms||[]).includes(form))for(const effect of row.equipAdvancedEffects||[]){\n    const attrIndex=index.get(effect.attr);if(attrIndex===undefined)throw Error('Missing acquired attribute '+effect.attr);\n    out.push({attrIndex,value:effect.value});\n  }\n  return out;\n}\nfunction acOptions(options){return {...options,productBaseCritMultiplier:laozuCalcProductBaseCritMultiplier(options),talents:acMergeBase(options.talents,options.acquiredTalentPicks)};}\n\nconst AWDB=",solverJsonAWDB,";\nfunction awGlobalMatches(buff,eq){return (buff.form==null||buff.form===eq.weaponForm)&&(buff.element==null||buff.element===eq.element);}\n\n\nfunction awIncumbentBetter(a,b,fillFirst){\n  if(!a||!Number.isFinite(a.score))return false;\n  if(!b||!Number.isFinite(b.score))return true;\n  return fillFirst&&a.filledCells!==b.filledCells?a.filledCells>b.filledCells:a.score>b.score;\n}\nfunction awValidIncumbent(catalog,request,packet){\n  const pieces=packet?.pieces,board=request?.board;\n  if(!Array.isArray(pieces)||pieces.length===0||pieces.length>42||!board||\n    !Number.isInteger(board.rows)||board.rows<1||board.rows>6||!Number.isInteger(board.cols)||board.cols<1||board.cols>7||\n    !Array.isArray(board.blocked)||board.blocked.some(cell=>!Number.isInteger(cell)||cell<0||cell>=42)||!Array.isArray(request.holdings))return null;\n  const equips=new Map(catalog.equips.map(eq=>[eq.id,eq])),shapes=new Map(catalog.shapes.map(shape=>[shape.id,shape]));\n  const counts=new Map,blocked=new Set(board.blocked),occupied=new Set,used=new Set;\n  for(const h of request.holdings){\n    if(!h||!Number.isInteger(h.equipId)||!equips.has(h.equipId)||!Number.isSafeInteger(h.count)||h.count<0)return null;\n    counts.set(h.equipId,(counts.get(h.equipId)||0)+h.count);\n  }\n  const current=packet.recalculateAwakening===true,prepared=[];\n  // Reserve explicit identities before assigning old records without copyIndex.\n  for(const piece of pieces){\n    if(!piece||!Number.isInteger(piece.equipId)||!equips.has(piece.equipId)||!Array.isArray(piece.cells)||piece.cells.length===0)return null;\n    const eq=equips.get(piece.equipId),shape=shapes.get(eq.shapeId),count=counts.get(eq.id)||0;\n    if(!shape||piece.cells.length!==shape.cells.length||count===0)return null;\n    if(piece.awakenLevel!==undefined&&(!Number.isInteger(piece.awakenLevel)||piece.awakenLevel<0||piece.awakenLevel>(AWDB[eq.id]?.maxLevel??0)))return null;\n    const cells=[...piece.cells].sort((a,b)=>a-b);\n    for(const cell of cells){\n      if(!Number.isInteger(cell)||cell<0||cell>=42||Math.floor(cell/7)>=board.rows||cell%7>=board.cols||blocked.has(cell)||occupied.has(cell))return null;\n      occupied.add(cell);\n    }\n    const row=Math.min(...cells.map(cell=>Math.floor(cell/7))),col=Math.min(...cells.map(cell=>cell%7));\n    const shapeRow=Math.min(...shape.cells.map(cell=>cell[0])),shapeCol=Math.min(...shape.cells.map(cell=>cell[1]));\n    const expected=shape.cells.map(([r,c])=>(row+r-shapeRow)*7+col+c-shapeCol).sort((a,b)=>a-b);\n    if(expected.some((cell,i)=>cell!==cells[i]))return null;\n    let copyIndex=piece.copyIndex;\n    if(copyIndex!==undefined){\n      if(!Number.isInteger(copyIndex)||copyIndex<0||copyIndex>=count||used.has(eq.id+':'+copyIndex))return null;\n      used.add(eq.id+':'+copyIndex);\n      if(!current&&piece.awakenLevel!==undefined&&piece.awakenLevel!==awLevel(request.objective,eq.id,copyIndex))return null;\n    }\n    prepared.push({equipId:eq.id,copyIndex,cells,previousLevel:piece.awakenLevel});\n  }\n  for(const piece of prepared){\n    if(piece.copyIndex===undefined){\n      const count=counts.get(piece.equipId);let copy=-1;\n      for(let i=0;i<count;i++)if(!used.has(piece.equipId+':'+i)&&(current||piece.previousLevel===undefined||piece.previousLevel===awLevel(request.objective,piece.equipId,i))){copy=i;break;}\n      if(copy<0)return null;piece.copyIndex=copy;used.add(piece.equipId+':'+copy);\n    }\n    piece.awakenLevel=awLevel(request.objective,piece.equipId,piece.copyIndex);delete piece.previousLevel;\n  }\n  return prepared;\n}\nfunction awValidIncumbents(catalog,request){\n  if(!Array.isArray(request.incumbents))return [];\n  return request.incumbents.slice(0,3).map(packet=>awValidIncumbent(catalog,request,packet)).filter(Boolean);\n}\nfunction awIncumbentCandidates(catalog,request,built,profileMap){\n  const seeds=awValidIncumbents(catalog,request);\n  if(!seeds.length)return built;\n  const candidates=built.candidates.slice(),known=new Set(candidates.map(piece=>piece.equipId+':'+piece.copyIndex));\n  const equips=new Map(catalog.equips.map(eq=>[eq.id,eq])),sizes=new Map(catalog.shapes.map(shape=>[shape.id,shape.cells.length]));\n  for(const seed of seeds)for(const piece of seed){\n    const key=piece.equipId+':'+piece.copyIndex;if(known.has(key))continue;\n    const eq=equips.get(piece.equipId),equipIndex=profileMap.get(awProfileKey(eq.id,piece.awakenLevel));\n    if(equipIndex===undefined)continue;\n    candidates.push({index:candidates.length,equipId:eq.id,copyIndex:piece.copyIndex,awakenLevel:piece.awakenLevel,equipIndex,shapeId:eq.shapeId,name:eq.name,tier:eq.tier,element:eq.element,cells:sizes.get(eq.shapeId)});known.add(key);\n  }\n  return {candidates,prunedCount:Math.max(0,built.prunedCount-(candidates.length-built.candidates.length))};\n}\nfunction awIncumbentSnapshot(solver,pieces){\n  const result=[],used=new Set,table=solver.table;\n  for(const piece of pieces){\n    const candidate=solver.candidates.find(c=>c.equipId===piece.equipId&&c.copyIndex===piece.copyIndex&&c.awakenLevel===piece.awakenLevel);\n    if(!candidate||used.has(candidate.index))return null;\n    const profile=solver.layout.scoring.ctx.profiles[candidate.equipIndex];\n    if(!profile||profile.equipId!==piece.equipId||profile.awakenLevel!==piece.awakenLevel)return null;\n    const range=table.byShape.get(candidate.shapeId);if(!range)return null;let placement=-1;\n    for(let p=range.start;p<range.end;p++){\n      const begin=table.cellStart[p],end=table.cellStart[p+1];\n      if(end-begin===piece.cells.length&&piece.cells.every((cell,i)=>table.cells[begin+i]===cell)){placement=p;break;}\n    }\n    if(placement<0)return null;used.add(candidate.index);result.push(candidate.index,placement);\n  }\n  return Int32Array.from(result);\n}\nfunction awSeedSolver(solver,catalog,request){\n  solver.awIncumbent=null;\n  if(!solver.layout||!solver.table||solver.finished)return;\n  const seeds=awValidIncumbents(catalog,request);if(!seeds.length)return;\n  const layout=solver.layout,original=layout.snapshot(),originalStats={...solver.bestStats},fillFirst=solver.fillBonus>0;\n  let best=null;\n  for(const pieces of seeds){\n    const snap=awIncumbentSnapshot(solver,pieces);if(!snap)continue;\n    layout.clear();let valid=true;\n    for(let i=0;i<snap.length;i+=2)if(!layout.place(snap[i],snap[i+1])){valid=false;break;}\n    if(!valid)continue;\n    layout.recomputeAll();solver.captureBestStats();\n    const value={score:solver.trueScore(layout.total,solver.bestStats.filledCells),...solver.bestStats,snap:layout.snapshot(),augmentedScore:layout.total};\n    if(awIncumbentBetter(value,best,fillFirst))best=value;\n  }\n  layout.restore(original);layout.recomputeAll();solver.bestStats=originalStats;\n  if(!best)return;\n  solver.awIncumbent=best;\n  const greedy={score:solver.trueScore(solver.bestScore,originalStats.filledCells),filledCells:originalStats.filledCells};\n  if(!awIncumbentBetter(best,greedy,fillFirst))return;\n  solver.bestScore=best.augmentedScore;solver.bestSnap=best.snap;solver.bestStats={atk:best.atk,def:best.def,hp:best.hp,filledCells:best.filledCells};\n  solver.milestones=[];solver.history=[{ms:0,score:solver.bestScore}];solver.recordMilestone(0);\n  // All threads retain the incumbent; only thread zero starts searching from it.\n  if(solver.thread===0){\n    layout.restore(best.snap);layout.recomputeAll();solver.chunkBestScore=layout.total;solver.chunkBestFilled=laozuCalcFilled(layout);solver.chunkBestSnap=layout.snapshot();solver.chunkImproved=true;\n    const scale=Math.max(1,Math.abs(best.score));solver.T0=scale*.03;solver.T1=scale*1e-5;\n  }\n}\nfunction awIncumbentView(solver,view,materialize){\n  const best=solver.awIncumbent;\n  return awIncumbentBetter(best,view,solver.fillBonus>0)?{score:best.score,atk:best.atk,def:best.def,hp:best.hp,filledCells:best.filledCells,pieces:materialize(best.snap,solver.table,solver.candidates)}:view;\n}\nfunction awIncumbentFinish(solver,result,materialize,unused){\n  const best=solver.awIncumbent;\n  if(!awIncumbentBetter(best,result,solver.fillBonus>0))return result;\n  solver.layout.restore(best.snap);solver.layout.recomputeAll();\n  const pieces=materialize(best.snap,solver.table,solver.candidates);\n  return {...result,pieces,score:solver.trueScore(solver.layout.total,best.filledCells),filledCells:best.filledCells,drift:0,unusedByEquip:unused(solver.candidates,pieces.map(piece=>piece.candidateIndex)),unplacedThatFit:solver.countUnplacedThatFit()};\n}\n\nfunction awProfileKey(id,level){return String(id)+':'+String(level);}\nfunction awProfileEquips(eq,options){\n  const selected=options?.awaken?.[eq.id],levels=Array.isArray(selected)&&selected.length\n    ?[...new Set([0,...selected.map((_,copyIndex)=>awLevel(options,eq.id,copyIndex))])]\n    :[awLevel(options,eq.id,0)];\n  return levels.map(awakenLevel=>({...eq,awakenLevel}));\n}\nfunction awInstanceCandidates(catalog,holdings,usableCells,profileMap){\n  const counts=laozuCalcHoldings(catalog,holdings);\n  if(!Number.isSafeInteger(usableCells)||usableCells<0||usableCells>42)throw new Error('背包可用格数必须是 0–42 的整数');\n  const equips=new Map(catalog.equips.map(eq=>[eq.id,eq]));\n  const sizes=new Map(catalog.shapes.map(shape=>[shape.id,shape.cells.length]));\n  const candidates=[];let prunedCount=0;\n  for(const [equipId,count]of [...counts].sort((a,b)=>a[0]-b[0])){\n    if(count===0)continue;\n    const eq=equips.get(equipId),size=sizes.get(eq.shapeId);\n    if(!Number.isSafeInteger(size)||size<1||size>42)throw new Error('法宝形状无效：'+equipId);\n    const capacity=Math.floor(usableCells/size),keptByLevel=new Map();\n    // Read the bounded inventory to choose identities, without first expanding\n    // count objects. Only identical equipment/awakening profiles are equivalent.\n    // Different levels can carry different auras, so neither dominates safely.\n    for(let copyIndex=0;copyIndex<count;copyIndex++){\n      const awakenLevel=awLevel({awaken:profileMap.awaken},equipId,copyIndex);\n      const kept=keptByLevel.get(awakenLevel)||0;\n      if(kept>=capacity){prunedCount++;continue;}\n      const equipIndex=profileMap.get(awProfileKey(equipId,awakenLevel));\n      if(equipIndex===undefined)throw new Error('法宝 '+equipId+' 的觉醒 '+awakenLevel+' 不在结算上下文中');\n      keptByLevel.set(awakenLevel,kept+1);\n      candidates.push({index:candidates.length,equipId,copyIndex,awakenLevel,equipIndex,\n        shapeId:eq.shapeId,name:eq.name,tier:eq.tier,element:eq.element,cells:size});\n    }\n  }\n  return {candidates,prunedCount};\n}\n\n\nfunction awBaseAttribute(raw,starMultiplier,baseBonus){\n  const starBase=Math.floor(raw*starMultiplier);\n  const boosted=Math.fround(Math.fround(starBase)*Math.fround(1+Math.fround(baseBonus)));\n  return Math.trunc(Math.fround(boosted+.5));\n}\n\nfunction awEffects(eq,level){\n  if(Number.isInteger(eq.awakenLevel))level=eq.awakenLevel;\n  const data=AWDB[eq.id],out={baseBonus:{},skillIds:null,globalBuffs:[]};\n  if(!data)return out;\n  const limit=Math.min(data.maxLevel??5,Math.max(0,Number(level)||0));\n  for(let lv=1;lv<=limit;lv++){\n    const row=data.levels[lv];if(!row)continue;\n    for(const [attr,value]of Object.entries(row.baseBonus||{}))out.baseBonus[attr]=(out.baseBonus[attr]||0)+value;\n    if(Array.isArray(row.skillIds))out.skillIds=[...row.skillIds];out.globalBuffs.push(...(row.globalBuffs||[]));\n  }\n  return out;\n}\nfunction awSkills(eq,level){return [...new Set(awEffects(eq,level).skillIds??eq.skillIds)];}\nfunction awLevel(options,id,copyIndex=0){const input=options?.awaken?.[id],lv=Array.isArray(input)?input[copyIndex]:input,max=AWDB[id]?.maxLevel??0;return Number.isInteger(lv)&&lv>=0&&lv<=max?lv:0;}\nfunction awPieceLevel(piece,options){return Number.isInteger(piece.awakenLevel)?awLevel({awaken:{[piece.equipId]:piece.awakenLevel}},piece.equipId):awLevel(options,piece.equipId,piece.copyIndex??0);}\nfunction awValidate(input){const out={};if(input&&typeof input==='object'&&!Array.isArray(input))for(const [id,lv]of Object.entries(input)){const max=AWDB[id]?.maxLevel??0;if(!AWDB[id])continue;if(Array.isArray(lv))out[id]=lv.slice(0,99).map(n=>Number.isInteger(n)&&n>=0&&n<=max?n:0);else if(Number.isInteger(lv)&&lv>=0&&lv<=max)out[id]=lv;}return out;}\nfunction awRestore(input,holdings){const valid=awValidate(input),out={};for(const [id,count]of Object.entries(holdings||{})){if(!AWDB[id]||!Number.isInteger(count)||count<=0)continue;out[id]=Array.from({length:Math.min(99,count)},(_,copy)=>awLevel({awaken:valid},id,copy));}return out;}\nconst T=()=>typeof performance<\"u\"?performance.now():Date.now(),C=(n=100)=>{const t=typeof MessageChannel<\"u\"?new MessageChannel:null;let e=null;t&&(t.port1.onmessage=()=>{const o=e;e=null,o?.()});let s=T();return o=>{const i=T();if(!t||i-s>=n){s=i,setTimeout(o,0);return}e=o,t.port2.postMessage(0)}},A=(n,t)=>n*7+t,V=n=>n/7|0,J=n=>n%7,Q=()=>({lo:0,hi:0}),Z=(n,t)=>{t<32?n.lo|=1<<t:n.hi|=1<<t-32},H=n=>{const t=Q();for(const e of n){if(e<0||e>=42)throw new RangeError(`格索引 ${e} 越界（0~41）`);Z(t,e)}return t},tt=(n,t,e)=>{const s=new Set(n),o=new Set;for(const i of n){const r=V(i),l=J(i);r>0&&o.add(A(r-1,l)),r<t-1&&o.add(A(r+1,l)),l>0&&o.add(A(r,l-1)),l<e-1&&o.add(A(r,l+1))}for(const i of s)o.delete(i);return[...o].sort((i,r)=>i-r)},et=n=>{const t=new Set(n.blocked);let e=0;for(let s=0;s<n.rows;s++)for(let o=0;o<n.cols;o++)t.has(A(s,o))||e++;return e},st=(n,t)=>{const e=new Set(t.blocked),{rows:s,cols:o}=t,i=[],r=[],l=[],p=[],u=[],d=[],c=[],h=[],f=[0],b=new Map;for(const m of n){const y=i.length;for(let I=0;I+m.height<=s;I++)for(let S=0;S+m.width<=o;S++){const M=[];let K=!0;for(const[B,O]of m.cells){const j=A(I+B,S+O);if(e.has(j)){K=!1;break}M.push(j)}if(!K)continue;M.sort((B,O)=>B-O);const W=H(M),G=H(tt(M,s,o));i.push(m.id),r.push(I),l.push(S),p.push(W.lo),u.push(W.hi),d.push(G.lo),c.push(G.hi);for(const B of M)h.push(B);f.push(h.length)}b.set(m.id,{start:y,end:i.length})}return{count:i.length,shapeId:Int32Array.from(i),anchorRow:Int8Array.from(r),anchorCol:Int8Array.from(l),occLo:Int32Array.from(p),occHi:Int32Array.from(u),nbrLo:Int32Array.from(d),nbrHi:Int32Array.from(c),cells:Int32Array.from(h),cellStart:Int32Array.from(f),byShape:b}},nt=(n,t)=>{const e=n.cellStart[t],s=n.cellStart[t+1];return Array.from(n.cells.subarray(e,s))};class ot{constructor(t,e=42){a(this,\"owner\",new Int8Array(42).fill(-1));a(this,\"placement\");a(this,\"occLo\",0);a(this,\"occHi\",0);a(this,\"table\");a(this,\"seen\");if(e>127)throw new RangeError(\"槽位数超过 Int8Array 的表示范围\");this.table=t,this.placement=new Int32Array(e).fill(-1),this.seen=new Int8Array(e);if(e<=32)this.neighborSlots=awSmallBoardNeighbors;}canPlace(t){return(this.occLo&this.table.occLo[t]|this.occHi&this.table.occHi[t])===0}place(t,e){if(this.placement[t]!==-1)throw new Error(`槽位 ${t} 已被占用`);if(!this.canPlace(e))throw new Error(`placement ${e} 与已有摆放冲突`);const{cellStart:s,cells:o,occLo:i,occHi:r}=this.table;for(let l=s[e];l<s[e+1];l++)this.owner[o[l]]=t;this.occLo|=i[e],this.occHi|=r[e],this.placement[t]=e}remove(t){const e=this.placement[t];if(e===-1)return;const{cellStart:s,cells:o,occLo:i,occHi:r}=this.table;for(let l=s[e];l<s[e+1];l++)this.owner[o[l]]=-1;this.occLo&=~i[e],this.occHi&=~r[e],this.placement[t]=-1}neighborSlots(t,e){const s=this.placement[t];if(s===-1)return 0;const{nbrLo:o,nbrHi:i}=this.table,{owner:r,seen:l}=this;let p=0,u=o[s]&this.occLo;for(;u!==0;){const c=u&-u;u^=c;const h=r[31-Math.clz32(c)];h!==-1&&l[h]===0&&(l[h]=1,e[p++]=h)}let d=i[s]&this.occHi;for(;d!==0;){const c=d&-d;d^=c;const h=r[32+(31-Math.clz32(c))];h!==-1&&l[h]===0&&(l[h]=1,e[p++]=h)}for(let c=0;c<p;c++)l[e[c]]=0;return p}isAdjacent(t,e){const s=this.placement[t],o=this.placement[e];if(s===-1||o===-1)return!1;const{nbrLo:i,nbrHi:r,occLo:l,occHi:p}=this.table;return(i[s]&l[o]|r[s]&p[o])!==0}cellsOfPlacement(t){return this.table.cellStart[t+1]-this.table.cellStart[t]}occupancy(){return{lo:this.occLo,hi:this.occHi}}occupiedSlots(){const t=[];for(let e=0;e<this.placement.length;e++)this.placement[e]!==-1&&t.push(e);return t}clear(){this.owner.fill(-1),this.placement.fill(-1),this.occLo=0,this.occHi=0}}const it=2001,rt=2002,ct=2003,lt=2004,at=2005,ht=2006,ut=2025,dt=2027,E=1e4,pt=(n,t)=>{if(n.quality!==5||t===void 0||!n.elder)return 0;let e=0;for(const[s,o]of n.elder.starBonus)s<=t&&(e=o);return e/E},ft=(n,t,e,s,o,level=0,extraGlobal=0)=>{const i=pt(n,t),r=(e?.[n.weaponForm]?.[s]??0)/E,l=r+(awEffects(n,level).baseBonus[s]||0)/E+extraGlobal;return i||l?awBaseAttribute(o,1+i,l):o},k=(n,t)=>{const e=n.get(t);if(e===void 0)throw new Error(`属性 ${t} 不在目录中，结算器无法初始化`);return e},mt=(n,t={kind:\"power\"})=>{t=acOptions(t);const e=n.attrs.map(c=>c.id),s=new Map(e.map((c,h)=>[c,h])),o=e.length,i=new Float64Array(o),r=new Float64Array(o);for(const c of n.attrs){const h=s.get(c.id);i[h]=c.nPower,r[h]=c.kind===2?.01:1}const l=new Map(n.skills.map(c=>[c.id,c])),p=[],u=new Map;u.awaken=t.awaken||{};for(const original of n.equips)for(const c of awProfileEquips(original,t)){const h=new Float64Array(o),f=t.elderStars?.[c.id];for(const y of c.base)h[k(s,y.attr)]=ft(c,f,t.talents,y.attr,y.value,t.awaken?.[c.id]||0);const b=[],m=[];for(const y of awSkills(c,t.awaken?.[c.id]||0)){const I=l.get(y);if(!I)throw new Error(`法宝 ${c.id} 引用了不存在的技能 ${y}`);const S=I.scope===\"self\"?b:m;for(const M of I.buffs)S.push({elementMask:I.elementMask,attrIndex:k(s,M.attr),value:M.value})}u.has(c.id)||u.set(c.id,p.length),u.set(awProfileKey(c.id,c.awakenLevel),p.length),p.push({equipId:c.id,awakenLevel:c.awakenLevel,acAdvanced:acAdvanced(t.acquiredTalentPicks,c.weaponForm,s),rawBase:Float64Array.from(e,attr=>c.base.find(b=>b.attr===attr)?.value||0),starMultiplier:1+pt(c,f),baseBonusMultiplier:Float64Array.from(e,attr=>(t.talents?.[c.weaponForm]?.[attr]||0)/E+(awEffects(c,t.awaken?.[c.id]||0).baseBonus[attr]||0)/E),weaponForm:c.weaponForm,globalBuffs:awEffects(c,t.awaken?.[c.id]||0).globalBuffs,element:c.element,elementBit:1<<c.element,base:h,selfBuffs:b,adjBuffs:m})}const d=Float64Array.from(i);if(t.kind===\"weighted\"&&t.weights)for(const[c,h]of Object.entries(t.weights)){const f=s.get(Number(c));if(f===void 0)throw new Error(`权重指定了未知属性 ${c}`);d[f]=h}return{attrIds:e,attrIndex:s,scale:r,nPower:i,profiles:p,hasGlobal:p.some(profile=>profile.globalBuffs.length>0),equipIndexById:u,objective:{kind:t.kind,weights:d,mode:t.mode??\"linear\",critRate:t.critRate??0,productBaseCritMultiplier:laozuCalcProductBaseCritMultiplier(t),fillBonus:t.fillBonus??0},iAtk:k(s,it),iDef:k(s,rt),iHp:k(s,ct),iAtkPct:k(s,lt),iDefPct:k(s,at),iHpPct:k(s,ht),iDmgUp:k(s,ut),iCritDmg:k(s,dt),iCritRate:s.get(2009)??-1}};\nfunction awSmallBoardNeighbors(slot,neighbors){\n  const placement=this.placement[slot];\n  if(placement<0)return 0;\n  // Scan occupied neighbor cells in board order. Slot IDs 0..31 fit in one word.\n  let seen=0,count=0;\n  for(let half=0;half<2;half++){\n    const offset=half*32;\n    let cells=half===0?this.table.nbrLo[placement]&this.occLo:this.table.nbrHi[placement]&this.occHi;\n    while(cells){\n      const bit=cells&-cells;\n      cells^=bit;\n      const owner=this.owner[offset+31-Math.clz32(bit)],mark=1<<owner;\n      if((seen&mark)===0){seen|=mark;neighbors[count++]=owner;}\n    }\n  }\n  return count;\n}\nclass AwActiveAura {\n  constructor(scoring){\n    this.scoring=scoring;this.byScope=new Map;this.deltas=new Map;this.changed=new Set;\n    this.zero=new Float64Array(scoring.nAttrs);this.scratch=new Float64Array(scoring.nAttrs);\n    this.marked=new Uint8Array(scoring.slotEquip.length);this.dirty=new Int32Array(scoring.slotEquip.length);\n    this.count=0;this.batch=0;this.activeSources=0;\n    const elementMask=buffs=>buffs.reduce((bits,buff)=>bits|buff.elementMask,0);\n    this.profiles=scoring.ctx.profiles.map(profile=>{\n      const buffs=[],exclude=[];\n      for(const buff of profile.globalBuffs){\n        const attr=scoring.ctx.attrIndex.get(({2004:2001,2005:2002,2006:2003})[buff.attr]??buff.attr);\n        if(attr===undefined)continue;\n        const scope=buff.element==null?'form:'+buff.form:'element:'+buff.element;\n        buffs.push({scope,attr,value:buff.value});\n        if(!this.byScope.has(scope)){\n          this.byScope.set(scope,new Float64Array(scoring.nAttrs));\n          this.deltas.set(scope,new Float64Array(scoring.nAttrs));\n        }\n        if(buff.excludeSource&&awGlobalMatches(buff,profile))exclude.push({attr,value:buff.value});\n      }\n      return {scopes:['form:'+profile.weaponForm,'element:'+profile.element],buffs,exclude,\n        elementBit:profile.elementBit,selfMask:elementMask(profile.selfBuffs),adjacentMask:elementMask(profile.adjBuffs)};\n    });\n    // Scope arrays are created above and updated in place for the whole solve.\n    for(const data of this.profiles){\n      data.form=this.byScope.get(data.scopes[0]);\n      data.element=this.byScope.get(data.scopes[1]);\n    }\n    for(const profile of scoring.slotEquip)if(profile>=0)this.update(profile,1);\n  }\n  update(profile,direction){\n    const buffs=this.profiles[profile].buffs;\n    if(buffs.length)this.activeSources+=direction;\n    for(const buff of buffs){\n      this.byScope.get(buff.scope)[buff.attr]+=direction*buff.value;\n      this.deltas.get(buff.scope)[buff.attr]+=direction*buff.value;\n      this.changed.add(buff.scope);\n    }\n  }\n  baseFor(profile){\n    const data=this.profiles[profile],{form,element}=data;\n    if(!data.exclude.length&&(!form||!element))return form||element||this.zero;\n    this.scratch.set(form||this.zero);\n    if(element)for(let i=0;i<element.length;i++)this.scratch[i]+=element[i];\n    for(const buff of data.exclude)this.scratch[buff.attr]-=buff.value;\n    return this.scratch;\n  }\n  mark(slot){if(!this.marked[slot]){this.marked[slot]=1;this.dirty[this.count++]=slot;}}\n  dirtyNeighbors(layout,slot){\n    const list=layout.dirty, count=layout.board.neighborSlots(slot,list);\n    const source=this.profiles[layout.slotEquip[slot]];\n    // Batched or global changes retain the original slot order for floating-point summation.\n    if(this.batch||this.changed.size||source.buffs.length)return count;\n    let kept=0;\n    for(let i=0;i<count;i++){\n      const neighbor=list[i], target=this.profiles[layout.slotEquip[neighbor]];\n      if((source.adjacentMask&target.elementBit)||(target.selfMask&source.elementBit))list[kept++]=neighbor;\n    }\n    return kept;\n  }\n  reset(){\n    for(let i=0;i<this.count;i++)this.marked[this.dirty[i]]=0;\n    this.count=0;\n    for(const scope of this.changed)this.deltas.get(scope).fill(0);\n    this.changed.clear();\n  }\n  recompute(slots,count){\n    const scoring=this.scoring;\n    const queued=this.batch||this.count||this.changed.size;\n    if(queued){\n      for(let i=0;i<count;i++)this.mark(slots[i]);\n      if(this.batch)return;\n      // A remove/place move has no net aura change. Removing the last source does.\n      for(const scope of this.changed){\n        if(!this.deltas.get(scope).some(value=>value!==0))continue;\n        for(let slot=0;slot<scoring.slotEquip.length;slot++){\n          const profile=scoring.slotEquip[slot];\n          if(profile>=0&&this.profiles[profile].scopes.includes(scope))this.mark(slot);\n        }\n      }\n      slots=this.dirty;count=this.count;\n    }\n    // A single local change already supplies the affected slots in scoring order.\n    for(let i=0;i<count;i++){\n      const slot=slots[i],old=scoring.pieceScore[slot];\n      scoring.total+=scoring.recomputeSlot(slot)-old;\n    }\n    if(queued)this.reset();\n  }\n}\nfunction awAuraMove(layout,candidate,placement){\n  const previous=layout.placementOf(candidate);\n  if(previous<0)return false;\n  // The candidate can overlap its own old position, but never another piece.\n  const board=layout.board,{occLo,occHi}=layout.table;\n  if((board.occLo&~occLo[previous]&occLo[placement])|(board.occHi&~occHi[previous]&occHi[placement]))return false;\n  const aura=layout.scoring.activeAura;aura.batch++;\n  try{\n    layout.remove(candidate);\n    return layout.place(candidate,placement)?true:(layout.place(candidate,previous),false);\n  }finally{\n    aura.batch--;\n    if(!aura.batch)aura.recompute([],0);\n  }\n}\n\nclass bt{constructor(t,e,s){a(this,\"ctx\");a(this,\"board\");a(this,\"slotEquip\");a(this,\"pieceScore\");a(this,\"values\");a(this,\"total\",0);a(this,\"nAttrs\");a(this,\"nbrBuf\");a(this,\"acc\");this.ctx=t,this.board=e,this.slotEquip=s,this.nAttrs=t.attrIds.length,this.pieceScore=new Float64Array(s.length),this.values=new Float64Array(s.length*this.nAttrs),this.nbrBuf=new Int8Array(64),this.attributeRows=Array.from({length:this.slotEquip.length},(_,slot)=>{\n        const start=slot*this.nAttrs;\n        return this.values.subarray(start,start+this.nAttrs);\n      });this.activeAura=new AwActiveAura(this)}recomputeAll(){let t=0;for(let e=0;e<this.slotEquip.length;e++)t+=this.recomputeSlot(e);this.total=t;this.activeAura.reset()}recomputeSlots(t,e=t.length){this.activeAura.recompute(t,e)}collectNeighbors(t,e){return this.board.neighborSlots(t,e)}outcomeOf(t){const e=this.slotEquip[t];if(e===-1)return null;const s=t*this.nAttrs;return{slot:t,equipId:this.ctx.profiles[e].equipId,values:this.values.slice(s,s+this.nAttrs),score:this.pieceScore[t]}}recomputeSlot(t){const{ctx:e,slotEquip:s,nbrBuf:i,nAttrs:r}=this,l=t*r,p=s[t],o=this.attributeRows[t];if(p===-1)return this.values.fill(0,l,l+r),this.pieceScore[t]=0,0;const u=e.profiles[p];o.fill(0);for(const x of u.acAdvanced)o[x.attrIndex]+=x.value;const globalBase=this.activeAura.baseFor(p);const d=this.board.neighborSlots(t,i);for(const f of u.selfBuffs){let b=0;for(let m=0;m<d;m++){const y=s[i[m]];y!==-1&&(e.profiles[y].elementBit&f.elementMask)!==0&&b++}b>0&&(o[f.attrIndex]=o[f.attrIndex]+f.value*b)}for(let f=0;f<d;f++){const b=s[i[f]];if(b!==-1)for(const m of e.profiles[b].adjBuffs)(u.elementBit&m.elementMask)!==0&&(o[m.attrIndex]=o[m.attrIndex]+m.value)}const c=this.values;c[l+e.iAtk]=awBaseAttribute(u.rawBase[e.iAtk],u.starMultiplier,u.baseBonusMultiplier[e.iAtk]+(globalBase[e.iAtk]+o[e.iAtkPct])/E),c[l+e.iDef]=awBaseAttribute(u.rawBase[e.iDef],u.starMultiplier,u.baseBonusMultiplier[e.iDef]+(globalBase[e.iDef]+o[e.iDefPct])/E),c[l+e.iHp]=awBaseAttribute(u.rawBase[e.iHp],u.starMultiplier,u.baseBonusMultiplier[e.iHp]+(globalBase[e.iHp]+o[e.iHpPct])/E);let h=this.scoreValues(c,l);if(e.objective.fillBonus!==0){const f=this.board.placement[t],b=this.board.cellsOfPlacement(f);h+=e.objective.fillBonus*b}return this.pieceScore[t]=h,h}scoreValues(t,e){const{ctx:s,nAttrs:o}=this,{weights:i,kind:r,mode:l,critRate:p}=s.objective;if(r===\"weighted\"&&l===\"product\"){const d=t[e+s.iAtk],c=t[e+s.iDmgUp],h=t[e+s.iCritDmg],f=d*(1+c/E)*(1+Math.min(1,Math.max(0,p+(s.iCritRate<0?0:t[e+s.iCritRate]/E)))*(s.objective.productBaseCritMultiplier-1+h/E));let b=i[s.iAtk]*f;for(let m=0;m<o;m++)m===s.iAtk||m===s.iDmgUp||m===s.iCritDmg||m===s.iCritRate||(b+=t[e+m]*s.scale[m]*i[m]);return b}let u=0;for(let d=0;d<o;d++)u+=t[e+d]*s.scale[d]*i[d];return u}}const yt=(n,t,e,s)=>awInstanceCandidates(n,t,e,s),g=-1;class St{constructor(t,e,s,o=42){a(this,\"board\");a(this,\"scoring\");a(this,\"table\");a(this,\"candidates\");a(this,\"slotCandidate\");a(this,\"candidateSlot\");a(this,\"slotEquip\");a(this,\"freeSlots\");a(this,\"dirty\",new Int8Array(128));a(this,\"nbrBuf\",new Int8Array(64));this.table=e,this.candidates=s,this.board=new ot(e,o),this.slotCandidate=new Int32Array(o).fill(g),this.candidateSlot=new Int32Array(s.length).fill(g),this.slotEquip=new Int32Array(o).fill(-1),this.scoring=new bt(t,this.board,this.slotEquip),this.freeSlots=[];for(let i=o-1;i>=0;i--)this.freeSlots.push(i)}get total(){return this.scoring.total}isPlaced(t){return this.candidateSlot[t]!==g}placementOf(t){const e=this.candidateSlot[t];return e===g?g:this.board.placement[e]}placedCandidates(){const t=[];for(let e=0;e<this.candidateSlot.length;e++)this.candidateSlot[e]!==g&&t.push(e);return t}unplacedCandidates(){const t=[];for(let e=0;e<this.candidateSlot.length;e++)this.candidateSlot[e]===g&&t.push(e);return t}canPlace(t){return this.board.canPlace(t)}place(t,e){if(this.candidateSlot[t]!==g||!this.board.canPlace(e))return!1;const s=this.freeSlots.pop();if(s===void 0)return!1;this.board.place(s,e),this.slotCandidate[s]=t,this.candidateSlot[t]=s,this.slotEquip[s]=this.candidates[t].equipIndex;this.scoring.activeAura.update(this.slotEquip[s],1);let o=this.scoring.activeAura.dirtyNeighbors(this,s);return this.dirty[o++]=s,this.scoring.recomputeSlots(this.dirty,o),!0}remove(t){const e=this.candidateSlot[t];if(e===g)return g;const s=this.board.placement[e];let o=this.scoring.activeAura.dirtyNeighbors(this,e);return this.dirty[o++]=e,this.board.remove(e),this.slotCandidate[e]=g,this.candidateSlot[t]=g,this.scoring.activeAura.update(this.slotEquip[e],-1),this.slotEquip[e]=-1,this.freeSlots.push(e),this.scoring.recomputeSlots(this.dirty,o),s}move(t,e){return awAuraMove(this,t,e)}recomputeAll(){this.scoring.recomputeAll()}snapshot(){const t=this.placedCandidates(),e=new Int32Array(t.length*2);for(let s=0;s<t.length;s++)e[s*2]=t[s],e[s*2+1]=this.placementOf(t[s]);return e}restore(t){for(const e of this.placedCandidates())this.remove(e);for(let e=0;e<t.length;e+=2)this.place(t[e],t[e+1])}clear(){for(const t of this.placedCandidates())this.remove(t)}}const D=n=>{let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},w=(n,t)=>Math.floor(n()*t)%t,Y=(n,t)=>{for(let e=t.length-1;e>0;e--){const s=w(n,e+1),o=t[e];t[e]=t[s],t[s]=o}return t},R=()=>typeof performance<\"u\"?performance.now():Date.now(),It=4e5,gt=6e4,Mt=1e4,wt=1000003,kt=10,Ct=n=>{const t=new Map;for(const[e,s]of n.byShape){const o=new Map;for(let i=s.start;i<s.end;i++)o.set(A(n.anchorRow[i],n.anchorCol[i]),i);t.set(e,o)}return t},_=(n,t,e=Number.POSITIVE_INFINITY)=>{const{layout:s,table:o,candidates:i,rng:r}=n,l=o.byShape.get(i[t].shapeId);if(!l)return[-1,0];const p=s.total;let u=-1,d=Number.NEGATIVE_INFINITY;const c=l.end-l.start,h=c>e?Math.ceil(c/e):1,f=h>1?w(r,h):0;for(let b=f;b<c;b+=h){const m=l.start+b;if(!s.canPlace(m)||!s.place(t,m))continue;const y=s.total-p;s.remove(t),(y>d||y===d&&r()<.3)&&(d=y,u=m)}return[u,u===-1?0:d]},x=(n,t)=>{for(const e of t){if(n.layout.isPlaced(e))continue;const[s]=_(n,e,64);s>=0&&n.layout.place(e,s)}},At=n=>{const{layout:t,table:e,candidates:s}=n,o=new Float64Array(s.length);for(let i=0;i<s.length;i++){const r=e.byShape.get(s[i].shapeId);!r||r.end===r.start||t.place(i,r.start)&&(o[i]=t.total,t.remove(i))}return o},L=[{weight:40,apply:n=>{const t=n.layout.placedCandidates();if(t.length===0)return null;const e=t[w(n.rng,t.length)],s=n.table.byShape.get(n.candidates[e].shapeId),o=n.layout.placementOf(e),i=s.start+w(n.rng,s.end-s.start);return i===o||!n.layout.move(e,i)?null:()=>{n.layout.move(e,o)}}},{weight:15,apply:n=>{const t=n.layout.placedCandidates();if(t.length<2)return null;const e=t[w(n.rng,t.length)],s=t[w(n.rng,t.length)];if(e===s)return null;const o=n.layout.placementOf(e),i=n.layout.placementOf(s),r=A(n.table.anchorRow[o],n.table.anchorCol[o]),l=A(n.table.anchorRow[i],n.table.anchorCol[i]),p=n.anchorIndex.get(n.candidates[e].shapeId)?.get(l),u=n.anchorIndex.get(n.candidates[s].shapeId)?.get(r);return p===void 0||u===void 0?null:(n.layout.remove(e),n.layout.remove(s),n.layout.place(e,p)&&n.layout.place(s,u)?()=>{n.layout.remove(e),n.layout.remove(s),n.layout.place(e,o),n.layout.place(s,i)}:(n.layout.remove(e),n.layout.remove(s),n.layout.place(e,o),n.layout.place(s,i),null))}},{weight:14,apply:n=>{const t=n.layout.placedCandidates(),e=n.layout.unplacedCandidates();if(t.length===0||e.length===0)return null;const s=t[w(n.rng,t.length)],o=e[w(n.rng,e.length)],i=n.layout.remove(s),[r]=_(n,o,24);return r>=0&&n.layout.place(o,r)?()=>{n.layout.remove(o),n.layout.place(s,i)}:(n.layout.place(s,i),null)}},{weight:10,apply:n=>{const t=n.layout.unplacedCandidates();if(t.length===0)return null;const e=t[w(n.rng,t.length)],[s]=_(n,e,24);return s<0||!n.layout.place(e,s)?null:()=>{n.layout.remove(e)}}},{weight:6,apply:n=>{const t=n.layout.placedCandidates();if(t.length===0)return null;const e=t[w(n.rng,t.length)],s=n.layout.remove(e);return()=>{n.layout.place(e,s)}}},{weight:15,apply:n=>{const t=n.layout.placedCandidates();if(t.length<2)return null;const e=n.layout.snapshot(),s=2+w(n.rng,Math.min(4,t.length-1)),o=Y(n.rng,[...t]).slice(0,s);for(const r of o)n.layout.remove(r);const i=Y(n.rng,[...o,...n.layout.unplacedCandidates()]);return x(n,i),()=>{n.layout.restore(e)}}}],Tt=L.reduce((n,t)=>n+t.weight,0),Et=n=>{let t=n()*Tt;for(const e of L)if(t-=e.weight,t<=0)return e.apply;return L[0].apply},Pt=15e3,vt=192,Bt=40;\nfunction laozuSearchPopcount(value){\n  value-=value>>>1&0x55555555;\n  value=(value&0x33333333)+(value>>>2&0x33333333);\n  return ((value+(value>>>4)&0x0f0f0f0f)*0x01010101)>>>24;\n}\nfunction laozuSearchNoop(){return null;}\nfunction laozuSearchRestart(solver,chunk,initialize){\n  if(chunk%2&&solver.bestSnap&&solver.bestSnap.length){\n    solver.layout.restore(solver.bestSnap);\n    solver.layout.recomputeAll();\n  }else{\n    solver.layout.clear();initialize();\n  }\n}\nfunction laozuSearchRepack(solver,net=false){\n  const layout=solver.layout,table=solver.table,rng=solver.eng.rng;\n  const now=()=>typeof performance!=='undefined'?performance.now():Date.now();\n  const deadline=now()+2;\n  let nodes=0;\n  const stopped=()=>solver.stopRequested||!solver.running||(!solver.byIterations&&solver.elapsedMs()>=solver.budgetMs-8);\n  const cancelled=()=>stopped()||(!solver.byIterations&&now()>=deadline);\n  if(cancelled())return null;\n  const placed=layout.placedCandidates();\n  if(placed.length<2)return null;\n  const snapshot=layout.snapshot(),originalTotal=layout.total;\n  const restore=()=>{layout.restore(snapshot);layout.recomputeAll();};\n  let best=null,bestGain=-Infinity,applied=false,mutated=false;\n  const seen=new Set();\n  try{\n  // Compare a bounded set of complete repairs from the same original board.\n  // Half the calls still take the original first proposal for exploration.\n  for(let round=0;round<(net?2:1)&&!cancelled();round++){\n  solver.netGroupRound=net?round:-1;\n  const nodeLimit=net?Math.min(2048,nodes+1024):2048;\n  const groupDeadline=net&&round===0?Math.min(deadline,now()+.8):deadline;\n  const groupExpired=()=>cancelled()||(net&&!solver.byIterations&&now()>=groupDeadline);\n  let complete=0;\n  const count=Math.min(placed.length,6+Math.floor(rng()*3)),selected=laozuCoreRegion(solver,placed,count)||[placed[Math.floor(rng()*placed.length)]];\n  // Grow a connected region. Work only with masks until a complete packing\n  // is found: an incomplete repair would lose the full-board fill bonus.\n  while(selected.length<count){\n    const next=placed.filter(c=>!selected.includes(c)&&selected.some(d=>{\n      const a=layout.placementOf(c),b=layout.placementOf(d);\n      return (table.occLo[a]&table.nbrLo[b]|table.occHi[a]&table.nbrHi[b])!==0;\n    }));\n    if(!next.length)break;\n    selected.push(next[Math.floor(rng()*next.length)]);\n  }\n  let regionLo=0,regionHi=0;\n  for(const c of selected){const p=layout.placementOf(c);regionLo|=table.occLo[p];regionHi|=table.occHi[p];}\n  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};\n  const options=new Map(selected.map(c=>{\n    const range=table.byShape.get(solver.candidates[c].shapeId),positions=[];\n    if(range)for(let p=range.start;p<range.end;p++)if((table.occLo[p]&~regionLo|table.occHi[p]&~regionHi)===0)positions.push(p);\n    return [c,shuffle(positions)];\n  }));\n  const signature=entries=>entries.map(([c,p])=>[solver.candidates[c].equipIndex,p]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x.join(':')).join(',');\n  const original=signature(selected.map(c=>[c,layout.placementOf(c)])),chosen=new Map();\n  const originalEntries=selected.map(c=>[c,layout.placementOf(c)]);\n  function evaluate(){\n    const key=signature(Array.from(chosen));\n    if(key===original||seen.has(key))return;\n    seen.add(key);complete++;\n    try{\n      mutated=true;\n      for(const c of selected)layout.remove(c);\n      for(const [c,p]of chosen)if(!layout.place(c,p))return;\n      layout.recomputeAll();\n      // Full-board delta includes recipients outside this group, active\n      // global auras and the objective's nonlinear terms.\n      const gain=layout.total-originalTotal;\n      if(gain>bestGain+1e-6){bestGain=gain;best=layout.snapshot();}\n    }finally{\n      for(const c of selected)layout.remove(c);\n      for(const [c,p]of originalEntries)layout.place(c,p);\n      layout.recomputeAll();\n      mutated=false;\n    }\n  }\n  function search(todo,lo,hi){\n    if(++nodes>nodeLimit||complete>=(net?2:1)||groupExpired())return false;\n    if(!todo.length){\n      if(signature(Array.from(chosen))===original)return false;\n      if(!net)return true;\n      evaluate();return false;\n    }\n    let pick=-1,legal=null;\n    for(const c of todo){\n      const available=options.get(c).filter(p=>(table.occLo[p]&lo|table.occHi[p]&hi)===0);\n      if(!available.length)return false;\n      if(legal===null||available.length<legal.length){pick=c;legal=available;}\n    }\n    const rest=todo.filter(c=>c!==pick);\n    for(const p of laozuCoreOptions(solver,pick,legal,chosen,selected)){\n      chosen.set(pick,p);\n      if(search(rest,lo|table.occLo[p],hi|table.occHi[p]))return true;\n      chosen.delete(pick);\n      if(nodes>=nodeLimit||complete>=(net?2:1)||groupExpired())break;\n    }\n    return false;\n  }\n  const found=search(shuffle(selected.slice()),0,0);\n  if(net)continue;\n  if(!found||cancelled())return null;\n    mutated=true;\n    for(const c of selected){layout.remove(c);if(cancelled())return null;}\n    for(const [c,p]of chosen)if(cancelled()||!layout.place(c,p))return null;\n    if(cancelled())return null;\n    layout.recomputeAll();applied=true;\n    return restore;\n  }\n  if(!best||stopped())return null;\n  mutated=true;layout.restore(best);layout.recomputeAll();applied=true;\n  return restore;\n  }finally{solver.netGroupRound=-1;if(!applied&&mutated)restore();}\n}\nfunction laozuSearchPick(rng,layout,usableCells,moves,original,solver){\n  // Keep the original 100-part draw and cooling step. Reweighting the useful\n  // moves would change how many effective proposals run at each temperature.\n  const move=original(rng);\n  const board=layout.board;\n  const full=laozuSearchPopcount(board.occLo)+laozuSearchPopcount(board.occHi)===usableCells;\n  // Periodically propose a complete six-to-eight-piece repacking. The same\n  // annealing acceptance rule can cross equal-score and downhill layouts;\n  // the global best snapshot remains the result floor.\n  if(full&&solver&&(solver.iterations&1023)===0)return ()=>laozuSearchRepack(solver,(solver.iterations&2048)===0);\n  if(move!==moves[0].apply&&move!==moves[3].apply)return move;\n  // A completely occupied fixed-orientation board cannot accept either a\n  // translated single piece or an extra piece. Skip the failed mutation only.\n  return full?laozuSearchNoop:move;\n}\nfunction laozuSearchPolish(solver){\n  if(!solver.running||solver.stopRequested||!solver.layout||!solver.table)return;\n  const now=()=>typeof performance!=='undefined'?performance.now():Date.now();\n  const remaining=solver.byIterations?8:Math.max(0,solver.budgetMs-solver.elapsedMs());\n  if(remaining<=0)return;\n  const deadline=now()+Math.min(8,remaining),layout=solver.layout,table=solver.table;\n  let attempts=0,evaluations=0;\n  const expired=()=>solver.stopRequested||attempts>=4096||evaluations>=128||now()>=deadline;\n  // Preserve the old positive-gain insertion cleanup, but bound its work.\n  for(const candidate of layout.unplacedCandidates()){\n    if(expired())break;\n    const range=table.byShape.get(solver.candidates[candidate].shapeId);\n    if(!range)continue;\n    let best=-1,bestScore=layout.total,bestFilled=laozuCalcFilled(layout);\n    for(let place=range.start;place<range.end&&!expired();place++){\n      attempts++;\n      if(!layout.place(candidate,place))continue;\n      evaluations++;\n      if(laozuCalcBetter(solver,layout.total,laozuCalcFilled(layout),bestScore,bestFilled)){best=place;bestScore=layout.total;bestFilled=laozuCalcFilled(layout);}\n      layout.remove(candidate);\n    }\n    if(best>=0)layout.place(candidate,best);\n  }\n  const placed=layout.placedCandidates(),pairs=[];\n  for(let i=0;i<placed.length;i++)for(let j=i+1;j<placed.length;j++)pairs.push([placed[i],placed[j]]);\n  if(!pairs.length)return;\n  // Rotate the starting pair so repeated chunks do not always inspect the\n  // same prefix. Candidate IDs, and thus each copy's awakening, stay intact.\n  const start=(solver.localPairCursor||0)%pairs.length;\n  for(let offset=0;offset<pairs.length&&!expired();offset++){\n    const pairIndex=(start+offset)%pairs.length,[first,second]=pairs[pairIndex];\n    solver.localPairCursor=(pairIndex+1)%pairs.length;\n    const rangeA=table.byShape.get(solver.candidates[first].shapeId),rangeB=table.byShape.get(solver.candidates[second].shapeId);\n    if(!rangeA||!rangeB)continue;\n    let bestA=layout.placementOf(first),bestB=layout.placementOf(second),bestScore=layout.total;\n    layout.remove(first);layout.remove(second);\n    try{\n      for(let placeA=rangeA.start;placeA<rangeA.end&&!expired();placeA++){\n        attempts++;\n        if(!layout.place(first,placeA))continue;\n        for(let placeB=rangeB.start;placeB<rangeB.end&&!expired();placeB++){\n          attempts++;\n          if(!layout.place(second,placeB))continue;\n          evaluations++;\n          if(layout.total>bestScore+1e-6){bestA=placeA;bestB=placeB;bestScore=layout.total;}\n          layout.remove(second);\n        }\n        layout.remove(first);\n      }\n    }finally{\n      // Even a cancelled or time-limited partial enumeration restores both\n      // physical copies, retaining only an actually evaluated improvement.\n      layout.remove(first);layout.remove(second);\n      layout.place(first,bestA);layout.place(second,bestB);\n    }\n  }\n}\n\n\nfunction laozuCoreGuide(solver){\n  if(solver.coreGuide!==undefined)return solver.coreGuide;\n  solver.coreGuide=null;\n  const candidates=solver.candidates,table=solver.table,layout=solver.layout;\n  if(!layout||!table||candidates.length<2||candidates.length>64)return null;\n  const ctx=layout.scoring.ctx,n=candidates.length,weights=new Float64Array(n*n),cache=new Map();\n  // Isolated pair gains are only a ranking heuristic. Global auras and\n  // multiplicative objectives can change them in a complete layout.\n  function received(a,b){\n    const values=new Float64Array(ctx.attrIds.length);for(const x of a.acAdvanced)values[x.attrIndex]+=x.value;\n    if(b){\n      for(const buff of a.selfBuffs)if(buff.elementMask&b.elementBit)values[buff.attrIndex]+=buff.value;\n      for(const buff of b.adjBuffs)if(buff.elementMask&a.elementBit)values[buff.attrIndex]+=buff.value;\n      for(const buff of b.globalBuffs)if(awGlobalMatches(buff,a)){const index=ctx.attrIndex.get(buff.attr);if(index!==undefined)values[index]+=buff.value;}\n    }\n    for(const [attr,pct]of [[ctx.iAtk,ctx.iAtkPct],[ctx.iDef,ctx.iDefPct],[ctx.iHp,ctx.iHpPct]]){\n      values[attr]=awBaseAttribute(a.rawBase[attr],a.starMultiplier,a.baseBonusMultiplier[attr]+values[pct]/10000);\n    }\n    return layout.scoring.scoreValues(values,0);\n  }\n  const profiles=candidates.map(c=>ctx.profiles[c.equipIndex]),solo=profiles.map(p=>received(p,null)),potential=new Float64Array(n);\n  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){\n    const key=candidates[i].equipIndex+':'+candidates[j].equipIndex;\n    let gain=cache.get(key);\n    if(gain===undefined){gain=Math.max(0,received(profiles[i],profiles[j])+received(profiles[j],profiles[i])-solo[i]-solo[j]);cache.set(key,gain);}\n    weights[i*n+j]=weights[j*n+i]=gain;potential[i]+=gain;potential[j]+=gain;\n  }\n  const cores=Array.from({length:n},(_,i)=>i).filter(i=>potential[i]>1e-6&&(profiles[i].selfBuffs.length||candidates[i].cells>1&&profiles[i].adjBuffs.length)).sort((a,b)=>potential[b]-potential[a]||a-b).slice(0,4);\n  if(!potential.some(value=>value>1e-6))return null;\n  const byCell=Array.from({length:42},()=>[]),positions=candidates.map(c=>{\n    const range=table.byShape.get(c.shapeId),out=[];\n    if(range)for(let p=range.start;p<range.end;p++)out.push(p);\n    return out;\n  });\n  let targetLo=0,targetHi=0;\n  for(let i=0;i<n;i++)for(const p of positions[i]){\n    targetLo|=table.occLo[p];targetHi|=table.occHi[p];\n    for(let k=table.cellStart[p];k<table.cellStart[p+1];k++)byCell[table.cells[k]].push([i,p]);\n  }\n  return solver.coreGuide={n,weights,potential,cores,positions,byCell,targetLo,targetHi};\n}\nfunction laozuCoreTouch(table,a,b){return (table.occLo[a]&table.nbrLo[b]|table.occHi[a]&table.nbrHi[b])!==0;}\nfunction laozuCoreSeed(solver,initialize){\n  // Keep the ordinary greedy construction as a concrete fallback. New seeds\n  // may only replace it after full scoring; partial searches are never used.\n  initialize();\n  const guide=laozuCoreGuide(solver);\n  if(!guide||!guide.cores.length||solver.stopRequested)return;\n  const table=solver.table,layout=solver.layout,rng=solver.eng.rng,now=()=>typeof performance!=='undefined'?performance.now():Date.now();\n  const start=now(),allowance=solver.byIterations?12:Math.max(0,Math.min(12,solver.budgetMs-solver.elapsedMs()-8));\n  if(allowance<=0)return;\n  const initial=layout.snapshot();let best=initial,bestScore=layout.total,bestFilled=laozuCalcFilled(layout),nodes=0,complete=0;\n  const expired=()=>solver.stopRequested||nodes>=2400||(!solver.byIterations&&now()-start>=allowance);\n  const {n,weights,cores,positions,byCell,targetLo,targetHi}=guide;\n  if(laozuSearchPopcount(targetLo)+laozuSearchPopcount(targetHi)!==solver.usableCells)return;\n  const fits=(p,lo,hi)=>(table.occLo[p]&lo|table.occHi[p]&hi)===0;\n  function rank(entries,lo,hi){\n    let score=0;const used=new Set(entries.map(e=>e[0]));\n    for(let i=0;i<entries.length;i++){\n      const [c,p]=entries[i];\n      for(let j=0;j<i;j++)if(laozuCoreTouch(table,p,entries[j][1]))score+=weights[c*n+entries[j][0]];\n      const possible=[];\n      for(let j=0;j<n;j++)if(!used.has(j)&&weights[c*n+j]>0){\n        for(const q of positions[j])if(fits(q,lo,hi)&&laozuCoreTouch(table,p,q)){possible.push(weights[c*n+j]);break;}\n      }\n      // A neighboring item needs at least one distinct free boundary cell.\n      // The remaining inventory/shape conflicts are checked by full packing.\n      const boundary=laozuSearchPopcount(table.nbrLo[p]&targetLo&~lo)+laozuSearchPopcount(table.nbrHi[p]&targetHi&~hi);\n      possible.sort((a,b)=>b-a);for(let j=0;j<Math.min(boundary,possible.length);j++)score+=possible[j];\n    }\n    return score;\n  }\n  try{\n    let beam=[{entries:[],lo:0,hi:0,rank:0}];\n    // Keep several different core skeletons, rather than locking a single\n    // red-item maximum. Jitter diversifies different cold starts.\n    // Alternate a joint multi-element skeleton with the strongest pair. Other\n    // cores stay movable during completion, including gold adjacency anchors.\n    const first=cores[0],different=cores.find(c=>layout.scoring.ctx.profiles[solver.candidates[c].equipIndex].element!==layout.scoring.ctx.profiles[solver.candidates[first].equipIndex].element);\n    const anchors=[first,solver.chunkIndex%3===0&&different!==undefined?different:cores[1]].filter(c=>c!==undefined);\n    for(const c of anchors){\n      const next=[],seen=new Set();\n      for(const state of beam)for(const p of positions[c]){\n        if(expired())break;\n        if(!fits(p,state.lo,state.hi))continue;\n        const entries=state.entries.concat([[c,p]]),lo=state.lo|table.occLo[p],hi=state.hi|table.occHi[p];\n        const key=entries.map(([i,q])=>solver.candidates[i].equipIndex+':'+q).sort().join(',');\n        if(seen.has(key))continue;seen.add(key);\n        const value=rank(entries,lo,hi);nodes++;\n        next.push({entries,lo,hi,rank:value*(.94+.12*rng())});\n      }\n      if(expired()||!next.length)break;\n      next.sort((a,b)=>b.rank-a.rank);beam=next.slice(0,6);\n    }\n    const used=new Uint8Array(n),chosen=[];\n    function fill(lo,hi){\n      if(expired())return false;nodes++;\n      if(lo===targetLo&&hi===targetHi)return true;\n      let options=null;\n      for(let cell=0;cell<42;cell++){\n        const occupied=cell<32?(lo&(1<<cell)):(hi&(1<<(cell-32))),target=cell<32?(targetLo&(1<<cell)):(targetHi&(1<<(cell-32)));\n        if(occupied||!target)continue;\n        const available=[],seen=new Set();\n        for(const pair of byCell[cell]){\n          const [c,p]=pair;\n          if(used[c]||!fits(p,lo,hi))continue;\n          const key=solver.candidates[c].equipIndex*table.count+p;\n          if(seen.has(key))continue;\n          seen.add(key);available.push(pair);\n          // The first cell with the fewest legal placements wins ties.\n          // Once this cell ties it, the remaining placements cannot change the choice.\n          if(options&&available.length>=options.length)break;\n        }\n        if(!available.length)return false;\n        if(options===null||available.length<options.length)options=available;\n        if(options.length===1)break;\n      }\n      if(!options)return false;\n      const ranked=options.map(([c,p])=>{\n        let gain=0;for(const [d,q]of chosen)if(laozuCoreTouch(table,p,q))gain+=weights[c*n+d];\n        return {c,p,rank:gain*(.9+.2*rng())+rng()};\n      }).sort((a,b)=>b.rank-a.rank);\n      for(const {c,p}of ranked){\n        used[c]=1;chosen.push([c,p]);\n        if(fill(lo|table.occLo[p],hi|table.occHi[p]))return true;\n        chosen.pop();used[c]=0;if(expired())break;\n      }\n      return false;\n    }\n    for(const state of beam){\n      if(expired())break;\n      used.fill(0);chosen.length=0;for(const pair of state.entries){used[pair[0]]=1;chosen.push(pair);}\n      if(!fill(state.lo,state.hi))continue;\n      layout.clear();let valid=true;\n      for(const [c,p]of chosen)if(!layout.place(c,p)){valid=false;break;}\n      if(!valid)continue;\n      layout.recomputeAll();complete++;\n      if(laozuCalcBetter(solver,layout.total,laozuCalcFilled(layout),bestScore,bestFilled)){bestScore=layout.total;bestFilled=laozuCalcFilled(layout);best=layout.snapshot();}\n    }\n  }finally{\n    layout.restore(best);layout.recomputeAll();\n    solver.coreSeedStats={calls:(solver.coreSeedStats?.calls||0)+1,complete:(solver.coreSeedStats?.complete||0)+complete,nodes:(solver.coreSeedStats?.nodes||0)+nodes};\n  }\n}\nfunction laozuCoreInitialize(solver,initialize){\n  const now=()=>typeof performance!=='undefined'?performance.now():Date.now(),start=now();\n  laozuCoreSeed(solver,initialize);\n  // Constructor work otherwise lies outside the solver's timed budget.\n  if(!solver.byIterations)solver.consumedMs+=Math.max(0,now()-start);\n}\nfunction laozuCoreRestart(solver,chunk,initialize){\n  if(chunk%4===3&&solver.bestSnap&&solver.bestSnap.length){solver.layout.restore(solver.bestSnap);solver.layout.recomputeAll();}\n  else{solver.layout.clear();if(chunk%4===2)initialize();else laozuCoreSeed(solver,initialize);}\n}\nfunction laozuCoreRegion(solver,placed,count){\n  const guide=laozuCoreGuide(solver),rng=solver.eng.rng,table=solver.table,layout=solver.layout;\n  solver.coreGuidedRepack=false;\n  if(!guide||rng()>=.65)return null;\n  // The second net-gain trial can start from supports or recipients too.\n  // The first trial and ordinary exploration retain the core preference.\n  const all=solver.netGroupRound===1;\n  const cores=all?placed.filter(c=>guide.potential[c]>1e-6):guide.cores.filter(c=>layout.isPlaced(c));if(!cores.length)return null;\n  solver.coreGuidedRepack=true;\n  function weighted(list,value){\n    const ws=list.map(c=>Math.max(1,value(c))),sum=ws.reduce((a,b)=>a+b,0);let pick=rng()*sum;\n    for(let i=0;i<list.length;i++){pick-=ws[i];if(pick<=0)return list[i];}return list[list.length-1];\n  }\n  const core=weighted(cores,c=>{\n    let actual=0;for(const d of placed)if(d!==c&&laozuCoreTouch(table,layout.placementOf(c),layout.placementOf(d)))actual+=guide.weights[c*guide.n+d];\n    return Math.max(1,guide.potential[c]-actual);\n  }),selected=[core];\n  // Include one valuable missing neighbor even when it is in another region.\n  const missing=placed.filter(d=>d!==core&&guide.weights[core*guide.n+d]>0&&!laozuCoreTouch(table,layout.placementOf(core),layout.placementOf(d)));\n  if(missing.length)selected.push(weighted(missing,d=>guide.weights[core*guide.n+d]));\n  while(selected.length<count){\n    const next=placed.filter(c=>!selected.includes(c)&&selected.some(d=>laozuCoreTouch(table,layout.placementOf(c),layout.placementOf(d))));\n    if(!next.length)break;\n    selected.push(weighted(next,c=>1+(all?selected.reduce((sum,d)=>sum+guide.weights[d*guide.n+c],0):guide.weights[core*guide.n+c])));\n  }\n  return selected;\n}\nfunction laozuCoreOptions(solver,c,legal,chosen,selected){\n  if(!solver.coreGuidedRepack||!solver.coreGuide)return legal;\n  const guide=solver.coreGuide,table=solver.table,rng=solver.eng.rng;\n  const fixed=solver.layout.placedCandidates().filter(d=>!selected.includes(d)).map(d=>[d,solver.layout.placementOf(d)]);\n  const neighbors=fixed.concat(Array.from(chosen));\n  return legal.map(p=>{\n    let gain=0;for(const [d,q]of neighbors)if(d!==c&&laozuCoreTouch(table,p,q))gain+=guide.weights[c*guide.n+d];\n    return {p,rank:gain*(.9+.2*rng())+rng()};\n  }).sort((a,b)=>b.rank-a.rank).map(entry=>entry.p);\n}\n\n\nfunction laozuCalcProductBaseCritMultiplier(objective){\n  const value=objective?.productBaseCritMultiplier;\n  // Missing API fields keep the historical preference model. UI state owns\n  // the explicit migration and chooses two for newly created configurations.\n  if(value===undefined)return 1;\n  if(value!==1&&value!==2)throw new Error('基础暴击倍率口径只能为 1 或 2');\n  return value;\n}\nfunction laozuCalcHoldings(catalog,holdings){\n  if(!Array.isArray(holdings))throw new Error('持有清单必须是数组');\n  const equips=new Map(catalog.equips.map(eq=>[eq.id,eq])),counts=new Map();\n  for(const holding of holdings){\n    if(!holding||!Number.isInteger(holding.equipId)||!equips.has(holding.equipId))throw new Error('持有清单引用了不存在的法宝');\n    if(!Number.isSafeInteger(holding.count)||holding.count<0||holding.count>99)throw new Error('每种法宝的持有数量必须是 0–99 的整数');\n    const count=(counts.get(holding.equipId)||0)+holding.count;\n    if(count>99)throw new Error('每种法宝的合计持有数量不能超过 99');\n    counts.set(holding.equipId,count);\n  }\n  return counts;\n}\n// Compiling only owned equipment preserves catalog order and per-copy profiles.\nfunction laozuCalcOwnedCatalog(catalog,holdings){\n  const counts=laozuCalcHoldings(catalog,holdings);\n  return {attrs:catalog.attrs,skills:catalog.skills,equips:catalog.equips.filter(equip=>counts.get(equip.id)>0)};\n}\nfunction laozuCalcObjective(objective){\n  // The fill flag is retained on the solver, but never added to real scores.\n  // The best-result tuple below gives occupancy an exact, unbounded priority.\n  return {...(objective||{kind:'power'}),fillBonus:0};\n}\nfunction laozuCalcFilled(layout){\n  return laozuSearchPopcount(layout.board.occLo)+laozuSearchPopcount(layout.board.occHi);\n}\nfunction laozuCalcSnapshotFilled(solver,snapshot){\n  let filled=0;\n  for(let i=1;i<snapshot.length;i+=2)filled+=solver.table.cellStart[snapshot[i]+1]-solver.table.cellStart[snapshot[i]];\n  return filled;\n}\nfunction laozuCalcBetter(solver,score,filled,previousScore,previousFilled){\n  if(!Number.isFinite(score))return false;\n  if(!Number.isFinite(previousScore))return true;\n  return solver.fillBonus>0&&filled!==previousFilled?filled>previousFilled:score>previousScore;\n}\nfunction laozuCalcRecord(solver){\n  const layout=solver.layout,score=layout.total,filled=laozuCalcFilled(layout);\n  const chunkFilled=solver.chunkBestFilled??laozuCalcSnapshotFilled(solver,solver.chunkBestSnap);\n  const chunkBetter=laozuCalcBetter(solver,score,filled,solver.chunkBestScore,chunkFilled);\n  const bestBetter=laozuCalcBetter(solver,score,filled,solver.bestScore,solver.bestStats.filledCells);\n  if(!chunkBetter&&!bestBetter)return;\n  const snapshot=layout.snapshot();\n  if(chunkBetter){solver.chunkBestScore=score;solver.chunkBestFilled=filled;solver.chunkBestSnap=snapshot;}\n  if(bestBetter){\n    solver.bestScore=score;solver.bestSnap=snapshot;solver.captureBestStats();\n    const ms=solver.elapsedMs();solver.recordMilestone(ms);\n    solver.history.push({ms,score,filledCells:filled});solver.chunkImproved=true;\n  }\n}\nfunction laozuCalcAnnealDelta(solver,beforeScore,beforeFilled,afterScore,afterFilled){\n  const delta=afterScore-beforeScore;\n  if(!(solver.fillBonus>0)||beforeFilled===afterFilled)return delta;\n  // Search is allowed to pass through holes. This bounded temperature-scaled\n  // bias affects only the walk, never the exact ordering of retained results.\n  const scale=Math.max(Number.MIN_VALUE,solver.T0);\n  return Math.max(-scale,Math.min(scale,delta))+(afterFilled-beforeFilled)*scale*.25;\n}\n\nclass Rt{constructor(t,e){a(this,\"seed\");a(this,\"budgetMs\");a(this,\"usableCells\");a(this,\"candidateCount\");a(this,\"prunedCount\");a(this,\"candidates\");a(this,\"table\");a(this,\"layout\");a(this,\"eng\");a(this,\"byIterations\");a(this,\"totalWork\");a(this,\"T0\");a(this,\"T1\");a(this,\"bestScore\",0);a(this,\"fillBonus\");a(this,\"bestSnap\",new Int32Array(0));a(this,\"bestStats\",{atk:0,def:0,hp:0,filledCells:0});a(this,\"milestones\",[]);a(this,\"thread\");a(this,\"history\",[]);a(this,\"iterations\",0);a(this,\"consumedMs\",0);a(this,\"runningSince\",0);a(this,\"running\",!1);a(this,\"stopRequested\",!1);a(this,\"finished\");a(this,\"chunkSize\");a(this,\"soloOrder\",[]);a(this,\"chunkIndex\",0);a(this,\"chunkStartIter\",0);a(this,\"chunkIters\",0);a(this,\"chunkBestScore\",0);a(this,\"chunkBestSnap\",new Int32Array(0));a(this,\"chunkImproved\",!1);a(this,\"dryChunks\",0);this.seed=e.seed??1,this.thread=e.thread??0,this.budgetMs=e.budgetMs??Pt,this.byIterations=e.maxIterations!==void 0;const s=mt(laozuCalcOwnedCatalog(t,e.holdings),laozuCalcObjective(e.objective));this.fillBonus=e.objective?.fillBonus??0,this.usableCells=et(e.board);const{candidates:o,prunedCount:i}=awIncumbentCandidates(t,e,yt(t,e.holdings,this.usableCells,s.equipIndexById),s.equipIndexById);if(this.candidates=o,this.candidateCount=o.length,this.prunedCount=i,this.totalWork=this.byIterations?e.maxIterations:this.budgetMs,this.chunkSize=Math.min(It,Math.max(gt,o.length*Mt)),o.length===0||this.usableCells===0){this.table=null,this.layout=null,this.eng=null,this.T0=0,this.T1=0,this.finished=!0;return}const r=new Set(o.map(h=>h.shapeId)),l=st(t.shapes.filter(h=>r.has(h.id)),e.board);if(l.count===0){this.table=null,this.layout=null,this.eng=null,this.T0=0,this.T1=0,this.finished=!0;return}const p=new St(s,l,o,Math.min(o.length,this.usableCells)),u={layout:p,table:l,candidates:o,anchorIndex:Ct(l),rng:D(this.seed)};this.table=l,this.layout=p,this.eng=u;const d=At(u);this.soloOrder=[...o.keys()].sort((h,f)=>{const b=d[h]/o[h].cells;return d[f]/o[f].cells-b}),laozuCoreInitialize(this,()=>x(u,this.soloOrder)),this.bestScore=p.total,this.bestSnap=p.snapshot(),this.captureBestStats(),this.recordMilestone(0),this.history.push({ms:0,score:this.bestScore}),this.chunkBestScore=this.bestScore,this.chunkBestFilled=this.bestStats.filledCells,this.chunkBestSnap=this.bestSnap,this.chunkImproved=!0,this.chunkIters=this.byIterations?Math.min(this.chunkSize,this.totalWork):this.chunkSize;const c=Math.max(1,Math.abs(this.trueScore(this.bestScore,this.bestStats.filledCells)));this.T0=c*.03,this.T1=c*1e-5,this.finished=!1}get done(){return this.finished}get stopped(){return this.stopRequested}requestStop(){this.stopRequested=!0}progress(){return{elapsedMs:this.elapsedMs(),budgetMs:this.budgetMs,iterations:this.iterations,bestScore:this.trueScore(this.bestScore,this.bestStats.filledCells),thread:this.thread,best:this.bestSnapshot()}}bestSnapshot(){if(!this.table||this.bestSnap.length===0)return null;const t=U(this.bestSnap,this.table,this.candidates);return{score:this.trueScore(this.bestScore,this.bestStats.filledCells),pieces:t,...this.bestStats}}trueScore(t,e){return t}recordMilestone(t){if(this.milestones.push({ms:t,iterations:this.iterations,score:this.bestScore,snap:this.bestSnap,stats:{...this.bestStats}}),this.milestones.length>Bt){const e=this.milestones.length-1;this.milestones=this.milestones.filter((s,o)=>o%2===0||o===e)}}captureBestStats(){const t=this.layout;if(!t)return;const e=t.scoring.ctx,s=e.attrIds.length,o=t.scoring.values;let i=0,r=0,l=0,p=0;for(let u=0;u<t.slotEquip.length;u++){if(t.slotEquip[u]===-1)continue;const d=u*s;i+=o[d+e.iAtk],r+=o[d+e.iDef],l+=o[d+e.iHp];const c=t.board.placement[u];p+=this.table.cellStart[c+1]-this.table.cellStart[c]}this.bestStats={atk:i,def:r,hp:l,filledCells:p}}elapsedMs(){return this.running?this.consumedMs+(R()-this.runningSince):this.consumedMs}workDone(){return this.byIterations?this.iterations:this.elapsedMs()}startChunk(chunk){\n      const eng=this.eng,layout=this.layout;\n      this.chunkIndex=chunk;this.chunkStartIter=this.iterations;\n      this.chunkIters=this.byIterations?Math.max(1,Math.min(this.chunkSize,this.totalWork-this.iterations)):this.chunkSize;\n      eng.rng=D(this.seed+chunk*wt);\n      laozuCoreRestart(this,chunk,()=>x(eng,this.soloOrder));\n      this.chunkBestScore=layout.total;this.chunkBestFilled=laozuCalcFilled(layout);this.chunkBestSnap=layout.snapshot();this.chunkImproved=false;\n      laozuCalcRecord(this);\n    }endChunk(){\n      if(!this.layout)return;\n      this.layout.restore(this.chunkBestSnap);this.polish();laozuCalcRecord(this);\n      this.dryChunks=this.chunkImproved?0:this.dryChunks+1;\n    }runSlice(milliseconds){\n      if(this.finished)return true;\n      const eng=this.eng,layout=this.layout,started=R();this.runningSince=started;this.running=true;\n      const finishSlice=done=>{this.consumedMs+=R()-started;this.running=false;this.finished=this.finished||done;return done;};\n      for(;;){\n        if(this.stopRequested||this.workDone()>=Math.max(0,this.totalWork-(this.byIterations?0:8))){this.endChunk();return finishSlice(true);}\n        if(R()-started>=milliseconds)return finishSlice(false);\n        if(this.iterations-this.chunkStartIter>=this.chunkIters){this.endChunk();this.startChunk(this.chunkIndex+1);continue;}\n        const phase=Math.min(1,(this.iterations-this.chunkStartIter)/this.chunkIters),temperature=this.T0*Math.pow(this.T1/this.T0,phase);\n        for(let attempt=0;attempt<vt;attempt++){\n          if(this.stopRequested||this.byIterations&&this.iterations>=this.totalWork||!this.byIterations&&(this.iterations&7)===0&&this.elapsedMs()>=Math.max(0,this.budgetMs-8))break;\n          this.iterations++;\n          const beforeScore=layout.total,beforeFilled=laozuCalcFilled(layout);\n          const undo=laozuSearchPick(eng.rng,layout,this.usableCells,L,Et,this)(eng);\n          if(!undo)continue;\n          // A valid proposal is a result candidate even if the walk rejects it.\n          laozuCalcRecord(this);\n          const delta=laozuCalcAnnealDelta(this,beforeScore,beforeFilled,layout.total,laozuCalcFilled(layout));\n          if(!(delta>=0||eng.rng()<Math.exp(delta/temperature)))undo();\n        }\n      }\n    }materializeMilestones(){return this.table?this.milestones.map(t=>({ms:t.ms,iterations:t.iterations,score:this.trueScore(t.score,t.stats.filledCells),pieces:U(t.snap,this.table,this.candidates),...t.stats})):[]}polish(){laozuSearchPolish(this)}countUnplacedThatFit(){const t=this.layout,e=this.table;if(!t||!e)return 0;let s=0;for(const o of t.unplacedCandidates()){const i=e.byShape.get(this.candidates[o].shapeId);if(i){for(let r=i.start;r<i.end;r++)if(t.canPlace(r)){s++;break}}}return s}finish(){if(this.layout){this.layout.restore(this.bestSnap);this.layout.recomputeAll();this.polish();laozuCalcRecord(this);}const t={seed:this.seed,iterations:this.iterations,elapsedMs:this.elapsedMs(),stopped:this.stopRequested,history:this.history,milestones:this.materializeMilestones(),candidateCount:this.candidateCount,prunedCount:this.prunedCount,usableCells:this.usableCells};if(!this.layout||!this.table)return{...t,pieces:[],score:0,filledCells:0,drift:0,unusedByEquip:$(this.candidates,[]),unplacedThatFit:0};this.layout.restore(this.bestSnap),this.polish();const e=this.layout.total;this.layout.recomputeAll();const s=Math.abs(this.layout.total-e),o=qt(this.layout,this.table,this.candidates),i=o.reduce((r,l)=>r+l.cells.length,0);return{...t,pieces:o,score:this.trueScore(this.layout.total,i),filledCells:i,drift:s,unusedByEquip:$(this.candidates,o.map(r=>r.candidateIndex)),unplacedThatFit:this.countUnplacedThatFit()}}}\nRt=class extends Rt{\n  constructor(catalog,request){super(catalog,request);awSeedSolver(this,catalog,request);}\n  bestSnapshot(){return awIncumbentView(this,super.bestSnapshot(),U);}\n  progress(){const value=super.progress();return value.best?{...value,bestScore:value.best.score}:value;}\n  finish(){return awIncumbentFinish(this,super.finish(),U,$);}\n};\nconst F=(n,t,e,s)=>{const o=s[n];return{candidateIndex:n,equipId:o.equipId,copyIndex:o.copyIndex,awakenLevel:o.awakenLevel,name:o.name,tier:o.tier,element:o.element,shapeId:o.shapeId,row:e.anchorRow[t],col:e.anchorCol[t],cells:nt(e,t)}},N=n=>n.sort((t,e)=>t.equipId-e.equipId||(t.cells[0]??0)-(e.cells[0]??0)),U=(n,t,e)=>{const s=[];for(let o=0;o<n.length;o+=2)s.push(F(n[o],n[o+1],t,e));return N(s)},qt=(n,t,e)=>{const s=[];for(const o of n.placedCandidates()){const i=n.placementOf(o);i!==g&&s.push(F(o,i,t,e))}return N(s)},$=(n,t)=>{const e=new Set(t),s=new Map;for(const o of n){if(e.has(o.index))continue;const i=s.get(o.equipId)??{equipId:o.equipId,name:o.name,tier:o.tier,count:0};i.count++,s.set(o.equipId,i)}return[...s.values()].sort((o,i)=>o.equipId-i.equipId)},_t=40,q=n=>{self.postMessage(n)};let P=null;const X=C(),z=()=>{if(!P)return;const n=P;if(n.runSlice(_t)){P=null,q({type:\"done\",result:n.finish()});return}q({type:\"progress\",progress:n.progress()}),X(z)};self.onmessage=n=>{const t=n.data;try{t.type===\"solve\"?(P=new Rt(t.catalog,t.request),X(z)):t.type===\"stop\"&&P?.requestStop()}catch(e){P=null,q({type:\"error\",message:e instanceof Error?e.message:String(e)})}},q({type:\"ready\"})})();\n"].join("")})(),Kt=(()=>{let blob;return ()=>blob??=(typeof self!=="undefined"&&self.Blob&&new Blob([ra()],{type:"text/javascript;charset=utf-8"}))})();function In(t){let e;try{const blob=Kt();if(e=blob&&(self.URL||self.webkitURL).createObjectURL(blob),!e)throw"";const s=new Worker(e,{name:t?.name});return s.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),s}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(ra()),{name:t?.name})}finally{e&&(self.URL||self.webkitURL).revokeObjectURL(e)}}const gn=10,wn=1e3,Xt=()=>typeof performance<"u"?performance.now():Date.now(),bn=(t=100)=>{const e=typeof MessageChannel<"u"?new MessageChannel:null;let s=null;e&&(e.port1.onmessage=()=>{const n=s;s=null,n?.()});let a=Xt();return n=>{const l=Xt();if(!e||l-a>=t){a=l,setTimeout(n,0);return}s=n,e.port2.postMessage(0)}},yn=(t=le,e=J,s=[])=>{if(!Number.isInteger(t)||t<1||t>le)throw new RangeError(`棋盘行数 ${t} 越界（1~${le}）`);if(!Number.isInteger(e)||e<1||e>J)throw new RangeError(`棋盘列数 ${e} 越界（1~${J}）`);for(const a of s)if(!Number.isInteger(a)||a<0||a>=C1)throw new RangeError(`不可用格索引 ${a} 越界（0~${C1-1}）`);return{rows:t,cols:e,blocked:[...new Set(s)].sort((a,n)=>a-n)}},la=t=>{const e=new Set(t.blocked);let s=0;for(let a=0;a<t.rows;a++)for(let n=0;n<t.cols;n++)e.has(X(a,n))||s++;return s},kn=(t,e)=>{const s=new Set(e.blocked),{rows:a,cols:n}=e,l=[],i=[],o=[],c=[],u=[],f=[],v=[],d=[],m=[0],A=new Map;for(const h of t){const b=l.length;for(let I=0;I+h.height<=a;I++)for(let y=0;y+h.width<=n;y++){const S=[];let O=!0;for(const[D,_]of h.cells){const p=X(I+D,y+_);if(s.has(p)){O=!1;break}S.push(p)}if(!O)continue;S.sort((D,_)=>D-_);const E=Qt(S),N=Qt(fn(S,a,n));l.push(h.id),i.push(I),o.push(y),c.push(E.lo),u.push(E.hi),f.push(N.lo),v.push(N.hi);for(const D of S)d.push(D);m.push(d.length)}A.set(h.id,{start:b,end:l.length})}return{count:l.length,shapeId:Int32Array.from(l),anchorRow:Int8Array.from(i),anchorCol:Int8Array.from(o),occLo:Int32Array.from(c),occHi:Int32Array.from(u),nbrLo:Int32Array.from(f),nbrHi:Int32Array.from(v),cells:Int32Array.from(d),cellStart:Int32Array.from(m),byShape:A}},An=(t,e)=>{const s=t.cellStart[e],a=t.cellStart[e+1];return Array.from(t.cells.subarray(s,a))},W=-1;class qn{constructor(e,s=42){B(this,"owner",new Int8Array(C1).fill(W));B(this,"placement");B(this,"occLo",0);B(this,"occHi",0);B(this,"table");B(this,"seen");if(s>127)throw new RangeError("槽位数超过 Int8Array 的表示范围");this.table=e,this.placement=new Int32Array(s).fill(W),this.seen=new Int8Array(s);if(s<=32)this.neighborSlots=awSmallBoardNeighbors;}canPlace(e){return(this.occLo&this.table.occLo[e]|this.occHi&this.table.occHi[e])===0}place(e,s){if(this.placement[e]!==W)throw new Error(`槽位 ${e} 已被占用`);if(!this.canPlace(s))throw new Error(`placement ${s} 与已有摆放冲突`);const{cellStart:a,cells:n,occLo:l,occHi:i}=this.table;for(let o=a[s];o<a[s+1];o++)this.owner[n[o]]=e;this.occLo|=l[s],this.occHi|=i[s],this.placement[e]=s}remove(e){const s=this.placement[e];if(s===W)return;const{cellStart:a,cells:n,occLo:l,occHi:i}=this.table;for(let o=a[s];o<a[s+1];o++)this.owner[n[o]]=W;this.occLo&=~l[s],this.occHi&=~i[s],this.placement[e]=W}neighborSlots(e,s){const a=this.placement[e];if(a===W)return 0;const{nbrLo:n,nbrHi:l}=this.table,{owner:i,seen:o}=this;let c=0,u=n[a]&this.occLo;for(;u!==0;){const v=u&-u;u^=v;const d=i[31-Math.clz32(v)];d!==W&&o[d]===0&&(o[d]=1,s[c++]=d)}let f=l[a]&this.occHi;for(;f!==0;){const v=f&-f;f^=v;const d=i[32+(31-Math.clz32(v))];d!==W&&o[d]===0&&(o[d]=1,s[c++]=d)}for(let v=0;v<c;v++)o[s[v]]=0;return c}isAdjacent(e,s){const a=this.placement[e],n=this.placement[s];if(a===W||n===W)return!1;const{nbrLo:l,nbrHi:i,occLo:o,occHi:c}=this.table;return(l[a]&o[n]|i[a]&c[n])!==0}cellsOfPlacement(e){return this.table.cellStart[e+1]-this.table.cellStart[e]}occupancy(){return{lo:this.occLo,hi:this.occHi}}occupiedSlots(){const e=[];for(let s=0;s<this.placement.length;s++)this.placement[s]!==W&&e.push(s);return e}clear(){this.owner.fill(W),this.placement.fill(W),this.occLo=0,this.occHi=0}}const Ie=(t,e)=>{const s=t.get(e);if(s===void 0)throw new Error(`属性 ${e} 不在目录中，结算器无法初始化`);return s},_n=(t,e={kind:"power"})=>{e=acOptions(e);const s=t.attrs.map(v=>v.id),a=new Map(s.map((v,d)=>[v,d])),n=s.length,l=new Float64Array(n),i=new Float64Array(n);for(const v of t.attrs){const d=a.get(v.id);l[d]=v.nPower,i[d]=v.kind===2?.01:1}const o=new Map(t.skills.map(v=>[v.id,v])),c=[],u=new Map;u.awaken=e.awaken||{};for(const original of t.equips)for(const v of awProfileEquips(original,e)){const d=new Float64Array(n),m=e.elderStars?.[v.id];for(const b of v.base)d[Ie(a,b.attr)]=l1(v,m,e.talents,b.attr,b.value,e.awaken?.[v.id]||0);const A=[],h=[];for(const b of awSkills(v,e.awaken?.[v.id]||0)){const I=o.get(b);if(!I)throw new Error(`法宝 ${v.id} 引用了不存在的技能 ${b}`);const y=I.scope==="self"?A:h;for(const S of I.buffs)y.push({elementMask:I.elementMask,attrIndex:Ie(a,S.attr),value:S.value})}u.has(v.id)||u.set(v.id,c.length),u.set(awProfileKey(v.id,v.awakenLevel),c.length),c.push({equipId:v.id,awakenLevel:v.awakenLevel,acAdvanced:acAdvanced(e.acquiredTalentPicks,v.weaponForm,a),rawBase:Float64Array.from(s,attr=>v.base.find(b=>b.attr===attr)?.value||0),starMultiplier:1+_t(v,m),baseBonusMultiplier:Float64Array.from(s,attr=>(e.talents?.[v.weaponForm]?.[attr]||0)/de+(awEffects(v,e.awaken?.[v.id]||0).baseBonus[attr]||0)/de),weaponForm:v.weaponForm,globalBuffs:awEffects(v,e.awaken?.[v.id]||0).globalBuffs,element:v.element,elementBit:1<<v.element,base:d,selfBuffs:A,adjBuffs:h})}const f=Float64Array.from(l);if(e.kind==="weighted"&&e.weights)for(const[v,d]of Object.entries(e.weights)){const m=a.get(Number(v));if(m===void 0)throw new Error(`权重指定了未知属性 ${v}`);f[m]=d}return{attrIds:s,attrIndex:a,scale:i,nPower:l,profiles:c,hasGlobal:c.some(profile=>profile.globalBuffs.length>0),equipIndexById:u,objective:{kind:e.kind,weights:f,mode:e.mode??"linear",critRate:e.critRate??0,productBaseCritMultiplier:laozuCalcProductBaseCritMultiplier(e),fillBonus:e.fillBonus??0},iAtk:Ie(a,a1),iDef:Ie(a,o0),iHp:Ie(a,d0),iAtkPct:Ie(a,kt),iDefPct:Ie(a,At),iHpPct:Ie(a,qt),iDmgUp:Ie(a,Z0),iCritDmg:Ie(a,et),iCritRate:a.get(2009)??-1}};
function awSmallBoardNeighbors(slot,neighbors){
  const placement=this.placement[slot];
  if(placement<0)return 0;
  // Scan occupied neighbor cells in board order. Slot IDs 0..31 fit in one word.
  let seen=0,count=0;
  for(let half=0;half<2;half++){
    const offset=half*32;
    let cells=half===0?this.table.nbrLo[placement]&this.occLo:this.table.nbrHi[placement]&this.occHi;
    while(cells){
      const bit=cells&-cells;
      cells^=bit;
      const owner=this.owner[offset+31-Math.clz32(bit)],mark=1<<owner;
      if((seen&mark)===0){seen|=mark;neighbors[count++]=owner;}
    }
  }
  return count;
}
class AwActiveAura {
  constructor(scoring){
    this.scoring=scoring;this.byScope=new Map;this.deltas=new Map;this.changed=new Set;
    this.zero=new Float64Array(scoring.nAttrs);this.scratch=new Float64Array(scoring.nAttrs);
    this.marked=new Uint8Array(scoring.slotEquip.length);this.dirty=new Int32Array(scoring.slotEquip.length);
    this.count=0;this.batch=0;this.activeSources=0;
    const elementMask=buffs=>buffs.reduce((bits,buff)=>bits|buff.elementMask,0);
    this.profiles=scoring.ctx.profiles.map(profile=>{
      const buffs=[],exclude=[];
      for(const buff of profile.globalBuffs){
        const attr=scoring.ctx.attrIndex.get(({2004:2001,2005:2002,2006:2003})[buff.attr]??buff.attr);
        if(attr===undefined)continue;
        const scope=buff.element==null?'form:'+buff.form:'element:'+buff.element;
        buffs.push({scope,attr,value:buff.value});
        if(!this.byScope.has(scope)){
          this.byScope.set(scope,new Float64Array(scoring.nAttrs));
          this.deltas.set(scope,new Float64Array(scoring.nAttrs));
        }
        if(buff.excludeSource&&awGlobalMatches(buff,profile))exclude.push({attr,value:buff.value});
      }
      return {scopes:['form:'+profile.weaponForm,'element:'+profile.element],buffs,exclude,
        elementBit:profile.elementBit,selfMask:elementMask(profile.selfBuffs),adjacentMask:elementMask(profile.adjBuffs)};
    });
    // Scope arrays are created above and updated in place for the whole solve.
    for(const data of this.profiles){
      data.form=this.byScope.get(data.scopes[0]);
      data.element=this.byScope.get(data.scopes[1]);
    }
    for(const profile of scoring.slotEquip)if(profile>=0)this.update(profile,1);
  }
  update(profile,direction){
    const buffs=this.profiles[profile].buffs;
    if(buffs.length)this.activeSources+=direction;
    for(const buff of buffs){
      this.byScope.get(buff.scope)[buff.attr]+=direction*buff.value;
      this.deltas.get(buff.scope)[buff.attr]+=direction*buff.value;
      this.changed.add(buff.scope);
    }
  }
  baseFor(profile){
    const data=this.profiles[profile],{form,element}=data;
    if(!data.exclude.length&&(!form||!element))return form||element||this.zero;
    this.scratch.set(form||this.zero);
    if(element)for(let i=0;i<element.length;i++)this.scratch[i]+=element[i];
    for(const buff of data.exclude)this.scratch[buff.attr]-=buff.value;
    return this.scratch;
  }
  mark(slot){if(!this.marked[slot]){this.marked[slot]=1;this.dirty[this.count++]=slot;}}
  dirtyNeighbors(layout,slot){
    const list=layout.dirty, count=layout.board.neighborSlots(slot,list);
    const source=this.profiles[layout.slotEquip[slot]];
    // Batched or global changes retain the original slot order for floating-point summation.
    if(this.batch||this.changed.size||source.buffs.length)return count;
    let kept=0;
    for(let i=0;i<count;i++){
      const neighbor=list[i], target=this.profiles[layout.slotEquip[neighbor]];
      if((source.adjacentMask&target.elementBit)||(target.selfMask&source.elementBit))list[kept++]=neighbor;
    }
    return kept;
  }
  reset(){
    for(let i=0;i<this.count;i++)this.marked[this.dirty[i]]=0;
    this.count=0;
    for(const scope of this.changed)this.deltas.get(scope).fill(0);
    this.changed.clear();
  }
  recompute(slots,count){
    const scoring=this.scoring;
    const queued=this.batch||this.count||this.changed.size;
    if(queued){
      for(let i=0;i<count;i++)this.mark(slots[i]);
      if(this.batch)return;
      // A remove/place move has no net aura change. Removing the last source does.
      for(const scope of this.changed){
        if(!this.deltas.get(scope).some(value=>value!==0))continue;
        for(let slot=0;slot<scoring.slotEquip.length;slot++){
          const profile=scoring.slotEquip[slot];
          if(profile>=0&&this.profiles[profile].scopes.includes(scope))this.mark(slot);
        }
      }
      slots=this.dirty;count=this.count;
    }
    // A single local change already supplies the affected slots in scoring order.
    for(let i=0;i<count;i++){
      const slot=slots[i],old=scoring.pieceScore[slot];
      scoring.total+=scoring.recomputeSlot(slot)-old;
    }
    if(queued)this.reset();
  }
}
function awAuraMove(layout,candidate,placement){
  const previous=layout.placementOf(candidate);
  if(previous<0)return false;
  // The candidate can overlap its own old position, but never another piece.
  const board=layout.board,{occLo,occHi}=layout.table;
  if((board.occLo&~occLo[previous]&occLo[placement])|(board.occHi&~occHi[previous]&occHi[placement]))return false;
  const aura=layout.scoring.activeAura;aura.batch++;
  try{
    layout.remove(candidate);
    return layout.place(candidate,placement)?true:(layout.place(candidate,previous),false);
  }finally{
    aura.batch--;
    if(!aura.batch)aura.recompute([],0);
  }
}

class Mn{constructor(e,s,a){B(this,"ctx");B(this,"board");B(this,"slotEquip");B(this,"pieceScore");B(this,"values");B(this,"total",0);B(this,"nAttrs");B(this,"nbrBuf");B(this,"acc");this.ctx=e,this.board=s,this.slotEquip=a,this.nAttrs=e.attrIds.length,this.pieceScore=new Float64Array(a.length),this.values=new Float64Array(a.length*this.nAttrs),this.nbrBuf=new Int8Array(64),this.attributeRows=Array.from({length:this.slotEquip.length},(_,slot)=>{
        const start=slot*this.nAttrs;
        return this.values.subarray(start,start+this.nAttrs);
      });this.activeAura=new AwActiveAura(this)}recomputeAll(){let e=0;for(let s=0;s<this.slotEquip.length;s++)e+=this.recomputeSlot(s);this.total=e;this.activeAura.reset()}recomputeSlots(e,s=e.length){this.activeAura.recompute(e,s)}collectNeighbors(e,s){return this.board.neighborSlots(e,s)}outcomeOf(e){const s=this.slotEquip[e];if(s===W)return null;const a=e*this.nAttrs;return{slot:e,equipId:this.ctx.profiles[s].equipId,values:this.values.slice(a,a+this.nAttrs),score:this.pieceScore[e]}}recomputeSlot(e){const{ctx:s,slotEquip:a,nbrBuf:l,nAttrs:i}=this,o=e*i,c=a[e],n=this.attributeRows[e];if(c===W)return this.values.fill(0,o,o+i),this.pieceScore[e]=0,0;const u=s.profiles[c];n.fill(0);for(const x of u.acAdvanced)n[x.attrIndex]+=x.value;const globalBase=this.activeAura.baseFor(c);const f=this.board.neighborSlots(e,l);for(const m of u.selfBuffs){let A=0;for(let h=0;h<f;h++){const b=a[l[h]];b!==W&&(s.profiles[b].elementBit&m.elementMask)!==0&&A++}A>0&&(n[m.attrIndex]=n[m.attrIndex]+m.value*A)}for(let m=0;m<f;m++){const A=a[l[m]];if(A!==W)for(const h of s.profiles[A].adjBuffs)(u.elementBit&h.elementMask)!==0&&(n[h.attrIndex]=n[h.attrIndex]+h.value)}const v=this.values;v[o+s.iAtk]=awBaseAttribute(u.rawBase[s.iAtk],u.starMultiplier,u.baseBonusMultiplier[s.iAtk]+(globalBase[s.iAtk]+n[s.iAtkPct])/de),v[o+s.iDef]=awBaseAttribute(u.rawBase[s.iDef],u.starMultiplier,u.baseBonusMultiplier[s.iDef]+(globalBase[s.iDef]+n[s.iDefPct])/de),v[o+s.iHp]=awBaseAttribute(u.rawBase[s.iHp],u.starMultiplier,u.baseBonusMultiplier[s.iHp]+(globalBase[s.iHp]+n[s.iHpPct])/de);let d=this.scoreValues(v,o);if(s.objective.fillBonus!==0){const m=this.board.placement[e],A=this.board.cellsOfPlacement(m);d+=s.objective.fillBonus*A}return this.pieceScore[e]=d,d}scoreValues(e,s){const{ctx:a,nAttrs:n}=this,{weights:l,kind:i,mode:o,critRate:c}=a.objective;if(i==="weighted"&&o==="product"){const f=e[s+a.iAtk],v=e[s+a.iDmgUp],d=e[s+a.iCritDmg],m=f*(1+v/de)*(1+Math.min(1,Math.max(0,c+(a.iCritRate<0?0:e[s+a.iCritRate]/de)))*(a.objective.productBaseCritMultiplier-1+d/de));let A=l[a.iAtk]*m;for(let h=0;h<n;h++)h===a.iAtk||h===a.iDmgUp||h===a.iCritDmg||h===a.iCritRate||(A+=e[s+h]*a.scale[h]*l[h]);return A}let u=0;for(let f=0;f<n;f++)u+=e[s+f]*a.scale[f]*l[f];return u}}const Sn=(t,e,s,a)=>awInstanceCandidates(t,e,s,a),se=-1;class Fn{constructor(e,s,a,n=42){B(this,"board");B(this,"scoring");B(this,"table");B(this,"candidates");B(this,"slotCandidate");B(this,"candidateSlot");B(this,"slotEquip");B(this,"freeSlots");B(this,"dirty",new Int8Array(128));B(this,"nbrBuf",new Int8Array(64));this.table=s,this.candidates=a,this.board=new qn(s,n),this.slotCandidate=new Int32Array(n).fill(se),this.candidateSlot=new Int32Array(a.length).fill(se),this.slotEquip=new Int32Array(n).fill(W),this.scoring=new Mn(e,this.board,this.slotEquip),this.freeSlots=[];for(let l=n-1;l>=0;l--)this.freeSlots.push(l)}get total(){return this.scoring.total}isPlaced(e){return this.candidateSlot[e]!==se}placementOf(e){const s=this.candidateSlot[e];return s===se?se:this.board.placement[s]}placedCandidates(){const e=[];for(let s=0;s<this.candidateSlot.length;s++)this.candidateSlot[s]!==se&&e.push(s);return e}unplacedCandidates(){const e=[];for(let s=0;s<this.candidateSlot.length;s++)this.candidateSlot[s]===se&&e.push(s);return e}canPlace(e){return this.board.canPlace(e)}place(e,s){if(this.candidateSlot[e]!==se||!this.board.canPlace(s))return!1;const a=this.freeSlots.pop();if(a===void 0)return!1;this.board.place(a,s),this.slotCandidate[a]=e,this.candidateSlot[e]=a,this.slotEquip[a]=this.candidates[e].equipIndex;this.scoring.activeAura.update(this.slotEquip[a],1);let n=this.scoring.activeAura.dirtyNeighbors(this,a);return this.dirty[n++]=a,this.scoring.recomputeSlots(this.dirty,n),!0}remove(e){const s=this.candidateSlot[e];if(s===se)return se;const a=this.board.placement[s];let n=this.scoring.activeAura.dirtyNeighbors(this,s);return this.dirty[n++]=s,this.board.remove(s),this.slotCandidate[s]=se,this.candidateSlot[e]=se,this.scoring.activeAura.update(this.slotEquip[s],-1),this.slotEquip[s]=W,this.freeSlots.push(s),this.scoring.recomputeSlots(this.dirty,n),a}move(e,s){return awAuraMove(this,e,s)}recomputeAll(){this.scoring.recomputeAll()}snapshot(){const e=this.placedCandidates(),s=new Int32Array(e.length*2);for(let a=0;a<e.length;a++)s[a*2]=e[a],s[a*2+1]=this.placementOf(e[a]);return s}restore(e){for(const s of this.placedCandidates())this.remove(s);for(let s=0;s<e.length;s+=2)this.place(e[s],e[s+1])}clear(){for(const e of this.placedCandidates())this.remove(e)}}const Vt=t=>{let e=t>>>0;return()=>{e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}},ve=(t,e)=>Math.floor(t()*e)%e,Jt=(t,e)=>{for(let s=e.length-1;s>0;s--){const a=ve(t,s+1),n=e[s];e[s]=e[a],e[a]=n}return e},U1=()=>typeof performance<"u"?performance.now():Date.now(),Bn=4e5,xn=6e4,Cn=1e4,Pn=1000003,Dn=10,Tn=t=>{const e=new Map;for(const[s,a]of t.byShape){const n=new Map;for(let l=a.start;l<a.end;l++)n.set(X(t.anchorRow[l],t.anchorCol[l]),l);e.set(s,n)}return e},Mt=(t,e,s=Number.POSITIVE_INFINITY)=>{const{layout:a,table:n,candidates:l,rng:i}=t,o=n.byShape.get(l[e].shapeId);if(!o)return[-1,0];const c=a.total;let u=-1,f=Number.NEGATIVE_INFINITY;const v=o.end-o.start,d=v>s?Math.ceil(v/s):1,m=d>1?ve(i,d):0;for(let A=m;A<v;A+=d){const h=o.start+A;if(!a.canPlace(h)||!a.place(e,h))continue;const b=a.total-c;a.remove(e),(b>f||b===f&&i()<.3)&&(f=b,u=h)}return[u,u===-1?0:f]},tt=(t,e)=>{for(const s of e){if(t.layout.isPlaced(s))continue;const[a]=Mt(t,s,64);a>=0&&t.layout.place(s,a)}},$n=t=>{const{layout:e,table:s,candidates:a}=t,n=new Float64Array(a.length);for(let l=0;l<a.length;l++){const i=s.byShape.get(a[l].shapeId);!i||i.end===i.start||e.place(l,i.start)&&(n[l]=e.total,e.remove(l))}return n},En=t=>{const e=t.layout.placedCandidates();if(e.length===0)return null;const s=e[ve(t.rng,e.length)],a=t.table.byShape.get(t.candidates[s].shapeId),n=t.layout.placementOf(s),l=a.start+ve(t.rng,a.end-a.start);return l===n||!t.layout.move(s,l)?null:()=>{t.layout.move(s,n)}},Nn=t=>{const e=t.layout.placedCandidates();if(e.length<2)return null;const s=e[ve(t.rng,e.length)],a=e[ve(t.rng,e.length)];if(s===a)return null;const n=t.layout.placementOf(s),l=t.layout.placementOf(a),i=X(t.table.anchorRow[n],t.table.anchorCol[n]),o=X(t.table.anchorRow[l],t.table.anchorCol[l]),c=t.anchorIndex.get(t.candidates[s].shapeId)?.get(o),u=t.anchorIndex.get(t.candidates[a].shapeId)?.get(i);return c===void 0||u===void 0?null:(t.layout.remove(s),t.layout.remove(a),t.layout.place(s,c)&&t.layout.place(a,u)?()=>{t.layout.remove(s),t.layout.remove(a),t.layout.place(s,n),t.layout.place(a,l)}:(t.layout.remove(s),t.layout.remove(a),t.layout.place(s,n),t.layout.place(a,l),null))},Hn=t=>{const e=t.layout.placedCandidates(),s=t.layout.unplacedCandidates();if(e.length===0||s.length===0)return null;const a=e[ve(t.rng,e.length)],n=s[ve(t.rng,s.length)],l=t.layout.remove(a),[i]=Mt(t,n,24);return i>=0&&t.layout.place(n,i)?()=>{t.layout.remove(n),t.layout.place(a,l)}:(t.layout.place(a,l),null)},On=t=>{const e=t.layout.unplacedCandidates();if(e.length===0)return null;const s=e[ve(t.rng,e.length)],[a]=Mt(t,s,24);return a<0||!t.layout.place(s,a)?null:()=>{t.layout.remove(s)}},Rn=t=>{const e=t.layout.placedCandidates();if(e.length===0)return null;const s=e[ve(t.rng,e.length)],a=t.layout.remove(s);return()=>{t.layout.place(s,a)}},Ln=t=>{const e=t.layout.placedCandidates();if(e.length<2)return null;const s=t.layout.snapshot(),a=2+ve(t.rng,Math.min(4,e.length-1)),n=Jt(t.rng,[...e]).slice(0,a);for(const i of n)t.layout.remove(i);const l=Jt(t.rng,[...n,...t.layout.unplacedCandidates()]);return tt(t,l),()=>{t.layout.restore(s)}},st=[{weight:40,apply:En},{weight:15,apply:Nn},{weight:14,apply:Hn},{weight:10,apply:On},{weight:6,apply:Rn},{weight:15,apply:Ln}],jn=st.reduce((t,e)=>t+e.weight,0),zn=t=>{let e=t()*jn;for(const s of st)if(e-=s.weight,e<=0)return s.apply;return st[0].apply},Un=15e3,Gn=192,Yn=40;
function laozuSearchPopcount(value){
  value-=value>>>1&0x55555555;
  value=(value&0x33333333)+(value>>>2&0x33333333);
  return ((value+(value>>>4)&0x0f0f0f0f)*0x01010101)>>>24;
}
function laozuSearchNoop(){return null;}
function laozuSearchRestart(solver,chunk,initialize){
  if(chunk%2&&solver.bestSnap&&solver.bestSnap.length){
    solver.layout.restore(solver.bestSnap);
    solver.layout.recomputeAll();
  }else{
    solver.layout.clear();initialize();
  }
}
function laozuSearchRepack(solver,net=false){
  const layout=solver.layout,table=solver.table,rng=solver.eng.rng;
  const now=()=>typeof performance!=='undefined'?performance.now():Date.now();
  const deadline=now()+2;
  let nodes=0;
  const stopped=()=>solver.stopRequested||!solver.running||(!solver.byIterations&&solver.elapsedMs()>=solver.budgetMs-8);
  const cancelled=()=>stopped()||(!solver.byIterations&&now()>=deadline);
  if(cancelled())return null;
  const placed=layout.placedCandidates();
  if(placed.length<2)return null;
  const snapshot=layout.snapshot(),originalTotal=layout.total;
  const restore=()=>{layout.restore(snapshot);layout.recomputeAll();};
  let best=null,bestGain=-Infinity,applied=false,mutated=false;
  const seen=new Set();
  try{
  // Compare a bounded set of complete repairs from the same original board.
  // Half the calls still take the original first proposal for exploration.
  for(let round=0;round<(net?2:1)&&!cancelled();round++){
  solver.netGroupRound=net?round:-1;
  const nodeLimit=net?Math.min(2048,nodes+1024):2048;
  const groupDeadline=net&&round===0?Math.min(deadline,now()+.8):deadline;
  const groupExpired=()=>cancelled()||(net&&!solver.byIterations&&now()>=groupDeadline);
  let complete=0;
  const count=Math.min(placed.length,6+Math.floor(rng()*3)),selected=laozuCoreRegion(solver,placed,count)||[placed[Math.floor(rng()*placed.length)]];
  // Grow a connected region. Work only with masks until a complete packing
  // is found: an incomplete repair would lose the full-board fill bonus.
  while(selected.length<count){
    const next=placed.filter(c=>!selected.includes(c)&&selected.some(d=>{
      const a=layout.placementOf(c),b=layout.placementOf(d);
      return (table.occLo[a]&table.nbrLo[b]|table.occHi[a]&table.nbrHi[b])!==0;
    }));
    if(!next.length)break;
    selected.push(next[Math.floor(rng()*next.length)]);
  }
  let regionLo=0,regionHi=0;
  for(const c of selected){const p=layout.placementOf(c);regionLo|=table.occLo[p];regionHi|=table.occHi[p];}
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const options=new Map(selected.map(c=>{
    const range=table.byShape.get(solver.candidates[c].shapeId),positions=[];
    if(range)for(let p=range.start;p<range.end;p++)if((table.occLo[p]&~regionLo|table.occHi[p]&~regionHi)===0)positions.push(p);
    return [c,shuffle(positions)];
  }));
  const signature=entries=>entries.map(([c,p])=>[solver.candidates[c].equipIndex,p]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x.join(':')).join(',');
  const original=signature(selected.map(c=>[c,layout.placementOf(c)])),chosen=new Map();
  const originalEntries=selected.map(c=>[c,layout.placementOf(c)]);
  function evaluate(){
    const key=signature(Array.from(chosen));
    if(key===original||seen.has(key))return;
    seen.add(key);complete++;
    try{
      mutated=true;
      for(const c of selected)layout.remove(c);
      for(const [c,p]of chosen)if(!layout.place(c,p))return;
      layout.recomputeAll();
      // Full-board delta includes recipients outside this group, active
      // global auras and the objective's nonlinear terms.
      const gain=layout.total-originalTotal;
      if(gain>bestGain+1e-6){bestGain=gain;best=layout.snapshot();}
    }finally{
      for(const c of selected)layout.remove(c);
      for(const [c,p]of originalEntries)layout.place(c,p);
      layout.recomputeAll();
      mutated=false;
    }
  }
  function search(todo,lo,hi){
    if(++nodes>nodeLimit||complete>=(net?2:1)||groupExpired())return false;
    if(!todo.length){
      if(signature(Array.from(chosen))===original)return false;
      if(!net)return true;
      evaluate();return false;
    }
    let pick=-1,legal=null;
    for(const c of todo){
      const available=options.get(c).filter(p=>(table.occLo[p]&lo|table.occHi[p]&hi)===0);
      if(!available.length)return false;
      if(legal===null||available.length<legal.length){pick=c;legal=available;}
    }
    const rest=todo.filter(c=>c!==pick);
    for(const p of laozuCoreOptions(solver,pick,legal,chosen,selected)){
      chosen.set(pick,p);
      if(search(rest,lo|table.occLo[p],hi|table.occHi[p]))return true;
      chosen.delete(pick);
      if(nodes>=nodeLimit||complete>=(net?2:1)||groupExpired())break;
    }
    return false;
  }
  const found=search(shuffle(selected.slice()),0,0);
  if(net)continue;
  if(!found||cancelled())return null;
    mutated=true;
    for(const c of selected){layout.remove(c);if(cancelled())return null;}
    for(const [c,p]of chosen)if(cancelled()||!layout.place(c,p))return null;
    if(cancelled())return null;
    layout.recomputeAll();applied=true;
    return restore;
  }
  if(!best||stopped())return null;
  mutated=true;layout.restore(best);layout.recomputeAll();applied=true;
  return restore;
  }finally{solver.netGroupRound=-1;if(!applied&&mutated)restore();}
}
function laozuSearchPick(rng,layout,usableCells,moves,original,solver){
  // Keep the original 100-part draw and cooling step. Reweighting the useful
  // moves would change how many effective proposals run at each temperature.
  const move=original(rng);
  const board=layout.board;
  const full=laozuSearchPopcount(board.occLo)+laozuSearchPopcount(board.occHi)===usableCells;
  // Periodically propose a complete six-to-eight-piece repacking. The same
  // annealing acceptance rule can cross equal-score and downhill layouts;
  // the global best snapshot remains the result floor.
  if(full&&solver&&(solver.iterations&1023)===0)return ()=>laozuSearchRepack(solver,(solver.iterations&2048)===0);
  if(move!==moves[0].apply&&move!==moves[3].apply)return move;
  // A completely occupied fixed-orientation board cannot accept either a
  // translated single piece or an extra piece. Skip the failed mutation only.
  return full?laozuSearchNoop:move;
}
function laozuSearchPolish(solver){
  if(!solver.running||solver.stopRequested||!solver.layout||!solver.table)return;
  const now=()=>typeof performance!=='undefined'?performance.now():Date.now();
  const remaining=solver.byIterations?8:Math.max(0,solver.budgetMs-solver.elapsedMs());
  if(remaining<=0)return;
  const deadline=now()+Math.min(8,remaining),layout=solver.layout,table=solver.table;
  let attempts=0,evaluations=0;
  const expired=()=>solver.stopRequested||attempts>=4096||evaluations>=128||now()>=deadline;
  // Preserve the old positive-gain insertion cleanup, but bound its work.
  for(const candidate of layout.unplacedCandidates()){
    if(expired())break;
    const range=table.byShape.get(solver.candidates[candidate].shapeId);
    if(!range)continue;
    let best=-1,bestScore=layout.total,bestFilled=laozuCalcFilled(layout);
    for(let place=range.start;place<range.end&&!expired();place++){
      attempts++;
      if(!layout.place(candidate,place))continue;
      evaluations++;
      if(laozuCalcBetter(solver,layout.total,laozuCalcFilled(layout),bestScore,bestFilled)){best=place;bestScore=layout.total;bestFilled=laozuCalcFilled(layout);}
      layout.remove(candidate);
    }
    if(best>=0)layout.place(candidate,best);
  }
  const placed=layout.placedCandidates(),pairs=[];
  for(let i=0;i<placed.length;i++)for(let j=i+1;j<placed.length;j++)pairs.push([placed[i],placed[j]]);
  if(!pairs.length)return;
  // Rotate the starting pair so repeated chunks do not always inspect the
  // same prefix. Candidate IDs, and thus each copy's awakening, stay intact.
  const start=(solver.localPairCursor||0)%pairs.length;
  for(let offset=0;offset<pairs.length&&!expired();offset++){
    const pairIndex=(start+offset)%pairs.length,[first,second]=pairs[pairIndex];
    solver.localPairCursor=(pairIndex+1)%pairs.length;
    const rangeA=table.byShape.get(solver.candidates[first].shapeId),rangeB=table.byShape.get(solver.candidates[second].shapeId);
    if(!rangeA||!rangeB)continue;
    let bestA=layout.placementOf(first),bestB=layout.placementOf(second),bestScore=layout.total;
    layout.remove(first);layout.remove(second);
    try{
      for(let placeA=rangeA.start;placeA<rangeA.end&&!expired();placeA++){
        attempts++;
        if(!layout.place(first,placeA))continue;
        for(let placeB=rangeB.start;placeB<rangeB.end&&!expired();placeB++){
          attempts++;
          if(!layout.place(second,placeB))continue;
          evaluations++;
          if(layout.total>bestScore+1e-6){bestA=placeA;bestB=placeB;bestScore=layout.total;}
          layout.remove(second);
        }
        layout.remove(first);
      }
    }finally{
      // Even a cancelled or time-limited partial enumeration restores both
      // physical copies, retaining only an actually evaluated improvement.
      layout.remove(first);layout.remove(second);
      layout.place(first,bestA);layout.place(second,bestB);
    }
  }
}


function laozuCoreGuide(solver){
  if(solver.coreGuide!==undefined)return solver.coreGuide;
  solver.coreGuide=null;
  const candidates=solver.candidates,table=solver.table,layout=solver.layout;
  if(!layout||!table||candidates.length<2||candidates.length>64)return null;
  const ctx=layout.scoring.ctx,n=candidates.length,weights=new Float64Array(n*n),cache=new Map();
  // Isolated pair gains are only a ranking heuristic. Global auras and
  // multiplicative objectives can change them in a complete layout.
  function received(a,b){
    const values=new Float64Array(ctx.attrIds.length);for(const x of a.acAdvanced)values[x.attrIndex]+=x.value;
    if(b){
      for(const buff of a.selfBuffs)if(buff.elementMask&b.elementBit)values[buff.attrIndex]+=buff.value;
      for(const buff of b.adjBuffs)if(buff.elementMask&a.elementBit)values[buff.attrIndex]+=buff.value;
      for(const buff of b.globalBuffs)if(awGlobalMatches(buff,a)){const index=ctx.attrIndex.get(buff.attr);if(index!==undefined)values[index]+=buff.value;}
    }
    for(const [attr,pct]of [[ctx.iAtk,ctx.iAtkPct],[ctx.iDef,ctx.iDefPct],[ctx.iHp,ctx.iHpPct]]){
      values[attr]=awBaseAttribute(a.rawBase[attr],a.starMultiplier,a.baseBonusMultiplier[attr]+values[pct]/10000);
    }
    return layout.scoring.scoreValues(values,0);
  }
  const profiles=candidates.map(c=>ctx.profiles[c.equipIndex]),solo=profiles.map(p=>received(p,null)),potential=new Float64Array(n);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const key=candidates[i].equipIndex+':'+candidates[j].equipIndex;
    let gain=cache.get(key);
    if(gain===undefined){gain=Math.max(0,received(profiles[i],profiles[j])+received(profiles[j],profiles[i])-solo[i]-solo[j]);cache.set(key,gain);}
    weights[i*n+j]=weights[j*n+i]=gain;potential[i]+=gain;potential[j]+=gain;
  }
  const cores=Array.from({length:n},(_,i)=>i).filter(i=>potential[i]>1e-6&&(profiles[i].selfBuffs.length||candidates[i].cells>1&&profiles[i].adjBuffs.length)).sort((a,b)=>potential[b]-potential[a]||a-b).slice(0,4);
  if(!potential.some(value=>value>1e-6))return null;
  const byCell=Array.from({length:42},()=>[]),positions=candidates.map(c=>{
    const range=table.byShape.get(c.shapeId),out=[];
    if(range)for(let p=range.start;p<range.end;p++)out.push(p);
    return out;
  });
  let targetLo=0,targetHi=0;
  for(let i=0;i<n;i++)for(const p of positions[i]){
    targetLo|=table.occLo[p];targetHi|=table.occHi[p];
    for(let k=table.cellStart[p];k<table.cellStart[p+1];k++)byCell[table.cells[k]].push([i,p]);
  }
  return solver.coreGuide={n,weights,potential,cores,positions,byCell,targetLo,targetHi};
}
function laozuCoreTouch(table,a,b){return (table.occLo[a]&table.nbrLo[b]|table.occHi[a]&table.nbrHi[b])!==0;}
function laozuCoreSeed(solver,initialize){
  // Keep the ordinary greedy construction as a concrete fallback. New seeds
  // may only replace it after full scoring; partial searches are never used.
  initialize();
  const guide=laozuCoreGuide(solver);
  if(!guide||!guide.cores.length||solver.stopRequested)return;
  const table=solver.table,layout=solver.layout,rng=solver.eng.rng,now=()=>typeof performance!=='undefined'?performance.now():Date.now();
  const start=now(),allowance=solver.byIterations?12:Math.max(0,Math.min(12,solver.budgetMs-solver.elapsedMs()-8));
  if(allowance<=0)return;
  const initial=layout.snapshot();let best=initial,bestScore=layout.total,bestFilled=laozuCalcFilled(layout),nodes=0,complete=0;
  const expired=()=>solver.stopRequested||nodes>=2400||(!solver.byIterations&&now()-start>=allowance);
  const {n,weights,cores,positions,byCell,targetLo,targetHi}=guide;
  if(laozuSearchPopcount(targetLo)+laozuSearchPopcount(targetHi)!==solver.usableCells)return;
  const fits=(p,lo,hi)=>(table.occLo[p]&lo|table.occHi[p]&hi)===0;
  function rank(entries,lo,hi){
    let score=0;const used=new Set(entries.map(e=>e[0]));
    for(let i=0;i<entries.length;i++){
      const [c,p]=entries[i];
      for(let j=0;j<i;j++)if(laozuCoreTouch(table,p,entries[j][1]))score+=weights[c*n+entries[j][0]];
      const possible=[];
      for(let j=0;j<n;j++)if(!used.has(j)&&weights[c*n+j]>0){
        for(const q of positions[j])if(fits(q,lo,hi)&&laozuCoreTouch(table,p,q)){possible.push(weights[c*n+j]);break;}
      }
      // A neighboring item needs at least one distinct free boundary cell.
      // The remaining inventory/shape conflicts are checked by full packing.
      const boundary=laozuSearchPopcount(table.nbrLo[p]&targetLo&~lo)+laozuSearchPopcount(table.nbrHi[p]&targetHi&~hi);
      possible.sort((a,b)=>b-a);for(let j=0;j<Math.min(boundary,possible.length);j++)score+=possible[j];
    }
    return score;
  }
  try{
    let beam=[{entries:[],lo:0,hi:0,rank:0}];
    // Keep several different core skeletons, rather than locking a single
    // red-item maximum. Jitter diversifies different cold starts.
    // Alternate a joint multi-element skeleton with the strongest pair. Other
    // cores stay movable during completion, including gold adjacency anchors.
    const first=cores[0],different=cores.find(c=>layout.scoring.ctx.profiles[solver.candidates[c].equipIndex].element!==layout.scoring.ctx.profiles[solver.candidates[first].equipIndex].element);
    const anchors=[first,solver.chunkIndex%3===0&&different!==undefined?different:cores[1]].filter(c=>c!==undefined);
    for(const c of anchors){
      const next=[],seen=new Set();
      for(const state of beam)for(const p of positions[c]){
        if(expired())break;
        if(!fits(p,state.lo,state.hi))continue;
        const entries=state.entries.concat([[c,p]]),lo=state.lo|table.occLo[p],hi=state.hi|table.occHi[p];
        const key=entries.map(([i,q])=>solver.candidates[i].equipIndex+':'+q).sort().join(',');
        if(seen.has(key))continue;seen.add(key);
        const value=rank(entries,lo,hi);nodes++;
        next.push({entries,lo,hi,rank:value*(.94+.12*rng())});
      }
      if(expired()||!next.length)break;
      next.sort((a,b)=>b.rank-a.rank);beam=next.slice(0,6);
    }
    const used=new Uint8Array(n),chosen=[];
    function fill(lo,hi){
      if(expired())return false;nodes++;
      if(lo===targetLo&&hi===targetHi)return true;
      let options=null;
      for(let cell=0;cell<42;cell++){
        const occupied=cell<32?(lo&(1<<cell)):(hi&(1<<(cell-32))),target=cell<32?(targetLo&(1<<cell)):(targetHi&(1<<(cell-32)));
        if(occupied||!target)continue;
        const available=[],seen=new Set();
        for(const pair of byCell[cell]){
          const [c,p]=pair;
          if(used[c]||!fits(p,lo,hi))continue;
          const key=solver.candidates[c].equipIndex*table.count+p;
          if(seen.has(key))continue;
          seen.add(key);available.push(pair);
          // The first cell with the fewest legal placements wins ties.
          // Once this cell ties it, the remaining placements cannot change the choice.
          if(options&&available.length>=options.length)break;
        }
        if(!available.length)return false;
        if(options===null||available.length<options.length)options=available;
        if(options.length===1)break;
      }
      if(!options)return false;
      const ranked=options.map(([c,p])=>{
        let gain=0;for(const [d,q]of chosen)if(laozuCoreTouch(table,p,q))gain+=weights[c*n+d];
        return {c,p,rank:gain*(.9+.2*rng())+rng()};
      }).sort((a,b)=>b.rank-a.rank);
      for(const {c,p}of ranked){
        used[c]=1;chosen.push([c,p]);
        if(fill(lo|table.occLo[p],hi|table.occHi[p]))return true;
        chosen.pop();used[c]=0;if(expired())break;
      }
      return false;
    }
    for(const state of beam){
      if(expired())break;
      used.fill(0);chosen.length=0;for(const pair of state.entries){used[pair[0]]=1;chosen.push(pair);}
      if(!fill(state.lo,state.hi))continue;
      layout.clear();let valid=true;
      for(const [c,p]of chosen)if(!layout.place(c,p)){valid=false;break;}
      if(!valid)continue;
      layout.recomputeAll();complete++;
      if(laozuCalcBetter(solver,layout.total,laozuCalcFilled(layout),bestScore,bestFilled)){bestScore=layout.total;bestFilled=laozuCalcFilled(layout);best=layout.snapshot();}
    }
  }finally{
    layout.restore(best);layout.recomputeAll();
    solver.coreSeedStats={calls:(solver.coreSeedStats?.calls||0)+1,complete:(solver.coreSeedStats?.complete||0)+complete,nodes:(solver.coreSeedStats?.nodes||0)+nodes};
  }
}
function laozuCoreInitialize(solver,initialize){
  const now=()=>typeof performance!=='undefined'?performance.now():Date.now(),start=now();
  laozuCoreSeed(solver,initialize);
  // Constructor work otherwise lies outside the solver's timed budget.
  if(!solver.byIterations)solver.consumedMs+=Math.max(0,now()-start);
}
function laozuCoreRestart(solver,chunk,initialize){
  if(chunk%4===3&&solver.bestSnap&&solver.bestSnap.length){solver.layout.restore(solver.bestSnap);solver.layout.recomputeAll();}
  else{solver.layout.clear();if(chunk%4===2)initialize();else laozuCoreSeed(solver,initialize);}
}
function laozuCoreRegion(solver,placed,count){
  const guide=laozuCoreGuide(solver),rng=solver.eng.rng,table=solver.table,layout=solver.layout;
  solver.coreGuidedRepack=false;
  if(!guide||rng()>=.65)return null;
  // The second net-gain trial can start from supports or recipients too.
  // The first trial and ordinary exploration retain the core preference.
  const all=solver.netGroupRound===1;
  const cores=all?placed.filter(c=>guide.potential[c]>1e-6):guide.cores.filter(c=>layout.isPlaced(c));if(!cores.length)return null;
  solver.coreGuidedRepack=true;
  function weighted(list,value){
    const ws=list.map(c=>Math.max(1,value(c))),sum=ws.reduce((a,b)=>a+b,0);let pick=rng()*sum;
    for(let i=0;i<list.length;i++){pick-=ws[i];if(pick<=0)return list[i];}return list[list.length-1];
  }
  const core=weighted(cores,c=>{
    let actual=0;for(const d of placed)if(d!==c&&laozuCoreTouch(table,layout.placementOf(c),layout.placementOf(d)))actual+=guide.weights[c*guide.n+d];
    return Math.max(1,guide.potential[c]-actual);
  }),selected=[core];
  // Include one valuable missing neighbor even when it is in another region.
  const missing=placed.filter(d=>d!==core&&guide.weights[core*guide.n+d]>0&&!laozuCoreTouch(table,layout.placementOf(core),layout.placementOf(d)));
  if(missing.length)selected.push(weighted(missing,d=>guide.weights[core*guide.n+d]));
  while(selected.length<count){
    const next=placed.filter(c=>!selected.includes(c)&&selected.some(d=>laozuCoreTouch(table,layout.placementOf(c),layout.placementOf(d))));
    if(!next.length)break;
    selected.push(weighted(next,c=>1+(all?selected.reduce((sum,d)=>sum+guide.weights[d*guide.n+c],0):guide.weights[core*guide.n+c])));
  }
  return selected;
}
function laozuCoreOptions(solver,c,legal,chosen,selected){
  if(!solver.coreGuidedRepack||!solver.coreGuide)return legal;
  const guide=solver.coreGuide,table=solver.table,rng=solver.eng.rng;
  const fixed=solver.layout.placedCandidates().filter(d=>!selected.includes(d)).map(d=>[d,solver.layout.placementOf(d)]);
  const neighbors=fixed.concat(Array.from(chosen));
  return legal.map(p=>{
    let gain=0;for(const [d,q]of neighbors)if(d!==c&&laozuCoreTouch(table,p,q))gain+=guide.weights[c*guide.n+d];
    return {p,rank:gain*(.9+.2*rng())+rng()};
  }).sort((a,b)=>b.rank-a.rank).map(entry=>entry.p);
}


function laozuCalcProductBaseCritMultiplier(objective){
  const value=objective?.productBaseCritMultiplier;
  // Missing API fields keep the historical preference model. UI state owns
  // the explicit migration and chooses two for newly created configurations.
  if(value===undefined)return 1;
  if(value!==1&&value!==2)throw new Error('基础暴击倍率口径只能为 1 或 2');
  return value;
}
function laozuCalcHoldings(catalog,holdings){
  if(!Array.isArray(holdings))throw new Error('持有清单必须是数组');
  const equips=new Map(catalog.equips.map(eq=>[eq.id,eq])),counts=new Map();
  for(const holding of holdings){
    if(!holding||!Number.isInteger(holding.equipId)||!equips.has(holding.equipId))throw new Error('持有清单引用了不存在的法宝');
    if(!Number.isSafeInteger(holding.count)||holding.count<0||holding.count>99)throw new Error('每种法宝的持有数量必须是 0–99 的整数');
    const count=(counts.get(holding.equipId)||0)+holding.count;
    if(count>99)throw new Error('每种法宝的合计持有数量不能超过 99');
    counts.set(holding.equipId,count);
  }
  return counts;
}
// Compiling only owned equipment preserves catalog order and per-copy profiles.
function laozuCalcOwnedCatalog(catalog,holdings){
  const counts=laozuCalcHoldings(catalog,holdings);
  return {attrs:catalog.attrs,skills:catalog.skills,equips:catalog.equips.filter(equip=>counts.get(equip.id)>0)};
}
function laozuCalcObjective(objective){
  // The fill flag is retained on the solver, but never added to real scores.
  // The best-result tuple below gives occupancy an exact, unbounded priority.
  return {...(objective||{kind:'power'}),fillBonus:0};
}
function laozuCalcFilled(layout){
  return laozuSearchPopcount(layout.board.occLo)+laozuSearchPopcount(layout.board.occHi);
}
function laozuCalcSnapshotFilled(solver,snapshot){
  let filled=0;
  for(let i=1;i<snapshot.length;i+=2)filled+=solver.table.cellStart[snapshot[i]+1]-solver.table.cellStart[snapshot[i]];
  return filled;
}
function laozuCalcBetter(solver,score,filled,previousScore,previousFilled){
  if(!Number.isFinite(score))return false;
  if(!Number.isFinite(previousScore))return true;
  return solver.fillBonus>0&&filled!==previousFilled?filled>previousFilled:score>previousScore;
}
function laozuCalcRecord(solver){
  const layout=solver.layout,score=layout.total,filled=laozuCalcFilled(layout);
  const chunkFilled=solver.chunkBestFilled??laozuCalcSnapshotFilled(solver,solver.chunkBestSnap);
  const chunkBetter=laozuCalcBetter(solver,score,filled,solver.chunkBestScore,chunkFilled);
  const bestBetter=laozuCalcBetter(solver,score,filled,solver.bestScore,solver.bestStats.filledCells);
  if(!chunkBetter&&!bestBetter)return;
  const snapshot=layout.snapshot();
  if(chunkBetter){solver.chunkBestScore=score;solver.chunkBestFilled=filled;solver.chunkBestSnap=snapshot;}
  if(bestBetter){
    solver.bestScore=score;solver.bestSnap=snapshot;solver.captureBestStats();
    const ms=solver.elapsedMs();solver.recordMilestone(ms);
    solver.history.push({ms,score,filledCells:filled});solver.chunkImproved=true;
  }
}
function laozuCalcAnnealDelta(solver,beforeScore,beforeFilled,afterScore,afterFilled){
  const delta=afterScore-beforeScore;
  if(!(solver.fillBonus>0)||beforeFilled===afterFilled)return delta;
  // Search is allowed to pass through holes. This bounded temperature-scaled
  // bias affects only the walk, never the exact ordering of retained results.
  const scale=Math.max(Number.MIN_VALUE,solver.T0);
  return Math.max(-scale,Math.min(scale,delta))+(afterFilled-beforeFilled)*scale*.25;
}

class Wn{constructor(e,s){B(this,"seed");B(this,"budgetMs");B(this,"usableCells");B(this,"candidateCount");B(this,"prunedCount");B(this,"candidates");B(this,"table");B(this,"layout");B(this,"eng");B(this,"byIterations");B(this,"totalWork");B(this,"T0");B(this,"T1");B(this,"bestScore",0);B(this,"fillBonus");B(this,"bestSnap",new Int32Array(0));B(this,"bestStats",{atk:0,def:0,hp:0,filledCells:0});B(this,"milestones",[]);B(this,"thread");B(this,"history",[]);B(this,"iterations",0);B(this,"consumedMs",0);B(this,"runningSince",0);B(this,"running",!1);B(this,"stopRequested",!1);B(this,"finished");B(this,"chunkSize");B(this,"soloOrder",[]);B(this,"chunkIndex",0);B(this,"chunkStartIter",0);B(this,"chunkIters",0);B(this,"chunkBestScore",0);B(this,"chunkBestSnap",new Int32Array(0));B(this,"chunkImproved",!1);B(this,"dryChunks",0);this.seed=s.seed??1,this.thread=s.thread??0,this.budgetMs=s.budgetMs??Un,this.byIterations=s.maxIterations!==void 0;const a=_n(laozuCalcOwnedCatalog(e,s.holdings),laozuCalcObjective(s.objective));this.fillBonus=s.objective?.fillBonus??0,this.usableCells=la(s.board);const{candidates:n,prunedCount:l}=awIncumbentCandidates(e,s,Sn(e,s.holdings,this.usableCells,a.equipIndexById),a.equipIndexById);if(this.candidates=n,this.candidateCount=n.length,this.prunedCount=l,this.totalWork=this.byIterations?s.maxIterations:this.budgetMs,this.chunkSize=Math.min(Bn,Math.max(xn,n.length*Cn)),n.length===0||this.usableCells===0){this.table=null,this.layout=null,this.eng=null,this.T0=0,this.T1=0,this.finished=!0;return}const i=new Set(n.map(d=>d.shapeId)),o=kn(e.shapes.filter(d=>i.has(d.id)),s.board);if(o.count===0){this.table=null,this.layout=null,this.eng=null,this.T0=0,this.T1=0,this.finished=!0;return}const c=new Fn(a,o,n,Math.min(n.length,this.usableCells)),u={layout:c,table:o,candidates:n,anchorIndex:Tn(o),rng:Vt(this.seed)};this.table=o,this.layout=c,this.eng=u;const f=$n(u);this.soloOrder=[...n.keys()].sort((d,m)=>{const A=f[d]/n[d].cells;return f[m]/n[m].cells-A}),laozuCoreInitialize(this,()=>tt(u,this.soloOrder)),this.bestScore=c.total,this.bestSnap=c.snapshot(),this.captureBestStats(),this.recordMilestone(0),this.history.push({ms:0,score:this.bestScore}),this.chunkBestScore=this.bestScore,this.chunkBestFilled=this.bestStats.filledCells,this.chunkBestSnap=this.bestSnap,this.chunkImproved=!0,this.chunkIters=this.byIterations?Math.min(this.chunkSize,this.totalWork):this.chunkSize;const v=Math.max(1,Math.abs(this.trueScore(this.bestScore,this.bestStats.filledCells)));this.T0=v*.03,this.T1=v*1e-5,this.finished=!1}get done(){return this.finished}get stopped(){return this.stopRequested}requestStop(){this.stopRequested=!0}progress(){return{elapsedMs:this.elapsedMs(),budgetMs:this.budgetMs,iterations:this.iterations,bestScore:this.trueScore(this.bestScore,this.bestStats.filledCells),thread:this.thread,best:this.bestSnapshot()}}bestSnapshot(){if(!this.table||this.bestSnap.length===0)return null;const e=Zt(this.bestSnap,this.table,this.candidates);return{score:this.trueScore(this.bestScore,this.bestStats.filledCells),pieces:e,...this.bestStats}}trueScore(e,s){return e}recordMilestone(e){if(this.milestones.push({ms:e,iterations:this.iterations,score:this.bestScore,snap:this.bestSnap,stats:{...this.bestStats}}),this.milestones.length>Yn){const s=this.milestones.length-1;this.milestones=this.milestones.filter((a,n)=>n%2===0||n===s)}}captureBestStats(){const e=this.layout;if(!e)return;const s=e.scoring.ctx,a=s.attrIds.length,n=e.scoring.values;let l=0,i=0,o=0,c=0;for(let u=0;u<e.slotEquip.length;u++){if(e.slotEquip[u]===W)continue;const f=u*a;l+=n[f+s.iAtk],i+=n[f+s.iDef],o+=n[f+s.iHp];const v=e.board.placement[u];c+=this.table.cellStart[v+1]-this.table.cellStart[v]}this.bestStats={atk:l,def:i,hp:o,filledCells:c}}elapsedMs(){return this.running?this.consumedMs+(U1()-this.runningSince):this.consumedMs}workDone(){return this.byIterations?this.iterations:this.elapsedMs()}startChunk(chunk){
      const eng=this.eng,layout=this.layout;
      this.chunkIndex=chunk;this.chunkStartIter=this.iterations;
      this.chunkIters=this.byIterations?Math.max(1,Math.min(this.chunkSize,this.totalWork-this.iterations)):this.chunkSize;
      eng.rng=Vt(this.seed+chunk*Pn);
      laozuCoreRestart(this,chunk,()=>tt(eng,this.soloOrder));
      this.chunkBestScore=layout.total;this.chunkBestFilled=laozuCalcFilled(layout);this.chunkBestSnap=layout.snapshot();this.chunkImproved=false;
      laozuCalcRecord(this);
    }endChunk(){
      if(!this.layout)return;
      this.layout.restore(this.chunkBestSnap);this.polish();laozuCalcRecord(this);
      this.dryChunks=this.chunkImproved?0:this.dryChunks+1;
    }runSlice(milliseconds){
      if(this.finished)return true;
      const eng=this.eng,layout=this.layout,started=U1();this.runningSince=started;this.running=true;
      const finishSlice=done=>{this.consumedMs+=U1()-started;this.running=false;this.finished=this.finished||done;return done;};
      for(;;){
        if(this.stopRequested||this.workDone()>=Math.max(0,this.totalWork-(this.byIterations?0:8))){this.endChunk();return finishSlice(true);}
        if(U1()-started>=milliseconds)return finishSlice(false);
        if(this.iterations-this.chunkStartIter>=this.chunkIters){this.endChunk();this.startChunk(this.chunkIndex+1);continue;}
        const phase=Math.min(1,(this.iterations-this.chunkStartIter)/this.chunkIters),temperature=this.T0*Math.pow(this.T1/this.T0,phase);
        for(let attempt=0;attempt<Gn;attempt++){
          if(this.stopRequested||this.byIterations&&this.iterations>=this.totalWork||!this.byIterations&&(this.iterations&7)===0&&this.elapsedMs()>=Math.max(0,this.budgetMs-8))break;
          this.iterations++;
          const beforeScore=layout.total,beforeFilled=laozuCalcFilled(layout);
          const undo=laozuSearchPick(eng.rng,layout,this.usableCells,st,zn,this)(eng);
          if(!undo)continue;
          // A valid proposal is a result candidate even if the walk rejects it.
          laozuCalcRecord(this);
          const delta=laozuCalcAnnealDelta(this,beforeScore,beforeFilled,layout.total,laozuCalcFilled(layout));
          if(!(delta>=0||eng.rng()<Math.exp(delta/temperature)))undo();
        }
      }
    }materializeMilestones(){return this.table?this.milestones.map(e=>({ms:e.ms,iterations:e.iterations,score:this.trueScore(e.score,e.stats.filledCells),pieces:Zt(e.snap,this.table,this.candidates),...e.stats})):[]}polish(){laozuSearchPolish(this)}countUnplacedThatFit(){const e=this.layout,s=this.table;if(!e||!s)return 0;let a=0;for(const n of e.unplacedCandidates()){const l=s.byShape.get(this.candidates[n].shapeId);if(l){for(let i=l.start;i<l.end;i++)if(e.canPlace(i)){a++;break}}}return a}finish(){if(this.layout){this.layout.restore(this.bestSnap);this.layout.recomputeAll();this.polish();laozuCalcRecord(this);}const e={seed:this.seed,iterations:this.iterations,elapsedMs:this.elapsedMs(),stopped:this.stopRequested,history:this.history,milestones:this.materializeMilestones(),candidateCount:this.candidateCount,prunedCount:this.prunedCount,usableCells:this.usableCells};if(!this.layout||!this.table)return{...e,pieces:[],score:0,filledCells:0,drift:0,unusedByEquip:es(this.candidates,[]),unplacedThatFit:0};this.layout.restore(this.bestSnap),this.polish();const s=this.layout.total;this.layout.recomputeAll();const a=Math.abs(this.layout.total-s),n=Qn(this.layout,this.table,this.candidates),l=n.reduce((i,o)=>i+o.cells.length,0);return{...e,pieces:n,score:this.trueScore(this.layout.total,l),filledCells:l,drift:a,unusedByEquip:es(this.candidates,n.map(i=>i.candidateIndex)),unplacedThatFit:this.countUnplacedThatFit()}}}
Wn=class extends Wn{
  constructor(catalog,request){super(catalog,request);awSeedSolver(this,catalog,request);}
  bestSnapshot(){return awIncumbentView(this,super.bestSnapshot(),Zt);}
  progress(){const value=super.progress();return value.best?{...value,bestScore:value.best.score}:value;}
  finish(){return awIncumbentFinish(this,super.finish(),Zt,es);}
};
const ia=(t,e,s,a)=>{const n=a[t];return{candidateIndex:t,equipId:n.equipId,copyIndex:n.copyIndex,awakenLevel:n.awakenLevel,name:n.name,tier:n.tier,element:n.element,shapeId:n.shapeId,row:s.anchorRow[e],col:s.anchorCol[e],cells:An(s,e)}},oa=t=>t.sort((e,s)=>e.equipId-s.equipId||(e.cells[0]??0)-(s.cells[0]??0)),Zt=(t,e,s)=>{const a=[];for(let n=0;n<t.length;n+=2)a.push(ia(t[n],t[n+1],e,s));return oa(a)},Qn=(t,e,s)=>{const a=[];for(const n of t.placedCandidates()){const l=t.placementOf(n);l!==se&&a.push(ia(n,l,e,s))}return oa(a)},es=(t,e)=>{const s=new Set(e),a=new Map;for(const n of t){if(s.has(n.index))continue;const l=a.get(n.equipId)??{equipId:n.equipId,name:n.name,tier:n.tier,count:0};l.count++,a.set(n.equipId,l)}return[...a.values()].sort((n,l)=>n.equipId-l.equipId)},K1=15,St=()=>{const t=typeof navigator<"u"&&typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:4;return Math.max(1,Math.min(4,t-1))},ts=function mainRunner(catalog, request, options = {}) {
  let solver, closed = false, stopped = false, resolve, reject;
  const promise = new Promise((a, b) => { resolve = a; reject = b; });
  const schedule = bn();
  const step = () => {
    if (closed) return;
    try {
      if (!solver) solver = new Wn(catalog, request);
      if (stopped) solver.requestStop();
      if (solver.runSlice(gn)) {
        const result = solver.finish();
        if (!Number.isFinite(result?.score) || !Array.isArray(result?.pieces)) throw Error('计算未返回有效结果');
        closed = true; resolve(result); return;
      }
      options.onProgress?.(solver.progress());
      schedule(step);
    } catch (error) { closed = true; reject(error); }
  };
  schedule(step);
  return {
    promise, info: Promise.resolve({mode: 'main-thread', threads: 1}),
    stop() { stopped = true; solver?.requestStop(); },
    cancel() {
      if (closed) return;
      closed = true; solver?.requestStop();
      const error = Error('计算已取消'); error.name = 'AbortError'; reject(error);
    }
  };
},u0=(t,e,s,a,n)=>t&&e!==a?e>a:s>n,Kn=(t,e)=>t.reduce((s,a)=>u0(e,a.filledCells,a.score,s.filledCells,s.score)?a:s),Xn=(t,e)=>{let s=null,a=0;for(const n of t){const l=n.best?.filledCells??0;if(s===null){s=n,a=l;continue}const i=u0(e,l,n.bestScore,a,s.bestScore),o=!i&&!u0(e,a,s.bestScore,l,n.bestScore);(i||o&&n.thread<s.thread)&&(s=n,a=l)}return s},ss=t=>({pieces:[],score:Number.NEGATIVE_INFINITY,iterations:0,elapsedMs:0,seed:t.seed??1,stopped:!1,history:[],milestones:[],candidateCount:0,prunedCount:0,usableCells:0,filledCells:0,drift:0,unusedByEquip:[],unplacedThatFit:0}),Vn=function workerRunner(catalog, request, options = {}) {
  if (options.forceMainThread || typeof Worker === 'undefined') return ts(catalog, request, options);
  // Each postMessage clones its inputs. The solver builds candidates only from
  // holdings, including zero-count rows that it still validates. Keep all skill
  // rules because awakening can replace a piece's original skill list.
  const held = new Set(Array.isArray(request.holdings) ? request.holdings.map(row => row?.equipId) : []);
  const equips = catalog.equips.filter(row => held.has(row.id));
  const shapes = new Set(equips.map(row => row.shapeId));
  const solverCatalog = {attrs:catalog.attrs, skills:catalog.skills, equips,
    shapes:catalog.shapes.filter(row => shapes.has(row.id))};
  const count = Math.max(1, Math.min(K1, Math.floor(Number(options.threads) || St())));
  const fillFirst = (request.objective?.fillBonus ?? 0) > 0;
  const records = [], results = [], progress = new Map(), timers = new Set();
  const started = Date.now(), budget = Math.max(1, Number(request.budgetMs) || 20000);
  let closed = false, stopped = false, fallback = null, infoSent = false, launching = true;
  let resolve, reject, resolveInfo, stopTimer = null;
  const promise = new Promise((a, b) => { resolve = a; reject = b; });
  const info = new Promise(a => { resolveInfo = a; });
  const timer = (fn, ms) => {
    const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id;
  };
  const clear = id => { clearTimeout(id); timers.delete(id); };
  const tell = value => { if (!infoSent) { infoSent = true; resolveInfo(value); } };
  const terminate = record => { clear(record.readyTimer); try { record.worker.terminate(); } catch {} };
  const cleanup = () => { for (const id of timers) clearTimeout(id); timers.clear(); records.forEach(terminate); };
  const valid = value => Number.isFinite(value?.score) && Array.isArray(value?.pieces) && Number.isFinite(value?.filledCells);
  const complete = () => {
    if (closed) return;
    if (!results.length) return useFallback();
    closed = true; cleanup();
    const best = Kn(results, fillFirst);
    resolve({...best, iterations: results.reduce((sum, item) => sum + Math.max(0, item.iterations || 0), 0),
      stopped: stopped || results.some(item => item.stopped),
      partial: records.some(record => record.failed),
      warning: records.some(record => record.failed) ? '部分计算线程提前结束，已保留其余线程及已收到的有效解' : undefined});
  };
  const fail = error => { if (closed) return; closed = true; cleanup(); tell({mode:'main-thread',threads:1}); reject(error); };
  const useFallback = () => {
    if (closed || fallback) return;
    cleanup(); tell({mode:'main-thread',threads:1});
    try {
      const remaining = Math.max(1, budget - (Date.now() - started));
      fallback = ts(catalog, {...request, budgetMs: remaining}, options);
      if (stopped) fallback.stop();
      fallback.promise.then(result => {
        if (closed) return;
        if (!valid(result)) return fail(Error('计算线程异常，重试也未返回有效结果'));
        closed = true; resolve({...result, recovered: true, warning: '计算线程不可用，已通过主线程分片完成'});
      }, fail);
    } catch (error) { fail(error); }
  };
  const check = () => { if (!launching && !closed && !fallback && records.every(record => record.done)) complete(); };
  const rememberBest = (record, item) => {
    if (!valid(item.best)) return;
    record.lastValid = item;
    const points = record.milestones, previous = points[points.length - 1];
    const best = item.best;
    if (previous && previous.score === best.score && previous.filledCells === best.filledCells) return;
    // Progress messages already carry the physical layout. Keep observed improvements
    // at their actual reporting times, using the solver's milestone retention limit.
    points.push({...best, ms:item.elapsedMs, iterations:item.iterations});
    if (points.length > Yn) record.milestones = points.filter((_, index) => index % 2 === 0 || index === points.length - 1);
  };
  const salvage = record => {
    const item = record.lastValid;
    if (!item) return;
    const best = item.best, milestones = record.milestones;
    const history = milestones.map(({ms, score, filledCells}) => ({ms, score, filledCells}));
    if (item.elapsedMs > history[history.length - 1].ms) {
      history.push({ms:item.elapsedMs, score:best.score, filledCells:best.filledCells});
    }
    results.push({...best, iterations: item.iterations || 0, elapsedMs: item.elapsedMs || 0,
      stopped: true, seed: (request.seed ?? 1) + record.id * 7919,
      usableCells: la(request.board), history, milestones, drift: 0,
      unusedByEquip: [], unplacedThatFit: 0, candidateCount: 0, prunedCount: 0, partial: true});
  };
  const failed = record => {
    if (closed || fallback || record.done) return;
    record.done = true; record.failed = true; salvage(record); terminate(record); check();
  };
  timer(() => { for (const record of records) failed(record); check(); }, budget + Math.max(1500, Math.min(5000, budget * 0.2)));
  for (let id = 0; id < count; id++) {
    let worker;
    try { worker = new In(); } catch { break; }
    const record = {id, worker, ready: false, done: false, failed: false, readyTimer: null,
      lastValid: null, milestones: []};
    records.push(record);
    record.readyTimer = timer(() => failed(record), wn);
    worker.onmessage = event => {
      if (closed || fallback || record.done) return;
      const message = event.data || {};
      try {
        if (message.type === 'ready') {
          if (record.ready) return;
          record.ready = true; clear(record.readyTimer); tell({mode:'worker',threads:records.length});
          worker.postMessage({type:'solve',catalog:solverCatalog,request:{...request,seed:(request.seed ?? 1)+id*7919,thread:id}});
          if (stopped) worker.postMessage({type:'stop'});
        } else if (message.type === 'progress') {
          const value = message.progress;
          if (!value || !Number.isFinite(value.bestScore)) return;
          rememberBest(record, value);
          progress.set(id, {...value, thread:id});
          const best = Xn(progress.values(), fillFirst);
          if (best) options.onProgress?.({...best,iterations:[...progress.values()].reduce((sum,item)=>sum+(item.iterations||0),0)});
        } else if (message.type === 'done') {
          if (!valid(message.result)) return failed(record);
          results.push(message.result); record.done = true; terminate(record); check();
        } else if (message.type === 'error') failed(record);
      } catch { failed(record); }
    };
    worker.onerror = () => failed(record);
    worker.onmessageerror = () => failed(record);
  }
  launching = false; check();
  return {
    promise, info,
    stop() {
      if (closed || stopped) return;
      stopped = true;
      if (fallback) { fallback.stop(); return; }
      for (const record of records) if (!record.done) {
        try { record.worker.postMessage({type:'stop'}); } catch { failed(record); }
      }
      if (!closed && !fallback && !stopTimer) stopTimer = timer(() => {
        for (const record of records) failed(record); check();
      }, 800);
    },
    cancel() {
      if (closed) return;
      closed = true; cleanup(); fallback?.cancel?.(); tell({mode:'worker',threads:records.length});
      const error = Error('计算已取消'); error.name = 'AbortError'; reject(error);
    }
  };
},Jn=(t,e,s)=>{const a=[],n=new Set(e.blocked),l=new Map;for(const c of t){if(c.cells.length===0){a.push(`${c.name} 没有占据任何格`);continue}for(const u of c.cells){const f=$e(u),v=Ee(u);(f<0||f>=e.rows||v<0||v>=e.cols)&&a.push(`${c.name} 的格 (${f},${v}) 越出背包 ${e.rows}×${e.cols}`),n.has(u)&&a.push(`${c.name} 占据了不可用格 (${f},${v})`);const d=l.get(u);d?a.push(`${c.name} 与 ${d.name} 在格 (${f},${v}) 重叠`):l.set(u,c)}}const i=new Map;for(const c of s)i.set(c.equipId,(i.get(c.equipId)??0)+c.count);const o=new Map;for(const c of t)o.set(c.equipId,(o.get(c.equipId)??0)+1);for(const[c,u]of o){const f=i.get(c)??0;u>f&&a.push(`法宝 ${c} 用了 ${u} 件，但只持有 ${f} 件`)}a.push(...stateUiLayoutErrors(t,e,s));const usedCopies=new Set;for(const piece of t){if(piece.copyIndex===undefined)continue;const count=i.get(piece.equipId)||0,key=piece.equipId+":"+piece.copyIndex;if(!Number.isInteger(piece.copyIndex)||piece.copyIndex<0||piece.copyIndex>=count)a.push(piece.name+" 的单件编号不在持有清单内");if(usedCopies.has(key))a.push(piece.name+" 的同一件法宝被重复使用");usedCopies.add(key);}return a},A1="wydl-bag:official:v1:state",Ft=1,A0=[2001,2002,2003,2009,2025,2027,2045,2047,2049,2069,2070,2072,2082],da=t=>z.attrs.find(e=>e.id===t),ua=t=>da(t)?.nPower??0,as=t=>String(Number(t.toFixed(3))),ca=(t,policy)=>t===0&&policy!=="zero"?Zn:t??1,Zn=.01,q0=()=>Object.fromEntries(A0.map(t=>[t,1]));q0();const ae=C({}),ke=C(le),he=C(J),qe=C([]),O1=C(35),_0=C(!1),Ye=C(q0()),ie=C("power"),u1=C(!1),er=1e7,Ke=C("linear"),Ne=C({}),Aw=C({}),Ac=C([0,0,0,0]),De=C(Array(x1).fill(0)),He=C(2e4),Xe=C(1),P1=C(1),c1=C(St()),Be=C("edit"),Ae=C(null),pa=t=>{const e=new Map(z.equips.map(a=>[a.id,a])),s=[];for(const a of t){const n=e.get(a.equipId);if(!n||a.cells.length===0)return null;s.push({candidateIndex:s.length,equipId:n.id,name:n.name,tier:n.tier,element:n.element,shapeId:n.shapeId,...awMetadata(a),row:Math.min(...a.cells.map($e)),col:Math.min(...a.cells.map(Ee)),cells:[...a.cells]})}return s},ns=te(()=>{const t=Ae.value;return t?pa(t.pieces):null}),ha=(t,e="之前摆盘")=>{const s=new Set(qe.value);for(const a of t)for(const n of a.cells){const l=$e(n),i=Ee(n);if(l>=ke.value||i>=he.value)return`${e}越出了背包范围`;if(s.has(n))return`${e}压在了「未解锁」格上`}return null},$0=te(()=>{const t=Ae.value;return t?ha(t.pieces):null}),Ve=C(!0),Bt=C({}),c0=te(()=>yn(ke.value,he.value,qe.value)),ue=te(()=>la(c0.value)),Te=te(()=>Object.entries(ae.value).filter(([,t])=>t>0).map(([t,e])=>({equipId:Number(t),count:e}))),Je=te(()=>Te.value.reduce((t,e)=>t+e.count,0)),q1=te(()=>{const t=new Map(z.shapes.map(s=>[s.id,s.cells.length])),e=new Map(z.equips.map(s=>[s.id,s]));return Te.value.reduce((s,a)=>s+(t.get(e.get(a.equipId).shapeId)??0)*a.count,0)}),ma=te(()=>acMergeBase(pn(z.talents,De.value.slice(0,4)),Ac.value)),We=te(()=>{const t=u1.value?er:0,e=Ne.value,s=pn(z.talents,De.value.slice(0,4));return ie.value==="power"?{kind:"power",fillBonus:t,elderStars:e,talents:s,awaken:Aw.value,acquiredTalentPicks:Ac.value,innateTalentPicks:De.value.slice(0,4),zeroWeightPolicy:stateUiZeroWeightPolicy.value,productBaseCritMultiplier:stateUiProductBaseCritMultiplier.value}:{kind:"weighted",mode:Ke.value,critRate:O1.value/100,weights:Object.fromEntries(A0.map(a=>[a,ua(a)*ca(Ye.value[a],stateUiZeroWeightPolicy.value)])),fillBonus:t,elderStars:e,talents:s,awaken:Aw.value,acquiredTalentPicks:Ac.value,innateTalentPicks:De.value.slice(0,4),zeroWeightPolicy:stateUiZeroWeightPolicy.value,productBaseCritMultiplier:stateUiProductBaseCritMultiplier.value}}),at=te(()=>De.value.slice(4).some(Boolean)||Ac.value.slice(4).some(Boolean)?'天赋超过四格，请先清理第 5 格及之后的词条':Te.value.length===0?"请先录入持有的法宝":ue.value===0?"请先配置背包可用格":null),tr=te(()=>{const t=[];return q1.value>0&&q1.value<ue.value&&t.push(`持有法宝共占 ${q1.value} 格，不足以填满 ${ue.value} 个可用格`),ie.value==="weighted"&&Ke.value==="product"&&!_0.value&&t.push(`乘积模式使用默认暴击率 ${O1.value}%，可在目标设置中修改`),t}),fa=()=>({version:Ft,holdings:ae.value,boardRows:ke.value,boardCols:he.value,blockedCells:qe.value,critRatePct:O1.value,critRateTouched:_0.value,weightMul:Ye.value,...stateUiLegacyWeightTag(Ye.value),objectiveKind:ie.value,weightedMode:Ke.value,fillFirst:u1.value,budgetMs:He.value,budgetPresetVersion:1,seed:Xe.value,elementFilter:P1.value,threads:c1.value,currentLayout:Ae.value,elderStars:Ne.value,awaken:Aw.value,acquiredTalentPicks:Ac.value,talentPicks:De.value,zeroWeightPolicy:stateUiZeroWeightPolicy.value,productBaseCritMultiplier:stateUiProductBaseCritMultiplier.value}),xt=new Set(z.equips.map(t=>t.id)),va=new Set(z.equips.filter(t=>t.quality===5).map(t=>t.id)),K=()=>stateUiSave(),sr=stateUiRestoreCurrent,Ia=t=>stateUiLoad(t),stateUiApplyNormalized=t=>{if(t.version===Ft){if(t.holdings&&typeof t.holdings=="object"){const e={};for(const[s,a]of Object.entries(t.holdings)){const n=Number(s);xt.has(n)&&Number.isFinite(a)&&a>0&&(e[n]=Math.floor(a))}ae.value=e}if(Number.isInteger(t.boardRows)&&t.boardRows>=1&&t.boardRows<=le&&(ke.value=t.boardRows),Number.isInteger(t.boardCols)&&t.boardCols>=1&&t.boardCols<=J&&(he.value=t.boardCols),Array.isArray(t.blockedCells)&&(qe.value=t.blockedCells.filter(e=>Number.isInteger(e)&&e>=0&&e<le*J)),Number.isFinite(t.critRatePct)&&(O1.value=Math.min(100,Math.max(0,t.critRatePct))),typeof t.critRateTouched=="boolean"&&(_0.value=t.critRateTouched),t.weightMul&&typeof t.weightMul=="object"){const e=q0();for(const s of A0){const a=t.weightMul[s];typeof a=="number"&&Number.isFinite(a)&&a>=0&&(e[s]=Math.floor(a))}Ye.value=e}(t.objectiveKind==="power"||t.objectiveKind==="weighted")&&(ie.value=t.objectiveKind),(t.weightedMode==="linear"||t.weightedMode==="product")&&(Ke.value=t.weightedMode),typeof t.fillFirst=="boolean"&&(u1.value=t.fillFirst),Number.isFinite(t.budgetMs)&&(He.value=Math.min(12e4,Math.max(500,t.budgetMs))),Number.isInteger(t.seed)&&(Xe.value=t.seed),Number.isInteger(t.elementFilter)&&(P1.value=t.elementFilter),Number.isInteger(t.threads)&&(c1.value=Math.min(15,Math.max(1,t.threads))),Ae.value=rr(t.currentLayout),Ne.value=nr(t.elderStars),Aw.value=awRestore(t.awaken,ae.value),Ac.value=acValidate(t.acquiredTalentPicks),De.value=ar(t.talentPicks)}},ga=new Set(z.talents.map(t=>t.id)),ar=t=>{const e=Array(Math.max(x1,Math.min(z.talents.length,Array.isArray(t)?t.length:0))).fill(0);if(!Array.isArray(t))return e;const s=new Set;for(let a=0;a<e.length;a++){const n=t[a];typeof n=="number"&&ga.has(n)&&!s.has(n)&&(e[a]=n,s.add(n))}while(e.length>x1&&e[e.length-1]===0)e.pop();return e},nr=t=>{if(!t||typeof t!="object")return{};const e={};for(const[s,a]of Object.entries(t)){const n=Number(s);va.has(n)&&Number.isInteger(a)&&a>=1&&a<=k0&&(e[n]=a)}return e},wa=t=>{if(!Array.isArray(t))return null;const e=new Set,s=[],copies=new Map;for(const a of t){if(!a||!xt.has(a.equipId)||!Array.isArray(a.cells)||a.cells.length===0)return null;for(const n of a.cells){if(!Number.isInteger(n)||n<0||n>=le*J||e.has(n))return null;e.add(n)}const copy=a.copyIndex??(copies.get(a.equipId)||0);if(!Number.isInteger(copy)||copy<0||copy>=99)return null;if(a.awakenLevel!==undefined&&(!Number.isInteger(a.awakenLevel)||a.awakenLevel<0||a.awakenLevel>(AWDB[a.equipId]?.maxLevel??0)))return null;copies.set(a.equipId,Math.max(copies.get(a.equipId)||0,copy+1));s.push({equipId:a.equipId,...awMetadata(a,copy),cells:[...a.cells].sort((n,l)=>n-l)})}return s},rr=t=>{if(!t||typeof t!="object")return null;const e=wa(t.pieces);if(!e)return null;const s=Number.isInteger(t.missing)&&t.missing>=0?t.missing:0;return{pieces:e,missing:s,...(Array.isArray(t.unexplainedCells)&&t.unexplainedCells.some(c=>Number.isInteger(c)&&c>=0&&c<42)?{unexplainedCells:[...new Set(t.unexplainedCells.filter(c=>Number.isInteger(c)&&c>=0&&c<42))].sort((a,b)=>a-b)}:{}),savedAt:typeof t.savedAt=="string"?t.savedAt:""}},lr=()=>{stateUiCancelSolve("已清空全部输入",true);stateUiZeroWeightPolicy.value="zero";stateUiProductBaseCritMultiplier.value=2;ae.value={},ke.value=le,he.value=J,qe.value=[],Ae.value=null,Ne.value={},Aw.value={},Ac.value=[0,0,0,0],De.value=Array(x1).fill(0),O1.value=35,_0.value=!1,Ye.value=q0(),ie.value="power",Ke.value="linear",u1.value=!1,He.value=2e4,Xe.value=1,c1.value=St();stateUiWeightNotice.value="";stateUiWriteCurrent(true)},E0=(t,e)=>{if(!xt.has(t)||!Number.isFinite(e))return;e=Math.max(0,Math.min(99,Math.floor(e)));const s={...ae.value};e>0?s[t]=e:delete s[t],ae.value=s,Aw.value=awRestore(Aw.value,s),K()},ir=()=>{ae.value={},Aw.value={},Bt.value={},K()},or=(t,e)=>{if(t===e||!xt.has(t)||!xt.has(e))return;if((ae.value[t]||0)+(ae.value[e]||0)>99){alert("合并后的持有数量超过 99，请先调整数量。");return;}const s={...ae.value},a=s[t]??0;delete s[t],a>0&&(s[e]=(s[e]??0)+a),ae.value=s,K()},dr=(t,e)=>{const s=X(t,e),a=new Set(qe.value);a.has(s)?a.delete(s):a.add(s),qe.value=[...a].sort((n,l)=>n-l),K()},ur=(t,e)=>{if(!va.has(t))return;const s={...Ne.value};Number.isInteger(e)&&e>=1&&e<=k0?s[t]=e:delete s[t],Ne.value=s,K()},cr=(t,e)=>{if(!Number.isInteger(t)||t<0||t>=De.value.length)return;const s=ga.has(e);if(s&&De.value.some((n,l)=>l!==t&&n===e))return;const a=[...De.value];a[t]=s?e:0,De.value=a,K()},pr=(t,e)=>{const s={};for(const[a,n]of Object.entries(t)){const l=Number(a);!xt.has(l)||!Number.isFinite(n)||n<=0||(s[l]=Math.floor(n))}ae.value=s,Aw.value=awRestore(Aw.value,s),e&&(Ae.value=e),K()},hr=t=>{qe.value=[...new Set(t)].filter(e=>Number.isInteger(e)&&e>=0&&e<le*J).sort((e,s)=>e-s),K()},ba="wydl-bag:official:v1:plans",f1=C([]),ya=stateUiWritePlans,mr=()=>{let t=null;try{t=localStorage.getItem(ba)}catch{return}if(t)try{const e=JSON.parse(t);if(!Array.isArray(e))return;f1.value=e.filter(s=>s&&typeof s.name=="string"&&s.state&&s.state.version===Ft).map(s=>({...s,pieceCount:typeof s.pieceCount=="number"?s.pieceCount:Object.values(s.state.holdings??{}).reduce((a,n)=>a+n,0)}))}catch{}},rs=t=>{const e=t.trim();if(!e)return;const s=new Date().toISOString(),a=fa(),n=Object.values(a.holdings).reduce((o,c)=>o+c,0),l={name:e,savedAt:s,pieceCount:n,state:a},i=f1.value.filter(o=>o.name!==e);ya([l,...i])},fr=t=>{ya(f1.value.filter(e=>e.name!==t))},vr=t=>{const e=f1.value.find(s=>s.name===t);if(e)try{Ia(e.state);K();}catch(error){alert("方案未载入："+error.message);}},ka="wydl-bag:official:v1:layouts",R1=C([]),D1=C(""),Aa=t=>{R1.value=t;try{localStorage.setItem(ka,JSON.stringify(t))}catch{Ve.value=!1}},Ir=()=>{let t=null;try{t=localStorage.getItem(ka)}catch{return}if(t)try{const e=JSON.parse(t);if(!Array.isArray(e))return;const s=[];for(const a of e){if(!a||typeof a.name!="string"||!a.name.trim())continue;const n=wa(a.pieces);!n||n.length===0||s.push({name:a.name,savedAt:typeof a.savedAt=="string"?a.savedAt:"",objectiveKind:a.objectiveKind==="weighted"?"weighted":"power",score:Number.isFinite(a.score)?a.score:0,pieces:n})}R1.value=s}catch{}},gr=(t,e,s,a)=>{const n=t.trim();if(!n||e.length===0)return;const l=new Date().toISOString(),i={name:n,savedAt:l,objectiveKind:a,score:s,pieces:e.map(o=>({equipId:o.equipId,...awMetadata(o),awakenLevel:awLevelForPiece(o),cells:[...o.cells].sort((c,u)=>c-u)}))};Aa([i,...R1.value.filter(o=>o.name!==n)]),D1.value=n},wr=t=>{Aa(R1.value.filter(e=>e.name!==t)),D1.value===t&&(D1.value="")},br={2001:"攻击力",2002:"防御",2003:"生命值",2004:"攻击%",2005:"防御%",2006:"生命%",2025:"增伤",2027:"暴伤",2045:"治疗",2047:"汲取",2049:"强汲取",2069:"护盾"},yr=new Map(z.attrs.map(t=>[t.id,t.name])),kr=new Map(z.skills.map(t=>[t.id,t])),Ar=t=>br[t]??yr.get(t)??`属性${t}`,_1=t=>{const e=t/100;return`${Number.isInteger(e)?e:e.toFixed(1)}%`},qr=t=>{const e=[];for(let s=1;s<=8;s++)t&1<<s&&e.push(Fe[s]);return e.join("/")||"无"},_r=t=>t.buffs.map(e=>({scope:t.scope,scopeLabel:t.scope==="self"?"自身":"相邻",text:`${qr(t.elementMask)}系 ${Ar(e.attr)} +${_1(e.value)}`,desc:t.desc})),Mr=t=>t.skillIds.flatMap(e=>{const s=kr.get(e);return s?_r(s):[]}),X1=(t,e,s)=>({atk:l1(t,e,s,2001,t.base.find(a=>a.attr===2001)?.value??0),def:l1(t,e,s,2002,t.base.find(a=>a.attr===2002)?.value??0),hp:l1(t,e,s,2003,t.base.find(a=>a.attr===2003)?.value??0)}),nt=(t,e)=>_t(t,e)>0,Sr=(t,e)=>{const s=e?.[t.weaponForm];return!!s&&Object.values(s).some(a=>a>0)},Fr={2004:"攻",2005:"防",2006:"命"},Br=t=>`${t.name}（${na(t.form)}${Fr[t.attr]??""}+${_1(t.value)}）`,xr=t=>"★".repeat(t)+"☆".repeat(Math.max(0,k0-t)),Cr=(t,e)=>{const s=_t(t,e);return s?`${e}星 +${Math.round(s*100)}%`:`${e}星`},T1=t=>["","一阶","二阶","三阶","四阶","五阶"][t]??`${t}阶`,oe=t=>Math.round(t).toLocaleString("zh-CN"),rt=(t,e)=>e>0?`${(t/e*100).toFixed(1)}%`:"—",ls=({score:t,live:e,mismatch:s})=>s?r("span",{class:"warn",children:[" · 暂不对照（",s,"）"]}):e===null?null:t>=e?r("span",{class:"ok",children:[" ","· 比实时摆盘高 ",oe(t-e),"（+",rt(t-e,e),"）"]}):r("span",{class:"warn",children:[" ","· 比实时摆盘低 ",oe(e-t),"（−",rt(e-t,e),"）"]});function Pr({best:t,selected:e,onSelect:s,milestones:a,replayAt:n,onReplay:l,running:i}){const o=new Set(qe.value),c=ns.value,u=R1.value,f=u.find(_=>_.name===D1.value)??u[0]??null,v=f?pa(f.pieces):null,d=Be.value==="current"&&c?"current":Be.value==="saved"&&v?"saved":Be.value==="layout"&&t?"layout":"edit",m=d==="edit",A=d==="current"?c:d==="saved"?v:t?.pieces??[],h=_=>{const p=Q1(z,_,We.value);return ie.value==="power"?p.powerTotal:p.weightedTotal},b=d==="saved"?h(v):d==="current"?h(c):null,I=!screenshotLayoutIncomplete(Ae.value),y=t&&!e0.value&&(d==="saved"||d==="current"&&I)?h(t.pieces):null,S=d==="saved"?ha(f.pieces,"这份摆盘"):null,O=()=>{if(!t)return;const _=h(t.pieces),p=`摆盘${u.length+1} · ${oe(_)}分`,g=prompt("收藏这份摆盘，起个名字（同名覆盖）：",p);g!==null&&gr(g.trim()||p,t.pieces,_,ie.value)},E=new Map;A.forEach((_,p)=>_.cells.forEach(g=>E.set(g,p)));const N=new Map;A.forEach((_,p)=>{let g=-1,w=1/0,q=1/0;for(const k of _.cells){const M=$e(k),T=Ee(k);(M<w||M===w&&T<q)&&(w=M,q=T,g=k)}N.set(p,g)});const D=(_,p)=>{const g=E.get(X(_,p));if(g===void 0){const x=(j,$)=>j>=0&&$>=0&&j<ke.value&&$<he.value&&E.get(X(j,$))===void 0,H=[];return x(_-1,p)&&H.push("inset 0 1px 0 0 var(--line)"),x(_,p-1)&&H.push("inset 1px 0 0 0 var(--line)"),H.join(", ")}const w=(x,H)=>x<0||H<0||x>=ke.value||H>=he.value?g:E.get(X(x,H)),q=x=>x===void 0?2:1,k=w(_-1,p),M=w(_+1,p),T=w(_,p-1),P=w(_,p+1),F=[];return k!==g?F.push(`inset 0 ${q(k)}px 0 0 var(--outline)`):_>0&&F.push("inset 0 1px 0 0 var(--cell-inner)"),M!==g&&F.push(`inset 0 -${q(M)}px 0 0 var(--outline)`),T!==g?F.push(`inset ${q(T)}px 0 0 0 var(--outline)`):p>0&&F.push("inset 1px 0 0 0 var(--cell-inner)"),P!==g&&F.push(`inset -${q(P)}px 0 0 0 var(--outline)`),F.join(", ")};return r("section",{class:"panel fill",id:"board",children:[r(stateUiResultNotice,{}),r("h2",{children:["背包摆盘",r("span",{class:"muted small",children:[" · ",ue," 个可用格"]}),r("span",{class:"right modes",children:[r("button",{type:"button",class:d==="edit"?"mode on":"mode",onClick:()=>Be.value="edit",children:"编辑背包"}),r("button",{type:"button",class:d==="layout"?"mode on":"mode",disabled:!t,onClick:()=>Be.value="layout",children:"实时摆盘"}),r("button",{type:"button",class:d==="current"?"mode on":"mode",disabled:!c,title:Ae.value?"截图导入时记录的游戏内摆盘":"先用「截图导入」记录一份之前摆盘",onClick:()=>Be.value="current",children:"之前摆盘"}),r("button",{type:"button",class:d==="saved"?"mode on":"mode",disabled:!v,title:u.length?"多次求解间收藏下来的摆盘":"先在「实时摆盘」里收藏一份摆盘",onClick:()=>Be.value="saved",children:"收藏摆盘"})]})]}),m?r(R,{children:[r("div",{class:"row wrap small",children:[r("label",{children:["行数",r("input",{type:"number",min:1,max:le,value:ke.value,onInput:_=>{const p=Number(_.target.value);Number.isInteger(p)&&p>=1&&p<=le&&(ke.value=p,K())}})]}),r("label",{children:["列数",r("input",{type:"number",min:1,max:J,value:he.value,onInput:_=>{const p=Number(_.target.value);Number.isInteger(p)&&p>=1&&p<=J&&(he.value=p,K())}})]}),r("span",{class:"muted",children:["上限 ",J," 列 × ",le," 行"]})]}),r("p",{class:"muted small hint",children:"点格子切换「可用 / 未解锁」。未解锁的格子不会被任何法宝占据。"})]}):d==="layout"?null:d==="saved"?r(R,{children:[r("div",{class:"row wrap small",children:[r("select",{value:f.name,onChange:_=>D1.value=_.target.value,children:u.map(_=>r("option",{value:_.name,children:[_.name,"（",_.pieces.length," 件 · ",stateUiFormatSavedAt(_.savedAt),"）"]},_.name))}),r("button",{type:"button",class:"ghost",onClick:()=>{confirm(`删除收藏的摆盘「${f.name}」？`)&&wr(f.name)},children:"删除"})]}),r("p",{class:"small summary",children:["摆盘得分 ",r("b",{children:oe(b)}),r(ls,{score:b,live:(d==="saved"?S:$0.value)?null:y,mismatch:y===null?null:awLayoutStockMismatch(A)||awLayoutStockMismatch(t.pieces)}),S&&r("span",{class:"warn",children:[" · ",S,"，与当前背包不符"]})]})]}):r("p",{class:"small summary",children:["截图导入的之前摆盘 · ",A.length," 件 · 摆盘得分 ",r("b",{children:oe(b)}),r(ls,{score:b,live:(d==="saved"?S:$0.value)?null:y,mismatch:y===null?null:awLayoutStockMismatch(A)||awLayoutStockMismatch(t.pieces)}),!I&&r("span",{class:"warn",children:[" · ",screenshotLayoutWarning(Ae.value),"，得分仅供参考"]}),$0.value&&r("span",{class:"warn",children:[" · ",$0.value,"，与当前背包不符"]})]}),r("fabao-board-photo",{style:{"--fabao-board-columns":he.value,"--fabao-board-rows":ke.value},"data-board-photo":JSON.stringify({rows:ke.value,cols:he.value,stride:J,blocked:[...o],running:i,pieces:m?[]:A.map(piece=>{const equip=gl.get(piece.equipId);return {id:piece.equipId,name:piece.name,tier:piece.tier,cells:piece.cells,awaken:awLevelForPiece(piece),element:equip?.element,form:na(equip?.weaponForm),reson:equip?.reson}})})}),r("div",{id:"fabao-schematic",role:"tabpanel","aria-labelledby":"fabao-schematic-tab",class:m?"grid config":"grid live",style:{"--fabao-board-columns":he.value,"--fabao-board-rows":ke.value},children:Array.from({length:ke.value},(_,p)=>Array.from({length:he.value},(g,w)=>{const q=X(p,w),k=o.has(q);if(m)return r("button",{type:"button",class:k?"cell blocked":"cell",title:k?`(${p+1},${w+1}) 未解锁`:`(${p+1},${w+1}) 可用`,onClick:()=>dr(p,w),children:k?"×":""},q);const M=E.get(q);if(M===void 0)return r("div",{class:k?"cell blocked":"cell empty",style:{boxShadow:D(p,w)},children:k?"×":""},q);const T=A[M],P=e!==null&&e!==M;return r("div",{class:`cell piece q${T.tier}${P?" dim":""}${e===M?" sel":""}`,style:{boxShadow:D(p,w)},title:`#${M+1} ${T.name} ${T1(T.tier)} · ${Fe[T.element]} · 觉醒 ${awLevelForPiece(T)} · 同款第${(T.copyIndex??0)+1}件`,onClick:()=>s(e===M?null:M),children:[N.get(M)===q&&r(R,{children:[r("span",{class:`cell-el el${T.element}`,children:Fe[T.element]}),r("span",{class:"cell-num",children:M+1})]}),Math.max(...T.cells)===q&&awLevelForPiece(T)>0&&r("span",{class:"cell-awaken aw"+awLevelForPiece(T),title:"觉醒 "+awLevelForPiece(T),children:String(awLevelForPiece(T))})]},q)}))}),!m&&A.length>0&&r(R,{children:[r("div",{class:"legend-list",children:A.map((_,p)=>r("button",{type:"button",class:`legend-item${e===p?" on":""}`,onClick:()=>s(e===p?null:p),title:`${T1(_.tier)} · 左上角 第${_.row+1}行 第${_.col+1}列`,children:[r("i",{class:`swatch q${_.tier}`}),"#",p+1," ",_.name,awLevelForPiece(_)>0&&r("b",{class:"star-tag",children:"觉"+awLevelForPiece(_)}),r("span",{class:"muted",children:[" ",Fe[_.element]]})]},p))}),d==="layout"&&!i&&a.length>1&&r("div",{class:"replay",children:[r("div",{class:"row wrap",children:[r("b",{class:"small",children:"回看历史最优"}),r("button",{type:"button",disabled:n===0,onClick:()=>l(Math.max(0,(n??a.length-1)-1)),children:"‹ 上一档"}),r("input",{class:"slider",type:"range",min:0,max:a.length-1,value:n??a.length-1,onInput:_=>l(Number(_.target.value))}),r("button",{type:"button",disabled:(n??a.length-1)>=a.length-1,onClick:()=>l(Math.min(a.length-1,(n??a.length-1)+1)),children:"下一档 ›"}),n!==null&&r("button",{type:"button",class:"ghost",onClick:()=>l(null),children:"回到最终解"})]}),r("p",{class:"muted small",children:["第 ",(n??a.length-1)+1," / ",a.length," 档",n!==null&&a[n]?` · 出现在 ${(a[n].ms/1e3).toFixed(1)} 秒、第 ${a[n].iterations.toLocaleString("zh-CN")} 次迭代`:" · 当前显示最终解",a.length>=40&&" · 改进过程已按均匀间隔抽稀"]})]})]}),d==="layout"&&t&&(()=>{const options=stateUiBoardOptions(t),_=Q1(z,t.pieces,options),p=options.kind,g=e0.value||!ns.value?.length?null:$0.value||awLayoutStockMismatch(ns.value,options)||awLayoutStockMismatch(t.pieces,options),w=e0.value||g?null:ns.value,q=Ae.value,k=w?Q1(z,w,options):null,M=k?p==="power"?k.powerTotal:k.weightedTotal:null,T=p==="power"?_.powerTotal:_.weightedTotal,P=!screenshotLayoutIncomplete(q),F=M!==null?T-M:0;return r(R,{children:[!i&&r("button",{type:"button",class:"primary pin-btn",title:"把当前显示的摆盘存为收藏，方便多次求解之间比较（回看历史档时存的就是那一档）",onClick:O,children:"收藏此摆盘"}),r("div",{class:"score-area",children:[r("div",{class:"scores",children:[r("div",{class:p==="power"?"score on":"score",children:[r("span",{class:"label",children:"战力得分"}),r("b",{children:oe(_.powerTotal)}),p==="power"&&r("span",{class:"tag",children:"本次优化目标"})]}),r("div",{class:p==="weighted"?"score on":"score",children:[r("span",{class:"label",children:"自定义权重得分"}),r("b",{children:oe(_.weightedTotal)}),p==="weighted"&&r("span",{class:"tag",children:"本次优化目标"})]}),M!==null&&q&&r("div",{class:"score",children:[r("span",{class:"label",children:"较之前摆盘"}),P?r("b",{class:F>=0?"ok":"warn",children:[F>=0?"▲ +":"▼ −",rt(Math.abs(F),M)]}):r("b",{class:"muted",children:"—"}),r("span",{class:"tag muted",children:P?`${oe(M)} → ${oe(T)}`:`基准${screenshotLayoutWarning(q)}，仅供参考`})]})]}),r("div",{class:"pills",children:[r("span",{class:"pill",children:[r("span",{class:"k",children:"占格"}),r("b",{children:[t.filledCells,"/",ue]})]}),r("span",{class:"pill",children:[r("span",{class:"k",children:"攻击力"}),r("b",{children:oe(t.atk)})]}),r("span",{class:"pill",children:[r("span",{class:"k",children:"防御"}),r("b",{children:oe(t.def)})]}),r("span",{class:"pill",children:[r("span",{class:"k",children:"生命值"}),r("b",{children:oe(t.hp)})]})]}),g&&r("p",{class:"warn small",children:["暂时无法与「之前摆盘」比较（",g,"）。可核对当前配置，或重新导入之前摆盘。"]}),M!==null&&P&&F<=0&&r("p",{class:"muted small",children:"求解未能超过之前摆盘——求解是有时间预算的退火，不保证最优，可调大时间预算或线程数重跑。"}),r("details",{class:"explain",children:[r("summary",{class:"muted small",children:"详细说明"}),r("p",{class:"muted small",children:["战力得分为「法宝属性战力」= Σ(属性最终值 × nPower)，",r("b",{children:"不含"}),"共鸣档位的 iFightPower，也不含法宝之外的战力来源，与游戏内总战力数字不会相等。"]})]})]})]})})()]})}const Dr=[{"date":"2026-12-07","title":"天河浣焰","items":["支持先遣服「天河浣焰」活动中天蓬、玉兔的天赋、红宝、觉醒及截图识别。","确认当前摆盘已达全局最优时，提前出结果。"]},{"date":"2026-11-29","title":"吉时已到","items":["新增「真实截图」摆盘模式，可与示意图切换，并保存为 PNG。","优化页面加载、摆盘计算和截图识别速度。"]},{"date":"2026-11-27","title":"三官限定天赋热更","items":["按正式服 2611251802 更新天官赐福、地官赦罪、水官解厄。三条均显示弟子属性各 +5%，法宝评分只计法宝属性。"]},{"date":"2026-11-25","title":"三官天赋与锤、异形态调整","items":["新增天官赐福、地官赦罪、水官解厄的手选和截图识别。","更新衔珠异胎、异道灵种、博浪锤胎、帝皇战锤和无相撼异的摆盘加成。衔珠异胎按异形态攻击 +7.5% 计算。","同步汲取词条、后天天赋说明，以及天骄伟冠、真武神镯和永劫焚罪的技能提示。"]},{"date":"2026-11-17","title":"荧惑与后天天赋","items":["支持pwa"]},{"date":"2026-11-10","title":"后天特性名称同步","items":["按先遣服资源 2611061819 同步 83 个后天特性名称，截图识别同时支持新旧名称。"]},{"date":"2026-11-06","title":"荧惑与后天天赋","items":["新增法宝：荧惑的「永劫焚罪」和火麒麟的「无间辟邪」","新增后天天赋：收录 101 个普通先天、193 个后天词条。","天赋截图识别：选择一张完整弟子详情图，可同时识别法宝、觉醒和天赋。"]},{"date":"2026-10-21","items":["同步正式服资源，加入八风箕伯、九黎兵主及0–5觉醒配置。","改善觉醒光效及小图压缩造成的红宝与觉醒数字识别问题；模糊截图仍可手动核对。"]},{"date":"2026-10-15","items":["资源同步正式服版本","优化双修识别"]},{"date":"2026-10-13","items":["公式更改：单件攻击、防御、生命分别按“星级基础 B星=floor(B×(1+s))；最终属性≈B星×(1+t+a+g+n)”计算。s 为长老星级加成；t、a、g、n 分别为对应属性的天赋、觉醒基础加成、形态光环和邻接百分比，按百分率相加。先取整星级基础，再按单精度计算合并倍率并取整；具体实现见 README。预览与主线程/Worker 计分同步，伤害和暴击增伤仍为独立通道。","优化识别速度","更新了四五觉"]},{"date":"2026-10-11","items":["补强法宝截图识别：补充 22 件法宝的 176 个外观样本，修正旧样本标签；区分相似法宝，减少图案误作属性角标及不同红宝合并后误触数量限制的问题。","改进觉醒数字识别：优化小图和 JPEG 压缩后的数字、火焰识别，加入 20 件法宝的 80 个未觉醒参考样本；模糊或证据冲突时保留手动确认。","优化光环计算：缓存当前摆盘实际生效的形态光环，移动、放入和移除法宝时重算受影响部分，减少全盘重复计算。","增强摆盘搜索：满盘时尝试同时重排 6–8 件法宝，按核心法宝与邻接收益引导布局，加入双件微调；连续无提升时继续搜索到设定时间，支持主动停止。","保留已有好方案：重新计算时沿用当前合法摆盘和同配置的已有结果作为候选基准，核对持有数量、位置及每件觉醒等级，并按当前配置重新评分。"]},{"date":"2026-10-03","items":["新增法宝觉醒：觉醒 1–3 效果累计生效，同名法宝可逐件设置等级；截图自动识别觉醒等级，摆盘图右下角显示觉醒标记。","优化移动端操作：缩小截图预览、增加两侧滑动空间和滚动提示；计算时间默认 20 秒，计算完成自动显示最终摆盘。"]},{date:"2026-09-23",items:["游戏数据更新至 9 月 10 日版本，新增体系红宝鸣玉无极、无相无我","体系五件红宝的相邻加成随版本调整，旧摆法建议重新求解","蓝色长老的红宝星级加成改为 +40/60/100%，此前按高档算偏高","长老星级一栏标出每件红宝对应的长老"]},{date:"2026-09-03",items:["修复小尺寸截图里天骄伟冠被自身美术挡住、识别不出的问题"]},{date:"2026-08-31",items:["游戏数据更新至 8 月 26 日版本，法宝数值无变化"]},{date:"2026-08-28",items:["截图识别认得庚辰龙脉、九州定海了，土系红宝识别更稳"]},{date:"2026-08-23",items:["新增弟子天赋录入，按形态放大法宝三围","得分区并入背包面板，界面配色与按钮整体精修","背包新增五行徽章与件内格线，占格一目了然","「照着摆」移除，「棋盘」改叫「背包」，摆放直接对照","手机端：底部新增求解按钮，计算参数收紧为一行","结果明细百分比改为 +N% 显示"]},{date:"2026-08-22",items:["强制填满时占格提升会记入日志并注明分数回落，最终解不再像丢了分","求解进度条显示当前最优的占格数；多线程取解统一按占格优先","截图导入改为替换已选列表：以截图为准，不再往原有录入上累加","手机端已选列表标题精简：件数说明与两个按钮一行放下","电脑端点按法宝名称改为浮层显示效果描述，不再撑开列表","求解不再过早自动停止：判收敛前多试几轮，时间预算用得更满","新增法宝效果描述：鼠标悬停或点按法宝名称即可查看，含【词条】解释","页眉说明精简为只显示数据版本；长老星级选框内不再重复画星星","法宝列表界面精简：去掉批量添加与提示文字，五行选栏手机上一行放下"]},{date:"2026-08-21",items:["修复：截图网格没对准时整列法宝漏识别（如雷灵幡），网格对齐更稳","修复：结果明细与摆法对照漏算长老星级，得分与棋盘总分对不上","「当前摆法」视图新增得分与实时布局对比","求解更准：同样时间多轮重启取最优，战力更高、结果更稳","简单背包不再干等，一两秒出结果","截图导入提速约 3 倍，整屏截图不再卡一分多钟；识别结果不变","网格定位改后台运行，导入不卡页面，可随时跳过转手动"]},{date:"2026-08-20",items:["修复：实时布局与最终解不一致","手机端全面适配：卡片式列表、底部导航、截图导入可用","分数对比增加涨跌百分比，升绿降红","导入的存疑 / 待裁决标记更醒目，新增占格数显示","新增「收藏摆盘」与「更新日志」入口；权重表去掉无效的「汲取」行"]},{date:"2026-08-19",items:["数据更新（8·19）：天骄伟冠共鸣 40→56、邪系相邻攻击 20%→40%、「强化汲取」更名「汲取率」","修复徽标被美术遮挡导致的识别漏检"]},{date:"2026-08-17",items:["新增长老星级：红宝基础三围按星级放大，可逐件设定","17 件疑难红宝可自动识别，无需再手动选择"]},{date:"2026-08-16",items:["新增截图导入：背包截图自动识别录入，可同步未解锁格、记录当前摆法作对照","法宝列表按类型与占格数排序","自定义权重改为「官方系数 × 倍率」，修正百分比属性计价"]},{date:"2026-08-15",items:["首个版本：法宝录入、棋盘配置、多线程求解、实时布局、方案保存、逐件明细"]}],lt=C(!1);function Tr(){if(!lt.value)return null;const t=()=>{stateUiCloseModal("changelog-modal");lt.value=!1};return r("dialog",{...stateUiModalProps("changelog-modal",t),children:r("div",{class:"changelog-dialog panel",children:[r("h2",{children:[r("span",{id:"changelog-modal-title",children:"更新日志"}),r("button",{type:"button",class:"ghost right",onClick:t,children:"关闭"})]}),Dr.map(e=>r("div",{children:[r("h3",{children:e.title?e.date+" · "+e.title:e.date}),r("ul",{children:e.items.map((s,a)=>r("li",{children:s},a))})]},e.date))]})})}const qa=t=>{const e=t.data,s=t.width;return{w:s,h:t.height,gridRgba:e,glyphWords:(e instanceof Uint8ClampedArray||e instanceof Uint8Array)&&e.length===s*t.height*4&&e.byteOffset%4===0&&new Uint8Array(Uint32Array.of(1).buffer)[0]===1?new Uint32Array(e.buffer,e.byteOffset,e.byteLength/4):null,px:(a,n)=>{const l=(n*s+a)*4;return[e[l],e[l+1],e[l+2]]}}};
const J1=t=>({ox:0,oy:0,pw:t.w/J,ph:t.h/le});
const S0=z.equips.filter(t=>!(t.tier===5&&t.quality===1));
const n1=(t,e)=>{let s=0;for(let a=0;a<t.length;a++)s+=Math.abs(t[a]-e[a]);return s/t.length};
const dt={"signatureMaxDistance":10,"signatureMinMargin":4},Fa="wydl-bag:official:v1:import-decisions",Ba=()=>{try{const t=localStorage.getItem(Fa);if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e.filter(s=>s&&Number.isInteger(s.equipId)&&Array.isArray(s.sig)&&s.sig.length===48&&s.sig.every(Number.isFinite)):[]}catch{return[]}},$r=(t,e)=>{try{const s=Ba().filter(a=>n1(a.sig,t)>=dt.signatureMaxDistance);s.push({equipId:e,sig:t.map(a=>Math.round(a))}),localStorage.setItem(Fa,JSON.stringify(s))}catch{}},cs=(t,e,s)=>{const a=c=>{const u=s.filter(f=>f.equipId===c);return u.length?Math.min(...u.map(f=>n1(f.sig,t))):null},n=a(e[0].id),l=a(e[1].id),i=[{eq:e[0],d:n},{eq:e[1],d:l}].filter(c=>c.d!==null&&Number.isFinite(c.d));if(!i.length)return null;i.sort((c,u)=>c.d-u.d);const o=i[0];return o.d>dt.signatureMaxDistance||i.length===2&&i[1].d-o.d<dt.signatureMinMargin?null:o.eq};
let signatureLibrary;function pageGearSignatures(){if(signatureLibrary)return signatureLibrary;const ot=decodeRecognitionSignatureRows([[110101,"蕴金戒"],[110103,"重金短矛"],[110107,"曜金寸刀"],[110108,"曜金战身刀"],[110302,"净魂刃"],[110309,"净魂锤"],[110401,"炎脉髓"],[110405,"炽影长刀"],[110501,"玄黄令"],[110701,"邪源珠"],[110705,"欢愉短匕"],[110707,"炼魂小幡"],[110709,"玄阴旗"],[110801,"大力丸"],[120101,"蕴金戒"],[120102,"分金刀"],[120107,"曜金寸刀"],[120108,"曜金战身刀"],[120201,"枯荣种"],[120301,"流水散"],[120304,"霜华千影剑"],[120306,"冰魄凝神甲"],[120307,"急冻瓜锤"],[120309,"净魂锤"],[120402,"燎魂唢呐"],[120407,"拜火金锣"],[120501,"玄黄令"],[120503,"撼地重锤"],[120504,"撼地震魄锤"],[120505,"坤元大钟"],[120507,"崩山短幡"],[120601,"雷灵珠"],[120605,"玄阴古筝"],[120607,"雷元短幡"],[120701,"邪源珠"],[120703,"血灵短矛"],[120704,"血灵钻魂枪"],[120707,"炼魂小幡"],[120709,"玄阴旗"],[120801,"大力丸"],[120802,"灵兽肉"],[120803,"罡体腰带"],[120804,"罡体不破甲"],[120805,"百炼短锤"],[120806,"百炼成金锤"],[120808,"无相渡敌钵"],[130101,"蕴金戒"],[130102,"分金刀"],[130103,"重金短矛"],[130104,"重金破阵矛"],[130105,"玄金重剑"],[130106,"玄金碎甲剑"],[130107,"曜金寸刀"],[130108,"曜金战身刀"],[130109,"蕴金枪"],[130201,"枯荣种"],[130202,"老山参"],[130209,"木灵匕首"],[130301,"流水散"],[130302,"净魂刃"],[130303,"霜华轻剑"],[130309,"净魂锤"],[130401,"炎脉髓"],[130403,"至阳火鉴"],[130405,"炽影长刀"],[130407,"拜火金锣"],[130408,"拜火焚星笙"],[130409,"燎魂刀"],[130501,"玄黄令"],[130502,"破岩锤"],[130503,"撼地重锤"],[130504,"撼地震魄锤"],[130506,"坤元生息铠"],[130507,"崩山短幡"],[130508,"崩山裂魂幡"],[130601,"雷灵珠"],[130608,"雷元乌龙旗"],[130701,"邪源珠"],[130702,"玄阴枪"],[130703,"血灵短矛"],[130706,"欢愉蚀骨刃"],[130709,"玄阴旗"],[130801,"大力丸"],[130802,"灵兽肉"],[130803,"罡体腰带"],[130805,"百炼短锤"],[130806,"百炼成金锤"],[130807,"无相念珠"],[140101,"蕴金戒"],[140102,"分金刀"],[140103,"重金短矛"],[140104,"重金破阵矛"],[140106,"玄金碎甲剑"],[140107,"曜金寸刀"],[140108,"曜金战身刀"],[140109,"蕴金枪"],[140201,"枯荣种"],[140202,"老山参"],[140203,"木灵短剑"],[140204,"木灵大宝剑"],[140205,"噬元喷菇"],[140206,"千瘴断魂琴"],[140207,"千瘴短笛"],[140208,"噬元大丽花"],[140209,"木灵匕首"],[140301,"流水散"],[140302,"净魂刃"],[140303,"霜华轻剑"],[140304,"霜华千影剑"],[140305,"冰魄护肩"],[140306,"冰魄凝神甲"],[140308,"急冻流星锤"],[140309,"净魂锤"],[140401,"炎脉髓"],[140402,"燎魂唢呐"],[140403,"至阳火鉴"],[140404,"至阳风火轮"],[140405,"炽影长刀"],[140406,"炽影破锋刃"],[140407,"拜火金锣"],[140409,"燎魂刀"],[140501,"玄黄令"],[140502,"破岩锤"],[140503,"撼地重锤"],[140504,"撼地震魄锤"],[140505,"坤元大钟"],[140506,"坤元生息铠"],[140507,"崩山短幡"],[140508,"崩山裂魂幡"],[140509,"破岩护臂"],[140601,"雷灵珠"],[140602,"雷灵幡"],[140603,"鸣雷长枪"],[140604,"鸣雷诛邪枪"],[140606,"玄阴霹雳鼓"],[140607,"雷元短幡"],[140608,"雷元乌龙旗"],[140609,"鸣雷鼓"],[140701,"邪源珠"],[140702,"玄阴枪"],[140703,"血灵短矛"],[140704,"血灵钻魂枪"],[140705,"欢愉短匕"],[140709,"玄阴旗"],[140801,"大力丸"],[140803,"罡体腰带"],[140804,"罡体不破甲"],[140805,"百炼短锤"],[140806,"百炼成金锤"],[140807,"无相念珠"],[140809,"九宫牌"],[150105,"残虹断影"],[150107,"朔气飞星"],[150108,"金锋无影"],[150109,"金翎荡云"],[150110,"亢金贯甲"],[150203,"蕴剑葫芦"],[150205,"掌天奇韵"],[150209,"唤生吴钩"],[150210,"引仙破道"],[150304,"月华清影"],[150309,"断流绝响"],[150310,"逆流河珠"],[150403,"燧火传薪"],[150409,"炎驹驰天"],[150410,"赤霄斩浪"],[150503,"灵獐啸岩"],[150504,"十方大山"],[150507,"逐日镇岳"],[150509,"萱花裂地"],[150510,"石钟灵佑"],[150607,"九霄镇魔"],[150608,"五雷号令"],[150609,"神谕裁罪"],[150610,"妙音止戈"],[150704,"凶神戮世"],[150706,"合欢极乐"],[150709,"恶鬼喋血"],[150710,"花妖魅匕"],[150803,"天骄伟冠"],[150804,"真武神镯"],[150805,"丑将破阵"],[150806,"巨灵擎天"],[150809,"叱咤玉革"],[150810,"叱咤玉锤"],[250104,"如意金箍棒"],[250204,"太昊司春"],[250304,"弱水涓扇"],[250403,"食为天鼎"],[250404,"乾坤浑天"],[250503,"九州定海"],[250504,"庚辰龙脉"]],"g3VHk6CIjJuHkKCJkqGLqptwmJeEh453laGRoqSTjI57iI1xiJV/f4Fsi4tyiH5ig3RGnK2TlamTjJmBj5qblaiTiI93lJl3lqmUj5qEiJF8kKGLjJd/hYdvk6OMjpuDgHNGmauUlaiUkKGLkp2dlKaTl6qWjZF3kaWRk6aSl5l8ppBjkaCJnY9pj4dvfXhogXVJmqyWlamTkKGKipWXl6qVl6qVkKGKlqmUmKuWl6qVjZ2IkqWOlamSlaiRhY94TmxtlamVjZ+Mf42CkZybipyMhZaLhpaEkqWRdIZ/R22Nd4qIkaGKgKKfcaq0jJmDUHFziKKVgqWcipyIg4+QYpyYSpScbIR7h5uIYKmrR3uSXYickaGKh6GQeJ2RjpyEe0pAipOBhY58kaGKkKGNaVVNUldQjp+JjqCLR0Y/VVE7iJF5mKWNc3pobGxXj4RndkpAmaqUkqWQfHdnlqCglKiThpSCfX1tlamUlKeSSEtJg5B8kaGKk6ONYU1KfIZycFtAlaWPipeAh5R+h5WAfYRuZlY/hZJ8XmFQZVQ4bGxZe39oj52GiJaBj5uCioBlbzQxhpKAh5eFkaKLi5yIRz1JaDc8dnxsj6GMSkdRfDQ0dnRhkaKMgI18bHJjh31jdTYzlaSOlKiSkaKLjpaWinpuk6GNkaKMgntucUJFloV1kaKMh5SBYEBIhoh2kJ6HcDQxlaSPfo19RkdEg4+PR0VFbWplWFxYhYh3Zjg7Wyw2XisseFFGYSwyaE9IhYhycDQwk6CLlaiTkYl1g5CQdWVde3ttdzE0i56LSCwxWVBNWycvZm5jYWNZVz0+Z11RhYR7sq6WtLKbj5+JmqSRz8Wry7+klqCOhpCFp6ScpJ2PeXloipR/kZeHiIV2in1hgHJKhpmbf5qmgZ+ug4+Kq5Vjlox0gpKSkqatl56ah4uDfYqGgJeif4R/iIyEhntkgXZRi66+hKe4gqCujZmbt8G5rru3q7Oska67xce9wMC2nqWfiaCwjKS1i6O0hZijfnJLiay9g6i7gqCvk6CkhKm8i6y4jJWKhKe5qrmwqqmPo45iobCrq5pylohof3lpe29Kiqy9g6i8g6KxlqKlgqe5hau+gqKxfqK1hqy/hau/gaGvgqCuiKOyh6KwgJKWYX5Qf6Oue6CtgqGwdY2YcqpykdyKe5ukb4aRWYRpdqd7eIyLg6CvdYiRdoOEhn1mTW53dqG9bZ3AgaCve5+yVbLhVJ/qaJG5fKOyWIzMQ3rRZH+Og6CvdZiqbIaYhn1mTW53ham+cJqqg6OyjZmdf6S2b46dgqKwdpqsd5utb4ebf56tfJ6tUnOST2mIcY+YTnB6hqzBhKm8epakgY6RRIibXpWlO3mig6i7VpyrKmCkL262gqCvbZmnM4m7LIa3TnF7hqvAg6i7e5qpgY6Si7PBdpqub5Cjg6i6lL3JbpWqgqKxhaWybpSlfJqrgpynTG12eqCweqSuf56rg5GVaZWeS4yYaIqVfqOyZ6apQ4GVUZGqgqCvfqGrcp6lg52pckdEiaq9g6i7fIyLk5+if6CxgKS2c3Rjg6e6g5und5CZbX+Cg6Gwd36FYGlvfJOcc0pGeoWSfJCggqGxj5qdhH5+fUhIgKGwgIiWgWpmrXJHfZimjHVfm3JAroZPfHdrbVlDhqe4e5WgeZKeeZOgb4KHYFZIdY+bVmBkY1dBb3Nwe4OAhZyngZilh5qhiX1mcF1JaHiAXG53cIONdYKERkxPPDk4REA/eZemVmZvNjAuVEM8gJqmeoaDcIKNZV1Wb1tHhaW1gaO1fJSie4eJdmxldn2Ca1pXf6CwWFhaVExJc4aPgJyoZHeCQ0NFe4aIa1ZAgZ6shaKyhae6gYyPl6myepelf6KzcYeSXWpyV15liaSyU1hcXGFlTlNZZXeBcV1IeoqQeo+Ze4uTgo6QYlJDlHtii3dic3+IZVFGfGNQhm1Ycn52c29vaGdlc4aOgWuDfpWle5qsf52rkJ6UnoS6pYi8jJ2YgJOXaV2leGSqgYd5gJqkdY2cc4OJhXtkfm2GhaO4g6i7g6OziZabfJWoa3eeYGeZgZ+wnJCSYFqRVlOngpahjJSfeoGPg5ehfGR9h6m+g6i7gqKye4eLdIyndY+ngaGxiJqybnSUgKO3gqKyfZWnbGl5g6Kxgp2odTQ6gnuId5apg6KxeJiqRTZEbzo+a3yFe42dSEVRejU0cGBdhaGvd46aaXN1h3xlcjM5hqW5g6i7YmdxjJmcgaa5fJ+xWlllfqG0hqy/eZmrbH6Mg6Gxhaa3bIOUe5OebDQ5hKO2g6i7eZGfi5icf6S2faCxYU1XfqG0hqy/f6K0cH6Og6Gwhqa2an2NcYSOZzE1haW4cpCiQ0hRf42SQklUcHZ6Wmh0e46dYTpCVi03UyImdlNUaCwvY0dMeoGJazE2h6e7fqCzgZShfoqNZktTbFVegDU2fqK0TC83U0xXaCcsYW96XWZwVTpBYVZagYJ/pqicp6yikqitp7Ks0casxbibk6KifJCapaKZoZqMeH13gJOdiZeehIN9h3tkg4aEm7bAhaOylYV3hZKXka20qaKSvI5ngaW3h6Gsk4Num35lgZ6riaWxgYyKhIR8gISEhaW1epmnfYuQf42Sm7O4goqJgIJ+gqW3qcDFf3d2iIN3hJ6rh6Kxe4qVg5SZf4F/h6q9hKm8hKS1hZKViam2i628j6iulbC4rLSxmJ+Zc4mTiZeYfGtvbVtfdHNtgIF+h6m7dZCdhKa4f4uNd5enZl5jgqW3g6S1d3+ObYGPdY2ceI+Zfnd/eJKgbnN8e358h6Kxf5SefZCZg5CUh4qKkpGMgoB8fpCbh4qKnpuSj4yGnrG2iZWZgoODfoSFfH59ia3AhKm8g6Kyi5ebf6O0jqWxfp2qgqa6hp+hqqB6eY2QgqCwfo2Th3lhf5ijiHJNrY+XqpCotpazrZeGsZlhlohsqpeXrZmhoZSOmoqBp5KSqYmhknp9nYaEj35pkHhUv5u+uprBtpW1lJ2gvrC5w7O3yr60vJ+8zL63z8eyxsCot5SrvZewupiqu6WfhnBNwZ3AuZvBqYyijpabtZm+pZCJn4mCuJm+uKelr56ZsZSyvKeop5KPxbmhqY2diHFQw57AuJrAkXd9j5ebt5m/p4upf2tguZm/u53CqpGvoYqbtJOwup20oomaqIygiXNQwp3DsJO3jndyipOXu53Do42aooyWupvBlXyJm4hnpJKTtpSznIGCqpdyppWMinRPsZCnf2xzpIegipSXiHNshHB5mH+Qw6q8rZ6Gl4BTg3BfspGufmxSgnFOoY6EiXNPwp3CuZy/tZS0l5+jw63Ay7m8sZ6VwKe92c+1sZ+Jn4thr5iZt590oZJuh4FwjXZSwJzAupzCtpW2k5ufuJrAu53DxKu5uprAvJ3DvJ3DwKuntZSxq4qcr4qeoIiMjndSwJy/spS2pYqQjJWYpYynnoWQl36Nt5u6ppSooIaGs5e0ppGgn4yNn4aGs5GraHlOn4ebno+jtZW0moCXaI9tktiQppCobXKAS3xpcZlxjnuAqZCqm3+TkXh/kIFsa3tSs5mrtZSqtZWzlpyhfXtZiXdrrpGwm4KaoYuSl4eRspS0l36Jq5WDt5a2sZCpa35Pv57ApI6lloCRjJWZp46rsJatgXNnn5WbfLdriZ9uh3x1pI6UnZSGtpOrnYeNVW95n5u/kpjEs5OynaW6cbfUU53ohpOpl4amVYzFPm/KbnySsZKtmpGngX6Pj4BqU2l0vJvCo4mjmYGSlpuhn4iolIafj4GUtZe8g3mWSnONfn+ftpSyj5esc5+rp4ygUmp1u5rBooysnoull52im4OmjYqgjn+UuprAe2mcbm2Nj4Kbno6liXOTZ2SQfYCaV2p0nJGqlJytp5GrjZSZbY2WZZSdgo2foJmxbqCkS3yPY5atp5Wpk5qij5WhsJCnfkhIpX+Sm36YtJSzpnqIb1NSUkpJm3qMmHh4b2dOi3pNnnlqtJGuiW98cF1hjn5qfUhGgmZ7eF9oonNvkJaah1o04JRI5HtNc15vpl817p9LzXtDqYmlXzkxknFGcEs3eUVEwZzCsZK2iWdxmKCjpXaMcWlrmnmMs3CBnWl6VEtWlnqLn2NurXZ+YUZLkGRfe0dGp3uXqoWltZSzl56io3R/jENIooGJqX2YmmNqtG9IpoSboHFjm3FAsYlSlHFtfklHwJq/uZm/tpW2mJ+itJe8u5vCs5W3ro+rtJS1vJvDtZa4i3F4lHeLuJa2s5GsfklIwJm+uZm/tpW2mJ6jq4iTooCNtYVrjW5xpGE+fE4/iVQ+tZOvsImQrIduqoF9dFdFvJi6qYulpoahqImmlHqLdVxPn4OecVpnblZBhG5ynIWHs5Krr5KisZKmlIJvc1dEZFVad2BoknSCgYiLcWFZZ09JfWRwpouoWllaSkhLqY6qs5OmlYCFk3+EuJStclZEjHOHfGp/kHeOhoyQSkVLPjs6REA+pYuoa1prNCsqTD44spGtmX+FjXKGbFVRdllFu5e5tZa7qImkg4mMdmRhjHGAdldYsJOzXFJWUUhElHuSsZCri3SKRUVGk36LeVtIu5e4qIysqYuqh46Sd21uW1RXTUE/jneKZVZPS0ZGXUxHjHJ/bFlaU0hLU01NclZCmoCNmnZ4spGyh4+SW0k8kXhghGBPlHaFblVJg2pYjmpTmXhzkHV8j3h4kW12dFhFu5e5uZm/upi8f4iKq5GytZe8m4GbhXSEiXSJn4akhW+Dl3uNfGlujHKDqIaZiGeCq4yoqo6xsJCus5ifm4O0oYa8spefuJ68eW2obFydmIJ6tJKvq5GunIKWkIBsgmJ8tZOxr5KxvJ69gYqOeWpie211qpmlu6K9ZllXcmRsalt8qo6ljHh6ro2vXVJgeTI5pl5tpYOitZSzpn6bbzQ8bDY6iXCFq2h5TjxHeTMzhFxcso2onH+Xh256jn9qfDI5upW5pIOihWJyjZWaspa7j3WSpYeks5W6sIyta152tJa2sYWegUdSYE5jsYSaeTI6vpe9uZrAeF1vjZSatpm/sJO4bFNlsZS4vJzErpC1fGd9t5SzvY2rkmuFqImgdzE3vZe8uJm/s5Oym6CmtZi+tpW6hVZssJS4uZnAd01kmFtst5Oyi1RpaUFTs4+ocTA2uJO2qoytrISfjZKXcEBLf1BggTIwoH6cVTI8aUlaaCcreGR3ZFBhWzdAcE9ZiYB/rpqMuKmftJ6rvrKtzL+fv6+Ot6iomomapKCWoJiIg3d0p4ufpY2bjYF9kYBqh35+0L7Htp2tsX1jjZSZvrK1tZuAuYpktZa6qZejlYZym4JntJKvu5y2loWIjYV8i4KFv6+6ppCslYaRi4yTu7G5jISGg359rZWywa3EemtnhH90r5SttJe0nIOTiHl8ioCBuJa5kYGVtZW1hY2SqYyucFpZqo6tuZm/lHKLlHmUjnOKnYOXkXd5roytim19ioGBrpaum46dk4WQgYuPj46NjYyIgH97m4aehYeHmpePjIqEva2wioiHiIiJg4mLjISDxKa/u6O7j3R2h4+Um5uYf3N7mYOLpZGjhImJgHyCjIB8oYWUjn9rnoCajoOGjHNEs5VptYxjzaR4sp50q5JVopRvxLSSwq2LpJF219Kttpt0yaFzoYNesZVymYZrj3RF2aJx1aBy06uBlpycz76izcGmyr6j06h81cGlysCpyMOq06Ry2qh30aF0xKR+kHZG2qRz1KByvpJnj5WT0J5xtJVosJBk2KZ1x62IsJh0zqN3waV7spp2xbWJupFmi3JC3aZ1059xoX1Zi5OT06F0u49nhm1Q1qV02Kl8w5p1sI1s1KRy0rGIvJh0vJRtjHRDvphtjW9Su45mj5iXkXlUk3RUroVf18CYv7CInINNhW9O0KFwfWtLhnVRrpdyjnVG1ql71KJ0z5xvlp2c1LiQ272SvaJ52bKF3M+nt6F5sZ50vZ91nYhgjoFkm5R+iXBC3KV01aFyzZtumaCez6F21qJz16+D3sSY58ue2qh5yLGI1Kx81b6XzaeCqo1pk3lG2qRzypptsZBmiZCPp4hlsIlhrIRb2Kh4tZd4q4dhzZ9zuZl0ooljooBYy5ttanlBnH9fhHpStpFkj3peWoBnf7V8tJRndHZhMGVjZ4ZnkYRZxJ5xs4xkooBcmIVqaXdAyqBtyphqzpxulJmXf3lMlHhPx5hstIxjrI9jo4ldv5VorYtgs5lr06NyyZttbnxDmIRUkIJXzptuj5eWlnpbjnlSto5ko4BecF1HkHhUc2xKyJ5sbWNEe3RIdXNHbXpC2qVztJFmtJNlk5iVvJNqh3pXto9lkXZUlX5egWxPpoZhj3ZUo5lukoxinYFeanY/opBihI5VmaVgkZiXbX9Ia6dQYqJMn41eZW9BXmo7VXo9mHNPgkkuj1AyVT0pbXtCyJ1vvZNqxpZrlpyapotnm39bj3lWt5Bnu590f4dmeGRIqYZdn4ZilYtqWEk4bntD1aJxnYNdy5pulpyblIxeYm1Cp49ivJppeoVSvJJnv5VqvZVlfINPfHRNt45lbHlBuZJl0J1wuYxkkZiWm3dXnX9rXlJGw5ZrXU1NV01ca1VznnxZUkpRal2bs4PSbHlB2aV0upRnoIFYlZqYv5Nrw5hujHhWr5puebJph5piknxXs5Voo5RmxZdrqo1gWm9vtLCfp6SZxplwnK2neLPMYJjYl5mQnZiGW4y/QW3HeH6AyKR5sJ6AkYVylYVqWGxrw556w5RroH1ml5uZlqOckoFwnYNoxqB4gXltSXOMioJ/06Nxn6CPbpWauJNsWG1r2KR3t5BqtZFqk5iWtYtqmYx4m4Zs0qFyfW2JeXmCnIFlspZylXtsbWmIiYaHWm1rxKeHk6GVtJl5mJyYnaufhHhzwJRsuJl0g46DnIBvyZlsuJhwVnuWXHuMno5xXG1szqF30aJ2t5NvkZaUeoR/hJGIZoWPpKyhfJCRXoyefq60vptyaICNRY/BcZmiYW9szqV9xp54u5ZwjpOSd5GTi6qxUXOQvZ99grjDPWWZQ2+mzaZ6n5h/TIezU5u3WW1ro5F0vZlziYZ5jJGOeZuSYaq4SG2V3Kd0pZx+cZuiRmaL2adzsZZwe4qFWWp1WGxqr5Z3n56Jv5ZvjZKPZI6KXJSefY2InKGSZ6apRHuLUZmrvaB8m6OPlpqDxphrf0Y5sn9csINfzZptuH9ZdlRIb1RDrYFbuopYfm9QkXlKoHZOy5lnkXJMdl9CmYdsgUg7zJFn1qFysIlelJqapGBCyZdokHRNypJmqGtMq4JVnnxW0JRbuIJZc1A9vZJngEg6kWpNhGFGrXZNkpiWhVk14JVI5HpNfl1AnVky7qZJ1IdCsohZYTosknFEbkkygEg63KNz1qByzptuk5mZs3JVnWZJrl5HwJFmrn5KhGFEyIVNt4JQn3hKmnlTj2NAfEY50pptz5tukmdNmp6dsnlbgHBQp3haw3hYsG9RWktCpnxZtXRTvnxVZklEmGdKeEI2w4hfrXVLx5drmJ+fjEs0u3A3rn1QtG9LfkM2kWM5pXA2sX1TekI6il4znXpUgkc4s3tUw4xjzJptlZyatHdKk0YxtYZauHlSrHJIvnM+uotisXlKoXZAr4dQonlPgUk726Jzv4xbwI9lmp+etodbpnlPt4VOl29JpGE9fU9AilU71KRyw5Nis4ZPo3JHe1s+1KN3v5l1vI1ku5ZypYdpemNLtpFvhGNGc1g6k3piq4xryJ1xwp55xpxwmoZrels9aVRDkW1VoHdYg4mHcWBValBEbFFBwJZsWlhZTElJuZx+y6J0m4VtmIVwvpdxdlc6oHxdknRbpn9eh42KUUpDPjo5R0JBwZRpfmVOOC4pT0A60KJxsI9mqoloe2RReVk81Z9wdV5LvY9oio6Kd2RXbVVGeldFy59zdGVYUUlFpYBeq4ZhjXRcR0dHm4l1eVo+wpt4xaKEz6R/iI+PvLGmvKaTxqGBqpR8cWljWlpbxaB/YVRKWl5hTVJYlnhcels8055vtI1pwpNqi5CMfW5dXFRSST87mHlbXlBLTEdHXU1HnHtaZVdLXlVKVE1NeFk8p4RgpXlcypdrhYuIXUo+kXplgVxHoHtec1hHh25ci2VOoX1ZpIRim4FoqX5aels+059w1qFy1J9wgoiGxJdvzptuqoFgf2tblnZctYtni2xVqYRgg2xbi25Uq4NfeFg61aBw0p1v1aBxiY+NpoNkiWZNwJJpfWFIdl5MeFNDm3dXkHNWamJZc1xKo39diGRzvZSFwKSfwZNux6iSg2+koIbAvph0zqiSeGync2OdpIRa06J2v5mMq4Zyl4NqiWVzzptxv5NnxJRpg4qJlnxxmX5aoH5Xq4lshnN+j3thv5NnvpVqpYZ0m4N5uZeMjWh22qJ11aBzyZqAjpWVwp6cyaSmtZyozp1+yqGfu5CAf2hj0KF7yq64pIF2cF1ljmhz2qN20Z1xl31vipOUwpV5qoRqiHZz1KKB1q2dmHx+p4V9zqma062Yf2x3xJdrg19r1aKGwpRuz5xulJqZq5WPl4JsuZ9tl3CCdmCMeW2BaV11p5GGdV6GoYdxc2qMg2Fw2qN1uo1wy5lsgImKrod2p391wpNpy5+Fp39wxZVx0J1vvJWEjm9vxJlxy5tti2d1yplyyZ59zaGKfYaHdmhggXBzrJOFy6eMbF5adGVla1x+wZt7loByxaenm4uQkWx6mX1xu6WIsZ6LmJyajn5z1Ma22Mm5xJiCrJSRj4CJg3aQxpp1u5V3m31/pYqGdzAqtWNVun1fzpptsWpScTU9bDY5nnZYu25SUztEfDQ0jV5I0Z9wwXtcnmxUmolugDQt2J9xt4Rhil1IlJeU0J5ynHRZqXJZ1aNzw4ljZUpEv4Nit3FXWS4yWUdGuYJfejEr155w0Zlwg1tJkpiWy5dwrG5gY0NA16Rz3ad1uYJjhF9S2adzzXxfk1JOv5NpfzUt1p1v1qBxtYVhm52YzZxxwIhoekc/06Jz05hxqHNdiF5Px5Fqv3hmjltTqXlefTQs1Ztw14560ZJ1n5+bpl9XzXx1zJJxtHBZfDZBxG1hzpxvuopibi44tWNeyopudTApxohhuIRdnlI7hImId0I8gUQ6gC4rwYtiWDMyc0xAZyYrjW5TdFlHZDs4glhEjYF0tZp1wKuNxKeGxbWbz8Omw7WTv6eHrpl/paKWoZiFiXhhxJ90tpd4k4Jxl4VqlYV20a6MwJhxp4tvjI2JyqyKjYR4hH502qd1mX1shnBhiYN21KVz2rGGs5h+kXhljYBz2qR01qJzz5xuj5SR06p/2raM1L2c0LOOuK6etK2cl5SIn5J+iHJ3f3FwioV2jX9x2KJ0l4JqyJhtjJKQyZpvclNItYxm3ah1qntjo3tcoHdZsY9qh3FeyZhsl3FWjoFzuZd5ppF+l4V1ho6OkY+MkY+MgoF+o4huh4mJlJGKk5GIzLOOjYyBiIiHjZKPj4R23rmPzbKVnHlYi5OSmpSMgHJmq4piuKCBgYWEh393jn9nu5RnkoBdtpd2t7Ggj4N3y6mKnXtloINmjJOSfl5VhHFln4pvuqGHmHdknXpenIJt1L+hpZeGhn12tY1nj21CyWtcvHpmvGdZh4yNvoJ0nHJVuWhdxnZi0qqXso52tnZnyYhxnnZTqJNdp3xfknBCtGVRq2JUoWRNkZqcqHlWoGtTrnRdy3RisIhvwndosJx3y4hvu6aJw4Zvp5Vqi2tExXFfw6OUp3dolJWTjmpWqqeZsXhtyZ+EgW5ZxH9uvmtdw4NrvIFoyHBdwGtZhmc8ymtdtWlcnmJQjpOUwYFwkG5Tm19RwnFgl39tcU9BYD81hGBMtoVujYl8l2lXj29CzIl1nW9WuWdZipGSuZWDjGpRqWZXrH5ponhejXVUrW1hqW9ckHdPpI5bmHVfbXE/tW1Wv2pewHNfkJOUiGBNfl9GiV5MxnJge1NBdH1GYl49cV1AcYhLiJlWjZ5QZ288yW1ewWpfwnhgkpaXvWpgy6RvyZ1sxXJgyHFiwW9fs2RXyptswHZdvYmMf3RNaXE+rG1Wlo5er3dbjpSWmZllu3tlq2pbxnJhmX5crbJwgXVUwopmkaRienVNg4xta3NAwGparmRYqmZPlJmalHxjoHRYhGZEfntlfXlWjmlCtW1cwnVcZ35HkHBZomxXWWRow3Fnt3pyromEkJOUwsjKvN3ltdffwIuBrtrksr/EqYJ9taGam9fnsHtxonRsVGNnu3lzrGlkn2RelJyep4WLa3Obk252qqGll5amXWmOh3J9kI6RbX2fYmKCjWBaU2NntW9npGBYenmDjI6Pcnd7dJKhVWh2kH59XYSmQ2qZZnl6YGVme6KtWXeNeWlkez42yWhbxX51xI+FlpaWvmZRvXpuuYF4x3JhtWZDuY93p4drsWpRlWk5n29CxKdme0A3uWNNumJQu2ZZlJWWe0w0nlxDwG5PbUIzzolEmmE4xnJJd0M07phN2IRHuXRMeT01yWlcsWFYn1pMnJ+goFpNmlVOlFRJnlE+jE9Cb0hBpWFUqF9LfVFIWkxHdlBHeFM5wIBsqIp4p4hvgYWFnJaIVVBHdmdIv5Z4nZKCbVZFXUsyuopt0r6fsHlgUEA0fVM7iGlYeVtOcElEjoaEVE5NRkE6TEdDyaCDlX9sTT0uWkY4un5jwKuPeGlPeVdGeVE4sl9SmFpRwHdkiYmJg11NcFNCkWpUlWVRaFZDclxJrG9ZtXVcopBsmYJiuGhVe1U7c1pLXFFHW19TgoSEf2ZcM0RASFxUwnRiwnFiWExERlBIwIRp0qSFgF5OR0tBfFY8wHNhvn1sum9hhIeHmmphi25klXlusoJxhnxrg3tpl3VnfmJUWFNJWFRKj21ciFxwtVpmmltet2Beg4iKg1tiZFFbi2Rrx3l0lmFXY1dYd2Rrw3Jihldbm2lzi1VZhl1uxGZetl1fslxZhImKd1txxml3r2FfiFVWoGtwg2llXVJmb1U9blxeUFNnbY6ygVZpxmhewGpgv2dakZWWuWphp2Jml2+Ax3RiyImPjXaOiGpfwnRjw4yRl3SGk36TilttvoiSuX6FpGNZkIuLall7WklmcmRtr2hZkGxkTkRRVExrml9PellAmWZLdFk5eSoouE9MwUpMvU1PmJWVuExLoFFIrFZOsU1IqlRNdkE2mExFvW5ZiEhAcDY1fEM9eCopxmZatWZctmVXnpubynN1yHFuuWldwW9k0HBt23d6vGtfxXBg0HNl4ndxv2xecigmw2VYt2Rbf0lCnJWUuWhem1NMeEI9wHBgxG1elUVAplpOyHVeuGdTgEVBpFZHciUkoVBOu2Zevmhak5eYhE1Mj1FKxXFpx3JhrGhYZ0I6wWlexnFdmmBPbUY9o2BNj3tyyGpewXBim1tUiZCR1cO6vJB+dWNm1ZyI2se5nIF9kpGP05qEsYd3n56bnZmOindvx4NzuI2Ar31qi4+PnXtslnxqa1xNuIBvg3Rim4+Agntqu3xnom5bhF9MiXdninhw0Z2Pn4B7oY6Mg4qLt5mRmJiYo6Sh0aCPspeQi4mJkJCQwIBs0ZaDkYBvk42Bi3dwxmtetm9hs2ZZh4qKsmtgnZiPoHRpyYdyvnJihXpil2xdzJV8u29bgXlxu3NekXhwkWxfaU9Dd1pLhoKCrZGGf3hoZV9OwG9enW1loJSGmZOAwnVgr21bdk1Gc1hLiHVtx25hiW1ksWlcjZCSsnZojGxUuIR0yIl4rIF0jmRdvGpdqW9Um3ZYr4l1k1RIi2xDxIhro2lXs2hYkJKPpoFgjHNKhmRGlJeVxKF6iWpEl25Nv4Vq1K6Fl3pMiF4/anE+wn5ks2dahFVDkJOUqmhdhF1Nml5OupNrf2pSiWdXuGhbjGtPgodMcVA7nFlJWGVovW9lu5WPtmpcjI+Pnn96xdrcroqCuLKuwLm1tbi4o5OOq76+uYh7p8fRpZSPez42yWlcv3tyw4+GmJqbv2dSvntwvIR7xnNitWVDto11p4Zrr2lQlmo7oHJFw6VlfD41w2ZPumVVvWdZkJWWz3ZFvmdUuWdVrmJQw2VE4oBIvGlYrGRJz2xI76JOvGxRdlM6xoZvvWxevWdbjZCOsX9njGNQq2tarXljtnhim2FRpHJcsXdfsnJZiGZMuIJmdVM7uoJqw4l0vXhljpCNropvyqKCunRjdl5Nsntpyp+CwYRtg1xMellJpXpmwXRg",48,1);ot.splice(0,ot.length,...ot.filter(s=>![150403,250305,250306].includes(s.equipId)));ot.push(...decodeRecognitionSignatureRows([[150103,"金辉裂穹"],[250103,"北斗天罡枪"],[150103,"金辉裂穹"],[250103,"北斗天罡枪"],[150103,"金辉裂穹"],[250103,"北斗天罡枪"],[150103,"金辉裂穹"],[250103,"北斗天罡枪"],[150103,"金辉裂穹"],[250103,"北斗天罡枪"],[150103,"金辉裂穹"],[250103,"北斗天罡枪"],[150103,"金辉裂穹"],[250103,"北斗天罡枪"],[150103,"金辉裂穹"],[250103,"北斗天罡枪"],[150203,"蕴剑葫芦"],[250203,"青枝栖日"],[150203,"蕴剑葫芦"],[250203,"青枝栖日"],[150203,"蕴剑葫芦"],[250203,"青枝栖日"],[150203,"蕴剑葫芦"],[250203,"青枝栖日"],[150203,"蕴剑葫芦"],[250203,"青枝栖日"],[150203,"蕴剑葫芦"],[250203,"青枝栖日"],[150203,"蕴剑葫芦"],[250203,"青枝栖日"],[150203,"蕴剑葫芦"],[250203,"青枝栖日"],[150204,"青阳唤春"],[250204,"太昊司春"],[150204,"青阳唤春"],[250204,"太昊司春"],[150204,"青阳唤春"],[250204,"太昊司春"],[150204,"青阳唤春"],[250204,"太昊司春"],[150204,"青阳唤春"],[250204,"太昊司春"],[150204,"青阳唤春"],[250204,"太昊司春"],[150204,"青阳唤春"],[250204,"太昊司春"],[150204,"青阳唤春"],[250204,"太昊司春"],[150304,"月华清影"],[150304,"月华清影"],[150304,"月华清影"],[150304,"月华清影"],[150304,"月华清影"],[150304,"月华清影"],[150304,"月华清影"],[150304,"月华清影"],[150305,"玄水护心"],[250303,"晴水华盖"],[150305,"玄水护心"],[250303,"晴水华盖"],[150305,"玄水护心"],[250303,"晴水华盖"],[150305,"玄水护心"],[250303,"晴水华盖"],[150305,"玄水护心"],[250303,"晴水华盖"],[150305,"玄水护心"],[250303,"晴水华盖"],[150305,"玄水护心"],[250303,"晴水华盖"],[150305,"玄水护心"],[250303,"晴水华盖"],[150306,"封神奇卷"],[250304,"弱水涓扇"],[150306,"封神奇卷"],[250304,"弱水涓扇"],[150306,"封神奇卷"],[250304,"弱水涓扇"],[150306,"封神奇卷"],[250304,"弱水涓扇"],[150306,"封神奇卷"],[250304,"弱水涓扇"],[150306,"封神奇卷"],[250304,"弱水涓扇"],[150306,"封神奇卷"],[250304,"弱水涓扇"],[150306,"封神奇卷"],[250304,"弱水涓扇"],[150403,"燧火传薪"],[250403,"食为天鼎"],[150403,"燧火传薪"],[250403,"食为天鼎"],[150403,"燧火传薪"],[250403,"食为天鼎"],[150403,"燧火传薪"],[250403,"食为天鼎"],[150403,"燧火传薪"],[250403,"食为天鼎"],[150403,"燧火传薪"],[250403,"食为天鼎"],[150403,"燧火传薪"],[250403,"食为天鼎"],[150403,"燧火传薪"],[250403,"食为天鼎"],[150404,"燃欲燎魂"],[250404,"乾坤浑天"],[150404,"燃欲燎魂"],[250404,"乾坤浑天"],[150404,"燃欲燎魂"],[250404,"乾坤浑天"],[150404,"燃欲燎魂"],[250404,"乾坤浑天"],[150404,"燃欲燎魂"],[250404,"乾坤浑天"],[150404,"燃欲燎魂"],[250404,"乾坤浑天"],[150404,"燃欲燎魂"],[250404,"乾坤浑天"],[150404,"燃欲燎魂"],[250404,"乾坤浑天"],[150603,"惊雷兽吼"],[250603,"免罪阳雷"],[150603,"惊雷兽吼"],[250603,"免罪阳雷"],[150603,"惊雷兽吼"],[250603,"免罪阳雷"],[150603,"惊雷兽吼"],[250603,"免罪阳雷"],[150603,"惊雷兽吼"],[250603,"免罪阳雷"],[150603,"惊雷兽吼"],[250603,"免罪阳雷"],[150603,"惊雷兽吼"],[250603,"免罪阳雷"],[150603,"惊雷兽吼"],[250603,"免罪阳雷"],[150604,"阳雷裂空"],[250604,"纠罚神雷"],[150604,"阳雷裂空"],[250604,"纠罚神雷"],[150604,"阳雷裂空"],[250604,"纠罚神雷"],[150604,"阳雷裂空"],[250604,"纠罚神雷"],[150604,"阳雷裂空"],[250604,"纠罚神雷"],[150604,"阳雷裂空"],[250604,"纠罚神雷"],[150604,"阳雷裂空"],[250604,"纠罚神雷"],[150604,"阳雷裂空"],[250604,"纠罚神雷"],[150803,"天骄伟冠"],[250803,"鸣玉无极"],[150803,"天骄伟冠"],[250803,"鸣玉无极"],[150803,"天骄伟冠"],[250803,"鸣玉无极"],[150803,"天骄伟冠"],[250803,"鸣玉无极"],[150803,"天骄伟冠"],[250803,"鸣玉无极"],[150803,"天骄伟冠"],[250803,"鸣玉无极"],[150803,"天骄伟冠"],[250803,"鸣玉无极"],[150803,"天骄伟冠"],[250803,"鸣玉无极"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[250704,"九黎兵主"],[250703,"八风箕伯"],[150703,"煞魔血叉"],[150703,"煞魔血叉"],[150703,"煞魔血叉"],[150703,"煞魔血叉"],[150703,"煞魔血叉"],[150703,"煞魔血叉"],[150703,"煞魔血叉"],[150703,"煞魔血叉"],[250406,"永劫焚罪"],[150406,"烈阳灼心"],[250405,"无间辟邪"],[250305,"月杵沉锋"],[250306,"上宝沁金"]],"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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH2ADQRAEDhADAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADmABAAAAD9ACAABoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACeABQYAgCWIiCYAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACWADABAgCRAAARIkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACeB58hEACZFACGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOFACQAAEAOAACIDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGmAAGIAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2AHQwAAXmAnAAAgHw7hR3AgD2AoBg7nDwDD6GDAAwAAMAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAACwAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAACwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAJAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAYJkACDwAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAACADwDYAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQACAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAQAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAQADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAQAAAIAAAWACAAAABwAQgAEABwAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",48,100));return signatureLibrary=ot;};
function Er(t,e){const s=cs(t,e,pageGearSignatures());if(s)return{equip:s,source:"builtin"};const a=cs(t,e,Ba());return a?{equip:a,source:"stored"}:null};
function screenshotEnforceResolvedRedLimits(result, counts, equipment, layout, suspects) {
  const reds = Object.entries(counts).filter(([id]) => equipment.get(Number(id))?.quality === 5);
  if (reds.length <= 2 && reds.every(([, count]) => count <= 2)) return;
  const ids = new Set(reds.map(([id]) => Number(id)));
  // Feasibility never chooses identities. A later automatic or manual cluster
  // choice must independently obey the same limits before entering a layout.
  for (let index = layout.length - 1; index >= 0; index--) {
    if (!ids.has(layout[index].equipId)) continue;
    const piece = result.pieces[layout[index].importPieceIndex];
    suspects.push({row: piece.row, col: piece.col,
      reason: '红色法宝数量违反游戏规则（最多 2 种、每种 2 个），请重新核对候选'});
    layout.splice(index, 1);
  }
  for (const [id] of reds) { delete counts[id]; equipment.delete(Number(id)); }
}
;
const croppedElementNames=["","金","木","水","火","土","雷","邪","体"],croppedElementColors=["","#58461f","#375743","#345570","#873f34","#67503a","#524c73","#603b64","#50545b"];
;
function paintCroppedBoardNumber(ctx,label,x,y,legacy=false) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x,y,10,0,2*Math.PI);
  ctx.fillStyle='#423c30';
  ctx.fill();
  ctx.lineWidth=1.2;
  ctx.strokeStyle='#e6d8b7';
  ctx.stroke();
  ctx.fillStyle='#fff9e9';
  ctx.font=legacy?'700 13px system-ui, sans-serif':'bold 14px Arial, sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(String(label),x,y+.5);
  ctx.restore();
}
function paintCroppedBoardElement(ctx,element,x,y) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x-9,y-9,18,18,6);
  ctx.fillStyle=croppedElementColors[element];
  ctx.fill();
  ctx.lineWidth=1.2;
  ctx.strokeStyle='#ebd5a0';
  ctx.stroke();
  ctx.fillStyle='#fff1c9';
  ctx.font='700 12px system-ui, sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(croppedElementNames[element],x,y+.5);
  ctx.restore();
}
;
const Pa=-1,ws=[Pa,0,2,3,4,5,6,7,8,9],Zr=new Map(z.shapes.map(t=>[t.id,t.cells.length])),bs=t=>Zr.get(t.shapeId)??0,ys=t=>t.quality===5?Pa:t.weaponForm,ks=t=>{const e=ws.indexOf(t);return e===-1?ws.length:e},Da=(t,e)=>ks(ys(t))-ks(ys(e))||bs(t)-bs(e)||t.name.localeCompare(e.name,"zh-Hans-CN"),Pt=(t,e)=>t.element-e.element||Da(t,e)||t.tier-e.tier;function pt({shape:t,tier:e,size:s=7}){const a=new Set(t.cells.map(([n,l])=>`${n},${l}`));return r("span",{class:"shape",style:{gridTemplateColumns:`repeat(${t.width}, ${s}px)`,gridTemplateRows:`repeat(${t.height}, ${s}px)`},title:`${t.cells.length} 格 · ${t.height} 高 × ${t.width} 宽`,children:Array.from({length:t.height},(n,l)=>Array.from({length:t.width},(i,o)=>r("i",{class:a.has(`${l},${o}`)?`on${e?` q${e}`:""}`:"off"},`${l},${o}`)))})}const el=new Map(z.shapes.map(t=>[t.id,t])),j0=typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches,L1=C(!1);let screenshotRecognitionWarmup=null,screenshotRecognitionUsed=false;
function resolveScreenshotWorkerUrl(reference){
  const page=new URL(location.href),base=typeof document!=='undefined'?document.baseURI:page.href;
  const url=new URL(reference,base);
  if(url.origin!==page.origin||url.protocol!==page.protocol||!['https:','http:','file:'].includes(url.protocol))throw Error('截图识别文件须与网页同源');
  return url.href;
}
function createScreenshotRecognitionJob(imageData,options={}){
  let worker=null,blobUrl=null,abort=null,timeout=null,workerReady=false,started=false,settled=false;
  let resolveJob,rejectJob,resolveReady;
  const promise=new Promise((resolve,reject)=>{resolveJob=resolve;rejectJob=reject;});
  const ready=new Promise(resolve=>{resolveReady=resolve;});
  const failure=(code,message)=>Object.assign(new Error(message),{code});
  function armTimeout(){
    clearTimeout(timeout);
    timeout=setTimeout(()=>finish(null,failure('RECOGNITION_TIMEOUT','截图识别超时，请校正网格后重试，或手工录入法宝')),
      imageData?20000:30000);
  }
  function discardWorker(){
    if(worker){
      worker.onmessage=worker.onerror=worker.onmessageerror=null;
      worker.terminate();worker=null;
    }
    if(blobUrl!==null){URL.revokeObjectURL(blobUrl);blobUrl=null;}
  }
  function finish(result,error){
    if(settled)return;
    settled=true;clearTimeout(timeout);abort?.abort();discardWorker();resolveReady(false);
    if(error)rejectJob(error);else resolveJob(result);
  }
  function sendImage(){
    if(!imageData||!workerReady||started||settled)return;
    started=true;
    try{worker.postMessage({type:'recognize',width:imageData.width,height:imageData.height,
      pixels:imageData.data,grid:options.grid||null,signatures:Ba(),review:options.review});}
    catch{finish(null,failure('RECOGNITION_WORKER_ERROR','截图识别失败，请重试或手工录入法宝'));}
  }
  const unavailable=()=>finish(null,failure('RECOGNITION_WORKER_UNAVAILABLE','截图识别不可用，请手工录入法宝'));
  let url;
  // Some WebViews reject Worker script URLs but accept a Blob. Fetch only the
  // same immutable asset, before the first recognition message has been sent.
  async function attemptBlob(){
    try{
      abort=new AbortController();
      const response=await fetch(url,{mode:'same-origin',redirect:'error',signal:abort.signal});
      if(!response.ok)throw Error('Recognition asset unavailable');
      const bytes=await response.arrayBuffer();
      if(settled)return;
      blobUrl=URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}));
      launch(blobUrl,false);
    }catch{unavailable();}
  }
  function launch(script,allowFallback){
    const failed=()=>{
      if(settled)return;
      if(workerReady){finish(null,failure('RECOGNITION_WORKER_ERROR','后台识别中断，请重试或手工录入法宝'));return;}
      discardWorker();
      if(allowFallback)attemptBlob();else unavailable();
    };
    try{worker=new Worker(script,{name:'laozu-screenshot-recognition'});}catch{failed();return;}
    const instance=worker;
    worker.onmessage=event=>{
      if(settled||worker!==instance)return;
      const message=event.data;
      if(message?.type==='ready'){
        workerReady=true;resolveReady(true);sendImage();
      }else if(message?.type==='phase')options.onPhase?.(message.phase);
      else if(message?.type==='done'&&started)finish(message);
      else if(message?.type==='error')finish(null,failure('RECOGNITION_ERROR',message.message||'截图识别失败'));
    };
    worker.onerror=worker.onmessageerror=()=>{if(worker===instance)failed();};
  }
  armTimeout();
  try{
    url=resolveScreenshotWorkerUrl(SCREENSHOT_RECOGNITION_WORKER_URL);
    if(typeof Worker==='function')launch(url,true);else unavailable();
  }catch{unavailable();}
  return {promise,ready,submit(data,settings){
    if(settled||imageData)return false;
    imageData=data;options=settings;armTimeout();sendImage();return true;
  },cancel:()=>finish(null,failure('RECOGNITION_CANCELLED','截图识别已取消'))};
}
function createIdleScreenshotRecognition(){
  if(screenshotRecognitionWarmup)return screenshotRecognitionWarmup.ready;
  const warmup=createScreenshotRecognitionJob();
  screenshotRecognitionWarmup=warmup;
  // Turn a speculative failure or expiry into a fresh attempt on selection.
  warmup.promise.catch(()=>{
    if(screenshotRecognitionWarmup===warmup)screenshotRecognitionWarmup=null;
  });
  return warmup.ready;
}
function preloadScreenshotRecognition(){
  // On the first PWA visit the installer can put the same fingerprinted script
  // into cache. An eager document Worker would compete for that download.
  if(window.prepareFabaoOfflineRecognition?.(()=>{
    if(!screenshotRecognitionUsed)createIdleScreenshotRecognition();
  }))return;
  return createIdleScreenshotRecognition();
}
function startScreenshotRecognition(imageData,options={}){
  screenshotRecognitionUsed=true;
  const warmup=screenshotRecognitionWarmup;
  screenshotRecognitionWarmup=null;
  return warmup?.submit(imageData,options)?warmup:createScreenshotRecognitionJob(imageData,options);
}
function scheduleScreenshotRecognitionWarmup(){
  // Let the newly mounted controls paint before any recognition request.
  const warm=()=>{if(!screenshotRecognitionUsed)preloadScreenshotRecognition();};
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(warm));
  else setTimeout(warm,0);
  window.addEventListener('pagehide',()=>{
    const warmup=screenshotRecognitionWarmup;
    screenshotRecognitionWarmup=null;
    warmup?.cancel();
  });
}
const SCREENSHOT_RECOGNITION_WORKER_URL="./assets/recognition-worker.2a9d4d9a8845.js";
let V=null;const F0=C(0),re=C(null),B0=C(!0),me=C(null),E1=C(!1);let Pe=null,h0=0,importRecognitionTimer=null,importRecognitionRun=0,importRecognitionJob=null;
function createUnifiedTalentReview({signal,read,recognize,validate,makeController,onChange}) {
  const kinds=[['innate','普通先天天赋'],['acquired','后天天赋']];
  const state=signal({status:'idle',groups:[],lines:[]});
  let generation=0,controller=null;
  function publish(next){state.value=next;onChange?.(next);}
  function reset(status='idle'){
    generation++;controller?.abort();controller=null;
    publish({status,groups:[],lines:[]});
  }
  function changeGroup(kind,update){
    if(state.value.status!=='ready'||!state.value.groups.some(group=>group.kind===kind))return;
    publish({...state.value,groups:state.value.groups.map(group=>group.kind===kind?update(group):group)});
  }
  function validId(kind,id){return Number.isSafeInteger(id)&&id>0&&validate(kind,[id]);}
  function validBox(box){
    return box&&[box.x,box.y,box.width,box.height].every(Number.isFinite)&&box.x>=0&&box.y>=0&&box.width>0&&box.height>0&&box.x+box.width<=1.000001&&box.y+box.height<=1.000001;
  }
  function emptyRegion(kind,existing=[]){
    const base='region:'+kind;let key=base,n=1;while(existing.some(entry=>entry.key===key))key=base+':'+(++n);
    return {key,kind,scope:'region',reason:'incomplete_region',reasonText:'无法定位全部天赋，请补选遗漏项，或确认没有其他天赋。',bbox:null,bboxOrigin:'top-left',candidates:[],allowFullCatalog:true,choice:null,resolved:false};
  }
  function groupsFrom(result){
    if(result?.contextReliable===false||(result?.context!=null&&!['disciple_detail','detail'].includes(result.context)))throw Error('未确认完整弟子详情截图');
    if(!result||!Array.isArray(result.matches)||!Array.isArray(result.unresolved)||kinds.some(([kind])=>typeof result.completeKinds?.[kind]!=='boolean'||typeof result.safeToReplace?.[kind]!=='boolean'))throw Error('天赋识别结果不完整');
    const known=kind=>kinds.some(([value])=>value===kind);
    if(result.matches.some(row=>!row||!known(row.kind)||!Number.isSafeInteger(row.id)||row.id<=0)||result.unresolved.some(row=>!row||!known(row.kind)||typeof row.key!=='string'||!row.key||!['badge','region'].includes(row.scope)))throw Error('天赋识别结果格式异常');
    if(result.contextReliable!==true&&!result.matches.length&&!result.unresolved.length&&kinds.every(([kind])=>!result.completeKinds[kind]))throw Error('未确认完整弟子详情截图');
    return kinds.map(([kind,title])=>{
      const items=result.matches.filter(row=>row.kind===kind).map(row=>({...row,checked:row.defaultSelected!==false}));
      const unresolved=result.unresolved.filter(row=>row.kind===kind).map(row=>{
        const bbox=row.bboxOrigin==='top-left'&&validBox(row.bbox)?{...row.bbox}:null;
        // Without a usable crop we cannot assume that exactly one slot is left.
        const scope=row.scope==='badge'&&!bbox?'region':row.scope;
        return {...row,scope,bbox,bboxOrigin:'top-left',candidates:Array.isArray(row.candidates)?row.candidates.map(entry=>({...entry})):[],allowFullCatalog:true,choice:null,resolved:false};
      });
      if(new Set(unresolved.map(entry=>entry.key)).size!==unresolved.length)throw Error('天赋识别结果含有重复裁决项');
      if((!result.completeKinds[kind]&&!unresolved.some(row=>row.scope==='region'))||(!result.safeToReplace[kind]&&!unresolved.length))unresolved.push(emptyRegion(kind,unresolved));
      return {kind,title,items,include:true,unresolved};
    });
  }
  function plan(){
    const updates={},errors=[],changes={};
    if(state.value.status!=='ready')return {updates,errors,changes};
    const current=read();
    for(const group of state.value.groups){
      if(!group.include)continue;
      const old=[...(current[group.kind]||[])].filter(Boolean);
      const invalid=group.unresolved.find(row=>row.error),pending=group.unresolved.filter(row=>!row.resolved).length;
      if(invalid){errors.push(group.title+'：'+invalid.error);continue;}
      if(pending){errors.push(group.title+'还有'+pending+'项待裁决，请选择天赋、跳过该项或取消此类导入');continue;}
      const badges=group.items.filter(item=>item.checked).map(item=>({id:item.id,order:item.order}));
      const extra=[];
      for(const row of group.unresolved)if(row.choice!=='skip'){
        if(row.scope==='region')extra.push(...row.choice);
        else badges.push({id:row.choice,order:row.order});
      }
      const rank=entry=>Number.isSafeInteger(entry.order)?entry.order:Number.MAX_SAFE_INTEGER;
      const ids=badges.sort((a,b)=>rank(a)-rank(b)).map(entry=>entry.id).concat(extra);
      if(ids.length>4){errors.push(group.title+'超过四项，请调整选择');continue;}
      if(new Set(ids).size!==ids.length){errors.push(group.title+'有重复天赋，请调整选择');continue;}
      if(!ids.every(id=>validId(group.kind,id))||!validate(group.kind,ids)){errors.push(group.title+'含有无效天赋，请调整选择');continue;}
      updates[group.kind]=ids;
      changes[group.kind]={before:old,after:ids,added:ids.filter(id=>!old.includes(id)),removed:old.filter(id=>!ids.includes(id)),clear:!ids.length};
    }
    return {updates:errors.length?{}:updates,errors,changes};
  }
  function choose(kind,key,choice,finish){
    changeGroup(kind,group=>({...group,unresolved:group.unresolved.map(row=>{
      if(row.key!==key||(!finish&&row.scope!=='region'))return row;
      if(choice==null)return {...row,resolved:false,choice:null,error:null};
      if(finish&&choice==='skip')return {...row,resolved:true,choice:'skip',error:null};
      const ids=row.scope==='region'?(Array.isArray(choice)?choice:null):[choice];
      let error=null;
      if(ids&&ids.length>4)error='天赋超过四项，请调整选择';
      else if(!ids||!ids.every(id=>validId(kind,id)))error='请选择本类别的正式天赋';
      else if(new Set(ids).size!==ids.length)error='有重复天赋，请调整选择';
      if(error)return {...row,resolved:false,choice:null,error};
      return {...row,resolved:finish,choice:row.scope==='region'?[...ids]:choice,error:null};
    })}));
  }
  return {
    state,reset,plan,
    skip(){reset('skipped');},
    include(kind,enabled){changeGroup(kind,group=>({...group,include:enabled===true}));},
    item(kind,id,enabled){changeGroup(kind,group=>({...group,items:group.items.map(item=>item.id===id?{...item,checked:enabled===true}:item)}));},
    stageRegion(kind,key,ids){choose(kind,key,ids,false);},
    resolve(kind,key,idOrSkip){choose(kind,key,idOrSkip,true);},
    manual(){
      if(state.value.status!=='error')return false;
      const groups=kinds.map(([kind,title])=>({kind,title,items:[],include:false,unresolved:[emptyRegion(kind)]}));
      publish({status:'ready',manual:true,groups,lines:[],warnings:[]});return true;
    },
    start(file,options={}){
      reset();const current=generation,ownController=makeController();controller=ownController;
      publish({status:'pending',groups:[],lines:[]});
      return Promise.resolve().then(()=>generation===current?recognize(file,ownController?.signal,options):null).then(result=>{
        if(generation!==current)return;
        const groups=groupsFrom(result);
        controller=null;publish({status:'ready',manual:false,groups,lines:Array.isArray(result.lines)?result.lines:[],warnings:Array.isArray(result.warnings)?result.warnings:[]});
      }).catch(error=>{
        if(generation!==current)return;
        controller=null;publish({status:'error',groups:[],lines:[],message:error?.message||'识别失败'});
      });
    }
  };
}

  function reviewName(row){
    return talentNameNode(row);
  }
  function talentReviewCrop({box}){
    const source=V?.canvas;
    if(!source)return null;
    const left=box?Math.max(0,Math.floor(box.x*source.width)-2):0;
    const top=box?Math.max(0,Math.floor(box.y*source.height)-2):0;
    const right=box?Math.min(source.width,Math.ceil((box.x+box.width)*source.width)+2):source.width;
    const bottom=box?Math.min(source.height,Math.ceil((box.y+box.height)*source.height)+2):source.height;
    const width=right-left,height=bottom-top;
    if(width<=0||height<=0)return null;
    const scale=Math.min(1,(box?480:768)/width);
    return r('canvas',{class:box?'talent-decision-crop':'talent-decision-original',
      width:Math.max(1,Math.round(width*scale)),height:Math.max(1,Math.round(height*scale)),
      role:'img','aria-label':box?'待裁决天赋原图':'导入的完整截图',ref:canvas=>{
        if(canvas)canvas.getContext('2d').drawImage(source,left,top,width,height,0,0,canvas.width,canvas.height);
      }});
  }
  function talentReviewDecision({group,entry,index,rows,byId}){
    const browse=on(false),query=on(''),showOriginal=on(false);
    const region=entry.scope==='region';
    const staged=region&&Array.isArray(entry.choice)?entry.choice:[];
    const kind=group.kind,key=entry.key;
    function closeCatalog(){browse.value=false;query.value='';}
    function finish(value){closeCatalog();screenshotTalentReview.resolve(kind,key,value);}
    function setPicked(id){
      if(!region){finish(id);return;}
      const next=staged.includes(id)?staged.filter(value=>value!==id):[...staged,id];
      screenshotTalentReview.stageRegion(kind,key,next);
    }
    const button=(caption,action,props={})=>r('button',{type:'button',class:'ghost',onClick:action,children:caption,...props});
    const title=region?'未定位的天赋':'天赋 '+(index+1);
    if(entry.resolved){
      const ids=region?staged:[entry.choice];
      const names=ids.map(id=>byId.get(id)).filter(Boolean);
      return r('div',{class:'talent-review-resolved',children:[
        r('span',{class:'small muted',children:title}),
        ...(names.length?names.map(reviewName):[r('span',{children:region?'没有其他天赋':'已跳过'})]),
        button('重选',()=>{
          if(region)screenshotTalentReview.stageRegion(kind,key,staged);
          else screenshotTalentReview.resolve(kind,key,null);
        },{'aria-label':'重新裁决'+title})
      ]});
    }
    const occupied=new Set(group.items.filter(item=>item.checked).map(item=>item.id));
    for(const other of group.unresolved){
      if(other.key===key)continue;
      const choices=Array.isArray(other.choice)?other.choice:[other.choice];
      for(const id of choices)if(Number.isInteger(id))occupied.add(id);
    }
    const atLimit=occupied.size+staged.length>=4;
    const option=row=>{
      const picked=staged.includes(row.id);
      return r('button',{type:'button',class:'talent-decision-option',disabled:!picked&&atLimit,
        'aria-pressed':region?picked:undefined,onClick:()=>setPicked(row.id),children:reviewName(row)},row.id);
    };
    const candidates=entry.candidates.map(candidate=>byId.get(candidate.id)).filter(row=>row&&!occupied.has(row.id));
    const term=talentCleanName(query.value).trim().toLowerCase();
    const results=browse.value?rows.filter(row=>!occupied.has(row.id)&&
      (!term||talentCleanName(row.name).toLowerCase().includes(term)||String(row.id).includes(term))):[];
    return r('div',{class:'talent-review-decision',children:[
      r('div',{class:'talent-decision-heading',children:[
        r('strong',{children:region?'待裁决 · 未定位的天赋':'待裁决 · '+title}),
        entry.bbox?r(talentReviewCrop,{box:entry.bbox}):
          button(showOriginal.value?'收起原图':'查看原图',()=>{showOriginal.value=!showOriginal.value;},{'aria-expanded':showOriginal.value})
      ]}),
      !entry.bbox&&showOriginal.value?r(talentReviewCrop,{box:null}):null,
      candidates.length?r('div',{class:'talent-review-options','aria-label':'候选天赋',children:candidates.map(option)}):null,
      staged.length?r('div',{class:'talent-review-options','aria-label':'已补选天赋',children:staged.map(id=>{
        const row=byId.get(id);return row&&button([reviewName(row),' ×'],()=>setPicked(id),{'aria-label':'移除'+talentCleanName(row.name)});
      })}):null,
      r('div',{class:'talent-review-options',children:[
        button(browse.value?'收起天赋列表':(region?'补选天赋':'从全部天赋选择'),()=>{
          if(browse.value)closeCatalog();else browse.value=true;
        },{'aria-expanded':browse.value}),
        region?button(staged.length?'完成裁决':'没有其他天赋',()=>finish(staged.length?staged:'skip')):
          button('跳过此项',()=>finish('skip'))
      ]}),
      browse.value?r('div',{class:'talent-decision-catalog',children:[
        r('input',{type:'search',placeholder:'搜索天赋名称或 ID','aria-label':'搜索'+group.title,
          value:query.value,onInput:event=>{query.value=event.currentTarget.value;},
          onKeyDown:event=>{if(event.key==='Escape'){event.stopPropagation();closeCatalog();}}}),
        atLimit?r('p',{class:'small muted',children:'已选四项，可先取消一项再补选。'}):null,
        r('div',{class:'talent-decision-list','aria-label':group.title+'词表',children:results.length?
          results.map(option):r('span',{class:'small muted',children:'没有匹配的天赋'})})
      ]}):null
    ]});
  }
  function pendingTalentDecisions(){
    return screenshotTalentReview.state.value.groups.reduce((count,group)=>
      count+(group.include?group.unresolved.filter(entry=>!entry.resolved).length:0),0);
  }
  function unifiedTalentReviewPanel(){
    const state=screenshotTalentReview.state.value;
    if(state.status==='idle')return null;
    const heading=r('h3',{children:'天赋识别'});
    if(state.status==='pending')return r('section',{class:'talent-review',children:[heading,
      r('span',{class:'small muted',children:'正在识别…'}),
      r('button',{type:'button',class:'ghost',onClick:()=>screenshotTalentReview.skip(),children:'跳过天赋识别'})]});
    if(state.status==='error'||state.status==='skipped')return r('section',{class:'talent-review',children:[heading,
      r('span',{class:'small muted',children:state.status==='skipped'?'已跳过':'无法识别此图的天赋'}),
      state.status==='error'?r('button',{type:'button',class:'ghost',onClick:()=>screenshotTalentReview.manual(),children:'手动裁决'}):null]});
    if(state.status!=='ready')return null;
    const plan=screenshotTalentReview.plan();
    return r('section',{class:'talent-review',children:[heading,...state.groups.map(group=>{
      const rows=group.kind==='innate'?z.talents:ACDB,byId=new Map(rows.map(row=>[row.id,row]));
      return r('div',{class:'talent-review-group',children:[
        r('label',{class:'talent-review-toggle',children:[
          r('input',{type:'checkbox',checked:group.include,onChange:event=>screenshotTalentReview.include(group.kind,event.currentTarget.checked)}),
          '导入'+group.title]}),
        group.include?r(R,{children:[
          group.items.length?r('div',{class:'talent-review-names',children:group.items.map(item=>
            r('label',{children:[r('input',{type:'checkbox',checked:item.checked,
              onChange:event=>screenshotTalentReview.item(group.kind,item.id,event.currentTarget.checked)}),reviewName(byId.get(item.id)||item)]},item.id))}):null,
          ...group.unresolved.map((entry,index)=>r(talentReviewDecision,{group,entry,index,rows,byId},entry.key)),
          !group.items.some(item=>item.checked)&&group.unresolved.every(entry=>entry.resolved&&
            (entry.choice==='skip'||(Array.isArray(entry.choice)&&!entry.choice.length)))?
            r('small',{class:'muted',children:'无选中天赋，确认后清空此类。'}):null
        ]}):null
      ]},group.kind);
    }),...plan.errors.filter(error=>!error.includes('待裁决')).map(error=>r('p',{class:'small warn',role:'alert',children:error},error))]});
  }

function resolveTalentImportRow(kind,item,innate,acquired,aliases){
  const rows=kind==='innate'?innate:kind==='acquired'?acquired:[];
  const row=rows.find(row=>row.id===item.id);
  if(!row)return null;
  if(row.name===item.name)return row;
  return kind==='acquired'&&aliases.some(alias=>alias.id===item.id&&alias.name===item.name)?row:null;
}
const TALENT_IMPORT_ALIASES=[{"id":101002,"name":"锐锋骨","quality":3},{"id":101003,"name":"金刑骨","quality":3},{"id":101004,"name":"金道基","quality":3},{"id":101005,"name":"锐金法身","quality":4},{"id":101006,"name":"监兵法身","quality":4},{"id":101007,"name":"庚金道体","quality":4},{"id":102001,"name":"乡野人家","quality":2},{"id":102002,"name":"长生骨","quality":3},{"id":102003,"name":"毒藤骨","quality":3},{"id":102004,"name":"木道基","quality":3},{"id":102005,"name":"青冥法身","quality":4},{"id":102006,"name":"森罗法身","quality":4},{"id":102007,"name":"甲木道体","quality":4},{"id":103002,"name":"流波骨","quality":3},{"id":103003,"name":"沧澜骨","quality":3},{"id":103004,"name":"水道基","quality":3},{"id":103005,"name":"壬水法身","quality":4},{"id":103006,"name":"玄冥法身","quality":4},{"id":103007,"name":"沧溟道体","quality":4},{"id":104002,"name":"焚心骨","quality":3},{"id":104003,"name":"烬灭骨","quality":3},{"id":104004,"name":"火道基","quality":3},{"id":104005,"name":"红莲法身","quality":4},{"id":104006,"name":"赤帝法身","quality":4},{"id":104007,"name":"丙火道体","quality":4},{"id":105002,"name":"戊土骨","quality":3},{"id":105003,"name":"磐石骨","quality":3},{"id":105004,"name":"土道基","quality":3},{"id":105005,"name":"镇岳法身","quality":4},{"id":105006,"name":"庚辰法身","quality":4},{"id":105007,"name":"坤元道体","quality":4},{"id":106001,"name":"见习雷工","quality":2},{"id":106002,"name":"阳雷骨","quality":3},{"id":106003,"name":"阴雷骨","quality":3},{"id":106004,"name":"雷道基","quality":3},{"id":106005,"name":"霹雳法身","quality":4},{"id":106006,"name":"景震法身","quality":4},{"id":106007,"name":"雷殛道体","quality":4},{"id":107002,"name":"摄魂骨","quality":3},{"id":107003,"name":"血煞骨","quality":3},{"id":107004,"name":"邪道基","quality":3},{"id":107005,"name":"噬魂法身","quality":4},{"id":107006,"name":"幽冥法身","quality":4},{"id":107007,"name":"血罗道体","quality":4},{"id":108002,"name":"天行骨","quality":3},{"id":108003,"name":"怒罡骨","quality":3},{"id":108004,"name":"体道基","quality":3},{"id":108005,"name":"琉璃法身","quality":4},{"id":108006,"name":"明王法身","quality":4},{"id":108007,"name":"乾元道体","quality":4},{"id":202002,"name":"剑道骨","quality":3},{"id":202004,"name":"青萝剑胎","quality":3},{"id":202006,"name":"剑意无双","quality":4},{"id":203002,"name":"乐道骨","quality":3},{"id":203005,"name":"乐心通明","quality":4},{"id":203006,"name":"乐意无双","quality":4},{"id":204002,"name":"异道骨","quality":3},{"id":204005,"name":"异心通明","quality":4},{"id":204006,"name":"异意无双","quality":4},{"id":205002,"name":"御道骨","quality":3},{"id":205005,"name":"御心通明","quality":4},{"id":205006,"name":"御意无双","quality":4},{"id":206002,"name":"枪道骨","quality":3},{"id":206005,"name":"枪心通明","quality":4},{"id":206006,"name":"枪意无双","quality":4},{"id":207002,"name":"刀道骨","quality":3},{"id":207003,"name":"龙雀刀胎","quality":3},{"id":207005,"name":"刀心通明","quality":4},{"id":207006,"name":"刀意无双","quality":4},{"id":208002,"name":"锤道骨","quality":3},{"id":208005,"name":"锤心通明","quality":4},{"id":208006,"name":"锤道无双","quality":4},{"id":209002,"name":"幡道骨","quality":3},{"id":209005,"name":"幡心通明","quality":4},{"id":209006,"name":"幡意无双","quality":4},{"id":301001,"name":"剑刀小成","quality":2},{"id":301002,"name":"剑枪小成","quality":2},{"id":301018,"name":"幡乐小成","quality":2},{"id":302001,"name":"剑刀双绝","quality":3},{"id":302002,"name":"剑枪双绝","quality":3},{"id":303001,"name":"剑刀通神","quality":4},{"id":303002,"name":"剑枪通神","quality":4},{"id":303016,"name":"幡乐通神","quality":4}];
async function recognizeUnifiedTalents(file,abortSignal){
  if(!/^image\/(png|jpeg|webp)$/i.test(file?.type||''))throw Error('请选择 PNG、JPEG 或 WebP 截图');
  if(file.size>12*1024*1024)throw Error('截图超过 12 MB');
  if(abortSignal?.aborted)throw Object.assign(Error('识别已取消'),{name:'AbortError'});
  const controller=new AbortController(),signal=controller.signal;
  let timedOut=false,onAbort;
  const cancel=()=>controller.abort();
  const cancelled=new Promise((resolve,reject)=>{
    onAbort=()=>reject(timedOut?Error('天赋识别超时，请重试或手动选择'):Object.assign(Error('识别已取消'),{name:'AbortError'}));
    signal.addEventListener('abort',onAbort,{once:true});
  });
  abortSignal?.addEventListener('abort',cancel,{once:true});
  const timer=setTimeout(()=>{timedOut=true;cancel();},45000);
  if(abortSignal?.aborted)cancel();
  const work=async()=>{
    let module;
    try { module=await Promise.resolve(/* fabao-talent-client:begin */(function createTalentLiteAdapter(createWorker){
  // Lazy, same-origin adapter for the fixed-vocabulary glyph matcher.
  // The font and a general Chinese OCR model are never sent to the browser.
  const abortError=()=>Object.assign(Error('识别已取消'),{name:'AbortError'});
  const checkAbort=signal=>{if(signal?.aborted)throw abortError();};
  const clock=()=>performance.now();

  function createOcrChannel(url,{signal,WorkerClass=globalThis.Worker,timeoutMs=20000}={}){
    checkAbort(signal);
    if(typeof WorkerClass!=='function')throw Error('当前浏览器不支持天赋识别，请手动选择');
    const worker=url==null?createWorker(WorkerClass):new WorkerClass(url),pending=new Map();
    let announceStop;
    const stopped=new Promise(resolve=>{announceStop=resolve;});
    let sequence=0,closed=false,failure;
    const stop=(error=abortError())=>{
      if(closed)return;
      closed=true;failure=error;announceStop(error);
      clearTimeout(timer);signal?.removeEventListener('abort',onAbort);
      worker.onmessage=worker.onerror=worker.onmessageerror=null;
      try{worker.terminate();}catch{}
      for(const job of pending.values())job.reject(error);
      pending.clear();
    };
    const onAbort=()=>stop(abortError());
    const timer=setTimeout(()=>stop(Error('天赋识别超时，请重试或手动选择')),timeoutMs);
    signal?.addEventListener('abort',onAbort,{once:true});
    worker.onerror=worker.onmessageerror=()=>stop(Error('天赋识别加载失败，请重试或手动选择'));
    worker.onmessage=({data})=>{
      if(closed||data?.workerId!=='laozu-talent-ocr')return;
      const job=pending.get(data.jobId);
      if(!job)return;
      pending.delete(data.jobId);
      if(data.status==='resolve')job.resolve(data.data);
      else job.reject(Error(data.message||'天赋识别失败，请手动选择'));
    };
    if(signal?.aborted)onAbort();
    return {
      checkOpen(){if(closed)throw failure;},
      duringDecode(promise){return Promise.race([promise,stopped.then(error=>{throw error;})]);},
      call(action,payload,transfer=[]){
        if(closed)return Promise.reject(failure);
        return new Promise((resolve,reject)=>{
          const jobId=String(++sequence);pending.set(jobId,{resolve,reject});
          try{worker.postMessage({workerId:'laozu-talent-ocr',jobId,action,payload},transfer);}
          catch{stop(Error('天赋识别启动失败，请手动选择'));}
        });
      },
      close:()=>stop(abortError())
    };
  }

  async function decodeImage(file,signal,checkOpen){
    checkAbort(signal);
    let image,release;
    if(typeof createImageBitmap==='function'){
      image=await createImageBitmap(file);release=()=>image.close();
    }else{
      const url=URL.createObjectURL(file);image=new Image();
      release=()=>URL.revokeObjectURL(url);
      try{await new Promise((resolve,reject)=>{
        const cleanup=()=>{image.onload=image.onerror=null;signal?.removeEventListener('abort',abort);};
        const abort=()=>{cleanup();image.src='';reject(abortError());};
        image.onload=()=>{cleanup();resolve();};
        image.onerror=()=>{cleanup();reject(Error('无法读取截图'));};
        signal?.addEventListener('abort',abort,{once:true});image.src=url;
        if(signal?.aborted)abort();
      });}catch(error){release();throw error;}
    }
    let canvas;
    try{
      checkOpen();
      const iw=image.naturalWidth||image.width,ih=image.naturalHeight||image.height;
      if(!iw||!ih||iw*ih>20000000)throw Error('截图尺寸过大，请选择原始手机截图');
      // Browser decoding handles JPEG/WebP orientation and color profiles once.
      const scale=Math.min(1,1080/iw),width=Math.round(iw*scale),height=Math.round(ih*scale);
      canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
      const context=canvas.getContext('2d',{willReadFrequently:true});
      context.drawImage(image,0,0,width,height);
      const pixels=context.getImageData(0,0,width,height).data;
      checkAbort(signal);
      return {width,height,pixels};
    }finally{if(canvas)canvas.width=canvas.height=1;release();}
  }

  async function recognizeText(file,{signal}={}){
    checkAbort(signal);
    if(!/^image\/(png|jpeg|webp)$/i.test(file?.type||''))throw Error('请选择 PNG、JPEG 或 WebP 截图');
    if(file.size>12*1024*1024)throw Error('截图超过 12 MB');
    const start=clock(),channel=createOcrChannel(null,{signal});
    try{
      // A classic Worker queues messages while its single immutable asset loads.
      const decoded=await channel.duringDecode(decodeImage(file,signal,channel.checkOpen)),decodedAt=clock();
      const result=await channel.call('recognize',decoded,[decoded.pixels.buffer]);
      checkAbort(signal);
      if(result?.engine!=='talent-lite'||!Array.isArray(result.matches)||!Array.isArray(result.unresolved)
        ||['innate','acquired'].some(kind=>typeof result.safeToReplace?.[kind]!=='boolean'||typeof result.completeKinds?.[kind]!=='boolean'))
        throw Error('天赋识别结果不完整，请手动选择');
      const timing={...result.timing,decodeMs:decodedAt-start,totalMs:clock()-start};
      // Standard DevTools measurement, without screenshot contents or names.
      try{performance.measure('laozu-talent-lite',{start,end:clock(),detail:timing});}catch{}
      return {...result,timing};
    }finally{channel.close();}
  }
  return Object.freeze({createOcrChannel,recognizeText});
})(WorkerClass=>new WorkerClass(new URL("./assets/talent-worker.7365a6b40e68.js",document.baseURI),{name:'laozu-talent-lite'}))/* fabao-talent-client:end */); }
    catch { throw Error('天赋识别资源未就绪，请手动选择天赋'); }
    if(signal.aborted)throw Object.assign(Error('识别已取消'),{name:'AbortError'});
    const result=await module.recognizeText(file,{signal});
    const canonical=(kind,item)=>{
      return resolveTalentImportRow(kind,item,z.talents,ACDB,TALENT_IMPORT_ALIASES);
    };
    const matches=result.matches.map(item=>{
      const row=canonical(item.kind,item);
      if(!row)throw Error('天赋字库与当前版本不一致，请刷新页面');
      return {kind:item.kind,id:row.id,name:row.name,quality:row.quality,order:item.order};
    });
    const unresolved=result.unresolved.map(entry=>({...entry,candidates:entry.candidates.flatMap(item=>{
      const row=canonical(entry.kind,item);
      return row?[{id:row.id,name:row.name,quality:row.quality}]:[];
    })}));
    return {...result,matches,unresolved};
  };
  try { return await Promise.race([work(),cancelled]); }
  finally { clearTimeout(timer);abortSignal?.removeEventListener('abort',cancel);signal.removeEventListener('abort',onAbort); }
}
window.laozuTalentReviewFactory=createUnifiedTalentReview;window.laozuRecognizeTalents=recognizeUnifiedTalents;window.laozuTalentReviewValidate=(kind,ids)=>{const normalized=kind==='innate'?ar(ids):acValidate(ids);return ids.every((id,index)=>normalized[index]===id);};
const screenshotTalentReview=createUnifiedTalentReview({
  signal:value=>C(value),read:()=>window.laozuLocal.talentReview.read(),recognize:recognizeUnifiedTalents,
  validate:(kind,ids)=>window.laozuTalentReviewValidate(kind,ids),
  makeController:()=>typeof AbortController==='function'?new AbortController():null
});
function screenshotImportBoard(result) {
  return {rows:result.grid?.rows??le,cols:result.grid?.cols??J,blocked:screenshotImportBlockedCells(result)};
}
function screenshotImportBlockedCells(summary) {
  return !summary.lockedCells?.length?[]:F1.value?summary.lockedCells:qe.value;
}
function screenshotGearImportError(result,summary) {
  if(me.value)return me.value;
  if(!result||!summary?.countList.length)return '没有可导入的法宝';
  if(summary.awakenPending)return '请先确认全部法宝的觉醒等级';
  const holdings=summary.countList.map(({equip,count})=>({equipId:equip.id,count}));
  if(summary.layout.pieces.length!==holdings.reduce((sum,row)=>sum+row.count,0))return '可导入法宝的占格信息不完整';
  const layoutErrors=window.laozuLocal.validateLayout(summary.layout.pieces,
    screenshotImportBoard(result),holdings);
  return layoutErrors[0]||'';
}
function screenshotImportButton(result,summary) {
  const review=screenshotTalentReview.state.value;
  const gearOnly=review.status!=='ready'||pendingTalentDecisions()>0||!review.groups.some(group=>group.include);
  const gearError=screenshotGearImportError(result,summary)||
    (!screenshotManualLayoutValid(result)?'请先校正法宝的格位或候选确认结果':'');
  const error=gearError||(!gearOnly?screenshotTalentReview.plan().errors[0]:'');
  // Capture the displayed action and replace the button when it changes, so
  // an OCR completion between pointer-down and pointer-up cannot widen a tap.
  return r('button',{type:'button',class:'primary',disabled:!!error,
    title:error||(gearOnly?'保留当前先天、后天天赋，本图已选天赋也不会写入。':undefined),
    onClick:()=>{if(result===v1.value)nl(gearOnly?'gear-only':'combined');},
    children:gearOnly?'仅导入法宝':'确认导入法宝和天赋'},gearOnly?'gear-only':'combined');
}
function commitScreenshotImport(result,mode) {
  const summary=Tt(result),error=screenshotGearImportError(result,summary);
  if(error){N1.value=error;return;}
  try{
    const board=screenshotImportBoard(result);
    const next={...window.laozuLocal.serialize(),holdings:summary.counts,awaken:awImportAwaken(summary.layout),
      currentLayout:summary.layout,boardRows:board.rows,boardCols:board.cols,blockedCells:board.blocked};
    if(mode!=='gear-only'){
      const review=screenshotTalentReview.state.value;
      if(review.status!=='ready'||!review.groups.some(group=>group.include)){
        N1.value=review.status==='pending'?'天赋仍在识别，请等待或选择仅导入法宝':'本次没有参与导入的天赋，请选择仅导入法宝';return;
      }
      const talentPlan=screenshotTalentReview.plan();
      if(talentPlan.errors.length){N1.value=talentPlan.errors.join('；');return;}
      if(talentPlan.updates.innate!==undefined)next.talentPicks=talentPlan.updates.innate;
      if(talentPlan.updates.acquired!==undefined)next.acquiredTalentPicks=talentPlan.updates.acquired;
    }
    window.laozuLocal.importState(next);
  }catch(failure){N1.value='未导入，当前配置保持不变：'+failure.message;return;}
  Z1();
}
function cancelImportRecognition() {
  importRecognitionRun++;
  importRecognitionJob?.cancel();importRecognitionJob=null;
  if (importRecognitionTimer !== null) clearTimeout(importRecognitionTimer);
  importRecognitionTimer = null;
}
const v1=C(null),N1=C(null),d1=C({}),F1=C(!0),Ta=function resetScreenshotImport() {
  h0++;
  cancelImportPointer?.();
  screenshotTalentReview.reset();
  cancelImportRecognition();
  Pe?.cancel(); Pe = null;
  E1.value = false;
  V = null; re.value = null; v1.value = null; d1.value = {};
  N1.value = null; me.value = null; F1.value = true; F0.value++;
},tl=()=>{Ta(),L1.value=!0;preloadScreenshotRecognition()},Z1=()=>{stateUiCloseModal("screenshot-import-modal");L1.value=!1;Ta()},sl=async t=>{const e=URL.createObjectURL(t);try{const s=new Image;await new Promise((i,o)=>{s.onload=()=>i(),s.onerror=()=>o(new Error("decode")),s.src=e});const a=document.createElement("canvas");a.width=s.naturalWidth,a.height=s.naturalHeight;const n=a.getContext("2d");n.drawImage(s,0,0);const l=n.getImageData(0,0,a.width,a.height);return{bitmap:qa(l),canvas:a,data:l}}finally{URL.revokeObjectURL(e)}},Dt=function recognizeScreenshotInWorker(){
  if(!V||!re.value)return;
  h0++;cancelImportRecognition();Pe?.cancel();Pe=null;E1.value=false;
  const image=V,sourceGrid=re.value,grid={...sourceGrid},generation=h0,run=importRecognitionRun;
  const current=()=>generation===h0&&run===importRecognitionRun&&V===image&&re.value===sourceGrid&&['ox','oy','pw','ph'].every(key=>sourceGrid[key]===grid[key]);
  N1.value=null;me.value='识别中…';
  const job=startScreenshotRecognition(image.data,{grid});importRecognitionJob=job;
  job.promise.then(output=>{
    if(!current())return;importRecognitionJob=null;
    re.value=output.result.grid;d1.value=output.choices;v1.value=output.result;me.value=null;F0.value++;
  }).catch(error=>{
    if(!current())return;importRecognitionJob=null;d1.value={};v1.value=null;me.value=null;N1.value=error.message;F0.value++;
  });
},ht=async function importScreenshotInWorker(file){
  const generation=++h0;cancelImportPointer?.();screenshotTalentReview.start(file);cancelImportRecognition();Pe?.cancel();Pe=null;
  E1.value=false;V=null;re.value=null;v1.value=null;d1.value={};N1.value=null;importPreviewExpanded.value=false;me.value='读取图片…';
  let image;try{image=await sl(file);}catch{if(generation===h0){me.value=null;N1.value='无法读取该图片，请换一张 PNG / JPG 截图';}return;}
  if(generation!==h0)return;V=image;me.value='自动定位网格…';E1.value=true;
  const current=()=>generation===h0&&V===image;
  const job=startScreenshotRecognition(image.data,{onPhase:phase=>{if(current())me.value=phase==='fit'?'自动定位网格…':'识别法宝与觉醒…';}});Pe=job;
  job.promise.then(output=>{
    if(!current())return;Pe=null;E1.value=false;re.value=output.result.grid;B0.value=output.fit?.converged??false;d1.value=output.choices;v1.value=output.result;me.value=null;F0.value++;
  }).catch(error=>{
    if(!current())return;Pe=null;E1.value=false;me.value=null;re.value=J1(image.bitmap);B0.value=false;v1.value=null;d1.value={};N1.value=error.message;F0.value++;
  });
},al=function skipScreenshotGridFit() {
  if (!V) return;
  h0++; cancelImportRecognition(); Pe?.cancel(); Pe = null;
  E1.value = false; N1.value = null;
  re.value = J1(V.bitmap); B0.value = false; Dt();
};typeof window<"u"&&window.addEventListener("paste",t=>{if(!L1.value)return;const e=t.clipboardData?.items;if(e){for(const s of e)if(s.type.startsWith("image/")){const a=s.getAsFile();a&&(t.preventDefault(),ht(a));return}}});function screenshotLayoutIncomplete(layout){return (layout?.missing??0)>0||(layout?.unexplainedCells?.length??0)>0;}
function screenshotLayoutWarning(layout){
  const parts=[];
  if((layout?.missing??0)>0)parts.push('缺 '+layout.missing+' 件');
  if(layout?.unexplainedCells?.length)parts.push(layout.unexplainedCells.length+' 格疑似漏识别，件数未知');
  return '不完整（'+parts.join('；')+'）';
}
const Tt=t=>{const e={},s=new Map,a=[],n=[],awCopies=new Map;let l=0;const i=new Map;for(const o of t.groups)o.impossible||o.clusters.forEach((c,u)=>{const f=d1.value[`${o.key}#${u}`],v=f?o.candidates.find(d=>d.id===f.equipId):void 0;for(const d of c.pieceIndexes)v&&i.set(d,v);v||(l+=c.pieceIndexes.length)});return t.pieces.forEach((o,c)=>{if(o.status==="suspect"){n.push({row:o.row,col:o.col,reason:o.reason??"未知原因"});return}const u=o.status==="ok"?o.equip:i.get(c);u&&(e[u.id]=(e[u.id]??0)+1,s.set(u.id,u),o.cells&&a.push(awImportMetadata(u,o,c,awCopies)))}),screenshotEnforceResolvedRedLimits(t,e,s,a,n),{counts:e,countList:Object.entries(e).map(([o,c])=>({equip:s.get(Number(o)),count:c})).sort((o,c)=>Pt(o.equip,c.equip)),awakenPending:a.filter(piece=>piece.awakenPending).length,unexplainedCells:t.unexplainedCells??[],layout:{pieces:a,missing:n.length+l,...(t.unexplainedCells?.length?{unexplainedCells:[...t.unexplainedCells]}:{}),savedAt:new Date().toISOString()},suspects:n,unresolved:l,lockedCells:t.lockedCells??[],filledCells:a.reduce((o,c)=>o+c.cells.length,0),usableCells:la(screenshotImportBoard(t))}},nl=(mode="combined")=>{const t=v1.value;if(!t)return;if(!screenshotManualLayoutValid(t)){N1.value="候选确认结果存在重叠、锁格或红宝数量异常，请撤销并重新选择";return}commitScreenshotImport(t,mode)},As=620,$a=()=>{F0.value;const t=document.querySelector('.import-scroll')||document.querySelector('.import-dialog');if(!t)return As;const e=getComputedStyle(t),s=t.clientWidth-parseFloat(e.paddingLeft)-parseFloat(e.paddingRight);if(window.innerWidth<=700&&!importPreviewExpanded.value&&V){const maxHeight=Math.max(200,Math.min(380,window.innerHeight*.46));return Math.max(96,Math.min(s*.68,s-80,maxHeight*V.bitmap.w/V.bitmap.h));}return Math.min(As,Math.max(120,s))};let importResizeFrame=null;
function scheduleImportResize(){
  if(importResizeFrame!==null||!L1.value||!V)return;
  importResizeFrame=requestAnimationFrame(()=>{
    importResizeFrame=null;
    if(L1.value&&V)F0.value++;
  });
}
if(typeof window!=="undefined")window.addEventListener("resize",scheduleImportResize);
const importPreviewExpanded=C(false);
function importUpdateScrollbar(scroller){
  if(!scroller?.isConnected)return;
  const track=scroller.parentElement.querySelector('.import-scroll-track');
  if(!track)return;
  const range=scroller.scrollHeight-scroller.clientHeight;
  track.hidden=range<=1;
  if(range<=1)return;
  const thumb=track.firstElementChild,height=Math.min(track.clientHeight,Math.max(32,track.clientHeight*scroller.clientHeight/scroller.scrollHeight));
  thumb.style.height=height+'px';
  thumb.style.transform='translateY('+Math.max(0,Math.min(1,scroller.scrollTop/range))*(track.clientHeight-height)+'px)';
}
let importScrollObserver=null;
function importScrollRef(scroller){
  importScrollObserver?.disconnect();importScrollObserver=null;
  if(!scroller)return;
  requestAnimationFrame(()=>importUpdateScrollbar(scroller));
  if(typeof ResizeObserver==='function'){
    importScrollObserver=new ResizeObserver(()=>importUpdateScrollbar(scroller));
    importScrollObserver.observe(scroller);
    for(const child of scroller.children)importScrollObserver.observe(child);
  }
}
let cancelImportPointer=null;
function trackImportPointer(event,onMove,onFinish){
  if(cancelImportPointer||event.button!==0||event.isPrimary===false)return false;
  const target=event.currentTarget,id=event.pointerId;
  const move=pointer=>{if(pointer.pointerId===id)onMove(pointer);};
  const end=pointer=>{if(pointer.pointerId===id)finish(pointer.type==='pointerup'?pointer:null);};
  const abort=()=>finish(null);
  const finish=pointer=>{
    cancelImportPointer=null;
    window.removeEventListener('pointermove',move);
    window.removeEventListener('pointerup',end);
    window.removeEventListener('pointercancel',end);
    window.removeEventListener('blur',abort);
    target.removeEventListener('lostpointercapture',end);
    if(target.hasPointerCapture?.(id))target.releasePointerCapture(id);
    onFinish(pointer);
  };
  cancelImportPointer=abort;
  event.preventDefault();
  try{target.setPointerCapture?.(id);}catch{/* The window listeners still cover an uncaptured pointer. */}
  window.addEventListener('pointermove',move);
  window.addEventListener('pointerup',end);
  window.addEventListener('pointercancel',end);
  window.addEventListener('blur',abort);
  target.addEventListener('lostpointercapture',end);
  return true;
}
const importDragGrid=C(null);
function croppedBoardDragDelta(grid,kind,dx,dy,bitmap) {
  if(!grid.cropped||!bitmap)return [dx,dy];
  const clamp=(value,low,high)=>Math.max(low,Math.min(high,value));
  function axis(delta,origin,pitch,count,extent,leading) {
    const length=pitch*count,space=extent-origin-length;
    if(kind==='move')return clamp(delta,-origin,space);
    const shrink=length-10*count;
    return leading?clamp(delta,-origin,shrink):clamp(delta,-shrink,space);
  }
  return [axis(dx,grid.ox,grid.pw,grid.cols??7,bitmap.w,kind%2===0),
    axis(dy,grid.oy,grid.ph,grid.rows??6,bitmap.h,kind<2)];
}
function startImportGridDrag(event,kind,scale,grid,bitmap){
  if(!grid||scale<=0)return;
  const {clientX,clientY}=event,cols=grid.cols??7,rows=grid.rows??6;
  let frame=null,latest=grid;
  const move=pointer=>{
    const [dx,dy]=croppedBoardDragDelta(grid,kind,(pointer.clientX-clientX)/scale,(pointer.clientY-clientY)/scale,bitmap);
    if(kind==='move')latest={...grid,ox:grid.ox+dx,oy:grid.oy+dy};
    else{
      const ox=grid.ox+(kind%2===0?dx:0),oy=grid.oy+(kind<2?dy:0);
      const pw=(grid.ox+cols*grid.pw+(kind%2===1?dx:0)-ox)/cols;
      const ph=(grid.oy+rows*grid.ph+(kind>=2?dy:0)-oy)/rows;
      if(pw<10||ph<10)return;
      latest={...grid,ox,oy,pw,ph};
    }
    if(frame===null)frame=requestAnimationFrame(()=>{
      frame=null;importDragGrid.value=latest;
    });
  };
  trackImportPointer(event,move,pointer=>{
    if(pointer&&(pointer.clientX!==clientX||pointer.clientY!==clientY||latest!==grid))move(pointer);
    if(frame!==null)cancelAnimationFrame(frame);
    importDragGrid.value=null;
    if(!pointer||latest===grid||re.value!==grid)return;
    if(['ox','oy','pw','ph'].every(key=>latest[key]===grid[key]))return;
    re.value=latest;B0.value=true;Dt();
  });
}
function importScrollTrack(event){
  const track=event.currentTarget,scroller=track.parentElement.querySelector('.import-scroll');
  const bounds=track.getBoundingClientRect(),thumb=track.firstElementChild.getBoundingClientRect();
  const offset=event.target===track.firstElementChild?event.clientY-thumb.top:thumb.height/2;
  const move=pointer=>{
    const ratio=Math.max(0,Math.min(1,(pointer.clientY-bounds.top-offset)/Math.max(1,bounds.height-thumb.height)));
    scroller.scrollTo({top:ratio*(scroller.scrollHeight-scroller.clientHeight),behavior:'auto'});
  };
  if(trackImportPointer(event,move,pointer=>{if(pointer)move(pointer);}))move(event);
}
function importPreviewTools(){return r('div',{class:'import-preview-tools',children:[
  r('button',{type:'button',class:'ghost',onClick:()=>importPreviewExpanded.value=!importPreviewExpanded.value,'aria-expanded':importPreviewExpanded.value,children:importPreviewExpanded.value?'缩小预览':'放大校正'}),
  r('span',{class:'muted small',children:'从图片两侧上下滑动'})
]});}

function rl(){if(!V||!re.value)return null;const t=V.bitmap,e=Math.min(1,$a()/t.w),s=Math.round(t.w*e),a=Math.round(t.h*e),n=importDragGrid.value??re.value,cols=n.cols??7,rows=n.rows??6,l=n.ox*e,i=n.oy*e,o=(n.ox+cols*n.pw)*e,c=(n.oy+rows*n.ph)*e,u=v1.value,f=new Set,v=new Set,d=new Map;if(u){for(const cell of u.unexplainedCells??[]){f.add(cell);d.set(cell,"suspect");}for(const [pieceIndex,I] of u.pieces.entries())if(I.status==="suspect")f.add(I.row*7+I.col),d.set(I.row*7+I.col,"suspect");else if(I.status==="ambiguous"&&I.cells&&!awScreenshotEquip(u,pieceIndex)){for(const y of I.cells)v.add($e(y)*7+Ee(y));d.set(I.row*7+I.col,"pending")}}const m=kind=>event=>startImportGridDrag(event,kind,e,re.value,V.bitmap),A=[];for(let I=0;I<=cols;I++){const y=(n.ox+I*n.pw)*e;A.push(r("line",{x1:y,y1:i,x2:y,y2:c},`v${I}`))}for(let I=0;I<=rows;I++){const y=(n.oy+I*n.ph)*e;A.push(r("line",{x1:l,y1:y,x2:o,y2:y},`h${I}`))}const h=[];for(let I=0;I<6;I++)for(let y=0;y<7;y++){const S=I*7+y,O=f.has(S)?"suspect":v.has(S)?"pending":null;if(!O)continue;const E=(n.ox+y*n.pw)*e,N=(n.oy+I*n.ph)*e,D=n.pw*e,_=n.ph*e,p=d.get(S);h.push(r("g",{class:`mark ${O}`,children:[r("rect",{class:"tint",x:E,y:N,width:D,height:_}),r("rect",{class:"casing",x:E+2.5,y:N+2.5,width:D-5,height:_-5}),r("rect",{class:"core",x:E+2.5,y:N+2.5,width:D-5,height:_-5}),p&&r(R,{children:[r("circle",{class:"badge",cx:E+12,cy:N+12,r:8.5}),r("text",{x:E+12,y:N+12.5,children:p==="suspect"?"!":"?"})]})]},`t${S}`))}const b=[[0,l,i],[1,o,i],[2,l,c],[3,o,c]];return r("svg",{class:"import-overlay",width:s,height:a,viewBox:`0 0 ${s} ${a}`,children:[h,r("g",{class:"gridlines",children:A}),r("rect",{class:"drag-area",x:l,y:i,width:o-l,height:c-i,onPointerDown:m("move")}),b.map(([I,y,S])=>r("g",{children:[r("circle",{class:"handle",cx:y,cy:S,r:8}),r("circle",{class:"handle-hit",cx:y,cy:S,r:22,onPointerDown:m(I)})]},String(I)))]})}function ll(){if(!V)return null;const t=V.bitmap,e=Math.min(1,$a()/t.w),s=Math.round(t.w*e),a=Math.round(t.h*e);return r("div",{class:"import-stage",style:{width:`${s}px`,height:`${a}px`},children:[r("canvas",{width:s,height:a,ref:n=>{n&&V&&n.getContext("2d").drawImage(V.canvas,0,0,s,a)}}),r(rl,{})]})}function il({row:t,col:e}){const s=re.value;return!V||!s?null:r("canvas",{class:"import-crop",width:72,height:72,ref:a=>{if(!a||!V||!re.value)return;const n=re.value;a.getContext("2d").drawImage(V.canvas,n.ox+e*n.pw,n.oy+t*n.ph,n.pw,n.ph,0,0,72,72)}})}
function decodeRecognitionSignatureRows(metadata, encoded, width, scale) {
  const count = metadata.length * width;
  const bytes = new Uint8Array(count * (scale === 1 ? 1 : 2));
  let written = 0;
  if (typeof atob === 'function') {
    const binary = atob(encoded);
    for (; written < binary.length; written++) bytes[written] = binary.charCodeAt(written);
  } else {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let word = 0, bits = 0;
    for (let i = 0; i < encoded.length; i++) {
      if (encoded[i] === '=') break;
      const digit = alphabet.indexOf(encoded[i]);
      if (digit < 0) throw Error('Invalid recognition signature data');
      word = (word << 6) | digit;
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        bytes[written++] = (word >> bits) & 255;
        word &= (1 << bits) - 1;
      }
    }
  }
  if (written !== bytes.length) throw Error('Incomplete recognition signature data');
  let highBytes;
  if (scale !== 1) {
    highBytes = new Uint8Array(count);
    const planeSize = count / 8;
    for (let bit = 0; bit < 8; bit++) {
      for (let group = 0; group < planeSize; group++) {
        const mask = bytes[count + bit * planeSize + group];
        if (!mask) continue;
        for (let i = 0; i < 8; i++) highBytes[group * 8 + i] |= ((mask >> i) & 1) << bit;
      }
    }
  }
  const previousById = new Map();
  let offset = 0;
  return metadata.map(row => {
    const id = Array.isArray(row) ? row[0] : row;
    const previous = previousById.get(id);
    const values = highBytes && (previous || new Uint16Array(width));
    const sig = new Array(width);
    for (let column = 0; column < width; column++, offset++) {
      if (values) {
        const code = bytes[offset] | (highBytes[offset] << 8);
        const predictor = previous ? previous[column] : (column >= 3 ? values[column - 3] : 0);
        values[column] = predictor + ((code >>> 1) ^ -(code & 1));
        sig[column] = values[column] / scale;
      } else sig[column] = bytes[offset];
    }
    if (values && !previous) previousById.set(id, values);
    return Array.isArray(row) ? {equipId:row[0], name:row[1], sig} : {equipId:row, sig};
  });
}
let storedZeroSamples;function pageZeroSamples(){return storedZeroSamples??=({"version":1,"columns":8,"rows":8,"source":{"renderer":"mixed: original Unity offline client plus manually verified historical game screenshots","region":"awakening corner clipped at own cell right edge","trainingImages":[{"equipIds":[150203,250203],"imageSha256":"31d39b3deb6b7a84cb245cd2cb76cb2b4a46e208d3449752122dce38afcccc94"},{"equipIds":[150204,250204],"imageSha256":"3d829d99dbf376b4d2085cd79630dd51c95b769708e0dc7d05172235ff919114"},{"equipIds":[150304,250306],"imageSha256":"add32a5e77190577a14f9ddfa89762a097d09e76c96af1582d84e5255de8fb9b"},{"equipIds":[150305,250303],"imageSha256":"2e74565f3b874446bce2d6ff9a213c7d81844b6dab5f6b34cb7d57b3106185df"},{"equipIds":[150306,250304],"imageSha256":"caa9eb74fdb63eb5fb27e5610ddd3d931a589325b25931e06ddfae256ea7770d"},{"equipIds":[150403,250403],"imageSha256":"1b0ac19ed851723cba72a975cdb53eea5f73fda03f3b019154a621dc6418722d"},{"equipIds":[150404,250404],"imageSha256":"8200b904a2a58ecba133dc5da197c6426131d755ac73af4747859efe111974b4"},{"equipIds":[150603,250603],"imageSha256":"187435f5076c1a2e80cf3b321e39b9ae4f521bda46bef16497c8736b4d00c4ac"},{"equipIds":[150604,250604],"imageSha256":"199af8cf3d34b0556fbda9576f60f46569a9eca4c45319c94f1d770d62ffd787"},{"equipIds":[150803,250803],"imageSha256":"cc7dceb94e98f533f84469ebc0672313924ce9a4b552aebb5a1c0f9c2679a264"},{"equipIds":[250703,250704],"imageSha256":"4197d45379ac206dde62a870f2a0c1f0e343849b82a5a8ced87617e9968b1d4d","resourceVersion":"2610152238","scenario":"train-a"},{"equipIds":[250703,250704],"imageSha256":"119a0fe8919355c01f75b252324a6f3c5ab626a95b9e8ecbeffff3830ebe8c03","resourceVersion":"2610152238","scenario":"train-b"},{"equipIds":[150703],"imageSha256":"d82a7d90ba1e4396f4366956087e7a37de59f67f59f8e26f6104f805787b7676","resourceVersion":"2610152238","scenario":"train-bloodfork"}],"supplement":{"date":"2026-10-14","method":"Previously saved original screenshots manually verified at the zero corner; existing thresholds unchanged; per-source native fitted grid projected into fixed size variants","sources":[{"referenceId":"ref-150308-wuren","equipId":150308,"sha256":"d10bbc3cab08e251e2ce681e60800f7f0a02dbbbaadcfa3d42d51963ea2d1b89","numberCell":{"row":4,"col":2}},{"referenceId":"ref-150608-jiumeng","equipId":150608,"sha256":"014fb55a340f40293ea9b3022f3fdb011573193124664bf28191e58f997a1927","numberCell":{"row":2,"col":4}},{"referenceId":"ref-150305-dudu4","equipId":150305,"sha256":"36d8c626fa0f59ac58c30109df8b2035ace3892f86e3aa13aca5a32be8cfc301","numberCell":{"row":1,"col":4}},{"referenceId":"ref-150404-native-train","equipId":150404,"sha256":"8200b904a2a58ecba133dc5da197c6426131d755ac73af4747859efe111974b4","numberCell":{"row":4,"col":6}},{"referenceId":"ref-150408-dudu7","equipId":150408,"sha256":"32735f36eebb5670bcd02efafb29f0173d29af4b12929f9c539a6ddf63da0fa6","numberCell":{"row":4,"col":2}},{"referenceId":"ref-150704-beichen","equipId":150704,"sha256":"ae301e8bc3bb162be1e33ec47373086df9d65a56e33c38703d83cd68169ae346","numberCell":{"row":3,"col":0}},{"referenceId":"ref-150305-dudu4-q80-phase","equipId":150305,"sha256":"36d8c626fa0f59ac58c30109df8b2035ace3892f86e3aa13aca5a32be8cfc301","numberCell":{"row":1,"col":4},"variant":{"width":0,"jpegQuality":80},"trainingUse":"independent-source-reference-augmentation"},{"referenceId":"ref-150308-img-060-training","equipId":150308,"sha256":"cee730bb10c9f1d1bf169f756f44015b6b662993e6c10a7d8ee14f1ec221892f","numberCell":{"row":4,"col":3},"variant":{"width":0},"trainingUse":"previous-target-converted-to-training"},{"referenceId":"ref-150608-img-067-training","equipId":150608,"sha256":"0fd7b63658b82024e3f9eedc33a6cc266e979c4ea0811b5e5eb83c08159bd2fb","numberCell":{"row":4,"col":4},"variant":{"width":0},"trainingUse":"previous-target-converted-to-training"}],"colorManagement":"One additional representation respects the original embedded Display P3 profile; no recognizer or threshold change"},"verifiedCorners20261201":{"method":"Unawakened complete corner, manually verified against the original game artwork. One native 8x8 RGB sample per previously unrepresented equipment, before compression or size augmentation.","references":[{"equipId":150407,"imageSha256":"25150fa8e3fc0c2f1b0ca042806a2e2d94bf53b583bb2046a08acef59155717e","numberCell":{"row":2,"col":6}},{"equipId":150207,"imageSha256":"ddf58795fd36c63ca5d0710eb9f2d4caf86245f20804cbf0af549d107ad91d10","numberCell":{"row":2,"col":4}}]}},"samples":decodeRecognitionSignatureRows([150203,250203,150203,250203,150203,250203,150203,250203,150204,250204,150204,250204,150204,250204,150204,250204,150304,150304,150304,150304,150305,250303,150305,250303,150305,250303,150305,250303,150306,250304,150306,250304,150306,250304,150306,250304,150403,250403,150403,250403,150403,250403,150403,250403,150404,250404,150404,250404,150404,250404,150404,250404,150603,250603,150603,250603,150603,250603,150603,250603,150604,250604,150604,250604,150604,250604,150604,250604,150803,250803,150803,250803,150803,250803,150803,250803,150308,150308,150308,150308,150308,150608,150608,150608,150608,150305,150305,150305,150305,150305,150404,150408,150408,150408,150408,150408,150704,150704,150704,150704,150704,150305,150308,150608,150608,250703,250704,250703,250704,250703,250704,250703,250704,250704,250703,250704,250703,250704,250703,250704,250703,150703,150703,150703,150703,150407,150207],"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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAIAAAAAAAAAAAAAAAAAAAAAgQAATwDDL+wYCAADDWgBBgAbBgAABGgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIgMgRQMgSQAAMEACAQAwOGVAcCBU5AAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAQAAAAAAAAQAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAABAAAIAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABnCAAAAACQAgDgBgOAAgOIBggAEYABwEA4AAAH4EgDEEgAAAAAIAOgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAACAAAQAAAAAAAAIAAAOAAgAEAAAQAAAAAAAAABwAAAAAAAAA8AAAAAAAAAAAAAQAEAIAcAIAIAAAARQIAgzFAQ2YAAoIAGIABAzAAAwIAygzfAAAAAAAAAQAAwAAAAAAAAAAAAAAAAAwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhgAgSTAgiQAFQgcAgwcEQDEABwAINgAAAAAACXAUAYBhQYIKSQAACQIAAQAEAQAABABAAAAAAgAAAAAAAAAAAAAAAAAAAAAABAABAAAIAAAAAAAAAAAABgAABgAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFABAA0CAEgAAAAAABAAAAAAAAAAAAAAAhwAAEgAAAAAAAAAAAAAAAAAAEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAABmgAAACAMAAAhgEAhgEANgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQADBgAABgACBgAABgAABgAAAQAAAAwABwAABgAAAAAGAQAAQUAYAAAABkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABmACAGAQAGAYAAAQAAwQAAAQIAACAAAABgAAAAAAAAAAAAEAAIAABgAAMHAABAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAgAAyAAAAAIAAAAAAAAAAAAAAAAAAwAACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIAhrEBBAAAAAAAAIAEABAEAAAAAAAACQAAAAAAAAAAAAAAAAAAQAAAGAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAABgAAAAAAAAAABgAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMUACLRAABAAAAAAAAAAYAAADBAAAAAAAAQAAAAAAAAAAAAAAQAAAAEAAAAAABg4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABxDcAADYAWBAgQEBOQAAgAAAAAAAAggAQAAAABAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEANgAAAAADAQwAgAECgAEABgADBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAQAEBAAYBAiABEI4AAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAgAAAAAQAASAAACAIAQJAEAAIABQAAAIAAAMAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAQQAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQAAAAAAQIAAwQAAgAAAwAAAwAAECQAABgAAAAAIAAAAAAABAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",192,100)});}
;
// Local-only recognition of the flame badge ABOVE the resonance disk.
// The small white glyph masks contain only the game's digit strokes, no
// screenshot, player information, or external OCR service.
const AW_GLYPHS={
  // The game uses a narrow 1 without a bottom foot, unlike a generic font.
  1:['#### ','#####','#####','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','   ##'],
  2:['     ##    ','   ######  ',' ########  ',' ###  #### ',' ##    ### ','###    ### ',' #     ### ','      ###  ','      ###  ','     ###   ','    ####   ','   ####    ','  ####     ',' ####      ',' ######### ','###########',' ######### '],
  3:['    ##    ','  ######  ',' ######## ',' ##    ## ',' ##    ## ','       ## ','      ### ','    ####  ','    ##### ','      ####','       ###','        ##','##     ###','####  ####',' ######## ','  ######  '],
  // Digits 4/5 sampled from the original Unity renderer, native white strokes.
  4:["       ####   ","      ######  ","      ######  ","     #######  ","     #######  ","    ###  ###  ","   ###   ###  ","   ###   ###  ","  ###    ###  ","  ###    ###  "," ###     ###  "," ###    ####  ","##############","##############","##############","        ####  ","         ###  ","         ###  ","         ###  "],
  5:["   ######## ","  ##########","  ##########","  ###       ","  ###       ","  ###       ","  ###       "," #########  "," ########## ","  ###  #####","        ####","         ###","         ###","         ###","        ####","##      ####","####  ##### ","########### "," #########  ","     #      "]
};
function awColorFamily(rgb){
  const [r,g,b]=rgb,max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
  if(max<100||delta<50||delta/max<.27)return 0;
  const hue=((max===r?(g-b)/delta:max===g?(b-r)/delta+2:(r-g)/delta+4)*60+360)%360;
  return hue>=245&&hue<=310?3:hue>=170&&hue<=235?2:hue>=70&&hue<=165?1:hue>=25&&hue<70?4:hue>=320?5:0;
}
function awComponents(width,height,predicate,gap=1){
  const seen=new Uint8Array(width*height),out=[];
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const first=y*width+x;if(seen[first])continue;seen[first]=1;if(!predicate(x,y))continue;
    const todo=[first],points=[];let x0=x,x1=x,y0=y,y1=y;
    while(todo.length){const p=todo.pop(),px=p%width,py=Math.floor(p/width);points.push([px,py]);x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py);
      for(let dy=-gap;dy<=gap;dy++)for(let dx=-gap;dx<=gap;dx++){const nx=px+dx,ny=py+dy,i=ny*width+nx;if(nx<0||ny<0||nx>=width||ny>=height||seen[i])continue;seen[i]=1;if(predicate(nx,ny))todo.push(i);}
    }
    out.push({x:x0,y:y0,width:x1-x0+1,height:y1-y0+1,points});
  }
  return out;
}
function awGlyphScore(component,rows){
  // Compare tiny digits at their native resolution. Enlarging a 7x10 glyph
  // with nearest-neighbor sampling loses thin strokes against the large mask.
  const small=component.height<14,width=small?component.width:12,height=small?component.height:18;
  const tw=Math.max(...rows.map(row=>row.length)),th=rows.length;
  const points=new Set(component.points.map(([x,y])=>(y-component.y)*component.width+x-component.x));
  let both=0,a=0,b=0;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const on=points.has(Math.min(component.height-1,Math.floor((y+.5)*component.height/height))*component.width+Math.min(component.width-1,Math.floor((x+.5)*component.width/width)));
    let target;
    if(small){
      const x0=x*tw/width,x1=(x+1)*tw/width,y0=y*th/height,y1=(y+1)*th/height;
      let ink=0;
      for(let sy=Math.floor(y0);sy<Math.ceil(y1);sy++)for(let sx=Math.floor(x0);sx<Math.ceil(x1);sx++){
        if(rows[sy]?.[sx]==='#')ink+=(Math.min(x1,sx+1)-Math.max(x0,sx))*(Math.min(y1,sy+1)-Math.max(y0,sy));
      }
      target=ink/((x1-x0)*(y1-y0))>=.5;
    }else target=rows[Math.min(th-1,Math.floor((y+.5)*th/height))][Math.min(tw-1,Math.floor((x+.5)*tw/width))]==='#';
    if(on)a++;if(target)b++;if(on&&target)both++;
  }
  return a+b?2*both/(a+b):0;
}
const AW_SOFT_GLYPH_CACHE=new Map();
function awSoftGlyphScores(glyph,rgb){
  // A tiny antialiased stroke is not binary: clipping its gray edge can turn
  // a 3 into a broken 1/2. Compare native grayscale against area-resampled
  // masks, with only a quarter-pixel phase allowance. No new digit templates.
  const width=glyph.width,height=glyph.height,key=width+'x'+height;
  let templates=AW_SOFT_GLYPH_CACHE.get(key);
  if(!templates){
    templates=Object.entries(AW_GLYPHS).map(([level,rows])=>{
      const tw=Math.max(...rows.map(row=>row.length)),th=rows.length,phases=[];
      for(const dy of [-.25,0,.25])for(const dx of [-.25,0,.25]){
        const values=new Float64Array(width*height);let sum=0;
        for(let y=0;y<height;y++)for(let x=0;x<width;x++){
          const x0=(x+dx)*tw/width,x1=(x+1+dx)*tw/width,y0=(y+dy)*th/height,y1=(y+1+dy)*th/height;let ink=0;
          for(let sy=Math.floor(y0);sy<Math.ceil(y1);sy++)for(let sx=Math.floor(x0);sx<Math.ceil(x1);sx++){
            if(rows[sy]?.[sx]==='#')ink+=(Math.min(x1,sx+1)-Math.max(x0,sx))*(Math.min(y1,sy+1)-Math.max(y0,sy));
          }
          const value=ink/((x1-x0)*(y1-y0));values[y*width+x]=value;sum+=value;
        }
        const mean=sum/values.length;let norm=0;
        for(let i=0;i<values.length;i++){values[i]-=mean;norm+=values[i]*values[i];}
        norm=Math.sqrt(norm)||1;for(let i=0;i<values.length;i++)values[i]/=norm;
        phases.push(values);
      }
      return {level:Number(level),phases};
    });
    // Lazy, bounded cache: ordinary successful readings never build it.
    if(AW_SOFT_GLYPH_CACHE.size>=64)AW_SOFT_GLYPH_CACHE.delete(AW_SOFT_GLYPH_CACHE.keys().next().value);
    AW_SOFT_GLYPH_CACHE.set(key,templates);
  }
  const values=new Float64Array(width*height);let sum=0;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){const value=Math.min(...rgb(glyph.x+x,glyph.y+y));values[y*width+x]=value;sum+=value;}
  const mean=sum/values.length;let norm=0;
  for(let i=0;i<values.length;i++){values[i]-=mean;norm+=values[i]*values[i];}
  norm=Math.sqrt(norm);if(!norm)return [];
  return templates.map(({level,phases})=>({level,score:Math.max(...phases.map(template=>{let dot=0;for(let i=0;i<values.length;i++)dot+=values[i]*template[i];return dot/norm;}))})).sort((a,b)=>b.score-a.score);
}
function awZeroSignature(bitmap,box,columns=8,rows=8){
  const signature=[];
  for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
    const x0=Math.floor(col*box.width/columns),x1=Math.floor((col+1)*box.width/columns);
    const y0=Math.floor(row*box.height/rows),y1=Math.floor((row+1)*box.height/rows);
    const sum=[0,0,0];let count=0;
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
      const px=box.x+x,py=box.y+y,ix=Math.floor(px),iy=Math.floor(py),fx=px-ix,fy=py-iy;
      const pixel=[...bitmap.px(ix,iy)];
      if(fx||fy){
        const right=bitmap.px(ix+(fx?1:0),iy),below=bitmap.px(ix,iy+(fy?1:0)),diagonal=bitmap.px(ix+(fx?1:0),iy+(fy?1:0));
        for(let channel=0;channel<3;channel++)pixel[channel]=pixel[channel]*(1-fx)*(1-fy)+right[channel]*fx*(1-fy)+below[channel]*(1-fx)*fy+diagonal[channel]*fx*fy;
      }
      for(let channel=0;channel<3;channel++)sum[channel]+=pixel[channel];count++;
    }
    signature.push(...sum.map(value=>count?value/count:0));
  }
  return signature;
}
function awZeroSampleBox(box,grid,cell){
  // The recognition search box crosses the cell edge. Background references
  // must exclude the next cell (or the backpack frame at the rightmost edge).
  return {...box,width:Math.min(box.width,Math.floor(grid.ox+(cell.col+1)*grid.pw+1e-9)-box.x)};
}
function awReferenceEquipment(piece){
  return piece.equip||(typeof Er==='function'&&piece.signature&&piece.candidates?.length===2?Er(piece.signature,piece.candidates)?.equip:null);
}
function awMatchesZeroSample(bitmap,box,piece,small=false,peerSamples){
  const AW_ZERO_SAMPLES=pageZeroSamples();if(AW_ZERO_SAMPLES.version!==1)return false;
  const equip=awReferenceEquipment(piece);
  if(!equip)return false;
  const samples=AW_ZERO_SAMPLES.samples.filter(sample=>sample.equipId===equip.id);
  if(peerSamples)samples.push(...peerSamples);
  if(!samples.length)return false;
  const offsets=[[0,0]];
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(dx||dy)offsets.push([dx,dy]);
  // A resized icon may sit between pixels. Try half-pixel alignment only for
  // the zero-reference comparison, after all original integer alignments.
  for(let dy=-2;dy<=2;dy+=.5)for(let dx=-2;dx<=2;dx+=.5)if(dx%1||dy%1)offsets.push([dx,dy]);
  for(const [dx,dy]of offsets){
    const shifted={...box,x:box.x+dx,y:box.y+dy};
    if(shifted.x<0||shifted.y<0||shifted.x+shifted.width>bitmap.w||shifted.y+shifted.height>bitmap.h)continue;
    const signature=awZeroSignature(bitmap,shifted,AW_ZERO_SAMPLES.columns,AW_ZERO_SAMPLES.rows);
    if(samples.some(sample=>{
      if(sample.sig.length!==signature.length)return false;
      let total=0,maxBlock=0,luma=0;const bias=[0,0,0];
      for(let i=0;i<signature.length;i+=3){
        const dr=signature[i]-sample.sig[i],dg=signature[i+1]-sample.sig[i+1],db=signature[i+2]-sample.sig[i+2];
        const error=(Math.abs(dr)+Math.abs(dg)+Math.abs(db))/3;
        total+=error;maxBlock=Math.max(maxBlock,error);
        bias[0]+=dr;bias[1]+=dg;bias[2]+=db;
        if(small)luma+=Math.abs(.299*dr+.587*dg+.114*db);
      }
      // Both the whole corner and every local block must agree. Alignment is
      // limited to two pixels; it never changes the nonzero badge search box.
      const blocks=signature.length/3;
      if(maxBlock>18)return false;
      if(sample.samePhoto)return total/blocks<=3.5;
      if(total/blocks<=3)return true;
      // JPEG chroma subsampling can move color across tiny artwork edges
      // without changing their luminance. Accept only a modest RGB residual
      // with matching brightness, no overall color shift, and the same local
      // block limit; a missing digit alone is never evidence for level zero.
      if(small)return total/blocks<=5&&luma/blocks<=3&&bias.every(value=>Math.abs(value/blocks)<=2);
      // A saved screenshot can have a slight color cast across the whole
      // illustration. Require the detailed pattern of the known zero corner
      // after one constant RGB correction. A flame changes local blocks.
      if(maxBlock>16||total/blocks>8)return false;
      const cast=bias.map(value=>value/blocks);
      if(cast.some(value=>Math.abs(value)>12))return false;
      let residual=0,minLight=255,maxLight=0;
      for(let i=0;i<signature.length;i+=3){
        const sr=sample.sig[i],sg=sample.sig[i+1],sb=sample.sig[i+2];
        const light=.299*sr+.587*sg+.114*sb;
        minLight=Math.min(minLight,light);maxLight=Math.max(maxLight,light);
        const error=(Math.abs(signature[i]-sr-cast[0])+Math.abs(signature[i+1]-sg-cast[1])+Math.abs(signature[i+2]-sb-cast[2]))/3;
        if(error>12)return false;
        residual+=error;
      }
      return maxLight-minLight>=25&&residual/blocks<=4;
    }))return true;
  }
  return false;
}
// Before a would-be zero result, a readable 4/5 digit can contradict absence
// of a flame in the usual body region. A small vertical grid shift can leave
// only its upper tip; a genuinely grayscale crop can remove its hue entirely.
// Require independent digit geometry and strokes; never assign a level here.
function awHasUnresolvedBadge(bitmap,grid,cell,box){
  const {pw,ph}=grid,left=grid.ox+cell.col*pw,top=grid.oy+cell.row*ph;
  const counts=[0,0,0,0,0,0],minimum=Math.max(3,pw*ph*.001);let achromatic=true;
  const x0=Math.max(box.x,Math.ceil(left+.68*pw)),x1=Math.min(box.x+box.width,Math.ceil(left+pw));
  const y0=Math.max(box.y,Math.ceil(top+.20*ph)),y1=Math.min(box.y+box.height,Math.ceil(top+.30*ph));
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const pixel=bitmap.px(x,y),max=Math.max(...pixel),min=Math.min(...pixel),family=awColorFamily(pixel);
    if(max!==min)achromatic=false;
    if(family>=4&&max>=215&&(max-min)/max>=.55)counts[family]++;
  }
  if(counts[4]<minimum&&counts[5]<minimum&&!achromatic)return false;
  // Reuse the original small-digit antialias pass, including its bright core.
  for(const smallPass of [false,...(pw<=80&&ph<=80?[true]:[])]){
  const glyphs=awComponents(box.width,box.height,(x,y)=>{
    const ax=box.x+x,ay=box.y+y;
    if(ax<x0||ax>=x1||ay<top+.25*ph||ay>top+.70*ph)return false;
    const pixel=bitmap.px(ax,ay);return Math.min(...pixel)>(smallPass?190:205)&&Math.max(...pixel)-Math.min(...pixel)<45;
  });
  for(const glyph of glyphs){
    const cx=(box.x+glyph.x+glyph.width/2-left)/pw,cy=(box.y+glyph.y+glyph.height/2-top)/ph;
    if(glyph.height<Math.max(5,ph*.09)||glyph.height>ph*.30||glyph.width<pw*.025||glyph.width>pw*.25||glyph.points.length<5||glyph.width/glyph.height<.4||cx<.75||cx>1||cy<.30||cy>.65)continue;
    if(smallPass&&glyph.points.filter(([x,y])=>Math.min(...bitmap.px(box.x+x,box.y+y))>205).length<5)continue;
    const scores=Object.entries(AW_GLYPHS).map(([level,rows])=>({level:Number(level),score:awGlyphScore(glyph,rows)})).sort((a,b)=>b.score-a.score);
    const best=scores[0];
    if(best.level>=4&&(counts[best.level]>=minimum||achromatic)&&best.score>=.72&&best.score-scores[1].score>=.065)return true;
  }
  }
  return false;
}
// The flame can merge into similarly colored equipment art. Read a complete
// white digit at its usual position, then check the colored body on both sides
// and the tip above it independently. An isolated digit or colored artwork
// cannot decide a level.
function awReadEmbeddedBadge(rgb,families,box,left,top,pw,ph){
  if(Math.min(pw,ph)<64)return null;
  const {x,y,width,height}=box;
  const glyphs=awComponents(width,height,(cx,cy)=>{
    const u=(x+cx-left)/pw,v=(y+cy-top)/ph;
    if(u<.66||u>1||v<.25||v>.69)return false;
    const pixel=rgb(cx,cy);
    return Math.min(...pixel)>180&&Math.max(...pixel)-Math.min(...pixel)<45;
  });
  let match=null;
  for(const glyph of glyphs){
    const cx=glyph.x+glyph.width/2,cy=glyph.y+glyph.height/2;
    const u=(x+cx-left)/pw,v=(y+cy-top)/ph;
    if(u<.74||u>.90||v<.41||v>.55||glyph.width<pw*.03||glyph.width>pw*.19||
       glyph.height<ph*.11||glyph.height>ph*.23||glyph.points.filter(([gx,gy])=>Math.min(...rgb(gx,gy))>205).length<5)continue;
    const [best,runner]=awSoftGlyphScores(glyph,rgb);
    if(!best||best.score<.85||best.score-runner.score<.24)continue;
    const shape=awGlyphScore(glyph,AW_GLYPHS[best.level]);
    if(shape<.83||Object.entries(AW_GLYPHS).some(([level,mask])=>
      Number(level)!==best.level&&awGlyphScore(glyph,mask)>shape-.10))continue;
    const hasColor=(x0,x1,y0,y1)=>{
      let total=0,matching=0;
      for(let py=Math.ceil(cy+y0*ph);py<cy+y1*ph;py++)for(let px=Math.ceil(cx+x0*pw);px<cx+x1*pw;px++){
        if(px<0||px>=width||py<0||py>=height)return false;
        total++;
        if(families[py*width+px]===best.level&&Math.max(...rgb(px,py))>=120)matching++;
      }
      return total>0&&matching>=total*.18;
    };
    if(!hasColor(-.11,-.04,-.065,.075)||!hasColor(.04,.11,-.065,.075)||!hasColor(-.09,.09,-.20,-.08))continue;
    if(match&&match.level!==best.level)return null;
    match={level:best.level,confidence:Math.min(.99,best.score),glyph:{x:x+glyph.x,y:y+glyph.y,width:glyph.width,height:glyph.height}};
  }
  return match;
}
function awRecognizeBitmap(bitmap,grid,piece,peerSamples){
  const cell=piece.numberCell;if(!cell||!grid||!bitmap)return {awakenLevel:null,awakenConfidence:0,awakenStatus:'uncertain'};
  const pw=grid.pw,ph=grid.ph,left=grid.ox+cell.col*pw,top=grid.oy+cell.row*ph;
  // Stabilize exact pixel boundaries after decimal grid arithmetic. A real
  // negative coordinate still fails the bounds check below.
  const x=Math.floor(left+.55*pw+1e-9),y=Math.floor(top+.12*ph+1e-9),width=grid.cropped?Math.max(0,Math.min(bitmap.w-x,Math.ceil(.51*pw))):Math.ceil(.51*pw),height=Math.ceil(.62*ph);
  const box={x,y,width,height},result=(level,confidence,status,extra={})=>({awakenLevel:level,awakenConfidence:confidence,awakenStatus:status,awakenBox:box,...extra});
  if(![pw,ph,x,y,width,height].every(Number.isFinite)||pw<24||ph<24||width<=0||height<=0||x<0||y<0||x+width>bitmap.w||y+height>bitmap.h)return result(null,0,'uncertain');
  const rgb=(cx,cy)=>bitmap.px(x+cx,y+cy);
  // Keep a purple flame separate from adjacent blue/green equipment artwork.
  // Orange/red equipment backgrounds share the new flame hues. A real new
  // badge is enclosed inside the search box; an edge-connected background
  // component is not flame evidence and must not turn unawakened into unknown.
  // Every color pass reads the same immutable crop. Compute hue once per
  // pixel and remember the bright orange/red subset for the recovery passes.
  const families=new Uint8Array(width*height),brightFamilies=new Uint8Array(width*height);
  let newBadgeCorePixels=0,newBadgeZeroRiskPixels=0;
  for(let py=0;py<height;py++)for(let px=0;px<width;px++){
    const index=py*width+px,pixel=rgb(px,py),family=awColorFamily(pixel);
    families[index]=family;
    if(family<4)continue;
    const max=Math.max(...pixel),min=Math.min(...pixel),saturation=(max-min)/max;
    if(max>=200&&saturation>=.45)brightFamilies[index]=family;
    if(x+px<left+.68*pw||x+px>=left+pw||y+py<top+.30*ph||y+py>top+.65*ph)continue;
    if(max>=215&&saturation>=.55){
      newBadgeZeroRiskPixels++;
      if(x+px>=left+.75*pw)newBadgeCorePixels++;
    }
  }
  const flameColors=(gap=1,bright=false)=>(bright?[4,5]:[1,2,3,4,5]).flatMap(family=>
    awComponents(width,height,(cx,cy)=>(bright?brightFamilies:families)[cy*width+cx]===family,gap)
    .filter(c=>family<4||(c.points.length>=8&&c.width>=pw*.11&&c.height>=ph*.19&&c.x>0&&c.y>0&&c.x+c.width<width&&c.y+c.height<height)));
  const colored=flameColors();
  // Equipment artwork can enter the broad search box at its top/left edge.
  // Only the flame body can establish color evidence for an unreadable badge.
  const bodyColorPixels=colored.reduce((n,c)=>n+c.points.filter(([px,py])=>
    x+px>=left+.75*pw&&y+py>=top+.30*ph&&y+py<=top+.65*ph).length,0);
  // New flames can merge with similarly colored artwork or a blurred digit.
  // Keep their bright, saturated core as negative evidence for level zero,
  // independently of the enclosed components used to read a digit. This
  // guard never assigns 4/5 from color alone.
  const hasNewBadgeCore=newBadgeCorePixels>=Math.max(3,pw*ph*.001);
  // A slightly shifted grid can move the flame left of the reading core.
  // This wider guard only prevents a false zero; it cannot enable 4/5 recovery.
  const hasNewBadgeZeroRisk=newBadgeZeroRiskPixels>=Math.max(3,pw*ph*.001);
  const candidates=[];let hasFlameShape=false,hasDigitEvidence=false,hasConflictingDigit=false;
  // JPEG can split tiny flame outlines and dim the antialiased digit edge.
  // Keep the original pass first; only unresolved small badges get a second
  // pass bridging at most two missing pixels in the colored outline.
  const smallBadge=pw<=80&&ph<=80;
  let lastBrightColors;
  // Compression can join a 4/5 flame to darker equipment art of the same hue.
  // After both original passes fail, separate its bright saturated body. Keep
  // the same enclosed-component, glyph-score, margin and color-agreement tests.
  // The independent bright-core guard is required; neither color nor a broken
  // digit can establish a level through this recovery path.
  // A compressed bright core can end above the digit's last white strokes.
  // Keep the original extension first. Only a still-unread small badge gets
  // one longer bounded crop, with the same bright core, color/digit agreement,
  // complete-glyph, position and confidence gates; the resonance area remains
  // excluded by the existing 70%-of-cell limit.
  for(const pass of [{small:false,bright:false},...(smallBadge?[{small:true,bright:false}]:[]),
      {small:false,bright:true},...(smallBadge?[{small:true,bright:true}]:[]),
      {small:smallBadge,bright:true,extendBottom:true},
      ...(smallBadge?[{small:true,bright:true,extendBottom:true,lowerExtension:.16}]:[])]){
  const smallPass=pass.small;
  if((smallPass||pass.bright)&&hasConflictingDigit)break;
  if(pass.bright&&!hasNewBadgeCore)break;
  // A bright flame core may stop above the white digit baseline. Only
  // after all original passes fail, allow a bounded lower crop extension.
  // Reuse the last bright components; this does not rerun color extraction.
  const colors=pass.extendBottom?lastBrightColors:pass.bright?flameColors(smallPass?3:1,true):(smallPass?flameColors(3):colored);
  if(pass.bright&&!pass.extendBottom)lastBrightColors=colors;
  for(const color of colors){
    const cx=(x+color.x+color.width/2-left)/pw,cy=(y+color.y+color.height/2-top)/ph;
    if(color.points.length<Math.max(8,pw*ph*.005)||color.width<pw*.11||color.width>pw*.48||color.height<ph*.19||color.height>ph*.63||cx<.68||cx>1.03||cy<.28||cy>.65)continue;
    hasFlameShape=true;
    const familyCounts=[0,0,0,0,0,0];for(const [px,py]of color.points)familyCounts[families[py*width+px]]++;
    const family=familyCounts.indexOf(Math.max(...familyCounts));
    const glyphBottom=pass.extendBottom?Math.min(color.y+color.height+Math.ceil(ph*(pass.lowerExtension||.10)),top+.70*ph-y):color.y+color.height;
    const glyphs=awComponents(width,height,(px,py)=>{
      // One side of a tiny flame may be disconnected across the digit's dark
      // outline. Include its adjacent two pixels, keeping the center check.
      const pad=smallPass?2:0;
      if(px<color.x-pad||px>=color.x+color.width+pad||py<color.y+color.height*.33||py>=glyphBottom)return false;
      const pixel=rgb(px,py);return Math.min(...pixel)>(smallPass?190:205)&&Math.max(...pixel)-Math.min(...pixel)<45;
    });
    for(const glyph of glyphs){
      const centerX=glyph.x+glyph.width/2,centerY=glyph.y+glyph.height/2;
      if(glyph.height<Math.max(5,ph*.09)||glyph.height>ph*.30||glyph.width<pw*.025||glyph.width>pw*.25||glyph.points.length<5||Math.abs(centerX-(color.x+color.width/2))>pw*.11||centerY<color.y+color.height*.45)continue;
      // Antialiasing may extend real strokes, but cannot replace their bright
      // core. Erased or dimmed digits must still require manual confirmation.
      if(smallPass&&glyph.points.filter(([px,py])=>Math.min(...rgb(px,py))>205).length<5)continue;
      const scores=Object.entries(AW_GLYPHS).map(([level,rows])=>({level:Number(level),score:awGlyphScore(glyph,rows)})).sort((a,b)=>b.score-a.score);
      const best=scores[0];
      // A lower color crop can cut the top off a connected white digit and
      // make the remaining strokes resemble 4/5. Do not accept that fragment
      // while a bright stroke is still connected just outside the crop.
      const glyphTop=Math.ceil(color.y+color.height*.33);
      if(best.level>=4&&glyph.y===glyphTop&&glyphTop>0&&glyph.points.some(([px,py])=>py===glyphTop&&[-1,0,1].some(dx=>{
        const nx=px+dx;if(nx<0||nx>=width)return false;
        const pixel=rgb(nx,py-1);return Math.min(...pixel)>(smallPass?190:205)&&Math.max(...pixel)-Math.min(...pixel)<45;
      })))continue;
      // New templates below the existing absolute acceptance threshold cannot
      // invalidate a previously separated 1–3 glyph merely as weak runners-up.
      const runner=best.level<=3?scores.slice(1).find(s=>s.level<=3||s.score>=.72):scores[1];
      const margin=best.score-(runner?.score??0);
      // Normalizing a three-pixel-wide 1 can resemble a 3. The wider digits
      // must retain their width; flame color cannot resolve a collapsed glyph.
      if(glyph.height<14&&best.level>1&&glyph.width/glyph.height<.4)continue;
      if(best.score>=.72&&margin>=.065){hasDigitEvidence=true;if(best.level!==family)hasConflictingDigit=true;}
      // A colored flame and a readable digit must agree. Color alone never
      // assigns a nonzero level, nor can the white resonance disk enter here.
      if(best.level!==family||best.score<.72||margin<.065)continue;
      candidates.push({level:best.level,confidence:Math.min(.99,.65+.30*best.score+.3*margin),glyph:{x:x+glyph.x,y:y+glyph.y,width:glyph.width,height:glyph.height},score:best.score,margin});
    }
  }
  candidates.sort((a,b)=>b.confidence-a.confidence);
  if(candidates.length){const best=candidates[0];if(candidates.some(c=>c.level!==best.level&&best.confidence-c.confidence<.08))return result(null,best.confidence,'uncertain');return result(best.level,best.confidence,'recognized',{awakenGlyphBox:best.glyph});}
  }
  // This fallback is confined to unresolved, small purple badges. A gray
  // outline may complete the component, but at least five original bright
  // stroke pixels and an independently separated grayscale digit are needed.
  // Previously recognized 1–5 readings keep their original path and result;
  // zero still needs the existing independent absence/background evidence.
  if(smallBadge&&hasFlameShape)for(const color of colored){
    const cx=(x+color.x+color.width/2-left)/pw,cy=(y+color.y+color.height/2-top)/ph;
    if(color.points.length<Math.max(8,pw*ph*.005)||color.width<pw*.11||color.width>pw*.48||color.height<ph*.19||color.height>ph*.63||cx<.68||cx>1.03||cy<.28||cy>.65||awColorFamily(rgb(...color.points[0]))!==3)continue;
    const glyphs=awComponents(width,height,(px,py)=>{
      if(px<color.x-2||px>=color.x+color.width+2||py<color.y+color.height*.33||py>=color.y+color.height)return false;
      const pixel=rgb(px,py);return Math.min(...pixel)>180&&Math.max(...pixel)-Math.min(...pixel)<45;
    });
    for(const glyph of glyphs){
      const centerX=glyph.x+glyph.width/2,centerY=glyph.y+glyph.height/2;
      if(glyph.height<Math.max(5,ph*.09)||glyph.height>Math.min(13,ph*.30)||glyph.width<pw*.025||glyph.width>pw*.25||glyph.width/glyph.height<.4||glyph.points.filter(([px,py])=>Math.min(...rgb(px,py))>205).length<5||Math.abs(centerX-(color.x+color.width/2))>pw*.11||centerY<color.y+color.height*.45)continue;
      const scores=awSoftGlyphScores(glyph,rgb),best=scores[0],margin=best?.score-(scores[1]?.score??0);
      if(best?.level!==3||best.score<.72||margin<.15)continue;
      return result(3,Math.min(.99,.65+.30*best.score+.3*margin),'recognized',{awakenGlyphBox:{x:x+glyph.x,y:y+glyph.y,width:glyph.width,height:glyph.height}});
    }
  }
  // The same antialiased reading can recover a split 2/5, a clipped 4, or
  // a larger 3. Keep the old purple recovery first. Only unresolved shaped
  // flames reach these bounded passes; color and all five digit masks must
  // independently agree, with a stronger margin than the purple-only path.
  if(hasFlameShape&&!hasConflictingDigit&&pw<=180&&ph<=180){
    for(const pass of [{gap:1,extend:false},...(smallBadge?[{gap:2,extend:false}]:[]),{gap:1,extend:true}]){
      for(const color of colored){
        const family=awColorFamily(rgb(...color.points[0]));
        const cx=(x+color.x+color.width/2-left)/pw,cy=(y+color.y+color.height/2-top)/ph;
        if(family<2||color.points.length<Math.max(8,pw*ph*.005)||color.width<pw*.11||color.width>pw*.48||color.height<ph*.19||color.height>ph*.63||cx<.68||cx>1.03||cy<.28||cy>.65)continue;
        // Extension is for a flame whose color ends above the digit baseline;
        // it cannot include the white resonance disk below 70% of the cell.
        if(pass.extend&&family!==4&&family!==5)continue;
        const bottom=pass.extend?Math.min(color.y+color.height+Math.ceil(ph*.10),top+.70*ph-y):color.y+color.height;
        const glyphs=awComponents(width,height,(px,py)=>{
          if(px<color.x-2||px>=color.x+color.width+2||py<color.y+color.height*.33||py>=bottom)return false;
          const pixel=rgb(px,py);return Math.min(...pixel)>180&&Math.max(...pixel)-Math.min(...pixel)<45;
        },pass.gap);
        for(const glyph of glyphs){
          const centerX=glyph.x+glyph.width/2,centerY=glyph.y+glyph.height/2;
          if(glyph.height<Math.max(5,ph*.09)||glyph.height>Math.min(28,ph*.30)||glyph.width<pw*.025||glyph.width>pw*.25||glyph.width/glyph.height<.4||glyph.points.filter(([px,py])=>Math.min(...rgb(px,py))>205).length<5||Math.abs(centerX-(color.x+color.width/2))>pw*.11||centerY<color.y+color.height*.45)continue;
          const scores=awSoftGlyphScores(glyph,rgb),best=scores[0],margin=best?.score-(scores[1]?.score??0);
          if(best?.level!==family||best.score<(family>=4?.82:.78)||margin<.20)continue;
          return result(best.level,Math.min(.99,.65+.30*best.score+.3*margin),'recognized',{awakenGlyphBox:{x:x+glyph.x,y:y+glyph.y,width:glyph.width,height:glyph.height}});
        }
      }
    }
  }
  // Missing color cannot establish level zero in a low-resolution or very
  // dark crop. In the latter case the flame may have fallen below the color
  // threshold too, so leave it for manual confirmation.
  if(!hasDigitEvidence&&pw>=45&&ph>=45){
    let luminance=0;
    for(let cy=0;cy<height;cy++)for(let cx=0;cx<width;cx++){
      const [r,g,b]=rgb(cx,cy);luminance+=.2126*r+.7152*g+.0722*b;
    }
    // Orange/red equipment art can itself trigger the 4/5 color guard. That
    // guard still blocks absence-only zero, but a complete match to an old
    // independently rendered zero corner is stronger evidence than hue.
    if(luminance/(width*height)>=80&&((!hasNewBadgeZeroRisk&&!hasFlameShape&&bodyColorPixels<Math.max(5,pw*ph*.001))||awMatchesZeroSample(bitmap,awZeroSampleBox(box,grid,cell),piece,pw<=80&&ph<=80,peerSamples))){
      if(awHasUnresolvedBadge(bitmap,grid,cell,box))return result(null,0,'uncertain');
      return result(0,.9,'none');
    }
  }
  const embedded=awReadEmbeddedBadge(rgb,families,box,left,top,pw,ph);
  if(embedded)return result(embedded.level,embedded.confidence,'recognized',{awakenGlyphBox:embedded.glyph});
  return result(null,0,'uncertain');
}
function awCompareUncertainCopies(bitmap,result){
  const pending=new Map();
  for(const piece of result.pieces){
    if(piece.awakenStatus!=='uncertain'||!piece.awakenBox)continue;
    const id=awReferenceEquipment(piece)?.id;
    if(!id)continue;
    if(!pending.has(id))pending.set(id,[]);
    pending.get(id).push(piece);
  }
  if(!pending.size)return;
  const references=new Map();
  for(const piece of result.pieces){
    if(piece.awakenStatus!=='none'||!piece.awakenBox)continue;
    const id=awReferenceEquipment(piece)?.id;
    if(!pending.has(id))continue;
    const box=awZeroSampleBox(piece.awakenBox,result.grid,piece.numberCell);
    if(!references.has(id))references.set(id,[]);
    references.get(id).push({samePhoto:true,sig:awZeroSignature(bitmap,box)});
  }
  // A same-item copy may have a different awakening. Use only the first
  // pass's confirmed zero artwork as a pixel reference, never its level alone.
  for(const [id,samples] of references)for(const piece of pending.get(id)){
    const reading=awRecognizeBitmap(bitmap,result.grid,piece,samples);
    if(reading.awakenStatus==='none')Object.assign(piece,reading);
  }
}

function awScreenshotIsRed(piece){return piece.status!=='suspect'&&(piece.equip?.quality===5||piece.candidates?.some(eq=>eq.quality===5));}
function awScreenshotLevelValid(level){return Number.isInteger(level)&&level>=0&&level<=5;}
function awAttachScreenshot(bitmap,result){
  for(const piece of result.pieces){
    if(!awScreenshotIsRed(piece))continue;
    let reading;try{reading=awRecognizeBitmap(bitmap,result.grid,piece);}catch{reading=null;}
    const valid=reading&&awScreenshotLevelValid(reading.awakenLevel)&&reading.awakenStatus!=='uncertain';
    piece.awakenLevel=valid?reading.awakenLevel:null;
    piece.awakenConfidence=Number.isFinite(reading?.awakenConfidence)?Math.max(0,Math.min(1,reading.awakenConfidence)):0;
    piece.awakenStatus=valid?(reading.awakenStatus==='none'?'none':'recognized'):'uncertain';
    piece.awakenBox=reading?.awakenBox??null;
  }
  awCompareUncertainCopies(bitmap,result);
  return result;
}
function awScreenshotEquip(result,index){
  const piece=result.pieces[index];if(piece.status==='ok')return piece.equip;
  for(const group of result.groups){if(group.impossible)continue;for(let cluster=0;cluster<group.clusters.length;cluster++){
    if(!group.clusters[cluster].pieceIndexes.includes(index))continue;
    const picked=d1.value[group.key+'#'+cluster];return picked?group.candidates.find(eq=>eq.id===picked.equipId):null;
  }}return null;
}
// Neither new fire treasure has an independently labelled zero-awakening
// screenshot. Absence of a visible flame alone is not enough to auto-import 0.
// A user can explicitly select 0 with the existing manual control.
function awZeroNeedsReview(eq,piece){return !!eq&&[250405,250406].includes(eq.id)&&piece.awakenLevel===0&&!piece.awakenManual;}
function awScreenshotSupported(eq,level){return awScreenshotLevelValid(level)&&level<=(AWDB[eq.id]?.maxLevel??0);}
function awImportMetadata(eq,piece,index,copies){
  const copyIndex=copies.get(eq.id)||0;copies.set(eq.id,copyIndex+1);
  const out={equipId:eq.id,copyIndex,cells:[...piece.cells]};
  if(eq.quality!==5)return out;
  const valid=awScreenshotSupported(eq,piece.awakenLevel)&&piece.awakenStatus!=='uncertain'&&!awZeroNeedsReview(eq,piece);
  return {...out,awakenLevel:valid?piece.awakenLevel:null,awakenPending:!valid,awakenConfidence:piece.awakenConfidence??0,importPieceIndex:index};
}
function awImportAwaken(layout){
  const levels={};for(const piece of layout.pieces){
    const data=AWDB[piece.equipId];
    if(!data){if(piece.awakenPending||piece.awakenLevel!=null&&piece.awakenLevel!==0)throw new Error('截图觉醒等级尚未确认或暂不支持');continue;}
    if(piece.awakenPending||!awScreenshotLevelValid(piece.awakenLevel)||piece.awakenLevel>(data.maxLevel??0))throw new Error('截图觉醒等级尚未确认或暂不支持');
    (levels[piece.equipId]??=[])[piece.copyIndex]=piece.awakenLevel;
  }return awValidate(levels);
}
function awSetScreenshotLevel(index,level){
  const result=v1.value;if(!result||!awScreenshotLevelValid(level)||!result.pieces[index]||!awScreenshotIsRed(result.pieces[index]))return;
  const eq=awScreenshotEquip(result,index);if(eq&&!awScreenshotSupported(eq,level))return;
  v1.value={...result,pieces:result.pieces.map((piece,i)=>i===index?{...piece,awakenLevel:level,awakenConfidence:1,awakenStatus:'recognized',awakenManual:true}:piece)};
}
function awScreenshotBox(box){
  const values=Array.isArray(box)?box:[box?.x,box?.y,box?.width??box?.w,box?.height??box?.h];
  return values.length===4&&values.every(Number.isFinite)&&values[2]>0&&values[3]>0?values:null;
}
function awScreenshotCrop({piece}){
  const box=awScreenshotBox(piece.awakenBox);if(!V||!box)return null;
  return r('canvas',{width:64,height:64,style:{width:'48px',height:'48px',imageRendering:'pixelated',border:'1px solid var(--line)',borderRadius:'3px'},'aria-label':'原图觉醒角标',ref:canvas=>{
    if(!canvas||!V)return;const context=canvas.getContext('2d');context.clearRect(0,0,64,64);context.imageSmoothingEnabled=false;context.drawImage(V.canvas,...box,0,0,64,64);
  }});
}
function awImportControls({result}){
  const items=result.pieces.map((piece,index)=>({piece,index})).filter(({piece})=>awScreenshotIsRed(piece));
  if(!items.length)return null;
  return r(R,{children:[r('h3',{children:'逐件觉醒 · 可手动校正'}),r('p',{class:'muted small',children:'同名两件分别识别。看不清的角标必须选定等级后才能导入；不自动按未觉醒计算。'}),r('div',{class:'elder-rows',children:items.map(({piece,index})=>{
    const eq=awScreenshotEquip(result,index),valid=eq?awScreenshotSupported(eq,piece.awakenLevel)&&piece.awakenStatus!=='uncertain'&&!awZeroNeedsReview(eq,piece):awScreenshotLevelValid(piece.awakenLevel)&&piece.awakenStatus!=='uncertain';
    const name=eq?.name??piece.candidates.map(candidate=>candidate.name).join(' / '),missing=eq&&!AWDB[eq.id]?.maxLevel,maxLevel=eq?Math.max(0,Math.min(5,AWDB[eq.id]?.maxLevel??0)):5,unsupported=eq&&awScreenshotLevelValid(piece.awakenLevel)&&!awScreenshotSupported(eq,piece.awakenLevel);
    return r('div',{class:'elder-row',children:[r(awScreenshotCrop,{piece}),r('span',{class:'name',children:name+' · 位置 ('+(piece.row+1)+','+(piece.col+1)+')'}),
      r('select',{'aria-label':'截图第'+(index+1)+'件觉醒等级',class:valid?'elder-select on':'elder-select',value:valid?String(piece.awakenLevel):'',onChange:event=>{if(event.target.value!=='')awSetScreenshotLevel(index,Number(event.target.value));},children:[r('option',{value:'',disabled:true,children:'待确认'}),...Array.from({length:maxLevel+1},(_,level)=>r('option',{value:String(level),children:level?'觉醒 '+level:'未觉醒'},level))]}),
      r('span',{class:valid?'muted small':'warn small',children:valid?(piece.awakenManual?'已手动确认':piece.awakenLevel===0?'未觉醒 · 已识别':'识别为觉醒 '+piece.awakenLevel+' · '+Math.round(piece.awakenConfidence*100)+'%'):(unsupported?'识别为觉醒 '+piece.awakenLevel+'，此法宝暂不支持该等级':missing?'此法宝暂无官方觉醒数据；非零等级目前不能导入':'觉醒角标不确定，请先选择等级')})]},index);
  })})]});
}

function reviewScreenshotInWorker(action,argument){
  const result=v1.value,image=V,choices=d1.value;
  if(!result||!image||me.value||!['ox','oy','pw','ph'].every(key=>re.value?.[key]===result.grid[key]))return;
  const job=startScreenshotRecognition(image.data,{review:{action,argument,result,choices}});
  importRecognitionJob=job;me.value='候选核对中…';
  const current=()=>importRecognitionJob===job&&V===image;
  job.promise.then(output=>{
    if(!current())return;
    importRecognitionJob=null;me.value=null;
    if(v1.value!==result||d1.value!==choices)return;
    v1.value=output.result;N1.value=output.reviewError||'';
  }).catch(error=>{
    if(!current())return;
    importRecognitionJob=null;me.value=null;N1.value=error.message;
  });
}
const screenshotOpenSuggestions=request=>reviewScreenshotInWorker('open',request),screenshotChooseSuggestion=index=>reviewScreenshotInWorker('choose',index),screenshotUndoSuggestion=()=>reviewScreenshotInWorker('undo');
function screenshotManualLayoutValid(result) {
  if (!result?.manualUndo) return true;
  const summary = Tt(result), occupied = new Set(), locked = new Set(result.lockedCells), reds = new Map();
  for (const piece of summary.layout.pieces) {
    const equip = S0.find(eq => eq.id === piece.equipId);
    if (!equip || !piece.cells?.length) return false;
    for (const cell of piece.cells) {
      if (!Number.isInteger(cell) || cell < 0 || cell >= 42 || locked.has(cell) || occupied.has(cell)) return false;
      occupied.add(cell);
    }
    if (equip.quality === 5) reds.set(equip.id, (reds.get(equip.id) || 0) + 1);
  }
  return reds.size <= 2 && [...reds.values()].every(count => count <= 2);
}
function screenshotSuggestionCrop({option}) {
  const rows = option.cells.map(cell => Math.floor(cell / 7)), cols = option.cells.map(cell => cell % 7);
  const top = Math.min(...rows), left = Math.min(...cols), width = Math.max(...cols) - left + 1, height = Math.max(...rows) - top + 1;
  return r('canvas', {width: 144, height: 112, style: {width: '144px', height: '112px', maxWidth: '100%', border: '1px solid var(--line)'}, 'aria-label': '候选所在原图区域', ref: canvas => {
    if (!canvas || !V || !v1.value) return;
    const grid = v1.value.grid, context = canvas.getContext('2d'), scale = Math.min(144 / (width * grid.pw), 112 / (height * grid.ph));
    context.clearRect(0, 0, 144, 112);
    context.drawImage(V.canvas, grid.ox + left * grid.pw, grid.oy + top * grid.ph, width * grid.pw, height * grid.ph, (144 - width * grid.pw * scale) / 2, (112 - height * grid.ph * scale) / 2, width * grid.pw * scale, height * grid.ph * scale);
  }});
}
function screenshotAdjudicationControls({result}) {
  const suspects = result.pieces.flatMap((piece, index) => piece.status === 'suspect' ? [{piece, index}] : []), unexplained = result.unexplainedCells ?? [];
  const automaticCount = result.pieces.filter(piece => piece.autoIdentity).length;
  const selection = result.suggestion;
  if (!suspects.length && !unexplained.length && !result.manualUndo) return null;
  return r('section', {class: 'import-adjudication', children: [
    r('h3', {children: suspects.length || unexplained.length ? '识别存疑 · 手动裁决' : '候选确认'}),
    automaticCount > 0 && r('p', {class: 'small', children: '已自动确认 ' + automaticCount + ' 件法宝，可撤销。觉醒等级仍单独核对。'}),
    (suspects.length > 0 || unexplained.length > 0) && r('p', {class: 'muted small', children: '证据充分且位置唯一时自动确认；其余候选默认展开，最多两个，不足两个不补齐。未选择的项继续保留存疑。'}),
    r('div', {class: 'row wrap', children: [
      ...suspects.map(({piece, index}) => r('button', {type: 'button', class: 'ghost', onClick: () => screenshotOpenSuggestions({pieceIndex: index}), children: '(' + (piece.row + 1) + ',' + (piece.col + 1) + ') 查看候选'}, 'piece-' + index)),
      ...unexplained.map(cell => r('button', {type: 'button', class: 'ghost', onClick: () => screenshotOpenSuggestions({cell}), children: '(' + (Math.floor(cell / 7) + 1) + ',' + (cell % 7 + 1) + ') 漏识别候选'}, 'cell-' + cell))
    ]}),
    selection && r('div', {class: 'import-card', children: [
      r('b', {children: '相近候选，仅供手动确认'}),
      selection.options.length ? r('div', {class: 'row wrap', children: selection.options.map((option, index) => r('div', {style: {flex: '1 1 160px'}, children: [
        r(screenshotSuggestionCrop, {option}),
        r('p', {class: 'small', children: Fe[option.equip.element] + ' · ' + T1(option.equip.tier) + ' · 共鸣 ' + option.equip.reson + ' · 占 ' + option.cells.length + ' 格 · 起点 (' + (option.row + 1) + ',' + (option.col + 1) + ')'}),
        r('button', {type: 'button', 'aria-label': '选择候选' + (index + 1) + '：' + option.equip.name, onClick: () => screenshotChooseSuggestion(index), children: ['候选 ' + (index + 1) + '：' + option.equip.name, r(pt, {shape: el.get(option.equip.shapeId), tier: option.equip.tier})]})
      ]}, option.equip.id))}) : r('p', {class: 'warn small', children: '没有足够可靠且不重叠的候选。请先校正网格、换用清晰原图或手动添加。'}),
      r('p', {class: 'muted small', children: '如果都不是，请保留存疑；这里的排序不代表识别成功。红宝选定后仍需独立确认觉醒等级。'}),
      r('button', {type: 'button', class: 'ghost', onClick: () => v1.value = {...v1.value, suggestion: null, autoConfirmSuppressed: true}, children: '都不是，保留存疑'})
    ]}),
    result.manualUndo && r('button', {type: 'button', class: 'ghost', onClick: screenshotUndoSuggestion, children: '撤销上次候选确认'})
  ]});
}
function ol(){const t=v1.value;if(!t)return r(unifiedTalentReviewPanel,{});const e=Tt(t),s=e.countList.reduce((o,c)=>o+c.count,0),a=[],n=[];for(const o of t.groups){if(o.impossible)continue;const[c,u]=o.candidates,f=X1(c),v=X1(u),d=f.atk===v.atk&&f.def===v.def&&f.hp===v.hp;o.clusters.forEach((m,A)=>{const h=`${o.key}#${A}`,b=d1.value[h];if(b&&b.source!=="user"){const y=o.candidates.find(S=>S.id===b.equipId);n.push(`${y?.name??"?"} ×${m.pieceIndexes.length}（${b.source==="builtin"?"内置签名库":b.source==="board-copy"?"同盘法宝图像核对":"上次的选择"}）`);return}const I=t.pieces[m.pieceIndexes[0]];a.push(r("div",{class:`import-card${b?" resolved":""}`,children:[r("div",{class:"row",children:[r(il,{row:I.row,col:I.col}),r("div",{children:[r("b",{children:["这",m.pieceIndexes.length>1?` ${m.pieceIndexes.length} 件同款`:"件","红宝是哪一个？"]}),r("div",{class:"muted small",children:["位置 ",m.pieceIndexes.map(y=>`(${t.pieces[y].row+1},${t.pieces[y].col+1})`).join(" ")]}),d&&r("div",{class:"ok small",children:"两者属性完全相同，选哪个都不影响求解"})]})]}),r("div",{class:"row",children:[c,u].map(y=>{const S=X1(y);return r("button",{type:"button",class:b?.equipId===y.id?"primary":"",onClick:()=>{d1.value={...d1.value,[h]:{equipId:y.id,source:"user"}},$r(m.signature,y.id)},children:[y.name,r("span",{class:"small muted",children:[" 攻",S.atk," 防",S.def," 血",S.hp]})]},y.id)})})]},h))})}const l=qe.value,i=l.length>0&&(l.length!==e.lockedCells.length||l.some((o,c)=>e.lockedCells[c]!==o));return r("div",{class:"import-side",children:[r(awImportControls,{result:t}),r(unifiedTalentReviewPanel,{}),r(screenshotAdjudicationControls,{result:t}),t.redViolation&&r("p",{class:"warn small",children:t.manualUndo?"自动识别时红宝数量异常，请继续核对剩余存疑项。":"红色法宝识别结果异常（违反「最多 2 种、每种 2 个」），已全部标为存疑。"}),r("details",{open:!1,children:[r("summary",{children:[r("b",{children:["已确定 ",s," 件"]}),r("span",{class:"muted small",children:[" ","· 占 ",e.filledCells,"/",e.usableCells," 格（",e.countList.length," 种，确认后替换已选列表）"]})]}),r("ul",{class:"import-list cols",children:e.countList.map(({equip:o,count:c})=>r("li",{children:[r("span",{class:`el-tag el${o.element}`,children:Fe[o.element]}),r("span",{children:o.name}),r(pt,{shape:el.get(o.shapeId),tier:o.tier}),r("span",{class:`tier-tag t${o.tier}`,children:T1(o.tier)}),r("span",{class:"count",children:["×",c]})]},o.id))})]}),a.length>0&&r(R,{children:[r("h3",{children:"待裁决（每组只问一次）"}),a]}),e.unexplainedCells.length>0&&r("p",{class:"warn",children:"红框内 "+e.unexplainedCells.length+" 格疑似有法宝未识别，件数未知。请核对网格或换用清晰原图；直接导入将保留不完整标记。"}),e.suspects.length>0&&r(R,{children:[r("h3",{class:"warn",children:["存疑，不会导入（",e.suspects.length," 件）"]}),r("ul",{class:"import-list",children:e.suspects.map((o,c)=>r("li",{children:[r("b",{children:["(",o.row+1,",",o.col+1,")"]})," ",r("span",{class:"muted",children:o.reason})]},c))}),r("p",{class:"muted small",children:"存疑件请在「已选列表」手动添加——漏一件补 30 秒，错一件会污染整个求解。"})]}),e.lockedCells.length>0&&r("p",{class:"small",children:[r("label",{class:"chk",children:[r("input",{type:"checkbox",checked:F1.value,onChange:o=>F1.value=o.target.checked}),"检测到 ",e.lockedCells.length," 个未开放格，同步到背包配置"]}),i&&F1.value&&r("span",{class:"warn small",children:"（将覆盖你手工配置过的不可用格）"})]})]})}function dl(){if(!L1.value)return null;F0.value;const t=v1.value,e=t?Tt(t):null;return r("dialog",{...stateUiModalProps("screenshot-import-modal",Z1),children:r("div",{class:"import-dialog panel",children:[r("h2",{children:[r("span",{id:"screenshot-import-modal-title",children:"从截图导入"}),r("button",{type:"button",class:"ghost right",onClick:Z1,children:"关闭"})]}),V?r(R,{children:[r("div",{class:"import-scroll-shell",children:[r("div",{class:"import-scroll",tabIndex:0,"aria-label":"截图与识别结果",onScroll:event=>importUpdateScrollbar(event.currentTarget),ref:importScrollRef,children:[N1.value&&r("p",{class:"warn",role:"alert",children:N1.value}),!B0.value&&r("p",{class:"warn small",children:"未能自动对齐网格（截图可能被紧裁到没有外框）。请拖动四角的圆点，让网格线对准每个格子的边界——对齐后识别会自动重算。"}),r("div",{class:"import-body",children:[r("div",{class:"import-preview",children:[r(importPreviewTools,{}),r(ll,{}),r("p",{class:"muted small",children:"网格没对准时：拖圆点调四角、拖网格内部整体平移；松手即重算。 黄框 ? = 待裁决，红框 ! = 存疑。"})]}),me.value?r("div",{children:[r("p",{class:"muted",children:me.value}),E1.value&&r("button",{type:"button",class:"ghost",onClick:al,children:"跳过自动定位，手动校正"}),r(unifiedTalentReviewPanel,{})]}):r(ol,{})]})]}),r("div",{class:"import-scroll-track","aria-hidden":true,onPointerDown:importScrollTrack,children:r("span",{class:"import-scroll-thumb"})})]}),r("div",{class:"import-footer row wrap",children:[e&&r("span",{class:"small",children:["识别 ",t.pieces.length," 件： 可导入 ",r("b",{class:"ok",children:e.countList.reduce((s,a)=>s+a.count,0)}),e.unresolved>0&&r(R,{children:[" ","· 待裁决 ",r("b",{children:e.unresolved}),"（不裁决则不导入）"]}),e.suspects.length>0&&r(R,{children:[" ","· 存疑 ",r("b",{class:"warn",children:e.suspects.length})]}),pendingTalentDecisions()>0&&r("span",{class:"warn",children:" · "+pendingTalentDecisions()+" 项天赋待裁决"}),e.awakenPending>0&&r("span",{class:"warn",children:" · "+e.awakenPending+" 件觉醒待确认"}),screenshotLayoutIncomplete(e.layout)&&r("span",{class:"warn",children:[" · 之前摆盘将标记为「",screenshotLayoutWarning(e.layout),"」"]})]}),r("span",{class:"right"}),r("button",{type:"button",class:"ghost",onClick:Z1,children:"取消"}),screenshotImportButton(t,e)]})]}):r("div",{class:"import-drop",onDragOver:s=>s.preventDefault(),onDrop:s=>{s.preventDefault();const a=s.dataTransfer?.files?.[0];a&&ht(a)},children:[r("p",{children:[!j0&&r(R,{children:["把",r("b",{children:"完整的背包截图"}),"拖到这里，或"]}),r("label",{class:"import-pick",children:[j0?"从相册选择背包截图":"选择文件",r("input",{type:"file",accept:"image/*",onChange:s=>{const a=s.target.files?.[0];a&&ht(a)}})]}),!j0&&r(R,{children:["，或直接 ",r("b",{children:"Ctrl+V"})," 粘贴"]})]}),r("p",{class:"muted small",children:"选择一张完整的游戏背包截图，或本工具保存的摆盘 PNG。导入前可核对识别结果。图片只在本机处理。"}),N1.value&&r("p",{class:"warn",children:N1.value}),me.value&&r("p",{class:"muted",children:me.value})]})]})})}const we=C(""),_e=C("");function ul(){const t=f1.value,e=s=>{if(_e.value=s,!s)return;const a=t.find(i=>i.name===s);if(!a)return;const n=Te.value.map(i=>`${i.equipId}x${i.count}`).sort().join(","),l=Object.entries(a.state.holdings??{}).map(([i,o])=>`${i}x${o}`).sort().join(",");if(Je.value>0&&n!==l&&!confirm(`载入方案「${s}」会覆盖当前的 ${Je.value} 件已选法宝，继续？`)){_e.value="";return}vr(s)};return r("div",{class:"plans",children:[r("div",{class:"row wrap",children:[r("select",{value:_e.value,onChange:s=>e(s.target.value),children:[r("option",{value:"",children:t.length?"选择已存方案（选中即载入）":"暂无已存方案"}),t.map(s=>r("option",{value:s.name,children:[s.name,"（",s.pieceCount," 件 · ",stateUiFormatSavedAt(s.savedAt),"）"]},s.name))]}),r("button",{type:"button",class:"ghost",disabled:!_e.value,onClick:()=>{confirm(`删除方案「${_e.value}」？`)&&(fr(_e.value),_e.value="")},children:"删除"})]}),r("div",{class:"row wrap",children:[r("input",{type:"text",class:"text",placeholder:"方案名称，同名覆盖",value:we.value,onInput:s=>we.value=s.target.value,onKeyDown:s=>{s.key==="Enter"&&we.value.trim()&&(rs(we.value),_e.value=we.value.trim(),we.value="")}}),r("button",{type:"button",class:"primary",disabled:!we.value.trim(),onClick:()=>{rs(we.value),_e.value=we.value.trim(),we.value=""},children:"保存当前配置"})]}),r("p",{class:"muted small",children:Ve.value?"方案存在浏览器本地，含持有清单、背包、权重与求解参数。可存多套，随时切换比较。":"当前浏览器不允许本地存储，方案无法保存。"})]})}const qs=new Map(z.shapes.map(t=>[t.id,t])),cl=new Map(z.equips.map(t=>[t.id,t])),Ge=C(null);let pl=0;const hl=t=>{const e={name:t,count:Je.value,seq:++pl};Ge.value=e,setTimeout(()=>{Ge.value?.seq===e.seq&&(Ge.value=null)},2500)},p1=new Map;for(const t of z.equips){if(t.tier===5&&t.quality===1)continue;const e=p1.get(t.element)??[];let s=e.find(a=>a.name===t.name&&a.shapeId===t.shapeId);s||(s={key:`${t.element}:${t.name}:${t.shapeId}`,name:t.name,element:t.element,shapeId:t.shapeId,tiers:[]},e.push(s)),s.tiers.push(t),p1.set(t.element,e)}const _s=t=>t.tiers[t.tiers.length-1];for(const t of p1.values()){for(const e of t)e.tiers.sort((s,a)=>s.tier-a.tier);t.sort((e,s)=>Da(_s(e),_s(s)))}const ml=t=>(p1.get(t.element)??[]).find(e=>e.name===t.name&&e.shapeId===t.shapeId)?.tiers??[t],mt=C({}),ft=C({}),z0=C(!0),U0=C(!1),G0=C(!0),Y0=C(!0),fl=t=>t.tiers.find(e=>e.id===mt.value[t.key])??t.tiers[t.tiers.length-1],W0=t=>ft.value[t.key]??1,Ms=te(()=>p1.get(P1.value)??[]),Ss=te(()=>Object.entries(ae.value).filter(([,t])=>t>0).map(([t,e])=>({equip:cl.get(Number(t)),count:e})).filter(t=>t.equip).sort((t,e)=>Pt(t.equip,e.equip)));function Fs({value:t,onChange:e}){return r("span",{class:"stepper",children:[r("button",{type:"button",tabIndex:-1,onClick:()=>e(Math.max(0,t-1)),children:"−"}),r("input",{type:"number",min:0,max:99,value:t,onInput:s=>{const a=Number(s.target.value);e(Number.isFinite(a)?Math.max(0,Math.min(99,Math.floor(a))):0)}}),r("button",{type:"button",tabIndex:-1,onClick:()=>e(Math.min(99,t+1)),children:"+"})]})}function Bs({equip:t,star:e,talents:s,compact:a=!1}){const n=X1(t,e,s);return r("div",{class:a?"stats inline":"stats",children:[r("span",{class:"s-atk",children:["攻 ",n.atk]}),r("span",{class:"s-def",children:["防 ",n.def]}),r("span",{class:"s-hp",children:["血 ",n.hp]}),nt(t,e)&&r("b",{class:"star-tag",children:[e,"星"]}),Sr(t,s)&&r("b",{class:"star-tag",children:"天赋"})]})}const m0=C(null),f0=C(null);typeof document<"u"&&document.addEventListener("click",t=>{const e=t.target;e&&(m0.value!==null&&!e.closest(".buff")&&!e.closest(".buff-detail")&&(m0.value=null),f0.value!==null&&!e.closest(".ename")&&!e.closest(".equip-desc")&&(f0.value=null))});const vl=new Map(z.tips.map(t=>[t.id,t]));function xs({equip:t,descKey:e}){const elderName=t.quality===5?t.elder?.name:null,s=t.tipIds.map(l=>vl.get(l)).filter(l=>!!l),a=[...(elderName?["所属长老："+elderName]:[]),t.desc,...s.map(l=>`${l.name}：${l.desc}`)].join(`
`),n=f0.value===e;return r(R,{children:[r("span",{class:"ename",title:a,onClick:()=>f0.value=n?null:e,children:t.name}),n&&r("div",{class:"equip-desc small",children:[elderName&&r("div",{class:"muted",children:["所属长老：",elderName]}),r("div",{class:"desc-text",children:t.desc}),s.map(l=>r("div",{class:"muted",children:[l.name,"：",l.desc]},l.id)),t.feature&&r("div",{class:"muted",children:["特性：",t.feature]})]})]})}function Cs({equip:t}){const e=stateUiCompactBuffRows(t);return e.length===0?r("span",{class:"muted small",children:"—"}):r("div",{class:"buffs",children:e.map((s,a)=>{const n=`${t.id}#${a}`,l=m0.value===n;return r("div",{children:[r("div",{class:"buff",title:s.desc,onClick:()=>m0.value=l?null:n,children:[r("b",{class:s.scope==="self"?"scope self":"scope adj",children:s.scopeLabel}),s.text]}),l&&r("div",{class:"buff-detail small",children:s.desc})]},a)})})}function Ps({base:t,buff:e}){return r(R,{children:[r("span",{class:"muted",children:"显示列"}),r("label",{class:"chk",children:[r("input",{type:"checkbox",checked:t.value,onChange:s=>t.value=s.target.checked}),"属性"]}),r("label",{class:"chk",children:[r("input",{type:"checkbox",checked:e.value,onChange:s=>e.value=s.target.checked}),"加成"]})]})}function Ds({tiers:t,current:e,onPick:s}){return t.length===1?r("span",{class:`tier-tag t${e.tier}`,children:T1(e.tier)}):r("select",{class:`tier-select t${e.tier}`,value:String(e.id),onChange:a=>s(Number(a.target.value)),children:t.map(a=>r("option",{value:String(a.id),children:T1(a.tier)},a.id))})}function Il(){const t=Bt.value;return r(R,{children:[r("section",{class:"panel list-panel",id:"catalog",children:[r("h2",{children:["法宝列表",r("span",{class:"muted small",children:[" · ",Ms.value.length," 个种类"]})]}),r("div",{class:"tabs",children:[1,2,3,4,5,6,7,8].map(e=>{const s=(p1.get(e)??[]).reduce((a,n)=>a+n.tiers.reduce((l,i)=>l+(ae.value[i.id]??0),0),0);return r("button",{type:"button",class:P1.value===e?"tab on":"tab",onClick:()=>{P1.value=e},children:[Fe[e],s>0&&r("b",{class:"badge",children:s})]},e)})}),r("div",{class:"row wrap small tools",children:r(Ps,{base:z0,buff:U0})}),r("div",{class:"scroll-y",children:r("table",{class:"tbl catalog",children:[r("thead",{children:r("tr",{children:[r("th",{children:"名称"}),r("th",{children:"形状"}),z0.value&&r("th",{children:"属性"}),U0.value&&r("th",{children:"加成"}),r("th",{children:"品阶"}),r("th",{children:"数量"}),r("th",{children:"操作"})]})}),r("tbody",{children:Ms.value.map(e=>{const s=fl(e),a=qs.get(e.shapeId),n=ae.value[s.id]??0;return r("tr",{children:[r("td",{class:"name",children:[r(xs,{equip:s,descKey:`cat:${e.key}`}),n>0&&r("b",{class:"owned",children:n})]}),r("td",{class:"nowrap col-shape",children:[r(pt,{shape:a,tier:s.tier}),r("span",{class:"muted small",children:[" ",a.cells.length]})]}),z0.value&&r("td",{class:"nowrap col-base",children:r(Bs,{equip:s,compact:!0})}),U0.value&&r("td",{class:"col-buff",children:r(Cs,{equip:s})}),r("td",{class:"col-tier",children:r(Ds,{tiers:e.tiers,current:s,onPick:l=>mt.value={...mt.value,[e.key]:l}})}),r("td",{class:"col-qty",children:r(Fs,{value:W0(e),onChange:l=>ft.value={...ft.value,[e.key]:l}})}),r("td",{class:"col-act",children:r("button",{type:"button",class:"add nowrap",disabled:W0(e)<1,onClick:()=>{E0(s.id,n+W0(e)),hl(s.name)},children:"添加"})})]},e.key)})})]})})]}),r("section",{class:"panel list-panel",id:"selected",children:[r("h2",{children:["已选列表",r("span",{class:"muted small",children:[" ","· ",q1,"/",ue," 格 · ",Je," 件"]}),r("button",{type:"button",class:"ghost right",disabled:Je.value===0,onClick:()=>{confirm("清空已选的全部法宝？背包与权重设置会保留。")&&ir()},children:"清空"}),r("button",{type:"button",class:"primary right",onClick:tl,children:"截图导入"})]}),r("div",{class:"row wrap small tools",children:r(Ps,{base:G0,buff:Y0})}),q1.value>ue.value&&r("p",{class:"muted small hint",children:"占格总数已超过可用格，求解会自动只挑其中一部分上场——多录一些没有坏处。"}),r("div",{class:"scroll-y",children:r("table",{class:"tbl selected",children:[r("thead",{children:r("tr",{children:[r("th",{children:"#"}),r("th",{children:"名称"}),r("th",{children:"形状"}),G0.value&&r("th",{children:"属性"}),Y0.value&&r("th",{children:"加成"}),r("th",{children:"品阶"}),r("th",{children:"数量"}),r("th",{children:"操作"})]})}),r("tbody",{children:Ss.value.length===0?r("tr",{class:"empty-row",children:r("td",{colSpan:8,children:"暂无数据，请在「法宝列表」中添加"})}):Ss.value.map(({equip:e,count:s},a)=>{const n=qs.get(e.shapeId),l=t[e.id]??0;return r("tr",{children:[r("td",{class:"muted col-idx",children:a+1}),r("td",{class:"name",children:[r("span",{class:`el-tag el${e.element}`,children:Fe[e.element]})," ",r(xs,{equip:e,descKey:`sel:${e.id}`}),l>0&&r("b",{class:"onboard",children:["上场 ",l]})]}),r("td",{class:"nowrap col-shape",children:[r(pt,{shape:n,tier:e.tier}),r("span",{class:"muted small",children:[" ",n.cells.length]})]}),G0.value&&r("td",{class:"col-base",children:r(Bs,{equip:e,star:Ne.value[e.id],talents:ma.value})}),Y0.value&&r("td",{class:"col-buff",children:r(Cs,{equip:e})}),r("td",{class:"col-tier",children:r(Ds,{tiers:ml(e),current:e,onPick:i=>or(e.id,i)})}),r("td",{class:"col-qty",children:r(Fs,{value:s,onChange:i=>E0(e.id,i)})}),r("td",{class:"col-act",children:r("button",{type:"button",class:"add nowrap",onClick:()=>E0(e.id,0),children:"移除"})})]},e.id)})})]})}),r("h3",{children:"方案保存与载入"}),r(ul,{})]})]})}function v0({children:t}){return r("details",{class:"explain",children:[r("summary",{class:"muted small",children:"详细说明"}),r("p",{class:"muted small",children:t})]})}const gl=new Map(z.equips.map(t=>[t.id,t])),wl=()=>Object.entries(ae.value).filter(([,t])=>t>0).map(([t])=>gl.get(Number(t))).filter(t=>!!t&&t.quality===5).sort(Pt);function blOriginal(){const t=wl();return r(R,{children:[r("h3",{children:"长老星级"}),t.length===0?r("p",{class:"muted small",children:"已选列表中还没有红色法宝——添加红宝后可在此设定对应长老的星级。"}):r(R,{children:[r("div",{class:"elder-rows",children:t.map(e=>{const s=Ne.value[e.id]??0;return r("label",{class:"elder-row",children:[r("span",{class:"name",children:[e.name,e.elder&&r("span",{class:"muted small",children:["（",e.elder.name,"）"]})]}),r("select",{class:nt(e,s)?"elder-select on":"elder-select",value:String(s),onChange:a=>ur(e.id,Number(a.target.value)),children:[r("option",{value:"0",children:"未设"}),Array.from({length:k0},(a,n)=>n+1).map(a=>r("option",{value:String(a),children:Cr(e,a)},a))]}),nt(e,s)&&r("span",{class:"muted small nowrap",children:xr(s)})]},e.id)})}),r(v0,{children:"长老星级放大对应红武的基础三围并向下取整：紫·橙长老 2·3星 +60% / 4星 +100% / 5星 +150%， 蓝长老 +40% / +60% / +100%。档位不叠加，1星不改属性。同款红宝多件共享同一星级。"})]})]})}const yl=(()=>{const t=new Map;for(const e of z.talents)t.has(e.form)||t.set(e.form,[]),t.get(e.form).push(e);for(const e of t.values())e.sort((s,a)=>s.value-a.value||s.id-a.id);return[...t.entries()].sort((e,s)=>e[0]-s[0])})();function klOriginal(){const t=De.value,e=new Set(t.filter(s=>s>0));return r(R,{children:[r("h3",{children:"弟子天赋"}),r("div",{class:"elder-rows",children:t.map((s,a)=>r("label",{class:"elder-row",children:[r("span",{class:"name",children:["天赋 ",a+1]}),r("select",{class:s>0?"elder-select on":"elder-select",value:String(s),onChange:n=>cr(a,Number(n.target.value)),children:[r("option",{value:"0",children:"未设"}),yl.map(([n,l])=>r("optgroup",{label:`${na(n)}形态`,children:l.filter(i=>i.id===s||!e.has(i.id)).map(i=>r("option",{value:String(i.id),title:i.desc,children:Br(i)},i.id))},n))]})]},a))}),r(v0,{children:["游戏共 6 个天赋格，其中 2 格不会随机到武器类天赋，这里只需设 4 格。列表只含影响法宝 基础数值的武器类天赋——其余天赋（挖矿 / 种田 / 关卡类与性格、体质）不影响摆盘，留「未设」 即可。天赋对该形态",r("b",{children:"全部"}),"法宝生效。长老星级先单独计算基础属性；天赋与觉醒、光环及邻接属性加成合并相加，再按游戏取整规则计算。"]})]})}
const innateTalentSearch=C(''),acquiredTalentSearch=C('');
const innateTalentSearchOpen=C(false),acquiredTalentSearchOpen=C(false);
const innateTalentSearchTarget=C(-1),acquiredTalentSearchTarget=C(-1);
const talentOriginalAcquiredDescriptions={"204004":"异形态法宝：攻击+7.5，增伤+3%。"};

  /* talent-picker-v1 */
  const talentSlotState=C({key:null,active:0});
  const talentSearchActive=C({innate:0,acquired:0});
  function talentQualityText(row){
    return ({1:'尘品 绿',2:'凡品 蓝',3:'良品 紫',4:'优品 橙',5:'卓品 红'})[row?.quality]||'';
  }
  function talentQualityClass(row){
    return row&&[1,2,3,4,5].includes(row.quality)?'talent-quality talent-quality-'+row.quality:'';
  }
  function talentOriginalDescription(row,acquired){
    return acquired?(talentOriginalAcquiredDescriptions[row.id]??row.desc):row.desc;
  }
  function talentCleanName(text){return text.replace(/\u200b/g,'');}
  function talentDeprecated(row){return row.name.endsWith('(废弃)');}
  function talentNameNode(row,extra=''){
    const name=talentCleanName(row.name),deprecated=talentDeprecated(row);
    const classes=[extra,talentQualityClass(row),deprecated?'talent-name-deprecated':''].filter(Boolean).join(' ');
    return r('span',{class:classes,children:deprecated
      ?[name.slice(0,-4),r('small',{class:'talent-deprecated-suffix',children:'(废弃)'})]:name});
  }
  function talentSearchText(row,acquired){
    const forms=acquired?(row.forms||[]):[row.form];
    return [talentCleanName(row.name),talentOriginalDescription(row,acquired),row.id,talentQualityText(row),...forms.filter(Boolean).map(form=>na(form)+'形态')].join(' ').toLowerCase();
  }
  function talentCloseSlot(){
    if(talentSlotState.value.key!==null)talentSlotState.value={key:null,active:0};
  }
  function talentFocus(id){
    if(typeof document!=='undefined')document.getElementById?.(id)?.focus();
  }
  function talentReveal(id){
    if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{
      if(typeof document!=='undefined')document.getElementById?.(id)?.scrollIntoView?.({block:'nearest'});
    });
  }
  // One listener for the application lifetime also closes touch-opened menus
  // when the next tap is on a non-focusable part of the page.
  if(typeof document!=='undefined'&&typeof document.addEventListener==='function'){
    document.addEventListener('pointerdown',event=>{
      const key=talentSlotState.value.key;
      if(key&&event.target?.closest?.('.talent-select-wrap')?.getAttribute('data-talent-picker-id')!==key)talentCloseSlot();
    },true);
  }
  function talentPicker({title,picks,search,open,target,rows,acquired,onPick}){
    const group=acquired?'acquired':'innate',byId=new Map(rows.map(row=>[row.id,row]));
    const rowKey=row=>acquired?acKey(row):row.id;
    const terms=talentCleanName(search.value).trim().toLowerCase().split(/\s+/).filter(Boolean);
    const orderedRows=acquired?rows:rows.filter(row=>!talentDeprecated(row)).concat(rows.filter(talentDeprecated));
    const matches=row=>terms.every(term=>talentSearchText(row,acquired).includes(term));
    let visibleCount=picks.length;
    while(visibleCount>4&&!picks[visibleCount-1])visibleCount--;
    const firstEmpty=picks.slice(0,4).findIndex(id=>!id);
    const targetIndex=firstEmpty>=0?firstEmpty:(target.value>=0&&target.value<4?target.value:-1);
    const occupiedExcept=index=>new Set(picks.filter((id,i)=>id&&i!==index).map(id=>{
      const row=byId.get(id);return row?rowKey(row):id;
    }));
    const occupiedForTarget=occupiedExcept(targetIndex);
    const results=orderedRows.filter(row=>matches(row)&&!occupiedForTarget.has(rowKey(row)));
    const searchId=group+'-talent-results',inputId=group+'-talent-search';
    const activeSearch=Math.min(Math.max(0,talentSearchActive.value[group]),Math.max(0,results.length-1));
    const showSearch=!!(open.value&&terms.length),canChoose=targetIndex>=0&&results.length>0;
    const setSearchActive=index=>{
      talentSearchActive.value={...talentSearchActive.value,[group]:index};
      if(results[index])talentReveal(searchId+'-'+results[index].id);
    };
    const chooseSearch=row=>{
      if(targetIndex<0)return;
      onPick(targetIndex,row.id);search.value='';target.value=-1;open.value=false;
      setSearchActive(0);talentCloseSlot();talentFocus(inputId);
    };
    const describe=row=>talentOriginalDescription(row,acquired);
    const qualityLabel=row=>{
      const description=describe(row);
      return talentCleanName(row.name)+'，'+talentQualityText(row)+(description?'，'+description:'');
    };
    const searchKeyDown=event=>{
      if(event.isComposing||event.keyCode===229)return;
      if(event.key==='Escape'){if(showSearch)event.preventDefault();open.value=false;return;}
      if(event.key==='Tab'){open.value=false;return;}
      if(!terms.length||!canChoose)return;
      let next=activeSearch;
      if(event.key==='ArrowDown')next=showSearch?Math.min(results.length-1,next+1):0;
      else if(event.key==='ArrowUp')next=showSearch?Math.max(0,next-1):results.length-1;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=results.length-1;
      else if(event.key==='Enter'&&showSearch){event.preventDefault();chooseSearch(results[activeSearch]);return;}
      else return;
      event.preventDefault();open.value=true;setSearchActive(next);
    };
    const pickerExpanded=showSearch||talentSlotState.value.key?.startsWith(group+'-talent-');
    return r('div',{class:'talent-picker'+(pickerExpanded?' talent-picker-open':''),children:[
      r('div',{class:'talent-search-box',onFocusOut:event=>{
        if(!event.currentTarget.contains(event.relatedTarget))open.value=false;
      },children:[
        r('label',{class:'talent-search',children:[
          r('span',{class:'small',children:'筛选'+title}),
          r('input',{id:inputId,type:'search',role:'combobox',value:search.value,'aria-label':'筛选'+title,
            'aria-autocomplete':'list','aria-haspopup':'listbox','aria-expanded':showSearch,'aria-controls':searchId,
            'aria-activedescendant':showSearch&&canChoose?searchId+'-'+results[activeSearch].id:undefined,
            autoComplete:'off',placeholder:'名称、形态、效果或 ID',
            onFocus:()=>{open.value=true;talentCloseSlot();},
            onInput:event=>{search.value=event.currentTarget.value;target.value=-1;open.value=true;setSearchActive(0);talentCloseSlot();},
            onKeyDown:searchKeyDown})
        ]}),
        showSearch?r('div',{class:'talent-results',children:[
          firstEmpty<0?r('div',{class:'talent-result-target',children:[
            r('span',{class:'small',children:'选择要替换的天赋：'}),
            ...picks.slice(0,4).map((id,index)=>{
              const row=byId.get(id);
              return r('button',{type:'button',class:targetIndex===index?'talent-target active':'talent-target',
                'aria-pressed':targetIndex===index,onClick:()=>{target.value=index;setSearchActive(0);talentFocus(inputId);},
                children:[(index+1)+' · ',row?talentNameNode(row):'未设']},index);
            })
          ]}):r('div',{class:'talent-results-hint',children:'选择后填入天赋 '+(firstEmpty+1)}),
          targetIndex<0?r('div',{class:'talent-results-hint',children:'请选择一个天赋格'}):null,
          targetIndex>=0&&!results.length?r('div',{class:'talent-results-hint',children:'没有可选的匹配天赋'}):null,
          r('div',{class:'talent-result-list',role:'listbox',id:searchId,'aria-label':title+'筛选结果',children:
            targetIndex>=0?results.map((row,index)=>r('button',{type:'button',role:'option',tabIndex:-1,
              id:searchId+'-'+row.id,class:'talent-result'+(index===activeSearch?' talent-option-active':''),
              'aria-selected':picks[targetIndex]===row.id,'aria-label':qualityLabel(row),
              onMouseDown:event=>event.preventDefault(),onClick:()=>chooseSearch(row),
              children:[talentNameNode(row,'talent-result-name'),r('span',{class:'muted small',children:describe(row)})]},row.id)):[]})
        ]}):null
      ]}),
      r('div',{class:'elder-rows',children:picks.slice(0,visibleCount).map((id,index)=>{
        const chosen=byId.get(id),occupied=occupiedExcept(index),surplus=index>=4;
        const available=orderedRows.filter(row=>(!surplus||row.id===id)&&(row.id===id||matches(row))&&(row.id===id||!occupied.has(rowKey(row))));
        const options=[null,...available],key=group+'-talent-'+index,listId=key+'-options';
        const expanded=talentSlotState.value.key===key;
        const activeIndex=Math.max(0,options.findIndex(row=>(row?.id||0)===talentSlotState.value.active));
        const activeId=options[activeIndex]?.id||0;
        const setActive=next=>{
          talentSlotState.value={key,active:options[next]?.id||0};open.value=false;
          talentReveal(listId+'-'+(options[next]?.id||0));
        };
        const openSlot=()=>setActive(Math.max(0,options.findIndex(row=>(row?.id||0)===id)));
        const chooseSlot=next=>{onPick(index,next);talentCloseSlot();open.value=false;talentFocus(key);};
        const keyDown=event=>{
          if(event.isComposing||event.keyCode===229)return;
          if(event.key==='Escape'){if(expanded)event.preventDefault();talentCloseSlot();return;}
          if(event.key==='Tab'){talentCloseSlot();return;}
          if(event.key==='Enter'||event.key===' '){
            event.preventDefault();if(expanded)chooseSlot(activeId);else openSlot();return;
          }
          let next=activeIndex;
          if(event.key==='Home')next=0;
          else if(event.key==='End')next=options.length-1;
          else if(event.key==='ArrowDown'||event.key==='ArrowUp'){
            if(!expanded){event.preventDefault();openSlot();return;}
            next=Math.min(options.length-1,Math.max(0,next+(event.key==='ArrowDown'?1:-1)));
          }else return;
          event.preventDefault();setActive(next);
        };
        return r('div',{class:'elder-row talent-row',children:[
          r('label',{class:'name',htmlFor:key,children:(surplus?'待清理 ':'天赋 ')+(index+1)}),
          r('div',{class:'talent-select-wrap','data-talent-picker-id':key,onFocusOut:event=>{
            if(!event.currentTarget.contains(event.relatedTarget)&&talentSlotState.value.key===key)talentCloseSlot();
          },children:[
            r('button',{type:'button',id:key,role:'combobox',class:'elder-select talent-select-trigger'+(id?' on':''),
              'aria-label':title+' '+(index+1)+'，'+(chosen?qualityLabel(chosen):'未设'),
              'aria-haspopup':'listbox','aria-expanded':expanded,'aria-controls':listId,
              'aria-activedescendant':expanded?listId+'-'+activeId:undefined,
              onClick:()=>{if(expanded)talentCloseSlot();else openSlot();},onKeyDown:keyDown,
              children:[chosen?talentNameNode(chosen,'talent-selected-name'):r('span',{class:'talent-selected-name',children:'未设'}),
                r('span',{class:'talent-select-arrow','aria-hidden':true,children:'▾'})]}),
            expanded?r('div',{class:'talent-slot-options',id:listId,role:'listbox','aria-label':title+' '+(index+1)+'可选天赋',
              children:options.map((row,optionIndex)=>{
                const value=row?.id||0;
                return r('button',{type:'button',role:'option',tabIndex:-1,id:listId+'-'+value,
                  class:'talent-result talent-slot-option'+(optionIndex===activeIndex?' talent-option-active':''),
                  'aria-selected':value===id,'aria-label':row?qualityLabel(row):'未设',
                  onMouseDown:event=>event.preventDefault(),onClick:()=>chooseSlot(value),
                  children:row?[talentNameNode(row,'talent-result-name'),r('span',{class:'muted small',children:describe(row)})]:['未设']},value);
              })}):null
          ]}),
          chosen?r('span',{class:'muted small talent-description',children:describe(chosen)}):null
        ]},index);
      })})
    ]});
  }

function kl(){
 return r(R,{children:[
  talentGroupHeading('先天天赋',De,ar,innateTalentSearch,innateTalentSearchOpen,innateTalentSearchTarget),
  De.value.slice(4).some(Boolean)?r('p',{class:'warn small',children:'旧方案超过四格：第 5 格及之后的词条暂不参与计算。可把多余词条改为「未设」，或清空本组。'}):null,
  r(talentPicker,{title:'先天天赋',picks:De.value,search:innateTalentSearch,open:innateTalentSearchOpen,target:innateTalentSearchTarget,rows:z.talents,acquired:false,onPick:(index,id)=>cr(index,id)}),
  r(v0,{children:[
   '只读取前 4 格。工具按武器形态匹配已摆放的法宝，计入配置中明确作用于法宝的攻击、防御、生命百分比。',
   r('br',{}),
   '长老星级先单独计算。天赋的攻防血百分比再与这件法宝实际生效的觉醒、光环和邻接百分比相加。',
   r('br',{}),
   '例如「劫麟传承」「荧惑转世」的刀形态法宝攻击和「兵主转世」的枪形态法宝攻击都计入摆盘。三条另有「法宝增伤／法宝伤害」，原表将这项列在天赋的通用属性栏，当前工具未将它计入摆盘分。',
   r('br',{}),
   '弟子自身属性、挖矿和竞技场效果仅作记录。天官赐福、地官赦罪、水官解厄的各 +5% 也只作用于弟子。'
  ]})
 ]});
}
function acPanel(){
 const picks=Ac.value;
 return r(R,{children:[talentGroupHeading('后天天赋',Ac,acValidate,acquiredTalentSearch,acquiredTalentSearchOpen,acquiredTalentSearchTarget),
 picks.slice(4).some(Boolean)?r('p',{class:'warn small',children:'旧方案超过四格：第 5 格及之后的词条暂不参与计算。可把多余词条改为「未设」，或清空本组。'}):null,
 r(talentPicker,{title:'后天天赋',picks,search:acquiredTalentSearch,open:acquiredTalentSearchOpen,target:acquiredTalentSearchTarget,rows:ACDB,acquired:true,onPick:(index,id)=>{const next=[...picks];next[index]=id;Ac.value=acValidate(next);K();}}),
 r(v0,{children:[
  '只读取前 4 格。词条明确给法宝的效果按武器形态匹配。攻防血百分比与先天天赋相加。例如「衔珠异胎」使异形态法宝攻击 +7.5%、增伤 +3%，两项都计入。',
  r('br',{}),
  '法宝的增伤、暴击、暴击增伤、穿甲百分比、治疗效果、护盾效果、汲取率（2049）、破盾强化和怒气回复效率按目标和权重计分。',
  r('br',{}),
  '漱玉乐胎、沥泉枪胎、雪饮刀胎、招魂幡胎的汲取（2047）显示在明细中，基础系数为 0，调整倍率后仍为 0。这四条给对应形态法宝的增伤 +3% 按目标计分。',
  r('br',{}),
  '弟子自身的效果仅作记录。例如「背后捅刀」的穿甲和法宝增伤都属于弟子。「森罗乐异」给乐、异形态法宝生命 +10%，毒增伤 +5% 属于弟子。'
 ]})]});
}
function talentGroupHeading(title,picks,normalize,search,open,target){
 return r('div',{class:'talent-group-heading',children:[r('h3',{children:title}),
  r('button',{type:'button','aria-label':'清空'+title,disabled:!picks.value.some(Boolean),children:'清空',
   onClick:()=>{picks.value=normalize([]);search.value='';open.value=false;target.value=-1;K();}})]});
}
function Al(){const t=ie.value==="weighted";return r(R,{children:[r("h2",{children:"计算设置"}),r(bl,{}),r(kl,{}),r(acPanel,{}),r("h3",{children:"求解参数"}),r("div",{class:"row",children:[r("label",{class:"radio",children:[r("input",{type:"radio",checked:!t,onChange:()=>{ie.value="power",K()}}),"战力最大化"]}),r("label",{class:"radio",children:[r("input",{type:"radio",checked:t,onChange:()=>{ie.value="weighted",K()}}),"自定义权重"]})]}),t&&r(R,{children:[r(stateUiModelControls,{}),r("table",{class:"tbl weights",children:[r("thead",{children:r("tr",{children:[r("th",{children:"属性"}),r("th",{children:"基础系数"}),r("th",{children:"倍率"}),r("th",{children:"实际权重"})]})}),r("tbody",{children:A0.map(e=>{const s=ua(e),a=Ye.value[e]??1,n=Ke.value==="product"&&(e===2009||e===2025||e===2027);return r("tr",{class:a===0||n?"off":"",children:[r("td",{children:da(e)?.name??e}),r("td",{class:"num muted",children:as(s)}),r("td",{children:r("input",{type:"number",min:0,max:stateUiWeightLimit,step:1,disabled:s===0||n,title:n?"乘积模式下这项已并入件内乘积，随攻击力的权重计价，倍率不生效":s===0?"游戏给这项的系数是 0，倍率对它不起作用":a>stateUiWeightLimit?"历史倍率仍按原值计分，编辑上限为 9999":stateUiZeroWeightPolicy.value==="legacy-minimum"?"倍率 0–9999，旧口径下 0 仍保留 1% 权重":"倍率 0–9999，0 表示零权重",value:a,onInput:l=>{const i=Number(l.target.value);Number.isFinite(i)&&i>=0&&(Ye.value={...Ye.value,[e]:Math.min(stateUiWeightLimit,Math.floor(i))},stateUiWeightNotice.value="",K())}})}),r("td",{class:"num muted",children:n?"—":as(s*ca(a,stateUiZeroWeightPolicy.value))})]},e)})})]}),r(v0,{children:"基础系数来自游戏配置；实际权重为基础系数乘倍率。倍率允许 0–9999，零权重行为以上方方案口径为准。"})]}),r("label",{class:"chk",children:[r("input",{type:"checkbox",checked:u1.value,onChange:e=>{u1.value=e.target.checked,K()}}),"强制填满背包"]}),r("div",{class:"row wrap solver-params",children:[r("label",{children:["时间",r("select",{"aria-label":"求解时间",value:String(He.value),onChange:e=>{He.value=Number(e.target.value),K()},children:[r("option",{value:"3000",children:"3 秒"}),r("option",{value:"8000",children:"8 秒"}),r("option",{value:"20000",children:"20 秒"}),r("option",{value:"60000",children:"60 秒"})]})]}),r("label",{children:["线程",r("input",{type:"number","aria-label":"计算线程数",min:1,max:K1,value:c1.value,onInput:e=>{const s=Number(e.target.value);Number.isInteger(s)&&(c1.value=Math.min(K1,Math.max(1,s)),K())}})]}),r("label",{children:["种子",r("input",{type:"number","aria-label":"随机种子",value:Xe.value,onInput:e=>{const s=Number(e.target.value);Number.isInteger(s)&&(Xe.value=s,K())}})]})]}),r(v0,{children:[r("b",{children:"计算目标"}),"：战力最大化直接用游戏自带的 nPower 系数，不接受自定义权重； 自定义权重在默认权重下与它完全等价。",r("br",{}),r("b",{children:"强制填满背包"}),"：勾上后先比占格数、再比得分，只在能填满时才在填满的方案里挑最优。 优先填满可能明显降低属性分；请按是否需要占满全部可用格选择。",r("br",{}),r("b",{children:"参数"}),"：各线程独立退火后取最优，最多 ",K1," 线程。 时间预算下不保证两次结果逐位相同——按墙钟终止时迭代数必然不同，随机轨迹随即发散。 种子相同只保证起点与算子顺序相同。"]})]})}function ql({history:t,width:e=320,height:s=64}){if(t.length<2)return null;const a=Math.max(...t.map(u=>u.ms),1),n=t.map(u=>u.score),l=Math.min(...n),o=Math.max(...n)-l||1,c=t.map(u=>{const f=u.ms/a*e,v=s-(u.score-l)/o*(s-4)-2;return`${f.toFixed(1)},${v.toFixed(1)}`}).join(" ");return r("svg",{class:"curve",viewBox:`0 0 ${e} ${s}`,width:e,height:s,role:"img",children:[r("title",{children:"最优分随时间的变化"}),r("polyline",{points:c,fill:"none",stroke:"currentColor","stroke-width":"1.5"})]})}function _l({progress:t,usableCells:e}){const s=Math.min(100,t.elapsedMs/Math.max(1,t.budgetMs)*100);return r("div",{class:"progress",children:[r("div",{class:"bar",children:r("i",{style:{width:`${s.toFixed(1)}%`}})}),r("span",{class:"small muted",children:[(t.elapsedMs/1e3).toFixed(1)," / ",(t.budgetMs/1e3).toFixed(0)," 秒 · 迭代 ",t.iterations.toLocaleString("zh-CN")," · 当前最优"," ",Math.round(t.bestScore).toLocaleString("zh-CN"),t.best&&` · 占格 ${t.best.filledCells}/${e}`]})]})}const I1=t=>t.toLocaleString("zh-CN",{maximumFractionDigits:1}),Ml=t=>t!==2001&&t!==2002&&t!==2003;function Sl({result:t,explain:e,stale:s,selected:a,onSelect:n}){const l=a;return r("section",{class:"panel",children:[r("h2",{children:["结果明细",s&&r("span",{class:"stale",children:"结果已过期，请重新求解"})]}),r("p",{class:"muted small",children:"得分与明细使用同一计算快照。下面高级百分比是各件效果之和，不是弟子总暴击率，也不会把总和加到每件法宝。"}),r("h3",{children:"各件法宝属性之和"}),r("table",{class:"tbl",children:r("tbody",{children:e.totals.map(i=>r("tr",{children:[r("td",{children:i.attrName}),r("td",{class:"num",children:Ml(i.attr)?`+${_1(i.value)}`:I1(i.value)})]},i.attr))})}),r("h3",{children:"逐件贡献（高级百分比仅对该件生效）"}),r("table",{class:"tbl detail",children:[r("thead",{children:r("tr",{children:[r("th",{children:"法宝"}),r("th",{children:"位置"}),r("th",{children:"攻击力"}),r("th",{children:"防御"}),r("th",{children:"生命值"}),r("th",{children:"该件得分"})]})}),r("tbody",{children:e.pieces.map((i,o)=>r("tr",{class:l===o?"on":"",onClick:()=>n(l===o?null:o),children:[r("td",{children:[r("span",{class:`dot el${i.piece.element}`})," ",i.piece.name," ",i.piece.tier,"阶"]}),r("td",{class:"num",children:[i.piece.row+1,",",i.piece.col+1]}),r("td",{class:"num",children:I1(i.finalAtk)}),r("td",{class:"num",children:I1(i.finalDef)}),r("td",{class:"num",children:I1(i.finalHp)}),r("td",{class:"num",children:I1((t.objectiveSnapshot?.kind??ie.value)==="power"?i.powerScore:i.weightedScore)})]},o))})]}),l!==null&&e.pieces[l]&&r("div",{class:"sources",children:[r("h3",{children:[e.pieces[l].piece.name," ",e.pieces[l].piece.tier,"阶 的加成来源"]}),e.pieces[l].sources.length===0?r("p",{class:"muted small",children:"这件法宝当前没有适用的静态属性加成。法宝技能伤害和弟子全局效果不计入模型分。"}):r("ul",{children:e.pieces[l].sources.map((i,o)=>r("li",{children:[r("b",{children:[i.attrName," +",_1(i.value)]}),r("span",{children:" ← "+stateUiSourceText(i)}),r("div",{class:"muted small",children:i.skillDesc})]},o))})]}),r("h3",{children:"未上场与剩余"}),r("p",{class:"small",children:["占用 ",t.filledCells," / ",t.usableCells," 格",t.usableCells>t.filledCells&&r("span",{class:"muted",children:["，剩 ",t.usableCells-t.filledCells," 个空格"]})]}),t.unusedByEquip.length>0?r("p",{class:"small muted",children:["未上场：",t.unusedByEquip.map(i=>`${i.name} ${i.tier}阶 ×${i.count}`).join("、"),t.prunedCount>0&&`；另有 ${t.prunedCount} 件为超出盘面容量的等价副本，未参与求解`]}):r("p",{class:"small muted",children:"已录入的法宝全部上场。"}),t.usableCells>t.filledCells&&r("p",{class:"small muted",children:t.unusedByEquip.length===0?"空位填不上是因为已录入的法宝都用完了——再录几件 1~2 格的小件就能补上。":t.unplacedThatFit===0?"剩下没上场的法宝，形状都塞不进这些空位。":"剩下的法宝放得进空位，但在当前口径下会拉低总分，所以没有摆上去。"}),r("p",{class:"muted small",children:["求解用时 ",(t.elapsedMs/1e3).toFixed(1)," 秒 · 迭代 ",t.iterations.toLocaleString("zh-CN")," 次 · 种子 ",t.seed,t.stopped&&" · 已手动中断",t.drift>1e-6&&` · 增量校验偏差 ${t.drift.toExponential(2)}`]})]})}z.shapes.length;sr();mr();Ir();
let awSessionIncumbent=null;
function awIncumbentKey(request){
  const stable=value=>Array.isArray(value)?value.map(stable):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,stable(value[key])])):value;
  return JSON.stringify(stable({board:request.board,holdings:request.holdings,objective:request.objective}));
}
function awPrepareIncumbentRequest(request,current,previous,previousMatches){
  const snapshot=JSON.parse(JSON.stringify(request)),key=awIncumbentKey(snapshot),incumbents=[];
  if(current?.pieces){
    const holdings=Object.fromEntries(snapshot.holdings.map(({equipId,count})=>[equipId,count]));
    const match=awMatchLayoutCopies(current.pieces,holdings,snapshot.objective);
    if(match.copies){
      // Rebind only the request copy. Retain the historical level on each cell.
      incumbents.push({pieces:current.pieces.map((piece,index)=>({
        ...piece,copyIndex:match.copies[index],awakenLevel:awPieceLevel(piece,snapshot.objective)
      }))});
    }else incumbents.push({pieces:current.pieces,recalculateAwakening:true});
  }
  if(awSessionIncumbent?.key===key)incumbents.push({pieces:awSessionIncumbent.pieces});
  if(previousMatches&&previous?.pieces)incumbents.push({pieces:previous.pieces});
  snapshot.incumbents=incumbents.map(packet=>({pieces:awValidIncumbent(z,snapshot,packet)})).filter(packet=>packet.pieces);
  return snapshot;
}
function awRememberIncumbent(request,result){
  if(!result||!Number.isFinite(result.score))return;
  const pieces=awValidIncumbent(z,request,{pieces:result.pieces});
  if(pieces)awSessionIncumbent={key:awIncumbentKey(request),pieces};
}

const pe=C(null),t1=C(null),Ce=C(null),B1=C(null),g1=C(null),s1=C(null),be=C(!1),Fl=C(null),I0=C([]),ye=C([]),e0=te(()=>!!pe.value&&Ea.value!==Na.value);let r1=null;const Ea=te(()=>JSON.stringify([Te.value,c0.value,We.value]));const Na=C("");const Re=t=>Math.round(t).toLocaleString("zh-CN"),Bl=[["#catalog","法宝列表"],["#selected","已选列表"],["#board","背包"],["#objective","目标与求解"],["#log","计算日志"]],xl=[["#catalog","法宝"],["#selected","已选"],["#board","背包"],["#objective","目标"]],Cl=(()=>{const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(z.meta.extractedAt);return t?`${t[1]}年${Number(t[2])}月${Number(t[3])}日`:z.meta.extractedAt})(),Ts=()=>stateUiStartSolve();
function awShowCompletedLayout(result){
  if(!result||!Array.isArray(result.pieces)||result.pieces.length===0||!Number.isFinite(result.score)||I0.value.length)return;
  Be.value="layout";s1.value=null;g1.value=null;
  const reveal=()=>{
    if(be.value||pe.value!==result)return;
    const board=document.getElementById("board");
    if(!board)return;
    try{window.history.replaceState(window.history.state,"","#board");}catch{}
    const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    board.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
  };
  // Wait for the signal-driven render, including the final board's new height.
  if(typeof requestAnimationFrame==="function")requestAnimationFrame(()=>requestAnimationFrame(reveal));
  else setTimeout(reveal,0);
}
function Pl(){const t=at.value,e=pe.value?.milestones??[],a=s1.value!==null&&e[s1.value]?e[s1.value]:B1.value??(pe.value&&t1.value?Dl(pe.value,t1.value):null);return r("main",{class:"shell",children:[r("header",{children:[r("svg",{class:"logo",width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true",children:[r("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}),r("line",{x1:"9.5",y1:"3",x2:"9.5",y2:"21"}),r("line",{x1:"16",y1:"3",x2:"16",y2:"21"}),r("line",{x1:"3",y1:"9.5",x2:"21",y2:"9.5"}),r("line",{x1:"3",y1:"16",x2:"21",y2:"16"})]}),r("h1",{children:"法宝背包摆放优化器"}),r("button",{type:"button",class:"ghost changelog-btn",onClick:()=>lt.value=!0,children:"更新日志"}),r("p",{class:"sub",children:["数据版本 ",Cl]}),r(stateUiPersistencePanel,{}),r("nav",{class:"anchors small",children:Bl.map(([n,l])=>r("a",{href:n,children:l},n))})]}),r("div",{class:"row-2",children:r(Il,{})}),r("div",{class:"row-3",children:[r(Pr,{best:a,selected:g1.value,onSelect:n=>g1.value=n,milestones:e,replayAt:s1.value,onReplay:n=>s1.value=n,running:be.value}),r("section",{class:"panel fill",id:"objective",children:[r(Al,{}),t?r("p",{class:"warn small",children:t}):tr.value.map(n=>r("p",{class:"muted small",children:["提示：",n]},n)),r("div",{class:"solve-cta",children:[r("button",{type:"button",class:"primary solve-btn",disabled:!!t||be.value,onClick:Ts,children:be.value?"计算中…":"开始计算"}),be.value&&r("button",{type:"button",onClick:()=>r1?.stop(),children:"停止并取当前最优"})]}),r("button",{type:"button",class:"ghost clear-btn",onClick:()=>{confirm("清空全部录入与配置？此操作不可撤销。")&&lr()},children:"清空全部输入"}),be.value&&Ce.value&&r(_l,{progress:Ce.value,usableCells:ue.value}),I0.value.length>0&&r("div",{class:"warn small",children:[r("b",{children:"方案未通过合法性校验："}),r("ul",{children:I0.value.map(n=>r("li",{children:n},n))})]})]}),r("section",{class:"panel fill",id:"log",children:[r("h2",{children:"计算日志"}),r("div",{class:"log",children:ye.value.length===0?r("p",{class:"muted small",children:"未在计算"}):ye.value.map((n,l)=>r("div",{class:n.startsWith("[")?"log-best":"log-info",children:n},l))}),pe.value&&pe.value.history.length>2&&r(R,{children:[r("h3",{children:"收敛曲线"}),r(ql,{history:pe.value.history,width:280}),r("p",{class:"muted small",children:"曲线记录真实目标分数。强制填满时先比较占格数，因此占格增加可伴随分数下降；曲线走平不构成最优性证明。"})]})]})]}),pe.value&&t1.value&&r(Sl,{result:pe.value,explain:t1.value,stale:e0.value,selected:g1.value,onSelect:n=>g1.value=n}),r("footer",{class:"muted small",children:"战力目标为法宝模型分，非游戏面板总战力。本工具不修改游戏、不与服务端交互。"}),Ge.value&&r("div",{class:"add-toast small",children:["已添加「",Ge.value.name,"」 · 已选 ",Ge.value.count," 件"]},Ge.value.seq),r("nav",{class:"bottom-nav small",children:[xl.map(([n,l])=>r("a",{href:n,class:"bn-item",children:[l,n==="#selected"&&Je.value>0&&r("b",{class:"bn-badge",children:Je.value})]},n)),be.value?r("span",{class:"bn-cta bn-running",children:[r("i",{class:"bn-fill",style:{width:`${Math.min(100,(Ce.value?.elapsedMs??0)/Math.max(1,Ce.value?.budgetMs??He.value)*100).toFixed(1)}%`}}),r("span",{class:"bn-label",children:["求解中 ",((Ce.value?.elapsedMs??0)/1e3).toFixed(1),"s"]}),r("button",{type:"button",class:"bn-stop",onClick:()=>r1?.stop(),children:"停止"})]}):r("button",{type:"button",class:"primary bn-cta",disabled:!!at.value,onClick:Ts,children:"开始计算"})]}),r(dl,{}),r(Tr,{})]})}

function awSetCopy(id,copy,level){const normalized=awRestore(Aw.value,ae.value),items=normalized[id]||[];if(copy<0||copy>=items.length)return;items[copy]=level;Aw.value=awValidate(normalized);K();}
function awLevelForPiece(piece){return awPieceLevel(piece,{awaken:Aw.value});}
function awMatchLayoutCopies(pieces, holdings, options) {
  const groups = new Map();
  const copies = new Array(pieces.length);
  const requiredLevels = new Array(pieces.length);
  for (const [index, piece] of pieces.entries()) {
    const id = piece.equipId;
    let group = groups.get(id);
    if (!group) {
      const count = holdings[id] || 0;
      group = {levels: Array.from({length:count}, (_, copy) => awLevel(options, id, copy)),
        used: new Set(), needed: 0};
      groups.set(id, group);
    }
    if (++group.needed > group.levels.length) return {equipId: id, level: null};
    const level = awPieceLevel(piece, options);
    requiredLevels[index] = level;
    // Keep matching numbers where possible. Screenshot numbering reflects its
    // discovery order, so the other placements match by equipment and level.
    const preferred = piece.copyIndex ?? 0;
    if (group.levels[preferred] === level && !group.used.has(preferred)) {
      copies[index] = preferred;
      group.used.add(preferred);
    }
  }
  for (const [index, piece] of pieces.entries()) {
    if (copies[index] !== undefined) continue;
    const group = groups.get(piece.equipId), level = requiredLevels[index];
    const copy = group.levels.findIndex((value, i) => value === level && !group.used.has(i));
    if (copy < 0) return {equipId: piece.equipId, level};
    copies[index] = copy;
    group.used.add(copy);
  }
  return {copies};
}
function awLayoutStockMismatch(pieces,options=We.value){
  const result=awMatchLayoutCopies(pieces,ae.value,options);
  if(result.copies)return null;
  const name=gl.get(result.equipId)?.name??String(result.equipId);
  if(result.level===null)return name+'的持有数量不足';
  return name+'的'+(result.level===0?'未觉醒':'觉醒 '+result.level+' ')+'数量不足';
}
function awMetadata(piece,fallbackCopy=0){const out={copyIndex:Number.isInteger(piece.copyIndex)?piece.copyIndex:fallbackCopy};if(Number.isInteger(piece.awakenLevel))out.awakenLevel=piece.awakenLevel;return out;}
function bl(){
  const levels=Aw.value,items=wl().filter(eq=>AWDB[eq.id]);
  return r(R,{children:[r(blOriginal,{}),r('h3',{children:'法宝觉醒 · 每件单独设置'}),
    items.length?r('div',{class:'elder-rows',children:items.flatMap(eq=>Array.from({length:ae.value[eq.id]||0},(_,copy)=>{
      const level=awLevel({awaken:levels},eq.id,copy),data=AWDB[eq.id];
      return r('div',{class:'elder-row',children:[r('span',{class:'name',children:eq.name+' · 第'+(copy+1)+'件'}),
        r('select',{'aria-label':eq.name+'第'+(copy+1)+'件觉醒等级',class:level?'elder-select on':'elder-select',value:String(level),disabled:data.maxLevel===0,onChange:event=>awSetCopy(eq.id,copy,Number(event.target.value)),children:Array.from({length:data.maxLevel+1},(_,lv)=>r('option',{value:String(lv),children:lv?'觉醒 '+lv:'未觉醒'},lv))}),
        r('span',{class:data.maxLevel===0?'warn small':'muted small',children:data.maxLevel===0?'官方快照暂无觉醒配置':level?Array.from({length:level},(_,i)=>'觉醒'+(i+1)+'：'+(data.levels[i+1]?.description||'')).join('；'):'此件未觉醒'})]},eq.id+':'+copy);
    }))}):r('p',{class:'muted small',children:'添加长老红宝后，可逐件选择觉醒等级。'}),
    r(v0,{children:'支持逐件觉醒 0–5，觉醒配置来自正式底表 2611031142 与先遣资源 2612051227 的天蓬、玉兔。四条邻接觉醒按游戏说明计分，待实测。技能升级按完整技能列表替换，不重复叠加旧值。同名红宝逐件设置；长老星级仍共享。新增法宝默认未觉醒；摆盘按每件实际等级计算，已选列表三围预览以第1件为准。缺少官方配置的等级不可选。'})]});
}
window.laozuLocal={talentReview:{read:()=>({innate:[...De.value],acquired:[...Ac.value]}),apply:({innate,acquired})=>{const validate=(value,normal,label)=>{if(value===undefined)return null;if(!Array.isArray(value)||value.slice(4).some(Boolean))throw Error(label+'最多四格');const result=normal(value);for(let i=0;i<value.length;i++)if((value[i]||0)!==(result[i]||0))throw Error(label+'包含未知或重复词条');return result;};const a=validate(innate,ar,'先天天赋'),b=validate(acquired,acValidate,'后天天赋');if(a)De.value=a;if(b)Ac.value=b;K();}},solverBlock:at,acquired:Ac,acquiredValidate:acValidate,acquiredMergeBase:acMergeBase,serialize:fa,savePlan:rs,loadPlan:vr,plans:f1,catalog:z,awakening:AWDB,awaken:Aw,score:Q1,compile:_n,Scoring:Mn,Layout:Fn,tableBuilder:kn,get workerSource(){return ra()},objective:We,save:K,load:Ia,validateAwaken:awValidate,effects:awEffects,level:awLevel,pieceLevel:awPieceLevel,candidateBuilder:Sn,snapshot:ia,restoreAwaken:awRestore,validatePieces:wa,restorePieces:pa,bookmark:gr,bookmarks:R1,validateLayout:Jn,holdings:ae,recognizeAwakening:awRecognizeBitmap,attachScreenshotAwakening:awAttachScreenshot,screenshotMetadata:awImportMetadata,screenshotAwaken:awImportAwaken,importSummary:Tt,importResult:v1,setScreenshotLevel:awSetScreenshotLevel};

stateUiReady=true;
if(typeof document!=="undefined"&&typeof window!=="undefined"&&typeof window.requestAnimationFrame==="function")stateUiInstallKeyboardViewport(document,window);
Object.assign(window.laozuLocal,{paintBoardResonance:paintCroppedBoardNumber,paintBoardElement:paintCroppedBoardElement,validateState:state=>stateUiNormalize(state),importState:stateUiImport,retrySave:stateUiSave,cancelSolve:stateUiCancelSolve,zeroWeightPolicy:stateUiZeroWeightPolicy,persistenceError:stateUiSaveError,solve:stateUiStartSolve});
window.laozuLocal.recognitionWorkerUrl=SCREENSHOT_RECOGNITION_WORKER_URL;window.laozuLocal.createRecognitionJob=startScreenshotRecognition;
const Dl=(t,e)=>{const s=a=>e.totals.find(n=>n.attr===a)?.value??0;return{score:t.score,pieces:t.pieces,atk:s(2001),def:s(2002),hp:s(2003),filledCells:t.filledCells,objectiveSnapshot:t.objectiveSnapshot}};'use strict';

// The detailed scorer builds display rows and discovers geometry. This kernel
// evaluates the same per-piece arithmetic for an already known neighbor count.
function createLocalPower(catalog, objective, groups, game) {
  const options=game.normalize(objective);
  const attrs=catalog.attrs, index=new Map(attrs.map((a,i)=>[a.id,i]));
  const basics=[2001,2002,2003], percentages=[2004,2005,2006];
  const acquired=game.acquired(options.acquiredTalentPicks);
  const percentIndex=percentages.map(id=>index.get(id));
  const basicIndex=basics.map(id=>index.get(id));
  const basicFor=new Map(basicIndex.map((i,k)=>[i,k]));
  const asBasic=new Map(percentages.map((p,k)=>[p,basics[k]]));
  const unit=attrs.map(a=>a.kind===2?.01:1);
  const custom=options.kind==='weighted';
  const product=custom&&options.mode==='product';
  const weights=attrs.map(a=>custom?options.weights?.[a.id]??a.nPower:a.nPower);
  const damage=index.get(2025),critical=index.get(2009),criticalDamage=index.get(2027);
  const n=groups.length;
  const profiles=groups.map(g=>{
    const e=g.e, accumulated=new Float64Array(attrs.length);
    for(const row of acquired)if((row.forms||[]).includes(e.weaponForm)){
      for(const effect of row.equipAdvancedEffects||[]){
        const i=index.get(effect.attr);if(i!==undefined)accumulated[i]+=effect.value;
      }
    }
    const star=game.star(e,options.elderStars?.[e.id]);
    const base=basics.map(id=>e.base.find(a=>a.attr===id)?.value??0);
    const bonus=basics.map(id=>(options.talents?.[e.weaponForm]?.[id]??0)/game.den+(g.fx.baseBonus[id]||0)/game.den);
    const targeted=groups.map(source=>{
      const values=new Float64Array(3),exclude=new Float64Array(3);
      for(const b of source.fx.globalBuffs){
        if(!game.applies(b,e))continue;
        const k=basics.indexOf(asBasic.get(b.attr)??b.attr);
        if(k<0)continue;
        values[k]+=b.value;
        if(b.excludeSource&&source===g)exclude[k]+=b.value;
      }
      return {values,exclude};
    });
    const effects=donor=>{
      const vector=new Map();
      function add(skills,scope,element){
        for(const skill of skills)if(skill.scope===scope&&skill.elementMask&(1<<element)){
          for(const b of skill.buffs){
            const i=index.get(b.attr);if(i!==undefined)vector.set(i,(vector.get(i)??0)+b.value);
          }
        }
      }
      add(g.skills,'self',donor.e.element);
      add(donor.skills,'adjacent',e.element);
      return Array.from(vector);
    };
    const digits=g.digits.map(d=>effects(groups[d.donors[0]]));
    return {star,base,bonus,accumulated,targeted,digits};
  });

  return function fill(group, counts, value, quantity, guard, cap){
    const profile=profiles[group.i];
    const received=new Float64Array(3),active=profile.accumulated.slice(),local=new Float64Array(3);
    for(let i=0;i<n;i++){
      const {values,exclude}=profile.targeted[i];
      for(let k=0;k<3;k++)received[k]+=values[k]*counts[i]-exclude[k];
    }
    function evaluate(){
      for(let k=0;k<3;k++){
        const extra=(received[k]+(active[percentIndex[k]]||0))/game.den, adjustment=profile.bonus[k]+extra;
        local[k]=profile.star||adjustment?game.base(profile.base[k],1+profile.star,adjustment):profile.base[k];
      }
      let total=0;
      if(product){
        const chance=Math.min(1,Math.max(0,(options.critRate??0)+active[critical]/game.den));
        total=weights[basicIndex[0]]*(local[0]*(1+active[damage]/game.den)*
          (1+chance*(options.productBaseCritMultiplier-1+active[criticalDamage]/game.den)));
      }
      for(let i=0;i<attrs.length;i++){
        if(product&&(i===basicIndex[0]||i===damage||i===critical||i===criticalDamage))continue;
        const k=basicFor.get(i);
        total+=(k===undefined?active[i]:local[k])*unit[i]*weights[i];
      }
      return total;
    }
    let calls=0;
    function visit(d,code,total){
      if(d===group.digits.length){
        if((calls++&255)===0)guard();
        value[code]=evaluate();
        quantity[code]=total;
        return;
      }
      const {step,donors}=group.digits[d],changes=profile.digits[d];
      const count=Math.min(cap-total,donors.reduce((sum,j)=>sum+counts[j]-Number(j===group.i),0));
      visit(d+1,code,total);
      for(let k=1;k<=count;k++){
        for(const [a,v] of changes)active[a]+=v;
        visit(d+1,code+k*step,total+k);
      }
      for(const [a,v] of changes)active[a]-=count*v;
    }
    visit(0,0,0);
  };
}

self.exactAPI={...window.laozuLocal,createLocalPower:(catalog,objective,groups)=>createLocalPower(catalog,objective,groups,{normalize:acOptions,acquired:acRows,star:_t,base:awBaseAttribute,applies:awGlobalMatches,den:de})};})();
'use strict';

(function(root){
  const active=o=>o.kind==='weighted'||o.fillBonus>0;
  const filled=pieces=>pieces.reduce((n,p)=>n+p.cells.length,0);
  const order=(a,b)=>a.equipId-b.equipId||(a.awakenLevel??0)-(b.awakenLevel??0)||Math.min(...a.cells)-Math.min(...b.cells);
  function score(api,pieces,objective){
    const d=api.score(api.catalog,pieces,objective);
    return objective.kind==='weighted'?d.weightedTotal:d.powerTotal;
  }
  function better(isFill,a,b){
    return !b||((isFill&&a.filledCells!==b.filledCells)?a.filledCells>b.filledCells:a.score>b.score);
  }
  function ticks(model,score,cells){
    return Math.floor(score*model.scale)+cells*(model.ranking?.stride??0);
  }
  function bound(model,t){
    const stride=model.ranking.stride;
    if(!stride)return {filledCells:null,score:t/model.scale};
    const reached=Math.floor(t/stride);
    return reached>model.capacity?{filledCells:model.capacity,score:(stride-1)/model.scale}:
      {filledCells:reached,score:(t-reached*stride)/model.scale};
  }
  function encode(model,isFill){
    if(!model.states?.length||model.states.length>64)return null;
    const {groups,states}=model, full=states.at(-1).tables;
    const tops=full.map(row=>row.reduce((best,x)=>Math.max(best,x??0),0));
    const sum=tops.reduce((n,v,i)=>n+v*groups[i].slots.length,0);
    if(!Number.isFinite(sum)||sum<0)return null;
    // Keep integer LP certificate arithmetic comfortably below int64 limits.
    const count=model.stock.length, priorityRange=isFill?model.capacity+1:1;
    const scale=2**Math.min(26,Math.floor(Math.log2(2**48/(Math.max(sum,1)*priorityRange))));
    if(!(scale>0))return null;
    const rounded=states.some(s=>s.tables.some(t=>t?.some(x=>x!==null&&!Number.isSafeInteger(x*scale))));
    // One additional tick per positive term covers the rounding of the
    // detailed scorer's double additions after scaling to below 2^49.
    const ceiling=x=>rounded&&x>0?Math.ceil(x*scale)+1:x*scale;
    const rawUpper=tops.reduce((n,v,i)=>n+ceiling(v)*groups[i].slots.length,0);
    const stride=isFill?rawUpper+1:0,rootTicks=rawUpper+model.capacity*stride;
    if(!Number.isSafeInteger(rootTicks)||rootTicks>=2**49||count===0)return null;
    const ranks=states.map(s=>({aura:s.aura,tables:s.tables.map((table,i)=>table?.map(x=>
      x===null?null:ceiling(x)+stride*groups[i].area)??null)}));
    return {...model,scale,states:ranks,rawTables:rounded?states.map(s=>s.tables):undefined,
      ranking:{stride,rounded,rootTicks}};
  }
  function modelValue(model,pieces){
    const groupBy=new Map(model.groups.map(g=>[g.equipId+'/'+g.level,g]));
    const ordered=pieces.slice().sort(order).map(p=>({cells:p.cells,g:groupBy.get(p.equipId+'/'+(p.awakenLevel??0))}));
    const counts=new Uint8Array(model.groups.length);
    for(const p of ordered)counts[p.g.i]++;
    const env=model.states.findIndex(s=>s.aura.every((n,i)=>n===counts[model.auras[i]]));
    const stride=model.ranking.stride,tables=model.rawTables?.[env]??model.states[env].tables;
    const near=(a,b)=>a.some(c=>b.some(d=>Math.abs(Math.floor(c/7)-Math.floor(d/7))+Math.abs(c%7-d%7)===1));
    let result=0;
    for(const p of ordered){
      let code=0;
      for(const q of ordered)if(p!==q&&near(p.cells,q.cells))code+=p.g.steps[q.g.i];
      const local=tables[p.g.i][code];
      if(!Number.isFinite(local))throw Error('invalid verified objective star');
      result+=model.rawTables?local:(local-stride*p.g.area)/model.scale;
    }
    return result;
  }

  const api={active,filled,order,score,better,ticks,bound,encode,modelValue};
  if(typeof module==='object')module.exports=api;
  else root.objectiveSearch=api;
})(globalThis);

'use strict';

(function(root){
  // An anytime search for profiles outside the tabulated exact model. The
  // incumbent and every proposed edit use the web's real objective and rules.
  root.runObjectiveRefinement=function(api,request,options){
    const start=performance.now(),deadline=start+options.timeLimitMs;
    const rank=root.objectiveSearch,isFill=request.objective.fillBonus>0;
    const blocked=new Set(request.board.blocked),{rows,cols}=request.board;
    const equips=new Map(api.catalog.equips.map(e=>[e.id,e]));
    const shapes=new Map(api.catalog.shapes.map(s=>[s.id,s.cells]));
    const signatures=new Map(), slots=[];
    const bestOf=ps=>({score:rank.score(api,ps.slice().sort(rank.order),request.objective),pieces:ps,filledCells:rank.filled(ps)});
    let best=bestOf(options.incumbentPieces??[]),nodes=0,at=0;
    const report=()=>({best,status:'timeout',reason:'限时目标重排',upperBound:null,nodes,wallMs:performance.now()-start});
    function promote(value){
      if(!rank.better(isFill,value,best))return;
      best=value;options.onBest?.(value);
    }
    for(const h of request.holdings){
      const e=equips.get(h.equipId),shape=shapes.get(e.shapeId),points=[];
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
        if(shape.some(([r,c])=>y+r<0||x+c<0||y+r>=rows||x+c>=cols||blocked.has(7*(y+r)+x+c)))continue;
        points.push(shape.map(([r,c])=>7*(y+r)+x+c).sort((a,b)=>a-b));
      }
      if(!points.length)continue;
      for(let i=0;i<h.count&&performance.now()<deadline;i++){
        const level=api.level(request.objective,e.id,i),profile=e.id+'/'+level;
        let data=signatures.get(profile);
        if(!data){
          const piece={equipId:e.id,copyIndex:i,awakenLevel:level,cells:points[0]};
          data={count:0,score:rank.score(api,[piece],request.objective)};signatures.set(profile,data);
        }
        if(data.count>=Math.floor((rows*cols-blocked.size)/shape.length))continue;
        data.count++;
        slots.push({equipId:e.id,copyIndex:i,awakenLevel:level,points,value:data.score,area:shape.length});
      }
      if(performance.now()>=deadline)break;
    }
    let seed=((request.seed??1)+123987*(1+(options.part??0)))>>>0||1;
    const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;};
    function improve(seedPieces){
      const occupied=new Set(seedPieces.flatMap(p=>p.cells)),used=new Set(seedPieces.map(p=>p.equipId+'/'+p.copyIndex));
      const arrangement=seedPieces.slice();
      const priorities=slots.map(s=>({s,priority:(at%3===0?s.area:at%3===1?s.value/s.area:s.value)*(at===0?1:.4+random())}));
      priorities.sort((a,b)=>b.priority-a.priority);
      for(const {s} of priorities){
        if(performance.now()>=deadline)break;
        if(used.has(s.equipId+'/'+s.copyIndex))continue;
        const start=at===0?0:Math.floor(random()*s.points.length);
        const legal=[];
        for(let j=0;j<s.points.length;j++){
          const cells=s.points[(j+start)%s.points.length];
          if(cells.every(c=>!occupied.has(c)))legal.push(cells);
          if(legal.length===3)break;
        }
        let leader=null,selected=null;
        for(const cells of legal){
          if(performance.now()>=deadline)break;
          const {equipId,copyIndex,awakenLevel}=s, p={equipId,copyIndex,awakenLevel,cells};
          const candidate=bestOf([...arrangement,p]);nodes++;
          if(rank.better(isFill,candidate,leader)){leader=candidate;selected=p;}
        }
        if(selected){arrangement.push(selected);for(const c of selected.cells)occupied.add(c);promote(leader);}
      }
    }
    do{
      const live=options.pull?.();if(live)promote(bestOf(live));
      const retained=at%5===0?[]:best.pieces.filter(()=>random()>.22);
      improve(retained);at++;
    }while(!options.initialOnly&&slots.length&&performance.now()<deadline);
    return report();
  };
})(globalThis);

'use strict';

// Optional-inventory, score-first benchmark for the nonnegative web nPower
// model. Every local numerical score comes from the supplied official build.
(function(root) {
  const SCALE=67108864;
  function pop(x) {
    x-=x>>>1&0x55555555;
    x=(x&0x33333333)+(x>>>2&0x33333333);
    return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24;
  }
  function prep(api,request) {
    const byEquip=new Map(api.catalog.equips.map(x=>[x.id,x]));
    const byShape=new Map(api.catalog.shapes.map(x=>[x.id,x]));
    const bySkill=new Map(api.catalog.skills.map(x=>[x.id,x]));
    const groups=[],byProfile=new Map(),copies=new Map(),stock=[];
    const board=request.board,blocked=new Set(board.blocked);
    const cell=(y,x)=>y*7+x;
    const usable=(y,x)=>y>=0&&x>=0&&y<board.rows&&x<board.cols&&!blocked.has(cell(y,x));
    let blockedLo=-1,blockedHi=1023,capacity=0;
    for(let y=0;y<board.rows;y++)for(let x=0;x<board.cols;x++)if(usable(y,x)){
      const c=cell(y,x);capacity++;
      if(c<32)blockedLo&=~(1<<c);else blockedHi&=~(1<<(c-32));
    }
    for(const h of request.holdings)for(let j=0;j<h.count;j++){
      const e=byEquip.get(h.equipId), copy=copies.get(e.id)||0;copies.set(e.id,copy+1);
      const level=api.level(request.objective,e.id,copy),key=e.id+'/'+level;
      let g=byProfile.get(key);
      if(!g){
        const fx=api.effects(e,level),skills=Array.from(new Set(fx.skillIds??e.skillIds),id=>bySkill.get(id));
        g={i:groups.length,e,fx,level,skills,shape:byShape.get(e.shapeId),slots:[],positions:[],cap:0};
        groups.push(g);byProfile.set(key,g);
      }
      g.slots.push(stock.length);
      stock.push({equipId:e.id,copyIndex:copy,awakenLevel:level,name:e.name,tier:e.tier,element:e.element,shapeId:e.shapeId});
    }
    const n=groups.length,locations=[],byFirst=Array.from({length:42},()=>[]);
    const geometry=[],byFootprint=new Map(),shapeFirst=Array.from({length:42},()=>[]);
    for(const g of groups){
      g.area=g.shape.cells.length;
      const key=JSON.stringify(Array.from(g.shape.cells,v=>Array.from(v)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]));
      const known=byFootprint.get(key);
      if(known===undefined){g.geometric=geometry.length;byFootprint.set(key,g.geometric);geometry.push({stock:0,area:g.area});}
      else g.geometric=known;
      geometry[g.geometric].stock+=g.slots.length;
      for(let y=0;y<board.rows;y++)for(let x=0;x<board.cols;x++){
        const coords=g.shape.cells.map(([dy,dx])=>[y+dy,x+dx]);
        if(!coords.every(([r,c])=>usable(r,c)))continue;
        const cells=coords.map(([r,c])=>cell(r,c)).sort((a,b)=>a-b),adj=new Set();
        let lo=0,hi=0,nlo=0,nhi=0;
        for(const [r,c] of coords){
          if(usable(r-1,c))adj.add(cell(r-1,c));if(usable(r+1,c))adj.add(cell(r+1,c));
          if(usable(r,c-1))adj.add(cell(r,c-1));if(usable(r,c+1))adj.add(cell(r,c+1));
        }
        for(const c of cells){adj.delete(c);if(c<32)lo|=1<<c;else hi|=1<<(c-32);}
        for(const c of adj){if(c<32)nlo|=1<<c;else nhi|=1<<(c-32);}
        const p={i:locations.length,g:g.i,geometric:g.geometric,cells,lo,hi,nlo,nhi};
        locations.push(p);byFirst[cells[0]].push(p);g.positions.push(p);g.cap=Math.max(g.cap,adj.size);
        if(known===undefined)shapeFirst[cells[0]].push(p);
      }
    }
    // One mixed-radix digit per distinct directed integer effect vector.
    for(const t of groups){
      const cls=new Map();
      t.step=new Float64Array(n);t.digits=[];
      for(const d of groups){
        const attrs=new Map();
        const add=(s,flag,element)=>{
          if(s.scope!==flag||!(s.elementMask&(1<<element)))return;
          for(const b of s.buffs)attrs.set(b.attr,(attrs.get(b.attr)||0)+b.value);
        };
        for(const s of t.skills)add(s,'self',d.e.element);
        for(const s of d.skills)add(s,'adjacent',t.e.element);
        const k=JSON.stringify([...attrs].filter(x=>x[1]!==0).sort((a,b)=>a[0]-b[0]));
        if(k==='[]')continue;
        if(!cls.has(k))cls.set(k,[]);
        cls.get(k).push(d.i);
      }
      let radix=1;
      for(const donors of cls.values()){
        const count=donors.reduce((tot,d)=>tot+groups[d].slots.length-(d===t.i?1:0),0);
        if(!count)continue;
        for(const d of donors)t.step[d]=radix;
        t.digits.push({step:radix,donors,count});radix*=count+1;
      }
      t.radix=radix;
    }
    for(const p of locations){
      p.touching=groups.map(g=>g.positions.filter(q=>!(p.lo&q.lo)&&!(p.hi&q.hi)&&((p.nlo&q.lo)||(p.nhi&q.hi))));
      p.domains=groups.map(g=>{
        let freeLo=0,freeHi=0,touchLo=0,touchHi=0;
        for(let i=0;i<g.positions.length;i++){
          const q=g.positions[i];
          if((p.lo&q.lo)||(p.hi&q.hi))continue;
          if(i<32)freeLo|=1<<i;else freeHi|=1<<(i-32);
          if((p.nlo&q.lo)||(p.nhi&q.hi)) {
            if(i<32)touchLo|=1<<i;else touchHi|=1<<(i-32);
          }
        }
        return {freeLo,freeHi,touchLo,touchHi};
      });
    }
    for(const ps of shapeFirst)ps.sort((a,b)=>b.cells.length-a.cells.length);
    return {groups,stock,n,board,locations,byFirst,blockedLo,blockedHi,capacity,geometry,shapeFirst};
  }

  // Joint upper on two receivers: a physical third donor can add both
  // rewards only if one of its legal anchors actually touches both. Other
  // donors may overlap each other in this relaxation, preserving its direction.
  function coupledUpper(m,sel,env,individual,upper,guard) {
    const {groups,n}=m,candidates=[];
    for(const g of groups)if(sel[g.i]){
      const gain=individual[g.i]-env.tables[g.i].value[0];if(!gain)continue;
      for(let j=0;j<Math.min(2,sel[g.i]);j++)candidates.push({g,gain,copy:j});
    }
    candidates.sort((a,b)=>b.gain-a.gain||a.g.i-b.g.i||a.copy-b.copy);
    const pairs=[],seen=new Map(),keep=Math.min(4,candidates.length);
    for(let a=0;a<keep;a++)for(let b=a+1;b<keep;b++){
      const t=candidates[a].g,u=candidates[b].g,A=env.tables[t.i],B=env.tables[u.i];
      const identity=Math.min(t.i,u.i)*n+Math.max(t.i,u.i),separate=individual[t.i]+individual[u.i];
      let maximum=seen.get(identity);
      if(maximum===undefined){
        maximum=-Infinity;
        for(let pi=0;pi<t.positions.length;pi++){
          if((pi&7)===0)guard();
          const p=t.positions[pi];
          for(let qi=t===u?pi+1:0;qi<u.positions.length;qi++){
            const q=u.positions[qi];if((p.lo&q.lo)||(p.hi&q.hi))continue;
            const touches=(p.nlo&q.lo)||(p.nhi&q.hi);
            const start1=touches?t.step[u.i]:0,start2=touches?u.step[t.i]:0;
            let code1=start1,code2=start2,bound=A.value[start1]+B.value[start2];
            for(let d=0;d<n;d++){
              const count=sel[d]-(d===t.i?1:0)-(d===u.i?1:0);if(count<=0||!t.step[d]&&!u.step[d])continue;
              const f1=p.domains[d],f2=q.domains[d];
              const both=pop(f1.touchLo&f2.touchLo)+pop(f1.touchHi&f2.touchHi);
              const from1=pop(f1.touchLo&f2.freeLo)+pop(f1.touchHi&f2.freeHi);
              const from2=pop(f2.touchLo&f1.freeLo)+pop(f2.touchHi&f1.freeHi);
              code1+=Math.min(count,from1)*t.step[d];code2+=Math.min(count,from2)*u.step[d];
              const w1=A.marginals[d],w2=B.marginals[d];
              const k=Math.min(both,count);
              bound+=k*(w1+w2);
              let left=count-k;
              const hi=w1>=w2?from1:from2,lo=w1>=w2?from2:from1;
              const first=Math.min(left,hi-both);left-=first;
              bound+=first*Math.max(w1,w2)+Math.min(left,lo-both)*Math.min(w1,w2);
            }
            const d1=Math.min(t.cap,A.quantity[start1]+pop(p.nlo&~q.lo)+pop(p.nhi&~q.hi));
            const d2=Math.min(u.cap,B.quantity[start2]+pop(q.nlo&~p.lo)+pop(q.nhi&~p.hi));
            const independentHere=A.atMost[d1][code1]+B.atMost[d2][code2];
            if(!Number.isSafeInteger(bound))bound=Infinity;
            maximum=Math.max(maximum,Math.min(bound,independentHere));
            if(maximum>=separate)break;
          }
          if(maximum>=separate)break;
        }
        seen.set(identity,maximum);
      }
      if(maximum===-Infinity)return -Infinity;
      pairs.push({a,b,loss:Math.max(0,separate-maximum)});
    }
    // Losses for disjoint physical receivers may be combined.
    let loss=0;
    for(let x=0;x<pairs.length;x++){
      const p=pairs[x];loss=Math.max(loss,p.loss);
      for(let y=x+1;y<pairs.length;y++){
        const q=pairs[y];
        if(p.a!==q.a&&p.a!==q.b&&p.b!==q.a&&p.b!==q.b)loss=Math.max(loss,p.loss+q.loss);
      }
    }
    return upper-loss;
  }

  // Relax the full game to a single receiver and its useful immediate donors.
  // A signature is removed only if non-overlapping physical donor placements
  // fail for every legal receiver coordinate. A clipped search leaves it allowed.
  function starRelaxation(m,out,deadline) {
    const totalStart=performance.now();
    const allowed=m.groups.map(g=>new Uint8Array(g.radix).fill(1));
    out.starNodes=0;out.starChecks=0;out.starExcluded=0;
    for(const g of [...m.groups].sort((a,b)=>b.slots.length-a.slots.length)){
      if(performance.now()>=deadline||!g.digits.length||g.radix>1800)continue;
      const cls=new Int16Array(m.n).fill(-1);
      g.digits.forEach((d,index)=>{for(const j of d.donors)cls[j]=index;});
      const donors=[],tags=new Map();
      for(const other of m.groups){
        const d=cls[other.i],cap=other.slots.length-(other===g?1:0);
        if(d<0||cap<=0)continue;
        const name=d+'/'+other.geometric;
        if(!tags.has(name)){tags.set(name,donors.length);donors.push({d,group:other.i,cap:0});}
        donors[tags.get(name)].cap+=cap;
      }
      const anchors=g.positions.map(p=>{
        const cells=[];
        for(let c=0;c<42;c++)if(c<32?(p.nlo&(1<<c)):(p.nhi&(1<<(c-32))))cells.push(c);
        const byFirst=Array.from({length:cells.length},()=>[]);
        for(let t=0;t<donors.length;t++)for(const q of p.touching[donors[t].group]){
          let mask=0;
          for(let j=0;j<cells.length;j++){
            const c=cells[j];
            if(c<32?(q.lo&(1<<c)):(q.hi&(1<<(c-32))))mask|=1<<j;
          }
          if(mask)byFirst[31-Math.clz32(mask&-mask)].push({d:donors[t].d,t,mask,lo:q.lo,hi:q.hi,size:q.cells.length});
        }
        for(const row of byFirst)row.sort((a,b)=>a.size-b.size);
        return {byFirst,count:cells.length};
      }).sort((a,b)=>b.count-a.count);
      if(anchors.some(a=>a.count>29))continue;
      const largest=g.digits.reduce((j,d,i)=>d.count>g.digits[j].count?i:j,0);
      const demand=new Uint8Array(g.digits.length);
      let stop=false;
      const budgetStart=out.starNodes;
      function possible(count){
        out.starChecks++;
        // A local node limit can only weaken the upper, never strengthen it.
        const limit=Math.min(budgetStart+220000,out.starNodes+45000);
        for(const a of anchors){
          if(a.count<count)break;
          const used=new Uint8Array(donors.length);
          function visit(bits,lo,hi,left){
            if(!left)return true;
            if(++out.starNodes>limit){if(out.starNodes>budgetStart+220000)stop=true;return null;}
            if((out.starNodes&1023)===0&&performance.now()>=deadline){stop=true;return null;}
            if(pop(bits)<left)return false;
            const b=bits&-bits;
            for(const q of a.byFirst[31-Math.clz32(b)]){
              if(!demand[q.d]||used[q.t]>=donors[q.t].cap||(q.lo&lo)||(q.hi&hi)||(q.mask&~bits))continue;
              demand[q.d]--;used[q.t]++;
              const ok=visit(bits&~q.mask,lo|q.lo,hi|q.hi,left-1);
              demand[q.d]++;used[q.t]--;
              if(ok!==false)return ok;
            }
            return visit(bits&~b,lo,hi,left);
          }
          const status=visit((1<<a.count)-1,0,0,count);
          if(status!==false)return status;
        }
        return false;
      }
      function fix(i,key,sum){
        if(stop||sum>g.cap)return;
        if(i<g.digits.length){
          if(i===largest){fix(i+1,key,sum);return;}
          const d=g.digits[i];
          for(let k=0;k<=d.count&&!stop;k++){demand[i]=k;fix(i+1,key+k*d.step,sum+k);}
          return;
        }
        const d=g.digits[largest];let lo=-1,hi=Math.min(d.count,g.cap-sum);
        while(lo<hi&&!stop){
          const mid=Math.ceil((lo+hi)/2);demand[largest]=mid;
          const ok=possible(mid+sum);
          if(ok===null)break;
          if(ok)lo=mid;else hi=mid-1;
        }
        for(let k=hi+1;k<=d.count;k++){const at=key+k*d.step;if(allowed[g.i][at]){allowed[g.i][at]=0;out.starExcluded++;}}
      }
      fix(0,0,0);
    }
    out.starMs=performance.now()-totalStart;
    return allowed;
  }

  function runSubsetBound(api,request,options={}) {
    const start=performance.now(),deadline=start+(options.timeLimitMs??20000);
    const out={method:'subset-frontier',status:'unsupported',reason:null,firstBestMs:0,wallMs:0,upperBound:null,
      best:{score:0,filledCells:0,pieces:[]},events:[{ms:0,filled:0,score:0}],nodes:0,pruned:0,
      dominated:0,geometryPruned:0,geometryChecks:0,subsetCount:0,searchedSubsets:0,boundedSubsets:0,sourceScoreCalls:0,environments:0,finishedSubsets:0};

    const raw=options.exportModel&&options.rawObjective;
    const sourceField=raw&&request.objective.kind==='weighted'?'weightedScore':'powerScore';
    const convert=v=>{if(!raw)return ticks(v);if(!Number.isFinite(v)||v<0)fail('invalid objective score range');return v;};
    let incumbent=0,remainingUpper=null;
    const fail=reason=>{const e=Error(reason);e.kind='unsupported';throw e;};
    let adopt=()=>{};
    const guard=()=>{if(performance.now()>=deadline){const e=Error('time budget');e.kind='timeout';throw e;}adopt();};
    const finish=(status,reason)=>{out.status=status;out.reason=reason;out.wallMs=performance.now()-start;
      out.upperBound=status==='optimal'?out.best.score:remainingUpper===null?null:Math.max(out.best.score,remainingUpper/SCALE);
      return out;};
    function native(ps){out.sourceScoreCalls++;return api.score(api.catalog,ps,request.objective);}
    function ticks(v){const t=v*SCALE;if(!Number.isSafeInteger(t)||t<0)fail('nonintegral exact nPower grid');return t;}
    const record=ps=>{
      const score=native(ps).powerTotal,v=ticks(score);
      if(v<=incumbent)return;
      incumbent=v;out.best={score,filledCells:ps.reduce((n,p)=>n+p.cells.length,0),pieces:ps.map(p=>({...p,cells:Array.from(p.cells)}))};
      out.firstBestMs=performance.now()-start;out.events.push({ms:out.firstBestMs,filled:out.best.filledCells,score});
      options.onBest?.(out.best);
    };
    try{
      if(!raw&&(request.objective.kind!=='power'||request.objective.fillBonus>0))fail('score-first web nPower required');
      if(api.catalog.attrs.some(a=>!Number.isFinite(a.nPower)||a.nPower<0))fail('signed objective');
      if(raw&&request.holdings.reduce((n,h)=>n+h.count,0)>31)fail('库存超出精确表范围，按当前目标重排');
      const m=prep(api,request),{groups,stock,n,byFirst}=m;
      const parts=options.parts??1,part=options.part??0;out.partition={part,parts};
      if(!Number.isInteger(parts)||parts<1||part<0||part>=parts)throw Error('Invalid inventory partition');
      if(n>20||stock.length>31)fail('inventory exceeds supplementary search range');
      if(groups.some(g=>g.skills.some(s=>!s||!['self','adjacent'].includes(s.scope)||
          s.buffs.some(b=>!Number.isSafeInteger(b.value)||b.value<0||b.value>1e8))||
          g.fx.globalBuffs.some(b=>!Number.isSafeInteger(b.value)||b.value<0||b.value>1e8)||
          g.e.base.some(a=>!Number.isSafeInteger(a.value)||a.value<0||a.value>4194304)))fail('unsupported signed or nonintegral scoring rule');
      // Even when preprocessing is interrupted, the fictitious common edge
      // makes every item touch every other positive donor for a safe ceiling.
      if(!raw){remainingUpper=ticks(native(stock.map(s=>({...s,cells:[0,1]}))).powerTotal);options.onBound?.(remainingUpper/SCALE);}
      function take(ps){if(ps?.length){if(api.validateLayout(ps,request.board,request.holdings).length)throw Error('Invalid live incumbent');record(ps);}}
      if(!raw){take(options.incumbentPieces);adopt=()=>take(options.pull?.());}
      const forceDots=groups.every(g=>(g.e.elder?.starBonus??[]).every(row=>row[1]>=0))&&
        groups.reduce((v,g)=>v+g.slots.length*g.area,0)<=m.capacity;
      // A deterministic valid layout before any environment construction.
      {
        let lo=m.blockedLo,hi=m.blockedHi;const sl=[];
        for(const g of [...groups].sort((a,b)=>b.area-a.area||a.i-b.i)){
          for(const s of g.slots){
            const p=g.positions.find(p=>!(p.lo&lo)&&!(p.hi&hi));if(!p)break;
            lo|=p.lo;hi|=p.hi;sl.push([s,p]);
          }
        }
        if(!raw)record(sl.sort((a,b)=>a[0]-b[0]).map(([s,p])=>({...stock[s],cells:p.cells})));
      }
      if(groups.some(g=>g.radix>12000))fail('too many distinct neighbor combinations');
      const counts=Uint8Array.from(groups,g=>g.slots.length),aura=groups.filter(g=>g.fx.globalBuffs.length);
      const starTime=Math.min(1250,(options.timeLimitMs??20000)*0.10);
      const starAllowed=options.exportModel?groups.map(g=>new Uint8Array(g.radix).fill(1)):
        starRelaxation(m,out,Math.min(deadline,performance.now()+starTime));
      const numberSystems=[];let combinations=1;
      for(const g of groups){numberSystems.push(combinations);combinations*=g.slots.length+1;}
      if(!Number.isSafeInteger(combinations)||combinations>800000)fail('too many inventory multisets');
      
      const scene=stock.map(s=>({...s,cells:[41]}));
      const localPower=options.settings?.originalPower?null:api.createLocalPower?.(api.catalog,request.objective,groups);

      const cache=new Map();

      function environment(selected){
        const identity=aura.map(g=>selected[g.i]).join(',');
        if(cache.has(identity))return cache.get(identity);
        guard();out.environments++;
        const available=groups.map(g=>g.fx.globalBuffs.length?g.slots.slice(0,selected[g.i]):g.slots);
        const chosen=available.flat().sort((a,b)=>a-b), synt=chosen.map(s=>scene[s]),pos=new Map(chosen.map((s,i)=>[s,i]));
        const liveCounts=available.map(g=>g.length);
        const tables=groups.map(g=>{
          if(!available[g.i].length)return null;
          const ref=available[g.i][0],slot=pos.get(ref);
          for(const p of synt)p.cells=[41];
          scene[ref].cells=[0];
          const digits=g.digits.map(d=>({...d,aliases:d.donors.flatMap(id=>available[id]).filter(s=>s!==ref)}));
          const value=new Float64Array(g.radix).fill(NaN),quantity=new Uint8Array(g.radix);
          function query(i,code,total){
            if(i===digits.length){
              if((out.sourceScoreCalls&63)===0)guard();
              value[code]=convert(native(synt).pieces[slot][sourceField]);quantity[code]=total;return;
            }
            const d=digits[i];for(const id of d.aliases)scene[id].cells=[41];
            query(i+1,code,total);
            for(let k=0;k<d.aliases.length;k++){scene[d.aliases[k]].cells=[1];query(i+1,code+(k+1)*d.step,total+k+1);}
            for(const id of d.aliases)scene[id].cells=[41];
          }

          if(localPower){
            localPower(g,liveCounts,value,quantity,guard,options.exportModel?g.cap:Infinity);
            for(let k=0;k<value.length;k++)if(Number.isFinite(value[k]))value[k]=convert(value[k]);
            // Each aura environment checks independent canonical star samples.
            auditStar(0);
            for(const d of digits)if(d.aliases.length&&Number.isFinite(value[d.step]))auditStar(d.step);
            let edgeCode=0;for(const d of digits)edgeCode+=d.aliases.length*d.step;
            if(edgeCode&&Number.isFinite(value[edgeCode]))auditStar(edgeCode);
          }else query(0,0,0);
          function auditStar(code){
            for(const d of digits){const k=Math.floor(code/d.step)%(d.count+1);
              for(const [i,alias] of d.aliases.entries())scene[alias].cells=i<k?[1]:[41];}
            if(value[code]!==convert(native(synt).pieces[slot][sourceField]))throw Error('recompiled local score disagrees with board scorer');
          }

          let affine=true,peak=0;
          const marginals=new Float64Array(n);
          for(let s=0;s<value.length;s++)if(Number.isFinite(value[s])){
            let linear=value[0];
            for(const d of digits){const q=Math.floor(s/d.step)%(d.count+1);
              if(q){
                if(value[s]<value[s-d.step])fail('nonmonotone local score');
                linear+=(value[d.step]-value[0])*q;
                const change=value[s]-value[s-d.step];
                for(const j of d.donors)marginals[j]=Math.max(marginals[j],change);
              }
            }
            affine=affine&&linear===value[s];peak=Math.max(peak,value[s]);
          }
          if(options.exportModel&&localPower)return {value,quantity,peak};
          const atMost=[value];
          // Reindex first, then tighten each signature by removing one of
          // its nonzero digits until at most cap effective neighbors remain.
          for(let k=0;k<=g.cap;k++){
            const v=new Float64Array(g.radix);
            for(let s=0;s<value.length;s++){
              if(!Number.isFinite(value[s]))continue;
              if(quantity[s]<=k&&starAllowed[g.i][s]){v[s]=value[s];continue;}
              let high=0;for(const d of digits)if(Math.floor(s/d.step)%(d.count+1))high=Math.max(high,v[s-d.step]);
              v[s]=high;
            }
            atMost[k]=v;
          }
          return {value,quantity,atMost,affine,peak,marginals};
        });
        const u=tables.reduce((total,t,i)=>total+(t?t.peak*available[i].length:0),0);
        if(!raw&&!Number.isSafeInteger(u))fail('power sum exceeds exact integer grid');
        const result={tables};cache.set(identity,result);return result;
      }
      if(options.exportModel){
        const states=[],active=counts.slice();
        function collect(k){
          if(k<aura.length){
            const g=aura[k];
            for(let value=0;value<=counts[g.i];value++){active[g.i]=value;collect(k+1);}
            return;
          }
          const env=environment(active);
          states.push({aura:aura.map(g=>active[g.i]),tables:env.tables.map((t,i)=>t?Array.from(t.value,(v,j)=>Number.isFinite(v)&&t.quantity[j]<=groups[i].cap?v:null):null)});
        }
        collect(0);
        return {scale:SCALE,board:request.board,stock,capacity:m.capacity,forceDots,
          groups:groups.map(g=>({i:g.i,equipId:g.e.id,level:g.level,slots:g.slots,area:g.area,digits:g.digits,
            steps:Array.from(g.step),cap:g.cap,poses:g.positions.map(p=>p.cells)})),auras:aura.map(g=>g.i),states};
      }
      
      const optimistic=environment(counts);
      const dominatedBy=!aura.length&&!options.settings?.disableDominance&&root.findSafeReplacements?
        root.findSafeReplacements(m,optimistic,guard):null;
      const constraints=Array.from({length:n},()=>[]);
      if(dominatedBy)for(let a=0;a<n;a++)for(const b of dominatedBy[a]){
        constraints[Math.max(a,b)].push([a,b]);
      }

      const contact=options.contactBounds?root.powerContactRelaxation(m,optimistic,guard):null;
      function subsetUpper(sel,env,individual){
        let total=0;
        for(const g of groups)if(sel[g.i]){
          let code=-g.step[g.i];
          for(let j=0;j<n;j++)code+=sel[j]*g.step[j];
          const v=env.tables[g.i].atMost[g.cap][code];
          if(!Number.isSafeInteger(v))throw Error('Invalid subset score bound');
          if(individual)individual[g.i]=v;
          total+=v*sel[g.i];
        }
        return total;
      }
      remainingUpper=subsetUpper(counts,optimistic);
      options.onBound?.(remainingUpper/SCALE);
      if(!Number.isSafeInteger(remainingUpper))fail('upper outside exact grid');
      const tasks=[],selection=new Uint8Array(n);
      function combinationsOf(i,area,key){
        if(i===n){
          out.subsetCount++;
          if((out.subsetCount&511)===0)guard();
          let upper=subsetUpper(selection,optimistic);
          if(contact&&upper>incumbent)upper=Math.min(upper,contact.fast(selection));
          let rootParts=1;
          if(contact&&parts>1){
            let dots=0,large=0;
            for(const g of groups){if(g.area===1)dots+=selection[g.i];else large+=selection[g.i];}
            if(dots>0&&dots<30&&large>0&&large<=14)rootParts=parts;
          }
          if((rootParts>1||(out.subsetCount-1)%parts===part)&&upper>incumbent)tasks.push({key,area,upper,rootParts});else out.boundedSubsets++;
          return;
        }
        const g=groups[i],limit=Math.min(g.slots.length,Math.floor((m.capacity-area)/g.area));
        const minimum=forceDots&&g.area===1?g.slots.length:0;
        
        for(let k=limit;k>=minimum;k--){
          selection[i]=k;
          if(constraints[i].some(([a,b])=>selection[a]>0&&selection[b]<counts[b]))continue;
          combinationsOf(i+1,area+k*g.area,key+k*numberSystems[i]);
        }

      }
      combinationsOf(0,0,0);
      tasks.sort((x,y)=>y.upper-x.upper||y.key-x.key);
      const decode=key=>{for(let i=0;i<n;i++)selection[i]=Math.floor(key/numberSystems[i])%(counts[i]+1);};
      if(contact&&tasks.length){
        remainingUpper=Math.max(incumbent,tasks[0].upper);
        options.onBound?.(remainingUpper/SCALE);
        for(const t of tasks.slice(0,10)){
          guard();decode(t.key);t.upper=Math.min(t.upper,contact.strict(selection));
        }
        tasks.sort((x,y)=>y.upper-x.upper||y.key-x.key);
      }
      out.preparationMs=performance.now()-start;
      const slotsToPos=new Int16Array(stock.length).fill(-1),layout=Array(42),signature=new Int32Array(42);
      const shapeRadices=[],geometryMemo=new Map();let product=1,memoEntries=0;
      for(const f of m.geometry){shapeRadices.push(product);product*=f.stock+1;}
      // Feasibility depends only on the remaining shapes and the uncovered
      // cells. This cache can therefore be shared by different scoring subsets.
      function canFit(lo,hi,holes,leftShape,key,num){
        if(!num)return true;
        if((out.geometryChecks++&2047)===0)guard();
        const bkey=(hi>>>0)*4294967296+(lo>>>0);
        let cache=geometryMemo.get(key);
        const hit=cache?.get(bkey);
        if(hit!==undefined)return hit;
        const freeLo=~lo,freeHi=(~hi)&1023;
        const c=freeLo?31-Math.clz32(freeLo&-freeLo):63-Math.clz32(freeHi&-freeHi);
        let fit=false;
        if(freeLo||freeHi){
          for(const p of m.shapeFirst[c]){const g=p.geometric;
            if(!leftShape[g]||(p.lo&lo)||(p.hi&hi))continue;
            leftShape[g]--;
            fit=canFit(lo|p.lo,hi|p.hi,holes,leftShape,key-shapeRadices[g],num-1);
            leftShape[g]++;
            if(fit)break;
          }
          if(!fit&&holes>0)fit=c<32?canFit(lo|(1<<c),hi,holes-1,leftShape,key,num):
            canFit(lo,hi|(1<<(c-32)),holes-1,leftShape,key,num);
        }
        if(memoEntries<250000){
          if(!cache){cache=geometryMemo.get(key)??new Map();geometryMemo.set(key,cache);}
          cache.set(bkey,fit);memoEntries++;
        }
        return fit;
      }
      const point=(depth)=>{
        const ps=[];
        for(let s=0;s<stock.length;s++){const j=slotsToPos[s];if(j>=0)ps.push({...stock[s],cells:layout[j].cells});}
        return ps;
      };
      for(const [taskIndex,task] of tasks.entries()){
        remainingUpper=task.upper;
        options.onBound?.(Math.max(incumbent,remainingUpper)/SCALE);
        if(task.upper<=incumbent)break;
        guard();
        decode(task.key);
        const env=environment(selection),pieceUpper=new Float64Array(n);
        let maximum=subsetUpper(selection,env,pieceUpper);
        if(maximum>incumbent)maximum=coupledUpper(m,selection,env,pieceUpper,maximum,guard);
        if(maximum<=incumbent){out.boundedSubsets++;continue;}
        out.searchedSubsets++;
        if(contact&&root.powerGeometryTail&&root.powerGeometryTail(m,selection,env,contact,{
          guard,lower:()=>incumbent,node:()=>out.nodes++,sameEnvironment:env===optimistic,shapeRadices,canFit,
          rootPart:task.rootParts>1?part:0,rootParts:task.rootParts,
          onFrontier:u=>{remainingUpper=Math.max(incumbent,Math.min(task.upper,u),tasks[taskIndex+1]?.upper??0);
            options.onBound?.(remainingUpper/SCALE);},
          publish:(ps,v)=>{record(ps);if(incumbent!==v)throw Error('Singleton assignment disagrees with the game scorer');}
        })){out.finishedSubsets++;continue;}
        const edgeMax=contact?.edges(selection);
        const left=selection.slice(),used=new Uint8Array(n),N=selection.reduce((a,b)=>a+b,0),
          leftAura=aura.reduce((a,g)=>a+left[g.i],0);
        const leftShape=new Uint8Array(m.geometry.length);
        for(const g of groups)leftShape[g.geometric]+=left[g.i];
        const startShapeKey=leftShape.reduce((s,v,i)=>s+v*shapeRadices[i],0);
        const priority=groups.filter(g=>left[g.i]).sort((a,b)=>
          left[b.i]*(pieceUpper[b.i]-env.tables[b.i].value[0])-left[a.i]*(pieceUpper[a.i]-env.tables[a.i].value[0]));
        for(const ps of byFirst)ps.sort((a,b)=>pieceUpper[b.g]-pieceUpper[a.g]||b.cells.length-a.cells.length);
        const liveCounts=new Uint8Array(n),possibleCounts=new Uint8Array(n);
        const memo=new Map();
        function upperOfState(lo,hi,depth) {
          const {tables}=env;
          liveCounts.fill(0);let upper=0;
          for(let i=0;i<depth;i++){
            const p=layout[i],g=groups[p.g],tab=tables[g.i],key=signature[i];
            const free=pop(p.nlo&~lo)+pop(p.nhi&~hi);
            if(!free){upper+=tab.value[key];continue;}
            liveCounts[g.i]++;
            let code=key;
            for(let d=0;d<n;d++)if(left[d]&&g.step[d]){
              let available=0;
              for(const q of p.touching[d]){
                if(!(q.lo&lo)&&!(q.hi&hi)&&++available===left[d])break;
              }
              code+=available*g.step[d];
            }
            const cap=Math.min(g.cap,tab.quantity[key]+free);
            upper+=tab.atMost[cap][code];
          }
          for(let i=0;i<n;i++)possibleCounts[i]=liveCounts[i]+left[i];
          const perGroup=new Float64Array(n);
          for(const g of groups)if(left[g.i]){
            let code=-g.step[g.i];for(let d=0;d<n;d++)code+=possibleCounts[d]*g.step[d];
            perGroup[g.i]=tables[g.i].atMost[g.cap][code];
            upper+=left[g.i]*perGroup[g.i];
          }
          if(upper<=incumbent)return upper;
          let refined=0;
          for(const g of priority) {
            const id=g.i,k=left[id],tab=tables[id];
            if(!k||perGroup[id]===tab.value[0])continue;
            if(refined++>=2)break;
            const potentials=[];
            for(const p of g.positions)if(!(p.lo&lo)&&!(p.hi&hi)){
              let sig=0;
              for(let i=0;i<depth;i++){const q=layout[i];if((p.nlo&q.lo)||(p.nhi&q.hi))sig+=g.step[q.g];}
              let code=sig;
              for(let j=0;j<n;j++){
                const count=left[j]-(j===id?1:0);if(count<=0||!g.step[j])continue;
                let possible=0;
                for(const q of p.touching[j])if(!(q.lo&lo)&&!(q.hi&hi)&&++possible===count)break;
                code+=possible*g.step[j];
              }
              const cap=Math.min(g.cap,tab.quantity[sig]+pop(p.nlo&~lo)+pop(p.nhi&~hi));
              potentials.push(tab.atMost[cap][code]);
            }
            if(potentials.length<k)return -Infinity;
            potentials.sort((a,b)=>b-a);
            let tightened=0;for(let j=0;j<k;j++)tightened+=potentials[j];
            upper+=Math.min(tightened,k*perGroup[id])-k*perGroup[id];
            if(upper<=incumbent)break;
          }
          return upper;
        }
        // Histories with identical remaining pieces and future-touching
        // boundary cells have the same continuations. Affine local scorers
        // need no past-neighbor digits because their future increments are fixed.
        function dominated(lo,hi,depth,key,score){
          let repr=String.fromCharCode(lo&65535,lo>>>16,hi,key&65535,key>>>16);
          for(let i=0;i<depth;i++){
            const p=layout[i],nl=p.nlo&~lo,nh=p.nhi&~hi;if(!(nl||nh))continue;
            const g=groups[p.g];
            let active=false;
            for(let d=0;d<n;d++)if(left[d]&&(g.step[d]||groups[d].step[g.i])){active=true;break;}
            if(!active)continue;
            repr+=String.fromCharCode(p.g,nl&65535,nl>>>16,nh,env.tables[p.g].affine?0:signature[i]);
          }
          const previous=memo.get(repr);
          if(previous!==undefined&&previous>=score){out.dominated++;return true;}
          if(memo.size<80000||previous!==undefined)memo.set(repr,score);
          return false;
        }
        function visit(lo,hi,holes,depth,key,shapeKey,total,aurasLeft) {
          if((out.nodes++&1023)===0)guard();
          if(maximum<=incumbent)return;
          if(!aurasLeft&&total>incumbent){
            const ps=point(depth);record(ps);
            if(incumbent!==total)throw Error('Frontier score differs from original scorer');
          }
          if(depth===N)return;
          if(N-depth>=3&&holes<=8&&!canFit(lo,hi,holes,leftShape,shapeKey,N-depth)){out.geometryPruned++;return;}
          if(depth>=2){
            if(contact&&contact.conditioned(selection,layout,depth,left,lo,hi,edgeMax)<=incumbent){out.pruned++;return;}
            if(upperOfState(lo,hi,depth)<=incumbent){out.pruned++;return;}
            if(depth>=3&&dominated(lo,hi,depth,key,total))return;
          }
          const freeLo=~lo,freeHi=(~hi)&1023;
          if(!freeLo&&!freeHi)return;
          const c=freeLo?31-Math.clz32(freeLo&-freeLo):63-Math.clz32(freeHi&-freeHi);
          for(const p of byFirst[c]){
            const g=groups[p.g];
            if(!left[g.i]||(p.lo&lo)||(p.hi&hi))continue;
            let sig=0,adjustment=0;
            for(let j=0;j<depth;j++){
              const q=layout[j];
              if((p.nlo&q.lo)||(p.nhi&q.hi)){
                sig+=g.step[q.g];
                const delta=groups[q.g].step[g.i],prev=signature[j];
                if(delta){signature[j]+=delta;const values=env.tables[q.g].value;adjustment+=values[signature[j]]-values[prev];}
              }
            }
            const slot=g.slots[used[g.i]++];left[g.i]--;slotsToPos[slot]=depth;layout[depth]=p;signature[depth]=sig;
            leftShape[g.geometric]--;
            visit(lo|p.lo,hi|p.hi,holes,depth+1,key-numberSystems[g.i],shapeKey-shapeRadices[g.geometric],total+adjustment+env.tables[g.i].value[sig],aurasLeft-(g.fx.globalBuffs.length?1:0));
            leftShape[g.geometric]++;
            slotsToPos[slot]=-1;left[g.i]++;used[g.i]--;
            for(let j=0;j<depth;j++){
              const q=layout[j];if((p.nlo&q.lo)||(p.nhi&q.hi))signature[j]-=groups[q.g].step[g.i];
            }
          }
          if(holes>0){
            if(c<32)visit(lo|(1<<c),hi,holes-1,depth,key,shapeKey,total,aurasLeft);
            else visit(lo,hi|(1<<(c-32)),holes-1,depth,key,shapeKey,total,aurasLeft);
          }
        }
        visit(m.blockedLo,m.blockedHi,m.capacity-task.area,0,task.key,startShapeKey,0,leftAura);
        out.finishedSubsets++;
      }
      return finish('optimal','all optional multisets bounded or completely searched');
    }catch(e){
      if(e.kind==='timeout'||e.kind==='unsupported')return finish(e.kind,e.message);
      throw e;
    }
  }
  root.runSubsetBound=runSubsetBound;
  if(typeof module!=='undefined'&&module.exports)module.exports={runSubsetBound};
})(globalThis);

'use strict';

(function(root){
  function mark(cells){
    let low=0,high=0;
    for(const c of cells){if(c<32)low|=1<<c;else high|=1<<(c-32);}
    return {low,high};
  }

  function overlap(a,b){return Boolean((a.low&b.low)||(a.high&b.high));}

  function disjointLimit(poses,cap){
    let best=0,nodes=0;
    function visit(start,low,high,used){
      if(++nodes>4000){best=cap;return;}
      if(used>best)best=used;
      for(let i=start;best<cap&&used+poses.length-i>best;i++){
        const p=poses[i];
        if(!(low&p.low)&&!(high&p.high))visit(i+1,low|p.low,high|p.high,used+1);
      }
    }
    visit(0,0,0,0);
    return best;
  }

  // Relax binary placements and touching pairs to [0,1]. A legal layout
  // supplies a 0/1 solution, so any verified dual gives a safe upper bound.
  function contactModel(model,expires){
    const groups=model.groups, full=model.states.at(-1).tables;
    const denied=new Set(model.board.blocked), allowed=[];
    for(let r=0;r<model.board.rows;r++)for(let c=0;c<model.board.cols;c++){
      const cell=r*7+c;
      if(!denied.has(cell))allowed.push(cell);
    }
    const profiles=groups.map(g=>{
      const table=full[g.i], first=table[0];
      const slopes=new Map(g.digits.map(d=>[d.step,(table[d.step]??first)-first]));
      const span=g.digits.reduce((sum,d)=>sum+d.count*Math.abs(slopes.get(d.step)),0);
      if(!Number.isSafeInteger(span)||span>=2**50)return null;
      let base=first;
      for(const state of model.states){
        const values=state.tables[g.i];
        if(!values)continue;
        for(let i=0;i<values.length;i++)if(values[i]!==null){
          let residual=values[i];
          for(const d of g.digits)residual-=(slopes.get(d.step)??0)*(Math.floor(i/d.step)%(d.count+1));
          base=Math.max(base,residual);
        }
      }
      return {base,slopes};
    });
    if(profiles.includes(null))return null;
    const rhs=[], offsets=[0], indexes=[], coeff=[], objective=[];
    const placements=[], groupsAt=groups.map(()=>[]), cellsAt=Array.from({length:42},()=>[]);
    const stockRows=[], cellRows=[], armRows=[], pairs=[];
    function row(bound,columns,other=-1,weight=0){
      for(const c of columns){indexes.push(c);coeff.push(1);}
      if(other>=0){indexes.push(other);coeff.push(weight);}
      const id=rhs.length;
      rhs.push(bound);offsets.push(indexes.length);
      return id;
    }
    for(const g of groups){
      for(const cells of g.poses){
        const id=objective.length, own=mark(cells), near=[];
        for(const c of cells){
          cellsAt[c].push(id);
          if(c%7)near.push(c-1);
          if(c%7<6)near.push(c+1);
          if(c>=7)near.push(c-7);
          if(c<35)near.push(c+7);
        }
        objective.push(profiles[g.i].base);
        placements.push({...own,id,g:g.i,cells,near:mark(near),neighbors:[]});
        groupsAt[g.i].push(id);
      }
      stockRows[g.i]=row(g.slots.length,groupsAt[g.i]);
    }
    if(placements.length>650)return null;
    for(const c of allowed)if(cellsAt[c].length)cellRows.push([c,row(1,cellsAt[c])]);
    for(const p of placements){
      const a=groups[p.g];
      for(let j=p.id+1;j<placements.length;j++){
        const q=placements[j],b=groups[q.g];
        const stepA=a.steps[b.i],stepB=b.steps[a.i];
        if((!stepA&&!stepB)||(a===b&&a.slots.length<2)||!overlap(p.near,q)||overlap(p,q))continue;
        const index=objective.length;
        objective.push((profiles[a.i].slopes.get(stepA)??0)+(profiles[b.i].slopes.get(stepB)??0));
        row(1,[p.id,q.id],index,-1);
        p.neighbors.push({other:q,index});q.neighbors.push({other:p,index});
        pairs.push([p.id,q.id,index]);
      }
      if(objective.length>20000||performance.now()>=expires)return null;
    }
    for(const p of placements){
      const perCell=Array.from({length:42},()=>[]), perGroup=groups.map(()=>[]);
      for(const {other,index} of p.neighbors){
        for(const c of other.cells)perCell[c].push(index);
        perGroup[other.g].push({other,index});
      }
      const seen=new Set();
      for(const c of allowed){
        const list=perCell[c];
        const onBorder=c<32?(p.near.low&(1<<c)):(p.near.high&(1<<(c-32)));
        if(!list.length||(!onBorder&&list.length<2))continue;
        const key=list.join(',');
        if(seen.has(key))continue;
        seen.add(key);
        armRows.push([p.id,c,row(0,list,p.id,-1)]);
      }
      for(const g of groups){
        const list=perGroup[g.i];
        const cap=g.slots.length-Number(g.i===p.g);
        if(list.length<2)continue;
        const limit=cap<=1?cap:disjointLimit(list.map(x=>x.other),cap);
        if(list.length>limit)row(0,list.map(x=>x.index),p.id,-limit);
      }
      if(rhs.length>42000||performance.now()>=expires)return null;
    }
    return {objective:Float64Array.from(objective),rhs:Int16Array.from(rhs),
      starts:Int32Array.from(offsets),indices:Int32Array.from(indexes),values:Int8Array.from(coeff),
      placements,groupsAt,stockRows,cellRows,armRows,pairs,profiles};
  }

  function verifyContactDual(lp,scale,duals){
    if(duals.length!==lp.rhs.length)return null;
    // This power-of-two denominator keeps all later arithmetic integral.
    for(const den of [8,1]){
      const prices=new Float64Array(duals.length);
      const reduced=Float64Array.from(lp.objective,c=>c*den);
      if(!reduced.every(Number.isSafeInteger))continue;
      let total=0,valid=true;
      for(let r=0;r<prices.length;r++){
        const price=Math.max(0,Math.round(duals[r]*scale*den));
        if(!Number.isSafeInteger(price)){valid=false;break;}
        if(price===0)continue;
        prices[r]=price;
        total+=price*lp.rhs[r];
        if(!Number.isSafeInteger(total)){valid=false;break;}
        for(let i=lp.starts[r];i<lp.starts[r+1];i++){
          const paid=price*lp.values[i];
          const position=lp.indices[i];
          if(!Number.isSafeInteger(paid)||!Number.isSafeInteger(reduced[position]-paid)){
            valid=false;break;
          }
          reduced[position]-=paid;
        }
        if(!valid)break;
      }
      if(!valid)continue;
      for(const v of reduced)if(v>0)total+=v;
      if(!Number.isSafeInteger(total))continue;
      return {den,total,prices,reduced};
    }
    return null;
  }

  function findContactPrices(lp,model,expires,progress){
    const {objective,rhs,starts,indices,values}=lp;
    const width=objective.length,height=rhs.length;
    const max=objective.reduce((a,b)=>Math.max(a,Math.abs(b)),1);
    const cost=Float64Array.from(objective,v=>v/max), change=new Float64Array(width);
    const xs=new Float64Array(width), xBar=new Float64Array(width), averageX=new Float64Array(width);
    const dual=new Float64Array(height), averageY=new Float64Array(height);
    const diagX=new Float64Array(width),diagY=new Float64Array(height),source=new Float64Array(height);
    for(let row=0;row<height;row++){
      let mass=0;
      for(let i=starts[row];i<starts[row+1];i++){
        const weight=Math.abs(values[i]);
        diagX[indices[i]]+=weight;mass+=weight;
      }
      diagY[row]=0.95/Math.max(mass,1);
    }
    for(let i=0;i<width;i++)diagX[i]=0.95/Math.max(diagX[i],1);
    let age=0,best=null;
    function register(y,mix){
      for(let r=0;r<height;r++)source[r]=y[r]*(max/model.scale)*mix;
      const result=verifyContactDual(lp,model.scale,source);
      if(result&&(!best||result.total/result.den<best.total/best.den)){
        best=result;
        progress?.(result);
      }
    }
    for(let iteration=1;iteration<=12000;iteration++){
      change.set(cost);
      for(let r=0;r<height;r++){
        const value=dual[r];
        if(value===0)continue;
        for(let i=starts[r];i<starts[r+1];i++)change[indices[i]]-=values[i]*value;
      }
      for(let i=0;i<width;i++){
        const previous=xs[i], next=Math.max(0,Math.min(1,previous+diagX[i]*change[i]));
        xBar[i]=2*next-previous;
        xs[i]=next;averageX[i]+=next;
      }
      for(let r=0;r<height;r++){
        let value=-rhs[r];
        for(let i=starts[r];i<starts[r+1];i++)value+=values[i]*xBar[indices[i]];
        const next=Math.max(0,dual[r]+diagY[r]*value);
        dual[r]=next;averageY[r]+=next;
      }
      age++;
      if((iteration&63)===0){
        register(dual,1);register(averageY,1/age);
        if(performance.now()>=expires)break;
      }
      if(age===320){
        for(let r=0;r<height;r++)dual[r]=averageY[r]/age;
        for(let i=0;i<width;i++)xs[i]=averageX[i]/age;
        averageX.fill(0);averageY.fill(0);age=0;
      }
    }
    return best;
  }

  function contactCuts(lp,model,certificate){
    const {den,total,reduced,prices}=certificate;
    const {groups,states}=model, {placements}=lp;
    const inventory=lp.stockRows.map(i=>prices[i]);
    const cells=new Float64Array(42), anchors=Float64Array.from(placements,p=>Math.max(0,-reduced[p.id]));
    const arms=placements.map(()=>new Float64Array(42));
    const pair=placements.map(()=>new Float64Array(placements.length));
    for(const [c,r] of lp.cellRows)cells[c]=prices[r];
    for(const [p,c,r] of lp.armRows)arms[p][c]=prices[r];
    for(const p of placements)for(let i=0;i<p.id;i++){
      const q=placements[i];
      if(overlap(p,q))continue;
      let expense=0;
      for(const c of q.cells)expense+=arms[p.id][c];
      for(const c of p.cells)expense+=arms[q.id][c];
      pair[p.id][i]=pair[i][p.id]=expense;
    }
    for(const [p,q,i] of lp.pairs)pair[p][q]=pair[q][p]=Math.max(0,-reduced[i]);
    const max=v=>v.reduce((best,n)=>Math.max(best,n),0);
    const size=model.stock.length, holeCap=42*(max(cells)+size*Math.max(...arms.map(max)));
    const pairCap=size*(size-1)/2*Math.max(...pair.map(max));
    function runningCost(values){
      const sorted=Array.from(values).sort((a,b)=>a-b);
      const sums=[0];
      for(const v of sorted)sums.push(sums.at(-1)+v);
      return sums;
    }
    const order=lp.groupsAt.map(ids=>ids.slice().sort((a,b)=>anchors[a]-anchors[b]));
    const anchorCost=order.map(ids=>runningCost(ids.map(id=>anchors[id])));
    const blocked=new Set(model.board.blocked),usable=[];
    for(let r=0;r<model.board.rows;r++)for(let c=0;c<model.board.cols;c++)if(!blocked.has(r*7+c))usable.push(r*7+c);
    const holeCost=runningCost(usable.map(c=>cells[c]));
    const environmentLoss=states.map(state=>state.tables.map((table,g)=>{
      if(!table)return 0;
      const {base,slopes}=lp.profiles[g];
      let change=Infinity;
      for(let code=0;code<table.length;code++)if(table[code]!==null){
        let upper=base;
        for(const {step,count} of groups[g].digits)upper+=slopes.get(step)*(Math.floor(code/step)%(count+1));
        change=Math.min(change,upper-table[code]);
      }
      return change*den;
    }));
    if(environmentLoss.some(row=>row.some(x=>!Number.isSafeInteger(x)||x<0)))return null;
    const auraCap=Math.max(...environmentLoss.map(row=>row.reduce((sum,loss,g)=>sum+loss*groups[g].slots.length,0)));
    if(!Number.isSafeInteger(3*total+holeCap+pairCap+size*max(anchors)+auraCap))return null;
    const asPairs=row=>Array.from(row.entries()).filter(([,price])=>price);
    return {den,total,inventory,anchors,cells,order,anchorCost,holeCost,environmentLoss,
      pairs:pair.map(asPairs),armCost:arms.map(asPairs),
      placementsByArm:Array.from({length:42},(_,c)=>asPairs(arms.map(row=>row[c])))};
  }

  root.offlineContactModel={contactModel,verifyContactDual,findContactPrices,contactCuts};
})(globalThis);

'use strict';

(function(root){
  const clock = () => performance.now();
  const pause = () => new Promise(resolve => setTimeout(resolve,0));

  function mask(cells){
    let low = 0, high = 0;
    for(const c of cells){
      if(c<32)low|=1<<c;
      else high|=1<<(c-32);
    }
    return [low,high];
  }

  function border(cells){
    const adjacent = [];
    for(const c of cells){
      if(c%7>0)adjacent.push(c-1);
      if(c%7<6)adjacent.push(c+1);
      if(c>=7)adjacent.push(c-7);
      if(c<35)adjacent.push(c+7);
    }
    return mask(adjacent);
  }

  function popcount(bits){
    bits-=((bits>>>1)&0x55555555);
    bits=(bits&0x33333333)+((bits>>>2)&0x33333333);
    return (((bits+(bits>>>4))&0x0f0f0f0f)*0x01010101)>>>24;
  }

  // The bound needs only the cheapest remaining choices. A full sort is
  // more expensive when there are many legal positions for only one copy.
  function cheapestFirst(costs,count){
    if(count>4){costs.sort((a,b)=>a-b);return;}
    for(let i=0;i<count;i++){
      let least=i;
      for(let j=i+1;j<costs.length;j++)if(costs[j]<costs[least])least=j;
      const value=costs[least];
      costs[least]=costs[i];
      costs[i]=value;
    }
  }

  function ceilings(tables,groups){
    return tables.map((table,g)=>{
      if(!table)return null;
      const out = new Float64Array(table.length);
      const digits = groups[g].digits;
      for(let index=0;index<table.length;index++){
        let value = table[index]??0;
        for(const {step,count} of digits){
          if(Math.floor(index/step)%(count+1))value=Math.max(value,out[index-step]);
        }
        out[index]=value;
      }
      return out;
    });
  }

  root.runOfflinePacking = async function(api,request,options){
    const rank = root.objectiveSearch, fill = request.objective.fillBonus>0;
    const started = clock(), deadline = started + options.timeLimitMs;
    const remaining = () => Math.max(0,deadline-clock());
    let nodes = 0;
    function assess(parts){
      const pieces=parts.slice().sort(rank.order);
      return {pieces,score:rank.score(api,pieces,request.objective),filledCells:rank.filled(pieces)};
    }
    let best = assess(options.incumbentPieces??[]);
    function accept(candidate){
      if(rank.better(fill,candidate,best)){
        best=candidate;
        options.onBest?.(candidate);
      }
    }
    function promote(parts){if(parts?.length)accept(assess(parts));}
    function outcome(status,reason,bound=null){
      return {status,reason,best,objectiveBound:bound,nodes,wallMs:clock()-started};
    }
    function fallback(reason){
      options.onPhase?.(reason);
      promote(options.pull?.());
      if(remaining()<20)return outcome('timeout',reason);
      return root.runObjectiveRefinement(api,request,{
        ...options,incumbentPieces:best.pieces,timeLimitMs:remaining(),
      });
    }

    if(!best.pieces.length){
      const first = root.runObjectiveRefinement(api,request,{
        ...options,timeLimitMs:Math.min(100,remaining()),initialOnly:true,
      });
      promote(first.best.pieces);
    }
    options.onPhase?.('生成精确评分表');
    const raw = root.runSubsetBound(api,request,{
      ...options,exportModel:true,rawObjective:true,timeLimitMs:Math.min(1150,remaining()*.30),
    });
    if(!raw.states?.length)return fallback('评分表未完成，继续局部重排');
    const model = rank.encode(raw,fill);
    if(!model)return fallback('评分表超出精确范围，继续局部重排');

    const {groups,states,stock,capacity} = model;
    const count = groups.length;
    let poseId=0;
    const poses = groups.map(g=>g.poses.map(cells=>{
      const [low,high]=mask(cells), [nearLow,nearHigh]=border(cells);
      return {id:poseId++,cells,low,high,nearLow,nearHigh};
    }));
    const [blockedLow,blockedHigh] = mask(request.board.blocked);
    const boardCells = [];
    for(let row=0;row<request.board.rows;row++)for(let col=0;col<request.board.cols;col++)boardCells.push(row*7+col);
    const [boardLow,boardHigh] = mask(boardCells);
    const boardFreeLow=boardLow&~blockedLow, boardFreeHigh=boardHigh&~blockedHigh;
    const fits = (p,lo,hi) => !(p.low&lo)&&!(p.high&hi);
    const touch = (a,b) => Boolean((a.nearLow&b.low)||(a.nearHigh&b.high));
    const limits = states.map(s=>ceilings(s.tables,groups));
    if(remaining()<20)return outcome('timeout','评分表完成，剩余搜索时间不足');
    const byAura = new Map(states.map((s,i)=>[s.aura.join(','),i]));
    const picked = new Uint8Array(count), tasks = [];
    const byFirst=Array.from({length:42},()=>[]);
    for(const g of groups)for(const pose of poses[g.i]){
      byFirst[Math.min(...pose.cells)].push({g:g.i,pose});
    }
    for(const choices of byFirst)choices.sort((a,b)=>groups[b.g].area-groups[a.g].area||poses[a.g].length-poses[b.g].length);
    const donors=groups.map(g=>g.steps.map((step,id)=>({step,id})).filter(d=>d.step));
    for(const g of groups)for(const pose of poses[g.i]){
      pose.contacts=donors[g.i].map(({id})=>poses[id].filter(other=>fits(other,pose.low,pose.high)&&touch(pose,other)));
    }
    const singleton=groups.filter(g=>g.area===1&&!model.auras.includes(g.i));
    // When the entire stock fits by area, a missing one-cell item always has
    // an empty cell. Keep it mandatory only if all affected scores are monotone.
    const additiveSingletons=groups.reduce((sum,g)=>sum+g.slots.length*g.area,0)<=capacity?
      new Set(singleton.filter(unit=>(model.rawTables??states.map(s=>s.tables)).every(tables=>groups.every(g=>{
        const step=g.steps[unit.i], digit=g.digits.find(d=>d.step===step), table=tables[g.i];
        return !digit||!table||table.every((v,i)=>v===null||Math.floor(i/step)%(digit.count+1)===0||
          table[i-step]===null||v>=table[i-step]);
      }))).map(g=>g.i)):new Set();

    const shapes=[],shapeByDomain=new Map(),shapeForGroup=new Int16Array(count).fill(-1);
    const shapesByFirst=Array.from({length:42},()=>[]);
    for(const g of groups)if(g.area>1&&poses[g.i].length){
      const key=poses[g.i].map(p=>p.cells.join(',')).join(';');
      if(!shapeByDomain.has(key)){
        shapeByDomain.set(key,shapes.length);
        for(const pose of poses[g.i])shapesByFirst[Math.min(...pose.cells)].push({shape:shapes.length,pose});
        shapes.push({copies:0,area:g.area,stride:0});
      }
      const shape=shapeByDomain.get(key);
      shapes[shape].copies+=g.slots.length;
      shapeForGroup[g.i]=shape;
    }
    for(const choices of shapesByFirst)choices.sort((a,b)=>shapes[b.shape].area-shapes[a.shape].area);
    let shapeRadix=1;
    for(const shape of shapes){shape.stride=shapeRadix;shapeRadix*=shape.copies+1;}
    const shapeStep=Array.from(shapeForGroup,s=>shapes[s]?.stride??0);
    const geometryMemo=new Map();
    let geometryEntries=0,geometryChecks=0;
    function canFit(low,high,slack,key){
      if(!key)return true;
      if((++geometryChecks&255)===0&&clock()>=deadline)return true;
      const board=(high>>>0)*4294967296+(low>>>0);
      let cache=geometryMemo.get(key);
      const known=cache?.get(board);
      if(known!==undefined)return known;
      const cell=low?31-Math.clz32(low&-low):63-Math.clz32(high&-high);
      const candidates=shapesByFirst[cell];
      if(!candidates)return false;
      let possible=false;
      for(const {shape,pose} of candidates){
        const {stride,copies}=shapes[shape];
        if(Math.floor(key/stride)%(copies+1)&&(low&pose.low)===pose.low&&(high&pose.high)===pose.high&&
            canFit(low&~pose.low,high&~pose.high,slack,key-stride)){
          possible=true;
          break;
        }
      }
      if(!possible&&slack)possible=cell<32?canFit(low&~(1<<cell),high,slack-1,key):canFit(low,high&~(1<<(cell-32)),slack-1,key);
      if(geometryEntries<160000){
        if(!cache){cache=geometryMemo.get(key)??new Map();geometryMemo.set(key,cache);}
        cache.set(board,possible);
        geometryEntries++;
      }
      return possible;
    }
    const degree=groups.map(g=>{
      const table=states.at(-1).tables[g.i];
      return Uint8Array.from({length:table.length},(_,code)=>g.digits.reduce((n,d)=>n+Math.floor(code/d.step)%(d.count+1),0));
    });
    const restricted=new Map();
    function degreeLimits(env){
      if(restricted.has(env))return restricted.get(env);
      const result=states[env].tables.map((table,g)=>{
        if(!table||table.length*(groups[g].cap+1)>150000)return null;
        const digits=groups[g].digits;
        return Array.from({length:groups[g].cap+1},(_,max)=>{
          const values=new Float64Array(table.length);
          for(let i=0;i<table.length;i++){
            let upper=degree[g][i]<=max?(table[i]??0):0;
            for(const {step,count} of digits)if(Math.floor(i/step)%(count+1))upper=Math.max(upper,values[i-step]);
            values[i]=upper;
          }
          return values;
        });
      });
      // Reuse the last aura environment without retaining every enlarged table.
      restricted.clear();
      restricted.set(env,result);
      return result;
    }
    const rounded=model.ranking.rounded;
    const lower = () => rank.ticks(model,best.score,best.filledCells);
    const cut = (upper,incumbent) => rounded ? upper<incumbent : upper<=incumbent;
    const contact=root.offlineContactModel;
    let priced=null;
    if(contact&&stock.length>=10&&capacity>=24&&remaining()>1300){
      const expires=clock()+Math.min(2500,remaining()*.37);
      const lp=contact.contactModel(model,Math.min(expires,clock()+180));
      if(lp){
        options.onPhase?.('计算邻接与占格上界');
        const certificate=contact.findContactPrices(lp,model,expires);
        await pause();
        promote(options.pull?.());
        if(certificate&&certificate.total/certificate.den>=lower()){
          priced=contact.contactCuts(lp,model,certificate);
          options.onObjectiveBound?.(rank.bound(model,Math.floor(certificate.total/certificate.den)));
        }
      }
    }
    const order=groups.slice().sort((a,b)=>{
      if(priced){
        const full=limits.at(-1), strength=g=>full[g.i].at(-1)-full[g.i][0]/2;
        return strength(b)-strength(a)||b.area-a.area;
      }
      return b.area-a.area||poses[a.i].length-poses[b.i].length;
    });
    const byId=poses.flat();
    const orderedPoses=priced?priced.order.map(row=>row.map(id=>byId[id])):poses;
    let generationNodes=0, generationExpired=false, deferredUpper=0;

    function enumerate(g,area){
      if((++generationNodes&63)===0&&clock()>=deadline)generationExpired=true;
      if(generationExpired)return;
      if(g<count){
        const type = groups[g];
        const maximum = Math.min(type.slots.length,poses[g].length,Math.floor((capacity-area)/type.area));
        const minimum=additiveSingletons.has(g)?type.slots.length:0;
        for(let number=maximum;number>=minimum&&!generationExpired;number--){
          picked[g]=number;
          enumerate(g+1,area+type.area*number);
        }
        return;
      }
      if(fill&&area<best.filledCells)return;
      const env=byAura.get(model.auras.map(i=>picked[i]).join(','));
      if(env===undefined)throw Error('精确模型光环状态缺失');
      let scoreUpper=0;
      const caps=new Float64Array(count);
      for(let i=0;i<count;i++)if(picked[i]){
        let code=-groups[i].steps[i];
        for(let k=0;k<count;k++)code+=groups[i].steps[k]*picked[k];
        const value=limits[env][i]?.[code];
        if(!Number.isFinite(value))throw Error('精确模型缺少库存上界');
        caps[i]=value;
        scoreUpper+=value*picked[i];
      }
      let upper=scoreUpper,price=0;
      const holes=capacity-area;
      if(priced){
        price=priced.total;
        let loss=priced.holeCost[holes];
        for(const g of groups){
          const n=picked[g.i];
          price-=(g.slots.length-n)*priced.inventory[g.i]+n*priced.environmentLoss[env][g.i];
          loss+=priced.anchorCost[g.i][n];
        }
        upper=Math.min(upper,Math.floor((price-loss)/priced.den));
      }
      if(cut(upper,lower()))return;
      tasks.push({counts:picked.slice(),caps,env,upper,scoreUpper,price,holes});
      if(tasks.length===12000){
        tasks.sort((a,b)=>b.upper-a.upper);
        // The browser keeps a bounded queue. Deferred tasks still count in the certificate.
        deferredUpper=Math.max(deferredUpper,tasks[8000].upper);
        tasks.length=8000;
      }
    }

    options.onPhase?.('按法宝组合计算上界');
    enumerate(0,0);
    if(generationExpired)return outcome('timeout','库存组合超出本次时限');
    tasks.sort((a,b)=>b.upper-a.upper);
    if(tasks.length)options.onObjectiveBound?.(rank.bound(model,Math.max(deferredUpper,tasks[0].upper)));
    options.onPhase?.('浏览器精确摆放');

    async function search(task){
      const left=task.counts.slice(), size=left.reduce((sum,n)=>sum+n,0);
      const sequence=order.flatMap(g=>priced&&g.area===1?[]:Array(left[g.i]).fill(g.i));
      const table=states[task.env].tables, prefix=limits[task.env];
      const limited=degreeLimits(task.env);
      const placed=[], signatures=new Int32Array(size), live=left.slice();
      const shapeKey=shapeStep.reduce((key,step,g)=>key+left[g]*step,0);
      const slack=groups.reduce((total,g)=>total+(g.area===1?left[g.i]:0),task.holes);
      const stack=[{low:blockedLow,high:blockedHigh,holes:task.holes,remaining:task.scoreUpper,next:0,entered:false,shapeKey,slack,spent:0}];
      const poseCost=priced?.anchors.slice(), holeCost=priced?.cells.slice();
      const cellPrice=new Float64Array(42), eligible=groups.map(()=>[]), costs=[];
      let nextYield=clock()+21;

      function applyPrice(pose,direction){
        if(!priced)return;
        for(const [id,value] of priced.pairs[pose.id])poseCost[id]+=direction*value;
        for(const [c,value] of priced.armCost[pose.id])holeCost[c]+=direction*value;
      }
      function applyHole(c,direction){
        for(const [id,value] of priced.placementsByArm[c])poseCost[id]+=direction*value;
      }
      // Charge each free cell an amount covered by any choice using it. Then
      // add the smallest residuals for the required stock and empty cells.
      function cannotComplete(lo,hi,holes,allowance){
        cellPrice.fill(Infinity);
        if(holes)cellPrice.set(holeCost);
        for(const g of groups)if(left[g.i]){
          const row=eligible[g.i];row.length=0;
          for(const p of poses[g.i])if(fits(p,lo,hi)&&poseCost[p.id]<=allowance){
            row.push(p);
            const rate=Math.floor(poseCost[p.id]/g.area);
            for(const c of p.cells)if(rate<cellPrice[c])cellPrice[c]=rate;
          }
          if(row.length<left[g.i])return true;
        }
        const freeLow=boardFreeLow&~lo,freeHigh=boardFreeHigh&~hi;
        for(let c=0;c<42;c++)if(c<32?(freeLow&(1<<c)):(freeHigh&(1<<(c-32)))){
          allowance-=cellPrice[c];
          if(allowance<0)return true;
        }
        for(const g of groups)if(left[g.i]){
          costs.length=0;
          for(const p of eligible[g.i]){
            let expense=poseCost[p.id];
            for(const c of p.cells)expense-=cellPrice[c];
            costs.push(expense);
          }
          cheapestFirst(costs,left[g.i]);
          for(let i=0;i<left[g.i];i++)allowance-=costs[i];
          if(allowance<0)return true;
        }
        if(!holes)return false;
        costs.length=0;
        for(let c=0;c<42;c++)if(c<32?(freeLow&(1<<c)):(freeHigh&(1<<(c-32))))costs.push(holeCost[c]-cellPrice[c]);
        cheapestFirst(costs,holes);
        for(let i=0;i<holes;i++)allowance-=costs[i];
        return allowance<0;
      }

      function positionUpper(depth,lo,hi,remaining){
        let upper=remaining;
        let closed=false;
        live.set(left);
        for(let at=0;at<depth;at++){
          const {g,pose}=placed[at];
          const freeLow=pose.nearLow&boardFreeLow&~lo, freeHigh=pose.nearHigh&boardFreeHigh&~hi;
          if(depth===size||!(freeLow||freeHigh)){
            const value=table[g][signatures[at]];
            if(value===null||!Number.isFinite(value))throw Error('精确模型缺少摆放评分');
            upper+=value;
            closed=true;
          }else{
            live[g]++;
            let code=signatures[at];
            for(let k=0;k<donors[g].length;k++){
              const {id,step}=donors[g][k], stockLeft=left[id];
              if(!stockLeft)continue;
              let available=0;
              for(const other of pose.contacts[k])if(fits(other,lo,hi)&&++available===stockLeft)break;
              code+=step*available;
            }
            const cap=Math.min(groups[g].cap,degree[g][signatures[at]]+popcount(freeLow)+popcount(freeHigh));
            const value=(limited[g]?.[cap]??prefix[g])[code];
            if(!Number.isFinite(value))throw Error('精确模型缺少邻接上界');
            upper+=value;
          }
        }
        if(closed&&depth<size)for(const g of groups)if(left[g.i]){
          let code=-g.steps[g.i];
          for(const {id,step} of donors[g.i])code+=step*live[id];
          upper-=left[g.i]*(task.caps[g.i]-prefix[g.i][code]);
        }
        return upper;
      }

      function unwind(){
        const frame=stack.pop(), removed=frame.added;
        if(priced&&frame.hole!==undefined)applyHole(frame.hole,-1);
        if(!removed)return;
        applyPrice(removed.pose,-1);
        placed.pop();
        left[removed.g]++;
        for(let i=0;i<placed.length;i++){
          if(touch(removed.pose,placed[i].pose))signatures[i]-=groups[placed[i].g].steps[removed.g];
        }
      }

      while(stack.length){
        if((nodes++&127)===0){
          const now=clock();
          if(now>=deadline)return false;
          if(now>=nextYield){
            await pause();
            promote(options.pull?.());
            nextYield=clock()+21;
            if(cut(task.upper,lower()))return true;
          }
        }
        const depth=placed.length, frame=stack.at(-1);
        if(!frame.entered){
          frame.entered=true;
          const freeLow=boardFreeLow&~frame.low, freeHigh=boardFreeHigh&~frame.high;
          const incumbent=lower();
          if(priced){
            const allowance=task.price-frame.spent-(incumbent+Number(!rounded))*priced.den;
            if(allowance<0||depth<sequence.length&&cannotComplete(frame.low,frame.high,frame.holes,allowance)){
              unwind();
              continue;
            }
          }
          if(frame.slack<=9&&frame.shapeKey&&!canFit(freeLow,freeHigh,frame.slack,frame.shapeKey)){
            unwind();
            continue;
          }
          const upper=positionUpper(depth,frame.low,frame.high,frame.remaining);
          if(cut(upper,incumbent)){
            unwind();
            continue;
          }
          if(depth===size){
            const used=new Uint8Array(count);
            const pieces=placed.map(({g,pose})=>({...stock[groups[g].slots[used[g]++]],cells:pose.cells}));
            const candidate=assess(pieces);
            if(rank.ticks(model,candidate.score,candidate.filledCells)>upper)throw Error('网页复算超过精确上界');
            accept(candidate);
            unwind();
            continue;
          }
          if(depth>=sequence.length)frame.cell=freeLow?31-Math.clz32(freeLow&-freeLow):63-Math.clz32(freeHigh&-freeHigh);
        }
        const fixed=sequence[depth];
        const choices=fixed===undefined?byFirst[frame.cell]:orderedPoses[fixed];
        while(frame.next<choices.length){
          const choice=choices[frame.next];
          if(fixed===undefined?left[choice.g]&&fits(choice.pose,frame.low,frame.high):fits(choice,frame.low,frame.high))break;
          frame.next++;
        }
        const choice=choices[frame.next++];
        if(!choice){
          if(fixed===undefined&&frame.holes&&frame.next===choices.length+1){
            const cell=frame.cell, low=cell<32?frame.low|(1<<cell):frame.low;
            const high=cell<32?frame.high:frame.high|(1<<(cell-32));
            const spent=frame.spent+(holeCost?.[cell]??0);
            if(priced)applyHole(cell,1);
            stack.push({low,high,holes:frame.holes-1,remaining:frame.remaining,next:0,entered:false,
              shapeKey:frame.shapeKey,slack:frame.slack-1,spent,hole:cell});
          }else unwind();
          continue;
        }
        const added=fixed===undefined?choice:{g:fixed,pose:choice};
        const {g,pose}=added;
        left[g]--;
        let code=0;
        for(let i=0;i<depth;i++)if(touch(pose,placed[i].pose)){
          signatures[i]+=groups[placed[i].g].steps[g];
          code+=groups[g].steps[placed[i].g];
        }
        signatures[depth]=code;
        placed.push(added);
        const spent=frame.spent+(poseCost?.[pose.id]??0);
        applyPrice(pose,1);
        stack.push({low:frame.low|pose.low,high:frame.high|pose.high,holes:frame.holes,
          remaining:frame.remaining-task.caps[g],next:fixed!==undefined&&sequence[depth+1]===g?frame.next:0,entered:false,added,
          shapeKey:frame.shapeKey-shapeStep[g],slack:frame.slack-Number(groups[g].area===1),spent});
      }
      return true;
    }

    for(let i=0;i<tasks.length;i++){
      // A timeout leaves this and all subsequent tasks covered by this bound.
      const task=tasks[i];
      promote(options.pull?.());
      if(cut(task.upper,lower()))break;
      if(clock()>=deadline||!await search(task)){
        return outcome('timeout','浏览器精确搜索用尽时限',rank.bound(model,Math.max(deferredUpper,task.upper)));
      }
    }
    if(deferredUpper&&!cut(deferredUpper,lower())){
      return outcome('timeout','仍有未排除的库存组合',rank.bound(model,deferredUpper));
    }
    return outcome('optimal','浏览器搜索与上界已闭合',{filledCells:fill?best.filledCells:null,score:best.score});
  };
})(globalThis);

'use strict';

let offer = null;
self.onmessage = async ({data})=>{
  if(data.offer){
    offer=data.offer;
    return;
  }
  const {request,deadline,initial,part}=data;
  try{
    postMessage({type:'ready'});
    const api=self.exactAPI, rank=self.objectiveSearch, fill=request.objective.fillBonus>0;
    let last=null;
    const result=await self.runOfflinePacking(api,request,{
      part,incumbentPieces:initial,timeLimitMs:Math.max(0,deadline-performance.timeOrigin-performance.now()-200),
      pull:()=>{
        const pieces=offer;
        offer=null;
        return pieces;
      },
      onPhase:name=>postMessage({type:'phase',name}),
      onObjectiveBound:value=>postMessage({type:'objectiveBound',value}),
      onBest:best=>{
        if(rank.better(fill,best,last)){
          last=best;
          postMessage({type:'best',pieces:best.pieces});
        }
      },
    });
    postMessage({type:'done',result});
  }catch(error){
    postMessage({type:'error',error:String(error.stack??error)});
  }
};
