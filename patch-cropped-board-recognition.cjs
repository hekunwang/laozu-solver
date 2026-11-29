'use strict';

// Recognize a board tightly cropped to the visible grid. Size alone is not
// evidence: the screenshot must also contain the renderer's repeated seams.
function croppedBoardGrid(bitmap) {
  const size=72, frame=[119,105,72], legacySeam=[135,102,78];
  const probes=[[0,8],[8,0],[0,64],[64,0]];
  const emptyEdge=[[131,122,109],[138,128,120],[138,129,116],[73,65,45]];
  for(const margin of [6,0]){
    const cols=(bitmap.w-2*margin)/size,rows=(bitmap.h-2*margin)/size;
    if(!Number.isInteger(cols)||!Number.isInteger(rows)||cols<1||cols>7||rows<1||rows>6)continue;
    const isSeam=(x,y,empty=null)=>{
      const pixel=bitmap.px(x,y);
      const matches=color=>color.every((value,i)=>Math.abs(value-pixel[i])<=3);
      return matches(frame)||(!margin&&(matches(legacySeam)||(empty&&matches(empty))));
    };
    if(margin&&![[0,0],[bitmap.w-1,0],[0,bitmap.h-1],[bitmap.w-1,bitmap.h-1]].every(([x,y])=>isSeam(x,y)))continue;
    let hits=0, count=0;
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      const x=margin+c*size,y=margin+r*size;
      probes.forEach(([dx,dy],index)=>{hits+=Number(isSeam(x+dx,y+dy,emptyEdge[index]));count++;});
    }
    if(hits>=count*(margin ? .8 : .68))return {ox:margin,oy:margin,pw:size,ph:size,rows,cols,cropped:true};
  }
  return null;
}

function screenshotImportBoard(result) {
  return {rows:result.grid?.rows??le,cols:result.grid?.cols??J,blocked:screenshotImportBlockedCells(result)};
}

// A saved board contains the entire visible grid. Move it inside the image or
// move the selected edges, keeping the opposite corner and the 10px pitch.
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

const croppedElementNames=['','金','木','水','火','土','雷','邪','体'];
const croppedElementColors=['','#58461f','#375743','#345570','#873f34','#67503a','#524c73','#603b64','#50545b'];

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

function croppedBoardElementReader(bitmap,grid) {
  if(typeof OffscreenCanvas!=='function')return ()=>null;
  const canvas=new OffscreenCanvas(72,72),context=canvas.getContext('2d',{willReadFrequently:true});
  if(!context)return ()=>null;
  const box=Le.elementBox;
  const sampleGrid={ox:0,oy:0,pw:72,ph:72};
  const points=[[4,10],[18,10],[10,4],[10,18],[5,5],[17,5],[5,17],[17,17]];
  const templates=croppedElementNames.slice(1).map((key,index)=>{
    context.clearRect(0,0,72,72);
    paintCroppedBoardElement(context,index+1,11,11);
    const sample=qa(context.getImageData(0,0,72,72));
    return {key,template:Ma(sample,sampleGrid,0,0,box),colors:points.map(([x,y])=>sample.px(x,y))};
  });
  return (row,col)=>{
    const x=grid.ox+col*grid.pw,y=grid.oy+row*grid.ph;
    const actual=points.map(([dx,dy])=>bitmap.px(Math.round(x+grid.pw*dx/72),Math.round(y+grid.ph*dy/72)));
    const ranked=templates.filter(({colors})=>colors.filter((color,i)=>color.every((v,c)=>Math.abs(v-actual[i][c])<=16)).length>=5)
      .map(({key,template})=>({key,score:M1(bitmap,grid,row,col,box,template,[-1/72,0,1/72])}))
      .sort((a,b)=>b.score-a.score);
    const [best,next]=ranked, margin=(best?.score??0)-(next?.score??0);
    return best&&best.score>=.82&&margin>=.095?{key:best.key,score:best.score,margin}:null;
  };
}

