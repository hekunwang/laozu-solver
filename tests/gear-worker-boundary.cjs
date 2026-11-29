'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const web = path.resolve(__dirname,'../web');
const manifest = JSON.parse(fs.readFileSync(path.join(web,'manifest.json'),'utf8'));
const page = fs.readFileSync(path.join(web,manifest.app),'utf8');
const worker = fs.readFileSync(path.join(web,manifest.recognitionWorker),'utf8');
for (const name of ['function gridFitOriginal(', 'function recognizeScreenshotAtGrid(', 'function screenshotSuggestionPool(']) {
  assert(!page.includes(name), name+' does not ship in the page');
  assert(worker.includes(name), name+' exists in the independent Worker');
}
for (const name of ['solverJsonACDB', 'laozuSearchRepack', 'createUnifiedTalentReview', 'stateUiStartSolve']) {
  assert(!worker.includes(name), name+' is outside the recognition engine');
}
assert(!page.includes('gearWorkerParts'));
assert(page.includes('recognizeAwakening:awRecognizeBitmap')&&page.includes('attachScreenshotAwakening:awAttachScreenshot'));

const base='https://example.test/fabao/';
const image={width:1,height:1,data:new Uint8ClampedArray(4)};
function fixture({reference=manifest.recognitionWorker,failUrl=false,fetchAsset,prepareOffline}={}) {
  const requests=[],instances=[],revoked=[];
  const frames=[],events=new Map();
  class Worker {
    constructor(url) {
      requests.push(url);
      if(failUrl&&!url.startsWith('blob:'))throw Error('Static Workers disabled');
      instances.push(this);this.messages=[];
    }
    postMessage(payload){this.messages.push(payload);}
    terminate(){this.terminated=true;}
    emit(data){this.onmessage?.({data});}
  }
  class BrowserURL extends URL {
    static createObjectURL(){return 'blob:'+base+'fixture';}
    static revokeObjectURL(url){revoked.push(url);}
  }
  const fetched=[];
  const context={Worker,URL:BrowserURL,Blob,AbortController,setTimeout,clearTimeout,
    requestAnimationFrame(fn){frames.push(fn);},
    window:{addEventListener:(name,fn)=>events.set(name,fn),prepareFabaoOfflineRecognition:prepareOffline},
    document:{baseURI:base},location:{href:base},SCREENSHOT_RECOGNITION_WORKER_URL:reference,
    Ba:()=>[{equipId:1,sig:Array(48).fill(10)}],
    fetch(url,options){fetched.push({url,options});return fetchAsset(url,options);}};
  const begin=page.indexOf('let screenshotRecognitionWarmup=');
  const end=page.indexOf('const SCREENSHOT_RECOGNITION_WORKER_URL=',begin);
  assert(begin>=0&&end>begin);
  vm.runInNewContext(page.slice(begin,end)+';this.start=startScreenshotRecognition;this.warm=preloadScreenshotRecognition;this.schedule=scheduleScreenshotRecognitionWarmup;',context);
  return {requests,instances,fetched,revoked,frames,events,schedule:context.schedule,warm:context.warm,
    start:options=>context.start(image,options)};
}

