'use strict';

module.exports=function patchMobileImport({app,change}){
  const helpers=`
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
function startImportGridDrag(event,kind,scale,grid){
  if(!grid||scale<=0)return;
  const {clientX,clientY}=event,cols=grid.cols??7,rows=grid.rows??6;
  let frame=null,latest=grid;
  const move=pointer=>{
    const dx=(pointer.clientX-clientX)/scale,dy=(pointer.clientY-clientY)/scale;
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
`;
  app=change(app,'let ge=null;function rl(){',helpers+'\nfunction rl(){');
  const overlay=app.indexOf('function rl(){'),drag=app.indexOf('const m=I=>y=>{y.preventDefault(),ge=',overlay),lines=app.indexOf(',A=[];for(let I=0;I<=7;I++)',drag);
  if(overlay<0||drag<0||lines<drag)throw Error('Screenshot grid drag patch boundary missing');
  app=change(app,app.slice(drag,lines),'const m=kind=>event=>startImportGridDrag(event,kind,e,re.value)');
  app=change(app,'n=re.value,l=n.ox*e,i=n.oy*e,o=(n.ox+7*n.pw)*e,c=(n.oy+6*n.ph)*e,',
    'n=importDragGrid.value??re.value,l=n.ox*e,i=n.oy*e,o=(n.ox+7*n.pw)*e,c=(n.oy+6*n.ph)*e,');
  app=change(app,'ht=async t=>{N1.value=null,me.value=',
    'ht=async t=>{N1.value=null,importPreviewExpanded.value=false,me.value=');
  // Subscribe both the bitmap preview and its SVG overlay to resize updates.
  // Updating the dialog alone does not invalidate these signal-tracked children.
  app=change(app,'$a=()=>{','$a=()=>{F0.value;');
  app=change(app,'typeof window<"u"&&window.addEventListener("resize",()=>{L1.value&&V&&F0.value++});',
    `let importResizeFrame=null;
function scheduleImportResize(){
  if(importResizeFrame!==null||!L1.value||!V)return;
  importResizeFrame=requestAnimationFrame(()=>{
    importResizeFrame=null;
    if(L1.value&&V)F0.value++;
  });
}
if(typeof window!=="undefined")window.addEventListener("resize",scheduleImportResize);`);
  app=change(app,'const t=document.querySelector(".import-dialog");if(!t)return As;const e=getComputedStyle(t),s=t.clientWidth-parseFloat(e.paddingLeft)-parseFloat(e.paddingRight);return Math.min(As,Math.max(120,s))',
    `const t=document.querySelector('.import-scroll')||document.querySelector('.import-dialog');if(!t)return As;const e=getComputedStyle(t),s=t.clientWidth-parseFloat(e.paddingLeft)-parseFloat(e.paddingRight);if(window.innerWidth<=700&&!importPreviewExpanded.value&&V){const maxHeight=Math.max(200,Math.min(380,window.innerHeight*.46));return Math.max(96,Math.min(s*.68,s-80,maxHeight*V.bitmap.w/V.bitmap.h));}return Math.min(As,Math.max(120,s))`);

  // Keep the footer outside the scrolling content, so it is always reachable.
  app=change(app,'V?r(R,{children:[!B0.value&&r("p",',
    'V?r(R,{children:[r("div",{class:"import-scroll-shell",children:[r("div",{class:"import-scroll",tabIndex:0,"aria-label":"截图与识别结果",onScroll:event=>importUpdateScrollbar(event.currentTarget),ref:importScrollRef,children:[!B0.value&&r("p",');
  app=change(app,'r("div",{class:"import-body",children:[r("div",{children:[r(ll,{}),',
    'r("div",{class:"import-body",children:[r("div",{class:"import-preview",children:[r(importPreviewTools,{}),r(ll,{}),');
  app=change(app,'):r(ol,{})]}),r("div",{class:"import-footer row wrap",',
    '):r(ol,{})]})]}),r("div",{class:"import-scroll-track","aria-hidden":true,onPointerDown:importScrollTrack,children:r("span",{class:"import-scroll-thumb"})})]}),r("div",{class:"import-footer row wrap",');
  return app;
};