function croppedBoardBackground(bitmap,grid,row,col) {
  const x=grid.ox+col*grid.pw,y=grid.oy+row*grid.ph;
  const pixelAt=(dx,dy)=>bitmap.px(Math.round(x+grid.pw*dx/72),Math.round(y+grid.ph*dy/72));
  const agrees=(pixel,color)=>color.every((value,index)=>Math.abs(value-pixel[index])<=4);
  const colors=[[125,114,93],[89,73,60]];
  const corners=[[8,8],[64,8],[8,64],[64,64]].map(([dx,dy])=>pixelAt(dx,dy));
  if(colors.some(color=>corners.every(pixel=>agrees(pixel,color))))return 'locked';
  // Sample several points on the visible empty-tile texture. A single grey
  // patch on a treasure is too weak to reject its footprint.
  const empty=[
    [9,9,[169,157,149]],[23,13,[161,151,140]],[58,15,[166,157,146]],
    [12,45,[164,154,144]],[53,53,[161,151,140]],[64,60,[168,158,147]],
  ];
  if(empty.every(([dx,dy,color])=>agrees(pixelAt(dx,dy),color)))return 'empty';
}

// Saved PNG numerals are rasterized by the exporting operating system. These
// two atlases come from the public paintBoardResonance renderer in Chromium
// 158 (macOS and Android). Each number has the current and legacy style, in
// that order, captured at x=52..68, y=54..66 as rounded mean RGB luminance.
function croppedBoardReferenceDigits(box) {
  const templates=[],sampleGrid={ox:0,oy:0,pw:72,ph:72};
  for(const encoded of [croppedResonanceGlyphs.macOs,croppedResonanceGlyphs.android]){
    const atlas=atob(encoded);
    let offset=0;
    for(const number of croppedResonanceGlyphs.numbers)for(let style=0;style<2;style++){
      if(Or.has(String(number))){
        const sample={w:72,h:72,px(x,y){
          const gray=atlas.charCodeAt(offset+(y-54)*17+x-52);
          return [gray,gray,gray];
        }};
        templates.push({number,template:Ma(sample,sampleGrid,0,0,box)});
      }
      offset+=17*13;
    }
  }
  return templates;
}

function croppedBoardNumberReader(bitmap,grid) {
  const cache=new Map(),box=[52/72,54/72,68/72,66/72], shifts=[-1/72,0,1/72];
  if(typeof OffscreenCanvas!=='function')return ()=>null;
  const templates=[];
  let referenceDigits;
  const canvas=new OffscreenCanvas(72,72),context=canvas.getContext('2d',{willReadFrequently:true});
  if(!context)return ()=>null;
  for(const number of Or.keys()){
    for(const legacy of [false,true]){
      context.fillStyle='#bd9f83';
      context.fillRect(0,0,72,72);
      paintCroppedBoardNumber(context,number,60,60,legacy);
      const sample=qa(context.getImageData(0,0,72,72));
      const template=Ma(sample,{ox:0,oy:0,pw:72,ph:72},0,0,box);
      templates.push({number:Number(number),template});
    }
  }
  return (row,col)=>{
    const key=row*7+col;
    if(cache.has(key))return cache.get(key);
    // Require the dark, round disk as well as matching white digit strokes.
    // Artwork that happens to contain a number-shaped edge is insufficient.
    const x=grid.ox+col*grid.pw,y=grid.oy+row*grid.ph,disk=[66,60,48];
    const hasDisk=([dx,dy])=>{
      const pixel=bitmap.px(Math.round(x+grid.pw*dx/72),Math.round(y+grid.ph*dy/72));
      return disk.every((value,index)=>Math.abs(value-pixel[index])<=22);
    };
    if([[60,52],[56,53],[64,53],[60,67],[56,66],[64,66]].filter(hasDisk).length<4){cache.set(key,null);return null;}
    // All templates share the same nine pixel patches. Sample each patch once.
    const patches=[];
    for(const dx of shifts)for(const dy of shifts)patches.push(Ma(bitmap,grid,row,col,box,dx,dy));
    const ranked=new Map();
    function match(digits,minimumScore){
      for(const {number,template} of digits){
        let score=-2;
        for(const patch of patches)score=Math.max(score,Sa(patch,template));
        if(score>(ranked.get(number)??-2))ranked.set(number,score);
      }
      const [best,next]=[...ranked].sort((a,b)=>b[1]-a[1]);
      // Near-exact matches can share a loop with a different digit (8 vs 6).
      return best&&best[1]>=minimumScore&&best[1]-(next?.[1]??0)>=(best[1]>=.97 ? .045 : .08)?best:null;
    }
    // Preserve established local matches; require a near-exact reference for
    // a cross-platform rescue. The dark badge gate above applies to both.
    const result=match(templates,.80)??match(referenceDigits??=croppedBoardReferenceDigits(box),.97);
    cache.set(key,result);
    return result;
  };
}

