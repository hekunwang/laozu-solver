'use strict';

// The archived application is a single distribution file. Take complete,
// uniquely delimited functional sections after all version patches have run.
function segment(source,first,next){
  const start=source.indexOf(first),end=source.indexOf(next,start+first.length);
  if(start<0||end<0||source.indexOf(first,start+first.length)!==-1)throw Error('Recognition section changed: '+first);
  return source.slice(start,end);
}

function makeGearWorker(app,handler,catalog,awakening){
  // Return complete catalog records: callers use the equipment in the result
  // for manual review and import. Spells, talents and combat rules are unused.
  const gearCatalog={equips:catalog.equips,shapes:catalog.shapes};
  const levels=Object.fromEntries(Object.entries(awakening).map(([id,equip])=>[id,{maxLevel:equip.maxLevel}]));
  const parts=[
    "'use strict';",
    'const z='+JSON.stringify(gearCatalog)+',AWDB='+JSON.stringify(levels)+';',
    'const '+segment(app,'le=6,J=7,',',hn='),
    'const '+segment(app,'la=t=>{const e=new Set(t.blocked);',',kn='),
    'const '+segment(app,'Fe={1:"金",',',na='),
    'const state=value=>({value}),qe=state([]),F1=state(true),N1=state(null),re=state(null),d1=state({}),v1=state(null),me=state(null);let V=null;',
    'const workerStorage=new Map(),localStorage={getItem:key=>workerStorage.get(key)??null,setItem:(key,value)=>workerStorage.set(key,String(value))};',
    segment(app,'const ce=JSON.parse(','function pt('),
    segment(app,'function decodeRecognitionSignatureRows(','function awImportAwaken('),
    segment(app,'function screenshotElementCertain(','function screenshotManualLayoutValid('),
    segment(app,'function screenshotImportBoard(','function screenshotGearImportError('),
    segment(app,'const Tt=t=>',',nl=(mode='),
    'self.onmessage='+handler.toString()+';self.postMessage({type:"ready"});',
  ];
  return parts.join(';\n');
}

// Keep the page's synchronous awakening API and learned-signature storage
// intact. Its two reference libraries initialize only when that API is used.
// Automatic recognition and manual candidate adjudication use the Worker.
function makeGearPage(app,review){
  const modelStart=app.indexOf("const ce=JSON.parse(");
  const modelEnd=app.indexOf(',fe=ce.geometry,',modelStart);
  if(modelStart<0||modelEnd<0)throw Error('Recognition model boundary changed');
  const model=require('node:vm').runInNewContext(app.slice(modelStart+'const ce='.length,modelEnd));
  const recognition=segment(app,'const ce=JSON.parse(','const Pa=-1,ws=');
  const signatureInit=segment(recognition,'ot=decodeRecognitionSignatureRows(', ',dt=ce.thresholds');
  const signatureUpdates=segment(recognition,'ot.splice(', 'function Er(');
  const thresholds={signatureMaxDistance:model.thresholds.signatureMaxDistance,signatureMinMargin:model.thresholds.signatureMinMargin};
  const client=[
    'const '+segment(recognition,'qa=t=>{const e=t.data,s=t.width;',',is=new Float64Array('),
    'const J1=t=>({ox:0,oy:0,pw:t.w/J,ph:t.h/le})',
    'const '+segment(recognition,'S0=z.equips.filter(', ',Ca=new Map'),
    'const '+segment(recognition,'n1=(t,e)=>{let s=0;',',ot='),
    'const dt='+JSON.stringify(thresholds)+','+segment(recognition,'Fa="', ';ot.splice('),
    'let signatureLibrary;function pageGearSignatures(){if(signatureLibrary)return signatureLibrary;const '+signatureInit+';'+signatureUpdates+'return signatureLibrary=ot;}',
    segment(recognition,'function Er(t,e){','const hs=ce.geometry').replace('cs(t,e,ot)','cs(t,e,pageGearSignatures())'),
    segment(recognition,'function screenshotEnforceResolvedRedLimits(','function Vr('),
    segment(recognition,'const croppedElementNames=','function croppedBoardGrid('),
    segment(recognition,'function paintCroppedBoardNumber(','function croppedBoardElementReader('),
  ].join(';\n')+';\n';
  app=app.replace(recognition,()=>client);
  const zeroTable=segment(app,'const AW_ZERO_SAMPLES=',';\n// Local-only recognition');
  app=app.replace(zeroTable,()=>`let storedZeroSamples;function pageZeroSamples(){return storedZeroSamples??=(`+
    zeroTable.slice('const AW_ZERO_SAMPLES='.length).trim()+');}\n');
  app=app.replace("if(typeof AW_ZERO_SAMPLES==='undefined'||AW_ZERO_SAMPLES.version!==1)return false;",
    "const AW_ZERO_SAMPLES=pageZeroSamples();if(AW_ZERO_SAMPLES.version!==1)return false;");
  const adjudication=segment(app,'function screenshotElementCertain(','function screenshotManualLayoutValid(');
  app=app.replace(adjudication,()=>review.toString()+
    "\nconst screenshotOpenSuggestions=request=>reviewScreenshotInWorker('open',request),screenshotChooseSuggestion=index=>reviewScreenshotInWorker('choose',index),screenshotUndoSuggestion=()=>reviewScreenshotInWorker('undo');\n");
  return app;
}
module.exports={makeGearWorker,makeGearPage};
