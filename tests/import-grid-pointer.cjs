'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

// Exercise the exact handlers injected into the page, including synthetic
// pointer sequences that cannot be sent by the desktop browser driver.
const app=fs.readFileSync(require.resolve('../app.js'),'utf8');
const start=app.indexOf('let cancelImportPointer=null;');
const end=app.indexOf('function importScrollTrack(',start);
assert(start>=0&&end>start);
const window=new EventTarget(),captureTarget=new EventTarget();
const grid={ox:6,oy:6,pw:72,ph:72,rows:5,cols:5,cropped:true};
const committed={value:grid},aligned={value:false};
const frames=new Map(),captured=new Set();
let nextFrame=0,restarts=0;
Object.assign(captureTarget,{
  setPointerCapture:id=>captured.add(id),
  hasPointerCapture:id=>captured.has(id),
  releasePointerCapture:id=>captured.delete(id),
});
const state={window,C:value=>({value}),re:committed,B0:aligned,Dt:()=>restarts++,
  requestAnimationFrame(callback){const id=++nextFrame;frames.set(id,callback);return id;},
  cancelAnimationFrame:id=>frames.delete(id)};
vm.runInNewContext(app.slice(start,end)+
  '\nthis.gestures={start:startImportGridDrag,stop:()=>cancelImportPointer?.(),draft:importDragGrid};',state);
const {start:begin,stop,draft}=state.gestures;
const press=(id=1,kind='move',primary=true)=>begin({
  pointerId:id,clientX:30,clientY:40,button:0,isPrimary:primary,currentTarget:captureTarget,preventDefault(){},
},kind,.5,committed.value);
const event=(kind,id,x=30,y=40,target=window)=>target.dispatchEvent(Object.assign(new Event(kind),{
  pointerId:id,clientX:x,clientY:y,
}));
const frame=()=>{for(const [id,callback] of frames){frames.delete(id);callback();}};

press();
event('pointermove',1,36,41);frame();
assert.equal(draft.value.ox,18);
assert.equal(committed.value,grid,'draft movement does not change the recognition grid');
press(2,'move',false);
event('pointermove',2,99,99);event('pointerup',2,99,99);frame();
assert.deepEqual([...captured],[1]);
assert.equal(draft.value.ox,18,'another finger cannot move or complete the drag');
event('pointerup',1,38,45);frame();
assert.equal(committed.value.ox,22,'pointerup uses the final position without waiting for a frame');
assert.equal(committed.value.oy,16);
assert.equal(restarts,1);
assert.equal(aligned.value,true);
assert.equal(draft.value,null);
assert.equal(captured.size,0);

const beforeCancel=committed.value;
for(const cancelledBy of ['pointercancel','lostpointercapture','close']){
  press(3,3);
  event('pointermove',3,45,58);frame();
  assert(draft.value.pw>beforeCancel.pw&&draft.value.ph>beforeCancel.ph);
  if(cancelledBy==='close')stop();
  else event(cancelledBy,3,45,58,cancelledBy==='lostpointercapture'?captureTarget:window);
  frame();
  assert.equal(committed.value,beforeCancel);
  assert.equal(draft.value,null);
  assert.equal(captured.size,0);
  assert.equal(restarts,1);
}
press(4,3);
event('pointermove',4,35,47);frame();
event('pointerup',4,35,47);
assert.equal(committed.value.pw,74);
assert.equal(committed.value.ph,74.8);
assert.equal(committed.value.rows,5);
assert.equal(committed.value.cols,5);
assert.equal(restarts,2,'the next drag works immediately after cancellation');
console.log('Screenshot pointer regression passed (move, resize, secondary pointer, cancellation, capture loss, close).');

const resizeStart=app.indexOf('let importResizeFrame=null;');
const resizeEnd=app.indexOf('const importPreviewExpanded=',resizeStart);
assert(resizeStart>=0&&resizeEnd>resizeStart);
Object.assign(state,{F0:{value:0},L1:{value:false},V:{}});
vm.runInNewContext(app.slice(resizeStart,resizeEnd),state);
const resize=()=>window.dispatchEvent(new Event('resize'));
resize();assert.equal(frames.size,0);
state.L1.value=true;
for(let i=0;i<50;i++)resize();
assert.equal(frames.size,1);
frame();assert.equal(state.F0.value,1);
resize();state.L1.value=false;
frame();assert.equal(state.F0.value,1);
state.L1.value=true;state.V=null;
resize();assert.equal(frames.size,0);
state.V={};resize();frame();assert.equal(state.F0.value,2);
console.log('Screenshot window resize coalescing passed.');
