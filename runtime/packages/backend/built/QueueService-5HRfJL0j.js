import{a as e,i as t,r as n,s as r,t as i}from"./rolldown-runtime-Clg5nI2T.js";import{D as a,k as o}from"./common-B2ioLmG4.js";import{n as s,r as c,t as l}from"./LoggerService-DxdcKoUV.js";import{a as u,o as d,t as f}from"./tslib.es6-IF5OZJ0k.js";import{F as p}from"./Meta-CG0coZE8.js";import{n as m,t as h}from"./decorateParam-CbW1TGB1.js";import{n as g,r as _,t as v}from"./decorate-DQ4XDyeY.js";import{t as y}from"./slacc-O8T_EX4r.js";import{i as b,n as x,t as S}from"./from-BpOkSr-D.js";import{EventEmitter as C}from"node:events";import{Buffer as w}from"node:buffer";import ee,{hostname as te}from"node:os";import{createRequire as ne}from"module";import*as T from"crypto";import*as re from"node:path";import{debuglog as ie,deprecate as ae,promisify as oe,types as se}from"node:util";import*as ce from"node:crypto";import{createHash as le,randomUUID as ue,randomUUID as de}from"node:crypto";import{URL as fe,format as pe}from"node:url";import*as E from"node:net";import{createServer as me,isIP as he}from"node:net";import*as ge from"node:fs";import _e,*as ve from"node:http";import ye,*as be from"node:https";import xe from"node:zlib";import*as Se from"node:stream";import Ce,{PassThrough as we,Readable as Te,pipeline as Ee}from"node:stream";import{ADDRCONFIG as De,ALL as Oe,V4MAPPED as ke,lookup as Ae,promises as je}from"node:dns";import{fork as Me}from"node:child_process";import Ne from"ipaddr.js";import{Worker as Pe}from"node:worker_threads";const Fe=import.meta.filename;import.meta.dirname;import{createRequire as Ie}from"node:module";Ie(import.meta.url),d();var Le=/* @__PURE__ */ r(p(),1),Re=/* @__PURE__ */ r(c()),RedisKVCache=class{redisClient;name;lifetime;memoryCache;fetcher;toRedisConverter;fromRedisConverter;constructor(e,t,n){this.redisClient=e,this.name=t,this.lifetime=n.lifetime,this.memoryCache=new MemoryKVCache(n.memoryCacheLifetime),this.fetcher=n.fetcher,this.toRedisConverter=n.toRedisConverter,this.fromRedisConverter=n.fromRedisConverter}async set(e,t){this.memoryCache.set(e,t),this.lifetime===1/0?await this.redisClient.set(`kvcache:${this.name}:${e}`,this.toRedisConverter(t)):await this.redisClient.set(`kvcache:${this.name}:${e}`,this.toRedisConverter(t),`EX`,Math.round(this.lifetime/1e3))}async get(e){let t=this.memoryCache.get(e);if(t!==void 0)return t;let n=await this.redisClient.get(`kvcache:${this.name}:${e}`);if(n==null)return;let r=this.fromRedisConverter(n);return r!==void 0&&this.memoryCache.set(e,r),r}async delete(e){this.memoryCache.delete(e),await this.redisClient.del(`kvcache:${this.name}:${e}`)}async fetch(e){let t=await this.get(e);if(t!==void 0)return t;let n=await this.fetcher(e);return await this.set(e,n),n}async refresh(e){let t=await this.fetcher(e);await this.set(e,t)}gc(){this.memoryCache.gc()}dispose(){this.memoryCache.dispose()}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Object]),g(`design:returntype`,Promise)],RedisKVCache.prototype,`set`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,Promise)],RedisKVCache.prototype,`get`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,Promise)],RedisKVCache.prototype,`delete`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,Promise)],RedisKVCache.prototype,`fetch`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,Promise)],RedisKVCache.prototype,`refresh`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,void 0)],RedisKVCache.prototype,`gc`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,void 0)],RedisKVCache.prototype,`dispose`,null);var RedisSingleCache=class{redisClient;name;lifetime;memoryCache;fetcher;toRedisConverter;fromRedisConverter;constructor(e,t,n){this.redisClient=e,this.name=t,this.lifetime=n.lifetime,this.memoryCache=new MemorySingleCache(n.memoryCacheLifetime),this.fetcher=n.fetcher,this.toRedisConverter=n.toRedisConverter,this.fromRedisConverter=n.fromRedisConverter}async set(e){this.memoryCache.set(e),this.lifetime===1/0?await this.redisClient.set(`singlecache:${this.name}`,this.toRedisConverter(e)):await this.redisClient.set(`singlecache:${this.name}`,this.toRedisConverter(e),`EX`,Math.round(this.lifetime/1e3))}async get(){let e=this.memoryCache.get();if(e!==void 0)return e;let t=await this.redisClient.get(`singlecache:${this.name}`);if(t==null)return;let n=this.fromRedisConverter(t);return n!==void 0&&this.memoryCache.set(n),n}async delete(){this.memoryCache.delete(),await this.redisClient.del(`singlecache:${this.name}`)}async fetch(){let e=await this.get();if(e!==void 0)return e;let t=await this.fetcher();return await this.set(t),t}async refresh(){let e=await this.fetcher();await this.set(e)}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,Promise)],RedisSingleCache.prototype,`set`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,Promise)],RedisSingleCache.prototype,`get`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,Promise)],RedisSingleCache.prototype,`delete`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,Promise)],RedisSingleCache.prototype,`fetch`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,Promise)],RedisSingleCache.prototype,`refresh`,null);var MemoryKVCache=class{lifetime;limit;cache=/* @__PURE__ */ new Map;gcIntervalHandle=setInterval(()=>this.gc(),18e4);constructor(e,t=1/0){this.lifetime=e,this.limit=t}set(e,t){if(this.limit<=0)throw Error(`Limit must be greater than 0`);if(this.limit!==1/0)for(this.gc(),this.cache.delete(e);this.cache.size>=this.limit;){let e=this.cache.keys().next().value;if(e==null)throw Error(`Cache is empty but size exceeds the limit`);this.cache.delete(e)}this.cache.set(e,{date:Date.now(),value:t})}get(e){let t=this.cache.get(e);if(t!=null){if(Date.now()-t.date>this.lifetime)this.cache.delete(e);else return this.limit!==1/0&&(this.cache.delete(e),this.cache.set(e,t)),t.value}}delete(e){this.cache.delete(e)}async fetch(e,t,n){let r=this.get(e);if(r!==void 0){if(n){if(n(r))return r}else return r}let i=await t();return this.set(e,i),i}async fetchMaybe(e,t,n){let r=this.get(e);if(r!==void 0){if(n){if(n(r))return r}else return r}let i=await t();return i!==void 0&&this.set(e,i),i}gc(){let e=Date.now();for(let[t,{date:n}]of this.cache.entries())e-n>=this.lifetime&&this.cache.delete(t)}dispose(){clearInterval(this.gcIntervalHandle)}get entries(){return this.cache.entries()}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Object]),g(`design:returntype`,void 0)],MemoryKVCache.prototype,`set`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,Object)],MemoryKVCache.prototype,`get`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,void 0)],MemoryKVCache.prototype,`delete`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Function,Function]),g(`design:returntype`,Promise)],MemoryKVCache.prototype,`fetch`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Function,Function]),g(`design:returntype`,Promise)],MemoryKVCache.prototype,`fetchMaybe`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,void 0)],MemoryKVCache.prototype,`gc`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,void 0)],MemoryKVCache.prototype,`dispose`,null);var MemorySingleCache=class{lifetime;cachedAt=null;value;constructor(e){this.lifetime=e}set(e){this.cachedAt=Date.now(),this.value=e}get(){if(this.cachedAt!=null){if(Date.now()-this.cachedAt>this.lifetime)this.value=void 0,this.cachedAt=null;else return this.value}}delete(){this.value=void 0,this.cachedAt=null}async fetch(e,t){let n=this.get();if(n!==void 0){if(t){if(t(n))return n}else return n}let r=await e();return this.set(r),r}async fetchMaybe(e,t){let n=this.get();if(n!==void 0){if(t){if(t(n))return n}else return n}let r=await e();return r!==void 0&&this.set(r),r}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],MemorySingleCache.prototype,`set`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,Object)],MemorySingleCache.prototype,`get`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,void 0)],MemorySingleCache.prototype,`delete`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Function,Function]),g(`design:returntype`,Promise)],MemorySingleCache.prototype,`fetch`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Function,Function]),g(`design:returntype`,Promise)],MemorySingleCache.prototype,`fetchMaybe`,null);const{Resolver:ze}=je,D=Symbol(`cacheableLookupCreateConnection`),Be=Symbol(`cacheableLookupInstance`),Ve=Symbol(`expires`),He=typeof Oe==`number`,verifyAgent=e=>{if(!(e&&typeof e.createConnection==`function`))throw Error(`Expected an Agent instance as the first argument`)},map4to6=e=>{for(let t of e)t.family!==6&&(t.address=`::ffff:${t.address}`,t.family=6)},getIfaceInfo=()=>{let e=!1,t=!1;for(let n of Object.values(ee.networkInterfaces()))for(let r of n)if(!r.internal&&(r.family===`IPv6`?t=!0:e=!0,e&&t))return{has4:e,has6:t};return{has4:e,has6:t}},isIterable=e=>Symbol.iterator in e,ignoreNoResultErrors=e=>e.catch(e=>{if(e.code===`ENODATA`||e.code===`ENOTFOUND`||e.code===`ENOENT`)return[];throw e}),Ue={ttl:!0},We={all:!0},Ge={all:!0,family:4},Ke={all:!0,family:6};var CacheableLookup=class{constructor({cache:e=/* @__PURE__ */ new Map,maxTtl:t=1/0,fallbackDuration:n=3600,errorTtl:r=.15,resolver:i=new ze,lookup:a=Ae}={}){if(this.maxTtl=t,this.errorTtl=r,this._cache=e,this._resolver=i,this._dnsLookup=a&&oe(a),this.stats={cache:0,query:0},this._resolver instanceof ze?(this._resolve4=this._resolver.resolve4.bind(this._resolver),this._resolve6=this._resolver.resolve6.bind(this._resolver)):(this._resolve4=oe(this._resolver.resolve4.bind(this._resolver)),this._resolve6=oe(this._resolver.resolve6.bind(this._resolver))),this._iface=getIfaceInfo(),this._pending={},this._nextRemovalTime=!1,this._hostnamesToFallback=/* @__PURE__ */ new Set,this.fallbackDuration=n,n>0){let e=setInterval(()=>{this._hostnamesToFallback.clear()},n*1e3);e.unref&&e.unref(),this._fallbackInterval=e}this.lookup=this.lookup.bind(this),this.lookupAsync=this.lookupAsync.bind(this)}set servers(e){this.clear(),this._resolver.setServers(e)}get servers(){return this._resolver.getServers()}lookup(e,t,n){if(typeof t==`function`?(n=t,t={}):typeof t==`number`&&(t={family:t}),!n)throw Error(`Callback must be a function.`);this.lookupAsync(e,t).then(e=>{t.all?n(null,e):n(null,e.address,e.family,e.expires,e.ttl,e.source)},n)}async lookupAsync(e,t={}){typeof t==`number`&&(t={family:t});let n=await this.query(e);if(t.family===6){let e=n.filter(e=>e.family===6);t.hints&ke&&(He&&t.hints&Oe||e.length===0)?map4to6(n):n=e}else t.family===4&&(n=n.filter(e=>e.family===4));if(t.hints&De){let{_iface:e}=this;n=n.filter(t=>t.family===6?e.has6:e.has4)}if(n.length===0){let t=/* @__PURE__ */ Error(`cacheableLookup ENOTFOUND ${e}`);throw t.code=`ENOTFOUND`,t.hostname=e,t}return t.all?n:n[0]}async query(e){let t=`cache`,n=await this._cache.get(e);if(n&&this.stats.cache++,!n){let r=this._pending[e];if(r)this.stats.cache++,n=await r;else{t=`query`;let r=this.queryAndCache(e);this._pending[e]=r,this.stats.query++;try{n=await r}finally{delete this._pending[e]}}}return n=n.map(e=>({...e,source:t})),n}async _resolve(e){let[t,n]=await Promise.all([ignoreNoResultErrors(this._resolve4(e,Ue)),ignoreNoResultErrors(this._resolve6(e,Ue))]),r=0,i=0,a=0,o=Date.now();for(let e of t)e.family=4,e.expires=o+e.ttl*1e3,r=Math.max(r,e.ttl);for(let e of n)e.family=6,e.expires=o+e.ttl*1e3,i=Math.max(i,e.ttl);return a=t.length>0?n.length>0?Math.min(r,i):r:i,{entries:[...t,...n],cacheTtl:a}}async _lookup(e){try{let[t,n]=await Promise.all([ignoreNoResultErrors(this._dnsLookup(e,Ge)),ignoreNoResultErrors(this._dnsLookup(e,Ke))]);return{entries:[...t,...n],cacheTtl:0}}catch{return{entries:[],cacheTtl:0}}}async _set(e,t,n){if(this.maxTtl>0&&n>0){n=Math.min(n,this.maxTtl)*1e3,t[Ve]=Date.now()+n;try{await this._cache.set(e,t,n)}catch(e){this.lookupAsync=async()=>{let t=/* @__PURE__ */ Error(`Cache Error. Please recreate the CacheableLookup instance.`);throw t.cause=e,t}}isIterable(this._cache)&&this._tick(n)}}async queryAndCache(e){if(this._hostnamesToFallback.has(e))return this._dnsLookup(e,We);let t=await this._resolve(e);t.entries.length===0&&this._dnsLookup&&(t=await this._lookup(e),t.entries.length!==0&&this.fallbackDuration>0&&this._hostnamesToFallback.add(e));let n=t.entries.length===0?this.errorTtl:t.cacheTtl;return await this._set(e,t.entries,n),t.entries}_tick(e){let t=this._nextRemovalTime;(!t||e<t)&&(clearTimeout(this._removalTimeout),this._nextRemovalTime=e,this._removalTimeout=setTimeout(()=>{this._nextRemovalTime=!1;let e=1/0,t=Date.now();for(let[n,r]of this._cache){let i=r[Ve];t>=i?this._cache.delete(n):i<e&&(e=i)}e!==1/0&&this._tick(e-t)},e),this._removalTimeout.unref&&this._removalTimeout.unref())}install(e){if(verifyAgent(e),D in e)throw Error(`CacheableLookup has been already installed`);e[D]=e.createConnection,e[Be]=this,e.createConnection=(t,n)=>(`lookup`in t||(t.lookup=this.lookup),e[D](t,n))}uninstall(e){if(verifyAgent(e),e[D]){if(e[Be]!==this)throw Error(`The agent is not owned by this CacheableLookup instance`);e.createConnection=e[D],delete e[D],delete e[Be]}}updateInterfaceInfo(){let{_iface:e}=this;this._iface=getIfaceInfo(),(e.has4&&!this._iface.has4||e.has6&&!this._iface.has6)&&this._cache.clear()}clear(e){e?this._cache.delete(e):this._cache.clear()}};function dataUriToBuffer(e){if(!/^data:/i.test(e))throw TypeError('`uri` does not appear to be a Data URI (must begin with "data:")');e=e.replace(/\r?\n/g,``);let t=e.indexOf(`,`);if(t===-1||t<=4)throw TypeError(`malformed data: URI`);let n=e.substring(5,t).split(`;`),r=``,i=!1,a=n[0]||`text/plain`,o=a;for(let e=1;e<n.length;e++)n[e]===`base64`?i=!0:n[e]&&(o+=`;${n[e]}`,n[e].indexOf(`charset=`)===0&&(r=n[e].substring(8)));!n[0]&&!r.length&&(o+=`;charset=US-ASCII`,r=`US-ASCII`);let s=i?`base64`:`ascii`,c=unescape(e.substring(t+1)),l=Buffer.from(c,s);return l.type=a,l.typeFull=o,l.charset=r,l}var FetchBaseError=class extends Error{constructor(e,t){super(e),Error.captureStackTrace(this,this.constructor),this.type=t}get name(){return this.constructor.name}get[Symbol.toStringTag](){return this.constructor.name}},FetchError=class extends FetchBaseError{constructor(e,t,n){super(e,t),n&&(this.code=this.errno=n.code,this.erroredSysCall=n.syscall)}};const qe=Symbol.toStringTag,isURLSearchParameters=e=>typeof e==`object`&&typeof e.append==`function`&&typeof e.delete==`function`&&typeof e.get==`function`&&typeof e.getAll==`function`&&typeof e.has==`function`&&typeof e.set==`function`&&typeof e.sort==`function`&&e[qe]===`URLSearchParams`,isBlob=e=>e&&typeof e==`object`&&typeof e.arrayBuffer==`function`&&typeof e.type==`string`&&typeof e.stream==`function`&&typeof e.constructor==`function`&&/^(Blob|File)$/.test(e[qe]),isAbortSignal=e=>typeof e==`object`&&(e[qe]===`AbortSignal`||e[qe]===`EventTarget`),isDomainOrSubdomain=(e,t)=>{let n=new URL(t).hostname,r=new URL(e).hostname;return n===r||n.endsWith(`.${r}`)},isSameProtocol=(e,t)=>new URL(t).protocol===new URL(e).protocol,Je=oe(Ce.pipeline),Ye=Symbol(`Body internals`);var Body=class{constructor(e,{size:t=0}={}){let n=null;e===null?e=null:isURLSearchParameters(e)?e=w.from(e.toString()):isBlob(e)||w.isBuffer(e)||(se.isAnyArrayBuffer(e)?e=w.from(e):ArrayBuffer.isView(e)?e=w.from(e.buffer,e.byteOffset,e.byteLength):e instanceof Ce||(e instanceof S?(e=x(e),n=e.type.split(`=`)[1]):e=w.from(String(e))));let r=e;w.isBuffer(e)?r=Ce.Readable.from(e):isBlob(e)&&(r=Ce.Readable.from(e.stream())),this[Ye]={body:e,stream:r,boundary:n,disturbed:!1,error:null},this.size=t,e instanceof Ce&&e.on(`error`,e=>{let t=e instanceof FetchBaseError?e:new FetchError(`Invalid response body while trying to fetch ${this.url}: ${e.message}`,`system`,e);this[Ye].error=t})}get body(){return this[Ye].stream}get bodyUsed(){return this[Ye].disturbed}async arrayBuffer(){let{buffer:e,byteOffset:t,byteLength:n}=await consumeBody(this);return e.slice(t,t+n)}async formData(){let e=this.headers.get(`content-type`);if(e.startsWith(`application/x-www-form-urlencoded`)){let e=new S,t=new URLSearchParams(await this.text());for(let[n,r]of t)e.append(n,r);return e}let{toFormData:t}=await import(`./multipart-parser-vfpKNy8e.js`);return t(this.body,e)}async blob(){let e=this.headers&&this.headers.get(`content-type`)||this[Ye].body&&this[Ye].body.type||``,t=await this.arrayBuffer();return new b([t],{type:e})}async json(){let e=await this.text();return JSON.parse(e)}async text(){let e=await consumeBody(this);return new TextDecoder().decode(e)}buffer(){return consumeBody(this)}};Body.prototype.buffer=ae(Body.prototype.buffer,`Please use 'response.arrayBuffer()' instead of 'response.buffer()'`,`node-fetch#buffer`),Object.defineProperties(Body.prototype,{body:{enumerable:!0},bodyUsed:{enumerable:!0},arrayBuffer:{enumerable:!0},blob:{enumerable:!0},json:{enumerable:!0},text:{enumerable:!0},data:{get:ae(()=>{},`data doesn't exist, use json(), text(), arrayBuffer(), or body instead`,`https://github.com/node-fetch/node-fetch/issues/1000 (response)`)}});async function consumeBody(e){if(e[Ye].disturbed)throw TypeError(`body used already for: ${e.url}`);if(e[Ye].disturbed=!0,e[Ye].error)throw e[Ye].error;let{body:t}=e;
/* c8 ignore next 3 */
if(t===null||!(t instanceof Ce))return w.alloc(0);let n=[],r=0;try{for await(let i of t){if(e.size>0&&r+i.length>e.size){let n=new FetchError(`content size at ${e.url} over limit: ${e.size}`,`max-size`);throw t.destroy(n),n}r+=i.length,n.push(i)}}catch(t){throw t instanceof FetchBaseError?t:new FetchError(`Invalid response body while trying to fetch ${e.url}: ${t.message}`,`system`,t)}if(t.readableEnded===!0||t._readableState.ended===!0)try{return n.every(e=>typeof e==`string`)?w.from(n.join(``)):w.concat(n,r)}catch(t){throw new FetchError(`Could not create Buffer from response body for ${e.url}: ${t.message}`,`system`,t)}throw new FetchError(`Premature close of server response while trying to fetch ${e.url}`)}const clone=(e,t)=>{let n,r,{body:i}=e[Ye];if(e.bodyUsed)throw Error(`cannot clone body after it is used`);return i instanceof Ce&&typeof i.getBoundary!=`function`&&(n=new we({highWaterMark:t}),r=new we({highWaterMark:t}),i.pipe(n),i.pipe(r),e[Ye].stream=n,i=r),i},Xe=ae(e=>e.getBoundary(),`form-data doesn't follow the spec and requires special treatment. Use alternative package`,`https://github.com/node-fetch/node-fetch/issues/1167`),extractContentType=(e,t)=>e===null?null:typeof e==`string`?`text/plain;charset=UTF-8`:isURLSearchParameters(e)?`application/x-www-form-urlencoded;charset=UTF-8`:isBlob(e)?e.type||null:w.isBuffer(e)||se.isAnyArrayBuffer(e)||ArrayBuffer.isView(e)?null:e instanceof S?`multipart/form-data; boundary=${t[Ye].boundary}`:e&&typeof e.getBoundary==`function`?`multipart/form-data;boundary=${Xe(e)}`:e instanceof Ce?null:`text/plain;charset=UTF-8`,getTotalBytes=e=>{let{body:t}=e[Ye];return t===null?0:isBlob(t)?t.size:w.isBuffer(t)?t.length:t&&typeof t.getLengthSync==`function`&&t.hasKnownLength&&t.hasKnownLength()?t.getLengthSync():null},writeToStream=async(e,{body:t})=>{t===null?e.end():await Je(t,e)},Ze=typeof _e.validateHeaderName==`function`?_e.validateHeaderName:e=>{if(!/^[\^`\-\w!#$%&'*+.|~]+$/.test(e)){let t=/* @__PURE__ */ TypeError(`Header name must be a valid HTTP token [${e}]`);throw Object.defineProperty(t,"code",{value:`ERR_INVALID_HTTP_TOKEN`}),t}},Qe=typeof _e.validateHeaderValue==`function`?_e.validateHeaderValue:(e,t)=>{if(/[^\t\u0020-\u007E\u0080-\u00FF]/.test(t)){let t=/* @__PURE__ */ TypeError(`Invalid character in header content ["${e}"]`);throw Object.defineProperty(t,"code",{value:`ERR_INVALID_CHAR`}),t}};var $e=class Headers extends URLSearchParams{constructor(e){let t=[];if(e instanceof Headers){let n=e.raw();for(let[e,r]of Object.entries(n))t.push(...r.map(t=>[e,t]))}else if(e!=null){if(typeof e==`object`&&!se.isBoxedPrimitive(e)){let n=e[Symbol.iterator];if(n==null)t.push(...Object.entries(e));else{if(typeof n!=`function`)throw TypeError(`Header pairs must be iterable`);t=[...e].map(e=>{if(typeof e!=`object`||se.isBoxedPrimitive(e))throw TypeError(`Each header pair must be an iterable object`);return[...e]}).map(e=>{if(e.length!==2)throw TypeError(`Each header pair must be a name/value tuple`);return[...e]})}}else throw TypeError(`Failed to construct 'Headers': The provided value is not of type '(sequence<sequence<ByteString>> or record<ByteString, ByteString>)`)}return t=t.length>0?t.map(([e,t])=>(Ze(e),Qe(e,String(t)),[String(e).toLowerCase(),String(t)])):void 0,super(t),new Proxy(this,{get(e,t,n){switch(t){case`append`:case`set`:return(n,r)=>(Ze(n),Qe(n,String(r)),URLSearchParams.prototype[t].call(e,String(n).toLowerCase(),String(r)));case`delete`:case`has`:case`getAll`:return n=>(Ze(n),URLSearchParams.prototype[t].call(e,String(n).toLowerCase()));case`keys`:return()=>(e.sort(),new Set(URLSearchParams.prototype.keys.call(e)).keys());default:return Reflect.get(e,t,n)}}})
/* c8 ignore next */
}get[Symbol.toStringTag](){return this.constructor.name}toString(){return Object.prototype.toString.call(this)}get(e){let t=this.getAll(e);if(t.length===0)return null;let n=t.join(`, `);return/^content-encoding$/i.test(e)&&(n=n.toLowerCase()),n}forEach(e,t=void 0){for(let n of this.keys())Reflect.apply(e,t,[this.get(n),n,this])}*values(){for(let e of this.keys())yield this.get(e)}*entries(){for(let e of this.keys())yield[e,this.get(e)]}[Symbol.iterator](){return this.entries()}raw(){return[...this.keys()].reduce((e,t)=>(e[t]=this.getAll(t),e),{})}[Symbol.for(`nodejs.util.inspect.custom`)](){return[...this.keys()].reduce((e,t)=>{let n=this.getAll(t);return e[t]=t===`host`?n[0]:n.length>1?n:n[0],e},{})}};Object.defineProperties($e.prototype,[`get`,`entries`,`forEach`,`values`].reduce((e,t)=>(e[t]={enumerable:!0},e),{}));function fromRawHeaders(e=[]){return new $e(e.reduce((e,t,n,r)=>(n%2==0&&e.push(r.slice(n,n+2)),e),[]).filter(([e,t])=>{try{return Ze(e),Qe(e,String(t)),!0}catch{return!1}}))}const et=/* @__PURE__ */ new Set([301,302,303,307,308]),isRedirect=e=>et.has(e),tt=Symbol(`Response internals`);var nt=class Response extends Body{constructor(e=null,t={}){super(e,t);let n=t.status==null?200:t.status,r=new $e(t.headers);if(e!==null&&!r.has(`Content-Type`)){let t=extractContentType(e,this);t&&r.append(`Content-Type`,t)}this[tt]={type:`default`,url:t.url,status:n,statusText:t.statusText||``,headers:r,counter:t.counter,highWaterMark:t.highWaterMark}}get type(){return this[tt].type}get url(){return this[tt].url||``}get status(){return this[tt].status}get ok(){return this[tt].status>=200&&this[tt].status<300}get redirected(){return this[tt].counter>0}get statusText(){return this[tt].statusText}get headers(){return this[tt].headers}get highWaterMark(){return this[tt].highWaterMark}clone(){return new Response(clone(this,this.highWaterMark),{type:this.type,url:this.url,status:this.status,statusText:this.statusText,headers:this.headers,ok:this.ok,redirected:this.redirected,size:this.size,highWaterMark:this.highWaterMark})}static redirect(e,t=302){if(!isRedirect(t))throw RangeError(`Failed to execute "redirect" on "response": Invalid status code`);return new Response(null,{headers:{location:new URL(e).toString()},status:t})}static error(){let e=new Response(null,{status:0,statusText:``});return e[tt].type=`error`,e}static json(e=void 0,t={}){let n=JSON.stringify(e);if(n===void 0)throw TypeError(`data is not JSON serializable`);let r=new $e(t&&t.headers);return r.has(`content-type`)||r.set(`content-type`,`application/json`),new Response(n,{...t,headers:r})}get[Symbol.toStringTag](){return`Response`}};Object.defineProperties(nt.prototype,{type:{enumerable:!0},url:{enumerable:!0},status:{enumerable:!0},ok:{enumerable:!0},redirected:{enumerable:!0},statusText:{enumerable:!0},headers:{enumerable:!0},clone:{enumerable:!0}});const getSearch=e=>{if(e.search)return e.search;let t=e.href.length-1,n=e.hash||(e.href[t]===`#`?`#`:``);return e.href[t-n.length]===`?`?`?`:``};function stripURLForUseAsAReferrer(e,t=!1){return e==null||(e=new URL(e),/^(about|blob|data):$/.test(e.protocol))?`no-referrer`:(e.username=``,e.password=``,e.hash=``,t&&(e.pathname=``,e.search=``),e)}const rt=/* @__PURE__ */ new Set([``,`no-referrer`,`no-referrer-when-downgrade`,`same-origin`,`origin`,`strict-origin`,`origin-when-cross-origin`,`strict-origin-when-cross-origin`,`unsafe-url`]);function validateReferrerPolicy(e){if(!rt.has(e))throw TypeError(`Invalid referrerPolicy: ${e}`);return e}function isOriginPotentiallyTrustworthy(e){if(/^(http|ws)s:$/.test(e.protocol))return!0;let t=e.host.replace(/(^\[)|(]$)/g,``),n=he(t);return n===4&&/^127\./.test(t)||n===6&&/^(((0+:){7})|(::(0+:){0,6}))0*1$/.test(t)?!0:e.host===`localhost`||e.host.endsWith(`.localhost`)?!1:e.protocol===`file:`}function isUrlPotentiallyTrustworthy(e){return/^about:(blank|srcdoc)$/.test(e)||e.protocol===`data:`||/^(blob|filesystem):$/.test(e.protocol)?!0:isOriginPotentiallyTrustworthy(e)}function determineRequestsReferrer(e,{referrerURLCallback:t,referrerOriginCallback:n}={}){if(e.referrer===`no-referrer`||e.referrerPolicy===``)return null;let r=e.referrerPolicy;if(e.referrer===`about:client`)return`no-referrer`;let i=e.referrer,a=stripURLForUseAsAReferrer(i),o=stripURLForUseAsAReferrer(i,!0);a.toString().length>4096&&(a=o),t&&(a=t(a)),n&&(o=n(o));let s=new URL(e.url);switch(r){case`no-referrer`:return`no-referrer`;case`origin`:return o;case`unsafe-url`:return a;case`strict-origin`:return isUrlPotentiallyTrustworthy(a)&&!isUrlPotentiallyTrustworthy(s)?`no-referrer`:o.toString();case`strict-origin-when-cross-origin`:return a.origin===s.origin?a:isUrlPotentiallyTrustworthy(a)&&!isUrlPotentiallyTrustworthy(s)?`no-referrer`:o;case`same-origin`:return a.origin===s.origin?a:`no-referrer`;case`origin-when-cross-origin`:return a.origin===s.origin?a:o;case`no-referrer-when-downgrade`:return isUrlPotentiallyTrustworthy(a)&&!isUrlPotentiallyTrustworthy(s)?`no-referrer`:a;default:throw TypeError(`Invalid referrerPolicy: ${r}`)}}function parseReferrerPolicyFromHeader(e){let t=(e.get(`referrer-policy`)||``).split(/[,\s]+/),n=``;for(let e of t)e&&rt.has(e)&&(n=e);return n}const O=Symbol(`Request internals`),isRequest=e=>typeof e==`object`&&typeof e[O]==`object`,it=ae(()=>{},`.data is not a valid RequestInit property, use .body instead`,`https://github.com/node-fetch/node-fetch/issues/1000 (request)`);var at=class Request extends Body{constructor(e,t={}){let n;if(isRequest(e)?n=new URL(e.url):(n=new URL(e),e={}),n.username!==``||n.password!==``)throw TypeError(`${n} is an url with embedded credentials.`);let r=t.method||e.method||`GET`;if(/^(delete|get|head|options|post|put)$/i.test(r)&&(r=r.toUpperCase()),!isRequest(t)&&`data`in t&&it(),(t.body!=null||isRequest(e)&&e.body!==null)&&(r===`GET`||r===`HEAD`))throw TypeError(`Request with GET/HEAD method cannot have body`);let i=t.body?t.body:isRequest(e)&&e.body!==null?clone(e):null;super(i,{size:t.size||e.size||0});let a=new $e(t.headers||e.headers||{});if(i!==null&&!a.has(`Content-Type`)){let e=extractContentType(i,this);e&&a.set(`Content-Type`,e)}let o=isRequest(e)?e.signal:null;if(`signal`in t&&(o=t.signal),o!=null&&!isAbortSignal(o))throw TypeError(`Expected signal to be an instanceof AbortSignal or EventTarget`);let s=t.referrer==null?e.referrer:t.referrer;if(s===``)s=`no-referrer`;else if(s){let e=new URL(s);s=/^about:(\/\/)?client$/.test(e)?`client`:e}else s=void 0;this[O]={method:r,redirect:t.redirect||e.redirect||`follow`,headers:a,parsedURL:n,signal:o,referrer:s},this.follow=t.follow===void 0?e.follow===void 0?20:e.follow:t.follow,this.compress=t.compress===void 0?e.compress===void 0||e.compress:t.compress,this.counter=t.counter||e.counter||0,this.agent=t.agent||e.agent,this.highWaterMark=t.highWaterMark||e.highWaterMark||16384,this.insecureHTTPParser=t.insecureHTTPParser||e.insecureHTTPParser||!1,this.referrerPolicy=t.referrerPolicy||e.referrerPolicy||``}get method(){return this[O].method}get url(){return pe(this[O].parsedURL)}get headers(){return this[O].headers}get redirect(){return this[O].redirect}get signal(){return this[O].signal}get referrer(){if(this[O].referrer===`no-referrer`)return``;if(this[O].referrer===`client`)return`about:client`;if(this[O].referrer)return this[O].referrer.toString()}get referrerPolicy(){return this[O].referrerPolicy}set referrerPolicy(e){this[O].referrerPolicy=validateReferrerPolicy(e)}clone(){return new Request(this)}get[Symbol.toStringTag](){return`Request`}};Object.defineProperties(at.prototype,{method:{enumerable:!0},url:{enumerable:!0},headers:{enumerable:!0},redirect:{enumerable:!0},clone:{enumerable:!0},signal:{enumerable:!0},referrer:{enumerable:!0},referrerPolicy:{enumerable:!0}});const getNodeRequestOptions=e=>{let{parsedURL:t}=e[O],n=new $e(e[O].headers);n.has(`Accept`)||n.set(`Accept`,`*/*`);let r=null;if(e.body===null&&/^(post|put)$/i.test(e.method)&&(r=`0`),e.body!==null){let t=getTotalBytes(e);typeof t==`number`&&!Number.isNaN(t)&&(r=String(t))}r&&n.set(`Content-Length`,r),e.referrerPolicy===``&&(e.referrerPolicy=`strict-origin-when-cross-origin`),e.referrer&&e.referrer!==`no-referrer`?e[O].referrer=determineRequestsReferrer(e):e[O].referrer=`no-referrer`,e[O].referrer instanceof URL&&n.set(`Referer`,e.referrer),n.has(`User-Agent`)||n.set(`User-Agent`,`node-fetch`),e.compress&&!n.has(`Accept-Encoding`)&&n.set(`Accept-Encoding`,`gzip, deflate, br`);let{agent:i}=e;typeof i==`function`&&(i=i(t));let a=getSearch(t);return{parsedURL:t,options:{path:t.pathname+a,method:e.method,headers:n[Symbol.for(`nodejs.util.inspect.custom`)](),insecureHTTPParser:e.insecureHTTPParser,agent:i}}};var AbortError=class extends FetchBaseError{constructor(e,t=`aborted`){super(e,t)}};const ot=/* @__PURE__ */ new Set([`data:`,`http:`,`https:`]);async function fetch$1(e,t){return new Promise((n,r)=>{let i=new at(e,t),{parsedURL:a,options:o}=getNodeRequestOptions(i);if(!ot.has(a.protocol))throw TypeError(`node-fetch cannot load ${e}. URL scheme "${a.protocol.replace(/:$/,``)}" is not supported.`);if(a.protocol===`data:`){let e=dataUriToBuffer(i.url);n(new nt(e,{headers:{"Content-Type":e.typeFull}}));return}let s=(a.protocol===`https:`?ye:_e).request,{signal:c}=i,l=null,abort=()=>{let e=new AbortError(`The operation was aborted.`);r(e),i.body&&i.body instanceof Ce.Readable&&i.body.destroy(e),l&&l.body&&l.body.emit(`error`,e)};if(c&&c.aborted){abort();return}let abortAndFinalize=()=>{abort(),finalize()},u=s(a.toString(),o);c&&c.addEventListener(`abort`,abortAndFinalize);let finalize=()=>{u.abort(),c&&c.removeEventListener(`abort`,abortAndFinalize)};u.on(`error`,e=>{r(new FetchError(`request to ${i.url} failed, reason: ${e.message}`,`system`,e)),finalize()}),fixResponseChunkedTransferBadEnding(u,e=>{l&&l.body&&l.body.destroy(e)}),process.version<`v14`&&u.on(`socket`,e=>{let t;e.prependListener(`end`,()=>{t=e._eventsCount}),e.prependListener(`close`,n=>{if(l&&t<e._eventsCount&&!n){let e=/* @__PURE__ */ Error(`Premature close`);e.code=`ERR_STREAM_PREMATURE_CLOSE`,l.body.emit(`error`,e)}})}),u.on(`response`,e=>{u.setTimeout(0);let a=fromRawHeaders(e.rawHeaders);if(isRedirect(e.statusCode)){let o=a.get(`Location`),s=null;try{s=o===null?null:new URL(o,i.url)}catch{if(i.redirect!==`manual`){r(new FetchError(`uri requested responds with an invalid redirect URL: ${o}`,`invalid-redirect`)),finalize();return}}switch(i.redirect){case`error`:r(new FetchError(`uri requested responds with a redirect, redirect mode is set to error: ${i.url}`,`no-redirect`)),finalize();return;case`manual`:break;case`follow`:{if(s===null)break;if(i.counter>=i.follow){r(new FetchError(`maximum redirect reached at: ${i.url}`,`max-redirect`)),finalize();return}let o={headers:new $e(i.headers),follow:i.follow,counter:i.counter+1,agent:i.agent,compress:i.compress,method:i.method,body:clone(i),signal:i.signal,size:i.size,referrer:i.referrer,referrerPolicy:i.referrerPolicy};if(!isDomainOrSubdomain(i.url,s)||!isSameProtocol(i.url,s))for(let e of[`authorization`,`www-authenticate`,`cookie`,`cookie2`])o.headers.delete(e);if(e.statusCode!==303&&i.body&&t.body instanceof Ce.Readable){r(new FetchError(`Cannot follow redirect with body being a readable stream`,`unsupported-redirect`)),finalize();return}(e.statusCode===303||(e.statusCode===301||e.statusCode===302)&&i.method===`POST`)&&(o.method=`GET`,o.body=void 0,o.headers.delete(`content-length`));let c=parseReferrerPolicyFromHeader(a);c&&(o.referrerPolicy=c),n(fetch$1(new at(s,o))),finalize();return}default:return r(/* @__PURE__ */ TypeError(`Redirect option '${i.redirect}' is not a valid value of RequestRedirect`))}}c&&e.once(`end`,()=>{c.removeEventListener(`abort`,abortAndFinalize)});let o=Ee(e,new we,e=>{e&&r(e)});
/* c8 ignore next 3 */
process.version<`v12.10`&&e.on(`aborted`,abortAndFinalize);let s={url:i.url,status:e.statusCode,statusText:e.statusMessage,headers:a,size:i.size,counter:i.counter,highWaterMark:i.highWaterMark},d=a.get(`Content-Encoding`);if(!i.compress||i.method===`HEAD`||d===null||e.statusCode===204||e.statusCode===304){l=new nt(o,s),n(l);return}let f={flush:xe.Z_SYNC_FLUSH,finishFlush:xe.Z_SYNC_FLUSH};if(d===`gzip`||d===`x-gzip`)o=Ee(o,xe.createGunzip(f),e=>{e&&r(e)}),l=new nt(o,s),n(l);else if(d===`deflate`||d===`x-deflate`){let t=Ee(e,new we,e=>{e&&r(e)});t.once(`data`,e=>{o=(e[0]&15)==8?Ee(o,xe.createInflate(),e=>{e&&r(e)}):Ee(o,xe.createInflateRaw(),e=>{e&&r(e)}),l=new nt(o,s),n(l)}),t.once(`end`,()=>{l||(l=new nt(o,s),n(l))})}else d===`br`?(o=Ee(o,xe.createBrotliDecompress(),e=>{e&&r(e)}),l=new nt(o,s),n(l)):(l=new nt(o,s),n(l))}),writeToStream(u,i).catch(r)})}t(fetch$1,`fetch`);function fixResponseChunkedTransferBadEnding(e,t){let n=w.from(`0\r
\r
`),r=!1,i=!1,a;e.on(`response`,e=>{let{headers:t}=e;r=t[`transfer-encoding`]===`chunked`&&!t[`content-length`]}),e.on(`socket`,o=>{let onSocketClose=()=>{if(r&&!i){let e=/* @__PURE__ */ Error(`Premature close`);e.code=`ERR_STREAM_PREMATURE_CLOSE`,t(e)}},onData=e=>{i=w.compare(e.slice(-5),n)===0,!i&&a&&(i=w.compare(a.slice(-3),n.slice(0,3))===0&&w.compare(e.slice(-2),n.slice(3))===0),a=e};o.prependListener(`close`,onSocketClose),o.on(`data`,onData),e.on(`close`,()=>{o.removeListener(`close`,onSocketClose),o.removeListener(`data`,onData)})})}var st=/* @__PURE__ */ r((/* @__PURE__ */ i(((t,n)=>{let r=e(`https`),i=e(`http`),{URL:a}=e(`url`);var HttpProxyAgent=class extends i.Agent{constructor(e){let{proxy:t,proxyRequestOptions:n,...r}=e;super(r),this.proxy=typeof t==`string`?new a(t):t,this.proxyRequestOptions=n||{}}createConnection(e,t){let n={...this.proxyRequestOptions,method:`CONNECT`,host:this.proxy.hostname,port:this.proxy.port,path:`${e.host}:${e.port}`,setHost:!1,headers:{...this.proxyRequestOptions.headers,connection:this.keepAlive?`keep-alive`:`close`,host:`${e.host}:${e.port}`},agent:!1,timeout:e.timeout||0};if(this.proxy.username||this.proxy.password){let e=Buffer.from(`${decodeURIComponent(this.proxy.username||``)}:${decodeURIComponent(this.proxy.password||``)}`).toString(`base64`);n.headers[`proxy-authorization`]=`Basic ${e}`}this.proxy.protocol===`https:`&&(n.servername=this.proxy.hostname);let a=(this.proxy.protocol===`http:`?i:r).request(n);a.once(`connect`,(e,n,r)=>{a.removeAllListeners(),n.removeAllListeners(),e.statusCode===200?t(null,n):(n.destroy(),t(/* @__PURE__ */ Error(`Bad response: ${e.statusCode}`),null))}),a.once(`timeout`,()=>{a.destroy(/* @__PURE__ */ Error(`Proxy timeout`))}),a.once(`error`,e=>{a.removeAllListeners(),t(e,null)}),a.end()}},HttpsProxyAgent=class extends r.Agent{constructor(e){let{proxy:t,proxyRequestOptions:n,...r}=e;super(r),this.proxy=typeof t==`string`?new a(t):t,this.proxyRequestOptions=n||{}}createConnection(e,t){let n={...this.proxyRequestOptions,method:`CONNECT`,host:this.proxy.hostname,port:this.proxy.port,path:`${e.host}:${e.port}`,setHost:!1,headers:{...this.proxyRequestOptions.headers,connection:this.keepAlive?`keep-alive`:`close`,host:`${e.host}:${e.port}`},agent:!1,timeout:e.timeout||0};if(this.proxy.username||this.proxy.password){let e=Buffer.from(`${decodeURIComponent(this.proxy.username||``)}:${decodeURIComponent(this.proxy.password||``)}`).toString(`base64`);n.headers[`proxy-authorization`]=`Basic ${e}`}this.proxy.protocol===`https:`&&(n.servername=this.proxy.hostname);let a=(this.proxy.protocol===`http:`?i:r).request(n);a.once(`connect`,(n,r,i)=>{a.removeAllListeners(),r.removeAllListeners(),n.statusCode===200?t(null,super.createConnection({...e,socket:r})):(r.destroy(),t(/* @__PURE__ */ Error(`Bad response: ${n.statusCode}`),null))}),a.once(`timeout`,()=>{a.destroy(/* @__PURE__ */ Error(`Proxy timeout`))}),a.once(`error`,e=>{a.removeAllListeners(),t(e,null)}),a.end()}};n.exports={HttpProxyAgent,HttpsProxyAgent}})))(),1);const ct=st.default.HttpProxyAgent,lt=st.default.HttpsProxyAgent;function proxyForHpagent(e){let t;try{t=new URL(e)}catch{return e}return!t.hostname.startsWith(`[`)||!t.hostname.endsWith(`]`)?e:{protocol:t.protocol,hostname:t.hostname.slice(1,-1),port:t.port,username:t.username,password:t.password}}var StatusError=class extends Error{statusCode;statusMessage;isClientError;isRetryable;constructor(e,t,n){super(e),this.name=`StatusError`,this.statusCode=t,this.statusMessage=n,this.isClientError=typeof this.statusCode==`number`&&this.statusCode>=400&&this.statusCode<500,this.isRetryable=!this.isClientError||this.statusCode===429}};function validateContentTypeSetAsActivityPub(e){let t=(e.headers.get(`content-type`)??``).toLowerCase();if(t===``)throw Error(`Validate content type of AP response: No content-type header`);if(!(t.startsWith(`application/activity+json`)||t.startsWith(`application/ld+json;`)&&t.includes(`https://www.w3.org/ns/activitystreams`)))throw Error(`Validate content type of AP response: Content type is not application/activity+json or application/ld+json`)}const ut=/^\s*(application|text)\/[a-zA-Z0-9\.\-\+]+\+json\s*(;|$)/;function validateContentTypeSetAsJsonLD(e){let t=(e.headers.get(`content-type`)??``).toLowerCase();if(t===``)throw Error(`Validate content type of JSON LD: No content-type header`);if(!(t.startsWith(`application/ld+json`)||t.startsWith(`application/json`)||ut.test(t)))throw Error(`Validate content type of JSON LD: Content type is not application/ld+json or application/json`)}let dt=/* @__PURE__ */ function(e){return e[e.Strict=0]=`Strict`,e[e.NonCanonicalId=1]=`NonCanonicalId`,e[e.MisalignedOrigin=2]=`MisalignedOrigin`,e[e.CrossOrigin=6]=`CrossOrigin`,e[e.Any=-1]=`Any`,e}({});function hostFuzzyMatch(e,t){let n=e.endsWith(`.`)?e:`${e}.`,r=t.endsWith(`.`)?t:`${t}.`;if(n===r)return 0;let i=n.split(`.`).length;return r.split(`.`).length-i===1&&`.${t}`.endsWith(`.${e}`)?2:6}function normalizeSynonymousSubdomain(e){let t=e instanceof URL?e:new URL(e),n=t.host,r=n.replace(/^www\./,``);return new URL(t.toString().replace(n,r))}function assertActivityMatchesUrl(e,t,n,r){if(!t.id)throw Error(`bad Activity: missing id field`);let i=0,requireSoftfail=(e,t)=>{if((r&e)!==e)throw Error(t);i|=e},a=normalizeSynonymousSubdomain(e),o=normalizeSynonymousSubdomain(t.id),s=normalizeSynonymousSubdomain(n);a.hash=``,s.hash=``;let c=a.protocol===`https:`,l=s.protocol===`https:`;if(c&&!l)throw Error(`bad Activity: id(${t.id}) is not allowed to have http:// in the url`);if(s.href!==o.href&&(requireSoftfail(1,`bad Activity: id(${t.id}) does not match response url(${s.toString()})`),o.host!==s.host))throw Error(`bad Activity: id(${t.id}) does not match response host(${s.host})`);return a.href!==o.href&&(requireSoftfail(1,`bad Activity: id(${t.id}) does not match request url(${a.toString()})`),requireSoftfail(hostFuzzyMatch(a.host,o.host),`bad Activity: id(${t.id}) is valid but is not the same origin as request url(${a.toString()})`)),i}var HttpRequestServiceAgent=class extends ve.Agent{config;constructor(e,t){super(t),this.config=e}createConnection(e,t){let n=super.createConnection(e,t);if(n==null)throw Error(`Failed to create socket`);return n.on(`connect`,()=>{if(n instanceof E.Socket&&process.env.NODE_ENV===`production`){let e=n.remoteAddress;e&&Ne.isValid(e)&&this.isPrivateIp(e)&&n.destroy(/* @__PURE__ */ Error(`Blocked address: ${e}`))}}),n}isPrivateIp(e){let t=Ne.parse(e);for(let e of this.config.allowedPrivateNetworks??[])if(Ne.parseCIDR(e)[0].kind()===t.kind()&&t.match(Ne.parseCIDR(e)))return!1;return t.range()!==`unicast`}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[ve===void 0||ve.ClientRequestArgs===void 0?Object:ve.ClientRequestArgs,Function]),g(`design:returntype`,Se===void 0||Se.Duplex===void 0?Object:Se.Duplex)],HttpRequestServiceAgent.prototype,`createConnection`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,Boolean)],HttpRequestServiceAgent.prototype,`isPrivateIp`,null);var HttpsRequestServiceAgent=class extends be.Agent{config;constructor(e,t){super(t),this.config=e}createConnection(e,t){let n=super.createConnection(e,t);if(n==null)throw Error(`Failed to create socket`);return n.on(`connect`,()=>{if(n instanceof E.Socket&&process.env.NODE_ENV===`production`){let e=n.remoteAddress;e&&Ne.isValid(e)&&this.isPrivateIp(e)&&n.destroy(/* @__PURE__ */ Error(`Blocked address: ${e}`))}}),n}isPrivateIp(e){let t=Ne.parse(e);for(let e of this.config.allowedPrivateNetworks??[])if(Ne.parseCIDR(e)[0].kind()===t.kind()&&t.match(Ne.parseCIDR(e)))return!1;return t.range()!==`unicast`}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[ve===void 0||ve.ClientRequestArgs===void 0?Object:ve.ClientRequestArgs,Function]),g(`design:returntype`,Se===void 0||Se.Duplex===void 0?Object:Se.Duplex)],HttpsRequestServiceAgent.prototype,`createConnection`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,Boolean)],HttpsRequestServiceAgent.prototype,`isPrivateIp`,null);let ft=class HttpRequestService{config;httpNative;httpsNative;http;https;httpAgent;httpsAgent;constructor(e){this.config=e;let t={keepAlive:!0,keepAliveMsecs:3e4,lookup:new CacheableLookup({maxTtl:3600,errorTtl:30,lookup:!1}).lookup,localAddress:e.outgoingAddress};this.httpNative=new ve.Agent(t),this.httpsNative=new be.Agent(t),this.http=new HttpRequestServiceAgent(e,t),this.https=new HttpsRequestServiceAgent(e,t);let n=Math.max(256,e.deliverJobConcurrency??128),r=e.proxy?proxyForHpagent(e.proxy):void 0;this.httpAgent=r?new ct({keepAlive:!0,keepAliveMsecs:3e4,maxSockets:n,maxFreeSockets:256,scheduling:`lifo`,proxy:r,localAddress:e.outgoingAddress}):this.http,this.httpsAgent=r?new lt({keepAlive:!0,keepAliveMsecs:3e4,maxSockets:n,maxFreeSockets:256,scheduling:`lifo`,proxy:r,localAddress:e.outgoingAddress}):this.https}getAgentByUrl(e,t=!1,n=!1){return t||(this.config.proxyBypassHosts??[]).includes(e.hostname)?n?e.protocol===`http:`?this.httpNative:this.httpsNative:e.protocol===`http:`?this.http:this.https:n&&!this.config.proxy?e.protocol===`http:`?this.httpNative:this.httpsNative:e.protocol===`http:`?this.httpAgent:this.httpsAgent}getAgentForHttp(e,t=!1){return(this.config.proxyBypassHosts??[]).includes(e.hostname)?t?this.httpNative:this.http:this.httpAgent}getAgentForHttps(e,t=!1){return(this.config.proxyBypassHosts??[]).includes(e.hostname)?t?this.httpsNative:this.https:this.httpsAgent}async getActivityJson(e,t=!1,n=0){let r=await this.send(e,{method:`GET`,headers:{Accept:`application/activity+json, application/ld+json; profile="https://www.w3.org/ns/activitystreams"`},timeout:5e3,size:262144,isLocalAddressAllowed:t},{throwErrorWhenResponseNotOk:!0,validators:[validateContentTypeSetAsActivityPub]}),i=r.url,a=await r.json();return assertActivityMatchesUrl(e,a,i,n),a}async getJson(e,t=`application/json, */*`,n,r=!1){return await(await this.send(e,{method:`GET`,headers:Object.assign({Accept:t},n??{}),timeout:5e3,size:262144,isLocalAddressAllowed:r})).json()}async getHtml(e,t=`text/html, */*`,n,r=!1){return await(await this.send(e,{method:`GET`,headers:Object.assign({Accept:t},n??{}),timeout:5e3,isLocalAddressAllowed:r})).text()}async send(e,t={},n={throwErrorWhenResponseNotOk:!0,validators:[]}){let r=t.timeout??5e3,i=new AbortController;setTimeout(()=>{i.abort()},r);let a=t.isLocalAddressAllowed??!1,o=await fetch$1(e,{method:t.method??`GET`,headers:{"User-Agent":this.config.userAgent,...t.headers??{}},body:t.body,size:t.size??10485760,agent:e=>this.getAgentByUrl(e,!1,a),signal:i.signal});if(!o.ok&&n.throwErrorWhenResponseNotOk)throw new StatusError(`${o.status} ${o.statusText}`,o.status,o.statusText);if(o.ok)for(let e of n.validators??[])e(o);return o}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object,Object]),g(`design:returntype`,Object)],ft.prototype,`getAgentByUrl`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,ve===void 0||ve.Agent===void 0?Object:ve.Agent)],ft.prototype,`getAgentForHttp`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,be===void 0||be.Agent===void 0?Object:be.Agent)],ft.prototype,`getAgentForHttps`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Object,dt===void 0?Object:dt]),g(`design:returntype`,Promise)],ft.prototype,`getActivityJson`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Object,typeof Record>`u`?Object:Record,Object]),g(`design:returntype`,Promise)],ft.prototype,`getJson`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Object,typeof Record>`u`?Object:Record,Object]),g(`design:returntype`,Promise)],ft.prototype,`getHtml`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Object,Object]),g(`design:returntype`,Promise)],ft.prototype,`send`,null),ft=v([a(),h(0,o(m.config)),g(`design:paramtypes`,[Object])],ft);var Node$1=class{static{t(this,`Node`)}constructor(e){this.value=void 0,this.next=null,this.value=e}},LinkedList=class{constructor(){this.length=0,this.head=null,this.tail=null}push(e){let t=new Node$1(e);return this.length?this.tail.next=t:this.head=t,this.tail=t,this.length+=1,t}shift(){if(this.length){let e=this.head;return this.head=this.head.next,--this.length,e}return null}},AsyncFifoQueue=class{constructor(e=!1){this.ignoreErrors=e,this.queue=new LinkedList,this.pending=/* @__PURE__ */ new Set,this.newPromise()}add(e){this.pending.add(e),e.then(t=>{this.pending.delete(e),this.queue.length===0&&this.resolvePromise(t),this.queue.push(t)}).catch(t=>{this.ignoreErrors&&this.queue.push(void 0),this.pending.delete(e),this.rejectPromise(t)})}async waitAll(){await Promise.all(this.pending)}numTotal(){return this.pending.size+this.queue.length}numPending(){return this.pending.size}numQueued(){return this.queue.length}resolvePromise(e){this.resolve(e),this.newPromise()}rejectPromise(e){this.reject(e),this.newPromise()}newPromise(){this.nextPromise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}async wait(){return this.nextPromise}async fetch(){if(this.pending.size!==0||this.queue.length!==0){for(;this.queue.length===0;)try{await this.wait()}catch(e){this.ignoreErrors||console.error(`Unexpected Error in AsyncFifoQueue`,e)}return this.queue.shift()?.value}}},Backoffs=class{static normalize(e){if(Number.isFinite(e))return{type:`fixed`,delay:e};if(e)return e}static calculate(e,t,n,r,i){if(e)return lookupStrategy(e,i)(t,e.type,n,r)}};Backoffs.builtinStrategies={fixed:function(e,t=0){return function(){if(t>0){let n=e*(1-t);return Math.floor(Math.random()*e*t+n)}return e}},exponential:function(e,t=0){return function(n){if(t>0){let r=Math.round(2**(n-1)*e),i=r*(1-t);return Math.floor(Math.random()*r*t+i)}return Math.round(2**(n-1)*e)}}};function lookupStrategy(e,t){if(e.type in Backoffs.builtinStrategies)return Backoffs.builtinStrategies[e.type](e.delay,e.jitter);if(t)return t;throw Error(`Unknown backoff strategy ${e.type}.
      If a custom backoff strategy is used, specify it when the queue is created.`)}var pt;(function(e){e[e.Init=0]=`Init`,e[e.Start=1]=`Start`,e[e.Stop=2]=`Stop`,e[e.GetChildrenValuesResponse=3]=`GetChildrenValuesResponse`,e[e.GetIgnoredChildrenFailuresResponse=4]=`GetIgnoredChildrenFailuresResponse`,e[e.GetDependenciesCountResponse=5]=`GetDependenciesCountResponse`,e[e.MoveToWaitingChildrenResponse=6]=`MoveToWaitingChildrenResponse`,e[e.Cancel=7]=`Cancel`,e[e.GetDependenciesResponse=8]=`GetDependenciesResponse`})(pt||={});var mt;(function(e){e[e.JobNotExist=-1]=`JobNotExist`,e[e.JobLockNotExist=-2]=`JobLockNotExist`,e[e.JobNotInState=-3]=`JobNotInState`,e[e.JobPendingChildren=-4]=`JobPendingChildren`,e[e.ParentJobNotExist=-5]=`ParentJobNotExist`,e[e.JobLockMismatch=-6]=`JobLockMismatch`,e[e.ParentJobCannotBeReplaced=-7]=`ParentJobCannotBeReplaced`,e[e.JobBelongsToJobScheduler=-8]=`JobBelongsToJobScheduler`,e[e.JobHasFailedChildren=-9]=`JobHasFailedChildren`,e[e.SchedulerJobIdCollision=-10]=`SchedulerJobIdCollision`,e[e.SchedulerJobSlotsBusy=-11]=`SchedulerJobSlotsBusy`})(mt||={});var k;(function(e){e[e.Completed=0]=`Completed`,e[e.Error=1]=`Error`,e[e.Failed=2]=`Failed`,e[e.InitFailed=3]=`InitFailed`,e[e.InitCompleted=4]=`InitCompleted`,e[e.Log=5]=`Log`,e[e.MoveToDelayed=6]=`MoveToDelayed`,e[e.MoveToWait=7]=`MoveToWait`,e[e.Progress=8]=`Progress`,e[e.Update=9]=`Update`,e[e.GetChildrenValues=10]=`GetChildrenValues`,e[e.GetIgnoredChildrenFailures=11]=`GetIgnoredChildrenFailures`,e[e.GetDependenciesCount=12]=`GetDependenciesCount`,e[e.MoveToWaitingChildren=13]=`MoveToWaitingChildren`,e[e.GetDependencies=14]=`GetDependencies`})(k||={});var ht;(function(e){e[e.ONE_MINUTE=1]=`ONE_MINUTE`,e[e.FIVE_MINUTES=5]=`FIVE_MINUTES`,e[e.FIFTEEN_MINUTES=15]=`FIFTEEN_MINUTES`,e[e.THIRTY_MINUTES=30]=`THIRTY_MINUTES`,e[e.ONE_HOUR=60]=`ONE_HOUR`,e[e.ONE_WEEK=10080]=`ONE_WEEK`,e[e.TWO_WEEKS=20160]=`TWO_WEEKS`,e[e.ONE_MONTH=80640]=`ONE_MONTH`})(ht||={});var A;(function(e){e.QueueName=`bullmq.queue.name`,e.QueueOperation=`bullmq.queue.operation`,e.BulkCount=`bullmq.job.bulk.count`,e.BulkNames=`bullmq.job.bulk.names`,e.JobName=`bullmq.job.name`,e.JobId=`bullmq.job.id`,e.JobKey=`bullmq.job.key`,e.JobIds=`bullmq.job.ids`,e.JobAttemptsMade=`bullmq.job.attempts.made`,e.DeduplicationKey=`bullmq.job.deduplication.key`,e.JobOptions=`bullmq.job.options`,e.JobProgress=`bullmq.job.progress`,e.QueueDrainDelay=`bullmq.queue.drain.delay`,e.QueueGrace=`bullmq.queue.grace`,e.QueueCleanLimit=`bullmq.queue.clean.limit`,e.QueueCleanCount=`bullmq.queue.clean.count`,e.QueueRateLimit=`bullmq.queue.rate.limit`,e.JobType=`bullmq.job.type`,e.QueueOptions=`bullmq.queue.options`,e.QueueEventMaxLength=`bullmq.queue.event.max.length`,e.QueueJobsState=`bullmq.queue.jobs.state`,e.WorkerOptions=`bullmq.worker.options`,e.WorkerName=`bullmq.worker.name`,e.WorkerId=`bullmq.worker.id`,e.WorkerRateLimit=`bullmq.worker.rate.limit`,e.WorkerDoNotWaitActive=`bullmq.worker.do.not.wait.active`,e.WorkerForceClose=`bullmq.worker.force.close`,e.WorkerStalledJobs=`bullmq.worker.stalled.jobs`,e.WorkerFailedJobs=`bullmq.worker.failed.jobs`,e.WorkerJobsToExtendLocks=`bullmq.worker.jobs.to.extend.locks`,e.JobAttemptFinishedTimestamp=`bullmq.job.attempt_finished_timestamp`,e.JobProcessedTimestamp=`bullmq.job.processed.timestamp`,e.JobResult=`bullmq.job.result`,e.JobFailedReason=`bullmq.job.failed.reason`,e.FlowName=`bullmq.flow.name`,e.JobSchedulerId=`bullmq.job.scheduler.id`,e.JobState=`bullmq.job.state`})(A||={});var gt;(function(e){e.QueueJobsCount=`bullmq.queue.jobs`,e.JobsCompleted=`bullmq.jobs.completed`,e.JobsFailed=`bullmq.jobs.failed`,e.JobsDelayed=`bullmq.jobs.delayed`,e.JobsRetried=`bullmq.jobs.retried`,e.JobsWaiting=`bullmq.jobs.waiting`,e.JobsWaitingChildren=`bullmq.jobs.waiting_children`,e.JobDuration=`bullmq.job.duration`})(gt||={});var j;(function(e){e[e.INTERNAL=0]=`INTERNAL`,e[e.SERVER=1]=`SERVER`,e[e.CLIENT=2]=`CLIENT`,e[e.PRODUCER=3]=`PRODUCER`,e[e.CONSUMER=4]=`CONSUMER`})(j||={});const _t={1:`Uncaught Fatal Exception`,2:`Unused`,3:`Internal JavaScript Parse Error`,4:`Internal JavaScript Evaluation Failure`,5:`Fatal Error`,6:`Non-function Internal Exception Handler`,7:`Internal Exception Handler Run-Time Failure`,8:`Unused`,9:`Invalid Argument`,10:`Internal JavaScript Run-Time Failure`,12:`Invalid Debug Argument`,13:`Unfinished Top-Level Await`};var Child=class extends C{constructor(e,t,n={useWorkerThreads:!1}){super(),this.mainFile=e,this.processFile=t,this.opts=n,this._exitCode=null,this._signalCode=null,this._killed=!1}get pid(){if(this.childProcess)return this.childProcess.pid;if(this.worker)return Math.abs(this.worker.threadId);throw Error(`No child process or worker thread`)}get exitCode(){return this._exitCode}get signalCode(){return this._signalCode}get killed(){return this.childProcess?this.childProcess.killed:this._killed}async init(){var e,t;let n=await convertExecArgv(process.execArgv),r;this.opts.useWorkerThreads?this.worker=r=new Pe(this.mainFile,Object.assign({execArgv:n,stdin:!0,stdout:!0,stderr:!0},this.opts.workerThreadsOptions?this.opts.workerThreadsOptions:{})):this.childProcess=r=Me(this.mainFile,[],Object.assign({execArgv:n,stdio:`pipe`},this.opts.workerForkOptions?this.opts.workerForkOptions:{})),r.on(`exit`,(e,t)=>{this._exitCode=e,t=t===void 0?null:t,this._signalCode=t,this._killed=!0,this.emit(`exit`,e,t),r.removeAllListeners(),this.removeAllListeners()}),r.on(`error`,(...e)=>this.emit(`error`,...e)),r.on(`message`,(...e)=>this.emit(`message`,...e)),r.on(`close`,(...e)=>this.emit(`close`,...e)),(e=r.stdout)==null||e.pipe(process.stdout),(t=r.stderr)==null||t.pipe(process.stderr),await this.initChild()}async send(e){return new Promise((t,n)=>{this.childProcess?this.childProcess.send(e,e=>{e?n(e):t()}):this.worker?t(this.worker.postMessage(e)):t()})}killProcess(e=`SIGKILL`){this.childProcess?this.childProcess.kill(e):this.worker&&(e===`SIGTERM`?this.worker.postMessage({cmd:pt.Stop}):this.worker.terminate())}async kill(e=`SIGKILL`,t){if(this.hasProcessExited())return;let n=onExitOnce(this.childProcess||this.worker);if(this.killProcess(e),t!==void 0&&(t===0||isFinite(t))){let e=setTimeout(()=>{this.hasProcessExited()||this.killProcess(`SIGKILL`)},t);await n,clearTimeout(e)}await n}async initChild(){let e=new Promise((e,t)=>{let onMessageHandler=n=>{if(Object.values(k).includes(n.cmd)){if(n.cmd===k.InitCompleted)e();else if(n.cmd===k.InitFailed){let e=/* @__PURE__ */ Error();e.stack=n.err.stack,e.message=n.err.message,t(e)}this.off(`message`,onMessageHandler),this.off(`close`,onCloseHandler)}},onCloseHandler=(e,n)=>{e>128&&(e-=128);let r=_t[e]||`Unknown exit code ${e}`;t(/* @__PURE__ */ Error(`Error initializing child: ${r} and signal ${n}`)),this.off(`message`,onMessageHandler),this.off(`close`,onCloseHandler)};this.on(`message`,onMessageHandler),this.on(`close`,onCloseHandler)});await this.send({cmd:pt.Init,value:this.processFile}),await e}hasProcessExited(){return!!(this.exitCode!==null||this.signalCode)}};function onExitOnce(e){return new Promise(t=>{e.once(`exit`,()=>t())})}const getFreePort=async()=>new Promise(e=>{let t=me();t.listen(0,()=>{let{port:n}=t.address();t.close(()=>e(n))})}),convertExecArgv=async e=>{let t=[],n=[];for(let r=0;r<e.length;r++){let i=e[r];if(i.indexOf(`--inspect`)===-1)t.push(i);else{let e=i.split(`=`)[0],t=await getFreePort();n.push(`${e}=${t}`)}}return t.concat(n)},supportCJS=()=>typeof e==`function`&&typeof module==`object`&&typeof module.exports==`object`;var ChildPool=class{constructor({mainFile:e=supportCJS()?re.join(process.cwd(),`dist/cjs/classes/main.js`):re.join(process.cwd(),`dist/esm/classes/main.js`),useWorkerThreads:t,workerForkOptions:n,workerThreadsOptions:r}){this.retained={},this.free={},this.opts={mainFile:e,useWorkerThreads:t,workerForkOptions:n,workerThreadsOptions:r}}async retain(e){let t=this.getFree(e).pop();if(t)return this.retained[t.pid]=t,t;t=new Child(this.opts.mainFile,e,{useWorkerThreads:this.opts.useWorkerThreads,workerForkOptions:this.opts.workerForkOptions,workerThreadsOptions:this.opts.workerThreadsOptions}),t.on(`exit`,this.remove.bind(this,t));try{if(await t.init(),t.exitCode!==null||t.signalCode!==null)throw Error(`Child exited before it could be retained`);return this.retained[t.pid]=t,t}catch(e){if(console.error(e),t.childProcess||t.worker)try{this.kill(t,`SIGKILL`).catch(e=>{console.error(`Failed to kill child after init error:`,e)})}catch(e){console.error(`Failed to kill child after init error:`,e)}throw e}}release(e){delete this.retained[e.pid],this.getFree(e.processFile).push(e)}remove(e){delete this.retained[e.pid];let t=this.getFree(e.processFile),n=t.indexOf(e);n>-1&&t.splice(n,1)}async kill(e,t=`SIGKILL`){return this.remove(e),e.kill(t,3e4)}async clean(){let e=Object.values(this.retained).concat(this.getAllFree());this.retained={},this.free={},await Promise.all(e.map(e=>this.kill(e,`SIGTERM`)))}getFree(e){return this.free[e]=this.free[e]||[]}getAllFree(){return Object.values(this.free).reduce((e,t)=>e.concat(t),[])}},vt=(/* @__PURE__ */ i(((t,n)=>{let{EventEmitter:r}=e(`events`);var AbortSignal=class{constructor(){this.eventEmitter=new r,this.onabort=null,this.aborted=!1,this.reason=void 0}toString(){return`[object AbortSignal]`}get[Symbol.toStringTag](){return`AbortSignal`}removeEventListener(e,t){this.eventEmitter.removeListener(e,t)}addEventListener(e,t){this.eventEmitter.on(e,t)}dispatchEvent(e){let t={type:e,target:this},n=`on${e}`;typeof this[n]==`function`&&this[n](t),this.eventEmitter.emit(e,t)}throwIfAborted(){if(this.aborted)throw this.reason}static abort(e){let t=new AbortController;return t.abort(),t.signal}static timeout(e){let t=new AbortController;return setTimeout(()=>t.abort(/* @__PURE__ */ Error(`TimeoutError`)),e),t.signal}},AbortController=class{constructor(){this.signal=new AbortSignal}abort(e){this.signal.aborted||(this.signal.aborted=!0,e?this.signal.reason=e:this.signal.reason=/* @__PURE__ */ Error(`AbortError`),this.signal.dispatchEvent(`abort`))}toString(){return`[object AbortController]`}get[Symbol.toStringTag](){return`AbortController`}};n.exports={AbortController,AbortSignal}})))();let yt;yt=globalThis.AbortController?globalThis.AbortController:vt.AbortController;var AbortController$1=class extends yt{static{t(this,`AbortController`)}};const bt=`Connection is closed.`;var ConnectionClosedError=class extends Error{constructor(e,t){super(e??bt),this.cause=t,this.name=`ConnectionClosedError`,Object.setPrototypeOf(this,new.target.prototype)}};const xt={value:null};function tryCatch(e,t,n){try{return e.apply(t,n)}catch(e){return xt.value=e,xt}}function lengthInUtf8Bytes(e){return Buffer.byteLength(e,`utf8`)}function isEmpty(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function array2obj(e){let t={};for(let n=0;n<e.length;n+=2)t[e[n]]=e[n+1];return t}function objectToFlatArray(e){let t=[];for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&e[n]!==void 0&&(t[t.length]=n,t[t.length]=e[n]);return t}function delay(e,t){return new Promise(n=>{let r,callback=()=>{t?.signal.removeEventListener(`abort`,callback),clearTimeout(r),n()};r=setTimeout(callback,e),t?.signal.addEventListener(`abort`,callback)})}function forwardConnectionError(e,t){t.on(`error`,t=>{e.listenerCount(`error`)>0&&e.emit(`error`,t)})}function increaseMaxListeners(e,t){let n=e.getMaxListeners();e.setMaxListeners(n+t)}function invertObject(e){return Object.entries(e).reduce((e,[t,n])=>(e[n]=t,e),{})}const St={de:`deduplication`,fpof:`failParentOnFailure`,cpof:`continueParentOnFailure`,idof:`ignoreDependencyOnFailure`,kl:`keepLogs`,rdof:`removeDependencyOnFailure`},M=Object.assign({},invertObject(St));function isRedisInstance(e){return e?[`connect`,`disconnect`,`duplicate`].every(t=>typeof e[t]==`function`):!1}function isRedisCluster(e){return isRedisInstance(e)&&!!e.isCluster}function decreaseMaxListeners(e,t){increaseMaxListeners(e,-t)}async function removeAllQueueData(e,t,n=process.env.BULLMQ_TEST_PREFIX||`bull`){if(e.isCluster)return!1;let r=`${n}:${t}:*`,i=[];await new Promise((t,n)=>{let a=e.scanStream({match:r});a.on(`data`,t=>{if(t.length){let r=e.pipeline();t.forEach(e=>{r.del(e)});let a=r.exec().catch(e=>{throw n(e),e});i.push(a)}}),a.on(`end`,()=>t()),a.on(`error`,e=>n(e))}),await Promise.all(i);try{await e.quit()}catch(e){if(isNotConnectionError(e))throw e}}function getParentKey(e){if(e)return`${e.queue}:${e.id}`}const Ct=/ERR unknown command ['`]\s*client\s*['`]/,wt=5e3;function isNotConnectionError(e){if(e instanceof ConnectionClosedError)return!1;let{code:t,message:n}=e;return n!==`Connection is closed.`&&!n.includes(`ECONNREFUSED`)&&t!==`ECONNREFUSED`}const asyncSend=(e,t)=>new Promise((n,r)=>{typeof e.send==`function`?e.send(t,e=>{e?r(e):n()}):typeof e.postMessage==`function`?n(e.postMessage(t)):n()}),childSend=(e,t)=>asyncSend(e,t),isRedisVersionLowerThan=(e,t,n,r=`redis`)=>{if(n===r){let n=Re.valid(Re.coerce(e));return Re.lt(n,t)}return!1},parseObjectValues=e=>{let t={};for(let n of Object.entries(e))t[n[0]]=JSON.parse(n[1]);return t},getCircularReplacer=e=>{let t=/* @__PURE__ */ new WeakSet;return t.add(e),(e,n)=>{if(typeof n==`object`&&n){if(t.has(n))return`[Circular]`;t.add(n)}return n}},errorToJSON=e=>{let t={};return Object.getOwnPropertyNames(e).forEach(function(n){t[n]=e[n]}),JSON.parse(JSON.stringify(t,getCircularReplacer(e)))},toString=e=>{if(e==null)return``;if(typeof e==`string`)return e;if(Array.isArray(e))return`${e.map(e=>e==null?e:toString(e))}`;if(typeof e==`symbol`||Object.prototype.toString.call(e)==`[object Symbol]`)return e.toString();let t=`${e}`;return t===`0`&&1/e==-1/0?`-0`:t};function removeUndefinedFields(e){let t={};for(let n in e)e[n]!==void 0&&(t[n]=e[n]);return t}async function trace(e,t,n,r,i,a,o){if(e){let{tracer:s,contextManager:c}=e,l=c.active(),u;o&&(u=c.fromMetadata(l,o));let d=i?`${r} ${i}`:r,f=s.startSpan(d,{kind:t},u);try{f.setAttributes({[A.QueueName]:n,[A.QueueOperation]:r});let e,i;return e=t===j.CONSUMER&&u?f.setSpanOnContext(u):f.setSpanOnContext(l),a.length==2&&(i=c.getMetadata(e)),await c.with(e,()=>a(f,i))}catch(e){throw f.recordException(e),e}finally{f.end()}}return a()}function withDetachedContext(e,t){let n=e?.contextManager;return!n||typeof n.root!=`function`?t():n.with(n.root(),t)}var Tt;(function(e){e[e.Idle=0]=`Idle`,e[e.Started=1]=`Started`,e[e.Terminating=2]=`Terminating`,e[e.Errored=3]=`Errored`})(Tt||={});const Et=process.env.NODE_ENV===`test`?500:5e3;var ChildProcessor=class{constructor(e,t){this.send=e,this.receiver=t}async init(e){let processor;try{let{default:t}=await import(e);if(processor=t,processor.default&&(processor=processor.default),typeof processor!=`function`)throw Error(`No function is exported in processor file`)}catch(e){this.status=Tt.Errored;try{await this.send({cmd:k.InitFailed,err:errorToJSON(e)})}finally{process.exit(process.exitCode??1)}}let t=processor;processor=function(e,n,r){try{return Promise.resolve(t(e,n,r))}catch(e){return Promise.reject(e)}},this.processor=processor,this.status=Tt.Idle,await this.send({cmd:k.InitCompleted})}async start(e,t){if(this.status!==Tt.Idle)return this.send({cmd:k.Error,err:errorToJSON(/* @__PURE__ */ Error(`cannot start a not idling child process`))});this.status=Tt.Started,this.abortController=new AbortController$1,this.currentJobPromise=(async()=>{try{let n=this.wrapJob(e,this.send),r=await this.processor(n,t,this.abortController.signal);await this.send({cmd:k.Completed,value:r===void 0?null:r})}catch(e){await this.send({cmd:k.Failed,value:errorToJSON(e.message?e:Error(e))})}finally{this.status=Tt.Idle,this.currentJobPromise=void 0,this.abortController=void 0}})()}cancel(e){this.abortController&&this.abortController.abort(e)}async stop(){}async waitForCurrentJobAndExit(){this.status=Tt.Terminating;try{await this.currentJobPromise}finally{process.exit(process.exitCode||0)}}wrapJob(e,t){let n=Object.assign(Object.assign({},e),{queueQualifiedName:e.queueQualifiedName,data:JSON.parse(e.data||`{}`),opts:e.opts,returnValue:JSON.parse(e.returnvalue||`{}`),async updateProgress(e){this.progress=e,await t({cmd:k.Progress,value:e})},log:async e=>{await t({cmd:k.Log,value:e})},moveToDelayed:async(e,n)=>{await t({cmd:k.MoveToDelayed,value:{timestamp:e,token:n}})},moveToWait:async e=>{await t({cmd:k.MoveToWait,value:{token:e}})},moveToWaitingChildren:async(e,n)=>{let r=Math.random().toString(36).substring(2,15);return await t({requestId:r,cmd:k.MoveToWaitingChildren,value:{token:e,opts:n}}),waitResponse(r,this.receiver,Et,`moveToWaitingChildren`)},updateData:async e=>{await t({cmd:k.Update,value:e}),n.data=e},getChildrenValues:async()=>{let e=Math.random().toString(36).substring(2,15);return await t({requestId:e,cmd:k.GetChildrenValues}),waitResponse(e,this.receiver,Et,`getChildrenValues`)},getIgnoredChildrenFailures:async()=>{let e=Math.random().toString(36).substring(2,15);return await t({requestId:e,cmd:k.GetIgnoredChildrenFailures}),waitResponse(e,this.receiver,Et,`getIgnoredChildrenFailures`)},getDependenciesCount:async e=>{let n=Math.random().toString(36).substring(2,15);return await t({requestId:n,cmd:k.GetDependenciesCount,value:e}),waitResponse(n,this.receiver,Et,`getDependenciesCount`)},getDependencies:async e=>{let n=Math.random().toString(36).substring(2,15);return await t({requestId:n,cmd:k.GetDependencies,value:e}),waitResponse(n,this.receiver,Et,`getDependencies`)}});return n}};const waitResponse=async(e,t,n,r)=>new Promise((i,a)=>{let listener=n=>{n.requestId===e&&(i(n.value),t.off(`message`,listener))};t.on(`message`,listener),setTimeout(()=>{t.off(`message`,listener),a(/* @__PURE__ */ Error(`TimeoutError: ${r} timed out in (${n}ms)`))},n)}),Dt=`bullmq:movedToDelayed`;var DelayedError=class extends Error{constructor(e=Dt){super(e),this.name=this.constructor.name,Object.setPrototypeOf(this,new.target.prototype)}};const Ot=`bullmq:rateLimitExceeded`;var RateLimitError=class extends Error{constructor(e=Ot){super(e),this.name=this.constructor.name,Object.setPrototypeOf(this,new.target.prototype)}};const kt=`bullmq:unrecoverable`;var UnrecoverableError=class extends Error{constructor(e=kt){super(e),this.name=this.constructor.name,Object.setPrototypeOf(this,new.target.prototype)}};const At=`bullmq:movedToWaitingChildren`;var WaitingChildrenError=class extends Error{constructor(e=At){super(e),this.name=this.constructor.name,Object.setPrototypeOf(this,new.target.prototype)}};const jt=`bullmq:movedToWait`;var WaitingError=class extends Error{constructor(e=jt){super(e),this.name=this.constructor.name,Object.setPrototypeOf(this,new.target.prototype)}},Mt;try{Mt=new TextDecoder}catch{}var N,P,F=0;const Nt=[],Pt=[];var I=Nt,Ft=0,L={},R,It,Lt=0,Rt=0,z,zt,Bt=[],B,Vt,Ht=0,Ut={useRecords:!1,mapsAsObjects:!0},C1Type=class{};const Wt=new C1Type;Wt.name=`MessagePack 0xC1`;var Gt=!1,Kt=2,qt=class Unpackr{constructor(e){e&&(e.useRecords===!1&&e.mapsAsObjects===void 0&&(e.mapsAsObjects=!0),e.sequential&&e.trusted!==!1&&(e.trusted=!0,!e.structures&&e.useRecords!=0&&(e.structures=[],e.maxSharedStructures||=0)),e.structures?e.structures.sharedLength=e.structures.length:e.getStructures&&((e.structures=[]).uninitialized=!0,e.structures.sharedLength=0),e.int64AsNumber&&(e.int64AsType=`number`)),Object.assign(this,e)}unpack(e,t){if(N)return saveState(()=>{clearSource();try{return this?this.unpack(e,t):Unpackr.prototype.unpack.call(Ut,e,t)}catch(e){throw e&&typeof e==`object`&&Jt.add(e),e}});!e.buffer&&e.constructor===ArrayBuffer&&(e=typeof Buffer<`u`?Buffer.from(e):new Uint8Array(e)),typeof t==`object`?(P=t.end||e.length,F=t.start||0):(F=0,P=t>-1?t:e.length),P>e.length&&(P=e.length),Ft=0,Rt=0,It=null,I=Nt,z=null,N=e;try{B=e.dataView||(e.dataView=new DataView(e.buffer,e.byteOffset,e.byteLength))}catch(t){throw N=null,e instanceof Uint8Array?t:Error(`Source must be a Uint8Array or Buffer but was a `+(e&&typeof e==`object`?e.constructor.name:typeof e))}if(this instanceof Unpackr){if(L=this,this.structures)return R=this.structures,checkedRead(t);(!R||R.length>0)&&(R=[])}else L=Ut,(!R||R.length>0)&&(R=[]);return checkedRead(t)}unpackMultiple(e,t){if(N)return saveState(()=>{clearSource();try{return this?this.unpackMultiple(e,t):sn.unpackMultiple(e,t)}catch(e){throw e&&typeof e==`object`&&Jt.add(e),e}});let n,r=0;try{Gt=!0;let i=e.length,a=this?this.unpack(e,i):sn.unpack(e,i);if(t){let e=F;if(t(a,r,e)===!1)return;for(;e<i;)if(r=e,a=checkedRead(),e=F,t(a,r,e)===!1)return}else{for(n=[a];F<i;)r=F,n.push(checkedRead());return n}}catch(e){throw e&&typeof e==`object`&&(e.lastPosition=r,e.values=n),e}finally{Gt=!1,clearSource()}}_mergeStructures(e,t){this._onLoadedStructures&&(e=this._onLoadedStructures(e)),e||=[],Object.isFrozen(e)&&(e=e.map(e=>e.slice(0)));for(let t=0,n=e.length;t<n;t++){let n=e[t];n&&(n.isShared=!0,t>=32&&(n.highByte=t-32>>5))}e.sharedLength=e.length;for(let n in t||[])if(n>=0){let r=e[n],i=t[n];i&&(r&&((e.restoreStructures||(e.restoreStructures=[]))[n]=r),e[n]=i)}return this.structures=e}decode(e,t){return this.unpack(e,t)}};const Jt=/* @__PURE__ */ new WeakSet;function checkedRead(e){try{if(!L.trusted&&!Gt){let e=R.sharedLength||0;e<R.length&&(R.length=e)}let t;if(Vt=P-F,L._readStruct&&N[F]<64&&N[F]>=32?(t=L._readStruct(N,F,P),N=null,!(e&&e.lazy)&&t&&(t=t.toJSON()),F=P):t=read(),z&&=(F=z.postBundlePosition,null),Gt&&F<=P&&(R.restoreStructures=null),F==P)R&&R.restoreStructures&&restoreStructures(),R=null,N=null,zt&&=null;else if(F>P)throw Error(`Unexpected end of MessagePack data`);else if(!Gt){let e;try{e=JSON.stringify(t,(e,t)=>typeof t==`bigint`?`${t}n`:t).slice(0,100)}catch(t){e=`(JSON view not available `+t+`)`}throw Error(`Data read, but end of buffer not reached `+e)}return t}catch(e){throw R&&R.restoreStructures&&restoreStructures(),clearSource(),classifyIncomplete(e),e}}function classifyIncomplete(e){e&&typeof e==`object`&&(F>P?e.incomplete=!0:Jt.has(e)?e.incomplete&&=!1:(e instanceof RangeError&&F+8>P||typeof e.message==`string`&&e.message.startsWith(`Unexpected end of buffer`))&&(e.incomplete=!0))}function restoreStructures(){for(let e in R.restoreStructures)R[e]=R.restoreStructures[e];R.restoreStructures=null}function read(){let e=N[F++];if(e<160){if(e<128){if(e<64)return e;{let t=R[e&63]||L.getStructures&&loadStructures()[e&63];return t?(t.read||=createStructureReader(t,e&63),t.read()):e}}if(e<144){if(e-=128,L.mapsAsObjects){let t={};for(let n=0;n<e;n++){let e=readKey();e===`__proto__`&&(e=`__proto_`),t[e]=read()}return t}{let t=/* @__PURE__ */ new Map;for(let n=0;n<e;n++)t.set(read(),read());return t}}{e-=144;let t=Array(e);for(let n=0;n<e;n++)t[n]=read();return L.freezeData?Object.freeze(t):t}}if(e<192){let t=e-160;if(Rt>=F)return It.slice(F-Lt,(F+=t)-Lt);if(Rt==0&&P<140){let e=t<16?shortStringInJS(t):longStringInJS(t);if(e!=null)return e}return Xt(t)}{let t;switch(e){case 192:return null;case 193:return z?(t=read(),t>0?z[1].slice(z.position1,z.position1+=t):z[0].slice(z.position0,z.position0-=t)):Wt;case 194:return!1;case 195:return!0;case 196:if(t=N[F++],t===void 0)throw Error(`Unexpected end of buffer`);return readBin(t);case 197:if(t=B.getUint16(F),F+=2,t>P-F)throw endOfMessagePackError(F+t);return readBin(t);case 198:if(t=B.getUint32(F),F+=4,t>P-F)throw endOfMessagePackError(F+t);return readBin(t);case 199:return readExt(N[F++]);case 200:return t=B.getUint16(F),F+=2,readExt(t);case 201:return t=B.getUint32(F),F+=4,readExt(t);case 202:if(t=B.getFloat32(F),L.useFloat32>2){let e=on[(N[F]&127)<<1|N[F+1]>>7];return F+=4,(e*t+(t>0?.5:-.5)|0)/e}return F+=4,t;case 203:return t=B.getFloat64(F),F+=8,t;case 204:return N[F++];case 205:return t=B.getUint16(F),F+=2,t;case 206:return t=B.getUint32(F),F+=4,t;case 207:return L.int64AsType===`number`?(t=B.getUint32(F)*4294967296,t+=B.getUint32(F+4)):L.int64AsType===`string`?t=B.getBigUint64(F).toString():L.int64AsType===`auto`?(t=B.getBigUint64(F),t<=BigInt(2)<<BigInt(52)&&(t=Number(t))):t=B.getBigUint64(F),F+=8,t;case 208:return B.getInt8(F++);case 209:return t=B.getInt16(F),F+=2,t;case 210:return t=B.getInt32(F),F+=4,t;case 211:return L.int64AsType===`number`?(t=B.getInt32(F)*4294967296,t+=B.getUint32(F+4)):L.int64AsType===`string`?t=B.getBigInt64(F).toString():L.int64AsType===`auto`?(t=B.getBigInt64(F),t>=BigInt(-2)<<BigInt(52)&&t<=BigInt(2)<<BigInt(52)&&(t=Number(t))):t=B.getBigInt64(F),F+=8,t;case 212:if(t=N[F++],t==114)return recordDefinition(N[F++]&63);{let e=Bt[t];if(e){if(e.read)return F++,e.read(read());if(e.noBuffer)return F++,e();if(F>=P)throw endOfMessagePackError();return e(N.subarray(F,++F))}throw Error(`Unknown extension `+t)}case 213:return t=N[F],t==114?(F++,recordDefinition(N[F++]&63,N[F++])):readExt(2);case 214:return readExt(4);case 215:return readExt(8);case 216:return readExt(16);case 217:return t=N[F++],Rt>=F?It.slice(F-Lt,(F+=t)-Lt):Zt(t);case 218:if(t=B.getUint16(F),F+=2,t>P-F)throw endOfMessagePackError(F+t);return Rt>=F?It.slice(F-Lt,(F+=t)-Lt):Qt(t);case 219:if(t=B.getUint32(F),F+=4,t>P-F)throw endOfMessagePackError(F+t);return Rt>=F?It.slice(F-Lt,(F+=t)-Lt):$t(t);case 220:return t=B.getUint16(F),F+=2,readArray(t);case 221:return t=B.getUint32(F),F+=4,readArray(t);case 222:return t=B.getUint16(F),F+=2,readMap(t);case 223:return t=B.getUint32(F),F+=4,readMap(t);default:if(e>=224)return e-256;throw e===void 0?endOfMessagePackError():Error(`Unknown MessagePack token `+e)}}}const Yt=/^[a-zA-Z_$][a-zA-Z\d_$]*$/;function createStructureReader(e,t){function readObject(){if(readObject.count++>Kt){let n;try{n=e.read=Function(`r`,`return function(){return `+(L.freezeData?`Object.freeze`:``)+`({`+e.map(e=>e===`__proto__`?`__proto_:r()`:Yt.test(e)?e+`:r()`:`[`+JSON.stringify(e)+`]:r()`).join(`,`)+`})}`)(read)}catch{return Kt=1/0,readObject()}return e.read0=n,e.highByte===0&&(e.read=createSecondByteReader(t,e.read)),n()}let n={};for(let t=0,r=e.length;t<r;t++){let r=e[t];r===`__proto__`&&(r=`__proto_`),n[r]=read()}return L.freezeData?Object.freeze(n):n}return readObject.count=0,e.read0=readObject,e.highByte===0?createSecondByteReader(t,readObject):readObject}const createSecondByteReader=(e,t)=>function(){let n=N[F++];if(n===0)return t();let r=e<32?-(e+(n<<5)):e+(n<<5),i=R[r]||loadStructures()[r];if(!i)throw Error(`Record id is not defined for `+r);return i.read||=createStructureReader(i,e),i.read()};function loadStructures(){let e=saveState(()=>(N=null,L.getStructures()));return R=L._mergeStructures(e,R)}var Xt=readStringJS,Zt=readStringJS,Qt=readStringJS,$t=readStringJS;function setExtractor(e){Xt=readString(1),Zt=readString(2),Qt=readString(3),$t=readString(5);function tryExtractStrings(t,n,r){try{return e(t,n,r)}catch{return Pt}}function readString(e){return function readString(t){let n=I[Ft++];if(n==null){if(z||I===Pt)return readStringJS(t);let r=N.byteOffset,i=tryExtractStrings(F-e+r,P+r,N.buffer);if(i===Pt)return I=Pt,readStringJS(t);if(typeof i==`string`)n=i,I=Nt;else if(I=i,Ft=1,Rt=1,n=I[0],n===void 0)throw Error(`Unexpected end of buffer`)}let r=n.length;return r<=t?(F+=t,n):(It=n,Lt=F,Rt=F+r,F+=t,n.slice(0,t))}}}function readStringJS(e){let t;if(e<16&&(t=shortStringInJS(e)))return t;if(e>64&&Mt)return Mt.decode(N.subarray(F,F+=e));let n=F+e,r=[];for(t=``;F<n;){let e=N[F++];if(!(e&128))r.push(e);else if((e&224)==192){if(e<194||F>=n||(N[F]&192)!=128)r.push(65533);else{let t=N[F++]&63;r.push((e&31)<<6|t)}}else if((e&240)==224){let t=F<n?N[F]:0;if(F>=n||(t&192)!=128||e===224&&t<160||e===237&&t>=160)r.push(65533);else if(F++,F>=n||(N[F]&192)!=128)r.push(65533);else{let n=N[F++]&63;r.push((e&31)<<12|(t&63)<<6|n)}}else if((e&248)==240){let t=F<n?N[F]:0;if(e>244||F>=n||(t&192)!=128||e===240&&t<144||e===244&&t>=144)r.push(65533);else if(F++,F>=n||(N[F]&192)!=128)r.push(65533);else{let i=N[F++]&63;if(F>=n||(N[F]&192)!=128)r.push(65533);else{let n=N[F++]&63,a=(e&7)<<18|(t&63)<<12|i<<6|n;a-=65536,r.push(a>>>10&1023|55296),r.push(56320|a&1023)}}}else r.push(65533);r.length>=4096&&(t+=V.apply(String,r),r.length=0)}return r.length>0&&(t+=V.apply(String,r)),t}function endOfMessagePackError(e){let t=/* @__PURE__ */ Error(`Unexpected end of MessagePack data`);return t.incomplete=!0,e>P&&F<=P&&(t.missingBytes=e-P),t}function readArray(e){if(e>P-F||(Vt-=e)<0)throw endOfMessagePackError(F+e);let t=Array(e);for(let n=0;n<e;n++)t[n]=read();return L.freezeData?Object.freeze(t):t}function readMap(e){if(e>(P-F)/2)throw endOfMessagePackError(F+2*e);if(L.mapsAsObjects){let t={};for(let n=0;n<e;n++){let e=readKey();e===`__proto__`&&(e=`__proto_`),t[e]=read()}return t}{let t=/* @__PURE__ */ new Map;for(let n=0;n<e;n++)t.set(read(),read());return t}}var V=String.fromCharCode;function longStringInJS(e){let t=F;if(N.latin1Slice){let n=t+e;if(n>P)return;for(let e=t;e<n;e++)if((N[e]&128)>0)return;return F=n,N.latin1Slice(t,n)}let n=Array(e);for(let r=0;r<e;r++){let e=N[F++];if((e&128)>0){F=t;return}n[r]=e}return V.apply(String,n)}function shortStringInJS(e){if(e<4){if(e<2){if(e===0)return``;{let e=N[F++];if((e&128)>1){--F;return}return V(e)}}{let t=N[F++],n=N[F++];if((t&128)>0||(n&128)>0){F-=2;return}if(e<3)return V(t,n);let r=N[F++];if((r&128)>0){F-=3;return}return V(t,n,r)}}{let t=N[F++],n=N[F++],r=N[F++],i=N[F++];if((t&128)>0||(n&128)>0||(r&128)>0||(i&128)>0){F-=4;return}if(e<6){if(e===4)return V(t,n,r,i);{let e=N[F++];if((e&128)>0){F-=5;return}return V(t,n,r,i,e)}}if(e<8){let a=N[F++],o=N[F++];if((a&128)>0||(o&128)>0){F-=6;return}if(e<7)return V(t,n,r,i,a,o);let s=N[F++];if((s&128)>0){F-=7;return}return V(t,n,r,i,a,o,s)}{let a=N[F++],o=N[F++],s=N[F++],c=N[F++];if((a&128)>0||(o&128)>0||(s&128)>0||(c&128)>0){F-=8;return}if(e<10){if(e===8)return V(t,n,r,i,a,o,s,c);{let e=N[F++];if((e&128)>0){F-=9;return}return V(t,n,r,i,a,o,s,c,e)}}if(e<12){let l=N[F++],u=N[F++];if((l&128)>0||(u&128)>0){F-=10;return}if(e<11)return V(t,n,r,i,a,o,s,c,l,u);let d=N[F++];if((d&128)>0){F-=11;return}return V(t,n,r,i,a,o,s,c,l,u,d)}{let l=N[F++],u=N[F++],d=N[F++],f=N[F++];if((l&128)>0||(u&128)>0||(d&128)>0||(f&128)>0){F-=12;return}if(e<14){if(e===12)return V(t,n,r,i,a,o,s,c,l,u,d,f);{let e=N[F++];if((e&128)>0){F-=13;return}return V(t,n,r,i,a,o,s,c,l,u,d,f,e)}}{let p=N[F++],m=N[F++];if((p&128)>0||(m&128)>0){F-=14;return}if(e<15)return V(t,n,r,i,a,o,s,c,l,u,d,f,p,m);let h=N[F++];if((h&128)>0){F-=15;return}return V(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}}}}}function readOnlyJSString(){let e=N[F++],t;if(e<192)t=e-160;else switch(e){case 217:t=N[F++];break;case 218:t=B.getUint16(F),F+=2;break;case 219:t=B.getUint32(F),F+=4;break;default:throw Error(`Expected string`)}return readStringJS(t)}function readBin(e){return L.copyBuffers?Uint8Array.prototype.slice.call(N,F,F+=e):N.subarray(F,F+=e)}function readExt(e){if(e>=P-F)throw endOfMessagePackError(F+1+e);let t=N[F++];if(Bt[t]){let n;return Bt[t](N.subarray(F,n=F+=e),e=>{F=e;try{return read()}finally{F=n}})}throw Error(`Unknown extension type `+t)}var en=Array(4096);function readKey(){let e=N[F++];if(e>=160&&e<192){if(e-=160,Rt>=F)return It.slice(F-Lt,(F+=e)-Lt);if(!(Rt==0&&P<180))return Xt(e)}else return F--,asSafeString(read());if(e>P-F)throw endOfMessagePackError(F+e);let t=(e<<5^(e>1?B.getUint16(F):e>0?N[F]:0))&4095,n=en[t],r=F,i=F+e-3,a,o=0;if(n&&n.bytes==e){for(;r<i;){if(a=B.getUint32(r),a!=n[o++]){r=1879048192;break}r+=4}for(i+=3;r<i;)if(a=N[r++],a!=n[o++]){r=1879048192;break}if(r===i)return F=r,n.string;i-=3,r=F}for(n=[],en[t]=n,n.bytes=e;r<i;)a=B.getUint32(r),n.push(a),r+=4;for(i+=3;r<i;)a=N[r++],n.push(a);let s=e<16?shortStringInJS(e):longStringInJS(e);return s==null?n.string=Xt(e):n.string=s}function asSafeString(e){if(typeof e==`string`)return e;if(typeof e==`number`||typeof e==`boolean`||typeof e==`bigint`)return e.toString();if(e==null)return e+``;if(L.allowArraysInMapKeys&&Array.isArray(e)&&e.flat().every(e=>[`string`,`number`,`boolean`,`bigint`].includes(typeof e)))return e.flat().toString();throw Error(`Invalid property type for record: ${typeof e}. A MessagePack map with non-string keys can be decoded as a Map with mapsAsObjects: false`)}const recordDefinition=(e,t)=>{let n=read().map(asSafeString),r=e;t!==void 0&&(e=e<32?-((t<<5)+e):(t<<5)+e,n.highByte=t);let i=R[e];if(Gt||i&&i.isShared){let t=R.restoreStructures||(R.restoreStructures=[]);e in t||(t[e]=i)}return R[e]=n,n.read=createStructureReader(n,r),(n.read0||n.read)()};Bt[0]=()=>{},Bt[0].noBuffer=!0,Bt[66]=e=>{let t=e.byteLength%8||8,n=BigInt(e[0]&128?e[0]-256:e[0]);for(let r=1;r<t;r++)n<<=BigInt(8),n+=BigInt(e[r]);if(e.byteLength!==t){let r=new DataView(e.buffer,e.byteOffset,e.byteLength),decode=(e,t)=>{let n=t-e;if(n<=40){let n=r.getBigUint64(e);for(let i=e+8;i<t;i+=8)n<<=BigInt(64),n|=r.getBigUint64(i);return n}let i=e+(n>>4<<3),a=decode(e,i),o=decode(i,t);return a<<BigInt((t-i)*8)|o};n=n<<BigInt((r.byteLength-t)*8)|decode(t,r.byteLength)}return n};let tn={Error,EvalError,RangeError,ReferenceError,SyntaxError,TypeError,URIError,AggregateError:typeof AggregateError==`function`?AggregateError:null};Bt[101]=()=>{let e=read();if(e[0]===`AggregateError`&&tn.AggregateError)return new tn.AggregateError(e[3]||[],e[1],{cause:e[2]});if(!tn[e[0]]){let t=Error(e[1],{cause:e[2]});return t.name=e[0],t}return tn[e[0]](e[1],{cause:e[2]})},Bt[105]=e=>{if(L.structuredClone===!1)throw Error(`Structured clone extension is disabled`);let t=B.getUint32(F-4);zt||=/* @__PURE__ */ new Map;let n=N[F],r;r=n>=144&&n<160||n==220||n==221?[]:n>=128&&n<144||n==222||n==223?/* @__PURE__ */ new Map:(n>=199&&n<=201||n>=212&&n<=216)&&N[F+1]===115?/* @__PURE__ */ new Set:{};let i={target:r};zt.set(t,i);let a=read();if(i.used)Object.assign(r,a);else return i.target=a;if(r instanceof Map)for(let[e,t]of a.entries())r.set(e,t);if(r instanceof Set)for(let e of Array.from(a))r.add(e);return r},Bt[112]=e=>{if(L.structuredClone===!1)throw Error(`Structured clone extension is disabled`);let t=B.getUint32(F-4),n=zt.get(t);return n.used=!0,n.target},Bt[115]=()=>new Set(read());const nn=[`Int8`,`Uint8`,`Uint8Clamped`,`Int16`,`Uint16`,`Int32`,`Uint32`,`Float32`,`Float64`,`BigInt64`,`BigUint64`].map(e=>e+`Array`);let rn=typeof globalThis==`object`?globalThis:window;Bt[116]=e=>{let t=e[0],n=Uint8Array.prototype.slice.call(e,1).buffer,r=nn[t];if(!r){if(t===16)return n;if(t===17)return new DataView(n);throw Error(`Could not find typed array for code `+t)}return new rn[r](n)},Bt[120]=()=>{let e=read();return new RegExp(e[0],e[1])};const an=[];Bt[98]=e=>{let t=(e[0]<<24)+(e[1]<<16)+(e[2]<<8)+e[3],n=F;return F+=t-e.length,z=an,z=[readOnlyJSString(),readOnlyJSString()],z.position0=0,z.position1=0,z.postBundlePosition=F,F=n,read()},Bt[255]=e=>e.length==4?/* @__PURE__ */ new Date((e[0]*16777216+(e[1]<<16)+(e[2]<<8)+e[3])*1e3):e.length==8?/* @__PURE__ */ new Date(((e[0]<<22)+(e[1]<<14)+(e[2]<<6)+(e[3]>>2))/1e6+((e[3]&3)*4294967296+e[4]*16777216+(e[5]<<16)+(e[6]<<8)+e[7])*1e3):e.length==12?/* @__PURE__ */ new Date(((e[0]<<24)+(e[1]<<16)+(e[2]<<8)+e[3])/1e6+((e[4]&128?-281474976710656:0)+e[6]*1099511627776+e[7]*4294967296+e[8]*16777216+(e[9]<<16)+(e[10]<<8)+e[11])*1e3):/* @__PURE__ */ new Date(`invalid`);function saveState(e){L&&L._onSaveState&&L._onSaveState();let t=P,n=F,r=Ft,i=Lt,a=Rt,o=It,s=I,c=zt,l=z,u=Vt,d=new Uint8Array(N.slice(0,P)),f=R,p=R.slice(0,R.length),m=L,h=Gt,g=Ht;Ht=0;try{return e()}catch(e){throw e&&typeof e==`object`&&Jt.add(e),e}finally{P=t,F=n,Ft=r,Lt=i,Rt=a,It=o,I=s,zt=c,z=l,Vt=u,N=d,Gt=h,Ht=g,R=f,R.splice(0,R.length,...p),L=m,B=new DataView(N.buffer,N.byteOffset,N.byteLength)}}function clearSource(){N=null,zt=null,R=null}Bt.slice(0);const on=Array(147);for(let e=0;e<256;e++)on[e]=+(`1e`+Math.floor(45.15-e*.30103));var sn=new qt({useRecords:!1});sn.unpack,sn.unpackMultiple,sn.unpack;const cn={NEVER:0,ALWAYS:1,DECIMAL_ROUND:3,DECIMAL_FIT:4};new Uint8Array((/* @__PURE__ */ new Float32Array(1)).buffer,0,4),qt.SUPPORTS_STRUCT_HOOKS=!0;let ln;try{ln=new TextEncoder}catch{}let un,dn;const fn=typeof Buffer<`u`,pn=fn?function(e){return Buffer.allocUnsafeSlow(e)}:Uint8Array,mn=fn?Buffer:Uint8Array,hn=fn?4294967296:2144337920;let H,gn,U,W=0,G,K=null,_n=!1;const vn=/[\u0080-\uFFFF]/,q=Symbol(`record-id`);var Packr=class extends qt{constructor(e){super(e),this.offset=0;let t,n,r,i,a=mn.prototype.utf8Write?function(e,t){return H.utf8Write(e,t,H.byteLength-t)}:ln&&ln.encodeInto?function(e,t){return ln.encodeInto(e,H.subarray(t)).written}:!1,o=this;e||={};let s=e&&e.sequential,c=e.structures||e.saveStructures,l=e.maxSharedStructures;if(l??=c?32:0,l>8160)throw Error(`Maximum maxSharedStructure is 8160`);e.structuredClone&&e.moreTypes==null&&(this.moreTypes=!0);let u=e.maxOwnStructures;u??=c?32:64,!this.structures&&e.useRecords!=0&&(this.structures=[]);let d=l>32||u+l>64,f=l+64,p=l+u+64;if(p>8256)throw Error(`Maximum maxSharedStructure + maxOwnStructure is 8192`);let m=[],h=0,g=0,_=!1,v=0,y=null;this.pack=this.encode=function(e,a){if(_n)return saveState(e,a);if(H||(H=new pn(8192),U=H.dataView||(H.dataView=new DataView(H.buffer,0,8192)),W=0),G=H.length-10,G-W<2048?(H=new pn(H.length),U=H.dataView||(H.dataView=new DataView(H.buffer,0,H.length)),G=H.length-10,W=0):W=W+7&2147483640,t=W,a&2048&&(W+=a&255),i=o.structuredClone?/* @__PURE__ */ new Map:null,o.bundleStrings&&typeof e!=`string`?(K=[],K.size=1/0):K=null,r=o.structures,r){r.uninitialized&&(r=o._mergeStructures(o.getStructures()));let e=r.sharedLength||0;if(e>l)throw Error(`Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to `+r.sharedLength);r.transitions||(rebuildTransitions(v&&o.saveStructures?Math.min(e,o.lastNamedStructuresLength||0):e),v||(o.lastNamedStructuresLength=e)),s&&r.nextId>=e+64||(r.nextId=e+64)}n&&=!1,!v&&y&&(y=null);let c;_n=!0,_=!0;try{o._writeStruct&&!(v&&o.saveStructures)&&e&&typeof e==`object`?e.constructor===Object?writeStruct(e):e.constructor!==Map&&!Array.isArray(e)&&!dn.some(t=>e instanceof t)?writeStruct(o.useToJSON!==!1&&e.toJSON?e.toJSON():e):pack(e):pack(e);let n=K;if(K&&writeBundles(t,pack,0),i&&i.idsToInsert){let e=i.idsToInsert.sort((e,t)=>e.offset>t.offset?1:-1),r=e.length,a=-1;for(;n&&r>0;){let i=e[--r].offset+t;i<n.stringsPosition+t&&a===-1&&(a=0),i>n.position+t?a>=0&&(a+=6):(a>=0&&(U.setUint32(n.position+t,U.getUint32(n.position+t)+a),a=-1),n=n.previous,r++)}a>=0&&n&&U.setUint32(n.position+t,U.getUint32(n.position+t)+a),W+=e.length*6,W>G&&makeRoom(W),o.offset=W;let s=insertIds(H.subarray(t,W),e);return i=null,s}return o.offset=W,a&512?(H.start=t,H.end=W,H):H.subarray(t,W)}catch(e){throw c=e,e}finally{if(_=!1,r){if(resetStructures(),y&&!v){let e=y;if(y=null,!c&&o.saveStructures){let t=r.sharedLength||0;r.transitions||rebuildTransitions(t);for(let i=0,a=e.length;i<a&&t<l;i++){let a=e[i],o,s=r.transitions;for(let e=0,t=a.length;e<t;e++){let t=a[e];o=s[t],o||=s[t]=Object.create(null),s=o}if(!s[q]){let e=t+64;a.highByte=e>=96&&d?e-96>>5:-1,a.isShared=!0,s[q]=e,s.__keys__=a,r[t++]=a,r.sharedLength=t,n=!0}}s&&r.nextId>=t+64||(r.nextId=t+64)}}if(n&&!v&&o.saveStructures){let n=r.sharedLength||0,i=H.subarray(t,W);if(!c){let t=!1;try{let n=(o._prepareStructures||prepareStructures)(r,o);if(o.saveStructures(n,n.isCompatible)===!1)return r.uninitialized=!0,t=!0,_n=!1,o.pack(e,a);t=!0}finally{_n=!1,t||(r=o.structures,o.getStructures&&(r.uninitialized=!0),r.length=r.sharedLength=o.lastNamedStructuresLength||0,r.transitions=null)}return o.lastNamedStructuresLength=n,H.length>1073741824&&(H=null),i}o.getStructures&&(r.uninitialized=!0),r.length=r.sharedLength=o.lastNamedStructuresLength||0,r.transitions=null}}_n=!1,H.length>1073741824&&(H=null),a&1024&&(W=t)}};let rebuildTransitions=e=>{r.transitions=Object.create(null);for(let t=0;t<e;t++){let e=r[t];if(!e)continue;let n,i=r.transitions;for(let t=0,r=e.length;t<r;t++){let r=e[t];n=i[r],n||=i[r]=Object.create(null),i=n}i[q]=t+64}},saveState=(e,a)=>{let s=H,c=U,l=W,u=G,d=K,f=t,p=i,g=n,b=_,x,S,C,w,ee,te,ne,T,re,ie,ae,oe,se=!1;b&&(oe=y?y.length:0,v++);try{if(b&&r){x=r,S=r.transitions,C=r.nextId,w=r.nextOwnId,re=o.lastNamedStructuresLength,T=r.sharedLength||0,ne=r.slice(T),ee=m,te=[];for(let e=0,t=m.length;e<t;e++){let t=m[e],n=t[q];te[e]=n,t[q]=0,n>=T+64&&t.__keys__&&(ne[n-T-64]=t.__keys__)}if(m=[],g&&o.saveStructures&&S){ie=[];for(let e=re||0;e<T;e++){let t=r[e];if(!t)continue;let n=S;for(let e=0,r=t.length;e<r&&n;e++)n=n[t[e]];n&&n[q]===e+64&&(ie.push(n,e+64,n.__keys__),n[q]=0,n.__keys__=null)}}r.length=T,r.nextId=T+64,r.nextOwnId=void 0,ae=h,h=0}H=null,_n=!1,_=!1;let t=o.pack(e,a);return se=!0,t}finally{if(!se&&b&&y&&(y.length=oe),_n=!0,_=b,H=s,U=c,W=l,G=u,K=d,t=f,i=p,b){if(v--,n=g||n,r=o.structures,r&&ne){if(m!==ee)for(let e=0,t=m.length;e<t;e++)m[e][q]=0;let e=r.sharedLength||0;if(r!==x){if(g||ne.length>0){for(let e=0;e<T;e++)x[e]!==void 0&&(r[e]=x[e]);e=r.sharedLength=r.length=T,o.lastNamedStructuresLength=re}else!v&&!n&&(o.lastNamedStructuresLength=e)}r.length=Math.max(e,T+ne.length);for(let t=Math.max(0,e-T),n=ne.length;t<n;t++)ne[t]!==void 0&&(r[T+t]=ne[t]);if(r.transitions!==S||r!==x){if(r===x&&!r.transitions&&e===T)r.transitions=S;else{rebuildTransitions(v&&o.saveStructures?Math.min(e,o.lastNamedStructuresLength||0):e),ie=null,ee=[],te=[];for(let t=Math.max(0,e-T),n=ne.length;t<n;t++){let e=ne[t];if(!e)continue;let n,i=r.transitions;for(let t=0,r=e.length;t<r;t++){let r=e[t];n=i[r],n||=i[r]=Object.create(null),i=n}i[q]||(ee.push(i),te.push(T+t+64))}}}if(ie)for(let e=0,t=ie.length;e<t;e+=3)ie[e][q]=ie[e+1],ie[e].__keys__=ie[e+2];m=ee;for(let e=0,t=te.length;e<t;e++)m[e][q]||(m[e][q]=te[e]);r.nextId=C>=e+64?C:e+64,r.nextOwnId=w,ae!==void 0&&(h+=ae)}}else n=g}},resetStructures=()=>{g<10&&g++;let e=r.sharedLength||0;if(r.length>e&&!s&&(r.length=e),h>1e4&&!v)r.transitions=null,g=0,h=0,m.length>0&&(m=[]);else if(m.length>0&&!s){for(let e=0,t=m.length;e<t;e++)m[e][q]=0;m=[]}},packArray=e=>{var t=e.length;t<16?H[W++]=144|t:t<65536?(H[W++]=220,H[W++]=t>>8,H[W++]=t&255):(H[W++]=221,U.setUint32(W,t),W+=4);for(let n=0;n<t;n++)pack(e[n])},pack=e=>{W>G&&(H=makeRoom(W));var n=typeof e,r;if(n===`string`){let n=e.length;if(K&&n>=4&&n<4096){if((K.size+=n)>21760){let e,n=(K[0]?K[0].length*3+K[1].length:0)+10;W+n>G&&(H=makeRoom(W+n));let r;K.position?(r=K,H[W]=200,W+=3,H[W++]=98,e=W-t,W+=4,writeBundles(t,pack,0),U.setUint16(e+t-3,W-t-e)):(H[W++]=214,H[W++]=98,e=W-t,W+=4),K=[``,``],K.previous=r,K.size=0,K.position=e}let r=vn.test(e);K[+!r]+=e,H[W++]=193,pack(r?-n:n);return}let i;i=n<32?1:n<256?2:n<65536?3:5;let o=n*3;if(W+o>G&&(H=makeRoom(W+o)),n<64||!a){let t,a,o,s=W+i;for(t=0;t<n;t++)a=e.charCodeAt(t),a<128?H[s++]=a:a<2048?(H[s++]=a>>6|192,H[s++]=a&63|128):(a&64512)==55296&&((o=e.charCodeAt(t+1))&64512)==56320?(a=65536+((a&1023)<<10)+(o&1023),t++,H[s++]=a>>18|240,H[s++]=a>>12&63|128,H[s++]=a>>6&63|128,H[s++]=a&63|128):(a&63488)==55296?(H[s++]=239,H[s++]=191,H[s++]=189):(H[s++]=a>>12|224,H[s++]=a>>6&63|128,H[s++]=a&63|128);r=s-W-i}else r=a(e,W+i);r<32?H[W++]=160|r:r<256?(i<2&&H.copyWithin(W+2,W+1,W+1+r),H[W++]=217,H[W++]=r):r<65536?(i<3&&H.copyWithin(W+3,W+2,W+2+r),H[W++]=218,H[W++]=r>>8,H[W++]=r&255):(i<5&&H.copyWithin(W+5,W+3,W+3+r),H[W++]=219,U.setUint32(W,r),W+=4),W+=r}else if(n===`number`){if(e>>>0===e)e<32||e<128&&this.useRecords===!1||e<64&&!this._writeStruct?H[W++]=e:e<256?(H[W++]=204,H[W++]=e):e<65536?(H[W++]=205,H[W++]=e>>8,H[W++]=e&255):(H[W++]=206,U.setUint32(W,e),W+=4);else if((e|0)===e)e>=-32?H[W++]=256+e:e>=-128?(H[W++]=208,H[W++]=e+256):e>=-32768?(H[W++]=209,U.setInt16(W,e),W+=2):(H[W++]=210,U.setInt32(W,e),W+=4);else{let t;if((t=this.useFloat32)>0&&e<4294967296&&e>=-2147483648){H[W++]=202,U.setFloat32(W,e);let n;if(t<4||((n=e*on[(H[W]&127)<<1|H[W+1]>>7])|0)===n){W+=4;return}W--}H[W++]=203,U.setFloat64(W,e),W+=8}}else if(n===`object`||n===`function`){if(!e)H[W++]=192;else{if(i){let n=i.get(e);if(n){n.id||=(i.idsToInsert||(i.idsToInsert=[])).push(n),H[W++]=214,H[W++]=112,U.setUint32(W,n.id),W+=4;return}i.set(e,{offset:W-t})}let a=e.constructor;if(a===Object)C(e);else if(a===Array)packArray(e);else if(a===Map){if(this.mapAsEmptyObject)H[W++]=128;else{r=e.size,r<16?H[W++]=128|r:r<65536?(H[W++]=222,H[W++]=r>>8,H[W++]=r&255):(H[W++]=223,U.setUint32(W,r),W+=4);for(let[t,n]of e)pack(t),pack(n)}}else{for(let t=0,n=un.length;t<n;t++){let r=dn[t];if(e instanceof r){if(e.constructor!==r&&t>=n-bn&&o.useToJSON!==!1&&e.toJSON!==void 0&&e.toJSON!==yn&&!ArrayBuffer.isView(e))break;let i=un[t];if(i.write){i.type&&(H[W++]=212,H[W++]=i.type,H[W++]=0);let t=i.write.call(this,e);t===e?Array.isArray(e)?packArray(e):C(e):pack(t);return}let a=H,s=U,c=W,l=K;H=null;let u;try{u=i.pack.call(this,e,e=>(H=a,a=null,W+=e,W>G&&makeRoom(W),{target:H,targetView:U,position:W-e}),pack)}finally{a&&(H=a,U=s,W=c,K=l,G=H.length-10)}u&&(u.length+W>G&&makeRoom(u.length+W),W=writeExtensionData(u,H,W,i.type));return}}if(Array.isArray(e))packArray(e);else{if(o.useToJSON!==!1&&e.toJSON){let t=e.toJSON();if(t!==e)return pack(t)}if(n===`function`)return pack(this.writeFunction&&this.writeFunction(e));C(e)}}}}else if(n===`boolean`)H[W++]=e?195:194;else if(n===`bigint`){if(e<0x8000000000000000&&e>=-0x8000000000000000)H[W++]=211,U.setBigInt64(W,e);else if(e<0x10000000000000000&&e>0)H[W++]=207,U.setBigUint64(W,e);else if(this.largeBigIntToFloat)H[W++]=203,U.setFloat64(W,Number(e));else if(this.largeBigIntToString)return pack(e.toString());else if(this.useBigIntExtension||this.moreTypes){let t=BigInt(e<0?-1:0),n;if(e>>BigInt(65536)===t){let r=BigInt(0x10000000000000000)-BigInt(1),i=[];for(;i.push(e&r),e>>BigInt(63)!==t;)e>>=BigInt(64);n=new Uint8Array(new BigUint64Array(i).buffer),n.reverse()}else{let t=e<0,r=(t?~e:e).toString(16);if(r.length%2?r=`0`+r:parseInt(r.charAt(0),16)>=8&&(r=`00`+r),fn)n=Buffer.from(r,`hex`);else{n=new Uint8Array(r.length/2);for(let e=0;e<n.length;e++)n[e]=parseInt(r.slice(e*2,e*2+2),16)}if(t)for(let e=0;e<n.length;e++)n[e]=~n[e]}n.length+W>G&&makeRoom(n.length+W),W=writeExtensionData(n,H,W,66);return}else throw RangeError(e+` was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string`);W+=8}else if(n===`undefined`)this.encodeUndefinedAsNil?H[W++]=192:(H[W++]=212,H[W++]=0,H[W++]=0);else throw Error(`Unknown type: `+n)},b=this.variableMapSize||this.coercibleKeyAsNumber||this.skipValues?e=>{let t;if(this.skipValues){t=[];for(let n in e)(typeof e.hasOwnProperty!=`function`||e.hasOwnProperty(n))&&!this.skipValues.includes(e[n])&&t.push(n)}else t=Object.keys(e);let n=t.length;n<16?H[W++]=128|n:n<65536?(H[W++]=222,H[W++]=n>>8,H[W++]=n&255):(H[W++]=223,U.setUint32(W,n),W+=4);let r;if(this.coercibleKeyAsNumber)for(let i=0;i<n;i++){r=t[i];let n=Number(r);pack(isNaN(n)?r:n),pack(e[r])}else for(let i=0;i<n;i++)pack(r=t[i]),pack(e[r])}:e=>{H[W++]=222;let n=W-t;W+=2;let r=0;for(let t in e)(typeof e.hasOwnProperty!=`function`||e.hasOwnProperty(t))&&(pack(t),pack(e[t]),r++);if(r>65535)throw Error(`Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object`);H[n+++t]=r>>8,H[n+t]=r&255},x=this.useRecords===!1?b:e.progressiveRecords&&!d&&u>0?e=>{let n,i=r.transitions||(r.transitions=Object.create(null)),a=W++-t,o;for(let s in e)if(typeof e.hasOwnProperty!=`function`||e.hasOwnProperty(s)){if(n=i[s],n)i=n;else{let c=Object.keys(e),l=i;i=r.transitions;let u=0;for(let e=0,t=c.length;e<t;e++){let t=c[e];n=i[t],n||(n=i[t]=Object.create(null),u++),i=n}a+t+1==W?(W--,newRecord(i,c,u)):insertNewRecord(i,c,a,u),o=!0,i=l[s]}pack(e[s])}if(!o){let n=i[q];n?H[a+t]=n:insertNewRecord(i,Object.keys(e),a,0)}}:e=>{let t,n=r.transitions||(r.transitions=Object.create(null)),i=0;for(let r in e)(typeof e.hasOwnProperty!=`function`||e.hasOwnProperty(r))&&(t=n[r],t||(t=n[r]=Object.create(null),i++),n=t);let a=n[q];if(a)a>=96&&d?(H[W++]=((a-=96)&31)+96,H[W++]=a>>5):H[W++]=a;else if(newRecord(n,n.__keys__||Object.keys(e),i)===!1)return b(e);for(let t in e)(typeof e.hasOwnProperty!=`function`||e.hasOwnProperty(t))&&pack(e[t])},S=typeof this.useRecords==`function`&&this.useRecords,C=S?e=>{S(e)?x(e):b(e)}:x,writeStruct=e=>{let i=o._writeStruct(e,H,t,W,r,makeRoom,(e,t,r)=>{if(r)return n=!0;W=t;let i=H;return pack(e),resetStructures(),i===H?W:{position:W,targetView:U,target:H}});if(i===0)return C(e);W=i},makeRoom=e=>{let n;if(e>16777216){if(e-t>hn)throw Error(`Packed buffer would be larger than maximum buffer size`);n=Math.min(hn,Math.round(Math.max((e-t)*(e>67108864?1.25:2),4194304)/4096)*4096)}else n=(Math.max(e-t<<2,H.length-1)>>12)+1<<12;let r=new pn(n);return U=r.dataView||=new DataView(r.buffer,0,n),e=Math.min(e,H.length),H.copy?H.copy(r,0,t,e):r.set(H.slice(t,e)),W-=t,t=0,G=r.length-10,H=r},newRecord=(e,t,i)=>{let a=r.nextId;if(a||=64,a<f&&(v&&this.saveStructures||this.shouldShareStructure&&!this.shouldShareStructure(t))){if(v&&this.saveStructures&&(!this.shouldShareStructure||this.shouldShareStructure(t))&&(y||=[]).push(t),!u)return!1;a=r.nextOwnId,a<p||(a=f),r.nextOwnId=a+1}else{if(a>=p){if(!u)return!1;a=f}r.nextId=a+1}let o=t.highByte=a>=96&&d?a-96>>5:-1;e[q]=a,e.__keys__=t,r[a-64]=t,a<f?(t.isShared=!0,r.sharedLength=a-63,n=!0,o>=0?(H[W++]=(a&31)+96,H[W++]=o):H[W++]=a):(o>=0?(H[W++]=213,H[W++]=114,H[W++]=(a&31)+96,H[W++]=o):(H[W++]=212,H[W++]=114,H[W++]=a),i&&(h+=g*i),m.length>=u&&(m.shift()[q]=0),m.push(e),pack(t))},insertNewRecord=(e,n,r,i)=>{let a=H,o=W,s=G,c=t;H=gn,W=0,t=0,H||(gn=H=new pn(8192)),G=H.length-10,newRecord(e,n,i),gn=H;let l=W;if(H=a,W=o,G=s,t=c,l>1){let e=W+l-1;e>G&&makeRoom(e);let n=r+t;H.copyWithin(n+l,n+1,W),H.set(gn.slice(0,l),n),W=e}else H[r+t]=gn[0]}}useBuffer(e){H=e,H.dataView||(H.dataView=new DataView(H.buffer,H.byteOffset,H.byteLength)),U=H.dataView,W=0}set position(e){W=e}get position(){return W}clearSharedData(){this.structures&&(this.structures=[],this.lastNamedStructuresLength=0),this.typedStructs&&=[]}};const yn=Date.prototype.toJSON;dn=[Date,Set,Error,RegExp,ArrayBuffer,Object.getPrototypeOf(Uint8Array.prototype).constructor,DataView,C1Type],un=[{pack(e,t,n){let r=e.getTime()/1e3;if((this.useTimestamp32||e.getMilliseconds()===0)&&r>=0&&r<4294967296){let{target:e,targetView:n,position:i}=t(6);e[i++]=214,e[i++]=255,n.setUint32(i,r)}else if(r>0&&r<17179869184){let{target:n,targetView:i,position:a}=t(10);n[a++]=215,n[a++]=255,i.setUint32(a,e.getMilliseconds()*4e6+(r/4294967296|0)),i.setUint32(a+4,r)}else if(isNaN(r)){if(this.onInvalidDate)return t(0),n(this.onInvalidDate());let{target:e,targetView:r,position:i}=t(3);e[i++]=212,e[i++]=255,e[i++]=255}else{let{target:n,targetView:i,position:a}=t(15);n[a++]=199,n[a++]=12,n[a++]=255,i.setUint32(a,e.getMilliseconds()*1e6),i.setBigInt64(a+4,BigInt(Math.floor(r)))}}},{pack(e,t,n){if(this.setAsEmptyObject)return t(0),n({});let r=Array.from(e),{target:i,position:a}=t(this.moreTypes?3:0);this.moreTypes&&(i[a++]=212,i[a++]=115,i[a++]=0),n(r)}},{pack(e,t,n){let{target:r,position:i}=t(this.moreTypes?3:0);this.moreTypes&&(r[i++]=212,r[i++]=101,r[i++]=0);let a=[e.name,e.message,e.cause];typeof AggregateError==`function`&&e instanceof AggregateError&&a.push(e.errors),n(a)}},{pack(e,t,n){let{target:r,position:i}=t(this.moreTypes?3:0);this.moreTypes&&(r[i++]=212,r[i++]=120,r[i++]=0),n([e.source,e.flags])}},{pack(e,t){this.moreTypes?writeExtBuffer(e,16,t):writeBuffer(e,t)}},{pack(e,t){let n=e.constructor;n!==mn&&this.moreTypes?writeExtBuffer(e,nn.indexOf(n.name),t):writeBuffer(e,t)}},{pack(e,t){this.moreTypes?writeExtBuffer(e,17,t):writeBuffer(e,t)}},{pack(e,t){let{target:n,position:r}=t(1);n[r]=193}}];const bn=un.length;function writeExtBuffer(e,t,n,r){let i=e.byteLength;if(i+1<256){var{target:a,position:o}=n(4+i);a[o++]=199,a[o++]=i+1}else if(i+1<65536){var{target:a,position:o}=n(5+i);a[o++]=200,a[o++]=i+1>>8,a[o++]=i+1&255}else{var{target:a,position:o,targetView:s}=n(7+i);a[o++]=201,s.setUint32(o,i+1),o+=4}a[o++]=116,a[o++]=t,e.buffer||(e=new Uint8Array(e)),a.set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o)}function writeBuffer(e,t){e.BYTES_PER_ELEMENT!==1&&(e=e.buffer?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e));let n=e.byteLength;var r,i;if(n<256){var{target:r,position:i}=t(n+2);r[i++]=196,r[i++]=n}else if(n<65536){var{target:r,position:i}=t(n+3);r[i++]=197,r[i++]=n>>8,r[i++]=n&255}else{var{target:r,position:i,targetView:a}=t(n+5);r[i++]=198,a.setUint32(i,n),i+=4}r.set(e,i)}function writeExtensionData(e,t,n,r){let i=e.length;switch(i){case 1:t[n++]=212;break;case 2:t[n++]=213;break;case 4:t[n++]=214;break;case 8:t[n++]=215;break;case 16:t[n++]=216;break;default:i<256?(t[n++]=199,t[n++]=i):i<65536?(t[n++]=200,t[n++]=i>>8,t[n++]=i&255):(t[n++]=201,t[n++]=i>>24,t[n++]=i>>16&255,t[n++]=i>>8&255,t[n++]=i&255)}return t[n++]=r,t.set(e,n),n+=i,n}function insertIds(e,t){let n,r=t.length*6,i=e.length-r;for(;n=t.pop();){let t=n.offset,a=n.id;e.copyWithin(t+r,t,i),r-=6;let o=t+r;e[o++]=214,e[o++]=105,e[o++]=a>>24,e[o++]=a>>16&255,e[o++]=a>>8&255,e[o++]=a&255,i=t}return e}function writeBundles(e,t,n){if(K.length>0){U.setUint32(K.position+e,W+n-K.position-e),K.stringsPosition=W-e;let r=K;K=null,t(r[0]),t(r[1])}}function prepareStructures(e,t){return e.isCompatible=e=>{let n=!e||(t.lastNamedStructuresLength||0)===e.length;return n||t._mergeStructures(e),n},e}Packr.SUPPORTS_STRUCT_HOOKS=!0;let xn=new Packr({useRecords:!1});xn.pack,xn.pack;const{NEVER:Sn,ALWAYS:Cn,DECIMAL_ROUND:wn,DECIMAL_FIT:Tn}=cn;var En=/* @__PURE__ */ i(((e,t)=>{let isLinux=()=>process.platform===`linux`,n=null,getReport=()=>{if(!n){
/* istanbul ignore next */
if(isLinux()&&process.report){let e=process.report.excludeNetwork;process.report.excludeNetwork=!0,n=process.report.getReport(),process.report.excludeNetwork=e}else n={}}return n};t.exports={isLinux,getReport}})),Dn=/* @__PURE__ */ i(((t,n)=>{let r=e(`fs`),i=2048,readFileSync=e=>{let t=r.openSync(e,`r`),n=Buffer.alloc(i),a=r.readSync(t,n,0,i,0);return r.close(t,()=>{}),n.subarray(0,a)},readFile=e=>new Promise((t,n)=>{r.open(e,`r`,(e,a)=>{if(e)n(e);else{let e=Buffer.alloc(i);r.read(a,e,0,i,0,(n,i)=>{t(e.subarray(0,i)),r.close(a,()=>{})})}})});n.exports={LDD_PATH:`/usr/bin/ldd`,SELF_PATH:`/proc/self/exe`,readFileSync,readFile}})),On=/* @__PURE__ */ i(((e,t)=>{let interpreterPath=e=>{if(e.length<64||e.readUInt32BE(0)!==2135247942||e.readUInt8(4)!==2||e.readUInt8(5)!==1)return null;let t=e.readUInt32LE(32),n=e.readUInt16LE(54),r=e.readUInt16LE(56);for(let i=0;i<r;i++){let r=t+i*n;if(e.readUInt32LE(r)===3){let t=e.readUInt32LE(r+8),n=e.readUInt32LE(r+32);return e.subarray(t,t+n).toString().replace(/\0.*$/g,``)}}return null};t.exports={interpreterPath}})),kn=/* @__PURE__ */ i(((t,n)=>{let r=e(`child_process`),{isLinux:i,getReport:a}=En(),{LDD_PATH:o,SELF_PATH:s,readFile:c,readFileSync:l}=Dn(),{interpreterPath:u}=On(),d,f,p,m=`getconf GNU_LIBC_VERSION 2>&1 || true; ldd --version 2>&1 || true`,h=``,safeCommand=()=>h||new Promise(e=>{r.exec(m,(t,n)=>{h=t?` `:n,e(h)})}),safeCommandSync=()=>{if(!h)try{h=r.execSync(m,{encoding:`utf8`})}catch{h=` `}return h},g=`glibc`,_=/LIBC[a-z0-9 \-).]*?(\d+\.\d+)/i,v=`musl`,isFileMusl=e=>e.includes(`libc.musl-`)||e.includes(`ld-musl-`),familyFromReport=()=>{let e=a();return e.header&&e.header.glibcVersionRuntime?g:Array.isArray(e.sharedObjects)&&e.sharedObjects.some(isFileMusl)?v:null},familyFromCommand=e=>{let[t,n]=e.split(/[\r\n]+/);return t&&t.includes(g)?g:n&&n.includes(v)?v:null},familyFromInterpreterPath=e=>{if(e){if(e.includes(`/ld-musl-`))return v;if(e.includes(`/ld-linux-`))return g}return null},getFamilyFromLddContent=e=>(e=e.toString(),e.includes(`musl`)?v:e.includes(`GNU C Library`)?g:null),familyFromFilesystem=async()=>{if(f!==void 0)return f;f=null;try{let e=await c(o);f=getFamilyFromLddContent(e)}catch{}return f},familyFromFilesystemSync=()=>{if(f!==void 0)return f;f=null;try{let e=l(o);f=getFamilyFromLddContent(e)}catch{}return f},familyFromInterpreter=async()=>{if(d!==void 0)return d;d=null;try{let e=await c(s),t=u(e);d=familyFromInterpreterPath(t)}catch{}return d},familyFromInterpreterSync=()=>{if(d!==void 0)return d;d=null;try{let e=l(s),t=u(e);d=familyFromInterpreterPath(t)}catch{}return d},family=async()=>{let e=null;if(i()&&(e=await familyFromInterpreter(),!e&&(e=await familyFromFilesystem(),e||=familyFromReport(),!e))){let t=await safeCommand();e=familyFromCommand(t)}return e},familySync=()=>{let e=null;if(i()&&(e=familyFromInterpreterSync(),!e&&(e=familyFromFilesystemSync(),e||=familyFromReport(),!e))){let t=safeCommandSync();e=familyFromCommand(t)}return e},isNonGlibcLinux=async()=>i()&&await family()!==g,isNonGlibcLinuxSync=()=>i()&&familySync()!==g,versionFromFilesystem=async()=>{if(p!==void 0)return p;p=null;try{let e=(await c(o)).match(_);e&&(p=e[1])}catch{}return p},versionFromFilesystemSync=()=>{if(p!==void 0)return p;p=null;try{let e=l(o).match(_);e&&(p=e[1])}catch{}return p},versionFromReport=()=>{let e=a();return e.header&&e.header.glibcVersionRuntime?e.header.glibcVersionRuntime:null},versionSuffix=e=>e.trim().split(/\s+/)[1],versionFromCommand=e=>{let[t,n,r]=e.split(/[\r\n]+/);return t&&t.includes(g)?versionSuffix(t):n&&r&&n.includes(v)?versionSuffix(r):null},version=async()=>{let e=null;if(i()&&(e=await versionFromFilesystem(),e||=versionFromReport(),!e)){let t=await safeCommand();e=versionFromCommand(t)}return e},versionSync=()=>{let e=null;if(i()&&(e=versionFromFilesystemSync(),e||=versionFromReport(),!e)){let t=safeCommandSync();e=versionFromCommand(t)}return e};n.exports={GLIBC:g,MUSL:v,family,familySync,isNonGlibcLinux,isNonGlibcLinuxSync,version,versionSync}})),An=/* @__PURE__ */ i(((t,n)=>{var r=e(`fs`),i=e(`path`),a=e(`url`),o=e(`os`),s=typeof __webpack_require__==`function`?__non_webpack_require__:e,c=process.config&&process.config.variables||{},l=!!process.env.PREBUILDS_ONLY,u=process.versions,d=u.modules;(u.deno||process.isBun)&&(d=`unsupported`);var f=isElectron()?`electron`:isNwjs()?`node-webkit`:`node`,p=process.env.npm_config_arch||o.arch(),m=process.env.npm_config_platform||o.platform(),h=process.env.LIBC||(isMusl(m)?`musl`:`glibc`),g=process.env.ARM_VERSION||(p===`arm64`?`8`:c.arm_version)||``,_=(u.uv||``).split(`.`)[0];n.exports=load;function load(e){return s(load.resolve(e))}load.resolve=load.path=function(t){t=i.resolve(t||`.`);var n=``,r;try{n=s(i.join(t,`package.json`)).name;var o=n.toUpperCase().replace(/-/g,`_`);process.env[o+`_PREBUILD`]&&(t=process.env[o+`_PREBUILD`])}catch(e){r=e}if(!l){var c=getFirst(i.join(t,`build/Release`),matchBuild);if(c)return c;var u=getFirst(i.join(t,`build/Debug`),matchBuild);if(u)return u}var v=resolve(t);if(v)return v;var y=resolve(i.dirname(process.execPath));if(y)return y;var b=(n[0]==`@`?``:`@`+n+`/`)+n+`-`+m+`-`+p,x;try{return resolveFile(i.dirname(e(`module`).createRequire(a.pathToFileURL(i.join(t,`package.json`))).resolve(b)))}catch(e){x=e}let S=`No native build was found for `+[`platform=`+m,`arch=`+p,`runtime=`+f,`abi=`+d,`uv=`+_,g?`armv=`+g:``,`libc=`+h,`node=`+process.versions.node,process.versions.electron?`electron=`+process.versions.electron:``,typeof __webpack_require__==`function`?`webpack=true`:``].filter(Boolean).join(` `)+`
    attempted loading from: `+t+` and package: `+b+`
`;throw r&&(S+=`Error finding package.json: `+r.message+`
`),x&&(S+=`Error resolving package: `+x.message+`
`),Error(S);function resolve(e){var t=readdirSync(i.join(e,`prebuilds`)).map(parseTuple).filter(matchTuple(m,p)).sort(compareTuples)[0];if(t)return resolveFile(i.join(e,`prebuilds`,t.name))}function resolveFile(e){var t=readdirSync(e).map(parseTags).filter(matchTags(f,d)).sort(compareTags(f))[0];if(t)return i.join(e,t.file)}};function readdirSync(e){try{return r.readdirSync(e)}catch{return[]}}function getFirst(e,t){var n=readdirSync(e).filter(t);return n[0]&&i.join(e,n[0])}function matchBuild(e){return/\.node$/.test(e)}function parseTuple(e){var t=e.split(`-`);if(t.length===2){var n=t[0],r=t[1].split(`+`);if(n&&r.length&&r.every(Boolean))return{name:e,platform:n,architectures:r}}}function matchTuple(e,t){return function(n){return n==null||n.platform!==e?!1:n.architectures.includes(t)}}function compareTuples(e,t){return e.architectures.length-t.architectures.length}function parseTags(e){var t=e.split(`.`),n=t.pop(),r={file:e,specificity:0};if(n===`node`){for(var i=0;i<t.length;i++){var a=t[i];if(a===`node`||a===`electron`||a===`node-webkit`)r.runtime=a;else if(a===`napi`)r.napi=!0;else if(a.slice(0,3)===`abi`)r.abi=a.slice(3);else if(a.slice(0,2)===`uv`)r.uv=a.slice(2);else if(a.slice(0,4)===`armv`)r.armv=a.slice(4);else if(a===`glibc`||a===`musl`)r.libc=a;else continue;r.specificity++}return r}}function matchTags(e,t){return function(n){return!(n==null||n.runtime!==e&&!runtimeAgnostic(n)||n.abi!==t&&!n.napi||n.uv&&n.uv!==_||n.armv&&n.armv!==g||n.libc&&n.libc!==h)}}function runtimeAgnostic(e){return e.runtime===`node`&&e.napi}function compareTags(e){return function(t,n){return t.runtime===n.runtime?t.abi===n.abi?t.specificity===n.specificity?0:t.specificity>n.specificity?-1:1:t.abi?-1:1:t.runtime===e?-1:1}}function isNwjs(){return!!(process.versions&&process.versions.nw)}function isElectron(){return process.versions&&process.versions.electron||process.env.ELECTRON_RUN_AS_NODE?!0:typeof window<`u`&&window.process&&window.process.type===`renderer`}function isMusl(e){if(e!==`linux`)return!1;let{familySync:t,MUSL:n}=kn();return t()===n}load.parseTags=parseTags,load.matchTags=matchTags,load.compareTags=compareTags,load.parseTuple=parseTuple,load.matchTuple=matchTuple,load.compareTuples=compareTuples})),jn=/* @__PURE__ */ i(((t,n)=>{let r=typeof __webpack_require__==`function`?__non_webpack_require__:e;n.exports=typeof r.addon==`function`?r.addon.bind(r):An()})),Mn=/* @__PURE__ */ i(((e,t)=>{var n=import.meta.dirname;t.exports=jn()(n)}));if(process.env.MSGPACKR_NATIVE_ACCELERATION_DISABLED===void 0||process.env.MSGPACKR_NATIVE_ACCELERATION_DISABLED.toLowerCase()!==`true`){let t;try{t=typeof e==`function`?Mn():ne(import.meta.url)(`msgpackr-extract`),t&&setExtractor(t.extractStrings)}catch{}}const Nn=`6.7.6`;function finishedErrors({code:e,jobId:t,parentKey:n,command:r,state:i}){let a;switch(e){case mt.JobNotExist:a=/* @__PURE__ */ Error(`Missing key for job ${t}. ${r}`);break;case mt.JobLockNotExist:a=/* @__PURE__ */ Error(`Missing lock for job ${t}. ${r}`);break;case mt.JobNotInState:a=/* @__PURE__ */ Error(`Job ${t} is not in the ${i} state. ${r}`);break;case mt.JobPendingChildren:a=/* @__PURE__ */ Error(`Job ${t} has pending dependencies. ${r}`);break;case mt.ParentJobNotExist:a=/* @__PURE__ */ Error(`Missing key for parent job ${n}. ${r}`);break;case mt.JobLockMismatch:a=/* @__PURE__ */ Error(`Lock mismatch for job ${t}. Cmd ${r} from ${i}`);break;case mt.ParentJobCannotBeReplaced:a=/* @__PURE__ */ Error(`The parent job ${n} cannot be replaced. ${r}`);break;case mt.JobBelongsToJobScheduler:a=/* @__PURE__ */ Error(`Job ${t} belongs to a job scheduler and cannot be removed directly. ${r}`);break;case mt.JobHasFailedChildren:a=new UnrecoverableError(`Cannot complete job ${t} because it has at least one failed child. ${r}`);break;case mt.SchedulerJobIdCollision:a=/* @__PURE__ */ Error(`Cannot create job scheduler iteration - job ID already exists. ${r}`);break;case mt.SchedulerJobSlotsBusy:a=/* @__PURE__ */ Error(`Cannot create job scheduler iteration - current and next time slots already have jobs. ${r}`);break;default:a=/* @__PURE__ */ Error(`Unknown code ${e} error for ${t}. ${r}`)}return a.code=e,a}var QueueKeys=class{constructor(e=`bull`){this.prefix=e}getKeys(e){let t={};return[``,`active`,`wait`,`waiting-children`,`paused`,`id`,`delayed`,`prioritized`,`stalled-check`,`completed`,`failed`,`stalled`,`repeat`,`limiter`,`meta`,`events`,`pc`,`marker`,`de`].forEach(n=>{t[n]=this.toKey(e,n)}),t}toKey(e,t){return`${this.getQueueQualifiedName(e)}:${t}`}getQueueQualifiedName(e){return`${this.prefix}:${e}`}};const Pn=new Packr({useRecords:!1,encodeUndefinedAsNil:!0}).pack;function isClientLive(e){return e.status===`ready`||e.status===`connect`&&isRedisCluster(e)}async function resetBlockedConnection(e,t,n){isClientLive(t)||await n(),isClientLive(t)&&(await e.disconnect(!0),await n())}var Fn=class RedisQueueBackend extends C{constructor(e,t,n,r,i,a,o=!0){super(),this.connection=e,this.name=t,this.blockingConnection=a,this.ownsConnection=o,this.version=Nn,this.redisPrefix=i.prefix??`bull`;let s=this;this.queue={keys:n,toKey:r,opts:i,get closing(){return s.closing},get client(){return s.connection.client},get blockingClient(){return s.blockingConnection?.client},get redisVersion(){return s.connection.redisVersion},get databaseType(){return s.connection.databaseType}},this.moveToFinishedKeys=[n.wait,n.active,n.prioritized,n.events,n.stalled,n.limiter,n.delayed,n.paused,n.meta,n.pc,void 0,void 0,void 0,void 0],this.ownsConnection&&this.forwardConnectionEvents()}forQueue(e,t){let n=t??this.redisPrefix,r=new QueueKeys(n);return new RedisQueueBackend(this.connection,e,r.getKeys(e),t=>r.toKey(e,t),Object.assign(Object.assign({},this.queue.opts),{prefix:n}),this.blockingConnection,!1)}get qualifiedName(){return`${this.redisPrefix}:${this.name}`}get keys(){return this.queue.keys}toKey(e){return this.queue.toKey(e)}parseNodeKey(e){let t=e.lastIndexOf(`:`),n=e.lastIndexOf(`:`,t-1);if(t===-1||n===-1){let[t=``,n=``,r=``]=e.split(`:`);return{prefix:t,queueName:n,id:r}}return{prefix:e.slice(0,n),queueName:e.slice(n+1,t),id:e.slice(t+1)}}clientName(e=``){let t=Buffer.from(this.name).toString(`base64`);return`${this.redisPrefix}:${t}${e}`}forwardConnectionEvents(){this.connection.on(`error`,e=>this.emit(`error`,e)),this.connection.on(`ready`,()=>this.emit(`ready`)),this.connection.on(`close`,()=>this.emit(`close`)),this.blockingConnection&&(this.blockingConnection.on(`error`,e=>this.emit(`error`,e)),this.blockingConnection.on(`ready`,()=>this.emit(`ready`)))}async waitUntilReady(){await this.connection.client,this.blockingConnection&&await this.blockingConnection.client}async close(e=!1){if(this.ownsConnection)return this.closing||=(async()=>{this.blockingConnection&&await this.blockingConnection.close(e),await this.connection.close(e)})(),this.closing}async disconnect(){this.ownsConnection&&(await this.connection.disconnect(),this.blockingConnection&&await this.blockingConnection.disconnect())}async setName(e){let t=await this.connection.client;try{await t.clientSetName(e)}catch(e){if(!Ct.test(e.message)&&!this.closing)throw e}}get client(){return this.connection.client}get blockingClient(){return this.blockingConnection?.client}get redisVersion(){return this.connection.redisVersion}get databaseType(){return this.connection.databaseType}get minimumBlockTimeout(){return(this.blockingConnection??this.connection).capabilities.canBlockFor1Ms?.001:.002}get maximumBlockTimeout(){return 10}async disconnectBlocking(e=!0){this.blockingConnection&&await this.blockingConnection.disconnect(e)}async reconnectBlocking(){this.blockingConnection&&await this.blockingConnection.reconnect()}execCommand(e,t,n){let r=`${t}:${this.version}`;return e.runCommand(r,n)}async isJobInState(e,t){let n=await this.queue.client;if(e===`waiting`)return await this.isJobInState(`wait`,t)||await this.isJobInState(`paused`,t);if(e===`wait`||e===`active`||e===`paused`){let r=this.queue.toKey(e),i;return i=isRedisVersionLowerThan(this.queue.redisVersion,`6.0.6`,this.queue.databaseType)?await this.execCommand(n,`isJobInList`,[r,t]):await n.lpos(r,t),Number.isInteger(i)}if(e===`prioritized`||e===`completed`||e===`failed`||e===`delayed`||e===`waiting-children`)return await n.zscore(this.queue.toKey(e),t)!==null;throw Error(`Unknown job state: ${e}`)}addDelayedJobArgs(e,t,n,r=this.queue.keys){let i=r,a=[i.marker,i.meta,i.id,i.delayed,i.completed,i.events];return a.push(Pn(n),e.data,t),a}addDelayedJob(e,t,n,r,i=this.queue.keys){let a=this.addDelayedJobArgs(t,n,r,i);return this.execCommand(e,`addDelayedJob`,a)}addPrioritizedJobArgs(e,t,n,r=this.queue.keys){let i=r,a=[i.marker,i.meta,i.id,i.prioritized,i.delayed,i.completed,i.active,i.events,i.pc];return a.push(Pn(n),e.data,t),a}addPrioritizedJob(e,t,n,r,i=this.queue.keys){let a=this.addPrioritizedJobArgs(t,n,r,i);return this.execCommand(e,`addPrioritizedJob`,a)}addParentJobArgs(e,t,n,r=this.queue.keys){let i=r,a=[i.meta,i.id,i.delayed,i[`waiting-children`],i.completed,i.events];return a.push(Pn(n),e.data,t),a}addParentJob(e,t,n,r,i=this.queue.keys){let a=this.addParentJobArgs(t,n,r,i);return this.execCommand(e,`addParentJob`,a)}addStandardJobArgs(e,t,n,r=this.queue.keys){let i=r,a=[i.wait,i.paused,i.meta,i.id,i.completed,i.delayed,i.active,i.events,i.marker];return a.push(Pn(n),e.data,t),a}addStandardJob(e,t,n,r,i=this.queue.keys){let a=this.addStandardJobArgs(t,n,r,i);return this.execCommand(e,`addStandardJob`,a)}async addJobToTransaction(e,t,n,r={},i=this.queue.keys){let a=t.opts,o=i,s=t.parent,c=[o[``],n===void 0?``:n,t.name,t.timestamp,t.parentKey||null,r.parentDependenciesKey||null,s,t.repeatJobKey,t.deduplicationId?`${o.de}:${t.deduplicationId}`:null,r.deferParentRelease?1:null],l=Pn(optsAsJSON(a)),u;if(u=r.addToWaitingChildren?await this.addParentJob(e,t,l,c,i):typeof a.delay==`number`&&a.delay>0?await this.addDelayedJob(e,t,l,c,i):a.priority?await this.addPrioritizedJob(e,t,l,c,i):await this.addStandardJob(e,t,l,c,i),u<0)throw this.finishedErrors({code:u,parentKey:r.parentKey,command:`addJob`});return u}async addJob(e,t,n={}){let r=await this.queue.client;return this.addJobToTransaction(r,e,t,n)}async addJobs(e){let t=(await this.queue.client).pipeline();for(let n of e)this.addJobToTransaction(t,n.job,n.jobId,n.parentKeyOpts);let n=await t.exec(),r=[];for(let[e,t]of n){if(e)throw e;r.push(t)}return r}async addFlow(e){let t=(await this.queue.client).multi(),n=/* @__PURE__ */ new Map;for(let r of e){let e=new QueueKeys(r.prefix).getKeys(r.queueName);await this.addJobToTransaction(t,r.jobData,r.jobId,Object.assign(Object.assign({},r.parentKeyOpts),{deferParentRelease:!0}),e);let i=r.jobData.parent,a=r.parentKeyOpts?.parentKey;i&&a&&n.set(a,{parentId:i.id,parentKey:a,parentQueueKey:i.queueKey})}for(let{parentId:e,parentKey:r,parentQueueKey:i}of n.values())this.execCommand(t,`releaseParentIfNoPendingDependencies`,[r,`${r}:dependencies`,i,e,Date.now()]);let r=await t.exec();for(let[t]of r.slice(e.length))if(t)throw t;return r.slice(0,e.length)}pauseArgs(e,t=!0){let n=`wait`,r=`paused`;e||(n=`paused`,r=`wait`);let i=[n,r,`meta`,`prioritized`].map(e=>this.queue.toKey(e));i.push(this.queue.keys.events,this.queue.keys.delayed,this.queue.keys.marker);let a=[e?`paused`:`resumed`,t?`1`:`0`];return i.concat(a)}async pause(e){let t=await this.queue.client;if(e){let e=this.pauseArgs(!0);await this.execCommand(t,`pause`,e);return}let n=0,r=!0;do{let e=this.pauseArgs(!1,r);n=Number(await this.execCommand(t,`pause`,e)),r=!1}while(n>0)}async removeDeduplicationKey(e,t){let n=await this.queue.client,r=[`${this.queue.keys.de}:${e}`],i=[t];return this.execCommand(n,`removeDeduplicationKey`,r.concat(i))}async addJobScheduler(e,t,n,r,i,a,o){let s=await this.queue.client,c=this.queue.keys,l=[c.repeat,c.delayed,c.wait,c.paused,c.meta,c.prioritized,c.marker,c.id,c.events,c.pc,c.active],u=[t,Pn(i),e,n,Pn(optsAsJSON(r)),Pn(optsAsJSON(a)),Date.now(),c[``],o?this.queue.toKey(o):``],d=await this.execCommand(s,`addJobScheduler`,l.concat(u));if(typeof d==`number`&&d<0)throw this.finishedErrors({code:d,command:`addJobScheduler`});return d}async updateJobSchedulerNextMillis(e,t,n,r,i){let a=await this.queue.client,o=this.queue.keys,s=[o.repeat,o.delayed,o.wait,o.paused,o.meta,o.prioritized,o.marker,o.id,o.events,o.pc,i?this.queue.toKey(i):``,o.active],c=[t,e,n,Pn(optsAsJSON(r)),Date.now(),o[``],i];return this.execCommand(a,`updateJobScheduler`,s.concat(c))}async removeJobScheduler(e){let t=await this.queue.client,n=this.queue.keys,r=[n.repeat,n.delayed,n.events],i=[e,n[``]];return this.execCommand(t,`removeJobScheduler`,r.concat(i))}removeArgs(e,t){let n=[e,`repeat`].map(e=>this.queue.toKey(e)),r=[e,+!!t,this.queue.toKey(``)];return n.concat(r)}async remove(e,t){let n=await this.queue.client,r=this.removeArgs(e,t),i=await this.execCommand(n,`removeJob`,r);if(i<0)throw this.finishedErrors({code:i,jobId:e,command:`removeJob`});return i}async removeUnprocessedChildren(e){let t=await this.queue.client,n=[this.queue.toKey(e),this.queue.keys.meta,this.queue.toKey(``),e];await this.execCommand(t,`removeUnprocessedChildren`,n)}async extendLock(e,t,n,r){r||=await this.queue.client;let i=[this.queue.toKey(e)+`:lock`,this.queue.keys.stalled,t,n,e];return this.execCommand(r,`extendLock`,i)}async extendLocks(e,t,n){let r=await this.queue.client,i=[this.queue.keys.stalled,this.queue.toKey(``),Pn(t),Pn(e),n];return this.execCommand(r,`extendLocks`,i)}async updateData(e,t){let n=await this.queue.client,r=[this.queue.toKey(e.id)],i=JSON.stringify(t),a=await this.execCommand(n,`updateData`,r.concat([i]));if(a<0)throw this.finishedErrors({code:a,jobId:e.id,command:`updateData`})}async updateProgress(e,t){let n=await this.queue.client,r=[this.queue.toKey(e),this.queue.keys.events,this.queue.keys.meta],i=JSON.stringify(t),a=await this.execCommand(n,`updateProgress`,r.concat([e,i]));if(a<0)throw this.finishedErrors({code:a,jobId:e,command:`updateProgress`})}async addLog(e,t,n){let r=await this.queue.client,i=[this.queue.toKey(e),this.queue.toKey(e)+`:logs`],a=await this.execCommand(r,`addLog`,i.concat([e,t,n||``]));if(a<0)throw this.finishedErrors({code:a,jobId:e,command:`addLog`});return a}moveToFinishedArgs(e,t,n,r,i,a,o,s=!0,c){let l=this.queue.keys,u=this.queue.opts,d=i===`completed`?u.removeOnComplete:u.removeOnFail,f=this.queue.toKey(`metrics:${i}`),p=this.moveToFinishedKeys;p[10]=l[i],p[11]=this.queue.toKey(e.id??``),p[12]=f,p[13]=this.queue.keys.marker;let m=this.getKeepJobs(r,d),h=[e.id,o,n,t===void 0?`null`:t,i,!s||this.queue.closing?0:1,l[``],Pn({token:a,name:u.name,keepJobs:m,limiter:u.limiter,lockDuration:u.lockDuration,attempts:e.opts.attempts,maxMetricsSize:u.metrics?.maxDataPoints?u.metrics?.maxDataPoints:``,fpof:!!e.opts?.failParentOnFailure,cpof:!!e.opts?.continueParentOnFailure,idof:!!e.opts?.ignoreDependencyOnFailure,rdof:!!e.opts?.removeDependencyOnFailure}),c?Pn(objectToFlatArray(c)):void 0];return p.concat(h)}getKeepJobs(e,t){return e===void 0?t||{count:e?0:-1}:typeof e==`object`?e:typeof e==`number`?{count:e}:{count:e?0:-1}}async moveToFinished(e,t){let n=await this.queue.client,r=await this.execCommand(n,`moveToFinished`,t);if(r<0)throw this.finishedErrors({code:r,jobId:e,command:`moveToFinished`,state:`active`});if(r!==void 0)return raw2NextJobData(r)}drainArgs(e){let t=this.queue.keys,n=[t.wait,t.paused,t.delayed,t.prioritized,t.repeat],r=[t[``],e?`1`:`0`];return n.concat(r)}async drain(e){let t=await this.queue.client,n=this.drainArgs(e);return this.execCommand(t,`drain`,n)}removeChildDependencyArgs(e,t){let n=[this.queue.keys[``]],r=[this.queue.toKey(e),t];return n.concat(r)}async removeChildDependency(e,t){let n=await this.queue.client,r=this.removeChildDependencyArgs(e,t),i=await this.execCommand(n,`removeChildDependency`,r);switch(i){case 0:return!0;case 1:return!1;default:throw this.finishedErrors({code:i,jobId:e,parentKey:t,command:`removeChildDependency`})}}getRangesArgs(e,t,n,r){let i=this.queue.keys,a=e.map(e=>e===`waiting`?`wait`:e),o=[i[``]],s=[t,n,r?`1`:`0`,...a];return o.concat(s)}async getRanges(e,t=0,n=1,r=!1){let i=await this.queue.client,a=this.getRangesArgs(e,t,n,r);return await this.execCommand(i,`getRanges`,a)}getJobsArgs(e,t,n,r){let i=this.queue.keys,a=[...new Set(e.map(e=>e===`waiting`?`wait`:e))],o=[i[``]],s=[t,n,r?`1`:`0`,5,...a];return o.concat(s)}async getJobs(e,t=0,n=-1,r=!1){let i=await this.queue.client,a=this.getJobsArgs(e,t,n,r);return await this.execCommand(i,`getJobs`,a)}getCountsArgs(e,t){let n=this.queue.keys,r=e.map(e=>e===`waiting`?`wait`:e),i=[n[``]],a=t===void 0?r:[t,...r];return i.concat(a)}async getCounts(e,t){let n=await this.queue.client,r=this.getCountsArgs(e,t);return await this.execCommand(n,`getCounts`,r)}getCountsPerPriorityArgs(e){let t=[this.queue.keys.wait,this.queue.keys.prioritized],n=e;return t.concat(n)}async getCountsPerPriority(e){let t=await this.queue.client,n=this.getCountsPerPriorityArgs(e);return await this.execCommand(t,`getCountsPerPriority`,n)}getDependencyCountsArgs(e,t){let n=[`${e}:processed`,`${e}:dependencies`,`${e}:failed`,`${e}:unsuccessful`].map(e=>this.queue.toKey(e)),r=t;return n.concat(r)}async getDependencyCounts(e,t){let n=await this.queue.client,r=this.getDependencyCountsArgs(e,t);return await this.execCommand(n,`getDependencyCounts`,r)}moveToCompletedArgs(e,t,n,r,i=!1){let a=Date.now();return this.moveToFinishedArgs(e,t,`returnvalue`,n,`completed`,r,a,i)}moveToFailedArgs(e,t,n,r,i=!1,a){let o=Date.now();return this.moveToFinishedArgs(e,t,`failedReason`,n,`failed`,r,o,i,a)}async isFinished(e,t=!1){let n=await this.queue.client,r=[`completed`,`failed`,e].map(e=>this.queue.toKey(e));return this.execCommand(n,`isFinished`,r.concat([e,t?`1`:``]))}async getState(e){let t=await this.queue.client,n=[`completed`,`failed`,`delayed`,`active`,`wait`,`paused`,`waiting-children`,`prioritized`].map(e=>this.queue.toKey(e));return isRedisVersionLowerThan(this.queue.redisVersion,`6.0.6`,this.queue.databaseType)?this.execCommand(t,`getState`,n.concat([e])):this.execCommand(t,`getStateV2`,n.concat([e]))}async changeDelay(e,t){let n=await this.queue.client,r=this.changeDelayArgs(e,t),i=await this.execCommand(n,`changeDelay`,r);if(i<0)throw this.finishedErrors({code:i,jobId:e,command:`changeDelay`,state:`delayed`})}changeDelayArgs(e,t){let n=Date.now();return[this.queue.keys.delayed,this.queue.keys.meta,this.queue.keys.marker,this.queue.keys.events,t,JSON.stringify(n),e,this.queue.toKey(e)]}async changePriority(e,t=0,n=!1){let r=await this.queue.client,i=this.changePriorityArgs(e,t,n),a=await this.execCommand(r,`changePriority`,i);if(a<0)throw this.finishedErrors({code:a,jobId:e,command:`changePriority`})}changePriorityArgs(e,t=0,n=!1){return[this.queue.keys.wait,this.queue.keys.paused,this.queue.keys.meta,this.queue.keys.prioritized,this.queue.keys.active,this.queue.keys.pc,this.queue.keys.marker,t,this.queue.toKey(``),e,+!!n]}moveToDelayedArgs(e,t,n,r,i={}){let a=this.queue.keys,o=this.queue.opts,s=[a.marker,a.active,a.prioritized,a.delayed,this.queue.toKey(e),a.events,a.meta,a.stalled,a.wait,a.limiter,a.pc],c=i.fetchNext&&!this.queue.closing?1:0;return s.concat([this.queue.keys[``],t,e,n,r,i.skipAttempt?`1`:`0`,i.fieldsToUpdate?Pn(objectToFlatArray(i.fieldsToUpdate)):void 0,c,c?Pn({token:n,lockDuration:o.lockDuration,limiter:o.limiter,name:o.name}):void 0])}moveToWaitingChildrenArgs(e,t,n){let r=Date.now(),i=getParentKey(n.child);return[`active`,`waiting-children`,e,`${e}:dependencies`,`${e}:unsuccessful`,`stalled`,`events`].map(e=>this.queue.toKey(e)).concat([t,i??``,JSON.stringify(r),e,this.queue.toKey(``)])}isMaxedArgs(){let e=this.queue.keys;return[e.meta,e.active]}async isMaxed(){let e=await this.queue.client,t=this.isMaxedArgs();return!!await this.execCommand(e,`isMaxed`,t)}async moveToDelayed(e,t,n,r=`0`,i={}){let a=await this.queue.client,o=this.moveToDelayedArgs(e,t,r,n,i),s=await this.execCommand(a,`moveToDelayed`,o);if(s<0)throw this.finishedErrors({code:s,jobId:e,command:`moveToDelayed`,state:`active`});if(s!==void 0)return raw2NextJobData(s)}async moveToWaitingChildren(e,t,n={}){let r=await this.queue.client,i=this.moveToWaitingChildrenArgs(e,t,n),a=await this.execCommand(r,`moveToWaitingChildren`,i);switch(a){case 0:return!0;case 1:return!1;default:throw this.finishedErrors({code:a,jobId:e,command:`moveToWaitingChildren`,state:`active`})}}getRateLimitTtlArgs(e){return[this.queue.keys.limiter,this.queue.keys.meta,e??`0`]}async getRateLimitTtl(e){let t=await this.queue.client,n=this.getRateLimitTtlArgs(e);return this.execCommand(t,`getRateLimitTtl`,n)}async cleanJobsByState(e,t,n=0){let r=await this.queue.client;return this.execCommand(r,`cleanJobsInSet`,[this.queue.toKey(e),this.queue.toKey(`events`),this.queue.toKey(`repeat`),this.queue.toKey(``),t,n,e])}getJobSchedulerArgs(e){return[this.queue.keys.repeat,e]}async getJobScheduler(e){let t=await this.queue.client,n=this.getJobSchedulerArgs(e);return this.execCommand(t,`getJobScheduler`,n)}async isJobScheduler(e){return await(await this.queue.client).hexists(`${this.queue.keys.repeat}:${e}`,`ic`)===1}async getJobSchedulerData(e){return(await this.queue.client).hgetall(this.queue.toKey(`repeat:`+e))}async getJobSchedulersRange(e,t,n){let r=await this.queue.client,i=this.queue.keys.repeat;return n?r.zrange(i,e,t,{WITHSCORES:!0}):r.zrevrange(i,e,t,{WITHSCORES:!0})}async getJobSchedulersCount(){return(await this.queue.client).zcard(this.queue.keys.repeat)}retryJobArgs(e,t,n,r={}){let i=[this.queue.keys.active,this.queue.keys.wait,this.queue.keys.paused,this.queue.toKey(e),this.queue.keys.meta,this.queue.keys.events,this.queue.keys.delayed,this.queue.keys.prioritized,this.queue.keys.pc,this.queue.keys.marker,this.queue.keys.stalled],a=(t?`R`:`L`)+`PUSH`;return i.concat([this.queue.toKey(``),Date.now(),a,e,n,r.fieldsToUpdate?Pn(objectToFlatArray(r.fieldsToUpdate)):void 0])}async retryJob(e,t,n=`0`,r={}){let i=await this.queue.client,a=this.retryJobArgs(e,t,n,r),o=await this.execCommand(i,`retryJob`,a);if(o<0)throw this.finishedErrors({code:o,jobId:e,command:`retryJob`,state:`active`})}moveJobsToWaitArgs(e,t,n){let r=[this.queue.toKey(``),this.queue.keys.events,this.queue.toKey(e),this.queue.toKey(`wait`),this.queue.toKey(`paused`),this.queue.keys.meta,this.queue.keys.active,this.queue.keys.marker],i=[t,n,e];return r.concat(i)}async retryFinishedJobs(e=`failed`,t=1e3,n=(/* @__PURE__ */ new Date()).getTime()){let r=await this.queue.client,i=this.moveJobsToWaitArgs(e,t,n);return this.execCommand(r,`moveJobsToWait`,i)}async promoteJobs(e=1e3){let t=await this.queue.client,n=this.moveJobsToWaitArgs(`delayed`,e,Number.MAX_VALUE);return this.execCommand(t,`moveJobsToWait`,n)}async retryFinishedJob(e,t,n={}){let r=await this.queue.client,i=[this.queue.toKey(e.id),this.queue.keys.events,this.queue.toKey(t),this.queue.keys.wait,this.queue.keys.meta,this.queue.keys.active,this.queue.keys.marker,this.queue.keys.prioritized,this.queue.keys.pc],a=[e.id,(e.opts.lifo?`R`:`L`)+`PUSH`,t===`failed`?`failedReason`:`returnvalue`,t,n.resetAttemptsMade?`1`:`0`,n.resetAttemptsStarted?`1`:`0`],o=await this.execCommand(r,`reprocessJob`,i.concat(a));switch(o){case 1:return;default:throw this.finishedErrors({code:o,jobId:e.id,command:`reprocessJob`,state:t})}}async getMetrics(e,t=0,n=-1){let r=await this.queue.client,i=[this.queue.toKey(`metrics:${e}`),this.queue.toKey(`metrics:${e}:data`)],a=[t,n];return await this.execCommand(r,`getMetrics`,i.concat(a))}async getClientList(){let e=await this.queue.client;if(e.isCluster&&typeof e.nodes==`function`){let t=e.nodes()||[];return Promise.all(t.map(e=>typeof e.clientList==`function`?e.clientList():e.client(`LIST`)))}return[await e.clientList()]}async moveToActive(e,t){let n=await this.queue.client,r=this.queue.opts,i=this.queue.keys,a=[i.wait,i.active,i.prioritized,i.events,i.stalled,i.limiter,i.delayed,i.paused,i.meta,i.pc,i.marker],o=[i[``],Date.now(),Pn({token:e,lockDuration:r.lockDuration,limiter:r.limiter,name:t})];return raw2NextJobData(await this.execCommand(n,`moveToActive`,a.concat(o)))}async promote(e){let t=await this.queue.client,n=[this.queue.keys.delayed,this.queue.keys.wait,this.queue.keys.paused,this.queue.keys.meta,this.queue.keys.prioritized,this.queue.keys.active,this.queue.keys.pc,this.queue.keys.events,this.queue.keys.marker],r=[this.queue.toKey(``),e],i=await this.execCommand(t,`promote`,n.concat(r));if(i<0)throw this.finishedErrors({code:i,jobId:e,command:`promote`,state:`delayed`})}moveStalledJobsToWaitArgs(){let e=this.queue.opts,t=[this.queue.keys.stalled,this.queue.keys.wait,this.queue.keys.active,this.queue.keys[`stalled-check`],this.queue.keys.meta,this.queue.keys.paused,this.queue.keys.marker,this.queue.keys.events,this.queue.keys.repeat],n=[e.maxStalledCount,this.queue.toKey(``),Date.now(),e.stalledInterval];return t.concat(n)}async moveStalledJobsToWait(){let e=await this.queue.client,t=this.moveStalledJobsToWaitArgs();return this.execCommand(e,`moveStalledJobsToWait`,t)}async moveJobFromActiveToWait(e,t=`0`){let n=await this.queue.client,r=[this.queue.keys.active,this.queue.keys.wait,this.queue.keys.stalled,this.queue.keys.paused,this.queue.keys.meta,this.queue.keys.limiter,this.queue.keys.prioritized,this.queue.keys.marker,this.queue.keys.events],i=[e,t,this.queue.toKey(e)],a=await this.execCommand(n,`moveJobFromActiveToWait`,r.concat(i));if(a<0)throw this.finishedErrors({code:a,jobId:e,command:`moveJobFromActiveToWait`,state:`active`});return a}async obliterate(e){let t=await this.queue.client,n=[this.queue.keys.meta,this.queue.toKey(``)],r=[e.count,e.force?`force`:null],i=await this.execCommand(t,`obliterate`,n.concat(r));if(i<0)switch(i){case-1:throw Error(`Cannot obliterate non-paused queue`);case-2:throw Error(`Cannot obliterate queue with active jobs`)}return i}async paginate(e,t){let n=await this.queue.client,r=[e],i=t.end>=0?t.end-t.start+1:1/0,a=`0`,o=0,s,c,l,u=[],d=[];do{let e=[t.start+u.length,t.end,a,o,5];t.fetchJobs&&e.push(1),[a,o,s,c,l]=await this.execCommand(n,`paginate`,r.concat(e)),u=u.concat(s),l&&l.length&&(d=d.concat(l.map(e=>rawToJobJson(array2obj(e)))))}while(a!=`0`&&u.length<i);if(u.length&&Array.isArray(u[0])){let e=[];for(let t=0;t<u.length;t++){let[n,r]=u[t];try{e.push({id:n,v:JSON.parse(r)})}catch(t){e.push({id:n,err:t.message})}}return{cursor:a,items:e,total:c,jobs:d}}return{cursor:a,items:u.map(e=>({id:e})),total:c,jobs:d}}finishedErrors({code:e,jobId:t,parentKey:n,command:r,state:i}){return finishedErrors({code:e,jobId:t,parentKey:n,command:r,state:i})}async removeOrphanedJobsBatch(e,t,n){let r=await this.queue.client,i=[this.queue.toKey(``),t.length,...t,n.length,...n,...e];return this.execCommand(r,`removeOrphanedJobs`,i)}async removeOrphanedJobs(e=1e3,t=0){let n=await this.queue.client,r=this.queue.keys,i=new Set(Object.keys(r)),a=Object.keys(r).filter(e=>e!==``),o=[`logs`,`dependencies`,`processed`,`failed`,`unsuccessful`,`lock`],s=r[``],c=s+`*`,l=0,u=`0`;do{let[r,d]=await n.scan(u,{MATCH:c,COUNT:e});u=r;let f=/* @__PURE__ */ new Set;for(let e of d){let t=e.slice(s.length);if(i.has(t))continue;let n=t.indexOf(`:`);if(n!==-1){let e=t.slice(0,n);if(i.has(e))continue}let r=n===-1?t:t.slice(0,n);if(n!==-1){let e=t.slice(n+1);if(!o.includes(e))continue}f.add(r)}if(f.size===0)continue;let p=await this.removeOrphanedJobsBatch([...f],a,o);if(l+=p||0,t>0&&l>=t)break}while(u!==`0`);return l}async moveToCompleted(e,t,n,r,i){let a=tryCatch(JSON.stringify,JSON,[t]);if(a===xt)throw xt.value;let o=this.moveToCompletedArgs(e,a,n,r,i);return{result:await this.moveToFinished(e.id,o),finishedOn:o[this.moveToFinishedKeys.length+1]}}async moveToFailed(e,t,n,r,i,a){let o=this.moveToFailedArgs(e,t,n,r,i,a);return{result:await this.moveToFinished(e.id,o),finishedOn:o[this.moveToFinishedKeys.length+1]}}async getJobData(e){let t=await(await this.queue.client).hgetall(this.queue.toKey(e));return isEmpty(t)?void 0:rawToJobJson(t)}async getDeduplicationJobId(e){return(await this.queue.client).get(`${this.queue.keys.de}:${e}`)}async getJobLogs(e,t,n,r){let i=(await this.queue.client).multi(),a=this.queue.toKey(e+`:logs`);r?i.lrange(a,t,n):i.lrange(a,-(n+1),-(t+1)),i.llen(a);let o=await i.exec();return r||o[0][1].reverse(),{logs:o[0][1],count:o[1][1]}}async clearLogs(e,t){let n=await this.queue.client,r=this.queue.toKey(e)+`:logs`;t?await n.ltrim(r,-t,-1):await n.del(r)}async getProcessedChildrenValues(e){return await(await this.queue.client).hgetall(this.queue.toKey(`${e}:processed`))}async getIgnoredChildrenFailures(e){return(await this.queue.client).hgetall(this.queue.toKey(`${e}:failed`))}async getDependencies(e,t={}){let n=(await this.queue.client).pipeline();if(!t.processed&&!t.unprocessed&&!t.ignored&&!t.failed){n.hgetall(this.queue.toKey(`${e}:processed`)),n.smembers(this.queue.toKey(`${e}:dependencies`)),n.hgetall(this.queue.toKey(`${e}:failed`)),n.zrange(this.queue.toKey(`${e}:unsuccessful`),0,-1);let[[t,r],[i,a],[o,s],[c,l]]=await n.exec();return{processed:parseObjectValues(r),unprocessed:a,failed:l,ignored:s}}{let r={cursor:0,count:20},i=[];if(t.processed){i.push(`processed`);let a=Object.assign(Object.assign({},r),t.processed);n.hscan(this.queue.toKey(`${e}:processed`),a.cursor,{COUNT:a.count})}if(t.unprocessed){i.push(`unprocessed`);let a=Object.assign(Object.assign({},r),t.unprocessed);n.sscan(this.queue.toKey(`${e}:dependencies`),a.cursor,{COUNT:a.count})}if(t.ignored){i.push(`ignored`);let a=Object.assign(Object.assign({},r),t.ignored);n.hscan(this.queue.toKey(`${e}:failed`),a.cursor,{COUNT:a.count})}let a;if(t.failed){i.push(`failed`);let o=Object.assign(Object.assign({},r),t.failed);a=o.cursor+o.count,n.zrange(this.queue.toKey(`${e}:unsuccessful`),o.cursor,o.count-1)}let o=await n.exec(),s,c,l,u,d,f,p;return i.forEach((e,t)=>{switch(e){case`processed`:{s=o[t][1][0];let e=o[t][1][1],n={};for(let t=0;t<e.length;++t)t%2&&(n[e[t-1]]=JSON.parse(e[t]));c=n;break}case`failed`:d=o[t][1];break;case`ignored`:{f=o[t][1][0];let e=o[t][1][1],n={};for(let t=0;t<e.length;++t)t%2&&(n[e[t-1]]=e[t]);p=n;break}case`unprocessed`:l=o[t][1][0],u=o[t][1][1]}}),Object.assign(Object.assign(Object.assign(Object.assign({},s?{processed:c,nextProcessedCursor:Number(s)}:{}),f?{ignored:p,nextIgnoredCursor:Number(f)}:{}),a?{failed:d,nextFailedCursor:a}:{}),l?{unprocessed:u,nextUnprocessedCursor:Number(l)}:{})}}async setQueueMeta(e){return(await this.queue.client).hset(this.queue.keys.meta,e)}async getQueueMetaField(e){return(await this.queue.client).hget(this.queue.keys.meta,e)}async getQueueMetaFields(e){return(await this.queue.client).hmget(this.queue.keys.meta,...e)}async getQueueMeta(){return(await this.queue.client).hgetall(this.queue.keys.meta)}async removeQueueMetaFields(e){return(await this.queue.client).hdel(this.queue.keys.meta,...e)}async hasQueueMetaField(e){return await(await this.queue.client).hexists(this.queue.keys.meta,e)===1}async setRateLimit(e){await(await this.queue.client).set(this.queue.keys.limiter,2**53-1,{PX:e})}async removeRateLimitKey(){return(await this.queue.client).del(this.queue.keys.limiter)}async removeDeprecatedPriorityKey(){return(await this.queue.client).del(this.queue.toKey(`priority`))}async deleteDeduplicationKey(e){return(await this.queue.client).del(`${this.queue.keys.de}:${e}`)}async trimEvents(e){return(await this.queue.client).xtrim(this.queue.keys.events,`MAXLEN`,e,{approximate:!0})}async waitForJob(e){let t=this.blockingConnection??this.connection,n=await this.queue.blockingClient,r=t.capabilities.canDoubleTimeout?e:Math.ceil(e),i=n.bzpopmin(this.queue.keys.marker,r);i.catch(()=>null);let a=!1,o,s=new Promise(e=>{o=setTimeout(()=>{a=!0,e(null)},r*1e3+1e3)});try{let e=await Promise.race([i,s]);if(e){let[,t,n]=e;if(t)return{member:t,score:parseInt(n)}}return null}finally{if(clearTimeout(o),a&&!this.closing)try{await resetBlockedConnection(this.blockingConnection??this.connection,n,()=>this.reconnectBlocking())}catch{}}}async publishEvent(e,t){return(await this.queue.client).xadd(this.queue.keys.events,`*`,e,{MAXLEN:t,approximate:!0})}async readEvents(e,t){let n=await this.queue.client,r=n.xread([{key:this.queue.keys.events,id:e}],{BLOCK:t});if(t<=0)return r;r.catch(()=>null);let i=!1,a,o=new Promise(e=>{a=setTimeout(()=>{i=!0,e(null)},t+1e3)});try{return await Promise.race([r,o])}finally{if(clearTimeout(a),i&&!this.closing)try{await resetBlockedConnection(this.connection,n,()=>this.connection.reconnect())}catch{}}}};function raw2NextJobData(e){if(e){let t=[null,e[1],e[2],e[3]];return e[0]&&(t[0]=rawToJobJson(array2obj(e[0]))),t}return[]}function optsFromJSON(e,t=St){let n=JSON.parse(e||`{}`),r=Object.entries(n),i={};for(let e of r){let[n,r]=e;t[n]?i[t[n]]=r:n===`tm`?i.telemetry=Object.assign(Object.assign({},i.telemetry),{metadata:r}):n===`omc`?i.telemetry=Object.assign(Object.assign({},i.telemetry),{omitContext:r}):i[n]=r}return i}function rawToJobJson(e){return{id:e.id,name:e.name,data:e.data||`{}`,opts:optsFromJSON(e.opts),progress:JSON.parse(e.progress||`0`),delay:parseInt(e.delay),priority:parseInt(e.priority),timestamp:parseInt(e.timestamp),attemptsStarted:parseInt(e.ats||`0`),attemptsMade:parseInt(e.attemptsMade||e.atm||`0`),stalledCounter:parseInt(e.stc||`0`),finishedOn:e.finishedOn?parseInt(e.finishedOn):void 0,processedOn:e.processedOn?parseInt(e.processedOn):void 0,repeatJobKey:e.rjk,debounceId:e.deid,deduplicationId:e.deid,failedReason:e.failedReason,deferredFailure:e.defa,stacktrace:e.stacktrace,returnvalue:e.returnvalue,parentKey:e.parentKey,parent:e.parent?JSON.parse(e.parent):void 0,processedBy:e.pb}}function optsAsJSON(e={},t=M){let n=Object.entries(e),r={};for(let[e,i]of n)if(i!==void 0){if(e in t){let n=t[e];r[n]=i}else e===`telemetry`?(i.metadata!==void 0&&(r.tm=i.metadata),i.omitContext!==void 0&&(r.omc=i.omitContext)):r[e]=i}return r}const In={name:`addDelayedJob`,content:`--[[
  Adds a delayed job to the queue by doing the following:
    - Increases the job counter if needed.
    - Creates a new job key with the job data.
    - computes timestamp.
    - adds to delayed zset.
    - Emits a global event 'delayed' if the job is delayed.
    Input:
      KEYS[1] 'marker',
      KEYS[2] 'meta'
      KEYS[3] 'id'
      KEYS[4] 'delayed'
      KEYS[5] 'completed'
      KEYS[6] events stream key
      ARGV[1] msgpacked arguments array
            [1]  key prefix,
            [2]  custom id (use custom instead of one generated automatically)
            [3]  name
            [4]  timestamp
            [5]  parentKey?
            [6]  parent dependencies key.
            [7]  parent? {id, queueKey}
            [8]  repeat job key
            [9] deduplication key
            [10] defer parent release (flow inserts)
      ARGV[2] Json stringified job data
      ARGV[3] msgpacked options
      Output:
        jobId  - OK
        -5     - Missing parent key
]]
local metaKey = KEYS[2]
local idKey = KEYS[3]
local delayedKey = KEYS[4]
local completedKey = KEYS[5]
local eventsKey = KEYS[6]
local jobId
local jobIdKey
local rcall = redis.call
local args = cmsgpack.unpack(ARGV[1])
local data = ARGV[2]
local parentKey = args[5]
local parent = args[7]
local repeatJobKey = args[8]
local deduplicationKey = args[9]
local deferParentRelease = args[10]
local parentData
-- Includes
--[[
  Adds a delayed job to the queue by doing the following:
    - Creates a new job key with the job data.
    - adds to delayed zset.
    - Emits a global event 'delayed' if the job is delayed.
]]
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Bake in the job id first 12 bits into the timestamp
  to guarantee correct execution order of delayed jobs
  (up to 4096 jobs per given timestamp or 4096 jobs apart per timestamp)
  WARNING: Jobs that are so far apart that they wrap around will cause FIFO to fail
]]
local function getDelayedScore(delayedKey, timestamp, delay)
  local delayedTimestamp = (delay > 0 and (tonumber(timestamp) + delay)) or tonumber(timestamp)
  local minScore = delayedTimestamp * 0x1000
  local maxScore = (delayedTimestamp + 1 ) * 0x1000 - 1
  local result = rcall("ZREVRANGEBYSCORE", delayedKey, maxScore,
    minScore, "WITHSCORES","LIMIT", 0, 1)
  if #result then
    local currentMaxScore = tonumber(result[2])
    if currentMaxScore ~= nil then
      if currentMaxScore >= maxScore then
        return maxScore, delayedTimestamp
      else
        return currentMaxScore + 1, delayedTimestamp
      end
    end
  end
  return minScore, delayedTimestamp
end
local function addDelayedJob(jobId, delayedKey, eventsKey, timestamp,
  maxEvents, markerKey, delay)
  local score, delayedTimestamp = getDelayedScore(delayedKey, timestamp, tonumber(delay))
  rcall("ZADD", delayedKey, score, jobId)
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "delayed",
    "jobId", jobId, "delay", delayedTimestamp)
  -- mark that a delayed job is available
  addDelayMarkerIfNeeded(markerKey, delayedKey)
end
--[[
  Function to debounce a job.
]]
-- Includes
--[[
  Function to deduplicate a job.
]]
--[[
  Function to recover a stale deduplication key.
  When the existing deduplication key has no expiry (simple mode, or
  keepLastIfActive after the key was persisted), it should disappear
  when the winning job finishes. If that job key no longer exists
  because of an outage, the deduplication key is stale, so we discard it
  and start a new deduplication window with the incoming job.
  Returns true if the stale key was recovered, false otherwise.
]]
--[[
  Function to set the deduplication key for a job.
  Uses TTL from deduplication opts if provided.
]]
local function setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
    local ttl = deduplicationOpts and deduplicationOpts['ttl']
    if ttl and ttl > 0 then
        rcall('SET', deduplicationKey, jobId, 'PX', ttl)
    else
        rcall('SET', deduplicationKey, jobId)
    end
end
local function recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId, jobId,
    deduplicationId, deduplicationOpts)
    if currentDeduplicatedJobId and rcall('PTTL', deduplicationKey) == -1 and
        rcall('EXISTS', prefix .. currentDeduplicatedJobId) == 0 then
        rcall('DEL', deduplicationKey)
        -- Discard any pending next-job payload stored for the stale winner,
        -- otherwise it would be resurrected when this job finalizes.
        rcall('DEL', prefix .. "dn:" .. deduplicationId)
        if deduplicationOpts['keepLastIfActive'] then
            rcall('SET', deduplicationKey, jobId)
        else
            setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
        end
        return true
    end
    return false
end
--[[
  Function to store a deduplicated next job if the existing job is active
  and keepLastIfActive is set. When the active job finishes, the stored
  proto-job is used to create a real job in the queue.
  Returns true if the proto-job was stored, false otherwise.
]]
--[[
  Function to check if an item belongs to a list.
]]
local function checkItemInList(list, item)
  for _, v in pairs(list) do
    if v == item then
      return 1
    end
  end
  return nil
end
local function storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
    deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
    parentKey, parentData, parentDependenciesKey, repeatJobKey)
    if deduplicationOpts['keepLastIfActive'] and currentDeduplicatedJobId then
        local activeKey = prefix .. "active"
        local pos = redis.pcall('LPOS', activeKey, currentDeduplicatedJobId)
        if type(pos) == 'table' and pos.err then
            pos = checkItemInList(rcall('LRANGE', activeKey, 0, -1), currentDeduplicatedJobId)
        end
        if pos then
            local deduplicationNextKey = prefix .. "dn:" .. deduplicationId
            local fields = {'name', jobName, 'data', jobData, 'opts', cjson.encode(fullOpts),
                'jid', jobId}
            if parentKey then
                fields[#fields+1] = 'pk'
                fields[#fields+1] = parentKey
            end
            if parentData then
                fields[#fields+1] = 'pd'
                fields[#fields+1] = parentData
            end
            if parentDependenciesKey then
                fields[#fields+1] = 'pdk'
                fields[#fields+1] = parentDependenciesKey
            end
            if repeatJobKey then
                fields[#fields+1] = 'rjk'
                fields[#fields+1] = repeatJobKey
            end
            rcall('DEL', deduplicationNextKey)
            rcall('HSET', deduplicationNextKey, unpack(fields))
            -- Ensure the dedup key does not expire while the job is active,
            -- so subsequent adds always hit the dedup path and never bypass
            -- the active-check because of a TTL expiry.
            local deduplicationKey = prefix .. "de:" .. deduplicationId
            rcall('PERSIST', deduplicationKey)
            rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
                currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
            return true
        end
    end
    return false
end
local function deduplicateJobWithoutReplace(deduplicationId, deduplicationOpts, jobId, deduplicationKey,
    eventsKey, maxEvents, prefix, jobName, jobData, fullOpts,
    parentKey, parentData, parentDependenciesKey, repeatJobKey)
    local ttl = deduplicationOpts['ttl']
    local deduplicationKeyExists
    if ttl and ttl > 0 then
        if deduplicationOpts['extend'] then
            local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
            if currentDeduplicatedJobId then
                if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
                    jobId, deduplicationId, deduplicationOpts) then
                    return
                end
                if storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
                    deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
                    parentKey, parentData, parentDependenciesKey, repeatJobKey) then
                    return currentDeduplicatedJobId
                end
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, currentDeduplicatedJobId)
                else
                    setDeduplicationKey(deduplicationKey, currentDeduplicatedJobId, deduplicationOpts)
                end
                rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
                    currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
                return currentDeduplicatedJobId
            else
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, jobId)
                else
                    setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                end
                return
            end
        else
            if deduplicationOpts['keepLastIfActive'] then
                deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'NX')
            else
                deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'PX', ttl, 'NX')
            end
        end
    else
        deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'NX')
    end
    if deduplicationKeyExists then
        local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
        if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
            jobId, deduplicationId, deduplicationOpts) then
            return
        end
        if storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
            deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
            parentKey, parentData, parentDependenciesKey, repeatJobKey) then
            return currentDeduplicatedJobId
        end
        rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
            currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
        return currentDeduplicatedJobId
    end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
local function removeDelayedJob(delayedKey, deduplicationKey, eventsKey, maxEvents, currentDeduplicatedJobId,
    jobId, deduplicationId, prefix)
    if rcall("ZREM", delayedKey, currentDeduplicatedJobId) > 0 then
        removeJobKeys(prefix .. currentDeduplicatedJobId)
        rcall("XADD", eventsKey, "*", "event", "removed", "jobId", currentDeduplicatedJobId,
            "prev", "delayed")
        rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
            jobId, "deduplicationId", deduplicationId, "deduplicatedJobId", currentDeduplicatedJobId)
        return true
    end
    return false
end
local function deduplicateJob(deduplicationOpts, jobId, delayedKey, deduplicationKey, eventsKey, maxEvents,
    prefix, jobName, jobData, fullOpts, parentKey, parentData, parentDependenciesKey, repeatJobKey, timestamp)
    local deduplicationId = deduplicationOpts and deduplicationOpts['id']
    if deduplicationId then
        if deduplicationOpts['replace'] then
            local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
            if currentDeduplicatedJobId then
                local isRemoved = removeDelayedJob(delayedKey, deduplicationKey, eventsKey, maxEvents,
                    currentDeduplicatedJobId, jobId, deduplicationId, prefix)
                if isRemoved then
                    -- Discard any pending next-job payload stored while the replaced
                    -- job was active, otherwise it would be resurrected when the
                    -- incoming job finalizes.
                    rcall('DEL', prefix .. "dn:" .. deduplicationId)
                    if deduplicationOpts['keepLastIfActive'] then
                        rcall('SET', deduplicationKey, jobId)
                    else
                        local ttl = deduplicationOpts['ttl']
                        if not deduplicationOpts['extend'] and ttl and ttl > 0 then
                            rcall('SET', deduplicationKey, jobId, 'KEEPTTL')
                        else
                            setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                        end
                    end
                    return
                else
                    if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
                        jobId, deduplicationId, deduplicationOpts) then
                        return
                    end
                    storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
                        deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
                        parentKey, parentData, parentDependenciesKey, repeatJobKey)
                    return currentDeduplicatedJobId
                end
            else
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, jobId)
                else
                    setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                end
                return
            end
        else
            local currentDeduplicatedJobId = deduplicateJobWithoutReplace(deduplicationId, deduplicationOpts,
                jobId, deduplicationKey, eventsKey, maxEvents, prefix, jobName, jobData, fullOpts,
                parentKey, parentData, parentDependenciesKey, repeatJobKey)
            if currentDeduplicatedJobId and deduplicationOpts['reschedule'] and
                rcall('ZSCORE', delayedKey, currentDeduplicatedJobId) then
                local delay = tonumber(fullOpts['delay']) or 0
                rcall('HSET', prefix .. currentDeduplicatedJobId, 'delay', delay)
                addDelayedJob(currentDeduplicatedJobId, delayedKey, eventsKey, timestamp,
                    maxEvents, prefix .. 'marker', delay)
            end
            return currentDeduplicatedJobId
        end
    end
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to handle the case when job is duplicated.
]]
-- Includes
--[[
    This function is used to update the parent's dependencies if the job
    is already completed and about to be ignored. The parent must get its
    dependencies updated to avoid the parent job being stuck forever in 
    the waiting-children state.
    When "deferParentRelease" is true (flow inserts), the parent is *not*
    moved out of waiting-children here: the remaining children of the flow
    have not been inserted yet, so the parent would be released too early.
    Only the processed dependency is recorded; releasing the parent is
    validated by "releaseParentIfNoPendingDependencies" once the whole flow
    has been added.
]]
-- Includes
--[[
  Validate and move or add dependencies to parent.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized)
  if no pending dependencies.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized) if needed.
]]
-- Includes
--[[
  Move parent to a wait status (wait, prioritized or delayed)
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    local parentWaitKey = parentQueueKey .. ":wait"
    local parentActiveKey = parentQueueKey .. ":active"
    local parentMetaKey = parentQueueKey .. ":meta"
    local parentMarkerKey = parentQueueKey .. ":marker"
    local jobAttributes = rcall("HMGET", parentKey, "priority", "delay")
    local priority = tonumber(jobAttributes[1]) or 0
    local delay = tonumber(jobAttributes[2]) or 0
    if delay > 0 then
        local delayedTimestamp = tonumber(timestamp) + delay
        local score = delayedTimestamp * 0x1000
        local parentDelayedKey = parentQueueKey .. ":delayed"
        rcall("ZADD", parentDelayedKey, score, parentId)
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "delayed", "jobId", parentId, "delay",
            delayedTimestamp)
        addDelayMarkerIfNeeded(parentMarkerKey, parentDelayedKey)
    else
        if priority == 0 then
            local isParentPausedOrMaxed =
                isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobInTargetList(parentWaitKey, parentMarkerKey, "RPUSH", isParentPausedOrMaxed, parentId)
        else
            local isPausedOrMaxed = isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobWithPriority(parentMarkerKey, parentQueueKey .. ":prioritized", priority, parentId,
                parentQueueKey .. ":pc", isPausedOrMaxed)
        end
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "waiting", "jobId", parentId, "prev",
            "waiting-children")
    end
end
local function moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  if rcall("EXISTS", parentKey) == 1 then
    local parentWaitingChildrenKey = parentQueueKey .. ":waiting-children"
    if rcall("ZSCORE", parentWaitingChildrenKey, parentId) then    
      rcall("ZREM", parentWaitingChildrenKey, parentId)
      moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    end
  end
end
local function moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey,
  parentId, timestamp)
  local doNotHavePendingDependencies = rcall("SCARD", parentDependenciesKey) == 0
  if doNotHavePendingDependencies then
    moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  end
end
local function updateParentDepsIfNeeded(parentKey, parentQueueKey, parentDependenciesKey,
  parentId, jobIdKey, returnvalue, timestamp )
  local processedSet = parentKey .. ":processed"
  rcall("HSET", processedSet, jobIdKey, returnvalue)
  moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey, parentId, timestamp)
end
local function updateExistingJobsParent(parentKey, parent, parentData,
                                        parentDependenciesKey, completedKey,
                                        jobIdKey, jobId, timestamp,
                                        deferParentRelease)
    if parentKey ~= nil then
        if rcall("ZSCORE", completedKey, jobId) then
            local returnvalue = rcall("HGET", jobIdKey, "returnvalue")
            if deferParentRelease then
                rcall("HSET", parentKey .. ":processed", jobIdKey, returnvalue)
            else
                updateParentDepsIfNeeded(parentKey, parent['queueKey'],
                                         parentDependenciesKey, parent['id'],
                                         jobIdKey, returnvalue, timestamp)
            end
        else
            if parentDependenciesKey ~= nil then
                rcall("SADD", parentDependenciesKey, jobIdKey)
            end
        end
        rcall("HMSET", jobIdKey, "parentKey", parentKey, "parent", parentData)
    end
end
local function handleDuplicatedJob(jobKey, jobId, currentParentKey, currentParent,
  parentData, parentDependenciesKey, completedKey, eventsKey, maxEvents, timestamp,
  deferParentRelease)
  local existedParentKey = rcall("HGET", jobKey, "parentKey")
  if not existedParentKey or existedParentKey == currentParentKey
     or rcall("EXISTS", existedParentKey) == 0 then
    updateExistingJobsParent(currentParentKey, currentParent, parentData,
      parentDependenciesKey, completedKey, jobKey,
      jobId, timestamp, deferParentRelease)
  else
    if currentParentKey ~= nil and currentParentKey ~= existedParentKey
      and (rcall("EXISTS", existedParentKey) == 1) then
      if deferParentRelease then
        rcall("HSET", currentParentKey, "flowAttachmentFailed", "1")
      end
      return -7
    end
  end
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event",
    "duplicated", "jobId", jobId)
  return jobId .. "" -- convert to string
end
--[[
  Function to store a job
]]
local function storeJob(eventsKey, jobIdKey, jobId, name, data, opts, timestamp,
                        parentKey, parentData, repeatJobKey)
    local jsonOpts = cjson.encode(opts)
    local delay = opts['delay'] or 0
    local priority = opts['priority'] or 0
    local debounceId = opts['de'] and opts['de']['id']
    local optionalValues = {}
    if parentKey ~= nil then
        table.insert(optionalValues, "parentKey")
        table.insert(optionalValues, parentKey)
        table.insert(optionalValues, "parent")
        table.insert(optionalValues, parentData)
    end
    if repeatJobKey then
        table.insert(optionalValues, "rjk")
        table.insert(optionalValues, repeatJobKey)
    end
    if debounceId then
        table.insert(optionalValues, "deid")
        table.insert(optionalValues, debounceId)
    end
    rcall("HMSET", jobIdKey, "name", name, "data", data, "opts", jsonOpts,
          "timestamp", timestamp, "delay", delay, "priority", priority,
          unpack(optionalValues))
    rcall("XADD", eventsKey, "*", "event", "added", "jobId", jobId, "name", name)
    return delay, priority
end
if parentKey ~= nil then
    if rcall("EXISTS", parentKey) ~= 1 then return -5 end
    parentData = cjson.encode(parent)
end
local jobCounter = rcall("INCR", idKey)
local maxEvents = getOrSetMaxEvents(metaKey)
local opts = cmsgpack.unpack(ARGV[3])
local parentDependenciesKey = args[6]
local timestamp = args[4]
if args[2] == "" then
    jobId = jobCounter .. "" -- convert to string
    jobIdKey = args[1] .. jobId
else
    jobId = args[2]
    jobIdKey = args[1] .. jobId
    if rcall("EXISTS", jobIdKey) == 1 then
        return handleDuplicatedJob(jobIdKey, jobId, parentKey, parent,
            parentData, parentDependenciesKey, completedKey, eventsKey,
            maxEvents, timestamp, deferParentRelease)
    end
end
local deduplicationJobId = deduplicateJob(opts['de'], jobId, delayedKey, deduplicationKey,
  eventsKey, maxEvents, args[1], args[3], ARGV[2], opts,
  parentKey, parentData, parentDependenciesKey, repeatJobKey, timestamp)
if deduplicationJobId then
  return deduplicationJobId
end
local delay, priority = storeJob(eventsKey, jobIdKey, jobId, args[3], ARGV[2],
    opts, timestamp, parentKey, parentData, repeatJobKey)
addDelayedJob(jobId, delayedKey, eventsKey, timestamp, maxEvents, KEYS[1], delay)
-- Check if this job is a child of another job, if so add it to the parents dependencies
if parentDependenciesKey ~= nil then
    rcall("SADD", parentDependenciesKey, jobIdKey)
end
return jobId
`,keys:6},Ln={name:`addJobScheduler`,content:`--[[
  Adds a job scheduler, i.e. a job factory that creates jobs based on a given schedule (repeat options).
    Input:
      KEYS[1]  'repeat' key
      KEYS[2]  'delayed' key
      KEYS[3]  'wait' key
      KEYS[4]  'paused' key
      KEYS[5]  'meta' key
      KEYS[6]  'prioritized' key
      KEYS[7]  'marker' key
      KEYS[8]  'id' key
      KEYS[9]  'events' key
      KEYS[10] 'pc' priority counter
      KEYS[11] 'active' key
      ARGV[1] next milliseconds
      ARGV[2] msgpacked options
            [1]  name
            [2]  tz?
            [3]  pattern?
            [4]  endDate?
            [5]  every?
      ARGV[3] jobs scheduler id
      ARGV[4] Json stringified template data
      ARGV[5] mspacked template opts
      ARGV[6] msgpacked delayed opts
      ARGV[7] timestamp
      ARGV[8] prefix key
      ARGV[9] producer key
      Output:
        repeatableKey  - OK
]] local rcall = redis.call
local repeatKey = KEYS[1]
local delayedKey = KEYS[2]
local waitKey = KEYS[3]
local pausedKey = KEYS[4]
local metaKey = KEYS[5]
local prioritizedKey = KEYS[6]
local eventsKey = KEYS[9]
local nextMillis = ARGV[1]
local jobSchedulerId = ARGV[3]
local templateOpts = cmsgpack.unpack(ARGV[5])
local now = tonumber(ARGV[7])
local prefixKey = ARGV[8]
local jobOpts = cmsgpack.unpack(ARGV[6])
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Shared helper to store a job and enqueue it into the appropriate list/set.
  Handles delayed, prioritized, and standard (LIFO/FIFO) jobs.
  Emits the appropriate event after enqueuing ("delayed" or "waiting").
  Returns delay, priority from storeJob.
]]
-- Includes
--[[
  Adds a delayed job to the queue by doing the following:
    - Creates a new job key with the job data.
    - adds to delayed zset.
    - Emits a global event 'delayed' if the job is delayed.
]]
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Bake in the job id first 12 bits into the timestamp
  to guarantee correct execution order of delayed jobs
  (up to 4096 jobs per given timestamp or 4096 jobs apart per timestamp)
  WARNING: Jobs that are so far apart that they wrap around will cause FIFO to fail
]]
local function getDelayedScore(delayedKey, timestamp, delay)
  local delayedTimestamp = (delay > 0 and (tonumber(timestamp) + delay)) or tonumber(timestamp)
  local minScore = delayedTimestamp * 0x1000
  local maxScore = (delayedTimestamp + 1 ) * 0x1000 - 1
  local result = rcall("ZREVRANGEBYSCORE", delayedKey, maxScore,
    minScore, "WITHSCORES","LIMIT", 0, 1)
  if #result then
    local currentMaxScore = tonumber(result[2])
    if currentMaxScore ~= nil then
      if currentMaxScore >= maxScore then
        return maxScore, delayedTimestamp
      else
        return currentMaxScore + 1, delayedTimestamp
      end
    end
  end
  return minScore, delayedTimestamp
end
local function addDelayedJob(jobId, delayedKey, eventsKey, timestamp,
  maxEvents, markerKey, delay)
  local score, delayedTimestamp = getDelayedScore(delayedKey, timestamp, tonumber(delay))
  rcall("ZADD", delayedKey, score, jobId)
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "delayed",
    "jobId", jobId, "delay", delayedTimestamp)
  -- mark that a delayed job is available
  addDelayMarkerIfNeeded(markerKey, delayedKey)
end
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
--[[
  Function to store a job
]]
local function storeJob(eventsKey, jobIdKey, jobId, name, data, opts, timestamp,
                        parentKey, parentData, repeatJobKey)
    local jsonOpts = cjson.encode(opts)
    local delay = opts['delay'] or 0
    local priority = opts['priority'] or 0
    local debounceId = opts['de'] and opts['de']['id']
    local optionalValues = {}
    if parentKey ~= nil then
        table.insert(optionalValues, "parentKey")
        table.insert(optionalValues, parentKey)
        table.insert(optionalValues, "parent")
        table.insert(optionalValues, parentData)
    end
    if repeatJobKey then
        table.insert(optionalValues, "rjk")
        table.insert(optionalValues, repeatJobKey)
    end
    if debounceId then
        table.insert(optionalValues, "deid")
        table.insert(optionalValues, debounceId)
    end
    rcall("HMSET", jobIdKey, "name", name, "data", data, "opts", jsonOpts,
          "timestamp", timestamp, "delay", delay, "priority", priority,
          unpack(optionalValues))
    rcall("XADD", eventsKey, "*", "event", "added", "jobId", jobId, "name", name)
    return delay, priority
end
local function storeAndEnqueueJob(eventsKey, jobIdKey, jobId, name, data, opts,
    timestamp, parentKey, parentData, repeatJobKey, maxEvents,
    waitKey, pausedKey, activeKey, metaKey, prioritizedKey,
    priorityCounterKey, delayedKey, markerKey)
  local delay, priority = storeJob(eventsKey, jobIdKey, jobId, name, data,
      opts, timestamp, parentKey, parentData, repeatJobKey)
  if delay ~= 0 and delayedKey then
    addDelayedJob(jobId, delayedKey, eventsKey, timestamp, maxEvents, markerKey, delay)
  else
    local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, activeKey)
    if priority > 0 then
      addJobWithPriority(markerKey, prioritizedKey, priority, jobId,
          priorityCounterKey, isPausedOrMaxed)
    else
      local pushCmd = opts['lifo'] and 'RPUSH' or 'LPUSH'
      addJobInTargetList(waitKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
    end
    rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "waiting",
        "jobId", jobId)
  end
  return delay, priority
end
local function addJobFromScheduler(jobKey, jobId, opts, waitKey, pausedKey, activeKey, metaKey, 
  prioritizedKey, priorityCounter, delayedKey, markerKey, eventsKey, name, maxEvents, timestamp,
  data, jobSchedulerId, repeatDelay)
  opts['delay'] = repeatDelay
  opts['jobId'] = jobId
  storeAndEnqueueJob(eventsKey, jobKey, jobId, name, data, opts,
      timestamp, nil, nil, jobSchedulerId, maxEvents,
      waitKey, pausedKey, activeKey, metaKey, prioritizedKey,
      priorityCounter, delayedKey, markerKey)
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to check for the meta.paused attribute to decide if we are paused or not
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePaused(queueMetaKey)
  return rcall("HEXISTS", queueMetaKey, "paused") == 1
end
--[[
  Function to remove job.
]]
-- Includes
--[[
  Function to remove deduplication key if needed
  when a job is being removed.
]]
local function removeDeduplicationKeyIfNeededOnRemoval(prefixKey,
  jobId, deduplicationId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local currentJobId = rcall('GET', deduplicationKey)
    if currentJobId and currentJobId == jobId then
      rcall("DEL", deduplicationKey)
      -- Also clean up any pending dedup-next data for this dedup ID
      rcall("DEL", prefixKey .. "dn:" .. deduplicationId)
      return 1
    end
  end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
--[[
  Check if this job has a parent. If so we will just remove it from
  the parent child list, but if it is the last child we should move the parent to "wait/paused"
  which requires code from "moveToFinished"
]]
-- Includes
--[[
  Functions to destructure job key.
  Just a bit of warning, these functions may be a bit slow and affect performance significantly.
]]
local getJobIdFromKey = function (jobKey)
  return string.match(jobKey, ".*:(.*)")
end
local getJobKeyPrefix = function (jobKey, jobId)
  return string.sub(jobKey, 0, #jobKey - #jobId)
end
local function _moveParentToWait(parentPrefix, parentId, emitEvent)
  local isPausedOrMaxed =
    isQueuePausedOrMaxed(parentPrefix .. "meta", parentPrefix .. "active")
  addJobInTargetList(parentPrefix .. "wait", parentPrefix .. "marker", "RPUSH", isPausedOrMaxed, parentId)
  if emitEvent then
    local parentEventStream = parentPrefix .. "events"
    rcall("XADD", parentEventStream, "*", "event", "waiting", "jobId", parentId, "prev", "waiting-children")
  end
end
local function removeParentDependencyKey(jobKey, hard, parentKey, baseKey)
  if parentKey then
    local parentDependenciesKey = parentKey .. ":dependencies"
    local result = rcall("SREM", parentDependenciesKey, jobKey)
    if result > 0 then
      local pendingDependencies = rcall("SCARD", parentDependenciesKey)
      if pendingDependencies == 0 then
        local parentId = getJobIdFromKey(parentKey)
        local parentPrefix = getJobKeyPrefix(parentKey, parentId)
        local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
        if numRemovedElements == 1 then
          if hard then -- remove parent in same queue
            if parentPrefix == baseKey then
              local parentDeduplicationId = rcall("HGET", parentKey, "deid")
              removeParentDependencyKey(parentKey, hard, nil, baseKey)
              removeJobKeys(parentKey)
              removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
            else
              _moveParentToWait(parentPrefix, parentId)
            end
          else
            _moveParentToWait(parentPrefix, parentId, true)
          end
        end
      end
      return true
    end
  else
    local missedParentKey = rcall("HGET", jobKey, "parentKey")
    if( (type(missedParentKey) == "string") and missedParentKey ~= ""
      and (rcall("EXISTS", missedParentKey) == 1)) then
      local parentDependenciesKey = missedParentKey .. ":dependencies"
      local result = rcall("SREM", parentDependenciesKey, jobKey)
      if result > 0 then
        local pendingDependencies = rcall("SCARD", parentDependenciesKey)
        if pendingDependencies == 0 then
          local parentId = getJobIdFromKey(missedParentKey)
          local parentPrefix = getJobKeyPrefix(missedParentKey, parentId)
          local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
          if numRemovedElements == 1 then
            if hard then
              if parentPrefix == baseKey then
                local parentDeduplicationId = rcall("HGET", missedParentKey, "deid")
                removeParentDependencyKey(missedParentKey, hard, nil, baseKey)
                removeJobKeys(missedParentKey)
                removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
              else
                _moveParentToWait(parentPrefix, parentId)
              end
            else
              _moveParentToWait(parentPrefix, parentId, true)
            end
          end
        end
        return true
      end
    end
  end
  return false
end
local function removeJob(jobId, hard, baseKey, shouldRemoveDeduplicationKey)
  local jobKey = baseKey .. jobId
  removeParentDependencyKey(jobKey, hard, nil, baseKey)
  if shouldRemoveDeduplicationKey then
    local deduplicationId = rcall("HGET", jobKey, "deid")
    removeDeduplicationKeyIfNeededOnRemoval(baseKey, jobId, deduplicationId)
  end
  removeJobKeys(jobKey)
end
--[[
  Function to store a job scheduler
]]
local function storeJobScheduler(schedulerId, schedulerKey, repeatKey, nextMillis, opts,
  templateData, templateOpts)
  rcall("ZADD", repeatKey, nextMillis, schedulerId)
  local optionalValues = {}
  if opts['tz'] then
    table.insert(optionalValues, "tz")
    table.insert(optionalValues, opts['tz'])
  end
  if opts['limit'] then
    table.insert(optionalValues, "limit")
    table.insert(optionalValues, opts['limit'])
  end
  if opts['pattern'] then
    table.insert(optionalValues, "pattern")
    table.insert(optionalValues, opts['pattern'])
  end
  if opts['startDate'] then
    table.insert(optionalValues, "startDate")
    table.insert(optionalValues, opts['startDate'])
  end
  if opts['endDate'] then
    table.insert(optionalValues, "endDate")
    table.insert(optionalValues, opts['endDate'])
  end
  if opts['every'] then
    table.insert(optionalValues, "every")
    table.insert(optionalValues, opts['every'])
  end
  if opts['offset'] then
    table.insert(optionalValues, "offset")
    table.insert(optionalValues, opts['offset'])
  else
    local offset = rcall("HGET", schedulerKey, "offset")
    if offset then
      table.insert(optionalValues, "offset")
      table.insert(optionalValues, tonumber(offset))
    end
  end
  local jsonTemplateOpts = cjson.encode(templateOpts)
  if jsonTemplateOpts and jsonTemplateOpts ~= '{}' then
    table.insert(optionalValues, "opts")
    table.insert(optionalValues, jsonTemplateOpts)
  end
  if templateData and templateData ~= '{}' then
    table.insert(optionalValues, "data")
    table.insert(optionalValues, templateData)
  end
  table.insert(optionalValues, "ic")
  table.insert(optionalValues, rcall("HGET", schedulerKey, "ic") or 1)
  rcall("DEL", schedulerKey) -- remove all attributes and then re-insert new ones
  rcall("HMSET", schedulerKey, "name", opts['name'], unpack(optionalValues))
end
local function getJobSchedulerEveryNextMillis(prevMillis, every, now, offset, startDate)
    offset = tonumber(offset)
    local nextMillis
    if not prevMillis then
        if startDate then
            -- Assuming startDate is passed as milliseconds from JavaScript
            nextMillis = tonumber(startDate)
            nextMillis = nextMillis > now and nextMillis or now
        else
            if offset and offset > 0 then
                -- Align to the next slot that respects the offset
                nextMillis = math.floor(now / every) * every + offset
                if nextMillis <= now then
                    nextMillis = nextMillis + every
                end
            else
                nextMillis = now
            end
        end
    else
        nextMillis = prevMillis + every
        -- check if we may have missed some iterations
        if nextMillis < now then
            -- Use the same offset-aware alignment as the initial branch
            -- above so a non-zero offset is preserved across catch-ups
            -- instead of being flattened to (slot + every). When the
            -- aligned slot is itself still in the past, advance by one
            -- full interval; otherwise the aligned slot is the next
            -- iteration.
            local aligned = math.floor(now / every) * every + (offset or 0)
            if aligned <= now then
                nextMillis = aligned + every
            else
                nextMillis = aligned
            end
        end
    end
    if not offset or offset == 0 then
        local timeSlot = math.floor(nextMillis / every) * every;
        offset = nextMillis - timeSlot;
    end
    -- Return a tuple nextMillis, offset
    return math.floor(nextMillis), math.floor(offset)
end
-- If we are overriding a repeatable job we must delete the delayed job for
-- the next iteration.
local schedulerKey = repeatKey .. ":" .. jobSchedulerId
local maxEvents = getOrSetMaxEvents(metaKey)
local templateData = ARGV[4]
local prevMillis = rcall("ZSCORE", repeatKey, jobSchedulerId)
if prevMillis then
    prevMillis = tonumber(prevMillis)
end
local schedulerOpts = cmsgpack.unpack(ARGV[2])
local every = schedulerOpts['every']
-- For backwards compatibility we also check the offset from the job itself.
-- could be removed in future major versions.
local jobOffset = jobOpts['repeat'] and jobOpts['repeat']['offset'] or 0
local offset = schedulerOpts['offset'] or jobOffset or 0
local newOffset = offset
local updatedEvery = false
if every then
    -- if we changed the 'every' value we need to reset millis to nil
    local millis = prevMillis
    if prevMillis then
        local prevEvery = tonumber(rcall("HGET", schedulerKey, "every"))
        if prevEvery ~= every then
            millis = nil
            updatedEvery = true
        end
    end
    local startDate = schedulerOpts['startDate']
    nextMillis, newOffset = getJobSchedulerEveryNextMillis(millis, every, now, offset, startDate)
end
local function removeJobFromScheduler(prefixKey, delayedKey, prioritizedKey, waitKey, pausedKey, jobId, metaKey,
    eventsKey)
    if rcall("ZSCORE", delayedKey, jobId) then
        removeJob(jobId, true, prefixKey, true --[[remove debounce key]] )
        rcall("ZREM", delayedKey, jobId)
        return true
    elseif rcall("ZSCORE", prioritizedKey, jobId) then
        removeJob(jobId, true, prefixKey, true --[[remove debounce key]] )
        rcall("ZREM", prioritizedKey, jobId)
        return true
    else
        local pausedOrWaitKey = waitKey
        if isQueuePaused(metaKey) then
            pausedOrWaitKey = pausedKey
        end
        if rcall("LREM", pausedOrWaitKey, 1, jobId) > 0 then
            removeJob(jobId, true, prefixKey, true --[[remove debounce key]] )
            return true
        end
    end
    return false
end
local removedPrevJob = false
if prevMillis then
    local currentJobId = "repeat:" .. jobSchedulerId .. ":" .. prevMillis
    local currentJobKey = schedulerKey .. ":" .. prevMillis
    -- In theory it should always exist the currentJobKey if there is a prevMillis unless something has
    -- gone really wrong.
    if rcall("EXISTS", currentJobKey) == 1 then
        removedPrevJob = removeJobFromScheduler(prefixKey, delayedKey, prioritizedKey, waitKey, pausedKey, currentJobId,
            metaKey, eventsKey)
    end
end
if removedPrevJob then
    -- The jobs has been removed and we want to replace it, so lets use the same millis.
    if every and not updatedEvery then
        nextMillis = prevMillis
    end
else
    -- Special case where no job was removed, and we need to add the next iteration.
    schedulerOpts['offset'] = newOffset
end
-- Check for job ID collision with existing jobs (in any state)
local jobId = "repeat:" .. jobSchedulerId .. ":" .. nextMillis
local jobKey = prefixKey .. jobId
-- If there's already a job with this ID, in a state
-- that is not updatable (active, completed, failed) we must
-- handle the collision
local hasCollision = false
if rcall("EXISTS", jobKey) == 1 then
    if every then
        -- For 'every' case: walk forward through subsequent slots
        -- until we find a free one. Stale completed/failed jobs from
        -- a previous scheduler under the same id can occupy several
        -- consecutive slots (issue #3063), so a single retry is not
        -- enough. The scan is bounded so we don't spin if the
        -- scheduler is genuinely contested.
        local maxSlotScans = 32
        local slotsScanned = 0
        local jobExists
        repeat
            nextMillis = nextMillis + every
            jobId = "repeat:" .. jobSchedulerId .. ":" .. nextMillis
            jobKey = prefixKey .. jobId
            slotsScanned = slotsScanned + 1
            jobExists = rcall("EXISTS", jobKey)
        until jobExists == 0 or slotsScanned >= maxSlotScans
        if jobExists == 1 then
            -- Every scanned slot still has a job, return error code
            return -11 -- SchedulerJobSlotsBusy
        end
    else
        hasCollision = true
    end
end
local delay = nextMillis - now
-- Fast Clamp delay to minimum of 0
if delay < 0 then
    delay = 0
end
local nextJobKey = schedulerKey .. ":" .. nextMillis
if not hasCollision or removedPrevJob then
    -- jobId already calculated above during collision check
    storeJobScheduler(jobSchedulerId, schedulerKey, repeatKey, nextMillis, schedulerOpts, templateData, templateOpts)
    rcall("INCR", KEYS[8])
    addJobFromScheduler(nextJobKey, jobId, jobOpts, waitKey, pausedKey, KEYS[11], metaKey, prioritizedKey, KEYS[10],
        delayedKey, KEYS[7], eventsKey, schedulerOpts['name'], maxEvents, now, templateData, jobSchedulerId, delay)
elseif hasCollision then
    -- For 'pattern' case: return error code
    return -10 -- SchedulerJobIdCollision
end
return {jobId .. "", delay}
`,keys:11},Rn={name:`addLog`,content:`--[[
  Add job log
  Input:
    KEYS[1] job id key
    KEYS[2] job logs key
    ARGV[1] id
    ARGV[2] log
    ARGV[3] keepLogs
  Output:
    -1 - Missing job.
]]
local rcall = redis.call
if rcall("EXISTS", KEYS[1]) == 1 then -- // Make sure job exists
  local logCount = rcall("RPUSH", KEYS[2], ARGV[2])
  if ARGV[3] ~= '' then
    local keepLogs = tonumber(ARGV[3])
    rcall("LTRIM", KEYS[2], -keepLogs, -1)
    return math.min(keepLogs, logCount)
  end
  return logCount
else
  return -1
end
`,keys:2},zn={name:`addParentJob`,content:`--[[
  Adds a parent job to the queue by doing the following:
    - Increases the job counter if needed.
    - Creates a new job key with the job data.
    - adds the job to the waiting-children zset
    Input:
      KEYS[1] 'meta'
      KEYS[2] 'id'
      KEYS[3] 'delayed'
      KEYS[4] 'waiting-children'
      KEYS[5] 'completed'
      KEYS[6] events stream key
      ARGV[1] msgpacked arguments array
            [1]  key prefix,
            [2]  custom id (will not generate one automatically)
            [3]  name
            [4]  timestamp
            [5]  parentKey?
            [6]  parent dependencies key.
            [7]  parent? {id, queueKey}
            [8]  repeat job key
            [9] deduplication key
            [10] defer parent release (flow inserts)
      ARGV[2] Json stringified job data
      ARGV[3] msgpacked options
      Output:
        jobId  - OK
        -5     - Missing parent key
]]
local metaKey = KEYS[1]
local idKey = KEYS[2]
local delayedKey = KEYS[3]
local completedKey = KEYS[5]
local eventsKey = KEYS[6]
local jobId
local jobIdKey
local rcall = redis.call
local args = cmsgpack.unpack(ARGV[1])
local data = ARGV[2]
local opts = cmsgpack.unpack(ARGV[3])
local parentKey = args[5]
local parent = args[7]
local repeatJobKey = args[8]
local deduplicationKey = args[9]
local deferParentRelease = args[10]
local parentData
-- Includes
--[[
  Function to deduplicate a job.
]]
--[[
  Function to recover a stale deduplication key.
  When the existing deduplication key has no expiry (simple mode, or
  keepLastIfActive after the key was persisted), it should disappear
  when the winning job finishes. If that job key no longer exists
  because of an outage, the deduplication key is stale, so we discard it
  and start a new deduplication window with the incoming job.
  Returns true if the stale key was recovered, false otherwise.
]]
--[[
  Function to set the deduplication key for a job.
  Uses TTL from deduplication opts if provided.
]]
local function setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
    local ttl = deduplicationOpts and deduplicationOpts['ttl']
    if ttl and ttl > 0 then
        rcall('SET', deduplicationKey, jobId, 'PX', ttl)
    else
        rcall('SET', deduplicationKey, jobId)
    end
end
local function recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId, jobId,
    deduplicationId, deduplicationOpts)
    if currentDeduplicatedJobId and rcall('PTTL', deduplicationKey) == -1 and
        rcall('EXISTS', prefix .. currentDeduplicatedJobId) == 0 then
        rcall('DEL', deduplicationKey)
        -- Discard any pending next-job payload stored for the stale winner,
        -- otherwise it would be resurrected when this job finalizes.
        rcall('DEL', prefix .. "dn:" .. deduplicationId)
        if deduplicationOpts['keepLastIfActive'] then
            rcall('SET', deduplicationKey, jobId)
        else
            setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
        end
        return true
    end
    return false
end
--[[
  Function to store a deduplicated next job if the existing job is active
  and keepLastIfActive is set. When the active job finishes, the stored
  proto-job is used to create a real job in the queue.
  Returns true if the proto-job was stored, false otherwise.
]]
--[[
  Function to check if an item belongs to a list.
]]
local function checkItemInList(list, item)
  for _, v in pairs(list) do
    if v == item then
      return 1
    end
  end
  return nil
end
local function storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
    deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
    parentKey, parentData, parentDependenciesKey, repeatJobKey)
    if deduplicationOpts['keepLastIfActive'] and currentDeduplicatedJobId then
        local activeKey = prefix .. "active"
        local pos = redis.pcall('LPOS', activeKey, currentDeduplicatedJobId)
        if type(pos) == 'table' and pos.err then
            pos = checkItemInList(rcall('LRANGE', activeKey, 0, -1), currentDeduplicatedJobId)
        end
        if pos then
            local deduplicationNextKey = prefix .. "dn:" .. deduplicationId
            local fields = {'name', jobName, 'data', jobData, 'opts', cjson.encode(fullOpts),
                'jid', jobId}
            if parentKey then
                fields[#fields+1] = 'pk'
                fields[#fields+1] = parentKey
            end
            if parentData then
                fields[#fields+1] = 'pd'
                fields[#fields+1] = parentData
            end
            if parentDependenciesKey then
                fields[#fields+1] = 'pdk'
                fields[#fields+1] = parentDependenciesKey
            end
            if repeatJobKey then
                fields[#fields+1] = 'rjk'
                fields[#fields+1] = repeatJobKey
            end
            rcall('DEL', deduplicationNextKey)
            rcall('HSET', deduplicationNextKey, unpack(fields))
            -- Ensure the dedup key does not expire while the job is active,
            -- so subsequent adds always hit the dedup path and never bypass
            -- the active-check because of a TTL expiry.
            local deduplicationKey = prefix .. "de:" .. deduplicationId
            rcall('PERSIST', deduplicationKey)
            rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
                currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
            return true
        end
    end
    return false
end
local function deduplicateJobWithoutReplace(deduplicationId, deduplicationOpts, jobId, deduplicationKey,
    eventsKey, maxEvents, prefix, jobName, jobData, fullOpts,
    parentKey, parentData, parentDependenciesKey, repeatJobKey)
    local ttl = deduplicationOpts['ttl']
    local deduplicationKeyExists
    if ttl and ttl > 0 then
        if deduplicationOpts['extend'] then
            local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
            if currentDeduplicatedJobId then
                if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
                    jobId, deduplicationId, deduplicationOpts) then
                    return
                end
                if storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
                    deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
                    parentKey, parentData, parentDependenciesKey, repeatJobKey) then
                    return currentDeduplicatedJobId
                end
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, currentDeduplicatedJobId)
                else
                    setDeduplicationKey(deduplicationKey, currentDeduplicatedJobId, deduplicationOpts)
                end
                rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
                    currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
                return currentDeduplicatedJobId
            else
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, jobId)
                else
                    setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                end
                return
            end
        else
            if deduplicationOpts['keepLastIfActive'] then
                deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'NX')
            else
                deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'PX', ttl, 'NX')
            end
        end
    else
        deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'NX')
    end
    if deduplicationKeyExists then
        local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
        if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
            jobId, deduplicationId, deduplicationOpts) then
            return
        end
        if storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
            deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
            parentKey, parentData, parentDependenciesKey, repeatJobKey) then
            return currentDeduplicatedJobId
        end
        rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
            currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
        return currentDeduplicatedJobId
    end
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to handle the case when job is duplicated.
]]
-- Includes
--[[
    This function is used to update the parent's dependencies if the job
    is already completed and about to be ignored. The parent must get its
    dependencies updated to avoid the parent job being stuck forever in 
    the waiting-children state.
    When "deferParentRelease" is true (flow inserts), the parent is *not*
    moved out of waiting-children here: the remaining children of the flow
    have not been inserted yet, so the parent would be released too early.
    Only the processed dependency is recorded; releasing the parent is
    validated by "releaseParentIfNoPendingDependencies" once the whole flow
    has been added.
]]
-- Includes
--[[
  Validate and move or add dependencies to parent.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized)
  if no pending dependencies.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized) if needed.
]]
-- Includes
--[[
  Move parent to a wait status (wait, prioritized or delayed)
]]
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    local parentWaitKey = parentQueueKey .. ":wait"
    local parentActiveKey = parentQueueKey .. ":active"
    local parentMetaKey = parentQueueKey .. ":meta"
    local parentMarkerKey = parentQueueKey .. ":marker"
    local jobAttributes = rcall("HMGET", parentKey, "priority", "delay")
    local priority = tonumber(jobAttributes[1]) or 0
    local delay = tonumber(jobAttributes[2]) or 0
    if delay > 0 then
        local delayedTimestamp = tonumber(timestamp) + delay
        local score = delayedTimestamp * 0x1000
        local parentDelayedKey = parentQueueKey .. ":delayed"
        rcall("ZADD", parentDelayedKey, score, parentId)
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "delayed", "jobId", parentId, "delay",
            delayedTimestamp)
        addDelayMarkerIfNeeded(parentMarkerKey, parentDelayedKey)
    else
        if priority == 0 then
            local isParentPausedOrMaxed =
                isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobInTargetList(parentWaitKey, parentMarkerKey, "RPUSH", isParentPausedOrMaxed, parentId)
        else
            local isPausedOrMaxed = isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobWithPriority(parentMarkerKey, parentQueueKey .. ":prioritized", priority, parentId,
                parentQueueKey .. ":pc", isPausedOrMaxed)
        end
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "waiting", "jobId", parentId, "prev",
            "waiting-children")
    end
end
local function moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  if rcall("EXISTS", parentKey) == 1 then
    local parentWaitingChildrenKey = parentQueueKey .. ":waiting-children"
    if rcall("ZSCORE", parentWaitingChildrenKey, parentId) then    
      rcall("ZREM", parentWaitingChildrenKey, parentId)
      moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    end
  end
end
local function moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey,
  parentId, timestamp)
  local doNotHavePendingDependencies = rcall("SCARD", parentDependenciesKey) == 0
  if doNotHavePendingDependencies then
    moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  end
end
local function updateParentDepsIfNeeded(parentKey, parentQueueKey, parentDependenciesKey,
  parentId, jobIdKey, returnvalue, timestamp )
  local processedSet = parentKey .. ":processed"
  rcall("HSET", processedSet, jobIdKey, returnvalue)
  moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey, parentId, timestamp)
end
local function updateExistingJobsParent(parentKey, parent, parentData,
                                        parentDependenciesKey, completedKey,
                                        jobIdKey, jobId, timestamp,
                                        deferParentRelease)
    if parentKey ~= nil then
        if rcall("ZSCORE", completedKey, jobId) then
            local returnvalue = rcall("HGET", jobIdKey, "returnvalue")
            if deferParentRelease then
                rcall("HSET", parentKey .. ":processed", jobIdKey, returnvalue)
            else
                updateParentDepsIfNeeded(parentKey, parent['queueKey'],
                                         parentDependenciesKey, parent['id'],
                                         jobIdKey, returnvalue, timestamp)
            end
        else
            if parentDependenciesKey ~= nil then
                rcall("SADD", parentDependenciesKey, jobIdKey)
            end
        end
        rcall("HMSET", jobIdKey, "parentKey", parentKey, "parent", parentData)
    end
end
local function handleDuplicatedJob(jobKey, jobId, currentParentKey, currentParent,
  parentData, parentDependenciesKey, completedKey, eventsKey, maxEvents, timestamp,
  deferParentRelease)
  local existedParentKey = rcall("HGET", jobKey, "parentKey")
  if not existedParentKey or existedParentKey == currentParentKey
     or rcall("EXISTS", existedParentKey) == 0 then
    updateExistingJobsParent(currentParentKey, currentParent, parentData,
      parentDependenciesKey, completedKey, jobKey,
      jobId, timestamp, deferParentRelease)
  else
    if currentParentKey ~= nil and currentParentKey ~= existedParentKey
      and (rcall("EXISTS", existedParentKey) == 1) then
      if deferParentRelease then
        rcall("HSET", currentParentKey, "flowAttachmentFailed", "1")
      end
      return -7
    end
  end
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event",
    "duplicated", "jobId", jobId)
  return jobId .. "" -- convert to string
end
--[[
  Function to store a job
]]
local function storeJob(eventsKey, jobIdKey, jobId, name, data, opts, timestamp,
                        parentKey, parentData, repeatJobKey)
    local jsonOpts = cjson.encode(opts)
    local delay = opts['delay'] or 0
    local priority = opts['priority'] or 0
    local debounceId = opts['de'] and opts['de']['id']
    local optionalValues = {}
    if parentKey ~= nil then
        table.insert(optionalValues, "parentKey")
        table.insert(optionalValues, parentKey)
        table.insert(optionalValues, "parent")
        table.insert(optionalValues, parentData)
    end
    if repeatJobKey then
        table.insert(optionalValues, "rjk")
        table.insert(optionalValues, repeatJobKey)
    end
    if debounceId then
        table.insert(optionalValues, "deid")
        table.insert(optionalValues, debounceId)
    end
    rcall("HMSET", jobIdKey, "name", name, "data", data, "opts", jsonOpts,
          "timestamp", timestamp, "delay", delay, "priority", priority,
          unpack(optionalValues))
    rcall("XADD", eventsKey, "*", "event", "added", "jobId", jobId, "name", name)
    return delay, priority
end
if parentKey ~= nil then
    if rcall("EXISTS", parentKey) ~= 1 then return -5 end
    parentData = cjson.encode(parent)
end
local jobCounter = rcall("INCR", idKey)
local maxEvents = getOrSetMaxEvents(metaKey)
local parentDependenciesKey = args[6]
local timestamp = args[4]
if args[2] == "" then
    jobId = jobCounter .. "" -- convert to string
    jobIdKey = args[1] .. jobId
else
    jobId = args[2]
    jobIdKey = args[1] .. jobId
    if rcall("EXISTS", jobIdKey) == 1 then
        return handleDuplicatedJob(jobIdKey, jobId, parentKey, parent,
            parentData, parentDependenciesKey, completedKey, eventsKey,
            maxEvents, timestamp, deferParentRelease)
    end
end
local deduplicationId = opts['de'] and opts['de']['id']
if deduplicationId then
    local deduplicationJobId = deduplicateJobWithoutReplace(deduplicationId, opts['de'],
        jobId, deduplicationKey, eventsKey, maxEvents, args[1], args[3], ARGV[2], opts,
        parentKey, parentData, parentDependenciesKey, repeatJobKey)
    if deduplicationJobId then
        return deduplicationJobId
    end
end
-- Store the job.
storeJob(eventsKey, jobIdKey, jobId, args[3], ARGV[2], opts, timestamp,
         parentKey, parentData, repeatJobKey)
local waitChildrenKey = KEYS[4]
rcall("ZADD", waitChildrenKey, timestamp, jobId)
rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event",
      "waiting-children", "jobId", jobId)
-- Check if this job is a child of another job, if so add it to the parents dependencies
if parentDependenciesKey ~= nil then
    rcall("SADD", parentDependenciesKey, jobIdKey)
end
return jobId
`,keys:6},Bn={name:`addPrioritizedJob`,content:`--[[
  Adds a prioritized job to the queue by doing the following:
    - Increases the job counter if needed.
    - Creates a new job key with the job data.
    - Adds the job to the "added" list so that workers gets notified.
    Input:
      KEYS[1] 'marker',
      KEYS[2] 'meta'
      KEYS[3] 'id'
      KEYS[4] 'prioritized'
      KEYS[5] 'delayed'
      KEYS[6] 'completed'
      KEYS[7] 'active'
      KEYS[8] events stream key
      KEYS[9] 'pc' priority counter
      ARGV[1] msgpacked arguments array
            [1]  key prefix,
            [2]  custom id (will not generate one automatically)
            [3]  name
            [4]  timestamp
            [5]  parentKey?
            [6]  parent dependencies key.
            [7]  parent? {id, queueKey}
            [8]  repeat job key
            [9] deduplication key
            [10] defer parent release (flow inserts)
      ARGV[2] Json stringified job data
      ARGV[3] msgpacked options
      Output:
        jobId  - OK
        -5     - Missing parent key
]] 
local metaKey = KEYS[2]
local idKey = KEYS[3]
local priorityKey = KEYS[4]
local completedKey = KEYS[6]
local activeKey = KEYS[7]
local eventsKey = KEYS[8]
local priorityCounterKey = KEYS[9]
local jobId
local jobIdKey
local rcall = redis.call
local args = cmsgpack.unpack(ARGV[1])
local data = ARGV[2]
local opts = cmsgpack.unpack(ARGV[3])
local parentKey = args[5]
local parent = args[7]
local repeatJobKey = args[8]
local deduplicationKey = args[9]
local deferParentRelease = args[10]
local parentData
-- Includes
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to debounce a job.
]]
-- Includes
--[[
  Adds a delayed job to the queue by doing the following:
    - Creates a new job key with the job data.
    - adds to delayed zset.
    - Emits a global event 'delayed' if the job is delayed.
]]
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Bake in the job id first 12 bits into the timestamp
  to guarantee correct execution order of delayed jobs
  (up to 4096 jobs per given timestamp or 4096 jobs apart per timestamp)
  WARNING: Jobs that are so far apart that they wrap around will cause FIFO to fail
]]
local function getDelayedScore(delayedKey, timestamp, delay)
  local delayedTimestamp = (delay > 0 and (tonumber(timestamp) + delay)) or tonumber(timestamp)
  local minScore = delayedTimestamp * 0x1000
  local maxScore = (delayedTimestamp + 1 ) * 0x1000 - 1
  local result = rcall("ZREVRANGEBYSCORE", delayedKey, maxScore,
    minScore, "WITHSCORES","LIMIT", 0, 1)
  if #result then
    local currentMaxScore = tonumber(result[2])
    if currentMaxScore ~= nil then
      if currentMaxScore >= maxScore then
        return maxScore, delayedTimestamp
      else
        return currentMaxScore + 1, delayedTimestamp
      end
    end
  end
  return minScore, delayedTimestamp
end
local function addDelayedJob(jobId, delayedKey, eventsKey, timestamp,
  maxEvents, markerKey, delay)
  local score, delayedTimestamp = getDelayedScore(delayedKey, timestamp, tonumber(delay))
  rcall("ZADD", delayedKey, score, jobId)
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "delayed",
    "jobId", jobId, "delay", delayedTimestamp)
  -- mark that a delayed job is available
  addDelayMarkerIfNeeded(markerKey, delayedKey)
end
--[[
  Function to deduplicate a job.
]]
--[[
  Function to recover a stale deduplication key.
  When the existing deduplication key has no expiry (simple mode, or
  keepLastIfActive after the key was persisted), it should disappear
  when the winning job finishes. If that job key no longer exists
  because of an outage, the deduplication key is stale, so we discard it
  and start a new deduplication window with the incoming job.
  Returns true if the stale key was recovered, false otherwise.
]]
--[[
  Function to set the deduplication key for a job.
  Uses TTL from deduplication opts if provided.
]]
local function setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
    local ttl = deduplicationOpts and deduplicationOpts['ttl']
    if ttl and ttl > 0 then
        rcall('SET', deduplicationKey, jobId, 'PX', ttl)
    else
        rcall('SET', deduplicationKey, jobId)
    end
end
local function recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId, jobId,
    deduplicationId, deduplicationOpts)
    if currentDeduplicatedJobId and rcall('PTTL', deduplicationKey) == -1 and
        rcall('EXISTS', prefix .. currentDeduplicatedJobId) == 0 then
        rcall('DEL', deduplicationKey)
        -- Discard any pending next-job payload stored for the stale winner,
        -- otherwise it would be resurrected when this job finalizes.
        rcall('DEL', prefix .. "dn:" .. deduplicationId)
        if deduplicationOpts['keepLastIfActive'] then
            rcall('SET', deduplicationKey, jobId)
        else
            setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
        end
        return true
    end
    return false
end
--[[
  Function to store a deduplicated next job if the existing job is active
  and keepLastIfActive is set. When the active job finishes, the stored
  proto-job is used to create a real job in the queue.
  Returns true if the proto-job was stored, false otherwise.
]]
--[[
  Function to check if an item belongs to a list.
]]
local function checkItemInList(list, item)
  for _, v in pairs(list) do
    if v == item then
      return 1
    end
  end
  return nil
end
local function storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
    deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
    parentKey, parentData, parentDependenciesKey, repeatJobKey)
    if deduplicationOpts['keepLastIfActive'] and currentDeduplicatedJobId then
        local activeKey = prefix .. "active"
        local pos = redis.pcall('LPOS', activeKey, currentDeduplicatedJobId)
        if type(pos) == 'table' and pos.err then
            pos = checkItemInList(rcall('LRANGE', activeKey, 0, -1), currentDeduplicatedJobId)
        end
        if pos then
            local deduplicationNextKey = prefix .. "dn:" .. deduplicationId
            local fields = {'name', jobName, 'data', jobData, 'opts', cjson.encode(fullOpts),
                'jid', jobId}
            if parentKey then
                fields[#fields+1] = 'pk'
                fields[#fields+1] = parentKey
            end
            if parentData then
                fields[#fields+1] = 'pd'
                fields[#fields+1] = parentData
            end
            if parentDependenciesKey then
                fields[#fields+1] = 'pdk'
                fields[#fields+1] = parentDependenciesKey
            end
            if repeatJobKey then
                fields[#fields+1] = 'rjk'
                fields[#fields+1] = repeatJobKey
            end
            rcall('DEL', deduplicationNextKey)
            rcall('HSET', deduplicationNextKey, unpack(fields))
            -- Ensure the dedup key does not expire while the job is active,
            -- so subsequent adds always hit the dedup path and never bypass
            -- the active-check because of a TTL expiry.
            local deduplicationKey = prefix .. "de:" .. deduplicationId
            rcall('PERSIST', deduplicationKey)
            rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
                currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
            return true
        end
    end
    return false
end
local function deduplicateJobWithoutReplace(deduplicationId, deduplicationOpts, jobId, deduplicationKey,
    eventsKey, maxEvents, prefix, jobName, jobData, fullOpts,
    parentKey, parentData, parentDependenciesKey, repeatJobKey)
    local ttl = deduplicationOpts['ttl']
    local deduplicationKeyExists
    if ttl and ttl > 0 then
        if deduplicationOpts['extend'] then
            local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
            if currentDeduplicatedJobId then
                if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
                    jobId, deduplicationId, deduplicationOpts) then
                    return
                end
                if storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
                    deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
                    parentKey, parentData, parentDependenciesKey, repeatJobKey) then
                    return currentDeduplicatedJobId
                end
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, currentDeduplicatedJobId)
                else
                    setDeduplicationKey(deduplicationKey, currentDeduplicatedJobId, deduplicationOpts)
                end
                rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
                    currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
                return currentDeduplicatedJobId
            else
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, jobId)
                else
                    setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                end
                return
            end
        else
            if deduplicationOpts['keepLastIfActive'] then
                deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'NX')
            else
                deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'PX', ttl, 'NX')
            end
        end
    else
        deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'NX')
    end
    if deduplicationKeyExists then
        local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
        if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
            jobId, deduplicationId, deduplicationOpts) then
            return
        end
        if storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
            deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
            parentKey, parentData, parentDependenciesKey, repeatJobKey) then
            return currentDeduplicatedJobId
        end
        rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
            currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
        return currentDeduplicatedJobId
    end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
local function removeDelayedJob(delayedKey, deduplicationKey, eventsKey, maxEvents, currentDeduplicatedJobId,
    jobId, deduplicationId, prefix)
    if rcall("ZREM", delayedKey, currentDeduplicatedJobId) > 0 then
        removeJobKeys(prefix .. currentDeduplicatedJobId)
        rcall("XADD", eventsKey, "*", "event", "removed", "jobId", currentDeduplicatedJobId,
            "prev", "delayed")
        rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
            jobId, "deduplicationId", deduplicationId, "deduplicatedJobId", currentDeduplicatedJobId)
        return true
    end
    return false
end
local function deduplicateJob(deduplicationOpts, jobId, delayedKey, deduplicationKey, eventsKey, maxEvents,
    prefix, jobName, jobData, fullOpts, parentKey, parentData, parentDependenciesKey, repeatJobKey, timestamp)
    local deduplicationId = deduplicationOpts and deduplicationOpts['id']
    if deduplicationId then
        if deduplicationOpts['replace'] then
            local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
            if currentDeduplicatedJobId then
                local isRemoved = removeDelayedJob(delayedKey, deduplicationKey, eventsKey, maxEvents,
                    currentDeduplicatedJobId, jobId, deduplicationId, prefix)
                if isRemoved then
                    -- Discard any pending next-job payload stored while the replaced
                    -- job was active, otherwise it would be resurrected when the
                    -- incoming job finalizes.
                    rcall('DEL', prefix .. "dn:" .. deduplicationId)
                    if deduplicationOpts['keepLastIfActive'] then
                        rcall('SET', deduplicationKey, jobId)
                    else
                        local ttl = deduplicationOpts['ttl']
                        if not deduplicationOpts['extend'] and ttl and ttl > 0 then
                            rcall('SET', deduplicationKey, jobId, 'KEEPTTL')
                        else
                            setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                        end
                    end
                    return
                else
                    if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
                        jobId, deduplicationId, deduplicationOpts) then
                        return
                    end
                    storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
                        deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
                        parentKey, parentData, parentDependenciesKey, repeatJobKey)
                    return currentDeduplicatedJobId
                end
            else
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, jobId)
                else
                    setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                end
                return
            end
        else
            local currentDeduplicatedJobId = deduplicateJobWithoutReplace(deduplicationId, deduplicationOpts,
                jobId, deduplicationKey, eventsKey, maxEvents, prefix, jobName, jobData, fullOpts,
                parentKey, parentData, parentDependenciesKey, repeatJobKey)
            if currentDeduplicatedJobId and deduplicationOpts['reschedule'] and
                rcall('ZSCORE', delayedKey, currentDeduplicatedJobId) then
                local delay = tonumber(fullOpts['delay']) or 0
                rcall('HSET', prefix .. currentDeduplicatedJobId, 'delay', delay)
                addDelayedJob(currentDeduplicatedJobId, delayedKey, eventsKey, timestamp,
                    maxEvents, prefix .. 'marker', delay)
            end
            return currentDeduplicatedJobId
        end
    end
end
--[[
  Function to store a job
]]
local function storeJob(eventsKey, jobIdKey, jobId, name, data, opts, timestamp,
                        parentKey, parentData, repeatJobKey)
    local jsonOpts = cjson.encode(opts)
    local delay = opts['delay'] or 0
    local priority = opts['priority'] or 0
    local debounceId = opts['de'] and opts['de']['id']
    local optionalValues = {}
    if parentKey ~= nil then
        table.insert(optionalValues, "parentKey")
        table.insert(optionalValues, parentKey)
        table.insert(optionalValues, "parent")
        table.insert(optionalValues, parentData)
    end
    if repeatJobKey then
        table.insert(optionalValues, "rjk")
        table.insert(optionalValues, repeatJobKey)
    end
    if debounceId then
        table.insert(optionalValues, "deid")
        table.insert(optionalValues, debounceId)
    end
    rcall("HMSET", jobIdKey, "name", name, "data", data, "opts", jsonOpts,
          "timestamp", timestamp, "delay", delay, "priority", priority,
          unpack(optionalValues))
    rcall("XADD", eventsKey, "*", "event", "added", "jobId", jobId, "name", name)
    return delay, priority
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to handle the case when job is duplicated.
]]
-- Includes
--[[
    This function is used to update the parent's dependencies if the job
    is already completed and about to be ignored. The parent must get its
    dependencies updated to avoid the parent job being stuck forever in 
    the waiting-children state.
    When "deferParentRelease" is true (flow inserts), the parent is *not*
    moved out of waiting-children here: the remaining children of the flow
    have not been inserted yet, so the parent would be released too early.
    Only the processed dependency is recorded; releasing the parent is
    validated by "releaseParentIfNoPendingDependencies" once the whole flow
    has been added.
]]
-- Includes
--[[
  Validate and move or add dependencies to parent.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized)
  if no pending dependencies.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized) if needed.
]]
-- Includes
--[[
  Move parent to a wait status (wait, prioritized or delayed)
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    local parentWaitKey = parentQueueKey .. ":wait"
    local parentActiveKey = parentQueueKey .. ":active"
    local parentMetaKey = parentQueueKey .. ":meta"
    local parentMarkerKey = parentQueueKey .. ":marker"
    local jobAttributes = rcall("HMGET", parentKey, "priority", "delay")
    local priority = tonumber(jobAttributes[1]) or 0
    local delay = tonumber(jobAttributes[2]) or 0
    if delay > 0 then
        local delayedTimestamp = tonumber(timestamp) + delay
        local score = delayedTimestamp * 0x1000
        local parentDelayedKey = parentQueueKey .. ":delayed"
        rcall("ZADD", parentDelayedKey, score, parentId)
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "delayed", "jobId", parentId, "delay",
            delayedTimestamp)
        addDelayMarkerIfNeeded(parentMarkerKey, parentDelayedKey)
    else
        if priority == 0 then
            local isParentPausedOrMaxed =
                isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobInTargetList(parentWaitKey, parentMarkerKey, "RPUSH", isParentPausedOrMaxed, parentId)
        else
            local isPausedOrMaxed = isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobWithPriority(parentMarkerKey, parentQueueKey .. ":prioritized", priority, parentId,
                parentQueueKey .. ":pc", isPausedOrMaxed)
        end
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "waiting", "jobId", parentId, "prev",
            "waiting-children")
    end
end
local function moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  if rcall("EXISTS", parentKey) == 1 then
    local parentWaitingChildrenKey = parentQueueKey .. ":waiting-children"
    if rcall("ZSCORE", parentWaitingChildrenKey, parentId) then    
      rcall("ZREM", parentWaitingChildrenKey, parentId)
      moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    end
  end
end
local function moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey,
  parentId, timestamp)
  local doNotHavePendingDependencies = rcall("SCARD", parentDependenciesKey) == 0
  if doNotHavePendingDependencies then
    moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  end
end
local function updateParentDepsIfNeeded(parentKey, parentQueueKey, parentDependenciesKey,
  parentId, jobIdKey, returnvalue, timestamp )
  local processedSet = parentKey .. ":processed"
  rcall("HSET", processedSet, jobIdKey, returnvalue)
  moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey, parentId, timestamp)
end
local function updateExistingJobsParent(parentKey, parent, parentData,
                                        parentDependenciesKey, completedKey,
                                        jobIdKey, jobId, timestamp,
                                        deferParentRelease)
    if parentKey ~= nil then
        if rcall("ZSCORE", completedKey, jobId) then
            local returnvalue = rcall("HGET", jobIdKey, "returnvalue")
            if deferParentRelease then
                rcall("HSET", parentKey .. ":processed", jobIdKey, returnvalue)
            else
                updateParentDepsIfNeeded(parentKey, parent['queueKey'],
                                         parentDependenciesKey, parent['id'],
                                         jobIdKey, returnvalue, timestamp)
            end
        else
            if parentDependenciesKey ~= nil then
                rcall("SADD", parentDependenciesKey, jobIdKey)
            end
        end
        rcall("HMSET", jobIdKey, "parentKey", parentKey, "parent", parentData)
    end
end
local function handleDuplicatedJob(jobKey, jobId, currentParentKey, currentParent,
  parentData, parentDependenciesKey, completedKey, eventsKey, maxEvents, timestamp,
  deferParentRelease)
  local existedParentKey = rcall("HGET", jobKey, "parentKey")
  if not existedParentKey or existedParentKey == currentParentKey
     or rcall("EXISTS", existedParentKey) == 0 then
    updateExistingJobsParent(currentParentKey, currentParent, parentData,
      parentDependenciesKey, completedKey, jobKey,
      jobId, timestamp, deferParentRelease)
  else
    if currentParentKey ~= nil and currentParentKey ~= existedParentKey
      and (rcall("EXISTS", existedParentKey) == 1) then
      if deferParentRelease then
        rcall("HSET", currentParentKey, "flowAttachmentFailed", "1")
      end
      return -7
    end
  end
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event",
    "duplicated", "jobId", jobId)
  return jobId .. "" -- convert to string
end
if parentKey ~= nil then
    if rcall("EXISTS", parentKey) ~= 1 then return -5 end
    parentData = cjson.encode(parent)
end
local jobCounter = rcall("INCR", idKey)
local maxEvents = getOrSetMaxEvents(metaKey)
local parentDependenciesKey = args[6]
local timestamp = args[4]
if args[2] == "" then
    jobId = jobCounter .. "" -- convert to string
    jobIdKey = args[1] .. jobId
else
    jobId = args[2]
    jobIdKey = args[1] .. jobId
    if rcall("EXISTS", jobIdKey) == 1 then
        return handleDuplicatedJob(jobIdKey, jobId, parentKey, parent,
            parentData, parentDependenciesKey, completedKey, eventsKey,
            maxEvents, timestamp, deferParentRelease)
    end
end
local deduplicationJobId = deduplicateJob(opts['de'], jobId, KEYS[5],
  deduplicationKey, eventsKey, maxEvents, args[1], args[3], ARGV[2], opts,
  parentKey, parentData, parentDependenciesKey, repeatJobKey, timestamp)
if deduplicationJobId then
  return deduplicationJobId
end
-- Store the job.
local delay, priority = storeJob(eventsKey, jobIdKey, jobId, args[3], ARGV[2],
                                 opts, timestamp, parentKey, parentData,
                                 repeatJobKey)
-- Add the job to the prioritized set
local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, activeKey)
addJobWithPriority( KEYS[1], priorityKey, priority, jobId, priorityCounterKey, isPausedOrMaxed)
-- Emit waiting event
rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "waiting",
      "jobId", jobId)
-- Check if this job is a child of another job, if so add it to the parents dependencies
if parentDependenciesKey ~= nil then
    rcall("SADD", parentDependenciesKey, jobIdKey)
end
return jobId
`,keys:9},Vn={name:`addStandardJob`,content:`--[[
  Adds a job to the queue by doing the following:
    - Increases the job counter if needed.
    - Creates a new job key with the job data.
    - if delayed:
      - computes timestamp.
      - adds to delayed zset.
      - Emits a global event 'delayed' if the job is delayed.
    - if not delayed
      - Adds the jobId to the wait/paused list in one of three ways:
         - LIFO
         - FIFO
         - prioritized.
      - Adds the job to the "added" list so that workers gets notified.
    Input:
      KEYS[1] 'wait',
      KEYS[2] 'paused'
      KEYS[3] 'meta'
      KEYS[4] 'id'
      KEYS[5] 'completed'
      KEYS[6] 'delayed'
      KEYS[7] 'active'
      KEYS[8] events stream key
      KEYS[9] marker key
      ARGV[1] msgpacked arguments array
            [1]  key prefix,
            [2]  custom id (will not generate one automatically)
            [3]  name
            [4]  timestamp
            [5]  parentKey?
            [6]  parent dependencies key.
            [7]  parent? {id, queueKey}
            [8]  repeat job key
            [9] deduplication key
            [10] defer parent release (flow inserts)
      ARGV[2] Json stringified job data
      ARGV[3] msgpacked options
      Output:
        jobId  - OK
        -5     - Missing parent key
]]
local waitKey = KEYS[1]
local metaKey = KEYS[3]
local activeKey = KEYS[7]
local eventsKey = KEYS[8]
local jobId
local jobIdKey
local rcall = redis.call
local args = cmsgpack.unpack(ARGV[1])
local data = ARGV[2]
local opts = cmsgpack.unpack(ARGV[3])
local parentKey = args[5]
local parent = args[7]
local repeatJobKey = args[8]
local deduplicationKey = args[9]
local deferParentRelease = args[10]
local parentData
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to debounce a job.
]]
-- Includes
--[[
  Adds a delayed job to the queue by doing the following:
    - Creates a new job key with the job data.
    - adds to delayed zset.
    - Emits a global event 'delayed' if the job is delayed.
]]
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Bake in the job id first 12 bits into the timestamp
  to guarantee correct execution order of delayed jobs
  (up to 4096 jobs per given timestamp or 4096 jobs apart per timestamp)
  WARNING: Jobs that are so far apart that they wrap around will cause FIFO to fail
]]
local function getDelayedScore(delayedKey, timestamp, delay)
  local delayedTimestamp = (delay > 0 and (tonumber(timestamp) + delay)) or tonumber(timestamp)
  local minScore = delayedTimestamp * 0x1000
  local maxScore = (delayedTimestamp + 1 ) * 0x1000 - 1
  local result = rcall("ZREVRANGEBYSCORE", delayedKey, maxScore,
    minScore, "WITHSCORES","LIMIT", 0, 1)
  if #result then
    local currentMaxScore = tonumber(result[2])
    if currentMaxScore ~= nil then
      if currentMaxScore >= maxScore then
        return maxScore, delayedTimestamp
      else
        return currentMaxScore + 1, delayedTimestamp
      end
    end
  end
  return minScore, delayedTimestamp
end
local function addDelayedJob(jobId, delayedKey, eventsKey, timestamp,
  maxEvents, markerKey, delay)
  local score, delayedTimestamp = getDelayedScore(delayedKey, timestamp, tonumber(delay))
  rcall("ZADD", delayedKey, score, jobId)
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "delayed",
    "jobId", jobId, "delay", delayedTimestamp)
  -- mark that a delayed job is available
  addDelayMarkerIfNeeded(markerKey, delayedKey)
end
--[[
  Function to deduplicate a job.
]]
--[[
  Function to recover a stale deduplication key.
  When the existing deduplication key has no expiry (simple mode, or
  keepLastIfActive after the key was persisted), it should disappear
  when the winning job finishes. If that job key no longer exists
  because of an outage, the deduplication key is stale, so we discard it
  and start a new deduplication window with the incoming job.
  Returns true if the stale key was recovered, false otherwise.
]]
--[[
  Function to set the deduplication key for a job.
  Uses TTL from deduplication opts if provided.
]]
local function setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
    local ttl = deduplicationOpts and deduplicationOpts['ttl']
    if ttl and ttl > 0 then
        rcall('SET', deduplicationKey, jobId, 'PX', ttl)
    else
        rcall('SET', deduplicationKey, jobId)
    end
end
local function recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId, jobId,
    deduplicationId, deduplicationOpts)
    if currentDeduplicatedJobId and rcall('PTTL', deduplicationKey) == -1 and
        rcall('EXISTS', prefix .. currentDeduplicatedJobId) == 0 then
        rcall('DEL', deduplicationKey)
        -- Discard any pending next-job payload stored for the stale winner,
        -- otherwise it would be resurrected when this job finalizes.
        rcall('DEL', prefix .. "dn:" .. deduplicationId)
        if deduplicationOpts['keepLastIfActive'] then
            rcall('SET', deduplicationKey, jobId)
        else
            setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
        end
        return true
    end
    return false
end
--[[
  Function to store a deduplicated next job if the existing job is active
  and keepLastIfActive is set. When the active job finishes, the stored
  proto-job is used to create a real job in the queue.
  Returns true if the proto-job was stored, false otherwise.
]]
--[[
  Function to check if an item belongs to a list.
]]
local function checkItemInList(list, item)
  for _, v in pairs(list) do
    if v == item then
      return 1
    end
  end
  return nil
end
local function storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
    deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
    parentKey, parentData, parentDependenciesKey, repeatJobKey)
    if deduplicationOpts['keepLastIfActive'] and currentDeduplicatedJobId then
        local activeKey = prefix .. "active"
        local pos = redis.pcall('LPOS', activeKey, currentDeduplicatedJobId)
        if type(pos) == 'table' and pos.err then
            pos = checkItemInList(rcall('LRANGE', activeKey, 0, -1), currentDeduplicatedJobId)
        end
        if pos then
            local deduplicationNextKey = prefix .. "dn:" .. deduplicationId
            local fields = {'name', jobName, 'data', jobData, 'opts', cjson.encode(fullOpts),
                'jid', jobId}
            if parentKey then
                fields[#fields+1] = 'pk'
                fields[#fields+1] = parentKey
            end
            if parentData then
                fields[#fields+1] = 'pd'
                fields[#fields+1] = parentData
            end
            if parentDependenciesKey then
                fields[#fields+1] = 'pdk'
                fields[#fields+1] = parentDependenciesKey
            end
            if repeatJobKey then
                fields[#fields+1] = 'rjk'
                fields[#fields+1] = repeatJobKey
            end
            rcall('DEL', deduplicationNextKey)
            rcall('HSET', deduplicationNextKey, unpack(fields))
            -- Ensure the dedup key does not expire while the job is active,
            -- so subsequent adds always hit the dedup path and never bypass
            -- the active-check because of a TTL expiry.
            local deduplicationKey = prefix .. "de:" .. deduplicationId
            rcall('PERSIST', deduplicationKey)
            rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
                currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
            return true
        end
    end
    return false
end
local function deduplicateJobWithoutReplace(deduplicationId, deduplicationOpts, jobId, deduplicationKey,
    eventsKey, maxEvents, prefix, jobName, jobData, fullOpts,
    parentKey, parentData, parentDependenciesKey, repeatJobKey)
    local ttl = deduplicationOpts['ttl']
    local deduplicationKeyExists
    if ttl and ttl > 0 then
        if deduplicationOpts['extend'] then
            local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
            if currentDeduplicatedJobId then
                if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
                    jobId, deduplicationId, deduplicationOpts) then
                    return
                end
                if storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
                    deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
                    parentKey, parentData, parentDependenciesKey, repeatJobKey) then
                    return currentDeduplicatedJobId
                end
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, currentDeduplicatedJobId)
                else
                    setDeduplicationKey(deduplicationKey, currentDeduplicatedJobId, deduplicationOpts)
                end
                rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
                    currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
                return currentDeduplicatedJobId
            else
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, jobId)
                else
                    setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                end
                return
            end
        else
            if deduplicationOpts['keepLastIfActive'] then
                deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'NX')
            else
                deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'PX', ttl, 'NX')
            end
        end
    else
        deduplicationKeyExists = not rcall('SET', deduplicationKey, jobId, 'NX')
    end
    if deduplicationKeyExists then
        local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
        if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
            jobId, deduplicationId, deduplicationOpts) then
            return
        end
        if storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
            deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
            parentKey, parentData, parentDependenciesKey, repeatJobKey) then
            return currentDeduplicatedJobId
        end
        rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
            currentDeduplicatedJobId, "deduplicationId", deduplicationId, "deduplicatedJobId", jobId)
        return currentDeduplicatedJobId
    end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
local function removeDelayedJob(delayedKey, deduplicationKey, eventsKey, maxEvents, currentDeduplicatedJobId,
    jobId, deduplicationId, prefix)
    if rcall("ZREM", delayedKey, currentDeduplicatedJobId) > 0 then
        removeJobKeys(prefix .. currentDeduplicatedJobId)
        rcall("XADD", eventsKey, "*", "event", "removed", "jobId", currentDeduplicatedJobId,
            "prev", "delayed")
        rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "deduplicated", "jobId",
            jobId, "deduplicationId", deduplicationId, "deduplicatedJobId", currentDeduplicatedJobId)
        return true
    end
    return false
end
local function deduplicateJob(deduplicationOpts, jobId, delayedKey, deduplicationKey, eventsKey, maxEvents,
    prefix, jobName, jobData, fullOpts, parentKey, parentData, parentDependenciesKey, repeatJobKey, timestamp)
    local deduplicationId = deduplicationOpts and deduplicationOpts['id']
    if deduplicationId then
        if deduplicationOpts['replace'] then
            local currentDeduplicatedJobId = rcall('GET', deduplicationKey)
            if currentDeduplicatedJobId then
                local isRemoved = removeDelayedJob(delayedKey, deduplicationKey, eventsKey, maxEvents,
                    currentDeduplicatedJobId, jobId, deduplicationId, prefix)
                if isRemoved then
                    -- Discard any pending next-job payload stored while the replaced
                    -- job was active, otherwise it would be resurrected when the
                    -- incoming job finalizes.
                    rcall('DEL', prefix .. "dn:" .. deduplicationId)
                    if deduplicationOpts['keepLastIfActive'] then
                        rcall('SET', deduplicationKey, jobId)
                    else
                        local ttl = deduplicationOpts['ttl']
                        if not deduplicationOpts['extend'] and ttl and ttl > 0 then
                            rcall('SET', deduplicationKey, jobId, 'KEEPTTL')
                        else
                            setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                        end
                    end
                    return
                else
                    if recoverStaleDeduplicationKey(deduplicationKey, prefix, currentDeduplicatedJobId,
                        jobId, deduplicationId, deduplicationOpts) then
                        return
                    end
                    storeDeduplicatedNextJob(deduplicationOpts, currentDeduplicatedJobId, prefix,
                        deduplicationId, jobName, jobData, fullOpts, eventsKey, maxEvents, jobId,
                        parentKey, parentData, parentDependenciesKey, repeatJobKey)
                    return currentDeduplicatedJobId
                end
            else
                if deduplicationOpts['keepLastIfActive'] then
                    rcall('SET', deduplicationKey, jobId)
                else
                    setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
                end
                return
            end
        else
            local currentDeduplicatedJobId = deduplicateJobWithoutReplace(deduplicationId, deduplicationOpts,
                jobId, deduplicationKey, eventsKey, maxEvents, prefix, jobName, jobData, fullOpts,
                parentKey, parentData, parentDependenciesKey, repeatJobKey)
            if currentDeduplicatedJobId and deduplicationOpts['reschedule'] and
                rcall('ZSCORE', delayedKey, currentDeduplicatedJobId) then
                local delay = tonumber(fullOpts['delay']) or 0
                rcall('HSET', prefix .. currentDeduplicatedJobId, 'delay', delay)
                addDelayedJob(currentDeduplicatedJobId, delayedKey, eventsKey, timestamp,
                    maxEvents, prefix .. 'marker', delay)
            end
            return currentDeduplicatedJobId
        end
    end
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to handle the case when job is duplicated.
]]
-- Includes
--[[
    This function is used to update the parent's dependencies if the job
    is already completed and about to be ignored. The parent must get its
    dependencies updated to avoid the parent job being stuck forever in 
    the waiting-children state.
    When "deferParentRelease" is true (flow inserts), the parent is *not*
    moved out of waiting-children here: the remaining children of the flow
    have not been inserted yet, so the parent would be released too early.
    Only the processed dependency is recorded; releasing the parent is
    validated by "releaseParentIfNoPendingDependencies" once the whole flow
    has been added.
]]
-- Includes
--[[
  Validate and move or add dependencies to parent.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized)
  if no pending dependencies.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized) if needed.
]]
-- Includes
--[[
  Move parent to a wait status (wait, prioritized or delayed)
]]
-- Includes
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    local parentWaitKey = parentQueueKey .. ":wait"
    local parentActiveKey = parentQueueKey .. ":active"
    local parentMetaKey = parentQueueKey .. ":meta"
    local parentMarkerKey = parentQueueKey .. ":marker"
    local jobAttributes = rcall("HMGET", parentKey, "priority", "delay")
    local priority = tonumber(jobAttributes[1]) or 0
    local delay = tonumber(jobAttributes[2]) or 0
    if delay > 0 then
        local delayedTimestamp = tonumber(timestamp) + delay
        local score = delayedTimestamp * 0x1000
        local parentDelayedKey = parentQueueKey .. ":delayed"
        rcall("ZADD", parentDelayedKey, score, parentId)
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "delayed", "jobId", parentId, "delay",
            delayedTimestamp)
        addDelayMarkerIfNeeded(parentMarkerKey, parentDelayedKey)
    else
        if priority == 0 then
            local isParentPausedOrMaxed =
                isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobInTargetList(parentWaitKey, parentMarkerKey, "RPUSH", isParentPausedOrMaxed, parentId)
        else
            local isPausedOrMaxed = isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobWithPriority(parentMarkerKey, parentQueueKey .. ":prioritized", priority, parentId,
                parentQueueKey .. ":pc", isPausedOrMaxed)
        end
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "waiting", "jobId", parentId, "prev",
            "waiting-children")
    end
end
local function moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  if rcall("EXISTS", parentKey) == 1 then
    local parentWaitingChildrenKey = parentQueueKey .. ":waiting-children"
    if rcall("ZSCORE", parentWaitingChildrenKey, parentId) then    
      rcall("ZREM", parentWaitingChildrenKey, parentId)
      moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    end
  end
end
local function moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey,
  parentId, timestamp)
  local doNotHavePendingDependencies = rcall("SCARD", parentDependenciesKey) == 0
  if doNotHavePendingDependencies then
    moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  end
end
local function updateParentDepsIfNeeded(parentKey, parentQueueKey, parentDependenciesKey,
  parentId, jobIdKey, returnvalue, timestamp )
  local processedSet = parentKey .. ":processed"
  rcall("HSET", processedSet, jobIdKey, returnvalue)
  moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey, parentId, timestamp)
end
local function updateExistingJobsParent(parentKey, parent, parentData,
                                        parentDependenciesKey, completedKey,
                                        jobIdKey, jobId, timestamp,
                                        deferParentRelease)
    if parentKey ~= nil then
        if rcall("ZSCORE", completedKey, jobId) then
            local returnvalue = rcall("HGET", jobIdKey, "returnvalue")
            if deferParentRelease then
                rcall("HSET", parentKey .. ":processed", jobIdKey, returnvalue)
            else
                updateParentDepsIfNeeded(parentKey, parent['queueKey'],
                                         parentDependenciesKey, parent['id'],
                                         jobIdKey, returnvalue, timestamp)
            end
        else
            if parentDependenciesKey ~= nil then
                rcall("SADD", parentDependenciesKey, jobIdKey)
            end
        end
        rcall("HMSET", jobIdKey, "parentKey", parentKey, "parent", parentData)
    end
end
local function handleDuplicatedJob(jobKey, jobId, currentParentKey, currentParent,
  parentData, parentDependenciesKey, completedKey, eventsKey, maxEvents, timestamp,
  deferParentRelease)
  local existedParentKey = rcall("HGET", jobKey, "parentKey")
  if not existedParentKey or existedParentKey == currentParentKey
     or rcall("EXISTS", existedParentKey) == 0 then
    updateExistingJobsParent(currentParentKey, currentParent, parentData,
      parentDependenciesKey, completedKey, jobKey,
      jobId, timestamp, deferParentRelease)
  else
    if currentParentKey ~= nil and currentParentKey ~= existedParentKey
      and (rcall("EXISTS", existedParentKey) == 1) then
      if deferParentRelease then
        rcall("HSET", currentParentKey, "flowAttachmentFailed", "1")
      end
      return -7
    end
  end
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event",
    "duplicated", "jobId", jobId)
  return jobId .. "" -- convert to string
end
--[[
  Function to store a job
]]
local function storeJob(eventsKey, jobIdKey, jobId, name, data, opts, timestamp,
                        parentKey, parentData, repeatJobKey)
    local jsonOpts = cjson.encode(opts)
    local delay = opts['delay'] or 0
    local priority = opts['priority'] or 0
    local debounceId = opts['de'] and opts['de']['id']
    local optionalValues = {}
    if parentKey ~= nil then
        table.insert(optionalValues, "parentKey")
        table.insert(optionalValues, parentKey)
        table.insert(optionalValues, "parent")
        table.insert(optionalValues, parentData)
    end
    if repeatJobKey then
        table.insert(optionalValues, "rjk")
        table.insert(optionalValues, repeatJobKey)
    end
    if debounceId then
        table.insert(optionalValues, "deid")
        table.insert(optionalValues, debounceId)
    end
    rcall("HMSET", jobIdKey, "name", name, "data", data, "opts", jsonOpts,
          "timestamp", timestamp, "delay", delay, "priority", priority,
          unpack(optionalValues))
    rcall("XADD", eventsKey, "*", "event", "added", "jobId", jobId, "name", name)
    return delay, priority
end
if parentKey ~= nil then
    if rcall("EXISTS", parentKey) ~= 1 then return -5 end
    parentData = cjson.encode(parent)
end
local jobCounter = rcall("INCR", KEYS[4])
local maxEvents = getOrSetMaxEvents(metaKey)
local parentDependenciesKey = args[6]
local timestamp = args[4]
if args[2] == "" then
    jobId = jobCounter .. "" -- convert to string
    jobIdKey = args[1] .. jobId
else
    jobId = args[2]
    jobIdKey = args[1] .. jobId
    if rcall("EXISTS", jobIdKey) == 1 then
        return handleDuplicatedJob(jobIdKey, jobId, parentKey, parent,
            parentData, parentDependenciesKey, KEYS[5], eventsKey,
            maxEvents, timestamp, deferParentRelease)
    end
end
local deduplicationJobId = deduplicateJob(opts['de'], jobId, KEYS[6],
  deduplicationKey, eventsKey, maxEvents, args[1], args[3], ARGV[2], opts,
  parentKey, parentData, parentDependenciesKey, repeatJobKey, timestamp)
if deduplicationJobId then
  return deduplicationJobId
end
-- Store the job.
storeJob(eventsKey, jobIdKey, jobId, args[3], ARGV[2], opts, timestamp,
        parentKey, parentData, repeatJobKey)
local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, activeKey)
-- LIFO or FIFO
local pushCmd = opts['lifo'] and 'RPUSH' or 'LPUSH'
addJobInTargetList(waitKey, KEYS[9], pushCmd, isPausedOrMaxed, jobId)
-- Emit waiting event
rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "waiting",
      "jobId", jobId)
-- Check if this job is a child of another job, if so add it to the parents dependencies
if parentDependenciesKey ~= nil then
    rcall("SADD", parentDependenciesKey, jobIdKey)
end
return jobId
`,keys:9},Hn={name:`changeDelay`,content:`--[[
  Change job delay when it is in delayed set.
  Input:
    KEYS[1] delayed key
    KEYS[2] meta key
    KEYS[3] marker key
    KEYS[4] events stream
    ARGV[1] delay
    ARGV[2] timestamp
    ARGV[3] the id of the job
    ARGV[4] job key
  Output:
    0 - OK
   -1 - Missing job.
   -3 - Job not in delayed set.
  Events:
    - delayed key.
]]
local rcall = redis.call
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Bake in the job id first 12 bits into the timestamp
  to guarantee correct execution order of delayed jobs
  (up to 4096 jobs per given timestamp or 4096 jobs apart per timestamp)
  WARNING: Jobs that are so far apart that they wrap around will cause FIFO to fail
]]
local function getDelayedScore(delayedKey, timestamp, delay)
  local delayedTimestamp = (delay > 0 and (tonumber(timestamp) + delay)) or tonumber(timestamp)
  local minScore = delayedTimestamp * 0x1000
  local maxScore = (delayedTimestamp + 1 ) * 0x1000 - 1
  local result = rcall("ZREVRANGEBYSCORE", delayedKey, maxScore,
    minScore, "WITHSCORES","LIMIT", 0, 1)
  if #result then
    local currentMaxScore = tonumber(result[2])
    if currentMaxScore ~= nil then
      if currentMaxScore >= maxScore then
        return maxScore, delayedTimestamp
      else
        return currentMaxScore + 1, delayedTimestamp
      end
    end
  end
  return minScore, delayedTimestamp
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
if rcall("EXISTS", ARGV[4]) == 1 then
  local jobId = ARGV[3]
  local delay = tonumber(ARGV[1])
  local score, delayedTimestamp = getDelayedScore(KEYS[1], ARGV[2], delay)
  local numRemovedElements = rcall("ZREM", KEYS[1], jobId)
  if numRemovedElements < 1 then
    return -3
  end
  rcall("HSET", ARGV[4], "delay", delay)
  rcall("ZADD", KEYS[1], score, jobId)
  local maxEvents = getOrSetMaxEvents(KEYS[2])
  rcall("XADD", KEYS[4], "MAXLEN", "~", maxEvents, "*", "event", "delayed",
    "jobId", jobId, "delay", delayedTimestamp)
  -- mark that a delayed job is available
  addDelayMarkerIfNeeded(KEYS[3], KEYS[1])
  return 0
else
  return -1
end`,keys:4},Un={name:`changePriority`,content:`--[[
  Change job priority
  Input:
    KEYS[1] 'wait',
    KEYS[2] 'paused'
    KEYS[3] 'meta'
    KEYS[4] 'prioritized'
    KEYS[5] 'active'
    KEYS[6] 'pc' priority counter
    KEYS[7] 'marker'
    ARGV[1] priority value
    ARGV[2] prefix key
    ARGV[3] job id
    ARGV[4] lifo
    Output:
       0  - OK
      -1  - Missing job
]]
local jobId = ARGV[3]
local jobKey = ARGV[2] .. jobId
local priority = tonumber(ARGV[1])
local rcall = redis.call
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
--[[
  Function to push back job considering priority in front of same prioritized jobs.
]]
local function pushBackJobWithPriority(prioritizedKey, priority, jobId)
  -- in order to put it at front of same prioritized jobs
  -- we consider prioritized counter as 0
  local score = priority * 0x100000000
  rcall("ZADD", prioritizedKey, score, jobId)
end
local function reAddJobWithNewPriority( prioritizedKey, markerKey, waitKey,
    priorityCounter, lifo, priority, jobId, isPausedOrMaxed)
    if priority == 0 then
        local pushCmd = lifo and 'RPUSH' or 'LPUSH'
        addJobInTargetList(waitKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
    else
        if lifo then
            pushBackJobWithPriority(prioritizedKey, priority, jobId)
        else
            addJobWithPriority(markerKey, prioritizedKey, priority, jobId,
                priorityCounter, isPausedOrMaxed)
        end
    end
end
if rcall("EXISTS", jobKey) == 1 then
    local metaKey = KEYS[3]
    local activeKey = KEYS[5]
    local waitKey = KEYS[1]
    local pausedKey = KEYS[2]
    local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, activeKey)
    local prioritizedKey = KEYS[4]
    local priorityCounterKey = KEYS[6]
    local markerKey = KEYS[7]
    -- Re-add with the new priority
    if rcall("ZREM", prioritizedKey, jobId) > 0 then
        reAddJobWithNewPriority( prioritizedKey, markerKey, waitKey,
            priorityCounterKey, ARGV[4] == '1', priority, jobId, isPausedOrMaxed)
    elseif rcall("LREM", waitKey, -1, jobId) > 0 then
        reAddJobWithNewPriority( prioritizedKey, markerKey, waitKey,
            priorityCounterKey, ARGV[4] == '1', priority, jobId, isPausedOrMaxed)
    end
    rcall("HSET", jobKey, "priority", priority)
    return 0
else
    return -1
end
`,keys:7},Wn={name:`cleanJobsInSet`,content:`--[[
  Remove jobs from the specific set.
  Input:
    KEYS[1]  set key,
    KEYS[2]  events stream key
    KEYS[3]  repeat key
    ARGV[1]  jobKey prefix
    ARGV[2]  timestamp
    ARGV[3]  limit the number of jobs to be removed. 0 is unlimited
    ARGV[4]  set name, can be any of 'wait', 'active', 'paused', 'delayed', 'completed', or 'failed'
]]
local rcall = redis.call
local repeatKey = KEYS[3]
local rangeStart = 0
local rangeEnd = -1
local limit = tonumber(ARGV[3])
-- If we're only deleting _n_ items, avoid retrieving all items
-- for faster performance
--
-- Start from the tail of the list, since that's where oldest elements
-- are generally added for FIFO lists
if limit > 0 then
  rangeStart = -1 - limit + 1
  rangeEnd = -1
end
-- Includes
--[[
  Function to clean job list.
  Returns jobIds and deleted count number.
]]
-- Includes
--[[
  Function to get the latest saved timestamp.
]]
local function getTimestamp(jobKey, attributes)
  if #attributes == 1 then
    return rcall("HGET", jobKey, attributes[1])
  end
  local jobTs
  for _, ts in ipairs(rcall("HMGET", jobKey, unpack(attributes))) do
    if (ts) then
      jobTs = ts
      break
    end
  end
  return jobTs
end
--[[
  Function to check if the job belongs to a job scheduler and
  current delayed job matches with jobId
]]
local function isJobSchedulerJob(jobId, jobKey, jobSchedulersKey)
  local repeatJobKey = rcall("HGET", jobKey, "rjk")
  if repeatJobKey  then
    local prevMillis = rcall("ZSCORE", jobSchedulersKey, repeatJobKey)
    if prevMillis then
      local currentDelayedJobId = "repeat:" .. repeatJobKey .. ":" .. prevMillis
      return jobId == currentDelayedJobId
    end
  end
  return false
end
--[[
  Function to remove job.
]]
-- Includes
--[[
  Function to remove deduplication key if needed
  when a job is being removed.
]]
local function removeDeduplicationKeyIfNeededOnRemoval(prefixKey,
  jobId, deduplicationId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local currentJobId = rcall('GET', deduplicationKey)
    if currentJobId and currentJobId == jobId then
      rcall("DEL", deduplicationKey)
      -- Also clean up any pending dedup-next data for this dedup ID
      rcall("DEL", prefixKey .. "dn:" .. deduplicationId)
      return 1
    end
  end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
--[[
  Check if this job has a parent. If so we will just remove it from
  the parent child list, but if it is the last child we should move the parent to "wait/paused"
  which requires code from "moveToFinished"
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Functions to destructure job key.
  Just a bit of warning, these functions may be a bit slow and affect performance significantly.
]]
local getJobIdFromKey = function (jobKey)
  return string.match(jobKey, ".*:(.*)")
end
local getJobKeyPrefix = function (jobKey, jobId)
  return string.sub(jobKey, 0, #jobKey - #jobId)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function _moveParentToWait(parentPrefix, parentId, emitEvent)
  local isPausedOrMaxed =
    isQueuePausedOrMaxed(parentPrefix .. "meta", parentPrefix .. "active")
  addJobInTargetList(parentPrefix .. "wait", parentPrefix .. "marker", "RPUSH", isPausedOrMaxed, parentId)
  if emitEvent then
    local parentEventStream = parentPrefix .. "events"
    rcall("XADD", parentEventStream, "*", "event", "waiting", "jobId", parentId, "prev", "waiting-children")
  end
end
local function removeParentDependencyKey(jobKey, hard, parentKey, baseKey)
  if parentKey then
    local parentDependenciesKey = parentKey .. ":dependencies"
    local result = rcall("SREM", parentDependenciesKey, jobKey)
    if result > 0 then
      local pendingDependencies = rcall("SCARD", parentDependenciesKey)
      if pendingDependencies == 0 then
        local parentId = getJobIdFromKey(parentKey)
        local parentPrefix = getJobKeyPrefix(parentKey, parentId)
        local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
        if numRemovedElements == 1 then
          if hard then -- remove parent in same queue
            if parentPrefix == baseKey then
              local parentDeduplicationId = rcall("HGET", parentKey, "deid")
              removeParentDependencyKey(parentKey, hard, nil, baseKey)
              removeJobKeys(parentKey)
              removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
            else
              _moveParentToWait(parentPrefix, parentId)
            end
          else
            _moveParentToWait(parentPrefix, parentId, true)
          end
        end
      end
      return true
    end
  else
    local missedParentKey = rcall("HGET", jobKey, "parentKey")
    if( (type(missedParentKey) == "string") and missedParentKey ~= ""
      and (rcall("EXISTS", missedParentKey) == 1)) then
      local parentDependenciesKey = missedParentKey .. ":dependencies"
      local result = rcall("SREM", parentDependenciesKey, jobKey)
      if result > 0 then
        local pendingDependencies = rcall("SCARD", parentDependenciesKey)
        if pendingDependencies == 0 then
          local parentId = getJobIdFromKey(missedParentKey)
          local parentPrefix = getJobKeyPrefix(missedParentKey, parentId)
          local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
          if numRemovedElements == 1 then
            if hard then
              if parentPrefix == baseKey then
                local parentDeduplicationId = rcall("HGET", missedParentKey, "deid")
                removeParentDependencyKey(missedParentKey, hard, nil, baseKey)
                removeJobKeys(missedParentKey)
                removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
              else
                _moveParentToWait(parentPrefix, parentId)
              end
            else
              _moveParentToWait(parentPrefix, parentId, true)
            end
          end
        end
        return true
      end
    end
  end
  return false
end
local function removeJob(jobId, hard, baseKey, shouldRemoveDeduplicationKey)
  local jobKey = baseKey .. jobId
  removeParentDependencyKey(jobKey, hard, nil, baseKey)
  if shouldRemoveDeduplicationKey then
    local deduplicationId = rcall("HGET", jobKey, "deid")
    removeDeduplicationKeyIfNeededOnRemoval(baseKey, jobId, deduplicationId)
  end
  removeJobKeys(jobKey)
end
local function cleanList(listKey, jobKeyPrefix, rangeStart, rangeEnd,
  timestamp, isWaiting, jobSchedulersKey)
  local jobs = rcall("LRANGE", listKey, rangeStart, rangeEnd)
  local deleted = {}
  local deletedCount = 0
  local jobTS
  local deletionMarker = ''
  local jobIdsLen = #jobs
  for i, job in ipairs(jobs) do
    if limit > 0 and deletedCount >= limit then
      break
    end
    local jobKey = jobKeyPrefix .. job
    if (isWaiting or rcall("EXISTS", jobKey .. ":lock") == 0) and
      not isJobSchedulerJob(job, jobKey, jobSchedulersKey) then
      -- Find the right timestamp of the job to compare to maxTimestamp:
      -- * finishedOn says when the job was completed, but it isn't set unless the job has actually completed
      -- * processedOn represents when the job was last attempted, but it doesn't get populated until
      --   the job is first tried
      -- * timestamp is the original job submission time
      -- Fetch all three of these (in that order) and use the first one that is set so that we'll leave jobs
      -- that have been active within the grace period:
      jobTS = getTimestamp(jobKey, {"finishedOn", "processedOn", "timestamp"})
      if (not jobTS or jobTS <= timestamp) then
        -- replace the entry with a deletion marker; the actual deletion will
        -- occur at the end of the script
        rcall("LSET", listKey, rangeEnd - jobIdsLen + i, deletionMarker)
        removeJob(job, true, jobKeyPrefix, true --[[remove debounce key]])
        deletedCount = deletedCount + 1
        table.insert(deleted, job)
      end
    end
  end
  rcall("LREM", listKey, 0, deletionMarker)
  return {deleted, deletedCount}
end
--[[
  Function to clean job set.
  Returns jobIds and deleted count number.
]] 
-- Includes
--[[
  Function to loop in batches.
  Just a bit of warning, some commands as ZREM
  could receive a maximum of 7000 parameters per call.
]]
local function batches(n, batchSize)
  local i = 0
  return function()
    local from = i * batchSize + 1
    i = i + 1
    if (from <= n) then
      local to = math.min(from + batchSize - 1, n)
      return from, to
    end
  end
end
--[[
  We use ZRANGEBYSCORE to make the case where we're deleting a limited number
  of items in a sorted set only run a single iteration. If we simply used
  ZRANGE, we may take a long time traversing through jobs that are within the
  grace period.
]]
local function getJobsInZset(zsetKey, rangeEnd, limit)
  if limit > 0 then
    return rcall("ZRANGEBYSCORE", zsetKey, 0, rangeEnd, "LIMIT", 0, limit)
  else
    return rcall("ZRANGEBYSCORE", zsetKey, 0, rangeEnd)
  end
end
local function cleanSet(
    setKey,
    jobKeyPrefix,
    rangeEnd,
    timestamp,
    limit,
    attributes,
    isFinished,
    jobSchedulersKey)
    local jobs = getJobsInZset(setKey, rangeEnd, limit)
    local deleted = {}
    local deletedCount = 0
    local jobTS
    for i, job in ipairs(jobs) do
        if limit > 0 and deletedCount >= limit then
            break
        end
        local jobKey = jobKeyPrefix .. job
        -- Extract a Job Scheduler Id from jobId ("repeat:job-scheduler-id:millis") 
        -- and check if it is in the scheduled jobs
        if not (jobSchedulersKey and isJobSchedulerJob(job, jobKey, jobSchedulersKey)) then
            if isFinished then
                removeJob(job, true, jobKeyPrefix, true --[[remove debounce key]] )
                deletedCount = deletedCount + 1
                table.insert(deleted, job)
            else
                -- * finishedOn says when the job was completed, but it isn't set unless the job has actually completed
                jobTS = getTimestamp(jobKey, attributes)
                if (not jobTS or jobTS <= timestamp) then
                    removeJob(job, true, jobKeyPrefix, true --[[remove debounce key]] )
                    deletedCount = deletedCount + 1
                    table.insert(deleted, job)
                end
            end
        end
    end
    if (#deleted > 0) then
        for from, to in batches(#deleted, 7000) do
            rcall("ZREM", setKey, unpack(deleted, from, to))
        end
    end
    return {deleted, deletedCount}
end
local result
if ARGV[4] == "active" then
  result = cleanList(KEYS[1], ARGV[1], rangeStart, rangeEnd, ARGV[2], false --[[ hasFinished ]],
                      repeatKey)
elseif ARGV[4] == "delayed" then
  rangeEnd = "+inf"
  result = cleanSet(KEYS[1], ARGV[1], rangeEnd, ARGV[2], limit,
                    {"processedOn", "timestamp"}, false  --[[ hasFinished ]], repeatKey)
elseif ARGV[4] == "prioritized" then
  rangeEnd = "+inf"
  result = cleanSet(KEYS[1], ARGV[1], rangeEnd, ARGV[2], limit,
                    {"timestamp"}, false  --[[ hasFinished ]], repeatKey)
elseif ARGV[4] == "wait" or ARGV[4] == "paused" then
  result = cleanList(KEYS[1], ARGV[1], rangeStart, rangeEnd, ARGV[2], true --[[ hasFinished ]],
                      repeatKey)
else
  rangeEnd = ARGV[2]
  -- No need to pass repeat key as in that moment job won't be related to a job scheduler
  result = cleanSet(KEYS[1], ARGV[1], rangeEnd, ARGV[2], limit,
                    {"finishedOn"}, true  --[[ hasFinished ]])
end
rcall("XADD", KEYS[2], "*", "event", "cleaned", "count", result[2])
return result[1]
`,keys:3},Gn={name:`drain`,content:`--[[
  Drains the queue, removes all jobs that are waiting
  or delayed, but not active, completed or failed
  Input:
    KEYS[1] 'wait',
    KEYS[2] 'paused'
    KEYS[3] 'delayed'
    KEYS[4] 'prioritized'
    KEYS[5] 'jobschedulers' (repeat)
    ARGV[1]  queue key prefix
    ARGV[2]  should clean delayed jobs
]]
local rcall = redis.call
local queueBaseKey = ARGV[1]
--[[
  Functions to remove jobs.
]]
-- Includes
--[[
  Function to filter out jobs to ignore from a table.
]]
local function filterOutJobsToIgnore(jobs, jobsToIgnore)
  local filteredJobs = {}
  for i = 1, #jobs do
    if not jobsToIgnore[jobs[i]] then
      table.insert(filteredJobs, jobs[i])
    end
  end
  return filteredJobs
end
--[[
  Functions to remove jobs.
]]
-- Includes
--[[
  Function to remove job.
]]
-- Includes
--[[
  Function to remove deduplication key if needed
  when a job is being removed.
]]
local function removeDeduplicationKeyIfNeededOnRemoval(prefixKey,
  jobId, deduplicationId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local currentJobId = rcall('GET', deduplicationKey)
    if currentJobId and currentJobId == jobId then
      rcall("DEL", deduplicationKey)
      -- Also clean up any pending dedup-next data for this dedup ID
      rcall("DEL", prefixKey .. "dn:" .. deduplicationId)
      return 1
    end
  end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
--[[
  Check if this job has a parent. If so we will just remove it from
  the parent child list, but if it is the last child we should move the parent to "wait/paused"
  which requires code from "moveToFinished"
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Functions to destructure job key.
  Just a bit of warning, these functions may be a bit slow and affect performance significantly.
]]
local getJobIdFromKey = function (jobKey)
  return string.match(jobKey, ".*:(.*)")
end
local getJobKeyPrefix = function (jobKey, jobId)
  return string.sub(jobKey, 0, #jobKey - #jobId)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function _moveParentToWait(parentPrefix, parentId, emitEvent)
  local isPausedOrMaxed =
    isQueuePausedOrMaxed(parentPrefix .. "meta", parentPrefix .. "active")
  addJobInTargetList(parentPrefix .. "wait", parentPrefix .. "marker", "RPUSH", isPausedOrMaxed, parentId)
  if emitEvent then
    local parentEventStream = parentPrefix .. "events"
    rcall("XADD", parentEventStream, "*", "event", "waiting", "jobId", parentId, "prev", "waiting-children")
  end
end
local function removeParentDependencyKey(jobKey, hard, parentKey, baseKey)
  if parentKey then
    local parentDependenciesKey = parentKey .. ":dependencies"
    local result = rcall("SREM", parentDependenciesKey, jobKey)
    if result > 0 then
      local pendingDependencies = rcall("SCARD", parentDependenciesKey)
      if pendingDependencies == 0 then
        local parentId = getJobIdFromKey(parentKey)
        local parentPrefix = getJobKeyPrefix(parentKey, parentId)
        local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
        if numRemovedElements == 1 then
          if hard then -- remove parent in same queue
            if parentPrefix == baseKey then
              local parentDeduplicationId = rcall("HGET", parentKey, "deid")
              removeParentDependencyKey(parentKey, hard, nil, baseKey)
              removeJobKeys(parentKey)
              removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
            else
              _moveParentToWait(parentPrefix, parentId)
            end
          else
            _moveParentToWait(parentPrefix, parentId, true)
          end
        end
      end
      return true
    end
  else
    local missedParentKey = rcall("HGET", jobKey, "parentKey")
    if( (type(missedParentKey) == "string") and missedParentKey ~= ""
      and (rcall("EXISTS", missedParentKey) == 1)) then
      local parentDependenciesKey = missedParentKey .. ":dependencies"
      local result = rcall("SREM", parentDependenciesKey, jobKey)
      if result > 0 then
        local pendingDependencies = rcall("SCARD", parentDependenciesKey)
        if pendingDependencies == 0 then
          local parentId = getJobIdFromKey(missedParentKey)
          local parentPrefix = getJobKeyPrefix(missedParentKey, parentId)
          local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
          if numRemovedElements == 1 then
            if hard then
              if parentPrefix == baseKey then
                local parentDeduplicationId = rcall("HGET", missedParentKey, "deid")
                removeParentDependencyKey(missedParentKey, hard, nil, baseKey)
                removeJobKeys(missedParentKey)
                removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
              else
                _moveParentToWait(parentPrefix, parentId)
              end
            else
              _moveParentToWait(parentPrefix, parentId, true)
            end
          end
        end
        return true
      end
    end
  end
  return false
end
local function removeJob(jobId, hard, baseKey, shouldRemoveDeduplicationKey)
  local jobKey = baseKey .. jobId
  removeParentDependencyKey(jobKey, hard, nil, baseKey)
  if shouldRemoveDeduplicationKey then
    local deduplicationId = rcall("HGET", jobKey, "deid")
    removeDeduplicationKeyIfNeededOnRemoval(baseKey, jobId, deduplicationId)
  end
  removeJobKeys(jobKey)
end
local function removeJobs(keys, hard, baseKey, max)
  for i, key in ipairs(keys) do
    removeJob(key, hard, baseKey, true --[[remove debounce key]])
  end
  return max - #keys
end
local function getListItems(keyName, max)
  return rcall('LRANGE', keyName, 0, max - 1)
end
local function removeListJobs(keyName, hard, baseKey, max, jobsToIgnore)
  local jobs = getListItems(keyName, max)
  if jobsToIgnore then
    jobs = filterOutJobsToIgnore(jobs, jobsToIgnore)
  end
  local count = removeJobs(jobs, hard, baseKey, max)
  rcall("LTRIM", keyName, #jobs, -1)
  return count
end
-- Includes
--[[
  Function to loop in batches.
  Just a bit of warning, some commands as ZREM
  could receive a maximum of 7000 parameters per call.
]]
local function batches(n, batchSize)
  local i = 0
  return function()
    local from = i * batchSize + 1
    i = i + 1
    if (from <= n) then
      local to = math.min(from + batchSize - 1, n)
      return from, to
    end
  end
end
--[[
  Function to get ZSet items.
]]
local function getZSetItems(keyName, max)
  return rcall('ZRANGE', keyName, 0, max - 1)
end
local function removeZSetJobs(keyName, hard, baseKey, max, jobsToIgnore)
  local jobs = getZSetItems(keyName, max)
  if jobsToIgnore then
    jobs = filterOutJobsToIgnore(jobs, jobsToIgnore)
  end
  local count = removeJobs(jobs, hard, baseKey, max)
  if(#jobs > 0) then
    for from, to in batches(#jobs, 7000) do
      rcall("ZREM", keyName, unpack(jobs, from, to))
    end
  end
  return count
end
-- We must not remove delayed jobs if they are associated to a job scheduler.
local scheduledJobs = {}
local jobSchedulers = rcall("ZRANGE", KEYS[5], 0, -1, "WITHSCORES")
-- For every job scheduler, get the current delayed job id.
for i = 1, #jobSchedulers, 2 do
    local jobSchedulerId = jobSchedulers[i]
    local jobSchedulerMillis = jobSchedulers[i + 1]
    local delayedJobId = "repeat:" .. jobSchedulerId .. ":" .. jobSchedulerMillis
    scheduledJobs[delayedJobId] = true
end
removeListJobs(KEYS[1], true, queueBaseKey, 0, scheduledJobs) -- wait
removeListJobs(KEYS[2], true, queueBaseKey, 0, scheduledJobs) -- paused
if ARGV[2] == "1" then
  removeZSetJobs(KEYS[3], true, queueBaseKey, 0, scheduledJobs) -- delayed
end
removeZSetJobs(KEYS[4], true, queueBaseKey, 0, scheduledJobs) -- prioritized
`,keys:5},Kn={name:`extendLock`,content:`--[[
  Extend lock and removes the job from the stalled set.
  Input:
    KEYS[1] 'lock',
    KEYS[2] 'stalled'
    ARGV[1]  token
    ARGV[2]  lock duration in milliseconds
    ARGV[3]  jobid
  Output:
    "1" if lock extended successfully.
]]
local rcall = redis.call
if rcall("GET", KEYS[1]) == ARGV[1] then
  --   if rcall("SET", KEYS[1], ARGV[1], "PX", ARGV[2], "XX") then
  if rcall("SET", KEYS[1], ARGV[1], "PX", ARGV[2]) then
    rcall("SREM", KEYS[2], ARGV[3])
    return 1
  end
end
return 0
`,keys:2},qn={name:`extendLocks`,content:`--[[
  Extend locks for multiple jobs and remove them from the stalled set if successful.
  Return the list of job IDs for which the operation failed.
  KEYS[1] = stalled key
  ARGV[1] = baseKey
  ARGV[2] = tokens
  ARGV[3] = jobIds
  ARGV[4] = lockDuration (ms)
  Output:
    An array of failed job IDs. If empty, all succeeded.
]]
local rcall = redis.call
local stalledKey = KEYS[1]
local baseKey = ARGV[1]
local tokens = cmsgpack.unpack(ARGV[2])
local jobIds = cmsgpack.unpack(ARGV[3])
local lockDuration = ARGV[4]
local jobCount = #jobIds
local failedJobs = {}
for i = 1, jobCount, 1 do
    local lockKey = baseKey .. jobIds[i] .. ':lock'
    local jobId = jobIds[i]
    local token = tokens[i]
    local currentToken = rcall("GET", lockKey)
    if currentToken then
        if currentToken == token then
            local setResult = rcall("SET", lockKey, token, "PX", lockDuration)
            if setResult then
                rcall("SREM", stalledKey, jobId)
            else
                table.insert(failedJobs, jobId)
            end
        else
            table.insert(failedJobs, jobId)
        end
    else
        table.insert(failedJobs, jobId)
    end
end
return failedJobs
`,keys:1},Jn={name:`getCounts`,content:`--[[
  Get counts per provided states
    Input:
      KEYS[1]    'prefix'
      ARGV[1]    optional delayed timestamp cutoff (milliseconds)
      ARGV[...]  types (starts at 1 when no cutoff is provided)
]]
local rcall = redis.call;
local prefix = KEYS[1]
local results = {}
local delayedTimestamp = tonumber(ARGV[1])
local firstType = delayedTimestamp and 2 or 1
for i = firstType, #ARGV do
  local stateKey = prefix .. ARGV[i]
  if ARGV[i] == "wait" or ARGV[i] == "paused" then
    -- Markers in waitlist DEPRECATED in v5: Remove in v6.
    local marker = rcall("LINDEX", stateKey, -1)
    if marker and string.sub(marker, 1, 2) == "0:" then
      local count = rcall("LLEN", stateKey)
      if count > 1 then
        rcall("RPOP", stateKey)
        results[#results+1] = count-1
      else
        results[#results+1] = 0
      end
    else
      results[#results+1] = rcall("LLEN", stateKey)
    end
  elseif ARGV[i] == "active" then
    results[#results+1] = rcall("LLEN", stateKey)
  elseif ARGV[i] == "delayed" and delayedTimestamp then
    -- The low 12 score bits order jobs within a millisecond. Subtracting one
    -- excludes every job scheduled at the cutoff timestamp or later.
    results[#results+1] = rcall("ZCOUNT", stateKey, "-inf", delayedTimestamp * 0x1000 - 1)
  else
    results[#results+1] = rcall("ZCARD", stateKey)
  end
end
return results
`,keys:1},Yn={name:`getCountsPerPriority`,content:`--[[
  Get counts per provided states
    Input:
      KEYS[1] wait key
      KEYS[2] prioritized key
      ARGV[1...] priorities
]]
local rcall = redis.call
local results = {}
local waitKey = KEYS[1]
local prioritizedKey = KEYS[2]
for i = 1, #ARGV do
  local priority = tonumber(ARGV[i])
  if priority == 0 then
    results[#results+1] = rcall("LLEN", waitKey)
  else
    results[#results+1] = rcall("ZCOUNT", prioritizedKey,
      priority * 0x100000000, (priority + 1)  * 0x100000000 - 1)
  end
end
return results
`,keys:2},Xn={name:`getDependencyCounts`,content:`--[[
  Get counts per child states
    Input:
      KEYS[1]    processed key
      KEYS[2]    unprocessed key
      KEYS[3]    ignored key
      KEYS[4]    failed key
      ARGV[1...] types
]]
local rcall = redis.call;
local processedKey = KEYS[1]
local unprocessedKey = KEYS[2]
local ignoredKey = KEYS[3]
local failedKey = KEYS[4]
local results = {}
for i = 1, #ARGV do
  if ARGV[i] == "processed" then
    results[#results+1] = rcall("HLEN", processedKey)
  elseif ARGV[i] == "unprocessed" then
    results[#results+1] = rcall("SCARD", unprocessedKey)
  elseif ARGV[i] == "ignored" then
    results[#results+1] = rcall("HLEN", ignoredKey)
  else
    results[#results+1] = rcall("ZCARD", failedKey)
  end
end
return results
`,keys:4},Zn={name:`getJobScheduler`,content:`--[[
  Get job scheduler record.
  Input:
    KEYS[1] 'repeat' key
    ARGV[1] id
]]
local rcall = redis.call
local jobSchedulerKey = KEYS[1] .. ":" .. ARGV[1]
local score = rcall("ZSCORE", KEYS[1], ARGV[1])
if score then
  return {rcall("HGETALL", jobSchedulerKey), score} -- get job data
end
return {nil, nil}
`,keys:1},Qn={name:`getJobs`,content:`--[[
  Get jobs (id + data) for the provided states.
  Job ids and their hashes are read in the same script so that ids whose hash
  disappears after the id is read (but before the job is loaded) do not appear
  in the result set. Ids without a job hash (for example the deprecated wait
  list marker entry stored in the list) are skipped. For bounded ranges the
  script iterates forward using the range offset as a cursor to backfill
  skipped ids, preserving the requested page size when possible.
    Input:
      KEYS[1]    'prefix'
      ARGV[1]    start
      ARGV[2]    end
      ARGV[3]    asc ('1' | '0')
      ARGV[4]    max iterations (backfill bound)
      ARGV[5...] types
    Output:
      results grouped per requested type; each entry is a
      {jobId, {field, value, ...}} tuple
]]
local rcall = redis.call
local prefix = KEYS[1]
local rangeStart = tonumber(ARGV[1])
local rangeEnd = tonumber(ARGV[2])
local asc = ARGV[3] == "1"
local max_iterations = tonumber(ARGV[4])
local results = {}
local function isListType(stateType)
  return stateType == "wait" or stateType == "paused" or stateType == "active"
end
-- Fetch a slice of ids for the given state respecting the requested order.
local function fetchIds(stateKey, stateType, sliceStart, sliceEnd, listLength)
  if isListType(stateType) then
    if asc then
      local modifiedRangeStart
      local modifiedRangeEnd
      if sliceStart == -1 then
        modifiedRangeStart = 0
      else
        modifiedRangeStart = -(sliceStart + 1)
      end
      if sliceEnd == -1 then
        modifiedRangeEnd = 0
      else
        modifiedRangeEnd = -(sliceEnd + 1)
      end
      -- Ascending list slices use negative indexes. When the whole window is
      -- beyond the list length Redis clamps both indexes to 0 and LRANGE would
      -- return the head element, so guard against out-of-range slices with LLEN.
      if listLength ~= nil and sliceStart >= 0 and sliceEnd >= 0 and sliceStart >= listLength then
        return {}
      end
      local ids = rcall("LRANGE", stateKey, modifiedRangeEnd, modifiedRangeStart)
      local reversed = {}
      for i = #ids, 1, -1 do
        reversed[#reversed + 1] = ids[i]
      end
      return reversed
    else
      return rcall("LRANGE", stateKey, sliceStart, sliceEnd)
    end
  else
    if asc then
      return rcall("ZRANGE", stateKey, sliceStart, sliceEnd)
    else
      return rcall("ZREVRANGE", stateKey, sliceStart, sliceEnd)
    end
  end
end
-- Fetch the job hash for an id and append it when present.
local function appendJob(entries, jobId)
  local jobData = rcall("HGETALL", prefix .. jobId)
  if #jobData > 0 then
    entries[#entries + 1] = {jobId, jobData}
  end
end
local function cleanupDeprecatedMarker(stateKey, stateType)
  if stateType == "wait" or stateType == "paused" then
    local marker = rcall("LINDEX", stateKey, -1)
    if marker and string.sub(marker, 1, 2) == "0:" then
      local count = rcall("LLEN", stateKey)
      if count > 1 then
        rcall("RPOP", stateKey)
        return count - 1
      end
      return 0
    end
  end
end
local function collectJobs(stateKey, stateType)
  local entries = {}
  local listLength
  local cleanedListLength = cleanupDeprecatedMarker(stateKey, stateType)
  if asc and isListType(stateType) and rangeStart >= 0 and rangeEnd >= 0 then
    if cleanedListLength ~= nil then
      listLength = cleanedListLength
    else
      listLength = rcall("LLEN", stateKey)
    end
  end
  -- Unbounded or negative ranges: fetch the exact window and skip missing ids.
  if rangeStart < 0 or rangeEnd < 0 then
    local ids = fetchIds(stateKey, stateType, rangeStart, rangeEnd, listLength)
    for i = 1, #ids do
      appendJob(entries, ids[i])
    end
    return entries
  end
  -- Bounded range: iterate forward to backfill skipped ids.
  local needed = rangeEnd - rangeStart + 1
  local cursor = rangeStart
  local iterations = 0
  while #entries < needed and iterations < max_iterations do
    local ids = fetchIds(stateKey, stateType, cursor, cursor + needed - 1, listLength)
    if #ids == 0 then
      break
    end
    for i = 1, #ids do
      if #entries >= needed then
        break
      end
      appendJob(entries, ids[i])
    end
    cursor = cursor + #ids
    iterations = iterations + 1
  end
  return entries
end
for i = 5, #ARGV do
  local stateType = ARGV[i]
  local stateKey = prefix .. stateType
  results[#results + 1] = collectJobs(stateKey, stateType)
end
return results
`,keys:1},$n={name:`getMetrics`,content:`--[[
  Get metrics
  Input:
    KEYS[1] 'metrics' key
    KEYS[2] 'metrics data' key
    ARGV[1] start index
    ARGV[2] end index
]]
local rcall = redis.call;
local metricsKey = KEYS[1]
local dataKey = KEYS[2]
local metrics = rcall("HMGET", metricsKey, "count", "prevTS", "prevCount")
local data = rcall("LRANGE", dataKey, tonumber(ARGV[1]), tonumber(ARGV[2]))
local numPoints = rcall("LLEN", dataKey)
return {metrics, data, numPoints}
`,keys:2},er={name:`getRanges`,content:`--[[
  Get job ids per provided states
    Input:
      KEYS[1]    'prefix'
      ARGV[1]    start
      ARGV[2]    end
      ARGV[3]    asc
      ARGV[4...] types
]]
local rcall = redis.call
local prefix = KEYS[1]
local rangeStart = tonumber(ARGV[1])
local rangeEnd = tonumber(ARGV[2])
local asc = ARGV[3]
local results = {}
local function getRangeInList(listKey, asc, rangeStart, rangeEnd, results)
  if asc == "1" then
    local modifiedRangeStart
    local modifiedRangeEnd
    if rangeStart == -1 then
      modifiedRangeStart = 0
    else
      modifiedRangeStart = -(rangeStart + 1)
    end
    if rangeEnd == -1 then
      modifiedRangeEnd = 0
    else
      modifiedRangeEnd = -(rangeEnd + 1)
    end
    results[#results+1] = rcall("LRANGE", listKey,
      modifiedRangeEnd,
      modifiedRangeStart)
  else
    results[#results+1] = rcall("LRANGE", listKey, rangeStart, rangeEnd)
  end
end
for i = 4, #ARGV do
  local stateKey = prefix .. ARGV[i]
  if ARGV[i] == "wait" or ARGV[i] == "paused" then
    -- Markers in waitlist DEPRECATED in v5: Remove in v6.
    local marker = rcall("LINDEX", stateKey, -1)
    if marker and string.sub(marker, 1, 2) == "0:" then
      local count = rcall("LLEN", stateKey)
      if count > 1 then
        rcall("RPOP", stateKey)
        getRangeInList(stateKey, asc, rangeStart, rangeEnd, results)
      else
        results[#results+1] = {}
      end
    else
      getRangeInList(stateKey, asc, rangeStart, rangeEnd, results)
    end
  elseif ARGV[i] == "active" then
    getRangeInList(stateKey, asc, rangeStart, rangeEnd, results)
  else
    if asc == "1" then
      results[#results+1] = rcall("ZRANGE", stateKey, rangeStart, rangeEnd)
    else
      results[#results+1] = rcall("ZREVRANGE", stateKey, rangeStart, rangeEnd)
    end
  end
end
return results
`,keys:1},tr={name:`getRateLimitTtl`,content:`--[[
  Get rate limit ttl
    Input:
      KEYS[1] 'limiter'
      KEYS[2] 'meta'
      ARGV[1] maxJobs
]]
local rcall = redis.call
-- Includes
--[[
  Function to get current rate limit ttl.
]]
local function getRateLimitTTL(maxJobs, rateLimiterKey)
  if maxJobs and maxJobs <= tonumber(rcall("GET", rateLimiterKey) or 0) then
    local pttl = rcall("PTTL", rateLimiterKey)
    if pttl == 0 then
      rcall("DEL", rateLimiterKey)
    end
    if pttl > 0 then
      return pttl
    end
  end
  return 0
end
local rateLimiterKey = KEYS[1]
if ARGV[1] ~= "0" then
  return getRateLimitTTL(tonumber(ARGV[1]), rateLimiterKey)
else
  local rateLimitMax = rcall("HGET", KEYS[2], "max")
  if rateLimitMax then
    return getRateLimitTTL(tonumber(rateLimitMax), rateLimiterKey)
  end
  return rcall("PTTL", rateLimiterKey)
end
`,keys:2},nr={name:`getState`,content:`--[[
  Get a job state
  Input: 
    KEYS[1] 'completed' key,
    KEYS[2] 'failed' key
    KEYS[3] 'delayed' key
    KEYS[4] 'active' key
    KEYS[5] 'wait' key
    KEYS[6] 'paused' key
    KEYS[7] 'waiting-children' key
    KEYS[8] 'prioritized' key
    ARGV[1] job id
  Output:
    'completed'
    'failed'
    'delayed'
    'active'
    'prioritized'
    'waiting'
    'waiting-children'
    'unknown'
]]
local rcall = redis.call
if rcall("ZSCORE", KEYS[1], ARGV[1]) then
  return "completed"
end
if rcall("ZSCORE", KEYS[2], ARGV[1]) then
  return "failed"
end
if rcall("ZSCORE", KEYS[3], ARGV[1]) then
  return "delayed"
end
if rcall("ZSCORE", KEYS[8], ARGV[1]) then
  return "prioritized"
end
-- Includes
--[[
  Function to check if an item belongs to a list.
]]
local function checkItemInList(list, item)
  for _, v in pairs(list) do
    if v == item then
      return 1
    end
  end
  return nil
end
local active_items = rcall("LRANGE", KEYS[4] , 0, -1)
if checkItemInList(active_items, ARGV[1]) ~= nil then
  return "active"
end
local wait_items = rcall("LRANGE", KEYS[5] , 0, -1)
if checkItemInList(wait_items, ARGV[1]) ~= nil then
  return "waiting"
end
local paused_items = rcall("LRANGE", KEYS[6] , 0, -1)
if checkItemInList(paused_items, ARGV[1]) ~= nil then
  return "waiting"
end
if rcall("ZSCORE", KEYS[7], ARGV[1]) then
  return "waiting-children"
end
return "unknown"
`,keys:8},rr={name:`getStateV2`,content:`--[[
  Get a job state
  Input: 
    KEYS[1] 'completed' key,
    KEYS[2] 'failed' key
    KEYS[3] 'delayed' key
    KEYS[4] 'active' key
    KEYS[5] 'wait' key
    KEYS[6] 'paused' key
    KEYS[7] 'waiting-children' key
    KEYS[8] 'prioritized' key
    ARGV[1] job id
  Output:
    'completed'
    'failed'
    'delayed'
    'active'
    'waiting'
    'waiting-children'
    'unknown'
]]
local rcall = redis.call
if rcall("ZSCORE", KEYS[1], ARGV[1]) then
  return "completed"
end
if rcall("ZSCORE", KEYS[2], ARGV[1]) then
  return "failed"
end
if rcall("ZSCORE", KEYS[3], ARGV[1]) then
  return "delayed"
end
if rcall("ZSCORE", KEYS[8], ARGV[1]) then
  return "prioritized"
end
if rcall("LPOS", KEYS[4] , ARGV[1]) then
  return "active"
end
if rcall("LPOS", KEYS[5] , ARGV[1]) then
  return "waiting"
end
if rcall("LPOS", KEYS[6] , ARGV[1]) then
  return "waiting"
end
if rcall("ZSCORE", KEYS[7] , ARGV[1]) then
  return "waiting-children"
end
return "unknown"
`,keys:8},ir={name:`isFinished`,content:`--[[
  Checks if a job is finished (.i.e. is in the completed or failed set)
  Input: 
    KEYS[1] completed key
    KEYS[2] failed key
    KEYS[3] job key
    ARGV[1] job id
    ARGV[2] return value?
  Output:
    0 - Not finished.
    1 - Completed.
    2 - Failed.
   -1 - Missing job. 
]]
local rcall = redis.call
if rcall("EXISTS", KEYS[3]) ~= 1 then
  if ARGV[2] == "1" then
    return {-1,"Missing key for job " .. KEYS[3] .. ". isFinished"}
  end  
  return -1
end
if rcall("ZSCORE", KEYS[1], ARGV[1]) then
  if ARGV[2] == "1" then
    local returnValue = rcall("HGET", KEYS[3], "returnvalue")
    return {1,returnValue}
  end
  return 1
end
if rcall("ZSCORE", KEYS[2], ARGV[1]) then
  if ARGV[2] == "1" then
    local failedReason = rcall("HGET", KEYS[3], "failedReason")
    return {2,failedReason}
  end
  return 2
end
if ARGV[2] == "1" then
  return {0}
end
return 0
`,keys:3},ar={name:`isJobInList`,content:`--[[
  Checks if job is in a given list.
  Input:
    KEYS[1]
    ARGV[1]
  Output:
    1 if element found in the list.
]]
-- Includes
--[[
  Function to check if an item belongs to a list.
]]
local function checkItemInList(list, item)
  for _, v in pairs(list) do
    if v == item then
      return 1
    end
  end
  return nil
end
local items = redis.call("LRANGE", KEYS[1] , 0, -1)
return checkItemInList(items, ARGV[1])
`,keys:1},or={name:`isMaxed`,content:`--[[
  Checks if queue is maxed.
  Input:
    KEYS[1] meta key
    KEYS[2] active key
  Output:
    1 if element found in the list.
]]
local rcall = redis.call
-- Includes
--[[
  Function to check if queue is maxed or not.
]]
local function isQueueMaxed(queueMetaKey, activeKey)
  local maxConcurrency = rcall("HGET", queueMetaKey, "concurrency")
  if maxConcurrency then
    local activeCount = rcall("LLEN", activeKey)
    if activeCount >= tonumber(maxConcurrency) then
      return true
    end
  end
  return false
end
return isQueueMaxed(KEYS[1], KEYS[2])
`,keys:2},sr={name:`moveJobFromActiveToWait`,content:`--[[
  Function to move job from active state to wait.
  Input:
    KEYS[1]  active key
    KEYS[2]  wait key
    KEYS[3]  stalled key
    KEYS[4]  paused key
    KEYS[5]  meta key
    KEYS[6]  limiter key
    KEYS[7]  prioritized key
    KEYS[8]  marker key
    KEYS[9]  event key
    ARGV[1] job id
    ARGV[2] lock token
    ARGV[3] job id key
]]
local rcall = redis.call
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to push back job considering priority in front of same prioritized jobs.
]]
local function pushBackJobWithPriority(prioritizedKey, priority, jobId)
  -- in order to put it at front of same prioritized jobs
  -- we consider prioritized counter as 0
  local score = priority * 0x100000000
  rcall("ZADD", prioritizedKey, score, jobId)
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function removeLock(jobKey, stalledKey, token, jobId)
  if token ~= "0" then
    local lockKey = jobKey .. ':lock'
    local lockToken = rcall("GET", lockKey)
    if lockToken == token then
      rcall("DEL", lockKey)
      rcall("SREM", stalledKey, jobId)
    else
      if lockToken then
        -- Lock exists but token does not match
        return -6
      else
        -- Lock is missing completely
        return -2
      end
    end
  end
  return 0
end
local jobId = ARGV[1]
local token = ARGV[2]
local jobKey = ARGV[3]
if rcall("EXISTS", jobKey) == 0 then
  return -1
end
local errorCode = removeLock(jobKey, KEYS[3], token, jobId)
if errorCode < 0 then
  return errorCode
end
local metaKey = KEYS[5]
local removed = rcall("LREM", KEYS[1], 1, jobId)
if removed > 0 then
  local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, KEYS[1])
  local priority = tonumber(rcall("HGET", ARGV[3], "priority")) or 0
  if priority > 0 then
    pushBackJobWithPriority(KEYS[7], priority, jobId)
  else
    addJobInTargetList(KEYS[2], KEYS[8], "RPUSH", isPausedOrMaxed, jobId)
  end
  local maxEvents = getOrSetMaxEvents(metaKey)
  -- Emit waiting event
  rcall("XADD", KEYS[9], "MAXLEN", "~", maxEvents, "*", "event", "waiting",
    "jobId", jobId, "prev", "active")
end
local pttl = rcall("PTTL", KEYS[6])
if pttl > 0 then
  return pttl
else
  return 0
end
`,keys:9},cr={name:`moveJobsToWait`,content:`--[[
  Move completed, failed or delayed jobs to wait.
  Note: Does not support jobs with priorities.
  Input:
    KEYS[1] base key
    KEYS[2] events stream
    KEYS[3] state key (failed, completed, delayed)
    KEYS[4] 'wait'
    KEYS[5] 'paused'
    KEYS[6] 'meta'
    KEYS[7] 'active'
    KEYS[8] 'marker'
    ARGV[1] count
    ARGV[2] timestamp
    ARGV[3] prev state
  Output:
    1  means the operation is not completed
    0  means the operation is completed
]]
local maxCount = tonumber(ARGV[1])
local timestamp = tonumber(ARGV[2])
local rcall = redis.call;
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
--[[
  Function to loop in batches.
  Just a bit of warning, some commands as ZREM
  could receive a maximum of 7000 parameters per call.
]]
local function batches(n, batchSize)
  local i = 0
  return function()
    local from = i * batchSize + 1
    i = i + 1
    if (from <= n) then
      local to = math.min(from + batchSize - 1, n)
      return from, to
    end
  end
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
--[[
  Function to move a retried child back to its parent's dependencies.
  This does not move a parent that has already left waiting-children back to that state.
]]
local function moveChildBackToParentDependencies(jobKey, prevState)
  local parentKey = rcall("HGET", jobKey, "parentKey")
  if parentKey and rcall("EXISTS", parentKey) == 1 then
    if prevState == "failed" then
      if rcall("ZREM", parentKey .. ":unsuccessful", jobKey) == 1 or
        rcall("HDEL", parentKey .. ":failed", jobKey) == 1 then
        rcall("SADD", parentKey .. ":dependencies", jobKey)
      end
    else
      if rcall("HDEL", parentKey .. ":processed", jobKey) == 1 then
        rcall("SADD", parentKey .. ":dependencies", jobKey)
      end
    end
  end
end
local metaKey = KEYS[6]
local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, KEYS[7])
local jobs = rcall('ZRANGEBYSCORE', KEYS[3], 0, timestamp, 'LIMIT', 0, maxCount)
if (#jobs > 0) then
    if ARGV[3] == "failed" then
        for i, key in ipairs(jobs) do
            local jobKey = KEYS[1] .. key
            rcall("HDEL", jobKey, "finishedOn", "processedOn", "failedReason")
            moveChildBackToParentDependencies(jobKey, ARGV[3])
        end
    elseif ARGV[3] == "completed" then
        for i, key in ipairs(jobs) do
            local jobKey = KEYS[1] .. key
            rcall("HDEL", jobKey, "finishedOn", "processedOn", "returnvalue")
            moveChildBackToParentDependencies(jobKey, ARGV[3])
        end
    end
    local maxEvents = getOrSetMaxEvents(metaKey)
    for i, key in ipairs(jobs) do
        -- Emit waiting event
        rcall("XADD", KEYS[2], "MAXLEN", "~", maxEvents, "*", "event",
              "waiting", "jobId", key, "prev", ARGV[3]);
    end
    for from, to in batches(#jobs, 7000) do
        rcall("ZREM", KEYS[3], unpack(jobs, from, to))
        rcall("LPUSH", KEYS[4], unpack(jobs, from, to))
    end
    addBaseMarkerIfNeeded(KEYS[8], isPausedOrMaxed)
end
maxCount = maxCount - #jobs
if (maxCount <= 0) then return 1 end
return 0
`,keys:8},lr={name:`moveStalledJobsToWait`,content:`--[[
  Move stalled jobs to wait.
    Input:
      KEYS[1] 'stalled' (SET)
      KEYS[2] 'wait',   (LIST)
      KEYS[3] 'active', (LIST)
      KEYS[4] 'stalled-check', (KEY)
      KEYS[5] 'meta', (KEY)
      KEYS[6] 'paused', (LIST)
      KEYS[7] 'marker'
      KEYS[8] 'event stream' (STREAM)
      KEYS[9] 'repeat' key
      ARGV[1]  Max stalled job count
      ARGV[2]  queue.toKey('')
      ARGV[3]  timestamp
      ARGV[4]  max check time
    Events:
      'stalled' with stalled job id.
]]
local rcall = redis.call
-- Includes
--[[
  Function to loop in batches.
  Just a bit of warning, some commands as ZREM
  could receive a maximum of 7000 parameters per call.
]]
local function batches(n, batchSize)
  local i = 0
  return function()
    local from = i * batchSize + 1
    i = i + 1
    if (from <= n) then
      local to = math.min(from + batchSize - 1, n)
      return from, to
    end
  end
end
--[[
  Function to move job to wait to be picked up by a waiting worker.
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function moveJobToWait(metaKey, activeKey, waitKey, pausedKey, markerKey, eventStreamKey,
  jobId, pushCmd)
  local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, activeKey)
  addJobInTargetList(waitKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall("XADD", eventStreamKey, "*", "event", "waiting", "jobId", jobId, 'prev', 'active')
end
--[[
  Function to trim events, default 10000.
]]
-- Includes
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
local function trimEvents(metaKey, eventStreamKey)
  local maxEvents = getOrSetMaxEvents(metaKey)
  if maxEvents then
    rcall("XTRIM", eventStreamKey, "MAXLEN", "~", maxEvents)
  else
    rcall("XTRIM", eventStreamKey, "MAXLEN", "~", 10000)
  end
end
local stalledKey = KEYS[1]
local waitKey = KEYS[2]
local activeKey = KEYS[3]
local stalledCheckKey = KEYS[4]
local metaKey = KEYS[5]
local pausedKey = KEYS[6]
local markerKey = KEYS[7]
local eventStreamKey = KEYS[8]
local repeatKey = KEYS[9]
local maxStalledJobCount = tonumber(ARGV[1])
local queueKeyPrefix = ARGV[2]
local timestamp = ARGV[3]
local maxCheckTime = ARGV[4]
if rcall("EXISTS", stalledCheckKey) == 1 then
    return {}
end
rcall("SET", stalledCheckKey, timestamp, "PX", maxCheckTime)
-- Trim events before emitting them to avoid trimming events emitted in this script
trimEvents(metaKey, eventStreamKey)
-- Move all stalled jobs to wait
local stalling = rcall('SMEMBERS', stalledKey)
local stalled = {}
if (#stalling > 0) then
    rcall('DEL', stalledKey)
    -- Remove from active list
    for i, jobId in ipairs(stalling) do
        -- Markers in waitlist DEPRECATED in v5: Remove in v6.
        if string.sub(jobId, 1, 2) == "0:" then
            -- If the jobId is a delay marker ID we just remove it.
            rcall("LREM", activeKey, 1, jobId)
        else
            local jobKey = queueKeyPrefix .. jobId
            -- Check that the lock is also missing, then we can handle this job as really stalled.
            if (rcall("EXISTS", jobKey .. ":lock") == 0) then
                --  Remove from the active queue.
                local removed = rcall("LREM", activeKey, 1, jobId)
                if (removed > 0) then
                    -- If this job has been stalled too many times, such as if it crashes the worker, then fail it.
                    local stalledCount = rcall("HINCRBY", jobKey, "stc", 1)
                    -- Check if this is a repeatable job by looking at job options
                    local jobSchedulerId = rcall("HGET", jobKey, "rjk")
                    local isRepeatableJob = false
                    if jobSchedulerId then
                        local schedulerKey = repeatKey .. ":" .. jobSchedulerId
                        if rcall("EXISTS", schedulerKey) == 1 then
                            isRepeatableJob = true
                        else
                            -- TODO: remove this check in v6, as it is only needed for legacy repeatable jobs
                            -- that stored the scheduler id in the job key but did not create the scheduler hash key
                            local prevMillis = rcall("ZSCORE", repeatKey, jobSchedulerId)
                            if prevMillis then
                                isRepeatableJob = true
                            end
                        end
                    end
                    -- Only fail job if it exceeds stall limit AND is not a repeatable job
                    if stalledCount > maxStalledJobCount and not isRepeatableJob then
                        local failedReason = "job stalled more than allowable limit"
                        rcall("HSET", jobKey, "defa", failedReason)
                    end
                    moveJobToWait(metaKey, activeKey, waitKey, pausedKey, markerKey, eventStreamKey, jobId,
                        "RPUSH")
                    -- Emit the stalled event
                    rcall("XADD", eventStreamKey, "*", "event", "stalled", "jobId", jobId)
                    table.insert(stalled, jobId)
                end
            end
        end
    end
end
-- Mark potentially stalled jobs
local active = rcall('LRANGE', activeKey, 0, -1)
if (#active > 0) then
    for from, to in batches(#active, 7000) do
        rcall('SADD', stalledKey, unpack(active, from, to))
    end
end
return stalled
`,keys:9},ur={name:`moveToActive`,content:`--[[
  Move next job to be processed to active, lock it and fetch its data. The job
  may be delayed, in that case we need to move it to the delayed set instead.
  This operation guarantees that the worker owns the job during the lock
  expiration time. The worker is responsible of keeping the lock fresh
  so that no other worker picks this job again.
  Input:
    KEYS[1] wait key
    KEYS[2] active key
    KEYS[3] prioritized key
    KEYS[4] stream events key
    KEYS[5] stalled key
    -- Rate limiting
    KEYS[6] rate limiter key
    KEYS[7] delayed key
    -- Delayed jobs
    KEYS[8] paused key
    KEYS[9] meta key
    KEYS[10] pc priority counter
    -- Marker
    KEYS[11] marker key
    -- Arguments
    ARGV[1] key prefix
    ARGV[2] timestamp
    ARGV[3] opts
    opts - token - lock token
    opts - lockDuration
    opts - limiter
    opts - name - worker name
]]
local rcall = redis.call
local waitKey = KEYS[1]
local activeKey = KEYS[2]
local eventStreamKey = KEYS[4]
local rateLimiterKey = KEYS[6]
local delayedKey = KEYS[7]
local opts = cmsgpack.unpack(ARGV[3])
-- Includes
--[[
  Function to get queue metadata.
]]
local function getQueueMetadata(queueMetaKey, activeKey, waitKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency", "max", "duration")
  if queueAttributes[1] then
    return true, queueAttributes[3], queueAttributes[4]
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      if activeCount >= tonumber(queueAttributes[2]) then
        return true, queueAttributes[3], queueAttributes[4]
      else
        return false, queueAttributes[3], queueAttributes[4]
      end
    end
  end
  return false, queueAttributes[3], queueAttributes[4]
end
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
--[[
  Function to get current rate limit ttl.
]]
local function getRateLimitTTL(maxJobs, rateLimiterKey)
  if maxJobs and maxJobs <= tonumber(rcall("GET", rateLimiterKey) or 0) then
    local pttl = rcall("PTTL", rateLimiterKey)
    if pttl == 0 then
      rcall("DEL", rateLimiterKey)
    end
    if pttl > 0 then
      return pttl
    end
  end
  return 0
end
--[[
  Function to move job from prioritized state to active.
]]
local function moveJobFromPrioritizedToActive(priorityKey, activeKey, priorityCounterKey)
  local prioritizedJob = rcall("ZPOPMIN", priorityKey)
  if #prioritizedJob > 0 then
    rcall("LPUSH", activeKey, prioritizedJob[1])
    return prioritizedJob[1]
  else
    rcall("DEL", priorityCounterKey)
  end
end
--[[
  Function to move job from wait state to active.
  Input:
    opts - token - lock token
    opts - lockDuration
    opts - limiter
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function prepareJobForProcessing(keyPrefix, rateLimiterKey, eventStreamKey,
    jobId, processedOn, maxJobs, limiterDuration, markerKey, opts)
  local jobKey = keyPrefix .. jobId
  -- Check if we need to perform rate limiting.
  if maxJobs then
    local isDeferredFailure = rcall("HEXISTS", jobKey, "defa") == 1
    if not isDeferredFailure then
      local jobCounter = tonumber(rcall("INCR", rateLimiterKey))
      if jobCounter == 1 then
        local integerDuration = math.floor(math.abs(limiterDuration))
        rcall("PEXPIRE", rateLimiterKey, integerDuration)
      end
    end
  end
  -- get a lock
  if opts['token'] ~= "0" then
    local lockKey = jobKey .. ':lock'
    rcall("SET", lockKey, opts['token'], "PX", opts['lockDuration'])
  end
  local optionalValues = {}
  if opts['name'] then
    -- Set "processedBy" field to the worker name
    table.insert(optionalValues, "pb")
    table.insert(optionalValues, opts['name'])
  end
  rcall("XADD", eventStreamKey, "*", "event", "active", "jobId", jobId, "prev", "waiting")
  rcall("HMSET", jobKey, "processedOn", processedOn, unpack(optionalValues))
  rcall("HINCRBY", jobKey, "ats", 1)
  addBaseMarkerIfNeeded(markerKey, false)
  -- rate limit delay must be 0 in this case to prevent adding more delay
  -- when job that is moved to active needs to be processed
  return {rcall("HGETALL", jobKey), jobId, 0, 0} -- get job data
end
--[[
  Updates the delay set, by moving delayed jobs that should
  be processed now to "wait".
     Events:
      'waiting'
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
-- Try to get as much as 1000 jobs at once
local function promoteDelayedJobs(delayedKey, markerKey, targetKey, prioritizedKey,
                                  eventStreamKey, prefix, timestamp, priorityCounterKey, isPaused)
    local jobs = rcall("ZRANGEBYSCORE", delayedKey, 0, (timestamp + 1) * 0x1000 - 1, "LIMIT", 0, 1000)
    if (#jobs > 0) then
        rcall("ZREM", delayedKey, unpack(jobs))
        for _, jobId in ipairs(jobs) do
            local jobKey = prefix .. jobId
            local priority =
                tonumber(rcall("HGET", jobKey, "priority")) or 0
            if priority == 0 then
                -- LIFO or FIFO
                rcall("LPUSH", targetKey, jobId)
            else
                local score = getPriorityScore(priority, priorityCounterKey)
                rcall("ZADD", prioritizedKey, score, jobId)
            end
            -- Emit waiting event
            rcall("XADD", eventStreamKey, "*", "event", "waiting", "jobId",
                  jobId, "prev", "delayed")
            rcall("HSET", jobKey, "delay", 0)
        end
        addBaseMarkerIfNeeded(markerKey, isPaused)
    end
end
local isPausedOrMaxed, rateLimitMax, rateLimitDuration =
    getQueueMetadata(KEYS[9], activeKey, waitKey)
-- Check if there are delayed jobs that we can move to wait.
local markerKey = KEYS[11]
promoteDelayedJobs(delayedKey, markerKey, waitKey, KEYS[3], eventStreamKey, ARGV[1],
                   ARGV[2], KEYS[10], isPausedOrMaxed)
local maxJobs = tonumber(rateLimitMax or (opts['limiter'] and opts['limiter']['max']))
local expireTime = getRateLimitTTL(maxJobs, rateLimiterKey)
-- Check if we are rate limited first.
if expireTime > 0 then return {0, 0, expireTime, 0} end
-- paused or maxed queue
if isPausedOrMaxed then return {0, 0, 0, 0} end
local limiterDuration = (opts['limiter'] and opts['limiter']['duration']) or rateLimitDuration
-- no job ID, try non-blocking move from wait to active
local jobId = rcall("RPOPLPUSH", waitKey, activeKey)
-- Markers in waitlist DEPRECATED in v5: Will be completely removed in v6.
if jobId and string.sub(jobId, 1, 2) == "0:" then
    rcall("LREM", activeKey, 1, jobId)
    jobId = rcall("RPOPLPUSH", waitKey, activeKey)
end
if jobId then
    return prepareJobForProcessing(ARGV[1], rateLimiterKey, eventStreamKey, jobId, ARGV[2],
                                   maxJobs, limiterDuration, markerKey, opts)
else
    jobId = moveJobFromPrioritizedToActive(KEYS[3], activeKey, KEYS[10])
    if jobId then
        return prepareJobForProcessing(ARGV[1], rateLimiterKey, eventStreamKey, jobId, ARGV[2],
                                       maxJobs, limiterDuration, markerKey, opts)
    end
end
-- Return the timestamp for the next delayed job if any.
local nextTimestamp = getNextDelayedTimestamp(delayedKey)
if nextTimestamp ~= nil then return {0, 0, 0, nextTimestamp} end
return {0, 0, 0, 0}
`,keys:11},dr={name:`moveToDelayed`,content:`--[[
  Moves job from active to delayed set.
  Input:
    KEYS[1] marker key
    KEYS[2] active key
    KEYS[3] prioritized key
    KEYS[4] delayed key
    KEYS[5] job key
    KEYS[6] events stream
    KEYS[7] meta key
    KEYS[8] stalled key
    KEYS[9] wait key
    KEYS[10] rate limiter key
    KEYS[11] pc priority counter
    ARGV[1] key prefix
    ARGV[2] timestamp
    ARGV[3] the id of the job
    ARGV[4] queue token
    ARGV[5] delay value
    ARGV[6] skip attempt
    ARGV[7] optional job fields to update
    ARGV[8] fetch next?
    ARGV[9] opts
  Output:
    0 - OK
   -1 - Missing job.
   -3 - Job not in active set.
  Events:
    - delayed key.
]]
local rcall = redis.call
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Function to fetch the next job to process.
  Tries to get the next job to avoid an extra roundtrip if the queue is
  not closing and not rate limited.
  Input:
    waitKey - wait list key
    activeKey - active list key
    prioritizedKey - prioritized sorted set key
    eventStreamKey - event stream key
    rateLimiterKey - rate limiter key
    delayedKey - delayed sorted set key
    metaKey - meta hash key
    pcKey - priority counter key
    markerKey - marker key
    prefix - keys prefix
    timestamp - current timestamp
    opts - options table:
      token (required) - lock token used when locking jobs
      lockDuration (required) - lock duration for acquired jobs
      limiter (optional) - rate limiter options table (e.g. { max = number })
]]
-- Includes
--[[
  Function to get queue metadata.
]]
local function getQueueMetadata(queueMetaKey, activeKey, waitKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency", "max", "duration")
  if queueAttributes[1] then
    return true, queueAttributes[3], queueAttributes[4]
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      if activeCount >= tonumber(queueAttributes[2]) then
        return true, queueAttributes[3], queueAttributes[4]
      else
        return false, queueAttributes[3], queueAttributes[4]
      end
    end
  end
  return false, queueAttributes[3], queueAttributes[4]
end
--[[
  Function to get current rate limit ttl.
]]
local function getRateLimitTTL(maxJobs, rateLimiterKey)
  if maxJobs and maxJobs <= tonumber(rcall("GET", rateLimiterKey) or 0) then
    local pttl = rcall("PTTL", rateLimiterKey)
    if pttl == 0 then
      rcall("DEL", rateLimiterKey)
    end
    if pttl > 0 then
      return pttl
    end
  end
  return 0
end
--[[
  Function to move job from prioritized state to active.
]]
local function moveJobFromPrioritizedToActive(priorityKey, activeKey, priorityCounterKey)
  local prioritizedJob = rcall("ZPOPMIN", priorityKey)
  if #prioritizedJob > 0 then
    rcall("LPUSH", activeKey, prioritizedJob[1])
    return prioritizedJob[1]
  else
    rcall("DEL", priorityCounterKey)
  end
end
--[[
  Function to move job from wait state to active.
  Input:
    opts - token - lock token
    opts - lockDuration
    opts - limiter
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function prepareJobForProcessing(keyPrefix, rateLimiterKey, eventStreamKey,
    jobId, processedOn, maxJobs, limiterDuration, markerKey, opts)
  local jobKey = keyPrefix .. jobId
  -- Check if we need to perform rate limiting.
  if maxJobs then
    local isDeferredFailure = rcall("HEXISTS", jobKey, "defa") == 1
    if not isDeferredFailure then
      local jobCounter = tonumber(rcall("INCR", rateLimiterKey))
      if jobCounter == 1 then
        local integerDuration = math.floor(math.abs(limiterDuration))
        rcall("PEXPIRE", rateLimiterKey, integerDuration)
      end
    end
  end
  -- get a lock
  if opts['token'] ~= "0" then
    local lockKey = jobKey .. ':lock'
    rcall("SET", lockKey, opts['token'], "PX", opts['lockDuration'])
  end
  local optionalValues = {}
  if opts['name'] then
    -- Set "processedBy" field to the worker name
    table.insert(optionalValues, "pb")
    table.insert(optionalValues, opts['name'])
  end
  rcall("XADD", eventStreamKey, "*", "event", "active", "jobId", jobId, "prev", "waiting")
  rcall("HMSET", jobKey, "processedOn", processedOn, unpack(optionalValues))
  rcall("HINCRBY", jobKey, "ats", 1)
  addBaseMarkerIfNeeded(markerKey, false)
  -- rate limit delay must be 0 in this case to prevent adding more delay
  -- when job that is moved to active needs to be processed
  return {rcall("HGETALL", jobKey), jobId, 0, 0} -- get job data
end
--[[
  Updates the delay set, by moving delayed jobs that should
  be processed now to "wait".
     Events:
      'waiting'
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
-- Try to get as much as 1000 jobs at once
local function promoteDelayedJobs(delayedKey, markerKey, targetKey, prioritizedKey,
                                  eventStreamKey, prefix, timestamp, priorityCounterKey, isPaused)
    local jobs = rcall("ZRANGEBYSCORE", delayedKey, 0, (timestamp + 1) * 0x1000 - 1, "LIMIT", 0, 1000)
    if (#jobs > 0) then
        rcall("ZREM", delayedKey, unpack(jobs))
        for _, jobId in ipairs(jobs) do
            local jobKey = prefix .. jobId
            local priority =
                tonumber(rcall("HGET", jobKey, "priority")) or 0
            if priority == 0 then
                -- LIFO or FIFO
                rcall("LPUSH", targetKey, jobId)
            else
                local score = getPriorityScore(priority, priorityCounterKey)
                rcall("ZADD", prioritizedKey, score, jobId)
            end
            -- Emit waiting event
            rcall("XADD", eventStreamKey, "*", "event", "waiting", "jobId",
                  jobId, "prev", "delayed")
            rcall("HSET", jobKey, "delay", 0)
        end
        addBaseMarkerIfNeeded(markerKey, isPaused)
    end
end
local function fetchNextJob(waitKey, activeKey, prioritizedKey, eventStreamKey,
    rateLimiterKey, delayedKey, metaKey, pcKey, markerKey, prefix,
    timestamp, opts)
    local isPausedOrMaxed, rateLimitMax, rateLimitDuration =
        getQueueMetadata(metaKey, activeKey, waitKey)
    -- Check if there are delayed jobs that can be promoted
    promoteDelayedJobs(delayedKey, markerKey, waitKey, prioritizedKey,
        eventStreamKey, prefix, timestamp, pcKey, isPausedOrMaxed)
    local maxJobs = tonumber(rateLimitMax or (opts['limiter'] and opts['limiter']['max']))
    -- Check if we are rate limited first.
    local expireTime = getRateLimitTTL(maxJobs, rateLimiterKey)
    if expireTime > 0 then
        return {0, 0, expireTime, 0}
    end
    -- paused or maxed queue
    if isPausedOrMaxed then
        return {0, 0, 0, 0}
    end
    local limiterDuration = (opts['limiter'] and opts['limiter']['duration']) or rateLimitDuration
    local jobId = rcall("RPOPLPUSH", waitKey, activeKey)
    if jobId then
        -- Markers in waitlist DEPRECATED in v5: Remove in v6.
        if string.sub(jobId, 1, 2) == "0:" then
            rcall("LREM", activeKey, 1, jobId)
            -- If jobId is special ID 0:delay (delay greater than 0), then there is no job to process
            -- but if ID is 0:0, then there is at least 1 prioritized job to process
            if jobId == "0:0" then
                jobId = moveJobFromPrioritizedToActive(prioritizedKey, activeKey, pcKey)
                return prepareJobForProcessing(prefix, rateLimiterKey,
                    eventStreamKey, jobId, timestamp, maxJobs,
                    limiterDuration, markerKey, opts)
            end
        else
            return prepareJobForProcessing(prefix, rateLimiterKey,
                eventStreamKey, jobId, timestamp, maxJobs,
                limiterDuration, markerKey, opts)
        end
    else
        jobId = moveJobFromPrioritizedToActive(prioritizedKey, activeKey, pcKey)
        if jobId then
            return prepareJobForProcessing(prefix, rateLimiterKey,
                eventStreamKey, jobId, timestamp, maxJobs,
                limiterDuration, markerKey, opts)
        end
    end
    -- Return the timestamp for the next delayed job if any.
    local nextTimestamp = getNextDelayedTimestamp(delayedKey)
    if nextTimestamp ~= nil then
        -- The result is guaranteed to be positive, since the
        -- ZRANGEBYSCORE command would have return a job otherwise.
        return {0, 0, 0, nextTimestamp}
    end
end
--[[
  Bake in the job id first 12 bits into the timestamp
  to guarantee correct execution order of delayed jobs
  (up to 4096 jobs per given timestamp or 4096 jobs apart per timestamp)
  WARNING: Jobs that are so far apart that they wrap around will cause FIFO to fail
]]
local function getDelayedScore(delayedKey, timestamp, delay)
  local delayedTimestamp = (delay > 0 and (tonumber(timestamp) + delay)) or tonumber(timestamp)
  local minScore = delayedTimestamp * 0x1000
  local maxScore = (delayedTimestamp + 1 ) * 0x1000 - 1
  local result = rcall("ZREVRANGEBYSCORE", delayedKey, maxScore,
    minScore, "WITHSCORES","LIMIT", 0, 1)
  if #result then
    local currentMaxScore = tonumber(result[2])
    if currentMaxScore ~= nil then
      if currentMaxScore >= maxScore then
        return maxScore, delayedTimestamp
      else
        return currentMaxScore + 1, delayedTimestamp
      end
    end
  end
  return minScore, delayedTimestamp
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
local function removeLock(jobKey, stalledKey, token, jobId)
  if token ~= "0" then
    local lockKey = jobKey .. ':lock'
    local lockToken = rcall("GET", lockKey)
    if lockToken == token then
      rcall("DEL", lockKey)
      rcall("SREM", stalledKey, jobId)
    else
      if lockToken then
        -- Lock exists but token does not match
        return -6
      else
        -- Lock is missing completely
        return -2
      end
    end
  end
  return 0
end
--[[
  Function to update a bunch of fields in a job.
]]
local function updateJobFields(jobKey, msgpackedFields)
  if msgpackedFields and #msgpackedFields > 0 then
    local fieldsToUpdate = cmsgpack.unpack(msgpackedFields)
    if fieldsToUpdate then
      rcall("HMSET", jobKey, unpack(fieldsToUpdate))
    end
  end
end
local jobKey = KEYS[5]
local markerKey = KEYS[1]
local metaKey = KEYS[7]
local token = ARGV[4] 
if rcall("EXISTS", jobKey) == 1 then
    local errorCode = removeLock(jobKey, KEYS[8], token, ARGV[3])
    if errorCode < 0 then
        return errorCode
    end
    updateJobFields(jobKey, ARGV[7])
    local delayedKey = KEYS[4]
    local jobId = ARGV[3]
    local delay = tonumber(ARGV[5])
    local numRemovedElements = rcall("LREM", KEYS[2], -1, jobId)
    if numRemovedElements < 1 then return -3 end
    local score, delayedTimestamp = getDelayedScore(delayedKey, ARGV[2], delay)
    if ARGV[6] == "0" then
        rcall("HINCRBY", jobKey, "atm", 1)
    end
    rcall("HSET", jobKey, "delay", ARGV[5])
    local maxEvents = getOrSetMaxEvents(metaKey)
    rcall("ZADD", delayedKey, score, jobId)
    rcall("XADD", KEYS[6], "MAXLEN", "~", maxEvents, "*", "event", "delayed",
          "jobId", jobId, "delay", delayedTimestamp)
    -- Try to get next job to avoid an extra roundtrip if the queue is not closing,
    -- and not rate limited.
    if (ARGV[8] == "1") then
        local opts = cmsgpack.unpack(ARGV[9])
        local result = fetchNextJob(KEYS[9], KEYS[2], KEYS[3], KEYS[6],
            KEYS[10], KEYS[4], metaKey, KEYS[11], markerKey,
            ARGV[1], ARGV[2], opts)
        if result and type(result[1]) == "table" then
            return result
        end
    end
    -- Check if we need to push a marker job to wake up sleeping workers.
    addDelayMarkerIfNeeded(markerKey, delayedKey)
    return 0
else
    return -1
end
`,keys:11},fr={name:`moveToFinished`,content:`--[[
  Move job from active to a finished status (completed or failed)
  A job can only be moved to completed if it was active.
  The job must be locked before it can be moved to a finished status,
  and the lock must be released in this script.
    Input:
      KEYS[1] wait key
      KEYS[2] active key
      KEYS[3] prioritized key
      KEYS[4] event stream key
      KEYS[5] stalled key
      -- Rate limiting
      KEYS[6] rate limiter key
      KEYS[7] delayed key
      KEYS[8] paused key
      KEYS[9] meta key
      KEYS[10] pc priority counter
      KEYS[11] completed/failed key
      KEYS[12] jobId key
      KEYS[13] metrics key
      KEYS[14] marker key
      ARGV[1]  jobId
      ARGV[2]  timestamp
      ARGV[3]  msg property returnvalue / failedReason
      ARGV[4]  return value / failed reason
      ARGV[5]  target (completed/failed)
      ARGV[6]  fetch next?
      ARGV[7]  keys prefix
      ARGV[8]  opts
      ARGV[9]  job fields to update
      opts - token - lock token
      opts - keepJobs
      opts - lockDuration - lock duration in milliseconds
      opts - attempts max attempts
      opts - maxMetricsSize
      opts - fpof - fail parent on fail
      opts - cpof - continue parent on fail
      opts - idof - ignore dependency on fail
      opts - rdof - remove dependency on fail
      opts - name - worker name
    Output:
      0 OK
      -1 Missing key.
      -2 Missing lock.
      -3 Job not in active set
      -4 Job has pending children
      -6 Lock is not owned by this client
      -9 Job has failed children
    Events:
      'completed/failed'
]]
local rcall = redis.call
--- Includes
--[[
  Functions to collect metrics based on a current and previous count of jobs.
  Granularity is fixed at 1 minute.
]]
--[[
  Function to loop in batches.
  Just a bit of warning, some commands as ZREM
  could receive a maximum of 7000 parameters per call.
]]
local function batches(n, batchSize)
  local i = 0
  return function()
    local from = i * batchSize + 1
    i = i + 1
    if (from <= n) then
      local to = math.min(from + batchSize - 1, n)
      return from, to
    end
  end
end
local function collectMetrics(metaKey, dataPointsList, maxDataPoints,
                                 timestamp)
    -- Increment current count
    local count = rcall("HINCRBY", metaKey, "count", 1) - 1
    -- Compute how many data points we need to add to the list, N.
    local prevTS = rcall("HGET", metaKey, "prevTS")
    if not prevTS then
        -- If prevTS is nil, set it to the current timestamp
        rcall("HSET", metaKey, "prevTS", timestamp, "prevCount", 0)
        return
    end
    local N = math.min(math.floor(timestamp / 60000) - math.floor(prevTS / 60000), tonumber(maxDataPoints))
    if N > 0 then
        local delta = count - rcall("HGET", metaKey, "prevCount")
        -- If N > 1, add N-1 zeros to the list
        if N > 1 then
            local points = {}
            points[1] = delta
            for i = 2, N do
                points[i] = 0
            end
            for from, to in batches(#points, 7000) do
                rcall("LPUSH", dataPointsList, unpack(points, from, to))
            end
        else
            -- LPUSH delta to the list
            rcall("LPUSH", dataPointsList, delta)
        end
        -- LTRIM to keep list to its max size
        rcall("LTRIM", dataPointsList, 0, maxDataPoints - 1)
        -- update prev count with current count
        rcall("HSET", metaKey, "prevCount", count, "prevTS", timestamp)
    end
end
--[[
  Function to fetch the next job to process.
  Tries to get the next job to avoid an extra roundtrip if the queue is
  not closing and not rate limited.
  Input:
    waitKey - wait list key
    activeKey - active list key
    prioritizedKey - prioritized sorted set key
    eventStreamKey - event stream key
    rateLimiterKey - rate limiter key
    delayedKey - delayed sorted set key
    metaKey - meta hash key
    pcKey - priority counter key
    markerKey - marker key
    prefix - keys prefix
    timestamp - current timestamp
    opts - options table:
      token (required) - lock token used when locking jobs
      lockDuration (required) - lock duration for acquired jobs
      limiter (optional) - rate limiter options table (e.g. { max = number })
]]
-- Includes
--[[
  Function to get queue metadata.
]]
local function getQueueMetadata(queueMetaKey, activeKey, waitKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency", "max", "duration")
  if queueAttributes[1] then
    return true, queueAttributes[3], queueAttributes[4]
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      if activeCount >= tonumber(queueAttributes[2]) then
        return true, queueAttributes[3], queueAttributes[4]
      else
        return false, queueAttributes[3], queueAttributes[4]
      end
    end
  end
  return false, queueAttributes[3], queueAttributes[4]
end
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
--[[
  Function to get current rate limit ttl.
]]
local function getRateLimitTTL(maxJobs, rateLimiterKey)
  if maxJobs and maxJobs <= tonumber(rcall("GET", rateLimiterKey) or 0) then
    local pttl = rcall("PTTL", rateLimiterKey)
    if pttl == 0 then
      rcall("DEL", rateLimiterKey)
    end
    if pttl > 0 then
      return pttl
    end
  end
  return 0
end
--[[
  Function to move job from prioritized state to active.
]]
local function moveJobFromPrioritizedToActive(priorityKey, activeKey, priorityCounterKey)
  local prioritizedJob = rcall("ZPOPMIN", priorityKey)
  if #prioritizedJob > 0 then
    rcall("LPUSH", activeKey, prioritizedJob[1])
    return prioritizedJob[1]
  else
    rcall("DEL", priorityCounterKey)
  end
end
--[[
  Function to move job from wait state to active.
  Input:
    opts - token - lock token
    opts - lockDuration
    opts - limiter
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function prepareJobForProcessing(keyPrefix, rateLimiterKey, eventStreamKey,
    jobId, processedOn, maxJobs, limiterDuration, markerKey, opts)
  local jobKey = keyPrefix .. jobId
  -- Check if we need to perform rate limiting.
  if maxJobs then
    local isDeferredFailure = rcall("HEXISTS", jobKey, "defa") == 1
    if not isDeferredFailure then
      local jobCounter = tonumber(rcall("INCR", rateLimiterKey))
      if jobCounter == 1 then
        local integerDuration = math.floor(math.abs(limiterDuration))
        rcall("PEXPIRE", rateLimiterKey, integerDuration)
      end
    end
  end
  -- get a lock
  if opts['token'] ~= "0" then
    local lockKey = jobKey .. ':lock'
    rcall("SET", lockKey, opts['token'], "PX", opts['lockDuration'])
  end
  local optionalValues = {}
  if opts['name'] then
    -- Set "processedBy" field to the worker name
    table.insert(optionalValues, "pb")
    table.insert(optionalValues, opts['name'])
  end
  rcall("XADD", eventStreamKey, "*", "event", "active", "jobId", jobId, "prev", "waiting")
  rcall("HMSET", jobKey, "processedOn", processedOn, unpack(optionalValues))
  rcall("HINCRBY", jobKey, "ats", 1)
  addBaseMarkerIfNeeded(markerKey, false)
  -- rate limit delay must be 0 in this case to prevent adding more delay
  -- when job that is moved to active needs to be processed
  return {rcall("HGETALL", jobKey), jobId, 0, 0} -- get job data
end
--[[
  Updates the delay set, by moving delayed jobs that should
  be processed now to "wait".
     Events:
      'waiting'
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
-- Try to get as much as 1000 jobs at once
local function promoteDelayedJobs(delayedKey, markerKey, targetKey, prioritizedKey,
                                  eventStreamKey, prefix, timestamp, priorityCounterKey, isPaused)
    local jobs = rcall("ZRANGEBYSCORE", delayedKey, 0, (timestamp + 1) * 0x1000 - 1, "LIMIT", 0, 1000)
    if (#jobs > 0) then
        rcall("ZREM", delayedKey, unpack(jobs))
        for _, jobId in ipairs(jobs) do
            local jobKey = prefix .. jobId
            local priority =
                tonumber(rcall("HGET", jobKey, "priority")) or 0
            if priority == 0 then
                -- LIFO or FIFO
                rcall("LPUSH", targetKey, jobId)
            else
                local score = getPriorityScore(priority, priorityCounterKey)
                rcall("ZADD", prioritizedKey, score, jobId)
            end
            -- Emit waiting event
            rcall("XADD", eventStreamKey, "*", "event", "waiting", "jobId",
                  jobId, "prev", "delayed")
            rcall("HSET", jobKey, "delay", 0)
        end
        addBaseMarkerIfNeeded(markerKey, isPaused)
    end
end
local function fetchNextJob(waitKey, activeKey, prioritizedKey, eventStreamKey,
    rateLimiterKey, delayedKey, metaKey, pcKey, markerKey, prefix,
    timestamp, opts)
    local isPausedOrMaxed, rateLimitMax, rateLimitDuration =
        getQueueMetadata(metaKey, activeKey, waitKey)
    -- Check if there are delayed jobs that can be promoted
    promoteDelayedJobs(delayedKey, markerKey, waitKey, prioritizedKey,
        eventStreamKey, prefix, timestamp, pcKey, isPausedOrMaxed)
    local maxJobs = tonumber(rateLimitMax or (opts['limiter'] and opts['limiter']['max']))
    -- Check if we are rate limited first.
    local expireTime = getRateLimitTTL(maxJobs, rateLimiterKey)
    if expireTime > 0 then
        return {0, 0, expireTime, 0}
    end
    -- paused or maxed queue
    if isPausedOrMaxed then
        return {0, 0, 0, 0}
    end
    local limiterDuration = (opts['limiter'] and opts['limiter']['duration']) or rateLimitDuration
    local jobId = rcall("RPOPLPUSH", waitKey, activeKey)
    if jobId then
        -- Markers in waitlist DEPRECATED in v5: Remove in v6.
        if string.sub(jobId, 1, 2) == "0:" then
            rcall("LREM", activeKey, 1, jobId)
            -- If jobId is special ID 0:delay (delay greater than 0), then there is no job to process
            -- but if ID is 0:0, then there is at least 1 prioritized job to process
            if jobId == "0:0" then
                jobId = moveJobFromPrioritizedToActive(prioritizedKey, activeKey, pcKey)
                return prepareJobForProcessing(prefix, rateLimiterKey,
                    eventStreamKey, jobId, timestamp, maxJobs,
                    limiterDuration, markerKey, opts)
            end
        else
            return prepareJobForProcessing(prefix, rateLimiterKey,
                eventStreamKey, jobId, timestamp, maxJobs,
                limiterDuration, markerKey, opts)
        end
    else
        jobId = moveJobFromPrioritizedToActive(prioritizedKey, activeKey, pcKey)
        if jobId then
            return prepareJobForProcessing(prefix, rateLimiterKey,
                eventStreamKey, jobId, timestamp, maxJobs,
                limiterDuration, markerKey, opts)
        end
    end
    -- Return the timestamp for the next delayed job if any.
    local nextTimestamp = getNextDelayedTimestamp(delayedKey)
    if nextTimestamp ~= nil then
        -- The result is guaranteed to be positive, since the
        -- ZRANGEBYSCORE command would have return a job otherwise.
        return {0, 0, 0, nextTimestamp}
    end
end
--[[
  Function to recursively move from waitingChildren to failed.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized)
  if no pending dependencies.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized) if needed.
]]
-- Includes
--[[
  Move parent to a wait status (wait, prioritized or delayed)
]]
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    local parentWaitKey = parentQueueKey .. ":wait"
    local parentActiveKey = parentQueueKey .. ":active"
    local parentMetaKey = parentQueueKey .. ":meta"
    local parentMarkerKey = parentQueueKey .. ":marker"
    local jobAttributes = rcall("HMGET", parentKey, "priority", "delay")
    local priority = tonumber(jobAttributes[1]) or 0
    local delay = tonumber(jobAttributes[2]) or 0
    if delay > 0 then
        local delayedTimestamp = tonumber(timestamp) + delay
        local score = delayedTimestamp * 0x1000
        local parentDelayedKey = parentQueueKey .. ":delayed"
        rcall("ZADD", parentDelayedKey, score, parentId)
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "delayed", "jobId", parentId, "delay",
            delayedTimestamp)
        addDelayMarkerIfNeeded(parentMarkerKey, parentDelayedKey)
    else
        if priority == 0 then
            local isParentPausedOrMaxed =
                isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobInTargetList(parentWaitKey, parentMarkerKey, "RPUSH", isParentPausedOrMaxed, parentId)
        else
            local isPausedOrMaxed = isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobWithPriority(parentMarkerKey, parentQueueKey .. ":prioritized", priority, parentId,
                parentQueueKey .. ":pc", isPausedOrMaxed)
        end
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "waiting", "jobId", parentId, "prev",
            "waiting-children")
    end
end
local function moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  if rcall("EXISTS", parentKey) == 1 then
    local parentWaitingChildrenKey = parentQueueKey .. ":waiting-children"
    if rcall("ZSCORE", parentWaitingChildrenKey, parentId) then    
      rcall("ZREM", parentWaitingChildrenKey, parentId)
      moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    end
  end
end
local function moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey,
  parentId, timestamp)
  local doNotHavePendingDependencies = rcall("SCARD", parentDependenciesKey) == 0
  if doNotHavePendingDependencies then
    moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  end
end
local handleChildFailureAndMoveParentToWait = function (parentQueueKey, parentKey, parentId, jobIdKey, timestamp)
  if rcall("EXISTS", parentKey) == 1 then
    local parentWaitingChildrenKey = parentQueueKey .. ":waiting-children"
    local parentDelayedKey = parentQueueKey .. ":delayed"
    local parentWaitingChildrenOrDelayedKey
    if rcall("ZSCORE", parentWaitingChildrenKey, parentId) then
      parentWaitingChildrenOrDelayedKey = parentWaitingChildrenKey
    elseif rcall("ZSCORE", parentDelayedKey, parentId) then
      parentWaitingChildrenOrDelayedKey = parentDelayedKey
      rcall("HSET", parentKey, "delay", 0)
    end
    if parentWaitingChildrenOrDelayedKey then
      rcall("ZREM", parentWaitingChildrenOrDelayedKey, parentId)
      local deferredFailure = "child " .. jobIdKey .. " failed"
      rcall("HSET", parentKey, "defa", deferredFailure)
      moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    else
      if not rcall("ZSCORE", parentQueueKey .. ":failed", parentId) then
        local deferredFailure = "child " .. jobIdKey .. " failed"
        rcall("HSET", parentKey, "defa", deferredFailure)
      end
    end
  end
end
local moveChildFromDependenciesIfNeeded = function (rawParentData, childKey, failedReason, timestamp)
  if rawParentData then
    local parentData = cjson.decode(rawParentData)
    local parentKey = parentData['queueKey'] .. ':' .. parentData['id']
    local parentDependenciesChildrenKey = parentKey .. ":dependencies"
    if parentData['fpof'] then
      if rcall("SREM", parentDependenciesChildrenKey, childKey) == 1 then
        local parentUnsuccessfulChildrenKey = parentKey .. ":unsuccessful"
        rcall("ZADD", parentUnsuccessfulChildrenKey, timestamp, childKey)
        handleChildFailureAndMoveParentToWait(
          parentData['queueKey'],
          parentKey,
          parentData['id'],
          childKey,
          timestamp
        )
      end
    elseif parentData['cpof'] then
      if rcall("SREM", parentDependenciesChildrenKey, childKey) == 1 then
        local parentFailedChildrenKey = parentKey .. ":failed"
        rcall("HSET", parentFailedChildrenKey, childKey, failedReason)
        moveParentToWaitIfNeeded(parentData['queueKey'], parentKey, parentData['id'], timestamp)
      end
    elseif parentData['idof'] or parentData['rdof'] then
      if rcall("SREM", parentDependenciesChildrenKey, childKey) == 1 then
        moveParentToWaitIfNoPendingDependencies(parentData['queueKey'], parentDependenciesChildrenKey,
          parentKey, parentData['id'], timestamp)
        if parentData['idof'] then
          local parentFailedChildrenKey = parentKey .. ":failed"
          rcall("HSET", parentFailedChildrenKey, childKey, failedReason)
        end
      end
    end
  end
end
--[[
  Function to remove deduplication key if needed
  when a job is moved to completed or failed states.
]]
local function removeDeduplicationKeyIfNeededOnFinalization(prefixKey,
  deduplicationId, jobId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local pttl = rcall("PTTL", deduplicationKey)
    if pttl == 0 then
      return rcall("DEL", deduplicationKey)
    end
    if pttl == -1 then
      local currentJobId = rcall('GET', deduplicationKey)
      if currentJobId and currentJobId == jobId then
        return rcall("DEL", deduplicationKey)
      end
    end
  end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
--[[
  Functions to remove jobs by max age.
]]
-- Includes
--[[
  Function to remove job.
]]
-- Includes
--[[
  Function to remove deduplication key if needed
  when a job is being removed.
]]
local function removeDeduplicationKeyIfNeededOnRemoval(prefixKey,
  jobId, deduplicationId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local currentJobId = rcall('GET', deduplicationKey)
    if currentJobId and currentJobId == jobId then
      rcall("DEL", deduplicationKey)
      -- Also clean up any pending dedup-next data for this dedup ID
      rcall("DEL", prefixKey .. "dn:" .. deduplicationId)
      return 1
    end
  end
end
--[[
  Check if this job has a parent. If so we will just remove it from
  the parent child list, but if it is the last child we should move the parent to "wait/paused"
  which requires code from "moveToFinished"
]]
-- Includes
--[[
  Functions to destructure job key.
  Just a bit of warning, these functions may be a bit slow and affect performance significantly.
]]
local getJobIdFromKey = function (jobKey)
  return string.match(jobKey, ".*:(.*)")
end
local getJobKeyPrefix = function (jobKey, jobId)
  return string.sub(jobKey, 0, #jobKey - #jobId)
end
local function _moveParentToWait(parentPrefix, parentId, emitEvent)
  local isPausedOrMaxed =
    isQueuePausedOrMaxed(parentPrefix .. "meta", parentPrefix .. "active")
  addJobInTargetList(parentPrefix .. "wait", parentPrefix .. "marker", "RPUSH", isPausedOrMaxed, parentId)
  if emitEvent then
    local parentEventStream = parentPrefix .. "events"
    rcall("XADD", parentEventStream, "*", "event", "waiting", "jobId", parentId, "prev", "waiting-children")
  end
end
local function removeParentDependencyKey(jobKey, hard, parentKey, baseKey)
  if parentKey then
    local parentDependenciesKey = parentKey .. ":dependencies"
    local result = rcall("SREM", parentDependenciesKey, jobKey)
    if result > 0 then
      local pendingDependencies = rcall("SCARD", parentDependenciesKey)
      if pendingDependencies == 0 then
        local parentId = getJobIdFromKey(parentKey)
        local parentPrefix = getJobKeyPrefix(parentKey, parentId)
        local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
        if numRemovedElements == 1 then
          if hard then -- remove parent in same queue
            if parentPrefix == baseKey then
              local parentDeduplicationId = rcall("HGET", parentKey, "deid")
              removeParentDependencyKey(parentKey, hard, nil, baseKey)
              removeJobKeys(parentKey)
              removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
            else
              _moveParentToWait(parentPrefix, parentId)
            end
          else
            _moveParentToWait(parentPrefix, parentId, true)
          end
        end
      end
      return true
    end
  else
    local missedParentKey = rcall("HGET", jobKey, "parentKey")
    if( (type(missedParentKey) == "string") and missedParentKey ~= ""
      and (rcall("EXISTS", missedParentKey) == 1)) then
      local parentDependenciesKey = missedParentKey .. ":dependencies"
      local result = rcall("SREM", parentDependenciesKey, jobKey)
      if result > 0 then
        local pendingDependencies = rcall("SCARD", parentDependenciesKey)
        if pendingDependencies == 0 then
          local parentId = getJobIdFromKey(missedParentKey)
          local parentPrefix = getJobKeyPrefix(missedParentKey, parentId)
          local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
          if numRemovedElements == 1 then
            if hard then
              if parentPrefix == baseKey then
                local parentDeduplicationId = rcall("HGET", missedParentKey, "deid")
                removeParentDependencyKey(missedParentKey, hard, nil, baseKey)
                removeJobKeys(missedParentKey)
                removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
              else
                _moveParentToWait(parentPrefix, parentId)
              end
            else
              _moveParentToWait(parentPrefix, parentId, true)
            end
          end
        end
        return true
      end
    end
  end
  return false
end
local function removeJob(jobId, hard, baseKey, shouldRemoveDeduplicationKey)
  local jobKey = baseKey .. jobId
  removeParentDependencyKey(jobKey, hard, nil, baseKey)
  if shouldRemoveDeduplicationKey then
    local deduplicationId = rcall("HGET", jobKey, "deid")
    removeDeduplicationKeyIfNeededOnRemoval(baseKey, jobId, deduplicationId)
  end
  removeJobKeys(jobKey)
end
local function removeJobsByMaxAge(timestamp, maxAge, targetSet, prefix, maxLimit)
  local start = timestamp - maxAge * 1000
  local jobIds = rcall("ZREVRANGEBYSCORE", targetSet, start, "-inf", "LIMIT", 0, maxLimit)
  for i, jobId in ipairs(jobIds) do
    removeJob(jobId, false, prefix, false --[[remove debounce key]])
  end
  if #jobIds > 0 then
    if #jobIds < maxLimit then
      rcall("ZREMRANGEBYSCORE", targetSet, "-inf", start)
    else
      for from, to in batches(#jobIds, 7000) do
        rcall("ZREM", targetSet, unpack(jobIds, from, to))
      end
    end
  end
end
--[[
  Functions to remove jobs by max count.
]]
-- Includes
local function removeJobsByMaxCount(maxCount, targetSet, prefix)
  local start = maxCount
  local jobIds = rcall("ZREVRANGE", targetSet, start, -1)
  for i, jobId in ipairs(jobIds) do
    removeJob(jobId, false, prefix, false --[[remove debounce key]])
  end
  rcall("ZREMRANGEBYRANK", targetSet, 0, -(maxCount + 1))
end
local function removeLock(jobKey, stalledKey, token, jobId)
  if token ~= "0" then
    local lockKey = jobKey .. ':lock'
    local lockToken = rcall("GET", lockKey)
    if lockToken == token then
      rcall("DEL", lockKey)
      rcall("SREM", stalledKey, jobId)
    else
      if lockToken then
        -- Lock exists but token does not match
        return -6
      else
        -- Lock is missing completely
        return -2
      end
    end
  end
  return 0
end
--[[
  Function to create a new job from stored dedup-next data
  when a deduplicated job with keepLastIfActive finishes.
  At most one next job is created per deduplication ID.
  Multiple triggers while active overwrite the dedup-next data,
  so only the latest data is used.
]]
-- Includes
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to set the deduplication key for a job.
  Uses TTL from deduplication opts if provided.
]]
local function setDeduplicationKey(deduplicationKey, jobId, deduplicationOpts)
    local ttl = deduplicationOpts and deduplicationOpts['ttl']
    if ttl and ttl > 0 then
        rcall('SET', deduplicationKey, jobId, 'PX', ttl)
    else
        rcall('SET', deduplicationKey, jobId)
    end
end
--[[
  Shared helper to store a job and enqueue it into the appropriate list/set.
  Handles delayed, prioritized, and standard (LIFO/FIFO) jobs.
  Emits the appropriate event after enqueuing ("delayed" or "waiting").
  Returns delay, priority from storeJob.
]]
-- Includes
--[[
  Adds a delayed job to the queue by doing the following:
    - Creates a new job key with the job data.
    - adds to delayed zset.
    - Emits a global event 'delayed' if the job is delayed.
]]
-- Includes
--[[
  Bake in the job id first 12 bits into the timestamp
  to guarantee correct execution order of delayed jobs
  (up to 4096 jobs per given timestamp or 4096 jobs apart per timestamp)
  WARNING: Jobs that are so far apart that they wrap around will cause FIFO to fail
]]
local function getDelayedScore(delayedKey, timestamp, delay)
  local delayedTimestamp = (delay > 0 and (tonumber(timestamp) + delay)) or tonumber(timestamp)
  local minScore = delayedTimestamp * 0x1000
  local maxScore = (delayedTimestamp + 1 ) * 0x1000 - 1
  local result = rcall("ZREVRANGEBYSCORE", delayedKey, maxScore,
    minScore, "WITHSCORES","LIMIT", 0, 1)
  if #result then
    local currentMaxScore = tonumber(result[2])
    if currentMaxScore ~= nil then
      if currentMaxScore >= maxScore then
        return maxScore, delayedTimestamp
      else
        return currentMaxScore + 1, delayedTimestamp
      end
    end
  end
  return minScore, delayedTimestamp
end
local function addDelayedJob(jobId, delayedKey, eventsKey, timestamp,
  maxEvents, markerKey, delay)
  local score, delayedTimestamp = getDelayedScore(delayedKey, timestamp, tonumber(delay))
  rcall("ZADD", delayedKey, score, jobId)
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "delayed",
    "jobId", jobId, "delay", delayedTimestamp)
  -- mark that a delayed job is available
  addDelayMarkerIfNeeded(markerKey, delayedKey)
end
--[[
  Function to store a job
]]
local function storeJob(eventsKey, jobIdKey, jobId, name, data, opts, timestamp,
                        parentKey, parentData, repeatJobKey)
    local jsonOpts = cjson.encode(opts)
    local delay = opts['delay'] or 0
    local priority = opts['priority'] or 0
    local debounceId = opts['de'] and opts['de']['id']
    local optionalValues = {}
    if parentKey ~= nil then
        table.insert(optionalValues, "parentKey")
        table.insert(optionalValues, parentKey)
        table.insert(optionalValues, "parent")
        table.insert(optionalValues, parentData)
    end
    if repeatJobKey then
        table.insert(optionalValues, "rjk")
        table.insert(optionalValues, repeatJobKey)
    end
    if debounceId then
        table.insert(optionalValues, "deid")
        table.insert(optionalValues, debounceId)
    end
    rcall("HMSET", jobIdKey, "name", name, "data", data, "opts", jsonOpts,
          "timestamp", timestamp, "delay", delay, "priority", priority,
          unpack(optionalValues))
    rcall("XADD", eventsKey, "*", "event", "added", "jobId", jobId, "name", name)
    return delay, priority
end
local function storeAndEnqueueJob(eventsKey, jobIdKey, jobId, name, data, opts,
    timestamp, parentKey, parentData, repeatJobKey, maxEvents,
    waitKey, pausedKey, activeKey, metaKey, prioritizedKey,
    priorityCounterKey, delayedKey, markerKey)
  local delay, priority = storeJob(eventsKey, jobIdKey, jobId, name, data,
      opts, timestamp, parentKey, parentData, repeatJobKey)
  if delay ~= 0 and delayedKey then
    addDelayedJob(jobId, delayedKey, eventsKey, timestamp, maxEvents, markerKey, delay)
  else
    local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, activeKey)
    if priority > 0 then
      addJobWithPriority(markerKey, prioritizedKey, priority, jobId,
          priorityCounterKey, isPausedOrMaxed)
    else
      local pushCmd = opts['lifo'] and 'RPUSH' or 'LPUSH'
      addJobInTargetList(waitKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
    end
    rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "waiting",
        "jobId", jobId)
  end
  return delay, priority
end
local function requeueDeduplicatedJob(prefix, deduplicationId, eventStreamKey,
    metaKey, activeKey, waitKey, pausedKey, markerKey, prioritizedKey,
    priorityCounterKey, delayedKey, timestamp)
  local deduplicationNextKey = prefix .. "dn:" .. deduplicationId
  if rcall("EXISTS", deduplicationNextKey) == 1 then
    local nextData = rcall("HMGET", deduplicationNextKey,
        "name", "data", "opts", "pk", "pd", "pdk", "rjk", "jid")
    -- Always increment the counter to keep it monotonic
    local nextId = rcall("INCR", prefix .. "id") .. ""
    local storedJobId = nextData[8] -- index 8 = "jid" (8th field in the HMGET call above)
    local newJobId
    if storedJobId then
      newJobId = storedJobId
    else
      newJobId = nextId
    end
    local newJobIdKey = prefix .. newJobId
    local newOpts = cjson.decode(nextData[3])
    local deduplicationKey = prefix .. "de:" .. deduplicationId
    local parentKey = nextData[4] or nil
    local parentData = nextData[5] or nil
    local parentDependenciesKey = nextData[6] or nil
    local repeatJobKey = nextData[7] or nil
    -- Set dedup key for the new job (without TTL when keepLastIfActive,
    -- so the key outlives the job's active duration)
    local deOpts = newOpts['de']
    if deOpts and deOpts['keepLastIfActive'] then
      rcall('SET', deduplicationKey, newJobId)
    else
      setDeduplicationKey(deduplicationKey, newJobId, deOpts)
    end
    -- Store and enqueue using the shared helper (handles priority/lifo/delayed)
    local maxEvents = getOrSetMaxEvents(metaKey)
    storeAndEnqueueJob(eventStreamKey, newJobIdKey, newJobId, nextData[1], nextData[2],
        newOpts, timestamp, parentKey, parentData, repeatJobKey, maxEvents,
        waitKey, pausedKey, activeKey, metaKey, prioritizedKey,
        priorityCounterKey, delayedKey, markerKey)
    -- Register as child dependency if the job has a parent
    if parentDependenciesKey then
      rcall("SADD", parentDependenciesKey, newJobIdKey)
    end
    -- Only delete the dedup-next hash after the job is fully created,
    -- so that if any step above errors, the data is not permanently lost.
    rcall("DEL", deduplicationNextKey)
  end
end
--[[
  Function to trim events, default 10000.
]]
-- Includes
local function trimEvents(metaKey, eventStreamKey)
  local maxEvents = getOrSetMaxEvents(metaKey)
  if maxEvents then
    rcall("XTRIM", eventStreamKey, "MAXLEN", "~", maxEvents)
  else
    rcall("XTRIM", eventStreamKey, "MAXLEN", "~", 10000)
  end
end
--[[
  Validate and move or add dependencies to parent.
]]
-- Includes
local function updateParentDepsIfNeeded(parentKey, parentQueueKey, parentDependenciesKey,
  parentId, jobIdKey, returnvalue, timestamp )
  local processedSet = parentKey .. ":processed"
  rcall("HSET", processedSet, jobIdKey, returnvalue)
  moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey, parentId, timestamp)
end
--[[
  Function to update a bunch of fields in a job.
]]
local function updateJobFields(jobKey, msgpackedFields)
  if msgpackedFields and #msgpackedFields > 0 then
    local fieldsToUpdate = cmsgpack.unpack(msgpackedFields)
    if fieldsToUpdate then
      rcall("HMSET", jobKey, unpack(fieldsToUpdate))
    end
  end
end
local jobIdKey = KEYS[12]
if rcall("EXISTS", jobIdKey) == 1 then -- Make sure job exists
    -- Make sure it does not have pending dependencies
    -- It must happen before removing lock
    if ARGV[5] == "completed" then
        if rcall("SCARD", jobIdKey .. ":dependencies") ~= 0 then
            return -4
        end
        if rcall("ZCARD", jobIdKey .. ":unsuccessful") ~= 0 then
            return -9
        end
    end
    local opts = cmsgpack.unpack(ARGV[8])
    local token = opts['token']
    local errorCode = removeLock(jobIdKey, KEYS[5], token, ARGV[1])
    if errorCode < 0 then
        return errorCode
    end
    updateJobFields(jobIdKey, ARGV[9]);
    local attempts = opts['attempts']
    local maxMetricsSize = opts['maxMetricsSize']
    local maxCount = opts['keepJobs']['count']
    local maxAge = opts['keepJobs']['age']
    local maxLimit = opts['keepJobs']['limit'] or 1000
    local jobAttributes = rcall("HMGET", jobIdKey, "parentKey", "parent", "deid")
    local parentKey = jobAttributes[1] or ""
    local parentId = ""
    local parentQueueKey = ""
    if jobAttributes[2] then -- TODO: need to revisit this logic if it's still needed
        local jsonDecodedParent = cjson.decode(jobAttributes[2])
        parentId = jsonDecodedParent['id']
        parentQueueKey = jsonDecodedParent['queueKey']
    end
    local jobId = ARGV[1]
    local timestamp = ARGV[2]
    -- Remove from active list (if not active we shall return error)
    local numRemovedElements = rcall("LREM", KEYS[2], -1, jobId)
    if (numRemovedElements < 1) then
        return -3
    end
    local eventStreamKey = KEYS[4]
    local metaKey = KEYS[9]
    -- Trim events before emitting them to avoid trimming events emitted in this script
    trimEvents(metaKey, eventStreamKey)
    local prefix = ARGV[7]
    removeDeduplicationKeyIfNeededOnFinalization(prefix, jobAttributes[3], jobId)
    -- Check if there is requeue data for this dedup ID (keepLastIfActive mode)
    if jobAttributes[3] then
      requeueDeduplicatedJob(prefix, jobAttributes[3], eventStreamKey,
          metaKey, KEYS[2], KEYS[1], KEYS[8], KEYS[14], KEYS[3], KEYS[10],
          KEYS[7], timestamp)
    end
    -- If job has a parent we need to
    -- 1) remove this job id from parents dependencies
    -- 2) move the job Id to parent "processed" set
    -- 3) push the results into parent "results" list
    -- 4) if parent's dependencies is empty, then move parent to "wait/paused". Note it may be a different queue!.
    if parentId == "" and parentKey ~= "" then
        parentId = getJobIdFromKey(parentKey)
        parentQueueKey = getJobKeyPrefix(parentKey, ":" .. parentId)
    end
    if parentId ~= "" then
        if ARGV[5] == "completed" then
            local dependenciesSet = parentKey .. ":dependencies"
            if rcall("SREM", dependenciesSet, jobIdKey) == 1 then
                updateParentDepsIfNeeded(parentKey, parentQueueKey, dependenciesSet, parentId, jobIdKey, ARGV[4],
                    timestamp)
            end
        else
            moveChildFromDependenciesIfNeeded(jobAttributes[2], jobIdKey, ARGV[4], timestamp)
        end
    end
    local attemptsMade = rcall("HINCRBY", jobIdKey, "atm", 1)
    -- Remove job?
    if maxCount ~= 0 then
        local targetSet = KEYS[11]
        -- Add to complete/failed set
        rcall("ZADD", targetSet, timestamp, jobId)
        rcall("HSET", jobIdKey, ARGV[3], ARGV[4], "finishedOn", timestamp)
        -- "returnvalue" / "failedReason" and "finishedOn"
        if ARGV[5] == "failed" then
            rcall("HDEL", jobIdKey, "defa")
        end
        -- Remove old jobs?
        if maxAge ~= nil then
            removeJobsByMaxAge(timestamp, maxAge, targetSet, prefix, maxLimit)
        end
        if maxCount ~= nil and maxCount > 0 then
            removeJobsByMaxCount(maxCount, targetSet, prefix)
        end
    else
        removeJobKeys(jobIdKey)
        if parentKey ~= "" then
            -- TODO: when a child is removed when finished, result or failure in parent
            -- must not be deleted, those value references should be deleted when the parent
            -- is deleted
            removeParentDependencyKey(jobIdKey, false, parentKey, prefix)
        end
    end
    rcall("XADD", eventStreamKey, "*", "event", ARGV[5], "jobId", jobId, ARGV[3], ARGV[4], "prev", "active")
    if ARGV[5] == "failed" then
        if tonumber(attemptsMade) >= tonumber(attempts) then
            rcall("XADD", eventStreamKey, "*", "event", "retries-exhausted", "jobId", jobId, "attemptsMade",
                attemptsMade)
        end
    end
    -- Collect metrics
    if maxMetricsSize ~= "" then
        collectMetrics(KEYS[13], KEYS[13] .. ':data', maxMetricsSize, timestamp)
    end
    -- Try to get next job to avoid an extra roundtrip if the queue is not closing,
    -- and not rate limited.
    if (ARGV[6] == "1") then
        local result = fetchNextJob(KEYS[1], KEYS[2], KEYS[3], eventStreamKey,
            KEYS[6], KEYS[7], metaKey, KEYS[10], KEYS[14], prefix,
            timestamp, opts)
        if result then
            return result
        end
    end
    local waitLen = rcall("LLEN", KEYS[1])
    if waitLen == 0 then
        local activeLen = rcall("LLEN", KEYS[2])
        if activeLen == 0 then
            local prioritizedLen = rcall("ZCARD", KEYS[3])
            if prioritizedLen == 0 then
                rcall("XADD", eventStreamKey, "*", "event", "drained")
            end
        end
    end
    return 0
else
    return -1
end
`,keys:14},pr={name:`moveToWaitingChildren`,content:`--[[
  Moves job from active to waiting children set.
  Input:
    KEYS[1] active key
    KEYS[2] wait-children key
    KEYS[3] job key
    KEYS[4] job dependencies key
    KEYS[5] job unsuccessful key
    KEYS[6] stalled key
    KEYS[7] events key
    ARGV[1] token
    ARGV[2] child key
    ARGV[3] timestamp
    ARGV[4] jobId
    ARGV[5] prefix
  Output:
    0 - OK
    1 - There are not pending dependencies.
   -1 - Missing job.
   -2 - Missing lock
   -3 - Job not in active set
   -9 - Job has failed children
]]
local rcall = redis.call
local activeKey = KEYS[1]
local waitingChildrenKey = KEYS[2]
local jobKey = KEYS[3]
local jobDependenciesKey = KEYS[4]
local jobUnsuccessfulKey = KEYS[5]
local stalledKey = KEYS[6]
local eventStreamKey = KEYS[7]
local token = ARGV[1]
local timestamp = ARGV[3]
local jobId = ARGV[4]
--- Includes
local function removeLock(jobKey, stalledKey, token, jobId)
  if token ~= "0" then
    local lockKey = jobKey .. ':lock'
    local lockToken = rcall("GET", lockKey)
    if lockToken == token then
      rcall("DEL", lockKey)
      rcall("SREM", stalledKey, jobId)
    else
      if lockToken then
        -- Lock exists but token does not match
        return -6
      else
        -- Lock is missing completely
        return -2
      end
    end
  end
  return 0
end
local function removeJobFromActive(activeKey, stalledKey, jobKey, jobId,
    token)
  local errorCode = removeLock(jobKey, stalledKey, token, jobId)
  if errorCode < 0 then
    return errorCode
  end
  local numRemovedElements = rcall("LREM", activeKey, -1, jobId)
  if numRemovedElements < 1 then
    return -3
  end
  return 0
end
local function moveToWaitingChildren(activeKey, waitingChildrenKey, stalledKey, eventStreamKey,
    jobKey, jobId, timestamp, token)
  local errorCode = removeJobFromActive(activeKey, stalledKey, jobKey, jobId, token)
  if errorCode < 0 then
    return errorCode
  end
  local score = tonumber(timestamp)
  rcall("ZADD", waitingChildrenKey, score, jobId)
  rcall("XADD", eventStreamKey, "*", "event", "waiting-children", "jobId", jobId, 'prev', 'active')
  return 0
end
if rcall("EXISTS", jobKey) == 1 then
  if rcall("ZCARD", jobUnsuccessfulKey) ~= 0 then
    return -9
  else
    if ARGV[2] ~= "" then
      if rcall("SISMEMBER", jobDependenciesKey, ARGV[2]) ~= 0 then
        return moveToWaitingChildren(activeKey, waitingChildrenKey, stalledKey, eventStreamKey,
          jobKey, jobId, timestamp, token)
      end
      return 1
    else
      if rcall("SCARD", jobDependenciesKey) ~= 0 then 
        return moveToWaitingChildren(activeKey, waitingChildrenKey, stalledKey, eventStreamKey,
          jobKey, jobId, timestamp, token)
      end
      return 1
    end    
  end
end
return -1
`,keys:7},mr={name:`obliterate`,content:`--[[
  Completely obliterates a queue and all of its contents
  This command completely destroys a queue including all of its jobs, current or past 
  leaving no trace of its existence. Since this script needs to iterate to find all the job
  keys, consider that this call may be slow for very large queues.
  The queue needs to be "paused" or it will return an error
  If the queue has currently active jobs then the script by default will return error,
  however this behaviour can be overridden using the 'force' option.
  Input:
    KEYS[1] meta
    KEYS[2] base
    ARGV[1] count
    ARGV[2] force
]]
local maxCount = tonumber(ARGV[1])
local baseKey = KEYS[2]
local rcall = redis.call
-- Includes
--[[
  Functions to remove jobs.
]]
-- Includes
--[[
  Function to remove job.
]]
-- Includes
--[[
  Function to remove deduplication key if needed
  when a job is being removed.
]]
local function removeDeduplicationKeyIfNeededOnRemoval(prefixKey,
  jobId, deduplicationId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local currentJobId = rcall('GET', deduplicationKey)
    if currentJobId and currentJobId == jobId then
      rcall("DEL", deduplicationKey)
      -- Also clean up any pending dedup-next data for this dedup ID
      rcall("DEL", prefixKey .. "dn:" .. deduplicationId)
      return 1
    end
  end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
--[[
  Check if this job has a parent. If so we will just remove it from
  the parent child list, but if it is the last child we should move the parent to "wait/paused"
  which requires code from "moveToFinished"
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Functions to destructure job key.
  Just a bit of warning, these functions may be a bit slow and affect performance significantly.
]]
local getJobIdFromKey = function (jobKey)
  return string.match(jobKey, ".*:(.*)")
end
local getJobKeyPrefix = function (jobKey, jobId)
  return string.sub(jobKey, 0, #jobKey - #jobId)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function _moveParentToWait(parentPrefix, parentId, emitEvent)
  local isPausedOrMaxed =
    isQueuePausedOrMaxed(parentPrefix .. "meta", parentPrefix .. "active")
  addJobInTargetList(parentPrefix .. "wait", parentPrefix .. "marker", "RPUSH", isPausedOrMaxed, parentId)
  if emitEvent then
    local parentEventStream = parentPrefix .. "events"
    rcall("XADD", parentEventStream, "*", "event", "waiting", "jobId", parentId, "prev", "waiting-children")
  end
end
local function removeParentDependencyKey(jobKey, hard, parentKey, baseKey)
  if parentKey then
    local parentDependenciesKey = parentKey .. ":dependencies"
    local result = rcall("SREM", parentDependenciesKey, jobKey)
    if result > 0 then
      local pendingDependencies = rcall("SCARD", parentDependenciesKey)
      if pendingDependencies == 0 then
        local parentId = getJobIdFromKey(parentKey)
        local parentPrefix = getJobKeyPrefix(parentKey, parentId)
        local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
        if numRemovedElements == 1 then
          if hard then -- remove parent in same queue
            if parentPrefix == baseKey then
              local parentDeduplicationId = rcall("HGET", parentKey, "deid")
              removeParentDependencyKey(parentKey, hard, nil, baseKey)
              removeJobKeys(parentKey)
              removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
            else
              _moveParentToWait(parentPrefix, parentId)
            end
          else
            _moveParentToWait(parentPrefix, parentId, true)
          end
        end
      end
      return true
    end
  else
    local missedParentKey = rcall("HGET", jobKey, "parentKey")
    if( (type(missedParentKey) == "string") and missedParentKey ~= ""
      and (rcall("EXISTS", missedParentKey) == 1)) then
      local parentDependenciesKey = missedParentKey .. ":dependencies"
      local result = rcall("SREM", parentDependenciesKey, jobKey)
      if result > 0 then
        local pendingDependencies = rcall("SCARD", parentDependenciesKey)
        if pendingDependencies == 0 then
          local parentId = getJobIdFromKey(missedParentKey)
          local parentPrefix = getJobKeyPrefix(missedParentKey, parentId)
          local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
          if numRemovedElements == 1 then
            if hard then
              if parentPrefix == baseKey then
                local parentDeduplicationId = rcall("HGET", missedParentKey, "deid")
                removeParentDependencyKey(missedParentKey, hard, nil, baseKey)
                removeJobKeys(missedParentKey)
                removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
              else
                _moveParentToWait(parentPrefix, parentId)
              end
            else
              _moveParentToWait(parentPrefix, parentId, true)
            end
          end
        end
        return true
      end
    end
  end
  return false
end
local function removeJob(jobId, hard, baseKey, shouldRemoveDeduplicationKey)
  local jobKey = baseKey .. jobId
  removeParentDependencyKey(jobKey, hard, nil, baseKey)
  if shouldRemoveDeduplicationKey then
    local deduplicationId = rcall("HGET", jobKey, "deid")
    removeDeduplicationKeyIfNeededOnRemoval(baseKey, jobId, deduplicationId)
  end
  removeJobKeys(jobKey)
end
local function removeJobs(keys, hard, baseKey, max)
  for i, key in ipairs(keys) do
    removeJob(key, hard, baseKey, true --[[remove debounce key]])
  end
  return max - #keys
end
--[[
  Functions to remove jobs.
]]
-- Includes
--[[
  Function to filter out jobs to ignore from a table.
]]
local function filterOutJobsToIgnore(jobs, jobsToIgnore)
  local filteredJobs = {}
  for i = 1, #jobs do
    if not jobsToIgnore[jobs[i]] then
      table.insert(filteredJobs, jobs[i])
    end
  end
  return filteredJobs
end
local function getListItems(keyName, max)
  return rcall('LRANGE', keyName, 0, max - 1)
end
local function removeListJobs(keyName, hard, baseKey, max, jobsToIgnore)
  local jobs = getListItems(keyName, max)
  if jobsToIgnore then
    jobs = filterOutJobsToIgnore(jobs, jobsToIgnore)
  end
  local count = removeJobs(jobs, hard, baseKey, max)
  rcall("LTRIM", keyName, #jobs, -1)
  return count
end
-- Includes
--[[
  Function to loop in batches.
  Just a bit of warning, some commands as ZREM
  could receive a maximum of 7000 parameters per call.
]]
local function batches(n, batchSize)
  local i = 0
  return function()
    local from = i * batchSize + 1
    i = i + 1
    if (from <= n) then
      local to = math.min(from + batchSize - 1, n)
      return from, to
    end
  end
end
--[[
  Function to get ZSet items.
]]
local function getZSetItems(keyName, max)
  return rcall('ZRANGE', keyName, 0, max - 1)
end
local function removeZSetJobs(keyName, hard, baseKey, max, jobsToIgnore)
  local jobs = getZSetItems(keyName, max)
  if jobsToIgnore then
    jobs = filterOutJobsToIgnore(jobs, jobsToIgnore)
  end
  local count = removeJobs(jobs, hard, baseKey, max)
  if(#jobs > 0) then
    for from, to in batches(#jobs, 7000) do
      rcall("ZREM", keyName, unpack(jobs, from, to))
    end
  end
  return count
end
local function removeLockKeys(keys)
  for i, key in ipairs(keys) do
    rcall("DEL", baseKey .. key .. ':lock')
  end
end
-- 1) Check if paused, if not return with error.
if rcall("HEXISTS", KEYS[1], "paused") ~= 1 then
  return -1 -- Error, NotPaused
end
-- 2) Check if there are active jobs, if there are and not "force" return error.
local activeKey = baseKey .. 'active'
local activeJobs = getListItems(activeKey, maxCount)
if (#activeJobs > 0) then
  if(ARGV[2] == "") then 
    return -2 -- Error, ExistActiveJobs
  end
end
removeLockKeys(activeJobs)
maxCount = removeJobs(activeJobs, true, baseKey, maxCount)
rcall("LTRIM", activeKey, #activeJobs, -1)
if(maxCount <= 0) then
  return 1
end
local delayedKey = baseKey .. 'delayed'
maxCount = removeZSetJobs(delayedKey, true, baseKey, maxCount)
if(maxCount <= 0) then
  return 1
end
local repeatKey = baseKey .. 'repeat'
local repeatJobsIds = getZSetItems(repeatKey, maxCount)
for i, key in ipairs(repeatJobsIds) do
  local jobKey = repeatKey .. ":" .. key
  rcall("DEL", jobKey)
end
if(#repeatJobsIds > 0) then
  for from, to in batches(#repeatJobsIds, 7000) do
    rcall("ZREM", repeatKey, unpack(repeatJobsIds, from, to))
  end
end
maxCount = maxCount - #repeatJobsIds
if(maxCount <= 0) then
  return 1
end
local completedKey = baseKey .. 'completed'
maxCount = removeZSetJobs(completedKey, true, baseKey, maxCount)
if(maxCount <= 0) then
  return 1
end
local waitKey = baseKey .. 'wait'
maxCount = removeListJobs(waitKey, true, baseKey, maxCount)
if(maxCount <= 0) then
  return 1
end
-- Backwards compatibility: older versions used a separate "paused" list.
local pausedKey = baseKey .. 'paused'
maxCount = removeListJobs(pausedKey, true, baseKey, maxCount)
if(maxCount <= 0) then
  return 1
end
local prioritizedKey = baseKey .. 'prioritized'
maxCount = removeZSetJobs(prioritizedKey, true, baseKey, maxCount)
if(maxCount <= 0) then
  return 1
end
local failedKey = baseKey .. 'failed'
maxCount = removeZSetJobs(failedKey, true, baseKey, maxCount)
if(maxCount <= 0) then
  return 1
end
if(maxCount > 0) then
  rcall("DEL",
    baseKey .. 'events',
    baseKey .. 'delay',
    baseKey .. 'stalled-check',
    baseKey .. 'stalled',
    baseKey .. 'id',
    baseKey .. 'pc',
    baseKey .. 'marker',
    baseKey .. 'meta',
    baseKey .. 'metrics:completed',
    baseKey .. 'metrics:completed:data',
    baseKey .. 'metrics:failed',
    baseKey .. 'metrics:failed:data')
  return 0
else
  return 1
end
`,keys:2},hr={name:`paginate`,content:`--[[
    Paginate a set or hash
    Input:
      KEYS[1] key pointing to the set or hash to be paginated.
      ARGV[1]  page start offset
      ARGV[2]  page end offset (-1 for all the elements)
      ARGV[3]  cursor
      ARGV[4]  offset
      ARGV[5]  max iterations
      ARGV[6]  fetch jobs?
    Output:
      [cursor, offset, items, numItems]
]]
local rcall = redis.call
-- Includes
--[[
  Function to achieve pagination for a set or hash.
  This function simulates pagination in the most efficient way possible
  for a set using sscan or hscan.
  The main limitation is that sets are not order preserving, so the
  pagination is not stable. This means that if the set is modified
  between pages, the same element may appear in different pages.
]] -- Maximum number of elements to be returned by sscan per iteration.
local maxCount = 100
-- Finds the cursor, and returns the first elements available for the requested page.
local function findPage(key, command, pageStart, pageSize, cursor, offset,
                        maxIterations, fetchJobs)
    local items = {}
    local jobs = {}
    local iterations = 0
    repeat
        -- Iterate over the set using sscan/hscan.
        local result = rcall(command, key, cursor, "COUNT", maxCount)
        cursor = result[1]
        local members = result[2]
        local step = 1
        if command == "HSCAN" then
            step = 2
        end
        if #members == 0 then
            -- If the result is empty, we can return the result.
            return cursor, offset, items, jobs
        end
        local chunkStart = offset
        local chunkEnd = offset + #members / step
        local pageEnd = pageStart + pageSize
        if chunkEnd < pageStart then
            -- If the chunk is before the page, we can skip it.
            offset = chunkEnd
        elseif chunkStart > pageEnd then
            -- If the chunk is after the page, we can return the result.
            return cursor, offset, items, jobs
        else
            -- If the chunk is overlapping the page, we need to add the elements to the result.
            for i = 1, #members, step do
                if offset >= pageEnd then
                    return cursor, offset, items, jobs
                end
                if offset >= pageStart then
                    local index = #items + 1
                    if fetchJobs ~= nil then
                        jobs[#jobs+1] = rcall("HGETALL", members[i])
                    end
                    if step == 2 then
                        items[index] = {members[i], members[i + 1]}
                    else
                        items[index] = members[i]
                    end
                end
                offset = offset + 1
            end
        end
        iterations = iterations + 1
    until cursor == "0" or iterations >= maxIterations
    return cursor, offset, items, jobs
end
local key = KEYS[1]
local scanCommand = "SSCAN"
local countCommand = "SCARD"
local type = rcall("TYPE", key)["ok"]
if type == "none" then
    return {0, 0, {}, 0}
elseif type == "hash" then
    scanCommand = "HSCAN"
    countCommand = "HLEN"
elseif type ~= "set" then
    return
        redis.error_reply("Pagination is only supported for sets and hashes.")
end
local numItems = rcall(countCommand, key)
local startOffset = tonumber(ARGV[1])
local endOffset = tonumber(ARGV[2])
if endOffset == -1 then 
  endOffset = numItems
end
local pageSize = (endOffset - startOffset) + 1
local cursor, offset, items, jobs = findPage(key, scanCommand, startOffset,
                                       pageSize, ARGV[3], tonumber(ARGV[4]),
                                       tonumber(ARGV[5]), ARGV[6])
return {cursor, offset, items, numItems, jobs}
`,keys:1},gr={name:`pause`,content:`--[[
  Pauses or resumes a queue globally.
  Input:
    KEYS[1] 'wait' or 'paused'
    KEYS[2] 'paused' or 'wait'
    KEYS[3] 'meta'
    KEYS[4] 'prioritized'
    KEYS[5] events stream key
    KEYS[6] 'delayed'
    KEYS[7] 'marker'
    ARGV[1] 'paused' or 'resumed'
    ARGV[2] '1' to emit event, '0' to skip it
  Event:
    publish paused or resumed event.
]]
local rcall = redis.call
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Get count jobs in wait or prioritized.
]]
local function getWaitPlusPrioritizedCount(waitKey, prioritizedKey)
  local waitCount = rcall("LLEN", waitKey)
  local prioritizedCount = rcall("ZCARD", prioritizedKey)
  return waitCount + prioritizedCount
end
local markerKey = KEYS[7]
local emitEvent = ARGV[2] ~= "0"
local legacyPausedRemaining = 0
if ARGV[1] == "paused" then
    rcall("HSET", KEYS[3], "paused", 1)
    rcall("DEL", markerKey)
else
    rcall("HDEL", KEYS[3], "paused")
    --jobs in paused key
    local hasJobs = rcall("EXISTS", KEYS[1]) == 1
    if hasJobs then
        if rcall("EXISTS", KEYS[2]) == 0 then
            rcall("RENAME", KEYS[1], KEYS[2])
        else
            --move a maximum of 7000 jobs per resume call in order to not block
            --using LRANGE 0..6999 so each RPUSH argument list stays bounded
            --if users have more jobs in paused state, call resume multiple times
            local jobs = rcall('LRANGE', KEYS[1], 0, 6999)
            rcall("RPUSH", KEYS[2], unpack(jobs))
            rcall("LTRIM", KEYS[1], #jobs, -1)
            legacyPausedRemaining = rcall("LLEN", KEYS[1])
        end
    end
    if getWaitPlusPrioritizedCount(KEYS[2], KEYS[4]) > 0 then
        -- Add marker if there are waiting or priority jobs
        rcall("ZADD", markerKey, 0, "0")
    else
        addDelayMarkerIfNeeded(markerKey, KEYS[6])
    end
end
if emitEvent then
    rcall("XADD", KEYS[5], "*", "event", ARGV[1]);
end
return legacyPausedRemaining
`,keys:7},_r={name:`promote`,content:`--[[
  Promotes a job that is currently "delayed" to the "waiting" state
    Input:
      KEYS[1] 'delayed'
      KEYS[2] 'wait'
      KEYS[3] 'paused'
      KEYS[4] 'meta'
      KEYS[5] 'prioritized'
      KEYS[6] 'active'
      KEYS[7] 'pc' priority counter
      KEYS[8] 'event stream'
      KEYS[9] 'marker'
      ARGV[1]  queue.toKey('')
      ARGV[2]  jobId
    Output:
       0 - OK
      -3 - Job not in delayed zset.
    Events:
      'waiting'
]]
local rcall = redis.call
local jobId = ARGV[2]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
if rcall("ZREM", KEYS[1], jobId) == 1 then
    local jobKey = ARGV[1] .. jobId
    local priority = tonumber(rcall("HGET", jobKey, "priority")) or 0
    local metaKey = KEYS[4]
    local markerKey = KEYS[9]
    -- Remove delayed "marker" from the wait list if there is any.
    -- Since we are adding a job we do not need the marker anymore.
    -- Markers in waitlist DEPRECATED in v5: Remove in v6.
    local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, KEYS[6])
    local marker = rcall("LINDEX", KEYS[2], 0)
    if marker and string.sub(marker, 1, 2) == "0:" then rcall("LPOP", KEYS[2]) end
    if priority == 0 then
        -- LIFO or FIFO
        addJobInTargetList(KEYS[2], markerKey, "LPUSH", isPausedOrMaxed, jobId)
    else
        addJobWithPriority(markerKey, KEYS[5], priority, jobId, KEYS[7], isPausedOrMaxed)
    end
    rcall("XADD", KEYS[8], "*", "event", "waiting", "jobId", jobId, "prev",
          "delayed");
    rcall("HSET", jobKey, "delay", 0)
    return 0
else
    return -3
end
`,keys:9},vr={name:`relayAckInbox`,content:`--[[
  Records the last inbox position acknowledged by the reader.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] node id
    ARGV[3] cursor (id of the last consumed entry)
]]
local rcall = redis.call
local nodeKey = ARGV[1] .. ":" .. ARGV[2] .. ":node"
if rcall("EXISTS", nodeKey) == 1 then
  rcall("HSET", nodeKey, "cursor", ARGV[3])
end
return 1
`,keys:1},yr={name:`relayDeleteRetained`,content:`--[[
  Deletes the retained message of a topic.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] topic
  Output:
    1 - Deleted.
    0 - The topic had no retained message.
   -1 - Invalid topic.
]]
local rcall = redis.call
--[[
  Keeps every key of a relay namespace expiring on its own, so a namespace
  whose nodes all vanish leaves nothing behind, even if no other node ever
  sweeps it:
    - node records and inboxes expire with their node's lease;
    - routing keys (nodes, started, subs, cleanup) with the longest lease;
    - :mid and :layout with the longest lease or the last retained message,
      whichever ends later;
    - retained messages and their index with their own expiry.
  Called after every change to the node set or to retained messages.
]]
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local function refreshRelayNamespace(baseKey, nodesKey, now)
  local nodesUntil = getRelayLastScore(nodesKey)
  local routingKeys = { nodesKey, baseKey .. ":started", baseKey .. ":subs",
    baseKey .. ":cleanup" }
  if nodesUntil > now then
    for i = 1, #routingKeys do
      rcall("PEXPIREAT", routingKeys[i], nodesUntil)
    end
  else
    -- No live node: every subscription left belongs to a dead one.
    rcall("UNLINK", unpack(routingKeys))
  end
  local keepUntil = math.max(nodesUntil,
    getRelayLastScore(baseKey .. ":retained"))
  if keepUntil > now then
    rcall("PEXPIREAT", baseKey .. ":mid", keepUntil)
    rcall("PEXPIREAT", baseKey .. ":layout", keepUntil)
  else
    rcall("UNLINK", baseKey .. ":mid", baseKey .. ":layout")
  end
end
--[[
  Relay topic grammar, shared by every relay script.
  Topics are dot-separated keypaths, e.g. "queues.emails.jobs.42.progress".
    - Segments match [A-Za-z0-9_:%-]+ (other characters must be
      percent-encoded by the caller).
    - Max 512 characters and 16 segments.
  Patterns may also contain wildcards:
    - "*" matches exactly one segment.
    - ">" matches one or more trailing segments (last segment only).
  Node and endpoint ids match [A-Za-z0-9_-]{1,64}.
]]
local function splitRelayTopic(value)
  local segments = {}
  local start = 1
  while true do
    local dot = string.find(value, ".", start, true)
    if not dot then
      segments[#segments + 1] = string.sub(value, start)
      return segments
    end
    segments[#segments + 1] = string.sub(value, start, dot - 1)
    start = dot + 1
  end
end
-- Returns the segments of a valid topic (or pattern), or nil if invalid.
local function parseRelayTopic(value, allowWildcards)
  if type(value) ~= "string" or #value == 0 or #value > 512 then
    return nil
  end
  local segments = splitRelayTopic(value)
  local count = #segments
  if count > 16 then
    return nil
  end
  for i = 1, count do
    local segment = segments[i]
    if allowWildcards and segment == "*" then
      -- valid
    elseif allowWildcards and segment == ">" then
      if i ~= count then
        return nil
      end
    elseif not string.match(segment, "^[%w_:%%%-]+$") then
      return nil
    end
  end
  return segments
end
local function matchRelayTopic(patternSegments, topicSegments)
  local topicCount = #topicSegments
  for i = 1, #patternSegments do
    local segment = patternSegments[i]
    if segment == ">" then
      return topicCount >= i
    end
    if i > topicCount then
      return false
    end
    if segment ~= "*" and segment ~= topicSegments[i] then
      return false
    end
  end
  return #patternSegments == topicCount
end
-- Index bucket of a pattern: its literal root, or "*" for wildcard roots.
local function getRelayPatternRoot(patternSegments)
  local root = patternSegments[1]
  if root == "*" or root == ">" then
    return "*"
  end
  return root
end
local function hasRelayWildcards(segments)
  for i = 1, #segments do
    if segments[i] == "*" or segments[i] == ">" then
      return true
    end
  end
  return false
end
local function isValidRelayId(id)
  return type(id) == "string" and #id > 0 and #id <= 64 and
    string.match(id, "^[%w_%-]+$") ~= nil
end
local baseKey = ARGV[1]
local topic = ARGV[2]
if not parseRelayTopic(topic, false) then
  return -1
end
local now = getRelayTime()
local indexKey = baseKey .. ":retained"
rcall("ZREM", indexKey, topic)
rcall("ZREMRANGEBYSCORE", indexKey, "-inf", now)
-- The deleted topic may have been the longest lived: the index and the
-- namespace now expire with the remaining retained messages.
local indexUntil = getRelayLastScore(indexKey)
if indexUntil > 0 then
  rcall("PEXPIREAT", indexKey, indexUntil)
end
local deleted = rcall("DEL", baseKey .. ":" .. topic .. ":ret")
refreshRelayNamespace(baseKey, KEYS[1], now)
return deleted
`,keys:1},br={name:`relayGet`,content:`--[[
  Read-only views of a relay namespace, for dashboards. Lists are paginated
  like the queue getters: "start" and "end" are inclusive positions, and an
  "end" of -1 means "to the end".
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] view: counts | used | nodes | subscriptions | patterns | retained
    ARGV[3] start
    ARGV[4] end
    ARGV[5] subscriptions filter: "" (all) | node | pattern
    ARGV[6] filter value (node id or pattern)
  Output (one array per item):
    counts         { nodes, subscriptions, patterns, retained }
    used           1 if the namespace has a live node or retained message,
                   else 0 (a single value, not an array)
    nodes          { id, registered at, lease until, info, last heartbeat,
                     backlog, dropped, subscriptions } (ordered by registration;
                     an expired node not swept yet has an empty info)
    subscriptions  { node id, endpoint id, pattern }
    patterns       { pattern, subscriptions }
    retained       { topic, expires at, mid, ts, data } (ordered by expiry)
]]
local rcall = redis.call
--[[
  Relay subscription index and node cleanup.
  All subscriptions of a namespace live in one sorted set, {base}:subs, with
  every member at score 0 so members are ordered (and paginated) by value.
  Each subscription is stored under two views, and each subscribed pattern
  under two more:
    n|{node}|{endpoint}|{pattern}   subscriptions of a node or endpoint
    p|{pattern}|{node}|{endpoint}   subscribers of a pattern
    t|{pattern}                     patterns with at least one subscriber
    w|{root}|{pattern}              wildcard patterns by literal root ("*"
                                    for patterns starting with a wildcard)
  "|" can't appear in ids or patterns, so a prefix range selects one view.
]]
--[[
  Relay topic grammar, shared by every relay script.
  Topics are dot-separated keypaths, e.g. "queues.emails.jobs.42.progress".
    - Segments match [A-Za-z0-9_:%-]+ (other characters must be
      percent-encoded by the caller).
    - Max 512 characters and 16 segments.
  Patterns may also contain wildcards:
    - "*" matches exactly one segment.
    - ">" matches one or more trailing segments (last segment only).
  Node and endpoint ids match [A-Za-z0-9_-]{1,64}.
]]
local function splitRelayTopic(value)
  local segments = {}
  local start = 1
  while true do
    local dot = string.find(value, ".", start, true)
    if not dot then
      segments[#segments + 1] = string.sub(value, start)
      return segments
    end
    segments[#segments + 1] = string.sub(value, start, dot - 1)
    start = dot + 1
  end
end
-- Returns the segments of a valid topic (or pattern), or nil if invalid.
local function parseRelayTopic(value, allowWildcards)
  if type(value) ~= "string" or #value == 0 or #value > 512 then
    return nil
  end
  local segments = splitRelayTopic(value)
  local count = #segments
  if count > 16 then
    return nil
  end
  for i = 1, count do
    local segment = segments[i]
    if allowWildcards and segment == "*" then
      -- valid
    elseif allowWildcards and segment == ">" then
      if i ~= count then
        return nil
      end
    elseif not string.match(segment, "^[%w_:%%%-]+$") then
      return nil
    end
  end
  return segments
end
local function matchRelayTopic(patternSegments, topicSegments)
  local topicCount = #topicSegments
  for i = 1, #patternSegments do
    local segment = patternSegments[i]
    if segment == ">" then
      return topicCount >= i
    end
    if i > topicCount then
      return false
    end
    if segment ~= "*" and segment ~= topicSegments[i] then
      return false
    end
  end
  return #patternSegments == topicCount
end
-- Index bucket of a pattern: its literal root, or "*" for wildcard roots.
local function getRelayPatternRoot(patternSegments)
  local root = patternSegments[1]
  if root == "*" or root == ">" then
    return "*"
  end
  return root
end
local function hasRelayWildcards(segments)
  for i = 1, #segments do
    if segments[i] == "*" or segments[i] == ">" then
      return true
    end
  end
  return false
end
local function isValidRelayId(id)
  return type(id) == "string" and #id > 0 and #id <= 64 and
    string.match(id, "^[%w_%-]+$") ~= nil
end
-- Lexicographic range (for ZRANGEBYLEX/ZLEXCOUNT) of the members starting
-- with "prefix".
local relayRangeEnd = string.char(255)
local function relayRange(prefix)
  return "[" .. prefix, "[" .. prefix .. relayRangeEnd
end
local function relayHasMember(key, prefix)
  local min, max = relayRange(prefix)
  return #rcall("ZRANGEBYLEX", key, min, max, "LIMIT", 0, 1) > 0
end
--[[
  Removes one subscription, and the pattern's views once it has no
  subscribers left.
  Returns 1 if the subscription existed, 0 otherwise.
]]
local function removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  local subsKey = baseKey .. ":subs"
  local removed = rcall("ZREM", subsKey,
    "n|" .. nodeId .. "|" .. endpointId .. "|" .. pattern,
    "p|" .. pattern .. "|" .. nodeId .. "|" .. endpointId)
  if not relayHasMember(subsKey, "p|" .. pattern .. "|") then
    rcall("ZREM", subsKey, "t|" .. pattern)
    local segments = parseRelayTopic(pattern, true)
    if segments and hasRelayWildcards(segments) then
      rcall("ZREM", subsKey,
        "w|" .. getRelayPatternRoot(segments) .. "|" .. pattern)
    end
  end
  return removed > 0 and 1 or 0
end
-- Splits a "{endpoint}|{pattern}" suffix of an n| member.
local function splitRelayEndpointPattern(value)
  local bar = string.find(value, "|", 1, true)
  return string.sub(value, 1, bar - 1), string.sub(value, bar + 1)
end
-- Returns the number of removed subscriptions.
local function removeRelayEndpoint(baseKey, nodeId, endpointId)
  local prefix = "n|" .. nodeId .. "|" .. endpointId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max)
  for i = 1, #members do
    removeRelaySubscription(baseKey, nodeId, endpointId,
      string.sub(members[i], #prefix + 1))
  end
  return #members
end
--[[
  Makes a node unroutable immediately: its inbox and record are freed, and
  its subscriptions are queued in {base}:cleanup for bounded pruning.
]]
local function removeRelayNode(baseKey, nodesKey, nodeId, now)
  local removed = rcall("ZREM", nodesKey, nodeId)
  rcall("ZREM", baseKey .. ":started", nodeId)
  rcall("UNLINK", baseKey .. ":" .. nodeId .. ":inbox", baseKey .. ":" .. nodeId .. ":node")
  if relayHasMember(baseKey .. ":subs", "n|" .. nodeId .. "|") then
    rcall("ZADD", baseKey .. ":cleanup", now, nodeId)
  end
  return removed
end
-- Prunes up to "budget" subscriptions of a removed node; returns the budget
-- left (always consuming at least 1, so callers make progress).
local function pruneRelayNode(baseKey, nodeId, budget)
  local prefix = "n|" .. nodeId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max,
    "LIMIT", 0, budget)
  for i = 1, #members do
    local endpointId, pattern =
      splitRelayEndpointPattern(string.sub(members[i], #prefix + 1))
    removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  end
  if #members < budget then
    rcall("ZREM", baseKey .. ":cleanup", nodeId)
  end
  return budget - math.max(1, #members)
end
-- Prunes removed nodes, oldest first, sharing one work budget.
local function pruneRelayNodes(baseKey, budget)
  while budget > 0 do
    local next = rcall("ZRANGE", baseKey .. ":cleanup", 0, 0)
    if #next == 0 then
      return
    end
    budget = pruneRelayNode(baseKey, next[1], budget)
  end
end
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local baseKey = ARGV[1]
local view = ARGV[2]
local first = tonumber(ARGV[3])
local last = tonumber(ARGV[4])
local subsKey = baseKey .. ":subs"
local retainedKey = baseKey .. ":retained"
-- LIMIT arguments for the inclusive [first, last] window.
local function window()
  if last < 0 then
    return first, -1
  end
  return first, math.max(0, last - first + 1)
end
local function lexPage(prefix)
  local offset, count = window()
  if count == 0 then
    return {}
  end
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", subsKey, min, max, "LIMIT", offset, count)
  for i = 1, #members do
    members[i] = string.sub(members[i], #prefix + 1)
  end
  return members
end
local function lexCount(prefix)
  local min, max = relayRange(prefix)
  return rcall("ZLEXCOUNT", subsKey, min, max)
end
if view == "counts" then
  return { rcall("ZCARD", KEYS[1]), lexCount("n|"), lexCount("t|"),
    rcall("ZCOUNT", retainedKey, getRelayTime() + 1, "+inf") }
end
if view == "used" then
  local after = getRelayTime() + 1
  if rcall("ZCOUNT", KEYS[1], after, "+inf") > 0 or
    rcall("ZCOUNT", retainedKey, after, "+inf") > 0 then
    return 1
  end
  return 0
end
local rows = {}
if view == "nodes" then
  local nodes = rcall("ZRANGE", baseKey .. ":started", first, last, "WITHSCORES")
  for i = 1, #nodes, 2 do
    local nodeId = nodes[i]
    local record = rcall("HMGET", baseKey .. ":" .. nodeId .. ":node",
      "info", "hb", "backlog", "dropped")
    rows[#rows + 1] = { nodeId, nodes[i + 1],
      rcall("ZSCORE", KEYS[1], nodeId) or "", record[1] or "", record[2] or "",
      record[3] or "0", record[4] or "0", lexCount("n|" .. nodeId .. "|") }
  end
elseif view == "subscriptions" then
  local filter = ARGV[5]
  local value = ARGV[6]
  if filter == "node" then
    local members = lexPage("n|" .. value .. "|")
    for i = 1, #members do
      local endpointId, pattern = splitRelayEndpointPattern(members[i])
      rows[#rows + 1] = { value, endpointId, pattern }
    end
  elseif filter == "pattern" then
    local members = lexPage("p|" .. value .. "|")
    for i = 1, #members do
      local nodeId, endpointId = splitRelayEndpointPattern(members[i])
      rows[#rows + 1] = { nodeId, endpointId, value }
    end
  else
    local members = lexPage("n|")
    for i = 1, #members do
      local nodeId, rest = splitRelayEndpointPattern(members[i])
      local endpointId, pattern = splitRelayEndpointPattern(rest)
      rows[#rows + 1] = { nodeId, endpointId, pattern }
    end
  end
elseif view == "patterns" then
  local patterns = lexPage("t|")
  for i = 1, #patterns do
    rows[#rows + 1] = { patterns[i], lexCount("p|" .. patterns[i] .. "|") }
  end
elseif view == "retained" then
  local offset, count = window()
  if count ~= 0 then
    local topics = rcall("ZRANGEBYSCORE", retainedKey, getRelayTime() + 1,
      "+inf", "WITHSCORES", "LIMIT", offset, count)
    for i = 1, #topics, 2 do
      local value = rcall("HMGET", baseKey .. ":" .. topics[i] .. ":ret", "m", "ts", "d")
      if value[1] then
        rows[#rows + 1] = { topics[i], topics[i + 1], value[1], value[2], value[3] }
      end
    end
  end
end
return rows
`,keys:1},xr={name:`relayGetNamespaces`,content:`--[[
  Returns the relay namespaces of a prefix that may be in use (with live
  nodes or retained messages), sorted by name. Nodes can leave and retained
  messages be deleted before their registry entry expires, so callers check
  each one (relayGet "used" view).
  Input:
    KEYS[1] registry key ({prefix}::relay:namespaces)
]]
local rcall = redis.call
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local namespaces = rcall("ZRANGEBYSCORE", KEYS[1], getRelayTime() + 1, "+inf")
table.sort(namespaces)
return namespaces
`,keys:1},Sr={name:`relayHeartbeat`,content:`--[[
  Renews a relay node's liveness lease (and the expiry of its namespace).
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] node id
    ARGV[3] lease duration (ms)
  Output:
    1 - Lease renewed.
    0 - The node is not registered or its lease expired (even if not swept):
        the caller must register again and restore its subscriptions.
]]
local rcall = redis.call
--[[
  Keeps every key of a relay namespace expiring on its own, so a namespace
  whose nodes all vanish leaves nothing behind, even if no other node ever
  sweeps it:
    - node records and inboxes expire with their node's lease;
    - routing keys (nodes, started, subs, cleanup) with the longest lease;
    - :mid and :layout with the longest lease or the last retained message,
      whichever ends later;
    - retained messages and their index with their own expiry.
  Called after every change to the node set or to retained messages.
]]
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local function refreshRelayNamespace(baseKey, nodesKey, now)
  local nodesUntil = getRelayLastScore(nodesKey)
  local routingKeys = { nodesKey, baseKey .. ":started", baseKey .. ":subs",
    baseKey .. ":cleanup" }
  if nodesUntil > now then
    for i = 1, #routingKeys do
      rcall("PEXPIREAT", routingKeys[i], nodesUntil)
    end
  else
    -- No live node: every subscription left belongs to a dead one.
    rcall("UNLINK", unpack(routingKeys))
  end
  local keepUntil = math.max(nodesUntil,
    getRelayLastScore(baseKey .. ":retained"))
  if keepUntil > now then
    rcall("PEXPIREAT", baseKey .. ":mid", keepUntil)
    rcall("PEXPIREAT", baseKey .. ":layout", keepUntil)
  else
    rcall("UNLINK", baseKey .. ":mid", baseKey .. ":layout")
  end
end
local baseKey = ARGV[1]
local nodeId = ARGV[2]
local leaseMs = tonumber(ARGV[3])
local nodeKey = baseKey .. ":" .. nodeId .. ":node"
if not rcall("ZSCORE", KEYS[1], nodeId) or rcall("EXISTS", nodeKey) == 0 then
  return 0
end
local now = getRelayTime()
rcall("ZADD", KEYS[1], now + leaseMs, nodeId)
rcall("HSET", nodeKey, "hb", now)
rcall("PEXPIRE", nodeKey, leaseMs)
rcall("PEXPIRE", baseKey .. ":" .. nodeId .. ":inbox", leaseMs)
refreshRelayNamespace(baseKey, KEYS[1], now)
return 1
`,keys:1},Cr={name:`relayPublish`,content:`--[[
  Publishes a message on a topic.
  Finds every subscription whose pattern matches the topic and appends one
  entry to the inbox of each live node involved, listing that node's matching
  endpoints. Each endpoint gets the message once, even if several of its
  patterns match.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] topic
    ARGV[3] data (serialized by the caller)
    ARGV[4] timestamp (ms)
    ARGV[5] retain (ms, 0 = do not retain)
    ARGV[6] max data size (bytes)
    ARGV[7] max inbox length (approximate)
  Output:
    { mid, nodes, endpoints }
   -1 - Invalid topic.
   -4 - Data too large.
]]
local rcall = redis.call
--[[
  Relay subscription index and node cleanup.
  All subscriptions of a namespace live in one sorted set, {base}:subs, with
  every member at score 0 so members are ordered (and paginated) by value.
  Each subscription is stored under two views, and each subscribed pattern
  under two more:
    n|{node}|{endpoint}|{pattern}   subscriptions of a node or endpoint
    p|{pattern}|{node}|{endpoint}   subscribers of a pattern
    t|{pattern}                     patterns with at least one subscriber
    w|{root}|{pattern}              wildcard patterns by literal root ("*"
                                    for patterns starting with a wildcard)
  "|" can't appear in ids or patterns, so a prefix range selects one view.
]]
--[[
  Relay topic grammar, shared by every relay script.
  Topics are dot-separated keypaths, e.g. "queues.emails.jobs.42.progress".
    - Segments match [A-Za-z0-9_:%-]+ (other characters must be
      percent-encoded by the caller).
    - Max 512 characters and 16 segments.
  Patterns may also contain wildcards:
    - "*" matches exactly one segment.
    - ">" matches one or more trailing segments (last segment only).
  Node and endpoint ids match [A-Za-z0-9_-]{1,64}.
]]
local function splitRelayTopic(value)
  local segments = {}
  local start = 1
  while true do
    local dot = string.find(value, ".", start, true)
    if not dot then
      segments[#segments + 1] = string.sub(value, start)
      return segments
    end
    segments[#segments + 1] = string.sub(value, start, dot - 1)
    start = dot + 1
  end
end
-- Returns the segments of a valid topic (or pattern), or nil if invalid.
local function parseRelayTopic(value, allowWildcards)
  if type(value) ~= "string" or #value == 0 or #value > 512 then
    return nil
  end
  local segments = splitRelayTopic(value)
  local count = #segments
  if count > 16 then
    return nil
  end
  for i = 1, count do
    local segment = segments[i]
    if allowWildcards and segment == "*" then
      -- valid
    elseif allowWildcards and segment == ">" then
      if i ~= count then
        return nil
      end
    elseif not string.match(segment, "^[%w_:%%%-]+$") then
      return nil
    end
  end
  return segments
end
local function matchRelayTopic(patternSegments, topicSegments)
  local topicCount = #topicSegments
  for i = 1, #patternSegments do
    local segment = patternSegments[i]
    if segment == ">" then
      return topicCount >= i
    end
    if i > topicCount then
      return false
    end
    if segment ~= "*" and segment ~= topicSegments[i] then
      return false
    end
  end
  return #patternSegments == topicCount
end
-- Index bucket of a pattern: its literal root, or "*" for wildcard roots.
local function getRelayPatternRoot(patternSegments)
  local root = patternSegments[1]
  if root == "*" or root == ">" then
    return "*"
  end
  return root
end
local function hasRelayWildcards(segments)
  for i = 1, #segments do
    if segments[i] == "*" or segments[i] == ">" then
      return true
    end
  end
  return false
end
local function isValidRelayId(id)
  return type(id) == "string" and #id > 0 and #id <= 64 and
    string.match(id, "^[%w_%-]+$") ~= nil
end
-- Lexicographic range (for ZRANGEBYLEX/ZLEXCOUNT) of the members starting
-- with "prefix".
local relayRangeEnd = string.char(255)
local function relayRange(prefix)
  return "[" .. prefix, "[" .. prefix .. relayRangeEnd
end
local function relayHasMember(key, prefix)
  local min, max = relayRange(prefix)
  return #rcall("ZRANGEBYLEX", key, min, max, "LIMIT", 0, 1) > 0
end
--[[
  Removes one subscription, and the pattern's views once it has no
  subscribers left.
  Returns 1 if the subscription existed, 0 otherwise.
]]
local function removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  local subsKey = baseKey .. ":subs"
  local removed = rcall("ZREM", subsKey,
    "n|" .. nodeId .. "|" .. endpointId .. "|" .. pattern,
    "p|" .. pattern .. "|" .. nodeId .. "|" .. endpointId)
  if not relayHasMember(subsKey, "p|" .. pattern .. "|") then
    rcall("ZREM", subsKey, "t|" .. pattern)
    local segments = parseRelayTopic(pattern, true)
    if segments and hasRelayWildcards(segments) then
      rcall("ZREM", subsKey,
        "w|" .. getRelayPatternRoot(segments) .. "|" .. pattern)
    end
  end
  return removed > 0 and 1 or 0
end
-- Splits a "{endpoint}|{pattern}" suffix of an n| member.
local function splitRelayEndpointPattern(value)
  local bar = string.find(value, "|", 1, true)
  return string.sub(value, 1, bar - 1), string.sub(value, bar + 1)
end
-- Returns the number of removed subscriptions.
local function removeRelayEndpoint(baseKey, nodeId, endpointId)
  local prefix = "n|" .. nodeId .. "|" .. endpointId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max)
  for i = 1, #members do
    removeRelaySubscription(baseKey, nodeId, endpointId,
      string.sub(members[i], #prefix + 1))
  end
  return #members
end
--[[
  Makes a node unroutable immediately: its inbox and record are freed, and
  its subscriptions are queued in {base}:cleanup for bounded pruning.
]]
local function removeRelayNode(baseKey, nodesKey, nodeId, now)
  local removed = rcall("ZREM", nodesKey, nodeId)
  rcall("ZREM", baseKey .. ":started", nodeId)
  rcall("UNLINK", baseKey .. ":" .. nodeId .. ":inbox", baseKey .. ":" .. nodeId .. ":node")
  if relayHasMember(baseKey .. ":subs", "n|" .. nodeId .. "|") then
    rcall("ZADD", baseKey .. ":cleanup", now, nodeId)
  end
  return removed
end
-- Prunes up to "budget" subscriptions of a removed node; returns the budget
-- left (always consuming at least 1, so callers make progress).
local function pruneRelayNode(baseKey, nodeId, budget)
  local prefix = "n|" .. nodeId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max,
    "LIMIT", 0, budget)
  for i = 1, #members do
    local endpointId, pattern =
      splitRelayEndpointPattern(string.sub(members[i], #prefix + 1))
    removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  end
  if #members < budget then
    rcall("ZREM", baseKey .. ":cleanup", nodeId)
  end
  return budget - math.max(1, #members)
end
-- Prunes removed nodes, oldest first, sharing one work budget.
local function pruneRelayNodes(baseKey, budget)
  while budget > 0 do
    local next = rcall("ZRANGE", baseKey .. ":cleanup", 0, 0)
    if #next == 0 then
      return
    end
    budget = pruneRelayNode(baseKey, next[1], budget)
  end
end
--[[
  Keeps every key of a relay namespace expiring on its own, so a namespace
  whose nodes all vanish leaves nothing behind, even if no other node ever
  sweeps it:
    - node records and inboxes expire with their node's lease;
    - routing keys (nodes, started, subs, cleanup) with the longest lease;
    - :mid and :layout with the longest lease or the last retained message,
      whichever ends later;
    - retained messages and their index with their own expiry.
  Called after every change to the node set or to retained messages.
]]
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local function refreshRelayNamespace(baseKey, nodesKey, now)
  local nodesUntil = getRelayLastScore(nodesKey)
  local routingKeys = { nodesKey, baseKey .. ":started", baseKey .. ":subs",
    baseKey .. ":cleanup" }
  if nodesUntil > now then
    for i = 1, #routingKeys do
      rcall("PEXPIREAT", routingKeys[i], nodesUntil)
    end
  else
    -- No live node: every subscription left belongs to a dead one.
    rcall("UNLINK", unpack(routingKeys))
  end
  local keepUntil = math.max(nodesUntil,
    getRelayLastScore(baseKey .. ":retained"))
  if keepUntil > now then
    rcall("PEXPIREAT", baseKey .. ":mid", keepUntil)
    rcall("PEXPIREAT", baseKey .. ":layout", keepUntil)
  else
    rcall("UNLINK", baseKey .. ":mid", baseKey .. ":layout")
  end
end
local baseKey = ARGV[1]
local topic = ARGV[2]
local data = ARGV[3]
local timestamp = ARGV[4]
local retainMs = tonumber(ARGV[5])
local subsKey = baseKey .. ":subs"
local topicSegments = parseRelayTopic(topic, false)
if not topicSegments then
  return -1
end
if #data > tonumber(ARGV[6]) then
  return -4
end
local midKey = baseKey .. ":mid"
local mid
if rcall("EXISTS", midKey) == 1 then
  mid = rcall("INCR", midKey)
else
  -- A new counter starts at the server time in microseconds, so ids stay
  -- unique and increasing after an earlier counter expired, and expires with
  -- the namespace (see refreshRelayNamespace).
  local time = rcall("TIME")
  mid = rcall("INCRBY", midKey, time[1] .. string.format("%06d", time[2]))
  rcall("PEXPIRE", midKey, math.max(1, rcall("PTTL", KEYS[1])))
end
if retainMs > 0 then
  local now = getRelayTime()
  local retainedKey = baseKey .. ":" .. topic .. ":ret"
  rcall("HSET", retainedKey, "m", mid, "ts", timestamp, "d", data)
  rcall("PEXPIRE", retainedKey, retainMs)
  local indexKey = baseKey .. ":retained"
  rcall("ZADD", indexKey, now + retainMs, topic)
  rcall("ZREMRANGEBYSCORE", indexKey, "-inf", now)
  rcall("PEXPIREAT", indexKey, getRelayLastScore(indexKey))
  refreshRelayNamespace(baseKey, KEYS[1], now)
end
-- node id -> { list of endpoint ids, set of endpoint ids }
local targets = {}
local nodeOrder = {}
local function addSubscribers(pattern)
  local prefix = "p|" .. pattern .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", subsKey, min, max)
  for j = 1, #members do
    local nodeId, endpointId =
      splitRelayEndpointPattern(string.sub(members[j], #prefix + 1))
    local target = targets[nodeId]
    if not target then
      target = { list = {}, seen = {} }
      targets[nodeId] = target
      nodeOrder[#nodeOrder + 1] = nodeId
    end
    if not target.seen[endpointId] then
      target.seen[endpointId] = true
      target.list[#target.list + 1] = endpointId
    end
  end
end
-- Wildcard patterns indexed under a root are matched one by one.
local function addMatchingWildcards(root)
  local prefix = "w|" .. root .. "|"
  local min, max = relayRange(prefix)
  local patterns = rcall("ZRANGEBYLEX", subsKey, min, max)
  for i = 1, #patterns do
    local pattern = string.sub(patterns[i], #prefix + 1)
    local patternSegments = parseRelayTopic(pattern, true)
    if patternSegments and matchRelayTopic(patternSegments, topicSegments) then
      addSubscribers(pattern)
    end
  end
end
-- Exact subscriptions: a direct lookup, whatever their number.
addSubscribers(topic)
addMatchingWildcards(topicSegments[1])
addMatchingWildcards("*")
local nodeCount = 0
local endpointCount = 0
local maxLen = tonumber(ARGV[7])
for i = 1, #nodeOrder do
  local nodeId = nodeOrder[i]
  -- The inbox lives exactly as long as its node's record.
  local ttl = rcall("PTTL", baseKey .. ":" .. nodeId .. ":node")
  if ttl > 0 then
    local inboxKey = baseKey .. ":" .. nodeId .. ":inbox"
    local nodeKey = baseKey .. ":" .. nodeId .. ":node"
    local endpoints = targets[nodeId].list
    local nodeMaxLen = tonumber(rcall("HGET", nodeKey, "maxLen")) or maxLen
    local overflow = rcall("XLEN", inboxKey) + 1 - nodeMaxLen
    if overflow > 0 then
      local cursor = rcall("HGET", nodeKey, "inFlight") or
        rcall("HGET", nodeKey, "cursor") or "0-0"
      local consumed = 0
      if cursor ~= "0-0" and cursor ~= "0" then
        consumed = #rcall("XRANGE", inboxKey, "-", cursor, "COUNT", overflow)
      end
      local dropped = rcall("XTRIM", inboxKey, "MAXLEN", nodeMaxLen - 1)
      local unreadDropped = dropped - consumed
      if unreadDropped > 0 then
        rcall("HINCRBY", nodeKey, "dropped", unreadDropped)
      end
    end
    rcall("XADD", inboxKey, "*",
      "k", "msg", "t", topic, "m", mid, "ts", timestamp, "d", data,
      "e", table.concat(endpoints, ","))
    rcall("PEXPIRE", inboxKey, ttl)
    nodeCount = nodeCount + 1
    endpointCount = endpointCount + #endpoints
  end
end
return { mid, nodeCount, endpointCount }
`,keys:1},wr={name:`relayReadInbox`,content:`--[[
  Reads a batch and atomically marks its entries as in flight so publish-time
  trimming does not count them as dropped before the reader dispatches them.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] node id
    ARGV[3] cursor (id of the last consumed entry)
    ARGV[4] count
  Output:
    XREAD result, or nil if there are no entries or the lease expired.
]]
local rcall = redis.call
local nodeKey = ARGV[1] .. ":" .. ARGV[2] .. ":node"
local inboxKey = ARGV[1] .. ":" .. ARGV[2] .. ":inbox"
if rcall("EXISTS", nodeKey) == 0 then
  return nil
end
local result = rcall("XREAD", "COUNT", ARGV[4], "STREAMS", inboxKey, ARGV[3])
local inFlight = ARGV[3]
if result then
  local entries = result[1][2]
  inFlight = entries[#entries][1]
end
rcall("HSET", nodeKey, "cursor", ARGV[3], "inFlight", inFlight)
return result
`,keys:1},Tr={name:`relayRegisterNode`,content:`--[[
  Registers (or refreshes) a relay node, its liveness lease and its info.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] node id
    ARGV[3] lease duration (ms)
    ARGV[4] node info (JSON, opaque to the script)
    ARGV[5] layout version of the caller
    ARGV[6] max inbox length
  Output:
    1 - Registered.
    0 - Old subscriptions still being pruned; retry before registering.
   -5 - Invalid id.
   -6 - The namespace uses a different data layout version.
]]
local rcall = redis.call
--[[
  Relay subscription index and node cleanup.
  All subscriptions of a namespace live in one sorted set, {base}:subs, with
  every member at score 0 so members are ordered (and paginated) by value.
  Each subscription is stored under two views, and each subscribed pattern
  under two more:
    n|{node}|{endpoint}|{pattern}   subscriptions of a node or endpoint
    p|{pattern}|{node}|{endpoint}   subscribers of a pattern
    t|{pattern}                     patterns with at least one subscriber
    w|{root}|{pattern}              wildcard patterns by literal root ("*"
                                    for patterns starting with a wildcard)
  "|" can't appear in ids or patterns, so a prefix range selects one view.
]]
--[[
  Relay topic grammar, shared by every relay script.
  Topics are dot-separated keypaths, e.g. "queues.emails.jobs.42.progress".
    - Segments match [A-Za-z0-9_:%-]+ (other characters must be
      percent-encoded by the caller).
    - Max 512 characters and 16 segments.
  Patterns may also contain wildcards:
    - "*" matches exactly one segment.
    - ">" matches one or more trailing segments (last segment only).
  Node and endpoint ids match [A-Za-z0-9_-]{1,64}.
]]
local function splitRelayTopic(value)
  local segments = {}
  local start = 1
  while true do
    local dot = string.find(value, ".", start, true)
    if not dot then
      segments[#segments + 1] = string.sub(value, start)
      return segments
    end
    segments[#segments + 1] = string.sub(value, start, dot - 1)
    start = dot + 1
  end
end
-- Returns the segments of a valid topic (or pattern), or nil if invalid.
local function parseRelayTopic(value, allowWildcards)
  if type(value) ~= "string" or #value == 0 or #value > 512 then
    return nil
  end
  local segments = splitRelayTopic(value)
  local count = #segments
  if count > 16 then
    return nil
  end
  for i = 1, count do
    local segment = segments[i]
    if allowWildcards and segment == "*" then
      -- valid
    elseif allowWildcards and segment == ">" then
      if i ~= count then
        return nil
      end
    elseif not string.match(segment, "^[%w_:%%%-]+$") then
      return nil
    end
  end
  return segments
end
local function matchRelayTopic(patternSegments, topicSegments)
  local topicCount = #topicSegments
  for i = 1, #patternSegments do
    local segment = patternSegments[i]
    if segment == ">" then
      return topicCount >= i
    end
    if i > topicCount then
      return false
    end
    if segment ~= "*" and segment ~= topicSegments[i] then
      return false
    end
  end
  return #patternSegments == topicCount
end
-- Index bucket of a pattern: its literal root, or "*" for wildcard roots.
local function getRelayPatternRoot(patternSegments)
  local root = patternSegments[1]
  if root == "*" or root == ">" then
    return "*"
  end
  return root
end
local function hasRelayWildcards(segments)
  for i = 1, #segments do
    if segments[i] == "*" or segments[i] == ">" then
      return true
    end
  end
  return false
end
local function isValidRelayId(id)
  return type(id) == "string" and #id > 0 and #id <= 64 and
    string.match(id, "^[%w_%-]+$") ~= nil
end
-- Lexicographic range (for ZRANGEBYLEX/ZLEXCOUNT) of the members starting
-- with "prefix".
local relayRangeEnd = string.char(255)
local function relayRange(prefix)
  return "[" .. prefix, "[" .. prefix .. relayRangeEnd
end
local function relayHasMember(key, prefix)
  local min, max = relayRange(prefix)
  return #rcall("ZRANGEBYLEX", key, min, max, "LIMIT", 0, 1) > 0
end
--[[
  Removes one subscription, and the pattern's views once it has no
  subscribers left.
  Returns 1 if the subscription existed, 0 otherwise.
]]
local function removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  local subsKey = baseKey .. ":subs"
  local removed = rcall("ZREM", subsKey,
    "n|" .. nodeId .. "|" .. endpointId .. "|" .. pattern,
    "p|" .. pattern .. "|" .. nodeId .. "|" .. endpointId)
  if not relayHasMember(subsKey, "p|" .. pattern .. "|") then
    rcall("ZREM", subsKey, "t|" .. pattern)
    local segments = parseRelayTopic(pattern, true)
    if segments and hasRelayWildcards(segments) then
      rcall("ZREM", subsKey,
        "w|" .. getRelayPatternRoot(segments) .. "|" .. pattern)
    end
  end
  return removed > 0 and 1 or 0
end
-- Splits a "{endpoint}|{pattern}" suffix of an n| member.
local function splitRelayEndpointPattern(value)
  local bar = string.find(value, "|", 1, true)
  return string.sub(value, 1, bar - 1), string.sub(value, bar + 1)
end
-- Returns the number of removed subscriptions.
local function removeRelayEndpoint(baseKey, nodeId, endpointId)
  local prefix = "n|" .. nodeId .. "|" .. endpointId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max)
  for i = 1, #members do
    removeRelaySubscription(baseKey, nodeId, endpointId,
      string.sub(members[i], #prefix + 1))
  end
  return #members
end
--[[
  Makes a node unroutable immediately: its inbox and record are freed, and
  its subscriptions are queued in {base}:cleanup for bounded pruning.
]]
local function removeRelayNode(baseKey, nodesKey, nodeId, now)
  local removed = rcall("ZREM", nodesKey, nodeId)
  rcall("ZREM", baseKey .. ":started", nodeId)
  rcall("UNLINK", baseKey .. ":" .. nodeId .. ":inbox", baseKey .. ":" .. nodeId .. ":node")
  if relayHasMember(baseKey .. ":subs", "n|" .. nodeId .. "|") then
    rcall("ZADD", baseKey .. ":cleanup", now, nodeId)
  end
  return removed
end
-- Prunes up to "budget" subscriptions of a removed node; returns the budget
-- left (always consuming at least 1, so callers make progress).
local function pruneRelayNode(baseKey, nodeId, budget)
  local prefix = "n|" .. nodeId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max,
    "LIMIT", 0, budget)
  for i = 1, #members do
    local endpointId, pattern =
      splitRelayEndpointPattern(string.sub(members[i], #prefix + 1))
    removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  end
  if #members < budget then
    rcall("ZREM", baseKey .. ":cleanup", nodeId)
  end
  return budget - math.max(1, #members)
end
-- Prunes removed nodes, oldest first, sharing one work budget.
local function pruneRelayNodes(baseKey, budget)
  while budget > 0 do
    local next = rcall("ZRANGE", baseKey .. ":cleanup", 0, 0)
    if #next == 0 then
      return
    end
    budget = pruneRelayNode(baseKey, next[1], budget)
  end
end
--[[
  Keeps every key of a relay namespace expiring on its own, so a namespace
  whose nodes all vanish leaves nothing behind, even if no other node ever
  sweeps it:
    - node records and inboxes expire with their node's lease;
    - routing keys (nodes, started, subs, cleanup) with the longest lease;
    - :mid and :layout with the longest lease or the last retained message,
      whichever ends later;
    - retained messages and their index with their own expiry.
  Called after every change to the node set or to retained messages.
]]
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local function refreshRelayNamespace(baseKey, nodesKey, now)
  local nodesUntil = getRelayLastScore(nodesKey)
  local routingKeys = { nodesKey, baseKey .. ":started", baseKey .. ":subs",
    baseKey .. ":cleanup" }
  if nodesUntil > now then
    for i = 1, #routingKeys do
      rcall("PEXPIREAT", routingKeys[i], nodesUntil)
    end
  else
    -- No live node: every subscription left belongs to a dead one.
    rcall("UNLINK", unpack(routingKeys))
  end
  local keepUntil = math.max(nodesUntil,
    getRelayLastScore(baseKey .. ":retained"))
  if keepUntil > now then
    rcall("PEXPIREAT", baseKey .. ":mid", keepUntil)
    rcall("PEXPIREAT", baseKey .. ":layout", keepUntil)
  else
    rcall("UNLINK", baseKey .. ":mid", baseKey .. ":layout")
  end
end
local baseKey = ARGV[1]
local nodeId = ARGV[2]
local leaseMs = tonumber(ARGV[3])
local nodeKey = baseKey .. ":" .. nodeId .. ":node"
if not isValidRelayId(nodeId) then
  return -5
end
local layout = rcall("HGET", baseKey .. ":layout", "layout")
if layout and layout ~= ARGV[5] then
  return -6
end
local now = getRelayTime()
-- Never reactivate stale routes, including when recovering before a sweep.
-- Each retry releases Redis after at most 100 subscriptions.
if rcall("EXISTS", nodeKey) == 0 then
  removeRelayNode(baseKey, KEYS[1], nodeId, now)
  refreshRelayNamespace(baseKey, KEYS[1], now)
  pruneRelayNode(baseKey, nodeId, 100)
  if rcall("ZSCORE", baseKey .. ":cleanup", nodeId) then
    return 0
  end
end
rcall("HSET", baseKey .. ":layout", "layout", ARGV[5])
rcall("ZADD", KEYS[1], now + leaseMs, nodeId)
rcall("ZADD", baseKey .. ":started", "NX", now, nodeId)
rcall("HSET", nodeKey, "info", ARGV[4], "hb", now)
rcall("HSET", nodeKey, "maxLen", tonumber(ARGV[6]) or 10000)
rcall("PEXPIRE", nodeKey, leaseMs)
rcall("PEXPIRE", baseKey .. ":" .. nodeId .. ":inbox", leaseMs)
refreshRelayNamespace(baseKey, KEYS[1], now)
return 1
`,keys:1},Er={name:`relayRemoveEndpoint`,content:`--[[
  Removes every subscription of a relay endpoint.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] node id
    ARGV[3] endpoint id
  Output:
    Number of removed subscriptions.
]]
local rcall = redis.call
--[[
  Relay subscription index and node cleanup.
  All subscriptions of a namespace live in one sorted set, {base}:subs, with
  every member at score 0 so members are ordered (and paginated) by value.
  Each subscription is stored under two views, and each subscribed pattern
  under two more:
    n|{node}|{endpoint}|{pattern}   subscriptions of a node or endpoint
    p|{pattern}|{node}|{endpoint}   subscribers of a pattern
    t|{pattern}                     patterns with at least one subscriber
    w|{root}|{pattern}              wildcard patterns by literal root ("*"
                                    for patterns starting with a wildcard)
  "|" can't appear in ids or patterns, so a prefix range selects one view.
]]
--[[
  Relay topic grammar, shared by every relay script.
  Topics are dot-separated keypaths, e.g. "queues.emails.jobs.42.progress".
    - Segments match [A-Za-z0-9_:%-]+ (other characters must be
      percent-encoded by the caller).
    - Max 512 characters and 16 segments.
  Patterns may also contain wildcards:
    - "*" matches exactly one segment.
    - ">" matches one or more trailing segments (last segment only).
  Node and endpoint ids match [A-Za-z0-9_-]{1,64}.
]]
local function splitRelayTopic(value)
  local segments = {}
  local start = 1
  while true do
    local dot = string.find(value, ".", start, true)
    if not dot then
      segments[#segments + 1] = string.sub(value, start)
      return segments
    end
    segments[#segments + 1] = string.sub(value, start, dot - 1)
    start = dot + 1
  end
end
-- Returns the segments of a valid topic (or pattern), or nil if invalid.
local function parseRelayTopic(value, allowWildcards)
  if type(value) ~= "string" or #value == 0 or #value > 512 then
    return nil
  end
  local segments = splitRelayTopic(value)
  local count = #segments
  if count > 16 then
    return nil
  end
  for i = 1, count do
    local segment = segments[i]
    if allowWildcards and segment == "*" then
      -- valid
    elseif allowWildcards and segment == ">" then
      if i ~= count then
        return nil
      end
    elseif not string.match(segment, "^[%w_:%%%-]+$") then
      return nil
    end
  end
  return segments
end
local function matchRelayTopic(patternSegments, topicSegments)
  local topicCount = #topicSegments
  for i = 1, #patternSegments do
    local segment = patternSegments[i]
    if segment == ">" then
      return topicCount >= i
    end
    if i > topicCount then
      return false
    end
    if segment ~= "*" and segment ~= topicSegments[i] then
      return false
    end
  end
  return #patternSegments == topicCount
end
-- Index bucket of a pattern: its literal root, or "*" for wildcard roots.
local function getRelayPatternRoot(patternSegments)
  local root = patternSegments[1]
  if root == "*" or root == ">" then
    return "*"
  end
  return root
end
local function hasRelayWildcards(segments)
  for i = 1, #segments do
    if segments[i] == "*" or segments[i] == ">" then
      return true
    end
  end
  return false
end
local function isValidRelayId(id)
  return type(id) == "string" and #id > 0 and #id <= 64 and
    string.match(id, "^[%w_%-]+$") ~= nil
end
-- Lexicographic range (for ZRANGEBYLEX/ZLEXCOUNT) of the members starting
-- with "prefix".
local relayRangeEnd = string.char(255)
local function relayRange(prefix)
  return "[" .. prefix, "[" .. prefix .. relayRangeEnd
end
local function relayHasMember(key, prefix)
  local min, max = relayRange(prefix)
  return #rcall("ZRANGEBYLEX", key, min, max, "LIMIT", 0, 1) > 0
end
--[[
  Removes one subscription, and the pattern's views once it has no
  subscribers left.
  Returns 1 if the subscription existed, 0 otherwise.
]]
local function removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  local subsKey = baseKey .. ":subs"
  local removed = rcall("ZREM", subsKey,
    "n|" .. nodeId .. "|" .. endpointId .. "|" .. pattern,
    "p|" .. pattern .. "|" .. nodeId .. "|" .. endpointId)
  if not relayHasMember(subsKey, "p|" .. pattern .. "|") then
    rcall("ZREM", subsKey, "t|" .. pattern)
    local segments = parseRelayTopic(pattern, true)
    if segments and hasRelayWildcards(segments) then
      rcall("ZREM", subsKey,
        "w|" .. getRelayPatternRoot(segments) .. "|" .. pattern)
    end
  end
  return removed > 0 and 1 or 0
end
-- Splits a "{endpoint}|{pattern}" suffix of an n| member.
local function splitRelayEndpointPattern(value)
  local bar = string.find(value, "|", 1, true)
  return string.sub(value, 1, bar - 1), string.sub(value, bar + 1)
end
-- Returns the number of removed subscriptions.
local function removeRelayEndpoint(baseKey, nodeId, endpointId)
  local prefix = "n|" .. nodeId .. "|" .. endpointId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max)
  for i = 1, #members do
    removeRelaySubscription(baseKey, nodeId, endpointId,
      string.sub(members[i], #prefix + 1))
  end
  return #members
end
--[[
  Makes a node unroutable immediately: its inbox and record are freed, and
  its subscriptions are queued in {base}:cleanup for bounded pruning.
]]
local function removeRelayNode(baseKey, nodesKey, nodeId, now)
  local removed = rcall("ZREM", nodesKey, nodeId)
  rcall("ZREM", baseKey .. ":started", nodeId)
  rcall("UNLINK", baseKey .. ":" .. nodeId .. ":inbox", baseKey .. ":" .. nodeId .. ":node")
  if relayHasMember(baseKey .. ":subs", "n|" .. nodeId .. "|") then
    rcall("ZADD", baseKey .. ":cleanup", now, nodeId)
  end
  return removed
end
-- Prunes up to "budget" subscriptions of a removed node; returns the budget
-- left (always consuming at least 1, so callers make progress).
local function pruneRelayNode(baseKey, nodeId, budget)
  local prefix = "n|" .. nodeId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max,
    "LIMIT", 0, budget)
  for i = 1, #members do
    local endpointId, pattern =
      splitRelayEndpointPattern(string.sub(members[i], #prefix + 1))
    removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  end
  if #members < budget then
    rcall("ZREM", baseKey .. ":cleanup", nodeId)
  end
  return budget - math.max(1, #members)
end
-- Prunes removed nodes, oldest first, sharing one work budget.
local function pruneRelayNodes(baseKey, budget)
  while budget > 0 do
    local next = rcall("ZRANGE", baseKey .. ":cleanup", 0, 0)
    if #next == 0 then
      return
    end
    budget = pruneRelayNode(baseKey, next[1], budget)
  end
end
return removeRelayEndpoint(ARGV[1], ARGV[2], ARGV[3])
`,keys:1},Dr={name:`relaySubscribe`,content:`--[[
  Subscribes a relay endpoint to a topic pattern. For an exact topic (no
  wildcards) the retained message, if any, is returned atomically with the
  subscription, so no message can fall between the two.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] node id
    ARGV[3] endpoint id
    ARGV[4] pattern
  Output:
    { added (1|0), retained mid, retained ts, retained data }
      (the retained fields are "" when there is no retained message)
   -2 - Invalid pattern.
   -3 - Node not registered.
   -5 - Invalid id.
]]
local rcall = redis.call
--[[
  Relay topic grammar, shared by every relay script.
  Topics are dot-separated keypaths, e.g. "queues.emails.jobs.42.progress".
    - Segments match [A-Za-z0-9_:%-]+ (other characters must be
      percent-encoded by the caller).
    - Max 512 characters and 16 segments.
  Patterns may also contain wildcards:
    - "*" matches exactly one segment.
    - ">" matches one or more trailing segments (last segment only).
  Node and endpoint ids match [A-Za-z0-9_-]{1,64}.
]]
local function splitRelayTopic(value)
  local segments = {}
  local start = 1
  while true do
    local dot = string.find(value, ".", start, true)
    if not dot then
      segments[#segments + 1] = string.sub(value, start)
      return segments
    end
    segments[#segments + 1] = string.sub(value, start, dot - 1)
    start = dot + 1
  end
end
-- Returns the segments of a valid topic (or pattern), or nil if invalid.
local function parseRelayTopic(value, allowWildcards)
  if type(value) ~= "string" or #value == 0 or #value > 512 then
    return nil
  end
  local segments = splitRelayTopic(value)
  local count = #segments
  if count > 16 then
    return nil
  end
  for i = 1, count do
    local segment = segments[i]
    if allowWildcards and segment == "*" then
      -- valid
    elseif allowWildcards and segment == ">" then
      if i ~= count then
        return nil
      end
    elseif not string.match(segment, "^[%w_:%%%-]+$") then
      return nil
    end
  end
  return segments
end
local function matchRelayTopic(patternSegments, topicSegments)
  local topicCount = #topicSegments
  for i = 1, #patternSegments do
    local segment = patternSegments[i]
    if segment == ">" then
      return topicCount >= i
    end
    if i > topicCount then
      return false
    end
    if segment ~= "*" and segment ~= topicSegments[i] then
      return false
    end
  end
  return #patternSegments == topicCount
end
-- Index bucket of a pattern: its literal root, or "*" for wildcard roots.
local function getRelayPatternRoot(patternSegments)
  local root = patternSegments[1]
  if root == "*" or root == ">" then
    return "*"
  end
  return root
end
local function hasRelayWildcards(segments)
  for i = 1, #segments do
    if segments[i] == "*" or segments[i] == ">" then
      return true
    end
  end
  return false
end
local function isValidRelayId(id)
  return type(id) == "string" and #id > 0 and #id <= 64 and
    string.match(id, "^[%w_%-]+$") ~= nil
end
local baseKey = ARGV[1]
local nodeId = ARGV[2]
local endpointId = ARGV[3]
local pattern = ARGV[4]
if not isValidRelayId(nodeId) or not isValidRelayId(endpointId) then
  return -5
end
local segments = parseRelayTopic(pattern, true)
if not segments then
  return -2
end
if not rcall("ZSCORE", KEYS[1], nodeId) or
  rcall("EXISTS", baseKey .. ":" .. nodeId .. ":node") == 0 then
  return -3
end
-- See includes/relayIndex.lua for the views of the subscription index.
local subsKey = baseKey .. ":subs"
local hasWildcards = hasRelayWildcards(segments)
local added = rcall("ZADD", subsKey, 0,
  "n|" .. nodeId .. "|" .. endpointId .. "|" .. pattern)
if added == 1 then
  rcall("ZADD", subsKey, 0, "p|" .. pattern .. "|" .. nodeId .. "|" .. endpointId,
    0, "t|" .. pattern)
  -- Only wildcard patterns are indexed: publishes find exact topics directly.
  if hasWildcards then
    rcall("ZADD", subsKey, 0, "w|" .. getRelayPatternRoot(segments) .. "|" .. pattern)
  end
  -- A new index expires with the namespace's routing keys.
  if rcall("PTTL", subsKey) == -1 then
    rcall("PEXPIRE", subsKey, math.max(1, rcall("PTTL", KEYS[1])))
  end
end
if not hasWildcards then
  local retained = rcall("HMGET", baseKey .. ":" .. pattern .. ":ret", "m", "ts", "d")
  if retained[1] then
    return { added, retained[1], retained[2], retained[3] }
  end
end
return { added, "", "", "" }
`,keys:1},Or={name:`relaySweep`,content:`--[[
  Removes expired relay nodes and expired retained messages, and prunes at
  most 100 subscriptions of removed nodes, including cleanup left by earlier
  calls. Any node may call it periodically.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] max nodes to remove in this call
  Output:
    Array with the ids of the removed nodes.
]]
local rcall = redis.call
--[[
  Relay subscription index and node cleanup.
  All subscriptions of a namespace live in one sorted set, {base}:subs, with
  every member at score 0 so members are ordered (and paginated) by value.
  Each subscription is stored under two views, and each subscribed pattern
  under two more:
    n|{node}|{endpoint}|{pattern}   subscriptions of a node or endpoint
    p|{pattern}|{node}|{endpoint}   subscribers of a pattern
    t|{pattern}                     patterns with at least one subscriber
    w|{root}|{pattern}              wildcard patterns by literal root ("*"
                                    for patterns starting with a wildcard)
  "|" can't appear in ids or patterns, so a prefix range selects one view.
]]
--[[
  Relay topic grammar, shared by every relay script.
  Topics are dot-separated keypaths, e.g. "queues.emails.jobs.42.progress".
    - Segments match [A-Za-z0-9_:%-]+ (other characters must be
      percent-encoded by the caller).
    - Max 512 characters and 16 segments.
  Patterns may also contain wildcards:
    - "*" matches exactly one segment.
    - ">" matches one or more trailing segments (last segment only).
  Node and endpoint ids match [A-Za-z0-9_-]{1,64}.
]]
local function splitRelayTopic(value)
  local segments = {}
  local start = 1
  while true do
    local dot = string.find(value, ".", start, true)
    if not dot then
      segments[#segments + 1] = string.sub(value, start)
      return segments
    end
    segments[#segments + 1] = string.sub(value, start, dot - 1)
    start = dot + 1
  end
end
-- Returns the segments of a valid topic (or pattern), or nil if invalid.
local function parseRelayTopic(value, allowWildcards)
  if type(value) ~= "string" or #value == 0 or #value > 512 then
    return nil
  end
  local segments = splitRelayTopic(value)
  local count = #segments
  if count > 16 then
    return nil
  end
  for i = 1, count do
    local segment = segments[i]
    if allowWildcards and segment == "*" then
      -- valid
    elseif allowWildcards and segment == ">" then
      if i ~= count then
        return nil
      end
    elseif not string.match(segment, "^[%w_:%%%-]+$") then
      return nil
    end
  end
  return segments
end
local function matchRelayTopic(patternSegments, topicSegments)
  local topicCount = #topicSegments
  for i = 1, #patternSegments do
    local segment = patternSegments[i]
    if segment == ">" then
      return topicCount >= i
    end
    if i > topicCount then
      return false
    end
    if segment ~= "*" and segment ~= topicSegments[i] then
      return false
    end
  end
  return #patternSegments == topicCount
end
-- Index bucket of a pattern: its literal root, or "*" for wildcard roots.
local function getRelayPatternRoot(patternSegments)
  local root = patternSegments[1]
  if root == "*" or root == ">" then
    return "*"
  end
  return root
end
local function hasRelayWildcards(segments)
  for i = 1, #segments do
    if segments[i] == "*" or segments[i] == ">" then
      return true
    end
  end
  return false
end
local function isValidRelayId(id)
  return type(id) == "string" and #id > 0 and #id <= 64 and
    string.match(id, "^[%w_%-]+$") ~= nil
end
-- Lexicographic range (for ZRANGEBYLEX/ZLEXCOUNT) of the members starting
-- with "prefix".
local relayRangeEnd = string.char(255)
local function relayRange(prefix)
  return "[" .. prefix, "[" .. prefix .. relayRangeEnd
end
local function relayHasMember(key, prefix)
  local min, max = relayRange(prefix)
  return #rcall("ZRANGEBYLEX", key, min, max, "LIMIT", 0, 1) > 0
end
--[[
  Removes one subscription, and the pattern's views once it has no
  subscribers left.
  Returns 1 if the subscription existed, 0 otherwise.
]]
local function removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  local subsKey = baseKey .. ":subs"
  local removed = rcall("ZREM", subsKey,
    "n|" .. nodeId .. "|" .. endpointId .. "|" .. pattern,
    "p|" .. pattern .. "|" .. nodeId .. "|" .. endpointId)
  if not relayHasMember(subsKey, "p|" .. pattern .. "|") then
    rcall("ZREM", subsKey, "t|" .. pattern)
    local segments = parseRelayTopic(pattern, true)
    if segments and hasRelayWildcards(segments) then
      rcall("ZREM", subsKey,
        "w|" .. getRelayPatternRoot(segments) .. "|" .. pattern)
    end
  end
  return removed > 0 and 1 or 0
end
-- Splits a "{endpoint}|{pattern}" suffix of an n| member.
local function splitRelayEndpointPattern(value)
  local bar = string.find(value, "|", 1, true)
  return string.sub(value, 1, bar - 1), string.sub(value, bar + 1)
end
-- Returns the number of removed subscriptions.
local function removeRelayEndpoint(baseKey, nodeId, endpointId)
  local prefix = "n|" .. nodeId .. "|" .. endpointId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max)
  for i = 1, #members do
    removeRelaySubscription(baseKey, nodeId, endpointId,
      string.sub(members[i], #prefix + 1))
  end
  return #members
end
--[[
  Makes a node unroutable immediately: its inbox and record are freed, and
  its subscriptions are queued in {base}:cleanup for bounded pruning.
]]
local function removeRelayNode(baseKey, nodesKey, nodeId, now)
  local removed = rcall("ZREM", nodesKey, nodeId)
  rcall("ZREM", baseKey .. ":started", nodeId)
  rcall("UNLINK", baseKey .. ":" .. nodeId .. ":inbox", baseKey .. ":" .. nodeId .. ":node")
  if relayHasMember(baseKey .. ":subs", "n|" .. nodeId .. "|") then
    rcall("ZADD", baseKey .. ":cleanup", now, nodeId)
  end
  return removed
end
-- Prunes up to "budget" subscriptions of a removed node; returns the budget
-- left (always consuming at least 1, so callers make progress).
local function pruneRelayNode(baseKey, nodeId, budget)
  local prefix = "n|" .. nodeId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max,
    "LIMIT", 0, budget)
  for i = 1, #members do
    local endpointId, pattern =
      splitRelayEndpointPattern(string.sub(members[i], #prefix + 1))
    removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  end
  if #members < budget then
    rcall("ZREM", baseKey .. ":cleanup", nodeId)
  end
  return budget - math.max(1, #members)
end
-- Prunes removed nodes, oldest first, sharing one work budget.
local function pruneRelayNodes(baseKey, budget)
  while budget > 0 do
    local next = rcall("ZRANGE", baseKey .. ":cleanup", 0, 0)
    if #next == 0 then
      return
    end
    budget = pruneRelayNode(baseKey, next[1], budget)
  end
end
--[[
  Keeps every key of a relay namespace expiring on its own, so a namespace
  whose nodes all vanish leaves nothing behind, even if no other node ever
  sweeps it:
    - node records and inboxes expire with their node's lease;
    - routing keys (nodes, started, subs, cleanup) with the longest lease;
    - :mid and :layout with the longest lease or the last retained message,
      whichever ends later;
    - retained messages and their index with their own expiry.
  Called after every change to the node set or to retained messages.
]]
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local function refreshRelayNamespace(baseKey, nodesKey, now)
  local nodesUntil = getRelayLastScore(nodesKey)
  local routingKeys = { nodesKey, baseKey .. ":started", baseKey .. ":subs",
    baseKey .. ":cleanup" }
  if nodesUntil > now then
    for i = 1, #routingKeys do
      rcall("PEXPIREAT", routingKeys[i], nodesUntil)
    end
  else
    -- No live node: every subscription left belongs to a dead one.
    rcall("UNLINK", unpack(routingKeys))
  end
  local keepUntil = math.max(nodesUntil,
    getRelayLastScore(baseKey .. ":retained"))
  if keepUntil > now then
    rcall("PEXPIREAT", baseKey .. ":mid", keepUntil)
    rcall("PEXPIREAT", baseKey .. ":layout", keepUntil)
  else
    rcall("UNLINK", baseKey .. ":mid", baseKey .. ":layout")
  end
end
local baseKey = ARGV[1]
local limit = tonumber(ARGV[2])
local removed = {}
if limit <= 0 then
  return removed
end
local now = getRelayTime()
local nodes = rcall("ZRANGEBYSCORE", KEYS[1], "-inf", now, "LIMIT", 0, limit)
for i = 1, #nodes do
  removeRelayNode(baseKey, KEYS[1], nodes[i], now)
  removed[#removed + 1] = nodes[i]
end
rcall("ZREMRANGEBYSCORE", baseKey .. ":retained", "-inf", now)
refreshRelayNamespace(baseKey, KEYS[1], now)
pruneRelayNodes(baseKey, 100)
return removed
`,keys:1},kr={name:`relayTouchNamespace`,content:`--[[
  Records that a relay namespace is in use until a given time, in the
  registry of namespaces of a prefix (used by dashboards to find them).
  Entries and the registry itself expire on their own.
  The registry is a separate key (not under the namespace's hash tag), so it
  is updated in its own call.
  Input:
    KEYS[1] registry key ({prefix}::relay:namespaces)
    ARGV[1] namespace
    ARGV[2] in use for (ms)
]]
local rcall = redis.call
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local now = getRelayTime()
rcall("ZADD", KEYS[1], "GT", now + tonumber(ARGV[2]), ARGV[1])
rcall("ZREMRANGEBYSCORE", KEYS[1], "-inf", now)
rcall("PEXPIREAT", KEYS[1], getRelayLastScore(KEYS[1]))
`,keys:1},Ar={name:`relayTrimInbox`,content:`--[[
  Removes the consumed entries of a relay node's inbox (up to the reader's
  cursor) and the oldest entries beyond the max length, and returns the number
  of entries left: the messages the node hasn't read yet. The backlog and the
  number of dropped entries are recorded on the node. Entries of a batch the
  reader fetched (in flight) are delivered, so they are not counted as dropped.
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] node id
    ARGV[3] cursor (id of the last consumed entry, "0-0" if none)
    ARGV[4] max length
  Output:
    Number of entries left in the inbox.
]]
local rcall = redis.call
--[[
  Function to loop in batches.
  Just a bit of warning, some commands as ZREM
  could receive a maximum of 7000 parameters per call.
]]
local function batches(n, batchSize)
  local i = 0
  return function()
    local from = i * batchSize + 1
    i = i + 1
    if (from <= n) then
      local to = math.min(from + batchSize - 1, n)
      return from, to
    end
  end
end
local inboxKey = ARGV[1] .. ":" .. ARGV[2] .. ":inbox"
local nodeKey = ARGV[1] .. ":" .. ARGV[2] .. ":node"
local cursor = ARGV[3]
if rcall("EXISTS", nodeKey) == 1 then
  rcall("HSET", nodeKey, "cursor", cursor)
end
if cursor ~= "0-0" and cursor ~= "0" then
  -- At most 10000 per call; the next call removes the rest.
  local consumed = rcall("XRANGE", inboxKey, "-", cursor, "COUNT", 10000)
  if #consumed > 0 then
    local ids = {}
    for i = 1, #consumed do
      ids[i] = consumed[i][1]
    end
    for from, to in batches(#ids, 7000) do
      rcall("XDEL", inboxKey, unpack(ids, from, to))
    end
  end
end
local maxLen = tonumber(ARGV[4])
local dropped = 0
local overflow = rcall("XLEN", inboxKey) - maxLen
if overflow > 0 then
  local inFlight = rcall("HGET", nodeKey, "inFlight") or cursor
  local fetched = 0
  if inFlight ~= "0-0" and inFlight ~= "0" then
    fetched = #rcall("XRANGE", inboxKey, "-", inFlight, "COUNT", overflow)
  end
  dropped = rcall("XTRIM", inboxKey, "MAXLEN", maxLen) - fetched
end
local backlog = rcall("XLEN", inboxKey)
-- Only a live node has a record (writing to a missing one would create it
-- without an expiry).
if rcall("EXISTS", nodeKey) == 1 then
  rcall("HSET", nodeKey, "backlog", backlog)
  if dropped > 0 then
    rcall("HINCRBY", nodeKey, "dropped", dropped)
  end
end
return backlog
`,keys:1},jr={name:`relayUnregisterNode`,content:`--[[
  Unregisters a relay node and frees its inbox immediately. Prunes at most
  100 subscriptions; subsequent sweeps finish the cleanup (or the namespace
  expires, if it was the last node).
  Input:
    KEYS[1] nodes key ({base}:nodes)
    ARGV[1] base key
    ARGV[2] node id
  Output:
    1 - Removed.
    0 - The node was not registered.
]]
local rcall = redis.call
--[[
  Relay subscription index and node cleanup.
  All subscriptions of a namespace live in one sorted set, {base}:subs, with
  every member at score 0 so members are ordered (and paginated) by value.
  Each subscription is stored under two views, and each subscribed pattern
  under two more:
    n|{node}|{endpoint}|{pattern}   subscriptions of a node or endpoint
    p|{pattern}|{node}|{endpoint}   subscribers of a pattern
    t|{pattern}                     patterns with at least one subscriber
    w|{root}|{pattern}              wildcard patterns by literal root ("*"
                                    for patterns starting with a wildcard)
  "|" can't appear in ids or patterns, so a prefix range selects one view.
]]
--[[
  Relay topic grammar, shared by every relay script.
  Topics are dot-separated keypaths, e.g. "queues.emails.jobs.42.progress".
    - Segments match [A-Za-z0-9_:%-]+ (other characters must be
      percent-encoded by the caller).
    - Max 512 characters and 16 segments.
  Patterns may also contain wildcards:
    - "*" matches exactly one segment.
    - ">" matches one or more trailing segments (last segment only).
  Node and endpoint ids match [A-Za-z0-9_-]{1,64}.
]]
local function splitRelayTopic(value)
  local segments = {}
  local start = 1
  while true do
    local dot = string.find(value, ".", start, true)
    if not dot then
      segments[#segments + 1] = string.sub(value, start)
      return segments
    end
    segments[#segments + 1] = string.sub(value, start, dot - 1)
    start = dot + 1
  end
end
-- Returns the segments of a valid topic (or pattern), or nil if invalid.
local function parseRelayTopic(value, allowWildcards)
  if type(value) ~= "string" or #value == 0 or #value > 512 then
    return nil
  end
  local segments = splitRelayTopic(value)
  local count = #segments
  if count > 16 then
    return nil
  end
  for i = 1, count do
    local segment = segments[i]
    if allowWildcards and segment == "*" then
      -- valid
    elseif allowWildcards and segment == ">" then
      if i ~= count then
        return nil
      end
    elseif not string.match(segment, "^[%w_:%%%-]+$") then
      return nil
    end
  end
  return segments
end
local function matchRelayTopic(patternSegments, topicSegments)
  local topicCount = #topicSegments
  for i = 1, #patternSegments do
    local segment = patternSegments[i]
    if segment == ">" then
      return topicCount >= i
    end
    if i > topicCount then
      return false
    end
    if segment ~= "*" and segment ~= topicSegments[i] then
      return false
    end
  end
  return #patternSegments == topicCount
end
-- Index bucket of a pattern: its literal root, or "*" for wildcard roots.
local function getRelayPatternRoot(patternSegments)
  local root = patternSegments[1]
  if root == "*" or root == ">" then
    return "*"
  end
  return root
end
local function hasRelayWildcards(segments)
  for i = 1, #segments do
    if segments[i] == "*" or segments[i] == ">" then
      return true
    end
  end
  return false
end
local function isValidRelayId(id)
  return type(id) == "string" and #id > 0 and #id <= 64 and
    string.match(id, "^[%w_%-]+$") ~= nil
end
-- Lexicographic range (for ZRANGEBYLEX/ZLEXCOUNT) of the members starting
-- with "prefix".
local relayRangeEnd = string.char(255)
local function relayRange(prefix)
  return "[" .. prefix, "[" .. prefix .. relayRangeEnd
end
local function relayHasMember(key, prefix)
  local min, max = relayRange(prefix)
  return #rcall("ZRANGEBYLEX", key, min, max, "LIMIT", 0, 1) > 0
end
--[[
  Removes one subscription, and the pattern's views once it has no
  subscribers left.
  Returns 1 if the subscription existed, 0 otherwise.
]]
local function removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  local subsKey = baseKey .. ":subs"
  local removed = rcall("ZREM", subsKey,
    "n|" .. nodeId .. "|" .. endpointId .. "|" .. pattern,
    "p|" .. pattern .. "|" .. nodeId .. "|" .. endpointId)
  if not relayHasMember(subsKey, "p|" .. pattern .. "|") then
    rcall("ZREM", subsKey, "t|" .. pattern)
    local segments = parseRelayTopic(pattern, true)
    if segments and hasRelayWildcards(segments) then
      rcall("ZREM", subsKey,
        "w|" .. getRelayPatternRoot(segments) .. "|" .. pattern)
    end
  end
  return removed > 0 and 1 or 0
end
-- Splits a "{endpoint}|{pattern}" suffix of an n| member.
local function splitRelayEndpointPattern(value)
  local bar = string.find(value, "|", 1, true)
  return string.sub(value, 1, bar - 1), string.sub(value, bar + 1)
end
-- Returns the number of removed subscriptions.
local function removeRelayEndpoint(baseKey, nodeId, endpointId)
  local prefix = "n|" .. nodeId .. "|" .. endpointId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max)
  for i = 1, #members do
    removeRelaySubscription(baseKey, nodeId, endpointId,
      string.sub(members[i], #prefix + 1))
  end
  return #members
end
--[[
  Makes a node unroutable immediately: its inbox and record are freed, and
  its subscriptions are queued in {base}:cleanup for bounded pruning.
]]
local function removeRelayNode(baseKey, nodesKey, nodeId, now)
  local removed = rcall("ZREM", nodesKey, nodeId)
  rcall("ZREM", baseKey .. ":started", nodeId)
  rcall("UNLINK", baseKey .. ":" .. nodeId .. ":inbox", baseKey .. ":" .. nodeId .. ":node")
  if relayHasMember(baseKey .. ":subs", "n|" .. nodeId .. "|") then
    rcall("ZADD", baseKey .. ":cleanup", now, nodeId)
  end
  return removed
end
-- Prunes up to "budget" subscriptions of a removed node; returns the budget
-- left (always consuming at least 1, so callers make progress).
local function pruneRelayNode(baseKey, nodeId, budget)
  local prefix = "n|" .. nodeId .. "|"
  local min, max = relayRange(prefix)
  local members = rcall("ZRANGEBYLEX", baseKey .. ":subs", min, max,
    "LIMIT", 0, budget)
  for i = 1, #members do
    local endpointId, pattern =
      splitRelayEndpointPattern(string.sub(members[i], #prefix + 1))
    removeRelaySubscription(baseKey, nodeId, endpointId, pattern)
  end
  if #members < budget then
    rcall("ZREM", baseKey .. ":cleanup", nodeId)
  end
  return budget - math.max(1, #members)
end
-- Prunes removed nodes, oldest first, sharing one work budget.
local function pruneRelayNodes(baseKey, budget)
  while budget > 0 do
    local next = rcall("ZRANGE", baseKey .. ":cleanup", 0, 0)
    if #next == 0 then
      return
    end
    budget = pruneRelayNode(baseKey, next[1], budget)
  end
end
--[[
  Keeps every key of a relay namespace expiring on its own, so a namespace
  whose nodes all vanish leaves nothing behind, even if no other node ever
  sweeps it:
    - node records and inboxes expire with their node's lease;
    - routing keys (nodes, started, subs, cleanup) with the longest lease;
    - :mid and :layout with the longest lease or the last retained message,
      whichever ends later;
    - retained messages and their index with their own expiry.
  Called after every change to the node set or to retained messages.
]]
--[[
  Time helpers shared by the relay scripts. Scripts use the server clock, so
  leases and expiries don't depend on the clocks of the nodes.
]]
local function getRelayTime()
  local time = rcall("TIME")
  return tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
end
-- Highest score of a sorted set (0 if empty): the latest lease or expiry.
local function getRelayLastScore(key)
  local last = rcall("ZRANGE", key, -1, -1, "WITHSCORES")
  return last[2] and tonumber(last[2]) or 0
end
local function refreshRelayNamespace(baseKey, nodesKey, now)
  local nodesUntil = getRelayLastScore(nodesKey)
  local routingKeys = { nodesKey, baseKey .. ":started", baseKey .. ":subs",
    baseKey .. ":cleanup" }
  if nodesUntil > now then
    for i = 1, #routingKeys do
      rcall("PEXPIREAT", routingKeys[i], nodesUntil)
    end
  else
    -- No live node: every subscription left belongs to a dead one.
    rcall("UNLINK", unpack(routingKeys))
  end
  local keepUntil = math.max(nodesUntil,
    getRelayLastScore(baseKey .. ":retained"))
  if keepUntil > now then
    rcall("PEXPIREAT", baseKey .. ":mid", keepUntil)
    rcall("PEXPIREAT", baseKey .. ":layout", keepUntil)
  else
    rcall("UNLINK", baseKey .. ":mid", baseKey .. ":layout")
  end
end
local now = getRelayTime()
local removed = removeRelayNode(ARGV[1], KEYS[1], ARGV[2], now)
refreshRelayNamespace(ARGV[1], KEYS[1], now)
pruneRelayNodes(ARGV[1], 100)
return removed
`,keys:1},Mr={name:`releaseLock`,content:`--[[
  Release lock
    Input:
      KEYS[1] 'lock',
      ARGV[1]  token
      ARGV[2]  lock duration in milliseconds
    Output:
      "OK" if lock extended successfully.
]]
local rcall = redis.call
if rcall("GET", KEYS[1]) == ARGV[1] then
  return rcall("DEL", KEYS[1])
else
  return 0
end
`,keys:1},Nr={name:`releaseParentIfNoPendingDependencies`,content:`--[[
  Moves a parent out of the waiting-children state if it has no pending
  dependencies left.
  This runs at the end of a flow insert, once every node of the tree has been
  added. During the insert itself a child that already exists and is completed
  only records its processed dependency (see updateExistingJobsParent); the
  parent cannot be released at that point because its remaining children have
  not been added to the dependencies set yet.
  It is a no-op unless the parent still exists and is still scored in its
  queue's waiting-children zset, so it is safe to call for every parent
  touched by a flow.
    Input:
      KEYS[1] parent key
      KEYS[2] parent dependencies key
      ARGV[1] parent queue key
      ARGV[2] parent id
      ARGV[3] timestamp
]]
local rcall = redis.call
if rcall("HGET", KEYS[1], "flowAttachmentFailed") then
    rcall("HDEL", KEYS[1], "flowAttachmentFailed")
    return
end
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized)
  if no pending dependencies.
]]
-- Includes
--[[
  Validate and move parent to a wait status (waiting, delayed or prioritized) if needed.
]]
-- Includes
--[[
  Move parent to a wait status (wait, prioritized or delayed)
]]
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    local parentWaitKey = parentQueueKey .. ":wait"
    local parentActiveKey = parentQueueKey .. ":active"
    local parentMetaKey = parentQueueKey .. ":meta"
    local parentMarkerKey = parentQueueKey .. ":marker"
    local jobAttributes = rcall("HMGET", parentKey, "priority", "delay")
    local priority = tonumber(jobAttributes[1]) or 0
    local delay = tonumber(jobAttributes[2]) or 0
    if delay > 0 then
        local delayedTimestamp = tonumber(timestamp) + delay
        local score = delayedTimestamp * 0x1000
        local parentDelayedKey = parentQueueKey .. ":delayed"
        rcall("ZADD", parentDelayedKey, score, parentId)
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "delayed", "jobId", parentId, "delay",
            delayedTimestamp)
        addDelayMarkerIfNeeded(parentMarkerKey, parentDelayedKey)
    else
        if priority == 0 then
            local isParentPausedOrMaxed =
                isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobInTargetList(parentWaitKey, parentMarkerKey, "RPUSH", isParentPausedOrMaxed, parentId)
        else
            local isPausedOrMaxed = isQueuePausedOrMaxed(parentMetaKey, parentActiveKey)
            addJobWithPriority(parentMarkerKey, parentQueueKey .. ":prioritized", priority, parentId,
                parentQueueKey .. ":pc", isPausedOrMaxed)
        end
        rcall("XADD", parentQueueKey .. ":events", "*", "event", "waiting", "jobId", parentId, "prev",
            "waiting-children")
    end
end
local function moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  if rcall("EXISTS", parentKey) == 1 then
    local parentWaitingChildrenKey = parentQueueKey .. ":waiting-children"
    if rcall("ZSCORE", parentWaitingChildrenKey, parentId) then    
      rcall("ZREM", parentWaitingChildrenKey, parentId)
      moveParentToWait(parentQueueKey, parentKey, parentId, timestamp)
    end
  end
end
local function moveParentToWaitIfNoPendingDependencies(parentQueueKey, parentDependenciesKey, parentKey,
  parentId, timestamp)
  local doNotHavePendingDependencies = rcall("SCARD", parentDependenciesKey) == 0
  if doNotHavePendingDependencies then
    moveParentToWaitIfNeeded(parentQueueKey, parentKey, parentId, timestamp)
  end
end
moveParentToWaitIfNoPendingDependencies(ARGV[1], KEYS[2], KEYS[1], ARGV[2],
                                        ARGV[3])
`,keys:2},Pr={name:`removeChildDependency`,content:`--[[
  Break parent-child dependency by removing
  child reference from parent
  Input:
    KEYS[1] 'key' prefix,
    ARGV[1] job key
    ARGV[2] parent key
    Output:
       0  - OK
       1  - There is not relationship.
      -1  - Missing job key
      -5  - Missing parent key
]]
local rcall = redis.call
local jobKey = ARGV[1]
local parentKey = ARGV[2]
-- Includes
--[[
  Check if this job has a parent. If so we will just remove it from
  the parent child list, but if it is the last child we should move the parent to "wait/paused"
  which requires code from "moveToFinished"
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Functions to destructure job key.
  Just a bit of warning, these functions may be a bit slow and affect performance significantly.
]]
local getJobIdFromKey = function (jobKey)
  return string.match(jobKey, ".*:(.*)")
end
local getJobKeyPrefix = function (jobKey, jobId)
  return string.sub(jobKey, 0, #jobKey - #jobId)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
--[[
  Function to remove deduplication key if needed
  when a job is being removed.
]]
local function removeDeduplicationKeyIfNeededOnRemoval(prefixKey,
  jobId, deduplicationId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local currentJobId = rcall('GET', deduplicationKey)
    if currentJobId and currentJobId == jobId then
      rcall("DEL", deduplicationKey)
      -- Also clean up any pending dedup-next data for this dedup ID
      rcall("DEL", prefixKey .. "dn:" .. deduplicationId)
      return 1
    end
  end
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
local function _moveParentToWait(parentPrefix, parentId, emitEvent)
  local isPausedOrMaxed =
    isQueuePausedOrMaxed(parentPrefix .. "meta", parentPrefix .. "active")
  addJobInTargetList(parentPrefix .. "wait", parentPrefix .. "marker", "RPUSH", isPausedOrMaxed, parentId)
  if emitEvent then
    local parentEventStream = parentPrefix .. "events"
    rcall("XADD", parentEventStream, "*", "event", "waiting", "jobId", parentId, "prev", "waiting-children")
  end
end
local function removeParentDependencyKey(jobKey, hard, parentKey, baseKey)
  if parentKey then
    local parentDependenciesKey = parentKey .. ":dependencies"
    local result = rcall("SREM", parentDependenciesKey, jobKey)
    if result > 0 then
      local pendingDependencies = rcall("SCARD", parentDependenciesKey)
      if pendingDependencies == 0 then
        local parentId = getJobIdFromKey(parentKey)
        local parentPrefix = getJobKeyPrefix(parentKey, parentId)
        local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
        if numRemovedElements == 1 then
          if hard then -- remove parent in same queue
            if parentPrefix == baseKey then
              local parentDeduplicationId = rcall("HGET", parentKey, "deid")
              removeParentDependencyKey(parentKey, hard, nil, baseKey)
              removeJobKeys(parentKey)
              removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
            else
              _moveParentToWait(parentPrefix, parentId)
            end
          else
            _moveParentToWait(parentPrefix, parentId, true)
          end
        end
      end
      return true
    end
  else
    local missedParentKey = rcall("HGET", jobKey, "parentKey")
    if( (type(missedParentKey) == "string") and missedParentKey ~= ""
      and (rcall("EXISTS", missedParentKey) == 1)) then
      local parentDependenciesKey = missedParentKey .. ":dependencies"
      local result = rcall("SREM", parentDependenciesKey, jobKey)
      if result > 0 then
        local pendingDependencies = rcall("SCARD", parentDependenciesKey)
        if pendingDependencies == 0 then
          local parentId = getJobIdFromKey(missedParentKey)
          local parentPrefix = getJobKeyPrefix(missedParentKey, parentId)
          local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
          if numRemovedElements == 1 then
            if hard then
              if parentPrefix == baseKey then
                local parentDeduplicationId = rcall("HGET", missedParentKey, "deid")
                removeParentDependencyKey(missedParentKey, hard, nil, baseKey)
                removeJobKeys(missedParentKey)
                removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
              else
                _moveParentToWait(parentPrefix, parentId)
              end
            else
              _moveParentToWait(parentPrefix, parentId, true)
            end
          end
        end
        return true
      end
    end
  end
  return false
end
if rcall("EXISTS", jobKey) ~= 1 then return -1 end
if rcall("EXISTS", parentKey) ~= 1 then return -5 end
if removeParentDependencyKey(jobKey, false, parentKey, KEYS[1]) then
  rcall("HDEL", jobKey, "parentKey", "parent")
  return 0
else
  return 1
end`,keys:1},Fr={name:`removeDeduplicationKey`,content:`--[[
  Remove deduplication key if it matches the job id.
  Input:
    KEYS[1] deduplication key
    ARGV[1] job id
  Output:
    0 - false
    1 - true
]]
local rcall = redis.call
local deduplicationKey = KEYS[1]
local jobId = ARGV[1]
local currentJobId = rcall('GET', deduplicationKey)
if currentJobId and currentJobId == jobId then
  return rcall("DEL", deduplicationKey)
end
return 0
`,keys:1},Ir={name:`removeJob`,content:`--[[
    Remove a job from all the statuses it may be in as well as all its data.
    In order to be able to remove a job, it cannot be active.
    Input:
      KEYS[1] jobKey
      KEYS[2] repeat key
      ARGV[1] jobId
      ARGV[2] remove children
      ARGV[3] queue prefix
    Events:
      'removed'
]]
local rcall = redis.call
-- Includes
--[[
  Function to check if the job belongs to a job scheduler and
  current delayed job matches with jobId
]]
local function isJobSchedulerJob(jobId, jobKey, jobSchedulersKey)
  local repeatJobKey = rcall("HGET", jobKey, "rjk")
  if repeatJobKey  then
    local prevMillis = rcall("ZSCORE", jobSchedulersKey, repeatJobKey)
    if prevMillis then
      local currentDelayedJobId = "repeat:" .. repeatJobKey .. ":" .. prevMillis
      return jobId == currentDelayedJobId
    end
  end
  return false
end
--[[
  Function to recursively check if there are no locks
  on the jobs to be removed.
  returns:
    boolean
]]
--[[
  Functions to destructure job key.
  Just a bit of warning, these functions may be a bit slow and affect performance significantly.
]]
local getJobIdFromKey = function (jobKey)
  return string.match(jobKey, ".*:(.*)")
end
local getJobKeyPrefix = function (jobKey, jobId)
  return string.sub(jobKey, 0, #jobKey - #jobId)
end
local function isLocked( prefix, jobId, removeChildren)
  local jobKey = prefix .. jobId;
  -- Check if this job is locked
  local lockKey = jobKey .. ':lock'
  local lock = rcall("GET", lockKey)
  if not lock then
    if removeChildren == "1" then
      local dependencies = rcall("SMEMBERS", jobKey .. ":dependencies")
      if (#dependencies > 0) then
        for i, childJobKey in ipairs(dependencies) do
          -- We need to get the jobId for this job.
          local childJobId = getJobIdFromKey(childJobKey)
          local childJobPrefix = getJobKeyPrefix(childJobKey, childJobId)
          local result = isLocked( childJobPrefix, childJobId, removeChildren )
          if result then
            return true
          end
        end
      end
    end
    return false
  end
  return true
end
--[[
    Remove a job from all the statuses it may be in as well as all its data,
    including its children. Active children can be ignored.
    Events:
      'removed'
]]
local rcall = redis.call
-- Includes
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to remove deduplication key if needed
  when a job is being removed.
]]
local function removeDeduplicationKeyIfNeededOnRemoval(prefixKey,
  jobId, deduplicationId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local currentJobId = rcall('GET', deduplicationKey)
    if currentJobId and currentJobId == jobId then
      rcall("DEL", deduplicationKey)
      -- Also clean up any pending dedup-next data for this dedup ID
      rcall("DEL", prefixKey .. "dn:" .. deduplicationId)
      return 1
    end
  end
end
--[[
  Function to remove from any state.
  returns:
    prev state
]]
local function removeJobFromAnyState( prefix, jobId)
  -- We start with the ZSCORE checks, since they have O(1) complexity
  if rcall("ZSCORE", prefix .. "completed", jobId) then
    rcall("ZREM", prefix .. "completed", jobId)
    return "completed"
  elseif rcall("ZSCORE", prefix .. "waiting-children", jobId) then
    rcall("ZREM", prefix .. "waiting-children", jobId)
    return "waiting-children"
  elseif rcall("ZSCORE", prefix .. "delayed", jobId) then
    rcall("ZREM", prefix .. "delayed", jobId)
    return "delayed"
  elseif rcall("ZSCORE", prefix .. "failed", jobId) then
    rcall("ZREM", prefix .. "failed", jobId)
    return "failed"
  elseif rcall("ZSCORE", prefix .. "prioritized", jobId) then
    rcall("ZREM", prefix .. "prioritized", jobId)
    return "prioritized"
  -- We remove only 1 element from the list, since we assume they are not added multiple times
  elseif rcall("LREM", prefix .. "wait", 1, jobId) == 1 then
    return "wait"
  elseif rcall("LREM", prefix .. "paused", 1, jobId) == 1 then
    return "paused"
  elseif rcall("LREM", prefix .. "active", 1, jobId) == 1 then
    return "active"
  end
  return "unknown"
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
--[[
  Check if this job has a parent. If so we will just remove it from
  the parent child list, but if it is the last child we should move the parent to "wait/paused"
  which requires code from "moveToFinished"
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function _moveParentToWait(parentPrefix, parentId, emitEvent)
  local isPausedOrMaxed =
    isQueuePausedOrMaxed(parentPrefix .. "meta", parentPrefix .. "active")
  addJobInTargetList(parentPrefix .. "wait", parentPrefix .. "marker", "RPUSH", isPausedOrMaxed, parentId)
  if emitEvent then
    local parentEventStream = parentPrefix .. "events"
    rcall("XADD", parentEventStream, "*", "event", "waiting", "jobId", parentId, "prev", "waiting-children")
  end
end
local function removeParentDependencyKey(jobKey, hard, parentKey, baseKey)
  if parentKey then
    local parentDependenciesKey = parentKey .. ":dependencies"
    local result = rcall("SREM", parentDependenciesKey, jobKey)
    if result > 0 then
      local pendingDependencies = rcall("SCARD", parentDependenciesKey)
      if pendingDependencies == 0 then
        local parentId = getJobIdFromKey(parentKey)
        local parentPrefix = getJobKeyPrefix(parentKey, parentId)
        local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
        if numRemovedElements == 1 then
          if hard then -- remove parent in same queue
            if parentPrefix == baseKey then
              local parentDeduplicationId = rcall("HGET", parentKey, "deid")
              removeParentDependencyKey(parentKey, hard, nil, baseKey)
              removeJobKeys(parentKey)
              removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
            else
              _moveParentToWait(parentPrefix, parentId)
            end
          else
            _moveParentToWait(parentPrefix, parentId, true)
          end
        end
      end
      return true
    end
  else
    local missedParentKey = rcall("HGET", jobKey, "parentKey")
    if( (type(missedParentKey) == "string") and missedParentKey ~= ""
      and (rcall("EXISTS", missedParentKey) == 1)) then
      local parentDependenciesKey = missedParentKey .. ":dependencies"
      local result = rcall("SREM", parentDependenciesKey, jobKey)
      if result > 0 then
        local pendingDependencies = rcall("SCARD", parentDependenciesKey)
        if pendingDependencies == 0 then
          local parentId = getJobIdFromKey(missedParentKey)
          local parentPrefix = getJobKeyPrefix(missedParentKey, parentId)
          local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
          if numRemovedElements == 1 then
            if hard then
              if parentPrefix == baseKey then
                local parentDeduplicationId = rcall("HGET", missedParentKey, "deid")
                removeParentDependencyKey(missedParentKey, hard, nil, baseKey)
                removeJobKeys(missedParentKey)
                removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
              else
                _moveParentToWait(parentPrefix, parentId)
              end
            else
              _moveParentToWait(parentPrefix, parentId, true)
            end
          end
        end
        return true
      end
    end
  end
  return false
end
local removeJobChildren
local removeJobWithChildren
removeJobChildren = function(prefix, jobKey, options)
    -- Check if this job has children
    -- If so, we are going to try to remove the children recursively in a depth-first way
    -- because if some job is locked, we must exit with an error.
    if not options.ignoreProcessed then
        local processed = rcall("HGETALL", jobKey .. ":processed")
        if #processed > 0 then
            for i = 1, #processed, 2 do
                local childJobId = getJobIdFromKey(processed[i])
                local childJobPrefix = getJobKeyPrefix(processed[i], childJobId)
                removeJobWithChildren(childJobPrefix, childJobId, jobKey, options)
            end
        end
        local failed = rcall("HGETALL", jobKey .. ":failed")
        if #failed > 0 then
            for i = 1, #failed, 2 do
                local childJobId = getJobIdFromKey(failed[i])
                local childJobPrefix = getJobKeyPrefix(failed[i], childJobId)
                removeJobWithChildren(childJobPrefix, childJobId, jobKey, options)
            end
        end
        local unsuccessful = rcall("ZRANGE", jobKey .. ":unsuccessful", 0, -1)
        if #unsuccessful > 0 then
            for i = 1, #unsuccessful, 1 do
                local childJobId = getJobIdFromKey(unsuccessful[i])
                local childJobPrefix = getJobKeyPrefix(unsuccessful[i], childJobId)
                removeJobWithChildren(childJobPrefix, childJobId, jobKey, options)
            end
        end
    end
    local dependencies = rcall("SMEMBERS", jobKey .. ":dependencies")
    if #dependencies > 0 then
        for i, childJobKey in ipairs(dependencies) do
            local childJobId = getJobIdFromKey(childJobKey)
            local childJobPrefix = getJobKeyPrefix(childJobKey, childJobId)
            removeJobWithChildren(childJobPrefix, childJobId, jobKey, options)
        end
    end
end
removeJobWithChildren = function(prefix, jobId, parentKey, options)
    local jobKey = prefix .. jobId
    if options.ignoreLocked then
        if isLocked(prefix, jobId) then
            return
        end
    end
    -- Check if job is in the failed zset
    local failedSet = prefix .. "failed"
    if not (options.ignoreProcessed and rcall("ZSCORE", failedSet, jobId)) then
        removeParentDependencyKey(jobKey, false, parentKey, nil)
        if options.removeChildren then
            removeJobChildren(prefix, jobKey, options)
        end
        local prev = removeJobFromAnyState(prefix, jobId)
        local deduplicationId = rcall("HGET", jobKey, "deid")
        removeDeduplicationKeyIfNeededOnRemoval(prefix, jobId, deduplicationId)
        if removeJobKeys(jobKey) > 0 then
            local metaKey = prefix .. "meta"
            local maxEvents = getOrSetMaxEvents(metaKey)
            rcall("XADD", prefix .. "events", "MAXLEN", "~", maxEvents, "*", "event", "removed",
                "jobId", jobId, "prev", prev)
        end
    end
end
local jobId = ARGV[1]
local shouldRemoveChildren = ARGV[2]
local prefix = ARGV[3]
local jobKey = KEYS[1]
local repeatKey = KEYS[2]
if isJobSchedulerJob(jobId, jobKey, repeatKey) then
    return -8
end
if not isLocked(prefix, jobId, shouldRemoveChildren) then
    local options = {
        removeChildren = shouldRemoveChildren == "1",
        ignoreProcessed = false,
        ignoreLocked = false
    }
    removeJobWithChildren(prefix, jobId, nil, options)
    return 1
end
return 0
`,keys:2},Lr={name:`removeJobScheduler`,content:`--[[
  Removes a job scheduler and its next scheduled job.
  Input:
    KEYS[1] job schedulers key
    KEYS[2] delayed jobs key
    KEYS[3] events key
    ARGV[1] job scheduler id
    ARGV[2] prefix key
  Output:
    0 - OK
    1 - Missing repeat job
  Events:
    'removed'
]]
local rcall = redis.call
-- Includes
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
local jobSchedulerId = ARGV[1]
local prefix = ARGV[2]
local millis = rcall("ZSCORE", KEYS[1], jobSchedulerId)
if millis then
  -- Delete next programmed job.
  local delayedJobId = "repeat:" .. jobSchedulerId .. ":" .. millis
  if(rcall("ZREM", KEYS[2], delayedJobId) == 1) then
    removeJobKeys(prefix .. delayedJobId)
    rcall("XADD", KEYS[3], "*", "event", "removed", "jobId", delayedJobId, "prev", "delayed")
  end
end
if(rcall("ZREM", KEYS[1], jobSchedulerId) == 1) then
  rcall("DEL", KEYS[1] .. ":" .. jobSchedulerId)
  return 0
end
return 1
`,keys:3},Rr={name:`removeOrphanedJobs`,content:`--[[
  Removes orphaned job keys that exist in Redis but are not referenced
  in any queue state set. Checks each candidate atomically.
  Input:
    KEYS[1]  base prefix key including trailing colon (e.g. bull:queueName:)
    ARGV[1]  number of state key suffixes
    ARGV[2 .. 1+N]  state key suffixes (e.g. active, wait, completed, ...)
    ARGV[2+N]  number of job sub-key suffixes
    ARGV[3+N .. 2+N+M]  job sub-key suffixes (e.g. logs, dependencies, ...)
    ARGV[3+N+M .. end]  candidate job IDs to check
  Output:
    number of removed jobs
]]
local rcall = redis.call
local basePrefix = KEYS[1]
-- Parse state key suffixes and cache their full key names + types.
local stateKeyCount = tonumber(ARGV[1])
local stateKeys = {}
local stateKeyTypes = {}
for i = 1, stateKeyCount do
  local fullKey = basePrefix .. ARGV[1 + i]
  stateKeys[i] = fullKey
  stateKeyTypes[i] = rcall('TYPE', fullKey)['ok']
end
-- Parse job sub-key suffixes.
local subKeyCountIdx = 2 + stateKeyCount
local subKeyCount = tonumber(ARGV[subKeyCountIdx])
local subKeySuffixes = {}
for i = 1, subKeyCount do
  subKeySuffixes[i] = ARGV[subKeyCountIdx + i]
end
-- Process candidate job IDs.
local candidateStart = subKeyCountIdx + subKeyCount + 1
local removedCount = 0
for c = candidateStart, #ARGV do
  local jobId = ARGV[c]
  local found = false
  for i = 1, stateKeyCount do
    local kt = stateKeyTypes[i]
    if kt == 'list' then
      if rcall('LPOS', stateKeys[i], jobId) then
        found = true
        break
      end
    elseif kt == 'zset' then
      if rcall('ZSCORE', stateKeys[i], jobId) then
        found = true
        break
      end
    elseif kt == 'set' then
      if rcall('SISMEMBER', stateKeys[i], jobId) == 1 then
        found = true
        break
      end
    end
  end
  if not found then
    local jobKey = basePrefix .. jobId
    local keysToDelete = { jobKey }
    for _, suffix in ipairs(subKeySuffixes) do
      keysToDelete[#keysToDelete + 1] = jobKey .. ':' .. suffix
    end
    rcall('DEL', unpack(keysToDelete))
    removedCount = removedCount + 1
  end
end
return removedCount
`,keys:1},zr={name:`removeUnprocessedChildren`,content:`--[[
    Remove a job from all the statuses it may be in as well as all its data.
    In order to be able to remove a job, it cannot be active.
    Input:
      KEYS[1] jobKey
      KEYS[2] meta key
      ARGV[1] prefix
      ARGV[2] jobId
    Events:
      'removed' for every children removed
]]
-- Includes
--[[
    Remove a job from all the statuses it may be in as well as all its data,
    including its children. Active children can be ignored.
    Events:
      'removed'
]]
local rcall = redis.call
-- Includes
--[[
  Functions to destructure job key.
  Just a bit of warning, these functions may be a bit slow and affect performance significantly.
]]
local getJobIdFromKey = function (jobKey)
  return string.match(jobKey, ".*:(.*)")
end
local getJobKeyPrefix = function (jobKey, jobId)
  return string.sub(jobKey, 0, #jobKey - #jobId)
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to check if the job belongs to a job scheduler and
  current delayed job matches with jobId
]]
local function isJobSchedulerJob(jobId, jobKey, jobSchedulersKey)
  local repeatJobKey = rcall("HGET", jobKey, "rjk")
  if repeatJobKey  then
    local prevMillis = rcall("ZSCORE", jobSchedulersKey, repeatJobKey)
    if prevMillis then
      local currentDelayedJobId = "repeat:" .. repeatJobKey .. ":" .. prevMillis
      return jobId == currentDelayedJobId
    end
  end
  return false
end
--[[
  Function to remove deduplication key if needed
  when a job is being removed.
]]
local function removeDeduplicationKeyIfNeededOnRemoval(prefixKey,
  jobId, deduplicationId)
  if deduplicationId then
    local deduplicationKey = prefixKey .. "de:" .. deduplicationId
    local currentJobId = rcall('GET', deduplicationKey)
    if currentJobId and currentJobId == jobId then
      rcall("DEL", deduplicationKey)
      -- Also clean up any pending dedup-next data for this dedup ID
      rcall("DEL", prefixKey .. "dn:" .. deduplicationId)
      return 1
    end
  end
end
--[[
  Function to remove from any state.
  returns:
    prev state
]]
local function removeJobFromAnyState( prefix, jobId)
  -- We start with the ZSCORE checks, since they have O(1) complexity
  if rcall("ZSCORE", prefix .. "completed", jobId) then
    rcall("ZREM", prefix .. "completed", jobId)
    return "completed"
  elseif rcall("ZSCORE", prefix .. "waiting-children", jobId) then
    rcall("ZREM", prefix .. "waiting-children", jobId)
    return "waiting-children"
  elseif rcall("ZSCORE", prefix .. "delayed", jobId) then
    rcall("ZREM", prefix .. "delayed", jobId)
    return "delayed"
  elseif rcall("ZSCORE", prefix .. "failed", jobId) then
    rcall("ZREM", prefix .. "failed", jobId)
    return "failed"
  elseif rcall("ZSCORE", prefix .. "prioritized", jobId) then
    rcall("ZREM", prefix .. "prioritized", jobId)
    return "prioritized"
  -- We remove only 1 element from the list, since we assume they are not added multiple times
  elseif rcall("LREM", prefix .. "wait", 1, jobId) == 1 then
    return "wait"
  elseif rcall("LREM", prefix .. "paused", 1, jobId) == 1 then
    return "paused"
  elseif rcall("LREM", prefix .. "active", 1, jobId) == 1 then
    return "active"
  end
  return "unknown"
end
--[[
  Function to remove job keys.
]]
local function removeJobKeys(jobKey)
  return rcall("DEL", jobKey, jobKey .. ':logs', jobKey .. ':dependencies',
    jobKey .. ':processed', jobKey .. ':failed', jobKey .. ':unsuccessful')
end
--[[
  Check if this job has a parent. If so we will just remove it from
  the parent child list, but if it is the last child we should move the parent to "wait/paused"
  which requires code from "moveToFinished"
]]
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
local function _moveParentToWait(parentPrefix, parentId, emitEvent)
  local isPausedOrMaxed =
    isQueuePausedOrMaxed(parentPrefix .. "meta", parentPrefix .. "active")
  addJobInTargetList(parentPrefix .. "wait", parentPrefix .. "marker", "RPUSH", isPausedOrMaxed, parentId)
  if emitEvent then
    local parentEventStream = parentPrefix .. "events"
    rcall("XADD", parentEventStream, "*", "event", "waiting", "jobId", parentId, "prev", "waiting-children")
  end
end
local function removeParentDependencyKey(jobKey, hard, parentKey, baseKey)
  if parentKey then
    local parentDependenciesKey = parentKey .. ":dependencies"
    local result = rcall("SREM", parentDependenciesKey, jobKey)
    if result > 0 then
      local pendingDependencies = rcall("SCARD", parentDependenciesKey)
      if pendingDependencies == 0 then
        local parentId = getJobIdFromKey(parentKey)
        local parentPrefix = getJobKeyPrefix(parentKey, parentId)
        local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
        if numRemovedElements == 1 then
          if hard then -- remove parent in same queue
            if parentPrefix == baseKey then
              local parentDeduplicationId = rcall("HGET", parentKey, "deid")
              removeParentDependencyKey(parentKey, hard, nil, baseKey)
              removeJobKeys(parentKey)
              removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
            else
              _moveParentToWait(parentPrefix, parentId)
            end
          else
            _moveParentToWait(parentPrefix, parentId, true)
          end
        end
      end
      return true
    end
  else
    local missedParentKey = rcall("HGET", jobKey, "parentKey")
    if( (type(missedParentKey) == "string") and missedParentKey ~= ""
      and (rcall("EXISTS", missedParentKey) == 1)) then
      local parentDependenciesKey = missedParentKey .. ":dependencies"
      local result = rcall("SREM", parentDependenciesKey, jobKey)
      if result > 0 then
        local pendingDependencies = rcall("SCARD", parentDependenciesKey)
        if pendingDependencies == 0 then
          local parentId = getJobIdFromKey(missedParentKey)
          local parentPrefix = getJobKeyPrefix(missedParentKey, parentId)
          local numRemovedElements = rcall("ZREM", parentPrefix .. "waiting-children", parentId)
          if numRemovedElements == 1 then
            if hard then
              if parentPrefix == baseKey then
                local parentDeduplicationId = rcall("HGET", missedParentKey, "deid")
                removeParentDependencyKey(missedParentKey, hard, nil, baseKey)
                removeJobKeys(missedParentKey)
                removeDeduplicationKeyIfNeededOnRemoval(parentPrefix, parentId, parentDeduplicationId)
              else
                _moveParentToWait(parentPrefix, parentId)
              end
            else
              _moveParentToWait(parentPrefix, parentId, true)
            end
          end
        end
        return true
      end
    end
  end
  return false
end
--[[
  Function to recursively check if there are no locks
  on the jobs to be removed.
  returns:
    boolean
]]
local function isLocked( prefix, jobId, removeChildren)
  local jobKey = prefix .. jobId;
  -- Check if this job is locked
  local lockKey = jobKey .. ':lock'
  local lock = rcall("GET", lockKey)
  if not lock then
    if removeChildren == "1" then
      local dependencies = rcall("SMEMBERS", jobKey .. ":dependencies")
      if (#dependencies > 0) then
        for i, childJobKey in ipairs(dependencies) do
          -- We need to get the jobId for this job.
          local childJobId = getJobIdFromKey(childJobKey)
          local childJobPrefix = getJobKeyPrefix(childJobKey, childJobId)
          local result = isLocked( childJobPrefix, childJobId, removeChildren )
          if result then
            return true
          end
        end
      end
    end
    return false
  end
  return true
end
local removeJobChildren
local removeJobWithChildren
removeJobChildren = function(prefix, jobKey, options)
    -- Check if this job has children
    -- If so, we are going to try to remove the children recursively in a depth-first way
    -- because if some job is locked, we must exit with an error.
    if not options.ignoreProcessed then
        local processed = rcall("HGETALL", jobKey .. ":processed")
        if #processed > 0 then
            for i = 1, #processed, 2 do
                local childJobId = getJobIdFromKey(processed[i])
                local childJobPrefix = getJobKeyPrefix(processed[i], childJobId)
                removeJobWithChildren(childJobPrefix, childJobId, jobKey, options)
            end
        end
        local failed = rcall("HGETALL", jobKey .. ":failed")
        if #failed > 0 then
            for i = 1, #failed, 2 do
                local childJobId = getJobIdFromKey(failed[i])
                local childJobPrefix = getJobKeyPrefix(failed[i], childJobId)
                removeJobWithChildren(childJobPrefix, childJobId, jobKey, options)
            end
        end
        local unsuccessful = rcall("ZRANGE", jobKey .. ":unsuccessful", 0, -1)
        if #unsuccessful > 0 then
            for i = 1, #unsuccessful, 1 do
                local childJobId = getJobIdFromKey(unsuccessful[i])
                local childJobPrefix = getJobKeyPrefix(unsuccessful[i], childJobId)
                removeJobWithChildren(childJobPrefix, childJobId, jobKey, options)
            end
        end
    end
    local dependencies = rcall("SMEMBERS", jobKey .. ":dependencies")
    if #dependencies > 0 then
        for i, childJobKey in ipairs(dependencies) do
            local childJobId = getJobIdFromKey(childJobKey)
            local childJobPrefix = getJobKeyPrefix(childJobKey, childJobId)
            removeJobWithChildren(childJobPrefix, childJobId, jobKey, options)
        end
    end
end
removeJobWithChildren = function(prefix, jobId, parentKey, options)
    local jobKey = prefix .. jobId
    if options.ignoreLocked then
        if isLocked(prefix, jobId) then
            return
        end
    end
    -- Check if job is in the failed zset
    local failedSet = prefix .. "failed"
    if not (options.ignoreProcessed and rcall("ZSCORE", failedSet, jobId)) then
        removeParentDependencyKey(jobKey, false, parentKey, nil)
        if options.removeChildren then
            removeJobChildren(prefix, jobKey, options)
        end
        local prev = removeJobFromAnyState(prefix, jobId)
        local deduplicationId = rcall("HGET", jobKey, "deid")
        removeDeduplicationKeyIfNeededOnRemoval(prefix, jobId, deduplicationId)
        if removeJobKeys(jobKey) > 0 then
            local metaKey = prefix .. "meta"
            local maxEvents = getOrSetMaxEvents(metaKey)
            rcall("XADD", prefix .. "events", "MAXLEN", "~", maxEvents, "*", "event", "removed",
                "jobId", jobId, "prev", prev)
        end
    end
end
local prefix = ARGV[1]
local jobId = ARGV[2]
local jobKey = KEYS[1]
local metaKey = KEYS[2]
local options = {
  removeChildren = "1",
  ignoreProcessed = true,
  ignoreLocked = true
}
removeJobChildren(prefix, jobKey, options) 
`,keys:2},Br={name:`reprocessJob`,content:`--[[
  Attempts to reprocess a job
  Input:
    KEYS[1] job key
    KEYS[2] events stream
    KEYS[3] job state
    KEYS[4] wait key
    KEYS[5] meta
    KEYS[6] active key
    KEYS[7] marker key
    KEYS[8] prioritized key
    KEYS[9] priority counter key
    ARGV[1] job.id
    ARGV[2] (job.opts.lifo ? 'R' : 'L') + 'PUSH'
    ARGV[3] propVal - failedReason/returnvalue
    ARGV[4] prev state - failed/completed
    ARGV[5] reset attemptsMade - "1" or "0"
    ARGV[6] reset attemptsStarted - "1" or "0"
  Output:
     1 means the operation was a success
    -1 means the job does not exist
    -3 means the job was not found in the expected set.
]]
local rcall = redis.call;
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
--[[
  Function to move a retried child back to its parent's dependencies.
  This does not move a parent that has already left waiting-children back to that state.
]]
local function moveChildBackToParentDependencies(jobKey, prevState)
  local parentKey = rcall("HGET", jobKey, "parentKey")
  if parentKey and rcall("EXISTS", parentKey) == 1 then
    if prevState == "failed" then
      if rcall("ZREM", parentKey .. ":unsuccessful", jobKey) == 1 or
        rcall("HDEL", parentKey .. ":failed", jobKey) == 1 then
        rcall("SADD", parentKey .. ":dependencies", jobKey)
      end
    else
      if rcall("HDEL", parentKey .. ":processed", jobKey) == 1 then
        rcall("SADD", parentKey .. ":dependencies", jobKey)
      end
    end
  end
end
local jobKey = KEYS[1]
if rcall("EXISTS", jobKey) == 1 then
  local jobId = ARGV[1]
  if (rcall("ZREM", KEYS[3], jobId) == 1) then
    local attributesToRemove = {}
    if ARGV[5] == "1" then
      table.insert(attributesToRemove, "atm")
    end
    if ARGV[6] == "1" then
      table.insert(attributesToRemove, "ats")
    end
    rcall("HDEL", jobKey, "finishedOn", "processedOn", ARGV[3], unpack(attributesToRemove))
    local isPausedOrMaxed = isQueuePausedOrMaxed(KEYS[5], KEYS[6])
    local priority = tonumber(rcall("HGET", jobKey, "priority")) or 0
    -- Standard or priority add
    if priority == 0 then
      addJobInTargetList(KEYS[4], KEYS[7], ARGV[2], isPausedOrMaxed, jobId)
    else
      addJobWithPriority(KEYS[7], KEYS[8], priority, jobId, KEYS[9], isPausedOrMaxed)
    end
    moveChildBackToParentDependencies(jobKey, ARGV[4])
    local maxEvents = getOrSetMaxEvents(KEYS[5])
    -- Emit waiting event
    rcall("XADD", KEYS[2], "MAXLEN", "~", maxEvents, "*", "event", "waiting",
      "jobId", jobId, "prev", ARGV[4]);
    return 1
  else
    return -3
  end
else
  return -1
end
`,keys:9},Vr={name:`retryJob`,content:`--[[
  Retries a failed job by moving it back to the wait queue.
    Input:
      KEYS[1]  'active',
      KEYS[2]  'wait'
      KEYS[3]  'paused'
      KEYS[4]  job key
      KEYS[5]  'meta'
      KEYS[6]  events stream
      KEYS[7]  delayed key
      KEYS[8]  prioritized key
      KEYS[9]  'pc' priority counter
      KEYS[10] 'marker'
      KEYS[11] 'stalled'
      ARGV[1]  key prefix
      ARGV[2]  timestamp
      ARGV[3]  pushCmd
      ARGV[4]  jobId
      ARGV[5]  token
      ARGV[6]  optional job fields to update
    Events:
      'waiting'
    Output:
     0  - OK
     -1 - Missing key
     -2 - Missing lock
     -3 - Job not in active set
]]
local rcall = redis.call
-- Includes
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
--[[
  Updates the delay set, by moving delayed jobs that should
  be processed now to "wait".
     Events:
      'waiting'
]]
-- Includes
-- Try to get as much as 1000 jobs at once
local function promoteDelayedJobs(delayedKey, markerKey, targetKey, prioritizedKey,
                                  eventStreamKey, prefix, timestamp, priorityCounterKey, isPaused)
    local jobs = rcall("ZRANGEBYSCORE", delayedKey, 0, (timestamp + 1) * 0x1000 - 1, "LIMIT", 0, 1000)
    if (#jobs > 0) then
        rcall("ZREM", delayedKey, unpack(jobs))
        for _, jobId in ipairs(jobs) do
            local jobKey = prefix .. jobId
            local priority =
                tonumber(rcall("HGET", jobKey, "priority")) or 0
            if priority == 0 then
                -- LIFO or FIFO
                rcall("LPUSH", targetKey, jobId)
            else
                local score = getPriorityScore(priority, priorityCounterKey)
                rcall("ZADD", prioritizedKey, score, jobId)
            end
            -- Emit waiting event
            rcall("XADD", eventStreamKey, "*", "event", "waiting", "jobId",
                  jobId, "prev", "delayed")
            rcall("HSET", jobKey, "delay", 0)
        end
        addBaseMarkerIfNeeded(markerKey, isPaused)
    end
end
local function removeLock(jobKey, stalledKey, token, jobId)
  if token ~= "0" then
    local lockKey = jobKey .. ':lock'
    local lockToken = rcall("GET", lockKey)
    if lockToken == token then
      rcall("DEL", lockKey)
      rcall("SREM", stalledKey, jobId)
    else
      if lockToken then
        -- Lock exists but token does not match
        return -6
      else
        -- Lock is missing completely
        return -2
      end
    end
  end
  return 0
end
--[[
  Function to update a bunch of fields in a job.
]]
local function updateJobFields(jobKey, msgpackedFields)
  if msgpackedFields and #msgpackedFields > 0 then
    local fieldsToUpdate = cmsgpack.unpack(msgpackedFields)
    if fieldsToUpdate then
      rcall("HMSET", jobKey, unpack(fieldsToUpdate))
    end
  end
end
local isPausedOrMaxed = isQueuePausedOrMaxed(KEYS[5], KEYS[1])
local markerKey = KEYS[10]
-- Check if there are delayed jobs that we can move to wait.
-- test example: when there are delayed jobs between retries
promoteDelayedJobs(KEYS[7], markerKey, KEYS[2], KEYS[8], KEYS[6], ARGV[1], ARGV[2], KEYS[9], isPausedOrMaxed)
local jobKey = KEYS[4]
if rcall("EXISTS", jobKey) == 1 then
  local errorCode = removeLock(jobKey, KEYS[11], ARGV[5], ARGV[4]) 
  if errorCode < 0 then
    return errorCode
  end
  updateJobFields(jobKey, ARGV[6])
  local numRemovedElements = rcall("LREM", KEYS[1], -1, ARGV[4])
  if (numRemovedElements < 1) then return -3 end
  local priority = tonumber(rcall("HGET", jobKey, "priority")) or 0
  --need to re-evaluate after removing job from active
  isPausedOrMaxed = isQueuePausedOrMaxed(KEYS[5], KEYS[1])
  -- Standard or priority add
  if priority == 0 then
    addJobInTargetList(KEYS[2], markerKey, ARGV[3], isPausedOrMaxed, ARGV[4])
  else
    addJobWithPriority(markerKey, KEYS[8], priority, ARGV[4], KEYS[9], isPausedOrMaxed)
  end
  rcall("HINCRBY", jobKey, "atm", 1)
  local maxEvents = getOrSetMaxEvents(KEYS[5])
  -- Emit waiting event
  rcall("XADD", KEYS[6], "MAXLEN", "~", maxEvents, "*", "event", "waiting",
    "jobId", ARGV[4], "prev", "active")
  return 0
else
  return -1
end
`,keys:11},Hr={name:`saveStacktrace`,content:`--[[
  Save stacktrace and failedReason.
  Input:
    KEYS[1] job key
    ARGV[1]  stacktrace
    ARGV[2]  failedReason
  Output:
     0 - OK
    -1 - Missing key
]]
local rcall = redis.call
if rcall("EXISTS", KEYS[1]) == 1 then
  rcall("HMSET", KEYS[1], "stacktrace", ARGV[1], "failedReason", ARGV[2])
  return 0
else
  return -1
end
`,keys:1},Ur={name:`updateData`,content:`--[[
  Update job data
  Input:
    KEYS[1] Job id key
    ARGV[1] data
  Output:
    0 - OK
   -1 - Missing job.
]]
local rcall = redis.call
if rcall("EXISTS",KEYS[1]) == 1 then -- // Make sure job exists
  rcall("HSET", KEYS[1], "data", ARGV[1])
  return 0
else
  return -1
end
`,keys:1},Wr={name:`updateJobScheduler`,content:`--[[
  Updates a job scheduler and adds next delayed job
  Input:
    KEYS[1]  'repeat' key
    KEYS[2]  'delayed'
    KEYS[3]  'wait' key
    KEYS[4]  'paused' key
    KEYS[5]  'meta'
    KEYS[6]  'prioritized' key
    KEYS[7]  'marker',
    KEYS[8]  'id'
    KEYS[9]  events stream key
    KEYS[10] 'pc' priority counter
    KEYS[11] producer key
    KEYS[12] 'active' key
    ARGV[1] next milliseconds
    ARGV[2] jobs scheduler id
    ARGV[3] Json stringified delayed data
    ARGV[4] msgpacked delayed opts
    ARGV[5] timestamp
    ARGV[6] prefix key
    ARGV[7] producer id
    Output:
      next delayed job id  - OK
]] local rcall = redis.call
local repeatKey = KEYS[1]
local delayedKey = KEYS[2]
local waitKey = KEYS[3]
local pausedKey = KEYS[4]
local metaKey = KEYS[5]
local prioritizedKey = KEYS[6]
local nextMillis = tonumber(ARGV[1])
local jobSchedulerId = ARGV[2]
local timestamp = tonumber(ARGV[5])
local prefixKey = ARGV[6]
local producerId = ARGV[7]
local jobOpts = cmsgpack.unpack(ARGV[4])
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Shared helper to store a job and enqueue it into the appropriate list/set.
  Handles delayed, prioritized, and standard (LIFO/FIFO) jobs.
  Emits the appropriate event after enqueuing ("delayed" or "waiting").
  Returns delay, priority from storeJob.
]]
-- Includes
--[[
  Adds a delayed job to the queue by doing the following:
    - Creates a new job key with the job data.
    - adds to delayed zset.
    - Emits a global event 'delayed' if the job is delayed.
]]
-- Includes
--[[
  Add delay marker if needed.
]]
-- Includes
--[[
  Function to return the next delayed job timestamp.
]]
local function getNextDelayedTimestamp(delayedKey)
  local result = rcall("ZRANGE", delayedKey, 0, 0, "WITHSCORES")
  if #result then
    local nextTimestamp = tonumber(result[2])
    if nextTimestamp ~= nil then
      return nextTimestamp / 0x1000
    end
  end
end
local function addDelayMarkerIfNeeded(markerKey, delayedKey)
  local nextTimestamp = getNextDelayedTimestamp(delayedKey)
  if nextTimestamp ~= nil then
    -- Replace the score of the marker with the newest known
    -- next timestamp.
    rcall("ZADD", markerKey, nextTimestamp, "1")
  end
end
--[[
  Bake in the job id first 12 bits into the timestamp
  to guarantee correct execution order of delayed jobs
  (up to 4096 jobs per given timestamp or 4096 jobs apart per timestamp)
  WARNING: Jobs that are so far apart that they wrap around will cause FIFO to fail
]]
local function getDelayedScore(delayedKey, timestamp, delay)
  local delayedTimestamp = (delay > 0 and (tonumber(timestamp) + delay)) or tonumber(timestamp)
  local minScore = delayedTimestamp * 0x1000
  local maxScore = (delayedTimestamp + 1 ) * 0x1000 - 1
  local result = rcall("ZREVRANGEBYSCORE", delayedKey, maxScore,
    minScore, "WITHSCORES","LIMIT", 0, 1)
  if #result then
    local currentMaxScore = tonumber(result[2])
    if currentMaxScore ~= nil then
      if currentMaxScore >= maxScore then
        return maxScore, delayedTimestamp
      else
        return currentMaxScore + 1, delayedTimestamp
      end
    end
  end
  return minScore, delayedTimestamp
end
local function addDelayedJob(jobId, delayedKey, eventsKey, timestamp,
  maxEvents, markerKey, delay)
  local score, delayedTimestamp = getDelayedScore(delayedKey, timestamp, tonumber(delay))
  rcall("ZADD", delayedKey, score, jobId)
  rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "delayed",
    "jobId", jobId, "delay", delayedTimestamp)
  -- mark that a delayed job is available
  addDelayMarkerIfNeeded(markerKey, delayedKey)
end
--[[
  Function to add job in target list and add marker if needed.
]]
-- Includes
--[[
  Add marker if needed when a job is available.
]]
local function addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
  if not isPausedOrMaxed then
    rcall("ZADD", markerKey, 0, "0")
  end  
end
local function addJobInTargetList(targetKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
  rcall(pushCmd, targetKey, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to add job considering priority.
]]
-- Includes
--[[
  Function to get priority score.
]]
local function getPriorityScore(priority, priorityCounterKey)
  local prioCounter = rcall("INCR", priorityCounterKey)
  return priority * 0x100000000 + prioCounter % 0x100000000
end
local function addJobWithPriority(markerKey, prioritizedKey, priority, jobId, priorityCounterKey,
  isPausedOrMaxed)
  local score = getPriorityScore(priority, priorityCounterKey)
  rcall("ZADD", prioritizedKey, score, jobId)
  addBaseMarkerIfNeeded(markerKey, isPausedOrMaxed)
end
--[[
  Function to check if queue is paused or maxed
  (since an empty list and !EXISTS are not really the same).
]]
local function isQueuePausedOrMaxed(queueMetaKey, activeKey)
  local queueAttributes = rcall("HMGET", queueMetaKey, "paused", "concurrency")
  if queueAttributes[1] then
    return true
  else
    if queueAttributes[2] then
      local activeCount = rcall("LLEN", activeKey)
      return activeCount >= tonumber(queueAttributes[2])
    end
  end
  return false
end
--[[
  Function to store a job
]]
local function storeJob(eventsKey, jobIdKey, jobId, name, data, opts, timestamp,
                        parentKey, parentData, repeatJobKey)
    local jsonOpts = cjson.encode(opts)
    local delay = opts['delay'] or 0
    local priority = opts['priority'] or 0
    local debounceId = opts['de'] and opts['de']['id']
    local optionalValues = {}
    if parentKey ~= nil then
        table.insert(optionalValues, "parentKey")
        table.insert(optionalValues, parentKey)
        table.insert(optionalValues, "parent")
        table.insert(optionalValues, parentData)
    end
    if repeatJobKey then
        table.insert(optionalValues, "rjk")
        table.insert(optionalValues, repeatJobKey)
    end
    if debounceId then
        table.insert(optionalValues, "deid")
        table.insert(optionalValues, debounceId)
    end
    rcall("HMSET", jobIdKey, "name", name, "data", data, "opts", jsonOpts,
          "timestamp", timestamp, "delay", delay, "priority", priority,
          unpack(optionalValues))
    rcall("XADD", eventsKey, "*", "event", "added", "jobId", jobId, "name", name)
    return delay, priority
end
local function storeAndEnqueueJob(eventsKey, jobIdKey, jobId, name, data, opts,
    timestamp, parentKey, parentData, repeatJobKey, maxEvents,
    waitKey, pausedKey, activeKey, metaKey, prioritizedKey,
    priorityCounterKey, delayedKey, markerKey)
  local delay, priority = storeJob(eventsKey, jobIdKey, jobId, name, data,
      opts, timestamp, parentKey, parentData, repeatJobKey)
  if delay ~= 0 and delayedKey then
    addDelayedJob(jobId, delayedKey, eventsKey, timestamp, maxEvents, markerKey, delay)
  else
    local isPausedOrMaxed = isQueuePausedOrMaxed(metaKey, activeKey)
    if priority > 0 then
      addJobWithPriority(markerKey, prioritizedKey, priority, jobId,
          priorityCounterKey, isPausedOrMaxed)
    else
      local pushCmd = opts['lifo'] and 'RPUSH' or 'LPUSH'
      addJobInTargetList(waitKey, markerKey, pushCmd, isPausedOrMaxed, jobId)
    end
    rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "waiting",
        "jobId", jobId)
  end
  return delay, priority
end
local function addJobFromScheduler(jobKey, jobId, opts, waitKey, pausedKey, activeKey, metaKey, 
  prioritizedKey, priorityCounter, delayedKey, markerKey, eventsKey, name, maxEvents, timestamp,
  data, jobSchedulerId, repeatDelay)
  opts['delay'] = repeatDelay
  opts['jobId'] = jobId
  storeAndEnqueueJob(eventsKey, jobKey, jobId, name, data, opts,
      timestamp, nil, nil, jobSchedulerId, maxEvents,
      waitKey, pausedKey, activeKey, metaKey, prioritizedKey,
      priorityCounter, delayedKey, markerKey)
end
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
local function getJobSchedulerEveryNextMillis(prevMillis, every, now, offset, startDate)
    offset = tonumber(offset)
    local nextMillis
    if not prevMillis then
        if startDate then
            -- Assuming startDate is passed as milliseconds from JavaScript
            nextMillis = tonumber(startDate)
            nextMillis = nextMillis > now and nextMillis or now
        else
            if offset and offset > 0 then
                -- Align to the next slot that respects the offset
                nextMillis = math.floor(now / every) * every + offset
                if nextMillis <= now then
                    nextMillis = nextMillis + every
                end
            else
                nextMillis = now
            end
        end
    else
        nextMillis = prevMillis + every
        -- check if we may have missed some iterations
        if nextMillis < now then
            -- Use the same offset-aware alignment as the initial branch
            -- above so a non-zero offset is preserved across catch-ups
            -- instead of being flattened to (slot + every). When the
            -- aligned slot is itself still in the past, advance by one
            -- full interval; otherwise the aligned slot is the next
            -- iteration.
            local aligned = math.floor(now / every) * every + (offset or 0)
            if aligned <= now then
                nextMillis = aligned + every
            else
                nextMillis = aligned
            end
        end
    end
    if not offset or offset == 0 then
        local timeSlot = math.floor(nextMillis / every) * every;
        offset = nextMillis - timeSlot;
    end
    -- Return a tuple nextMillis, offset
    return math.floor(nextMillis), math.floor(offset)
end
local prevMillis = rcall("ZSCORE", repeatKey, jobSchedulerId)
-- Validate that scheduler exists.
-- If it does not exist we should not iterate anymore.
if prevMillis then
    prevMillis = tonumber(prevMillis)
    local schedulerKey = repeatKey .. ":" .. jobSchedulerId
    local schedulerAttributes = rcall("HMGET", schedulerKey, "name", "data", "every", "startDate", "offset")
    local every = tonumber(schedulerAttributes[3])
    local now = tonumber(timestamp)
    -- If every is not found in scheduler attributes, try to get it from job options
    if not every and jobOpts['repeat'] and jobOpts['repeat']['every'] then
        every = tonumber(jobOpts['repeat']['every'])
    end
    if every then
        local startDate = schedulerAttributes[4]
        local jobOptsOffset = jobOpts['repeat'] and jobOpts['repeat']['offset'] or 0
        local offset = schedulerAttributes[5] or jobOptsOffset or 0
        local newOffset
        nextMillis, newOffset = getJobSchedulerEveryNextMillis(prevMillis, every, now, offset, startDate)
        if not offset then
            rcall("HSET", schedulerKey, "offset", newOffset)
            jobOpts['repeat']['offset'] = newOffset
        end
    end
    local nextDelayedJobId = "repeat:" .. jobSchedulerId .. ":" .. nextMillis
    local nextDelayedJobKey = schedulerKey .. ":" .. nextMillis
    local currentDelayedJobId = "repeat:" .. jobSchedulerId .. ":" .. prevMillis
    if producerId == currentDelayedJobId then
        local eventsKey = KEYS[9]
        local maxEvents = getOrSetMaxEvents(metaKey)
        if rcall("EXISTS", nextDelayedJobKey) ~= 1 then
            rcall("ZADD", repeatKey, nextMillis, jobSchedulerId)
            rcall("HINCRBY", schedulerKey, "ic", 1)
            rcall("INCR", KEYS[8])
            local templateData = schedulerAttributes[2]
            local delay = nextMillis - now
            -- Fast Clamp delay to minimum of 0
            if delay < 0 then
                delay = 0
            end
            jobOpts["delay"] = delay
            addJobFromScheduler(nextDelayedJobKey, nextDelayedJobId, jobOpts, waitKey, pausedKey, KEYS[12], metaKey,
                prioritizedKey, KEYS[10], delayedKey, KEYS[7], eventsKey, schedulerAttributes[1], maxEvents, ARGV[5],
                templateData or '{}', jobSchedulerId, delay)
            return nextDelayedJobId .. "" -- convert to string
        else
            rcall("XADD", eventsKey, "MAXLEN", "~", maxEvents, "*", "event", "duplicated", "jobId", nextDelayedJobId)
        end
    end
end
`,keys:12},Gr={name:`updateProgress`,content:`--[[
  Update job progress
  Input:
    KEYS[1] Job id key
    KEYS[2] event stream key
    KEYS[3] meta key
    ARGV[1] id
    ARGV[2] progress
  Output:
     0 - OK
    -1 - Missing job.
  Event:
    progress(jobId, progress)
]]
local rcall = redis.call
-- Includes
--[[
  Function to get max events value or set by default 10000.
]]
local function getOrSetMaxEvents(metaKey)
  local maxEvents = rcall("HGET", metaKey, "opts.maxLenEvents")
  if not maxEvents then
    maxEvents = 10000
    rcall("HSET", metaKey, "opts.maxLenEvents", maxEvents)
  end
  return maxEvents
end
if rcall("EXISTS", KEYS[1]) == 1 then -- // Make sure job exists
    local maxEvents = getOrSetMaxEvents(KEYS[3])
    rcall("HSET", KEYS[1], "progress", ARGV[2])
    rcall("XADD", KEYS[2], "MAXLEN", "~", maxEvents, "*", "event", "progress",
          "jobId", ARGV[1], "data", ARGV[2]);
    return 0
else
    return -1
end
`,keys:3};var Kr=/* @__PURE__ */ n({addDelayedJob:()=>In,addJobScheduler:()=>Ln,addLog:()=>Rn,addParentJob:()=>zn,addPrioritizedJob:()=>Bn,addStandardJob:()=>Vn,changeDelay:()=>Hn,changePriority:()=>Un,cleanJobsInSet:()=>Wn,drain:()=>Gn,extendLock:()=>Kn,extendLocks:()=>qn,getCounts:()=>Jn,getCountsPerPriority:()=>Yn,getDependencyCounts:()=>Xn,getJobScheduler:()=>Zn,getJobs:()=>Qn,getMetrics:()=>$n,getRanges:()=>er,getRateLimitTtl:()=>tr,getState:()=>nr,getStateV2:()=>rr,isFinished:()=>ir,isJobInList:()=>ar,isMaxed:()=>or,moveJobFromActiveToWait:()=>sr,moveJobsToWait:()=>cr,moveStalledJobsToWait:()=>lr,moveToActive:()=>ur,moveToDelayed:()=>dr,moveToFinished:()=>fr,moveToWaitingChildren:()=>pr,obliterate:()=>mr,paginate:()=>hr,pause:()=>gr,promote:()=>_r,relayAckInbox:()=>vr,relayDeleteRetained:()=>yr,relayGet:()=>br,relayGetNamespaces:()=>xr,relayHeartbeat:()=>Sr,relayPublish:()=>Cr,relayReadInbox:()=>wr,relayRegisterNode:()=>Tr,relayRemoveEndpoint:()=>Er,relaySubscribe:()=>Dr,relaySweep:()=>Or,relayTouchNamespace:()=>kr,relayTrimInbox:()=>Ar,relayUnregisterNode:()=>jr,releaseLock:()=>Mr,releaseParentIfNoPendingDependencies:()=>Nr,removeChildDependency:()=>Pr,removeDeduplicationKey:()=>Fr,removeJob:()=>Ir,removeJobScheduler:()=>Lr,removeOrphanedJobs:()=>Rr,removeUnprocessedChildren:()=>zr,reprocessJob:()=>Br,retryJob:()=>Vr,saveStacktrace:()=>Hr,updateData:()=>Ur,updateJobScheduler:()=>Wr,updateProgress:()=>Gr});const qr=/* @__PURE__ */ new WeakMap;function createIORedisClient(e){if(e.__bullmq_iredis===!0)return e;let t=qr.get(e);if(t)return t;let n=e.isCluster===!0,r=/* @__PURE__ */ new Map,i=Object.create(null);i.__bullmq_iredis=!0,i.isCluster=n,i.runCommand=(t,n)=>e[t](n),i.pipeline=(...t)=>augmentTransaction(e.pipeline(...t)),i.multi=(...t)=>augmentTransaction(e.multi(...t)),typeof e.duplicate==`function`&&(i.duplicate=t=>{if(n){let n=e.options?.redisOptions||{},r=t?Object.assign(Object.assign({},n),t):n;return createIORedisClient(e.duplicate(void 0,{redisOptions:r}))}return createIORedisClient(e.duplicate(t))}),i.hset=(t,n,...r)=>{if(typeof n==`string`)return e.hset(t,n,...r);let i=[t];for(let[e,t]of Object.entries(n))i.push(e,t);return e.hset(...i)},i.set=(t,n,r,...i)=>{if(typeof r==`string`||r==null)return e.set(t,n,...r==null?[]:[r,...i]);let a=[t,n];return r.PX==null?r.EX!=null&&a.push(`EX`,r.EX):a.push(`PX`,r.PX),e.set(...a)},i.zrange=(t,n,r,i,...a)=>typeof i==`string`?e.zrange(t,n,r,i,...a):i?.WITHSCORES?e.zrange(t,n,r,`WITHSCORES`):e.zrange(t,n,r),i.zrevrange=(t,n,r,i,...a)=>typeof i==`string`?e.zrevrange(t,n,r,i,...a):i?.WITHSCORES?e.zrevrange(t,n,r,`WITHSCORES`):e.zrevrange(t,n,r),i.xadd=(t,n,r,...i)=>{if(typeof r==`string`)return e.xadd(t,n,r,...i);let a=i[0],o=[t];a?.MAXLEN!=null&&(o.push(`MAXLEN`),a.approximate!==!1&&o.push(`~`),o.push(a.MAXLEN)),o.push(n);for(let[e,t]of Object.entries(r))o.push(e,t);return e.xadd(...o)},i.xread=(t,...n)=>{if(typeof t==`string`)return e.xread(t,...n);let r=n[0],i=[];r?.BLOCK!=null&&i.push(`BLOCK`,r.BLOCK),r?.COUNT!=null&&i.push(`COUNT`,r.COUNT),i.push(`STREAMS`);for(let e of t)i.push(e.key);for(let e of t)i.push(e.id);return e.xread(...i)},i.xtrim=(t,n,r,...i)=>{if(typeof r==`string`||i.length===0)return e.xtrim(t,n,r,...i);let a=i[0],o=[t,n];return a?.approximate!==!1&&o.push(`~`),o.push(r),e.xtrim(...o)},i.clientSetName=t=>e.client(`SETNAME`,t),i.clientList=()=>e.client(`LIST`),i.clientInfo=()=>e.client(`INFO`),i.scan=(t,...n)=>{if(n.length===0||typeof n[0]==`string`||typeof n[0]==`function`)return e.scan(t,...n);let r=n[0],i=[t];return r?.MATCH!=null&&i.push(`MATCH`,r.MATCH),r?.COUNT!=null&&i.push(`COUNT`,r.COUNT),e.scan(...i)};let a=new Proxy(e,{get(e,t){if(t in i)return i[t];let n=Reflect.get(e,t,e);if(typeof n!=`function`)return n;if(Object.prototype.hasOwnProperty.call(e,t))return n.bind(e);let a=r.get(t);if(a!==void 0)return a;let o=n.bind(e);return r.set(t,o),o},set(e,t,n){return t in i?(i[t]=n,!0):(r.delete(t),Reflect.set(e,t,n))},deleteProperty(e,t){return t in i?!1:(r.delete(t),Reflect.deleteProperty(e,t))},has(e,t){return t in i||Reflect.has(e,t)}});return qr.set(e,a),a}function augmentTransaction(e){let t=e;t.runCommand=function(e,n){return t[e](n),t};let n=t.hset.bind(t);t.hset=function(e,r){let i=[e];for(let[e,t]of Object.entries(r))i.push(e,t);return n(...i),t};let r=t.hscan.bind(t);t.hscan=function(e,n,i){return i?.COUNT==null?r(e,n):r(e,n,`COUNT`,i.COUNT),t};let i=t.sscan.bind(t);return t.sscan=function(e,n,r){return r?.COUNT==null?i(e,n):i(e,n,`COUNT`,r.COUNT),t},t}function isIRedisClient(e){return!e||typeof e!=`object`?!1:e.__bullmq_iredis===!0||typeof e.runCommand==`function`&&typeof e.defineCommand==`function`&&typeof e.pipeline==`function`&&typeof e.multi==`function`&&typeof e.duplicate==`function`&&typeof e.scanStream==`function`&&typeof e.connect==`function`&&typeof e.disconnect==`function`&&typeof e.on==`function`&&typeof e.status==`string`&&typeof e.isCluster==`boolean`}function normalizeScriptArgs$2(e){return e.length===1&&Array.isArray(e[0])?e[0]:e}t(normalizeScriptArgs$2,`normalizeScriptArgs`);function isConnectionClosedError(e){return e?.message===`Disconnects client`||e?.message===`The client is closed`||e?.message===`Connection is closed.`}function createNodeRedisClient(e){return new Jr(e)}var Jr=class NodeRedisAdapter extends C{get status(){return this.statusOverride?this.statusOverride:this.raw.isReady?`ready`:this.raw.isOpen?`connect`:this.hasConnected?`end`:`wait`}set status(e){if(e===`end`&&(this.destroying=!0,this.raw.isOpen))try{this.raw.quit().catch(()=>{})}catch{}this.statusOverride=e}get options(){return this.raw.options??{}}set options(e){}constructor(e){super(),this.raw=e,this.scripts=/* @__PURE__ */ new Map,this.hasConnected=!1,this.destroying=!1,this.isCluster=!1,e.on(`ready`,()=>{this.hasConnected=!0,this.connectionName?this.raw.clientSetName(this.connectionName).then(()=>this.emit(`ready`),()=>this.emit(`ready`)):this.emit(`ready`)}),e.on(`error`,e=>{this.destroying&&isConnectionClosedError(e)||this.emit(`error`,e)}),e.on(`end`,()=>this.emit(`close`)),e.on(`reconnecting`,()=>this.emit(`reconnecting`)),e.isOpen||(this.connectPromise=e.connect().then(()=>{this.connectPromise=void 0},e=>{this.connectPromise=void 0}))}async connect(){if(this.connectPromise&&(await this.connectPromise,this.raw.isOpen))this.clearEndedState();else{if(!this.raw.isOpen)return this.connectPromise=this.raw.connect().then(()=>{this.connectPromise=void 0,this.clearEndedState()},e=>{throw this.connectPromise=void 0,e}),this.connectPromise;this.raw.isReady||await new Promise((e,t)=>{let onReady=()=>{cleanup(),e()},onError=e=>{cleanup(),t(e)},onEnd=()=>{cleanup(),t(/* @__PURE__ */ Error(`Connection ended before ready event`))},cleanup=()=>{this.off(`ready`,onReady),this.off(`error`,onError),this.off(`end`,onEnd)};this.once(`ready`,onReady),this.once(`error`,onError),this.once(`end`,onEnd)})}}clearEndedState(){this.statusOverride=void 0,this.destroying=!1}disconnect(e=!1){this.destroying=!0,e||(this.statusOverride=`end`);try{this.raw.isOpen&&this.raw.destroy()}catch{}this.emit(`close`),e?(this.statusOverride=void 0,this.emit(`reconnecting`),this.connect().catch(e=>{isConnectionClosedError(e)||this.emit(`error`,e)}).finally(()=>{this.destroying=!1})):this.emit(`end`)}async quit(){if(this.destroying||this.statusOverride===`end`)return setImmediate(()=>{this.emit(`end`),this.emit(`close`)}),`OK`;this.destroying=!0;try{if(this.raw.isOpen)try{await this.raw.quit()}catch{}}catch{}return this.statusOverride=`end`,setImmediate(()=>{this.emit(`end`),this.emit(`close`)}),`OK`}duplicate(...e){let t=this.raw.duplicate(),n=new NodeRedisAdapter(t);for(let[e,t]of this.scripts)n.scripts.set(e,t),n[e]=(...t)=>n.runCommand(e,t);let r=e[0];return r&&typeof r==`object`&&r.connectionName&&(n.connectionName=r.connectionName),n}defineCommand(e,t){let n=le(`sha1`).update(t.lua).digest(`hex`);this.scripts.set(e,{sha:n,lua:t.lua,numberOfKeys:t.numberOfKeys}),this[e]=(...t)=>this.runCommand(e,t),this.raw.scriptLoad(t.lua).catch(()=>{})}async runCommand(e,t){var n;let r=this.scripts.get(e);if(!r)throw Error(`BullMQ: unknown command "${e}"`);let i=normalizeScriptArgs$2(t),{sha:a,lua:o,numberOfKeys:s}=r,c=i.slice(0,s).map(String),l=i.slice(s).map(e=>Buffer.isBuffer(e)?e:e==null?``:String(e));try{return await this.raw.evalSha(a,{keys:c,arguments:l})}catch(e){if(this.destroying&&isConnectionClosedError(e))return null;if(isConnectionClosedError(e))throw new ConnectionClosedError(e.message,e);if(((n=e?.message)?.includes)?.call(n,`NOSCRIPT`))try{return await this.raw.eval(o,{keys:c,arguments:l})}catch(e){if(this.destroying&&isConnectionClosedError(e))return null;throw isConnectionClosedError(e)?new ConnectionClosedError(e.message,e):e}throw e}}multi(){return new NodeRedisTransaction(this.raw.multi(),this.scripts)}pipeline(){return this.multi()}async hgetall(e){return await this.raw.hGetAll(e)??{}}async hget(e,t){return await this.raw.hGet(e,t)??null}async hmget(e,...t){return(await this.raw.hmGet(e,t)).map(e=>e??null)}async hset(e,t,...n){if(typeof t==`object`)return await this.raw.hSet(e,t);let r={};r[t]=String(n[0]);for(let e=1;e<n.length;e+=2)r[String(n[e])]=String(n[e+1]);return await this.raw.hSet(e,r)}async hdel(e,...t){return await this.raw.hDel(e,t)}async hexists(e,t){return+!!await this.raw.hExists(e,t)}async get(e){return await this.raw.get(e)??null}async set(e,t,n){let r={};return n?.PX==null?n?.EX!=null&&(r.EX=n.EX):r.PX=n.PX,await this.raw.set(e,String(t),r)}async del(...e){return e.length===0?0:await this.raw.del(e)}async zrange(e,t,n,r){if(r?.WITHSCORES){let r=await this.raw.zRangeWithScores(e,t,n),i=[];for(let e of r)i.push(e.value,String(e.score));return i}return await this.raw.zRange(e,t,n)}async zrevrange(e,t,n,r){if(r?.WITHSCORES){let r=await this.raw.zRangeWithScores(e,t,n,{REV:!0}),i=[];for(let e of r)i.push(e.value,String(e.score));return i}return await this.raw.zRange(e,t,n,{REV:!0})}async zcard(e){return await this.raw.zCard(e)}async zscore(e,t){let n=await this.raw.zScore(e,t);return n==null?null:String(n)}async lrange(e,t,n){return await this.raw.lRange(e,t,n)}async llen(e){return await this.raw.lLen(e)}async ltrim(e,t,n){return await this.raw.lTrim(e,t,n),`OK`}async lpos(e,t){return await this.raw.lPos(e,t)??null}async smembers(e){return await this.raw.sMembers(e)}async xadd(e,t,n,r){let i={};r?.MAXLEN!=null&&(i.TRIM={strategy:`MAXLEN`,threshold:r.MAXLEN,strategyModifier:r.approximate===!1?void 0:`~`});let a={};for(let[e,t]of Object.entries(n))a[e]=String(t);return await this.raw.xAdd(e,t,a,i)}async xread(e,t){let n={};t?.BLOCK!=null&&(n.BLOCK=t.BLOCK),t?.COUNT!=null&&(n.COUNT=t.COUNT);let r=e.map(e=>({key:e.key,id:e.id})),i;try{i=await this.raw.xRead(r,n)}catch(e){if(this.destroying&&isConnectionClosedError(e))return null;throw isConnectionClosedError(e)?new ConnectionClosedError(e.message,e):e}return i?i.map(e=>[e.name,e.messages.map(e=>[e.id,Object.entries(e.message).flat()])]):null}async xtrim(e,t,n,r){let i=r?.approximate===!1?void 0:`~`;return await this.raw.xTrim(e,t,n,{strategyModifier:i})}async bzpopmin(e,t){let n;try{n=await this.raw.bzPopMin(e,t)}catch(e){if(this.destroying&&isConnectionClosedError(e))return null;throw isConnectionClosedError(e)?new ConnectionClosedError(e.message,e):e}return n?[n.key,n.value,String(n.score)]:null}async info(){return await this.raw.info()}async clientSetName(e){return await this.raw.clientSetName(e)}async clientList(){return await this.raw.sendCommand([`CLIENT`,`LIST`])}async clientInfo(){return await this.raw.sendCommand([`CLIENT`,`INFO`])}async scan(e,t){let n={};t?.MATCH&&(n.MATCH=t.MATCH),t?.COUNT&&(n.COUNT=t.COUNT);let r=await this.raw.scan(String(e),n);return[String(r.cursor),r.keys]}scanStream(e){let t=this.raw,n=this.connectPromise,r={};e.match&&(r.MATCH=e.match),e.count&&(r.COUNT=e.count);let i=new Te({objectMode:!0,async read(){var e,a,o,s;try{n&&await n;try{for(var c=!0,l=f(t.scanIterator(r)),u;u=await l.next(),e=u.done,!e;c=!0){s=u.value,c=!1;let e=s;if(!i.push(Array.isArray(e)?e:[e]))return}}catch(e){a={error:e}}finally{try{!c&&!e&&(o=l.return)&&await o.call(l)}finally{if(a)throw a.error}}i.push(null)}catch(e){i.destroy(e)}}});return i}async keys(e){return await this.raw.keys(e)}async exists(...e){return e.length===0?0:await this.raw.exists(e)}async zadd(e,...t){let n=[];for(let e=0;e<t.length;e+=2)n.push({score:Number(t[e]),value:String(t[e+1])});return await this.raw.zAdd(e,n)}async zrem(e,...t){return await this.raw.zRem(e,t)}async xlen(e){return await this.raw.xLen(e)}async xrevrange(e,t,n,...r){let i={};return r[0]===`COUNT`&&(i.COUNT=Number(r[1])),(await this.raw.xRevRange(e,t,n,i)).map(e=>[e.id,Object.entries(e.message).flat()])}async sadd(e,...t){return await this.raw.sAdd(e,t.map(String))}async scard(e){return await this.raw.sCard(e)}async lpush(e,...t){return await this.raw.lPush(e,t)}async rpop(e){return await this.raw.rPop(e)}async incr(e){return await this.raw.incr(e)}async incrby(e,t){return await this.raw.incrBy(e,t)}async flushall(){return await this.raw.flushAll()}},NodeRedisTransaction=class{constructor(e,t){this.raw=e,this.scripts=t,this.transformers=[]}addIdentityTransformer(){this.transformers.push(e=>e)}hgetall(e){return this.raw.hGetAll(e),this.addIdentityTransformer(),this}hset(e,t){return this.raw.hSet(e,t),this.addIdentityTransformer(),this}hscan(e,t,n){let r={};return n?.COUNT!=null&&(r.COUNT=n.COUNT),this.raw.hScan(e,String(t),r),this.transformers.push(e=>{if(!e)return[`0`,[]];let t=[];for(let n of e.entries||[])t.push(n.field,n.value);return[String(e.cursor),t]}),this}smembers(e){return this.raw.sMembers(e),this.addIdentityTransformer(),this}sscan(e,t,n){let r={};return n?.COUNT!=null&&(r.COUNT=n.COUNT),this.raw.sScan(e,String(t),r),this.transformers.push(e=>e?[String(e.cursor),e.members||[]]:[`0`,[]]),this}zrange(e,t,n){return this.raw.zRange(e,t,n),this.addIdentityTransformer(),this}lrange(e,t,n){return this.raw.lRange(e,t,n),this.addIdentityTransformer(),this}llen(e){return this.raw.lLen(e),this.addIdentityTransformer(),this}del(...e){return e.length>0&&(this.raw.del(e),this.addIdentityTransformer()),this}runCommand(e,t){let n=this.scripts.get(e);if(!n)throw Error(`BullMQ: unknown command "${e}" in transaction`);let r=normalizeScriptArgs$2(t),{sha:i,lua:a,numberOfKeys:o}=n,s=r.slice(0,o).map(String),c=r.slice(o).map(e=>Buffer.isBuffer(e)?e:e==null?``:String(e));return this.raw.evalSha(i,{keys:s,arguments:c}),this.addIdentityTransformer(),this}async exec(){let e=await this.raw.exec();return e?e.map((e,t)=>{if(e instanceof Error)return[e,null];let n=this.transformers[t];return[null,n?n(e):e]}):null}};function normalizeScriptArgs$1(e){return e.length===1&&Array.isArray(e[0])?e[0]:e}t(normalizeScriptArgs$1,`normalizeScriptArgs`);function isBunConnectionClosedError(e){let t=e?.message??``;return t===`Socket closed unexpectedly`||t.startsWith(`Connection closed`)||t===`Connection is closed.`||t===`Connection has failed`}function normalizeStringCollection(e){return e==null?[]:Array.isArray(e)?e.map(String):e instanceof Set?Array.from(e,e=>String(e)):[]}function createBunRedisClient(e,t){return new Yr(e,t)}var Yr=class BunRedisAdapter extends C{get status(){return this.statusOverride?this.statusOverride:this.closed?`end`:this.ready?`ready`:this.raw?.connected?`connect`:this.hasConnected?`end`:`wait`}set status(e){e===`end`&&(this.closing=!0,this.closed=!0),this.statusOverride=e}get options(){return{}}set options(e){}constructor(e,t){super(),this.raw=e,this.scripts=/* @__PURE__ */ new Map,this.loadedScriptShas=/* @__PURE__ */ new Set,this.hasConnected=!1,this.closed=!1,this.closing=!1,this.reconnecting=!1,this.reconnectTimer=null,this.reconnectAttempts=0,this.maxReconnectDelay=2e4,this.ready=!1,this.isCluster=!1,this.rawFactory=t?.rawFactory,this.raw&&this._setupCallbacks(),t?.lazyConnect||this.connect().catch(()=>{})}_setupCallbacks(){this.raw.onconnect=()=>{this._handleConnected()},this.raw.onclose=e=>{this.ready=!1,this.closing?(this.closed=!0,this.emit(`close`),this.emit(`end`)):(this.closed=!0,this.emit(`close`),e&&this.emit(`error`,e),this._scheduleReconnect())}}_handleConnected(){this.hasConnected=!0,this.ready=!1,this.closed=!1,this.closing=!1,this.reconnecting=!1,this.reconnectAttempts=0,this.statusOverride=void 0,this.loadedScriptShas.clear();let markReady=()=>{this.ready=!0,this.emit(`ready`)},e=this.connectionName?this.clientSetName(this.connectionName).then(markReady,markReady):(markReady(),Promise.resolve());return this.readying=e.finally(()=>{this.readying===e&&(this.readying=void 0)}),this.readying}_scheduleReconnect(){if(this.closing||this.reconnecting)return;this.reconnecting=!0,this.reconnectAttempts++;let e=Math.max(Math.min(Math.exp(this.reconnectAttempts)*100,this.maxReconnectDelay),1e3);this.reconnectTimer=setTimeout(async()=>{if(this.reconnectTimer=null,this.closing)this.reconnecting=!1;else try{let e=this.raw?await this._duplicateRaw(this.raw):await this.rawFactory();this.rawFactory=void 0,this.raw=e,this.closed=!1,this.connecting=void 0,this._setupCallbacks(),await e.connect()}catch{this.reconnecting=!1,this.closing||this._scheduleReconnect()}},e)}async connect(){!this.raw&&(this.rawFactory||this.materializing)&&await this._materializeRaw();let e=this.hasConnected&&(this.closed||!this.raw.connected);this.reconnectTimer&&=(clearTimeout(this.reconnectTimer),null),this.reconnecting=!1,this.raw.connected&&!e?(this.hasConnected=!0,this.closed=!1,this.closing=!1,this.statusOverride=void 0,this.ready||await(this.readying??this._handleConnected())):(this.connecting||=(this.closed=!1,this.closing=!1,this.statusOverride=void 0,e&&(this.raw=await this._duplicateRaw(this.raw),this._setupCallbacks()),this.raw.connect().then(()=>{this.hasConnected=!0,this.closed=!1,this.closing=!1,this.statusOverride=void 0}).finally(()=>{this.connecting=void 0})),await this.connecting,await this.readying,!this.ready&&!this.closed&&!this.closing&&this.raw?.connected&&await new Promise(e=>{let cleanup=()=>{this.off(`ready`,onDone),this.off(`close`,onDone),this.off(`end`,onDone)},onDone=()=>{cleanup(),e()};this.on(`ready`,onDone),this.on(`close`,onDone),this.on(`end`,onDone),(this.ready||this.closed||this.closing||!this.raw?.connected)&&onDone()}))}_closeRaw(){this.reconnectTimer&&=(clearTimeout(this.reconnectTimer),null),this.reconnecting=!1,this.rawFactory=void 0;let e=this.raw;e&&(e.onconnect=()=>{},e.onclose=()=>{},e.onerror=()=>{},e.connected&&setImmediate(()=>{try{e.connected&&e.close()}catch{}}))}disconnect(e){if(!this.closed||e){if(e){this.closed=!0,this.statusOverride=void 0;let e=this.raw;e&&(e.onclose=()=>{},e.connected&&setImmediate(()=>{try{e.connected&&e.close()}catch{}})),this.emit(`close`),this._scheduleReconnect()}else this.closing=!0,this.closed=!0,this.statusOverride=`end`,this._closeRaw(),this.emit(`close`),this.emit(`end`)}}async quit(){return this.closed?(setImmediate(()=>{this.emit(`end`),this.emit(`close`)}),`OK`):(this.closing=!0,this.closed=!0,this.statusOverride=`end`,this._closeRaw(),setImmediate(()=>{this.emit(`end`),this.emit(`close`)}),`OK`)}async _duplicateRaw(e){if(typeof e.duplicate==`function`)return await e.duplicate();let t=e.constructor;return new t(e.url)}_materializeRaw(){if(this.raw)return Promise.resolve(this.raw);if(this.materializing)return this.materializing;let e=this.rawFactory;if(!e)return Promise.resolve(this.raw);let t=e().then(e=>(this.raw=e,this.rawFactory=void 0,this._setupCallbacks(),e)).finally(()=>{this.materializing===t&&(this.materializing=void 0)});return this.materializing=t,t}async _ensureRaw(){return this.raw||await this.connect(),this.raw}duplicate(...e){let t=new BunRedisAdapter(void 0,{rawFactory:async()=>this._duplicateRaw(await this._ensureRaw())});for(let[e,n]of this.scripts)t.scripts.set(e,n),t[e]=(...n)=>t.runCommand(e,n);let n=e[0];return n&&typeof n==`object`&&n.connectionName&&(t.connectionName=n.connectionName),t}defineCommand(e,t){let n=le(`sha1`).update(t.lua).digest(`hex`);this.scripts.set(e,{sha:n,lua:t.lua,numberOfKeys:t.numberOfKeys}),this[e]=(...t)=>this.runCommand(e,t)}async runCommand(e,t){let n=this.scripts.get(e);if(!n)throw Error(`BullMQ: unknown command "${e}"`);let r=normalizeScriptArgs$1(t),{sha:i,lua:a,numberOfKeys:o}=n,s=r.slice(0,o).map(String),c=r.slice(o).map(e=>Buffer.isBuffer(e)?e:e==null?``:String(e)),l=[i,String(s.length),...s,...c],execute=async()=>{var e;try{let e=await this.sendCommand(`EVALSHA`,l);return this.loadedScriptShas.add(i),e}catch(t){if(((e=t?.message)?.includes)?.call(e,`NOSCRIPT`)){let e=[a,String(s.length),...s,...c],t=await this.sendCommand(`EVAL`,e);return this.loadedScriptShas.add(i),t}throw t}};return execute()}async ensureScriptsLoaded(e){let t=[],n=/* @__PURE__ */ new Set;for(let r of e)this.loadedScriptShas.has(r.sha)||n.has(r.sha)||(n.add(r.sha),t.push(r));t.length!==0&&await Promise.all(t.map(async e=>{await this.sendCommand(`SCRIPT`,[`LOAD`,e.lua]),this.loadedScriptShas.add(e.sha)}))}sendCommand(e,t){return this.closing||this.closed?Promise.reject(new ConnectionClosedError(`Connection is closed`)):this.raw?this.raw.send(e,t).catch(e=>{if(isBunConnectionClosedError(e))return this.closing||this.closed?null:Promise.reject(new ConnectionClosedError(e.message,e));throw e}):this.connect().then(()=>this.sendCommand(e,t))}multi(){return new BunRedisTransaction(this.scripts,!0,this)}pipeline(){return new BunRedisTransaction(this.scripts,!1,this)}async hgetall(e){let t=await this.sendCommand(`HGETALL`,[e]);if(!t||Array.isArray(t)&&t.length===0)return{};if(Array.isArray(t)){let e={};for(let n=0;n<t.length;n+=2)e[String(t[n])]=String(t[n+1]);return e}return t}async hget(e,t){return await this.sendCommand(`HGET`,[e,t])??null}async hmget(e,...t){return(await this.sendCommand(`HMGET`,[e,...t])||[]).map(e=>e??null)}async hset(e,t,...n){let r;if(typeof t==`object`){r=[e];for(let[e,n]of Object.entries(t))r.push(e,String(n))}else{r=[e,t,String(n[0])];for(let e=1;e<n.length;e+=2)r.push(String(n[e]),String(n[e+1]))}return await this.sendCommand(`HSET`,r)}async hdel(e,...t){return await this.sendCommand(`HDEL`,[e,...t])}async hexists(e,t){let n=await this.sendCommand(`HEXISTS`,[e,t]);return+(n===!0||n===1)}async get(e){return await this.sendCommand(`GET`,[e])??null}async set(e,t,n){let r=[e,String(t)];return n?.PX==null?n?.EX!=null&&r.push(`EX`,String(n.EX)):r.push(`PX`,String(n.PX)),await this.sendCommand(`SET`,r)}async del(...e){return e.length===0?0:await this.sendCommand(`DEL`,e)}async zrange(e,t,n,r){let i=[e,String(t),String(n)];r?.WITHSCORES&&i.push(`WITHSCORES`);let a=await this.sendCommand(`ZRANGE`,i);return a?r?.WITHSCORES&&a.length>0&&Array.isArray(a[0])?a.flatMap(e=>[String(e[0]),String(e[1])]):a.map(String):[]}async zrevrange(e,t,n,r){let i=[e,String(t),String(n)];r?.WITHSCORES&&i.push(`WITHSCORES`),i.push(`REV`);let a=await this.sendCommand(`ZRANGE`,i);return a?r?.WITHSCORES&&a.length>0&&Array.isArray(a[0])?a.flatMap(e=>[String(e[0]),String(e[1])]):a.map(String):[]}async zcard(e){return await this.sendCommand(`ZCARD`,[e])}async zscore(e,t){let n=await this.sendCommand(`ZSCORE`,[e,t]);return n==null?null:String(n)}async lrange(e,t,n){return(await this.sendCommand(`LRANGE`,[e,String(t),String(n)])||[]).map(String)}async llen(e){return await this.sendCommand(`LLEN`,[e])}async ltrim(e,t,n){return await this.sendCommand(`LTRIM`,[e,String(t),String(n)]),`OK`}async lpos(e,t){return await this.sendCommand(`LPOS`,[e,t])??null}async smembers(e){return normalizeStringCollection(await this.sendCommand(`SMEMBERS`,[e]))}async xadd(e,t,n,r){let i=[e];r?.MAXLEN!=null&&(i.push(`MAXLEN`),r.approximate!==!1&&i.push(`~`),i.push(String(r.MAXLEN))),i.push(t);for(let[e,t]of Object.entries(n))i.push(e,String(t));return await(await this._ensureRaw()).send(`XADD`,i)}async xread(e,t){let n=[];t?.COUNT!=null&&n.push(`COUNT`,String(t.COUNT)),t?.BLOCK!=null&&n.push(`BLOCK`,String(t.BLOCK)),n.push(`STREAMS`);for(let t of e)n.push(t.key);for(let t of e)n.push(t.id);let r;try{r=await this.sendCommand(`XREAD`,n)}catch(e){if(this.closing)return null;throw e}return r?Array.isArray(r)?r.map(e=>[String(e[0]),(e[1]||[]).map(e=>[String(e[0]),(e[1]||[]).map(String)])]):Object.entries(r).map(([e,t])=>[e,(t||[]).map(e=>[String(e[0]),(e[1]||[]).map(String)])]):null}async xtrim(e,t,n,r){let i=[e,t];return r?.approximate!==!1&&i.push(`~`),i.push(String(n)),await this.sendCommand(`XTRIM`,i)}async bzpopmin(e,t){let n;try{n=await this.sendCommand(`BZPOPMIN`,[e,String(t)])}catch(e){if(this.closing)return null;throw e}return!n||n.length===0?null:[String(n[0]),String(n[1]),String(n[2])]}async info(){return await this.sendCommand(`INFO`,[])}async clientSetName(e){return await this.sendCommand(`CLIENT`,[`SETNAME`,e])}async clientList(){return await this.sendCommand(`CLIENT`,[`LIST`])}async clientInfo(){return await this.sendCommand(`CLIENT`,[`INFO`])}async scan(e,t){let n=[String(e)];t?.MATCH&&n.push(`MATCH`,t.MATCH),t?.COUNT&&n.push(`COUNT`,String(t.COUNT));let r=await this.sendCommand(`SCAN`,n),i=r[1];return[String(r[0]),Array.isArray(i)?i.map(String):[]]}scanStream(e){let t=this,n=`0`,r=!1,i=new Te({objectMode:!0,async read(){if(r&&n===`0`)i.push(null);else{r=!0;try{for(;;){let[r,a]=await t.scan(n,{MATCH:e.match,COUNT:e.count});if(n=r,a.length>0){i.push(a),n===`0`&&i.push(null);return}if(n===`0`){i.push(null);return}}}catch(e){i.destroy(e)}}}});return i}async keys(e){return(await this.sendCommand(`KEYS`,[e])||[]).map(String)}async exists(...e){if(e.length===0)return 0;let t=await this.sendCommand(`EXISTS`,e);return typeof t==`boolean`?+!!t:t}async zadd(e,...t){let n=[e];for(let e=0;e<t.length;e+=2)n.push(String(t[e]),String(t[e+1]));return await this.sendCommand(`ZADD`,n)}async zrem(e,...t){return await this.sendCommand(`ZREM`,[e,...t])}async xlen(e){return await this.sendCommand(`XLEN`,[e])}async xrevrange(e,t,n,...r){let i=[e,t,n];r[0]===`COUNT`&&i.push(`COUNT`,String(r[1]));let a=await this.sendCommand(`XREVRANGE`,i);return a?a.map(e=>[String(e[0]),(e[1]||[]).map(String)]):[]}async sadd(e,...t){return await this.sendCommand(`SADD`,[e,...t.map(String)])}async scard(e){return await this.sendCommand(`SCARD`,[e])}async lpush(e,...t){return await this.sendCommand(`LPUSH`,[e,...t])}async rpop(e){return await this.sendCommand(`RPOP`,[e])??null}async incr(e){return await this.sendCommand(`INCR`,[e])}async incrby(e,t){return await this.sendCommand(`INCRBY`,[e,String(t)])}async flushall(){return await this.sendCommand(`FLUSHALL`,[])}},BunRedisTransaction=class{constructor(e,t,n){this.scripts=e,this.transactional=t,this.adapter=n,this.commands=[],this.transformers=[],this.scriptsToLoad=[]}addCommand(e,t,n){this.commands.push({cmd:e,args:t}),this.transformers.push(n||(e=>e))}hgetall(e){return this.addCommand(`HGETALL`,[e],e=>{if(!e||Array.isArray(e)&&e.length===0)return{};if(Array.isArray(e)){let t={};for(let n=0;n<e.length;n+=2)t[String(e[n])]=String(e[n+1]);return t}return e}),this}hset(e,t){let n=[e];for(let[e,r]of Object.entries(t))n.push(e,String(r));return this.addCommand(`HSET`,n),this}hscan(e,t,n){let r=[e,String(t)];return n?.COUNT!=null&&r.push(`COUNT`,String(n.COUNT)),this.addCommand(`HSCAN`,r,e=>e&&Array.isArray(e)?[String(e[0]),normalizeStringCollection(e[1])]:[`0`,[]]),this}smembers(e){return this.addCommand(`SMEMBERS`,[e],e=>normalizeStringCollection(e)),this}sscan(e,t,n){let r=[e,String(t)];return n?.COUNT!=null&&r.push(`COUNT`,String(n.COUNT)),this.addCommand(`SSCAN`,r,e=>e&&Array.isArray(e)?[String(e[0]),normalizeStringCollection(e[1])]:[`0`,[]]),this}zrange(e,t,n){return this.addCommand(`ZRANGE`,[e,String(t),String(n)],e=>Array.isArray(e)?e.map(String):[]),this}lrange(e,t,n){return this.addCommand(`LRANGE`,[e,String(t),String(n)],e=>Array.isArray(e)?e.map(String):[]),this}llen(e){return this.addCommand(`LLEN`,[e]),this}del(...e){return e.length>0&&this.addCommand(`DEL`,e),this}runCommand(e,t){let n=this.scripts.get(e);if(!n)throw Error(`BullMQ: unknown command "${e}" in transaction`);let r=normalizeScriptArgs$1(t),{sha:i,numberOfKeys:a}=n,o=r.slice(0,a).map(String),s=r.slice(a).map(e=>Buffer.isBuffer(e)?e:e==null?``:String(e));return this.scriptsToLoad.push(n),this.addCommand(`EVALSHA`,[i,String(o.length),...o,...s]),this}async exec(){if(this.commands.length===0)return[];if(this.scriptsToLoad.length>0&&await this.adapter.ensureScriptsLoaded(this.scriptsToLoad),!this.transactional)return(await Promise.allSettled(this.commands.map(({cmd:e,args:t})=>this.adapter.sendCommand(e,t)))).map((e,t)=>{if(e.status===`rejected`)return[e.reason,null];let n=this.transformers[t];return[null,n?n(e.value):e.value]});let swallow=e=>{},e=await this.adapter._ensureRaw();try{e.send(`MULTI`,[]).catch(swallow);for(let{cmd:t,args:n}of this.commands)e.send(t,n).catch(swallow);let t=await e.send(`EXEC`,[]);return t?t.map((e,t)=>{if(e instanceof Error)return[e,null];let n=this.transformers[t];return[null,n?n(e):e]}):null}catch(t){try{await e.send(`DISCARD`,[])}catch{}throw t}}};d();const Xr=Symbol(`bullmqClusterReconnectPromise`),Zr=Symbol(`bullmqClusterPatchedForBlocking`),Qr=Symbol(`bullmqClusterOriginalBzpopmin`),$r=Symbol(`bullmqClusterWrappedBzpopmin`),ei=Symbol(`bullmqClusterPatchRefCount`),ti=Symbol(`bullmqClusterClosingRefCount`),ni=3e4;function loadIORedis(){try{if(typeof e==`function`){let e=p();return e.default??e}}catch{}throw Error("BullMQ could not load the optional 'ioredis' package. Install it with `npm install ioredis`, or provide a different Redis client instance (e.g. node-redis) via the connection option. In a native ESM environment, pass an already-constructed client instance instead of connection options.")}function wrapRedisInstance(e){if(isIRedisClient(e))return e;let t=typeof e.defineCommand==`function`;return!t&&typeof e.sendCommand==`function`&&(`isOpen`in e||`isReady`in e)?createNodeRedisClient(e):!t&&typeof e.send==`function`&&`connected`in e?createBunRedisClient(e):createIORedisClient(e)}var ri=class RedisConnection extends C{constructor(e,t){if(super(),this.extraOptions=t,this.capabilities={canDoubleTimeout:!1,canBlockFor1Ms:!0},this.status=`initializing`,this.dbType=`redis`,this.packageVersion=Nn,this.disabledBlockingClusterReconnect=!1,this.extraOptions=Object.assign({shared:!1,blocking:!0,skipVersionCheck:!1,skipWaitingForReady:!1,clusterReconnectTimeoutMs:ni},t),!isRedisInstance(e))this.checkBlockingOptions(`BullMQ: WARNING! Your redis options maxRetriesPerRequest must be null and will be overridden by BullMQ.`,e),this.opts=Object.assign({port:6379,host:`127.0.0.1`,retryStrategy:function(e){return Math.max(Math.min(Math.exp(e),2e4),1e3)}},e),this.extraOptions.blocking&&(this.opts.maxRetriesPerRequest=null);else{if(this._client=wrapRedisInstance(e),this._client.options.keyPrefix)throw Error(`BullMQ: ioredis does not support ioredis prefixes, use the prefix option instead.`);this.opts=this._client.isCluster?this._client.options.redisOptions:this._client.options,this.checkBlockingOptions(`BullMQ: Your redis options maxRetriesPerRequest must be null.`,this.opts,!0)}this.skipVersionCheck=t?.skipVersionCheck||!!(this.opts&&this.opts.skipVersionCheck),this.handleClientError=e=>{this.emit(`error`,e)},this.handleClientClose=()=>{this.emit(`close`)},this.handleClientReady=()=>{this.emit(`ready`)},this.initializing=this.init(),this.initializing.catch(e=>{this.listenerCount(`error`)>0&&this.emit(`error`,e)})}checkBlockingOptions(e,t,n=!1){if(this.extraOptions.blocking&&t&&t.maxRetriesPerRequest){if(n)throw Error(e);console.error(e)}}static async waitUntilReady(e){if(e.status===`ready`||e.status===`connect`&&isRedisCluster(e))return;if(e.status===`wait`)return e.connect();if(e.status===`end`)throw new ConnectionClosedError(bt);let handleReady,handleEnd,handleError;try{await new Promise((t,n)=>{let r;handleError=e=>{r=e},handleReady=()=>{t()},handleEnd=()=>{e.status===`end`?r?n(r):t():n(r||new ConnectionClosedError(`Connection is closed.`))},increaseMaxListeners(e,3),e.once(`ready`,handleReady),e.on(`end`,handleEnd),e.once(`error`,handleError)})}finally{e.removeListener(`end`,handleEnd),e.removeListener(`error`,handleError),e.removeListener(`ready`,handleReady),decreaseMaxListeners(e,3)}}get client(){return this.initializing}loadCommands(e,t){let n=t||Kr;for(let t in n){let r=`${n[t].name}:${e}`;this._client[r]||this._client.defineCommand(r,{numberOfKeys:n[t].keys,lua:n[t].content})}}async init(){if(!this._client){if(RedisConnection.clientFactory)this._client=RedisConnection.clientFactory(this.opts);else{let e=this.opts,{url:t}=e,n=u(e,[`url`]),r=loadIORedis(),i=t?new r(t,n):new r(n);this._client=createIORedisClient(i)}}if(increaseMaxListeners(this._client,3),this._client.on(`error`,this.handleClientError),this._client.on(`close`,this.handleClientClose),this._client.on(`ready`,this.handleClientReady),this.patchBlockingClusterClient(),this.extraOptions.skipWaitingForReady||await RedisConnection.waitUntilReady(this._client),this.loadCommands(this.packageVersion),this._client.status!==`end`){let e=await this.getRedisVersionAndType();if(this.version=e.version,this.dbType=e.databaseType,this.skipVersionCheck!==!0&&!this.closing){if(isRedisVersionLowerThan(this.version,RedisConnection.minimumVersion,this.dbType))throw Error(`Redis version needs to be greater or equal than ${RedisConnection.minimumVersion} Current: ${this.version}`);isRedisVersionLowerThan(this.version,RedisConnection.recommendedMinimumVersion,this.dbType)&&console.warn(`It is highly recommended to use a minimum Redis version of ${RedisConnection.recommendedMinimumVersion}
             Current: ${this.version}`)}this.capabilities={canDoubleTimeout:!isRedisVersionLowerThan(this.version,`6.0.0`,this.dbType),canBlockFor1Ms:!isRedisVersionLowerThan(this.version,`7.0.8`,this.dbType)},this.status=`ready`}return this._client}patchBlockingClusterClient(){let e=this._client,t=e;if(!this.extraOptions.blocking||!isRedisCluster(e)||typeof t.bzpopmin!=`function`)return;let n=this.extraOptions.clusterReconnectTimeoutMs??ni;if(t[ei]=(t[ei]||0)+1,this.patchedBlockingClusterClient=t,t[Zr])return;let r=t.bzpopmin,wrappedBzpopmin=(...e)=>RedisConnection.runWithClusterRecovery(t,n,()=>r.apply(t,e));t[Qr]=r,t[$r]=wrappedBzpopmin,t[Zr]=!0,t.bzpopmin=wrappedBzpopmin}runWithClusterRecovery(e){let t=this.patchedBlockingClusterClient;return t?RedisConnection.runWithClusterRecovery(t,this.extraOptions.clusterReconnectTimeoutMs??ni,e):e()}static async runWithClusterRecovery(e,t,n){await RedisConnection.reconnectClusterIfNeeded(e,t);try{return await n()}catch(n){let r=n;if(RedisConnection.shouldReconnectClusterAfterError(e,r))try{await RedisConnection.reconnectCluster(e,t)}catch{}throw r}}disableBlockingClusterReconnect(){let e=this.patchedBlockingClusterClient;e&&!this.disabledBlockingClusterReconnect&&(e[ti]=(e[ti]||0)+1,this.disabledBlockingClusterReconnect=!0)}releaseBlockingClusterClientPatch(){let e=this.patchedBlockingClusterClient;if(!e)return;if(this.disabledBlockingClusterReconnect){let t=(e[ti]||1)-1;t>0?e[ti]=t:delete e[ti],this.disabledBlockingClusterReconnect=!1}let t=(e[ei]||1)-1;t>0?(e[ei]=t,this.patchedBlockingClusterClient=void 0):(e[Qr]&&e.bzpopmin===e[$r]&&(e.bzpopmin=e[Qr]),delete e[ei],delete e[ti],delete e[Qr],delete e[$r],delete e[Zr],this.patchedBlockingClusterClient=void 0)}static isClusterWithEmptyNodes(e){return typeof e.nodes==`function`&&e.nodes().length===0}static isReconnectingDisabled(e){let t=e[ei]||0,n=e[ti]||0;return t===0||n>=t||e.status===`end`||e.status===`closing`}static async reconnectClusterIfNeeded(e,t){!RedisConnection.isReconnectingDisabled(e)&&RedisConnection.isClusterWithEmptyNodes(e)&&await RedisConnection.reconnectCluster(e,t)}static shouldReconnectClusterAfterError(e,t){if(RedisConnection.isReconnectingDisabled(e))return!1;let n=[t.message,t.cause?.message,t.lastNodeError?.message].join(` `);return RedisConnection.isClusterWithEmptyNodes(e)||/Command timed out|Failed to refresh slots cache/i.test(n)}static async reconnectCluster(e,t){RedisConnection.isReconnectingDisabled(e)||(e[Xr]||(e[Xr]=RedisConnection.connectClusterWithTimeout(e,t).finally(()=>{e[Xr]=null})),await e[Xr])}static async connectClusterWithTimeout(e,t){e.disconnect(!1);let n;try{await Promise.race([e.connect(),new Promise((e,r)=>{var i;n=setTimeout(()=>{r(new ConnectionClosedError(`BullMQ: cluster reconnect timed out after ${t}ms`))},t),(i=n.unref)==null||i.call(n)})])}finally{n&&clearTimeout(n)}}async disconnect(e=!0){let t=await this.client;if(t.status!==`end`){let n,r;if(!e)return t.disconnect();let i=new Promise((e,i)=>{increaseMaxListeners(t,2),t.once(`end`,e),t.once(`error`,i),n=e,r=i});t.disconnect();try{await i}finally{decreaseMaxListeners(t,2),t.removeListener(`end`,n),t.removeListener(`error`,r)}}}async reconnect(){let e=await this.client;for(;;){if(e.status===`ready`||e.status===`connect`&&isRedisCluster(e))return;if(e.status===`wait`||e.status===`end`)return e.connect();try{await RedisConnection.waitUntilReady(e)}catch(t){if(![`end`,`connecting`,`connect`,`reconnecting`].includes(e.status))throw t}}}async close(e=!1){var t;if(!this.closing){let n=this.status;this.status=`closing`,this.closing=!0,this.disableBlockingClusterReconnect();try{n===`ready`&&await this.initializing,this.extraOptions.shared||(n==`initializing`||e?(this._client.disconnect(),(t=this.initializing)==null||t.catch(()=>{})):await this._client.quit(),this._client.status=`end`)}catch(e){if(isNotConnectionError(e))throw e}finally{this.releaseBlockingClusterClientPatch(),this._client.off(`error`,this.handleClientError),this._client.off(`close`,this.handleClientClose),this._client.off(`ready`,this.handleClientReady),decreaseMaxListeners(this._client,3),this.removeAllListeners(),this.status=`closed`}}}async getRedisVersionAndType(){if(this.skipVersionCheck)return{version:RedisConnection.minimumVersion,databaseType:`redis`};let e=(await this._client.info()).split(/\r?\n/),t,n=`redis`;for(let r=0;r<e.length;r++){let i=e[r];if(i.includes(`dragonfly_version:`)||i.includes(`server:Dragonfly`)?(n=`dragonfly`,i.indexOf(`dragonfly_version:`)===0&&(t=i.substr(18))):i.includes(`valkey_version:`)||i.includes(`server:Valkey`)?(n=`valkey`,i.indexOf(`valkey_version:`)===0&&(t=i.substr(15))):i.indexOf(`redis_version:`)===0&&(t=i.substr(14),n===`redis`&&(n=`redis`)),i.indexOf(`maxmemory_policy:`)===0){let e=i.substr(17);e!==`noeviction`&&console.warn(`IMPORTANT! Eviction policy is ${e}. It should be "noeviction"`)}}if(!t){for(let n of e)if(n.includes(`version:`)){let e=n.split(`:`);if(e.length>=2){t=e[1];break}}}return{version:t||RedisConnection.minimumVersion,databaseType:n}}get redisVersion(){return this.version}get databaseType(){return this.dbType}};ri.minimumVersion=`5.0.0`,ri.recommendedMinimumVersion=`6.2.0`;const duplicateClient=(e,t)=>isIRedisClient(e)||typeof e.defineCommand==`function`?(isIRedisClient(e)?e:createIORedisClient(e)).duplicate(t?{connectionName:t}:void 0):e.duplicate(t?{name:t}:void 0),createBlockingConnection=(e,t)=>{let n=Buffer.from(e).toString(`base64`),r=t.name,i=`${t.prefix??`bull`}:${n}${r?`:w:${r}`:``}`;return new ri(isRedisInstance(t.connection)?duplicateClient(t.connection,i):Object.assign(Object.assign({},t.connection),{connectionName:i}),{shared:!1,blocking:!0,skipVersionCheck:t.skipVersionCheck})},createRedisBackend=(e,t,{blocking:n=!1,withBlockingConnection:r=!1}={})=>{let i=new ri(n&&isRedisInstance(t.connection)?duplicateClient(t.connection):t.connection,{shared:!n&&isRedisInstance(t.connection),blocking:n,skipVersionCheck:t.skipVersionCheck,skipWaitingForReady:t.skipWaitingForReady}),a=r?createBlockingConnection(e,t):void 0,o=new QueueKeys(t.prefix),s=o.getKeys(e),toKey=t=>o.toKey(e,t);return new Fn(i,e,s,toKey,t,a)};let ii=createRedisBackend;function setDefaultBackendFactory(e){ii=e??createRedisBackend}function getDefaultBackendFactory(){return ii}d();const ai=ie(`bull`),oi=2**21-1;var si=class Job{constructor(e,t,n,r={},i){this.queue=e,this.name=t,this.data=n,this.opts=r,this.id=i,this.progress=0,this.returnvalue=null,this.stacktrace=null,this.delay=0,this.priority=0,this.attemptsStarted=0,this.attemptsMade=0,this.stalledCounter=0;let a=this.opts,{repeatJobKey:o}=a,s=u(a,[`repeatJobKey`]);this.opts=Object.assign({attempts:0},s),this.delay=this.opts.delay,this.priority=this.opts.priority||0,this.repeatJobKey=o,this.timestamp=r.timestamp?r.timestamp:Date.now(),this.opts.backoff=Backoffs.normalize(r.backoff),this.parentKey=getParentKey(r.parent),r.parent&&(this.parent={id:r.parent.id,queueKey:r.parent.queue},r.failParentOnFailure&&(this.parent.fpof=!0),r.removeDependencyOnFailure&&(this.parent.rdof=!0),r.ignoreDependencyOnFailure&&(this.parent.idof=!0),r.continueParentOnFailure&&(this.parent.cpof=!0)),this.deduplicationId=this.opts.deduplication?.id,this.toKey=e.toKey.bind(e),this.createBackend(),this.queueQualifiedName=e.qualifiedName}static async create(e,t,n,r){let i=new this(e,t,n,r,r&&r.jobId),a=i.asJSON();return i.validateOptions(a),i.id=await i.backend.addJob(a,i.id,{parentKey:i.parentKey,parentDependenciesKey:i.parentKey?`${i.parentKey}:dependencies`:``}),i}static async createBulk(e,t){let n=t.map(t=>new this(e,t.name,t.data,t.opts,t.opts?.jobId)),r=e.backend,i=n.map(e=>{let t=e.asJSON();return e.validateOptions(t),{job:t,jobId:e.id,parentKeyOpts:{parentKey:e.parentKey,parentDependenciesKey:e.parentKey?`${e.parentKey}:dependencies`:``}}}),a=await r.addJobs(i);return n.forEach((e,t)=>{e.id=a[t]}),n}static fromJSON(e,t,n){let r=JSON.parse(t.data||`{}`),i=new this(e,t.name,r,t.opts,t.id||n);return i.progress=t.progress??0,i.delay=t.delay,i.priority=t.priority,i.timestamp=t.timestamp,t.finishedOn&&(i.finishedOn=t.finishedOn),t.processedOn&&(i.processedOn=t.processedOn),t.repeatJobKey&&(i.repeatJobKey=t.repeatJobKey),t.deduplicationId&&(i.deduplicationId=t.deduplicationId),t.failedReason&&(i.failedReason=t.failedReason),i.attemptsStarted=t.attemptsStarted??0,i.attemptsMade=t.attemptsMade??0,i.stalledCounter=t.stalledCounter??0,t.deferredFailure&&(i.deferredFailure=t.deferredFailure),i.stacktrace=getTraces(t.stacktrace),typeof t.returnvalue==`string`&&(i.returnvalue=getReturnValue(t.returnvalue)),i.parentKey=t.parentKey?t.parentKey:void 0,i.parent=t.parent?t.parent:void 0,t.processedBy&&(i.processedBy=t.processedBy),i}createBackend(){this.backend=this.queue.backend}static optsFromJSON(e,t=St){let n=JSON.parse(e||`{}`),r=Object.entries(n),i={};for(let e of r){let[n,r]=e;t[n]?i[t[n]]=r:n===`tm`?i.telemetry=Object.assign(Object.assign({},i.telemetry),{metadata:r}):n===`omc`?i.telemetry=Object.assign(Object.assign({},i.telemetry),{omitContext:r}):i[n]=r}return i}static async fromId(e,t){if(t){let n=await e.backend.getJobData(t);return n?this.fromJSON(e,n,t):void 0}}static addJobLog(e,t,n,r){return e.backend.addLog(t,n,r)}toJSON(){let e=this,{queue:t,backend:n}=e;return u(e,[`queue`,`backend`])}asJSON(){return removeUndefinedFields({id:this.id,name:this.name,data:JSON.stringify(this.data===void 0?{}:this.data),opts:this.opts,parent:this.parent?Object.assign({},this.parent):void 0,parentKey:this.parentKey,progress:this.progress,attemptsMade:this.attemptsMade,attemptsStarted:this.attemptsStarted,stalledCounter:this.stalledCounter,finishedOn:this.finishedOn,processedOn:this.processedOn,timestamp:this.timestamp,failedReason:JSON.stringify(this.failedReason),stacktrace:JSON.stringify(this.stacktrace),deduplicationId:this.deduplicationId,repeatJobKey:this.repeatJobKey,returnvalue:JSON.stringify(this.returnvalue)})}asJSONSandbox(){return Object.assign(Object.assign({},this.asJSON()),{queueName:this.queueName,queueQualifiedName:this.queueQualifiedName,prefix:this.prefix})}updateData(e){return this.data=e,this.backend.updateData(this,e)}async updateProgress(e){this.progress=e,await this.backend.updateProgress(this.id,e),this.queue.emit(`progress`,this,e)}async log(e){return Job.addJobLog(this.queue,this.id,e,this.opts.keepLogs)}async removeChildDependency(){return await this.backend.removeChildDependency(this.id,this.parentKey)?(this.parent=void 0,this.parentKey=void 0,!0):!1}async clearLogs(e){await this.backend.clearLogs(this.id,e)}async remove({removeChildren:e=!0}={}){await this.queue.waitUntilReady();let t=this.queue,n=this;if(await this.backend.remove(n.id,e))t.emit(`removed`,n);else throw Error(`Job ${this.id} could not be removed because it is locked by another worker`)}async removeUnprocessedChildren(){let e=this.id;await this.backend.removeUnprocessedChildren(e)}extendLock(e,t){return this.backend.extendLock(this.id,e,t)}async moveToCompleted(e,t,n=!0){return this.queue.trace(j.INTERNAL,`complete`,this.queue.name,async r=>{if(this.setSpanJobAttributes(r),await this.queue.waitUntilReady(),this.returnvalue=e||void 0,tryCatch(JSON.stringify,JSON,[e])===xt)throw xt.value;let{result:i,finishedOn:a}=await this.backend.moveToCompleted(this,e,this.opts.removeOnComplete,t,n);return this.finishedOn=a,this.attemptsMade+=1,this.recordJobMetrics(`completed`),i})}async moveToWait(e){let t=await this.backend.moveJobFromActiveToWait(this.id,e);return this.recordJobMetrics(`waiting`),t}async shouldRetryJob(e){let t=this.queue.opts,n=e instanceof UnrecoverableError||e.name==`UnrecoverableError`,r=!!t.maxStartedAttempts&&t.maxStartedAttempts<=this.attemptsStarted;if(this.attemptsMade+1<this.opts.attempts&&!n&&!r){let n=await Backoffs.calculate(this.opts.backoff,this.attemptsMade+1,e,this,t.settings&&t.settings.backoffStrategy);return[n!=-1,n==-1?0:n]}return[!1,0]}async moveToFailed(e,t,n=!1){this.failedReason=e?.message;let[r,i]=await this.shouldRetryJob(e);return this.queue.trace(j.INTERNAL,this.getSpanOperation(r,i),this.queue.name,async(a,o)=>{this.setSpanJobAttributes(a);let s;!this.opts?.telemetry?.omitContext&&o&&(s=o);let c;this.updateStacktrace(e);let l={failedReason:this.failedReason,stacktrace:JSON.stringify(this.stacktrace),tm:s},u;if(r)i?(c=await this.backend.moveToDelayed(this.id,Date.now(),i,t,{fieldsToUpdate:l,fetchNext:n}),this.recordJobMetrics(`delayed`)):(c=await this.backend.retryJob(this.id,this.opts.lifo,t,{fieldsToUpdate:l}),this.recordJobMetrics(`retried`));else{let e=await this.backend.moveToFailed(this,this.failedReason,this.opts.removeOnFail,t,n,l);c=e.result,u=e.finishedOn,this.recordJobMetrics(`failed`)}return u&&typeof u==`number`&&(this.finishedOn=u),i&&typeof i==`number`&&(this.delay=i),this.attemptsMade+=1,c})}getSpanOperation(e,t){return e?t?`delay`:`retry`:`fail`}recordJobMetrics(e){let t=this.queue.opts?.telemetry?.meter;if(!t)return;let n={[A.QueueName]:this.queue.name,[A.JobName]:this.name,[A.JobState]:e},r={completed:gt.JobsCompleted,failed:gt.JobsFailed,delayed:gt.JobsDelayed,retried:gt.JobsRetried,waiting:gt.JobsWaiting,"waiting-children":gt.JobsWaitingChildren}[e];if(t.createCounter(r,{description:`Number of jobs ${e}`,unit:`1`}).add(1,n),this.processedOn){let e=Date.now()-this.processedOn;t.createHistogram(gt.JobDuration,{description:`Job processing duration`,unit:`ms`}).record(e,n)}}isCompleted(){return this.isInState(`completed`)}isFailed(){return this.isInState(`failed`)}isDelayed(){return this.isInState(`delayed`)}isWaitingChildren(){return this.isInState(`waiting-children`)}isActive(){return this.isInState(`active`)}async isWaiting(){return this.isInState(`waiting`)}get queueName(){return this.queue.name}get prefix(){let e=this.queueQualifiedName,t=this.queueName;return e.length>t.length+1?e.slice(0,e.length-t.length-1):``}getState(){return this.backend.getState(this.id)}async changeDelay(e){await this.backend.changeDelay(this.id,e),this.delay=e}async changePriority(e){await this.backend.changePriority(this.id,e.priority,e.lifo),this.priority=e.priority||0}async getChildrenValues(){let e=await this.backend.getProcessedChildrenValues(this.id);if(e)return parseObjectValues(e)}async getIgnoredChildrenFailures(){return this.backend.getIgnoredChildrenFailures(this.id)}async getFailedChildrenValues(){return this.backend.getIgnoredChildrenFailures(this.id)}async getDependencies(e={}){return this.backend.getDependencies(this.id,e)}async getDependenciesCount(e={}){let t=[];Object.entries(e).forEach(([e,n])=>{n&&t.push(e)});let n=t.length?t:[`processed`,`unprocessed`,`ignored`,`failed`],r=await this.backend.getDependencyCounts(this.id,n),i={};return r.forEach((e,t)=>{i[`${n[t]}`]=e||0}),i}async waitUntilFinished(e,t){await this.queue.waitUntilReady();let n=this.id;return new Promise(async(r,i)=>{let a;t&&(a=setTimeout(()=>onFailed(`Job wait ${this.name} timed out before finishing, no finish notification arrived after ${t}ms (id=${n})`),t));function onCompleted(e){removeListeners(),r(e.returnvalue)}function onFailed(e){removeListeners(),i(Error(e.failedReason||e))}let o=`completed:${n}`,s=`failed:${n}`;e.on(o,onCompleted),e.on(s,onFailed),this.queue.on(`closing`,onFailed);let removeListeners=()=>{clearInterval(a),e.removeListener(o,onCompleted),e.removeListener(s,onFailed),this.queue.removeListener(`closing`,onFailed)};await e.waitUntilReady();let[c,l]=await this.backend.isFinished(n,!0);c!=0&&(c==-1||c==2?onFailed({failedReason:l}):onCompleted({returnvalue:getReturnValue(l)}))})}async moveToDelayed(e,t){let n=Date.now(),r=e-n,i=r>0?r:0;await this.backend.moveToDelayed(this.id,n,i,t,{skipAttempt:!0}),this.delay=i,this.recordJobMetrics(`delayed`)}async moveToWaitingChildren(e,t={}){let n=await this.backend.moveToWaitingChildren(this.id,e,t);return n&&this.recordJobMetrics(`waiting-children`),n}async promote(){let e=this.id;await this.backend.promote(e),this.delay=0}async retry(e=`failed`,t={}){await this.backend.retryFinishedJob(this,e,t),this.failedReason=null,this.finishedOn=null,this.processedOn=null,this.returnvalue=null,t.resetAttemptsMade&&(this.attemptsMade=0),t.resetAttemptsStarted&&(this.attemptsStarted=0)}async isInState(e){return this.backend.isJobInState(e,this.id)}addJob(e,t){let n=this.asJSON();return this.validateOptions(n),this.backend.addJobToTransaction(e,n,this.id,t)}toFlowEntry(e={}){let t=this.asJSON();return this.validateOptions(t),{jobData:t,jobId:this.id,parentKeyOpts:e,prefix:this.prefix,queueName:this.queueName}}async removeDeduplicationKey(){return this.deduplicationId?await this.backend.removeDeduplicationKey(this.deduplicationId,this.id)>0:!1}validateOptions(e){let t=[`removeDependencyOnFailure`,`failParentOnFailure`,`continueParentOnFailure`,`ignoreDependencyOnFailure`];if(this.opts.sizeLimit&&lengthInUtf8Bytes(e.data)>this.opts.sizeLimit)throw Error(`The size of job ${this.name} exceeds the limit ${this.opts.sizeLimit} bytes`);let n=t.filter(e=>this.opts[e]);if(n.length>1){let e=n.join(`, `);throw Error(`The following options cannot be used together: ${e}`)}if(this.opts?.jobId){if(`${parseInt(this.opts.jobId,10)}`===this.opts?.jobId)throw Error(`Custom Id cannot be integers`);if(this.opts?.jobId.includes(`:`)&&(this.opts?.jobId)?.split(`:`).length!==3)throw Error(`Custom Id cannot contain :`)}if(this.opts.priority){if(Math.trunc(this.opts.priority)!==this.opts.priority)throw Error(`Priority should not be float`);if(this.opts.priority>oi)throw Error(`Priority should be between 0 and ${oi}`)}if(this.opts.deduplication){if(!this.opts.deduplication?.id)throw Error(`Deduplication id must be provided`);if(this.parentKey)throw Error(`Deduplication and parent options cannot be used together`)}if(Object.prototype.hasOwnProperty.call(this.opts,`debounce`))throw Error(`Debounce option has been removed. Use deduplication option instead`);if(typeof this.opts.backoff==`object`&&typeof this.opts.backoff.jitter==`number`&&(this.opts.backoff.jitter<0||this.opts.backoff.jitter>1))throw Error(`Jitter should be between 0 and 1`)}updateStacktrace(e){this.stacktrace=this.stacktrace||[],e?.stack&&(this.stacktrace.push(e.stack),this.opts.stackTraceLimit===0?this.stacktrace=[]:this.opts.stackTraceLimit&&(this.stacktrace=this.stacktrace.slice(-this.opts.stackTraceLimit)))}setSpanJobAttributes(e){e?.setAttributes({[A.JobName]:this.name,[A.JobId]:this.id})}};function getTraces(e){if(!e)return[];let t=tryCatch(JSON.parse,JSON,[e]);return t===xt||!(t instanceof Array)?[]:t}function getReturnValue(e){let t=tryCatch(JSON.parse,JSON,[e]);if(t!==xt)return t;ai(`corrupted returnvalue: `+e,t)}var FlowProducer=class extends C{constructor(e,t){super(),this.opts=Object.assign(e===void 0?{connection:{}}:{},e);let n=t??getDefaultBackendFactory();this.backend=n(``,this.opts),this.backend.on(`error`,e=>{this.listenerCount(`error`)>0&&this.emit(`error`,e)}),this.backend.on(`close`,()=>{this.closing||this.emit(`ioredis:close`)}),e?.telemetry&&(this.telemetry=e.telemetry)}emit(e,...t){return super.emit(e,...t)}off(e,t){return super.off(e,t),this}on(e,t){return super.on(e,t),this}once(e,t){return super.once(e,t),this}get Job(){return si}waitUntilReady(){return this.backend.waitUntilReady()}getBackend(){return this.backend}async add(e,t){if(this.closing)return;this.validateFlowJobs([e]),await this.backend.waitUntilReady();let n=e?.opts,r=n&&`parent`in n?n.parent:void 0,i=getParentKey(r),a=i?`${i}:dependencies`:void 0;return trace(this.telemetry,j.PRODUCER,e.queueName,`addFlow`,e.queueName,async n=>{n?.setAttributes({[A.FlowName]:e.name});let o=[],s=await this.addNode({entries:o,node:e,queuesOpts:t?.queuesOptions,parent:{parentOpts:r,parentDependenciesKey:a}}),[c]=await this.backend.addFlow(o)||[];if(c){let[e,t]=c;if(e)throw e;if(typeof t==`number`&&t<0)throw this.toFlowError(t,i);typeof t==`string`&&(s.job.id=t)}return s})}async getFlow(e){if(this.closing)return;await this.backend.waitUntilReady();let t=Object.assign({depth:10,maxChildren:20,prefix:this.opts.prefix},e);return this.getNode(t)}async addBulk(e){if(!this.closing)return this.validateFlowJobs(e),await this.backend.waitUntilReady(),trace(this.telemetry,j.PRODUCER,``,`addBulkFlows`,``,async t=>{t?.setAttributes({[A.BulkCount]:e.length,[A.BulkNames]:e.map(e=>e.name).join(`,`)});let n=[],r=await this.addNodes(n,e),i=await this.backend.addFlow(n);for(let e=0;e<r.length;++e){let t=i?.[e];if(!t)continue;let[n,a]=t;!n&&typeof a==`string`&&(r[e].job.id=a)}return r})}async addNode({entries:e,node:t,parent:n,queuesOpts:r}){let i=t.prefix||this.opts.prefix,a=this.queueFromNode(t,i),o=(r&&r[t.queueName])?.defaultJobOptions??{},s=t.opts?.jobId||ue();return trace(this.telemetry,j.PRODUCER,t.queueName,`addNode`,t.queueName,async(i,c)=>{i?.setAttributes({[A.JobName]:t.name,[A.JobId]:s});let l=t.opts,u=l?.telemetry;if(c&&l){let e=l.telemetry?.omitContext,t=l.telemetry?.metadata||!e&&c;(t||e)&&(u={metadata:t,omitContext:e})}let d=Object.assign(Object.assign(Object.assign({},o),l),{parent:n?.parentOpts,telemetry:u});if(d.parent&&d.deduplication?.keepLastIfActive)throw Error(`keepLastIfActive deduplication cannot be used on flow nodes with a parent`);let f=new this.Job(a,t.name,t.data,d,s),p=getParentKey(n?.parentOpts);if(t.children&&t.children.length>0){let i=s;await this.collectFlowEntry(e,f,{parentDependenciesKey:n?.parentDependenciesKey,addToWaitingChildren:!0,parentKey:p});let o=`${a.toKey(i)}:dependencies`;return{job:f,children:await this.addChildren({entries:e,nodes:t.children,parent:{parentOpts:{id:i,queue:a.qualifiedName},parentDependenciesKey:o},queuesOpts:r})}}return await this.collectFlowEntry(e,f,{parentDependenciesKey:n?.parentDependenciesKey,parentKey:p}),{job:f}})}async collectFlowEntry(e,t,n){e.push(t.toFlowEntry(n))}addNodes(e,t){return Promise.all(t.map(t=>{let n=t?.opts,r=n&&`parent`in n?n.parent:void 0,i=getParentKey(r),a=i?`${i}:dependencies`:void 0;return this.addNode({entries:e,node:t,parent:{parentOpts:r,parentDependenciesKey:a}})}))}async getNode(e){let t=this.queueFromNode(e,e.prefix),n=await this.Job.fromId(t,e.id);if(n){let{processed:t={},unprocessed:r=[],failed:i=[],ignored:a={}}=await n.getDependencies({failed:{count:e.maxChildren},processed:{count:e.maxChildren},unprocessed:{count:e.maxChildren},ignored:{count:e.maxChildren}}),o=Object.keys(t),s=Object.keys(a),c=o.length+r.length+s.length+i.length,l=e.depth-1;return c>0&&l?{job:n,children:await this.getChildren([...o,...r,...i,...s],l,e.maxChildren)}:{job:n}}}validateFlowJobs(e){for(let t of e){let e=t.children;if(e&&e.length>0){let n=t.opts;if(n&&`deduplication`in n&&n.deduplication)throw Error(`Deduplication options cannot be used on flow nodes with children`);this.validateFlowJobs(e)}}}addChildren({entries:e,nodes:t,parent:n,queuesOpts:r}){return Promise.all(t.map(t=>this.addNode({entries:e,node:t,parent:n,queuesOpts:r})))}getChildren(e,t,n){let getChild=e=>{let{prefix:r,queueName:i,id:a}=this.backend.parseNodeKey(e);return this.getNode({id:a,queueName:i,prefix:r,depth:t,maxChildren:n})};return Promise.all([...e.map(getChild)])}queueFromNode(e,t){let n=this.backend.forQueue(e.queueName,t);return{name:e.queueName,keys:n.keys,toKey:e=>n.toKey(e),opts:{prefix:t,connection:{}},qualifiedName:n.qualifiedName,closing:this.closing,backend:n,waitUntilReady:async()=>{await this.backend.waitUntilReady()},removeListener:this.removeListener.bind(this),emit:this.emit.bind(this),on:this.on.bind(this),trace:async()=>{}}}toFlowError(e,t){let n;switch(e){case mt.ParentJobNotExist:n=/* @__PURE__ */ Error(`Missing key for parent job ${t}. addJob`);break;case mt.ParentJobCannotBeReplaced:n=/* @__PURE__ */ Error(`The parent job ${t} cannot be replaced. addJob`);break;default:n=/* @__PURE__ */ Error(`Unknown code ${e} error for addJob`)}return n.code=e,n}async close(){this.closing||=this.backend.close(),await this.closing}disconnect(){return this.backend.disconnect()}};function createCompatibilityBatch(){return{commands:[],customCommand(e){this.commands.push(e)}}}function createGlideBatch(t){try{let{Batch:n}=e(`@valkey/valkey-glide`);return typeof n==`function`?new n(t):null}catch{return null}}function isBuffer(e){return Buffer.isBuffer(e)}function toGlideArg(e){return isBuffer(e)?e:e==null?``:String(e)}function toStringValue(e){return isBuffer(e)?e.toString():String(e)}function isKeyValueArray(e){return Array.isArray(e)&&e.every(e=>e&&typeof e==`object`&&`key`in e&&`value`in e)}function normalizeScriptArgs(e){return e.length===1&&Array.isArray(e[0])?e[0]:e}function normalizeHashReply(e){if(!e)return{};if(isKeyValueArray(e))return e.reduce((e,t)=>(e[toStringValue(t.key)]=toStringValue(t.value),e),{});if(e instanceof Map){let t={};for(let[n,r]of e.entries())t[toStringValue(n)]=toStringValue(r);return t}if(Array.isArray(e)){let t={};for(let n=0;n<e.length;n+=2)t[toStringValue(e[n])]=toStringValue(e[n+1]);return t}if(typeof e==`object`){let t={};for(let[n,r]of Object.entries(e))t[n]=toStringValue(r);return t}return{}}function flattenFieldPairs(e){return e?Array.isArray(e)?isKeyValueArray(e)?e.flatMap(e=>[toStringValue(e.key),toStringValue(e.value)]):e.every(e=>Array.isArray(e)&&e.length===2)?e.flatMap(e=>{let[t,n]=e;return[toStringValue(t),toStringValue(n)]}):e.map(e=>toStringValue(e)):typeof e==`object`?Object.entries(e).flatMap(([e,t])=>[e,toStringValue(t)]):[]:[]}function normalizeXReadReply(e){return e?Array.isArray(e)&&e.every(e=>Array.isArray(e)&&e.length===2&&e[0]!==void 0&&Array.isArray(e[1]))||!isKeyValueArray(e)?e:e.map(e=>[toStringValue(e.key),isKeyValueArray(e.value)?e.value.map(e=>[toStringValue(e.key),flattenFieldPairs(e.value)]):[]]):null}function normalizeScanReply(e){if(Array.isArray(e)&&e.length>=2){let[t,n]=e,r=Array.isArray(n)?n.map(e=>toStringValue(e)):[];return[toStringValue(t),r]}if(e&&typeof e==`object`){let t=e;if(t.cursor!==void 0&&Array.isArray(t.keys))return[toStringValue(t.cursor),t.keys.map(e=>toStringValue(e))]}return[`0`,[]]}function normalizeXRangeReply(e){return e?Array.isArray(e)&&e.every(e=>Array.isArray(e)&&e.length===2&&e[0]!==void 0&&Array.isArray(e[1]))?e.map(([e,t])=>[toStringValue(e),t.map(e=>toStringValue(e))]):isKeyValueArray(e)?e.map(e=>[toStringValue(e.key),flattenFieldPairs(e.value)]):[]:[]}function normalizeSortedSetReply(e,t=!1){return Array.isArray(e)?t?isKeyValueArray(e)?e.flatMap(e=>[toStringValue(e.key),toStringValue(e.value)]):e.every(e=>Array.isArray(e)&&e.length>=2&&e[0]!==void 0)?e.flatMap(e=>[toStringValue(e[0]),toStringValue(e[1])]):e.map(e=>toStringValue(e)):e.map(e=>toStringValue(e)):[]}function isBlockingCommand(e){let[t,...n]=e,r=toStringValue(t).toUpperCase();if(r===`BZPOPMIN`)return!0;if(r!==`XREAD`)return!1;for(let e=0;e<n.length;e+=2)if(toStringValue(n[e]).toUpperCase()===`BLOCK`)return!0;return!1}function createValkeyGlideClient(e){return new ci(e)}var ci=class ValkeyGlideAdapter extends C{constructor(e,t){super(),this.connectionName=t,this.scripts=/* @__PURE__ */ new Map,this.scriptsBySha=/* @__PURE__ */ new Map,this.scriptLoadPromises=/* @__PURE__ */ new Map,this.readyEmitted=!1,this.closed=!1,this.operationChain=Promise.resolve(),this.activeBlockingCommands=0,e instanceof Promise?(this.rawPromise=e,this.connect().catch(e=>this.emit(`error`,e))):this.raw=e}get status(){return this.statusOverride?this.statusOverride:this.closed?`end`:this.readyEmitted?`ready`:`wait`}set status(e){e===`end`&&this.disconnect(),this.statusOverride=e}get isCluster(){return(this.raw?.constructor?.name??``).includes(`Cluster`)}get options(){return this.raw?.config??this.raw?.options??{}}set options(e){}ensureOpen(){if(this.closed)throw new ConnectionClosedError}normalizeError(e){throw e instanceof ConnectionClosedError||e instanceof Error&&e.name===`ClosingError`?new ConnectionClosedError(e.message,e):e}async ensureRaw(){if(this.raw)return this.raw;if(!this.rawPromise)throw Error(`BullMQ: Valkey Glide client not initialized - missing raw client and client promise. Please report this as a bug.`);return this.raw=await this.rawPromise,this.raw}async runSerialized(e){this.ensureOpen();let t=this.operationChain,n;this.operationChain=new Promise(e=>{n=e});try{await t,this.ensureOpen();let n=await this.ensureRaw();return this.ensureOpen(),await e(n)}catch(e){this.normalizeError(e)}finally{n()}}async runRawCommand(e,t){let n=isBlockingCommand(e);return this.runSerialized(async r=>{n&&this.activeBlockingCommands++;try{return await r.customCommand(e,t)}finally{n&&this.activeBlockingCommands--}})}ensureScriptLoaded(e){let t=this.scriptLoadPromises.get(e.sha);return t||(t=this.runRawCommand([`SCRIPT`,`LOAD`,e.lua]).then(()=>{}).catch(()=>{}),this.scriptLoadPromises.set(e.sha,t)),t}async applyConnectionNameIfNeeded(){this.connectionName&&await this.runRawCommand([`CLIENT`,`SETNAME`,this.connectionName],{decoder:1})}async clearConnectionNameIfNeeded(e){if(this.connectionName)try{await e.customCommand([`CLIENT`,`SETNAME`,``],{decoder:1})}catch{}}async recreateRaw(){let e=await this.ensureRaw(),t=e.constructor,n=(t?.createClient)?.bind(t),r=e.config??e.options;if(!n||!r)throw Error(`BullMQ: Cannot recreate Valkey Glide client: missing createClient() method or config object. Ensure the client was created via GlideClient.createClient() or GlideClusterClient.createClient().`);this.raw=await n(r),this.scriptLoadPromises.clear()}async connect(){return this.connecting||=(async()=>{this.closed&&this.raw&&await this.recreateRaw(),this.closed=!1,this.statusOverride=void 0,await this.ensureRaw();try{await this.applyConnectionNameIfNeeded()}catch(e){if(this.closed&&e instanceof ConnectionClosedError)return;throw e}this.closed||(this.readyEmitted=!0,this.emit(`ready`))})().finally(()=>{this.connecting=void 0}),this.connecting}closeRaw(){if(!this.closingPromise){let closeRaw=()=>{if(this.raw)try{this.raw.close()}catch{}};this.closingPromise=(this.activeBlockingCommands>0?Promise.resolve().then(closeRaw):this.operationChain.catch(()=>{}).then(async()=>{this.closed&&(this.raw&&await this.clearConnectionNameIfNeeded(this.raw),closeRaw())})).finally(()=>{this.closingPromise=void 0})}return this.closingPromise}disconnect(e=!1){(!this.closed||e)&&(this.closed=!0,this.readyEmitted=!1,this.statusOverride=e?void 0:`end`,this.emit(`close`),e?this.closeRaw().then(()=>(this.emit(`reconnecting`),this.connect())).catch(e=>this.emit(`error`,e)):(this.closeRaw(),this.emit(`end`)))}async quit(){return this.closed?(setImmediate(()=>{this.emit(`end`),this.emit(`close`)}),`OK`):(this.closed=!0,this.readyEmitted=!1,this.statusOverride=`end`,this.closeRaw(),setImmediate(()=>{this.emit(`end`),this.emit(`close`)}),`OK`)}duplicate(...e){let t=e[0]??{},n=(async()=>{let e=await this.ensureRaw(),t=e.constructor,n=(t?.createClient)?.bind(t),r=e.config??e.options;if(!n||!r)throw Error(`BullMQ: Cannot duplicate Valkey Glide client: missing createClient() or config. Ensure the client was created via GlideClient.createClient()/GlideClusterClient.createClient().`);return n(r)})();return new ValkeyGlideAdapter(n,t.connectionName)}defineCommand(e,t){let n=le(`sha1`).update(t.lua).digest(`hex`),r={sha:n,lua:t.lua,numberOfKeys:t.numberOfKeys};this.scripts.set(e,r),this.scriptsBySha.set(n,r),this[e]=(...t)=>this.runCommand(e,t),this.ensureScriptLoaded(r)}async runCommand(e,t){let n=this.scripts.get(e);if(!n)throw Error(`BullMQ: command "${e}" is not defined. Use defineCommand() before runCommand().`);let r=normalizeScriptArgs(t),i=r.slice(0,n.numberOfKeys).map(toGlideArg),a=r.slice(n.numberOfKeys).map(toGlideArg),o=[`EVALSHA`,n.sha,String(n.numberOfKeys),...i,...a];try{return await this.runRawCommand(o)}catch(e){if(typeof e?.message==`string`&&e.message.toLowerCase().includes(`noscript`))return this.runRawCommand([`EVAL`,n.lua,String(n.numberOfKeys),...i,...a]);throw e}}multi(){return new ValkeyGlideTransaction(this,this.scripts)}pipeline(){return this.multi()}async hgetall(e){return normalizeHashReply(await this.runRawCommand([`HGETALL`,e]))}async hget(e,t){let n=await this.runRawCommand([`HGET`,e,t]);return n==null?null:toStringValue(n)}async hmget(e,...t){let n=await this.runRawCommand([`HMGET`,e,...t]);return Array.isArray(n)?n.map(e=>e==null?null:toStringValue(e)):[]}async hset(e,t){let n=[`HSET`,e];for(let[e,r]of Object.entries(t))n.push(e,toGlideArg(r));return Number(await this.runRawCommand(n))}async hdel(e,...t){return Number(await this.runRawCommand([`HDEL`,e,...t]))}async hexists(e,t){let n=await this.runRawCommand([`HEXISTS`,e,t]);return typeof n==`boolean`?+!!n:Number(n)}async get(e){let t=await this.runRawCommand([`GET`,e]);return t==null?null:toStringValue(t)}async set(e,t,n){let r=[`SET`,e,toGlideArg(t)];n?.PX==null?n?.EX!=null&&r.push(`EX`,String(n.EX)):r.push(`PX`,String(n.PX));let i=await this.runRawCommand(r);return i==null?null:toStringValue(i)}async del(...e){return e.length===0?0:Number(await this.runRawCommand([`DEL`,...e]))}async zrange(e,t,n,r){let i=[`ZRANGE`,e,String(t),String(n)];return r?.WITHSCORES&&i.push(`WITHSCORES`),normalizeSortedSetReply(await this.runRawCommand(i),r?.WITHSCORES)}async zrevrange(e,t,n,r){let i=[`ZREVRANGE`,e,String(t),String(n)];return r?.WITHSCORES&&i.push(`WITHSCORES`),normalizeSortedSetReply(await this.runRawCommand(i),r?.WITHSCORES)}async zcard(e){return Number(await this.runRawCommand([`ZCARD`,e]))}async zscore(e,t){let n=await this.runRawCommand([`ZSCORE`,e,t]);return n==null?null:toStringValue(n)}async lrange(e,t,n){let r=await this.runRawCommand([`LRANGE`,e,String(t),String(n)]);return Array.isArray(r)?r.map(toStringValue):[]}async llen(e){return Number(await this.runRawCommand([`LLEN`,e]))}async ltrim(e,t,n){let r=await this.runRawCommand([`LTRIM`,e,String(t),String(n)]);return r==null?`OK`:toStringValue(r)}async lpos(e,t){let n=await this.runRawCommand([`LPOS`,e,t]);return n==null?null:Number(n)}async smembers(e){let t=await this.runRawCommand([`SMEMBERS`,e]);return Array.isArray(t)?t.map(toStringValue):[]}async xadd(e,t,n,r){let i=[`XADD`,e];r?.MAXLEN!=null&&(i.push(`MAXLEN`),r.approximate!==!1&&i.push(`~`),i.push(String(r.MAXLEN))),i.push(t);for(let[e,t]of Object.entries(n))i.push(e,toGlideArg(t));return toStringValue(await this.runRawCommand(i))}async xread(e,t){let n=[`XREAD`];t?.BLOCK!=null&&n.push(`BLOCK`,String(t.BLOCK)),t?.COUNT!=null&&n.push(`COUNT`,String(t.COUNT)),n.push(`STREAMS`);for(let t of e)n.push(t.key);for(let t of e)n.push(t.id);return normalizeXReadReply(await this.runRawCommand(n))}async xtrim(e,t,n,r){let i=[`XTRIM`,e,t];return r?.approximate!==!1&&i.push(`~`),i.push(String(n)),Number(await this.runRawCommand(i))}async bzpopmin(e,t){let n=await this.runRawCommand([`BZPOPMIN`,e,String(t)]);return n&&Array.isArray(n)&&n.length>=3?[toStringValue(n[0]),toStringValue(n[1]),toStringValue(n[2])]:null}async info(){return toStringValue(await this.runSerialized(e=>e.customCommand([`INFO`],(e.constructor?.name)?.includes(`Cluster`)?{route:`randomNode`}:void 0)))}async clientSetName(e){return this.runRawCommand([`CLIENT`,`SETNAME`,e],{decoder:1})}async clientList(){return toStringValue(await this.runRawCommand([`CLIENT`,`LIST`],{decoder:1}))}async clientInfo(){return toStringValue(await this.runRawCommand([`CLIENT`,`INFO`],{decoder:1}))}async scan(e,t){let n=[`SCAN`,String(e)];return t?.MATCH&&n.push(`MATCH`,t.MATCH),t?.COUNT!=null&&n.push(`COUNT`,String(t.COUNT)),normalizeScanReply(await this.runRawCommand(n))}scanStream(e){let t=`0`,n=!1,r=new Te({objectMode:!0,read:()=>{n||(n=!0,(async()=>{do{let[n,i]=await this.scan(t,{MATCH:e.match,COUNT:e.count});if(t=n,i.length>0&&!r.push(i))return}while(t!==`0`);r.push(null)})().catch(e=>r.destroy(e)).finally(()=>{n=!1}))}});return r}async keys(e){let t=await this.runRawCommand([`KEYS`,e]);return Array.isArray(t)?t.map(toStringValue):[]}async exists(...e){if(e.length===0)return 0;let t=await this.runRawCommand([`EXISTS`,...e]);return typeof t==`boolean`?+!!t:Number(t)}async zadd(e,...t){let n=[`ZADD`,e];for(let e=0;e<t.length;e+=2)n.push(toGlideArg(t[e]),toGlideArg(t[e+1]));return Number(await this.runRawCommand(n))}async zrem(e,...t){return Number(await this.runRawCommand([`ZREM`,e,...t]))}async xlen(e){return Number(await this.runRawCommand([`XLEN`,e]))}async xrevrange(e,t,n,...r){let i=[`XREVRANGE`,e,t,n];return r[0]===`COUNT`&&i.push(`COUNT`,toGlideArg(r[1])),normalizeXRangeReply(await this.runRawCommand(i))}async sadd(e,...t){return Number(await this.runRawCommand([`SADD`,e,...t.map(e=>toGlideArg(e))]))}async scard(e){return Number(await this.runRawCommand([`SCARD`,e]))}async lpush(e,...t){return Number(await this.runRawCommand([`LPUSH`,e,...t]))}async rpop(e){let t=await this.runRawCommand([`RPOP`,e]);return t==null?null:toStringValue(t)}async incr(e){return Number(await this.runRawCommand([`INCR`,e]))}async incrby(e,t){return Number(await this.runRawCommand([`INCRBY`,e,String(t)]))}async flushall(){let e=await this.runRawCommand([`FLUSHALL`]);return e==null?`OK`:toStringValue(e)}async execQueuedCommands(e){let t=e.map(e=>String(e.args[0]).toUpperCase()===`EVALSHA`?this.scriptsBySha.get(toStringValue(e.args[1])):void 0).filter(e=>!!e);return t.length>0&&await Promise.all(t.map(e=>this.ensureScriptLoaded(e))),this.runSerialized(async t=>{if(typeof t.exec==`function`){let n=createGlideBatch(!0),r=n??createCompatibilityBatch();if(r){for(let t of e)r.customCommand(t.args);let i;try{i=await t.exec(r,!1)}catch(e){if(n)throw e;i=null}if(i)return i.map((t,n)=>{if(t instanceof Error)return[t,null];let r=e[n]?.transform;return[null,r?r(t):t]});if(n)return null}}await t.customCommand([`MULTI`]);try{for(let n of e)await t.customCommand(n.args,{decoder:1});let n=await t.customCommand([`EXEC`]);return n?(Array.isArray(n)?n:[n]).map((t,n)=>{if(t instanceof Error)return[t,null];let r=e[n]?.transform;return[null,r?r(t):t]}):null}catch(e){try{await t.customCommand([`DISCARD`])}catch{}throw e}})}},ValkeyGlideTransaction=class{constructor(e,t){this.adapter=e,this.scripts=t,this.commands=[]}queueCommand(e,t){return this.commands.push({args:e,transform:t}),this}hgetall(e){return this.queueCommand([`HGETALL`,e],normalizeHashReply)}hset(e,t){let n=[`HSET`,e];for(let[e,r]of Object.entries(t))n.push(e,toGlideArg(r));return this.queueCommand(n)}hscan(e,t,n){let r=[`HSCAN`,e,String(t)];return n?.COUNT!=null&&r.push(`COUNT`,String(n.COUNT)),this.queueCommand(r,e=>Array.isArray(e)&&e.length>=2?[toStringValue(e[0]),flattenFieldPairs(e[1])]:[`0`,[]])}smembers(e){return this.queueCommand([`SMEMBERS`,e],e=>Array.isArray(e)?e.map(e=>toStringValue(e)):[])}sscan(e,t,n){let r=[`SSCAN`,e,String(t)];return n?.COUNT!=null&&r.push(`COUNT`,String(n.COUNT)),this.queueCommand(r,e=>{if(Array.isArray(e)&&e.length>=2){let t=Array.isArray(e[1])?e[1].map(e=>toStringValue(e)):[];return[toStringValue(e[0]),t]}return[`0`,[]]})}zrange(e,t,n){return this.queueCommand([`ZRANGE`,e,String(t),String(n)])}lrange(e,t,n){return this.queueCommand([`LRANGE`,e,String(t),String(n)])}llen(e){return this.queueCommand([`LLEN`,e])}del(...e){return e.length>0&&this.queueCommand([`DEL`,...e]),this}runCommand(e,t){let n=this.scripts.get(e);if(!n)throw Error(`BullMQ: command "${e}" is not defined. Use defineCommand() before adding it to transactions.`);let r=normalizeScriptArgs(t),i=r.slice(0,n.numberOfKeys).map(toGlideArg),a=r.slice(n.numberOfKeys).map(toGlideArg);return this.queueCommand([`EVALSHA`,n.sha,String(n.numberOfKeys),...i,...a])}exec(){return this.adapter.execQueuedCommands(this.commands)}},li=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0})})),ui=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronField=void 0,e.CronField=class CronField{#e=!1;#t=!1;#n=!1;#r=[];options={rawValue:``};
/* istanbul ignore next */static get min(){
/* istanbul ignore next */
throw Error(`min must be overridden`)}
/* istanbul ignore next */static get max(){
/* istanbul ignore next */
throw Error(`max must be overridden`)}
/* istanbul ignore next */static get chars(){
/* istanbul ignore next - this is overridden */
return Object.freeze([])}static get validChars(){return/^[?,*\dH/-]+$|^.*H\(\d+-\d+\)\/\d+.*$|^.*H\(\d+-\d+\).*$|^.*H\/\d+.*$/}static get constraints(){return{min:this.min,max:this.max,chars:this.chars,validChars:this.validChars}}constructor(e,t={rawValue:``}){if(!Array.isArray(e))throw Error(`${this.constructor.name} Validation error, values is not an array`);if(!(e.length>0))throw Error(`${this.constructor.name} Validation error, values contains no values`);this.options={...t,rawValue:t.rawValue??``},this.#r=[...e].sort(CronField.sorter),this.#n=this.options.wildcard===void 0?this.#i():this.options.wildcard,this.#e=this.options.rawValue.includes(`L`)||e.includes(`L`),this.#t=this.options.rawValue.includes(`?`)||e.includes(`?`)}get min(){return this.constructor.min}get max(){return this.constructor.max}get chars(){return this.constructor.chars}get hasLastChar(){return this.#e}get hasQuestionMarkChar(){return this.#t}get isWildcard(){return this.#n}get values(){return this.#r}static sorter(e,t){let n=typeof e==`number`,r=typeof t==`number`;return n&&r?e-t:!n&&!r?e.localeCompare(t):n?/* istanbul ignore next - A will always be a number until L-2 is supported */-1:1}static findNearestValueInList(e,t,n){if(n){for(let n=e.length-1;n>=0;n--)if(e[n]<t)return e[n];return null}for(let n=0;n<e.length;n++)if(e[n]>t)return e[n];return null}findNearestValue(e,t){return this.constructor.findNearestValueInList(this.values,e,t)}serialize(){return{wildcard:this.#n,values:this.#r}}validate(){let e,t=this.chars.length>0?` or chars ${this.chars.join(``)}`:``,charTest=e=>t=>RegExp(`^\\d{0,2}${t}$`).test(e),rangeTest=t=>(e=t,typeof t==`number`?t>=this.min&&t<=this.max:this.chars.some(charTest(t)));if(!this.#r.every(rangeTest))throw Error(`${this.constructor.name} Validation error, got value ${e} expected range ${this.min}-${this.max}${t}`);let n=this.#r.find((e,t)=>this.#r.indexOf(e)!==t);if(n!==void 0)throw Error(`${this.constructor.name} Validation error, duplicate values found: ${n}`)}#i(){return this.options.rawValue.length>0?[`*`,`?`].includes(this.options.rawValue):Array.from({length:this.max-this.min+1},(e,t)=>t+this.min).every(e=>this.#r.includes(e))}}})),di=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0});var LuxonError=class extends Error{},InvalidDateTimeError=class extends LuxonError{constructor(e){super(`Invalid DateTime: ${e.toMessage()}`)}},InvalidIntervalError=class extends LuxonError{constructor(e){super(`Invalid Interval: ${e.toMessage()}`)}},InvalidDurationError=class extends LuxonError{constructor(e){super(`Invalid Duration: ${e.toMessage()}`)}},ConflictingSpecificationError=class extends LuxonError{},InvalidUnitError=class extends LuxonError{constructor(e){super(`Invalid unit ${e}`)}},InvalidArgumentError=class extends LuxonError{},ZoneIsAbstractError=class extends LuxonError{constructor(){super(`Zone is an abstract class`)}};let t=`numeric`,n=`short`,r=`long`,i={year:t,month:t,day:t},a={year:t,month:n,day:t},o={year:t,month:n,day:t,weekday:n},s={year:t,month:r,day:t},c={year:t,month:r,day:t,weekday:r},l={hour:t,minute:t},u={hour:t,minute:t,second:t},d={hour:t,minute:t,second:t,timeZoneName:n},f={hour:t,minute:t,second:t,timeZoneName:r},p={hour:t,minute:t,hourCycle:`h23`},m={hour:t,minute:t,second:t,hourCycle:`h23`},h={hour:t,minute:t,second:t,hourCycle:`h23`,timeZoneName:n},g={hour:t,minute:t,second:t,hourCycle:`h23`,timeZoneName:r},_={year:t,month:t,day:t,hour:t,minute:t},v={year:t,month:t,day:t,hour:t,minute:t,second:t},y={year:t,month:n,day:t,hour:t,minute:t},b={year:t,month:n,day:t,hour:t,minute:t,second:t},x={year:t,month:n,day:t,weekday:n,hour:t,minute:t},S={year:t,month:r,day:t,hour:t,minute:t,timeZoneName:n},C={year:t,month:r,day:t,hour:t,minute:t,second:t,timeZoneName:n},w={year:t,month:r,day:t,weekday:r,hour:t,minute:t,timeZoneName:r},ee={year:t,month:r,day:t,weekday:r,hour:t,minute:t,second:t,timeZoneName:r};var Zone=class{get type(){throw new ZoneIsAbstractError}get name(){throw new ZoneIsAbstractError}get ianaName(){return this.name}get isUniversal(){throw new ZoneIsAbstractError}offsetName(e,t){throw new ZoneIsAbstractError}formatOffset(e,t){throw new ZoneIsAbstractError}offset(e){throw new ZoneIsAbstractError}equals(e){throw new ZoneIsAbstractError}get isValid(){throw new ZoneIsAbstractError}};let te=null;var ne=class SystemZone extends Zone{static get instance(){return te===null&&(te=new SystemZone),te}get type(){return`system`}get name(){return new Intl.DateTimeFormat().resolvedOptions().timeZone}get isUniversal(){return!1}offsetName(e,{format:t,locale:n}){return parseZoneInfo(e,t,n)}formatOffset(e,t){return formatOffset(this.offset(e),t)}offset(e){return-new Date(e).getTimezoneOffset()}equals(e){return e.type===`system`}get isValid(){return!0}};let T=/* @__PURE__ */ new Map;function makeDTF(e){let t=T.get(e);return t===void 0&&(t=new Intl.DateTimeFormat(`en-US`,{hour12:!1,timeZone:e,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,era:`short`}),T.set(e,t)),t}let re={year:0,month:1,day:2,era:3,hour:4,minute:5,second:6};function hackyOffset(e,t){let n=e.format(t).replace(/\u200E/g,``),[,r,i,a,o,s,c,l]=/(\d+)\/(\d+)\/(\d+) (AD|BC),? (\d+):(\d+):(\d+)/.exec(n);return[a,r,i,o,s,c,l]}function partsOffset(e,t){let n=e.formatToParts(t),r=[];for(let e=0;e<n.length;e++){let{type:t,value:i}=n[e],a=re[t];t===`era`?r[a]=i:isUndefined(a)||(r[a]=parseInt(i,10))}return r}let ie=/* @__PURE__ */ new Map;var ae=class IANAZone extends Zone{static create(e){let t=ie.get(e);return t===void 0&&ie.set(e,t=new IANAZone(e)),t}static resetCache(){ie.clear(),T.clear()}static isValidSpecifier(e){return this.isValidZone(e)}static isValidZone(e){if(!e)return!1;try{return new Intl.DateTimeFormat(`en-US`,{timeZone:e}).format(),!0}catch{return!1}}constructor(e){super(),this.zoneName=e,this.valid=IANAZone.isValidZone(e)}get type(){return`iana`}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(e,{format:t,locale:n}){return parseZoneInfo(e,t,n,this.name)}formatOffset(e,t){return formatOffset(this.offset(e),t)}offset(e){if(!this.valid)return NaN;let t=new Date(e);if(isNaN(t))return NaN;let n=makeDTF(this.name),[r,i,a,o,s,c,l]=n.formatToParts?partsOffset(n,t):hackyOffset(n,t);o===`BC`&&(r=-Math.abs(r)+1);let u=objToLocalTS({year:r,month:i,day:a,hour:s===24?0:s,minute:c,second:l,millisecond:0}),d=+t,f=d%1e3;return d-=f>=0?f:1e3+f,(u-d)/6e4}equals(e){return e.type===`iana`&&e.name===this.name}get isValid(){return this.valid}};let oe={};function getCachedLF(e,t={}){let n=JSON.stringify([e,t]),r=oe[n];return r||(r=new Intl.ListFormat(e,t),oe[n]=r),r}let se=/* @__PURE__ */ new Map;function getCachedDTF(e,t={}){let n=JSON.stringify([e,t]),r=se.get(n);return r===void 0&&(r=new Intl.DateTimeFormat(e,t),se.set(n,r)),r}let ce=/* @__PURE__ */ new Map;function getCachedINF(e,t={}){let n=JSON.stringify([e,t]),r=ce.get(n);return r===void 0&&(r=new Intl.NumberFormat(e,t),ce.set(n,r)),r}let le=/* @__PURE__ */ new Map;function getCachedRTF(e,t={}){let{base:n,...r}=t,i=JSON.stringify([e,r]),a=le.get(i);return a===void 0&&(a=new Intl.RelativeTimeFormat(e,t),le.set(i,a)),a}let ue=null;function systemLocale(){return ue||(ue=new Intl.DateTimeFormat().resolvedOptions().locale,ue)}let de=/* @__PURE__ */ new Map;function getCachedIntResolvedOptions(e){let t=de.get(e);return t===void 0&&(t=new Intl.DateTimeFormat(e).resolvedOptions(),de.set(e,t)),t}let fe=/* @__PURE__ */ new Map;function getCachedWeekInfo(e){let t=fe.get(e);if(!t){let n=new Intl.Locale(e);t=`getWeekInfo`in n?n.getWeekInfo():n.weekInfo,`minimalDays`in t||(t={...pe,...t}),fe.set(e,t)}return t}function parseLocaleString(e){let t=e.indexOf(`-x-`);t!==-1&&(e=e.substring(0,t));let n=e.indexOf(`-u-`);if(n===-1)return[e];{let t,r;try{t=getCachedDTF(e).resolvedOptions(),r=e}catch{let i=e.substring(0,n);t=getCachedDTF(i).resolvedOptions(),r=i}let{numberingSystem:i,calendar:a}=t;return[r,i,a]}}function intlConfigString(e,t,n){return(n||t)&&(e.includes(`-u-`)||(e+=`-u`),n&&(e+=`-ca-${n}`),t&&(e+=`-nu-${t}`)),e}function mapMonths(e){let t=[];for(let n=1;n<=12;n++){let r=I.utc(2009,n,1);t.push(e(r))}return t}function mapWeekdays(e){let t=[];for(let n=1;n<=7;n++){let r=I.utc(2016,11,13+n);t.push(e(r))}return t}function listStuff(e,t,n,r){let i=e.listingMode();return i===`error`?null:i===`en`?n(t):r(t)}function supportsFastNumbers(e){return e.numberingSystem&&e.numberingSystem!==`latn`?!1:e.numberingSystem===`latn`||!e.locale||e.locale.startsWith(`en`)||getCachedIntResolvedOptions(e.locale).numberingSystem===`latn`}var PolyNumberFormatter=class{constructor(e,t,n){this.padTo=n.padTo||0,this.floor=n.floor||!1;let{padTo:r,floor:i,...a}=n;if(!t||Object.keys(a).length>0){let t={useGrouping:!1,...n};n.padTo>0&&(t.minimumIntegerDigits=n.padTo),this.inf=getCachedINF(e,t)}}format(e){if(this.inf){let t=this.floor?Math.floor(e):e;return this.inf.format(t)}return padStart(this.floor?Math.floor(e):roundTo(e,3),this.padTo)}},PolyDateFormatter=class{constructor(e,t,n){this.opts=n,this.originalZone=void 0;let r;if(this.opts.timeZone)this.dt=e;else if(e.zone.type===`fixed`){let t=-1*(e.offset/60),n=t>=0?`Etc/GMT+${t}`:`Etc/GMT${t}`;e.offset!==0&&ae.create(n).valid?(r=n,this.dt=e):(r=`UTC`,this.dt=e.offset===0?e:e.setZone(`UTC`).plus({minutes:e.offset}),this.originalZone=e.zone)}else e.zone.type===`system`?this.dt=e:e.zone.type===`iana`?(this.dt=e,r=e.zone.name):(r=`UTC`,this.dt=e.setZone(`UTC`).plus({minutes:e.offset}),this.originalZone=e.zone);let i={...this.opts};i.timeZone=i.timeZone||r,this.dtf=getCachedDTF(t,i)}format(){return this.originalZone?this.formatToParts().map(({value:e})=>e).join(``):this.dtf.format(this.dt.toJSDate())}formatToParts(){let e=this.dtf.formatToParts(this.dt.toJSDate());return this.originalZone?e.map(e=>{if(e.type===`timeZoneName`){let t=this.originalZone.offsetName(this.dt.ts,{locale:this.dt.locale,format:this.opts.timeZoneName});return{...e,value:t}}return e}):e}resolvedOptions(){return this.dtf.resolvedOptions()}},PolyRelFormatter=class{constructor(e,t,n){this.opts={style:`long`,...n},!t&&hasRelative()&&(this.rtf=getCachedRTF(e,n))}format(e,t){return this.rtf?this.rtf.format(e,t):formatRelativeTime(t,e,this.opts.numeric,this.opts.style!==`long`)}formatToParts(e,t){return this.rtf?this.rtf.formatToParts(e,t):[]}};let pe={firstDay:1,minimalDays:4,weekend:[6,7]};var E=class Locale{static fromOpts(e){return Locale.create(e.locale,e.numberingSystem,e.outputCalendar,e.weekSettings,e.defaultToEN)}static create(e,t,n,r,i=!1){let a=e||Settings.defaultLocale,o=a||(i?`en-US`:systemLocale()),s=t||Settings.defaultNumberingSystem,c=n||Settings.defaultOutputCalendar,l=validateWeekSettings(r)||Settings.defaultWeekSettings;return new Locale(o,s,c,l,a)}static resetCache(){ue=null,se.clear(),ce.clear(),le.clear(),de.clear(),fe.clear()}static fromObject({locale:e,numberingSystem:t,outputCalendar:n,weekSettings:r}={}){return Locale.create(e,t,n,r)}constructor(e,t,n,r,i){let[a,o,s]=parseLocaleString(e);this.locale=a,this.numberingSystem=t||o||null,this.outputCalendar=n||s||null,this.weekSettings=r,this.intl=intlConfigString(this.locale,this.numberingSystem,this.outputCalendar),this.weekdaysCache={format:{},standalone:{}},this.monthsCache={format:{},standalone:{}},this.meridiemCache=null,this.eraCache={},this.specifiedLocale=i,this.fastNumbersCached=null}get fastNumbers(){return this.fastNumbersCached??=supportsFastNumbers(this),this.fastNumbersCached}listingMode(){let e=this.isEnglish(),t=(this.numberingSystem===null||this.numberingSystem===`latn`)&&(this.outputCalendar===null||this.outputCalendar===`gregory`);return e&&t?`en`:`intl`}clone(e){return!e||Object.getOwnPropertyNames(e).length===0?this:Locale.create(e.locale||this.specifiedLocale,e.numberingSystem||this.numberingSystem,e.outputCalendar||this.outputCalendar,validateWeekSettings(e.weekSettings)||this.weekSettings,e.defaultToEN||!1)}redefaultToEN(e={}){return this.clone({...e,defaultToEN:!0})}redefaultToSystem(e={}){return this.clone({...e,defaultToEN:!1})}months(e,t=!1){return listStuff(this,e,months,()=>{let n=this.intl===`ja`||this.intl.startsWith(`ja-`);t&=!n;let r=t?{month:e,day:`numeric`}:{month:e},i=t?`format`:`standalone`;if(!this.monthsCache[i][e]){let t=n?e=>this.dtFormatter(e,r).format():e=>this.extract(e,r,`month`);this.monthsCache[i][e]=mapMonths(t)}return this.monthsCache[i][e]})}weekdays(e,t=!1){return listStuff(this,e,weekdays,()=>{let n=t?{weekday:e,year:`numeric`,month:`long`,day:`numeric`}:{weekday:e},r=t?`format`:`standalone`;return this.weekdaysCache[r][e]||(this.weekdaysCache[r][e]=mapWeekdays(e=>this.extract(e,n,`weekday`))),this.weekdaysCache[r][e]})}meridiems(){return listStuff(this,void 0,()=>Fe,()=>{if(!this.meridiemCache){let e={hour:`numeric`,hourCycle:`h12`};this.meridiemCache=[I.utc(2016,11,13,9),I.utc(2016,11,13,19)].map(t=>this.extract(t,e,`dayperiod`))}return this.meridiemCache})}eras(e){return listStuff(this,e,eras,()=>{let t={era:e};return this.eraCache[e]||(this.eraCache[e]=[I.utc(-40,1,1),I.utc(2017,1,1)].map(e=>this.extract(e,t,`era`))),this.eraCache[e]})}extract(e,t,n){let r=this.dtFormatter(e,t).formatToParts().find(e=>e.type.toLowerCase()===n);return r?r.value:null}numberFormatter(e={}){return new PolyNumberFormatter(this.intl,e.forceSimple||this.fastNumbers,e)}dtFormatter(e,t={}){return new PolyDateFormatter(e,this.intl,t)}relFormatter(e={}){return new PolyRelFormatter(this.intl,this.isEnglish(),e)}listFormatter(e={}){return getCachedLF(this.intl,e)}isEnglish(){return this.locale===`en`||this.locale.toLowerCase()===`en-us`||getCachedIntResolvedOptions(this.intl).locale.startsWith(`en-us`)}getWeekSettings(){return this.weekSettings?this.weekSettings:hasLocaleWeekInfo()?getCachedWeekInfo(this.locale):pe}getStartOfWeek(){return this.getWeekSettings().firstDay}getMinDaysInFirstWeek(){return this.getWeekSettings().minimalDays}getWeekendDays(){return this.getWeekSettings().weekend}equals(e){return this.locale===e.locale&&this.numberingSystem===e.numberingSystem&&this.outputCalendar===e.outputCalendar}toString(){return`Locale(${this.locale}, ${this.numberingSystem}, ${this.outputCalendar})`}};let me=null;var he=class FixedOffsetZone extends Zone{static get utcInstance(){return me===null&&(me=new FixedOffsetZone(0)),me}static instance(e){return e===0?FixedOffsetZone.utcInstance:new FixedOffsetZone(e)}static parseSpecifier(e){if(e){let t=e.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);if(t)return new FixedOffsetZone(signedOffset(t[1],t[2]))}return null}constructor(e){super(),this.fixed=e}get type(){return`fixed`}get name(){return this.fixed===0?`UTC`:`UTC${formatOffset(this.fixed,`narrow`)}`}get ianaName(){return this.fixed===0?`Etc/UTC`:`Etc/GMT${formatOffset(-this.fixed,`narrow`)}`}offsetName(){return this.name}formatOffset(e,t){return formatOffset(this.fixed,t)}get isUniversal(){return!0}offset(){return this.fixed}equals(e){return e.type===`fixed`&&e.fixed===this.fixed}get isValid(){return!0}},InvalidZone=class extends Zone{constructor(e){super(),this.zoneName=e}get type(){return`invalid`}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(){return null}formatOffset(){return``}offset(){return NaN}equals(){return!1}get isValid(){return!1}};function normalizeZone(e,t){if(isUndefined(e)||e===null)return t;if(e instanceof Zone)return e;if(isString(e)){let n=e.toLowerCase();return n==="default"?t:n===`local`||n===`system`?ne.instance:n===`utc`||n===`gmt`?he.utcInstance:he.parseSpecifier(n)||ae.create(e)}return isNumber(e)?he.instance(e):typeof e==`object`&&`offset`in e&&typeof e.offset==`function`?e:new InvalidZone(e)}let ge={arab:`[\u0660-\u0669]`,arabext:`[\u06F0-\u06F9]`,bali:`[\u1B50-\u1B59]`,beng:`[\u09E6-\u09EF]`,deva:`[\u0966-\u096F]`,fullwide:`[\uFF10-\uFF19]`,gujr:`[\u0AE6-\u0AEF]`,hanidec:`[\u3007|\u4E00|\u4E8C|\u4E09|\u56DB|\u4E94|\u516D|\u4E03|\u516B|\u4E5D]`,khmr:`[\u17E0-\u17E9]`,knda:`[\u0CE6-\u0CEF]`,laoo:`[\u0ED0-\u0ED9]`,limb:`[\u1946-\u194F]`,mlym:`[\u0D66-\u0D6F]`,mong:`[\u1810-\u1819]`,mymr:`[\u1040-\u1049]`,orya:`[\u0B66-\u0B6F]`,tamldec:`[\u0BE6-\u0BEF]`,telu:`[\u0C66-\u0C6F]`,thai:`[\u0E50-\u0E59]`,tibt:`[\u0F20-\u0F29]`,latn:`\\d`},_e={arab:[1632,1641],arabext:[1776,1785],bali:[6992,7001],beng:[2534,2543],deva:[2406,2415],fullwide:[65296,65303],gujr:[2790,2799],khmr:[6112,6121],knda:[3302,3311],laoo:[3792,3801],limb:[6470,6479],mlym:[3430,3439],mong:[6160,6169],mymr:[4160,4169],orya:[2918,2927],tamldec:[3046,3055],telu:[3174,3183],thai:[3664,3673],tibt:[3872,3881]},ve=ge.hanidec.replace(/[\[|\]]/g,``).split(``);function parseDigits(e){let t=parseInt(e,10);if(isNaN(t)){t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(e[n].search(ge.hanidec)!==-1)t+=ve.indexOf(e[n]);else for(let e in _e){let[n,i]=_e[e];r>=n&&r<=i&&(t+=r-n)}}return parseInt(t,10)}return t}let ye=/* @__PURE__ */ new Map;function resetDigitRegexCache(){ye.clear()}function digitRegex({numberingSystem:e},t=``){let n=e||`latn`,r=ye.get(n);r===void 0&&(r=/* @__PURE__ */ new Map,ye.set(n,r));let i=r.get(t);return i===void 0&&(i=RegExp(`${ge[n]}${t}`),r.set(t,i)),i}let now=()=>Date.now(),be=`system`,xe=null,Se=null,Ce=null,we=60,Te,Ee=null;var Settings=class{static get now(){return now}static set now(e){now=e}static set defaultZone(e){be=e}static get defaultZone(){return normalizeZone(be,ne.instance)}static get defaultLocale(){return xe}static set defaultLocale(e){xe=e}static get defaultNumberingSystem(){return Se}static set defaultNumberingSystem(e){Se=e}static get defaultOutputCalendar(){return Ce}static set defaultOutputCalendar(e){Ce=e}static get defaultWeekSettings(){return Ee}static set defaultWeekSettings(e){Ee=validateWeekSettings(e)}static get twoDigitCutoffYear(){return we}static set twoDigitCutoffYear(e){we=e%100}static get throwOnInvalid(){return Te}static set throwOnInvalid(e){Te=e}static resetCaches(){E.resetCache(),ae.resetCache(),I.resetCache(),resetDigitRegexCache()}},Invalid=class{constructor(e,t){this.reason=e,this.explanation=t}toMessage(){return this.explanation?`${this.reason}: ${this.explanation}`:this.reason}};let De=[0,31,59,90,120,151,181,212,243,273,304,334],Oe=[0,31,60,91,121,152,182,213,244,274,305,335];function unitOutOfRange(e,t){return new Invalid(`unit out of range`,`you specified ${t} (of type ${typeof t}) as a ${e}, which is invalid`)}function dayOfWeek(e,t,n){let r=new Date(Date.UTC(e,t-1,n));e<100&&e>=0&&r.setUTCFullYear(r.getUTCFullYear()-1900);let i=r.getUTCDay();return i===0?7:i}function computeOrdinal(e,t,n){return n+(isLeapYear(e)?Oe:De)[t-1]}function uncomputeOrdinal(e,t){let n=isLeapYear(e)?Oe:De,r=n.findIndex(e=>e<t),i=t-n[r];return{month:r+1,day:i}}function isoWeekdayToLocal(e,t){return(e-t+7)%7+1}function gregorianToWeek(e,t=4,n=1){let{year:r,month:i,day:a}=e,o=computeOrdinal(r,i,a),s=isoWeekdayToLocal(dayOfWeek(r,i,a),n),c=Math.floor((o-s+14-t)/7),l;return c<1?(l=r-1,c=weeksInWeekYear(l,t,n)):c>weeksInWeekYear(r,t,n)?(l=r+1,c=1):l=r,{weekYear:l,weekNumber:c,weekday:s,...timeObject(e)}}function weekToGregorian(e,t=4,n=1){let{weekYear:r,weekNumber:i,weekday:a}=e,o=isoWeekdayToLocal(dayOfWeek(r,1,t),n),s=daysInYear(r),c=i*7+a-o-7+t,l;c<1?(l=r-1,c+=daysInYear(l)):c>s?(l=r+1,c-=daysInYear(r)):l=r;let{month:u,day:d}=uncomputeOrdinal(l,c);return{year:l,month:u,day:d,...timeObject(e)}}function gregorianToOrdinal(e){let{year:t,month:n,day:r}=e;return{year:t,ordinal:computeOrdinal(t,n,r),...timeObject(e)}}function ordinalToGregorian(e){let{year:t,ordinal:n}=e,{month:r,day:i}=uncomputeOrdinal(t,n);return{year:t,month:r,day:i,...timeObject(e)}}function usesLocalWeekValues(e,t){if(!isUndefined(e.localWeekday)||!isUndefined(e.localWeekNumber)||!isUndefined(e.localWeekYear)){if(!isUndefined(e.weekday)||!isUndefined(e.weekNumber)||!isUndefined(e.weekYear))throw new ConflictingSpecificationError(`Cannot mix locale-based week fields with ISO-based week fields`);return isUndefined(e.localWeekday)||(e.weekday=e.localWeekday),isUndefined(e.localWeekNumber)||(e.weekNumber=e.localWeekNumber),isUndefined(e.localWeekYear)||(e.weekYear=e.localWeekYear),delete e.localWeekday,delete e.localWeekNumber,delete e.localWeekYear,{minDaysInFirstWeek:t.getMinDaysInFirstWeek(),startOfWeek:t.getStartOfWeek()}}return{minDaysInFirstWeek:4,startOfWeek:1}}function hasInvalidWeekData(e,t=4,n=1){let r=isInteger(e.weekYear),i=integerBetween(e.weekNumber,1,weeksInWeekYear(e.weekYear,t,n)),a=integerBetween(e.weekday,1,7);return r?i?!a&&unitOutOfRange(`weekday`,e.weekday):unitOutOfRange(`week`,e.weekNumber):unitOutOfRange(`weekYear`,e.weekYear)}function hasInvalidOrdinalData(e){let t=isInteger(e.year),n=integerBetween(e.ordinal,1,daysInYear(e.year));return t?!n&&unitOutOfRange(`ordinal`,e.ordinal):unitOutOfRange(`year`,e.year)}function hasInvalidGregorianData(e){let t=isInteger(e.year),n=integerBetween(e.month,1,12),r=integerBetween(e.day,1,daysInMonth(e.year,e.month));return t?n?!r&&unitOutOfRange(`day`,e.day):unitOutOfRange(`month`,e.month):unitOutOfRange(`year`,e.year)}function hasInvalidTimeData(e){let{hour:t,minute:n,second:r,millisecond:i}=e,a=integerBetween(t,0,23)||t===24&&n===0&&r===0&&i===0,o=integerBetween(n,0,59),s=integerBetween(r,0,59),c=integerBetween(i,0,999);return a?o?s?!c&&unitOutOfRange(`millisecond`,i):unitOutOfRange(`second`,r):unitOutOfRange(`minute`,n):unitOutOfRange(`hour`,t)}function isUndefined(e){return e===void 0}function isNumber(e){return typeof e==`number`}function isInteger(e){return typeof e==`number`&&e%1==0}function isString(e){return typeof e==`string`}function isDate(e){return Object.prototype.toString.call(e)===`[object Date]`}function hasRelative(){try{return typeof Intl<`u`&&!!Intl.RelativeTimeFormat}catch{return!1}}function hasLocaleWeekInfo(){try{return typeof Intl<`u`&&!!Intl.Locale&&(`weekInfo`in Intl.Locale.prototype||`getWeekInfo`in Intl.Locale.prototype)}catch{return!1}}function maybeArray(e){return Array.isArray(e)?e:[e]}function bestBy(e,t,n){if(e.length!==0)return e.reduce((e,r)=>{let i=[t(r),r];return e&&n(e[0],i[0])===e[0]?e:i},null)[1]}function pick(e,t){return t.reduce((t,n)=>(t[n]=e[n],t),{})}function hasOwnProperty(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function validateWeekSettings(e){if(e==null)return null;if(typeof e!=`object`)throw new InvalidArgumentError(`Week settings must be an object`);if(!integerBetween(e.firstDay,1,7)||!integerBetween(e.minimalDays,1,7)||!Array.isArray(e.weekend)||e.weekend.some(e=>!integerBetween(e,1,7)))throw new InvalidArgumentError(`Invalid week settings`);return{firstDay:e.firstDay,minimalDays:e.minimalDays,weekend:Array.from(e.weekend)}}function integerBetween(e,t,n){return isInteger(e)&&e>=t&&e<=n}function floorMod(e,t){return e-t*Math.floor(e/t)}function padStart(e,t=2){let n=e<0,r;return r=n?`-`+(``+-e).padStart(t,`0`):(``+e).padStart(t,`0`),r}function parseInteger(e){if(!(isUndefined(e)||e===null||e===``))return parseInt(e,10)}function parseFloating(e){if(!(isUndefined(e)||e===null||e===``))return parseFloat(e)}function parseMillis(e){if(!(isUndefined(e)||e===null||e===``)){let t=parseFloat(`0.`+e)*1e3;return Math.floor(t)}}function roundTo(e,t,n=`round`){let r=10**t;switch(n){case`expand`:return e>0?Math.ceil(e*r)/r:Math.floor(e*r)/r;case`trunc`:return Math.trunc(e*r)/r;case`round`:return Math.round(e*r)/r;case`floor`:return Math.floor(e*r)/r;case`ceil`:return Math.ceil(e*r)/r;default:throw RangeError(`Value rounding ${n} is out of range`)}}function isLeapYear(e){return e%4==0&&(e%100!=0||e%400==0)}function daysInYear(e){return isLeapYear(e)?366:365}function daysInMonth(e,t){let n=floorMod(t-1,12)+1,r=e+(t-n)/12;return n===2?isLeapYear(r)?29:28:[31,null,31,30,31,30,31,31,30,31,30,31][n-1]}function objToLocalTS(e){let t=Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second,e.millisecond);return e.year<100&&e.year>=0&&(t=new Date(t),t.setUTCFullYear(e.year,e.month-1,e.day)),+t}function firstWeekOffset(e,t,n){return-isoWeekdayToLocal(dayOfWeek(e,1,t),n)+t-1}function weeksInWeekYear(e,t=4,n=1){let r=firstWeekOffset(e,t,n),i=firstWeekOffset(e+1,t,n);return(daysInYear(e)-r+i)/7}function untruncateYear(e){return e>99?e:e>Settings.twoDigitCutoffYear?1900+e:2e3+e}function parseZoneInfo(e,t,n,r=null){let i=new Date(e),a={hourCycle:`h23`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`};r&&(a.timeZone=r);let o={timeZoneName:t,...a},s=new Intl.DateTimeFormat(n,o).formatToParts(i).find(e=>e.type.toLowerCase()===`timezonename`);return s?s.value:null}function signedOffset(e,t){let n=parseInt(e,10);Number.isNaN(n)&&(n=0);let r=parseInt(t,10)||0,i=n<0||Object.is(n,-0)?-r:r;return n*60+i}function asNumber(e){let t=Number(e);if(typeof e==`boolean`||e===``||!Number.isFinite(t))throw new InvalidArgumentError(`Invalid unit value ${e}`);return t}function normalizeObject(e,t){let n={};for(let r in e)if(hasOwnProperty(e,r)){let i=e[r];if(i==null)continue;n[t(r)]=asNumber(i)}return n}function formatOffset(e,t){let n=Math.trunc(Math.abs(e/60)),r=Math.trunc(Math.abs(e%60)),i=e>=0?`+`:`-`;switch(t){case`short`:return`${i}${padStart(n,2)}:${padStart(r,2)}`;case`narrow`:return`${i}${n}${r>0?`:${r}`:``}`;case`techie`:return`${i}${padStart(n,2)}${padStart(r,2)}`;default:throw RangeError(`Value format ${t} is out of range for property format`)}}function timeObject(e){return pick(e,[`hour`,`minute`,`second`,`millisecond`])}let ke=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],Ae=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],je=[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`];function months(e){switch(e){case`narrow`:return[...je];case`short`:return[...Ae];case`long`:return[...ke];case`numeric`:return[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`];case`2-digit`:return[`01`,`02`,`03`,`04`,`05`,`06`,`07`,`08`,`09`,`10`,`11`,`12`];default:return null}}let Me=[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],Ne=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],Pe=[`M`,`T`,`W`,`T`,`F`,`S`,`S`];function weekdays(e){switch(e){case`narrow`:return[...Pe];case`short`:return[...Ne];case`long`:return[...Me];case`numeric`:return[`1`,`2`,`3`,`4`,`5`,`6`,`7`];default:return null}}let Fe=[`AM`,`PM`],Ie=[`Before Christ`,`Anno Domini`],Le=[`BC`,`AD`],Re=[`B`,`A`];function eras(e){switch(e){case`narrow`:return[...Re];case`short`:return[...Le];case`long`:return[...Ie];default:return null}}function meridiemForDateTime(e){return Fe[e.hour<12?0:1]}function weekdayForDateTime(e,t){return weekdays(t)[e.weekday-1]}function monthForDateTime(e,t){return months(t)[e.month-1]}function eraForDateTime(e,t){return eras(t)[e.year<0?0:1]}function formatRelativeTime(e,t,n=`always`,r=!1){let i={years:[`year`,`yr.`],quarters:[`quarter`,`qtr.`],months:[`month`,`mo.`],weeks:[`week`,`wk.`],days:[`day`,`day`,`days`],hours:[`hour`,`hr.`],minutes:[`minute`,`min.`],seconds:[`second`,`sec.`]},a=[`hours`,`minutes`,`seconds`].indexOf(e)===-1;if(n===`auto`&&a){let n=e===`days`;switch(t){case 1:return n?`tomorrow`:`next ${i[e][0]}`;case-1:return n?`yesterday`:`last ${i[e][0]}`;case 0:return n?`today`:`this ${i[e][0]}`}}let o=Object.is(t,-0)||t<0,s=Math.abs(t),c=s===1,l=i[e],u=r?c?l[1]:l[2]||l[1]:c?i[e][0]:e;return o?`${s} ${u} ago`:`in ${s} ${u}`}function stringifyTokens(e,t){let n=``;for(let r of e)r.literal?n+=r.val:n+=t(r.val);return n}let ze={D:i,DD:a,DDD:s,DDDD:c,t:l,tt:u,ttt:d,tttt:f,T:p,TT:m,TTT:h,TTTT:g,f:_,ff:y,fff:S,ffff:w,F:v,FF:b,FFF:C,FFFF:ee};var D=class Formatter{static create(e,t={}){return new Formatter(e,t)}static parseFormat(e){let t=null,n=``,r=!1,i=[];for(let a=0;a<e.length;a++){let o=e.charAt(a);o===`'`?((n.length>0||r)&&i.push({literal:r||/^\s+$/.test(n),val:n===``?`'`:n}),t=null,n=``,r=!r):r||o===t?n+=o:(n.length>0&&i.push({literal:/^\s+$/.test(n),val:n}),n=o,t=o)}return n.length>0&&i.push({literal:r||/^\s+$/.test(n),val:n}),i}static macroTokenToFormatOpts(e){return ze[e]}constructor(e,t){this.opts=t,this.loc=e,this.systemLoc=null}formatWithSystemDefault(e,t){return this.systemLoc===null&&(this.systemLoc=this.loc.redefaultToSystem()),this.systemLoc.dtFormatter(e,{...this.opts,...t}).format()}dtFormatter(e,t={}){return this.loc.dtFormatter(e,{...this.opts,...t})}formatDateTime(e,t){return this.dtFormatter(e,t).format()}formatDateTimeParts(e,t){return this.dtFormatter(e,t).formatToParts()}formatInterval(e,t){return this.dtFormatter(e.start,t).dtf.formatRange(e.start.toJSDate(),e.end.toJSDate())}resolvedOptions(e,t){return this.dtFormatter(e,t).resolvedOptions()}num(e,t=0,n=void 0){if(this.opts.forceSimple)return padStart(e,t);let r={...this.opts};return t>0&&(r.padTo=t),n&&(r.signDisplay=n),this.loc.numberFormatter(r).format(e)}formatDateTimeFromString(e,t){let n=this.loc.listingMode()===`en`,r=this.loc.outputCalendar&&this.loc.outputCalendar!==`gregory`,string=(t,n)=>this.loc.extract(e,t,n),formatOffset=t=>e.isOffsetFixed&&e.offset===0&&t.allowZ?`Z`:e.isValid?e.zone.formatOffset(e.ts,t.format):``,meridiem=()=>n?meridiemForDateTime(e):string({hour:`numeric`,hourCycle:`h12`},`dayperiod`),month=(t,r)=>n?monthForDateTime(e,t):string(r?{month:t}:{month:t,day:`numeric`},`month`),weekday=(t,r)=>n?weekdayForDateTime(e,t):string(r?{weekday:t}:{weekday:t,month:`long`,day:`numeric`},`weekday`),maybeMacro=t=>{let n=Formatter.macroTokenToFormatOpts(t);return n?this.formatWithSystemDefault(e,n):t},era=t=>n?eraForDateTime(e,t):string({era:t},`era`),tokenToString=t=>{switch(t){case`S`:return this.num(e.millisecond);case`u`:case`SSS`:return this.num(e.millisecond,3);case`s`:return this.num(e.second);case`ss`:return this.num(e.second,2);case`uu`:return this.num(Math.floor(e.millisecond/10),2);case`uuu`:return this.num(Math.floor(e.millisecond/100));case`m`:return this.num(e.minute);case`mm`:return this.num(e.minute,2);case`h`:return this.num(e.hour%12==0?12:e.hour%12);case`hh`:return this.num(e.hour%12==0?12:e.hour%12,2);case`H`:return this.num(e.hour);case`HH`:return this.num(e.hour,2);case`Z`:return formatOffset({format:`narrow`,allowZ:this.opts.allowZ});case`ZZ`:return formatOffset({format:`short`,allowZ:this.opts.allowZ});case`ZZZ`:return formatOffset({format:`techie`,allowZ:this.opts.allowZ});case`ZZZZ`:return e.zone.offsetName(e.ts,{format:`short`,locale:this.loc.locale});case`ZZZZZ`:return e.zone.offsetName(e.ts,{format:`long`,locale:this.loc.locale});case`z`:return e.zoneName;case`a`:return meridiem();case`d`:return r?string({day:`numeric`},`day`):this.num(e.day);case`dd`:return r?string({day:`2-digit`},`day`):this.num(e.day,2);case`c`:return this.num(e.weekday);case`ccc`:return weekday(`short`,!0);case`cccc`:return weekday(`long`,!0);case`ccccc`:return weekday(`narrow`,!0);case`E`:return this.num(e.weekday);case`EEE`:return weekday(`short`,!1);case`EEEE`:return weekday(`long`,!1);case`EEEEE`:return weekday(`narrow`,!1);case`L`:return r?string({month:`numeric`,day:`numeric`},`month`):this.num(e.month);case`LL`:return r?string({month:`2-digit`,day:`numeric`},`month`):this.num(e.month,2);case`LLL`:return month(`short`,!0);case`LLLL`:return month(`long`,!0);case`LLLLL`:return month(`narrow`,!0);case`M`:return r?string({month:`numeric`},`month`):this.num(e.month);case`MM`:return r?string({month:`2-digit`},`month`):this.num(e.month,2);case`MMM`:return month(`short`,!1);case`MMMM`:return month(`long`,!1);case`MMMMM`:return month(`narrow`,!1);case`y`:return r?string({year:`numeric`},`year`):this.num(e.year);case`yy`:return r?string({year:`2-digit`},`year`):this.num(e.year.toString().slice(-2),2);case`yyyy`:return r?string({year:`numeric`},`year`):this.num(e.year,4);case`yyyyyy`:return r?string({year:`numeric`},`year`):this.num(e.year,6);case`G`:return era(`short`);case`GG`:return era(`long`);case`GGGGG`:return era(`narrow`);case`kk`:return this.num(e.weekYear.toString().slice(-2),2);case`kkkk`:return this.num(e.weekYear,4);case`W`:return this.num(e.weekNumber);case`WW`:return this.num(e.weekNumber,2);case`n`:return this.num(e.localWeekNumber);case`nn`:return this.num(e.localWeekNumber,2);case`ii`:return this.num(e.localWeekYear.toString().slice(-2),2);case`iiii`:return this.num(e.localWeekYear,4);case`o`:return this.num(e.ordinal);case`ooo`:return this.num(e.ordinal,3);case`q`:return this.num(e.quarter);case`qq`:return this.num(e.quarter,2);case`X`:return this.num(Math.floor(e.ts/1e3));case`x`:return this.num(e.ts);default:return maybeMacro(t)}};return stringifyTokens(Formatter.parseFormat(t),tokenToString)}formatDurationFromString(e,t){let n=this.opts.signMode===`negativeLargestOnly`?-1:1,tokenToField=e=>{switch(e[0]){case`S`:return`milliseconds`;case`s`:return`seconds`;case`m`:return`minutes`;case`h`:return`hours`;case`d`:return`days`;case`w`:return`weeks`;case`M`:return`months`;case`y`:return`years`;default:return null}},tokenToString=(e,t)=>r=>{let i=tokenToField(r);if(i){let a=t.isNegativeDuration&&i!==t.largestUnit?n:1,o;return o=this.opts.signMode===`negativeLargestOnly`&&i!==t.largestUnit?`never`:this.opts.signMode===`all`?`always`:`auto`,this.num(e.get(i)*a,r.length,o)}return r},r=Formatter.parseFormat(t),i=r.reduce((e,{literal:t,val:n})=>t?e:e.concat(n),[]),a=e.shiftTo(...i.map(tokenToField).filter(e=>e));return stringifyTokens(r,tokenToString(a,{isNegativeDuration:a<0,largestUnit:Object.keys(a.values)[0]}))}};let Be=/[A-Za-z_+-]{1,256}(?::?\/[A-Za-z0-9_+-]{1,256}(?:\/[A-Za-z0-9_+-]{1,256})?)?/;function combineRegexes(...e){let t=e.reduce((e,t)=>e+t.source,``);return RegExp(`^${t}$`)}function combineExtractors(...e){return t=>e.reduce(([e,n,r],i)=>{let[a,o,s]=i(t,r);return[{...e,...a},o||n,s]},[{},null,1]).slice(0,2)}function parse(e,...t){if(e==null)return[null,null];for(let[n,r]of t){let t=n.exec(e);if(t)return r(t)}return[null,null]}function simpleParse(...e){return(t,n)=>{let r={},i=0;for(;i<e.length;i++)r[e[i]]=parseInteger(t[n+i]);return[r,null,n+i]}}let Ve=/(?:([Zz])|([+-]\d\d)(?::?(\d\d))?)/,He=`(?:${Ve.source}?(?:\\[(${Be.source})\\])?)?`,Ue=/(\d\d)(?::?(\d\d)(?::?(\d\d)(?:[.,](\d{1,30}))?)?)?/,We=RegExp(`${Ue.source}${He}`),Ge=RegExp(`(?:[Tt]${We.source})?`),Ke=/([+-]\d{6}|\d{4})(?:-?(\d\d)(?:-?(\d\d))?)?/,qe=/(\d{4})-?W(\d\d)(?:-?(\d))?/,Je=/(\d{4})-?(\d{3})/,Ye=simpleParse(`weekYear`,`weekNumber`,`weekDay`),Xe=simpleParse(`year`,`ordinal`),Ze=/(\d{4})-(\d\d)-(\d\d)/,Qe=RegExp(`${Ue.source} ?(?:${Ve.source}|(${Be.source}))?`),$e=RegExp(`(?: ${Qe.source})?`);function int(e,t,n){let r=e[t];return isUndefined(r)?n:parseInteger(r)}function extractISOYmd(e,t){return[{year:int(e,t),month:int(e,t+1,1),day:int(e,t+2,1)},null,t+3]}function extractISOTime(e,t){return[{hours:int(e,t,0),minutes:int(e,t+1,0),seconds:int(e,t+2,0),milliseconds:parseMillis(e[t+3])},null,t+4]}function extractISOOffset(e,t){let n=!e[t]&&!e[t+1],r=signedOffset(e[t+1],e[t+2]);return[{},n?null:he.instance(r),t+3]}function extractIANAZone(e,t){return[{},e[t]?ae.create(e[t]):null,t+1]}let et=RegExp(`^T?${Ue.source}$`),tt=/^-?P(?:(?:(-?\d{1,20}(?:\.\d{1,20})?)Y)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20}(?:\.\d{1,20})?)W)?(?:(-?\d{1,20}(?:\.\d{1,20})?)D)?(?:T(?:(-?\d{1,20}(?:\.\d{1,20})?)H)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20})(?:[.,](-?\d{1,20}))?S)?)?)$/;function extractISODuration(e){let[t,n,r,i,a,o,s,c,l]=e,u=t[0]===`-`,d=c&&c[0]===`-`,maybeNegate=(e,t=!1)=>e!==void 0&&(t||e&&u)?-e:e;return[{years:maybeNegate(parseFloating(n)),months:maybeNegate(parseFloating(r)),weeks:maybeNegate(parseFloating(i)),days:maybeNegate(parseFloating(a)),hours:maybeNegate(parseFloating(o)),minutes:maybeNegate(parseFloating(s)),seconds:maybeNegate(parseFloating(c),c===`-0`),milliseconds:maybeNegate(parseMillis(l),d)}]}let nt={GMT:0,EDT:-240,EST:-300,CDT:-300,CST:-360,MDT:-360,MST:-420,PDT:-420,PST:-480};function fromStrings(e,t,n,r,i,a,o){let s={year:t.length===2?untruncateYear(parseInteger(t)):parseInteger(t),month:Ae.indexOf(n)+1,day:parseInteger(r),hour:parseInteger(i),minute:parseInteger(a)};return o&&(s.second=parseInteger(o)),e&&(s.weekday=e.length>3?Me.indexOf(e)+1:Ne.indexOf(e)+1),s}let rt=/^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|(?:([+-]\d\d)(\d\d)))$/;function extractRFC2822(e){let[,t,n,r,i,a,o,s,c,l,u,d]=e,f=fromStrings(t,i,r,n,a,o,s),p;return p=c?nt[c]:l?0:signedOffset(u,d),[f,new he(p)]}function preprocessRFC2822(e){return e.replace(/\([^()]*\)|[\n\t]/g,` `).replace(/(\s\s+)/g,` `).trim()}let O=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d\d) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d\d):(\d\d):(\d\d) GMT$/,it=/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d\d)-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d\d) (\d\d):(\d\d):(\d\d) GMT$/,at=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( \d|\d\d) (\d\d):(\d\d):(\d\d) (\d{4})$/;function extractRFC1123Or850(e){let[,t,n,r,i,a,o,s]=e;return[fromStrings(t,i,r,n,a,o,s),he.utcInstance]}function extractASCII(e){let[,t,n,r,i,a,o,s]=e;return[fromStrings(t,s,n,r,i,a,o),he.utcInstance]}let ot=combineRegexes(Ke,Ge),st=combineRegexes(qe,Ge),ct=combineRegexes(Je,Ge),lt=combineRegexes(We),ut=combineExtractors(extractISOYmd,extractISOTime,extractISOOffset,extractIANAZone),dt=combineExtractors(Ye,extractISOTime,extractISOOffset,extractIANAZone),ft=combineExtractors(Xe,extractISOTime,extractISOOffset,extractIANAZone),pt=combineExtractors(extractISOTime,extractISOOffset,extractIANAZone);function parseISODate(e){return parse(e,[ot,ut],[st,dt],[ct,ft],[lt,pt])}function parseRFC2822Date(e){return parse(preprocessRFC2822(e),[rt,extractRFC2822])}function parseHTTPDate(e){return parse(e,[O,extractRFC1123Or850],[it,extractRFC1123Or850],[at,extractASCII])}function parseISODuration(e){return parse(e,[tt,extractISODuration])}let mt=combineExtractors(extractISOTime);function parseISOTimeOnly(e){return parse(e,[et,mt])}let k=combineRegexes(Ze,$e),ht=combineRegexes(Qe),A=combineExtractors(extractISOTime,extractISOOffset,extractIANAZone);function parseSQL(e){return parse(e,[k,ut],[ht,A])}let gt=`Invalid Duration`,j={weeks:{days:7,hours:168,minutes:10080,seconds:604800,milliseconds:6048e5},days:{hours:24,minutes:1440,seconds:86400,milliseconds:864e5},hours:{minutes:60,seconds:3600,milliseconds:36e5},minutes:{seconds:60,milliseconds:6e4},seconds:{milliseconds:1e3}},_t={years:{quarters:4,months:12,weeks:52,days:365,hours:8760,minutes:525600,seconds:31536e3,milliseconds:31536e6},quarters:{months:3,weeks:13,days:91,hours:2184,minutes:131040,seconds:7862400,milliseconds:78624e5},months:{weeks:4,days:30,hours:720,minutes:43200,seconds:2592e3,milliseconds:2592e6},...j},vt=146097/400,yt=146097/4800,bt={years:{quarters:4,months:12,weeks:vt/7,days:vt,hours:vt*24,minutes:vt*24*60,seconds:vt*24*60*60,milliseconds:vt*24*60*60*1e3},quarters:{months:3,weeks:vt/28,days:vt/4,hours:vt*24/4,minutes:vt*24*60/4,seconds:vt*24*60*60/4,milliseconds:vt*24*60*60*1e3/4},months:{weeks:yt/7,days:yt,hours:yt*24,minutes:yt*24*60,seconds:yt*24*60*60,milliseconds:yt*24*60*60*1e3},...j},xt=[`years`,`quarters`,`months`,`weeks`,`days`,`hours`,`minutes`,`seconds`,`milliseconds`],St=xt.slice(0).reverse();function clone$1(e,t,n=!1){return new M({values:n?t.values:{...e.values,...t.values||{}},loc:e.loc.clone(t.loc),conversionAccuracy:t.conversionAccuracy||e.conversionAccuracy,matrix:t.matrix||e.matrix})}function durationToMillis(e,t){let n=t.milliseconds??0;for(let r of St.slice(1))t[r]&&(n+=t[r]*e[r].milliseconds);return n}function normalizeValues(e,t){let n=durationToMillis(e,t)<0?-1:1;xt.reduceRight((r,i)=>{if(isUndefined(t[i]))return r;if(r){let a=t[r]*n,o=e[i][r],s=Math.floor(a/o);t[i]+=s*n,t[r]-=s*o*n}return i},null),xt.reduce((n,r)=>{if(isUndefined(t[r]))return n;if(n){let i=t[n]%1;t[n]-=i,t[r]+=i*e[n][r]}return r},null)}function removeZeroes(e){let t={};for(let[n,r]of Object.entries(e))r!==0&&(t[n]=r);return t}var M=class Duration{constructor(e){let t=e.conversionAccuracy===`longterm`||!1,n=t?bt:_t;e.matrix&&(n=e.matrix),this.values=e.values,this.loc=e.loc||E.create(),this.conversionAccuracy=t?`longterm`:`casual`,this.invalid=e.invalid||null,this.matrix=n,this.isLuxonDuration=!0}static fromMillis(e,t){return Duration.fromObject({milliseconds:e},t)}static fromObject(e,t={}){if(typeof e!=`object`||!e)throw new InvalidArgumentError(`Duration.fromObject: argument expected to be an object, got ${e===null?`null`:typeof e}`);return new Duration({values:normalizeObject(e,Duration.normalizeUnit),loc:E.fromObject(t),conversionAccuracy:t.conversionAccuracy,matrix:t.matrix})}static fromDurationLike(e){if(isNumber(e))return Duration.fromMillis(e);if(Duration.isDuration(e))return e;if(typeof e==`object`)return Duration.fromObject(e);throw new InvalidArgumentError(`Unknown duration argument ${e} of type ${typeof e}`)}static fromISO(e,t){let[n]=parseISODuration(e);return n?Duration.fromObject(n,t):Duration.invalid(`unparsable`,`the input "${e}" can't be parsed as ISO 8601`)}static fromISOTime(e,t){let[n]=parseISOTimeOnly(e);return n?Duration.fromObject(n,t):Duration.invalid(`unparsable`,`the input "${e}" can't be parsed as ISO 8601`)}static invalid(e,t=null){if(!e)throw new InvalidArgumentError(`need to specify a reason the Duration is invalid`);let n=e instanceof Invalid?e:new Invalid(e,t);if(Settings.throwOnInvalid)throw new InvalidDurationError(n);return new Duration({invalid:n})}static normalizeUnit(e){let t={year:`years`,years:`years`,quarter:`quarters`,quarters:`quarters`,month:`months`,months:`months`,week:`weeks`,weeks:`weeks`,day:`days`,days:`days`,hour:`hours`,hours:`hours`,minute:`minutes`,minutes:`minutes`,second:`seconds`,seconds:`seconds`,millisecond:`milliseconds`,milliseconds:`milliseconds`}[e&&e.toLowerCase()];if(!t)throw new InvalidUnitError(e);return t}static isDuration(e){return e&&e.isLuxonDuration||!1}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}toFormat(e,t={}){let n={...t,floor:t.round!==!1&&t.floor!==!1};return this.isValid?D.create(this.loc,n).formatDurationFromString(this,e):gt}toHuman(e={}){if(!this.isValid)return gt;let t=e.showZeros!==!1,n=xt.map(n=>{let r=this.values[n];return isUndefined(r)||r===0&&!t?null:this.loc.numberFormatter({style:`unit`,unitDisplay:`long`,...e,unit:n.slice(0,-1)}).format(r)}).filter(e=>e);return this.loc.listFormatter({type:`conjunction`,style:e.listStyle||`narrow`,...e}).format(n)}toObject(){return this.isValid?{...this.values}:{}}toISO(){if(!this.isValid)return null;let e=`P`;return this.years!==0&&(e+=this.years+`Y`),(this.months!==0||this.quarters!==0)&&(e+=this.months+this.quarters*3+`M`),this.weeks!==0&&(e+=this.weeks+`W`),this.days!==0&&(e+=this.days+`D`),(this.hours!==0||this.minutes!==0||this.seconds!==0||this.milliseconds!==0)&&(e+=`T`),this.hours!==0&&(e+=this.hours+`H`),this.minutes!==0&&(e+=this.minutes+`M`),(this.seconds!==0||this.milliseconds!==0)&&(e+=roundTo(this.seconds+this.milliseconds/1e3,3)+`S`),e===`P`&&(e+=`T0S`),e}toISOTime(e={}){if(!this.isValid)return null;let t=this.toMillis();return t<0||t>=864e5?null:(e={suppressMilliseconds:!1,suppressSeconds:!1,includePrefix:!1,format:`extended`,...e,includeOffset:!1},I.fromMillis(t,{zone:`UTC`}).toISOTime(e))}toJSON(){return this.toISO()}toString(){return this.toISO()}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`Duration { values: ${JSON.stringify(this.values)} }`:`Duration { Invalid, reason: ${this.invalidReason} }`}toMillis(){return this.isValid?durationToMillis(this.matrix,this.values):NaN}valueOf(){return this.toMillis()}plus(e){if(!this.isValid)return this;let t=Duration.fromDurationLike(e),n={};for(let e of xt)(hasOwnProperty(t.values,e)||hasOwnProperty(this.values,e))&&(n[e]=t.get(e)+this.get(e));return clone$1(this,{values:n},!0)}minus(e){if(!this.isValid)return this;let t=Duration.fromDurationLike(e);return this.plus(t.negate())}mapUnits(e){if(!this.isValid)return this;let t={};for(let n of Object.keys(this.values))t[n]=asNumber(e(this.values[n],n));return clone$1(this,{values:t},!0)}get(e){return this[Duration.normalizeUnit(e)]}set(e){if(!this.isValid)return this;let t={...this.values,...normalizeObject(e,Duration.normalizeUnit)};return clone$1(this,{values:t})}reconfigure({locale:e,numberingSystem:t,conversionAccuracy:n,matrix:r}={}){let i={loc:this.loc.clone({locale:e,numberingSystem:t}),matrix:r,conversionAccuracy:n};return clone$1(this,i)}as(e){return this.isValid?this.shiftTo(e).get(e):NaN}normalize(){if(!this.isValid)return this;let e=this.toObject();return normalizeValues(this.matrix,e),clone$1(this,{values:e},!0)}rescale(){if(!this.isValid)return this;let e=removeZeroes(this.normalize().shiftToAll().toObject());return clone$1(this,{values:e},!0)}shiftTo(...e){if(!this.isValid||e.length===0)return this;e=e.map(e=>Duration.normalizeUnit(e));let t={},n={},r=this.toObject(),i;for(let a of xt)if(e.indexOf(a)>=0){i=a;let e=0;for(let t in n)e+=this.matrix[t][a]*n[t],n[t]=0;isNumber(r[a])&&(e+=r[a]);let o=Math.trunc(e);t[a]=o,n[a]=(e*1e3-o*1e3)/1e3}else isNumber(r[a])&&(n[a]=r[a]);for(let e in n)n[e]!==0&&(t[i]+=e===i?n[e]:n[e]/this.matrix[i][e]);return normalizeValues(this.matrix,t),clone$1(this,{values:t},!0)}shiftToAll(){return this.isValid?this.shiftTo(`years`,`months`,`weeks`,`days`,`hours`,`minutes`,`seconds`,`milliseconds`):this}negate(){if(!this.isValid)return this;let e={};for(let t of Object.keys(this.values))e[t]=this.values[t]===0?0:-this.values[t];return clone$1(this,{values:e},!0)}removeZeros(){if(!this.isValid)return this;let e=removeZeroes(this.values);return clone$1(this,{values:e},!0)}get years(){return this.isValid?this.values.years||0:NaN}get quarters(){return this.isValid?this.values.quarters||0:NaN}get months(){return this.isValid?this.values.months||0:NaN}get weeks(){return this.isValid?this.values.weeks||0:NaN}get days(){return this.isValid?this.values.days||0:NaN}get hours(){return this.isValid?this.values.hours||0:NaN}get minutes(){return this.isValid?this.values.minutes||0:NaN}get seconds(){return this.isValid?this.values.seconds||0:NaN}get milliseconds(){return this.isValid?this.values.milliseconds||0:NaN}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}equals(e){if(!this.isValid||!e.isValid||!this.loc.equals(e.loc))return!1;function eq(e,t){return e===void 0||e===0?t===void 0||t===0:e===t}for(let t of xt)if(!eq(this.values[t],e.values[t]))return!1;return!0}};let Ct=`Invalid Interval`;function validateStartEnd(e,t){return!e||!e.isValid?wt.invalid(`missing or invalid start`):!t||!t.isValid?wt.invalid(`missing or invalid end`):t<e?wt.invalid(`end before start`,`The end of an interval must be after its start, but you had start=${e.toISO()} and end=${t.toISO()}`):null}var wt=class Interval{constructor(e){this.s=e.start,this.e=e.end,this.invalid=e.invalid||null,this.isLuxonInterval=!0}static invalid(e,t=null){if(!e)throw new InvalidArgumentError(`need to specify a reason the Interval is invalid`);let n=e instanceof Invalid?e:new Invalid(e,t);if(Settings.throwOnInvalid)throw new InvalidIntervalError(n);return new Interval({invalid:n})}static fromDateTimes(e,t){let n=friendlyDateTime(e),r=friendlyDateTime(t);return validateStartEnd(n,r)??new Interval({start:n,end:r})}static after(e,t){let n=M.fromDurationLike(t),r=friendlyDateTime(e);return Interval.fromDateTimes(r,r.plus(n))}static before(e,t){let n=M.fromDurationLike(t),r=friendlyDateTime(e);return Interval.fromDateTimes(r.minus(n),r)}static fromISO(e,t){let[n,r]=(e||``).split(`/`,2);if(n&&r){let e,i;try{e=I.fromISO(n,t),i=e.isValid}catch{i=!1}let a,o;try{a=I.fromISO(r,t),o=a.isValid}catch{o=!1}if(i&&o)return Interval.fromDateTimes(e,a);if(i){let n=M.fromISO(r,t);if(n.isValid)return Interval.after(e,n)}else if(o){let e=M.fromISO(n,t);if(e.isValid)return Interval.before(a,e)}}return Interval.invalid(`unparsable`,`the input "${e}" can't be parsed as ISO 8601`)}static isInterval(e){return e&&e.isLuxonInterval||!1}get start(){return this.isValid?this.s:null}get end(){return this.isValid?this.e:null}get lastDateTime(){return this.isValid&&this.e?this.e.minus(1):null}get isValid(){return this.invalidReason===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}length(e=`milliseconds`){return this.isValid?this.toDuration(e).get(e):NaN}count(e=`milliseconds`,t){if(!this.isValid)return NaN;let n=this.start.startOf(e,t),r;return r=t!=null&&t.useLocaleWeeks?this.end.reconfigure({locale:n.locale}):this.end,r=r.startOf(e,t),Math.floor(r.diff(n,e).get(e))+(r.valueOf()!==this.end.valueOf())}hasSame(e){return this.isValid?this.isEmpty()||this.e.minus(1).hasSame(this.s,e):!1}isEmpty(){return this.s.valueOf()===this.e.valueOf()}isAfter(e){return this.isValid?this.s>e:!1}isBefore(e){return this.isValid?this.e<=e:!1}contains(e){return this.isValid?this.s<=e&&this.e>e:!1}set({start:e,end:t}={}){return this.isValid?Interval.fromDateTimes(e||this.s,t||this.e):this}splitAt(...e){if(!this.isValid)return[];let t=e.map(friendlyDateTime).filter(e=>this.contains(e)).sort((e,t)=>e.toMillis()-t.toMillis()),n=[],{s:r}=this,i=0;for(;r<this.e;){let e=t[i]||this.e,a=+e>+this.e?this.e:e;n.push(Interval.fromDateTimes(r,a)),r=a,i+=1}return n}splitBy(e){let t=M.fromDurationLike(e);if(!this.isValid||!t.isValid||t.as(`milliseconds`)===0)return[];let{s:n}=this,r=1,i,a=[];for(;n<this.e;){let e=this.start.plus(t.mapUnits(e=>e*r));i=+e>+this.e?this.e:e,a.push(Interval.fromDateTimes(n,i)),n=i,r+=1}return a}divideEqually(e){return this.isValid?this.splitBy(this.length()/e).slice(0,e):[]}overlaps(e){return this.e>e.s&&this.s<e.e}abutsStart(e){return this.isValid?+this.e==+e.s:!1}abutsEnd(e){return this.isValid?+e.e==+this.s:!1}engulfs(e){return this.isValid?this.s<=e.s&&this.e>=e.e:!1}equals(e){return!this.isValid||!e.isValid?!1:this.s.equals(e.s)&&this.e.equals(e.e)}intersection(e){if(!this.isValid)return this;let t=this.s>e.s?this.s:e.s,n=this.e<e.e?this.e:e.e;return t>=n?null:Interval.fromDateTimes(t,n)}union(e){if(!this.isValid)return this;let t=this.s<e.s?this.s:e.s,n=this.e>e.e?this.e:e.e;return Interval.fromDateTimes(t,n)}static merge(e){let[t,n]=e.sort((e,t)=>e.s-t.s).reduce(([e,t],n)=>t?t.overlaps(n)||t.abutsStart(n)?[e,t.union(n)]:[e.concat([t]),n]:[e,n],[[],null]);return n&&t.push(n),t}static xor(e){let t=null,n=0,r=[],i=e.map(e=>[{time:e.s,type:`s`},{time:e.e,type:`e`}]),a=Array.prototype.concat(...i).sort((e,t)=>e.time-t.time);for(let e of a)n+=e.type===`s`?1:-1,n===1?t=e.time:(t&&+t!=+e.time&&r.push(Interval.fromDateTimes(t,e.time)),t=null);return Interval.merge(r)}difference(...e){return Interval.xor([this].concat(e)).map(e=>this.intersection(e)).filter(e=>e&&!e.isEmpty())}toString(){return this.isValid?`[${this.s.toISO()} \u2013 ${this.e.toISO()})`:Ct}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`Interval { start: ${this.s.toISO()}, end: ${this.e.toISO()} }`:`Interval { Invalid, reason: ${this.invalidReason} }`}toLocaleString(e=i,t={}){return this.isValid?D.create(this.s.loc.clone(t),e).formatInterval(this):Ct}toISO(e){return this.isValid?`${this.s.toISO(e)}/${this.e.toISO(e)}`:Ct}toISODate(){return this.isValid?`${this.s.toISODate()}/${this.e.toISODate()}`:Ct}toISOTime(e){return this.isValid?`${this.s.toISOTime(e)}/${this.e.toISOTime(e)}`:Ct}toFormat(e,{separator:t=` \u2013 `}={}){return this.isValid?`${this.s.toFormat(e)}${t}${this.e.toFormat(e)}`:Ct}toDuration(e,t){return this.isValid?this.e.diff(this.s,e,t):M.invalid(this.invalidReason)}mapEndpoints(e){return Interval.fromDateTimes(e(this.s),e(this.e))}},Info=class{static hasDST(e=Settings.defaultZone){let t=I.now().setZone(e).set({month:12});return!e.isUniversal&&t.offset!==t.set({month:6}).offset}static isValidIANAZone(e){return ae.isValidZone(e)}static normalizeZone(e){return normalizeZone(e,Settings.defaultZone)}static getStartOfWeek({locale:e=null,locObj:t=null}={}){return(t||E.create(e)).getStartOfWeek()}static getMinimumDaysInFirstWeek({locale:e=null,locObj:t=null}={}){return(t||E.create(e)).getMinDaysInFirstWeek()}static getWeekendWeekdays({locale:e=null,locObj:t=null}={}){return(t||E.create(e)).getWeekendDays().slice()}static months(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null,outputCalendar:i=`gregory`}={}){return(r||E.create(t,n,i)).months(e)}static monthsFormat(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null,outputCalendar:i=`gregory`}={}){return(r||E.create(t,n,i)).months(e,!0)}static weekdays(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null}={}){return(r||E.create(t,n,null)).weekdays(e)}static weekdaysFormat(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null}={}){return(r||E.create(t,n,null)).weekdays(e,!0)}static meridiems({locale:e=null}={}){return E.create(e).meridiems()}static eras(e=`short`,{locale:t=null}={}){return E.create(t,null,`gregory`).eras(e)}static features(){return{relative:hasRelative(),localeWeek:hasLocaleWeekInfo()}}};function dayDiff(e,t){let utcDayStart=e=>e.toUTC(0,{keepLocalTime:!0}).startOf(`day`).valueOf(),n=utcDayStart(t)-utcDayStart(e);return Math.floor(M.fromMillis(n).as(`days`))}function highOrderDiffs(e,t,n){let r=[[`years`,(e,t)=>t.year-e.year],[`quarters`,(e,t)=>t.quarter-e.quarter+(t.year-e.year)*4],[`months`,(e,t)=>t.month-e.month+(t.year-e.year)*12],[`weeks`,(e,t)=>{let n=dayDiff(e,t);return(n-n%7)/7}],[`days`,dayDiff]],i={},a=e,o,s;for(let[c,l]of r)n.indexOf(c)>=0&&(o=c,i[c]=l(e,t),s=a.plus(i),s>t?(i[c]--,e=a.plus(i),e>t&&(s=e,i[c]--,e=a.plus(i))):e=s);return[e,i,s,o]}function diff(e,t,n,r){let[i,a,o,s]=highOrderDiffs(e,t,n),c=t-i,l=n.filter(e=>[`hours`,`minutes`,`seconds`,`milliseconds`].indexOf(e)>=0);l.length===0&&(o<t&&(o=i.plus({[s]:1})),o!==i&&(a[s]=(a[s]||0)+c/(o-i)));let u=M.fromObject(a,r);return l.length>0?M.fromMillis(c,r).shiftTo(...l).plus(u):u}function intUnit(e,t=e=>e){return{regex:e,deser:([e])=>t(parseDigits(e))}}let Tt=`[ \u00A0]`,Et=RegExp(Tt,`g`);function fixListRegex(e){return e.replace(/\./g,`\\.?`).replace(Et,Tt)}function stripInsensitivities(e){return e.replace(/\./g,``).replace(Et,` `).toLowerCase()}function oneOf(e,t){return e===null?null:{regex:RegExp(e.map(fixListRegex).join(`|`)),deser:([n])=>e.findIndex(e=>stripInsensitivities(n)===stripInsensitivities(e))+t}}function offset(e,t){return{regex:e,deser:([,e,t])=>signedOffset(e,t),groups:t}}function simple(e){return{regex:e,deser:([e])=>e}}function escapeToken(e){return e.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g,`\\$&`)}function unitForToken(e,t){let n=digitRegex(t),r=digitRegex(t,`{2}`),i=digitRegex(t,`{3}`),a=digitRegex(t,`{4}`),o=digitRegex(t,`{6}`),s=digitRegex(t,`{1,2}`),c=digitRegex(t,`{1,3}`),l=digitRegex(t,`{1,6}`),u=digitRegex(t,`{1,9}`),d=digitRegex(t,`{2,4}`),f=digitRegex(t,`{4,6}`),literal=e=>({regex:RegExp(escapeToken(e.val)),deser:([e])=>e,literal:!0}),unitate=p=>{if(e.literal)return literal(p);switch(p.val){case`G`:return oneOf(t.eras(`short`),0);case`GG`:return oneOf(t.eras(`long`),0);case`y`:return intUnit(l);case`yy`:return intUnit(d,untruncateYear);case`yyyy`:return intUnit(a);case`yyyyy`:return intUnit(f);case`yyyyyy`:return intUnit(o);case`M`:return intUnit(s);case`MM`:return intUnit(r);case`MMM`:return oneOf(t.months(`short`,!0),1);case`MMMM`:return oneOf(t.months(`long`,!0),1);case`L`:return intUnit(s);case`LL`:return intUnit(r);case`LLL`:return oneOf(t.months(`short`,!1),1);case`LLLL`:return oneOf(t.months(`long`,!1),1);case`d`:return intUnit(s);case`dd`:return intUnit(r);case`o`:return intUnit(c);case`ooo`:return intUnit(i);case`HH`:return intUnit(r);case`H`:return intUnit(s);case`hh`:return intUnit(r);case`h`:return intUnit(s);case`mm`:return intUnit(r);case`m`:return intUnit(s);case`q`:return intUnit(s);case`qq`:return intUnit(r);case`s`:return intUnit(s);case`ss`:return intUnit(r);case`S`:return intUnit(c);case`SSS`:return intUnit(i);case`u`:return simple(u);case`uu`:return simple(s);case`uuu`:return intUnit(n);case`a`:return oneOf(t.meridiems(),0);case`kkkk`:return intUnit(a);case`kk`:return intUnit(d,untruncateYear);case`W`:return intUnit(s);case`WW`:return intUnit(r);case`E`:case`c`:return intUnit(n);case`EEE`:return oneOf(t.weekdays(`short`,!1),1);case`EEEE`:return oneOf(t.weekdays(`long`,!1),1);case`ccc`:return oneOf(t.weekdays(`short`,!0),1);case`cccc`:return oneOf(t.weekdays(`long`,!0),1);case`Z`:case`ZZ`:return offset(RegExp(`([+-]${s.source})(?::(${r.source}))?`),2);case`ZZZ`:return offset(RegExp(`([+-]${s.source})(${r.source})?`),2);case`z`:return simple(/[a-z_+-/]{1,256}?/i);case` `:return simple(/[^\S\n\r]/);default:return literal(p)}},p=unitate(e)||{invalidReason:`missing Intl.DateTimeFormat.formatToParts support`};return p.token=e,p}let Dt={year:{"2-digit":`yy`,numeric:`yyyyy`},month:{numeric:`M`,"2-digit":`MM`,short:`MMM`,long:`MMMM`},day:{numeric:`d`,"2-digit":`dd`},weekday:{short:`EEE`,long:`EEEE`},dayperiod:`a`,dayPeriod:`a`,hour12:{numeric:`h`,"2-digit":`hh`},hour24:{numeric:`H`,"2-digit":`HH`},minute:{numeric:`m`,"2-digit":`mm`},second:{numeric:`s`,"2-digit":`ss`},timeZoneName:{long:`ZZZZZ`,short:`ZZZ`}};function tokenForPart(e,t,n){let{type:r,value:i}=e;if(r===`literal`){let e=/^\s+$/.test(i);return{literal:!e,val:e?` `:i}}let a=t[r],o=r;r===`hour`&&(o=t.hour12==null?t.hourCycle==null?n.hour12?`hour12`:`hour24`:t.hourCycle===`h11`||t.hourCycle===`h12`?`hour12`:`hour24`:t.hour12?`hour12`:`hour24`);let s=Dt[o];if(typeof s==`object`&&(s=s[a]),s)return{literal:!1,val:s}}function buildRegex(e){return[`^${e.map(e=>e.regex).reduce((e,t)=>`${e}(${t.source})`,``)}$`,e]}function match(e,t,n){let r=e.match(t);if(r){let e={},t=1;for(let i in n)if(hasOwnProperty(n,i)){let a=n[i],o=a.groups?a.groups+1:1;!a.literal&&a.token&&(e[a.token.val[0]]=a.deser(r.slice(t,t+o))),t+=o}return[r,e]}return[r,{}]}function dateTimeFromMatches(e){let toField=e=>{switch(e){case`S`:return`millisecond`;case`s`:return`second`;case`m`:return`minute`;case`h`:case`H`:return`hour`;case`d`:return`day`;case`o`:return`ordinal`;case`L`:case`M`:return`month`;case`y`:return`year`;case`E`:case`c`:return`weekday`;case`W`:return`weekNumber`;case`k`:return`weekYear`;case`q`:return`quarter`;default:return null}},t=null,n;return isUndefined(e.z)||(t=ae.create(e.z)),isUndefined(e.Z)||(t||=new he(e.Z),n=e.Z),isUndefined(e.q)||(e.M=(e.q-1)*3+1),isUndefined(e.h)||(e.h<12&&e.a===1?e.h+=12:e.h===12&&e.a===0&&(e.h=0)),e.G===0&&e.y&&(e.y=-e.y),isUndefined(e.u)||(e.S=parseMillis(e.u)),[Object.keys(e).reduce((t,n)=>{let r=toField(n);return r&&(t[r]=e[n]),t},{}),t,n]}let Ot=null;function getDummyDateTime(){return Ot||=I.fromMillis(1555555555555),Ot}function maybeExpandMacroToken(e,t){if(e.literal)return e;let n=formatOptsToTokens(D.macroTokenToFormatOpts(e.val),t);return n==null||n.includes(void 0)?e:n}function expandMacroTokens(e,t){return Array.prototype.concat(...e.map(e=>maybeExpandMacroToken(e,t)))}var TokenParser=class{constructor(e,t){if(this.locale=e,this.format=t,this.tokens=expandMacroTokens(D.parseFormat(t),e),this.units=this.tokens.map(t=>unitForToken(t,e)),this.disqualifyingUnit=this.units.find(e=>e.invalidReason),!this.disqualifyingUnit){let[e,t]=buildRegex(this.units);this.regex=RegExp(e,`i`),this.handlers=t}}explainFromTokens(e){if(this.isValid){let[t,n]=match(e,this.regex,this.handlers),[r,i,a]=n?dateTimeFromMatches(n):[null,null,void 0];if(hasOwnProperty(n,`a`)&&hasOwnProperty(n,`H`))throw new ConflictingSpecificationError(`Can't include meridiem when specifying 24-hour format`);return{input:e,tokens:this.tokens,regex:this.regex,rawMatches:t,matches:n,result:r,zone:i,specificOffset:a}}return{input:e,tokens:this.tokens,invalidReason:this.invalidReason}}get isValid(){return!this.disqualifyingUnit}get invalidReason(){return this.disqualifyingUnit?this.disqualifyingUnit.invalidReason:null}};function explainFromTokens(e,t,n){return new TokenParser(e,n).explainFromTokens(t)}function parseFromTokens(e,t,n){let{result:r,zone:i,specificOffset:a,invalidReason:o}=explainFromTokens(e,t,n);return[r,i,a,o]}function formatOptsToTokens(e,t){if(!e)return null;let n=D.create(t,e).dtFormatter(getDummyDateTime()),r=n.formatToParts(),i=n.resolvedOptions();return r.map(t=>tokenForPart(t,e,i))}let kt=`Invalid DateTime`;function unsupportedZone(e){return new Invalid(`unsupported zone`,`the zone "${e.name}" is not supported`)}function possiblyCachedWeekData(e){return e.weekData===null&&(e.weekData=gregorianToWeek(e.c)),e.weekData}function possiblyCachedLocalWeekData(e){return e.localWeekData===null&&(e.localWeekData=gregorianToWeek(e.c,e.loc.getMinDaysInFirstWeek(),e.loc.getStartOfWeek())),e.localWeekData}function clone(e,t){let n={ts:e.ts,zone:e.zone,c:e.c,o:e.o,loc:e.loc,invalid:e.invalid};return new I({...n,...t,old:n})}function fixOffset(e,t,n){let r=e-t*60*1e3,i=n.offset(r);if(t===i)return[r,t];r-=(i-t)*60*1e3;let a=n.offset(r);return i===a?[r,i]:[e-Math.min(i,a)*60*1e3,Math.max(i,a)]}function tsToObj(e,t){e+=t*60*1e3;let n=new Date(e);return{year:n.getUTCFullYear(),month:n.getUTCMonth()+1,day:n.getUTCDate(),hour:n.getUTCHours(),minute:n.getUTCMinutes(),second:n.getUTCSeconds(),millisecond:n.getUTCMilliseconds()}}function objToTS(e,t,n){return fixOffset(objToLocalTS(e),t,n)}function adjustTime(e,t){let n=e.o,r=e.c.year+Math.trunc(t.years),i=e.c.month+Math.trunc(t.months)+Math.trunc(t.quarters)*3,a={...e.c,year:r,month:i,day:Math.min(e.c.day,daysInMonth(r,i))+Math.trunc(t.days)+Math.trunc(t.weeks)*7},o=M.fromObject({years:t.years-Math.trunc(t.years),quarters:t.quarters-Math.trunc(t.quarters),months:t.months-Math.trunc(t.months),weeks:t.weeks-Math.trunc(t.weeks),days:t.days-Math.trunc(t.days),hours:t.hours,minutes:t.minutes,seconds:t.seconds,milliseconds:t.milliseconds}).as(`milliseconds`),[s,c]=fixOffset(objToLocalTS(a),n,e.zone);return o!==0&&(s+=o,c=e.zone.offset(s)),{ts:s,o:c}}function parseDataToDateTime(e,t,n,r,i,a){let{setZone:o,zone:s}=n;if(e&&Object.keys(e).length!==0||t){let r=t||s,i=I.fromObject(e,{...n,zone:r,specificOffset:a});return o?i:i.setZone(s)}return I.invalid(new Invalid(`unparsable`,`the input "${i}" can't be parsed as ${r}`))}function toTechFormat(e,t,n=!0){return e.isValid?D.create(E.create(`en-US`),{allowZ:n,forceSimple:!0}).formatDateTimeFromString(e,t):null}function toISODate(e,t,n){let r=e.c.year>9999||e.c.year<0,i=``;if(r&&e.c.year>=0&&(i+=`+`),i+=padStart(e.c.year,r?6:4),n===`year`)return i;if(t){if(i+=`-`,i+=padStart(e.c.month),n===`month`)return i;i+=`-`}else if(i+=padStart(e.c.month),n===`month`)return i;return i+=padStart(e.c.day),i}function toISOTime(e,t,n,r,i,a,o){let s=!n||e.c.millisecond!==0||e.c.second!==0,c=``;switch(o){case`day`:case`month`:case`year`:break;default:if(c+=padStart(e.c.hour),o===`hour`)break;if(t){if(c+=`:`,c+=padStart(e.c.minute),o===`minute`)break;s&&(c+=`:`,c+=padStart(e.c.second))}else{if(c+=padStart(e.c.minute),o===`minute`)break;s&&(c+=padStart(e.c.second))}if(o===`second`)break;s&&(!r||e.c.millisecond!==0)&&(c+=`.`,c+=padStart(e.c.millisecond,3))}return i&&(e.isOffsetFixed&&e.offset===0&&!a?c+=`Z`:e.o<0?(c+=`-`,c+=padStart(Math.trunc(-e.o/60)),c+=`:`,c+=padStart(Math.trunc(-e.o%60))):(c+=`+`,c+=padStart(Math.trunc(e.o/60)),c+=`:`,c+=padStart(Math.trunc(e.o%60)))),a&&(c+=`[`+e.zone.ianaName+`]`),c}let At={month:1,day:1,hour:0,minute:0,second:0,millisecond:0},jt={weekNumber:1,weekday:1,hour:0,minute:0,second:0,millisecond:0},Mt={ordinal:1,hour:0,minute:0,second:0,millisecond:0},N=[`year`,`month`,`day`,`hour`,`minute`,`second`,`millisecond`],P=[`weekYear`,`weekNumber`,`weekday`,`hour`,`minute`,`second`,`millisecond`],F=[`year`,`ordinal`,`hour`,`minute`,`second`,`millisecond`];function normalizeUnit(e){let t={year:`year`,years:`year`,month:`month`,months:`month`,day:`day`,days:`day`,hour:`hour`,hours:`hour`,minute:`minute`,minutes:`minute`,quarter:`quarter`,quarters:`quarter`,second:`second`,seconds:`second`,millisecond:`millisecond`,milliseconds:`millisecond`,weekday:`weekday`,weekdays:`weekday`,weeknumber:`weekNumber`,weeksnumber:`weekNumber`,weeknumbers:`weekNumber`,weekyear:`weekYear`,weekyears:`weekYear`,ordinal:`ordinal`}[e.toLowerCase()];if(!t)throw new InvalidUnitError(e);return t}function normalizeUnitWithLocalWeeks(e){switch(e.toLowerCase()){case`localweekday`:case`localweekdays`:return`localWeekday`;case`localweeknumber`:case`localweeknumbers`:return`localWeekNumber`;case`localweekyear`:case`localweekyears`:return`localWeekYear`;default:return normalizeUnit(e)}}function guessOffsetForZone(e){if(Nt===void 0&&(Nt=Settings.now()),e.type!==`iana`)return e.offset(Nt);let t=e.name,n=Pt.get(t);return n===void 0&&(n=e.offset(Nt),Pt.set(t,n)),n}function quickDT(e,t){let n=normalizeZone(t.zone,Settings.defaultZone);if(!n.isValid)return I.invalid(unsupportedZone(n));let r=E.fromObject(t),i,a;if(isUndefined(e.year))i=Settings.now();else{for(let t of N)isUndefined(e[t])&&(e[t]=At[t]);let t=hasInvalidGregorianData(e)||hasInvalidTimeData(e);if(t)return I.invalid(t);let r=guessOffsetForZone(n);[i,a]=objToTS(e,r,n)}return new I({ts:i,zone:n,loc:r,o:a})}function diffRelative(e,t,n){let r=isUndefined(n.round)?!0:n.round,i=isUndefined(n.rounding)?`trunc`:n.rounding,format=(e,a)=>(e=roundTo(e,r||n.calendary?0:2,n.calendary?`round`:i),t.loc.clone(n).relFormatter(n).format(e,a)),differ=r=>n.calendary?t.hasSame(e,r)?0:t.startOf(r).diff(e.startOf(r),r).get(r):t.diff(e,r).get(r);if(n.unit)return format(differ(n.unit),n.unit);for(let e of n.units){let t=differ(e);if(Math.abs(t)>=1)return format(t,e)}return format(e>t?-0:0,n.units[n.units.length-1])}function lastOpts(e){let t={},n;return e.length>0&&typeof e[e.length-1]==`object`?(t=e[e.length-1],n=Array.from(e).slice(0,e.length-1)):n=Array.from(e),[t,n]}let Nt,Pt=/* @__PURE__ */ new Map;var I=class DateTime{constructor(e){let t=e.zone||Settings.defaultZone,n=e.invalid||(Number.isNaN(e.ts)?new Invalid(`invalid input`):null)||(t.isValid?null:unsupportedZone(t));this.ts=isUndefined(e.ts)?Settings.now():e.ts;let r=null,i=null;if(!n){if(e.old&&e.old.ts===this.ts&&e.old.zone.equals(t))[r,i]=[e.old.c,e.old.o];else{let a=isNumber(e.o)&&!e.old?e.o:t.offset(this.ts);r=tsToObj(this.ts,a),n=Number.isNaN(r.year)?new Invalid(`invalid input`):null,r=n?null:r,i=n?null:a}}this._zone=t,this.loc=e.loc||E.create(),this.invalid=n,this.weekData=null,this.localWeekData=null,this.c=r,this.o=i,this.isLuxonDateTime=!0}static now(){return new DateTime({})}static local(){let[e,t]=lastOpts(arguments),[n,r,i,a,o,s,c]=t;return quickDT({year:n,month:r,day:i,hour:a,minute:o,second:s,millisecond:c},e)}static utc(){let[e,t]=lastOpts(arguments),[n,r,i,a,o,s,c]=t;return e.zone=he.utcInstance,quickDT({year:n,month:r,day:i,hour:a,minute:o,second:s,millisecond:c},e)}static fromJSDate(e,t={}){let n=isDate(e)?e.valueOf():NaN;if(Number.isNaN(n))return DateTime.invalid(`invalid input`);let r=normalizeZone(t.zone,Settings.defaultZone);return r.isValid?new DateTime({ts:n,zone:r,loc:E.fromObject(t)}):DateTime.invalid(unsupportedZone(r))}static fromMillis(e,t={}){if(!isNumber(e))throw new InvalidArgumentError(`fromMillis requires a numerical input, but received a ${typeof e} with value ${e}`);return e<-864e13||e>864e13?DateTime.invalid(`Timestamp out of range`):new DateTime({ts:e,zone:normalizeZone(t.zone,Settings.defaultZone),loc:E.fromObject(t)})}static fromSeconds(e,t={}){if(isNumber(e))return new DateTime({ts:e*1e3,zone:normalizeZone(t.zone,Settings.defaultZone),loc:E.fromObject(t)});throw new InvalidArgumentError(`fromSeconds requires a numerical input`)}static fromObject(e,t={}){e||={};let n=normalizeZone(t.zone,Settings.defaultZone);if(!n.isValid)return DateTime.invalid(unsupportedZone(n));let r=E.fromObject(t),i=normalizeObject(e,normalizeUnitWithLocalWeeks),{minDaysInFirstWeek:a,startOfWeek:o}=usesLocalWeekValues(i,r),s=Settings.now(),c=isUndefined(t.specificOffset)?n.offset(s):t.specificOffset,l=!isUndefined(i.ordinal),u=!isUndefined(i.year),d=!isUndefined(i.month)||!isUndefined(i.day),f=u||d,p=i.weekYear||i.weekNumber;if((f||l)&&p)throw new ConflictingSpecificationError(`Can't mix weekYear/weekNumber units with year/month/day or ordinals`);if(d&&l)throw new ConflictingSpecificationError(`Can't mix ordinal dates with month/day`);let m=p||i.weekday&&!f,h,g,_=tsToObj(s,c);m?(h=P,g=jt,_=gregorianToWeek(_,a,o)):l?(h=F,g=Mt,_=gregorianToOrdinal(_)):(h=N,g=At);let v=!1;for(let e of h){let t=i[e];isUndefined(t)?i[e]=v?g[e]:_[e]:v=!0}let y=(m?hasInvalidWeekData(i,a,o):l?hasInvalidOrdinalData(i):hasInvalidGregorianData(i))||hasInvalidTimeData(i);if(y)return DateTime.invalid(y);let[b,x]=objToTS(m?weekToGregorian(i,a,o):l?ordinalToGregorian(i):i,c,n),S=new DateTime({ts:b,zone:n,o:x,loc:r});return i.weekday&&f&&e.weekday!==S.weekday?DateTime.invalid(`mismatched weekday`,`you can't specify both a weekday of ${i.weekday} and a date of ${S.toISO()}`):S.isValid?S:DateTime.invalid(S.invalid)}static fromISO(e,t={}){let[n,r]=parseISODate(e);return parseDataToDateTime(n,r,t,`ISO 8601`,e)}static fromRFC2822(e,t={}){let[n,r]=parseRFC2822Date(e);return parseDataToDateTime(n,r,t,`RFC 2822`,e)}static fromHTTP(e,t={}){let[n,r]=parseHTTPDate(e);return parseDataToDateTime(n,r,t,`HTTP`,t)}static fromFormat(e,t,n={}){if(isUndefined(e)||isUndefined(t))throw new InvalidArgumentError(`fromFormat requires an input string and a format`);let{locale:r=null,numberingSystem:i=null}=n,[a,o,s,c]=parseFromTokens(E.fromOpts({locale:r,numberingSystem:i,defaultToEN:!0}),e,t);return c?DateTime.invalid(c):parseDataToDateTime(a,o,n,`format ${t}`,e,s)}static fromString(e,t,n={}){return DateTime.fromFormat(e,t,n)}static fromSQL(e,t={}){let[n,r]=parseSQL(e);return parseDataToDateTime(n,r,t,`SQL`,e)}static invalid(e,t=null){if(!e)throw new InvalidArgumentError(`need to specify a reason the DateTime is invalid`);let n=e instanceof Invalid?e:new Invalid(e,t);if(Settings.throwOnInvalid)throw new InvalidDateTimeError(n);return new DateTime({invalid:n})}static isDateTime(e){return e&&e.isLuxonDateTime||!1}static parseFormatForOpts(e,t={}){let n=formatOptsToTokens(e,E.fromObject(t));return n?n.map(e=>e?e.val:null).join(``):null}static expandFormat(e,t={}){return expandMacroTokens(D.parseFormat(e),E.fromObject(t)).map(e=>e.val).join(``)}static resetCache(){Nt=void 0,Pt.clear()}get(e){return this[e]}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}get outputCalendar(){return this.isValid?this.loc.outputCalendar:null}get zone(){return this._zone}get zoneName(){return this.isValid?this.zone.name:null}get year(){return this.isValid?this.c.year:NaN}get quarter(){return this.isValid?Math.ceil(this.c.month/3):NaN}get month(){return this.isValid?this.c.month:NaN}get day(){return this.isValid?this.c.day:NaN}get hour(){return this.isValid?this.c.hour:NaN}get minute(){return this.isValid?this.c.minute:NaN}get second(){return this.isValid?this.c.second:NaN}get millisecond(){return this.isValid?this.c.millisecond:NaN}get weekYear(){return this.isValid?possiblyCachedWeekData(this).weekYear:NaN}get weekNumber(){return this.isValid?possiblyCachedWeekData(this).weekNumber:NaN}get weekday(){return this.isValid?possiblyCachedWeekData(this).weekday:NaN}get isWeekend(){return this.isValid&&this.loc.getWeekendDays().includes(this.weekday)}get localWeekday(){return this.isValid?possiblyCachedLocalWeekData(this).weekday:NaN}get localWeekNumber(){return this.isValid?possiblyCachedLocalWeekData(this).weekNumber:NaN}get localWeekYear(){return this.isValid?possiblyCachedLocalWeekData(this).weekYear:NaN}get ordinal(){return this.isValid?gregorianToOrdinal(this.c).ordinal:NaN}get monthShort(){return this.isValid?Info.months(`short`,{locObj:this.loc})[this.month-1]:null}get monthLong(){return this.isValid?Info.months(`long`,{locObj:this.loc})[this.month-1]:null}get weekdayShort(){return this.isValid?Info.weekdays(`short`,{locObj:this.loc})[this.weekday-1]:null}get weekdayLong(){return this.isValid?Info.weekdays(`long`,{locObj:this.loc})[this.weekday-1]:null}get offset(){return this.isValid?+this.o:NaN}get offsetNameShort(){return this.isValid?this.zone.offsetName(this.ts,{format:`short`,locale:this.locale}):null}get offsetNameLong(){return this.isValid?this.zone.offsetName(this.ts,{format:`long`,locale:this.locale}):null}get isOffsetFixed(){return this.isValid?this.zone.isUniversal:null}get isInDST(){return this.isOffsetFixed?!1:this.offset>this.set({month:1,day:1}).offset||this.offset>this.set({month:5}).offset}getPossibleOffsets(){if(!this.isValid||this.isOffsetFixed)return[this];let e=864e5,t=6e4,n=objToLocalTS(this.c),r=this.zone.offset(n-e),i=this.zone.offset(n+e),a=this.zone.offset(n-r*t),o=this.zone.offset(n-i*t);if(a===o)return[this];let s=n-a*t,c=n-o*t,l=tsToObj(s,a),u=tsToObj(c,o);return l.hour===u.hour&&l.minute===u.minute&&l.second===u.second&&l.millisecond===u.millisecond?[clone(this,{ts:s}),clone(this,{ts:c})]:[this]}get isInLeapYear(){return isLeapYear(this.year)}get daysInMonth(){return daysInMonth(this.year,this.month)}get daysInYear(){return this.isValid?daysInYear(this.year):NaN}get weeksInWeekYear(){return this.isValid?weeksInWeekYear(this.weekYear):NaN}get weeksInLocalWeekYear(){return this.isValid?weeksInWeekYear(this.localWeekYear,this.loc.getMinDaysInFirstWeek(),this.loc.getStartOfWeek()):NaN}resolvedLocaleOptions(e={}){let{locale:t,numberingSystem:n,calendar:r}=D.create(this.loc.clone(e),e).resolvedOptions(this);return{locale:t,numberingSystem:n,outputCalendar:r}}toUTC(e=0,t={}){return this.setZone(he.instance(e),t)}toLocal(){return this.setZone(Settings.defaultZone)}setZone(e,{keepLocalTime:t=!1,keepCalendarTime:n=!1}={}){if(e=normalizeZone(e,Settings.defaultZone),e.equals(this.zone))return this;if(e.isValid){let r=this.ts;if(t||n){let t=e.offset(this.ts),n=this.toObject();[r]=objToTS(n,t,e)}return clone(this,{ts:r,zone:e})}return DateTime.invalid(unsupportedZone(e))}reconfigure({locale:e,numberingSystem:t,outputCalendar:n}={}){let r=this.loc.clone({locale:e,numberingSystem:t,outputCalendar:n});return clone(this,{loc:r})}setLocale(e){return this.reconfigure({locale:e})}set(e){if(!this.isValid)return this;let t=normalizeObject(e,normalizeUnitWithLocalWeeks),{minDaysInFirstWeek:n,startOfWeek:r}=usesLocalWeekValues(t,this.loc),i=!isUndefined(t.weekYear)||!isUndefined(t.weekNumber)||!isUndefined(t.weekday),a=!isUndefined(t.ordinal),o=!isUndefined(t.year),s=!isUndefined(t.month)||!isUndefined(t.day),c=o||s,l=t.weekYear||t.weekNumber;if((c||a)&&l)throw new ConflictingSpecificationError(`Can't mix weekYear/weekNumber units with year/month/day or ordinals`);if(s&&a)throw new ConflictingSpecificationError(`Can't mix ordinal dates with month/day`);let u;i?u=weekToGregorian({...gregorianToWeek(this.c,n,r),...t},n,r):isUndefined(t.ordinal)?(u={...this.toObject(),...t},isUndefined(t.day)&&(u.day=Math.min(daysInMonth(u.year,u.month),u.day))):u=ordinalToGregorian({...gregorianToOrdinal(this.c),...t});let[d,f]=objToTS(u,this.o,this.zone);return clone(this,{ts:d,o:f})}plus(e){if(!this.isValid)return this;let t=M.fromDurationLike(e);return clone(this,adjustTime(this,t))}minus(e){if(!this.isValid)return this;let t=M.fromDurationLike(e).negate();return clone(this,adjustTime(this,t))}startOf(e,{useLocaleWeeks:t=!1}={}){if(!this.isValid)return this;let n={},r=M.normalizeUnit(e);switch(r){case`years`:n.month=1;case`quarters`:case`months`:n.day=1;case`weeks`:case`days`:n.hour=0;case`hours`:n.minute=0;case`minutes`:n.second=0;case`seconds`:n.millisecond=0}if(r===`weeks`){if(t){let e=this.loc.getStartOfWeek(),{weekday:t}=this;t<e&&(n.weekNumber=this.weekNumber-1),n.weekday=e}else n.weekday=1}return r===`quarters`&&(n.month=(Math.ceil(this.month/3)-1)*3+1),this.set(n)}endOf(e,t){return this.isValid?this.plus({[e]:1}).startOf(e,t).minus(1):this}toFormat(e,t={}){return this.isValid?D.create(this.loc.redefaultToEN(t)).formatDateTimeFromString(this,e):kt}toLocaleString(e=i,t={}){return this.isValid?D.create(this.loc.clone(t),e).formatDateTime(this):kt}toLocaleParts(e={}){return this.isValid?D.create(this.loc.clone(e),e).formatDateTimeParts(this):[]}toISO({format:e=`extended`,suppressSeconds:t=!1,suppressMilliseconds:n=!1,includeOffset:r=!0,extendedZone:i=!1,precision:a=`milliseconds`}={}){if(!this.isValid)return null;a=normalizeUnit(a);let o=e===`extended`,s=toISODate(this,o,a);return N.indexOf(a)>=3&&(s+=`T`),s+=toISOTime(this,o,t,n,r,i,a),s}toISODate({format:e=`extended`,precision:t=`day`}={}){return this.isValid?toISODate(this,e===`extended`,normalizeUnit(t)):null}toISOWeekDate(){return toTechFormat(this,`kkkk-'W'WW-c`)}toISOTime({suppressMilliseconds:e=!1,suppressSeconds:t=!1,includeOffset:n=!0,includePrefix:r=!1,extendedZone:i=!1,format:a=`extended`,precision:o=`milliseconds`}={}){return this.isValid?(o=normalizeUnit(o),(r&&N.indexOf(o)>=3?`T`:``)+toISOTime(this,a===`extended`,t,e,n,i,o)):null}toRFC2822(){return toTechFormat(this,`EEE, dd LLL yyyy HH:mm:ss ZZZ`,!1)}toHTTP(){return toTechFormat(this.toUTC(),`EEE, dd LLL yyyy HH:mm:ss 'GMT'`)}toSQLDate(){return this.isValid?toISODate(this,!0):null}toSQLTime({includeOffset:e=!0,includeZone:t=!1,includeOffsetSpace:n=!0}={}){let r=`HH:mm:ss.SSS`;return(t||e)&&(n&&(r+=` `),t?r+=`z`:e&&(r+=`ZZ`)),toTechFormat(this,r,!0)}toSQL(e={}){return this.isValid?`${this.toSQLDate()} ${this.toSQLTime(e)}`:null}toString(){return this.isValid?this.toISO():kt}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`DateTime { ts: ${this.toISO()}, zone: ${this.zone.name}, locale: ${this.locale} }`:`DateTime { Invalid, reason: ${this.invalidReason} }`}valueOf(){return this.toMillis()}toMillis(){return this.isValid?this.ts:NaN}toSeconds(){return this.isValid?this.ts/1e3:NaN}toUnixInteger(){return this.isValid?Math.floor(this.ts/1e3):NaN}toJSON(){return this.toISO()}toBSON(){return this.toJSDate()}toObject(e={}){if(!this.isValid)return{};let t={...this.c};return e.includeConfig&&(t.outputCalendar=this.outputCalendar,t.numberingSystem=this.loc.numberingSystem,t.locale=this.loc.locale),t}toJSDate(){return new Date(this.isValid?this.ts:NaN)}diff(e,t=`milliseconds`,n={}){if(!this.isValid||!e.isValid)return M.invalid(`created by diffing an invalid DateTime`);let r={locale:this.locale,numberingSystem:this.numberingSystem,...n},i=maybeArray(t).map(M.normalizeUnit),a=e.valueOf()>this.valueOf(),o=diff(a?this:e,a?e:this,i,r);return a?o.negate():o}diffNow(e=`milliseconds`,t={}){return this.diff(DateTime.now(),e,t)}until(e){return this.isValid?wt.fromDateTimes(this,e):this}hasSame(e,t,n){if(!this.isValid)return!1;let r=e.valueOf(),i=this.setZone(e.zone,{keepLocalTime:!0});return i.startOf(t,n)<=r&&r<=i.endOf(t,n)}equals(e){return this.isValid&&e.isValid&&this.valueOf()===e.valueOf()&&this.zone.equals(e.zone)&&this.loc.equals(e.loc)}toRelative(e={}){if(!this.isValid)return null;let t=e.base||DateTime.fromObject({},{zone:this.zone}),n=e.padding?this<t?-e.padding:e.padding:0,r=[`years`,`months`,`days`,`hours`,`minutes`,`seconds`],i=e.unit;return Array.isArray(e.unit)&&(r=e.unit,i=void 0),diffRelative(t,this.plus(n),{...e,numeric:`always`,units:r,unit:i})}toRelativeCalendar(e={}){return this.isValid?diffRelative(e.base||DateTime.fromObject({},{zone:this.zone}),this,{...e,numeric:`auto`,units:[`years`,`months`,`days`],calendary:!0}):null}static min(...e){if(!e.every(DateTime.isDateTime))throw new InvalidArgumentError(`min requires all arguments be DateTimes`);return bestBy(e,e=>e.valueOf(),Math.min)}static max(...e){if(!e.every(DateTime.isDateTime))throw new InvalidArgumentError(`max requires all arguments be DateTimes`);return bestBy(e,e=>e.valueOf(),Math.max)}static fromFormatExplain(e,t,n={}){let{locale:r=null,numberingSystem:i=null}=n;return explainFromTokens(E.fromOpts({locale:r,numberingSystem:i,defaultToEN:!0}),e,t)}static fromStringExplain(e,t,n={}){return DateTime.fromFormatExplain(e,t,n)}static buildFormatParser(e,t={}){let{locale:n=null,numberingSystem:r=null}=t;return new TokenParser(E.fromOpts({locale:n,numberingSystem:r,defaultToEN:!0}),e)}static fromFormatParser(e,t,n={}){if(isUndefined(e)||isUndefined(t))throw new InvalidArgumentError(`fromFormatParser requires an input string and a format parser`);let{locale:r=null,numberingSystem:i=null}=n,a=E.fromOpts({locale:r,numberingSystem:i,defaultToEN:!0});if(!a.equals(t.locale))throw new InvalidArgumentError(`fromFormatParser called with a locale of ${a}, but the format parser was created for ${t.locale}`);let{result:o,zone:s,specificOffset:c,invalidReason:l}=t.explainFromTokens(e);return l?DateTime.invalid(l):parseDataToDateTime(o,s,n,`format ${t.format}`,e,c)}static get DATE_SHORT(){return i}static get DATE_MED(){return a}static get DATE_MED_WITH_WEEKDAY(){return o}static get DATE_FULL(){return s}static get DATE_HUGE(){return c}static get TIME_SIMPLE(){return l}static get TIME_WITH_SECONDS(){return u}static get TIME_WITH_SHORT_OFFSET(){return d}static get TIME_WITH_LONG_OFFSET(){return f}static get TIME_24_SIMPLE(){return p}static get TIME_24_WITH_SECONDS(){return m}static get TIME_24_WITH_SHORT_OFFSET(){return h}static get TIME_24_WITH_LONG_OFFSET(){return g}static get DATETIME_SHORT(){return _}static get DATETIME_SHORT_WITH_SECONDS(){return v}static get DATETIME_MED(){return y}static get DATETIME_MED_WITH_SECONDS(){return b}static get DATETIME_MED_WITH_WEEKDAY(){return x}static get DATETIME_FULL(){return S}static get DATETIME_FULL_WITH_SECONDS(){return C}static get DATETIME_HUGE(){return w}static get DATETIME_HUGE_WITH_SECONDS(){return ee}};function friendlyDateTime(e){if(I.isDateTime(e))return e;if(e&&e.valueOf&&isNumber(e.valueOf()))return I.fromJSDate(e);if(e&&typeof e==`object`)return I.fromObject(e);throw new InvalidArgumentError(`Unknown datetime argument: ${e}, of type ${typeof e}`)}e.DateTime=I,e.Duration=M,e.FixedOffsetZone=he,e.IANAZone=ae,e.Info=Info,e.Interval=wt,e.InvalidZone=InvalidZone,e.Settings=Settings,e.SystemZone=ne,e.VERSION=`3.7.2`,e.Zone=Zone})),fi=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronDate=e.DAYS_IN_MONTH=e.DateMathOp=e.TimeUnit=void 0;let t=di();var n;(function(e){e.Second=`Second`,e.Minute=`Minute`,e.Hour=`Hour`,e.Day=`Day`,e.Month=`Month`,e.Year=`Year`})(n||(e.TimeUnit=n={}));var r;(function(e){e.Add=`Add`,e.Subtract=`Subtract`})(r||(e.DateMathOp=r={})),e.DAYS_IN_MONTH=Object.freeze([31,29,31,30,31,30,31,31,30,31,30,31]);var i=class CronDate{#e;#t=null;#n=null;#r=null;constructor(e,n){let r={zone:n};if(!e&&e!==0?this.#e=t.DateTime.local():e instanceof CronDate?(this.#e=e.#e,this.#t=e.#t,this.#n=e.#n,this.#r=e.#r):e instanceof Date?this.#e=t.DateTime.fromJSDate(e,r):typeof e==`number`?this.#e=t.DateTime.fromMillis(e,r):(this.#e=t.DateTime.fromISO(e,r),this.#e.isValid||(this.#e=t.DateTime.fromRFC2822(e,r)),this.#e.isValid||(this.#e=t.DateTime.fromSQL(e,r)),this.#e.isValid||(this.#e=t.DateTime.fromFormat(e,`EEE, d MMM yyyy HH:mm:ss`,r)),this.#e.isValid||(this.#e=t.DateTime.fromHTTP(e,r))),!this.#e.isValid)throw Error(`CronDate: unhandled timestamp: ${e}`);n&&n!==this.#e.zoneName&&(this.#e=this.#e.setZone(n))}static#i(e){return e%4==0&&e%100!=0||e%400==0}get dstStart(){return this.#t}get dstStartLandingHour(){return this.#n}clearDstStart(){this.#t=null,this.#n=null}get dstEnd(){return this.#r}set dstEnd(e){this.#r=e}addYear(){this.#e=this.#e.plus({years:1})}addMonth(){this.#e=this.#e.plus({months:1}).startOf(`month`)}addDay(){this.#e=this.#e.plus({days:1}).startOf(`day`)}addHour(){this.#e=this.#e.plus({hours:1}).startOf(`hour`)}addMinute(){this.#e=this.#e.plus({minutes:1}).startOf(`minute`)}addSecond(){this.#e=this.#e.plus({seconds:1})}subtractYear(){this.#e=this.#e.minus({years:1})}subtractMonth(){this.#e=this.#e.minus({months:1}).endOf(`month`).startOf(`second`)}subtractDay(){this.#e=this.#e.minus({days:1}).endOf(`day`).startOf(`second`)}subtractHour(){this.#e=this.#e.minus({hours:1}).endOf(`hour`).startOf(`second`)}subtractMinute(){this.#e=this.#e.minus({minutes:1}).endOf(`minute`).startOf(`second`)}subtractSecond(){this.#e=this.#e.minus({seconds:1})}addUnit(e){switch(e){case n.Year:return this.addYear();case n.Month:return this.addMonth();case n.Day:return this.addDay();case n.Hour:return this.addHour();case n.Minute:return this.addMinute();case n.Second:return this.addSecond()}}subtractUnit(e){switch(e){case n.Year:return this.subtractYear();case n.Month:return this.subtractMonth();case n.Day:return this.subtractDay();case n.Hour:return this.subtractHour();case n.Minute:return this.subtractMinute();case n.Second:return this.subtractSecond()}}invokeDateOperation(e,t){if(e===r.Add)this.addUnit(t);else if(e===r.Subtract)this.subtractUnit(t);else
/* istanbul ignore next - this would only happen if an end user call the handleMathOp with an invalid verb */
throw Error(`Invalid verb: ${e}`)}getDate(){return this.#e.day}getFullYear(){return this.#e.year}getDay(){let e=this.#e.weekday;return e===7?0:e}getMonth(){return this.#e.month-1}getHours(){return this.#e.hour}getMinutes(){return this.#e.minute}getSeconds(){return this.#e.second}getMilliseconds(){return this.#e.millisecond}getUTCOffset(){return this.#e.offset}setStartOfDay(){this.#e=this.#e.startOf(`day`)}setEndOfDay(){this.#e=this.#e.endOf(`day`)}getTime(){return this.#e.valueOf()}getUTCDate(){return this.#a().day}getUTCFullYear(){return this.#a().year}getUTCDay(){let e=this.#a().weekday;return e===7?0:e}getUTCMonth(){return this.#a().month-1}getUTCHours(){return this.#a().hour}getUTCMinutes(){return this.#a().minute}getUTCSeconds(){return this.#a().second}toISOString(){return this.#e.toUTC().toISO()}toJSON(){return this.#e.toJSON()}setDate(e){this.#e=this.#e.set({day:e})}setFullYear(e){this.#e=this.#e.set({year:e})}setDay(e){this.#e=this.#e.set({weekday:e})}setMonth(e){this.#e=this.#e.set({month:e+1})}setHours(e){this.#e=this.#e.set({hour:e})}setMinutes(e){this.#e=this.#e.set({minute:e})}setSeconds(e){this.#e=this.#e.set({second:e})}setMilliseconds(e){this.#e=this.#e.set({millisecond:e})}toString(){return this.toDate().toString()}toDate(){return this.#e.toJSDate()}isLastDayOfMonth(){let{day:t,month:n}=this.#e;if(n===2){let r=CronDate.#i(this.#e.year);return t===e.DAYS_IN_MONTH[n-1]-+!r}return t===e.DAYS_IN_MONTH[n-1]}isLastWeekdayOfMonth(){let{day:t,month:n}=this.#e,r;return r=n===2?e.DAYS_IN_MONTH[n-1]-+!CronDate.#i(this.#e.year):e.DAYS_IN_MONTH[n-1],t>r-7}applyDateOperation(e,t,i){if(t===n.Month||t===n.Day){this.invokeDateOperation(e,t);return}let a=this.getHours(),o=this.getUTCOffset();this.invokeDateOperation(e,t);let s=this.getHours(),c=(s-a+24)%24;e===r.Add&&this.getUTCOffset()>o&&c>=2?i!==24&&(this.#t=(a+1)%24,this.#n=s):c===0&&this.getMinutes()===0&&this.getSeconds()===0&&i!==24&&(this.dstEnd=s)}#a(){return this.#e.toUTC()}};e.CronDate=i,e.default=i})),pi=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronMonth=void 0;let t=fi(),n=ui(),r=Object.freeze([]);var CronMonth=class extends n.CronField{static get min(){return 1}static get max(){return 12}static get chars(){return r}static get daysInMonth(){return t.DAYS_IN_MONTH}constructor(e,t){super(e,t),this.validate()}get values(){return super.values}};e.CronMonth=CronMonth})),mi=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronDayOfMonth=void 0;let t=ui(),n=pi(),r=Object.freeze([`L`]);e.CronDayOfMonth=class CronDayOfMonth extends t.CronField{static fromMonth(e,t,r){if(e.length!==1)return new CronDayOfMonth(t,r);let i=n.CronMonth.daysInMonth[e[0]-1],a=t.filter(e=>typeof e!=`number`||e<=i);return new CronDayOfMonth(a.length>0?a:t,r)}static get min(){return 1}static get max(){return 31}static get chars(){return r}static get validChars(){return/^[?,*\dLH/-]+$|^.*H\(\d+-\d+\)\/\d+.*$|^.*H\(\d+-\d+\).*$|^.*H\/\d+.*$/}constructor(e,t){super(e,t),this.validate()}get values(){return super.values}}})),hi=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronDayOfWeek=void 0;let t=ui(),n=Object.freeze([`L`]);var CronDayOfWeek=class extends t.CronField{static get min(){return 0}static get max(){return 7}static get chars(){return n}static get validChars(){return/^[?,*\dLH#/-]+$|^.*H\(\d+-\d+\)\/\d+.*$|^.*H\(\d+-\d+\).*$|^.*H\/\d+.*$/}constructor(e,t){if(super(e,t),this.validate(),this.values.some(e=>e===`L`))throw Error(`${this.constructor.name} Validation error, unexpected standalone L`)}get values(){return super.values}get nthDay(){return this.options.nthDayOfWeek??0}};e.CronDayOfWeek=CronDayOfWeek})),gi=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronHour=void 0;let t=ui(),n=Object.freeze([]);var CronHour=class extends t.CronField{static get min(){return 0}static get max(){return 23}static get chars(){return n}constructor(e,t){super(e,t),this.validate()}get values(){return super.values}};e.CronHour=CronHour})),_i=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronMinute=void 0;let t=ui(),n=Object.freeze([]);var CronMinute=class extends t.CronField{static get min(){return 0}static get max(){return 59}static get chars(){return n}constructor(e,t){super(e,t),this.validate()}get values(){return super.values}};e.CronMinute=CronMinute})),vi=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronSecond=void 0;let t=ui(),n=Object.freeze([]);var CronSecond=class extends t.CronField{static get min(){return 0}static get max(){return 59}static get chars(){return n}constructor(e,t){super(e,t),this.validate()}get values(){return super.values}};e.CronSecond=CronSecond})),yi=/* @__PURE__ */ i(((e,t,n)=>{var r=n&&n.__createBinding||(Object.create?(function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}):(function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]})),i=n&&n.__exportStar||function(e,t){for(var n in e)n!=="default"&&!Object.prototype.hasOwnProperty.call(t,n)&&r(t,e,n)};Object.defineProperty(e,"__esModule",{value:!0}),i(li(),e),i(mi(),e),i(hi(),e),i(ui(),e),i(gi(),e),i(_i(),e),i(pi(),e),i(vi(),e)})),bi=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronFieldCollection=void 0;let t=yi();e.CronFieldCollection=class CronFieldCollection{#e;#t;#n;#r;#i;#a;static from(e,n){return new CronFieldCollection({second:this.resolveField(t.CronSecond,e.second,n.second),minute:this.resolveField(t.CronMinute,e.minute,n.minute),hour:this.resolveField(t.CronHour,e.hour,n.hour),dayOfMonth:this.resolveField(t.CronDayOfMonth,e.dayOfMonth,n.dayOfMonth),month:this.resolveField(t.CronMonth,e.month,n.month),dayOfWeek:this.resolveField(t.CronDayOfWeek,e.dayOfWeek,n.dayOfWeek)})}static resolveField(e,n,r){return r?r instanceof t.CronField?r:new e(r):n}constructor({second:e,minute:n,hour:r,dayOfMonth:i,month:a,dayOfWeek:o}){if(!e)throw Error(`Validation error, Field second is missing`);if(!n)throw Error(`Validation error, Field minute is missing`);if(!r)throw Error(`Validation error, Field hour is missing`);if(!i)throw Error(`Validation error, Field dayOfMonth is missing`);if(!a)throw Error(`Validation error, Field month is missing`);if(!o)throw Error(`Validation error, Field dayOfWeek is missing`);if(a.values.length===1&&!i.hasLastChar&&o.isWildcard&&!(parseInt(i.values[0],10)<=t.CronMonth.daysInMonth[a.values[0]-1]))throw Error(`Invalid explicit day of month definition`);this.#e=e,this.#t=n,this.#n=r,this.#i=a,this.#a=o,this.#r=i}get second(){return this.#e}get minute(){return this.#t}get hour(){return this.#n}get dayOfMonth(){return this.#r}get month(){return this.#i}get dayOfWeek(){return this.#a}static compactField(e){if(e.length===0)return[];let t=[],n;return e.forEach((e,r,i)=>{if(n===void 0){n={start:e,count:1};return}let a=i[r-1]||n.start,o=i[r+1];if(e===`L`||e===`W`)t.push(n),t.push({start:e,count:1}),n=void 0;else{if(n.step===void 0&&o!==void 0){let t=e-a;if(t<=o-e){n={...n,count:2,end:e,step:t};return}n.step=1}e-(n.end??0)===n.step?(n.count++,n.end=e):(n.count===1?t.push({start:n.start,count:1}):n.count===2?(t.push({start:n.start,count:1}),t.push({start:n.end??/* istanbul ignore next - see above */a,count:1})):t.push(n),n={start:e,count:1})}}),n&&t.push(n),t}static#o(e,n,r){let i=n.step;return i?i===1&&n.start===e.min&&n.end&&n.end>=r?(e instanceof t.CronDayOfMonth||e instanceof t.CronDayOfWeek)&&!e.isWildcard?null:e.hasQuestionMarkChar?`?`:`*`:i!==1&&n.start===e.min&&n.end&&n.end>=r-i+1?`*/${i}`:null:null}static#s(e){let t=e.step;if(t===1)return`${e.start}-${e.end}`;let n=e.start===0?e.count-1:e.count;
/* istanbul ignore if */
if(!t)throw Error(`Unexpected range step`);
/* istanbul ignore if */
if(!e.end)throw Error(`Unexpected range end`);if(t*n>e.end){let mapFn=(n,r)=>{
/* istanbul ignore if */
if(typeof e.start!=`number`)throw Error(`Unexpected range start`);return r%t===0?e.start+r:null};
/* istanbul ignore if */
if(typeof e.start!=`number`)throw Error(`Unexpected range start`);let n={length:e.end-e.start+1};return Array.from(n,mapFn).filter(e=>e!==null).join(`,`)}return`${e.start}-${e.end}/${t}`}stringifyField(e){let n=e.max,r=e.values;if(e instanceof t.CronDayOfWeek){n=6;let e=this.#a.values;r=e[e.length-1]===7?e.slice(0,-1):e}e instanceof t.CronDayOfMonth&&(n=this.#i.values.length===1?t.CronMonth.daysInMonth[this.#i.values[0]-1]:e.max);let i=CronFieldCollection.compactField(r);if(i.length===1){let t=CronFieldCollection.#o(e,i[0],n);if(t)return t}return i.map(n=>{let r=n.count===1?n.start.toString():CronFieldCollection.#s(n);return e instanceof t.CronDayOfWeek&&e.nthDay>0?`${r}#${e.nthDay}`:r}).join(`,`)}stringify(e=!1){let t=[];return e&&t.push(this.stringifyField(this.#e)),t.push(this.stringifyField(this.#t),this.stringifyField(this.#n),this.stringifyField(this.#r),this.stringifyField(this.#i),this.stringifyField(this.#a)),t.join(` `)}serialize(){return{second:this.#e.serialize(),minute:this.#t.serialize(),hour:this.#n.serialize(),dayOfMonth:this.#r.serialize(),month:this.#i.serialize(),dayOfWeek:this.#a.serialize()}}}})),xi=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronExpression=e.LOOPS_LIMIT_EXCEEDED_ERROR_MESSAGE=e.TIME_SPAN_OUT_OF_BOUNDS_ERROR_MESSAGE=void 0;let t=fi();e.TIME_SPAN_OUT_OF_BOUNDS_ERROR_MESSAGE=`Out of the time span range`,e.LOOPS_LIMIT_EXCEEDED_ERROR_MESSAGE=`Invalid expression, loop limit exceeded`;let n=1e4;var r=class CronExpression{#e;#t;#n;#r;#i;#a;#o;#s=null;#c=!1;constructor(e,n){this.#e=n,this.#t=n.tz,this.#i=n.startDate==null?null:new t.CronDate(n.startDate,this.#t),this.#a=n.endDate==null?null:new t.CronDate(n.endDate,this.#t);let r=n.currentDate??n.startDate;if(r!=null){let e=new t.CronDate(r,this.#t);this.#i&&e.getTime()<this.#i.getTime()?r=this.#i:this.#a&&e.getTime()>this.#a.getTime()&&(r=this.#a)}this.#n=new t.CronDate(r,this.#t),this.#r=this.#n,this.#o=e}get fields(){return this.#o}static fieldsToExpression(e,t){return new CronExpression(e,t||{})}static#l(e,t){return t.some(t=>t===e)}#u(e,t){return e[t?e.length-1:0]}#d(e){let n=`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`;if(this.#s===n)return this.#c;let r=new t.CronDate(e);r.setStartOfDay();let i=new t.CronDate(e);return i.setEndOfDay(),this.#s=n,this.#c=r.getUTCOffset()!==i.getUTCOffset(),this.#c}#f(e,n,r){let i=this.#o.second.values,a=e.getSeconds(),o=this.#o.second.findNearestValue(a,r);o===null?(e.applyDateOperation(n,t.TimeUnit.Minute,this.#o.hour.values.length),e.setSeconds(this.#u(i,r))):e.setSeconds(o)}#p(e,n,r){let i=this.#o.minute.values,a=this.#o.second.values,o=e.getMinutes(),s=this.#o.minute.findNearestValue(o,r);s===null?(e.applyDateOperation(n,t.TimeUnit.Hour,this.#o.hour.values.length),e.setMinutes(this.#u(i,r)),e.setSeconds(this.#u(a,r))):(e.setMinutes(s),e.setSeconds(this.#u(a,r)))}static#m(e,t){if(!t.isLastWeekdayOfMonth())return!1;let n=t.getDay();return e.some(e=>n===parseInt(e.toString().charAt(0),10)%7)}static#h(e,t){return e<=0||Math.ceil(t.getDate()/7)===e}next(){return this.#y()}prev(){return this.#y(!0)}hasNext(){let e=this.#r;try{return this.#y(),!0}catch{return!1}finally{this.#r=e}}hasPrev(){let e=this.#r;try{return this.#y(!0),!0}catch{return!1}finally{this.#r=e}}take(e){let t=[];if(e>=0)for(let n=0;n<e;n++)try{t.push(this.next())}catch{return t}else for(let n=0;n>e;n--)try{t.push(this.prev())}catch{return t}return t}reset(e){this.#r=e?new t.CronDate(e,this.#t):this.#n}stringify(e=!1){return this.#o.stringify(e)}includesDate(e){let{second:n,minute:r,hour:i,month:a}=this.#o,o=new t.CronDate(e,this.#t);return!(!n.values.includes(o.getSeconds())||!r.values.includes(o.getMinutes())||!i.values.includes(o.getHours())||!a.values.includes(o.getMonth()+1)||!this.#g(o))}toString(){
/* istanbul ignore next - should be impossible under normal use to trigger the or branch */
return this.#e.expression||this.stringify(!0)}#g(e){let t=this.#o.dayOfMonth.isWildcard,n=!t,r=this.#o.dayOfWeek.isWildcard,i=!r,a=CronExpression.#l(e.getDate(),this.#o.dayOfMonth.values)||this.#o.dayOfMonth.hasLastChar&&e.isLastDayOfMonth(),o=this.#o.dayOfWeek.nthDay,s=CronExpression.#l(e.getDay(),this.#o.dayOfWeek.values)&&CronExpression.#h(o,e)||this.#o.dayOfWeek.hasLastChar&&CronExpression.#m(this.#o.dayOfWeek.values,e);return!!(n&&i&&(a||s)||a&&!i||t&&!r&&s)}#_(e,n,r){let i=this.#o.hour.values,a=i,o=e.getHours(),s=CronExpression.#l(o,i),c=e.dstEnd===o;if(e.dstStart!==null&&e.dstStartLandingHour===o){for(let t=e.dstStart;t!==o;t=(t+1)%24)if(CronExpression.#l(t,i))return!0}if(c&&!r)return e.dstEnd=null,e.applyDateOperation(t.DateMathOp.Add,t.TimeUnit.Hour,a.length),!1;if(s)return!0;e.clearDstStart();let l=this.#o.hour.findNearestValue(o,r);if(l===null)return e.applyDateOperation(n,t.TimeUnit.Day,a.length),!1;if(this.#d(e)){let i=r?o-l:l-o;for(let o=0;o<i&&(e.applyDateOperation(n,t.TimeUnit.Hour,a.length),!(!r&&e.getHours()>=l||r&&e.getHours()<=l));o++);}else e.setHours(l);return e.setMinutes(this.#u(this.#o.minute.values,r)),e.setSeconds(this.#u(this.#o.second.values,r)),!1}#v(t){if(!this.#i&&!this.#a)return;let n=t.getTime();if(this.#i&&n<this.#i.getTime()||this.#a&&n>this.#a.getTime())throw Error(e.TIME_SPAN_OUT_OF_BOUNDS_ERROR_MESSAGE)}#y(r=!1){let i=r?t.DateMathOp.Subtract:t.DateMathOp.Add,a=new t.CronDate(this.#r),o=a.getTime();a.getMilliseconds()>0&&(a.setMilliseconds(0),r||a.applyDateOperation(t.DateMathOp.Add,t.TimeUnit.Second,this.#o.hour.values.length));let s=0;for(;++s<n;)if(this.#v(a),!CronExpression.#l(a.getMonth()+1,this.#o.month.values))a.applyDateOperation(i,t.TimeUnit.Month,this.#o.hour.values.length);else if(!this.#g(a))a.applyDateOperation(i,t.TimeUnit.Day,this.#o.hour.values.length);else if(this.#_(a,i,r)){if(!CronExpression.#l(a.getMinutes(),this.#o.minute.values))this.#p(a,i,r);else if(!CronExpression.#l(a.getSeconds(),this.#o.second.values))this.#f(a,i,r);else if(o===a.getTime())a.applyDateOperation(i,t.TimeUnit.Second,this.#o.hour.values.length);else break}if(s>=n)throw Error(e.LOOPS_LIMIT_EXCEEDED_ERROR_MESSAGE);return this.#r=a,a}[Symbol.iterator](){return{next:()=>{try{return{value:this.#y(),done:!1}}catch{return{value:void 0,done:!0}}}}}};e.CronExpression=r,e.default=r})),Si=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.seededRandom=seededRandom;function xfnv1a(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return()=>t>>>0}function mulberry32(e){return()=>{let t=e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function seededRandom(e){return mulberry32(e?xfnv1a(e)():Math.floor(Math.random()*1e10))}})),Ci=/* @__PURE__ */ i((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.CronExpressionParser=e.DayOfWeek=e.Months=e.CronUnit=e.PredefinedExpressions=void 0;let t=bi(),n=xi(),r=Si(),i=yi();var a;(function(e){e[`@yearly`]=`0 0 0 1 1 *`,e[`@annually`]=`0 0 0 1 1 *`,e[`@monthly`]=`0 0 0 1 * *`,e[`@weekly`]=`0 0 0 * * 0`,e[`@daily`]=`0 0 0 * * *`,e[`@hourly`]=`0 0 * * * *`,e[`@minutely`]=`0 * * * * *`,e[`@secondly`]=`* * * * * *`,e[`@weekdays`]=`0 0 0 * * 1-5`,e[`@weekends`]=`0 0 0 * * 0,6`})(a||(e.PredefinedExpressions=a={}));var o;(function(e){e.Second=`Second`,e.Minute=`Minute`,e.Hour=`Hour`,e.DayOfMonth=`DayOfMonth`,e.Month=`Month`,e.DayOfWeek=`DayOfWeek`})(o||(e.CronUnit=o={}));var s;(function(e){e[e.jan=1]=`jan`,e[e.feb=2]=`feb`,e[e.mar=3]=`mar`,e[e.apr=4]=`apr`,e[e.may=5]=`may`,e[e.jun=6]=`jun`,e[e.jul=7]=`jul`,e[e.aug=8]=`aug`,e[e.sep=9]=`sep`,e[e.oct=10]=`oct`,e[e.nov=11]=`nov`,e[e.dec=12]=`dec`})(s||(e.Months=s={}));var c;(function(e){e[e.sun=0]=`sun`,e[e.mon=1]=`mon`,e[e.tue=2]=`tue`,e[e.wed=3]=`wed`,e[e.thu=4]=`thu`,e[e.fri=5]=`fri`,e[e.sat=6]=`sat`})(c||(e.DayOfWeek=c={}));let l=1024;e.CronExpressionParser=class CronExpressionParser{static parse(e,s={}){let{strict:c=!1,hashSeed:l}=s,u=(0,r.seededRandom)(l);Object.hasOwn(a,e)&&(e=a[e]);let d=CronExpressionParser.#e(e,c);if(d.dayOfMonth!==`*`&&d.dayOfWeek!==`*`&&c)throw Error(`Cannot use both dayOfMonth and dayOfWeek together in strict mode!`);let f=CronExpressionParser.#t(o.Second,d.second,i.CronSecond.constraints,u,c),p=CronExpressionParser.#t(o.Minute,d.minute,i.CronMinute.constraints,u,c),m=CronExpressionParser.#t(o.Hour,d.hour,i.CronHour.constraints,u,c),h=CronExpressionParser.#t(o.Month,d.month,i.CronMonth.constraints,u,c),g=CronExpressionParser.#t(o.DayOfMonth,d.dayOfMonth,i.CronDayOfMonth.constraints,u,c),{dayOfWeek:_,nthDayOfWeek:v}=CronExpressionParser.#h(d.dayOfWeek),y=CronExpressionParser.#t(o.DayOfWeek,_,i.CronDayOfWeek.constraints,u,c),b=new t.CronFieldCollection({second:new i.CronSecond(f,{rawValue:d.second}),minute:new i.CronMinute(p,{rawValue:d.minute}),hour:new i.CronHour(m,{rawValue:d.hour}),dayOfMonth:i.CronDayOfMonth.fromMonth(h,g,{rawValue:d.dayOfMonth}),month:new i.CronMonth(h,{rawValue:d.month}),dayOfWeek:new i.CronDayOfWeek(y,{rawValue:d.dayOfWeek,nthDayOfWeek:v})});return new n.CronExpression(b,{...s,expression:e})}static#e(e,t){if(t&&!e.length)throw Error(`Invalid cron expression`);if(e||=`0 * * * * *`,e.length>l)throw Error(`Invalid cron expression, too long, expected at most ${l} characters`);let n=e.trim().split(/\s+/);if(t&&n.length<6)throw Error(`Invalid cron expression, expected 6 fields`);if(n.length>6)throw Error(`Invalid cron expression, too many fields`);let r=[`0`,`*`,`*`,`*`,`*`,`*`];n.length<r.length&&n.unshift(...r.slice(0,r.length-n.length));let[i,a,o,s,c,u]=n;return{second:i,minute:a,hour:o,dayOfMonth:s,month:c,dayOfWeek:u}}static#t(e,t,n,r,i){if(e===o.Month||e===o.DayOfWeek){let n=e===o.Month?s:c;t=t.replace(/[a-z]{3}/gi,e=>{e=e.toLowerCase();let t=n[e];if(t===void 0)throw Error(`Validation error, cannot resolve alias "${e}"`);return t.toString()})}if(!n.validChars.test(t))throw Error(`Invalid characters, got value: ${t}`);return t=this.#n(t,n),t=this.#r(t,n,r,e,i),this.#l(e,t,n)}static#n(e,t){return e.replace(/[*?]/g,t.min+`-`+t.max)}static#r(e,t,n,r,i){let a=n(),o=0;return e.replace(/H(?:\((\d+)-(\d+)\))?(?:\/(\d+))?/g,(e,n,s,c)=>{if(n&&s&&c){let e=parseInt(n,10),l=parseInt(s,10),u=parseInt(c,10);if(u<=0)throw Error(`Invalid step: ${u}, must be positive`);let d=CronExpressionParser.#o(e,l,t,r,i);return o+=Math.ceil((d.max-d.min+1)/u),CronExpressionParser.#c(r,o),CronExpressionParser.#s(a,d.min,d.max,u,r,i)}if(n&&s){let e=parseInt(n,10),o=parseInt(s,10),c=CronExpressionParser.#o(e,o,t,r,i);return String(CronExpressionParser.#i(a,c.min,c.max))}if(c){let e=parseInt(c,10);if(e<=0)throw Error(`Invalid step: ${e}, must be positive`);return o+=Math.ceil((t.max-t.min+1)/e),CronExpressionParser.#c(r,o),CronExpressionParser.#s(a,t.min,t.max,e,r,i)}return String(CronExpressionParser.#i(a,t.min,t.max))})}static#i(e,t,n){return Math.floor(e*(n-t+1))+t}static#a(e){return e.charAt(0).toLowerCase()+e.slice(1)}static#o(e,t,n,r,i){if(e>t)throw Error(`Invalid range: ${e}-${t}, min > max`);if(i&&(e<n.min||t>n.max))throw Error(`Invalid range: ${e}-${t}, outside the ${n.min}-${n.max} range of the ${CronExpressionParser.#a(r)} field`);let a=Math.max(e,n.min),o=Math.min(t,n.max);if(a>o)throw Error(`Invalid range: ${e}-${t}, no usable value in the ${CronExpressionParser.#a(r)} field`);return{min:a,max:o}}static#s(e,t,n,r,i,a){if(a&&r>n-t+1)throw Error(`Invalid step: ${r}, wider than the ${t}-${n} range of the ${CronExpressionParser.#a(i)} field`);let o=Math.floor(e*r),s=[];for(let e=Math.floor(t/r)*r+o;e<=n;e+=r)e>=t&&s.push(e);return s.length===0?String(CronExpressionParser.#i(e,t,n)):s.join(`,`)}static#c(e,t){if(t>256)throw Error(`Constraint error, too many values in ${e} field, expected at most 256`)}static#l(e,t,n){let r=[];function handleResult(t,n){if(Array.isArray(t))r.push(...t);else if(CronExpressionParser.#g(n,t))r.push(t);else{let i=parseInt(t.toString(),10);if(!(i>=n.min&&i<=n.max))throw Error(`Constraint error, got value ${t} expected range ${n.min}-${n.max}`);r.push(e===o.DayOfWeek?i%7:t)}}let i=t.split(`,`);for(let t of i){if(CronExpressionParser.#c(e,r.length),!(t.length>0))throw Error(`Invalid list value format`);handleResult(CronExpressionParser.#u(e,t,n),n)}return r}static#u(e,t,n){let r=t.split(`/`);if(r.length>2)throw Error(`Invalid repeat: ${t}`);return r.length===2?(r[0].includes(`-`)||(r[0]=`${r[0]}-${n.max}`),CronExpressionParser.#m(e,r[0],parseInt(r[1],10),n)):CronExpressionParser.#m(e,t,1,n)}static#d(e,t,n){if(!(!isNaN(e)&&!isNaN(t)&&e>=n.min&&t<=n.max))throw Error(`Constraint error, got range ${e}-${t} expected range ${n.min}-${n.max}`);if(e>t)throw Error(`Invalid range: ${e}-${t}, min(${e}) > max(${t})`)}static#f(e){if(!(!isNaN(e)&&e>0))throw Error(`Constraint error, cannot repeat at every ${e} time.`)}static#p(e,t,n,r){let i=[];e===o.DayOfWeek&&n%7==0&&(n-t)%r===0&&i.push(0);for(let e=t;e<=n;e+=r)i.indexOf(e)===-1&&i.push(e);return i}static#m(e,t,n,r){let i=t.split(`-`);if(i.length<=1)return isNaN(+t)?t:+t;if(i.length>2)throw Error(`Invalid range: ${t}`);let[a,o]=i.map(e=>parseInt(e,10));return this.#d(a,o,r),this.#f(n),this.#p(e,a,o,n)}static#h(e){let t=e.split(`#`);if(t.length<=1)return{dayOfWeek:t[0]};let n=+t[t.length-1],r=e.match(/([,\-/])/);if(r!==null)throw Error(`Constraint error, invalid dayOfWeek \`#\` and \`${r?.[0]}\` special characters are incompatible`);if(!(t.length<=2&&!isNaN(n)&&n>=1&&n<=5))throw Error(`Constraint error, invalid dayOfWeek occurrence number (#)`);return{dayOfWeek:t[0],nthDayOfWeek:n}}static#g(e,t){return e.chars.some(e=>t.toString().includes(e))}}})),wi=/* @__PURE__ */ i((t=>{Object.defineProperty(t,"__esModule",{value:!0}),t.CronFileParser=void 0;let n=Ci();t.CronFileParser=class CronFileParser{static async parseFile(t){let{readFile:n}=e(`fs/promises`),r=await n(t,`utf8`);return CronFileParser.#e(r)}static parseFileSync(t){let{readFileSync:n}=e(`fs`),r=n(t,`utf8`);return CronFileParser.#e(r)}static#e(e){let t=e.split(`
`),n={variables:{},expressions:[],errors:{}};for(let e of t){let t=e.trim();if(t.length===0||t.startsWith(`#`))continue;let r=t.match(/^([^\s=]+)\s*=\s*(.*)$/);if(r){let[,e,t]=r;Object.defineProperty(n.variables,e,{value:t.replace(/^(["'])(.*)\1$/,`$2`),enumerable:!0,writable:!0,configurable:!0})}else try{let e=CronFileParser.#t(t);n.expressions.push(e.interval)}catch(e){Object.defineProperty(n.errors,t,{value:e,enumerable:!0,writable:!0,configurable:!0})}}return n}static#t(e){let t=e.split(/\s+/),r=t[0].startsWith(`@`)?1:5;return{interval:n.CronExpressionParser.parse(t.slice(0,r).join(` `)),command:t.slice(r,t.length)}}}})),Ti=(/* @__PURE__ */ i(((e,t,n)=>{var r=n&&n.__createBinding||(Object.create?(function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}):(function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]})),i=n&&n.__exportStar||function(e,t){for(var n in e)n!=="default"&&!Object.prototype.hasOwnProperty.call(t,n)&&r(t,e,n)};Object.defineProperty(e,"__esModule",{value:!0}),e.CronFileParser=e.CronExpressionParser=e.CronExpression=e.CronFieldCollection=e.CronDate=void 0;
/* istanbul ignore file */
let a=Ci();var o=fi();Object.defineProperty(e,"CronDate",{enumerable:!0,get:function(){return o.CronDate}});var s=bi();Object.defineProperty(e,"CronFieldCollection",{enumerable:!0,get:function(){return s.CronFieldCollection}});var c=xi();Object.defineProperty(e,"CronExpression",{enumerable:!0,get:function(){return c.CronExpression}});var l=Ci();Object.defineProperty(e,"CronExpressionParser",{enumerable:!0,get:function(){return l.CronExpressionParser}});var u=wi();Object.defineProperty(e,"CronFileParser",{enumerable:!0,get:function(){return u.CronFileParser}}),i(yi(),e),e.default=a.CronExpressionParser})))(),QueueBase=class extends C{constructor(e,t,n,r=!1){if(super(),this.closed=!1,this.hasBlockingConnection=!1,this.name=e,this.backendFactory=n??getDefaultBackendFactory(),this.hasBlockingConnection=r,this.opts=Object.assign(t===void 0?{connection:{}}:{},t),!e)throw Error(`Queue name must be provided`);if(e.includes(`:`))throw Error(`Queue name cannot contain :`);this.createBackend(),this.qualifiedName=this.backend.qualifiedName,this.keys=this.backend.keys,this.toKey=e=>this.backend.toKey(e),this.backend.on(`error`,e=>this.emit(`error`,e)),this.backend.on(`close`,()=>{this.closing||this.emit(`ioredis:close`)})}waitUntilReady(){return this.backend.waitUntilReady()}getBackend(){return this.backend}createBackend(){this.backend=this.backendFactory(this.name,this.opts,{blocking:this.hasBlockingConnection})}get Job(){return si}emit(e,...t){try{return super.emit(e,...t)}catch(e){try{return super.emit(`error`,e)}catch(e){return console.error(e),!1}}}base64Name(){return Buffer.from(this.name).toString(`base64`)}clientName(e=``){return this.backend.clientName(e)}async close(){this.closing||=this.backend.close(),await this.closing,this.closed=!0}disconnect(){return this.backend.disconnect()}async checkConnectionError(e,t=wt){try{return await e()}catch(e){if(isNotConnectionError(e)&&this.emit(`error`,e),!this.closing&&t)await delay(t);else return}}trace(e,t,n,r,i){return trace(this.opts.telemetry,e,this.name,t,n,r,i)}};d();const Ei=`https://docs.bullmq.io/guide/migrations/migrate-from-v5-to-v6`;function isNumericSegment(e,t,n){if(t>=n)return!1;for(let r=t;r<n;r++){let t=e.charCodeAt(r);if(t<48||t>57)return!1}return!0}function hasLegacyRepeatableKeyShape(e){let t=e.indexOf(`:`);if(t===-1)return!1;let n=e.indexOf(`:`,t+1);if(n===-1)return!1;let r=e.indexOf(`:`,n+1);if(r===-1)return!1;let i=e.indexOf(`:`,r+1);if(i===-1||n+1<r&&!isNumericSegment(e,n+1,r))return!1;let a=i+1;return a>=e.length?!1:e.indexOf(` `,a)!==-1||isNumericSegment(e,a,e.length)}const Di=hasLegacyRepeatableKeyShape;function getLegacyRepeatableJobError(e){return/* @__PURE__ */ Error(`Legacy repeatable job metadata is not supported in BullMQ v6 (key: "${e}"). Migrate legacy repeatable jobs to Job Schedulers before upgrading. See ${Ei}`)}var JobScheduler=class extends QueueBase{constructor(e,t,n){super(e,t,n),this.repeatStrategy=t.settings&&t.settings.repeatStrategy||defaultRepeatStrategy}async upsertJobScheduler(e,t,n,r,i,{override:a,producerId:o}){let{every:s,limit:c,pattern:l,offset:d}=t;if(l&&s)throw Error(`Both .pattern and .every options are defined for this repeatable job`);if(!l&&!s)throw Error(`Either .pattern or .every options must be defined for this repeatable job`);if(t.immediately&&t.startDate)throw Error(`Both .immediately and .startDate options are defined for this repeatable job`);if(t.immediately&&t.every&&console.warn(`Using option immediately with every does not affect the job's schedule. Job will run immediately anyway.`),Object.prototype.hasOwnProperty.call(i,`debounce`))throw Error(`Debounce option has been removed. Use deduplication option instead`);let f=t.count?t.count+1:1;if(t.limit!==void 0&&f>t.limit)return;let p=Date.now(),{endDate:m}=t;if(m&&p>new Date(m).getTime())return;let h=i.prevMillis||0;p=h<p?p:h;let{immediately:g}=t,_=u(t,[`immediately`]),v,y=s&&d?d:null;if(l&&(v=await this.repeatStrategy(p,t,n),v<p&&(v=p)),v||s)return this.trace(j.PRODUCER,`add`,`${this.name}.${n}`,async(u,d)=>{let h=i.telemetry;if(d){let e=i.telemetry?.omitContext,t=i.telemetry?.metadata||!e&&d;(t||e)&&(h={metadata:t,omitContext:e})}let g=this.getNextJobOpts(v,e,Object.assign(Object.assign({},i),{repeat:_,telemetry:h}),f,y);if(a){v<p&&(v=p);let[a,d]=await this.backend.addJobScheduler(e,v,JSON.stringify(r===void 0?{}:r),i,{name:n,startDate:t.startDate?new Date(t.startDate).getTime():void 0,endDate:m?new Date(m).getTime():void 0,tz:t.tz,pattern:l,every:s,limit:c,offset:y},g,o),f=typeof d==`string`?parseInt(d,10):d,h=new this.Job(this,n,r,Object.assign(Object.assign({},g),{delay:f}),a);return h.id=a,u?.setAttributes({[A.JobSchedulerId]:e,[A.JobId]:h.id}),h}{let t=await this.backend.updateJobSchedulerNextMillis(e,v,JSON.stringify(r===void 0?{}:r),g,o);if(t){let i=new this.Job(this,n,r,g,t);return i.id=t,u?.setAttributes({[A.JobSchedulerId]:e,[A.JobId]:i.id}),i}}})}getNextJobOpts(e,t,n,r,i){let a=this.getSchedulerNextJobId({jobSchedulerId:t,nextMillis:e}),o=Date.now(),s=e+i-o,c=Object.assign(Object.assign({},n),{jobId:a,delay:s<0?0:s,timestamp:o,prevMillis:e,repeatJobKey:t});return c.repeat=Object.assign(Object.assign({},n.repeat),{offset:i,count:r,startDate:n.repeat?.startDate?new Date(n.repeat.startDate).getTime():void 0,endDate:n.repeat?.endDate?new Date(n.repeat.endDate).getTime():void 0}),c}async removeJobScheduler(e){return this.backend.removeJobScheduler(e)}async getSchedulerData(e,t){let n=await this.backend.getJobSchedulerData(e),r=this.transformSchedulerData(e,n,t);return r||await this.backend.removeJobScheduler(e),r}transformSchedulerData(e,t,n){if(t&&Object.keys(t).length>0){let r={key:e,name:t.name,next:n};return t.ic&&(r.iterationCount=parseInt(t.ic)),t.limit&&(r.limit=parseInt(t.limit)),t.startDate&&(r.startDate=parseInt(t.startDate)),t.endDate&&(r.endDate=parseInt(t.endDate)),t.tz&&(r.tz=t.tz),t.pattern&&(r.pattern=t.pattern),t.every&&(r.every=parseInt(t.every)),t.offset&&(r.offset=parseInt(t.offset)),(t.data||t.opts)&&(r.template=this.getTemplateFromJSON(t.data,t.opts)),r}if(hasLegacyRepeatableKeyShape(e))throw getLegacyRepeatableJobError(e)}async isJobScheduler(e){return this.backend.isJobScheduler(e)}async getScheduler(e){let[t,n]=await this.backend.getJobScheduler(e);return this.transformSchedulerData(e,t?array2obj(t):null,n?parseInt(n):null)}getTemplateFromJSON(e,t){let n={};return e&&(n.data=JSON.parse(e)),t&&(n.opts=si.optsFromJSON(t)),n}async getJobSchedulers(e=0,t=-1,n=!1){let r=await this.backend.getJobSchedulersRange(e,t,n),i=[];for(let e=0;e<r.length;e+=2)i.push(this.getSchedulerData(r[e],parseInt(r[e+1])));return(await Promise.all(i)).filter(e=>!!e)}async getSchedulersCount(){return this.backend.getJobSchedulersCount()}getSchedulerNextJobId({nextMillis:e,jobSchedulerId:t}){return`repeat:${t}:${e}`}};const defaultRepeatStrategy=(e,t)=>{let{pattern:n}=t,r=new Date(e),i=t.startDate&&new Date(t.startDate),a=i>r?i:r,o=Ti.CronExpressionParser.parse(n,Object.assign(Object.assign({},t),{currentDate:a}));try{return t.immediately?(/* @__PURE__ */ new Date()).getTime():o.next().getTime()}catch{}},getNextMillis=(e,t)=>{let n=t.pattern;if(n&&t.every)throw Error(`Both .pattern and .every options are defined for this repeatable job`);if(t.every)return Math.floor(e/t.every)*t.every+(t.immediately?0:t.every);let r=t.startDate&&new Date(t.startDate)>new Date(e)?new Date(t.startDate):new Date(e),i=Ti.CronExpressionParser.parse(n,Object.assign(Object.assign({},t),{currentDate:r}));try{return t.immediately?(/* @__PURE__ */ new Date()).getTime():i.next().getTime()}catch{}};var LockManager=class{constructor(e,t){this.worker=e,this.opts=t,this.trackedJobs=/* @__PURE__ */ new Map,this.closed=!1}start(){this.closed||this.opts.lockRenewTime>0&&this.startLockExtenderTimer()}async extendLocks(e){await this.worker.trace(j.INTERNAL,`extendLocks`,this.worker.name,async t=>{t?.setAttributes({[A.WorkerId]:this.opts.workerId,[A.WorkerName]:this.opts.workerName,[A.WorkerJobsToExtendLocks]:e});try{let t=e.map(e=>this.trackedJobs.get(e)?.token||``),n=await this.worker.extendJobLocks(e,t,this.opts.lockDuration);if(n.length>0){this.worker.emit(`lockRenewalFailed`,n);for(let e of n)this.worker.emit(`error`,/* @__PURE__ */ Error(`could not renew lock for job ${e}`))}let r=e.filter(e=>!n.includes(e));r.length>0&&this.worker.emit(`locksRenewed`,{count:r.length,jobIds:r})}catch(e){this.worker.emit(`error`,e)}})}startLockExtenderTimer(){clearTimeout(this.lockRenewalTimer),this.closed||(this.lockRenewalTimer=setTimeout(async()=>{let e=Date.now(),t=[];for(let n of this.trackedJobs.keys()){let{ts:r,token:i,abortController:a}=this.trackedJobs.get(n);r?r+this.opts.lockRenewTime/2<e&&(this.trackedJobs.set(n,{token:i,ts:e,abortController:a}),t.push(n)):this.trackedJobs.set(n,{token:i,ts:e,abortController:a})}t.length&&await this.extendLocks(t),this.startLockExtenderTimer()},this.opts.lockRenewTime/2))}async close(){this.closed||(this.closed=!0,this.lockRenewalTimer&&=(clearTimeout(this.lockRenewalTimer),void 0),this.trackedJobs.clear())}trackJob(e,t,n,r=!1){let i=r?new AbortController$1:void 0;return!this.closed&&e&&this.trackedJobs.set(e,{token:t,ts:n,abortController:i}),i}untrackJob(e){this.trackedJobs.delete(e)}getActiveJobCount(){return this.trackedJobs.size}isRunning(){return!this.closed&&this.lockRenewalTimer!==void 0}cancelJob(e,t){let n=this.trackedJobs.get(e);return n?.abortController?(n.abortController.abort(t),!0):!1}cancelAllJobs(e){for(let t of this.trackedJobs.values())t.abortController&&t.abortController.abort(e)}getTrackedJobIds(){return Array.from(this.trackedJobs.keys())}};d();var QueueEvents=class extends QueueBase{constructor(e,t,n){let{autorun:r=!0}=t??{},i=t&&Object.assign({},t);i&&delete i.autorun,super(e,i,n,!0),this.running=!1,this.blocking=!1,this.opts=Object.assign({blockingTimeout:1e4},this.opts),r&&this.run().catch(e=>this.emit(`error`,e))}emit(e,...t){return super.emit(e,...t)}off(e,t){return super.off(e,t),this}on(e,t){return super.on(e,t),this}once(e,t){return super.once(e,t),this}async run(){if(this.running)throw Error(`Queue Events is already running.`);try{this.running=!0,await this.backend.setName(this.clientName(`:qe`)),await this.consumeEvents()}catch(e){throw this.running=!1,e}}async consumeEvents(){let e=this.opts,t=e.lastEventId||`$`;for(;!this.closing;){this.blocking=!0;let n=await this.checkConnectionError(()=>this.backend.readEvents(t,e.blockingTimeout));if(this.blocking=!1,n){let e=n[0][1];for(let n=0;n<e.length;n++){t=e[n][0];let r=array2obj(e[n][1]);switch(r.event){case`progress`:r.data=JSON.parse(r.data);break;case`completed`:r.returnvalue=JSON.parse(r.returnvalue);break;case`delayed`:r.delay=Number(r.delay)}let{event:i}=r,a=u(r,[`event`]);i===`drained`?this.emit(i,t):(this.emit(i,a,t),a.jobId&&this.emit(`${i}:${a.jobId}`,a,t))}}}}async close(){return this.closing||=(async()=>{try{await this.backend.disconnect(),await this.backend.close()}finally{this.closed=!0}})(),this.closing}};d();var QueueEventsProducer=class extends QueueBase{constructor(e,t,n){super(e,t&&Object.assign({blockingConnection:!1},t),n),t&&(this.opts=t)}async publishEvent(e,t=1e3){let{eventName:n}=e,r=u(e,[`eventName`]),i=Object.assign({event:n},r);await this.backend.publishEvent(i,t)}async close(){this.closing||=this.backend.close(),await this.closing}};d();function escapePrometheusLabelValue(e){return String(e).replace(/\\/g,`\\\\`).replace(/"/g,`\\"`).replace(/\n/g,`\\n`)}var QueueGetters=class extends QueueBase{getJob(e){return this.Job.fromId(this,e)}commandByType(e,t,n){return e.map(e=>{e=e===`waiting`?`wait`:e;let r=this.toKey(e);switch(e){case`completed`:case`failed`:case`delayed`:case`prioritized`:case`repeat`:case`waiting-children`:return n(r,t?`zcard`:`zrange`);case`active`:case`wait`:return n(r,t?`llen`:`lrange`)}})}sanitizeJobTypes(e){let t=typeof e==`string`?[e]:e;if(Array.isArray(t)&&t.length>0){let e=[...t];return[...new Set(e)]}return[`active`,`completed`,`delayed`,`failed`,`prioritized`,`waiting`,`waiting-children`]}async count(){return await this.getJobCountByTypes(`waiting`,`delayed`,`prioritized`,`waiting-children`)}async getRateLimitTtl(e){return this.backend.getRateLimitTtl(e)}async getDebounceJobId(e){return this.backend.getDeduplicationJobId(e)}async getDeduplicationJobId(e){return this.backend.getDeduplicationJobId(e)}async getGlobalConcurrency(){let e=await this.backend.getQueueMetaField(`concurrency`);return e?Number(e):null}async getGlobalRateLimit(){let[e,t]=await this.backend.getQueueMetaFields([`max`,`duration`]);return e&&t?{max:Number(e),duration:Number(t)}:null}async getJobCountByTypes(...e){let t=await this.getJobCounts(...e);return Object.values(t).reduce((e,t)=>e+t,0)}async getJobCounts(...e){let t=this.sanitizeJobTypes(e),n=await this.backend.getCounts(t),r={};return n.forEach((e,n)=>{r[t[n]]=e||0}),r}async recordJobCountsMetric(...e){let t=await this.getJobCounts(...e),n=this.opts.telemetry?.meter;if(n){let e=n.createGauge(gt.QueueJobsCount,{description:`Number of jobs in the queue by state`,unit:`{jobs}`});for(let[n,r]of Object.entries(t))e.record(r,{[A.QueueName]:this.name,[A.QueueJobsState]:n})}return t}getJobState(e){return this.backend.getState(e)}async getMeta(){let e=await this.backend.getQueueMeta(),{concurrency:t,max:n,duration:r,paused:i,"opts.maxLenEvents":a}=e,o=u(e,[`concurrency`,`max`,`duration`,`paused`,`opts.maxLenEvents`]);return t&&(o.concurrency=Number(t)),a&&(o.maxLenEvents=Number(a)),n&&(o.max=Number(n)),r&&(o.duration=Number(r)),o.paused=i===`1`,o}getCompletedCount(){return this.getJobCountByTypes(`completed`)}getFailedCount(){return this.getJobCountByTypes(`failed`)}async getDelayedCount(e){if(e===void 0)return this.getJobCountByTypes(`delayed`);if(!Number.isSafeInteger(e))throw Error(`timestamp must be a safe integer in milliseconds`);let[t]=await this.backend.getCounts([`delayed`],e);return t}getActiveCount(){return this.getJobCountByTypes(`active`)}getPrioritizedCount(){return this.getJobCountByTypes(`prioritized`)}async getCountsPerPriority(e){let t=[...new Set(e)],n=await this.backend.getCountsPerPriority(t),r={};return n.forEach((e,n)=>{r[`${t[n]}`]=e||0}),r}getWaitingCount(){return this.getJobCountByTypes(`waiting`)}getWaitingChildrenCount(){return this.getJobCountByTypes(`waiting-children`)}getWaiting(e=0,t=-1){return this.getJobs([`waiting`],e,t,!0)}getWaitingChildren(e=0,t=-1){return this.getJobs([`waiting-children`],e,t,!0)}getActive(e=0,t=-1){return this.getJobs([`active`],e,t,!0)}getDelayed(e=0,t=-1){return this.getJobs([`delayed`],e,t,!0)}getPrioritized(e=0,t=-1){return this.getJobs([`prioritized`],e,t,!0)}getCompleted(e=0,t=-1){return this.getJobs([`completed`],e,t,!1)}getFailed(e=0,t=-1){return this.getJobs([`failed`],e,t,!1)}async getDependencies(e,t,n,r){let i=this.toKey(t==`processed`?`${e}:processed`:`${e}:dependencies`),{items:a,total:o,jobs:s}=await this.backend.paginate(i,{start:n,end:r,fetchJobs:!0});return{items:a,jobs:s,total:o}}async getRanges(e,t=0,n=1,r=!1){let i=[];this.commandByType(e,!1,(e,t)=>{switch(t){case`lrange`:i.push(`lrange`);break;case`zrange`:i.push(`zrange`)}});let a=await this.backend.getRanges(e,t,n,r),o=[];return a.forEach((e,t)=>{let n=e||[];o=r&&i[t]===`lrange`?o.concat(n.reverse()):o.concat(n)}),[...new Set(o)]}async getJobs(e,t=0,n=-1,r=!1){let i=this.sanitizeJobTypes(e),a,o=this.getBackend();if(o instanceof Fn){let e=await o.getJobs(i,t,n,r),s=/* @__PURE__ */ new Set;a=e.reduce((e,t)=>{for(let[n]of t||[])s.has(n)||(s.add(n),e.push(n));return e},[])}else a=await this.getRanges(i,t,n,r);return(await Promise.all(a.map(e=>this.getJob(e)))).filter(Boolean)}async getJobLogs(e,t=0,n=-1,r=!0){return this.backend.getJobLogs(e,t,n,r)}async baseGetClients(e){try{let t=await this.backend.getClientList();return t.length>1?t.map(t=>this.parseClientList(t,e)).reduce((e,t)=>e.length>t.length?e:t,[]):this.parseClientList(t[0]??``,e)}catch(e){if(!Ct.test(e.message))throw e;return[{name:`GCP does not support client list`}]}}getWorkers(){let e=`${this.clientName()}`,t=`${this.clientName()}:w:`,matcher=n=>n&&(n===e||n.startsWith(t));return this.baseGetClients(matcher)}async getWorkersCount(){return(await this.getWorkers()).length}async getQueueEvents(){let e=`${this.clientName()}:qe`;return this.baseGetClients(t=>t===e)}async getMetrics(e,t=0,n=-1){let[r,i,a]=await this.backend.getMetrics(e,t,n);return{meta:{count:parseInt(r[0]||`0`,10),prevTS:parseInt(r[1]||`0`,10),prevCount:parseInt(r[2]||`0`,10)},data:i.map(e=>+e||0),count:a}}parseClientList(e,t){let n=e.split(/\r?\n/),r=[];return n.forEach(e=>{let n={};e.split(` `).forEach(function(e){let t=e.indexOf(`=`),r=e.substring(0,t),i=e.substring(t+1);n[r]=i});let i=n.name;t(i)&&(n.name=this.name,n.rawname=i,r.push(n))}),r}async exportPrometheusMetrics(e){let t=await this.getJobCounts(),n=[];n.push(`# HELP bullmq_job_count Number of jobs in the queue by state`),n.push(`# TYPE bullmq_job_count gauge`);let r=escapePrometheusLabelValue(this.name),i=e?Object.keys(e).reduce((t,n)=>`${t}, ${n}="${escapePrometheusLabelValue(e[n])}"`,``):``;for(let[e,a]of Object.entries(t))n.push(`bullmq_job_count{queue="${r}", state="${e}"${i}} ${a}`);let[a,o]=await Promise.all([this.getMetrics(`completed`),this.getMetrics(`failed`)]);return n.push(`# HELP bullmq_job_completed_total Total number of completed jobs`),n.push(`# TYPE bullmq_job_completed_total counter`),n.push(`bullmq_job_completed_total{queue="${r}"${i}} ${a.meta.count}`),n.push(`# HELP bullmq_job_failed_total Total number of failed jobs`),n.push(`# TYPE bullmq_job_failed_total counter`),n.push(`bullmq_job_failed_total{queue="${r}"${i}} ${o.meta.count}`),n.join(`
`)}},Queue=class extends QueueGetters{constructor(e,t,n){super(e,t,n),this.token=ue(),this.libName=`bullmq`,this.jobsOpts=t?.defaultJobOptions??{},this.queueMetaInitialized=this.waitUntilReady().then(()=>{if(!this.closing&&!t?.skipMetasUpdate)return this.backend.setQueueMeta(this.metaValues).then(()=>void 0)}).catch(e=>{})}emit(e,...t){return super.emit(e,...t)}off(e,t){return super.off(e,t),this}on(e,t){return super.on(e,t),this}once(e,t){return super.once(e,t),this}get defaultJobOptions(){return Object.assign({},this.jobsOpts)}get metaValues(){return{"opts.maxLenEvents":this.opts?.streams?.events?.maxLen??1e4,version:`${this.libName}:${Nn}`}}async getVersion(){return this.opts?.skipMetasUpdate||await this.queueMetaInitialized,await this.backend.getQueueMetaField(`version`)}get jobScheduler(){return new Promise(async e=>{this._jobScheduler||(this._jobScheduler=new JobScheduler(this.name,this.opts,()=>this.backend),this._jobScheduler.on(`error`,this.emit.bind(this,`error`))),e(this._jobScheduler)})}async setGlobalConcurrency(e){return this.backend.setQueueMeta({concurrency:e})}async setGlobalRateLimit(e,t){return this.backend.setQueueMeta({max:e,duration:t})}async removeGlobalConcurrency(){return this.backend.removeQueueMetaFields([`concurrency`])}async removeGlobalRateLimit(){return this.backend.removeQueueMetaFields([`max`,`duration`])}async add(e,t,n){return this.trace(j.PRODUCER,`add`,`${this.name}.${e}`,async(r,i)=>{if(i&&!n?.telemetry?.omitContext){let e={metadata:i};n=Object.assign(Object.assign({},n),{telemetry:e})}let a=await this.addJob(e,t,n);return r?.setAttributes({[A.JobName]:e,[A.JobId]:a.id}),a})}async addJob(e,t,n){let r=n?.jobId;if(r==`0`||r?.startsWith(`0:`))throw Error(`JobId cannot be '0' or start with '0:'`);let i=Object.assign(Object.assign(Object.assign({},this.jobsOpts),n),{jobId:r}),a=await this.Job.create(this,e,t,i);return this.emit(`waiting`,a),a}async addBulk(e){return this.trace(j.PRODUCER,`addBulk`,this.name,async(t,n)=>(t&&t.setAttributes({[A.BulkNames]:e.map(e=>e.name),[A.BulkCount]:e.length}),await this.Job.createBulk(this,e.map(e=>{let t=e.opts?.telemetry;if(n){let r=e.opts?.telemetry?.omitContext,i=e.opts?.telemetry?.metadata||!r&&n;(i||r)&&(t={metadata:i,omitContext:r})}let r=Object.assign(Object.assign(Object.assign({},this.jobsOpts),e.opts),{jobId:e.opts?.jobId,telemetry:t});return{name:e.name,data:e.data,opts:r}}))))}async upsertJobScheduler(e,t,n){if(t.endDate&&+new Date(t.endDate)<Date.now())throw Error(`End date must be greater than current timestamp`);return(await this.jobScheduler).upsertJobScheduler(e,Object.assign(Object.assign({},t),{count:void 0}),n?.name??e,n?.data??{},Object.assign(Object.assign({},this.jobsOpts),n?.opts),{override:!0})}async pause(){await this.trace(j.INTERNAL,`pause`,this.name,async()=>{await this.backend.pause(!0),this.emit(`paused`)})}async close(){await this.trace(j.INTERNAL,`close`,this.name,async()=>{await super.close()})}async rateLimit(e){await this.trace(j.INTERNAL,`rateLimit`,this.name,async t=>{t?.setAttributes({[A.QueueRateLimit]:e}),await this.backend.setRateLimit(e)})}async resume(){await this.trace(j.INTERNAL,`resume`,this.name,async()=>{await this.backend.pause(!1),this.emit(`resumed`)})}async isPaused(){return this.backend.hasQueueMetaField(`paused`)}isMaxed(){return this.backend.isMaxed()}async getJobScheduler(e){return(await this.jobScheduler).getScheduler(e)}async getJobSchedulers(e,t,n){return(await this.jobScheduler).getJobSchedulers(e,t,n)}async getJobSchedulersCount(){return(await this.jobScheduler).getSchedulersCount()}async removeJobScheduler(e){return!await(await this.jobScheduler).removeJobScheduler(e)}async removeDebounceKey(e){return this.trace(j.INTERNAL,`removeDebounceKey`,`${this.name}`,async t=>(t?.setAttributes({[A.JobKey]:e}),await this.backend.deleteDeduplicationKey(e)))}async removeDeduplicationKey(e){return this.trace(j.INTERNAL,`removeDeduplicationKey`,`${this.name}`,async t=>(t?.setAttributes({[A.DeduplicationKey]:e}),this.backend.deleteDeduplicationKey(e)))}async removeRateLimitKey(){return this.backend.removeRateLimitKey()}async remove(e,{removeChildren:t=!0}={}){return this.trace(j.INTERNAL,`remove`,this.name,async n=>{n?.setAttributes({[A.JobId]:e,[A.JobOptions]:JSON.stringify({removeChildren:t})});let r=await this.backend.remove(e,t);return r===1&&this.emit(`removed`,e),r})}async updateJobProgress(e,t){await this.trace(j.INTERNAL,`updateJobProgress`,this.name,async n=>{n?.setAttributes({[A.JobId]:e,[A.JobProgress]:JSON.stringify(t)}),await this.backend.updateProgress(e,t),this.emit(`progress`,e,t)})}async addJobLog(e,t,n){return si.addJobLog(this,e,t,n)}async drain(e=!1){await this.trace(j.INTERNAL,`drain`,this.name,async t=>{t?.setAttributes({[A.QueueDrainDelay]:e}),await this.backend.drain(e)})}async clean(e,t,n=`completed`){return this.trace(j.INTERNAL,`clean`,this.name,async r=>{let i=t||1/0,a=Math.min(1e4,i),o=Date.now()-e,s=0,c=[],l=n===`waiting`?`wait`:n;for(;s<i;){let e=await this.backend.cleanJobsByState(l,o,a);if(this.emit(`cleaned`,e,l),s+=e.length,c.push(...e),e.length<a)break}return r?.setAttributes({[A.QueueGrace]:e,[A.JobType]:n,[A.QueueCleanLimit]:i,[A.QueueCleanCount]:s}),c})}async obliterate(e){await this.trace(j.INTERNAL,`obliterate`,this.name,async()=>{await this.pause();let t=0;do t=await this.backend.obliterate(Object.assign({force:!1,count:1e3},e));while(t)})}async retryJobs(e={}){await this.trace(j.PRODUCER,`retryJobs`,this.name,async t=>{t?.setAttributes({[A.QueueOptions]:JSON.stringify(e)});let n=0;do n=await this.backend.retryFinishedJobs(e.state,e.count,e.timestamp);while(n)})}async promoteJobs(e={}){await this.trace(j.INTERNAL,`promoteJobs`,this.name,async t=>{t?.setAttributes({[A.QueueOptions]:JSON.stringify(e)});let n=0;do n=await this.backend.promoteJobs(e.count);while(n)})}async trimEvents(e){return this.trace(j.INTERNAL,`trimEvents`,this.name,async t=>(t?.setAttributes({[A.QueueEventMaxLength]:e}),await this.backend.trimEvents(e)))}async removeDeprecatedPriorityKey(){return this.backend.removeDeprecatedPriorityKey()}async removeOrphanedJobs(e=1e3,t=0){return this.backend.removeOrphanedJobs(e,t)}};const sandbox=(e,t)=>async function process(n,r,i){let a,msgHandler,exitHandler,abortHandler;try{let o=new Promise((o,s)=>{let initChild=async()=>{try{exitHandler=(e,t)=>{s(/* @__PURE__ */ Error(`Unexpected exit code: `+e+` signal: `+t))},a=await t.retain(e),a.on(`exit`,exitHandler),msgHandler=async e=>{try{switch(e.cmd){case k.Completed:o(e.value);break;case k.Failed:case k.Error:{let t=/* @__PURE__ */ Error();Object.assign(t,e.value??e.err),s(t);break}case k.Progress:await n.updateProgress(e.value);break;case k.Log:await n.log(e.value);break;case k.MoveToDelayed:await n.moveToDelayed(e.value?.timestamp,e.value?.token);break;case k.MoveToWait:await n.moveToWait(e.value?.token);break;case k.MoveToWaitingChildren:{let t=await n.moveToWaitingChildren(e.value?.token,e.value?.opts);a.send({requestId:e.requestId,cmd:pt.MoveToWaitingChildrenResponse,value:t})}break;case k.Update:await n.updateData(e.value);break;case k.GetChildrenValues:{let t=await n.getChildrenValues();a.send({requestId:e.requestId,cmd:pt.GetChildrenValuesResponse,value:t})}break;case k.GetIgnoredChildrenFailures:{let t=await n.getIgnoredChildrenFailures();a.send({requestId:e.requestId,cmd:pt.GetIgnoredChildrenFailuresResponse,value:t})}break;case k.GetDependenciesCount:{let t=await n.getDependenciesCount(e.value);a.send({requestId:e.requestId,cmd:pt.GetDependenciesCountResponse,value:t})}break;case k.GetDependencies:{let t=await n.getDependencies(e.value);a.send({requestId:e.requestId,cmd:pt.GetDependenciesResponse,value:t})}}}catch(e){s(e)}},a.on(`message`,msgHandler),a.send({cmd:pt.Start,job:n.asJSONSandbox(),token:r}),i&&(abortHandler=()=>{try{a.send({cmd:pt.Cancel,value:i.reason})}catch{}},i.aborted?abortHandler():i.addEventListener(`abort`,abortHandler,{once:!0}))}catch(e){s(e)}};initChild()});return await o,o}finally{i&&abortHandler&&i.removeEventListener(`abort`,abortHandler),a&&(a.off(`message`,msgHandler),a.off(`exit`,exitHandler),a.exitCode===null&&a.signalCode===null&&t.release(a))}};var Oi;(function(e){e[e.InvalidTopic=-1]=`InvalidTopic`,e[e.InvalidPattern=-2]=`InvalidPattern`,e[e.NodeNotRegistered=-3]=`NodeNotRegistered`,e[e.DataTooLarge=-4]=`DataTooLarge`,e[e.InvalidId=-5]=`InvalidId`,e[e.IncompatibleLayout=-6]=`IncompatibleLayout`})(Oi||={});const ki={[Oi.InvalidTopic]:`Invalid topic`,[Oi.InvalidPattern]:`Invalid topic pattern`,[Oi.NodeNotRegistered]:`Relay node is not registered`,[Oi.DataTooLarge]:`Message data is too large`,[Oi.InvalidId]:`Invalid relay node or endpoint id`,[Oi.IncompatibleLayout]:`The relay namespace is in use by nodes with an incompatible BullMQ version`};var RelayError=class extends Error{constructor(e,t){super(`${ki[e]||`Relay error ${e}`}${t?`: ${t}`:``}`),this.code=e,this.name=`RelayError`}};function checkRelayResult(e,t){if(typeof e==`number`&&e<0)throw new RelayError(e,t);return e}const Ai=`6.2.0`;var RedisRelayBackend=class extends C{constructor(e){super(),this.initialInboxCursor=`0-0`,this.namespaceExpiresAt=0,this.interrupted=!1,this.namespace=e.namespace,this.prefix=e.prefix??`bull`,this.baseKey=this.namespaceKey(e.namespace),this.nodesKey=`${this.baseKey}:nodes`,this.registryKey=`${this.prefix}::relay:namespaces`,this.nodeId=e.nodeId;let t=e.connection;this.skipVersionCheck=e.skipVersionCheck===!0||!!(t&&(t.skipVersionCheck||t.options?.skipVersionCheck||t.options?.redisOptions?.skipVersionCheck)),this.inboxMaxLength=e.inboxMaxLength??1e4,this.connectionOpts=e.connection,this.connection=new ri(e.connection,{shared:isRedisInstance(e.connection),blocking:!1,skipVersionCheck:this.skipVersionCheck}),this.forwardConnectionErrors(this.connection)}async waitUntilReady(){if(await this.connection.client,!this.skipVersionCheck&&isRedisVersionLowerThan(this.connection.redisVersion,`6.2.0`,this.connection.databaseType))throw Error(`The relay requires Redis ${Ai} or newer. Current: ${this.connection.redisVersion}`)}close(){return this.closing||=(async()=>{this.interrupted=!0,await this.blockingConnection?.close(!0).catch(()=>void 0),await this.connection.close()})(),this.closing}async registerNode(e,t,n={},r=this.inboxMaxLength){let i;do i=checkRelayResult(await this.exec(`relayRegisterNode`,[e,t,JSON.stringify(n),`1`,r]),e);while(i===0);this.touchNamespace(t)}async heartbeat(e,t){let n=await this.exec(`relayHeartbeat`,[e,t])===1;return n&&this.touchNamespace(t),n}async unregisterNode(e){return await this.exec(`relayUnregisterNode`,[e])===1}async sweep(e){return this.exec(`relaySweep`,[e])}async subscribe(e,t,n){let[r,i,a,o]=checkRelayResult(await this.exec(`relaySubscribe`,[e,t,n]),n);return{added:r===1,retained:i?{mid:String(i),ts:Number(a),data:o}:void 0}}async removeEndpoint(e,t){return this.exec(`relayRemoveEndpoint`,[e,t])}async publish(e,t,n){let[r,i,a]=checkRelayResult(await this.exec(`relayPublish`,[e,t,n.ts,n.retainMs,n.maxSize,this.inboxMaxLength]),e);return n.retainMs>0&&this.touchNamespace(n.retainMs),{mid:String(r),nodes:i,endpoints:a}}async deleteRetained(e){return checkRelayResult(await this.exec(`relayDeleteRetained`,[e]),e)===1}async readInbox(e,t,n){if(this.interrupted)return{entries:[],cursor:t};let r;try{r=await this.getBlockingConnection()}catch(e){if(this.interrupted)return{entries:[],cursor:t};throw e}let i=await r.client;if(this.interrupted)return{entries:[],cursor:t};let read=()=>r.runWithClusterRecovery(()=>i.runCommand(`relayReadInbox:${Nn}`,[this.nodesKey,this.baseKey,e,t,n.count])),a=await read();if(!a&&n.blockMs>0&&!this.interrupted){if(await r.runWithClusterRecovery(()=>i.xread([{key:`${this.baseKey}:${e}:inbox`,id:t}],{BLOCK:n.blockMs,COUNT:1})),this.interrupted)return{entries:[],cursor:t};a=await read()}if(!a)return{entries:[],cursor:t};let o=[],s=t;for(let[e,t]of a[0][1]){s=e;let n={};for(let e=0;e+1<t.length;e+=2)n[t[e]]=t[e+1];o.push({kind:n.k,topic:n.t,mid:n.m,ts:Number(n.ts),data:n.d,endpoints:n.e?n.e.split(`,`):[]})}return{entries:o,cursor:s}}async trimInbox(e,t,n){return this.exec(`relayTrimInbox`,[e,t,n])}async getCounts(){let[e,t,n,r]=await this.get(`counts`);return{nodes:e,subscriptions:t,patterns:n,retained:r}}async getNodes(e,t){return(await this.get(`nodes`,e,t)).map(([e,t,n,r,i,a,o,s])=>({id:e,info:r?JSON.parse(r):{},registeredAt:Number(t),leaseUntil:Number(n),lastHeartbeat:i?Number(i):void 0,backlog:Number(a),dropped:Number(o),subscriptions:s}))}async getSubscriptions(e,t,n){let[r,i]=e&&`nodeId`in e?[`node`,e.nodeId]:e&&`pattern`in e?[`pattern`,e.pattern]:[``,``];return(await this.get(`subscriptions`,t,n,r,i)).map(([e,t,n])=>({nodeId:e,endpointId:t,pattern:n}))}async getPatterns(e,t){return(await this.get(`patterns`,e,t)).map(([e,t])=>({pattern:e,subscriptions:t}))}async getRetained(e,t){return(await this.get(`retained`,e,t)).map(([e,t,n,r,i])=>({topic:e,expiresAt:Number(t),mid:String(n),ts:Number(r),data:i}))}async getNamespaces(){let e=await this.connection.client,t=await e.runCommand(`relayGetNamespaces:${Nn}`,[this.registryKey]),n=await Promise.all(t.map(async t=>{let n=this.namespaceKey(t);return await e.runCommand(`relayGet:${Nn}`,[`${n}:nodes`,n,`used`,0,-1,``,``])===1}));return t.filter((e,t)=>n[t])}async getNodeConnections(e){let t=await this.connection.client,n=t.isCluster?`0`:(await t.clientInfo()).match(/(?:^| )db=(\d+)/)?.[1],r=t.isCluster&&typeof t.nodes==`function`?await Promise.all((t.nodes()||[]).map(e=>typeof e.clientList==`function`?e.clientList():e.client(`LIST`))):[await t.clientList()],i=this.inboxConnectionName(e),a=[];for(let e of r.join(`
`).split(`
`)){let t={};for(let n of e.trim().split(` `)){let e=n.indexOf(`=`);e>0&&(t[n.slice(0,e)]=n.slice(e+1))}t.name===i&&t.db===n&&a.push({address:t.addr,age:Number(t.age),idle:Number(t.idle)})}return a}interruptInbox(){var e;this.interrupted=!0,(e=this.blockingConnection)==null||e.close(!0).catch(()=>void 0)}getBlockingConnection(){if(!this.blockingConnectionPromise){let e=(async()=>{let e=isRedisInstance(this.connectionOpts),t=await this.connection.client;if(this.interrupted)throw Error(`Connection is closed.`);let n=this.nodeId?{connectionName:this.inboxConnectionName(this.nodeId)}:{},r=new ri(e?t.duplicate(Object.assign({maxRetriesPerRequest:null},n)):Object.assign(Object.assign({},this.connectionOpts),n),{shared:!1,blocking:!0,skipVersionCheck:this.skipVersionCheck});this.forwardConnectionErrors(r),this.blockingConnection=r;try{await r.client}catch(e){throw this.blockingConnection===r&&(this.blockingConnection=void 0),await r.close(!0).catch(()=>void 0),e}return r})();this.blockingConnectionPromise=e,e.catch(()=>{this.blockingConnectionPromise===e&&(this.blockingConnectionPromise=void 0)})}return this.blockingConnectionPromise}forwardConnectionErrors(e){e.on(`error`,e=>{this.listenerCount(`error`)>0&&this.emit(`error`,e)})}namespaceKey(e){return`${this.prefix}::relay:{${e}}`}inboxConnectionName(e){return`${Buffer.from(this.baseKey).toString(`base64`)}:${e}`}get(e,t=0,n=-1,r=``,i=``){return this.exec(`relayGet`,[e,t,n,r,i])}touchNamespace(e){this.namespaceExpiresAt=Math.max(this.namespaceExpiresAt,Date.now()+e),this.startNamespaceTouch()}startNamespaceTouch(){if(!this.namespaceTouch){let e=this.namespaceExpiresAt,t=this.refreshNamespace();this.namespaceTouch=t,t.finally(()=>{this.namespaceTouch===t&&(this.namespaceTouch=void 0,!this.closing&&this.namespaceExpiresAt>e&&this.startNamespaceTouch())}).catch(()=>void 0)}}async refreshNamespace(){for(let e=0;e<3&&!this.closing;e++){let t=this.namespaceExpiresAt;try{await(await this.connection.client).runCommand(`relayTouchNamespace:${Nn}`,[this.registryKey,this.namespace,Math.max(1,t-Date.now())]);return}catch(t){e===2?!this.closing&&this.listenerCount(`error`)>0&&this.emit(`error`,t):await new Promise(t=>setTimeout(t,100*2**e))}}}async exec(e,t){return(await this.connection.client).runCommand(`${e}:${Nn}`,[this.nodesKey,this.baseKey,...t])}};const createRedisRelayBackend=e=>new RedisRelayBackend(e),ji=/^[A-Za-z0-9_-]{1,64}$/;var Relay=class extends C{constructor(e){if(super(),this.opts=e,this.endpoints=/* @__PURE__ */ new Map,this.batchInFlight=!1,this.recoveryPending=!1,this.registration=0,this.connected=!1,this.startCancelled=new Promise(e=>{this.cancelStart=e}),!e||!e.connection)throw Error(`Relay requires a connection`);this.namespace=e.namespace??`default`,this.nodeId=e.nodeId??de().replace(/-/g,``);for(let[e,t]of[[`namespace`,this.namespace],[`nodeId`,this.nodeId]])if(!ji.test(t))throw Error(`Invalid relay ${e}: ${t}`);if(e.name!==void 0&&(typeof e.name!=`string`||e.name.length>256))throw Error(`Invalid relay name: ${e.name}`);this.leaseDuration=e.leaseDuration??3e4;for(let t of[`leaseDuration`,`heartbeatInterval`,`sweepInterval`,`blockTimeout`,`inboxMaxLength`,`lagThreshold`,`maxMessageSize`]){let n=e[t];if(n!==void 0&&(!Number.isInteger(n)||n<=0||n>2147483647))throw Error(`Invalid relay ${t}: ${n}`)}if(this.maxMessageSize=e.maxMessageSize??524288,this.blockTimeout=e.blockTimeout??5e3,this.inboxMaxLength=e.inboxMaxLength??1e4,this.lagThreshold=e.lagThreshold??Math.max(1,Math.floor(this.inboxMaxLength/2)),this.lagThreshold>this.inboxMaxLength)throw Error(`Relay lagThreshold must not exceed inboxMaxLength`);let t=e.backend??createRedisRelayBackend;this.backend=t({connection:e.connection,namespace:this.namespace,nodeId:this.nodeId,prefix:e.prefix,inboxMaxLength:this.inboxMaxLength,skipVersionCheck:e.skipVersionCheck}),this.backend instanceof C&&this.backend.on(`error`,e=>this.emitError(e)),this.cursor=this.backend.initialInboxCursor,this.ready=this.start(),this.ready.catch(e=>this.emitError(e))}waitUntilReady(){return this.ready}async subscribe(e,t){await this.ready,this.assertOpen();let n=de().replace(/-/g,``),r={pattern:e,listener:t,active:!0,pending:[]};this.endpoints.set(n,r);try{let{retained:t}=await this.backend.subscribe(this.nodeId,n,e);this.assertOpen();let i=r.pending??[];r.pending=void 0,t&&this.deliver(r,{topic:e,mid:t.mid,ts:t.ts,data:t.data,retained:!0});let a=BigInt(t?t.mid:0);for(let e of i)BigInt(e.mid)>a&&this.deliver(r,e)}catch(e){r.pending=void 0,r.active=!1;try{await this.removeEndpoint(n,r)}catch(e){this.recoveryPending=!0,this.emitError(e)}throw e}return{pattern:e,unsubscribe:async()=>{r.active=!1,await this.removeEndpoint(n,r)}}}async publish(e,t,n={}){await this.ready,this.assertOpen();let r=n.retain??0;if(!Number.isSafeInteger(r)||r<0)throw Error(`Invalid relay retain: ${r}`);let i=JSON.stringify(t===void 0?null:t);return this.backend.publish(e,i,{ts:Date.now(),retainMs:r,maxSize:this.maxMessageSize})}async deleteRetained(e){return await this.ready,this.assertOpen(),this.backend.deleteRetained(e)}async getCounts(){return await this.ready,this.backend.getCounts()}async getNodes(e=0,t=-1){return await this.ready,this.backend.getNodes(...checkRange(e,t))}async getSubscriptions(e,t=0,n=-1){return await this.ready,this.backend.getSubscriptions(e,...checkRange(t,n))}async getPatterns(e=0,t=-1){return await this.ready,this.backend.getPatterns(...checkRange(e,t))}async getRetained(e=0,t=-1){return await this.ready,this.backend.getRetained(...checkRange(e,t))}async getNodeConnections(e=this.nodeId){if(await this.ready,!ji.test(e))throw Error(`Invalid relay nodeId: ${e}`);return this.backend.getNodeConnections(e)}async getNamespaces(){return await this.ready,this.backend.getNamespaces()}close(){return this.closing||=this.stop(),this.closing}async start(){if(await Promise.race([this.backend.waitUntilReady(),this.startCancelled]),this.closing||(this.connected=!0,await this.register(),this.closing))return;let e=this.opts.heartbeatInterval??Math.max(1,Math.floor(this.leaseDuration/3));this.heartbeatTimer=setInterval(()=>this.heartbeat(!0).catch(e=>this.emitError(e)),e),this.sweepTimer=setInterval(()=>this.sweep().catch(e=>this.emitError(e)),this.opts.sweepInterval??this.leaseDuration),this.loop=this.readLoop()}async stop(){if(clearInterval(this.heartbeatTimer),clearInterval(this.sweepTimer),!this.connected)this.cancelStart(),this.endpoints.clear(),await this.backend.close();else{try{await this.ready}catch{}this.endpoints.clear(),this.backend.interruptInbox(),await this.loop?.catch(()=>void 0),await this.heartbeating?.catch(()=>void 0),await this.sweeping?.catch(()=>void 0);try{await this.backend.unregisterNode(this.nodeId)}catch(e){this.emitError(e)}await this.backend.close()}}heartbeat(e=!1){return this.closing?Promise.resolve():(this.heartbeating||=(async()=>{await this.backend.heartbeat(this.nodeId,this.leaseDuration)&&!this.recoveryPending||this.closing||await this.recover(),e&&!this.closing&&await this.checkBacklog()})().finally(()=>{this.heartbeating=void 0}),this.heartbeating)}async checkBacklog(){if(!(this.closing||this.batchInFlight))return this.backlogChecking||=(async()=>{let e=await this.backend.trimInbox(this.nodeId,this.cursor,this.inboxMaxLength);e>=this.lagThreshold&&this.emit(`lag`,e)})().finally(()=>{this.backlogChecking=void 0}),this.backlogChecking}async recover(){this.recoveryPending=!0,this.registration++,await this.register();let e,t,renewLease=()=>(t||this.closing||e||(t=this.backend.heartbeat(this.nodeId,this.leaseDuration).then(e=>{if(!e)throw Error(`Relay node lease expired during recovery`)}).catch(t=>{e??=t}).finally(()=>{t=void 0})),t),n=setInterval(()=>void renewLease(),Math.max(1,Math.floor(this.leaseDuration/3)));try{for(let[t,n]of this.endpoints){if(e)throw e;n.active?(await this.backend.subscribe(this.nodeId,t,n.pattern),n.active||await this.removeEndpoint(t,n)):await this.removeEndpoint(t,n)}if(t&&await t,e)throw e;this.recoveryPending=!1,this.emit(`recovered`)}finally{clearInterval(n)}}register(){return this.backend.registerNode(this.nodeId,this.leaseDuration,{name:this.opts.name,host:te(),pid:process.pid,version:Nn},this.inboxMaxLength)}removeEndpoint(e,t){return this.closing?Promise.resolve():(t.removing||=this.backend.removeEndpoint(this.nodeId,e).then(()=>{t.active||this.endpoints.delete(e)}).finally(()=>{t.removing=void 0}),t.removing)}sweep(){return this.closing||this.sweeping?Promise.resolve():(this.sweeping=(async()=>{let e=await this.backend.sweep(100);e.length>0&&this.emit(`swept`,e)})().finally(()=>{this.sweeping=void 0}),this.sweeping)}async readLoop(){let e;for(;!this.closing;)try{if(!e){this.backlogChecking&&await this.backlogChecking;let t=this.registration;e={batch:await this.backend.readInbox(this.nodeId,this.cursor,{blockMs:this.blockTimeout,count:100}),registration:t}}let{batch:t,registration:n}=e;if(this.batchInFlight=t.entries.length>0,t.entries.length>0&&!this.closing&&await this.heartbeat(),this.closing)break;if(e=void 0,n===this.registration){this.cursor=t.cursor;for(let e of t.entries)this.dispatch(e)}this.batchInFlight=!1,t.entries.length>0&&await this.checkBacklog()}catch(e){if(this.batchInFlight=!1,this.closing)break;this.emitError(e),await new Promise(e=>setTimeout(e,1e3))}finally{this.batchInFlight=!1}}dispatch(e){if(e.kind===`msg`)for(let t of e.endpoints){let n=this.endpoints.get(t);if(n?.active){let t={topic:e.topic,mid:e.mid,ts:e.ts,data:e.data,retained:!1};n.pending?n.pending.push(t):this.deliver(n,t)}}}deliver(e,t){if(!e.active)return;let n;try{n=JSON.parse(t.data)}catch(e){this.emitError(e);return}try{let r=e.listener(Object.assign(Object.assign({},t),{data:n}));r&&typeof r.catch==`function`&&r.catch(e=>this.emitError(e))}catch(e){this.emitError(e)}}assertOpen(){if(this.closing)throw Error(`Relay is closed`)}emitError(e){this.listenerCount(`error`)>0&&this.emit(`error`,e)}};function checkRange(e,t){if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||e<0||t<-1)throw Error(`Invalid relay range: ${e}..${t}`);return[e,t]}var Worker=class extends QueueBase{static RateLimitError(){return new RateLimitError}constructor(e,t,n,r){if(!n||n.connection===void 0||n.connection===null)throw Error(`Worker requires a connection`);if(super(e,Object.assign(Object.assign({drainDelay:5,concurrency:1,lockDuration:3e4,maximumRateLimitDelay:3e4,maxStalledCount:1,stalledInterval:3e4,autorun:!0,runRetryDelay:15e3},n),{blockingConnection:!0}),r),this.abortDelayController=null,this.blockUntil=0,this.drained=!1,this.limitUntil=0,this.processorAcceptsSignal=!1,this.stalledCheckerGeneration=0,this.waiting=null,this.mainLoopQueue=null,this.running=!1,this.mainLoopRunning=null,typeof this.opts.maxStalledCount!=`number`||this.opts.maxStalledCount<0)throw Error(`maxStalledCount must be greater or equal than 0`);if(typeof this.opts.maxStartedAttempts==`number`&&this.opts.maxStartedAttempts<0)throw Error(`maxStartedAttempts must be greater or equal than 0`);if(typeof this.opts.stalledInterval!=`number`||this.opts.stalledInterval<=0)throw Error(`stalledInterval must be greater than 0`);if(typeof this.opts.drainDelay!=`number`||this.opts.drainDelay<=0)throw Error(`drainDelay must be greater than 0`);if(this.concurrency=this.opts.concurrency,this.opts.lockRenewTime=this.opts.lockRenewTime||this.opts.lockDuration/2,this.id=ue(),this.createLockManager(),t){if(typeof t==`function`)this.processFn=t,this.processorAcceptsSignal=t.length>=3;else{if(t instanceof fe){if(!ge.existsSync(t))throw Error(`URL ${t} does not exist in the local file system`);t=t.href}else{let e=t+([`.js`,`.ts`,`.flow`,`.cjs`,`.mjs`].includes(re.extname(t))?``:`.js`);if(!ge.existsSync(e))throw Error(`File ${e} does not exist`)}let e=re.dirname(module.filename||Fe),n=re.join(e,`main-worker.js`),r=re.join(e,`main.js`),i=this.opts.useWorkerThreads?n:r;try{ge.statSync(i)}catch{let e=this.opts.useWorkerThreads?`main-worker.js`:`main.js`;i=re.join(process.cwd(),`dist/cjs/classes/${e}`),ge.statSync(i)}this.childPool=new ChildPool({mainFile:i,useWorkerThreads:this.opts.useWorkerThreads,workerForkOptions:this.opts.workerForkOptions,workerThreadsOptions:this.opts.workerThreadsOptions}),this.createSandbox(t),this.processorAcceptsSignal=!0}this.opts.autorun&&this.run().catch(e=>this.emit(`error`,e))}this.backend.waitUntilReady().then(()=>setTimeout(()=>this.emit(`ready`),0)).catch(()=>{})}createBackend(){this.backend=this.backendFactory(this.name,this.opts,{withBlockingConnection:!0})}createLockManager(){this.lockManager=new LockManager(this,{lockRenewTime:this.opts.lockRenewTime,lockDuration:this.opts.lockDuration,workerId:this.id,workerName:this.opts.name})}createSandbox(e){this.processFn=sandbox(e,this.childPool).bind(this)}async extendJobLocks(e,t,n){return this.backend.extendLocks(e,t,n)}emit(e,...t){return super.emit(e,...t)}off(e,t){return super.off(e,t),this}on(e,t){return super.on(e,t),this}once(e,t){return super.once(e,t),this}callProcessJob(e,t,n){return this.processFn(e,t,n)}createJob(e,t){return this.Job.fromJSON(this,e,t)}async waitUntilReady(){await super.waitUntilReady()}cancelJob(e,t){return this.lockManager.cancelJob(e,t)}cancelAllJobs(e){this.lockManager.cancelAllJobs(e)}set concurrency(e){if(typeof e!=`number`||e<1||!isFinite(e))throw Error(`concurrency must be a finite number greater than 0`);this._concurrency=e}get concurrency(){return this._concurrency}get jobScheduler(){return new Promise(async e=>{this._jobScheduler||(this._jobScheduler=new JobScheduler(this.name,this.opts,()=>this.backend),this._jobScheduler.on(`error`,this.emit.bind(this,`error`))),e(this._jobScheduler)})}async run(){if(!this.processFn)throw Error(`No process function is defined.`);if(this.running)throw Error(`Worker is already running.`);try{if(this.running=!0,this.closing||this.paused)return;await this.startStalledCheckTimer(),this.opts.skipLockRenewal||this.lockManager.start(),this.mainLoopRunning=this.mainLoop(),await this.mainLoopRunning}finally{this.running=!1}}async waitForRateLimit(){var e;let t=this.limitUntil;if(t>Date.now()){(e=this.abortDelayController)==null||e.abort(),this.abortDelayController=new AbortController$1;let n=this.getRateLimitDelay(t-Date.now());await this.delay(n,this.abortDelayController),this.drained=!1,this.limitUntil=0}}async mainLoop(){let e=new AsyncFifoQueue;this.mainLoopQueue=e;let t=0;for(;!this.closing&&!this.paused||e.numTotal()>0;){for(;!this.closing&&!this.paused&&!this.waiting&&e.numTotal()<this._concurrency&&!this.isRateLimited();){let n=`${this.id}:${t++}`,r=this.retryIfFailed(()=>this._getNextJob(n,{block:!0}),{delayInMs:this.opts.runRetryDelay,onlyEmitError:!0});if(e.add(r),this.waiting&&e.numTotal()>1||!await r&&e.numTotal()>1||this.blockUntil)break}let n;do n=await e.fetch();while(!n&&e.numQueued()>0);if(n){let t=n.token;e.add(this.processJob(n,t,()=>e.numTotal()<=this._concurrency))}else e.numQueued()===0&&await this.waitForRateLimit()}this.mainLoopQueue===e&&(this.mainLoopQueue=null)}async getNextJob(e,{block:t=!0}={}){let n=await this._getNextJob(e,{block:t});return this.trace(j.INTERNAL,`getNextJob`,this.name,async e=>(e?.setAttributes({[A.WorkerId]:this.id,[A.QueueName]:this.name,[A.WorkerName]:this.opts.name,[A.WorkerOptions]:JSON.stringify({block:t}),[A.JobId]:n?.id}),n),n?.opts?.telemetry?.metadata)}async _getNextJob(e,{block:t=!0}={}){if(this.paused||this.closing)return;let n;if(this.drained&&t&&!this.limitUntil&&!this.waiting){this.waiting=this.waitForJob(this.blockUntil);try{this.blockUntil=await this.waiting,(this.blockUntil<=0||this.blockUntil-Date.now()<1)&&(n=await this.moveToActive(e,this.opts.name))}finally{this.waiting=null}}else this.isRateLimited()||(n=await this.moveToActive(e,this.opts.name));return n}async rateLimit(e){await this.trace(j.INTERNAL,`rateLimit`,this.name,async t=>{t?.setAttributes({[A.WorkerId]:this.id,[A.WorkerRateLimit]:e}),await this.backend.setRateLimit(e)})}get minimumBlockTimeout(){return this.backend.minimumBlockTimeout}get maximumBlockTimeout(){return this.backend.maximumBlockTimeout??10}isRateLimited(){return this.limitUntil>Date.now()}async moveToActive(e,t){let[n,r,i,a]=await this.backend.moveToActive(e,t);return this.updateDelays(i,a),this.nextJobFromJobData(n,r,e)}async waitForJob(e){if(this.paused)return 1/0;try{if(!this.closing&&!this.isRateLimited()){let t=this.getBlockTimeout(e);if(t>0){this.updateDelays();let n=await this.backend.waitForJob(t);if(n){let t=n.score;return e&&t>e?e:t}}return 0}}catch(e){if(isNotConnectionError(e)&&this.emit(`error`,e),!this.closing)try{await this.backend.reconnectBlocking()}catch(e){isNotConnectionError(e)&&this.emit(`error`,e)}this.closing||await this.delay()}return 1/0}getBlockTimeout(e){let t=this.opts;if(e){let t=e-Date.now();return t<=0?t:t<this.minimumBlockTimeout*1e3?this.minimumBlockTimeout:Math.min(t/1e3,this.maximumBlockTimeout)}return Math.max(t.drainDelay,this.minimumBlockTimeout)}getRateLimitDelay(e){return Math.min(e,this.opts.maximumRateLimitDelay)}async delay(e,t){await delay(e||100,t)}updateDelays(e=0,t=0){let n=Math.max(e,0);this.limitUntil=n>0?Date.now()+n:0,this.blockUntil=Math.max(t,0)||0}async nextJobFromJobData(e,t,n){if(!e)this.drained||=(this.emit(`drained`),!0);else{this.drained=!1;let r=this.createJob(e,t);r.token=n;try{let e=await this.retryIfFailed(async()=>{let e=!!r.repeatJobKey,t=e&&hasLegacyRepeatableKeyShape(r.repeatJobKey),n=e&&!t;return t&&(n=await(await this.jobScheduler).isJobScheduler(r.repeatJobKey)),n&&await(await this.jobScheduler).upsertJobScheduler(r.repeatJobKey,r.opts.repeat,r.name,r.data,r.opts,{override:!1,producerId:r.id}),!t||n},{delayInMs:this.opts.runRetryDelay});if(r.repeatJobKey&&!e){let e=/* @__PURE__ */ Error(`Failed to add repeatable job for next iteration: ${getLegacyRepeatableJobError(r.repeatJobKey).message}`);this.emit(`error`,e)}}catch(e){let t=e instanceof Error?e.message:String(e),n=/* @__PURE__ */ Error(`Failed to add repeatable job for next iteration: ${t}`);this.emit(`error`,n);return}return this.emit(`active`,r,`waiting`),r}}async processJob(e,t,n=()=>!0){let r=e.opts?.telemetry?.metadata;return this.trace(j.CONSUMER,`process`,this.name,async r=>{r?.setAttributes({[A.WorkerId]:this.id,[A.WorkerName]:this.opts.name,[A.JobId]:e.id,[A.JobName]:e.name});let i=this.lockManager.trackJob(e.id,t,e.processedOn,this.processorAcceptsSignal);try{let a=this.getUnrecoverableErrorMessage(e);if(a)return await this.retryIfFailed(()=>(this.lockManager.untrackJob(e.id),this.handleFailed(new UnrecoverableError(a),e,t,n,r)),{delayInMs:this.opts.runRetryDelay,span:r});let o=await this.callProcessJob(e,t,i?i.signal:void 0);return await this.retryIfFailed(()=>(this.lockManager.untrackJob(e.id),this.handleCompleted(o,e,t,n,r)),{delayInMs:this.opts.runRetryDelay,span:r})}catch(i){return await this.retryIfFailed(()=>(this.lockManager.untrackJob(e.id),this.handleFailed(i,e,t,n,r)),{delayInMs:this.opts.runRetryDelay,span:r,onlyEmitError:!0})}finally{this.lockManager.untrackJob(e.id);let t=Date.now();r?.setAttributes({[A.JobAttemptFinishedTimestamp]:e.finishedOn||t,[A.JobProcessedTimestamp]:e.processedOn})}},r)}getUnrecoverableErrorMessage(e){if(e.deferredFailure)return e.deferredFailure;if(this.opts.maxStartedAttempts&&this.opts.maxStartedAttempts<e.attemptsStarted)return`job started more than allowable limit`}async handleCompleted(e,t,n,r=()=>!0,i){if(!this.backend.closing){let a=await t.moveToCompleted(e,n,r()&&!(this.closing||this.paused));if(this.emit(`completed`,t,e,`active`),i?.addEvent(`job completed`,{[A.JobResult]:JSON.stringify(e)}),i?.setAttributes({[A.JobAttemptsMade]:t.attemptsMade}),Array.isArray(a)){let[e,t,r,i]=a;return this.updateDelays(r,i),this.nextJobFromJobData(e,t,n)}}}async handleFailed(e,t,n,r=()=>!0,i){if(!this.backend.closing){if(e.message===`bullmq:rateLimitExceeded`){let e=await this.moveLimitedBackToWait(t,n);this.limitUntil=e>0?Date.now()+e:0;return}let a=r()&&!(this.closing||this.paused);if(e instanceof DelayedError||e.name==`DelayedError`||e instanceof WaitingError||e.name==`WaitingError`||e instanceof WaitingChildrenError||e.name==`WaitingChildrenError`)return a?this.moveToActive(n,this.opts.name):void 0;let o=await t.moveToFailed(e,n,a);if(this.emit(`failed`,t,e,`active`),i?.recordException(e),i?.addEvent(`job failed`,{[A.JobFailedReason]:e.message}),i?.setAttributes({[A.JobAttemptsMade]:t.attemptsMade}),Array.isArray(o)){let[e,t,r,i]=o;return this.updateDelays(r,i),this.nextJobFromJobData(e,t,n)}}}async pause(e){await this.trace(j.INTERNAL,`pause`,this.name,async t=>{var n;t?.setAttributes({[A.WorkerId]:this.id,[A.WorkerName]:this.opts.name,[A.WorkerDoNotWaitActive]:e}),this.paused||(this.paused=!0,e||await this.whenCurrentJobsFinished(),this.stalledCheckerGeneration++,(n=this.stalledCheckStopper)==null||n.call(this),this.emit(`paused`))})}async resume(){try{if(!this.running||this.paused){let e=!1;await this.trace(j.INTERNAL,`resume`,this.name,async t=>{var n;t?.setAttributes({[A.WorkerId]:this.id,[A.WorkerName]:this.opts.name}),this.paused=!1,this.running?(e=!0,(n=this.mainLoopQueue)==null||n.add(Promise.resolve())):this.processFn&&this.run(),this.emit(`resumed`)}),e&&await this.startStalledCheckTimer()}}catch(e){this.emit(`error`,e)}}isPaused(){return!!this.paused}isRunning(){return this.running}async close(e=!1){return this.closing?this.closing:(this.closing=(async()=>{await this.trace(j.INTERNAL,`close`,this.name,async t=>{var n,r;t?.setAttributes({[A.WorkerId]:this.id,[A.WorkerName]:this.opts.name,[A.WorkerForceClose]:e}),this.emit(`closing`,`closing queue`),(n=this.abortDelayController)==null||n.abort();let i=[()=>e||this.whenCurrentJobsFinished(!1),()=>this.lockManager.close(),()=>this.childPool?.clean(),()=>this.backend.close(e)];for(let e of i)try{await e()}catch(e){this.emit(`error`,e)}(r=this.stalledCheckStopper)==null||r.call(this),this.closed=!0,this.emit(`closed`)})})(),await this.closing)}async startStalledCheckTimer(){var e;if(this.opts.skipStalledCheck||this.closing)return;let t=++this.stalledCheckerGeneration,n=this.stalledCheckerPromise;(e=this.stalledCheckStopper)==null||e.call(this),await this.trace(j.INTERNAL,`startStalledCheckTimer`,this.name,async e=>{e?.setAttributes({[A.WorkerId]:this.id,[A.WorkerName]:this.opts.name})}),this.closing||t!==this.stalledCheckerGeneration||(this.stalledCheckerPromise=(n?.catch(()=>void 0)??Promise.resolve()).then(()=>{if(!(this.closing||t!==this.stalledCheckerGeneration))return withDetachedContext(this.opts.telemetry,()=>this.stalledChecker(t))}).catch(e=>{this.emit(`error`,e)}))}async stalledChecker(e){for(;!(this.closing||this.paused)&&e===this.stalledCheckerGeneration&&(await this.checkConnectionError(()=>this.moveStalledJobsToWait()),!(this.closing||this.paused||e!==this.stalledCheckerGeneration));)await new Promise(e=>{let t=setTimeout(e,this.opts.stalledInterval);this.stalledCheckStopper=()=>{clearTimeout(t),e()}})}async whenCurrentJobsFinished(e=!0){this.mainLoopRunning?(await this.backend.disconnectBlocking(!0),await this.mainLoopRunning):e=!1,e&&await this.backend.reconnectBlocking()}async retryIfFailed(e,t){var n;let r=0,i=t.maxRetries??1/0;do try{return await e()}catch(e){if((n=t.span)==null||n.recordException(e.message),isNotConnectionError(e)){if(!this.paused&&!this.closing&&this.emit(`error`,e),t.onlyEmitError)return;throw e}if(this.closing||this.closed){if(t.onlyEmitError)return;throw e}if(t.delayInMs&&!this.closing&&!this.closed&&await this.delay(t.delayInMs,this.abortDelayController),r+1>=i)throw e}while(++r<i)}async moveStalledJobsToWait(){await this.trace(j.INTERNAL,`moveStalledJobsToWait`,this.name,async e=>{let t=await this.backend.moveStalledJobsToWait();e?.setAttributes({[A.WorkerId]:this.id,[A.WorkerName]:this.opts.name,[A.WorkerStalledJobs]:t}),t.forEach(t=>{e?.addEvent(`job stalled`,{[A.JobId]:t}),this.emit(`stalled`,t,`active`)})})}moveLimitedBackToWait(e,t){return e.moveToWait(t)}},Mi;(function(e){e.blocking=`blocking`,e.normal=`normal`})(Mi||={});function withBackend(e){class BackendQueue extends Queue{constructor(t,n){super(t,n,e)}}class BackendWorker extends Worker{constructor(t,n,r){super(t,n,r,e)}}class BackendQueueEvents extends QueueEvents{constructor(t,n){super(t,n,e)}}class BackendQueueEventsProducer extends QueueEventsProducer{constructor(t,n){super(t,n,e)}}class BackendFlowProducer extends FlowProducer{constructor(t){super(t,e)}}return{Queue:BackendQueue,Worker:BackendWorker,QueueEvents:BackendQueueEvents,QueueEventsProducer:BackendQueueEventsProducer,FlowProducer:BackendFlowProducer}}var Ni=/* @__PURE__ */ n({AsyncFifoQueue:()=>AsyncFifoQueue,Backoffs:()=>Backoffs,CONNECTION_CLOSED_ERROR_MSG:()=>bt,Child:()=>Child,ChildCommand:()=>pt,ChildPool:()=>ChildPool,ChildProcessor:()=>ChildProcessor,ClientType:()=>Mi,ConnectionClosedError:()=>ConnectionClosedError,DELAYED_ERROR:()=>Dt,DELAY_TIME_1:()=>100,DELAY_TIME_5:()=>wt,DelayedError:()=>DelayedError,ErrorCode:()=>mt,FlowProducer:()=>FlowProducer,Job:()=>si,JobScheduler:()=>JobScheduler,LEGACY_REPEATABLE_JOBS_MIGRATION_URL:()=>Ei,LockManager:()=>LockManager,MetricNames:()=>gt,MetricsTime:()=>ht,PRIORITY_LIMIT:()=>oi,ParentCommand:()=>k,QUEUE_EVENT_SUFFIX:()=>`:qe`,Queue:()=>Queue,QueueBase:()=>QueueBase,QueueEvents:()=>QueueEvents,QueueEventsProducer:()=>QueueEventsProducer,QueueGetters:()=>QueueGetters,QueueKeys:()=>QueueKeys,RATE_LIMIT_ERROR:()=>Ot,RELAY_LAYOUT_VERSION:()=>`1`,RELAY_MINIMUM_REDIS_VERSION:()=>Ai,RateLimitError:()=>RateLimitError,RedisConnection:()=>ri,RedisQueueBackend:()=>Fn,RedisRelayBackend:()=>RedisRelayBackend,Relay:()=>Relay,RelayError:()=>RelayError,RelayErrorCode:()=>Oi,SpanKind:()=>j,TelemetryAttributes:()=>A,UNRECOVERABLE_ERROR:()=>kt,UnrecoverableError:()=>UnrecoverableError,WAITING_CHILDREN_ERROR:()=>At,WAITING_ERROR:()=>jt,WaitingChildrenError:()=>WaitingChildrenError,WaitingError:()=>WaitingError,Worker:()=>Worker,array2obj:()=>array2obj,asyncSend:()=>asyncSend,checkRelayResult:()=>checkRelayResult,childSend:()=>childSend,clientCommandMessageReg:()=>Ct,createBunRedisClient:()=>createBunRedisClient,createIORedisClient:()=>createIORedisClient,createNodeRedisClient:()=>createNodeRedisClient,createRedisBackend:()=>createRedisBackend,createRedisRelayBackend:()=>createRedisRelayBackend,createValkeyGlideClient:()=>createValkeyGlideClient,decreaseMaxListeners:()=>decreaseMaxListeners,defaultRepeatStrategy:()=>defaultRepeatStrategy,delay:()=>delay,errorObject:()=>xt,errorToJSON:()=>errorToJSON,forwardConnectionError:()=>forwardConnectionError,getDefaultBackendFactory:()=>getDefaultBackendFactory,getLegacyRepeatableJobError:()=>getLegacyRepeatableJobError,getNextMillis:()=>getNextMillis,getParentKey:()=>getParentKey,hasLegacyRepeatableKeyShape:()=>hasLegacyRepeatableKeyShape,increaseMaxListeners:()=>increaseMaxListeners,invertObject:()=>invertObject,isEmpty:()=>isEmpty,isIRedisClient:()=>isIRedisClient,isLegacyRepeatableJobKey:()=>Di,isNotConnectionError:()=>isNotConnectionError,isRedisCluster:()=>isRedisCluster,isRedisInstance:()=>isRedisInstance,isRedisVersionLowerThan:()=>isRedisVersionLowerThan,lengthInUtf8Bytes:()=>lengthInUtf8Bytes,objectToFlatArray:()=>objectToFlatArray,optsDecodeMap:()=>St,optsEncodeMap:()=>M,parseObjectValues:()=>parseObjectValues,randomUUID:()=>ue,raw2NextJobData:()=>raw2NextJobData,removeAllQueueData:()=>removeAllQueueData,removeUndefinedFields:()=>removeUndefinedFields,setDefaultBackendFactory:()=>setDefaultBackendFactory,toString:()=>toString,trace:()=>trace,tryCatch:()=>tryCatch,withBackend:()=>withBackend,withDetachedContext:()=>withDetachedContext}),Pi=y();let Fi=class UserKeypairService{redisClient;userKeypairsRepository;cache;constructor(e,t){this.redisClient=e,this.userKeypairsRepository=t,this.cache=new RedisKVCache(this.redisClient,`userKeypair:v2`,{lifetime:864e5,memoryCacheLifetime:36e5,fetcher:e=>this.fetcher(e),toRedisConverter:e=>JSON.stringify(e),fromRedisConverter:e=>JSON.parse(e)})}async getUserKeypair(e){return await this.cache.fetch(e)}dispose(){this.cache.dispose()}onApplicationShutdown(e){this.dispose()}async fetcher(e){let t=await this.userKeypairsRepository.findOneByOrFail({userId:e});if(t.privateKey.includes(`-----BEGIN RSA PRIVATE KEY-----`)){let n=T.createPrivateKey({key:t.privateKey,format:`pem`,type:`pkcs1`}).export({format:`pem`,type:`pkcs8`});t.privateKey=n,this.userKeypairsRepository.update(e,{privateKey:n})}return t}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,Promise)],Fi.prototype,`getUserKeypair`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,void 0)],Fi.prototype,`dispose`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],Fi.prototype,`onApplicationShutdown`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,Promise)],Fi.prototype,`fetcher`,null),Fi=v([a(),h(0,o(m.redis)),h(1,o(m.userKeypairsRepository)),g(`design:paramtypes`,[Le===void 0||Le.Redis===void 0?Object:Le.Redis,Object])],Fi);var Ii=Object.create,Li=Object.defineProperty,Ri=Object.getOwnPropertyDescriptor,zi=Object.getOwnPropertyNames,Bi=Object.getPrototypeOf,Vi=Object.prototype.hasOwnProperty,__commonJSMin=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),__exportAll=(e,t)=>{let n={};for(var r in e)Li(n,r,{get:e[r],enumerable:!0});return t||Li(n,Symbol.toStringTag,{value:`Module`}),n},__copyProps=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var i=zi(t),a=0,o=i.length,s;a<o;a++)s=i[a],!Vi.call(e,s)&&s!==n&&Li(e,s,{get:(e=>t[e]).bind(null,s),enumerable:!(r=Ri(t,s))||r.enumerable});return e},__toESM=(e,t,n)=>(n=e==null?{}:Ii(Bi(e)),__copyProps(t||!e||!e.__esModule||!Vi.call(e,`default`)?Li(n,`default`,{value:e,enumerable:!0}):n,e));const Hi=/* @__PURE__ */ new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]);function replaceCodePoint(e){return e>=55296&&e<=57343||e>1114111?65533:Hi.get(e)??e}function decodeBase64(e){let t=atob(e),n=t.length&-2,r=new Uint16Array(n/2);for(let e=0,i=0;e<n;e+=2){let n=t.charCodeAt(e),a=t.charCodeAt(e+1);r[i++]=n|a<<8}return r}const Ui=/* #__PURE__ */ decodeBase64(`QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IAAOA12J/c8iFvaxBhAAhOVGFjZGZnbG1vcHFzdHV4owOlA6kDsAO/A8IDxgPNA9ID8gP9AwEEFAQeBCAEJQRHAEphSAA7gNAA0EBjAHUAdABlADuAyQDJQIABYWl5ALYDuQO+A/Ihb24aYXIAYwA7gMoAykAtZG8AdAAWYXIAAOA12AjdcgBhAHYAZQA7gMgAyEDlIm1lbnQAoAgiAAFhcNYD2QNjAHIAEmF0AHkAUwLhAwAAAADpA20lYWxsU3F1YXJlAACg+yVlJ3J5U21hbGxTcXVhcmUAAKCrJQABZ3D2A/kDbwBuABhhZgAA4DXYPN3zImlsb26VY3UAAAFhaQYEDgRsAFSgdSppImxkZQAAoEIi7CNpYnJpdW0AoMwhAAFjaRgEGwRyAACgMCFtAACgcyphAJdjbQBsADuAywDLQAABaXApBC0E8yF0cwCgAyLvJG5lbnRpYWxFAKBHIYACY2Zpb3MAPQQ/BEMEXQRyBHkAJGRyAADgNdgJ3WwibGVkAFMCTAQAAAAAVARtJWFsbFNxdWFyZQAAoPwlZSdyeVNtYWxsU3F1YXJlAACgqiVwA2UEAABpBAAAAABtBGYAAOA12D3dwSFsbACgACLyI2llcnRyZgCgMSFjAPIAcQQABkpUYWJjZGZnb3JzdIgEiwSOBJMElwSkBKcEqwStBLIE5QTqBGMAeQADZDuAPgA+QO0hbWFkoJMD3GNyImV2ZQAeYYABZWl5AJ0EoASjBOQhaWwiYXIAYwAcYRNkbwB0ACBhcgAA4DXYCt0AoNkicABmAADgNdg+3eUiYXRlcgADRUZHTFNUvwTIBM8E1QTZBOAEcSJ1YWwATKBlIuUhc3MAoNsidSRsbEVxdWFsAACgZyJyI2VhdGVyAACgoirlIXNzAKB3IuwkYW50RXF1YWwAoH4qaSJsZGUAAKBzImMAcgAA4DXYotwAoGsiAARBYWNmaW9zdfkE/QQFBQgFCwUTBSIFKwVSIkRjeQAqZAABY3QBBQQFZQBrAMdiXmDpIXJjJGFyAACgDCFsJWJlcnRTcGFjZQAAoAsh8AEYBQAAGwVmAACgDSHpJXpvbnRhbExpbmUAoAAlAAFjdCYFKAXyABIF8iFvayZhbQBwAEQBMQU5BW8AdwBuAEgAdQBtAPAAAAFxInVhbAAAoE8iAAdFSk9hY2RmZ21ub3N0dVMFVgVZBVwFYwVtBXAFcwV6BZAFtgXFBckFzQVjAHkAFWTsIWlnMmFjAHkAAWRjAHUAdABlADuAzQDNQAABaXlnBWwFcgBjADuAzgDOQBhkbwB0ADBhcgAAoBEhcgBhAHYAZQA7gMwAzEAAoREhYXB/BYsFAAFjZ4MFhQVyACphaSNuYXJ5SQAAoEghbABpAGUA8wD6AvQBlQUAAKUFZaAsIgABZ3KaBZ4F8iFhbACgKyLzI2VjdGlvbgCgwiJpI3NpYmxlAAABQ1SsBbEFbyJtbWEAAKBjIGkibWVzAACgYiCAAWdwdAC8Bb8FwwVvAG4ALmFmAADgNdhA3WEAmWNjAHIAAKAQIWkibGRlAChh6wHSBQAA1QVjAHkABmRsADuAzwDPQIACY2Zvc3UA4QXpBe0F8gX9BQABaXnlBegFcgBjADRhGWRyAADgNdgN3XAAZgAA4DXYQd3jAfcFAAD7BXIAAOA12KXc8iFjeQhk6yFjeQRkgANISmFjZm9zAAwGDwYSBhUGHQYhBiYGYwB5ACVkYwB5AAxk8CFwYZpjAAFleRkGHAbkIWlsNmEaZHIAAOA12A7dcABmAADgNdhC3WMAcgAA4DXYptyABUpUYWNlZmxtb3N0AD0GQAZDBl4GawZkB2gHcAd0B80H2gdjAHkACWQ7gDwAPECAAmNtbnByAEwGTwZSBlUGWwb1IXRlOWHiIWRhm2NnAACg6ifsI2FjZXRyZgCgEiFyAACgniGAAWFleQBkBmcGagbyIW9uPWHkIWlsO2EbZAABZnNvBjQHdAAABUFDREZSVFVWYXKABp4GpAbGBssG3AYDByEHwQIqBwABbnKEBowGZyVsZUJyYWNrZXQAAKDoJ/Ihb3cAoZAhQlKTBpcGYQByAACg5CHpJGdodEFycm93AKDGIWUjaWxpbmcAAKAII28A9QGqBgAAsgZiJWxlQnJhY2tldAAAoOYnbgDUAbcGAAC+BmUkZVZlY3RvcgAAoGEp5SJjdG9yQqDDIWEAcgAAoFkpbCJvb3IAAKAKI2kiZ2h0AAABQVbSBtcGciJyb3cAAKCUIeUiY3RvcgCgTikAAWVy4AbwBmUAAKGjIkFW5gbrBnIicm93AACgpCHlImN0b3IAoFopaSNhbmdsZQBCorIi+wYAAAAA/wZhAHIAAKDPKXEidWFsAACgtCJwAIABRFRWAAoHEQcYB+8kd25WZWN0b3IAoFEpZSRlVmVjdG9yAACgYCnlImN0b3JCoL8hYQByAACgWCnlImN0b3JCoLwhYQByAACgUilpAGcAaAB0AGEAcgByAG8A9wDMAnMAAANFRkdMU1Q/B0cHTgdUB1gHXwfxJXVhbEdyZWF0ZXIAoNoidSRsbEVxdWFsAACgZiJyI2VhdGVyAACgdiLlIXNzAKChKuwkYW50RXF1YWwAoH0qaSJsZGUAAKByInIAAOA12A/dZaDYIuYjdGFycm93AKDaIWkiZG90AD9hgAFucHcAege1B7kHZwAAAkxSbHKCB5QHmwerB+UhZnQAAUFSiAeNB3Iicm93AACg9SfpJGdodEFycm93AKD3J+kkZ2h0QXJyb3cAoPYn5SFmdAABYXLcAqEHaQBnAGgAdABhAHIAcgBvAPcA5wJpAGcAaAB0AGEAcgByAG8A9wDuAmYAAOA12EPdZQByAAABTFK/B8YHZSRmdEFycm93AACgmSHpJGdodEFycm93AKCYIYABY2h0ANMH1QfXB/IAWgYAoLAh8iFva0FhAKBqIgAEYWNlZmlvc3XpB+wH7gf/BwMICQgOCBEIcAAAoAUpeQAcZAABZGzyB/kHaSR1bVNwYWNlAACgXyBsI2ludHJmAACgMyFyAADgNdgQ3e4jdXNQbHVzAKATInAAZgAA4DXYRN1jAPIA/gecY4AESmFjZWZvc3R1ACEIJAgoCDUIgQiFCDsKQApHCmMAeQAKZGMidXRlAENhgAFhZXkALggxCDQI8iFvbkdh5CFpbEVhHWSAAWdzdwA7CGEIfQjhInRpdmWAAU1UVgBECEwIWQhlJWRpdW1TcGFjZQAAoAsgaABpAAABY25SCFMIawBTAHAAYQBjAOUASwhlAHIAeQBUAGgAaQDuAFQI9CFlZAABR0xnCHUIcgBlAGEAdABlAHIARwByAGUAYQB0AGUA8gDrBGUAcwBzAEwAZQBzAPMA2wdMImluZQAKYHIAAOA12BHdAAJCbnB0jAiRCJkInAhyImVhawAAoGAgwiZyZWFraW5nU3BhY2WgYGYAAKAVIUOq7CqzCMIIzQgAAOcIGwkAAAAAAAAtCQAAbwkAAIcJAACdCcAJGQoAADQKAAFvdbYIvAjuI2dydWVudACgYiJwIkNhcAAAoG0ibyh1YmxlVmVydGljYWxCYXIAAKAmIoABbHF4ANII1wjhCOUibWVudACgCSL1IWFsVKBgImkibGRlAADgQiI4A2kic3RzAACgBCJyI2VhdGVyAACjbyJFRkdMU1T1CPoIAgkJCQ0JFQlxInVhbAAAoHEidSRsbEVxdWFsAADgZyI4A3IjZWF0ZXIAAOBrIjgD5SFzcwCgeSLsJGFudEVxdWFsAOB+KjgDaSJsZGUAAKB1IvUhbXBEASAJJwnvI3duSHVtcADgTiI4A3EidWFsAADgTyI4A2UAAAFmczEJRgn0JFRyaWFuZ2xlQqLqIj0JAAAAAEIJYQByAADgzyk4A3EidWFsAACg7CJzAICibiJFR0xTVABRCVYJXAlhCWkJcSJ1YWwAAKBwInIjZWF0ZXIAAKB4IuUhc3MA4GoiOAPsJGFudEVxdWFsAOB9KjgDaSJsZGUAAKB0IuUic3RlZAABR0x1CX8J8iZlYXRlckdyZWF0ZXIA4KIqOAPlI3NzTGVzcwDgoSo4A/IjZWNlZGVzAKGAIkVTjwmVCXEidWFsAADgryo4A+wkYW50RXF1YWwAoOAiAAFlaaAJqQl2JmVyc2VFbGVtZW50AACgDCLnJWh0VHJpYW5nbGVCousitgkAAAAAuwlhAHIAAODQKTgDcSJ1YWwAAKDtIgABcXXDCeAJdSNhcmVTdQAAAWJwywnVCfMhZXRF4I8iOANxInVhbAAAoOIi5SJyc2V0ReCQIjgDcSJ1YWwAAKDjIoABYmNwAOYJ8AkNCvMhZXRF4IIi0iBxInVhbAAAoIgi4yJlZWRzgKGBIkVTVAD6CQAKBwpxInVhbAAA4LAqOAPsJGFudEVxdWFsAKDhImkibGRlAADgfyI4A+UicnNldEXggyLSIHEidWFsAACgiSJpImxkZQCAoUEiRUZUACIKJwouCnEidWFsAACgRCJ1JGxsRXF1YWwAAKBHImkibGRlAACgSSJlJXJ0aWNhbEJhcgAAoCQiYwByAADgNdip3GkAbABkAGUAO4DRANFAnWMAB0VhY2RmZ21vcHJzdHV2XgphCmgKcgp2CnoKgQqRCpYKqwqtCrsKyArNCuwhaWdSYWMAdQB0AGUAO4DTANNAAAFpeWwKcQpyAGMAO4DUANRAHmRiImxhYwBQYXIAAOA12BLdcgBhAHYAZQA7gNIA0kCAAWFlaQCHCooKjQpjAHIATGFnAGEAqWNjInJvbgCfY3AAZgAA4DXYRt3lI25DdXJseQABRFGeCqYKbyV1YmxlUXVvdGUAAKAcIHUib3RlAACgGCAAoFQqAAFjbLEKtQpyAADgNdiq3GEAcwBoADuA2ADYQGkAbAHACsUKZABlADuA1QDVQGUAcwAAoDcqbQBsADuA1gDWQGUAcgAAAUJQ0wrmCgABYXLXCtoKcgAAoD4gYQBjAAABZWvgCuIKAKDeI2UAdAAAoLQjYSVyZW50aGVzaXMAAKDcI4AEYWNmaGlsb3JzAP0KAwsFCwkLCwsMCxELIwtaC3IjdGlhbEQAAKACInkAH2RyAADgNdgT3WkApmOgY/Ujc01pbnVzsWAAAWlwFQsgC24AYwBhAHIAZQBwAGwAYQBuAOUACgVmAACgGSGAobsqZWlvACoLRQtJC+MiZWRlc4CheiJFU1QANAs5C0ALcSJ1YWwAAKCvKuwkYW50RXF1YWwAoHwiaSJsZGUAAKB+Im0AZQAAoDMgAAFkcE0LUQv1IWN0AKAPIm8jcnRpb24AYaA3ImwAAKAdIgABY2leC2ILcgAA4DXYq9yoYwACVWZvc2oLbwtzC3cLTwBUADuAIgAiQHIAAOA12BTdcABmAACgGiFjAHIAAOA12KzcAAZCRWFjZWZoaW9yc3WPC5MLlwupC7YL2AvbC90LhQyTDJoMowzhIXJyAKAQKUcAO4CuAK5AgAFjbnIAnQugC6ML9SF0ZVRhZwAAoOsncgB0oKAhbAAAoBYpgAFhZXkArwuyC7UL8iFvblhh5CFpbFZhIGR2oBwhZSJyc2UAAAFFVb8LzwsAAWxxwwvIC+UibWVudACgCyL1JGlsaWJyaXVtAKDLIXAmRXF1aWxpYnJpdW0AAKBvKXIAAKAcIW8AoWPnIWh0AARBQ0RGVFVWYewLCgwQDDIMNwxeDHwM9gIAAW5y8Av4C2clbGVCcmFja2V0AACg6SfyIW93AKGSIUJM/wsDDGEAcgAAoOUhZSRmdEFycm93AACgxCFlI2lsaW5nAACgCSNvAPUBFgwAAB4MYiVsZUJyYWNrZXQAAKDnJ24A1AEjDAAAKgxlJGVWZWN0b3IAAKBdKeUiY3RvckKgwiFhAHIAAKBVKWwib29yAACgCyMAAWVyOwxLDGUAAKGiIkFWQQxGDHIicm93AACgpiHlImN0b3IAoFspaSNhbmdsZQBCorMiVgwAAAAAWgxhAHIAAKDQKXEidWFsAACgtSJwAIABRFRWAGUMbAxzDO8kd25WZWN0b3IAoE8pZSRlVmVjdG9yAACgXCnlImN0b3JCoL4hYQByAACgVCnlImN0b3JCoMAhYQByAACgUykAAXB1iQyMDGYAAKAdIe4kZEltcGxpZXMAoHAp6SRnaHRhcnJvdwCg2yEAAWNongyhDHIAAKAbIQCgsSHsJGVEZWxheWVkAKD0KYAGSE9hY2ZoaW1vcXN0dQC/DMgMzAzQDOIM5gwKDQ0NFA0ZDU8NVA1YDQABQ2PDDMYMyCFjeSlkeQAoZEYiVGN5ACxkYyJ1dGUAWmEAorwqYWVpedgM2wzeDOEM8iFvbmBh5CFpbF5hcgBjAFxhIWRyAADgNdgW3e8hcnQAAkRMUlXvDPYM/QwEDW8kd25BcnJvdwAAoJMhZSRmdEFycm93AACgkCHpJGdodEFycm93AKCSIXAjQXJyb3cAAKCRIechbWGjY+EkbGxDaXJjbGUAoBgicABmAADgNdhK3XICHw0AAAAAIg10AACgGiLhIXJlgKGhJUlTVQAqDTINSg3uJXRlcnNlY3Rpb24AoJMidQAAAWJwNw1ADfMhZXRFoI8icSJ1YWwAAKCRIuUicnNldEWgkCJxInVhbAAAoJIibiJpb24AAKCUImMAcgAA4DXYrtxhAHIAAKDGIgACYmNtcF8Nag2ODZANc6DQImUAdABFoNAicSJ1YWwAAKCGIgABY2huDYkNZSJlZHMAgKF7IkVTVAB4DX0NhA1xInVhbAAAoLAq7CRhbnRFcXVhbACgfSJpImxkZQAAoH8iVABoAGEA9ADHCwCgESIAodEiZXOVDZ8NciJzZXQARaCDInEidWFsAACghyJlAHQAAKDRIoAFSFJTYWNmaGlvcnMAtQ27Db8NyA3ODdsN3w3+DRgOHQ4jDk8AUgBOADuA3gDeQMEhREUAoCIhAAFIY8MNxg1jAHkAC2R5ACZkAAFidcwNzQ0JYKRjgAFhZXkA1A3XDdoN8iFvbmRh5CFpbGJhImRyAADgNdgX3QABZWnjDe4N8gHoDQAA7Q3lImZvcmUAoDQiYQCYYwABY27yDfkNayNTcGFjZQAA4F8gCiDTInBhY2UAoAkg7CFkZYChPCJFRlQABw4MDhMOcSJ1YWwAAKBDInUkbGxFcXVhbAAAoEUiaSJsZGUAAKBIInAAZgAA4DXYS93pI3BsZURvdACg2yAAAWN0Jw4rDnIAAOA12K/c8iFva2Zh4QpFDlYOYA5qDgAAbg5yDgAAAAAAAAAAAAB5DnwOqA6zDgAADg8RDxYPGg8AAWNySA5ODnUAdABlADuA2gDaQHIAb6CfIeMhaXIAoEkpcgDjAVsOAABdDnkADmR2AGUAbGEAAWl5Yw5oDnIAYwA7gNsA20AjZGIibGFjAHBhcgAA4DXYGN1yAGEAdgBlADuA2QDZQOEhY3JqYQABZGl/Dp8OZQByAAABQlCFDpcOAAFhcokOiw5yAF9gYQBjAAABZWuRDpMOAKDfI2UAdAAAoLUjYSVyZW50aGVzaXMAAKDdI28AbgBQoMMi7CF1cwCgjiIAAWdwqw6uDm8AbgByYWYAAOA12EzdAARBREVUYWRwc78O0g7ZDuEOBQPqDvMOBw9yInJvdwDCoZEhyA4AAMwOYQByAACgEilvJHduQXJyb3cAAKDFIW8kd25BcnJvdwAAoJUhcSV1aWxpYnJpdW0AAKBuKWUAZQBBoKUiciJyb3cAAKClIW8AdwBuAGEAcgByAG8A9wAQA2UAcgAAAUxS+Q4AD2UkZnRBcnJvdwAAoJYh6SRnaHRBcnJvdwCglyFpAGyg0gNvAG4ApWPpIW5nbmFjAHIAAOA12LDcaSJsZGUAaGFtAGwAO4DcANxAgAREYmNkZWZvc3YALQ8xDzUPNw89D3IPdg97D4AP4SFzaACgqyJhAHIAAKDrKnkAEmThIXNobKCpIgCg5ioAAWVyQQ9DDwCgwSKAAWJ0eQBJD00Paw9hAHIAAKAWIGmgFiDjIWFsAAJCTFNUWA9cD18PZg9hAHIAAKAjIukhbmV8YGUkcGFyYXRvcgAAoFgnaSJsZGUAAKBAItQkaGluU3BhY2UAoAogcgAA4DXYGd1wAGYAAOA12E3dYwByAADgNdix3GQiYXNoAACgqiKAAmNlZm9zAI4PkQ+VD5kPng/pIXJjdGHkIWdlAKDAInIAAOA12BrdcABmAADgNdhO3WMAcgAA4DXYstwAAmZpb3OqD64Prw+0D3IAAOA12BvdnmNwAGYAAOA12E/dYwByAADgNdiz3IAEQUlVYWNmb3N1AMgPyw/OD9EP2A/gD+QP6Q/uD2MAeQAvZGMAeQAHZGMAeQAuZGMAdQB0AGUAO4DdAN1AAAFpedwP3w9yAGMAdmErZHIAAOA12BzdcABmAADgNdhQ3WMAcgAA4DXYtNxtAGwAeGEABEhhY2RlZm9z/g8BEAUQDRAQEB0QIBAkEGMAeQAWZGMidXRlAHlhAAFheQkQDBDyIW9ufWEXZG8AdAB7YfIBFRAAABwQbwBXAGkAZAB0AOgAVAhhAJZjcgAAoCghcABmAACgJCFjAHIAAOA12LXc4QtCEEkQTRAAAGcQbRByEAAAAAAAAAAAeRCKEJcQ8hD9EAAAGxEhETIROREAAD4RYwB1AHQAZQA7gOEA4UByImV2ZQADYYCiPiJFZGl1eQBWEFkQWxBgEGUQAOA+IjMDAKA/InIAYwA7gOIA4kB0AGUAO4C0ALRAMGRsAGkAZwA7gOYA5kByoGEgAOA12B7dcgBhAHYAZQA7gOAA4EAAAWVwfBCGEAABZnCAEIQQ8yF5bQCgNSHoAIMQaABhALFjAAFhcI0QWwAAAWNskRCTEHIAAWFnAACgPypkApwQAAAAALEQAKInImFkc3ajEKcQqRCuEG4AZAAAoFUqAKBcKmwib3BlAACgWCoAoFoqAKMgImVsbXJzersQvRDAEN0Q5RDtEACgpCllAACgICJzAGQAYaAhImEEzhDQENIQ1BDWENgQ2hDcEACgqCkAoKkpAKCqKQCgqykAoKwpAKCtKQCgrikAoK8pdAB2oB8iYgBkoL4iAKCdKQABcHTpEOwQaAAAoCIixWDhIXJyAKB8IwABZ3D1EPgQbwBuAAVhZgAA4DXYUt0Ao0giRWFlaW9wBxEJEQ0RDxESERQRAKBwKuMhaXIAoG8qAKBKImQAAKBLInMAJ2DyIW94ZaBIIvEADhFpAG4AZwA7gOUA5UCAAWN0eQAmESoRKxFyAADgNdi23CpgbQBwAGWgSCLxAPgBaQBsAGQAZQA7gOMA40BtAGwAO4DkAORAAAFjaUERRxFvAG4AaQBuAPQA6AFuAHQAAKARKgAITmFiY2RlZmlrbG5vcHJzdWQRaBGXEZ8RpxGrEdIR1hErEjASexKKEn0RThNbE3oTbwB0AACg7SoAAWNybBGJEWsAAAJjZXBzdBF4EX0RghHvIW5nAKBMInAjc2lsb24A9mNyImltZQAAoDUgaQBtAGWgPSJxAACgzSJ2AY0RkRFlAGUAAKC9ImUAZABnoAUjZQAAoAUjcgBrAHSgtSPiIXJrAKC2IwABb3mjEaYRbgDnAHcRMWTxIXVvAKAeIIACY21wcnQAtBG5Eb4RwRHFEeEhdXPloDUi5ABwInR5dgAAoLApcwDpAH0RbgBvAPUA6gCAAWFodwDLEcwRzhGyYwCgNiHlIWVuAKBsInIAAOA12B/dZwCAA2Nvc3R1dncA4xHyEQUSEhIhEiYSKRKAAWFpdQDpEesR7xHwAKMFcgBjAACg7yVwAACgwyKAAWRwdAD4EfwRABJvAHQAAKAAKuwhdXMAoAEqaSJtZXMAAKACKnECCxIAAAAADxLjIXVwAKAGKmEAcgAAoAUm8iNpYW5nbGUAAWR1GhIeEu8hd24AoL0lcAAAoLMlcCJsdXMAAKAEKmUA5QBCD+UAkg9hInJvdwAAoA0pgAFha28ANhJoEncSAAFjbjoSZRJrAIABbHN0AEESRxJNEm8jemVuZ2UAAKDrKXEAdQBhAHIA5QBcBPIjaWFuZ2xlgKG0JWRscgBYElwSYBLvIXduAKC+JeUhZnQAoMIlaSJnaHQAAKC4JWsAAKAjJLEBbRIAAHUSsgFxEgAAcxIAoJIlAKCRJTQAAKCTJWMAawAAoIglAAFlb38ShxJx4D0A5SD1IWl2AOBhIuUgdAAAoBAjAAJwdHd4kRKVEpsSnxJmAADgNdhT3XSgpSJvAG0AAKClIvQhaWUAoMgiAAZESFVWYmRobXB0dXayEsES0RLgEvcS+xIKExoTHxMjEygTNxMAAkxSbHK5ErsSvRK/EgCgVyUAoFQlAKBWJQCgUyUAolAlRFVkdckSyxLNEs8SAKBmJQCgaSUAoGQlAKBnJQACTFJsctgS2hLcEt4SAKBdJQCgWiUAoFwlAKBZJQCjUSVITFJobHLrEu0S7xLxEvMS9RIAoGwlAKBjJQCgYCUAoGslAKBiJQCgXyVvAHgAAKDJKQACTFJscgITBBMGEwgTAKBVJQCgUiUAoBAlAKAMJQCiACVEVWR1EhMUExYTGBMAoGUlAKBoJQCgLCUAoDQlaSJudXMAAKCfIuwhdXMAoJ4iaSJtZXMAAKCgIgACTFJsci8TMRMzEzUTAKBbJQCgWCUAoBglAKAUJQCjAiVITFJobHJCE0QTRhNIE0oTTBMAoGolAKBhJQCgXiUAoDwlAKAkJQCgHCUAAWV2UhNVE3YA5QD5AGIAYQByADuApgCmQAACY2Vpb2ITZhNqE24TcgAA4DXYt9xtAGkAAKBPIG0A5aA9IogRbAAAoVwAYmh0E3YTAKDFKfMhdWIAoMgnbAF+E4QTbABloCIgdAAAoCIgcAAAoU4iRWWJE4sTAKCuKvGgTyI8BeEMqRMAAN8TABQDFB8UAAAjFDQUAAAAAIUUAAAAAI0UAAAAANcU4xT3FPsUAACIFQAAlhWAAWNwcgCuE7ET1RP1IXRlB2GAoikiYWJjZHMAuxO/E8QTzhPSE24AZAAAoEQqciJjdXAAAKBJKgABYXXIE8sTcAAAoEsqcAAAoEcqbwB0AACgQCoA4CkiAP4AAWVv2RPcE3QAAKBBIO4ABAUAAmFlaXXlE+8T9RP4E/AB6hMAAO0TcwAAoE0qbwBuAA1hZABpAGwAO4DnAOdAcgBjAAlhcABzAHOgTCptAACgUCpvAHQAC2GAAWRtbgAIFA0UEhRpAGwAO4C4ALhAcCJ0eXYAAKCyKXQAAIGiADtlGBQZFKJAcgBkAG8A9ABiAXIAAOA12CDdgAFjZWkAKBQqFDIUeQBHZGMAawBtoBMn4SFyawCgEyfHY3IAAKPLJUVjZWZtcz8UQRRHFHcUfBSAFACgwykAocYCZWxGFEkUcQAAoFciZQBhAlAUAAAAAGAUciJyb3cAAAFsclYUWhTlIWZ0AKC6IWkiZ2h0AACguyGAAlJTYWNkAGgUaRRrFG8UcxSuYACgyCRzAHQAAKCbIukhcmMAoJoi4SFzaACgnSJuImludAAAoBAqaQBkAACg7yrjIWlyAKDCKfUhYnN1oGMmaQB0AACgYybsApMUmhS2FAAAwxRvAG4AZaA6APGgVCKrAG0CnxQAAAAAoxRhAHSgLABAYAChASJmbKcUqRTuABMNZQAAAW14rhSyFOUhbnQAoAEiZQDzANIB5wG6FAAAwBRkoEUibwB0AACgbSpuAPQAzAGAAWZyeQDIFMsUzhQA4DXYVN1vAOQA1wEAgakAO3MeAdMUcgAAoBchAAFhb9oU3hRyAHIAAKC1IXMAcwAAoBcnAAFjdeYU6hRyAADgNdi43AABYnDuFPIUZaDPKgCg0SploNAqAKDSKuQhb3QAoO8igANkZWxwcnZ3AAYVEBUbFSEVRBVlFYQV4SFycgABbHIMFQ4VAKA4KQCgNSlwAhYVAAAAABkVcgAAoN4iYwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWlsN2E6ZHIAAOA12CjdciJlZW4AOGFjAHkARWRjAHkAXGRwAGYAAOA12FzdYwByAADgNdjA3IALQUJFSGFiY2RlZmdoamxtbm9wcnN0dXYAXhxtHHEcdRx5HN8cBx0dHTwd3B3tHfEdAR4EHh0eLB5FHrwewx7hHgkfPR9LH4ABYXJ0AGQcZxxpHHIA8gBvB/IAxQLhIWlsAKAbKeEhcnIAoA4pZ6BmIgCgiyphAHIAAKBiKWMJjRwAAJAcAACVHAAAAAAAAAAAAACZHJwcAACmHKgcrRwAANIc9SF0ZTph7SJwdHl2AKC0KXIAYQDuAFoG4iFkYbtjZwAAoegnZGyhHKMcAKCRKeUAiwYAoIUqdQBvADuAqwCrQHIAgKOQIWJmaGxwc3QAuhy/HMIcxBzHHMoczhxmoOQhcwAAoB8pcwAAoB0p6wCyGnAAAKCrIWwAAKA5KWkAbQAAoHMpbAAAoKIhAKGrKmFl1hzaHGkAbAAAoBkpc6CtKgDgrSoA/oABYWJyAOUc6RztHHIAcgAAoAwpcgBrAACgcicAAWFr8Rz4HGMAAAFla/Yc9xx7YFtgAAFlc/wc/hwAoIspbAAAAWR1Ax0FHQCgjykAoI0pAAJhZXV5Dh0RHRodHB3yIW9uPmEAAWRpFR0YHWkAbAA8YewAowbiAPccO2QAAmNxcnMkHScdLB05HWEAAKA2KXUAbwDyoBwgqhEAAWR1MB00HeghYXIAoGcpcyJoYXIAAKBLKWgAAKCyIQCiZCJmZ3FzRB1FB5Qdnh10AIACYWhscnQATh1WHWUdbB2NHXIicm93AHSgkCFhAOkAzxxhI3Jwb29uAAABZHVeHWId7yF3bgCgvSFwAACgvCHlJGZ0YXJyb3dzAKDHIWkiZ2h0AIABYWhzAHUdex2DHXIicm93APOglCGdBmEAcgBwAG8AbwBuAPMAzgtxAHUAaQBnAGEAcgByAG8A9wBlGugkcmVldGltZXMAoMsi8aFkIk0HAACaHWwAYQBuAPQAXgcAon0qY2Rnc6YdqR2xHbcdYwAAoKgqbwB0AG+gfypyoIEqAKCDKmXg2iIA/nMAAKCTKoACYWRlZ3MAwB3GHcod1h3ZHXAAcAByAG8A+ACmHG8AdAAAoNYicQAAAWdxzx3SHXQA8gBGB2cAdADyAHQcdADyAFMHaQDtAGMHgAFpbHIA4h3mHeod8yFodACgfClvAG8A8gDKBgDgNdgp3UWgdiIAoJEqYQH1Hf4dcgAAAWR1YB35HWygvCEAoGopbABrAACghCVjAHkAWWQAomoiYWNodAweDx4VHhkecgDyAGsdbwByAG4AZQDyAGAW4SFyZACgaylyAGkAAKD6JQABaW8hHiQe5CFvdEBh9SFzdGGgsCPjIWhlAKCwIwACRWFlczMeNR48HkEeAKBoInAAcKCJKvIhb3gAoIkqcaCHKvGghyo0HmkAbQAAoOYiAARhYm5vcHR3elIeXB5fHoUelh6mHqsetB4AAW5yVh5ZHmcAAKDsJ3IAAKD9IXIA6wCwBmcAgAFsbXIAZh52Hnse5SFmdAABYXKIB2weaQBnAGgAdABhAHIAcgBvAPcAkwfhInBzdG8AoPwnaQBnAGgAdABhAHIAcgBvAPcAmgdwI2Fycm93AAABbHKNHpEeZQBmAPQAxhxpImdodAAAoKwhgAFhZmwAnB6fHqIecgAAoIUpAOA12F3ddQBzAACgLSppIm1lcwAAoDQqYQGvHrMecwB0AACgFyLhAIoOZaHKJbkeRhLuIWdlAKDKJWEAcgBsoCgAdAAAoJMpgAJhY2htdADMHs8e1R7bHt0ecgDyAJ0GbwByAG4AZQDyANYWYQByAGSgyyEAoG0pAKAOIHIAaQAAoL8iAANhY2hpcXTrHu8e1QfzHv0eBh/xIXVvAKA5IHIAAOA12MHcbQDloXIi+h4AAPweAKCNKgCgjyoAAWJ19xwBH28AcqAYIACgGiDyIW9rQmEAhDwAO2NkaGlscXJCBhcfxh0gHyQfKB8sHzEfAAFjaRsfHR8AoKYqcgAAoHkqcgBlAOUAkx3tIWVzAKDJIuEhcnIAoHYpdSJlc3QAAKB7KgABUGk1HzkfYQByAACglillocMlAgdfEnIAAAFkdUIfRx9zImhhcgAAoEop6CFhcgCgZikAAWVuTx9WH3IjdG5lcXEAAOBoIgD+xQBUHwAHRGFjZGVmaGlsbm9wc3VuH3Ifoh+rH68ftx+7H74f5h/uH/MfBwj/HwsgxCFvdACgOiIAAmNscHJ5H30fiR+eH3IAO4CvAK9AAAFldIEfgx8AoEImZaAgJ3MAZQAAoCAnc6CmIXQAbwCAoaYhZGx1AJQfmB+cH28AdwDuAHkDZQBmAPQA6gbwAOkO6yFlcgCgriUAAW95ph+qH+0hbWEAoCkqPGThIXNoAKAUIOElc3VyZWRhbmdsZQCgISJyAADgNdgq3W8AAKAnIYABY2RuAMQfyR/bH3IAbwA7gLUAtUBhoiMi0B8AANMf1x9zAPQAKxFpAHIAAKDwKm8AdAA7gLcAt0B1AHMA4qESIh4TAADjH3WgOCIAoCoqYwHqH+0fcAAAoNsq8gB+GnAAbAB1APMACAgAAWRw9x/7H+UhbHMAoKciZgAA4DXYXt0AAWN0AyAHIHIAAOA12MLc8CFvcwCgPiJsobwDECAVIPQiaW1hcACguCJhAPAAEyAADEdMUlZhYmNkZWZnaGlqbG1vcHJzdHV2dzwgRyBmIG0geSCqILgg2iDeIBEhFSEyIUMhTSFQIZwhnyHSIQAiIyKLIrEivyIUIwABZ3RAIEMgAODZIjgD9uBrItIgBwmAAWVsdABNIF8gYiBmAHQAAAFhclMgWCByInJvdwAAoM0h6SRnaHRhcnJvdwCgziEA4NgiOAP24Goi0iBfCekkZ2h0YXJyb3cAoM8hAAFEZHEgdSDhIXNoAKCvIuEhc2gAoK4igAJiY25wdACCIIYgiSCNIKIgbABhAACgByL1IXRlRGFnAADgICLSIACiSSJFaW9wlSCYIJwgniAA4HAqOANkAADgSyI4A3MASWFyAG8A+AAyCnUAcgBhoG4mbADzoG4mmwjzAa8gAACzIHAAO4CgAKBAbQBwAOXgTiI4AyoJgAJhZW91eQDBIMogzSDWINkg8AHGIAAAyCAAoEMqbwBuAEhh5CFpbEZhbgBnAGSgRyJvAHQAAOBtKjgDcAAAoEIqPWThIXNoAKATIACjYCJBYWRxc3jpIO0g+SD+IAIhDCFyAHIAAKDXIXIAAAFocvIg9SBrAACgJClvoJch9wAGD28AdAAA4FAiOAN1AGkA9gC7CAABZWkGIQohYQByAACgKCntAN8I6SFzdPOgBCLlCHIAAOA12CvdAAJFZXN0/wgcISshLiHxoXEiIiEAABMJ8aFxIgAJAAAnIWwAYQBuAPQAEwlpAO0AGQlyoG8iAKBvIoABQWFwADghOyE/IXIA8gBeIHIAcgAAoK4hYQByAACg8ipzogsiSiEAAAAAxwtkoPwiAKD6ImMAeQBaZIADQUVhZGVzdABcIV8hYiFmIWkhkyGWIXIA8gBXIADgZiI4A3IAcgAAoJohcgAAoCUggKFwImZxcwBwIYQhjiF0AAABYXJ1IXohcgByAG8A9wBlIWkAZwBoAHQAYQByAHIAbwD3AD4h8aFwImAhAACKIWwAYQBuAPQAZwlz4H0qOAMAoG4iaQDtAG0JcqBuImkA5aDqIkUJaQDkADoKAAFwdKMhpyFmAADgNdhf3YCBrAA7aW4AriGvIcchrEBuAIChCSJFZHYAtyG6Ib8hAOD5IjgDbwB0AADg9SI4A+EB1gjEIcYhAKD3IgCg9iJpAHagDCLhAagJzyHRIQCg/iIAoP0igAFhb3IA2CHsIfEhcgCAoSYiYXN0AOAh5SHpIWwAbABlAOwAywhsAADg/SrlIADgAiI4A2wiaW50AACgFCrjoYAi9yEAAPohdQDlAJsJY+CvKjgDZaCAIvEAkwkAAkFhaXQHIgoiFyIeInIA8gBsIHIAcgAAoZshY3cRIhQiAOAzKTgDAOCdITgDZyRodGFycm93AACgmyFyAGkA5aDrIr4JgANjaGltcHF1AC8iPCJHIpwhTSJQIloigKGBImNlcgA2Iv0JOSJ1AOUABgoA4DXYw9zvIXJ0bQKdIQAAAABEImEAcgDhAOEhbQBloEEi8aBEIiYKYQDyAMsIcwB1AAABYnBWIlgi5QDUCeUA3wmAAWJjcABgInMieCKAoYQiRWVzAGci7glqIgDgxSo4A2UAdABl4IIi0iBxAPGgiCJoImMAZaCBIvEA/gmAoYUiRWVzAH8iFgqCIgDgxio4A2UAdABl4IMi0iBxAPGgiSKAIgACZ2lscpIilCKaIpwi7AAMCWwAZABlADuA8QDxQOcAWwlpI2FuZ2xlAAABbHKkIqoi5SFmdGWg6iLxAEUJaSJnaHQAZaDrIvEAvgltoL0DAKEjAGVzuCK8InIAbwAAoBYhcAAAoAcggARESGFkZ2lscnMAziLSItYi2iLeIugi7SICIw8j4SFzaACgrSLhIXJyAKAEKXAAAOBNItIg4SFzaACgrCIAAWV04iLlIgDgZSLSIADgPgDSIG4iZmluAACg3imAAUFldADzIvci+iJyAHIAAKACKQDgZCLSIHLgPADSIGkAZQAA4LQi0iAAAUF0BiMKI3IAcgAAoAMp8iFpZQDgtSLSIGkAbQAA4Dwi0iCAAUFhbgAaIx4jKiNyAHIAAKDWIXIAAAFociMjJiNrAACgIylvoJYh9wD/DuUhYXIAoCcpUxJqFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVCMAAF4jaSN/I4IjjSOeI8AUAAAAAKYjwCMAANoj3yMAAO8jHiQvJD8kRCQAAWNzVyNsFHUAdABlADuA8wDzQAABaXlhI2cjcgBjoJoiO4D0APRAPmSAAmFiaW9zAHEjdCN3I3EBeiNzAOgAdhTsIWFjUWF2AACgOCrvIWxkAKC8KewhaWdTYQABY3KFI4kjaQByAACgvykA4DXYLN1vA5QjAAAAAJYjAACcI24A22JhAHYAZQA7gPIA8kAAoMEpAAFibaEjjAphAHIAAKC1KQACYWNpdKwjryO6I70jcgDyAFkUAAFpcrMjtiNyAACgvinvIXNzAKC7KW4A5QDZCgCgwCmAAWFlaQDFI8gjyyNjAHIATWFnAGEAyWOAAWNkbgDRI9Qj1iPyIW9uv2MAoLYpdQDzAHgBcABmAADgNdhg3YABYWVsAOQj5yPrI3IAAKC3KXIAcAAAoLkpdQDzAHwBAKMoImFkaW9zdvkj/CMPJBMkFiQbJHIA8gBeFIChXSplZm0AAyQJJAwkcgBvoDQhZgAAoDQhO4CqAKpAO4C6ALpA5yFvZgCgtiJyAACgVipsIm9wZQAAoFcqAKBbKoABY2xvACMkJSQrJPIACCRhAHMAaAA7gPgA+EBsAACgmCJpAGwBMyQ4JGQAZQA7gPUA9UBlAHMAYaCXInMAAKA2Km0AbAA7gPYA9kDiIWFyAKA9I+EKXiQAAHokAAB8JJQkAACYJKkkAAAAALUkEQsAAPAkAAAAAAQleiUAAIMlcgCAoSUiYXN0AGUkbyQBCwCBtgA7bGokayS2QGwAZQDsABgDaQJ1JAAAAAB4JG0AAKDzKgCg/Sp5AD9kcgCAAmNpbXB0AIUkiCSLJJkSjyRuAHQAJWBvAGQALmBpAGwAAKAwIOUhbmsAoDEgcgAA4DXYLd2AAWltbwCdJKAkpCR2oMYD1WNtAGEA9AD+B24AZQAAoA4m9KHAA64kAAC0JGMjaGZvcmsAAKDUItZjAAFhdbgkxCRuAAABY2u9JMIkawBooA8hAKAOIfYAaRpzAACkKwBhYmNkZW1zdNMkIRPXJNsk4STjJOck6yTjIWlyAKAjKmkAcgAAoCIqAAFvdYsW3yQAoCUqAKByKm4AO4CxALFAaQBtAACgJip3AG8AAKAnKoABaXB1APUk+iT+JO4idGludACgFSpmAADgNdhh3W4AZAA7gKMAo0CApHoiRWFjZWlub3N1ABMlFSUYJRslTCVRJVklSSV1JQCgsypwAACgtyp1AOUAPwtjoK8qgKJ6ImFjZW5zACclLSU0JTYlSSVwAHAAcgBvAPgAFyV1AHIAbAB5AGUA8QA/C/EAOAuAAWFlcwA8JUElRSXwInByb3gAoLkqcQBxAACgtSppAG0AAKDoImkA7QBEC20AZQDzoDIgIguAAUVhcwBDJVclRSXwAEAlgAFkZnAATwtfJXElgAFhbHMAZSVpJW0l7CFhcgCgLiPpIW5lAKASI/UhcmYAoBMjdKAdIu8AWQvyIWVsAKCwIgABY2l9JYElcgAA4DXYxdzIY24iY3NwAACgCCAAA2Zpb3BzdZElKxuVJZolnyWkJXIAAOA12C7dcABmAADgNdhi3XIiaW1lAACgVyBjAHIAAOA12MbcgAFhZW8AqiW6JcAldAAAAWVpryW2JXIAbgBpAG8AbgDzABkFbgB0AACgFipzAHQAZaA/APEACRj0AG0LgApBQkhhYmNkZWZoaWxtbm9wcnN0dXgA4yXyJfYl+iVpJpAmpia9JtUm5ib4JlonaCdxJ3UnnietJ7EnyCfiJ+cngAFhcnQA6SXsJe4lcgDyAJkM8gD6AuEhaWwAoBwpYQByAPIA3BVhAHIAAKBkKYADY2RlbnFydAAGJhAmEyYYJiYmKyZaJgABZXUKJg0mAOA9IjEDdABlAFVhaQDjACAN7SJwdHl2AKCzKWcAgKHpJ2RlbAAgJiImJCYAoJIpAKClKeUA9wt1AG8AO4C7ALtAcgAApZIhYWJjZmhscHN0dz0mQCZFJkcmSiZMJk4mUSZVJlgmcAAAoHUpZqDlIXMAAKAgKQCgMylzAACgHinrALka8ACVHmwAAKBFKWkAbQAAoHQpbAAAoKMhAKCdIQABYWleJmImaQBsAACgGilvAG6gNiJhAGwA8wB2C4ABYWJyAG8mciZ2JnIA8gAvEnIAawAAoHMnAAFha3omgSZjAAABZWt/JoAmfWBdYAABZXOFJocmAKCMKWwAAAFkdYwmjiYAoI4pAKCQKQACYWV1eZcmmiajJqUm8iFvbllhAAFkaZ4moSZpAGwAV2HsAA8M4gCAJkBkAAJjbHFzrSawJrUmuiZhAACgNylkImhhcgAAoGkpdQBvAPKgHSCjAWgAAKCzIYABYWNnAMMm0iaUC2wAgKEcIWlwcwDLJs4migxuAOUAoAxhAHIA9ADaC3QAAKCtJYABaWxyANsm3ybjJvMhaHQAoH0pbwBvAPIANgwA4DXYL90AAWFv6ib1JnIAAAFkde8m8SYAoMEhbKDAIQCgbCl2oMED8WOAAWducwD+Jk4nUCdoAHQAAANhaGxyc3QKJxInISc1Jz0nRydyInJvdwB0oJIhYQDpAFYmYSNycG9vbgAAAWR1GiceJ28AdwDuAPAmcAAAoMAh5SFmdAABYWgnJy0ncgByAG8AdwDzAAkMYQByAHAAbwBvAG4A8wATBGklZ2h0YXJyb3dzAACgySFxAHUAaQBnAGEAcgByAG8A9wBZJugkcmVldGltZXMAoMwiZwDaYmkAbgBnAGQAbwB0AHMAZQDxABwYgAFhaG0AYCdjJ2YncgDyAAkMYQDyABMEAKAPIG8idXN0AGGgsSPjIWhlAKCxI+0haWQAoO4qAAJhYnB0fCeGJ4knmScAAW5ygCeDJ2cAAKDtJ3IAAKD+IXIA6wAcDIABYWZsAI8nkieVJ3IAAKCGKQDgNdhj3XUAcwAAoC4qaSJtZXMAAKA1KgABYXCiJ6gncgBnoCkAdAAAoJQp7yJsaW50AKASKmEAcgDyADwnAAJhY2hxuCe8J6EMwCfxIXVvAKA6IHIAAOA12MfcAAFidYAmxCdvAPKgGSCoAYABaGlyAM4n0ifWJ3IAZQDlAE0n7SFlcwCgyiJpAIChuSVlZmwAXAxjEt4n9CFyaQCgzinsInVoYXIAoGgpAKAeIWENBSgJKA0oSyhVKIYoAACLKLAoAAAAAOMo5ygAABApJCkxKW0pcSmHKaYpAACYKgAAAACxKmMidXRlAFthcQB1AO8ABR+ApHsiRWFjZWlucHN5ABwoHignKCooLygyKEEoRihJKACgtCrwASMoAAAlKACguCpvAG4AYWF1AOUAgw1koLAqaQBsAF9hcgBjAF1hgAFFYXMAOCg6KD0oAKC2KnAAAKC6KmkAbQAAoOki7yJsaW50AKATKmkA7QCIDUFkbwB0AGKixSKRFgAAAABTKACgZiqAA0FhY21zdHgAYChkKG8ocyh1KHkogihyAHIAAKDYIXIAAAFocmkoayjrAJAab6CYIfcAzAd0ADuApwCnQGkAO2D3IWFyAKApKW0AAAFpbn4ozQBuAHUA8wDOAHQAAKA2J3IA7+A12DDdIxkAAmFjb3mRKJUonSisKHIAcAAAoG8mAAFoeZkonChjAHkASWRIZHIAdABtAqUoAAAAAKgoaQDkAFsPYQByAGEA7ABsJDuArQCtQAABZ22zKLsobQBhAAChwwNmdroouijCY4CjPCJkZWdsbnByAMgozCjPKNMo1yjaKN4obwB0AACgairxoEMiCw5FoJ4qAKCgKkWgnSoAoJ8qZQAAoEYi7CF1cwCgJCrhIXJyAKByKWEAcgDyAPwMAAJhZWl07Sj8KAEpCCkAAWxz8Sj4KGwAcwBlAHQAbQDpAH8oaABwAACgMyrwImFyc2wAoOQpAAFkbFoPBSllAACgIyNloKoqc6CsKgDgrCoA/oABZmxwABUpGCkfKfQhY3lMZGKgLwBhoMQpcgAAoD8jZgAA4DXYZN1hAAABZHIoKRcDZQBzAHWgYCZpAHQAAKBgJoABY3N1ADYpRilhKQABYXU6KUApcABzoJMiAOCTIgD+cABzoJQiAOCUIgD+dQAAAWJwSylWKQChjyJlcz4NUCllAHQAZaCPIvEAPw0AoZAiZXNIDVspZQB0AGWgkCLxAEkNAKGhJWFmZilbBHIAZQFrKVwEAKChJWEAcgDyAAMNAAJjZW10dyl7KX8pgilyAADgNdjI3HQAbQDuAM4AaQDsAAYpYQByAOYAVw0AAWFyiimOKXIA5qAGJhESAAFhbpIpoylpImdodAAAAWVwmSmgKXAAcwBpAGwAbwDuANkXaADpAKAkcwCvYIACYmNtbnAArin8KY4NJSooKgCkgiJFZGVtbnByc7wpvinCKcgpzCnUKdgp3CkAoMUqbwB0AACgvSpkoIYibwB0AACgwyr1IWx0AKDBKgABRWXQKdIpAKDLKgCgiiLsIXVzAKC/KuEhcnIAoHkpgAFlaXUA4inxKfQpdAAAoYIiZW7oKewpcQDxoIYivSllAHEA8aCKItEpbQAAoMcqAAFicPgp+ikAoNUqAKDTKmMAgKJ7ImFjZW5zAAcqDSoUKhYqRihwAHAAcgBvAPgAIyh1AHIAbAB5AGUA8QCDDfEAfA2AAWFlcwAcKiIqPShwAHAAcgBvAPgAPChxAPEAOShnAACgaiYApoMiMTIzRWRlaGxtbnBzPCo/KkIqRSpHKlIqWCpjKmcqaypzKncqO4C5ALlAO4CyALJAO4CzALNAAKDGKgABb3NLKk4qdAAAoL4qdQBiAACg2CpkoIcibwB0AACgxCpzAAABb3VdKmAqbAAAoMknYgAAoNcq4SFycgCgeyn1IWx0AKDCKgABRWVvKnEqAKDMKgCgiyLsIXVzAKDAKoABZWl1AH0qjCqPKnQAAKGDImVugyqHKnEA8aCHIkYqZQBxAPGgiyJwKm0AAKDIKgABYnCTKpUqAKDUKgCg1iqAAUFhbgCdKqEqrCpyAHIAAKDZIXIAAAFocqYqqCrrAJUab6CZIfcAxQf3IWFyAKAqKWwAaQBnADuA3wDfQOELzyrZKtwq6SrsKvEqAAD1KjQrAAAAAAAAAAAAAEwrbCsAAHErvSsAAAAAAADRK3IC1CoAAAAA2CrnIWV0AKAWI8RjcgDrAOUKgAFhZXkA4SrkKucq8iFvbmVh5CFpbGNhQmRvAPQAIg5sInJlYwAAoBUjcgAA4DXYMd0AAmVpa2/7KhIrKCsuK/IBACsAAAkrZQAAATRm6g0EK28AcgDlAOsNYQBzorgDECsAAAAAEit5AG0A0WMAAWNuFislK2sAAAFhcxsrIStwAHAAcgBvAPgAFw5pAG0AAKA8InMA8AD9DQABYXMsKyEr8AAXDnIAbgA7gP4A/kDsATgrOyswG2QA5QBnAmUAcwCAgdcAO2JkAEMrRCtJK9dAYaCgInIAAKAxKgCgMCqAAWVwcwBRK1MraSvhAAkh4qKkIlsrXysAAAAAYytvAHQAAKA2I2kAcgAAoPEqb+A12GXdcgBrAACg2irhAHgociJpbWUAAKA0IIABYWlwAHYreSu3K2QA5QC+DYADYWRlbXBzdACFK6MrmiunK6wrsCuzK24iZ2xlAACitSVkbHFykCuUK5ornCvvIXduAKC/JeUhZnRloMMl8QACBwCgXCJpImdodABloLkl8QBdDG8AdAAAoOwlaSJudXMAAKA6KuwhdXMAoDkqYgAAoM0p6SFtZQCgOyrlInppdW0AoOIjgAFjaHQAwivKK80rAAFyecYrySsA4DXYydxGZGMAeQBbZPIhb2tnYQABaW/UK9creAD0ANERaCJlYWQAAAFsct4r5ytlAGYAdABhAHIAcgBvAPcAXQbpJGdodGFycm93AKCgIQAJQUhhYmNkZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg`);var Wi;(function(e){e[e.VALUE_LENGTH=49152]=`VALUE_LENGTH`,e[e.FLAG13=8192]=`FLAG13`,e[e.BRANCH_LENGTH=8064]=`BRANCH_LENGTH`,e[e.JUMP_TABLE=127]=`JUMP_TABLE`})(Wi||={});function _typeof(e){"@babel/helpers - typeof";return _typeof=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},_typeof(e)}function toPrimitive(e,t){if(_typeof(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(_typeof(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function toPropertyKey(e){var t=toPrimitive(e,`string`);return _typeof(t)==`symbol`?t:t+``}function _defineProperty(e,t,n){return(t=toPropertyKey(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var J;(function(e){e[e.NUM=35]=`NUM`,e[e.SEMI=59]=`SEMI`,e[e.EQUALS=61]=`EQUALS`,e[e.ZERO=48]=`ZERO`,e[e.NINE=57]=`NINE`,e[e.LOWER_A=97]=`LOWER_A`,e[e.LOWER_F=102]=`LOWER_F`,e[e.LOWER_X=120]=`LOWER_X`,e[e.LOWER_Z=122]=`LOWER_Z`,e[e.UPPER_A=65]=`UPPER_A`,e[e.UPPER_F=70]=`UPPER_F`,e[e.UPPER_Z=90]=`UPPER_Z`})(J||={});function isNumber(e){return e>=J.ZERO&&e<=J.NINE}function isHexadecimalCharacter(e){return e>=J.UPPER_A&&e<=J.UPPER_F||e>=J.LOWER_A&&e<=J.LOWER_F}function isAsciiAlphaNumeric(e){return e>=J.UPPER_A&&e<=J.UPPER_Z||e>=J.LOWER_A&&e<=J.LOWER_Z||isNumber(e)}function isEntityInAttributeInvalidEnd(e){return e===J.EQUALS||isAsciiAlphaNumeric(e)}var Y;(function(e){e[e.EntityStart=0]=`EntityStart`,e[e.NumericStart=1]=`NumericStart`,e[e.NumericDecimal=2]=`NumericDecimal`,e[e.NumericHex=3]=`NumericHex`,e[e.NamedEntity=4]=`NamedEntity`})(Y||={});var Gi;(function(e){e[e.Legacy=0]=`Legacy`,e[e.Strict=1]=`Strict`,e[e.Attribute=2]=`Attribute`})(Gi||={});var EntityDecoder=class{constructor(e,t,n){_defineProperty(this,`decodeTree`,void 0),_defineProperty(this,`emitCodePoint`,void 0),_defineProperty(this,`errors`,void 0),_defineProperty(this,`state`,Y.EntityStart),_defineProperty(this,`consumed`,1),_defineProperty(this,`result`,0),_defineProperty(this,`treeIndex`,0),_defineProperty(this,`excess`,1),_defineProperty(this,`decodeMode`,Gi.Strict),_defineProperty(this,`runConsumed`,0),this.decodeTree=e,this.emitCodePoint=t,this.errors=n}startEntity(e){this.decodeMode=e,this.state=Y.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1,this.runConsumed=0}write(e,t){switch(this.state){case Y.EntityStart:return e.charCodeAt(t)===J.NUM?(this.state=Y.NumericStart,this.consumed+=1,this.stateNumericStart(e,t+1)):(this.state=Y.NamedEntity,this.stateNamedEntity(e,t));case Y.NumericStart:return this.stateNumericStart(e,t);case Y.NumericDecimal:return this.stateNumericDecimal(e,t);case Y.NumericHex:return this.stateNumericHex(e,t);case Y.NamedEntity:return this.stateNamedEntity(e,t)}}stateNumericStart(e,t){return t>=e.length?-1:(e.charCodeAt(t)|32)===J.LOWER_X?(this.state=Y.NumericHex,this.consumed+=1,this.stateNumericHex(e,t+1)):(this.state=Y.NumericDecimal,this.stateNumericDecimal(e,t))}stateNumericHex(e,t){for(;t<e.length;){let n=e.charCodeAt(t);if(isNumber(n)||isHexadecimalCharacter(n)){let e=n<=J.NINE?n-J.ZERO:(n|32)-J.LOWER_A+10;this.result=this.result*16+e,this.consumed++,t++}else return this.emitNumericEntity(n,3)}return-1}stateNumericDecimal(e,t){for(;t<e.length;){let n=e.charCodeAt(t);if(isNumber(n))this.result=this.result*10+(n-J.ZERO),this.consumed++,t++;else return this.emitNumericEntity(n,2)}return-1}emitNumericEntity(e,t){if(this.consumed<=t){var n;return(n=this.errors)==null||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0}if(e===J.SEMI)this.consumed+=1;else if(this.decodeMode===Gi.Strict)return 0;return this.emitCodePoint(replaceCodePoint(this.result),this.consumed),this.errors&&(e!==J.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(e,t){let{decodeTree:n}=this,r=n[this.treeIndex],i=(r&Wi.VALUE_LENGTH)>>14;for(;t<e.length;){if(i===0&&(r&Wi.FLAG13)!==0){let a=(r&Wi.BRANCH_LENGTH)>>7;if(this.runConsumed===0){let n=r&Wi.JUMP_TABLE;if(e.charCodeAt(t)!==n)return this.result===0?0:this.emitNotTerminatedNamedEntity();t++,this.excess++,this.runConsumed++}for(;this.runConsumed<a;){if(t>=e.length)return-1;let r=this.runConsumed-1,i=n[this.treeIndex+1+(r>>1)],a=r%2==0?i&255:i>>8&255;if(e.charCodeAt(t)!==a)return this.runConsumed=0,this.result===0?0:this.emitNotTerminatedNamedEntity();t++,this.excess++,this.runConsumed++}this.runConsumed=0,this.treeIndex+=1+(a>>1),r=n[this.treeIndex],i=(r&Wi.VALUE_LENGTH)>>14}if(t>=e.length)break;let a=e.charCodeAt(t);if(a===J.SEMI&&i!==0&&(r&Wi.FLAG13)!==0)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);if(this.treeIndex=determineBranch(n,r,this.treeIndex+Math.max(1,i),a),this.treeIndex<0)return this.result===0||this.decodeMode===Gi.Attribute&&(i===0||isEntityInAttributeInvalidEnd(a))?0:this.emitNotTerminatedNamedEntity();if(r=n[this.treeIndex],i=(r&Wi.VALUE_LENGTH)>>14,i!==0){if(a===J.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==Gi.Strict&&(r&Wi.FLAG13)===0&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}t++,this.excess++}return-1}emitNotTerminatedNamedEntity(){var e;let{result:t,decodeTree:n}=this,r=(n[t]&Wi.VALUE_LENGTH)>>14;return this.emitNamedEntityData(t,r,this.consumed),(e=this.errors)==null||e.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(e,t,n){let{decodeTree:r}=this;return this.emitCodePoint(t===1?r[e]&~(Wi.VALUE_LENGTH|Wi.FLAG13):r[e+1],n),t===3&&this.emitCodePoint(r[e+2],n),n}end(){switch(this.state){case Y.NamedEntity:return this.result!==0&&(this.decodeMode!==Gi.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case Y.NumericDecimal:return this.emitNumericEntity(0,2);case Y.NumericHex:return this.emitNumericEntity(0,3);case Y.NumericStart:var e;return(e=this.errors)==null||e.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case Y.EntityStart:return 0}}};function getDecoder(e){let t=``,n=new EntityDecoder(e,e=>t+=String.fromCodePoint(e));return function decodeWithTrie(e,r){let i=0,a=0;for(;(a=e.indexOf(`&`,a))>=0;){t+=e.slice(i,a),n.startEntity(r);let o=n.write(e,a+1);if(o<0){i=a+n.end();break}i=a+o,a=o===0?i+1:i}let o=t+e.slice(i);return t=``,o}}function determineBranch(e,t,n,r){let i=(t&Wi.BRANCH_LENGTH)>>7,a=t&Wi.JUMP_TABLE;if(i===0)return a!==0&&r===a?n:-1;if(a){let t=r-a;return t<0||t>=i?-1:e[n+t]-1}let o=i+1>>1,s=0,c=i-1;for(;s<=c;){let t=s+c>>>1,i=e[n+(t>>1)]>>(t&1)*8&255;if(i<r)s=t+1;else if(i>r)c=t-1;else return e[n+o+t]}return-1}const Ki=/* #__PURE__ */ getDecoder(Ui);function decodeHTML(e,t=Gi.Legacy){return Ki(e,t)}function decodeHTMLAttribute(e){return Ki(e,Gi.Attribute)}const qi=/* @__PURE__ */ new Map([[34,`&quot;`],[38,`&amp;`],[39,`&apos;`],[60,`&lt;`],[62,`&gt;`]]),Ji=typeof String.prototype.codePointAt==`function`?(e,t)=>e.codePointAt(t):(e,t)=>(e.charCodeAt(t)&64512)==55296?(e.charCodeAt(t)-55296)*1024+e.charCodeAt(t+1)-56320+65536:e.charCodeAt(t);function encodeXML$1(e){let t,n=0,{length:r}=e;for(let i=0;i<r;i++){let r=e.charCodeAt(i);if(r<128&&(!(1342177476>>>r&1)||r>=64||r<32))continue;if(t===void 0?t=e.substring(0,i):n!==i&&(t+=e.substring(n,i)),r<64){t+=qi.get(r),n=i+1;continue}let a=Ji(e,i);t+=`&#x${a.toString(16)};`,a!==r&&i++,n=i+1}return t===void 0?e:(n<r&&(t+=e.substr(n)),t)}function getEscaper$1(e,t){return function escape(n){let r,i=0,a=``;for(;r=e.exec(n);)i!==r.index&&(a+=n.substring(i,r.index)),a+=t.get(r[0].charCodeAt(0)),i=r.index+1;return a+n.substring(i)}}const Yi=/* #__PURE__ */ getEscaper$1(/["&'<>]/g,qi),Xi=/* #__PURE__ */ getEscaper$1(/["&\u00A0]/g,/* @__PURE__ */ new Map([[34,`&quot;`],[38,`&amp;`],[160,`&nbsp;`]])),Zi=/* #__PURE__ */ getEscaper$1(/[&<>\u00A0]/g,/* @__PURE__ */ new Map([[38,`&amp;`],[60,`&lt;`],[62,`&gt;`],[160,`&nbsp;`]]));function parseEncodeTrie(e){let t=/* @__PURE__ */ new Map,n=e.length,r=0,i=-1;function readDiff(){let t=r;for(;r<n;){let t=e.charAt(r);if((t<`0`||t>`9`)&&(t<`a`||t>`z`))break;r++}return r===t?0:Number.parseInt(e.slice(t,r),36)}function readEntity(){if(e[r]!==`&`)throw Error(`Child entry missing value near index ${r}`);let t=r,n=e.indexOf(`;`,r+1);if(n===-1)throw Error(`Unterminated entity starting at index ${t}`);return r=n+1,e.slice(t,r)}for(;r<n;){let a=readDiff(),o=i===-1?a:i+a+1,s;if(e[r]===`&`&&(s=readEntity()),e[r]===`{`){r++;let i=readDiff(),a=i,c=readEntity();if(e[r]===`{`)throw Error(`Unexpected nested '{' beyond depth 2`);if(e[r]===`}`)t.set(o,{value:s,next:a,nextValue:c}),r++;else{let l=/* @__PURE__ */ new Map([[a,c]]),u=a;for(;r<n&&e[r]!==`}`;){i=readDiff(),a=u+i+1;let t=readEntity();if(e[r]===`{`)throw Error(`Unexpected nested '{' beyond depth 2`);l.set(a,t),u=a}if(e[r]!==`}`)throw Error(`Unterminated child block`);r++,t.set(o,{value:s,next:l})}}else if(s===void 0)throw Error(`Malformed encode trie: missing value at index ${r}`);else t.set(o,s);i=o}return t}const Qi=/* #__PURE__ */ parseEncodeTrie(`9&Tab;&NewLine;m&excl;&quot;&num;&dollar;&percnt;&amp;&apos;&lpar;&rpar;&ast;&plus;&comma;1&period;&sol;a&colon;&semi;&lt;{6he&nvlt;}&equals;{6hx&bne;}&gt;{6he&nvgt;}&quest;&commat;q&lbrack;&bsol;&rbrack;&Hat;&lowbar;&DiacriticalGrave;5{2y&fjlig;}k&lbrace;&verbar;&rbrace;y&nbsp;&iexcl;&cent;&pound;&curren;&yen;&brvbar;&sect;&die;&copy;&ordf;&laquo;&not;&shy;&circledR;&macr;&deg;&PlusMinus;&sup2;&sup3;&acute;&micro;&para;&centerdot;&cedil;&sup1;&ordm;&raquo;&frac14;&frac12;&frac34;&iquest;&Agrave;&Aacute;&Acirc;&Atilde;&Auml;&angst;&AElig;&Ccedil;&Egrave;&Eacute;&Ecirc;&Euml;&Igrave;&Iacute;&Icirc;&Iuml;&ETH;&Ntilde;&Ograve;&Oacute;&Ocirc;&Otilde;&Ouml;&times;&Oslash;&Ugrave;&Uacute;&Ucirc;&Uuml;&Yacute;&THORN;&szlig;&agrave;&aacute;&acirc;&atilde;&auml;&aring;&aelig;&ccedil;&egrave;&eacute;&ecirc;&euml;&igrave;&iacute;&icirc;&iuml;&eth;&ntilde;&ograve;&oacute;&ocirc;&otilde;&ouml;&div;&oslash;&ugrave;&uacute;&ucirc;&uuml;&yacute;&thorn;&yuml;&Amacr;&amacr;&Abreve;&abreve;&Aogon;&aogon;&Cacute;&cacute;&Ccirc;&ccirc;&Cdot;&cdot;&Ccaron;&ccaron;&Dcaron;&dcaron;&Dstrok;&dstrok;&Emacr;&emacr;2&Edot;&edot;&Eogon;&eogon;&Ecaron;&ecaron;&Gcirc;&gcirc;&Gbreve;&gbreve;&Gdot;&gdot;&Gcedil;1&Hcirc;&hcirc;&Hstrok;&hstrok;&Itilde;&itilde;&Imacr;&imacr;2&Iogon;&iogon;&Idot;&imath;&IJlig;&ijlig;&Jcirc;&jcirc;&Kcedil;&kcedil;&kgreen;&Lacute;&lacute;&Lcedil;&lcedil;&Lcaron;&lcaron;&Lmidot;&lmidot;&Lstrok;&lstrok;&Nacute;&nacute;&Ncedil;&ncedil;&Ncaron;&ncaron;&napos;&ENG;&eng;&Omacr;&omacr;2&Odblac;&odblac;&OElig;&oelig;&Racute;&racute;&Rcedil;&rcedil;&Rcaron;&rcaron;&Sacute;&sacute;&Scirc;&scirc;&Scedil;&scedil;&Scaron;&scaron;&Tcedil;&tcedil;&Tcaron;&tcaron;&Tstrok;&tstrok;&Utilde;&utilde;&Umacr;&umacr;&Ubreve;&ubreve;&Uring;&uring;&Udblac;&udblac;&Uogon;&uogon;&Wcirc;&wcirc;&Ycirc;&ycirc;&Yuml;&Zacute;&zacute;&Zdot;&zdot;&Zcaron;&zcaron;j&fnof;y&imped;1r&gacute;1t&jmath;3y&circ;&caron;g&breve;&DiacriticalDot;&ring;&ogon;&DiacriticalTilde;&dblac;1f&DownBreve;3j&Alpha;&Beta;&Gamma;&Delta;&Epsilon;&Zeta;&Eta;&Theta;&Iota;&Kappa;&Lambda;&Mu;&Nu;&Xi;&Omicron;&Pi;&Rho;1&Sigma;&Tau;&Upsilon;&Phi;&Chi;&Psi;&ohm;7&alpha;&beta;&gamma;&delta;&epsi;&zeta;&eta;&theta;&iota;&kappa;&lambda;&mu;&nu;&xi;&omicron;&pi;&rho;&sigmaf;&sigma;&tau;&upsi;&phi;&chi;&psi;&omega;7&thetasym;&Upsi;2&phiv;&piv;5&Gammad;&digamma;i&kappav;&rhov;3&epsiv;&backepsilon;a&IOcy;&DJcy;&GJcy;&Jukcy;&DScy;&Iukcy;&YIcy;&Jsercy;&LJcy;&NJcy;&TSHcy;&KJcy;1&Ubrcy;&DZcy;&Acy;&Bcy;&Vcy;&Gcy;&Dcy;&IEcy;&ZHcy;&Zcy;&Icy;&Jcy;&Kcy;&Lcy;&Mcy;&Ncy;&Ocy;&Pcy;&Rcy;&Scy;&Tcy;&Ucy;&Fcy;&KHcy;&TScy;&CHcy;&SHcy;&SHCHcy;&HARDcy;&Ycy;&SOFTcy;&Ecy;&YUcy;&YAcy;&acy;&bcy;&vcy;&gcy;&dcy;&iecy;&zhcy;&zcy;&icy;&jcy;&kcy;&lcy;&mcy;&ncy;&ocy;&pcy;&rcy;&scy;&tcy;&ucy;&fcy;&khcy;&tscy;&chcy;&shcy;&shchcy;&hardcy;&ycy;&softcy;&ecy;&yucy;&yacy;1&iocy;&djcy;&gjcy;&jukcy;&dscy;&iukcy;&yicy;&jsercy;&ljcy;&njcy;&tshcy;&kjcy;1&ubrcy;&dzcy;5gi&ensp;&emsp;&emsp13;&emsp14;1&numsp;&puncsp;&ThinSpace;&hairsp;&NegativeMediumSpace;&zwnj;&zwj;&lrm;&rlm;&dash;2&ndash;&mdash;&horbar;&Verbar;1&lsquo;&CloseCurlyQuote;&lsquor;1&ldquo;&CloseCurlyDoubleQuote;&bdquo;1&dagger;&Dagger;&bull;2&nldr;&hellip;9&permil;&pertenk;&prime;&Prime;&tprime;&backprime;3&lsaquo;&rsaquo;3&oline;2&caret;1&hybull;&frasl;a&bsemi;7&qprime;7&MediumSpace;{6bu&ThickSpace;}&NoBreak;&af;&InvisibleTimes;&ic;20&euro;1a&tdot;&DotDot;11&complexes;2&incare;4&gscr;&hamilt;&Hfr;&Hopf;&planckh;&hbar;&imagline;&Ifr;&lagran;&ell;1&naturals;&numero;&copysr;&weierp;&Popf;&Qopf;&realine;&real;&reals;&rx;3&trade;1&integers;2&mho;&zeetrf;&iiota;2&bernou;&Cayleys;1&escr;&Escr;&Fouriertrf;1&Mellintrf;&order;&alefsym;&beth;&gimel;&daleth;c&CapitalDifferentialD;&dd;&ee;&ii;a&frac13;&frac23;&frac15;&frac25;&frac35;&frac45;&frac16;&frac56;&frac18;&frac38;&frac58;&frac78;1d&larr;&ShortUpArrow;&rarr;&darr;&harr;&updownarrow;&nwarr;&nearr;&LowerRightArrow;&LowerLeftArrow;&nlarr;&nrarr;1&rarrw;{mw&nrarrw;}&Larr;&Uarr;&Rarr;&Darr;&larrtl;&rarrtl;&LeftTeeArrow;&mapstoup;&map;&DownTeeArrow;1&hookleftarrow;&hookrightarrow;&larrlp;&looparrowright;&harrw;&nharr;1&lsh;&rsh;&ldsh;&rdsh;1&crarr;&cularr;&curarr;2&circlearrowleft;&circlearrowright;&leftharpoonup;&DownLeftVector;&RightUpVector;&LeftUpVector;&rharu;&DownRightVector;&dharr;&dharl;&RightArrowLeftArrow;&udarr;&LeftArrowRightArrow;&leftleftarrows;&upuparrows;&rightrightarrows;&ddarr;&leftrightharpoons;&Equilibrium;&nlArr;&nhArr;&nrArr;&DoubleLeftArrow;&DoubleUpArrow;&DoubleRightArrow;&dArr;&DoubleLeftRightArrow;&DoubleUpDownArrow;&nwArr;&neArr;&seArr;&swArr;&lAarr;&rAarr;1&zigrarr;6&larrb;&rarrb;f&DownArrowUpArrow;7&loarr;&roarr;&hoarr;&forall;&comp;&part;{mw&npart;}&exist;&nexist;&empty;1&Del;&Element;&NotElement;1&ni;&notni;2&prod;&coprod;&sum;&minus;&MinusPlus;&dotplus;1&Backslash;&lowast;&compfn;1&radic;2&prop;&infin;&angrt;&ang;{6he&nang;}&angmsd;&angsph;&mid;&nmid;&DoubleVerticalBar;&NotDoubleVerticalBar;&and;&or;&cap;{1e68&caps;}&cup;{1e68&cups;}&int;&Int;&iiint;&conint;&Conint;&Cconint;&cwint;&ClockwiseContourIntegral;&awconint;&there4;&becaus;&ratio;&Colon;&dotminus;1&mDDot;&homtht;&sim;{6he&nvsim;}&backsim;{mp&race;}&ac;{mr&acE;}&acd;&VerticalTilde;&NotTilde;&eqsim;{mw&nesim;}&sime;&NotTildeEqual;&cong;&simne;&ncong;&ap;&nap;&ape;&apid;{mw&napid;}&backcong;&asympeq;{6he&nvap;}&bump;{mw&nbump;}&bumpe;{mw&nbumpe;}&doteq;{mw&nedot;}&doteqdot;&efDot;&erDot;&Assign;&ecolon;&ecir;&circeq;1&wedgeq;&veeeq;1&triangleq;2&equest;&ne;&Congruent;{6hx&bnequiv;}&nequiv;1&le;{6he&nvle;}&ge;{6he&nvge;}&lE;{mw&nlE;}&gE;{mw&ngE;}&lnE;{1e68&lvertneqq;}&gnE;{1e68&gvertneqq;}&ll;{mw&nLtv;5uh&nLt;}&gg;{mw&nGtv;5uh&nGt;}&between;&NotCupCap;&nless;&ngt;&nle;&nge;&lesssim;&GreaterTilde;&nlsim;&ngsim;&LessGreater;&gl;&NotLessGreater;&NotGreaterLess;&pr;&sc;&prcue;&sccue;&PrecedesTilde;&scsim;{mw&NotSucceedsTilde;}&NotPrecedes;&NotSucceeds;&sub;{6he&NotSubset;}&sup;{6he&NotSuperset;}&nsub;&nsup;&sube;&supe;&NotSubsetEqual;&NotSupersetEqual;&subne;{1e68&varsubsetneq;}&supne;{1e68&varsupsetneq;}1&cupdot;&UnionPlus;&sqsub;{mw&NotSquareSubset;}&sqsup;{mw&NotSquareSuperset;}&sqsube;&sqsupe;&sqcap;{1e68&sqcaps;}&sqcup;{1e68&sqcups;}&CirclePlus;&CircleMinus;&CircleTimes;&osol;&CircleDot;&circledcirc;&circledast;1&circleddash;&boxplus;&boxminus;&boxtimes;&dotsquare;&RightTee;&dashv;&DownTee;&bot;1&models;&DoubleRightTee;&Vdash;&Vvdash;&VDash;&nvdash;&nvDash;&nVdash;&nVDash;&prurel;1&LeftTriangle;&RightTriangle;&LeftTriangleEqual;{6he&nvltrie;}&RightTriangleEqual;{6he&nvrtrie;}&origof;&imof;&multimap;&hercon;&intcal;&veebar;1&barvee;&angrtvb;&lrtri;&bigwedge;&bigvee;&bigcap;&bigcup;&diam;&sdot;&sstarf;&divideontimes;&bowtie;&ltimes;&rtimes;&leftthreetimes;&rightthreetimes;&backsimeq;&curlyvee;&curlywedge;&Sub;&Sup;&Cap;&Cup;&fork;&epar;&lessdot;&gtdot;&Ll;{mw&nLl;}&Gg;{mw&nGg;}&leg;{1e68&lesg;}&gel;{1e68&gesl;}2&cuepr;&cuesc;&NotPrecedesSlantEqual;&NotSucceedsSlantEqual;&NotSquareSubsetEqual;&NotSquareSupersetEqual;2&lnsim;&gnsim;&precnsim;&scnsim;&nltri;&NotRightTriangle;&nltrie;&NotRightTriangleEqual;&vellip;&ctdot;&utdot;&dtdot;&disin;&isinsv;&isins;&isindot;{mw&notindot;}&notinvc;&notinvb;1&isinE;{mw&notinE;}&nisd;&xnis;&nis;&notnivc;&notnivb;6&barwed;&Barwed;1&lceil;&rceil;&LeftFloor;&rfloor;&drcrop;&dlcrop;&urcrop;&ulcrop;&bnot;1&profline;&profsurf;1&telrec;&target;5&ulcorn;&urcorn;&dlcorn;&drcorn;2&frown;&smile;9&cylcty;&profalar;7&topbot;6&ovbar;1&solbar;1o&angzarr;1f&lmoustache;&rmoustache;2&OverBracket;&bbrk;&bbrktbrk;11&OverParenthesis;&UnderParenthesis;&OverBrace;&UnderBrace;2&trpezium;4&elinters;1n&blank;4k&circledS;1j&boxh;1&boxv;9&boxdr;3&boxdl;3&boxur;3&boxul;3&boxvr;7&boxvl;7&boxhd;7&boxhu;7&boxvh;j&boxH;&boxV;&boxdR;&boxDr;&boxDR;&boxdL;&boxDl;&boxDL;&boxuR;&boxUr;&boxUR;&boxuL;&boxUl;&boxUL;&boxvR;&boxVr;&boxVR;&boxvL;&boxVl;&boxVL;&boxHd;&boxhD;&boxHD;&boxHu;&boxhU;&boxHU;&boxvH;&boxVh;&boxVH;j&uhblk;3&lhblk;3&block;8&blk14;&blk12;&blk34;d&square;8&blacksquare;&EmptyVerySmallSquare;1&rect;&marker;2&fltns;1&bigtriangleup;&blacktriangle;&triangle;2&blacktriangleright;&rtri;3&bigtriangledown;&blacktriangledown;&dtri;2&blacktriangleleft;&ltri;6&loz;&cir;w&tridot;2&bigcirc;8&ultri;&urtri;&lltri;&EmptySmallSquare;&FilledSmallSquare;8&bigstar;&star;7&phone;1d&female;1&male;t&spades;2&clubs;1&hearts;&diamondsuit;3&sung;2&flat;&natural;&sharp;4j&check;3&cross;8&malt;l&sext;x&VerticalSeparator;p&lbbrk;&rbbrk;2c&bsolhsub;&suphsol;s&LeftDoubleBracket;&RightDoubleBracket;&lang;&rang;&Lang;&Rang;&loang;&roang;7&longleftarrow;&longrightarrow;&longleftrightarrow;&DoubleLongLeftArrow;&DoubleLongRightArrow;&DoubleLongLeftRightArrow;1&longmapsto;2&dzigrarr;76&nvlArr;&nvrArr;&nvHarr;&Map;6&lbarr;&bkarow;&lBarr;&dbkarow;&drbkarow;&DDotrahd;&UpArrowBar;&DownArrowBar;2&Rarrtl;2&latail;&ratail;&lAtail;&rAtail;&larrfs;&rarrfs;&larrbfs;&rarrbfs;2&nwarhk;&nearhk;&hksearow;&hkswarow;&nwnear;&nesear;&seswar;&swnwar;8&rarrc;{mw&nrarrc;}1&cudarrr;&ldca;&rdca;&cudarrl;&larrpl;2&curarrm;&cularrp;7&rarrpl;2&harrcir;&Uarrocir;&lurdshar;&ldrushar;2&LeftRightVector;&RightUpDownVector;&DownLeftRightVector;&LeftUpDownVector;&LeftVectorBar;&RightVectorBar;&RightUpVectorBar;&RightDownVectorBar;&DownLeftVectorBar;&DownRightVectorBar;&LeftUpVectorBar;&LeftDownVectorBar;&LeftTeeVector;&RightTeeVector;&RightUpTeeVector;&RightDownTeeVector;&DownLeftTeeVector;&DownRightTeeVector;&LeftUpTeeVector;&LeftDownTeeVector;&lHar;&uHar;&rHar;&dHar;&luruhar;&ldrdhar;&ruluhar;&rdldhar;&lharul;&llhard;&rharul;&lrhard;&udhar;&duhar;&RoundImplies;&erarr;&simrarr;&larrsim;&rarrsim;&rarrap;&ltlarr;1&gtrarr;&subrarr;1&suplarr;&lfisht;&rfisht;&ufisht;&dfisht;5&lopar;&ropar;4&lbrke;&rbrke;&lbrkslu;&rbrksld;&lbrksld;&rbrkslu;&langd;&rangd;&lparlt;&rpargt;&gtlPar;&ltrPar;3&vzigzag;1&vangrt;&angrtvbd;6&ange;&range;&dwangle;&uwangle;&angmsdaa;&angmsdab;&angmsdac;&angmsdad;&angmsdae;&angmsdaf;&angmsdag;&angmsdah;&bemptyv;&demptyv;&cemptyv;&raemptyv;&laemptyv;&ohbar;&omid;&opar;1&operp;1&olcross;&odsold;1&olcir;&ofcir;&olt;&ogt;&cirscir;&cirE;&solb;&bsolb;3&boxbox;3&trisb;&rtriltri;&LeftTriangleBar;{mw&NotLeftTriangleBar;}&RightTriangleBar;{mw&NotRightTriangleBar;}b&iinfin;&infintie;&nvinfin;4&eparsl;&smeparsl;&eqvparsl;5&blacklozenge;8&RuleDelayed;1&dsol;9&bigodot;&bigoplus;&bigotimes;1&biguplus;1&bigsqcup;5&iiiint;&fpartint;2&cirfnint;&awint;&rppolint;&scpolint;&npolint;&pointint;&quatint;&intlarhk;a&pluscir;&plusacir;&simplus;&plusdu;&plussim;&plustwo;1&mcomma;&minusdu;2&loplus;&roplus;&Cross;&timesd;&timesbar;1&smashp;&lotimes;&rotimes;&otimesas;&Otimes;&odiv;&triplus;&triminus;&tritime;&intprod;2&amalg;&capdot;1&ncup;&ncap;&capand;&cupor;&cupcap;&capcup;&cupbrcap;&capbrcup;&cupcup;&capcap;&ccups;&ccaps;2&ccupssm;2&And;&Or;&andand;&oror;&orslope;&andslope;1&andv;&orv;&andd;&ord;1&wedbar;6&sdote;3&simdot;2&congdot;{mw&ncongdot;}&easter;&apacir;&apE;{mw&napE;}&eplus;&pluse;&Esim;&Colone;&Equal;1&ddotseq;&equivDD;&ltcir;&gtcir;&ltquest;&gtquest;&leqslant;{mw&nleqslant;}&geqslant;{mw&ngeqslant;}&lesdot;&gesdot;&lesdoto;&gesdoto;&lesdotor;&gesdotol;&lap;&gap;&lne;&gne;&lnap;&gnap;&lEg;&gEl;&lsime;&gsime;&lsimg;&gsiml;&lgE;&glE;&lesges;&gesles;&els;&egs;&elsdot;&egsdot;&el;&eg;2&siml;&simg;&simlE;&simgE;&LessLess;{mw&NotNestedLessLess;}&GreaterGreater;{mw&NotNestedGreaterGreater;}1&glj;&gla;&ltcc;&gtcc;&lescc;&gescc;&smt;&lat;&smte;{1e68&smtes;}&late;{1e68&lates;}&bumpE;&PrecedesEqual;{mw&NotPrecedesEqual;}&sce;{mw&NotSucceedsEqual;}2&prE;&scE;&precneqq;&scnE;&prap;&scap;&precnapprox;&scnap;&Pr;&Sc;&subdot;&supdot;&subplus;&supplus;&submult;&supmult;&subedot;&supedot;&subE;{mw&nsubE;}&supE;{mw&nsupE;}&subsim;&supsim;2&subnE;{1e68&varsubsetneqq;}&supnE;{1e68&varsupsetneqq;}2&csub;&csup;&csube;&csupe;&subsup;&supsub;&subsub;&supsup;&suphsub;&supdsub;&forkv;&topfork;&mlcp;8&Dashv;1&Vdashl;&Barv;&vBar;&vBarv;1&Vbar;&Not;&bNot;&rnmid;&cirmid;&midcir;&topcir;&nhpar;&parsim;9&parsl;{6hx&nparsl;}y7r{17ks&Ascr;1&Cscr;&Dscr;2&Gscr;2&Jscr;&Kscr;2&Nscr;&Oscr;&Pscr;&Qscr;1&Sscr;&Tscr;&Uscr;&Vscr;&Wscr;&Xscr;&Yscr;&Zscr;&ascr;&bscr;&cscr;&dscr;1&fscr;1&hscr;&iscr;&jscr;&kscr;&lscr;&mscr;&nscr;1&pscr;&qscr;&rscr;&sscr;&tscr;&uscr;&vscr;&wscr;&xscr;&yscr;&zscr;1g&Afr;&Bfr;1&Dfr;&Efr;&Ffr;&Gfr;2&Jfr;&Kfr;&Lfr;&Mfr;&Nfr;&Ofr;&Pfr;&Qfr;1&Sfr;&Tfr;&Ufr;&Vfr;&Wfr;&Xfr;&Yfr;1&afr;&bfr;&cfr;&dfr;&efr;&ffr;&gfr;&hfr;&ifr;&jfr;&kfr;&lfr;&mfr;&nfr;&ofr;&pfr;&qfr;&rfr;&sfr;&tfr;&ufr;&vfr;&wfr;&xfr;&yfr;&zfr;&Aopf;&Bopf;1&Dopf;&Eopf;&Fopf;&Gopf;1&Iopf;&Jopf;&Kopf;&Lopf;&Mopf;1&Oopf;3&Sopf;&Topf;&Uopf;&Vopf;&Wopf;&Xopf;&Yopf;1&aopf;&bopf;&copf;&dopf;&eopf;&fopf;&gopf;&hopf;&iopf;&jopf;&kopf;&lopf;&mopf;&nopf;&oopf;&popf;&qopf;&ropf;&sopf;&topf;&uopf;&vopf;&wopf;&xopf;&yopf;&zopf;}6ve&fflig;&filig;&fllig;&ffilig;&ffllig;`),$i=/* #__PURE__ */ new Uint32Array([5632,4227923966,4160749569,939524097]),ea=/* #__PURE__ */ new Uint32Array([0,1342177476,0,0]);function encodeHTML(e){return encodeHTMLTrieRe($i,e)}function encodeNonAsciiHTML(e){return encodeHTMLTrieRe(ea,e)}function encodeHTMLTrieRe(e,t){let n,r=0,{length:i}=t;for(let a=0;a<i;a++){let o=t.charCodeAt(a);if(o<128&&!(e[o>>>5]>>>o&1))continue;n===void 0?n=t.substring(0,a):r!==a&&(n+=t.substring(r,a));let s=Qi.get(o);if(typeof s==`object`){if(a+1<i){let e=t.charCodeAt(a+1),i=typeof s.next==`number`?s.next===e?s.nextValue:void 0:s.next.get(e);if(i!==void 0){n+=i,a++,r=a+1;continue}}s=s.value}if(s===void 0){let e=Ji(t,a);n+=`&#x${e.toString(16)};`,e!==o&&a++,r=a+1}else n+=s,r=a+1}return n===void 0?t:(r<i&&(n+=t.substr(r)),n)}var ta;(function(e){e[e.XML=0]=`XML`,e[e.HTML=1]=`HTML`})(ta||={});var na;(function(e){e[e.UTF8=0]=`UTF8`,e[e.ASCII=1]=`ASCII`,e[e.Extensive=2]=`Extensive`,e[e.Attribute=3]=`Attribute`,e[e.Text=4]=`Text`})(na||={});function encode(e,t=ta.XML){let{mode:n=na.Extensive,level:r=ta.XML}=typeof t==`number`?{level:t}:t;switch(n){case na.UTF8:return Yi(e);case na.Attribute:return Xi(e);case na.Text:return Zi(e);case na.ASCII:return r===ta.HTML?encodeNonAsciiHTML(e):encodeXML$1(e);case na.Extensive:default:return r===ta.HTML?encodeHTML(e):encodeXML$1(e)}}var Node=class{constructor(e=null,t){this.parentNode=e,this.childNodes=[],Object.defineProperty(this,"range",{enumerable:!1,writable:!0,configurable:!0,value:t??[-1,-1]})}remove(){if(this.parentNode){let e=this.parentNode.childNodes;this.parentNode.childNodes=e.filter(e=>this!==e),this.parentNode=null}return this}get innerText(){return this.rawText}get textContent(){return decodeHTML(this.rawText)}set textContent(e){this.rawText=encode(e)}},ra=/* @__PURE__ */ function(e){return e[e.ELEMENT_NODE=1]=`ELEMENT_NODE`,e[e.TEXT_NODE=3]=`TEXT_NODE`,e[e.COMMENT_NODE=8]=`COMMENT_NODE`,e}(ra||{}),ia=class CommentNode extends Node{clone(){return new CommentNode(this.rawText,null,void 0,this.rawTagName)}constructor(e,t=null,n,r=`!--`){super(t,n),this.rawText=e,this.rawTagName=r,this.nodeType=8}get text(){return this.rawText}toString(){return`<!--${this.rawText}-->`}},X;(function(e){e.Root=`root`,e.Text=`text`,e.Directive=`directive`,e.Comment=`comment`,e.Script=`script`,e.Style=`style`,e.Tag=`tag`,e.CDATA=`cdata`,e.Doctype=`doctype`})(X||={});function isTag$2(e){return e.type===X.Tag||e.type===X.Script||e.type===X.Style}const aa=X.Root,oa=X.Text,sa=X.Directive,ca=X.Comment,la=X.Script,ua=X.Style,da=X.Tag,fa=X.CDATA,pa=X.Doctype;function ownKeys(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function _objectSpread2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?ownKeys(Object(n),!0).forEach(function(t){_defineProperty(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ownKeys(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function isTag$1(e){return isTag$2(e)}function isCDATA(e){return e.type===X.CDATA}function isText(e){return e.type===X.Text}function isComment(e){return e.type===X.Comment}function isDocument(e){return e.type===X.Root}function hasChildren(e){return Object.prototype.hasOwnProperty.call(e,`children`)}const ma=/["&'<>$\x80-\uFFFF]/g,ha=/* @__PURE__ */ new Map([[34,`&quot;`],[38,`&amp;`],[39,`&apos;`],[60,`&lt;`],[62,`&gt;`]]),ga=String.prototype.codePointAt==null?(e,t)=>(e.charCodeAt(t)&64512)==55296?(e.charCodeAt(t)-55296)*1024+e.charCodeAt(t+1)-56320+65536:e.charCodeAt(t):(e,t)=>e.codePointAt(t);function encodeXML(e){let t=``,n=0,r;for(;(r=ma.exec(e))!==null;){let i=r.index,a=e.charCodeAt(i),o=ha.get(a);o===void 0?(t+=`${e.substring(n,i)}&#x${ga(e,i).toString(16)};`,n=ma.lastIndex+=Number((a&64512)==55296)):(t+=e.substring(n,i)+o,n=i+1)}return t+e.substr(n)}function getEscaper(e,t){return function escape(n){let r,i=0,a=``;for(;r=e.exec(n);)i!==r.index&&(a+=n.substring(i,r.index)),a+=t.get(r[0].charCodeAt(0)),i=r.index+1;return a+n.substring(i)}}const _a=getEscaper(/["&\u00A0]/g,/* @__PURE__ */ new Map([[34,`&quot;`],[38,`&amp;`],[160,`&nbsp;`]])),va=getEscaper(/[&<>\u00A0]/g,/* @__PURE__ */ new Map([[38,`&amp;`],[60,`&lt;`],[62,`&gt;`],[160,`&nbsp;`]])),ya=new Map((/* @__PURE__ */ `altGlyph.altGlyphDef.altGlyphItem.animateColor.animateMotion.animateTransform.clipPath.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.foreignObject.glyphRef.linearGradient.radialGradient.textPath`.split(`.`)).map(e=>[e.toLowerCase(),e])),ba=new Map((/* @__PURE__ */ `definitionURL.attributeName.attributeType.baseFrequency.baseProfile.calcMode.clipPathUnits.diffuseConstant.edgeMode.filterUnits.glyphRef.gradientTransform.gradientUnits.kernelMatrix.kernelUnitLength.keyPoints.keySplines.keyTimes.lengthAdjust.limitingConeAngle.markerHeight.markerUnits.markerWidth.maskContentUnits.maskUnits.numOctaves.pathLength.patternContentUnits.patternTransform.patternUnits.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.refX.refY.repeatCount.repeatDur.requiredExtensions.requiredFeatures.specularConstant.specularExponent.spreadMethod.startOffset.stdDeviation.stitchTiles.surfaceScale.systemLanguage.tableValues.targetX.targetY.textLength.viewBox.viewTarget.xChannelSelector.yChannelSelector.zoomAndPan`.split(`.`)).map(e=>[e.toLowerCase(),e])),xa=/* @__PURE__ */ new Set([`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`]);function replaceQuotes(e){return e.replace(/"/g,`&quot;`)}function formatAttributes(e,t){if(!e)return;let n=(t.encodeEntities??t.decodeEntities)===!1?replaceQuotes:t.xmlMode||t.encodeEntities!==`utf8`?encodeXML:_a;return Object.keys(e).map(r=>{let i=e[r]??``;return t.xmlMode===`foreign`&&(r=ba.get(r)??r),!t.emptyAttrs&&!t.xmlMode&&i===``?r:`${r}="${n(i)}"`}).join(` `)}const Sa=/* @__PURE__ */ new Set([`area`,`base`,`basefont`,`br`,`col`,`command`,`embed`,`frame`,`hr`,`img`,`input`,`isindex`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`]);function render(e,t={}){let n=`length`in e?e:[e],r=``;for(let e=0;e<n.length;e++)r+=renderNode(n[e],t);return r}function renderNode(e,t){switch(e.type){case aa:return render(e.children,t);case pa:case sa:return renderDirective(e);case ca:return renderComment(e);case fa:return renderCdata(e);case la:case ua:case da:return renderTag(e,t);case oa:return renderText(e,t)}}const Ca=/* @__PURE__ */ new Set([`mi`,`mo`,`mn`,`ms`,`mtext`,`annotation-xml`,`foreignObject`,`desc`,`title`]),wa=/* @__PURE__ */ new Set([`svg`,`math`]);function renderTag(e,t){t.xmlMode===`foreign`&&(e.name=ya.get(e.name)??e.name,e.parent&&Ca.has(e.parent.name)&&(t=_objectSpread2(_objectSpread2({},t),{},{xmlMode:!1}))),!t.xmlMode&&wa.has(e.name)&&(t=_objectSpread2(_objectSpread2({},t),{},{xmlMode:`foreign`}));let n=`<${e.name}`,r=formatAttributes(e.attribs,t);return r&&(n+=` ${r}`),e.children.length===0&&(t.xmlMode?t.selfClosingTags!==!1:t.selfClosingTags&&Sa.has(e.name))?(t.xmlMode||(n+=` `),n+=`/>`):(n+=`>`,e.children.length>0&&(n+=render(e.children,t)),(t.xmlMode||!Sa.has(e.name))&&(n+=`</${e.name}>`)),n}function renderDirective(e){return`<${e.data}>`}function renderText(e,t){let n=e.data||``;return(t.encodeEntities??t.decodeEntities)!==!1&&!(!t.xmlMode&&e.parent&&xa.has(e.parent.name))&&(n=t.xmlMode||t.encodeEntities!==`utf8`?encodeXML(n):va(n)),n}function renderCdata(e){return`<![CDATA[${e.children[0].data}]]>`}function renderComment(e){return`<!--${e.data}-->`}function getOuterHTML(e,t){return render(e,t)}function getInnerHTML(e,t){return hasChildren(e)?e.children.map(e=>getOuterHTML(e,t)).join(``):``}function getText$1(e){return Array.isArray(e)?e.map(getText$1).join(``):isTag$1(e)?e.name===`br`?`
`:getText$1(e.children):isCDATA(e)?getText$1(e.children):isText(e)?e.data:``}function textContent(e){return Array.isArray(e)?e.map(textContent).join(``):hasChildren(e)&&!isComment(e)?textContent(e.children):isText(e)?e.data:``}function innerText(e){return Array.isArray(e)?e.map(innerText).join(``):hasChildren(e)&&(e.type===X.Tag||isCDATA(e))?innerText(e.children):isText(e)?e.data:``}function getChildren$1(e){return hasChildren(e)?e.children:[]}function getParent$1(e){return e.parent||null}function getSiblings$1(e){let t=getParent$1(e);if(t!=null)return getChildren$1(t);let n=[e],{prev:r,next:i}=e;for(;r!=null;)n.unshift(r),{prev:r}=r;for(;i!=null;)n.push(i),{next:i}=i;return n}function getAttributeValue$1(e,t){return e.attribs?.[t]}function hasAttrib$1(e,t){return e.attribs!=null&&Object.prototype.hasOwnProperty.call(e.attribs,t)&&e.attribs[t]!=null}function getName$1(e){return e.name}function nextElementSibling(e){let{next:t}=e;for(;t!==null&&!isTag$1(t);)({next:t}=t);return t}function prevElementSibling(e){let{prev:t}=e;for(;t!==null&&!isTag$1(t);)({prev:t}=t);return t}function removeElement(e){if(e.prev&&(e.prev.next=e.next),e.next&&(e.next.prev=e.prev),e.parent){let t=e.parent.children,n=t.lastIndexOf(e);n>=0&&t.splice(n,1)}e.next=null,e.prev=null,e.parent=null}function replaceElement(e,t){let n=t.prev=e.prev;n&&(n.next=t);let r=t.next=e.next;r&&(r.prev=t);let i=t.parent=e.parent;if(i){let n=i.children;n[n.lastIndexOf(e)]=t,e.parent=null}}function appendChild(e,t){if(removeElement(t),t.next=null,t.parent=e,e.children.push(t)>1){let n=e.children[e.children.length-2];n.next=t,t.prev=n}else t.prev=null}function append(e,t){removeElement(t);let{parent:n}=e,r=e.next;if(t.next=r,t.prev=e,e.next=t,t.parent=n,r){if(r.prev=t,n){let e=n.children;e.splice(e.lastIndexOf(r),0,t)}}else n&&n.children.push(t)}function prependChild(e,t){if(removeElement(t),t.parent=e,t.prev=null,e.children.unshift(t)!==1){let n=e.children[1];n.prev=t,t.next=n}else t.next=null}function prepend(e,t){removeElement(t);let{parent:n}=e;if(n){let r=n.children;r.splice(r.indexOf(e),0,t)}e.prev&&(e.prev.next=t),t.parent=n,t.prev=e.prev,t.next=e,e.prev=t}function filter(e,t,n=!0,r=1/0){return find(e,Array.isArray(t)?t:[t],n,r)}function find(e,t,n,r){let i=[],a=[Array.isArray(t)?t:[t]],o=[0];for(;;){if(o[0]>=a[0].length){if(o.length===1)return i;a.shift(),o.shift();continue}let t=a[0][o[0]++];if(e(t)&&(i.push(t),--r<=0))return i;n&&hasChildren(t)&&t.children.length>0&&(o.unshift(0),a.unshift(t.children))}}function findOneChild(e,t){return t.find(e)}function findOne$1(e,t,n=!0){let r=Array.isArray(t)?t:[t];for(let t=0;t<r.length;t++){let i=r[t];if(isTag$1(i)&&e(i))return i;if(n&&hasChildren(i)&&i.children.length>0){let t=findOne$1(e,i.children,!0);if(t)return t}}return null}function existsOne$1(e,t){return(Array.isArray(t)?t:[t]).some(t=>isTag$1(t)&&e(t)||hasChildren(t)&&existsOne$1(e,t.children))}function findAll$1(e,t){let n=[],r=[Array.isArray(t)?t:[t]],i=[0];for(;;){if(i[0]>=r[0].length){if(r.length===1)return n;r.shift(),i.shift();continue}let t=r[0][i[0]++];isTag$1(t)&&e(t)&&n.push(t),hasChildren(t)&&t.children.length>0&&(i.unshift(0),r.unshift(t.children))}}const Ta={tag_name(e){return typeof e==`function`?t=>isTag$1(t)&&e(t.name):e===`*`?isTag$1:t=>isTag$1(t)&&t.name===e},tag_type(e){return typeof e==`function`?t=>e(t.type):t=>t.type===e},tag_contains(e){return typeof e==`function`?t=>isText(t)&&e(t.data):t=>isText(t)&&t.data===e}};function getAttribCheck(e,t){return typeof t==`function`?n=>isTag$1(n)&&t(n.attribs[e]):n=>isTag$1(n)&&n.attribs[e]===t}function combineFuncs(e,t){return n=>e(n)||t(n)}function compileTest(e){let t=Object.keys(e).map(t=>{let n=e[t];return Object.prototype.hasOwnProperty.call(Ta,t)?Ta[t](n):getAttribCheck(t,n)});return t.length===0?null:t.reduce(combineFuncs)}function testElement(e,t){let n=compileTest(e);return!n||n(t)}function getElements(e,t,n,r=1/0){let i=compileTest(e);return i?filter(i,t,n,r):[]}function getElementById(e,t,n=!0){return Array.isArray(t)||(t=[t]),findOne$1(getAttribCheck(`id`,e),t,n)}function getElementsByTagName(e,t,n=!0,r=1/0){return filter(Ta.tag_name(e),t,n,r)}function getElementsByClassName(e,t,n=!0,r=1/0){return filter(getAttribCheck(`class`,e),t,n,r)}function getElementsByTagType(e,t,n=!0,r=1/0){return filter(Ta.tag_type(e),t,n,r)}function removeSubsets$1(e){let t=e.length;for(;--t>=0;){let n=e[t];if(t>0&&e.lastIndexOf(n,t-1)>=0)e.splice(t,1);else for(let r=n.parent;r;r=r.parent)if(e.includes(r)){e.splice(t,1);break}}return e}var Ea;(function(e){e[e.DISCONNECTED=1]=`DISCONNECTED`,e[e.PRECEDING=2]=`PRECEDING`,e[e.FOLLOWING=4]=`FOLLOWING`,e[e.CONTAINS=8]=`CONTAINS`,e[e.CONTAINED_BY=16]=`CONTAINED_BY`})(Ea||={});function compareDocumentPosition(e,t){let n=[],r=[];if(e===t)return 0;let i=hasChildren(e)?e:e.parent;for(;i;)n.unshift(i),i=i.parent;for(i=hasChildren(t)?t:t.parent;i;)r.unshift(i),i=i.parent;let a=Math.min(n.length,r.length),o=0;for(;o<a&&n[o]===r[o];)o++;if(o===0)return Ea.DISCONNECTED;let s=n[o-1],c=s.children,l=n[o],u=r[o];return c.indexOf(l)>c.indexOf(u)?s===t?Ea.FOLLOWING|Ea.CONTAINED_BY:Ea.FOLLOWING:s===e?Ea.PRECEDING|Ea.CONTAINS:Ea.PRECEDING}function uniqueSort(e){return e=e.filter((e,t,n)=>!n.includes(e,t+1)),e.sort((e,t)=>{let n=compareDocumentPosition(e,t);return n&Ea.PRECEDING?-1:n&Ea.FOLLOWING?1:0}),e}function getFeed(e){let t=getOneElement(isValidFeed,e);return t?t.name===`feed`?getAtomFeed(t):getRssFeed(t):null}function getAtomFeed(e){let t=e.children,n={type:`atom`,items:getElementsByTagName(`entry`,t).map(e=>{let{children:t}=e,n={media:getMediaElements(t)};addConditionally(n,`id`,`id`,t),addConditionally(n,`title`,`title`,t);let r=getOneElement(`link`,t)?.attribs.href;r&&(n.link=r);let i=fetch(`summary`,t)||fetch(`content`,t);i&&(n.description=i);let a=fetch(`updated`,t);return a&&(n.pubDate=new Date(a)),n})};addConditionally(n,`id`,`id`,t),addConditionally(n,`title`,`title`,t);let r=getOneElement(`link`,t)?.attribs.href;r&&(n.link=r),addConditionally(n,`description`,`subtitle`,t);let i=fetch(`updated`,t);return i&&(n.updated=new Date(i)),addConditionally(n,`author`,`email`,t,!0),n}function getRssFeed(e){let t=getOneElement(`channel`,e.children)?.children??[],n={type:e.name.substr(0,3),id:``,items:getElementsByTagName(`item`,e.children).map(e=>{let{children:t}=e,n={media:getMediaElements(t)};addConditionally(n,`id`,`guid`,t),addConditionally(n,`title`,`title`,t),addConditionally(n,`link`,`link`,t),addConditionally(n,`description`,`description`,t);let r=fetch(`pubDate`,t)||fetch(`dc:date`,t);return r&&(n.pubDate=new Date(r)),n})};addConditionally(n,`title`,`title`,t),addConditionally(n,`link`,`link`,t),addConditionally(n,`description`,`description`,t);let r=fetch(`lastBuildDate`,t);return r&&(n.updated=new Date(r)),addConditionally(n,`author`,`managingEditor`,t,!0),n}const Da=[`url`,`type`,`lang`],Oa=[`fileSize`,`bitrate`,`framerate`,`samplingrate`,`channels`,`duration`,`height`,`width`];function getMediaElements(e){return getElementsByTagName(`media:content`,e).map(e=>{let{attribs:t}=e,n={medium:t.medium,isDefault:!!t.isDefault};for(let e of Da)t[e]&&(n[e]=t[e]);for(let e of Oa)t[e]&&(n[e]=parseInt(t[e],10));return t.expression&&(n.expression=t.expression),n})}function getOneElement(e,t){return getElementsByTagName(e,t,!0,1)[0]}function fetch(e,t,n=!1){return textContent(getElementsByTagName(e,t,n,1)).trim()}function addConditionally(e,t,n,r,i=!1){let a=fetch(n,r,i);a&&(e[t]=a)}function isValidFeed(e){return e===`rss`||e===`feed`||e===`rdf:RDF`}var ka=/* @__PURE__ */ __exportAll({DocumentPosition:()=>Ea,append:()=>append,appendChild:()=>appendChild,compareDocumentPosition:()=>compareDocumentPosition,existsOne:()=>existsOne$1,filter:()=>filter,find:()=>find,findAll:()=>findAll$1,findOne:()=>findOne$1,findOneChild:()=>findOneChild,getAttributeValue:()=>getAttributeValue$1,getChildren:()=>getChildren$1,getElementById:()=>getElementById,getElements:()=>getElements,getElementsByClassName:()=>getElementsByClassName,getElementsByTagName:()=>getElementsByTagName,getElementsByTagType:()=>getElementsByTagType,getFeed:()=>getFeed,getInnerHTML:()=>getInnerHTML,getName:()=>getName$1,getOuterHTML:()=>getOuterHTML,getParent:()=>getParent$1,getSiblings:()=>getSiblings$1,getText:()=>getText$1,hasAttrib:()=>hasAttrib$1,hasChildren:()=>hasChildren,innerText:()=>innerText,isCDATA:()=>isCDATA,isComment:()=>isComment,isDocument:()=>isDocument,isTag:()=>isTag$1,isText:()=>isText,nextElementSibling:()=>nextElementSibling,prepend:()=>prepend,prependChild:()=>prependChild,prevElementSibling:()=>prevElementSibling,removeElement:()=>removeElement,removeSubsets:()=>removeSubsets$1,replaceElement:()=>replaceElement,testElement:()=>testElement,textContent:()=>textContent,uniqueSort:()=>uniqueSort}),Aa=/* @__PURE__ */ __commonJSMin(((e,t)=>{t.exports={trueFunc:function trueFunc(){return!0},falseFunc:function falseFunc(){return!1}}})),ja=/* @__PURE__ */ __commonJSMin((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeAction=e.IgnoreCaseMode=e.SelectorType=void 0,(function(e){e.Attribute=`attribute`,e.Pseudo=`pseudo`,e.PseudoElement=`pseudo-element`,e.Tag=`tag`,e.Universal=`universal`,e.Adjacent=`adjacent`,e.Child=`child`,e.Descendant=`descendant`,e.Parent=`parent`,e.Sibling=`sibling`,e.ColumnCombinator=`column-combinator`})(e.SelectorType||={}),e.IgnoreCaseMode={Unknown:null,QuirksMode:`quirks`,IgnoreCase:!0,CaseSensitive:!1},(function(e){e.Any=`any`,e.Element=`element`,e.End=`end`,e.Equals=`equals`,e.Exists=`exists`,e.Hyphen=`hyphen`,e.Not=`not`,e.Start=`start`})(e.AttributeAction||={})})),Ma=/* @__PURE__ */ __commonJSMin((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.parse=e.isTraversal=void 0;var t=ja(),n=/^[^\\#]?(?:\\(?:[\da-f]{1,6}\s?|.)|[\w\-\u00b0-\uFFFF])+/,r=/\\([\da-f]{1,6}\s?|(\s)|.)/gi,i=/* @__PURE__ */ new Map([[126,t.AttributeAction.Element],[94,t.AttributeAction.Start],[36,t.AttributeAction.End],[42,t.AttributeAction.Any],[33,t.AttributeAction.Not],[124,t.AttributeAction.Hyphen]]),a=/* @__PURE__ */ new Set([`has`,`not`,`matches`,`is`,`where`,`host`,`host-context`]);function isTraversal(e){switch(e.type){case t.SelectorType.Adjacent:case t.SelectorType.Child:case t.SelectorType.Descendant:case t.SelectorType.Parent:case t.SelectorType.Sibling:case t.SelectorType.ColumnCombinator:return!0;default:return!1}}e.isTraversal=isTraversal;var o=/* @__PURE__ */ new Set([`contains`,`icontains`]);function funescape(e,t,n){var r=parseInt(t,16)-65536;return r!==r||n?t:r<0?String.fromCharCode(r+65536):String.fromCharCode(r>>10|55296,r&1023|56320)}function unescapeCSS(e){return e.replace(r,funescape)}function isQuote(e){return e===39||e===34}function isWhitespace(e){return e===32||e===9||e===10||e===12||e===13}function parse(e){var t=[],n=parseSelector(t,`${e}`,0);if(n<e.length)throw Error(`Unmatched selector: ${e.slice(n)}`);return t}e.parse=parse;function parseSelector(e,r,s){var c=[];function getName(e){var t=r.slice(s+e).match(n);if(!t)throw Error(`Expected name, found ${r.slice(s)}`);var i=t[0];return s+=e+i.length,unescapeCSS(i)}function stripWhitespace(e){for(s+=e;s<r.length&&isWhitespace(r.charCodeAt(s));)s++}function readValueWithParenthesis(){s+=1;for(var e=s,t=1;t>0&&s<r.length;s++)r.charCodeAt(s)===40&&!isEscaped(s)?t++:r.charCodeAt(s)===41&&!isEscaped(s)&&t--;if(t)throw Error(`Parenthesis not matched`);return unescapeCSS(r.slice(e,s-1))}function isEscaped(e){for(var t=0;r.charCodeAt(--e)===92;)t++;return(t&1)==1}function ensureNotTraversal(){if(c.length>0&&isTraversal(c[c.length-1]))throw Error(`Did not expect successive traversals.`)}function addTraversal(e){c.length>0&&c[c.length-1].type===t.SelectorType.Descendant?c[c.length-1].type=e:(ensureNotTraversal(),c.push({type:e}))}function addSpecialAttribute(e,n){c.push({type:t.SelectorType.Attribute,name:e,action:n,value:getName(1),namespace:null,ignoreCase:`quirks`})}function finalizeSubselector(){if(c.length&&c[c.length-1].type===t.SelectorType.Descendant&&c.pop(),c.length===0)throw Error(`Empty sub-selector`);e.push(c)}if(stripWhitespace(0),r.length===s)return s;loop:for(;s<r.length;){var l=r.charCodeAt(s);switch(l){case 32:case 9:case 10:case 12:case 13:(c.length===0||c[0].type!==t.SelectorType.Descendant)&&(ensureNotTraversal(),c.push({type:t.SelectorType.Descendant})),stripWhitespace(1);break;case 62:addTraversal(t.SelectorType.Child),stripWhitespace(1);break;case 60:addTraversal(t.SelectorType.Parent),stripWhitespace(1);break;case 126:addTraversal(t.SelectorType.Sibling),stripWhitespace(1);break;case 43:addTraversal(t.SelectorType.Adjacent),stripWhitespace(1);break;case 46:addSpecialAttribute(`class`,t.AttributeAction.Element);break;case 35:addSpecialAttribute(`id`,t.AttributeAction.Equals);break;case 91:stripWhitespace(1);var u=void 0,d=null;r.charCodeAt(s)===124?u=getName(1):r.startsWith(`*|`,s)?(d=`*`,u=getName(2)):(u=getName(0),r.charCodeAt(s)===124&&r.charCodeAt(s+1)!==61&&(d=u,u=getName(1))),stripWhitespace(0);var f=t.AttributeAction.Exists,p=i.get(r.charCodeAt(s));if(p){if(f=p,r.charCodeAt(s+1)!==61)throw Error("Expected `=`");stripWhitespace(2)}else r.charCodeAt(s)===61&&(f=t.AttributeAction.Equals,stripWhitespace(1));var m=``,h=null;if(f!==`exists`){if(isQuote(r.charCodeAt(s))){for(var g=r.charCodeAt(s),_=s+1;_<r.length&&(r.charCodeAt(_)!==g||isEscaped(_));)_+=1;if(r.charCodeAt(_)!==g)throw Error(`Attribute value didn't end`);m=unescapeCSS(r.slice(s+1,_)),s=_+1}else{for(var v=s;s<r.length&&(!isWhitespace(r.charCodeAt(s))&&r.charCodeAt(s)!==93||isEscaped(s));)s+=1;m=unescapeCSS(r.slice(v,s))}stripWhitespace(0);var y=r.charCodeAt(s)|32;y===115?(h=!1,stripWhitespace(1)):y===105&&(h=!0,stripWhitespace(1))}if(r.charCodeAt(s)!==93)throw Error(`Attribute selector didn't terminate`);s+=1;var b={type:t.SelectorType.Attribute,name:u,action:f,value:m,namespace:d,ignoreCase:h};c.push(b);break;case 58:if(r.charCodeAt(s+1)===58){c.push({type:t.SelectorType.PseudoElement,name:getName(2).toLowerCase(),data:r.charCodeAt(s)===40?readValueWithParenthesis():null});continue}var x=getName(1).toLowerCase(),S=null;if(r.charCodeAt(s)===40){if(a.has(x)){if(isQuote(r.charCodeAt(s+1)))throw Error(`Pseudo-selector ${x} cannot be quoted`);if(S=[],s=parseSelector(S,r,s+1),r.charCodeAt(s)!==41)throw Error(`Missing closing parenthesis in :${x} (${r})`);s+=1}else{if(S=readValueWithParenthesis(),o.has(x)){var C=S.charCodeAt(0);C===S.charCodeAt(S.length-1)&&isQuote(C)&&(S=S.slice(1,-1))}S=unescapeCSS(S)}}c.push({type:t.SelectorType.Pseudo,name:x,data:S});break;case 44:finalizeSubselector(),c=[],stripWhitespace(1);break;default:if(r.startsWith(`/*`,s)){var w=r.indexOf(`*/`,s+2);if(w<0)throw Error(`Comment was not terminated`);s=w+2,c.length===0&&stripWhitespace(0);break}var d=null,ee=void 0;if(l===42)s+=1,ee=`*`;else if(l===124){if(ee=``,r.charCodeAt(s+1)===124){addTraversal(t.SelectorType.ColumnCombinator),stripWhitespace(2);break}}else if(n.test(r.slice(s)))ee=getName(0);else break loop;r.charCodeAt(s)===124&&r.charCodeAt(s+1)!==124&&(d=ee,r.charCodeAt(s+1)===42?(ee=`*`,s+=2):ee=getName(1)),c.push(ee===`*`?{type:t.SelectorType.Universal,namespace:d}:{type:t.SelectorType.Tag,name:ee,namespace:d})}}return finalizeSubselector(),s}})),Na=/* @__PURE__ */ __commonJSMin((e=>{var t=e&&e.__spreadArray||function(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,a;r<i;r++)(a||!(r in t))&&(a||=Array.prototype.slice.call(t,0,r),a[r]=t[r]);return e.concat(a||Array.prototype.slice.call(t))};Object.defineProperty(e,"__esModule",{value:!0}),e.stringify=void 0;var n=ja(),r=[`\\`,`"`],i=t(t([],r,!0),[`(`,`)`],!1),a=new Set(r.map(function(e){return e.charCodeAt(0)})),o=new Set(i.map(function(e){return e.charCodeAt(0)})),s=new Set(t(t([],i,!0),[`~`,`^`,`$`,`*`,`+`,`!`,`|`,`:`,`[`,`]`,` `,`.`],!1).map(function(e){return e.charCodeAt(0)}));function stringify(e){return e.map(function(e){return e.map(stringifyToken).join(``)}).join(`, `)}e.stringify=stringify;function stringifyToken(e,t,r){switch(e.type){case n.SelectorType.Child:return t===0?`> `:` > `;case n.SelectorType.Parent:return t===0?`< `:` < `;case n.SelectorType.Sibling:return t===0?`~ `:` ~ `;case n.SelectorType.Adjacent:return t===0?`+ `:` + `;case n.SelectorType.Descendant:return` `;case n.SelectorType.ColumnCombinator:return t===0?`|| `:` || `;case n.SelectorType.Universal:return e.namespace===`*`&&t+1<r.length&&`name`in r[t+1]?``:`${getNamespace(e.namespace)}*`;case n.SelectorType.Tag:return getNamespacedName(e);case n.SelectorType.PseudoElement:return`::${escapeName(e.name,s)}${e.data===null?``:`(${escapeName(e.data,o)})`}`;case n.SelectorType.Pseudo:return`:${escapeName(e.name,s)}${e.data===null?``:`(${typeof e.data==`string`?escapeName(e.data,o):stringify(e.data)})`}`;case n.SelectorType.Attribute:if(e.name===`id`&&e.action===n.AttributeAction.Equals&&e.ignoreCase===`quirks`&&!e.namespace)return`#${escapeName(e.value,s)}`;if(e.name===`class`&&e.action===n.AttributeAction.Element&&e.ignoreCase===`quirks`&&!e.namespace)return`.${escapeName(e.value,s)}`;var i=getNamespacedName(e);return e.action===n.AttributeAction.Exists?`[${i}]`:`[${i}${getActionValue(e.action)}="${escapeName(e.value,a)}"${e.ignoreCase===null?``:e.ignoreCase?` i`:` s`}]`}}function getActionValue(e){switch(e){case n.AttributeAction.Equals:return``;case n.AttributeAction.Element:return`~`;case n.AttributeAction.Start:return`^`;case n.AttributeAction.End:return`$`;case n.AttributeAction.Any:return`*`;case n.AttributeAction.Not:return`!`;case n.AttributeAction.Hyphen:return`|`;case n.AttributeAction.Exists:throw Error(`Shouldn't be here`)}}function getNamespacedName(e){return`${getNamespace(e.namespace)}${escapeName(e.name,s)}`}function getNamespace(e){return e===null?``:`${e===`*`?`*`:escapeName(e,s)}|`}function escapeName(e,t){for(var n=0,r=``,i=0;i<e.length;i++)t.has(e.charCodeAt(i))&&(r+=`${e.slice(n,i)}\\${e.charAt(i)}`,n=i+1);return r.length>0?r+e.slice(n):e}})),Pa=/* @__PURE__ */ __commonJSMin((e=>{var t=e&&e.__createBinding||(Object.create?(function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}):(function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]})),n=e&&e.__exportStar||function(e,n){for(var r in e)r!=="default"&&!Object.prototype.hasOwnProperty.call(n,r)&&t(n,e,r)};Object.defineProperty(e,"__esModule",{value:!0}),e.stringify=e.parse=e.isTraversal=void 0,n(ja(),e);var r=Ma();Object.defineProperty(e,"isTraversal",{enumerable:!0,get:function(){return r.isTraversal}}),Object.defineProperty(e,"parse",{enumerable:!0,get:function(){return r.parse}});var i=Na();Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){return i.stringify}})})),Z=/* @__PURE__ */ __toESM(Aa(),1),Q=Pa();const Fa=/* @__PURE__ */ new Map([[Q.SelectorType.Universal,50],[Q.SelectorType.Tag,30],[Q.SelectorType.Attribute,1],[Q.SelectorType.Pseudo,0]]);function isTraversal(e){return!Fa.has(e.type)}const Ia=/* @__PURE__ */ new Map([[Q.AttributeAction.Exists,10],[Q.AttributeAction.Equals,8],[Q.AttributeAction.Not,7],[Q.AttributeAction.Start,6],[Q.AttributeAction.End,6],[Q.AttributeAction.Any,5]]);function sortByProcedure(e){let t=e.map(getProcedure);for(let n=1;n<e.length;n++){let r=t[n];if(!(r<0))for(let i=n-1;i>=0&&r<t[i];i--){let n=e[i+1];e[i+1]=e[i],e[i]=n,t[i+1]=t[i],t[i]=r}}}function getProcedure(e){let t=Fa.get(e.type)??-1;return e.type===Q.SelectorType.Attribute?(t=Ia.get(e.action)??4,e.action===Q.AttributeAction.Equals&&e.name===`id`&&(t=9),e.ignoreCase&&(t>>=1)):e.type===Q.SelectorType.Pseudo&&(e.data?e.name===`has`||e.name===`contains`?t=0:Array.isArray(e.data)?(t=Math.min(...e.data.map(e=>Math.min(...e.map(getProcedure)))),t<0&&(t=0)):t=2:t=3),t}const La=/[-[\]{}()*+?.,\\^$|#\s]/g;function escapeRegex(e){return e.replace(La,`\\$&`)}const Ra=/* @__PURE__ */ new Set(/* @__PURE__ */ `accept.accept-charset.align.alink.axis.bgcolor.charset.checked.clear.codetype.color.compact.declare.defer.dir.direction.disabled.enctype.face.frame.hreflang.http-equiv.lang.language.link.media.method.multiple.nohref.noresize.noshade.nowrap.readonly.rel.rev.rules.scope.scrolling.selected.shape.target.text.type.valign.valuetype.vlink`.split(`.`));function shouldIgnoreCase(e,t){return typeof e.ignoreCase==`boolean`?e.ignoreCase:e.ignoreCase===`quirks`?!!t.quirksMode:!t.xmlMode&&Ra.has(e.name)}const za={equals(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t;return shouldIgnoreCase(t,n)?(a=a.toLowerCase(),t=>{let n=r.getAttributeValue(t,i);return n!=null&&n.length===a.length&&n.toLowerCase()===a&&e(t)}):t=>r.getAttributeValue(t,i)===a&&e(t)},hyphen(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t,o=a.length;return shouldIgnoreCase(t,n)?(a=a.toLowerCase(),function hyphenIC(t){let n=r.getAttributeValue(t,i);return n!=null&&(n.length===o||n.charAt(o)===`-`)&&n.substr(0,o).toLowerCase()===a&&e(t)}):function hyphen(t){let n=r.getAttributeValue(t,i);return n!=null&&(n.length===o||n.charAt(o)===`-`)&&n.substr(0,o)===a&&e(t)}},element(e,t,n){let{adapter:r}=n,{name:i,value:a}=t;if(/\s/.test(a))return Z.default.falseFunc;let o=RegExp(`(?:^|\\s)${escapeRegex(a)}(?:$|\\s)`,shouldIgnoreCase(t,n)?`i`:``);return function element(t){let n=r.getAttributeValue(t,i);return n!=null&&n.length>=a.length&&o.test(n)&&e(t)}},exists(e,{name:t},{adapter:n}){return r=>n.hasAttrib(r,t)&&e(r)},start(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t,o=a.length;return o===0?Z.default.falseFunc:shouldIgnoreCase(t,n)?(a=a.toLowerCase(),t=>{let n=r.getAttributeValue(t,i);return n!=null&&n.length>=o&&n.substr(0,o).toLowerCase()===a&&e(t)}):t=>!!r.getAttributeValue(t,i)?.startsWith(a)&&e(t)},end(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t,o=-a.length;return o===0?Z.default.falseFunc:shouldIgnoreCase(t,n)?(a=a.toLowerCase(),t=>r.getAttributeValue(t,i)?.substr(o).toLowerCase()===a&&e(t)):t=>!!r.getAttributeValue(t,i)?.endsWith(a)&&e(t)},any(e,t,n){let{adapter:r}=n,{name:i,value:a}=t;if(a===``)return Z.default.falseFunc;if(shouldIgnoreCase(t,n)){let t=new RegExp(escapeRegex(a),`i`);return function anyIC(n){let o=r.getAttributeValue(n,i);return o!=null&&o.length>=a.length&&t.test(o)&&e(n)}}return t=>!!r.getAttributeValue(t,i)?.includes(a)&&e(t)},not(e,t,n){let{adapter:r}=n,{name:i}=t,{value:a}=t;return a===``?t=>!!r.getAttributeValue(t,i)&&e(t):shouldIgnoreCase(t,n)?(a=a.toLowerCase(),t=>{let n=r.getAttributeValue(t,i);return(n==null||n.length!==a.length||n.toLowerCase()!==a)&&e(t)}):t=>r.getAttributeValue(t,i)!==a&&e(t)}},Ba=/* @__PURE__ */ new Set([9,10,12,13,32]);function parse$4(e){if(e=e.trim().toLowerCase(),e===`even`)return[2,0];if(e===`odd`)return[2,1];let t=0,n=0,r=readSign(),i=readNumber();if(t<e.length&&e.charAt(t)===`n`&&(t++,n=r*(i??1),skipWhitespace(),t<e.length?(r=readSign(),skipWhitespace(),i=readNumber()):r=i=0),i===null||t<e.length)throw Error(`n-th rule couldn't be parsed ('${e}')`);return[n,r*i];function readSign(){return e.charAt(t)===`-`?(t++,-1):(e.charAt(t)===`+`&&t++,1)}function readNumber(){let n=t,r=0;for(;t<e.length&&e.charCodeAt(t)>=48&&e.charCodeAt(t)<=57;)r=r*10+(e.charCodeAt(t)-48),t++;return t===n?null:r}function skipWhitespace(){for(;t<e.length&&Ba.has(e.charCodeAt(t));)t++}}function compile$2(e){let t=e[0],n=e[1]-1;if(n<0&&t<=0)return Z.default.falseFunc;if(t===-1)return e=>e<=n;if(t===0)return e=>e===n;if(t===1)return n<0?Z.default.trueFunc:e=>e>=n;let r=Math.abs(t),i=(n%r+r)%r;return t>1?e=>e>=n&&e%r===i:e=>e<=n&&e%r===i}function nthCheck(e){return compile$2(parse$4(e))}function getChildFunc(e,t){return n=>{let r=t.getParent(n);return r!=null&&t.isTag(r)&&e(n)}}const Va={contains(e,t,{adapter:n}){return function contains(r){return e(r)&&n.getText(r).includes(t)}},icontains(e,t,{adapter:n}){let r=t.toLowerCase();return function icontains(t){return e(t)&&n.getText(t).toLowerCase().includes(r)}},"nth-child"(e,t,{adapter:n,equals:r}){let i=nthCheck(t);return i===Z.default.falseFunc?Z.default.falseFunc:i===Z.default.trueFunc?getChildFunc(e,n):function nthChild(t){let a=n.getSiblings(t),o=0;for(let e=0;e<a.length&&!r(t,a[e]);e++)n.isTag(a[e])&&o++;return i(o)&&e(t)}},"nth-last-child"(e,t,{adapter:n,equals:r}){let i=nthCheck(t);return i===Z.default.falseFunc?Z.default.falseFunc:i===Z.default.trueFunc?getChildFunc(e,n):function nthLastChild(t){let a=n.getSiblings(t),o=0;for(let e=a.length-1;e>=0&&!r(t,a[e]);e--)n.isTag(a[e])&&o++;return i(o)&&e(t)}},"nth-of-type"(e,t,{adapter:n,equals:r}){let i=nthCheck(t);return i===Z.default.falseFunc?Z.default.falseFunc:i===Z.default.trueFunc?getChildFunc(e,n):function nthOfType(t){let a=n.getSiblings(t),o=0;for(let e=0;e<a.length;e++){let i=a[e];if(r(t,i))break;n.isTag(i)&&n.getName(i)===n.getName(t)&&o++}return i(o)&&e(t)}},"nth-last-of-type"(e,t,{adapter:n,equals:r}){let i=nthCheck(t);return i===Z.default.falseFunc?Z.default.falseFunc:i===Z.default.trueFunc?getChildFunc(e,n):function nthLastOfType(t){let a=n.getSiblings(t),o=0;for(let e=a.length-1;e>=0;e--){let i=a[e];if(r(t,i))break;n.isTag(i)&&n.getName(i)===n.getName(t)&&o++}return i(o)&&e(t)}},root(e,t,{adapter:n}){return t=>{let r=n.getParent(t);return(r==null||!n.isTag(r))&&e(t)}},scope(e,t,n,r){let{equals:i}=n;return!r||r.length===0?Va.root(e,t,n):r.length===1?t=>i(r[0],t)&&e(t):t=>r.includes(t)&&e(t)},hover:dynamicStatePseudo(`isHovered`),visited:dynamicStatePseudo(`isVisited`),active:dynamicStatePseudo(`isActive`)};function dynamicStatePseudo(e){return function dynamicPseudo(t,n,{adapter:r}){let i=r[e];return typeof i==`function`?function active(e){return i(e)&&t(e)}:Z.default.falseFunc}}const Ha={empty(e,{adapter:t}){return!t.getChildren(e).some(e=>t.isTag(e)||t.getText(e)!==``)},"first-child"(e,{adapter:t,equals:n}){if(t.prevElementSibling)return t.prevElementSibling(e)==null;let r=t.getSiblings(e).find(e=>t.isTag(e));return r!=null&&n(e,r)},"last-child"(e,{adapter:t,equals:n}){let r=t.getSiblings(e);for(let i=r.length-1;i>=0;i--){if(n(e,r[i]))return!0;if(t.isTag(r[i]))break}return!1},"first-of-type"(e,{adapter:t,equals:n}){let r=t.getSiblings(e),i=t.getName(e);for(let a=0;a<r.length;a++){let o=r[a];if(n(e,o))return!0;if(t.isTag(o)&&t.getName(o)===i)break}return!1},"last-of-type"(e,{adapter:t,equals:n}){let r=t.getSiblings(e),i=t.getName(e);for(let a=r.length-1;a>=0;a--){let o=r[a];if(n(e,o))return!0;if(t.isTag(o)&&t.getName(o)===i)break}return!1},"only-of-type"(e,{adapter:t,equals:n}){let r=t.getName(e);return t.getSiblings(e).every(i=>n(e,i)||!t.isTag(i)||t.getName(i)!==r)},"only-child"(e,{adapter:t,equals:n}){return t.getSiblings(e).every(r=>n(e,r)||!t.isTag(r))}};function verifyPseudoArgs(e,t,n,r){if(n===null){if(e.length>r)throw Error(`Pseudo-class :${t} requires an argument`)}else if(e.length===r)throw Error(`Pseudo-class :${t} doesn't have any arguments`)}const Ua={"any-link":`:is(a, area, link)[href]`,link:`:any-link:not(:visited)`,disabled:`:is(
        :is(button, input, select, textarea, optgroup, option)[disabled],
        optgroup[disabled] > option,
        fieldset[disabled]:not(fieldset[disabled] legend:first-of-type *)
    )`,enabled:`:not(:disabled)`,checked:`:is(:is(input[type=radio], input[type=checkbox])[checked], option:selected)`,required:`:is(input, select, textarea)[required]`,optional:`:is(input, select, textarea):not([required])`,selected:`option:is([selected], select:not([multiple]):not(:has(> option[selected])) > :first-of-type)`,checkbox:`[type=checkbox]`,file:`[type=file]`,password:`[type=password]`,radio:`[type=radio]`,reset:`[type=reset]`,image:`[type=image]`,submit:`[type=submit]`,parent:`:not(:empty)`,header:`:is(h1, h2, h3, h4, h5, h6)`,button:`:is(button, input[type=button])`,input:`:is(input, textarea, select, button)`,text:`input:is(:not([type!='']), [type=text])`},Wa={};function ensureIsTag(e,t){return e===Z.default.falseFunc?Z.default.falseFunc:n=>t.isTag(n)&&e(n)}function getNextSiblings(e,t){let n=t.getSiblings(e);if(n.length<=1)return[];let r=n.indexOf(e);return r<0||r===n.length-1?[]:n.slice(r+1).filter(t.isTag)}function copyOptions(e){return{xmlMode:!!e.xmlMode,lowerCaseAttributeNames:!!e.lowerCaseAttributeNames,lowerCaseTags:!!e.lowerCaseTags,quirksMode:!!e.quirksMode,cacheResults:!!e.cacheResults,pseudos:e.pseudos,adapter:e.adapter,equals:e.equals}}const is$1=(e,t,n,r,i)=>{let a=i(t,copyOptions(n),r);return a===Z.default.trueFunc?e:a===Z.default.falseFunc?Z.default.falseFunc:t=>a(t)&&e(t)},Ga={is:is$1,matches:is$1,where:is$1,not(e,t,n,r,i){let a=i(t,copyOptions(n),r);return a===Z.default.falseFunc?e:a===Z.default.trueFunc?Z.default.falseFunc:t=>!a(t)&&e(t)},has(e,t,n,r,i){let{adapter:a}=n,o=copyOptions(n);o.relativeSelector=!0;let s=t.some(e=>e.some(isTraversal))?[Wa]:void 0,c=i(t,o,s);if(c===Z.default.falseFunc)return Z.default.falseFunc;let l=ensureIsTag(c,a);if(s&&c!==Z.default.trueFunc){let{shouldTestNextSiblings:t=!1}=c;return n=>{if(!e(n))return!1;s[0]=n;let r=a.getChildren(n),i=t?[...r,...getNextSiblings(n,a)]:r;return a.existsOne(l,i)}}return t=>e(t)&&a.existsOne(l,a.getChildren(t))}};function compilePseudoSelector(e,t,n,r,i){let{name:a,data:o}=t;if(Array.isArray(o)){if(!(a in Ga))throw Error(`Unknown pseudo-class :${a}(${o})`);return Ga[a](e,o,n,r,i)}let s=n.pseudos?.[a],c=typeof s==`string`?s:Ua[a];if(typeof c==`string`){if(o!=null)throw Error(`Pseudo ${a} doesn't have any arguments`);let t=(0,Q.parse)(c);return Ga.is(e,t,n,r,i)}if(typeof s==`function`)return verifyPseudoArgs(s,a,o,1),t=>s(t,o)&&e(t);if(a in Va)return Va[a](e,o,n,r);if(a in Ha){let t=Ha[a];return verifyPseudoArgs(t,a,o,2),r=>t(r,n,o)&&e(r)}throw Error(`Unknown pseudo-class :${a}`)}function getElementParent(e,t){let n=t.getParent(e);return n&&t.isTag(n)?n:null}function compileGeneralSelector(e,t,n,r,i){let{adapter:a,equals:o}=n;switch(t.type){case Q.SelectorType.PseudoElement:throw Error(`Pseudo-elements are not supported by css-select`);case Q.SelectorType.ColumnCombinator:throw Error(`Column combinators are not yet supported by css-select`);case Q.SelectorType.Attribute:if(t.namespace!=null)throw Error(`Namespaced attributes are not yet supported by css-select`);return(!n.xmlMode||n.lowerCaseAttributeNames)&&(t.name=t.name.toLowerCase()),za[t.action](e,t,n);case Q.SelectorType.Pseudo:return compilePseudoSelector(e,t,n,r,i);case Q.SelectorType.Tag:{if(t.namespace!=null)throw Error(`Namespaced tag names are not yet supported by css-select`);let{name:r}=t;return(!n.xmlMode||n.lowerCaseTags)&&(r=r.toLowerCase()),function tag(t){return a.getName(t)===r&&e(t)}}case Q.SelectorType.Descendant:{if(n.cacheResults===!1||typeof WeakSet>`u`)return function descendant(t){let n=t;for(;n=getElementParent(n,a);)if(e(n))return!0;return!1};let t=/* @__PURE__ */ new WeakSet;return function cachedDescendant(n){let r=n;for(;r=getElementParent(r,a);)if(!t.has(r)){if(a.isTag(r)&&e(r))return!0;t.add(r)}return!1}}case`_flexibleDescendant`:return function flexibleDescendant(t){let n=t;do if(e(n))return!0;while(n=getElementParent(n,a));return!1};case Q.SelectorType.Parent:return function parent(t){return a.getChildren(t).some(t=>a.isTag(t)&&e(t))};case Q.SelectorType.Child:return function child(t){let n=a.getParent(t);return n!=null&&a.isTag(n)&&e(n)};case Q.SelectorType.Sibling:return function sibling(t){let n=a.getSiblings(t);for(let r=0;r<n.length;r++){let i=n[r];if(o(t,i))break;if(a.isTag(i)&&e(i))return!0}return!1};case Q.SelectorType.Adjacent:return a.prevElementSibling?function adjacent(t){let n=a.prevElementSibling(t);return n!=null&&e(n)}:function adjacent(t){let n=a.getSiblings(t),r;for(let e=0;e<n.length;e++){let i=n[e];if(o(t,i))break;a.isTag(i)&&(r=i)}return!!r&&e(r)};case Q.SelectorType.Universal:if(t.namespace!=null&&t.namespace!==`*`)throw Error(`Namespaced universal selectors are not yet supported by css-select`);return e}}function compile$1(e,t,n){return ensureIsTag(compileUnsafe(e,t,n),t.adapter)}function compileUnsafe(e,t,n){return compileToken(typeof e==`string`?(0,Q.parse)(e):e,t,n)}function includesScopePseudo(e){return e.type===Q.SelectorType.Pseudo&&(e.name===`scope`||Array.isArray(e.data)&&e.data.some(e=>e.some(includesScopePseudo)))}const Ka={type:Q.SelectorType.Descendant},qa={type:`_flexibleDescendant`},Ja={type:Q.SelectorType.Pseudo,name:`scope`,data:null};function absolutize(e,{adapter:t},n){let r=!!n?.every(e=>{let n=t.isTag(e)&&t.getParent(e);return e===Wa||n&&t.isTag(n)});for(let t of e){if(!(t.length>0&&isTraversal(t[0])&&t[0].type!==Q.SelectorType.Descendant)){if(r&&!t.some(includesScopePseudo))t.unshift(Ka);else continue}t.unshift(Ja)}}function compileToken(e,t,n){e.forEach(sortByProcedure),n=t.context??n;let r=Array.isArray(n),i=n&&(Array.isArray(n)?n:[n]);if(t.relativeSelector!==!1)absolutize(e,t,i);else if(e.some(e=>e.length>0&&isTraversal(e[0])))throw Error("Relative selectors are not allowed when the `relativeSelector` option is disabled");let a=!1,o=e.map(e=>{if(e.length>=2){let[t,n]=e;t.type!==Q.SelectorType.Pseudo||t.name!==`scope`||(r&&n.type===Q.SelectorType.Descendant?e[1]=qa:(n.type===Q.SelectorType.Adjacent||n.type===Q.SelectorType.Sibling)&&(a=!0))}return compileRules(e,t,i)}).reduce(reduceRules,Z.default.falseFunc);return o.shouldTestNextSiblings=a,o}function compileRules(e,t,n){return e.reduce((e,r)=>e===Z.default.falseFunc?Z.default.falseFunc:compileGeneralSelector(e,r,t,n,compileToken),t.rootFunc??Z.default.trueFunc)}function reduceRules(e,t){return t===Z.default.falseFunc||e===Z.default.trueFunc?e:e===Z.default.falseFunc||t===Z.default.trueFunc?t:function combine(n){return e(n)||t(n)}}const defaultEquals=(e,t)=>e===t,Ya={adapter:ka,equals:defaultEquals};function convertOptionFormats(e){let t=e??Ya;return t.adapter??=ka,t.equals??=t.adapter?.equals??defaultEquals,t}function getSelectorFunc(e){return function select(t,n,r){let i=convertOptionFormats(r);typeof t!=`function`&&(t=compileUnsafe(t,i,n));let a=prepareContext(n,i.adapter,t.shouldTestNextSiblings);return e(t,a,i)}}function prepareContext(e,t,n=!1){return n&&(e=appendNextSiblings(e,t)),Array.isArray(e)?t.removeSubsets(e):t.getChildren(e)}function appendNextSiblings(e,t){let n=Array.isArray(e)?e.slice(0):[e],r=n.length;for(let e=0;e<r;e++){let r=getNextSiblings(n[e],t);n.push(...r)}return n}const Xa=getSelectorFunc((e,t,n)=>e===Z.default.falseFunc||!t||t.length===0?[]:n.adapter.findAll(e,t)),Za=getSelectorFunc((e,t,n)=>e===Z.default.falseFunc||!t||t.length===0?null:n.adapter.findOne(e,t));function is(e,t,n){let r=convertOptionFormats(n);return(typeof t==`function`?t:compile$1(t,r))(e)}function arr_back(e){return e[e.length-1]}function isTag(e){return e&&e.nodeType===1}function getAttributeValue(e,t){return isTag(e)?e.getAttribute(t):void 0}function getName(e){return(e&&e.rawTagName||``).toLowerCase()}function getChildren(e){return e&&e.childNodes}function getParent(e){return e?e.parentNode:null}function getText(e){return e.text}function removeSubsets(e){let t=e.length,n,r,i;for(;--t>-1;){for(n=r=e[t],e[t]=null,i=!0;r;){if(e.indexOf(r)>-1){i=!1,e.splice(t,1);break}r=getParent(r)}i&&(e[t]=n)}return e}function existsOne(e,t){return t.some(t=>isTag(t)?e(t)||existsOne(e,getChildren(t)):!1)}function getSiblings(e){let t=getParent(e);return t?getChildren(t):[]}function hasAttrib(e,t){return getAttributeValue(e,t)!==void 0}function findOne(e,t){let n=null;for(let r=0,i=t?.length;r<i&&!n;r++){let i=t[r];if(e(i))n=i;else{let t=getChildren(i);t&&t.length>0&&(n=findOne(e,t))}}return n}function findAll(e,t){let n=[],r=[];for(let e=t.length-1;e>=0;e--)r.push(t[e]);for(;r.length>0;){let t=r.pop();if(!isTag(t))continue;e(t)&&n.push(t);let i=getChildren(t);if(i)for(let e=i.length-1;e>=0;e--)r.push(i[e])}return n}const Qa={isTag,getAttributeValue,getName,getChildren,getParent,getText,removeSubsets,existsOne,getSiblings,hasAttrib,findOne,findAll};var VoidTag=class{constructor(e=!1,t){this.addClosingSlash=e,this.voidTags=Array.isArray(t)?t.reduce((e,t)=>e.add(t.toLowerCase()).add(t.toUpperCase()).add(t),/* @__PURE__ */ new Set):[`area`,`base`,`br`,`col`,`embed`,`hr`,`img`,`input`,`link`,`meta`,`param`,`source`,`track`,`wbr`].reduce((e,t)=>e.add(t.toLowerCase()).add(t.toUpperCase()).add(t),/* @__PURE__ */ new Set)}formatNode(e,t,n){let r=this.addClosingSlash,i=r&&t&&!t.endsWith(` `)?` `:``,a=r?`${i}/`:``;return this.isVoidElement(e.toLowerCase())?`<${e}${t}${a}>`:`<${e}${t}>${n}</${e}>`}isVoidElement(e){return this.voidTags.has(e)}},$a=class TextNode extends Node{clone(){return new TextNode(this._rawText,null)}constructor(e,t=null,n){super(t,n),this.nodeType=3,this.rawTagName=``,this._rawText=e}get rawText(){return this._rawText}set rawText(e){this._rawText=e,this._trimmedRawText=void 0,this._trimmedText=void 0}get trimmedRawText(){return this._trimmedRawText===void 0&&(this._trimmedRawText=trimText(this.rawText)),this._trimmedRawText}get trimmedText(){return this._trimmedText===void 0&&(this._trimmedText=trimText(this.text)),this._trimmedText}get text(){return decodeHTML(this.rawText)}get isWhitespace(){return/^(\s|&nbsp;)*$/.test(this.rawText)}toString(){return this.rawText}};function trimText(e){let t=0,n,r;for(;t>=0&&t<e.length;)/\S/.test(e[t])&&(n===void 0?(n=t,t=e.length):(r=t,t=void 0)),n===void 0?t++:t--;n===void 0&&(n=0),r===void 0&&(r=e.length-1);let i=n>0&&/[^\S\r\n]/.test(e[n-1]),a=r<e.length-1&&/[^\S\r\n]/.test(e[r+1]);return(i?` `:``)+e.slice(n,r+1)+(a?` `:``)}function decode(e){return decodeHTML(e)}function decodeAttribute(e){return decodeHTMLAttribute(e)}const eo=[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`header`,`hgroup`],to=[`details`,`dialog`,`dd`,`div`,`dt`],no=[`fieldset`,`figcaption`,`figure`,`footer`,`form`],ro=[`table`,`td`,`tr`],io=[`address`,`article`,`aside`,`blockquote`,`br`,`hr`,`li`,`main`,`nav`,`ol`,`p`,`pre`,`section`,`ul`],ao=/* @__PURE__ */ new Set;function addToKBlockElement(...e){let addToSet=e=>{for(let t=0;t<e.length;t++){let n=e[t];ao.add(n),ao.add(n.toUpperCase())}};for(let t of e)addToSet(t)}addToKBlockElement(eo,to,no,ro,io);var DOMTokenList=class{_validate(e){if(/\s/.test(e))throw Error(`DOMException in DOMTokenList.add: The token '${e}' contains HTML space characters, which are not valid in tokens.`)}constructor(e=[],t=()=>null){this._set=new Set(e),this._afterUpdate=t}add(e){this._validate(e),this._set.add(e),this._afterUpdate(this)}replace(e,t){this._validate(t),this._set.delete(e),this._set.add(t),this._afterUpdate(this)}remove(e){this._set.delete(e)&&this._afterUpdate(this)}toggle(e){this._validate(e),this._set.has(e)?this._set.delete(e):this._set.add(e),this._afterUpdate(this)}contains(e){return this._set.has(e)}get length(){return this._set.size}values(){return this._set.values()}get value(){return Array.from(this._set.values())}toString(){return Array.from(this._set.values()).join(` `)}},oo=class HTMLElement extends Node{quoteAttribute(e){return e==null?`null`:`"${e.replace(/"/g,`&quot;`)}"`}constructor(e,t,n=``,r=null,i,a=new VoidTag,o={}){if(super(r,i),this.rawAttrs=n,this.voidTag=a,this.nodeType=1,this.rawTagName=e,this.rawAttrs=n||``,this._id=t.id||``,this.childNodes=[],this._parseOptions=o,this.classList=new DOMTokenList(t.class?t.class.split(/\s+/):[],e=>this.setAttribute(`class`,e.toString())),t.id&&(n||(this.rawAttrs=`id="${t.id}"`)),t.class&&!n){let e=`class="${this.classList.toString()}"`;this.rawAttrs?this.rawAttrs+=` ${e}`:this.rawAttrs=e}}removeChild(e){return this.childNodes=this.childNodes.filter(t=>t!==e),this}exchangeChild(e,t){let n=this.childNodes;return this.childNodes=n.map(n=>n===e?t:n),this}get tagName(){return this.rawTagName?this.rawTagName.toUpperCase():this.rawTagName}set tagName(e){this.rawTagName=e.toLowerCase()}get localName(){return this.rawTagName.toLowerCase()}get isVoidElement(){return this.voidTag.isVoidElement(this.localName)}get id(){return this._id}set id(e){this.setAttribute(`id`,e)}get rawText(){return/^br$/i.test(this.rawTagName)?`
`:this.childNodes.reduce((e,t)=>e+=t.rawText,``)}get textContent(){return decode(this.rawText)}set textContent(e){let t=[new $a(encode(e),this)];this.childNodes=t}get text(){return decode(this.rawText)}get structuredText(){let e=[],t=[e];function dfs(n){if(n.nodeType===1)ao.has(n.rawTagName)?(e.length>0&&t.push(e=[]),n.childNodes.forEach(dfs),e.length>0&&t.push(e=[])):n.childNodes.forEach(dfs);else if(n.nodeType===3){if(n.isWhitespace)e.length>0&&(e.prependWhitespace=!0);else{let t=n.trimmedText;e.prependWhitespace&&(t=` ${t}`,e.prependWhitespace=!1),e.push(t)}}}return dfs(this),t.map(e=>e.join(``).replace(/\s{2,}/g,` `).trim()).join(`
`).replace(/\s+$/,``)}toString(){return this.serialize([this])}get innerHTML(){return this.serialize(this.childNodes)}serialize(e){let t=[],n=[...e].reverse();for(;n.length>0;){let e=n.pop();if(typeof e==`string`)t.push(e);else if(e instanceof HTMLElement){let r=e.rawTagName;if(r){let i=e.rawAttrs?` ${e.rawAttrs}`:``;if(e.voidTag.isVoidElement(r.toLowerCase())){t.push(e.voidTag.formatNode(r,i,``));continue}t.push(`<${r}${i}>`),n.push(`</${r}>`)}for(let t=e.childNodes.length-1;t>=0;t--)n.push(e.childNodes[t])}else t.push(e.toString())}return t.join(``)}set innerHTML(e){let t=parse$1(e,this._parseOptions),n=t.childNodes.length?t.childNodes:[new $a(e,this)];resetParent(n,this),resetParent(this.childNodes,null),this.childNodes=n}set_content(e,t={}){if(e instanceof Node)e=[e];else if(typeof e==`string`){t=_objectSpread2(_objectSpread2({},this._parseOptions),t);let n=parse$1(e,t);e=n.childNodes.length?n.childNodes:[new $a(n.innerHTML,this)]}return resetParent(this.childNodes,null),resetParent(e,this),this.childNodes=e,this}replaceWith(...e){let t=this.parentNode,n=e.map(e=>{if(e instanceof Node)return[e];if(typeof e==`string`){let t=parse$1(e,this._parseOptions);return t.childNodes.length?t.childNodes:[new $a(e,this)]}return[]}).flat(),r=t.childNodes.findIndex(e=>e===this);return resetParent([this],null),t.childNodes=[...t.childNodes.slice(0,r),...resetParent(n,t),...t.childNodes.slice(r+1)],this}get outerHTML(){return this.toString()}trimRight(e){for(let t=0;t<this.childNodes.length;t++){let n=this.childNodes[t];if(n.nodeType===1)n.trimRight(e);else{let r=n.rawText.search(e);r>-1&&(n.rawText=n.rawText.substr(0,r),this.childNodes.length=t+1)}}return this}get structure(){let e=[],t=0;function write(n){e.push(`  `.repeat(t)+n)}function dfs(e){let n=e._id?`#${e._id}`:``,r=e.classList.length?`.${e.classList.value.join(`.`)}`:``;write(`${e.rawTagName}${n}${r}`),t++,e.childNodes.forEach(e=>{e.nodeType===1?dfs(e):e.nodeType===3&&(e.isWhitespace||write(`#text`))}),t--}return dfs(this),e.join(`
`)}removeWhitespace(){let e=0;this.childNodes.forEach(t=>{if(t.nodeType===3){if(t.isWhitespace)return;t.rawText=t.trimmedRawText}else t.nodeType===1&&t.removeWhitespace();this.childNodes[e++]=t}),this.childNodes.length=e;let t=Object.keys(this.rawAttributes).map(e=>{let t=this.quoteAttribute(this.rawAttributes[e]);return t===`null`||t===`""`?e:`${e}=${t}`}).join(` `);return this.rawAttrs=t,delete this._rawAttrs,this}querySelectorAll(e){return Xa(e,this,{xmlMode:!0,adapter:Qa})}querySelector(e){return Za(e,this,{xmlMode:!0,adapter:Qa})}matches(e){return is(this,e,{xmlMode:!0,adapter:Qa})}getElementsByTagName(e){let t=e.toUpperCase(),n=[],r=[],i=this,a=0;for(;a!==void 0;){let o;do o=i.childNodes[a++];while(a<i.childNodes.length&&o===void 0);o===void 0?(i=i.parentNode,a=r.pop()):o.nodeType===1&&((e===`*`||o.tagName===t)&&n.push(o),o.childNodes.length>0&&(r.push(a),i=o,a=0))}return n}getElementById(e){let t=[],n=this,r=0;for(;r!==void 0;){let i;do i=n.childNodes[r++];while(r<n.childNodes.length&&i===void 0);if(i===void 0)n=n.parentNode,r=t.pop();else if(i.nodeType===1){if(i._id===e)return i;i.childNodes.length>0&&(t.push(r),n=i,r=0)}}return null}closest(e){let t=/* @__PURE__ */ new Map,n=this,r=null;function findOne(e,n){let r=null;for(let i=0,a=n.length;i<a&&!r;i++){let a=n[i];if(e(a))r=a;else{let n=t.get(a);n&&(r=findOne(e,[n]))}}return r}for(;n;)t.set(n,r),r=n,n=n.parentNode;for(n=this;n;){let r=Za(e,n,{xmlMode:!0,adapter:_objectSpread2(_objectSpread2({},Qa),{},{getChildren(e){let n=t.get(e);return n&&[n]},getSiblings(e){return[e]},findOne,findAll(){return[]}})});if(r)return r;n=n.parentNode}return null}appendChild(e){return this.append(e),e}get attrs(){if(this._attrs)return this._attrs;this._attrs={};let e=this.rawAttributes;for(let t in e){let n=e[t]||``;this._attrs[t.toLowerCase()]=decodeAttribute(n)}return this._attrs}get attributes(){let e={},t=this.rawAttributes;for(let n in t)e[n]=decodeAttribute(t[n]||``);return e}get rawAttributes(){if(this._rawAttrs)return this._rawAttrs;let e={};if(this.rawAttrs){let t=/([_a-zA-Z()[\]#@$.?:][a-zA-Z0-9-._:()[\]#]*)(?:\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+))?/g,n;for(;n=t.exec(this.rawAttrs);){let t=n[1];if(t===`__proto__`)continue;let r=n[2]||null;r&&(r[0]===`'`||r[0]===`"`)&&(r=r.slice(1,r.length-1)),e[t]=e[t]||r}}return this._rawAttrs=e,e}removeAttribute(e){let t=this.rawAttributes;return delete t[e],this._attrs&&delete this._attrs[e],this.rawAttrs=Object.keys(t).map(e=>{let n=this.quoteAttribute(t[e]);return n===`null`||n===`""`?e:`${e}=${n}`}).join(` `),e===`id`&&(this._id=``),this}hasAttribute(e){return e.toLowerCase()in this.attrs}getAttribute(e){return this.attrs[e.toLowerCase()]}setAttribute(e,t){if(arguments.length<2)throw Error(`Failed to execute 'setAttribute' on 'Element'`);let n=e.toLowerCase(),r=this.rawAttributes;for(let t in r)if(t.toLowerCase()===n){e=t;break}return r[e]=String(t),this._attrs&&(this._attrs[n]=decodeAttribute(r[e])),this.rawAttrs=Object.keys(r).map(e=>{let t=this.quoteAttribute(r[e]);return t===`null`||t===`""`?e:`${e}=${t}`}).join(` `),e===`id`&&(this._id=t),this}setAttributes(e){return this._attrs&&delete this._attrs,this._rawAttrs&&delete this._rawAttrs,this.rawAttrs=Object.keys(e).map(t=>{let n=e[t];return n===`null`||n===`""`?t:`${t}=${this.quoteAttribute(String(n))}`}).join(` `),`id`in e&&(this._id=e.id),this}insertAdjacentHTML(e,t){if(arguments.length<2)throw Error(`2 arguments required`);let n=parse$1(t,this._parseOptions);if(e===`afterend`)this.after(...n.childNodes);else if(e===`afterbegin`)this.prepend(...n.childNodes);else if(e===`beforeend`)this.append(...n.childNodes);else if(e===`beforebegin`)this.before(...n.childNodes);else throw Error(`The value provided ('${e}') is not one of 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'`);return this}prepend(...e){let t=resolveInsertable(e);resetParent(t,this),this.childNodes.unshift(...t)}append(...e){let t=resolveInsertable(e);resetParent(t,this),this.childNodes.push(...t)}before(...e){let t=resolveInsertable(e),n=this.parentNode.childNodes;resetParent(t,this.parentNode),n.splice(n.indexOf(this),0,...t)}after(...e){let t=resolveInsertable(e),n=this.parentNode.childNodes;resetParent(t,this.parentNode),n.splice(n.indexOf(this)+1,0,...t)}get nextSibling(){if(this.parentNode){let e=this.parentNode.childNodes,t=0;for(;t<e.length;){let n=e[t++];if(this===n)return e[t]||null}return null}}get nextElementSibling(){if(this.parentNode){let e=this.parentNode.childNodes,t=0,n=!1;for(;t<e.length;){let r=e[t++];if(n){if(r instanceof HTMLElement)return r||null}else this===r&&(n=!0)}return null}}get previousSibling(){if(this.parentNode){let e=this.parentNode.childNodes,t=e.length;for(;t>0;){let n=e[--t];if(this===n)return e[t-1]||null}return null}}get previousElementSibling(){if(this.parentNode){let e=this.parentNode.childNodes,t=e.length,n=!1;for(;t>0;){let r=e[--t];if(n){if(r instanceof HTMLElement)return r||null}else this===r&&(n=!0)}return null}}get children(){let e=[];for(let t of this.childNodes)t instanceof HTMLElement&&e.push(t);return e}get firstChild(){return this.childNodes[0]}get firstElementChild(){return this.children[0]}get lastChild(){return arr_back(this.childNodes)}get lastElementChild(){return this.children[this.children.length-1]}get childElementCount(){return this.children.length}get classNames(){return this.classList.toString()}clone(){return parse$1(this.toString(),this._parseOptions).firstChild}};const so=/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z@\xB7\xC0-\xD6\xD8-\xF6\u00F8-\u03A1\u03A3-\u03D9\u03DB-\u03EF\u03F7-\u03FF\u0400-\u04FF\u0500-\u052F\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E00-\u1E9B\u1F00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2126\u212A-\u212B\u2132\u214E\u2160-\u2188\u2C60-\u2C7F\uA722-\uA787\uA78B-\uA78E\uA790-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA7FF\uAB30-\uAB5A\uAB5C-\uAB5F\uAB64-\uAB65\uFB00-\uFB06\uFB13-\uFB17\uFF21-\uFF3A\uFF41-\uFF5A\x37F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/gu,co=/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z@\xB7\xC0-\xD6\xD8-\xF6\u00F8-\u03A1\u03A3-\u03D9\u03DB-\u03EF\u03F7-\u03FF\u0400-\u04FF\u0500-\u052F\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E00-\u1E9B\u1F00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2126\u212A-\u212B\u2132\u214E\u2160-\u2188\u2C60-\u2C7F\uA722-\uA787\uA78B-\uA78E\uA790-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA7FF\uAB30-\uAB5A\uAB5C-\uAB5F\uAB64-\uAB65\uFB00-\uFB06\uFB13-\uFB17\uFF21-\uFF3A\uFF41-\uFF5A\x37F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/gu,lo=/(?:^|\s)[^\s"'<>=\/]+\s*=\s*[^\s"'<>`]+$/,uo=/(?:^|\s)(id|class)\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+)/gi,fo={li:{li:!0,LI:!0},LI:{li:!0,LI:!0},p:{p:!0,div:!0,P:!0,DIV:!0},P:{p:!0,div:!0,P:!0,DIV:!0},b:{div:!0,DIV:!0},B:{div:!0,DIV:!0},td:{td:!0,th:!0,tr:!0,tbody:!0,tfoot:!0,TD:!0,TH:!0,TR:!0,TBODY:!0,TFOOT:!0},TD:{td:!0,th:!0,tr:!0,tbody:!0,tfoot:!0,TD:!0,TH:!0,TR:!0,TBODY:!0,TFOOT:!0},th:{td:!0,th:!0,tr:!0,tbody:!0,tfoot:!0,TD:!0,TH:!0,TR:!0,TBODY:!0,TFOOT:!0},TH:{td:!0,th:!0,tr:!0,tbody:!0,tfoot:!0,TD:!0,TH:!0,TR:!0,TBODY:!0,TFOOT:!0},tr:{tr:!0,tbody:!0,tfoot:!0,TR:!0,TBODY:!0,TFOOT:!0},TR:{tr:!0,tbody:!0,tfoot:!0,TR:!0,TBODY:!0,TFOOT:!0},thead:{tbody:!0,tfoot:!0,TBODY:!0,TFOOT:!0},THEAD:{tbody:!0,tfoot:!0,TBODY:!0,TFOOT:!0},tbody:{tbody:!0,tfoot:!0,TBODY:!0,TFOOT:!0},TBODY:{tbody:!0,tfoot:!0,TBODY:!0,TFOOT:!0},h1:{h1:!0,H1:!0},H1:{h1:!0,H1:!0},h2:{h2:!0,H2:!0},H2:{h2:!0,H2:!0},h3:{h3:!0,H3:!0},H3:{h3:!0,H3:!0},h4:{h4:!0,H4:!0},H4:{h4:!0,H4:!0},h5:{h5:!0,H5:!0},H5:{h5:!0,H5:!0},h6:{h6:!0,H6:!0},H6:{h6:!0,H6:!0},dt:{dt:!0,dd:!0,DT:!0,DD:!0},DT:{dt:!0,dd:!0,DT:!0,DD:!0},dd:{dt:!0,dd:!0,DT:!0,DD:!0},DD:{dt:!0,dd:!0,DT:!0,DD:!0}},po={li:{ul:!0,ol:!0,UL:!0,OL:!0},LI:{ul:!0,ol:!0,UL:!0,OL:!0},a:{div:!0,DIV:!0},A:{div:!0,DIV:!0},b:{div:!0,DIV:!0},B:{div:!0,DIV:!0},i:{div:!0,DIV:!0},I:{div:!0,DIV:!0},p:{div:!0,DIV:!0},P:{div:!0,DIV:!0},td:{tr:!0,table:!0,thead:!0,tbody:!0,tfoot:!0,TR:!0,TABLE:!0,THEAD:!0,TBODY:!0,TFOOT:!0},TD:{tr:!0,table:!0,thead:!0,tbody:!0,tfoot:!0,TR:!0,TABLE:!0,THEAD:!0,TBODY:!0,TFOOT:!0},th:{tr:!0,table:!0,thead:!0,tbody:!0,tfoot:!0,TR:!0,TABLE:!0,THEAD:!0,TBODY:!0,TFOOT:!0},TH:{tr:!0,table:!0,thead:!0,tbody:!0,tfoot:!0,TR:!0,TABLE:!0,THEAD:!0,TBODY:!0,TFOOT:!0},tr:{table:!0,thead:!0,tbody:!0,tfoot:!0,TABLE:!0,THEAD:!0,TBODY:!0,TFOOT:!0},TR:{table:!0,thead:!0,tbody:!0,tfoot:!0,TABLE:!0,THEAD:!0,TBODY:!0,TFOOT:!0},tbody:{table:!0,TABLE:!0},TBODY:{table:!0,TABLE:!0},tfoot:{table:!0,TABLE:!0},TFOOT:{table:!0,TABLE:!0},dt:{dl:!0,body:!0,html:!0,DL:!0,BODY:!0,HTML:!0},DT:{dl:!0,body:!0,html:!0,DL:!0,BODY:!0,HTML:!0},dd:{dl:!0,body:!0,html:!0,DL:!0,BODY:!0,HTML:!0},DD:{dl:!0,body:!0,html:!0,DL:!0,BODY:!0,HTML:!0}},mo={p:{a:!0,audio:!0,del:!0,ins:!0,map:!0,noscript:!0,video:!0}},ho=`documentfragmentcontainer`;function base_parse(e,t={}){var n,r;let i=new VoidTag(t==null||(n=t.voidTag)==null?void 0:n.closingSlash,t==null||(r=t.voidTag)==null?void 0:r.tags),a=e.includes(`<![CDATA[`),o=a?co:so,s=t.blockTextElements||{script:!0,noscript:!0,style:!0,pre:!0},c=Object.keys(s),l=c.map(e=>RegExp(`^${e}$`,`i`)),u=c.filter(e=>!!s[e]).map(e=>RegExp(`^${e}$`,`i`));function element_should_be_ignore(e){return u.some(t=>t.test(e))}function is_block_text_element(e){return l.some(t=>t.test(e))}let createRange=(e,t)=>[e-b,t-b],d=new oo(null,{},``,null,[0,e.length],i,t),f=d,p=[d],m=-1,h,g;e=`<${ho}>${e}</${ho}>`;let{lowerCaseTagName:_,fixNestedATags:v}=t,y=e.length-28,b=27;for(o.lastIndex=0;g=o.exec(e);){let{0:n,1:r,2:s,3:c,4:l}=g,u=n.length,d=o.lastIndex-u,b=o.lastIndex;if(l&&!r&&lo.test(c)&&!i.isVoidElement(s)&&(c+=l,l=``),m>-1&&m+u<b){let t=e.substring(m,d);f.appendChild(new $a(t,null,createRange(m,d)))}if(m=o.lastIndex,a&&n.startsWith(`<![CDATA[`))f.appendChild(new $a(n,null,createRange(d,b)));else if(s!==ho){if(n[1]===`!`){if(t.comment){let t=e.substring(d+4,b-3);f.appendChild(new ia(t,null,createRange(d,b)))}}else{if(_&&(s=s.toLowerCase()),!r){let n={};for(let e;e=uo.exec(c);){let{1:t,2:r}=e,i=r[0]===`'`||r[0]===`"`;n[t.toLowerCase()]=i?r.slice(1,r.length-1):r}if(!l&&!t.preserveTagNesting)for(var x;fo[f.rawTagName]?.[s];)p.pop(),f=arr_back(p);v&&(s===`a`||s===`A`)&&(h!==void 0&&(p.splice(h),f=arr_back(p)),h=p.length);let a=o.lastIndex,d=a-u;if(f=f.appendChild(new oo(s,n,c.slice(1),null,createRange(d,a),i,t)),p.push(f),is_block_text_element(s)){let t=`</${s}>`,n=_?e.toLocaleLowerCase().indexOf(t,o.lastIndex):e.indexOf(t,o.lastIndex),i=n===-1?y:n;if(element_should_be_ignore(s)){let t=e.substring(a,i);t.length>0&&/\S/.test(t)&&f.appendChild(new $a(t,null,createRange(a,i)))}n===-1?m=o.lastIndex=e.length+1:(m=o.lastIndex=n+t.length,r=`/`)}}if(r||l||i.isVoidElement(s))for(;;){if(h!=null&&(s===`a`||s===`A`)&&(h=void 0),f.rawTagName===s){f.range[1]=createRange(-1,Math.max(m,b))[1],p.pop(),f=arr_back(p);break}{let e=f.tagName;if(po[e]&&po[e][s]){p.pop(),f=arr_back(p);continue}let n=f.rawTagName?f.rawTagName.toLowerCase():``;if(mo[n]){let e=s.toLowerCase();if(p.length>1){let t=p[p.length-2];if(t&&t.rawTagName&&t.rawTagName.toLowerCase()===e&&!mo[n][e]){f.range[1]=createRange(-1,Math.max(m,b))[1],p.pop(),f=arr_back(p);continue}}}if(t.closeAllByClosing===!0){let e;for(e=p.length-2;e>=0&&p[e].rawTagName!==s;e--);if(e>=0){for(;p.length>e;)f.range[1]=createRange(-1,Math.max(m,b))[1],p.pop(),f=arr_back(p);continue}}break}}}}}return p}function parse$1(e,t={}){let n=base_parse(e,t),[r]=n;for(;n.length>1;){let e=n.pop(),r=arr_back(n);e.parentNode&&e.parentNode.parentNode&&(e.parentNode===r&&e.tagName===r.tagName?t.parseNoneClosedTags!==!0&&(r.removeChild(e),reparentChildren(e,r.parentNode),n.pop()):t.parseNoneClosedTags!==!0&&(r.removeChild(e),reparentChildren(e,r)))}return r}function reparentChildren(e,t){let n=e.childNodes;e.childNodes=[];for(let e of n)e.parentNode=null,t.appendChild(e)}function resolveInsertable(e){return e.map(e=>typeof e==`string`?new $a(e):(e.remove(),e))}function resetParent(e,t){return e.map(e=>(e.parentNode=t,e))}function valid(e,t={}){return base_parse(e,t).length===1}function parse(e,t={}){return parse$1(e,t)}parse.parse=parse$1,parse.HTMLElement=oo,parse.CommentNode=ia,parse.valid=valid,parse.Node=Node,parse.TextNode=$a,parse.NodeType=ra;const go=1048576,_o=/* @__PURE__ */ RegExp(`<[a-zA-Z][-.:\\w@\\u00B7\\u00C0-\\uFFFD]{256}`);var UntrustedHtmlLimitError=class extends Error{constructor(e){super(e),this.name=`UntrustedHtmlLimitError`}};function escapeUnterminatedOpeners(e,t,n){let r=e.lastIndexOf(n),i=r===-1?0:Math.max(0,r-t.length+1);return e.includes(t,i)?e.slice(0,i)+e.slice(i).replaceAll(t,`<&#33;${t.slice(2)}`):e}function parseUntrustedHtml(e,t={}){let n=t.maxLength??1048576,r=t.maxDepth??512;if(e.length>n)throw new UntrustedHtmlLimitError(`HTML is too large: ${e.length} > ${n}`);if(_o.test(e))throw new UntrustedHtmlLimitError(`HTML has a tag name longer than 256`);let i=escapeUnterminatedOpeners(e,`<!--`,`-->`);i=escapeUnterminatedOpeners(i,`<![CDATA[`,`]]>`);let a=parse(i,{parseNoneClosedTags:!0}),o=[[a,0]];for(let e=o.pop();e!=null;e=o.pop()){let[t,n]=e;if(n>r)throw new UntrustedHtmlLimitError(`HTML is nested too deeply: > ${r}`);for(let e of t.childNodes)e instanceof oo&&o.push([e,n+1])}return a}var ApRequestCreator=class{static async createSignedPost(e){let t=new fe(e.url),n=e.digest??this.createDigest(e.body),r={url:t.href,method:`POST`,headers:this.#r({Date:(/* @__PURE__ */ new Date()).toUTCString(),Host:t.host,"Content-Type":`application/activity+json`,Digest:n},e.additionalHeaders)},i=await this.#e(r,e.key,[`(request-target)`,`date`,`host`,`digest`]);return{request:r,signingString:i.signingString,signature:i.signature,signatureHeader:i.signatureHeader}}static createDigest(e){return`SHA-256=${ce.createHash(`sha256`).update(e).digest(`base64`)}`}static async createSignedGet(e){let t={url:new fe(e.url).href,method:`GET`,headers:this.#r({Accept:`application/activity+json, application/ld+json; profile="https://www.w3.org/ns/activitystreams"`,Date:(/* @__PURE__ */ new Date()).toUTCString(),Host:new fe(e.url).host},e.additionalHeaders)},n=await this.#e(t,e.key,[`(request-target)`,`date`,`host`]);return{request:t,signingString:n.signingString,signature:n.signature,signatureHeader:n.signatureHeader}}static async#e(e,t,n){let r=this.#t(e,n),i=(await oe(Pi.RsaKeyPair.prototype.sign).bind(Pi.RsaKeyPair.fromPem(t.privateKeyPem))(Buffer.from(r))).toString(`base64`),a=`keyId="${t.keyId}",algorithm="rsa-sha256",headers="${n.join(` `)}",signature="${i}"`;return e.headers=this.#r(e.headers,{Signature:a}),delete e.headers.host,{request:e,signingString:r,signature:i,signatureHeader:a}}static#t(e,t){e.headers=this.#n(e.headers);let n=[];for(let r of t.map(e=>e.toLowerCase()))if(r===`(request-target)`){let t=new fe(e.url),r=t.search||(t.href.split(`#`,1)[0].endsWith(`?`)?`?`:``);n.push(`(request-target): ${e.method.toLowerCase()} ${t.pathname}${r}`)}else n.push(`${r}: ${e.headers[r]}`);return n.join(`
`)}static#n(e){let t={};for(let n of Object.keys(e).filter(t=>t!==`__proto__`&&typeof e[t]==`string`))t[n.toLowerCase()]=e[n];return t}static#r(e,t){return Object.assign(this.#n(e),this.#n(t))}};let vo=class ApRequestService{config;userKeypairService;httpRequestService;loggerService;utilityService;logger;constructor(e,t,n,r,i){this.config=e,this.userKeypairService=t,this.httpRequestService=n,this.loggerService=r,this.utilityService=i,this.logger=this.loggerService?.getLogger(`ap-request`)}async signedPost(e,t,n,r){let i=typeof n==`string`?n:JSON.stringify(n),a=await this.userKeypairService.getUserKeypair(e.id),o=await ApRequestCreator.createSignedPost({key:{privateKeyPem:a.privateKey,keyId:`${this.config.url}/users/${e.id}#main-key`},url:t,body:i,digest:r,additionalHeaders:{}});await this.httpRequestService.send(t,{method:o.request.method,headers:o.request.headers,body:i})}async signedGet(e,t,n=0,r){let i=r??!0,a=await this.userKeypairService.getUserKeypair(t.id),o=await ApRequestCreator.createSignedGet({key:{privateKeyPem:a.privateKey,keyId:`${this.config.url}/users/${t.id}#main-key`},url:e,additionalHeaders:{}}),s=await this.httpRequestService.send(e,{method:o.request.method,headers:o.request.headers},{throwErrorWhenResponseNotOk:!0}),c=s.headers.get(`content-type`);if(s.ok&&(c??``).split(`;`)[0].trimEnd().toLowerCase()===`text/html`&&i===!0){let r=await s.text();try{let i=parseUntrustedHtml(r).querySelector(`head > link[rel="alternate"][type="application/activity+json"]`);if(i){let r=i.getAttribute(`href`);if(r&&this.utilityService.punyHost(e)===this.utilityService.punyHost(r))return await this.signedGet(r,t,n,!1)}}catch{}}validateContentTypeSetAsActivityPub(s);let l=s.url,u=await s.json();return assertActivityMatchesUrl(e,u,l,n),u}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,String,Object,String]),g(`design:returntype`,Promise)],vo.prototype,`signedPost`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Object,dt===void 0?Object:dt,Boolean]),g(`design:returntype`,Promise)],vo.prototype,`signedGet`,null),vo=v([a(),h(0,o(m.config)),g(`design:paramtypes`,[Object,Fi===void 0?Object:Fi,ft===void 0?Object:ft,l===void 0?Object:l,s===void 0?Object:s])],vo);const yo=[`system`,`endedPollNotification`,`postScheduledNote`,`deliver`,`inbox`,`db`,`relationship`,`objectStorage`,`userWebhookDeliver`,`systemWebhookDeliver`],bo=[{name:`tickCharts`,pattern:`55 * * * *`},{name:`resyncCharts`,pattern:`0 0 * * *`},{name:`cleanCharts`,pattern:`0 0 * * *`},{name:`aggregateRetention`,pattern:`0 0 * * *`},{name:`clean`,pattern:`0 0 * * *`},{name:`checkExpiredMutings`,pattern:`*/5 * * * *`},{name:`bakeBufferedReactions`,pattern:`0 0 * * *`},{name:`checkModeratorsActivity`,pattern:`30 * * * *`},{name:`cleanRemoteNotes`,pattern:`0 4 * * *`}];function parseRedisInfo(e){let t=e.split(`
`).filter(e=>e.length>0&&!e.startsWith(`#`)).map(e=>e.trim().split(`:`)),n={};for(let[e,r]of t)n[e]=r;return n}let $=class QueueService{config;systemQueue;endedPollNotificationQueue;postScheduledNoteQueue;deliverQueue;inboxQueue;dbQueue;relationshipQueue;objectStorageQueue;userWebhookDeliverQueue;systemWebhookDeliverQueue;constructor(e,t,n,r,i,a,o,s,c,l,u){this.config=e,this.systemQueue=t,this.endedPollNotificationQueue=n,this.postScheduledNoteQueue=r,this.deliverQueue=i,this.inboxQueue=a,this.dbQueue=o,this.relationshipQueue=s,this.objectStorageQueue=c,this.userWebhookDeliverQueue=l,this.systemWebhookDeliverQueue=u;for(let e of bo)this.systemQueue.upsertJobScheduler(e.name,{pattern:e.pattern,immediately:!1},{name:e.name,opts:{removeOnComplete:{age:604800},removeOnFail:{age:604800}}});this.systemQueue.getJobSchedulers().then(e=>{for(let t of e)bo.some(e=>e.name===t.key)||this.systemQueue.removeJobScheduler(t.key)})}deliver(e,t,n,r){if(t==null||n==null)return null;let i=JSON.stringify(t),a=ApRequestCreator.createDigest(i),o={user:{id:e.id},content:i,digest:a,to:n,isSharedInbox:r},s=n.replace(`https://`,``).replace(`/inbox`,``);return this.deliverQueue.add(s,o,{attempts:this.config.deliverJobMaxAttempts??12,backoff:{type:`custom`},removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}async deliverMany(e,t,n){if(t==null)return null;let r=JSON.stringify(t),i=ApRequestCreator.createDigest(r),a={attempts:this.config.deliverJobMaxAttempts??12,backoff:{type:`custom`},removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}};await this.deliverQueue.addBulk(Array.from(n.entries(),t=>({name:t[0].replace(`https://`,``).replace(`/inbox`,``),data:{user:e,content:r,digest:i,to:t[0],isSharedInbox:t[1]},opts:a})))}inbox(e,t){let n={activity:e,signature:t},r=(e.id??``).replace(`https://`,``).replace(`/activity`,``);return this.inboxQueue.add(r,n,{attempts:this.config.inboxJobMaxAttempts??8,backoff:{type:`custom`},removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}announcementArchiveJobId(e,t){return`archiveAnnouncement-${e}-${t.getTime()}`}async scheduleAnnouncementArchive(e,t){let n=this.announcementArchiveJobId(e,t),r=await this.systemQueue.getJob(n);if(r!=null){let e=await r.getState();if(e!==`completed`&&e!==`failed`)return;await this.systemQueue.remove(n)}let i={announcementId:e,autoArchiveAt:t.getTime()};await this.systemQueue.add(`archiveAnnouncement`,i,{jobId:n,delay:Math.max(0,t.getTime()-Date.now()),removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}async clearAnnouncementArchive(e,t){await this.systemQueue.remove(this.announcementArchiveJobId(e,t))}createDeleteDriveFilesJob(e){return this.dbQueue.add(`deleteDriveFiles`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportCustomEmojisJob(e){return this.dbQueue.add(`exportCustomEmojis`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportNotesJob(e){return this.dbQueue.add(`exportNotes`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportClipsJob(e){return this.dbQueue.add(`exportClips`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportFavoritesJob(e){return this.dbQueue.add(`exportFavorites`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportFollowingJob(e,t=!1,n=!1){return this.dbQueue.add(`exportFollowing`,{user:{id:e.id},excludeMuting:t,excludeInactive:n},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportMuteJob(e){return this.dbQueue.add(`exportMuting`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportBlockingJob(e){return this.dbQueue.add(`exportBlocking`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportUserListsJob(e){return this.dbQueue.add(`exportUserLists`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createExportAntennasJob(e){return this.dbQueue.add(`exportAntennas`,{user:{id:e.id}},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createImportFollowingJob(e,t,n){return this.dbQueue.add(`importFollowing`,{user:{id:e.id},fileId:t,withReplies:n},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createImportFollowingToDbJob(e,t,n){let r=t.map(t=>this.generateToDbJobData(`importFollowingToDb`,{user:e,target:t,withReplies:n}));return this.dbQueue.addBulk(r)}createImportMutingJob(e,t){return this.dbQueue.add(`importMuting`,{user:{id:e.id},fileId:t},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createImportBlockingJob(e,t){return this.dbQueue.add(`importBlocking`,{user:{id:e.id},fileId:t},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createImportBlockingToDbJob(e,t){let n=t.map(t=>this.generateToDbJobData(`importBlockingToDb`,{user:e,target:t}));return this.dbQueue.addBulk(n)}generateToDbJobData(e,t){return{name:e,data:t,opts:{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}}}}createImportUserListsJob(e,t){return this.dbQueue.add(`importUserLists`,{user:{id:e.id},fileId:t},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createImportCustomEmojisJob(e,t){return this.dbQueue.add(`importCustomEmojis`,{user:{id:e.id},fileId:t},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createImportAntennasJob(e,t){return this.dbQueue.add(`importAntennas`,{user:{id:e.id},antenna:t},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createDeleteAccountJob(e,t={}){return this.dbQueue.add(`deleteAccount`,{user:{id:e.id},soft:t.soft},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createFollowJob(e){let t=e.map(e=>this.generateRelationshipJobData(`follow`,e));return this.relationshipQueue.addBulk(t)}createUnfollowJob(e){let t=e.map(e=>this.generateRelationshipJobData(`unfollow`,e));return this.relationshipQueue.addBulk(t)}createDelayedUnfollowJob(e,t){let n=e.map(e=>this.generateRelationshipJobData(`unfollow`,e,{delay:t}));return this.relationshipQueue.addBulk(n)}createBlockJob(e){let t=e.map(e=>this.generateRelationshipJobData(`block`,e));return this.relationshipQueue.addBulk(t)}createUnblockJob(e){let t=e.map(e=>this.generateRelationshipJobData(`unblock`,e));return this.relationshipQueue.addBulk(t)}generateRelationshipJobData(e,t,n={}){return{name:e,data:{from:{id:t.from.id},to:{id:t.to.id},silent:t.silent,requestId:t.requestId,withReplies:t.withReplies},opts:{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100},...n}}}createDeleteObjectStorageFileJob(e){return this.objectStorageQueue.add(`deleteFile`,{key:e},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}createCleanRemoteFilesJob(){return this.objectStorageQueue.add(`cleanRemoteFiles`,{},{removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}userWebhookDeliver(e,t,n,r){let i={type:t,content:n,webhookId:e.id,userId:e.userId,to:e.url,secret:e.secret,createdAt:Date.now(),eventId:de()};return this.userWebhookDeliverQueue.add(e.id,i,{attempts:r?.attempts??4,backoff:{type:`custom`},removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}systemWebhookDeliver(e,t,n,r){let i={type:t,content:n,webhookId:e.id,to:e.url,secret:e.secret,createdAt:Date.now(),eventId:de()};return this.systemWebhookDeliverQueue.add(e.id,i,{attempts:r?.attempts??4,backoff:{type:`custom`},removeOnComplete:{age:604800,count:30},removeOnFail:{age:604800,count:100}})}getQueue(e){switch(e){case`system`:return this.systemQueue;case`endedPollNotification`:return this.endedPollNotificationQueue;case`postScheduledNote`:return this.postScheduledNoteQueue;case`deliver`:return this.deliverQueue;case`inbox`:return this.inboxQueue;case`db`:return this.dbQueue;case`relationship`:return this.relationshipQueue;case`objectStorage`:return this.objectStorageQueue;case`userWebhookDeliver`:return this.userWebhookDeliverQueue;case`systemWebhookDeliver`:return this.systemWebhookDeliverQueue;default:throw Error(`Unrecognized queue type: ${e}`)}}async queueClear(e,t){let n=this.getQueue(e);t===`*`?await Promise.all([n.clean(0,0,`completed`),n.clean(0,0,`wait`),n.clean(0,0,`active`),n.clean(0,0,`paused`),n.clean(0,0,`prioritized`),n.clean(0,0,`delayed`),n.clean(0,0,`failed`)]):await n.clean(0,0,t)}async queuePromoteJobs(e){await this.getQueue(e).promoteJobs()}async queuePause(e){await this.getQueue(e).pause()}async queueResume(e){await this.getQueue(e).resume()}async queueRetryJob(e,t){let n=await this.getQueue(e).getJob(t);n!=null&&(n.finishedOn==null?await n.promote():await n.retry())}async queueRemoveJob(e,t){let n=await this.getQueue(e).getJob(t);n!=null&&await n.remove()}redactJobData(e,t){return(e===`userWebhookDeliver`||e===`systemWebhookDeliver`)&&typeof t==`object`&&t&&`secret`in t?{...t,secret:`(redacted)`}:t}packJobData(e,t){let n=t.stacktrace?t.stacktrace.filter(Boolean):[];return n.reverse(),{id:t.id,name:t.name,data:this.redactJobData(e,t.data),opts:t.opts,timestamp:t.timestamp,processedOn:t.processedOn,processedBy:t.processedBy,finishedOn:t.finishedOn,progress:t.progress,attempts:t.attemptsMade,delay:t.delay,failedReason:t.failedReason,stacktrace:n,returnValue:t.returnvalue,isFailed:!!t.failedReason||Array.isArray(n)&&n.length>0}}async queueGetJob(e,t){let n=await this.getQueue(e).getJob(t);if(n!=null)return this.packJobData(e,n);throw Error(`Job not found: ${t}`)}async queueGetJobLogs(e,t){return(await this.getQueue(e).getJobLogs(t)).logs}async queueGetJobs(e,t,n){let r=this.getQueue(e);return n?(await r.getJobs(t,0,1e3)).map(t=>this.packJobData(e,t)).filter(e=>{let t=JSON.stringify(e).toLowerCase();return n.toLowerCase().split(` `).every(e=>t.includes(e))}).slice(0,100):(await r.getJobs(t,0,100)).map(t=>this.packJobData(e,t))}async queueGetQueues(){let e=yo.map(async e=>{let t=this.getQueue(e);return{name:e,counts:await t.getJobCounts(),isPaused:await t.isPaused(),metrics:{completed:await t.getMetrics(`completed`,0,ht.ONE_WEEK),failed:await t.getMetrics(`failed`,0,ht.ONE_WEEK)}}});return await Promise.all(e)}async queueGetQueue(e){let t=this.getQueue(e),n=await t.getJobCounts(),r=await t.isPaused(),i=await t.getMetrics(`completed`,0,ht.ONE_WEEK),a=await t.getMetrics(`failed`,0,ht.ONE_WEEK),o=parseRedisInfo(await(await t.getBackend().client).info());return{name:e,qualifiedName:t.qualifiedName,counts:n,isPaused:r,metrics:{completed:i,failed:a},db:{version:o.redis_version,mode:o.redis_mode,runId:o.run_id,processId:o.process_id,port:parseInt(o.tcp_port),os:o.os,uptime:parseInt(o.uptime_in_seconds),memory:{total:parseInt(o.total_system_memory)||parseInt(o.maxmemory),used:parseInt(o.used_memory),fragmentationRatio:parseInt(o.mem_fragmentation_ratio),peak:parseInt(o.used_memory_peak)},clients:{connected:parseInt(o.connected_clients),blocked:parseInt(o.blocked_clients)}}}}};v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object,Object,Boolean]),g(`design:returntype`,void 0)],$.prototype,`deliver`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object,typeof Map>`u`?Object:Map]),g(`design:returntype`,Promise)],$.prototype,`deliverMany`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,void 0)],$.prototype,`inbox`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,typeof Date>`u`?Object:Date]),g(`design:returntype`,Promise)],$.prototype,`scheduleAnnouncementArchive`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,typeof Date>`u`?Object:Date]),g(`design:returntype`,Promise)],$.prototype,`clearAnnouncementArchive`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createDeleteDriveFilesJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createExportCustomEmojisJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createExportNotesJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createExportClipsJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createExportFavoritesJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object,Object]),g(`design:returntype`,void 0)],$.prototype,`createExportFollowingJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createExportMuteJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createExportBlockingJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createExportUserListsJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,void 0)],$.prototype,`createExportAntennasJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object,Boolean]),g(`design:returntype`,void 0)],$.prototype,`createImportFollowingJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Array,Boolean]),g(`design:returntype`,void 0)],$.prototype,`createImportFollowingToDbJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,void 0)],$.prototype,`createImportMutingJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,void 0)],$.prototype,`createImportBlockingJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Array]),g(`design:returntype`,void 0)],$.prototype,`createImportBlockingToDbJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,Object)],$.prototype,`generateToDbJobData`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,void 0)],$.prototype,`createImportUserListsJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,void 0)],$.prototype,`createImportCustomEmojisJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,void 0)],$.prototype,`createImportAntennasJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,void 0)],$.prototype,`createDeleteAccountJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Array]),g(`design:returntype`,void 0)],$.prototype,`createFollowJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Array]),g(`design:returntype`,void 0)],$.prototype,`createUnfollowJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Array,Number]),g(`design:returntype`,void 0)],$.prototype,`createDelayedUnfollowJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Array]),g(`design:returntype`,void 0)],$.prototype,`createBlockJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Array]),g(`design:returntype`,void 0)],$.prototype,`createUnblockJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String,Object,Object]),g(`design:returntype`,Object)],$.prototype,`generateRelationshipJobData`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[String]),g(`design:returntype`,void 0)],$.prototype,`createDeleteObjectStorageFileJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,void 0)],$.prototype,`createCleanRemoteFilesJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object,Object,Object]),g(`design:returntype`,void 0)],$.prototype,`userWebhookDeliver`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object,Object,Object]),g(`design:returntype`,void 0)],$.prototype,`systemWebhookDeliver`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,Object)],$.prototype,`getQueue`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,String]),g(`design:returntype`,Promise)],$.prototype,`queueClear`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,Promise)],$.prototype,`queuePromoteJobs`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,Promise)],$.prototype,`queuePause`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,Promise)],$.prototype,`queueResume`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,String]),g(`design:returntype`,Promise)],$.prototype,`queueRetryJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,String]),g(`design:returntype`,Promise)],$.prototype,`queueRemoveJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,Object)],$.prototype,`redactJobData`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Object]),g(`design:returntype`,Object)],$.prototype,`packJobData`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,String]),g(`design:returntype`,Promise)],$.prototype,`queueGetJob`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,String]),g(`design:returntype`,Promise)],$.prototype,`queueGetJobLogs`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object,Array,String]),g(`design:returntype`,Promise)],$.prototype,`queueGetJobs`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[]),g(`design:returntype`,Promise)],$.prototype,`queueGetQueues`,null),v([_,g(`design:type`,Function),g(`design:paramtypes`,[Object]),g(`design:returntype`,Promise)],$.prototype,`queueGetQueue`,null),$=v([a(),h(0,o(m.config)),h(1,o(`queue:system`)),h(2,o(`queue:endedPollNotification`)),h(3,o(`queue:postScheduledNote`)),h(4,o(`queue:deliver`)),h(5,o(`queue:inbox`)),h(6,o(`queue:db`)),h(7,o(`queue:relationship`)),h(8,o(`queue:objectStorage`)),h(9,o(`queue:userWebhookDeliver`)),h(10,o(`queue:systemWebhookDeliver`)),g(`design:paramtypes`,[Object,Object,Object,Object,Object,Object,Object,Object,Object,Object,Object])],$);export{RedisSingleCache as S,validateContentTypeSetAsJsonLD as _,parseUntrustedHtml as a,MemorySingleCache as b,Fi as c,Queue as d,QueueEvents as f,dt as g,ft as h,go as i,Ni as l,ht as m,$ as n,oo as o,UnrecoverableError as p,vo as r,$a as s,yo as t,Worker as u,StatusError as v,RedisKVCache as x,MemoryKVCache as y};