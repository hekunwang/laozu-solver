'use strict';
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const sha = data => crypto.createHash('sha256').update(data).digest('hex');

function addPhotoBoard(app, change) {
  const grid = 'r("div",{class:m?"grid config":"grid live",style:{gridTemplateColumns:`repeat(${he.value}, ${m?34:38}px)`}';
  const dimensions = 'style:{"--fabao-board-columns":he.value,"--fabao-board-rows":ke.value}';
  const schematic = 'r("div",{id:"fabao-schematic",role:"tabpanel","aria-labelledby":"fabao-schematic-tab",class:m?"grid config":"grid live",'+dimensions;
  const photo = 'r("fabao-board-photo",{'+dimensions+',"data-board-photo":JSON.stringify({rows:ke.value,cols:he.value,stride:J,blocked:[...o],running:i,pieces:m?[]:A.map(piece=>{const equip=gl.get(piece.equipId);return {id:piece.equipId,name:piece.name,tier:piece.tier,cells:piece.cells,awaken:awLevelForPiece(piece),element:equip?.element,form:na(equip?.weaponForm),reson:equip?.reson}})})}),';
  return change(app,grid,photo+schematic);
}

function readPhotoGallery(root) {
  const directory=path.join(root,'board-photo');
  const origins=JSON.parse(fs.readFileSync(path.join(directory,'manifest.json'),'utf8'));
  const ids=['empty',...Object.keys(origins).sort()];
  const versionHash=crypto.createHash('sha256'), images=[], parts=[], optionalFiles={};
  let bytes=0;
  for(const id of ids){
    if(!/^(?:empty|\d{6})$/.test(id))throw Error('Invalid gallery ID: '+id);
    const data=fs.readFileSync(path.join(directory,'images',id+'.webp'));
    if(data.toString('ascii',0,4)!=='RIFF'||data.toString('ascii',8,12)!=='WEBP'||(id!=='empty'&&data.length!==origins[id].bytes))throw Error('Invalid gallery WebP: '+id);
    versionHash.update(id).update(crypto.createHash('sha256').update(data).digest());
    images.push([id,data.length]);parts.push(data);bytes+=data.length;
  }
  const version=versionHash.digest('hex').slice(0,16),prefix='board-photo/'+version+'/';
  const index=Buffer.from(JSON.stringify({version,images,bytes})),size=Buffer.alloc(4);
  size.writeUInt32BE(index.length);
  const pack=Buffer.concat([size,index,...parts]);
  optionalFiles[prefix+'gallery.pack']=pack;
  ids.forEach((id,i)=>{optionalFiles[prefix+'images/'+id+'.webp']=parts[i];});
  const runtime=fs.readFileSync(path.join(directory,'renderer.js'));
  const script='assets/board-photo.'+sha(runtime).slice(0,12)+'.js';
  return {script,runtime,css:fs.readFileSync(path.join(directory,'board.css'),'utf8'),optionalFiles,
    manifest:{version,images:ids.length,bytes,pack:'./'+prefix+'gallery.pack',packBytes:pack.length,sha256:sha(pack)}};
}
module.exports={addPhotoBoard,readPhotoGallery};