module.exports=function patchCroppedBoardRecognition({app,change}){
  const helpers=[croppedBoardGrid,paintCroppedBoardNumber,paintCroppedBoardElement,croppedBoardElementReader,
    croppedBoardBackground,croppedBoardReferenceDigits,croppedBoardNumberReader].map(fn=>fn.toString()).join('\n');
  const digits='const croppedResonanceGlyphs='+JSON.stringify(require('./data/cropped-resonance-glyphs.json'))+';';
  const colors='const croppedElementNames='+JSON.stringify(croppedElementNames)+',croppedElementColors='+JSON.stringify(croppedElementColors)+';';
  app=change(app,'function recognizeScreenshotAtGrid(t,s){const ',
    colors+'\n'+helpers+'\n'+digits+'\nfunction recognizeScreenshotAtGrid(t,s){const rows=s.rows??o1,cols=s.cols??$1,readCroppedNumber=s.cropped?croppedBoardNumberReader(t,s):null,readCroppedElement=s.cropped?croppedBoardElementReader(t,s):null;\n'+
    'const backgrounds=s.cropped?Array.from({length:rows*J},(_,i)=>i%J<cols?croppedBoardBackground(t,s,Math.floor(i/J),i%J):undefined):null;\nconst ');
  app=change(app,'for(let p=0;p<o1;p++)for(let g=0;g<$1;g++){if(p0(t,s,p,g,Le.badgeBox)<=Y.anchorCandidate)continue;const q=classifyElementGlyph(t,s,p,g,i1),',
    'for(let p=0;p<rows;p++)for(let g=0;g<cols;g++){const visible=readCroppedElement?.(p,g);if(!visible&&p0(t,s,p,g,Le.badgeBox)<=Y.anchorCandidate)continue;const q=visible??classifyElementGlyph(t,s,p,g,i1),');
  app=change(app,'c=(p,g,w)=>{const q=Or.get(String(w));',
    'c=(p,g,w)=>{const visual=readCroppedNumber?.(p,g);if(visual)return visual[0]===w?visual[1]:0;const q=Or.get(String(w));');
  app=change(app,'if(!F||!x)continue;const H=X(p.row,p.col);',
    'if(!F||!x||F.some(cell=>Math.floor(cell/J)>=rows||cell%J>=cols||backgrounds?.[cell]))continue;const H=X(p.row,p.col);');
  app=change(app,'const unexplainedCells=[],_=[];for(let p=0;p<o1;p++)for(let g=0;g<$1;g++)',
    'const unexplainedCells=[],_=[];for(let p=0;p<rows;p++)for(let g=0;g<cols;g++)');
  app=change(app,'const M=V1(k,R0.empty),T=V1(k,R0.locked);',
    'if(backgrounds?.[w]){E[w]=backgrounds[w];if(E[w]==="locked")_.push(w);continue;}const M=V1(k,R0.empty),T=s.cropped?Infinity:V1(k,R0.locked);');
  app=change(app,'width=Math.ceil(.51*pw),height=Math.ceil(.62*ph);',
    'width=grid.cropped?Math.max(0,Math.min(bitmap.w-x,Math.ceil(.51*pw))):Math.ceil(.51*pw),height=Math.ceil(.62*ph);');
  app=change(app,'||pw<24||ph<24||x<0||y<0||x+width>bitmap.w||y+height>bitmap.h)',
    '||pw<24||ph<24||width<=0||height<=0||x<0||y<0||x+width>bitmap.w||y+height>bitmap.h)');
  app=change(app,'function screenshotImportBlockedCells(summary) {',screenshotImportBoard.toString()+'\nfunction screenshotImportBlockedCells(summary) {');
  app=change(app,'summary.lockedCells.length===0?[]:F1.value','!summary.lockedCells?.length?[]:F1.value');
  app=change(app,'lockedCells:t.lockedCells,filledCells:','lockedCells:t.lockedCells??[],filledCells:');
  app=change(app,'usableCells:42-t.lockedCells.length','usableCells:la(screenshotImportBoard(t))');
  app=change(app,'{rows:le,cols:J,blocked:screenshotImportBlockedCells(summary)},holdings);',
    'screenshotImportBoard(result),holdings);');
  app=change(app,'const next={...window.laozuLocal.serialize(),holdings:summary.counts,','const board=screenshotImportBoard(result);\n    const next={...window.laozuLocal.serialize(),holdings:summary.counts,');
  app=change(app,'currentLayout:summary.layout,boardRows:le,boardCols:J,blockedCells:screenshotImportBlockedCells(summary)',
    'currentLayout:summary.layout,boardRows:board.rows,boardCols:board.cols,blockedCells:board.blocked');
  app=change(app,'function startImportGridDrag(event,kind,scale,grid){',
    croppedBoardDragDelta.toString()+'\nfunction startImportGridDrag(event,kind,scale,grid,bitmap){');
  app=change(app,'const dx=(pointer.clientX-clientX)/scale,dy=(pointer.clientY-clientY)/scale;',
    'const [dx,dy]=croppedBoardDragDelta(grid,kind,(pointer.clientX-clientX)/scale,(pointer.clientY-clientY)/scale,bitmap);');
  app=change(app,'startImportGridDrag(event,kind,e,re.value)','startImportGridDrag(event,kind,e,re.value,V.bitmap)');
  app=change(app,'n=importDragGrid.value??re.value,l=n.ox*e,i=n.oy*e,o=(n.ox+7*n.pw)*e,c=(n.oy+6*n.ph)*e,',
    'n=importDragGrid.value??re.value,cols=n.cols??7,rows=n.rows??6,l=n.ox*e,i=n.oy*e,o=(n.ox+cols*n.pw)*e,c=(n.oy+rows*n.ph)*e,');
  app=change(app,'A=[];for(let I=0;I<=7;I++)','A=[];for(let I=0;I<=cols;I++)');
  app=change(app,'for(let I=0;I<=6;I++){const y=(n.oy+I*n.ph)*e;',
    'for(let I=0;I<=rows;I++){const y=(n.oy+I*n.ph)*e;');
  app=change(app,'Object.assign(window.laozuLocal,{validateState:',
    'Object.assign(window.laozuLocal,{paintBoardResonance:paintCroppedBoardNumber,paintBoardElement:paintCroppedBoardElement,validateState:');
  app=change(app,'需要一张完整的 7×6 背包界面截图；不支持拼接、滚动或局部截图。法宝和天赋将一起显示以供核对。图片只在本机处理，不会上传。',
    '选择一张完整的游戏背包截图，或本工具保存的摆盘 PNG。导入前可核对识别结果。图片只在本机处理。');
  return app;
};
