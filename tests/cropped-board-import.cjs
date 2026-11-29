'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

// Evaluate the same recognition and summary functions delivered to the UI.
const web=path.resolve(__dirname,'../web');
const manifest=JSON.parse(fs.readFileSync(path.join(web,'manifest.json'),'utf8'));
const worker=fs.readFileSync(path.join(web,manifest.recognitionWorker),'utf8');
const page=fs.readFileSync(path.join(web,manifest.app),'utf8');
const dragStart=page.indexOf('function croppedBoardDragDelta('),dragEnd=page.indexOf('function startImportGridDrag(',dragStart);
assert(dragStart>=0&&dragEnd>dragStart);
const delta=vm.runInNewContext(page.slice(dragStart,dragEnd)+';croppedBoardDragDelta');
const self={postMessage(){}};
vm.runInNewContext(worker+`
  self.test={summary:Tt, board:screenshotImportBoard,
    awakening:awRecognizeBitmap, sync:F1, existing:qe};
`,{self,URL,atob,Uint8ClampedArray,Uint8Array,console,performance});
const {summary,board,awakening,sync,existing}=self.test;
const result={grid:{ox:6,oy:6,pw:72,ph:72,rows:5,cols:5,cropped:true},groups:[],pieces:[],lockedCells:[2,14]};
const image={w:372,h:372};
const plain=value=>JSON.parse(JSON.stringify(value));

assert.equal(summary(result).usableCells,23);
assert.deepEqual(plain(board(result)),{rows:5,cols:5,blocked:[2,14]});
sync.value=false;
existing.value=[3,3,5,6,35]; // Fixed seven-column stride. Only cell 3 is on the cropped board.
assert.equal(summary(result).usableCells,24);
assert.deepEqual(plain(board(result).blocked),[3,3,5,6,35]);
assert.equal(summary({...result,lockedCells:[]}).usableCells,25);
sync.value=true;
assert.equal(summary({...result,lockedCells:[2,2,14,40]}).usableCells,23);
assert.equal(summary({groups:[],pieces:[]}).usableCells,42);
assert.equal(summary({...result,grid:{pw:70,ph:70}}).usableCells,40);

const move=(grid,kind,dx,dy)=>plain(delta(grid,kind,dx,dy,image));
assert.deepEqual(move(result.grid,'move',999,-999),[6,-6]);
assert.deepEqual(move(result.grid,'move',3,2),[3,2]);
assert.deepEqual(move(result.grid,0,-999,-999),[-6,-6]);  // top-left
assert.deepEqual(move(result.grid,1,999,-999),[6,-6]);   // top-right
assert.deepEqual(move(result.grid,2,-999,999),[-6,6]);    // bottom-left
assert.deepEqual(move(result.grid,3,999,999),[6,6]);      // bottom-right
assert.deepEqual(move(result.grid,3,-999,-999),[-310,-310]); // minimum 10px pitch
assert.deepEqual(move({...result.grid,cropped:false},'move',999,-999),[999,-999]);

const piece={numberCell:{row:0,col:0}};
const noPixels={...image,px(){assert.fail('Empty or off-image crop read a pixel');}};
for(const position of [{ox:1000},{ox:333},{ox:-1000},{oy:1000},{oy:-1000}]){
  const reading=awakening(noPixels,{...result.grid,...position},piece);
  assert.equal(reading.awakenStatus,'uncertain');
  assert.equal(reading.awakenLevel,null);
  assert(reading.awakenBox.width>=0);
}
console.log('Cropped board summary, drag boundaries and off-image awakening passed.');

const atlas=require('../data/cropped-resonance-glyphs.json');
const numbers=atlas.numbers;
const masks=Object.fromEntries(['macOs','android'].map(platform=>[platform,Buffer.from(atlas[platform],'base64')]));
const maskBytes=17*13,cellSize=72;
function sampleBoard(cells,index){
  const data=new Uint8ClampedArray(cellSize*cellSize*4);
  for(let y=0;y<cellSize;y++)for(let x=0;x<cellSize;x++){
    const offset=4*(y*cellSize+x);
    // The patch covers only the digits. The six badge gate probes get
    // the same dark fill as the real exporting renderer.
    data.set([66,60,48,255],offset);
    if(x>=52&&x<=68&&y>=54&&y<=66){
      const gray=cells[index*maskBytes+(y-54)*17+x-52];
      data.set([gray,gray,gray,255],offset);
    }
  }
  return {width:cellSize,height:cellSize,data};
}
function fakeCanvas(cells){
  return class OffscreenCanvas{
    getContext(){
      let index=0;
      return {save(){},restore(){},beginPath(){},arc(){},fill(){},stroke(){},fillRect(){},
        fillText(text){index=numbers.indexOf(Number(text))*2+Number(this.font.includes('13px'));},
        getImageData(){return sampleBoard(cells,index);}};
    }
  };
}
const glyphGrid={ox:0,oy:0,pw:72,ph:72};
assert.equal(atlas.macOs.length,atlas.android.length);
assert.equal(masks.macOs.length,numbers.length*2*maskBytes);
for(const target of ['macOs','android']){
  const targetData=masks[target];
  const self={postMessage(){}};
  vm.runInNewContext(worker+';self.inspect=(image,grid)=>croppedBoardNumberReader(qa(image),grid)(0,0)',{
    self,atob,console,performance,OffscreenCanvas:fakeCanvas(targetData)
  });
  for(const source of ['macOs','android'])for(const [i,n] of numbers.entries())for(let style=0;style<2;style++){
    const read=self.inspect(sampleBoard(masks[source],i*2+style),glyphGrid);
    assert.equal(read?.[0],n,source+' glyph '+n+' style '+style+' on '+target);
  }
  // A glyph must appear on a round dark resonance badge.
  const noBadge=sampleBoard(targetData,0);
  for(const [x,y] of [[60,52],[56,53],[64,53],[60,67],[56,66],[64,66]])noBadge.data.fill(255,4*(72*y+x),4*(72*y+x)+3);
  assert.equal(self.inspect(noBadge,glyphGrid),null);
}
console.log('All 120 current and legacy cross-platform PNG glyph readings and badge gates passed.');
