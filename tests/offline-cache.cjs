'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),web=path.join(root,'web'),{offlineWorker}=require('../offline-support.cjs');
const sw=fs.readFileSync(path.join(web,'sw.js'),'utf8'),config=JSON.parse(sw.slice(sw.lastIndexOf(')(')+2,sw.lastIndexOf(');')));
const files=new Map(config.resources.map(row=>[row.name,fs.readFileSync(path.join(web,row.name))]));
const manifest=JSON.parse(fs.readFileSync(path.join(web,'manifest.json'))),sha=x=>crypto.createHash('sha256').update(x).digest('hex');
let checks=0;function check(fn){fn();checks++;}
function storage(){const buckets=new Map();return {buckets,has:async n=>buckets.has(n),keys:async()=>[...buckets.keys()],delete:async n=>buckets.delete(n),open:async n=>{if(!buckets.has(n))buckets.set(n,new Map());const b=buckets.get(n);return {match:async k=>b.get(k)?.clone(),put:async(k,r)=>b.set(k,r.clone())};}};}
function boot({scope='https://example.test/tool/',version=config.version,store=storage(),fail,corrupt,badHttpCache,timeout=30}={}){
 const handlers=new Map(),requests=[];let offline=false,claims=0,skips=0,remote={manifest,files},clients=[{id:'legacy'}],hangVersion=false;
 const ctx={URL,Request,Response,Set,Map,Promise,Error,AbortController,setTimeout,clearTimeout,btoa,caches:store,
 self:{registration:{scope},addEventListener:(t,f)=>handlers.set(t,f),skipWaiting:async()=>skips++,clients:{claim:async()=>claims++,matchAll:async()=>clients}},
 fetch:async request=>{requests.push(request);if(offline)throw Error('Network disabled');const relative=new URL(request.url).pathname.slice(new URL(scope).pathname.length);
   if(relative==='manifest.json'){
     if(hangVersion)return new Promise((_,reject)=>{if(request.signal.aborted)reject(Error('timeout'));else request.signal.addEventListener('abort',()=>reject(Error('timeout')),{once:true});});
     if(fail==='manifest.json')return new Response('',{status:503});
     return new Response(JSON.stringify(remote.manifest));
   }
   if(relative==='index.html')return new Response(null,{status:307,headers:{Location:scope}});
   const name=relative||'index.html';if(fail===name)return new Response('unavailable',{status:503});
   if(name===badHttpCache && request.cache==='force-cache')throw TypeError('Cached response failed integrity');
   const body=corrupt===name?Buffer.from('wrong release'):remote.files.get(name);assert(body,'Unexpected request '+request.url);
   assert.equal(request.integrity,'sha256-'+crypto.createHash('sha256').update(body).digest('base64'),'release integrity must be enforced');return new Response(body);
 }};
 vm.runInNewContext('('+offlineWorker.toString()+')('+JSON.stringify({...config,version,navigationTimeoutMs:timeout})+')',ctx);
 async function event(type,extra={}){let waiting,response;handlers.get(type)({...extra,waitUntil:v=>waiting=v,respondWith:v=>response=v});await waiting;return response?await response:undefined;}
 async function status({repair=false,pageVersion,clientId='current'}={}){let reply;await event('message',{source:{id:clientId},data:{type:repair?'FABAO_OFFLINE_REPAIR':'FABAO_OFFLINE_STATUS',pageVersion},ports:[{postMessage:v=>reply=v}]});return reply;}
 const navigation=suffix=>event('fetch',{request:{url:scope+(suffix||''),method:'GET',mode:'navigate'}});
 return {event,status,navigation,requests,store,scope,key:'fabao-offline:'+encodeURIComponent(scope)+':'+version,
 setOffline:v=>offline=v,setRemote:v=>remote=v,setClients:v=>clients=v,setHangVersion:v=>hangVersion=v,claims:()=>claims,skips:()=>skips};
}
async function checkClientRetry(){
 const source=fs.readFileSync(path.join(root,'offline-client.js'),'utf8');
 function client(controllerVersion,installer=null){
   const handlers=new Map(),messages=[],replies=[],timers=new Map(),installerEvents=new Map();
   let registered=0,updates=0,click,timerId=0;
   if(installer)installer.addEventListener=(type,fn)=>installerEvents.set(type,fn);
   const status={dataset:{},setAttribute(){},addEventListener(type,fn){if(type==='click')click=fn;}};
   class Channel{
     constructor(){this.port1={closed:false,close(){this.closed=true;}};this.port2=data=>{if(!this.port1.closed)this.port1.onmessage({data});};}
   }
   const makeController=version=>({postMessage(data,[reply]){
     messages.push(data.type);
     replies.push(ready=>reply({type:'FABAO_OFFLINE_STATUS',pageVersion:version,ready}));
   }});
   const registration={installing:installer,addEventListener(){},async update(){updates++;}};
   const serviceWorker={controller:controllerVersion?makeController(controllerVersion):null,addEventListener(t,f){handlers.set(t,f);},
     async register(){registered++;return registration;}};
   const document={currentScript:{src:'https://example.test/assets/offline.js'},getElementById(id){return id==='offline-status'?status:{};},
     querySelector(){return {content:config.pageVersion};},addEventListener(){},readyState:'complete'};
   const window={isSecureContext:true,caches:{},addEventListener(){}};
   vm.runInNewContext(source,{URL,MessageChannel:Channel,setTimeout(fn,delay){timers.set(++timerId,{fn,delay});return timerId;},clearTimeout:id=>timers.delete(id),
     document,window,navigator:{serviceWorker,onLine:true}});
   return {status,click,replies,messages,prepare:window.prepareFabaoOfflineRecognition,counters:()=>[registered,updates],expireProbes(){
     for(const [id,timer] of timers)if(timer.delay===5000){timers.delete(id);timer.fn();}
   },changeInstaller(state){
     installer.state=state;installerEvents.get('statechange')?.();
   },change(version){
     serviceWorker.controller=makeController(version);handlers.get('controllerchange')();
   }};
 }
 const old=client('previous-page');
 old.replies[0](false);
 check(()=>assert.equal(old.status.dataset.retry,'true'));
 old.click();
 await new Promise(resolve=>setImmediate(resolve));
 check(()=>assert.deepEqual(old.counters(),[1,1],'retry checks for a new worker when the versions differ'));
 check(()=>assert(!old.messages.includes('FABAO_OFFLINE_REPAIR')));
 old.change(config.pageVersion);
 old.replies.at(-1)(true);
 old.replies[1](false);
 check(()=>assert.equal(old.status.dataset.ready,'true','an old worker reply cannot invalidate new readiness'));

 const same=client(config.pageVersion);
 same.replies[0](false);same.click();
 check(()=>assert.deepEqual(same.messages,['FABAO_OFFLINE_STATUS','FABAO_OFFLINE_REPAIR']));
 check(()=>assert.deepEqual(same.counters(),[0,0],'a matching worker repairs only its missing resources'));
 same.replies[1](true);
 check(()=>assert.equal(same.status.dataset.ready,'true'));
 let warmed=0;
 const preparing=client(config.pageVersion);
 check(()=>assert.equal(preparing.prepare(()=>warmed++),true));
 check(()=>assert.equal(preparing.prepare(()=>warmed++),true,'opening import joins the initial install'));
 await new Promise(resolve=>setImmediate(resolve));
 check(()=>assert.deepEqual(preparing.counters(),[1,1]));
 preparing.replies.at(-1)(true);
 check(()=>assert.equal(warmed,1));
 check(()=>assert.equal(preparing.prepare(()=>warmed++),false,'ready cache allows direct Worker warmup'));

 let missingWarmups=0;
 const missing=client(config.pageVersion);
 check(()=>assert.equal(missing.prepare(()=>missingWarmups++),true));
 await new Promise(resolve=>setImmediate(resolve));
 missing.replies.at(-1)(false);
 check(()=>assert.equal(missing.status.dataset.retry,'true'));
 check(()=>assert.equal(missingWarmups,1,'a stable incomplete cache releases the pending warm-up'));
 check(()=>assert.equal(missing.prepare(()=>missingWarmups++),false,'opening the dialog can warm directly'));

 let timedWarmups=0;
 const silent=client(config.pageVersion);
 check(()=>assert.equal(silent.prepare(()=>timedWarmups++),true));
 await new Promise(resolve=>setImmediate(resolve));
 silent.expireProbes();
 check(()=>assert.equal(silent.status.dataset.retry,'true'));
 check(()=>assert.equal(timedWarmups,1,'the status timeout releases the pending warm-up'));
 check(()=>assert.equal(silent.prepare(()=>timedWarmups++),false));
 silent.replies.at(-1)(true);
 check(()=>assert.equal(timedWarmups,1,'a late reply cannot reuse the released callback'));

 let updateWarmups=0;
 const updating=client('previous-page',{state:'installing'});
 check(()=>assert.equal(updating.prepare(()=>updateWarmups++),true));
 await new Promise(resolve=>setImmediate(resolve));
 updating.replies.at(-1)(false);
 check(()=>assert.equal(updateWarmups,0,'old controller replies must not race an active installer'));
 check(()=>assert.equal(updating.prepare(()=>updateWarmups++),true));
 updating.changeInstaller('redundant');
 check(()=>assert.equal(updateWarmups,1,'installation failure releases the pending warm-up'));
 check(()=>assert.equal(updating.prepare(()=>updateWarmups++),false));

 let coldWarmups=0;
 const cold=client(null,{state:'installing'});
 check(()=>assert.equal(cold.prepare(()=>coldWarmups++),true));
 await new Promise(resolve=>setImmediate(resolve));
 check(()=>assert.equal(coldWarmups,0));
 cold.changeInstaller('activating');
 cold.change(config.pageVersion);
 cold.changeInstaller('activated');
 cold.replies.at(-1)(true);
 check(()=>assert.equal(coldWarmups,1,'a clean install only warms after the cache is ready'));
}
(async()=>{
 await checkClientRetry();
 for(const row of config.resources)check(()=>assert.equal(row.integrity,'sha256-'+crypto.createHash('sha256').update(files.get(row.name)).digest('base64')));
 const icons=JSON.parse(fs.readFileSync(path.join(web,'app.webmanifest'))).icons;
 const headers=fs.readFileSync(path.join(web,'_headers'),'utf8');
 for(const icon of icons){
   const name=icon.src.slice(2);
   check(()=>assert.match(name,/^assets\/offline-icon-(192|512)\.[a-f0-9]{12}\.png$/));
   check(()=>assert.equal(name.split('.')[1],sha(files.get(name)).slice(0,12)));
   check(()=>assert(headers.includes('/'+name+'\n  Cache-Control: public, max-age=31536000, immutable\n')));
 }
 check(()=>assert(headers.includes('/manifest.json\n  Cache-Control: no-cache\n')));
 check(()=>assert.match(headers,/^\/\*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: SAMEORIGIN\n  Referrer-Policy: strict-origin-when-cross-origin\n  Strict-Transport-Security: max-age=31536000\n/));
 check(()=>assert.equal(headers.match(/X-Content-Type-Options:/g)?.length,1));
 check(()=>assert.match(files.get('index.html').toString(),/<meta name="description" content="[^"]+法宝摆盘工具/));
 check(()=>assert(config.resources.some(x=>x.name===manifest.talentOcr.worker.slice(2))));
 check(()=>assert(config.resources.some(x=>x.name===manifest.recognitionWorker.slice(2))));
 const a=boot();await a.event('install');check(()=>assert.equal(a.skips(),1,'new release activates even with an old page running'));
 check(()=>assert.equal(a.claims(),0));
 check(()=>assert.equal(a.requests[0].url,new URL(manifest.recognitionWorker,a.scope).href,'prepare gear recognition before other offline assets'));
 check(()=>assert(a.requests.some(request=>request.url===a.scope),'canonical homepage avoids Cloudflare redirect'));
 check(()=>assert.equal(a.requests.length,config.resources.length));await a.event('activate');check(()=>assert.equal(a.claims(),1));
 for (const request of a.requests) {
   const fingerprinted=/\/assets\/[^/]+\.[a-f0-9]{12}\.(?:js|css|png)$/.test(request.url);
   check(()=>assert.equal(request.cache,fingerprinted?'force-cache':'reload'));
 }
 const existingApp=manifest.app.slice(2), retry=boot({badHttpCache:existingApp});
 await retry.event('install');
 check(()=>assert.deepEqual(retry.requests.filter(r=>r.url.endsWith('/'+existingApp)).map(r=>r.cache),['force-cache','reload']));
 check(()=>assert.equal(retry.skips(),1));
 assert.equal((await a.status({pageVersion:config.pageVersion})).ready,true);checks++;
 assert.equal((await a.status({pageVersion:'f'.repeat(20)})).ready,false,'do not mark a newer page offline-ready under an older worker');checks++;
 const before=a.requests.length;let response=await a.navigation();assert.equal(await response.text(),files.get('index.html').toString());checks++;
 check(()=>assert.equal(a.requests.length-before,1,'unchanged release makes just one small version request'));
 check(()=>assert(a.requests.at(-1).url.endsWith('/manifest.json')&&a.requests.at(-1).cache==='no-store'));
 const ownBefore=await(await a.store.open(a.key)).match(new URL('index.html',a.scope).href);
 const newPage=Buffer.from('<!doctype html><title>Newest version</title>'),newFiles=new Map(files);newFiles.set('index.html',newPage);
 const newManifest={...manifest,offline:{...manifest.offline,pageVersion:'b'.repeat(20),version:'c'.repeat(20)},files:manifest.files.map(x=>x.name==='index.html'?{...x,sha256:sha(newPage)}:x)};
 a.setRemote({manifest:newManifest,files:newFiles});const changedBefore=a.requests.length;response=await a.navigation('?refresh=1');assert.equal(await response.text(),newPage.toString());checks++;
 check(()=>assert.equal(a.requests.length-changedBefore,2,'changed version fetches the new document during this navigation'));
 assert.equal(await(await(await a.store.open(a.key)).match(new URL('index.html',a.scope).href)).text(),await ownBefore.text(),'new HTML does not overwrite an old complete release');checks++;
 a.setRemote({manifest,files});a.setHangVersion(true);response=await a.navigation();assert.equal(await response.text(),files.get('index.html').toString(),'version-check timeout falls back to cached working document');checks++;a.setHangVersion(false);
 a.setOffline(true);for(const suffix of ['','?from=homescreen','index.html?x=1']){response=await a.navigation(suffix);assert.equal(await response.text(),files.get('index.html').toString());checks++;}
 const assetsBefore=a.requests.length;for(const row of config.resources){response=await a.event('fetch',{request:{url:new URL(row.name,a.scope).href,method:'GET',mode:'same-origin'}});assert(Buffer.from(await response.arrayBuffer()).equals(files.get(row.name)));checks++;}
 check(()=>assert.equal(a.requests.length,assetsBefore,'fingerprinted assets retain zero-network reads'));
 for(const request of [{url:a.scope+'api/talent-ocr',method:'GET'},{url:a.scope+'update.html',method:'GET',mode:'navigate'},{url:a.scope,method:'POST'},{url:'https://other.test/',method:'GET',mode:'navigate'}]){assert.equal(await a.event('fetch',{request}),undefined);checks++;}
 const bad=boot({version:'failed-new-release',store:a.store,fail:manifest.talentOcr.worker.slice(2)});await assert.rejects(bad.event('install'),/incomplete/);checks++;
 check(()=>assert(!a.store.buckets.has(bad.key)&&a.store.buckets.has(a.key)));check(()=>assert.equal(bad.skips(),0,'incomplete release never takes over'));
 const mixed=boot({version:'mixed-deployment',store:a.store,corrupt:'index.html'});await assert.rejects(mixed.event('install'),/incomplete/);checks++;
 check(()=>assert(!a.store.buckets.has(mixed.key)));
 const missingUrl=new URL(manifest.talentOcr.worker.slice(2),a.scope).href;a.store.buckets.get(a.key).delete(missingUrl);
 assert.equal((await a.status({pageVersion:config.pageVersion})).ready,false);checks++;
 assert.equal((await a.status({repair:true,pageVersion:config.pageVersion})).ready,false);checks++;a.setOffline(false);
 const repairBefore=a.requests.length;assert.equal((await a.status({repair:true,pageVersion:config.pageVersion})).ready,true);checks++;
 check(()=>assert.equal(a.requests.length-repairBefore,1,'repair downloads only the missing file'));
 const newer=boot({version:'new-worker-version',store:a.store});await newer.event('install');await newer.event('activate');
 check(()=>assert(a.store.buckets.has(a.key)&&a.store.buckets.has(newer.key),'old tabs retain their old complete cache after immediate activation'));
 const oldAsset=new URL('assets/app.aaaaaaaaaaaa.js',a.scope).href;a.store.buckets.get(a.key).set(oldAsset,new Response('old page lazy code'));
 newer.setOffline(true);response=await newer.event('fetch',{request:{url:oldAsset,method:'GET'}});assert.equal(await response.text(),'old page lazy code');checks++;
 const nested=boot({scope:'https://example.test/tool/:another/',store:a.store});await nested.event('install');await nested.event('activate');
 newer.setClients([{id:'current'},{id:'legacy'}]);await newer.status({pageVersion:config.pageVersion});
 check(()=>assert(a.store.buckets.has(a.key),'unknown/legacy tab prevents unsafe old-cache deletion'));
 const futureKey='fabao-offline:'+encodeURIComponent(a.scope)+':future-install';await a.store.open(futureKey);
 newer.setClients([{id:'current'}]);await newer.status({pageVersion:config.pageVersion});
 check(()=>assert(!a.store.buckets.has(a.key)&&a.store.buckets.has(newer.key)&&a.store.buckets.has(nested.key),'cleanup waits for current pages and preserves other scopes'));
 check(()=>assert(a.store.buckets.has(futureKey),'cleanup by an older active worker cannot delete a later staging cache'));
 console.log(JSON.stringify({suite:'offline-cache',passed:checks,manifestValidatedNavigation:true,changedVersionLoadsOnRefresh:true,offlineAndTimeoutFallback:true,legacyTabsDoNotBlockActivation:true,oldPageAssetsPreserved:true,integrityChecked:true,scopeIsolation:true},null,2));
})().catch(e=>{console.error(e);process.exitCode=1;});