(async()=>{
  const direct=fixture(),grid={ox:1,oy:2,pw:3,ph:4},job=direct.start({grid});
  const first=direct.instances[0];first.emit({type:'ready'});first.emit({type:'ready'});
  assert.equal(first.messages.length,1);
  assert.equal(first.messages[0].grid,grid);
  assert.equal(first.messages[0].signatures[0].sig.length,48);
  first.emit({type:'done',result:'sample'});
  assert.equal((await job.promise).result,'sample');assert(first.terminated);assert.equal(direct.fetched.length,0);
  const cancelled=fixture(),pending=cancelled.start();pending.cancel();
  await assert.rejects(pending.promise,{code:'RECOGNITION_CANCELLED'});assert(cancelled.instances[0].terminated);

  const fallback=fixture({failUrl:true,fetchAsset:async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(1)})});
  const second=fallback.start();await new Promise(resolve=>setImmediate(resolve));
  assert.equal(fallback.requests[0],new URL(manifest.recognitionWorker,base).href);
  assert.equal(fallback.fetched[0].options.mode,'same-origin');assert.equal(fallback.fetched[0].options.redirect,'error');
  assert(fallback.requests[1].startsWith('blob:'));const blobWorker=fallback.instances[0];
  blobWorker.emit({type:'ready'});blobWorker.emit({type:'done',result:'fallback'});
  assert.equal((await second.promise).result,'fallback');assert.equal(fallback.revoked.length,1);

  let resume;
  const slow=fixture({failUrl:true,fetchAsset:()=>new Promise(resolve=>{resume=resolve;})});
  const waiting=slow.start();waiting.cancel();resume({ok:true,arrayBuffer:async()=>new ArrayBuffer(1)});
  await assert.rejects(waiting.promise,{code:'RECOGNITION_CANCELLED'});await new Promise(resolve=>setImmediate(resolve));
  assert(slow.fetched[0].options.signal.aborted);assert.equal(slow.instances.length,0);
  const foreign=fixture({reference:'https://other.test/gear.js'});
  await assert.rejects(foreign.start().promise,{code:'RECOGNITION_WORKER_UNAVAILABLE'});
  assert.equal(foreign.requests.length,0);assert.equal(foreign.fetched.length,0);
  const interrupted=fixture(),run=interrupted.start(),active=interrupted.instances[0];active.emit({type:'ready'});active.onerror();
  await assert.rejects(run.promise,{code:'RECOGNITION_WORKER_ERROR'});assert.equal(interrupted.fetched.length,0);

  const warmed=fixture();
  warmed.schedule();assert.equal(warmed.requests.length,0);
  warmed.frames.shift()();assert.equal(warmed.requests.length,0,'wait for the first paint');
  warmed.frames.shift()();assert.equal(warmed.requests.length,1);
  const preparing=warmed.warm();assert.equal(warmed.requests.length,1,'dialog shares the background request');
  assert.equal(warmed.instances[0].messages.length,0);
  const afterSelection=warmed.start({grid});
  assert.equal(warmed.requests.length,1,'selection takes over an in-flight Worker');
  const reused=warmed.instances[0];
  reused.emit({type:'ready'});assert.equal(await preparing,true);
  assert.equal(reused.messages.length,1);assert.equal(reused.messages[0].grid,grid);
  reused.emit({type:'done',result:'already downloading'});
  assert.equal((await afterSelection.promise).result,'already downloading');

  const clicked=fixture();clicked.schedule();
  const onOpen=clicked.warm();
  clicked.frames.shift()();clicked.frames.shift()();
  assert.equal(clicked.requests.length,1,'an early dialog starts warming without racing the scheduled paint');
  clicked.instances[0].emit({type:'ready'});assert.equal(await onOpen,true);
  clicked.instances[0].onerror();
  const retried=clicked.start();
  assert.equal(clicked.requests.length,2,'a failed idle Worker is replaced when a file arrives');
  retried.cancel();await assert.rejects(retried.promise,{code:'RECOGNITION_CANCELLED'});

  const loaded=fixture(),ready=loaded.warm(),warmWorker=loaded.instances[0];
  warmWorker.emit({type:'ready'});assert.equal(await ready,true);
  assert.equal(warmWorker.messages.length,0,'warming never submits screenshot data');
  const onDemand=loaded.start();assert.equal(warmWorker.messages.length,1);
  onDemand.cancel();await assert.rejects(onDemand.promise,{code:'RECOGNITION_CANCELLED'});

  let cached;
  const installing=fixture({prepareOffline:warm=>{cached=warm;return true;}});
  installing.schedule();installing.frames.shift()();installing.frames.shift()();
  assert.equal(installing.requests.length,0,'the offline installer owns the download');
  cached();
  assert.equal(installing.requests.length,1,'prepare the Worker once cache is available');
  installing.events.get('pagehide')();

  const selectedEarly=fixture({prepareOffline:warm=>{cached=warm;return true;}});
  selectedEarly.warm();
  const selected=selectedEarly.start();
  cached();
  assert.equal(selectedEarly.requests.length,1,'offline completion does not duplicate an active job');
  selected.cancel();await assert.rejects(selected.promise,{code:'RECOGNITION_CANCELLED'});

  const hidden=fixture();hidden.schedule();
  const idle=hidden.warm();hidden.events.get('pagehide')();
  assert.equal(await idle,false);assert(hidden.instances[0].terminated);
  const reopened=hidden.start();assert.equal(hidden.requests.length,2);
  reopened.cancel();await assert.rejects(reopened.promise,{code:'RECOGNITION_CANCELLED'});
  console.log('Gear Worker delivery, paint/dialog warm-up, reuse, signatures, fallback and cancellation passed.');
})().catch(error=>{console.error(error);process.exitCode=1;});
