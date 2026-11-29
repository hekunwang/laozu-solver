'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {seamCandidates}=require('../patch-grid-lattice.cjs');

function fixture(width,height,mode) {
  const pixels=new Uint8Array(width*height*3);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const offset=(y*width+x)*3;
    const bar=mode==='bars'&&(x<12||x>=width-12);
    const line=x%13<2||y%13<2;
    for(let channel=0;channel<3;channel++){
      let value=(x*17+y*7+channel*19+x*y)%200+50;
      if(line)value=29;
      if(mode==='ties')value=95;
      if(bar)value=0;
      pixels[offset+channel]=value;
    }
  }
  return {w:width,h:height,px(x,y){
    const start=(y*width+x)*3;
    return pixels.subarray(start,start+3);
  }};
}

// Captured from the original exhaustive scorer. All 15 scores, their tie
// ordering, and the four floating-point coordinates of every grid are covered.
const cases=[
  [108,233,'lines','5fc531a3ef37e80757017f06113bea6d557e2d9fba091e80d49bdc92abf11a05'],
  [183,251,'bars','98aba78f4cb0b3cc7998d7cad5b644770dcb03364f88a81d42acc0baeff0d234'],
  [140,148,'ties','fa1dbfde2238f2ffc4d41ac887b9c88e5c55b60a2cb5b915615a041b71cade81'],
  [108,540,'tall','362b07153893b291a6b2a6e0983b7bf1b930e305518febec0a9c006eabd88705'],
  [192,60,'short','4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945'],
];
for(const [width,height,mode,expected] of cases){
  const candidates=seamCandidates(fixture(width,height,mode));
  const digest=createHash('sha256').update(JSON.stringify(candidates)).digest('hex');
  assert.equal(digest,expected,mode+' preserves every seam candidate');
}
console.log('Grid candidate regression passed for '+cases.length+' fixtures.');
