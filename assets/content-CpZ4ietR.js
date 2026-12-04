function e(t){if(typeof t!=`object`||!t)return t;let n=Array.isArray(t)?[]:{};for(let r in t)Object.prototype.hasOwnProperty.call(t,r)&&(n[r]=e(t[r]));return n}function t(e,t){for(let n in t)e[n]=t[n];return e}function n(e,t,n){let r,i=this.components[e],a;if(i){let e=t.props||{};typeof e==`function`&&(e=e.bind(this)),a=new i({propData:e,parent:this}),this.$children=this.$children||[],this.$children.push(a),r=a.$mount()}else r=document.createElement(e);if(t){if(t.style){for(let e in t.style)e.startsWith(`--`)?r.style.setProperty(e,t.style[e]):r.style[e]=t.style[e];delete t.style}if(t.on){let e=this;for(let n in t.on){let i=t.on[n];r.addEventListener(n,function(t){Object.prototype.toString.call(t)===`[object CustomEvent]`?i.call(e,t.detail):i.call(e,t)})}delete t.on}t.class&&(t.className=t.class,delete t.class),t.ref&&(this.$refs=this.$refs||{},this.$refs[t.ref]?(Array.isArray(this.$refs[t.ref])||(this.$refs[t.ref]=[this.$refs[t.ref]]),this.$refs[t.ref].push(a||r)):this.$refs[t.ref]=a||r);for(let n in t)if(!(a&&a.$props.hasOwnProperty(n))){if(n===`popovertarget`){r.popoverTargetElement=document.getElementById(n);continue}if(e===`input`&&n===`checked`){t.checked?r.setAttribute(`checked`,t.checked):r.removeAttribute(`checked`);continue}r[n]=t[n]}}let o=Object.prototype.toString.call(n);if(o!==`[object Array]`&&o!==`[object Undefined]`&&(n=[n]),n)for(let e=0;e<n.length;e++){let t=n[e],i=typeof t;i===`function`&&(t=t(),i=typeof t),(i===`number`||i===`string`)&&(t=document.createTextNode(String(t))),r.appendChild(t)}return r}function r(){this.watchs=[]}r.target=null,r.prototype.depect=function(){r.target&&this.watchs.indexOf(r.target)===-1&&(this.watchs.push(r.target),r.target=null)},r.prototype.notify=function(e,t,n){let r=this.watchs;if(r&&r.length>0)for(let i=0;i<r.length;i++)r[i].call(e,t,n)};function i(e){let t=this;Object.keys(e).forEach(n=>{let i=new r,a=e[n];Object.defineProperty(e,n,{get(){return i.depect(),a},set(e){let n=a;n!==e&&(a=e,i.notify(t,e,n))}})})}function a(e,t){r.target=t,typeof e==`string`?(function(){return this[e]}).call(this):e.call(this),r.target=null}function o(e,t){let n=this;Object.keys(this[e]).forEach(r=>{Object.defineProperty(n,r,{get(){return n[e][r]},set(i){t||(n[e][r]=i)}})})}function s(e){this._init(e)}s.prototype._init=function(n){n=t(n,this.$options||{}),this.name=n.name,this.$el=void 0,this.$parent=n.parent,this.$props={};let r=e=>{Object.keys(e).forEach(t=>{this.$props[t]=e[t]})};if(typeof n.propData==`function`){let e=()=>{r(n.propData.call())};a.call(this,e,e)}else r(n.propData||{});i.call(this,this.$props),o.call(this,`$props`,!0),this.$data=e(n.data||{}),i.call(this,this.$data),o.call(this,`$data`,!1);let c=n.watch||{};this._watchFun={};for(let e in c)this._watchFun[e]=c[e],a.call(this,e,function(t,n){this._watchFun[e].call(this,t,n)});let l=n.methods||{};for(let e in l)Object.defineProperty(this,e,{value:l[e].bind(this),writable:!1});let u=n.components||{};this.components={},this.$children=[];for(let e in u){let t=u[e];typeof t==`function`?this.components[e]=s.extend(t()):this.components[e]=s.extend(t)}this.__r=(n.render||function(){throw Error(`必须提供 render 函数来渲染本组件。`)}).bind(this),typeof n.mounted==`function`&&(this.__mounted=n.mounted.bind(this)),typeof n.created==`function`&&n.created.bind(this).call()},s.prototype.$createElement=function(e){return e.call(this,n.bind(this))},s.prototype.$mount=function(e){if(typeof e==`string`&&(e=document.querySelector(e)),e!==void 0&&(!e.tagName||{html:!0,body:!0}[e.tagName.toLowerCase()]))throw Error(`该挂载节点错误，请指定一个存在的非html、body节点。`);let t=this.__r(n.bind(this));return e&&e.replaceWith(t),this.$el=e=t,typeof this.__mounted==`function`&&this.__mounted(),e},s.prototype.$emit=function(e,t){let n=this,r=new CustomEvent(e,{detail:t});setTimeout(function(){n.$el.dispatchEvent(r)})},s.extend=function(t){let n=function(e){this._init(e)};return n.prototype=Object.create(this.prototype),n.prototype.constructor=n,n.prototype.$options=e(t),n},typeof window<`u`&&(window.Baby=s);function c(e,t){return Object.assign({Accept:`application/json, text/plain, */*`},e||{})}function l(e){let{url:t,method:n=`GET`,data:r,headers:i}=e;return new Promise((a,o)=>{let s=new XMLHttpRequest,l=Object.prototype.toString.call(r),u;(l===`[object Object]`||l===`[object String]`)&&(i||={},`Content-Type`in i||(i[`Content-Type`]=`application/json;charset=UTF-8`)),s.open(n,t,!0);let d=c(i,t);for(let e in d)Object.hasOwnProperty.call(d,e)&&s.setRequestHeader(e,d[e]);s.addEventListener(`loadstart`,function(t){e.onBegin&&e.onBegin(t.loaded,t.total)}),s.addEventListener(`progress`,function(t){e.onProgress&&e.onProgress(t.loaded,t.total)}),s.addEventListener(`loadend`,function(t){e.onEnd&&e.onEnd(u,s.response)}),e.originResponse&&(s.responseType=`blob`),s.onreadystatechange=()=>{s.readyState===XMLHttpRequest.DONE&&(s.status>=200&&s.status<300?e.originResponse?a(s.response):(s.getResponseHeader(`Content-Type`)||``).includes(`json`)?a(JSON.parse(s.responseText)):a(s.responseText):(u=`HTTP request failed with status ${s.status}`,o(Error(u))))},s.onerror=()=>{u=`Network error`,o(Error(u))},l===`[object Object]`?s.send(JSON.stringify(r)):l===`[object FormData]`||l===`[object String]`?s.send(r):s.send()})}function u(e){return l(e)}var d={numberRound(e,t=2){let n=parseFloat(`1`+``.padStart(t,`0`));return Math.round(e*n)/n},beautifySize(e,t=2){let n=[`B`,`KB`,`MB`,`GB`,`TB`],r=1024,i=e,a=n.shift();for(;i>r||n.length<=0;)i/=r,a=n.shift();return i=d.numberRound(i,t),i+a},sleep(e){return new Promise(t=>setTimeout(t,e))},fixFileName(e){let t=new Set([`CON`,`PRN`,`AUX`,`NUL`,`COM1`,`COM2`,`COM3`,`COM4`,`COM5`,`COM6`,`COM7`,`COM8`,`COM9`,`LPT1`,`LPT2`,`LPT3`,`LPT4`,`LPT5`,`LPT6`,`LPT7`,`LPT8`,`LPT9`]),n=e.replace(/[^0-9a-zA-Z\u4e00-\u9fff\u3000-\u303F_\-.\[\]!]/gu,``).trim().replace(/^[.]+|[.]+$/g,``);return n===``&&(n=`untitled`),t.has(n.toUpperCase())&&(n=`_`+n),n}},f=class{values;parent;constructor(e){e&&(this.parent=e),this.values={}}get(e){let t=this.values[e];return t==null&&this.parent?this.parent.get(e):t}set(e,t,n=!1){if(n&&this.parent){this.parent.set(e,t,n);return}this.values[e]=t}},p=new Map;function m(e,t){p.set(e,t)}function h(e){return p.get(e)}var g=class{constructor(){}getBefore(e,t,n=``,r){return``}getMarkdown(e,t=``,n){let r=e[0],i=e[1],a=[];for(let t=2;t<e.length;t++)a.push(e[t]);let o=this.getBefore(r,i,t,n),s=``;if(a.length===1&&typeof a[0]==`string`)s=a[0].replace(/\r/g,``);else for(let e=0;e<a.length;e++){let t=a[e],r=h(t[0]);if(!r)throw console.log(JSON.stringify(t,null,2)),Error(`不支持渲染节点：`+t[0]);s+=r.getMarkdown(t,s,new f(n))}let c=this.getAfter(r,i,s,n);if(s.trim().length===0&&!n.get(`allowEmptyContent`))return``;let l=[o,s,c].join(``);return l.trim().length===0?``:l}getAfter(e,t,n=``,r){return``}},ee=class extends g{},_=class extends g{#e;constructor(e){super(),this.#e=e}getBefore(e,t,n,r){return`${this.#e} `}getAfter(e,t,n,r){return`

`}},v=class extends g{#e;#t;constructor(e,t){super(),this.#e=e,this.#t=t}getBefore(e,t,n,r){let i=``;if(t.bold&&(i+=`**`),t.strike&&(i+=`~~`),t.italic&&(i+=t.bold?`_`:`*`),this.#e)i+=this.#e;else return i;return i}getAfter(e,t,n,r){let i=``;if(t.italic&&(i+=t.bold?`_`:`*`),t.strike&&(i+=`~~`),t.bold&&(i+=`**`),this.#t)i=`${this.#t}${i}`;else return i;return i}},te=class extends g{constructor(){super()}getMarkdown(e,t=``,n){return n.set(`allowEmptyContent`,!0),super.getMarkdown(e,t,n)}getAfter(e,t,n=``,r){return`<br>`}},ne=class extends g{getBefore(e,t,n=``,r){return`[`}getAfter(e,t,n=``,r){return`](`+t.href+`)`}},re=class extends g{constructor(){super()}getBefore(e,t,n=``,r){return`![${t.name}](`}getMarkdown(e,t=``,n){return this.getBefore(e[0],e[1],t,n)+e[1].src+this.getAfter(e[0],e[1],t,n)}getAfter(e,t,n=``,r){return`)`}},y=class extends g{pre;#e;constructor(e,t){super(),this.pre=e,this.#e=t}getBefore(e,t,n,r){let i=n.endsWith(`

`)?``:`
`;if(t.list)if(t.list.isOrdered){let e=`listIndex_`+t.list.listId+`_`+t.list.level,n=(r.get(e)||0)+1;r.set(e,n,!0);let a=``;t.list.level>0&&(a=`    `.repeat(t.list.level)),i+=`${a}${n}. `}else i+=`* `;return this.pre&&(i+=`${this.pre}\n`),r.get(`intable`)&&(i=i.trim()),i}getAfter(e,t,n,r){let i=``;return i=this.#e?`\n${this.#e}\n\n`:`

`,r.get(`intable`)&&(i=i.trim()),i}},b=class extends y{constructor(){super(``,``)}getBefore(e,t,n=``,r){return super.getBefore(e,t,n,r)+`[不支持的内容，请到钉钉文档查看](`}getMarkdown(e,t=``,n){let r=n.get(`getDdocUrl`);return[this.getBefore(e[0],e[1],t,n),r(`类型:`+e[1].metadata.type),this.getAfter(e[0],e[1],t,n)].join(``)}getAfter(e,t,n,r){return`)

`}},x=class extends y{constructor(){super(`---`,``)}getMarkdown(e,t=``,n){return n.set(`allowEmptyContent`,!0),super.getMarkdown(e,t,n)}},S=class extends y{constructor(){super("```","```")}getBefore(e,t,n,r){let i=`${n.endsWith(`

`)?``:`
`}${this.pre}${t.syntax||``}\n`;if(t.title){let e=T(t.syntax);i+=`${e} ${t.title}`,e.startsWith(`<!--`)?i+=` -->`:e.startsWith(`/*`)&&(i+=` */`),i+=`

`}return i}},C=class extends v{constructor(){super(``,``)}},w=class extends g{constructor(){super()}getMarkdown(e,t=``,n){let r=``;n.set(`intable`,!0);for(let t=2;t<e.length;t++){let i=e[t];i[1];let a=[];for(let e=2;e<i.length;e++){let t=i[e],r=h(t[0]);if(!r)throw console.log(JSON.stringify(t,null,2)),Error(`不支持渲染节点：${t[0]}`);a.push(r.getMarkdown(t,``,new f(n)).trim())}r+=`| ${a.join(` | `)} |\n`;let o=e[1].uuid+`_hadheader`;if(!n.get(o)){r+=`|`;for(let e in a)r+=` --- |`;r+=`
`,n.set(o,!0,!0)}}return r+`
`}};m(`h1`,new _(`#`)),m(`h2`,new _(`##`)),m(`h3`,new _(`###`)),m(`h4`,new _(`####`)),m(`h5`,new _(`#####`)),m(`br`,new te),m(`a`,new ne),m(`hr`,new x),m(`p`,new y(``,``)),m(`card`,new b),m(`container`,new y(`:::`,`:::`)),m(`tc`,new C),m(`span`,new v(``,``)),m(`cangjie-textinline`,new v("`","`")),m(`inlineCode`,new v("`","`")),m(`code`,new S),m(`root`,new ee),m(`table`,new w),m(`img`,new re);function T(e){switch(e){case`c`:case`c++`:case`cpp`:case`javascript`:case`java`:case`js`:case`ts`:case`typescript`:case`csharp`:case`c#`:case`swift`:case`go`:case`golang`:case`rust`:case`dart`:case`kotlin`:case`delphi`:case`groovy`:case`php`:case`scala`:return`// `;case`python`:case`ruby`:case`perl`:case`bash`:case`shell`:case`powershell`:case`r`:case`elixir`:case`coffeescript`:case`toml`:case`yaml`:return`# `;case`lua`:case`haskell`:case`sql`:return`-- `;case`ini`:return`; `;case`html`:case`xml`:return`<!-- `;case`css`:return`/* `;case`vb`:return`' `;case`abap`:return`" `;case`stata`:return`* `;case`erlang`:case`matlab`:return`% `;case`ocaml`:return`(* `}return`// `}function E(e,t){typeof e==`string`&&(e=JSON.parse(e));let n=Object.values(e.parts).find(e=>e.type===`application/x-alidocs-word`).data.body,r=h(n[0]);if(!r)throw Error(`不支持渲染节点:${r}\n 按F12打开控制台，将`);let i=new f,a=[];return i.set(`getDdocUrl`,e=>(a.push(`发现不支持的内容[${e}]。`),t)),[r.getMarkdown(n,``,i),a]}var D={value:``},O={value:``};function k(e,t){let n=``,r=t.length;for(let i=0;i<e;i++){let e=Math.floor(Math.random()*r);n+=t[e]}return n}function A(){return`${window.location.protocol}//${window.location.host}`}function ie(){return u({url:`${A()}/portal/api/v1/token/getAccessToken`,method:`POST`}).then(e=>e.isSuccess?e:Promise.reject(Error(`getAccessToken Error: `+JSON.stringify(e))))}function ae(){return`4.85.4`}async function oe(e,t,n){if(!window.lwpClient)throw Error(`导出pdf需要lwp通信，当前lwp通信方案不可用。`);let r=await lwpClient.sendMsg(`/r/Adaptor/DingTalkDocI/getDocOpenToken`,{"A-DENTRY-KEY":e,utm_source:`portal`,utm_medium:`portal_space_file_tree`,SOURCE_DOC_APP:`doc`,"A-DOC-KEY":t,mid:k(25,`0192837465`)+` 0`},[n,t]),{body:i,code:a}=r;if(a!==200)throw Error(JSON.stringify(r));return i}function se(){return u({url:`${A()}/api/users/getUserInfo`,method:`POST`}).then(e=>e.isSuccess?e:Promise.reject(Error(`getUserInfo Error: `+JSON.stringify(e))))}async function ce(){if(O.value)return O.value;let e=document.cookie.split(`;`).find(e=>e.includes(`portal_corp_id`));return e?Promise.resolve(e.split(`=`).pop().trim()):se().then(({data:e})=>e.orgs.find(e=>e.isMainOrg).corpId)}async function j(e){if(e.url=`${A()}${e.url}`,e.headers=e.headers||{},!D.value){let{data:e}=await ie();D.value=e.accessToken}return e.headers[`A-Token`]=D.value,e.nocorpid||(O.value||=await ce(),e.headers[`corp-id`]=O.value),u(e).then(e=>{if(!e.isSuccess){let t=`请求失败: ${JSON.stringify(e)}`;return e.errorCode===`1000`||e.errorMsg?.includes(`PERMISSION_NoPermission`)?t=`PERMISSION_NoPermission: 无权限访问此资源`:e.errorMsg&&(t=`${e.errorCode||`ERROR`}: ${e.errorMsg}`),Promise.reject(Error(t))}return e})}async function M(e,t,n,r){if(n.includes(`.`)){let e=n.split(`.`);e.pop(),n=e.join(`.`).trim()}let{data:i}=await F(t,e),[a,o]=E(i.documentContent.checkpoint.content,`https://alidocs.dingtalk.com/i/nodes/${r}`);a=`# ${n}\n\n${a}`;let s=new Blob([a],{type:`text/plain`});return[URL.createObjectURL(s),o]}async function N(e,t,n){if(n.includes(`.`)){let e=n.split(`.`);e.pop(),n=e.join(`.`).trim()}let{data:r}=await F(t,e),i=r.fileMetaInfo.creator.nick,a=r.fileMetaInfo.corpId,o=r.userInfo.orgs.find(e=>e.corpId===a).name,s=`CLOSE`;r.fileMetaInfo.securityPolicyControl.watermarkEnable&&(i=r.fileMetaInfo.securityPolicyControl.watermarkText.rowTwo,o=r.fileMetaInfo.securityPolicyControl.watermarkText.rowOne,s=`OPEN`);let c=JSON.stringify({asl:r.documentContent.checkpoint.content,optionsString:JSON.stringify({openToken:{docOpenToken:await oe(t,e,a),corpId:a,docKey:e},isNew:!0,customConfig:{content:`ONLYCONTENT`,mode:`PORTRAIT`,watermark:s,nick:i,corpName:o,link:``,enableTableAutofitWidth:!0},fileName:n,showDocTitle:!0,ctxVersion:r.documentContent.checkpoint.baseVersion,printStyle:{backgroundColor:`var(--we_bg_default_color, rgba(255, 255, 255, 1))`},version:1,appVersion:ae(),exportType:`pdf`,corpId:a,lang:`zh-CN`})}),{data:l}=await j({url:`/core/api/resources/9/upload_info`,method:`POST`,headers:{"a-doc-key":e,"a-host-doc-key":``},data:{contentType:``,resourceName:e,size:c.length},nocorpid:!0});await u({url:l.uploadUrl,method:`put`,headers:{"Content-Type":``},data:c});let{data:f}=await j({url:`/api/v2/files/createExportJob`,method:`POST`,headers:{"a-dentry-key":t,"a-doc-key":e},data:{scene:`normal`,storagePath:l.storagePath},nocorpid:!0}),p=!1,m=f.url;for(;!p;){await d.sleep(1e3);let{data:n}=await j({url:`/api/v2/files/queryExportStatus?jobId=`+f.jobId,method:`GET`,headers:{"a-dentry-key":t,"a-doc-key":e},nocorpid:!0});if(p=n.done,p)break}return m}async function P(e,t,n,r,i,a,o){if(i.includes(`.`)){let e=i.split(`.`);e.pop(),i=e.join(`.`).trim()}let{data:s}=await F(n,t),c;if(o===`dingTalkdocTodocx`)c=JSON.stringify(Object.values(JSON.parse(s.documentContent.checkpoint.content).parts).find(e=>e.type===`application/x-alidocs-word`).data);else{let e=JSON.parse(s.documentContent.checkpoint.content);e.setting.calc={enableFormulaStatus:!0},c=JSON.stringify({content:e.content,customTabsMeta:e.customTabsMeta,modules:{asyncFunctionCache:[],form:{},dimensionMeta:{},protectionRange:{},follow:{},tag:{},dingtalkTask:[],merge:{},mention:{},appLock:{},lock:{},float:{},filter:{},dataValidation:{},reaction:{},reminder:{},comment:{},filterView:{},pivotTable:{},conditionalFormatting:{},calc:{shared:{exprs:[]}},externalLink:[],table:{},definedName:[]},setting:e.setting,sheetsMeta:e.sheetsMeta,style:e.style,tabs:e.tabs,version:e.version})}let{data:l}=await j({url:`/core/api/resources/9/upload_info`,method:`POST`,headers:{"a-doc-key":t,"a-host-doc-key":``},data:{contentType:``,resourceName:i,size:c.length},nocorpid:!0});await u({url:l.uploadUrl,method:`put`,headers:{"Content-Type":``},data:c});let{data:f}=await j({url:`/core/api/document/submitExportJob`,method:`POST`,headers:{"a-dentry-key":n,"a-doc-key":t},data:{exportType:o,storagePath:l.storagePath},nocorpid:!0}),p=``,m=``;for(;p!==`success`;){await d.sleep(1e3);let{data:e}=await j({url:`/core/api/document/queryExportJobInfo?jobId=`+f.jobId,method:`GET`,headers:{"a-dentry-key":n,"a-doc-key":t},nocorpid:!0});if(p=e.status,p===`success`)m=e.ossUrl;else if(p===`failed`)throw Error(`导出失败`)}return m}function F(e,t=``,n=``){let r={dentryKey:e,pageMode:2,fetchBody:!0};return n&&(r.source=n),j({url:`/api/document/data`,method:`POST`,headers:{"a-dentry-key":e,"a-doc-key":t||``},data:r})}async function I(e,t,n=``,r,i){let a={asl:JSON.stringify(e),optionsString:JSON.stringify(t)};n&&(a.scene=n);let o={"a-dentry-key":r||``};i&&(o[`a-doc-key`]=i);let{data:s}=await j({url:`/api/v2/files/createExportJob`,headers:o,method:`post`,data:a}),{jobId:c,done:l,url:u}=s;for(;!l;){await d.sleep(1e3);let{data:e}=await j({url:`/api/v2/files/queryExportStatus?jobId=${encodeURIComponent(c)}`,method:`get`,headers:{"a-dentry-key":r,"a-doc-key":i}});l=e.done}return u}function L(e){if(!e)return!1;if([`InvalidStateError`,`NotFoundError`,`NotReadableError`,`NoModificationAllowedError`,`AbortError`].includes(e.name))return!0;let t=String(e.message||``);return/state had changed|changed since it was read|no longer exists|could not be read|not readable|not accessible/i.test(t)}async function R(e,t,n,r={}){let i=r.retries??3,a=r.onAttempt||(()=>{}),o;for(let r=1;r<=i;r++)try{a(r);let i=await e.getFileHandle(t,{create:!0}),o=await i.createWritable();try{await o.write(n),await o.close()}catch(e){throw await o.abort().catch(()=>{}),e}let s=await i.getFile();if(s.size!==n.size)throw new DOMException(`文件写入不完整（期望 ${n.size} 字节，实际 ${s.size} 字节）`,`InvalidStateError`);return}catch(e){if(o=e,r>=i||!L(e))throw e;await d.sleep(300*r)}throw o}var{getDocInfo:le,getDocList:z,getSpaceInfo:B,downloadDocument:V,downloadAxls:H,downloadAdoc:U,downloadAmind:W,downloadBoard:ue,httpDownload:de}={getDocInfo(e){return j({url:`/box/api/v2/dentry/info?dentryUuid=`+encodeURIComponent(e),method:`GET`})},getDocList(e,t=``){let n=`pageSize=100&dentryUuid=`+encodeURIComponent(e);return t&&(n+=`&loadMoreId=${encodeURIComponent(t)}`),j({url:`/box/api/v2/dentry/list?`+n,method:`GET`}).then(e=>e)},getSpaceInfo(e){return j(e?{url:`/box/api/v1/space/info?id=`+encodeURIComponent(e),method:`GET`}:{url:`/box/api/v1/mine/space/info`,method:`GET`})},downloadDocument(e){return j({url:`/box/api/v2/file/download?dentryUuid=`+encodeURIComponent(e)+`&supportDownloadTypes=URL_PRE_SIGNATURE,HTTP_TO_CENTER&downloadType=URL_PRE_SIGNATURE`,method:`GET`}).then(e=>e.data.ossUrlPreSignatureInfo.preSignUrls[0])},async downloadAxls(e,t,n,r,i,a){return P(e,t,n,r,i,a,`dingTalksheetToxlsx`)},async downloadAdoc(e,t,n,r,i,a,o){if(o===`.docx`)return P(e,t,n,r,i,a,`dingTalkdocTodocx`);if(o===`.pdf`)return N(t,n,i);if(o===`.md`)return M(t,n,i,e);throw Error(`不支持导出为${o}格式`)},async downloadAmind(e,t){let{data:n}=await F(e),r=JSON.parse(n.documentContent.checkpoint.content),i=Object.values(r.parts).find(e=>e.type===`application/x-alidocs-mind`).data;return I(i,{exportType:`snapshot`,appVersion:`1.28.0`,bizConfig:{mode:2,collapseNodes:[],padding:50,sheetId:`sheet1`,signConfig:{weMind:`钉钉脑图`},placeholder:`请输入文字`,scale:2}},``,e,t)},async downloadBoard(e,t){let{data:n}=await F(e,t,`adraw`),r=JSON.parse(n.documentContent.checkpoint.content),i=Object.values(r.parts).find(e=>e.type===`application/x-alidocs-draw`).data.pages[0],a=0,o=0,s=0,c=0;for(let e=0;e<i.shapes.length;e++){let t=i.shapes[e];t.x<a&&(a=t.x),t.x+t.width>o&&(o=t.x+t.width),t.y<s&&(s=t.y),t.y+t.height>c&&(c=t.y+t.height)}return I(r,{exportType:`snapshot`,bizConfig:{},appVersion:`0.21.2`,width:Math.round(d.numberRound(o-a))+10,height:Math.round(d.numberRound(c-s))+10},`userExport`,e,t)},async httpDownload(e,t){return t||=(()=>{}),new Promise((n,r)=>{u({url:e,method:`get`,originResponse:!0,onBegin(e,n){t({type:`begin`,percent:n?d.numberRound(e/n*100):0})},onProgress(e,n){t({type:`pending`,percent:n?d.numberRound(e/n*100):0,loaded:e,total:n})},onEnd(e,i){e?(t({type:`error`,error:e}),r(Error(e))):(t({type:`downloaded`}),n(i))}}).catch(r)})}},G=[`🕐`,`🕑`,`🕒`,`🕓`,`🕔`,`🕕`,`🕖`,`🕗`,`🕘`,`🕙`,`🕚`,`🕛`],fe={name:`loading`,render:function(e){return e(`span`,{},G[this.clockIndex])},methods:{$start(){this.isRuning=!0},$stop(){this.isRuning=!1}},watch:{isRuning(e){if(e){let e=this;window.requestAnimationFrame(function t(){Date.now()-e.lastIndexTime>=30&&(e.clockIndex+1>=G.length?e.clockIndex=0:e.clockIndex+=1,e.lastIndexTime=Date.now()),e.isRuning&&window.requestAnimationFrame(t)})}},clockIndex(e){this.$el.innerText=G[e]}},data:{isRuning:!1,lastIndexTime:0,clockIndex:0}},pe=`dddd-`;function K(e){return pe+e}function q(e,t){return localStorage.getItem(K(e))??t}function J(e,t){localStorage.setItem(K(e),t)}var Y={EXPORT_ADOC_AS:`export_adoc_as`,EXPORT_AXLS_AS:`export_axls_as`,EXPORT_ADRAW_AS:`export_adraw_as`,EXPORT_AMIND_AS:`export_amind_as`},X="1.1.0",Z={props:{dentryInfo:{type:Object},hasmoredata:{type:Boolean}},components:{DentryItem:()=>Z,Loading:fe},created(){this.hasMore=this.$props.hasmoredata},render(e){let t=`📄`,n=``;this.dentryInfo.dentryType===`folder`?t=`📁`:this.dentryInfo.fileSize?(n=d.beautifySize(this.dentryInfo.fileSize),n=d.beautifySize(this.dentryInfo.fileSize)):n=`-`;let r=this.dentryInfo.name+n;if(!this.dentryInfo.hasChildren)return e(`li`,{},[e(`label`,{class:`file-item-label`},[e(`input`,{ref:`checkbox`,class:`dddd-checkbox dddd-checkbox-xs`,type:`checkbox`,on:{change:this.onSelectChange}}),e(`span`,{class:`file-icon`},t),e(`span`,{class:`file-name`},[e(`span`,{on:{click:this.onDentryItemClick},title:r},this.dentryInfo.name),e(`span`,{class:`file-size`},n)]),e(`span`,{ref:`downloadStat`,class:`download-status hidden`},[e(`div`,{ref:`downloadProgress`,role:`progressbar`,class:`dddd-radial-progress`,style:{"--dddd-value":`0`,"--size":`14px`,"--thickness":`2px`}},`0%`),e(`span`,{ref:`downloadResult`,class:`hidden`},`❗`)])])]);let i=[];return(this.dentryInfo.children||[]).length>0&&(this.dentryInfo.children||[]).map(t=>{i.push(e(`DentryItem`,{ref:`di`,on:{selectChange:this.onChildrenSelectChange},props:()=>({dentryInfo:t,hasmoredata:!0})}))}),e(`li`,{class:``},[e(`details`,{ref:`details`,open:!1,on:{toggle:this.onChildrenOpenChange}},[e(`summary`,{class:`folder-item-summary`},[e(`input`,{ref:`checkbox`,class:`dddd-checkbox dddd-checkbox-xs`,type:`checkbox`,on:{change:this.onSelectChange}}),e(`span`,{class:`folder-icon`},[e(`span`,{ref:`diricon`},t),e(`Loading`,{ref:`loading`,class:`hidden`})]),e(`span`,{class:`folder-name`,on:{click:this.onDentryItemClick},title:this.dentryInfo.name},this.dentryInfo.name)]),e(`ul`,{ref:`children`,class:`folder-children`},i)])])},methods:{onChildrenSelectChange(e){this.$emit(`selectChange`,{data:[this.dentryInfo,...e.data],selected:e.selected})},async onSelectChange(){let e=this.$refs.checkbox.checked;if(this.$emit(`selectChange`,{data:[this.dentryInfo],selected:e}),this.dentryInfo.hasChildren)if(this.hasMore)for(;this.hasMore;)await this.loadChildrenData(e,this.loadMoreId);else{let t=this.$refs.di;if(!t)return;Array.isArray(t)||(t=[t]);for(let n=0;n<t.length;n++)t[n].$select(e)}},onDentryItemClick(){this.dentryInfo.hasChildren||(this.$refs.checkbox.checked=!this.$refs.checkbox.checked,this.onSelectChange())},async loadChildrenData(e,t){this.$refs.diricon&&this.$refs.diricon.classList.add(`hidden`),this.$refs.loading&&this.$refs.loading.$el&&this.$refs.loading.$el.classList.remove(`hidden`);let{data:n}=await z(this.dentryInfo.dentryUuid,t);this.dentryInfo.children=n.children,this.hasMore=n.hasMore,this.loadMoreId=n.loadMoreId||``;for(let t=0;t<this.dentryInfo.children.length;t++)this.addDentry(this.dentryInfo.children[t],e);this.$refs.diricon&&this.$refs.diricon.classList.remove(`hidden`),this.$refs.loading&&this.$refs.loading.$el&&this.$refs.loading.$el.classList.add(`hidden`)},async onChildrenOpenChange(){if(this.$refs.details.open)for(;this.hasMore;)await this.loadChildrenData(this.$refs.checkbox.checked,this.loadMoreId)},addDentry(e,t){let n=this.$createElement(t=>t(`DentryItem`,{ref:`di`,on:{selectChange:this.onChildrenSelectChange},props:()=>({dentryInfo:e,hasmoredata:!0})}));if(t){let e=this.$refs.di;if(!e)return;Array.isArray(e)||(e=[e]);for(let n=0;n<e.length;n++)e[n].$select(t)}this.$refs.children.append(n)},$select(e){this.$refs.checkbox.checked!==e&&(this.$refs.checkbox.checked=e,this.onSelectChange())},$hasSelected(){if(this.$refs.checkbox.checked)return!0;let e=this.$refs.di;if(!e)return!1;Array.isArray(e)||(e=[e]);for(let t=0;t<e.length;t++){let n=e[t].$hasSelected();if(n)return n}return!1},async $download(e,t,n,r=[],i=null){let a=this.$refs.checkbox.checked,o=this.$hasSelected(),s=d.fixFileName(this.dentryInfo.name),c=null,l=``;if(a){if(this.dentryInfo.dentryType!==`folder`)try{this.$refs.downloadStat&&this.$refs.downloadStat.classList.remove(`hidden`);let r=this.dentryInfo.extension,a=``;r===`adraw`?a=q(Y.EXPORT_ADRAW_AS,`.jpg`):r===`amind`?a=q(Y.EXPORT_AMIND_AS,`.jpg`):r===`adoc`?a=i?.documentFormat || defaultDocumentFormat:r===`axls`&&(a=q(Y.EXPORT_AXLS_AS,`.xlsx`)),l=s+a,this.$refs.downloadProgress&&this.$refs.downloadProgress.style.setProperty(`--dddd-value`,`16`);const {blob:c,warnings}=await fetchDentryExport(this.dentryInfo,a,percent=>{const progress=this.$refs.downloadProgress;if(progress){progress.style.setProperty("--dddd-value",String(percent));progress.textContent=percent+"%"}});if(warnings.length)t.push({name:l,warns:warnings});await R(e,l,c,{retries:3,onAttempt(e){e>1&&console.warn(`写入 ${l} 失败，正在进行第 ${e} 次尝试...`)}}),this.$refs.downloadProgress&&(this.$refs.downloadProgress.style.setProperty(`--dddd-value`,`100`),this.$refs.downloadProgress.textContent=`100%`,this.$refs.downloadProgress.classList.add(`hidden`)),this.$refs.downloadResult&&(this.$refs.downloadResult.classList.remove(`hidden`),this.$refs.downloadResult.textContent=`✅`,this.$refs.downloadResult.title=`下载完成`);try{await this.writeMetadataFile(e,l,n,a)}catch(e){console.warn(`写入元数据文件失败（不影响文档导出）：`+(e&&e.message||e))}i&&i.onDownloadSuccess&&i.onDownloadSuccess()}catch(e){let t=e&&e.message||String(e);console.log(`下载请求出错：`+t);let n=/PERMISSION_NoPermission|无权限|NoPermission|status 40[13]/.test(t),r=e&&e.name===`InvalidStateError`||/state had changed|changed since it was read|no longer exists|could not be read|not readable/i.test(t),a;a=n?`无权限访问此文档`:r?`写入文件失败：文件状态被外部程序改变。请重试，或把导出目录换成本地非同步文件夹（避免 OneDrive/坚果云等同步盘），并关闭正在占用该文件的程序（Excel/WPS 等）`:`下载请求出错：`+t,this.$refs.downloadProgress&&this.$refs.downloadProgress.classList.add(`hidden`),this.$refs.downloadResult&&(this.$refs.downloadResult.classList.remove(`hidden`),this.$refs.downloadResult.textContent=n?`🔒`:`❗`,this.$refs.downloadResult.title=a),this.$el&&(this.$el.title=a),i&&i.onDownloadFailed&&i.onDownloadFailed(l||s,a)}(this.dentryInfo.dentryType===`folder`||this.dentryInfo.hasChildren)&&(c=await e.getDirectoryHandle(s+(this.dentryInfo.dentryType===`folder`?``:`_dir`),{create:!0}))}else o&&(c=await e.getDirectoryHandle(s+(this.dentryInfo.dentryType===`folder`?``:`_dir`),{create:!0}));if(o){let e=this.$refs.di;if(!e)return;Array.isArray(e)||(e=[e]);let a=[...r,s];for(let r=0;r<e.length;r++)await e[r].$download(c,t,n,a,i)}},async writeMetadataFile(e,t,n,r){let i={version:`1.0.0`,source:`dingtalk-docs`,exportTool:`xiaoyaosearch-dingding-export`,exportToolVersion:X,exportTime:n,file:{fileName:t,originalName:this.dentryInfo.name,dentryUuid:this.dentryInfo.dentryUuid,dentryKey:this.dentryInfo.dentryKey,docKey:this.dentryInfo.docKey,url:`https://alidocs.dingtalk.com/i/nodes/${this.dentryInfo.dentryUuid}`,fileSize:this.dentryInfo.fileSize,extension:this.dentryInfo.extension,exportFormat:r,contentType:this.dentryInfo.contentType}},a=`${t}.xyddjson`,o=await(await e.getFileHandle(a,{create:!0})).createWritable();await o.write(JSON.stringify(i,null,2)),await o.close()}},data:{hasMore:!0,loadMoreId:``}};function Q(e,t,n){let r=new s({render(r){let i=[];return n?(i.push(r(`button`,{class:`dddd-btn dddd-btn-primary text-white`,on:{click:this.onConfirmClick}},`确定`)),i.push(r(`button`,{class:`dddd-btn`,on:{click:this.onCloseClick}},`取消`))):i.push(r(`button`,{class:`dddd-btn`,on:{click:this.onConfirmClick}},`关闭`)),r(`div`,{class:`dddd-modal ddddddoc-root`},[r(`div`,{class:`dddd-modal-box`},[r(`h3`,{class:`text-lg font-bold`},e),r(`p`,{class:`py-4`},t),r(`div`,{class:`dddd-modal-action`},i)])])},mounted(){},methods:{$show(){this.$el.setAttribute(`open`,!0)},$close(){this.$el.removeAttribute(`open`),setTimeout(()=>{this.$el.remove()},300)},onConfirmClick(){n&&n(),this.$close()},onCloseClick(){this.$close()}}}),i=r.$mount();document.querySelector(`.my-dingdocdownloader`).append(i),r.$show()}function $(e,t){Q(e,t)}function me(e,t,n){Q(e,t,n)}var he=[`alidocs.dingtalk.com`,`docs.dingtalk.com`],ge={render:renderBatch,components:{DentryItem:Z},created(){},mounted(){this.reload()},methods:{readCurrentPage(){this.$refs.progressTip.classList.remove(`text-error`),this.$refs.progressTip.textContent=`正在读取当前页面...`,this.$refs.progress.classList.remove(`hidden`),this.$refs.reloadBtn.classList.add(`hidden`);let e=window.location.href;if(!he.some(t=>e.includes(t))){this.$refs.progressTip.classList.add(`text-error`),this.$refs.progressTip.textContent=`读取失败，当前页面不是钉钉文档页面。请打开钉钉文档页面后再打开本工具。`,this.$refs.progress.classList.add(`hidden`),this.$emit(`dddd_notdd`);return}const node=location.pathname.match(/^\/i\/nodes\/([^/]+)/)?.[1];if(node)return this.showCurrentAndSiblings(node);if(e.includes("/i/desktop/folders"))return this.getDocInfoAndChild(e.split("?")[0].split("/").filter(Boolean).at(-1));if(e.includes(`/i/desktop/my-space`)){return this.getMySpaceInfo()}if(e.includes(`/i/spaces/`)){let t=e.replace(/\/?overview/g,``).split(`/`).pop().trim();return this.getSpaceInfo(t)}this.$refs.progressTip.classList.remove(`text-error`),this.$refs.progressTip.textContent=`请打开某个知识库之后再运行本工具。`,this.$refs.progress.classList.add(`hidden`),this.$refs.reloadBtn.classList.remove(`hidden`)},reload:reloadBatch,async onDownloadClick(){let e=this.$refs.di;if(!e||(Array.isArray(e)||(e=[e]),this.selecteds.length<=0))return;if(this.exporting)return;this.exporting=true;this.$refs.downloadBtn.disabled=true;this.documentFormat=defaultDocumentFormat;this.downloadProgress={total:this.countTotalFiles(e),success:0,failed:0},this.failedFiles=[],this.$refs.overallProgress.classList.remove(`hidden`),this.updateOverallProgress();let t=[],n=new Date().toISOString();try{let r=await window.showDirectoryPicker({mode:"readwrite"});for(let i=0;i<e.length;i++)await e[i].$download(r,t,n,[],this);(t.length>0||this.failedFiles.length>0)&&this.showExportResult(t,this.failedFiles)}catch(e){if(e.code===DOMException.ABORT_ERR)return;$(`出错`,`下载出错了：${e.message}`)}finally{this.exporting=false;this.$refs.downloadBtn.disabled=false}},countTotalFiles(e){let t=0,n=e=>{e.$refs.checkbox.checked&&e.dentryInfo.dentryType!==`folder`&&t++;let r=e.$refs.di;r&&(Array.isArray(r)||(r=[r]),r.forEach(e=>n(e)))};return Array.isArray(e)||(e=[e]),e.forEach(e=>n(e)),t},updateOverallProgress(){let{total:e,success:t,failed:n}=this.downloadProgress;this.$refs.overallProgress.textContent=`${t}/${e}${n>0?`（失败${n}）`:``}`},onDownloadSuccess(){this.downloadProgress.success++,this.updateOverallProgress()},onDownloadFailed(e,t){this.downloadProgress.failed++,this.failedFiles.push({name:e||`未知文件`,reason:t||`未知错误`}),this.updateOverallProgress()},onDentrySelectChange(e){let t=e.data,n=e.selected,r=this.selecteds.findIndex(t=>t[t.length-1].dentryUuid===e.data[e.data.length-1].dentryUuid);r===-1&&n?this.selecteds.push(t):r!==-1&&!n&&this.selecteds.splice(r,1)},getDocInfoAndChild,showCurrentAndSiblings,presentBatchEntries,async getMySpaceInfo(){let{data:e}=await B();await this.getDocInfoAndChild(e.rootDentryUuid)},async getSpaceInfo(e){let{data:t}=await B(e);this.$refs.progressTip.textContent=t.name,await this.getDocInfoAndChild(t.rootDentryUuid)},addDentry(e,pendingChildren=false){this.dentrys.push(e),this.$refs.list.append(this.$createElement(t=>t(`DentryItem`,{ref:`di`,props:()=>({dentryInfo:e,hasmoredata:pendingChildren}),on:{selectChange:this.onDentrySelectChange}})))},showExportResult:showBatchResult,showReadError},data:{accessToken:``,selecteds:[],dentrys:[],downloadProgress:{total:0,success:0,failed:0},failedFiles:[]}};
const docFormats = [".docx", ".pdf", ".md"];
const oldDocumentFormat = q(Y.EXPORT_ADOC_AS, ".docx");
let defaultDocumentFormat = docFormats.includes(oldDocumentFormat) ? oldDocumentFormat : ".docx";
chrome.storage.onChanged.addListener((changes, area) => {
    const format = changes.documentFormat?.newValue;
    if (area === "local" && docFormats.includes(format)) defaultDocumentFormat = format;
});
void chrome.storage.local.get("documentFormat").then(({documentFormat}) => {
    if (docFormats.includes(documentFormat)) defaultDocumentFormat = documentFormat;
    else if (defaultDocumentFormat !== ".docx") {
        return chrome.storage.local.set({documentFormat: defaultDocumentFormat});
    }
}).catch(() => {});

function renderBatch(h) {
    return h("section", {class: "xy-batch-body"}, [
        h("div", {class: "xy-batch-toolbar"}, [
            h("div", {ref: "progressTip", role: "status", class: "xy-batch-title"}, "正在读取文件…"),
            h("a", {ref: "reloadBtn", class: "dddd-link hidden", on: {click: this.reload}}, "重试"),
        ]),
        h("progress", {ref: "progress", class: "dddd-progress", style: {width: "100%"}, ariaLabel: "正在读取文件"}),
        h("ul", {ref: "list", class: "dddd-menu dddd-menu-sm w-full hidden xy-batch-list"}),
        h("div", {class: "xy-batch-footer"}, [
            h("span", {ref: "overallProgress", class: "hidden", role: "status"}, "0/0"),
            h("button", {ref: "downloadBtn", type: "button", class: "xy-export-primary hidden", on: {click: this.onDownloadClick}}, "下载选中"),
        ]),
    ]);
}

function showReadError(error) {
    this.$refs.progressTip.textContent = error.message ? "读取失败：" + error.message : "读取失败";
    this.$refs.progressTip.classList.add("text-error");
    this.$refs.progress.classList.add("hidden");
    this.$refs.reloadBtn.classList.remove("hidden");
}

async function reloadBatch() {
    if (this.loading || this.exporting) return;
    this.loading = true;
    this.selecteds = [];
    this.dentrys = [];
    this.$children.length = 0;
    delete this.$refs.di;
    this.$refs.list.replaceChildren();
    this.$refs.list.classList.add("hidden");
    this.$refs.downloadBtn.classList.add("hidden");
    this.$refs.overallProgress.classList.add("hidden");
    try {
        await this.readCurrentPage();
    } catch (error) {
        this.showReadError(error);
    } finally {
        this.loading = false;
    }
}

async function readDirectory(node, firstPage) {
    const first = firstPage ?? await readCurrentEntry(node);
    const entries = new Map((first.children ?? []).map(entry => [entry.dentryUuid, entry]));
    const cursors = new Set();
    let page = first;
    while (page.hasMore) {
        const cursor = page.loadMoreId;
        if (!cursor || cursors.has(cursor)) throw new Error("钉钉未返回完整的目录列表");
        cursors.add(cursor);
        ({data: page} = await z(node, cursor));
        for (const entry of page.children ?? []) entries.set(entry.dentryUuid, entry);
    }
    return {...first, children: [...entries.values()], hasMore: false};
}

function presentBatchEntries(title, entries, hasUnloadedChildren = false) {
    this.$refs.progressTip.textContent = title;
    this.$refs.progress.classList.add("hidden");
    for (const entry of entries) this.addDentry(entry, hasUnloadedChildren && Boolean(entry.hasChildren));
    this.$refs.list.classList.remove("hidden");
    this.$refs.downloadBtn.classList.remove("hidden");
}

async function getDocInfoAndChild(node) {
    const directory = await readDirectory(node);
    this.presentBatchEntries(directory.name, [directory]);
}

async function renderedSiblings(current, node) {
    const rows = [...document.querySelectorAll(".MAINSITE_CATALOG-node-tree-list [data-rbd-draggable-id]")];
    const currentRow = rows.find(row => row.dataset.rbdDraggableId === node);
    const currentLabel = currentRow?.querySelector(".node-text-normal");
    if (!currentLabel?.getClientRects().length) return [];
    const currentIndent = currentLabel.getBoundingClientRect().left;
    const ids = [...new Set(rows.filter(row => {
        const label = row.querySelector(".node-text-normal");
        return row !== currentRow && label?.getClientRects().length &&
            Math.abs(label.getBoundingClientRect().left - currentIndent) < 2;
    }).map(row => row.dataset.rbdDraggableId).filter(Boolean))];

    const siblings = [];
    for (let offset = 0; offset < ids.length; offset += 6) {
        const entries = await Promise.allSettled(ids.slice(offset, offset + 6).map(id => le(id)));
        for (const result of entries) {
            const entry = result.status === "fulfilled" ? result.value.data : null;
            if (entry?.dentryUuid && entry.parentDentryUuid === current.parentDentryUuid) siblings.push(entry);
        }
    }
    return siblings;
}

async function showCurrentAndSiblings(node) {
    const current = await readCurrentEntry(node);
    if (current.dentryType === "folder" || current.root) {
        const contents = await readDirectory(node, current);
        this.presentBatchEntries(contents.name, [contents]);
        return;
    }
    const parentId = current.parentDentryUuid;
    if (!parentId || parentId === node) {
        this.presentBatchEntries("当前文件", [current], true);
        return;
    }
    let parent;
    try {
        parent = await readDirectory(parentId);
    } catch (error) {
        console.debug("钉钉文档下载：无法读取直属目录", error);
        const siblings = await renderedSiblings(current, node);
        this.presentBatchEntries(siblings.length ? "同目录文件" : "当前文件（目录不可读）", [current, ...siblings], true);
        this.$refs.reloadBtn.classList.remove("hidden");
        return;
    }
    const siblings = parent.children.filter(entry => entry.dentryUuid && entry.dentryUuid !== current.dentryUuid);
    this.presentBatchEntries(siblings.length ? (parent.name || "同目录文件") : "当前文件", [current, ...siblings], true);
}

function showBatchResult(warnings, failures = []) {
    $("批量导出结果", this.$createElement(h => h("div", {}, [
        ...failures.map(({name, reason}) => h("div", {class: "xy-batch-message"}, [h("strong", {}, name), h("div", {}, reason)])),
        ...warnings.map(({name, warns}) => h("div", {class: "xy-batch-message"}, [h("strong", {}, name), ...warns.map(warning => h("p", {}, warning))])),
    ])));
}

async function fetchDentryExport(entry, format, onProgress) {
    const {extension, dentryUuid, docKey, dentryKey, contentType, name, fileSize} = entry;
    let url;
    let warnings = [];
    if (extension === "adraw") url = await ue(dentryKey, docKey);
    else if (extension === "amind") url = await W(dentryKey, docKey);
    else if (extension === "axls") url = await H(dentryUuid, docKey, dentryKey, contentType, name, fileSize);
    else if (extension === "adoc") {
        const result = await U(dentryUuid, docKey, dentryKey, contentType, name, fileSize, format);
        if (Array.isArray(result)) {
            [url, warnings = []] = result;
        } else url = result;
    } else if (contentType !== "alidoc" && contentType !== "link") url = await V(dentryUuid);
    else throw new Error("此文件类型不支持导出");

    onProgress?.(25);
    const blob = await de(url, event => {
        if (event.type === "pending") onProgress?.(Math.round(event.percent * 0.75) + 25);
    });
    return {blob, warnings};
}

async function readCurrentEntry(node) {
    const {data} = await z(node);
    return data;
}

function formatsForEntry(entry) {
    if (!entry || entry.dentryType === "folder") return [];
    switch (entry.extension) {
        case "adoc": return [".docx", ".pdf"];
        case "axls": return [".xlsx"];
        case "adraw":
        case "amind": return [".jpg"];
        default: return entry.contentType === "alidoc" || entry.contentType === "link" ? [] : [""];
    }
}

async function exportCurrentEntry(entry, format, onProgress) {
    if (!formatsForEntry(entry).includes(format)) throw new Error("当前文件不支持此格式");
    const directory = await window.showDirectoryPicker({mode: "readwrite"});
    const name = d.fixFileName(entry.name) + format;
    const {blob} = await fetchDentryExport(entry, format, onProgress);
    await R(directory, name, blob);
    try {
        await Z.methods.writeMetadataFile.call({dentryInfo: entry}, directory, name, new Date().toISOString(), format);
    } catch (error) {
        console.warn("钉钉导出：元数据写入失败", error);
    }
    return name;
}

function mountBatch(target) {
    const instance = new s({
        components: {Batch: ge},
        render(h) { return h("div", {class: "xy-batch-surface"}, [h("Batch", {})]); },
    });
    target.append(instance.$mount());
}

globalThis.xiaoyaoExportBridge = {readCurrentEntry, formatsForEntry, exportCurrentEntry, mountBatch};
