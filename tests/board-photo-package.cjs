'use strict';
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const {createStaticServer}=require('../serve-web.cjs');
const base=path.resolve(__dirname,'..'),root=path.join(base,'web');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
const gallery=manifest.boardPhoto;
const paths=file=>path.join(root,file);
const pack=fs.readFileSync(paths(gallery.pack)),length=pack.readUInt32BE(),index=JSON.parse(pack.subarray(4,4+length));
assert.equal(crypto.createHash('sha256').update(pack).digest('hex'),gallery.sha256);
assert.equal(pack.length,gallery.packBytes);
assert.equal(index.version,gallery.version);
assert.equal(index.images.length,gallery.images);
assert.equal(gallery.images,380);
const prefix='board-photo/'+gallery.version+'/';
let offset=4+length;
for(const [id,size] of index.images){
  const file='images/'+id+'.webp';
  const asset=fs.readFileSync(paths(prefix+file));
  assert.deepEqual(asset,pack.subarray(offset,offset+size),id);
  assert.deepEqual(asset,fs.readFileSync(path.join(base,'board-photo',file)),id);
  offset+=size;
}
assert.equal(offset,pack.length);
assert(!fs.readFileSync(paths('sw.js'),'utf8').includes(prefix),'gallery must stay out of core offline install');
assert(!manifest.files.some(x=>x.name.startsWith(prefix)),'health checks do not transfer the image list');
assert(!fs.readFileSync(paths('index.html'),'utf8').includes('本地开发版'));
async function verify(mount){
  const server=createStaticServer({root,base:mount});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  try{
    const url='http://127.0.0.1:'+server.address().port+mount;
    for(const [file,mime] of [[gallery.pack,'application/octet-stream'],[prefix+'images/empty.webp','image/webp']]){
      const response=await fetch(new URL(file,url),{method:'HEAD'});assert.equal(response.status,200);
      assert.equal(response.headers.get('content-type'),mime);assert.match(response.headers.get('cache-control'),/immutable/);
    }
    const html=await(await fetch(url)).text();
    assert(html.includes('data-gallery-version="'+gallery.version+'"'));
    assert(!html.includes('gallery.pack')&&!html.includes('/images/'));
  }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
}
(async()=>{await verify('/');await verify('/laozu-solver/');console.log('380 gallery images, optional offline delivery and both formal static mounts passed.');})().catch(err=>{console.error(err);process.exitCode=1;});
