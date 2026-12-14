/* Tiny, deterministic talent-card segmentation. No OCR engine or DOM required.
 * The context bitmap is the shared 共鸣神通 UI title cropped at [526,725,649,752]
 * from talent-ocr-research/xindong/1369428024.jpg. It is not a blind-test image.
 * Name identities are deliberately left to the separate game-font matcher.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LaozuTalentLiteSegmentation = api;
})(typeof self !== 'undefined' ? self : globalThis, function () {
  'use strict';
  const WIDTH = 864;
  const WORD_BOTTOM_FRACTION = .60, MAX_WORD_HEIGHT = 40, BADGE_VERTICAL_MARGIN = .6;
  const ANCHOR_BITS = 'DwAAAAAAAwAAAAAAAAAAGAAwAAAAGAAAAAYAAAAAL4CBAwAAwAAAADAAAPD/+AEcHAAAAH8AOIADAADDxw9A4AAAAP8HwAAcABwADnwAAwcAABgwAAD+H+AAOQADODgAAICAAQD4/wAA+AAA+P8fAAAGBADAOAYAgAcAwB9fAPwxMwA/xjAAAPwHADAwAOCPiQH+MYYBP+4xAACBAQBjDAwAjjEM+BCGAQAIDAAIYyAAMPw/AIZwDABAYABAGAMAgOD/ARD8PwAAAwMAQhgIAAZjDMBgjAEAGBgAEML/A7gYQwADYQgAwP//gBD+H+DJGAI4iGcA/P//B4QA4IAPxhiAw/8D4GEAECAEAANm8P8AMMMYAAAAAAA/ABgwgv8HgBjGAAAIAAD4+c8AGIgBAMYwBgBgQABAwAcGwAAMADiAAACAAw4AAAAwAAZgAOATAAAAD+AAAADAABAAAwD7AwAAPAAOAAAABoAAGAAA+APgYAAgAAAAMAAEwAAAAPyPBwIAAAAAgAAAAAAAAAB+PgAAAAAAAAAAAAAAAAAA8AA=';

  function validate(input) {
    if (!input || !Number.isInteger(input.width) || !Number.isInteger(input.height) || input.width < 1 || input.height < 1 || input.width > 8192 || input.height > 8192 || input.width * input.height > 20000000) throw new TypeError('Invalid RGBA image dimensions');
    if (!ArrayBuffer.isView(input.data) || input.data.BYTES_PER_ELEMENT !== 1 || input.data.length !== input.width * input.height * 4) throw new TypeError('Expected one RGBA byte array');
    return input;
  }

  function resize(input, width, height, firstRow, endRow, firstCol=0,skipRows=0) {
    const usedHeight = endRow - firstRow;
    const source = input.data, sw = input.width, sh = input.height;
    if (width === sw && height === sh && (source instanceof Uint8ClampedArray || source instanceof Uint8Array)) {
      return usedHeight === height ? input : { width, height: usedHeight, data: source.subarray(width * firstRow * 4, width * endRow * 4) };
    }
    const output = new Uint8ClampedArray(width * usedHeight * 4);
    // Upscaling interpolated RGB would erode the tiny white cores before the
    // contrast mask. Preserve source pixels; later template resampling smooths
    // the binary strokes without inventing brighter text pixels.
    const left = new Uint32Array(width);
    if (width > sw) {
      for (let x = firstCol; x < width; x++) left[x] = Math.min(sw - 1, Math.floor((x + .5) * sw / width)) * 4;
      let previous = -1;
      for (let y = skipRows; y < usedHeight; y++) {
        const sy = Math.min(sh - 1, Math.floor((firstRow + y + .5) * sh / height));
        const out = y * width * 4;
        if (sy === previous) {
          output.copyWithin(out, out - width * 4, out);
        } else {
          const row = sy * sw * 4;
          for (let x = firstCol; x < width; x++) {
            const from = row + left[x], to = out + x * 4;
            for (let c = 0; c < 4; c++) output[to + c] = source[from + c];
          }
        }
        previous = sy;
      }
      return { data: output, width, height: usedHeight };
    }
    const right = new Uint32Array(width), weight = new Float64Array(width);
    for (let x = firstCol; x < width; x++) {
      const fx = Math.max(0, Math.min(sw - 1, (x + .5) * sw / width - .5)), x0 = Math.floor(fx);
      left[x] = x0 * 4; right[x] = Math.min(sw - 1, x0 + 1) * 4; weight[x] = fx - x0;
    }
    for (let y = skipRows; y < usedHeight; y++) {
      const fy = Math.max(0, Math.min(sh - 1, (firstRow + y + .5) * sh / height - .5));
      const y0 = Math.floor(fy), dy = fy - y0, top = y0 * sw * 4, bottom = Math.min(sh - 1, y0 + 1) * sw * 4;
      for (let x = firstCol; x < width; x++) {
        const l = left[x], r = right[x], dx = weight[x], target = (y * width + x) * 4;
        for (let c = 0; c < 4; c++) output[target + c] =
          (source[top + l + c] * (1 - dx) + source[top + r + c] * dx) * (1 - dy) +
          (source[bottom + l + c] * (1 - dx) + source[bottom + r + c] * dx) * dy;
      }
    }
    return { data: output, width, height: usedHeight };
  }

  function pixelCodes(r, g, b, a) {
    if (a !== 255) {
      const alpha = a / 255, background = 255 * (1 - alpha);
      r = r * alpha + background; g = g * alpha + background; b = b * alpha + background;
    }
    const max = Math.max(r, g, b), range = max - Math.min(r, g, b), rg = r - g, gb = g - b;
    const gray = Math.floor((r + g + b) / 3);
    // Five independent badge-quality tests occupy bits 0..4. The last two
    // bits are candidate ink colors, checked against local contrast below.
    const neutral = r >= 40 && r <= 130 && range <= 25;
    // Green filters quality. The natural fixtures do not validate a green talent identity.
    const green = -rg >= 10 && gb >= 10 && g >= 80 && g <= 225 && r >= 30 && b >= 30;
    const blue = b - r >= 10 && -rg >= 15 && g >= 85 && b <= 220 && r >= 40;
    const purple = rg >= 15 && -gb >= 15 && Math.abs(r - b) <= 70 && r >= 115 && r <= 230 && g >= 65;
    const gold = rg >= 12 && rg <= 60 && gb >= 12 && gb <= 70 && r >= 120 && r <= 235 && g >= 85;
    const white = r >= 205 && g >= 205 && b >= 185 && range <= 65;
    const muted = r >= 105 && g >= 100 && b >= 95 && max <= 205 && range <= 45;
    return (gray << 8) | (muted << 6) | (white << 5) | (gold << 4) | (purple << 3) | (blue << 2) | (green << 1) | neutral;
  }

  function maskColorTables(){
  const r=new Uint8Array(256),g=new Uint8Array(256),b=new Uint8Array(256);
  const rg=new Uint8Array(511),gb=new Uint8Array(511),rb=new Uint8Array(511);
  // neutral, green, blue, purple, gold, white ink, muted ink
  const N=1,G=2,B=4,P=8,A=16,W=32,M=64;
  for(let v=0;v<256;v++){
    r[v]=(v>=40&&v<=130?N:0)|(v>=30?G:0)|(v>=40?B:0)|(v>=115&&v<=230?P:0)|
      (v>=120&&v<=235?A:0)|(v>=205?W:0)|(v>=105&&v<=205?M:0);
    g[v]=N|(v>=80&&v<=225?G:0)|(v>=85?B|A:0)|(v>=65?P:0)|(v>=205?W:0)|(v>=100&&v<=205?M:0);
    b[v]=N|P|A|(v>=30?G:0)|(v<=220?B:0)|(v>=185?W:0)|(v>=95&&v<=205?M:0);
  }
  for(let v=-255;v<=255;v++){
    const m=Math.abs(v),range=(m<=25?N:0)|(m<=65?W:0)|(m<=45?M:0);
    rg[v+255]=range|(v<=-10?G:0)|(v<=-15?B:0)|(v>=15?P:0)|(v>=12&&v<=60?A:0);
    gb[v+255]=range|B|(v>=10?G:0)|(v<=-15?P:0)|(v>=12&&v<=70?A:0);
    rb[v+255]=range|G|A|(v<=-10?B:0)|(m<=70?P:0);
  }
  return {r,g,b,rg,gb,rb};
}
function downMaskRow(src,width,firstCol,top,bottom,left,weight,dy,out){
  for(let x=firstCol;x<width;x++){
    const dx=weight[x],a=top+left[x],b=bottom+left[x],k=x*4;
    out[k]=(src[a]*(1-dx)+src[a+4]*dx)*(1-dy)+(src[b]*(1-dx)+src[b+4]*dx)*dy;
    out[k+1]=(src[a+1]*(1-dx)+src[a+5]*dx)*(1-dy)+(src[b+1]*(1-dx)+src[b+5]*dx)*dy;
    out[k+2]=(src[a+2]*(1-dx)+src[a+6]*dx)*(1-dy)+(src[b+2]*(1-dx)+src[b+6]*dx)*dy;
    out[k+3]=(src[a+3]*(1-dx)+src[a+7]*dx)*(1-dy)+(src[b+3]*(1-dx)+src[b+7]*dx)*dy;
  }
}
function upMaskRow(src,width,firstCol,row,left,out){
  for(let x=firstCol;x<width;x++){
    const q=row+left[x],i=4*x;
    out[i]=src[q];out[i+1]=src[q+1];out[i+2]=src[q+2];out[i+3]=src[q+3];
  }
}
function classifyMaskRow(data,start,end,gray,p,table){
  const {r:R,g:G,b:B,rg,gb,rb}=table;
  for(let i=start;i<end;i+=4,p++){
    const r=data[i],g=data[i+1],b=data[i+2],a=data[i+3];
    if(a===255){
      const code=R[r]&G[g]&B[b]&rg[r-g+255]&gb[g-b+255]&rb[r-b+255];
      gray[p]=((r+g+b)/3<<8)|code;
    }else gray[p]=pixelCodes(r,g,b,a);
  }
}
function horizontalMaskRow(gray,hmin,row,dst,start,width){
  let x=start;
  for(;x<3&&x<width;x++){
    let min=65535;
    for(let j=0;j<width&&j<=x+3;j++)min=Math.min(min,gray[row+j]);
    hmin[dst+x]=min;
  }
  for(;x+4<width;x+=2){
    const p=row+x;
    const shared=Math.min(gray[p-2],gray[p-1],gray[p],gray[p+1],gray[p+2],gray[p+3]);
    hmin[dst+x]=Math.min(gray[p-3],shared);
    hmin[dst+x+1]=Math.min(shared,gray[p+4]);
  }
  for(;x<width;x++){
    let min=65535;
    for(let j=x-3;j<width;j++)min=Math.min(min,gray[row+j]);
    hmin[dst+x]=min;
  }
}
function emitMaskRow(gray,hmin,white,muted,qualities,width,height,y,firstCol,start){
  const row=y*width,g=(y&3)*width,center=(y&7)*width;
  // The partial pass leaves the three-column left halo unfiltered.
  for(let x=firstCol;x<start&&x<width;x++){
    const p=row+x,code=gray[g+x];
    qualities[p]=code&31;
    white[p]=(code>>>5)&1;
    muted[p]=(code>>>6)&1;
  }
  const a=(Math.max(0,y-3)&7)*width,b=(Math.max(0,y-2)&7)*width,c=(Math.max(0,y-1)&7)*width;
  const d=(Math.min(height-1,y+1)&7)*width,e=(Math.min(height-1,y+2)&7)*width,f=(Math.min(height-1,y+3)&7)*width;
  for(let x=start;x<width;x++){
    const p=row+x,code=gray[g+x];
    qualities[p]=code&31;
    if(!(code&96))continue;
    const v=Math.min(hmin[a+x],hmin[b+x],hmin[c+x],hmin[center+x],hmin[d+x],hmin[e+x],hmin[f+x]);
    const contrast=(code>>>8)-(v>>>8);
    white[p]=(code>>>5)&(contrast>=35);
    muted[p]=(code>>>6)&(contrast>=25);
  }
}
function sampleMasks(input,width,fullHeight,offset,endRow,firstCol=0,firstRow=0){
  const height=endRow-offset,source=input.data,sw=input.width,sh=input.height;
  // Segment passes the full image, a prefix, or a continuation stripe.
  if(!(source instanceof Uint8ClampedArray||source instanceof Uint8Array)||(sw===width&&sh!==fullHeight))
    return makeMasks(resize(input,width,fullHeight,offset,endRow,firstCol,firstRow),firstRow,firstCol);
  const count=width*height,white=new Uint8Array(count),muted=new Uint8Array(count),qualities=new Uint8Array(count);
  // A row is emitted three rows late. Four packed rows and seven horizontal
  // minima are live. Unread rows above firstRow retain the original zeros.
  const gray=new Uint16Array(4*width),hmin=new Uint16Array(8*width);
  const start=firstCol?firstCol+3:0,raw=sw===width,scaleUp=width>sw;
  const table=maskColorTables(),buf=new Uint8ClampedArray(width*4);
  const left=new Uint32Array(width),weight=new Float64Array(width);
  if(scaleUp){
    for(let x=firstCol;x<width;x++)left[x]=Math.min(sw-1,Math.floor((x+.5)*sw/width))*4;
  }else if(!raw){
    // Strict downscale places every sample strictly between 0 and sw-1.
    // Consequently every right-hand source pixel is exactly one pixel away.
    for(let x=firstCol;x<width;x++){
      const fx=(x+.5)*sw/width-.5,x0=Math.floor(fx);
      left[x]=x0*4;weight[x]=fx-x0;
    }
  }
  let prev=-1;
  for(let y=firstRow;y<height+3;y++){
    if(y<height){
      const base=(y&3)*width,filtered=(y&7)*width;
      let sy=-1;
      if(scaleUp)sy=Math.min(sh-1,Math.floor((offset+y+.5)*sh/fullHeight));
      if(scaleUp&&sy===prev){
        const old=((y-1)&3)*width,last=((y-1)&7)*width;
        gray.copyWithin(base,old,old+width);
        hmin.copyWithin(filtered,last,last+width);
      }else{
        if(raw){
          const n=(offset+y)*width;
          classifyMaskRow(source,4*(n+firstCol),4*(n+width),gray,base+firstCol,table);
        }else{
          if(scaleUp)upMaskRow(source,width,firstCol,sy*sw*4,left,buf);
          else{
            const fy=Math.max(0,Math.min(sh-1,(offset+y+.5)*sh/fullHeight-.5)),y0=Math.floor(fy);
            downMaskRow(source,width,firstCol,y0*sw*4,Math.min(sh-1,y0+1)*sw*4,left,weight,fy-y0,buf);
          }
          classifyMaskRow(buf,4*firstCol,4*width,gray,base+firstCol,table);
        }
        horizontalMaskRow(gray,hmin,base,filtered,start,width);
      }
      prev=sy;
    }
    if(y>=firstRow+3)emitMaskRow(gray,hmin,white,muted,qualities,width,height,y-3,firstCol,start);
  }
  return {white,muted,qualities};
}
function makeMasks(input,firstRow=0,firstCol=0) {
    const { data, width, height } = input, count = width * height;
    const gray = new Uint8Array(count), hmin = new Uint8Array(count), white = new Uint8Array(count), muted = new Uint8Array(count);
    const qualities = new Uint8Array(count);
    const keys = new Int32Array(16384), codes = new Uint16Array(keys.length);
    // RGBA zero means fully transparent white. It is also the empty key.
    codes[0] = pixelCodes(0, 0, 0, 0);
    for(let y=firstRow;y<height;y++)for(let p=y*width+firstCol,end=(y+1)*width;p<end;p++){
      const i = p * 4, r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
      const key = (r & 255) | ((g & 255) << 8) | ((b & 255) << 16) | (a << 24);
      const slot = (key ^ (key >>> 10) ^ (key >>> 20)) & (keys.length - 1);
      if (keys[slot] !== key) {
        keys[slot] = key;
        codes[slot] = pixelCodes(r, g, b, a);
      }
      const code = codes[slot];
      gray[p] = code >>> 8;
      qualities[p] = code & 31;
      white[p] = (code >>> 5) & 1;
      muted[p] = (code >>> 6) & 1;
    }
    for (let y = firstRow; y < height; y++) {
      const row = y * width;
      // Each pair of adjacent windows shares six pixels.
      let x = firstCol ? firstCol+3 : 0;
      const edge = x => {
        let value = 255;
        for (let k = Math.max(0, x - 3); k <= Math.min(width - 1, x + 3); k++)
          value = Math.min(value, gray[row + k]);
        return value;
      };
      for (; x < Math.min(width, 3); x++) hmin[row + x] = edge(x);
      for (; x + 4 < width; x += 2) {
        const p = row + x;
        const shared = Math.min(gray[p - 2], gray[p - 1], gray[p], gray[p + 1], gray[p + 2], gray[p + 3]);
        hmin[p] = Math.min(gray[p - 3], shared);
        hmin[p + 1] = Math.min(shared, gray[p + 4]);
      }
      for (; x < width; x++) hmin[row + x] = edge(x);
    }
    for (let y = firstRow; y < height; y++) {
      const row = y * width;
      const above1 = Math.max(0, y - 1) * width, above2 = Math.max(0, y - 2) * width, above3 = Math.max(0, y - 3) * width;
      const below1 = Math.min(height - 1, y + 1) * width, below2 = Math.min(height - 1, y + 2) * width, below3 = Math.min(height - 1, y + 3) * width;
      for (let x = firstCol ? firstCol+3 : 0; x < width; x++) {
        const p = row + x;
        if (!white[p] && !muted[p]) continue;
        const value = Math.min(hmin[above3 + x], hmin[above2 + x], hmin[above1 + x], hmin[p],
          hmin[below1 + x], hmin[below2 + x], hmin[below3 + x]);
        const contrast = gray[p] - value;
        white[p] = white[p] && contrast >= 35;
        muted[p] = muted[p] && contrast >= 25;
      }
    }
    return { white, muted, qualities };
  }

  function runs(values, threshold, gap) {
    const output = []; let start = -1, last = -1;
    for (let index = 0; index < values.length; index++) if (values[index] >= threshold) {
      if (start < 0) start = index;
      else if (index - last > gap + 1) { output.push([start, last + 1]); start = index; }
      last = index;
    }
    if (start >= 0) output.push([start, last + 1]);
    return output;
  }

  function boxSum(mask, width, box, bit = 1) {
    let sum = 0;
    for (let y = box[1]; y < box[3]; y++) for (let x = box[0]; x < box[2]; x++) sum += (mask[y * width + x] & bit) !== 0;
    return sum;
  }

  function tightBox(mask, width, box) {
    let x0 = box[2], y0 = box[3], x1 = box[0], y1 = box[1];
    for (let y = box[1]; y < box[3]; y++) for (let x = box[0]; x < box[2]; x++) if (mask[y * width + x]) {
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + 1); y1 = Math.max(y1, y + 1);
    }
    return x1 > x0 && y1 > y0 ? [x0, y0, x1, y1] : null;
  }

  function badgeExtent(qualities, bit, width, height, box) {
    const [x0, y0, x1, y1] = box, th = y1 - y0;
    const sx0 = Math.max(0, x0 - Math.round(th * 2.5)), sx1 = Math.min(width, x1 + Math.round(th * 2.5));
    const sy0 = Math.max(0, y0 - Math.round(th * BADGE_VERTICAL_MARGIN)), sy1 = Math.min(height, y1 + Math.round(th * BADGE_VERTICAL_MARGIN));
    const columns=maskColumns(qualities,width,sx0,sx1,sy0,sy1,bit);
    const cx = (x0 + x1) / 2 - sx0;
    const span = runs(columns, Math.max(2, Math.round((sy1 - sy0) * .12)), 3).find(([a, b]) => a <= cx && cx < b);
    if (!span) return null;
    const [a,b]=span,rows=maskRows(qualities,width,sx0+a,sx0+b,sy0,sy1,bit);
    const cy = (y0 + y1) / 2 - sy0;
    const yspan = runs(rows, Math.max(2, Math.round((b - a) * .25)), 3).find(([c, d]) => c <= cy && cy < d);
    return yspan ? [sx0 + a, sy0 + yspan[0], sx0 + b, sy0 + yspan[1]] : null;
  }

  function maskRows(ink,width,left,right,top,bottom,bit){
  const rows=new Uint16Array(bottom-top);
  // Even across all 864 columns, at most 216 contributions per lane.
  const words=new Uint32Array(ink.buffer,ink.byteOffset,ink.length/4);
  const shift=31-Math.clz32(bit);
  for(let y=top;y<bottom;y++){
    let p=y*width+left,n=0,s=0;
    const end=y*width+right;
    for(;p<end&&(p&3);p++)n+=(ink[p]>>>shift)&1;
    for(;p+3<end;p+=4)s+=(words[p>>>2]>>>shift)&0x01010101;
    for(;p<end;p++)n+=(ink[p]>>>shift)&1;
    rows[y-top]=n+(s&255)+((s>>>8)&255)+((s>>>16)&255)+(s>>>24);
  }
  return rows;
}
function maskColumns(mask,width,left,right,top,bottom,bit){
  // Text runs have at most 44 rows. Badge regions also fit in a byte,
  // including placeholder ink up to .75 * 70 rows plus both .6 margins.
  const stride=width>>>2,first=left>>>2,slots=((right+3)>>>2)-first;
  const words=new Uint32Array(mask.buffer,mask.byteOffset,mask.length/4);
  const counts=new Uint32Array(slots),shift=31-Math.clz32(bit);
  for(let y=top;y<bottom;y++){
    const row=y*stride+first;
    for(let x=0;x<slots;x++)counts[x]+=(words[row+x]>>>shift)&0x01010101;
  }
  return new Uint8Array(counts.buffer,left&3,right-left);
}
function inkBounds(ink,width,left,right,top,bottom){
  // Column runs at threshold 1 already give the exact x bounds.
  let a=top,b=bottom;
  first:for(;a<bottom;a++){
    for(let p=a*width+left,end=a*width+right;p<end;p++)if(ink[p])break first;
  }
  last:for(;b>a;b--){
    for(let p=(b-1)*width+left,end=(b-1)*width+right;p<end;p++)if(ink[p])break last;
  }
  return [left,a,right,b];
}
function badgeScores(mask,width,patch,area){
  // Count all four quality bits independently, including overlaps.
  // The largest patch is (7*40+20) by (40+10), below 65536 pixels.
  let a=0,b=0;
  for(let y=patch[1];y<patch[3];y++){
    for(let i=y*width+patch[0],end=y*width+patch[2];i<end;i++){
      const v=mask[i];
      a+=((v&2)>>>1)|((v&4)<<14);
      b+=((v&8)>>>3)|((v&16)<<12);
    }
  }
  return {1:(a&65535)/area,2:(a>>>16)/area,3:(b&65535)/area,4:(b>>>16)/area};
}
function wordCandidates(image,masks,anchorY){
  const {width,height}=image,{qualities,white}=masks;
  const left=Math.round(width*.49),right=Math.round(width*.98);
  // The old filter requires the entire box inside [lo,hi]. Preserve
  // every eligible run, including outside ink joining nearby rows.
  // A run clipped by the 48-row halo that still touches the band spans
  // more than 44 rows even with a two-row gap at the cut. It still fails.
  const lo=Math.ceil(anchorY-WIDTH*.36),hi=Math.floor(anchorY-WIDTH*.035);
  const top=Math.max(Math.round(height*.15),lo-48);
  const bottom=Math.min(Math.round(height*WORD_BOTTOM_FRACTION),hi+48);
  if(bottom<=top)return [];
  const rows=maskRows(white,width,left,right,top,bottom,1),output=[];
  for(const [a,b] of runs(rows,6,2)){
    if(b-a<10||b-a>44||top+b<lo+10||top+a>hi-10)continue;
    const columns=maskColumns(white,width,left,right,top+a,top+b,1);
    for(const [c,d] of runs(columns,1,Math.max(2,Math.round((b-a)*.45)))){
      const tw=d-c;
      if(tw<8||tw>MAX_WORD_HEIGHT*7)continue;
      const box=inkBounds(white,width,left+c,left+d,top+a,top+b);
      const [x0,y0,x1,y1]=box,th=y1-y0;
      if(y0<lo||y1>hi||th<10||th>MAX_WORD_HEIGHT||tw/th<.8||tw/th>7)continue;
      const patch=[Math.max(0,x0-10),Math.max(0,y0-5),Math.min(width,x1+10),Math.min(height,y1+5)];
      const scores=badgeScores(qualities,width,patch,(patch[2]-patch[0])*(patch[3]-patch[1]));
      // Strict greater-than preserves the existing stable ranking on ties.
      let q=1;
      for(let i=2;i<=4;i++)if(scores[i]>scores[q])q=i;
      if(scores[q]<.14)continue;
      const roi=badgeExtent(qualities,1<<q,width,height,box);
      if(!roi)continue;
      let count=0;
      for(let x=c;x<d;x++)count+=columns[x];
      output.push({bbox:box,badgeROI:roi,qualityCandidates:[q],qualityScores:scores,
        inkHeight:th,inkWidth:tw,inkDensity:count/(tw*th),inkMode:'white'});
    }
  }
  return output;
}
    function decodeTemplate() {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', bytes = [];
    let value = 0, bits = 0;
    for (const c of ANCHOR_BITS) {
      const n = alphabet.indexOf(c); if (n < 0) continue;
      value = value * 64 + n; bits += 6;
      if (bits >= 8) { bits -= 8; bytes.push((value >>> bits) & 255); value &= (1 << bits) - 1; }
    }
    const data = new Float32Array(123 * 27);
    for (let i = 0; i < data.length; i++) data[i] = (bytes[i >> 3] >> (i & 7)) & 1;
    return { data, width: 123, height: 27 };
  }

  function headingFilterLine(input,row,out,base,first,w){
  for(let x=first;x<w;x++){
    const i=row+2*x;
    out[base+x]=(input[i-1]+3*input[i]+3*input[i+1]+input[i+2])*.125;
  }
}
function evenFilterRow(f,out,y,x0,w){
  const a=((y-3)&7)*w,b=((y-2)&7)*w,c=((y-1)&7)*w,d=(y&7)*w,j=(y/2-1)*w;
  for(let x=x0;x<w;x++)out[j+x]=(f[a+x]+3*f[b+x]+3*f[c+x]+f[d+x])*.125;
}
function oddFilterRow(f,out,j,x0,w,lo,hi,center,radius){
  let total=0;
  const k=m=>Math.max(0,1-Math.abs(m-center)/radius);
  for(let m=lo;m<=hi;m++)total+=k(m);
  const a=(lo&7)*w,b=((lo+1)&7)*w,c=((lo+2)&7)*w,d=((lo+3)&7)*w;
  const p=k(lo)/total,q=k(lo+1)/total,r=k(lo+2)/total,s=k(lo+3)/total;
  if(hi===lo+3){
    for(let x=x0;x<w;x++)out[j+x]=f[a+x]*p+f[b+x]*q+f[c+x]*r+f[d+x]*s;
  }else{
    const e=(hi&7)*w,t=k(hi)/total;
    for(let x=x0;x<w;x++)out[j+x]=f[a+x]*p+f[b+x]*q+f[c+x]*r+f[d+x]*s+f[e+x]*t;
  }
}
function halfHeading(data,sw,firstCol,firstRow,w,h,sh,oh){
  const x0=(firstCol>>1)-2;
  // The last five rows are enough. Round up to eight for circular indexing.
  const tmp=new Float32Array(8*w),out=new Float32Array(w*h);
  if(sh===2*oh){
    for(let y=firstRow;y<=2*h;y++){
      headingFilterLine(data,y*sw,tmp,(y&7)*w,x0,w);
      if((y&1)===0)evenFilterRow(tmp,out,y,x0,w);
    }
  }else{
    const scale=sh/oh;
    for(let y=Math.floor(firstRow*oh/sh)-2,src=firstRow;y<h;y++){
      const center=(y+.5)*scale-.5;
      const lo=Math.ceil(center-scale),hi=Math.floor(center+scale);
      for(;src<=hi;src++)headingFilterLine(data,src*sw,tmp,(src&7)*w,x0,w);
      oddFilterRow(tmp,out,y*w,x0,w,lo,hi,center,scale);
    }
  }
  return {data:out,width:w,height:h};
}
  function resizeMono(input, width, height, usedWidth = width, usedHeight = height, firstCol=0, firstRow=0) {
    const {width:sw,height:sh,data}=input;
    if(width*2===sw && (height*2===sh || height*2+1===sh) && firstCol>=6 && firstRow>=12 && usedWidth<width && usedHeight<height && height>=300)
      return halfHeading(data,sw,firstCol,firstRow,usedWidth,usedHeight,sh,height);
    const output=new Float32Array(usedWidth*usedHeight);

    const weights = (source, target) => Array.from({ length: target }, (_, i) => {
      const scale = source / target, center = (i + .5) * scale - .5, radius = Math.max(1, scale), entries = [];
      let total = 0;
      for (let j = Math.max(0, Math.ceil(center - radius)); j <= Math.min(source - 1, Math.floor(center + radius)); j++) {
        const value = Math.max(0, 1 - Math.abs(j - center) / radius); entries.push([j, value]); total += value;
      }
      return entries.map(([j, value]) => [j, value / total]);
    });
    const wx = weights(sw, width), wy = weights(sh, height);
    // The anchor search only consumes a prefix of the reduced image. Keep the original
    // coordinate transform and prefix sums, including every row above the search box.
    const sourceRows = wy[usedHeight - 1].at(-1)[0] + 1;
    const intermediate = new Float32Array(usedWidth * sourceRows);
    // A half-scale interior pixel has four exact weights 1/8, 3/8,
    // 3/8, 1/8. The boundary tap uses the normalized general weights.
    const half = width * 2 === sw;
    const xStart=half?Math.max(0,(firstCol>>1)-2):0;
    const yStart=Math.max(0,Math.floor(firstRow*height/sh)-2);
    for (let y = firstRow; y < sourceRows; y++) {
      const row = y * sw, target = y * usedWidth;
      for (let x = xStart; x < usedWidth; x++) {
        if (half && x > 0 && x + 1 < width) {
          const p = row + 2 * x;
          intermediate[target + x] = data[p - 1] * .125 + data[p] * .375 + data[p + 1] * .375 + data[p + 2] * .125;
        } else {
          let sum = 0;
          const terms = wx[x];
          for (let i = 0; i < terms.length; i++) sum += data[row + terms[i][0]] * terms[i][1];
          intermediate[target + x] = sum;
        }
      }
    }
    // Scan contiguous rows while preserving double-precision summation order.
    const rowSums = new Float64Array(usedWidth);
    for (let y = yStart; y < usedHeight; y++) {
      rowSums.fill(0);
      for (const [sourceY, weight] of wy[y]) {
        const row = sourceY * usedWidth;
        for (let x = xStart; x < usedWidth; x++) rowSums[x] += intermediate[row + x] * weight;
      }
      output.set(rowSums, y * usedWidth);
    }
    return { data: output, width: usedWidth, height: usedHeight };
  }

  function templateWeights(n,m){
  const scale=n/m,radius=Math.max(1,scale),w=Math.ceil(2*radius)+1;
  const first=new Uint8Array(m),widths=new Uint8Array(m),weights=new Float64Array(m*w);
  for(let i=0;i<m;i++){
    const center=(i+.5)*scale-.5,lo=Math.max(0,Math.ceil(center-radius)),hi=Math.min(n-1,Math.floor(center+radius));
    first[i]=lo;widths[i]=hi-lo+1;
    let t=0;
    for(let j=0;j<=hi-lo;j++){
      const v=Math.max(0,1-Math.abs(lo+j-center)/radius);
      weights[i*w+j]=v;t+=v;
    }
    for(let j=0;j<=hi-lo;j++)weights[i*w+j]/=t;
  }
  return {first,widths,weights,w};
}
function headingTemplate(input,width,height){
  const {data:src,width:sw,height:sh}=input;
  if(sw===width&&sh===height)return input;
  const a=templateWeights(sw,width),b=templateWeights(sh,height);
  const tmp=new Float32Array(width*sh),out=new Float32Array(width*height);
  for(let y=0;y<sh;y++)for(let x=0;x<width;x++){
    const start=y*sw+a.first[x],p=x*a.w,end=a.widths[x];
    let sum=0;
    for(let i=0;i<end;i++)sum+=src[start+i]*a.weights[p+i];
    tmp[y*width+x]=sum;
  }
  for(let y=0;y<height;y++){
    const start=b.first[y]*width,p=y*b.w,end=b.widths[y];
    for(let x=0;x<width;x++){
      let sum=0;
      for(let i=0;i<end;i++)sum+=tmp[start+i*width+x]*b.weights[p+i];
      out[y*width+x]=sum;
    }
  }
  return {data:out,width,height};
}
  const anchorSource = decodeTemplate();
  const anchorTemplates = [.9, 1, 1.1].map(factor => headingTemplate(anchorSource, Math.round(123 * .5 * factor), Math.round(27 * .5 * factor)));

  function headingIndex(data,sw,x0,x1,y0,y1){
  const cap=Math.ceil((x1-x0)*(y1-y0)*.4),xs=new Uint16Array(Math.ceil((x1-x0)/4)*(y1-y0)),starts=new Uint32Array(y1+1);
  let count=0,taps=0;
  for(let y=y0;y<y1;y++){
    starts[y]=count;
    for(let x=x0-((x1-x0)&2);x<x1;x+=4){
      const p=y*sw+x;
      const c=(x>=x0&&data[p]?1:0)+(x>=x0&&data[p+1]?1:0)+(data[p+2]?1:0)+(data[p+3]?1:0);
      if(c){
        taps+=c;
        if(taps>cap)return null;
        xs[count++]=x;
      }
    }
  }
  starts[y1]=count;
  return {xs,starts};
}
function packedTemplate(data,tw,th){
  const padded=(tw+1)&~1,out=new Float32Array((padded+4)*th);
  for(let y=0;y<th;y++){
    for(let x=0;x<tw;x++)out[y*(padded+4)+2+x]=data[y*tw+x];
  }
  return out;
}
function correlateRow(data,sw,y,x0,x1,tw,th,values,dots,index){
  const {xs,starts}=index,padded=(tw+1)&~1,half=padded>>1,high=(x1-tw-x0)>>1;
  dots.fill(0);
  for(let yy=0;yy<th;yy++){
    const row=(y+yy)*sw,base=yy*(padded+4)+2;
    for(let p=starts[y+yy],end=starts[y+yy+1];p<end;p++){
      const px=xs[p],off=px-x0,ptr=row+px,u=data[ptr],v=data[ptr+1],w=data[ptr+2],z=data[ptr+3],bias=base+off;
      let x=Math.max(0,(off>>1)+1-half);
      const last=Math.min(high,(off>>1)+1);
      for(;x+3<=last;x+=4){
        const i=bias-(x<<1);
        dots[x]=dots[x]+u*values[i]+v*values[i+1]+w*values[i+2]+z*values[i+3];
        dots[x+1]=dots[x+1]+u*values[i-2]+v*values[i-1]+w*values[i]+z*values[i+1];
        dots[x+2]=dots[x+2]+u*values[i-4]+v*values[i-3]+w*values[i-2]+z*values[i-1];
        dots[x+3]=dots[x+3]+u*values[i-6]+v*values[i-5]+w*values[i-4]+z*values[i-3];
      }
      for(;x<=last;x++){
        const i=bias-(x<<1);
        dots[x]=dots[x]+u*values[i]+v*values[i+1]+w*values[i+2]+z*values[i+3];
      }
    }
  }
}
function localInk(white,width,height,bbox){
  const x0=Math.max(0,bbox[0]-4),x1=Math.min(width,bbox[0]+4+Math.round(123*1.1));
  const y0=Math.max(0,bbox[1]-4),y1=Math.min(height,bbox[1]+4+Math.round(27*1.1));
  const xs=new Uint16Array((y1-y0)*(x1-x0)),start=new Uint16Array(y1-y0+1);
  let n=0;
  for(let y=y0;y<y1;y++){
    for(let x=x0;x<x1;x++)if(white[y*width+x])xs[n++]=x;
    start[y+1-y0]=n;
  }
  return {xs,start,y0};
}
function fineAt(ink,x,y,template,mean,norm){
  const {xs,start,y0}=ink,{data,width:tw,height:th}=template;
  let dot=0,sum=0;
  for(let r=0;r<th;r++){
    const j=y+r-y0,origin=r*tw-x;
    for(let p=start[j],end=start[j+1];p<end;p++){
      const col=xs[p];
      if(col<x)continue;
      if(col>=x+tw)break;
      sum++;
      dot+=data[origin+col];
    }
  }
  const variance=sum-sum*sum/(tw*th);
  return variance>1e-8?(dot-mean*sum)/(Math.sqrt(variance)*norm):-1;
}
function compactField(data,sw,sh,stride,left,top,sums,squares,x0,y0){
  for(let y=top;y<sh;y++){
    let row=0,square=0,j=y*sw+left;
    for(let x=left;x<x0;x++){
      const value=data[j++];row+=value;square+=value*value;
    }
    let prev=Math.max(0,y-y0)*stride,at=Math.max(0,y-y0+1)*stride;
    sums[at]=sums[prev]+row;squares[at]=squares[prev]+square;
    for(let x=x0;x<sw;x++){
      const value=data[j++];row+=value;square+=value*value;
      prev++;at++;
      sums[at]=sums[prev]+row;squares[at]=squares[prev]+square;
    }
  }
}
function coarseRow(y,x0,x1,stride,origin,tw,th,sums,squares,dots,mean,norm,peak,runner,best){
  const count=tw*th,top=y*stride-origin,bottom=top+th*stride;
  for(let x=x0;x+tw<=x1;x+=2){
    const a=top+x,b=bottom+x;
    const sum=sums[b+tw]-sums[a+tw]-sums[b]+sums[a];
    const variance=squares[b+tw]-squares[a+tw]-squares[b]+squares[a]-sum*sum/count;
    if(variance<=1e-8)continue;
    const denom=Math.sqrt(variance)*norm;
    if(runner>0&&sum*(peak-mean)+1e-6<runner*denom)continue;
    const score=(dots[(x-x0)>>1]-mean*sum)/denom;
    if(score>best.score){
      runner=best.score;best.score=score;best.bbox=[x*2,y*2,(x+tw)*2,(y+th)*2];
    }else if(score>runner)runner=score;
  }
  return runner;
}
function templateFacts(template,sw,needOffsets){
  const {data,width:tw,height:th}=template, count=tw*th;
  let total=0,square=0,peak=0;
  const offsets=[],values=[];
  for(let i=0;i<count;i++){
    const v=data[i];total+=v;square+=v*v;
    if(v>peak)peak=v;
    if(v&&needOffsets){offsets.push((i/tw|0)*sw+i%tw);values.push(v);}
  }
  return {mean:total/count,norm:Math.sqrt(square-total*total/count),peak,offsets,values};
}
  function findAnchor(white, width, height, retry, firstCol=0, firstRow=0) {
    let runner=-Infinity;
    const reducedWidth = 432, reducedHeight = Math.floor(height / 2);
    const x0 = Math.round(reducedWidth * .42), x1 = Math.round(reducedWidth * .97);
    const y0 = Math.round(reducedHeight * .22), y1 = Math.round(reducedHeight * .55);
    const small = resizeMono({ data: white, width, height }, reducedWidth, reducedHeight, x1, y1, firstCol, firstRow);
    const sw = small.width, sh = small.height, data = small.data, stride=sw+1-x0,origin=y0*stride+x0;
    const sums = new Float64Array(stride*(sh+1-y0)), squares = new Float64Array(sums.length);
    const left=Math.max(0,(firstCol>>1)-2);
    const top=Math.max(0,Math.floor(firstRow*reducedHeight/height)-2);
    compactField(data,sw,sh,stride,left,top,sums,squares,x0,y0);
    const sumBox=(v,x,y,w,h)=>{
      const a=y*stride+x-origin,b=a+h*stride;
      return v[b+w]-v[a+w]-v[b]+v[a];
    };
    let best = { score: -1, bbox: null };
    const index=headingIndex(data,sw,x0,x1,y0,y1);
    for (const template of anchorTemplates) {
      const tw = template.width, th = template.height, count = tw * th;
      const {mean,norm,peak,offsets,values}=templateFacts(template,sw,!index);
      const packed=index?packedTemplate(template.data,tw,th):null;
      const dots=index?new Float64Array(1+((x1-x0-tw)>>1)):null;
      for (let y = y0; y + th <= y1; y += 2) {
        if(index){
          correlateRow(data,sw,y,x0,x1,tw,th,packed,dots,index);
          runner=coarseRow(y,x0,x1,stride,origin,tw,th,sums,squares,dots,mean,norm,peak,runner,best);
          continue;
        }
        for (let x = x0; x + tw <= x1; x += 2) {
        const sum = sumBox(sums, x, y, tw, th), variance = sumBox(squares, x, y, tw, th) - sum * sum / count;
        if (variance <= 1e-8) continue;
        const denom = Math.sqrt(variance)*norm;
        if (runner>0 && sum*(peak-mean)+1e-6<runner*denom) continue;
        let dot=0;
        const start=y*sw+x;
        for(let i=0;i<offsets.length;i++)dot+=data[start+offsets[i]]*values[i];
        const score = (dot - mean * sum) / denom;
        if(score>best.score){runner=best.score;best={score,bbox:[x*2,y*2,(x+tw)*2,(y+th)*2]};}else if(score>runner)runner=score;
        }
      }
    }
    if(retry && (best.score-runner<1e-6 || Math.abs(best.score-.55)<1e-6))return retry();
    if (!best.bbox) return best;
    // Coarse sampling has a four-source-pixel phase. Resolve only that tiny
    // neighbourhood at full resolution, rather than lowering the title score.
    const ink=localInk(white,width,height,best.bbox);const coarse = best; best = { score: -1, bbox: null };
    for (const factor of [.9, 1, 1.1]) {
      const template = headingTemplate(anchorSource, Math.round(123 * factor), Math.round(27 * factor));
      const tw = template.width, th = template.height, count = tw * th;
      const {mean,norm}=templateFacts(template,sw,false);
      for (let y = Math.max(0, coarse.bbox[1] - 4); y <= Math.min(height - th, coarse.bbox[1] + 4); y++) {
        for (let x = Math.max(0, coarse.bbox[0] - 4); x <= Math.min(width - tw, coarse.bbox[0] + 4); x++) {
          const score = fineAt(ink,x,y,template,mean,norm);
          if (score > best.score) best = { score, bbox: [x, y, x + tw, y + th] };
        }
      }
    }
    best.fineScore = best.score;
    best.coarseScore = coarse.score;
    best.score = Math.max(best.score, coarse.score);
    return best;
  }

  function unknown(input, reason) {
    return { context: 'unknown', contextReliable: false, reason, layout: 'unconfirmed', nativeSize: [input.width, input.height], badges: [], completeKinds: { innate: false, acquired: false }, canClear: false };
  }

  function groupRows(badges) {
    const rows = [];
    for (const item of badges.slice().sort((a, b) => a.bbox[1] - b.bbox[1] || a.bbox[0] - b.bbox[0])) {
      const center = (item.bbox[1] + item.bbox[3]) / 2;
      if (!rows.length || Math.abs(center - rows[rows.length - 1].center) > 10) rows.push({ center, items: [item] });
      else rows[rows.length - 1].items.push(item);
    }
    rows.forEach(row => row.items.sort((a, b) => a.bbox[0] - b.bbox[0]));
    return rows;
  }

  function placeholderCandidates(image, masksThrough, rows, modernStart) {
    if (modernStart < 0) return [];
    const first = rows[modernStart], second = rows[modernStart + 1], pitch = second.center - first.center;
    if (pitch < 20 || pitch > 70) return [];
    const centers = first.items.slice(0, 2).map(item => (item.bbox[0] + item.bbox[2]) / 2), step = centers[1] - centers[0];
    const actual = rows.slice(modernStart + 2).find(row => row.center > second.center + 1.3 * pitch && row.center < second.center + 2.3 * pitch && row.items.some(item => Math.abs((item.bbox[0] + item.bbox[2]) / 2 - centers[0]) < step * .2));
    const ybase = actual ? actual.center : second.center + 1.8 * pitch, output = [];
    for (let r = 0; r < 2; r++) for (const cx of centers) {
      const cy = ybase + r * pitch;
      if (rows.some(row => row.items.some(item => Math.abs((item.bbox[0] + item.bbox[2]) / 2 - cx) < step * .22 && Math.abs((item.bbox[1] + item.bbox[3]) / 2 - cy) < pitch * .35))) continue;
      const patch = [Math.max(0, Math.round(cx - step * .38)), Math.max(0, Math.round(cy - pitch * .32)), Math.min(image.width, Math.round(cx + step * .38)), Math.min(image.height, Math.round(cy + pitch * .32))];
      const badgeMargin = Math.round((patch[3] - patch[1]) * BADGE_VERTICAL_MARGIN);
      const masks = masksThrough(Math.min(image.height,patch[3]+badgeMargin),patch[0]-Math.round((patch[3]-patch[1])*2.5));
      const score = boxSum(masks.qualities, image.width, patch) / ((patch[2] - patch[0]) * (patch[3] - patch[1]));
      if (score < .35) continue;
      const box = tightBox(masks.muted, image.width, patch);
      if (!box) continue;
      const tw = box[2] - box[0], th = box[3] - box[1];
      if (tw < step * .35 || th < pitch * .2 || th > pitch * .75) continue;
      const data = new Uint8Array(tw * th);
      for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) data[y * tw + x] = masks.muted[(box[1] + y) * image.width + box[0] + x];
      output.push({ bbox: box, badgeROI: badgeExtent(masks.qualities, 1, image.width, image.height, box), qualityCandidates: [0], qualityScores: { 0: score }, inkMode: 'muted', inkMask: { width: tw, height: th, data }, inkWidth: tw, inkHeight: th, inkDensity: boxSum(masks.muted, image.width, box) / (tw * th) });
    }
    return output;
  }

  function segment(input, options) {
    validate(input); options = options || {};
    if (input.width < 160 || input.height < 160) return unknown(input, 'image_too_small');
    const scale = WIDTH / input.width, height = Math.round(input.height * scale);
    if (height > 4096 || height < 600) return unknown(input, 'unsupported_aspect_ratio');
    const image = { width: WIDTH, height };
    // The heading fits above the end of the word search, including refinement.
    // Keep a 3-row halo for the 7x7 contrast filter at an interior boundary.
    const wordRows = Math.round(height * WORD_BOTTOM_FRACTION) + Math.round(MAX_WORD_HEIGHT * BADGE_VERTICAL_MARGIN);
    const prefixRows = options.includeMasks ? height : Math.min(height, wordRows);
    const firstRow = options.includeMasks ? 0 : Math.max(0, Math.round(height*.15)-Math.round(MAX_WORD_HEIGHT*BADGE_VERTICAL_MARGIN)-8);
    // Keep source coordinates and the halo for 7x7 contrast. Retain the
    // full region used by title refinement and the widest badge extent.
    const titleLeft=2*Math.round(WIDTH*.5*.42)-4;
    const badgeLeft=Math.round(WIDTH*.49)-Math.round(MAX_WORD_HEIGHT*2.5);
    let left=options.includeMasks?0:Math.max(0,Math.min(titleLeft,badgeLeft)-3);
    const readMasks=()=>sampleMasks(input,WIDTH,height,0,Math.min(height,prefixRows+3),left,firstRow);
    let masks=readMasks();
    function masksThrough(end,neededLeft) {
      if(left && neededLeft<left+3){left=0;masks=readMasks();}
      if (end <= prefixRows || masks.white.length === WIDTH * height) return masks;
      // An extrapolated lower slot can extend beyond the search. Classify only the
      // remaining stripe and append its valid rows at their canonical positions.
      const tail = sampleMasks(input,WIDTH,height,prefixRows-3,height);
      const boundary = WIDTH * prefixRows;
      const append = (head, lower) => {
        const full = new Uint8Array(WIDTH * height);
        full.set(head.subarray(0, boundary));
        full.set(lower.subarray(WIDTH * 3), boundary);
        return full;
      };
      masks = { white: append(masks.white, tail.white), muted: append(masks.muted, tail.muted),
        qualities: append(masks.qualities, tail.qualities) };
      return masks;
    }
    const anchor = findAnchor(masks.white, WIDTH, height, left?()=>{
      left=0;masks=readMasks();return findAnchor(masks.white,WIDTH,height,null,0,firstRow);
    }:null,left,firstRow);
    const sourceBox = box => box && box.map(value => Math.round(value / scale * 100) / 100);
    if (!anchor.bbox || anchor.score < .55) return { ...unknown(input, 'detail_heading_not_confirmed'), anchor: { bbox: sourceBox(anchor.bbox), score: anchor.score } };
    const ay = anchor.bbox[1];
    let badges = wordCandidates(image,masks,ay);
    let rows = groupRows(badges);
    const aligned = (a, b) => a.items.length === b.items.length && a.items.every((item, i) => Math.abs((item.bbox[0] + item.bbox[2]) / 2 - (b.items[i].bbox[0] + b.items[i].bbox[2]) / 2) <= 12);
    // A stat row can share the badge color. Locate a repeated badge layout;
    // never let an unrelated earlier row change the section assignment.
    let start = rows.findIndex((row, i) => row.items.length === 3 && rows[i + 1]?.items.length === 3 && aligned(row, rows[i + 1]));
    if (start >= 0) {
      badges = badges.concat(placeholderCandidates(image, masksThrough, rows, start));
      rows = groupRows(badges);
      start = rows.findIndex((row, i) => row.items.length === 3 && rows[i + 1]?.items.length === 3 && aligned(row, rows[i + 1]));
    }
    if (start < 0) start = rows.findIndex((row, i) => rows.length - i === 3 && rows.slice(i).every(x => x.items.length === 2) && aligned(row, rows[i + 1]) && aligned(rows[i + 1], rows[i + 2]) && Math.abs((rows[i + 1].center - row.center) - (rows[i + 2].center - rows[i + 1].center)) < 12);
    if (start > 0) rows.splice(0, start);
    badges = rows.flatMap(row => row.items);
    let layout = 'unconfirmed', completeKinds = { innate: false, acquired: false };
    if (rows.length >= 2 && rows[0].items.length === 3 && rows[1].items.length === 3 && aligned(rows[0], rows[1]) && rows[1].center - rows[0].center >= 20 && rows[1].center - rows[0].center <= 70) {
      layout = 'modern_3x2_innate';
      completeKinds.innate = true;
      const pitch = rows[1].center - rows[0].center;
      const innateColumns = { items: rows[0].items.slice(0, 2) };
      // Empty gray slots need an explicit placeholder-text match. Without that
      // evidence, fewer than four acquired badges cannot authorize replacement.
      completeKinds.acquired = rows.length === 4 && rows[2].items.length === 2 && rows[3].items.length === 2 && aligned(innateColumns, rows[2]) && aligned(rows[2], rows[3]) && rows[2].center - rows[1].center > pitch * 1.3 && rows[2].center - rows[1].center < pitch * 2.3 && Math.abs(rows[3].center - rows[2].center - pitch) < 12;
      rows.forEach((row, i) => row.items.forEach(item => { item.kindCandidates = [i < 2 ? 'innate' : 'acquired']; }));
    } else if (rows.length === 3 && rows.every(row => row.items.length === 2) && aligned(rows[0], rows[1]) && aligned(rows[1], rows[2]) && rows[1].center - rows[0].center >= 20 && rows[1].center - rows[0].center <= 70 && Math.abs((rows[1].center - rows[0].center) - (rows[2].center - rows[1].center)) < 12) {
      layout = 'legacy_2x3_innate'; completeKinds = { innate: true, acquired: true };
      badges.forEach(item => { item.kindCandidates = ['innate']; });
    } else badges.forEach(item => { item.kindCandidates = []; });
    const reliable = layout !== 'unconfirmed';
    const result = { context: reliable ? 'disciple_detail' : 'unknown', contextReliable: reliable, reason: reliable ? null : 'badge_layout_not_confirmed', layout, nativeSize: [input.width, input.height], canonicalScale: scale,
      anchor: { bbox: sourceBox(anchor.bbox), score: anchor.score, coarseScore: anchor.coarseScore, fineScore: anchor.fineScore }, rows: rows.map(row => row.items.length), completeKinds,
      canClear: reliable && completeKinds.innate && completeKinds.acquired,
      badges: badges.map(item => ({ ...item, bbox: sourceBox(item.bbox), badgeROI: sourceBox(item.badgeROI), inkHeight: item.inkHeight / scale, inkWidth: item.inkWidth / scale, defaultSelected: false })) };
    if (options.includeMasks) result.masks = { width: WIDTH, height, scale, white: masks.white, muted: masks.muted };
    return result;
  }

  return { segment, makeInkMask: (input, options) => {
    const masks = makeMasks(validate(input));
    if (options?.mutedOnly) return masks.muted;
    if (options?.includeMuted) for (let i = 0; i < masks.white.length; i++) masks.white[i] |= masks.muted[i];
    return masks.white;
  }, version: 1 };
});
;
/* Fixed-vocabulary image matching. Scores are similarities, not OCR probabilities.
 * No text engine, fonts, WASM, network access or platform API is used here. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.LaozuTalentLiteCore=api;
})(typeof self!=='undefined'?self:globalThis,function(){
  'use strict';
  const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  const minWordMargin=.035;
  function cropTight(image,threshold=80,start=0,end=image.width){
    const {data,width,height}=image;
    let x0=width,y0=height,x1=-1,y1=-1;
    for(let y=0;y<height;y++)for(let x=start;x<end;x++)if(data[y*width+x]>threshold){
      x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    }
    if(x1<x0)return null;
    const w=x1-x0+1,h=y1-y0+1,out=new Float32Array(w*h);
    for(let y=0;y<h;y++)out.set(data.subarray((y+y0)*width+x0,(y+y0)*width+x0+w),y*w);
    return {data:out,width:w,height:h};
  }
  function resize(image,width,height){
    const out=new Float32Array(width*height),src=image.data;
    for(let y=0;y<height;y++){
      const sy=clamp((y+.5)*image.height/height-.5,0,image.height-1),y0=Math.floor(sy),y1=Math.min(y0+1,image.height-1),dy=sy-y0;
      for(let x=0;x<width;x++){
        const sx=clamp((x+.5)*image.width/width-.5,0,image.width-1),x0=Math.floor(sx),x1=Math.min(x0+1,image.width-1),dx=sx-x0;
        out[y*width+x]=(src[y0*image.width+x0]*(1-dx)+src[y0*image.width+x1]*dx)*(1-dy)
          +(src[y1*image.width+x0]*(1-dx)+src[y1*image.width+x1]*dx)*dy;
      }
    }
    return {data:out,width,height};
  }
  function vector(image,size=24,start=0,end){
    const tight=image&&cropTight(image,90,start,end);
    if(!tight)return null;
    let data;
    if(tight.width/tight.height>2.5){
      // Stretching a horizontal stroke such as 一 into a square destroys it.
      const scale=(size-2)/Math.max(tight.width,tight.height);
      const w=Math.max(1,Math.round(tight.width*scale)),h=Math.max(1,Math.round(tight.height*scale));
      const resized=resize(tight,w,h),x0=Math.floor((size-w)/2),y0=Math.floor((size-h)/2);
      data=new Float32Array(size*size);
      for(let y=0;y<h;y++)data.set(resized.data.subarray(y*w,(y+1)*w),(y+y0)*size+x0);
    }else data=resize(tight,size,size).data;
    return normalizeGlyph(data);
  }
  function glyphBytes(text){
  if(typeof atob!=='function')return Uint8Array.from(Buffer.from(text,'base64'));
  const raw=atob(text),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return bytes;
}
function normalizeGlyph(data){
  let total=0;
  for(let i=0;i<data.length;i++)total+=data[i];
  const mean=total/data.length;
  let sum=0;
  for(let i=0;i<data.length;i++){data[i]-=mean;sum+=data[i]*data[i];}
  if(sum<1)return null;
  const norm=Math.sqrt(sum);
  for(let i=0;i<data.length;i++)data[i]/=norm;
  return data;
}
function glyphPlan(){
  const left=new Uint8Array(24),right=new Uint8Array(24),weight=new Float64Array(24);
  for(let x=0;x<24;x++){
    const sx=clamp((x+.5)*20/24-.5,0,19);
    left[x]=Math.floor(sx);right[x]=Math.min(left[x]+1,19);weight[x]=sx-left[x];
  }
  return {left,right,weight};
}
function unpackGlyph(bytes,offset,data){
  for(let i=0;i<100;i++){
    const n=bytes[offset+i];
    data[4*i]=(n>>6)*85;
    data[4*i+1]=((n>>4)&3)*85;
    data[4*i+2]=((n>>2)&3)*85;
    data[4*i+3]=(n&3)*85;
  }
}
function fullBounds(data){
  let top=0,left=0,right=0,bottom=0;
  for(let x=0;x<20;x++){
    top|=data[x];left|=data[x*20];right|=data[x*20+19];bottom|=data[x+380];
  }
  return (top&left&right&bottom&128)!==0;
}
function fullGlyph(src,plan){
  const {left,right,weight}=plan,out=new Float32Array(576);
  for(let y=0;y<24;y++){
    const top=left[y]*20,bottom=right[y]*20,dy=weight[y];
    for(let x=0;x<24;x++){
      const l=left[x],r=right[x],dx=weight[x];
      out[y*24+x]=(src[top+l]*(1-dx)+src[top+r]*dx)*(1-dy)
        +(src[bottom+l]*(1-dx)+src[bottom+r]*dx)*dy;
    }
  }
  return normalizeGlyph(out);
}
  function dot(a,b){if(!a||!b)return -1;let sum=0;
    if(a.length===576){for(let i=0;i<576;i+=6){sum+=a[i+0]*b[i+0];sum+=a[i+1]*b[i+1];sum+=a[i+2]*b[i+2];sum+=a[i+3]*b[i+3];sum+=a[i+4]*b[i+4];sum+=a[i+5]*b[i+5];}return sum;}
    for(let i=0;i<a.length;i++)sum+=a[i]*b[i];return sum;}
  function compile(pack){
    if(pack?.version!==1||pack.engine!=='talent-lite'||pack.bits!==2)throw Error('字库版本不兼容');
    const chars=Array.from(pack.chars),size=pack.size;
    const bytes=glyphBytes(pack.data);
    if(bytes.length*4!==chars.length*size*size)throw Error('字库不完整');
    const glyphs=new Map();
    if(size===20){
      const plan=glyphPlan(),data=new Uint8Array(400);
      for(let c=0;c<chars.length;c++){
        unpackGlyph(bytes,c*100,data);
        glyphs.set(chars[c],fullBounds(data)?fullGlyph(data,plan):vector({data,width:20,height:20}));
      }
    }else for(let c=0;c<chars.length;c++){
      const data=new Float32Array(size*size),offset=c*size*size;
      for(let i=0;i<data.length;i++)data[i]=((bytes[(offset+i)>>2]>>((3-((offset+i)&3))*2))&3)*85;
      glyphs.set(chars[c],vector({data,width:size,height:size}));
    }
    return {glyphs,words:pack.words.map(row=>({...row,chars:Array.from(row.name)}))};
  }
  function wordImage(image,bbox,localContrast=false){
    const x0=clamp(Math.floor(bbox[0])-2,0,image.width),y0=clamp(Math.floor(bbox[1])-2,0,image.height);
    const x1=clamp(Math.ceil(bbox[2])+2,0,image.width),y1=clamp(Math.ceil(bbox[3])+2,0,image.height);
    const width=x1-x0,height=y1-y0,data=new Float32Array(width*height);
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const i=((y+y0)*image.width+x+x0)*4;
      data[y*width+x]=Math.min(image.data[i],image.data[i+1],image.data[i+2]);
    }
    // Downscaled white strokes blend into the badge color. Recover their edges
    // from the crop's background level without changing the glyph templates.
    const background=localContrast?data.slice().sort()[Math.floor(data.length*.2)]:155;
    if(!data.length||255-background<40)return null;
    const scale=255/(255-background);
    for(let i=0;i<data.length;i++)data[i]=clamp((data[i]-background)*scale,0,255);
    return cropTight({data,width,height},115);
  }
  function columnInk(image){
    const projection=new Float32Array(image.width);
    for(let x=0;x<image.width;x++)for(let y=0;y<image.height;y++)projection[x]+=image.data[y*image.width+x]/(255*image.height);
    return projection;
  }
  function splitWord(image,count,projection){
    const chars=[],cuts=[0],pitch=image.width/count;
    for(let i=1;i<count;i++){
      const target=image.width*i/count,radius=Math.max(1,Math.round(pitch*.16));
      const low=Math.max(cuts.at(-1)+2,Math.round(target)-radius),high=Math.min(image.width-2,Math.round(target)+radius);
      let cut=Math.round(target),best=Infinity;
      for(let x=low;x<=high;x++){
        const cost=(projection[x-1]+projection[x])/2+.025*Math.abs(x-target)/pitch;
        if(cost<best){best=cost;cut=x;}
      }
      cuts.push(cut);
    }
    cuts.push(image.width);
    for(let i=0;i<count;i++){
      chars.push(vector(image,24,cuts[i],cuts[i+1]));
    }
    return chars;
  }
  function matchBadge(image,badge,compiled){
    const mask=badge.inkMode==='muted'?badge.inkMask:null;
    const word=mask?cropTight({width:mask.width,height:mask.height,data:Float32Array.from(mask.data,v=>v?255:0)},115):wordImage(image,badge.bbox);
    const first=matchWord(word,badge,compiled);
    // An uncertain exclusion could hide a selectable slot. Only rescue a
    // selectable name when both readings independently rank that name first.
    if(first.accepted||!first.word||first.word.kind==='exclude'||first.margin<minWordMargin
      ||badge.inkMode!=='white'||!(badge.inkHeight>=9&&badge.inkHeight<=16))return first;
    const second=matchWord(wordImage(image,badge.bbox,true),badge,compiled);
    return second.accepted&&second.word.id===first.word.id&&second.word.kind===first.word.kind?second:first;
  }
  function matchWord(word,badge,compiled){
    if(!word||word.height<9)return {accepted:false,reasonCode:'unreadable',reason:'文字过小或不清晰',candidates:[]};
    const qualities=badge.qualityCandidates||[],kinds=badge.kindCandidates||[];
    let ink;const splits=new Map(),caches=new Map(),ranked=[];
    for(const row of compiled.words){
      if(row.quality&&qualities.length&&!qualities.includes(row.quality))continue;
      if(row.kind!=='exclude'&&kinds.length&&!kinds.includes(row.kind))continue;
      if(/[()（）]/.test(row.name))continue; // deprecated labels need manual selection
      const count=row.chars.length;
      if(Math.abs(Math.log(count/(word.width/word.height)))>.4)continue;
      if(!splits.has(count)){splits.set(count,splitWord(word,count,ink??=columnInk(word)));caches.set(count,Array.from({length:count},()=>new Map()));}
      const observed=splits.get(count),cache=caches.get(count),scores=[];
      for(let i=0;i<count;i++){
        const key=row.chars[i],scoresAt=cache[i];
        let score=scoresAt.get(key);
        if(score===undefined){score=dot(observed[i],compiled.glyphs.get(key));scoresAt.set(key,score);}
        scores.push(score);
      }
      const min=Math.min(...scores),mean=scores.reduce((a,b)=>a+b,0)/count;
      ranked.push({row,score:.75*mean+.25*min,min,mean,scores});
    }
    ranked.sort((a,b)=>b.score-a.score);
    const first=ranked[0];
    if(!first)return {accepted:false,reasonCode:'no_candidates',reason:'没有匹配词条',candidates:[]};
    const next=ranked.find(({row})=>row.id!==first.row.id||row.kind!==first.row.kind);
    const margin=first.score-(next?.score||0);
    const observed=splits.get(first.row.chars.length),known=caches.get(first.row.chars.length);
    let charMargin=Infinity;
    first.row.chars.forEach((char,i)=>{
      let alternative=-1;
      for(const [other,glyph] of compiled.glyphs)if(other!==char)alternative=Math.max(alternative,known[i].get(other)??dot(observed[i],glyph));
      charMargin=Math.min(charMargin,first.scores[i]-alternative);
    });
    const accepted=first.mean>=.7&&first.min>=.52&&margin>=minWordMargin&&charMargin>=.02;
    // Exclusions (personality, physique, placeholders) still compete in the
    // identity test above, but can never be suggested as one of the four
    // selectable talents. Filtering precedes the cap, so exclusions cannot
    // crowd all selectable suggestions out of a close result.
    const candidates=[],seen=new Set();
    for(const {row} of ranked){
      if((row.kind!=='innate'&&row.kind!=='acquired')||!Number.isSafeInteger(row.id)||row.id<=0||seen.has(row.id))continue;
      candidates.push({id:row.id,name:row.name,kind:row.kind,quality:row.quality});seen.add(row.id);
      if(candidates.length===5)break;
    }
    return {accepted,word:first.row,score:first.score,margin,charMargin,min:first.min,mean:first.mean,
      reasonCode:accepted?'':margin<minWordMargin||charMargin<.02?'ambiguous':'weak_glyphs',
      reason:accepted?'':'字形或相似词差距不足',candidates,ranked:ranked.slice(0,3).map(r=>({name:r.row.name,score:r.score,min:r.min}))};
  }

  const kinds=['innate','acquired'];
  const sectionName=kind=>kind==='innate'?'先天':'后天';
  function topLeftBox(raw,image){
    if(!Array.isArray(raw)||raw.length!==4||!raw.every(Number.isFinite))return null;
    const [x0,y0,x1,y1]=raw;
    if(x0<0||y0<0||x1<=x0||y1<=y0||x1>image.width||y1>image.height)return null;
    return {x:x0/image.width,y:y0/image.height,width:(x1-x0)/image.width,height:(y1-y0)/image.height};
  }

  function recognize(image,segmentation,compiled){
    if(segmentation?.contextReliable!==true||segmentation.context==='unknown')throw Error('未确认完整弟子详情截图，请手动选择天赋');
    const layout=segmentation.layout;
    const expected=layout==='legacy_2x3_innate'?{innate:6,acquired:0}:layout==='modern_3x2_innate'?{innate:6,acquired:4}:null;
    const observed={innate:0,acquired:0},unlocated={innate:0,acquired:0},ambiguousSection={innate:false,acquired:false};
    const completeKinds={},safeToReplace={},matches=[],diagnostics=[],unresolved=[],records=[];
    const acceptedIds={innate:new Map(),acquired:new Map()};
    for(const badge of Array.isArray(segmentation.badges)?segmentation.badges:[]){
      const possible=kinds.filter(kind=>badge?.kindCandidates?.includes(kind));
      if(possible.length!==1){
        for(const kind of possible.length?possible:kinds)ambiguousSection[kind]=true;
        continue;
      }
      const kind=possible[0],box=topLeftBox(badge.bbox,image);
      if(!box){unlocated[kind]++;continue;}
      const order=++observed[kind];
      const key='badge:'+kind+':'+order;
      const result=matchBadge(image,badge,compiled);
      records.push({key,kind,order,box,result,placeholderBadge:badge.qualityCandidates?.includes(0)===true});
      diagnostics.push({key,bbox:badge.bbox,...result,word:result.word?{name:result.word.name,kind:result.word.kind}:undefined});
      if(result.accepted&&result.word.kind===kind){const id=result.word.id;acceptedIds[kind].set(id,(acceptedIds[kind].get(id)||0)+1);}
    }

    for(const kind of kinds){
      // Structural evidence is separate from word confidence. An inconsistent
      // completeness flag, e.g. four claimed acquired slots but only three
      // locatable badges, must never authorize a silent deletion.
      completeKinds[kind]=!!expected&&segmentation.completeKinds?.[kind]===true&&observed[kind]===expected[kind]&&!unlocated[kind]&&!ambiguousSection[kind];
      safeToReplace[kind]=completeKinds[kind];
    }
    for(const {key,kind,order,box,result,placeholderBadge} of records){
      const row=result.word;
      if(result.accepted&&row.kind==='exclude')continue;
      const duplicate=result.accepted&&acceptedIds[kind].get(row.id)>1;
      const overflow=result.accepted&&acceptedIds[kind].size>4;
      if(!result.accepted||duplicate||overflow){
        safeToReplace[kind]=false;
        unresolved.push({key,kind,order,scope:'badge',reason:duplicate?'duplicate':overflow?'over_capacity':result.reasonCode,
          reasonText:duplicate?'多张牌匹配为同一天赋，请分别核对。':overflow?'匹配的不同天赋超过四项，请核对这一类。':row?.kind==='exclude'?'字形更接近非天赋词“'+row.name+'”，请对照截图。':result.reason,
          // Unlike historical matches[].bbox (bottom-left), this box is ready
          // for an image/canvas crop with the conventional top-left origin.
          bbox:box,bboxOrigin:'top-left',candidates:(result.candidates||[]).filter(candidate=>candidate.kind===kind),
          allowFullCatalog:true,allowNonTalent:true,defaultSelected:false,mayBeNonTalent:placeholderBadge||row?.kind==='exclude'});
        continue;
      }
      matches.push({key,id:row.id,name:row.name,kind,order,confidence:result.score,scoreType:'glyph',sourceText:row.name,
        defaultSelected:true,bbox:{...box,y:1-box.y-box.height}});
    }
    for(const kind of kinds){
      if(completeKinds[kind]||(!expected&&!observed[kind]&&!unlocated[kind]))continue;
      unresolved.push({key:'region:'+kind,kind,scope:'region',reason:unlocated[kind]?'unlocated_badge':'incomplete_region',
        reasonText:sectionName(kind)+'区域未完整定位，请核对该类全部天赋。',bbox:null,bboxOrigin:'top-left',candidates:[],allowFullCatalog:true,defaultSelected:false,
        expectedSlots:expected?.[kind]??null,locatedSlots:observed[kind],missingSlots:expected?Math.max(0,expected[kind]-observed[kind]):null});
    }
    return {engine:'talent-lite',context:'disciple_detail',contextReliable:true,layout,matches,lines:[],completeKinds,safeToReplace,unresolved,diagnostics,
      warnings:kinds.filter(kind=>!safeToReplace[kind]).map(kind=>sectionName(kind)+'区域需要核对后才能覆盖。')};
  }
  return {compile,matchBadge,recognize};
});
;
'use strict';

function installTalentLiteWorker(scope,segmenter,matcher,loadGlyphs){
  // Start the glyph work while the page decodes the screenshot. A rejected
  // load is observed immediately and a subsequent request can try again.
  const prepare = () => Promise.resolve().then(loadGlyphs).then(pack => matcher.compile(pack))
    .then(compiled => ({compiled}), error => ({error}));
  let glyphs = prepare();
  scope.onmessage=async({data})=>{
    if(data?.workerId!=='laozu-talent-ocr'||data.action!=='recognize')return;
    const base={workerId:data.workerId,jobId:data.jobId},start=performance.now();
    try{
      const {width,height,pixels}=data.payload||{};
      if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width*height>20000000
         ||!(pixels instanceof Uint8ClampedArray)||pixels.length!==width*height*4)throw Error('截图像素不完整');
      const pending = glyphs || (glyphs = prepare());
      const ready = await pending;
      if ('error' in ready) {
        if (glyphs === pending) glyphs = null;
        throw ready.error;
      }
      const compiled = ready.compiled, loaded = performance.now();
      const image={width,height,data:pixels},segmentation=segmenter.segment(image),segmented=performance.now();
      const result=matcher.recognize(image,segmentation,compiled),done=performance.now();
      result.timing={loadMs:loaded-start,segmentMs:segmented-loaded,matchMs:done-segmented,workerMs:done-start};
      scope.postMessage({...base,status:'resolve',data:result});
    }catch(error){scope.postMessage({...base,status:'reject',message:error?.message||'天赋识别失败，请手动选择'});}
  };
};
installTalentLiteWorker(self,LaozuTalentLiteSegmentation,LaozuTalentLiteCore,()=>({
  "version": 1,
  "engine": "talent-lite",
  "size": 20,
  "bits": 2,
  "chars": "()2一万不世丙业丹主乐习乡乾云五产人从仙伏伐传伯似位体余侥侵保修倒倾偃健偷傅元先克全公共关兵再军农冥决冻凌凝击刀刃分刑刚利刺前剑力功动劫势勇化十千博厄历厉厚双反取变可后吸员命和咏品商善喧器噬四回固圈土圣地坝坤垂基堂境增壁士壬声处夜大天夺奇好如委威子守宗官定宝实客家容富寒封将尉尊小少尔尚尽屠山岳崩川工市师希帝幡年幸幽庄庇店庚废廉建异弃引弟强归形影往律徒得御循微德心忠怒急性息情惊惑惧愈意感慎慑憨戈戊成战所扈手才扎打扬承技抗护拆招捅换捣授排搬摄摸撼教敢文斗斧斩方旗无明映春昭景暗替月朔朝木未本术机条极果枢枪枯柔校棍森植榜橙武殇殒殛毒民气水汉汲沉沥沧河沸泉法波泥泰泻派流浑浪浴海涌涤润混温游溟滚漱潮澜澡灌火灭灵灼炎炼炽烈烤烬热焊焚煞照熟燃燎爆爱父牛物特狂狱猎玄玉王环珠理琉琴璃生甲电畏疾痴白百皇监盗直相真石矿砖破碎碧磐神祭福离禾种积稳窍竞童竹精系紫红约线绝缘罗罡罪美翁翔翼老聚肉育胆背胎胜能脉腾舍舞色芒花英荣荧药莲获萝蒙蓄藏藤虎虚虹蚀蛊蛰蜚血行衔衣裁裂覆见觉解誓诏诡详谨豪贯贴赋赐赤赦趁超足跋路躁身转载辰迁进迫逆通道邪部醉醒里重野金鉴钧钱钳铁铎铩锄锅锋锐锤镇镖长闪问闯队防阳阴降限雀雄雅雪雳雷霆震霜霸霹青韧音顶风飞饮香骨髓高鬼魂魄魇魔鳄鳞鸣鸿麟黄黑鼠龙龟北浣蓬制",
  "data": "AAFqqqUAGv///gG////6Br///+Qb///+UGv///4Ar///6QC////lAP///+AA////0AD////QAP///9AA////5ACv///lAGv///kAG////lAGv///5ABv///qABr///8AAWv/pRaqqUAAW///pAAb///6QAG///+QAG///+QAG///5QAG///6AAW///oAAb///wABv///AAG///8AAb///wAFv///AAb///oAG///+QBv///kAb///6Qa///+QFv//+UAGr/6UAAAFr/pAAG///+QC////+Qv/6r/9H/9AL/4v/QAP/i/4AB/+G+QAL/0AAAC/+AAAAv/kAAAb/5AAAG/+QAAB//gAABv/4AAAb/+AAAL//gAAG//+qqpv/////7//////2/////5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////g/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAL////////////9qv6qqqgAuAAAAAC4AAAAALlVVUAA////0AH////QAflVV9AC9AAH0ALwAAPQB+AAA9AH0AAD0AvAAAfQH4AAB9A/QAAH0L0AqVvS+AH//4P0AG//QpAABaUBv////+b/////+aqq/6qkAAC9AAAAAfgAAAAC9AAAAAv0AAAAH/aQAAC/9/QAAvr1/gAb5fR/kG+R9Bvm/kH0Bvv4AfQAvZAB9AAUAAH0AAAAAfQAAAAB9AAAAAH0AAAAAeAAABkBkAtALgLgH0AuAuAfgC4C4B+ALgLgH4K/q/qv6//////+v+/+v+guQuAfgC4C4B+ALgLgH4AuAuAfgC4C9B+ALgL//4AuAv//QC4AVVUALgAAAAAvqqqqkC/////0G/////b/////+//////5qqr6qqQAAfQAABVW9VVAv////9H/////4flW9Vbh9Af0AuH0C/4C4fQf/4Lh9C+b4uH0v0b64fb+Ab/h+/gAauH64AAC4fQAAALh9AABq+H0AAH/0LQAAGqAAAoKAAAAHx9AAAAfX0ABkB9fQHrgH19AvfQfX0C4uB9fQfi9H19C9H0fX0LgLh9fR+AvX19L0B9fX1+AD59fX0ALn19uAAZfX1kAAB9fQAAAH19AAVVvX5VW//////7//////BqqqqpAL////8Avqqqv0C4BkAvQLgLgB9AuAvQH0C4B+AfQLgC8B9AuAGgH0b+qqq/n//////6/qqqv+C4AAAvQPgAAB9A9AAAH0H0AAAfQvAAAC9C4AAKv0fQAB//B4AACvkAAApAAAAAD5AAAAAL4AABVVflVUL/////0v/////QVVflVUAAB9AAAAAH0AAAAAfQAAGqq+qqQv////+Bqq/6qkAAB9AAAAAH0AAAAAfQAAAAB9AABVVb5VVb//////v/////4Gqqqr5Av////0H+qqqpAfQAAAAB9AGQAAH0AfAAAfAB8AAB8AHwAAH1VvVVQf/////R/////9AVVvVlQB9B8LgAL0HwvQB+AfBvQfgB8B+H9AHwC9/QavAC6kC/8AGQAG/gAAv/////n//////6//////AaAAAC8B+AAALwH9AAAvAL4AAC8Af0AtLwAfgb4vAAvW/S8ABp/0LwABv9AvAAb+QC8Ab/gALwb/kAA/L/4AAH5/5AVAvn5AC+r9EAAL//gAAAa/pAAG0AAAABvQAAAAf4AC4AL9ABvgC+QBv5Bv5Vr+AH///+QFaqv/gB8AB/kALwBv4AAuAv5AAH4b/qqq/S/////4Kqqqq+AAAAAb0AAAAb9AAAAb/QBVav/kAP//+kAA//6QAAABoAKQAAL0B9AAv/+b//7//+///1b1b5VVa/q+AAB///5VVH1bn//4fquGr/R//4Af0H1bgH9AfVuBvQB//4L0BW/+i+AfVvVfgC////9AL7///0BvAvQv//4B4Av/+QGgAVVQC////+AL////9AaqqqqgAAAAAAAAAAAAAAAAAAAAaqqqqqq//////2qr6qqqAAbQAAAAG+AVAAAvgC4AAL5AL4AC+AAL0AfkAAfgH9AAAvQv6qqr+C/////9GqqqlX4AAAAALX/////4f/////gqr+qqpAAH0AAAAAfQAAAAC8AAAAAbkAAAL////4Av////wBqv6q/QAB9AC8AAH0AHwAAvQAfAAC8AC8AALgALwAA+AAuAAH4AC4Bqvqqv6f////////////4AACkAAAAAfgAAGqq/qqUv/////hr/qr/pAH0AH0AAfgAvQAAvQH4AGq/qvqkv/////y/qqqqqLgAAAAAuAAAAAC4AAAAALgAAAAB9AAAAAH0AAAAAvQAAAAD4AAAAALQAAAAAAAAtAAAAAH4AAAAAfgAAAAB+AAAAAH4AAAAAv0AAAAC/QAAAAf+AAAAB/9AAAAL34AAAB+L0AAAL0fgAAB+AvQAAf0B+AAG+AC+ABvgAH9Ab4AAH9H+AAAL+/gAAAL+kAAAALgBkAHQAALgAuAAAuAC4AAC4ALgAALgAuAAAuAC4AAC5APgAAL5B+AAAv4H9AAH74f0AAfb6/gAC4L/+AAPQG99AB9Afi4APgC9H0C9AvgLwfgL4Afi4G+AAvWQ/gABuAC4AABkCkABkAAfgAPgAC9ZB+BoL28H4Lx+LwfgvH4vB+C8vi8H4L3+Lwfgv/4vB+C//i8H4L1uLwfgvC4vB+C8Li8H4LwuLwfgvC4vB+C8Li8H4LwuL5v6/C4v///8Lhv///geAAAAAApAHhkAH0Avb0AfQC9f0C4AL0fgPgAvQZB9ar+qpL6////5/b///+b9AG+AA/0AP8ACvQB/4AAtAL/0AC0B+fgALQL0vQAtB+B/QC0L0C+ALS+AC+Atf0AH+C2+AAH8GGgAAGQHgC0pAAuAfS+AD4B9G+AfQH4C4C9Bfmr4f2////y/f/+qlf8Vb0BC/wAfQtL/AB9H0W8AD5+AHwAL70AfAAf9FB8AB/h8HwBv9HwfBv/5fB9v+X68H2+QL/wfBAAL+BkAAAGgAkAaAAAH0C4AAAvqv6qkH6////wvWr6qpH4AfQAAvlW+VVX+v/////6v///6vgH0AAAuAfQAAC4C/qqkLgL///guAFVb9C4AABvQLgGpf0AuAv/+AC4Ab/+QLgABb/QZAAAFoAtAB9AAH0AL0AAvGq/qpD5////8fX+qqvy9fgAAvf1+AAC+/X4AAL/9fgAAvr1/qqr8fX////x9f6qq/H1+AAC8fX4AALx9fgAAvH1+AAC8fX5VVbx9f////H0v///4KAAAAAAZFAAAUC5tAAHgPn1kAuB9fb0C4L19b0LgvH0fguH8fQvS4vx9B+Lj/H0B4uP8fQBC0Lx9AAPQvH0Gh9C8fW+HwLx+/kuAvH/5H4C8f5B/0LwZFv/0vAa/5fh8C/5AuGgGlABkBkAKQAAPgB/QAB+VW+VUL7////gvb///+H4FQAVAvgpABkH+D4ALwv4LgAuC/gvAD4G+B9AfgC4H0B9ALgPgH0AuAuAvQC4C4C4ALgGQfgAuWqq+lC6////8LmqqqqgdAAAAAAKABkAAB9ALgAAL0AuAAA+ar+qkH7////gvWr/qpL9AL9AB/0B/4AL/QL/0Av9B//0AX0L//gAfR+uvQB9fi5/QH2+v6/Qfv///+B+5r+m8H1ALgBQfQAuAAB8AC4AACQAHQAAAAbgAAAAH/kAAAG//5AAG/kv+QG/4Ab/m/+VVb/7/////uFv///4AAVW5VABVVblVUf/////1//////RVVblVUAG0uHkAAvS4fkAL0LgvkG+AuAvhvWr4AvXkv/gAtEBr9AAQB4B4AAALgH1WoB+a///0L7///5Auar5vQH4AH79B/QBv+Wr9Gv/0f/2/+v69fWpQv/g+VVVr9D7////4Pr////g9AvX0AD0C4fQUPQfh9Hw9G9H0fD6/Qfr8L/kB//gqpABqkB4VVVVAH2///+AuGqqr4C4FVVbgfR///+C9Gqqr4Lwv///h/BqqqpL8VVVVVv2////8ffqqqrx99qqqvH37///4fafqv7R8B9B+QHwC+f0AfAC/+AB8Wv/+lH3/+r/4OKpQFqQeBVVVQC5v///QLn///+A9fVVW4H19AALgvX1VVuH9f///4v0v///T/QFfVQP9qq+qqX3////8fWq/6qR9AL/gAH0C//gAfQv//gB9L59vkH2+X0vkfvkfQvh9kB9AZCgACgAAGgAtAAAeAL6qkC4B///0Lqv6q+B9v/0L0H26b69AvbQf/QH9ta/+kv27/q/6vbqW1agttBvZAC22/q5QLbv6/rQttlv69C21v5vgLbv+b4Atpqb+AC0Br/QALQv/kAAUBqQAAB5VVQAUL///lHwv///9fH1vlX18vS4ZPXy8fS59ffm5b31++f//vX/5//v9fvhX0b18uAfQPXy5a+p9fLn//718uav6fXy4B9AtfLgH0BR8uFfqQHy+//+avLr/qm/8aFQABvgeoGqqpC/0v//8LvRqvqR+9AC9AH30Gv6gvfQv//T9+r5W9f3//WX2/fltefb99C159X30LXn0ffQtefR99C159H31bbn0ffv+9KB9/5b2UH3+W9vQfaR/hvR8AL0BtCgAZAAQHgVVVVAfb///+C6////4LnlVVVB+ef//4L559Vbgvnn6quH+efqr4v55+qrj/ni//9GueFvVUC5////4Ln6+r+QueL1fQC54v/9ALnhv/+Auef+W4C5//6r4Ln////wtFVVVVApAAeAAH6pa+oAf/2//0C5vVubgLS5W9uR9fb//+L24Wvrl/f5W5uL+/6//0v2vmvqBfQtW5UA+m2//4D7va/qQPv5W5VA9vr//9D1+a/qgPb+W4AA++//6pD/hv//4LpAWqqQKQBuAAB9Bv+QAH0f6/kAfb+B/5C//6q/4P////rh+VqqpAL4qqVGR/n/9tuL+fr664/59brrhvn/+uuAufr664C59brrgLn/+uuAuf/664C59LWbgLn1tKuAufv1/4C15uS/QKAAuAZA9VW5W4H/////0vv////i5ar+qqfn////R+fluW9L5+r+r0/n////T+fVuW9G5////0Ln6v6vAuaAtG4C5qqqvpLr////4ua+qr6S4H0AuALgL1r4AuAaL/gBkAAGpAC////+AL////9AaqqqqgAAAAAAAAAAAAAFVVVVVU//////7//////lWvm+lVAC9H4AAAL0fgAAAvB+AAAD4H4AUAfQfgLgC9B+AvAvgH4C8b9Aflfn/QA//+/kAB//moAABakACgPQAAAfR+AAAC9X5VUAf////4H/////gvlb5VVH4AfgAAfQB+AABVVX5VVL/////+//////5Vb5vlVQAfR9AAAB9H0BkALgfQLwC+B9AvBvgH0D5v9Af6vr+QAv/9uQABr+QAAHgAAAAAvQAAv/////2//////lVVvVVUAVW9VUAL////4A/////gD4AAAuAPQAAC4A+qqqvgD////+AGr6r6kAAvQfQEAD4B9B4AvQH0Lgb4AfRub+AB//7/QAC/+bkAABVQAAC5AAAAAv9AAAAL/+QAAG+W+QAB/kC/gBv4AB/kf9AAB/7//////6b///+aAaq+qUAAAH0AAAAAfQAABqq+qpAL////0Aaq/qqQAAB9AAAAAH0AABVVvVVUf/////x/////+AAaAHgAAC8AvAAALgB9AAB9AD4AALwAL0AB+AAfgAf0AAvgC+AQB/QvgbQB+X9C+AC+vQvkAC9kH9C4CQB/QL0AAL4AfgAC+AAvgAfkAB/QC+VWr+Af////9Av//qr4AVVQALgAfQAuAAB9AC4AFb5VflR//////X/////+Fb5Vv1QAfQAuAAB9AC4AAH0ALgBVvlV/Vb//////v/////8VVVVVVQAaAGQAAH4AvgAB/QB/kAf4AB/kL+AABv2/QAAAvnkAAAAuAeAAC4AB+AAfgAC9AC9AAH4AfgAa/6r/qC/////8BVW+VVQAAHwAAAAAvAAAVVW9VVW//////3/////+AAL/kAAAB+vQAAAL0vQAAG9B/QAB/gB/kG/0ABv5v5AAAv65AAAAbgBVVarQB////+AL///qkAvVUAAAC9AAAAAL////+Av////4C9VVf1QLgAAuAAuAAC4AC4AALgBv6qq/qf//////aqqqqqkAVAAUAAG4AH5ABvgAb9Bv4AAL+P9AAAG9+QAAACl//////n/////+FVW+VVQBVX5VQAv////gC/////QLlX1V9AuVvlb0C/////QL6r6q9AuAfQH0b6q+qvn//////7/////+H4AAAfQLgAAB9AuAAAH0C4AAavQLgAB/8ApAACqQb/////2//////rlW5VV+uALwAD65W+VVfX/////5F////9QBvlVVQAH4GQAAAvQuAAAH+q+qkAf////gAqq/qpAAAC4AAFVVb1VV//////6//////gAALwAAAAAuAAAAABkAAAAAKQAAAAB+AAAaqv+qqH/////9fqr+qr19Av0AfX0H/QC4KAv+BvQAH69L0AB+X69AAb4L/gAG/gf4ABv+AfgAf74AvgC+fgAvkGQ+AAv0AD5uQv4AP/4AbgA/+QAEAC+QAAB//////b/////+vVVVVX69VVVVfn/////5G+qqq+AH1VVW4Af////gB+qqq+AH1VVW4Af////gAqv/qpAAAL4AAGqqv6qq//////9qq6r+qQBvgL6QFv+Av/kv+QAa/i6QAABtAAALQABUAAuAALgFX5VAvh///+AvX///4B+FX4LgC9APguAG0A+C4AFAH4LgBqq/6/4L/////wuVb+VVH0Av4AAvQH74AC4Bub0Afgb0f0C9G+Af4Pm/gAf59vkAAb5RpAAAKVAAeAAAtBW9VVS5v////X2////5LgflVVAvB9GQAB8LgtAABR9C0AAAL0bgAAFv///0C6////gPlVflUB9BktZAH0fi19AuC9LS9H4fgtH4vX9C0L34vVfQLvSkv9AZUAB/0ABkAAfQALgGq+qkfQv///g+BqvqpC4AB9AAH2////4Pf////gUV+W+UAAb4H/QBL+QG/QtuvlW5D1X///QfR/qv4C9v9B/QLn/9b0B+ab/+AH0Af/kAvWv//6X6/+lv/lG6QAa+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GqqqqqQv////+C/qqqv8L0AAAfwvQAAA/C+VVVX8L/////wf////+AVVVVVQaqpBqqm//9f///+v1/r/+AvX4G/4C9fQL/gL19Av+AvX0C/4C9fQL/6v1+q////X//+//4L//gAAZAAAAAC9AACqqv+qqv//////VX5VvlUALwC9ABVvlvpUf/////i+q+v6vbwbgvR9uH9B/n26/lW/vbm///59uH6qvX24fAB9fbh9VX19uH///X24Kqq+vbgAAC/9ZAAAGqQAaAApAAW9VX5UL/////0v/////RVVflVUL/////gf////+Gqqvqqpv/////9r+r+v6gLgfQuAq/7/r+q//////lqqqqqlBv///9AL////8AuVVVbwC5VVVvAL////8Af////gAAAGgAAAAAfQAKqar/qo/+////3771VVffbvaql99uq//6n20GqqQPbRqqqQ9tf///T21+VW9PbX5Vb09tf///T21+qq9PbX1VX0+9f///T/0qqqoL/VVVVUFR////4AH////i//h//4f//L//x+W9vVvH0H24B8fqvb6rx//9v/+Bqq+r+kFVb5blT//////v//////Vb+W/lUG/QH+QG/+Qv/5///X////q9vq/m4D24C4LgPbgLguV9vq+C//1//4H/+Cv+QAB9AtAGqX0H5A/+v/v/7/7////vb/+vvU9v5/5tD26WqSkPb////+9v////725uvX1Pbn18fQ9ufXy8D26+fb0Pbv+9/k9v//7/n2/n/+vvr5G/0u/+Vb6Vm//////xW////+v/////3//////v6vq/q++B9C4D74H0LgPvgfQuA++B9C4D74H0LgPvgfQuA++C9C4D74LgLkfvh+Av/++v0C//7/9ACqvv/QAAA++UAAAD74AAAAPv6qqqq+v/////5//////a/////6///////+qqqqv/gAAAAv+GqqqS/4///+L/n+qr4v+fQAPi/59AAuL/n0AC4v+fQALi/59AAuL/n4AH4v+f///i/5///+L/hqqqkv+AAAAC/+qqqqv///////v/////5qqqqqqf///////qr/qr/4AH0AL/6qvqqv//////////////lVfgBv+FW+VS/5////b/r///9v+vVVX2/69AAfb/r0AB9v+v///2/5////b/hqqqkv+VVVVW///////7/////+f/////2//////r6+vm6+uH19Li64fr6+brn///+uuav6qm6+q/6qvr////++uX+Vvm65v///vr////v+v/4a9b69bS/2brguBVeuuC+qr264G//6Lr1Wqql+v/////5//////QAAeAAAAAB9AAAAAH0AAAAAfQAABVW9VVAf////+C/////4Bqq+qqQAAH0AAAAAfQAAAAB9AAAAAH0AAAAAfQAAAAB9AAAAAH0AAAAAfQAAAAC9AABqqv+qqb/////+b/////kP////8A/////0Bv5Vb+AAvgBvgAAvgf4AABvr+AAABv/QAABb/9QAa//v/qS//lr//WpQLRr9AAB9AFQKqv+qpB/////4Cqq+qqQAAH0AAAAAPQAAVVW+VVW//////7/////+AkAAtAAHwAC4AAvRoLhkC9H0uv0L0fT//mvl+v++v/7/+X6////4fgvf+fh+C9v0uH4L0fS4fgvR9L6+C9H0v/0L0fS6pAvl9LgaC/70pB8f+vQAH7/l+VV/vkC///5UAG//+AaAFVVQC4G///kLgf///guC+VW+C9L0EH6/+vS0fr/+9Lh+W9b0+H4LgvT4fguC9Ph+C4L09H4LgvX0fgvq9fR+C/7i4C0f+AfqRL+QG9/Q/QB/S/hQBv0C/gAf5AB/AB+AABoGQAD0AAuAAfQAC4AB+AALhv///hub////v//W+W+//4H0L1vb1vlvC4v///8Li////wuLgfQvC4uB9C8Li+r6rwub////C/////4f9AH4AL+QAfQA+QAB9ABQAAH0AAAAAKQAAVVVq+AL////4Av//+pQBVV+AAAaqr6qqS/////+Gvq+r6kA9D0LQAH0fRtAv/////6//////1X5fl+VAPQtC0AF9X5flC/////9L/////0FVW5VVAFVflVQC/////QH////9ALgAAeAa/qqq+n//////6v6qq/6AuVVW9AC////gAL6qquAAvqqr4AC+qqvgBflVVvUv/////+//////1b9aX+VB/l9b+Bv////+f////+/+FW+VS9lVb5VWX/////+f/////4GQGgGQAuAvQuAC9C9H4Br+v6/pP/////9/qqqqv71VVVVfvr///9+u////6kX1VVfQAflVV9AB////0AC////QAFVflUAGqr/qqQv////+BVVvlVQFVV+VVS//////r/////+BQAB4AALRVb1VAtf///+C1v+r/kLQLgL0B+a/q/qv/////9/6qqqqR+G///kC0v///gLS+qq+AtL///4C0vqqvgLq///+B/7///0b9B9flm+QLx9H1Ra9H5vAL/gL/4AukAb+AZAfQGgC4B+RvQLhv///guL////G9uV9W+//6n177//rvbvG9ua958Ly+///wvL////C8GqqqkLwaqqqAvb///+C//6qr4L++VVvm/n///+/kP6qr6oA+VVfgAC///+AAH///kAAAApABqqhX5UL//v//4uW+///i5X1+bkL//C4uAvqlv7+S5Vb///L/+av6l/+4BuQH/Xm//5uuef//36/4V+VKWqqC4ABqq+vqAP////+Aqq/6qkVVW+VVW//////r/////+AAApAAAAAH4AAAAAfgAAAAB+AAAAAH4AAG/////+v/////9qqr+qqgAAfgAAAAB+AAAAAH4AAAAAfgAAAAB+AAAAAH4AAAAAfgAAAAB+AAAAAH4AACqq/6qof/////gqqqqqpAAAAVakGqqr//gv////5BqqvlUAAAB9AAAAAH0AAAAAfQAAAAB9AABVVb5VVf/////+//////5VVb5VVQAAfQAAAAB9AAAAAH0AAAAAfQAAAAC9AAAqqv+qqX/////+L/////kAAGgAAGqqvqqp//////5qqr6qqQAAfQAAKqr/qqg//////RqqqqqkH/////gv/////S9VvVW9LwB9AH0vqr6qvS/////9L6qqqqQuAAAAAH0AAAAAvQAAAAD4AAAAALQAAAAAApAAaAAH6qS8AAf/+LwAC+r8vQALgLi+AB9AuL+AH0D4v+AuAfS/9L4C8L35/0Lgvb7/h9C8L1vb0LwaB++AvAAC/0C8AAH+ALwAAf+AvAAH/+loAG/W//qp/kBv//74AAWqqQAAaAAAAAB+AABqqv/qqr/////+VVVpVVUAYGlVUAH0v//0AuH+q/QH0vZB9B+H6+H0f5/n9uD/r/Wr0K+u+AvQC4R+H4ALgC++QAuAC/0AC4Ab/kALhv+v6Quf+Qb+C0pAAFkAACkAAAAAfQAAAAB9AAAAAH0AAAAAfQAAaqr/qqm//////mqq/6qpAAD/QAAAAf+AAAAC59AAAAfS4AAAC4H4AAAvQL0AAL4Af0AC+AAf0Av0AAv0b5AAAv6+QAAAv2gAAAAaL/////Qv////9Bqq/qqgAAC8AAAAALwAAAAAvAAAaqr+qqi//////W/////4AAH+QAAAAv9AAAAH/4AAAAvv4AAAL5f0AAC/Qv0ABv0Av4Af9AAv9L+QAAv+/kAAAb5kAAAAGQAAeAAAAAC9AABv////+b/////+FVvv5VQAH5f0AAG+Qb5QW/kAL/m/kAAv/r5VVW5pf/////gv////+AblVW5QAfQALgAAuAAuAAB9AC4AAC4ALgAAGi6+AAAAL/4AAAAGqAAAAC0AABVVflVUf/////5//////hVW+pVUAG/m+UAb/4L/5C/5AGv4b6VVWvn//////qqqqq/6BVVVR+AL///T4B///+PgH5VW4+AflVbj4B///+PgC///6+ABVVb/4AAAAf/QB8AAAAAH0C//+QfQL//9r+pVW/j//4AL4G/vgC+AC4uAfgAfS4B+AB9LgC9ALw+v//4uH3///30uFVvlfm4AA+Bv/QAC4Af9AALgAv5AA+AL/4AH0C+X6q/QfkFf/4B4AAv5AAB4AAAAALwAFVAA+AH//lb9Uv//v//29W+v//rgHwfh9uAfB9H24B8LwfbgHx+C4uAfL0Pi4B8vR9LgHy/bguAfB/+C4B8B/0LgHwG/0uAfBvv24C8v4fr6v79AVv//uQAAaqkFVVWq4B/////wH///6pAFVb1AAKqq/6qq//////5Vv//+VRb+vr+Uv+R9G/3+QLgBvlVW+VVZv/////7//////hW/VW+UAf5AfgAB/+r5AABb//kAVWv//6S///lr/b/qUAG9AAAAeGQFVVW5uC/////9P/////4+VVW9bj6qqr0FP////Sk+r+q9fT5flH28P///rrg///+v9D6+X1/gfb0vX+B+/r4f2n1v/R+ffQv+v9+8G/////m/n/b++vkvkf6m4C4AvQb////gB/////ACqqq/4AAAAL+QAAAG/QAAAB/kAAAAf0AAAAB+AABqqr+qqf//////v/////4AAAfgAAAAA+AAAAAC4AAAAALgAAAAA+AAAFAL4AAB/r/QAAC//4AAAGv5AAAAAGkAAAAAfgAAGqq/qql//////3+qqqq/fQAAFX59AAA9fhQAAH4Zaqqqv6n//////6qqqv/qAGQAfgAAuQB+AAC+QH4AAC+AfgAAC8B+AAABQH4AAACqvgAAAP/9AAAAb/gAAAB4AAAAAH0AABqqvqqof/////5+qqqqvn0AAAAufWqqqm4Uv///WQBqqqoAAAAAAAAqqqqqqX/////+Gqq/qqkAUC4EAAH0Li5AB/QuL9Ab0C4L9H+BbgH5/Qv+AH2kC/0AGAAAuAAAFVW9VVC//////f/////++VVVVX71VVVVLv////+9r////+gPlVVbwA+qqqvAD////8AP6qqqQA+VVVUAD////+AP////8A+VVVbwD4AAAvAP6qqr8Av////wBv///5AAAHwAAAAAvQAAb/////m//////r6qqqq+uAAAAC65VVVVfrv////9Zv///5QBVX5UAALQfQAAB9B+qqQH0H//+Avgf6qkD/R+AAAf/X0AAC9v/gAAfhv/qqr8Ab///7QAFqqqAAB9AAAFVX5VUL/////+///////9VVVVfvgAAAAuvqqqqr0v////+Bqq/qqkAAC8AAAAALwAAAqq/qqgH/////QL////4AAAvX4AAAC4L0AAALgfgFVV/VuVv/////6//////gAAaAAAFVW9VVS//////b/////+vVVVpX64uQH0Pri/kfQtFBv19BQakbX0AB/5EvAABv+C4AAAb4fgAGqr6+qp//////+qqr+qqQABvpQAAFv5/5Ba/5Cv+b/pAAW+qUAAABoAALgAAAVVvVVQf/////6//////71aVVV/uG/qqX5pv//+fRv+Vv4Uf6+W+AB5C//QABRW/+VAr//r//r//kFr/6/6qqrpC////+AL////4AuVVVbgC5VVVuAL////4Af////QAAC4AAAVVf1VUL/////5//////35VVVVffb///199v///niha/lUEAG/+AGka/r9W/S/lv//kGVv7/4ABv5frgBv5b+fQP5W/9uAZG/X29AW/kfS9L/lW9H9+kv/gH9QB/5AGQAAvQAAGqr+qqR//////b6qqqr+uAUAUC64HgD5fWW+AL/4G/lpb/kvlv+W/ilb//lpBb+R/5Br+QBv+b/+qr/+v/////4b5VVb1AfAAAfQB8AAB9AH1VVb0Af////QB////4AAAHgAAAAAvQAAaqr/qqn///////qqqqqv+v///6+1qqqqWQaqqqqQC+qqq9ALlVVW4Av////QBqqqqpAb////5C/////4LlW+Vbgv////+C+q/6r4L1W+Vbgv////+B/////kAABkAAAAAbkAAH/////5v/////69blb5vb6/qvq9b////+gFblb1UBv////gCr+r+qBVblb1VL/////9Vv6m/lQC+qW+ABvm/6+Qv4Bv1/35FBVBvlC/+pQVAL///QAAFVq9AACkAACkALQAAfQV+VAB9L//+qv+b/////8AuBqq+QC4AAH0qv6qQfT////R9Gqqp+H0ALQC8fQFuUH19H//4Pn0b//gufQBuQBl9AC4AAH0ALqkAfRr//mm9P/6kf/0qVABv+AAtALVVFD0C//9uPRv//199f5V+C77/gL0L/afS+Af9Af/gAb0W/1QAPb/4fQA9ukB9AH2qqr5A/v///8L9r+q/h/0LgH0b/QvAfS99B9B9Pn0C0H0UPQBpvQA9AH/9ACkAL/gAVVUAGQf//4AuC///wC4LlVfVfkvqq+//y///3/+L6qpBbguVVRQuC6//bS4LmqpeLgvqqq9uC///724LlvpLrguZuouuD626164frbbhLh95teAuLrr0qr4tW/Qb/RQCoAaoAB4ABkABb1VflS//////r/////+BVfn1VAL////4B+v6+r0H19C6vQfbgGq9B++Var0H/////QfVVVW9B/////0Cqqqr9Bqqqqv6f//////VvlVX5UAuAFbgAB9B/+AABkG/0AAAC4AAAAAfgAAAUB+CkAH0H4PgAfQfgvQC9B+B9ALwH4H4A+AfgLwH4B+AvQfgH4B+C9AfgH4L0B+AL1+AH4Afb4AfgB+vQB+AD/4AH4AL6QAfgAeAH6+AAAAf/0AAAAb+AAAAABkAAAAALgAAAGQuCgAAuC4fgAH0LgvQAvQuB+AC4C4C+AfQLgD9C4AuAL4fQC4B/34ALgH/vQAuAvuAAC4H4AAALhvQAAAZb4AAAAW+AAAAW/kABav/4AAf//kAAB/6UAAAALQAAAAB+VVVVQL/////h/////+L5V+VX1+AD4Avb0APgC4+CQ+GVBQuD4vQAD4Ph+AAfQ+C9AH4D4H4AvQPgH0L4A+ALi+AD4Aff0APgA/pAA+AC8AKr4ABQB//QAAACv4AAAUACkAAH0APgAaf4A+AG8f4D4BvQb0Pgb0K/q/r/m//////76qqqq/vAVVVC+8b//+L7x///8vvL1Vby+8vQAvL7y9AC8vvL0ALy+8f6r/L7x///4vvBVVWW+8AAAL/7gAAAb5B/////QL////9AuVVVb0C4AAAPQLgAAA9Auqqqr0C/////QL+qv6pAuBAfQAC0aAuAAPR+R9AB9C/S9AHwB/X9AuAB9H+X1QBQH+vb6QAG74v/pABKAa/+QAAABb/QAAAAG9AB/////0L/////gvVVVV+C9VVVX4L/////gvqr6qpC5qvqW0Ln////QuWr6/0C+Vvr+VL/////8vqv+qqi4b/6qQLr////A//1VW9H6vqqv0fS////S4L6qq9Pgv///0tBqqqqAAACkAAAAAfgAAVAB+AAW4AH4AH7wAfgAvvAB+AC+8AH4AL7wAfgAvvAB+AC+8AH4AL7wAfgAvvAB+AC+8AH4AL7wAfgAvvAB+AC+8AH4AL7wAfgAvvqq/qr+//////2/////6AAVVapAG////0Af//+qAB9VUAAAHgAAAAAfqqqqpB/////4H1VW+VAeAAHwAC4AAfABv6qr+qv//////aqq+qqkFAD0AZA9APQC4H0A9ALgfQD0AuB+VflX4D/////gL////9BQAKQAZLgA9AC4uVX5Vfi/////+GqqqqqkVVUFVVH//1//+vqvr6r69B+vQLr6r6+q+v//r//69V+vVbr1X69Vuv//r//6+q+vqvrwD64AuuAPvgC74a/9KvvS//h/9oFltBqQKQAAAGQuAH0AvD4AfQC8PgB9ALw+AH0AvD4AfQC8PgB9ALw+AH0AvD4AfQC8fgB9ALx+AH0AvH0AfQC8fQB9ALy9AH0AvLwAfQC9+AB9AL34AH0AvvQAaQC/4AAAAL2QAAAAff/////h//////Sqq/qqoAAB9AAAAAH0AAAAAfQAAAAB9AAAAAH0AAAAAfQAAAAB9AAAAAH0AAAAAfQAAAAB9AAAAAH0AAAAAfQAAAAB9AAAAAH0AAKqq/qqp//////7//////gAAeAAAAAC9AACv////+r//////aqq+qqkAAH4AABqq/6qkL/////wvqr6q/S9AfQC9L0B9AL0vQH0AvS9AfQC9L0B9AL0vQH0AvS9AfRW9L0B9f/0vAH1/+BkAfQVQAABpAAAApFVVVAH2///+ofb///719AG5APX0ALgA9fSq/qj19f///fX1+b299fX0uH319fS4ffX19Lh99fX0uH319fS4ffbx9Lh99uH0uH1X4fS6/RvR4Lr4b0BAuVS+AAC4AGQAAGQAAAAABoAGqlFvgAf///5AAVv/+UAar/6/4H/+9Bv0KlX0AWSqq/6qqv/////+VW+vVVUAfi4AAAL/v+qkG/////h/5W9W+P/QLgC4Z9AuALgD0C4BuAPQLm/4AtAuL+QBQB4FQAAAaAAAAAC9AABqqv+qqb/////9Vb5VvlQAfgC9AFq/qv6l//////7+qr6qvvgAfQA++aq+qr1r////5AvqvqvQC9B9B9AL0H0H0AvQfVfQC9B+/9AHgH2ugAAAfQAAAAAoAAAGQABVZAtCr//4C0L///S/+bn14P/9efbg637///3rb////uttX/+Q622+++Trb/S2/utv5fm/627///nrbfr69Ott9fS0673///Tr+f//9FuV9fS0C0D6+vQLQL//9AZAFVVQAGQAAAAB+AAAAAL6qqqpB/////4L6q/qqS9AD4AAvgAPgAC5qq+qpAL////9AvqvqqQC4A+AAALgD4AAAuAPgABX5V+VVb//////v/////4AAB+AAAAAD4AAAAAPgAAAAAtAAAAAeAAAAAC4AAAqqv6qpH/////4Gqq+qqQAAL0AAL/////6//////5VvlW+VQB9ALwAGr+q/qQ/////+BqqvqqkAAC9AACqqv6qqf/////+aqq+qqgAAHwAAAAAfAAAAAB4AAAAFCkFAGR9fR9F+Lh+Lh/5+H5+L/n0fr1v+ua+uf//2//2////v/////9//6/5vn5vb/i5fi4v+fl+fm/6/7667/vr/vr/////////+//+//lBvkB/+VW+VW///////7//////AAAtAAAAAH5AABv////+L/////8vqqqqqS8ABoAALgALwAAuAAvAAC4AC9AALmq/+qkuv////S5qq+qkLgALwAAuAAvAAH0AC8AAfQALwAC9VVvVVLr/////+f////6kVVVVVAAAKQAAAAB+AAAFVb+VVS/////+L/////4uFQBkAC4tALQALi0AuGkuLlS5/S4v/b/4Li/pv5AuLgC+AC4tALgAPi0AuBR+LQC4Ln0tFbguvS6+uC68L/m+vvgvkL/59BUAGpQAAC0AAAFVb1VQC/////0f/////h+VXlVUH0AvAAAfQC+qqR9AL//+H0AvqqkfQC8AAB9AL0AAH2////Qff///+B9+VVW4Ln0AALgufQAAuH19AAC4fX5VVbi4f///+Lgv///0AAAeAAAFVW9VVC/////+L/////4uVW5VUC5q/+qQLr///9AuFW5X4C5VblflL/////4vqr+r+S4VblfgLX///+A9f///0H0Fv9UAfQH79AC4G+W+QPm/kC/k+/4ABv6mpAAAaQAALgAABVVvVVQf/////i/////+LmktGkAufX0LgC59vVfULr////4uavqqqi4C5AAALgL6qqAuB///9C4L+VvgLS+9C9B9fS9vQH34G/4AfuQb/QC5Wv+/6bR/6Rr/UCpAAGoAACgAAAVVflVUL/////4/r+q/qT1X1X5QP6/6/6k/////+T1W+vVQff////B9avr69H6q+vr5f/////59Vfr19Hn////0ua/7/6C4G/X/QPhv9fvQ9vn14vjn4PHgfUFAYJAYAAADgABqoVfVQL/r///gG9ar6uALlVvm9R4v///+flqr6vm/5VfW4G/3///gEfar6pB15VvVUHnn///0fuar6qAv1VvVVB/f///4D+qr6qQf+UfQAG6/6+qovRr///20AFqqqAv////QH////9AfVVVW4B9VVVfgH////+Ufqqqqnx9AAAAeH6qqqr4f////+Qa+qr6QAH0AfQBqvqq+qf/////+ar6qvqkAuAB9AAH0AH0AB+AAfQBv0AB9AL5AAHwAVAAAKAAAAGkAABVVflVUf/////5v////+gB+AGQAAbgAfgAG5AAvgAv6qr/gC/////QBWVVpuAAuAH0kVW9VvlX//////6/////6AH0AfQAAvAB9AAb0AH0AG+AAfQB/QAB9ACkAAGgAaqqqQBq///+AL2///4AvAAALgC8AAAuALyqqr4Avf///gC9+VVUAL30AAAAvfVVVAC+///+AL3///8AvFVVbwC8AAAvALwAAC4AvAAALgC8UAB+AL7/q/0Avf//9AC8VqpQAHgBoABoAAH0ALwAFflV+UG/////9f/////4VVW5VfgAAbgBuG/////4v/////S9VblVULgAuAAAvqr+qqS/////+BVv+VW4AG/4ALgC/bgAuBvkuFW5/5C4v/r5ALhv5VAAtAVC/9b//4P/1///0avX1VfQAtfQB9BX1///0v/W//+C/9BX1QL6RqvqkuAf///j4B+r6+P/n0fS4//vR9LhV+/v6+AD7///4APVW+vQA9AH19AH0AfW4qvar//3/5///vm+SpVQuAKQAAAAA9aqqqaX2///+9fWqqr719AAAPvX0AAA+9fQAAD719AAAPvX0FVV+9fX///719f///vX0FVV+9fQAAD719AAAPvb0AAA+puAAAD4L0AAAPi+Gqqq+vkv///65BqqqqX///gC4v//+Bvhv+/kb9AfT4b+QB9Ln/kAH0ufkEAfS4UB4W+flAf3///4L9P///2/QW+vq/0AHwuf5AAvC5uAZC4LgAH4PguAB/h9C4Af4L0Lgb+B+AuL/QH0C6/kAeALX0AAf//4AZC+qvgH4LlVuG/Qv//6/kC5Vb/0AL//+ZAAGv6UAGGq/qkC9v///hvlqqqpf5Bqqqb+AH//+/QAeVW6kBB///QAeGr+pAL4KLi0G+S4uLh/gfW4fv4C6/gr5AGGpAKQAAFACkAAC4AfkAAvQAvgAL4v///m+C////bhVVvVUAeAC4AAC4ALgAAvQAuAAL4VW9VS/i////P+Gq/qoa4AC4AALgALgAAuAAuAAC4AC4AALgALkAAub///+C5////4LQVVVVAHgC4AAAuVb1UAL7///9B+b///0fgVb1fR5b////xH/////B+Vb1fkL2q/q9C+f///0v4Vb1VD/mq/qpFuf///4C4av6pQLmq/qpQu////+C5qv6qkLgAuAAAuAC4AABkAGQAAB0AHgAAfgAeAAH5ar+qh/R////b0GqvqoVFAB4AAB5VblVAfr///+G9v///5vgVblUL9B0eVAb0Lh//kLQtH//QtH0eVUC0fR4AALS/bgAAtf/+QAC69v/qkLvQb//wtoABapAZFVVVAH2///+Aub6qr8L0+qqrx+D////HgPlVW8AZvqqvwH2///+AuBVVVQH2qqqqp/b////r9FVVbkv2qqq/oLf////gtW9VflC0H4AtALQL0C0AtALmvQC0AF/9AKQABvgAGXgAAAB+uVSqkL7//v/i+//+++fr29X254ZH0PbhGqvq9uB////24Lqr6vbi9AfQ9uf15+n26/bn/vbq9ufp9uH258D24fbn1Pbh9uv9++H2//3/4fv+lP/R9pQA9QCgAAC0AB0VVVpAfr///8C6///+hvX1W5UL0fqv6qZF////8C71W5VQvuGv6kH55///y/Xr6qvf9evVV9v25///0fbn///R9ufVV9H21+qr0ffX///R+9fVW9H7h+qr0ftH///A9QGqqkAkBgBkALpLWbgB+5ttuUfn222/65fvvv/ma//+99B5qqrn0LlVW+fR+///59L2qq/3y/AABvuL8b+Qv4Xy/+B/gfLm5n9B8uH/bgH24f5+AffR/b+B99Gq+9H7gAvS8KZAC0GQaABoAAC+qr6qkf/////X5VW+VUvVVb5VCm////+Af+vr64G719fbgvb///+L8aqqqk/2qqqqlfv////h9qquqpHwV14KAfHrn0uB8uuLW9H224F70ffb6rrh+4f/9eCmQaqQQAAH0AAAAZfQAAAC5+AUAKLi8C4B9uL0LgH24fgvQuLg+B9C4uC8H4Li4L0PguLgfQvC4uB+C9fS4C4H19LgFVfn0uAB9+vS4AH2+8LgAfb/gvQC8f+C+VvgpgH//9AAAH/+QAAAB9AAAFVb5VUC/////4L/////guVX1VuC4AfQC4LgB9ALgvqr6q+C/////4Gqq+qqAABH0AAAkdbgBAHi4fQuAuLguB9C4uB9X4fS4Crrx9LgAufbgvVb4u+B///R6kC//kBQCkAAAAAfgFqpSr/pv/+P//6//4b+vmVfgfh9eB9H9L1+fgf++C/9Ab/0H/gAf/6/+Ub+v/6/3/gb5B/rkZWQBZCm4eAeAfbh9B9C9uC1n4Li4Gbrh9L5W+fbgf//0tZAv/5AQAHlVUAAB///0AAb///QAH9AH4AB/lVvlQv/////S6qqqq9BFVVVX0C/////QL////9AFVVVX0Kqqqq/Qv////9AVVWVWQHi0uAfQuLh9G+H4uC0+9vS5Wb274L//+HvQKqqgFAtAUdAAD0Hi4AAPQuLgAB9C5vVRr6f///rv+///+u+/luVS779C4ALvVQLgAu9BVuVC30f///QfR///9A9BVvVQD0AC4AAPQALgAA9AAuAAD0VW9VAPX///+A9b///0CkFVVVAAAeAAABVW9VVAf////9C/////4L1VVVfgvqqqq+C/////4L1VVVfgv////+C+qqqr4L1VVVfgv////+BqqrqqkCRkaAJAeLh9B9C4uC5q5fS4Hn369L1Zvb/gf//4foAv/6AUGQAGgAAeBVvVVB8f///8Hwqr6qWvWqvqpu+v///276Vb1Vbvf///+u9qqqqr7xqqqpKfH///4B8flVbgHx///+AfH6qr4B8fVVbgHx///+AfH6qq4B8eAGbgHx4Av+AeHgBvkBoAC0AAHhVf1VAef///+B5////5r6RVVALvuqqqgu5////S7n+qq9PuH0AD0+4flVvSrh///9AeCq/qkB4Bi5oAHgfXn0AeC4eb0B4vR4fgHn4HgvQfua+AuB+l/4BkGQBqAAAAAC4C0FVVb1fi//////r//////FVVX5Vof//bhoC/r+fbgLlX4/9Uv//S/nxqqpb9fFWq7/+6///rb/r/6lQH5FlkfQGQLrw+AtB+vC5q9L28Cbn5+L1W+L30f//0aJAv/5AAHgaqqpAeC///4B4L6qvhX6+VVuLvv///4++/6qvj7r+VVuPuf///4+4f6qvj3guVVuFeC///4B4L6qvgHluVVuQfv////B+////8Hlb1b1AeC/Qv0B9vkAf4H74AAbwKZAAAKAAG+QAAAB//kAABvlv5ABv5Vf+Rv/////v5qpVVvb//gULUfqvX19B+W9fX0H//19fQfVvX19B//9fX0H1b0pfQfC+QL9AkfbgbgHi4fVfQuLguuuH0vVr5+uB///S+0C//oHgAAuQAABVW+VVAf////+Bv////oAG5AvQBqv6r+qb/////+FaqqqpQH////4AvqqqvgC+qqq+AL6qqr4AuVVVvgC////+AKaX1VkB99fgbkLn0eb/l9f6q+frgv//0fZAaqlAUAAAHgdBqqqvr4L/////4vqqr6ri+qqvRZL///9aAvVVW64C5VVX/QLr//f5k+uq9vXn25X3+uvb////64b/72/RUZVFBoHx99AKQvL24a+H4vX269vS9avn/4H//9H6Qb//gJAoABoAAHmqv6qQef////B5ar6qVn5qv6pLv7///4u//VVbi77/qq+LuH6qr4u4fVVbi3h///+FeH5VW4B4f///gHh+VVuAfb6qr+B/////8H2v6r+Qeb+Af5B/+QAb8CqQAAGQZBVVVUC5////4Ln////guC5Vb0q+L///T79uVW9Pv6///066rlVvTrr/qr/uuv///+65qpVvRbr/6//Quv/r/+C5l9pL0Lr/n5uAub+b/0C4f+L+ALr5q/+Qv+C/m+BlQHkBoFVVAoAB//4HgACqvgv/4VVuX//r////V5b5b79Hgfqvv4eB+q9n20H1X0L/Af//Qf0B9V+R/Qb6/+f/i/6vr5vlUFtuAqBl59QKQLri4FuB9uCi19Li5Vbi99L//9HyQb//gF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B4AeVUAHgH//4AeB///gG9f1W5C//9AfQH/////0B9f///gHh9bluAfX0uC4B//S4LgL+9LguG/X0tC4v5vr+v1rr////gear/qpB4Af/QAHgH5/QG+W+R/kv6/kBv0qbkAAvQdAAuAAC4BX5VALgv//+FvW///8//r1QL2/+ufQfRuC4vR8C4LgtrwLluAb+Av69AakC/r///5v4f////+FX1Vvr54PS28Ln09fbwufn69vC5///29viqq/b7+AAC/+agAAH/kGQAAAVAuGqqv9C4v///kL1/vppG/m4uC4v/rh4fgb5vr6+Quf///+C9/qqv4L/0AAbhv/qqq+f+////2/xb6r5GuAvQvQC4B+X4ALgB/+QAuAG/5Ab5a//+m/r/5b/m5flABpB4ALWgAHgAufQAeAW59Ur+b/n/7/+/+f/6/lb5+VC4ALn0AHga+flQfb/5//C///n/9v+Vuflf/QC59Ar4ALn0AHiq+f6geb/5//B4avn6oHgAufQGuAC59Av4ALn0BuQAufAApAoAAAC0H0G+ALS/5v9B+fr230f/+ffbRv7+99uQtf/3i+C1+vaGkLX19VVAv//7/8H///av2/n19kfL9fn3h4W1//bbQLXr9f9Atuf0vgC24fS+BvvV9v+b+9//1+FXhq9BoGRVVVVAtf///9C2////0fluVW5L/2///gv/blVuAfQvqr4AtC6qrgC6v6q/4L/////m/VVVWk/1qpqqi/b/7//RtZvZW4C2655fQLX/i68AtH/X/QX1+pv+T/vkv6/m5oC9B+B4AtBkAHgW5blAeL///+C5v///1/9W5blH/6v6/0G5f///gHh9VVuAeX///4B/vqqvgb++qquL/W///4v4FW+VQHiqr6qQef///+B4av/qkHgC/+QGuGvl/kv5/4Bv4qb5AAvgZAAHgAC0AAuWgLS////Ruf///+v/9VfV7//6q9JF+v//54C19VbrQLrmqv9Av+v+/lH/6179+/vrrv7/+9v//+C6hWqf0LWbfR+Atu9uX0C670rrhfvfluvb+5v/4uamRv6RkB4AC0ABb1FLQAL/55+qkr+bn//gLi9fv+Fufm4Li////gtL////D0Ab0L9fQa/p/14C//6rrgf1+Af9C5L1R/0BVv/S+Ab//oL4C/74C/0FUfRvr0Cq9b4b0P/3+AfgapKQAZBVVAZAAv/+C4AC//4LlUBVfg//5qq+r//v////W5r6v74LgfVufguB//6+C4H///8LQfVv/09B+r+bnwH//gfuAfVuAv0B9G+B/QH7/8L4C///S/4LpW5vr5AAH/4H4AAe9AGQAAfQAAAAB+AAAAAC4AAGqqv6qqv/////9q+qqv6QD4AA+AAL0AH0AAfgAvQAAvQH4AAB+AvQAAC9H4AAAH9vQAAAH/0AAAAf+QAAAG/+QAAW/6/kBb/5Bv+b/pAAb+ukAAAGoAJAALQAB+QAuAAH/gC4AAC/kLgAABv0uAAABvi4AKQAeLgB/kAAuAB/4AC4ABv5ALgAAb9AuAAAL0C4AAAFAPgAAFVa/uav////////+vpaqVVA+AAAAAC4AAAAALgAAAAAtAABuC5AABv4P+kG/+Qb/5v7+W+r5lG//gFQAb/+QAGv/r/6m/+UFv/6qUBVqpBv///4AL///qgAuVVVUAC/////0L/////h9VV+VUH0AH0AAuAAfQAH0AB9AAfAAD0ABkAAKAAAuAAAFUX5Uar/3//2//+L//b5VQLlQuAAAuUC4AAH20LlVUfbgv//69uC///v//bluU//+uC4BVuW0LgAC4PQuAALq9C4Bq//wLgP/++AuAqvn0C4AAuvALgAC70AuAALaAC0AAALgAAAAAvgAAFVV/VVW//////7/////+FX5VVVQALgAAAAA/VVVQAD///+AAf///8AB9AALwAH0AAvAAvAAC4AH4AALgAvQAAuAH4AAC4AvQBAfgL4B//9C+AH//gLgAFakAB4AoAAAH0L6qqVbl///////6qvm/+a5V9B9B///+H1W/qvof/S5V9B/9L//0Hm0uqvQeLS6q9B4tL//0Li0uVfQtLr6q+T0/////fH6vq+m4fC8C5Pr5vgH5p/v0AH4ARpAAGR/////4L/////waqr6qpAAAfQAAAAC8AAAAALgAABVVuVVUv/////6//////hVW++VUAAL70AAAAufQAAAH19AAAB+H0AkAb0fQHwH9B9AvC/gH5W9v0Af//r5AAv/5ZAAAWlCv/gaqqf//T//+/r9P6r/4H0+AL/gfT4Av+B9P6r/+r0//////T////r9PgH/4L0+AP/gvT5V/+C9f///4L1//////b1V///9+AD9VVb4APwAG+AA/AG/gGr4B/4Av/QH5ABqkAAAC4ACqkALgAP/1q/qk+/f///j19/v6+PX30uC49ffS4Lj199LguP/30uC4//vn5fn6//////X////+9fVX9VX18Af4APXwC/4A9fAvr4D79b5b5P/7+QL9aq/gAL8AGkAALgAAaAAAFVW9VVB//////Wqr///5BVb1VVAf////9Bqv6qqkVVvlVVT//////qr/qr+pAL0AL0AC/qq/0Bv////4v/VVX/67+qqvmlL///9AAvVVb0AC9VVfQAL///9AAaqqqgBqpaqqqb/+///+v/2//v+9vQb0L7h9B+AvuH0L0C64fS+ALr29vlq+v//9L/2//+QapL69qqqkuH2///24ff///rh9+VV+uH30AD64ffQAPr79+AA+v/3+qr5qpL///gAAf//5C/////Qf////9B+VVVX0H/////Qfqqqq9A/////0Bqq+qqSqqv+qqv//////VVVVVVUGqqqqkAv////gC5VVVuAL////4Ab////QAaB9GkAH9H0v0G/qvRv5/kv9Ab74BqQAGQAAAdAAapFW9VD/+///+fr7///59fW5W9D18LgLgPX0vRuA9fv///71/////v/1VVVU//WqqqD69///9PX36qr09ffgAfT19/qq9PX3///09fflVfT/9+VV9L/n///0FUL//+QB4AAtABX1BX5Uv/+b//m//5v/+Bb1RX5Uq/+av/7//9///lf+Rb+UB/9B/+Afn5vm+b5Hr5G+/6v/6q5b////5AuqqqvgC5VVV+AL////4AvqqqvgC5VVV+AL////4Af////QC/////4P/////w/lVVW/D4AAAC8PgAAALw/qqqq/D/////8P6qqqvw+AAAAvD4AAAC8P6qqqvw//////H+qqqr8fgAAALx9AAAAvL0AAAC8vQAAFf34AAC//vQAAL/64AAAGqR9B4BVUH4Lgv/4L09D//2vr6flv///+9B9qvqn5bwR9EP//LX20//99fbn5b319ufQffX25+W99fbn//3+++f//L//19B8a/pLwHwD4AuAfAvQH0B8H4BuGvx+Af0v/GkApBqkAeAAAABW9Uaqqv//6//+v//r1bwC9AuAfGv6S4B9///L6v35W9v//fqv29W9///bgH30G9vVvfqr2//8v/+b//xX+UuAfFb1X0B+///vQH7///9AfALkbhq8AuB9L/wB4CgapAAB8AAAAAH0AAAAAfQAAVVW+VVW//////mqr/+qpAAL/gAAAB//QAAAL/+AAAB+++AAAfn29AAC9fX9AAvh9H9AL4H0H9G+AfQH9/gB9AH6kAH0AGQAAfQAAAAB9AAAAACgAAAAAKAAAAAB9AAAAAH0AAB/////4L/////gFVb5VUAAAfQAAFVV9VVT//////r/////+FVb/1VQAB//gAAAf//gAAH99vgAB/X1vgBv0fRvkb5B9Av29AH0Af1QAfQAFAAAoAAAAAHgAAAAAuAAAFVW9VVS//////b/////5BVb/VVAAB/+AAAAL/9AAAB/+9AAALrn4AAC9uH4AAvS4L4AL4LgL4C+avpb4vm//+b74L//4blAAvQAEAAC4AAAAALgAAAAAeAAAAAAtCQAAAD0fQAAAPRvQAAB9B9Bqqr6r6X/////+Kqv/6qkAA//QAAAL/+AAAB+++AAAb32+AAC9PS9AAvg9H9AL4D0H9G+APQH+/gA9AH+4AD0AGhAAPQAAAAA9AAAAACkAAAHgFVVAAeAv/4AB4H+vwG/+fQfAf/+9B8AW9X0HwAP0fQfAB/h9B8AL/X0HwA//fQfAL//9B8B/5rwH1b7gfAfeueC4B99R4LgH3wHh9AffAebgB+8B69AH/wHrgAL9AZVAAFAAHlVVQAB////QAf///9AH/lVvgC//Qb4Av1/m+QC5Bv/gABAW/+UAar///+n//qq//r+lfhaqH+q/quQf////9Aq6v6qgALg+bgAG+D5/kBvgPhv0v5V+Av79L/4AbmQb+QAVAZAAAAAC0qqqoALT///0B9W+VvR//n0B4H/+fQLgF+R+AuAH4H9C+Qv4f0P9C/5/gb0f/r/QfC/VuuC4f9D19fT70fC64KbS4H/QAtPQb4AC19G/5ALvm/r+Av+/kH8CmWkAGh/////kL/////QvVb1V9C5VvVX0L/////Qv////9C5AfQH0L6q+qvQv////9Bqq/qqgVVW9VVT//////r/////9ABv/5AAAb//4AAL+vb5AG/R8L+S/kHwH/vkAfAG+UAB4ABkC0BVVVAfQv//+B9H///4X5fVVVL/99AAov/32kH0b1ffguAvR9fn0D/X0v/Af/vR/0C//9B/Af+r0L9C/0fS/9PvR9vm459H74H0H0fqAFAfR9UAAB9H///4H0L///gKQFVVUAZAAZAAC4AH9AALgAv5AFuQL75Bv/i9H5C/+vgH9Bub5Ab8C5////gf5v//0C/59VfQP/7wB9B/rvAH0f+F8GvS+4Hx/5LbgfBqaEuB8AB4C4H0AbgLgf//9AuAb//gB4AFVQAHgALgAAuAAuAAC4AC4AH/+qv6pv/////5W9Wr6qQL0ALgAB/gAuAAL/Wr+pB/+///4L//+qvh/5vQAuL7h9AC4+uD0ALii4PQAuALg9AC4AuD5VbgC4P//+ALgv//0AZAVVUAf////4B/////gBb9Vv5AAf9b+AAAb//QAf/////m//////hVv71X9Ab9uBvQb+r5v0H/h/n5AvlW+aVT//////7/////+BVf/1VAAb//5AAb/vr+kb/l9L/7/kD0Bv2QALQAVAZAAoAAC4AH0AALmq/6qB+v///+//1palb/+CkuAF/QfR9AH9C4C4Av9fQH0C/7+Avgf7/9H/S/n/4v/v+fb35774Uf/QKbgAv4AAuAG/kAC4G//5ALi/5v+Auf5Ab8C0ZAAGgOAVVVQB8L///gHw////QfX5VV9v/v///2//////RvX5VV9C9P///0f5v//+B/6lX1ZL//QfW5/7/q+vf/H/7/0+8fVf5BXx9B+CgfH1X0fB8fvvV8Hx/5//wfCpC/5AoAABVAAAHgAABVVuVVQf/////hv////+ABv//kAAb65v5Ab+Lgf+X/guBr+KfR4PRkV9VV9AL//n//+v/+f//4H9QH/lAf6Qv+AH/vX/+Av9v++9L31vn299fX4fS5Q9FB9CQCgACgAApAAoAAC0Vb5VALb///+F+v///5//VX1UG/5v//gB+H///QL9fVV9Av6///0H/////Qv7/VV9H/W///0v9H+q/S70fVV9BLR///0AtH6qvQC0vVV9ALv///+Auv///4CkVVVVAFAAZAAB4ar+qkHi////hvVvluVv/g9C4Bv6r+v6QuX///9C+vVlX0P+4LgLR//lvltL/////4/mr6qqb+AflVQ+4B///ingL6q+AeB9AC4B4LgALgHi9qq9AevS//0Bm0BapAHgVVAQAeH/+bQB8f//5kH11+/bn//7m+9v/r9W/Qb1v//+Qvb//++H+pVVWof////5C/////0f9vVVfS/x9VV9LvH///0V8b//+QHwH0bgAfFfV9UB+////4Hr////gaFVVVUAVVUaFAf//699B///r29BVVUfS0VVVW9VL/////+//////5aW+W+VQZLwH0AD4vVfQAPi/+9AA+L/64AD4vVLhkPi8AvLw+LwV9vD4vr368f7//b/r//6Uf+/6VAAv1lAAABtAAACwAAr/4fVVS//2///1+Vv//+D0H5VVAfqvqqkB//v//wL74ar+AuLgBvQH5tBv0Av71v//n//b///qb4G9+uAfgvX24C9b1uLgfi9bguH9KW9D1vQG/Rfb0Avkv4tABkC/T//r//8P/+v//0b5W0AbQfQLqq9B/ov//0H/xVVVAuvaqqpC1+///4fXr6qri+uuBgeP/64PR4+/nh9HhR9eH0eALh4fB4B9Hi5XgLwFvvkC9AL5/kvgH+Bv34B/gAvqQH0AAef/6///S//r//9BuVFVvQC4AAL0AL6AB9AA/9ubqpH77+u/0eLu65vS4u2rVtf33au/i/+dq6+Lr52rX4UfX+tfkB9f66/gLgVrvaB9AH/0ALgAKlAC9GquqqfQv///8oAVVVVQAALQAAKqq+qqhv/////RVVvlVUH/////Qaqr6qpL/////+qqqqqqoBqqqqkAP////QB+W+W+Br6r6r+b//////W9W+W+kL1b5X5Av////+Bqqqr/oAAAFb0AAAB/+AAAAC/kC/////4P/////w+VVVVvT4AAAB9PlVVVb0//////D+qv6qkPgAvQAA+QC9AAD//////v/////++VVvlVX0AB+AAPQAC9AZ9AAH5C70Aab5Lvlr+L6+///kL/7/6QAL/WlAAAGkAeAAAAAC9VVVVAf////+H/////1vlVVVUL6////wuGqqqqBqqqqpAH////+Aaqqqr4AAAAALgAAAAAuAAAAAC4AAAAALygAAAAvfAAAAB98AAAAH7wAAAAf+AAAAAv0AAAAAuAAALQAAAAAuAAAAAC4AAAAALgBoaqpuAb1//29C+BVvb4vgAB9v75AALm/+QAA+L/QAAH0u+AAAvS69AAH4Ln9AB/QuH5AL0C4L5C+ALgb5vkAuAf65Gr4AbhAv/QAEAAr5AABpBVVVVH9v///9H+////0H59VVvQGX0AC9UALgALj4AuAAuL4C8AH0L4H0AuALgLgH4AEUvQvAAH0+H4AAvR++AAL4C/0AB+AH+AAf0B/+QH9Bv6/kvWv5C/2kf5ABvgB5AAAUeAqqqpC+X///4G/a/q/gC+C4B9ABkLwLwFAAvQ+A+AD+H6T+Qf8v/W/R/0W9BtH7gHwBQufQuAtD4uH0H0fR9vAfS8C/0C8fgH+Afi9Af5B9fgb/5L29b+b++fr/gH6kofkAGbkf///9v2////4vrlVVfgZuAAB+AC4VVH4QLr/+fbkZ//9Uv0H1X0AfgfQfQAZB9B9AAAH0H0ACgfQfQAfR9B9FC9HwH18LguAfXx9D4B9fLgvQH1+9L4Af//i+QA/+pLkABqRkBqqqqb4f///+f1+r6qkbX0LQAAEfQuAAEB9b5VC5H7//9L9fa/r4L59C0LgGXwLQuAZfA9C4C64H0LgfrgeAuC9uC4C4Ln4fQLh+fS8AuL19fgX0+Lm4H/S0ufQf0BCkUAEAFAAGkAB+AAvkAC+QL/kAC+C+v0AC5vgf4ABf4Af5pH/qq//9u///7n+X+q/QG4PQB9ACQ9AH0AGT0AfQAuPSm9QH09f/7QvD0v9tH4PQFT0vQ+AAfb0C+qr4+AL///SkAGqqkH0aqqqpf6////4f/////gblVVX0AZaqofQQC//19LkL6vX0vkuB9fQvm4D19AvbgPX0AUuA9fQAS4D19ALrgfX0Auvq9fQH2//19AuGqqH0H0AAAfQuAAbr9L0AB//geAABqpBoAC0tAH4Fbn5UL6////8L/////wGQLn0vEAAuPR+5Gr+/v35v////H65+vlUHri49AAFufr5VBq////8Lqv//vx+AfX0fH0C4PR8vQvQ+r34L4D/+vS+APqm4fgA9AFQUACkAAAApAAABVX5VUAv////0H/////gfVVVV+B/////4H6qqqvgfQAAB+B/////4G/////QFVW9VZG/+b0G4v/+v2/gVb2//0AB+b/5AAb0uv0AH9C4f5G/Wvgb9/kv+AL9UBvkAGSgAAuAAfkAC4AAv0VblVAbr///9AVv///kQAVblULkAAuAAvkAC4AAflVb5VQav////ARq/6qoGgC9AAAuAfgZAH4H9C9AfQvQH4C9L4AL0fh/Va/i9H////bgL/+q+pAFVABloAAHgAL5AAuAAL9qr+qkH7////QFflvW9EB9C4H25H0LgeL+fqvqgH+////QGn/6r9AEfvQL0B55+AuALni9H0B9uH5uAH20L/0AufQf+AH19G/+Qvbq/r/n1+/kG/lGmkABpLgGqqqAvh///+BvX6qr4AZfQALgAB9AAuBAH1VW4uQf///i/R///5B+H30BQBkffQHgAB99G+AJH32/0C8ff/5ALi9/5GR+Ln5AuL0+fQC5uH19APr4uH5W+/H0P//30aAb/5AAAeAAAFVW9VVR//////X/////9FVb5VVQf////+B/////4FV/lVVS//////r/////+Fb5Zb5QC+C0f5Av9Lm/5b/4uvr++Wm5kLmRv/nlEBv+uf9Av+r4b+SpH/QG+AAf5ABloBVVVVL5f///+b+////8L/1VVbwK/QAAuUB/qqr35C////L+H6qqoL9fQAAAGh9AAAAFH6qqkAef///0D5qqqvgfQAAB+C9VVVX4fv//+fW9v//p9vQAAVb34AAC/+KQAAH/0KQBVa/R+S///9C/f//qQB++VQBABn0AWuGQfSv/4vR9f/6R/n2+9BR/fb25uBp9vL/8BH28f+Qafbx+QC58vD4ALri8L0B9uLwfgH34vAvQufS9p+X29L/i+fbgf5C9keBpACWQAC4AAvQAL0AB/qq/6qhu/////AVq+qqkAAL0BkKQB9ALgvkflVvhvi////QZL////AAFVVV4GgpaHhAuH24eAD4fbi4UfR9uLny9Ly4uffh+Li5+9f0uH77i9C4f+ZLQHgql4BqqqqL5f///9b6+qqr4H7hoAfQFeLgB4EBq+qri5L////b9a+qqpL4H0YAAGQuD0AAAH0fQAApvq+qQH2///+AvWqvqkD4AB9AAfr////i5////+vRVV9VS4AAH0AGAAALQAFAAGgAC5AAfQAH9b///gH+////QGrlVV9AAuVVX0ZC////T5L6qq9H9uVVX0H6////QGb///9AUub1VpC64fgb0fbgvn+B9uAv/QLi4Fv0B9Lm5v5Lwv/Qv9+C/kAb5gGkAAFGQAaBkAvgH4L5Bvm/Qb+Av/kAH+AqkBkGkAAAv0AKQAL/4A/gG+f5Bvm/gb+Aev0AL+AG5AAG4BFqqqpAeL///0C9vqqvQPi4AB9B9LgAH0LwuAAfR+C+qq9PwL///0tAGqqpC0B5VVVL4P///+b2////4LvlVVUAG+qqqkUL////j4G6/q+L4LS9C4L09G4LgGb6v6/QC////+AG+r6vkLXwvQuA+eB+C4H15C9LguH////X0f///+uAVVavn0AAC/9FAAAG/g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apb///i/+////b/2r+q9ufQfgH249b5VvLn7+S/4v/vQL+S/9VVakLn2///4uPb///i49uABuLr25VW4v/b///hv4v//9AVBRVGQC0tC0fQvS0LR+H0LQuB9uAtB4C6kBkCgGQCkABQAVflQeAD///m9QKqqr//gGqqb/+B+quV64H5W5rngGqqb+eAqqqf14G//4fXmFb6W/uu///v/67+/r5/+BW4vRv0L/n4AeAupFUBkH0tC0Lh+C4Lgfb0LgfAuuAtAoBoLQuULQAtC/4vkC6fvm/ib+9eLbevr659Y65//7/7rX7///utvb6+l67/+H4Drav0v0KtC+H7gC0f0ufgPX9L0vR9fR9B+H5tGpLkv64t9uH7/j319uK9PfT70Hw9tLqAeChkKAZAAZAAC4FW5VQLgv//+YuG///626qX9eLb+uu64uv1vm/S69C+r9Lrhv//+uuL+Vb+64b//+brgfqr0euB9VbQW4H//9Af0Kr6gC/goeZAfvX159G4euri9vQHn+C5kAEKkBQKAVVVAB4L///QHg/qq+Gfb+qr4u//qqvi7+/qq+Lv2/7/ku9FuX1S3i////reGvq+pp5v///kHmv7/6QeB9ZvgC9vh5/kP/+Xr/h/5/v+ZLnr6/+S9L+bm/fgeb+BpYAQfkAAFVVVWqS/////9L///q+QG5X0HwAH0LQuAGvq+r6m//////76vqqqvuBuAAC9//////h/////4BX5VVVAAf6qqkAH////wAv/lb+AH5vl/gB+Bv/0Aflb//pT9//q//6W6UBa+ABtApAAAL0H9AAB+QL9AAf0AL9AH9AAL9B/gAAL5v5QAFb79fQAtbqR/QH0UAC+B+AAAG9L0AAAH6+AAAAL/kAAAAf9AAAAG/5AAAG/v+QAG/4b/kG/5AH/5v5AAGv5pAAAAaQAAGQAAAaAuAAAC4C4AAAfgfgAAB/q/qqQL////+B+qv6qkfgAuAAC9AC4AAGgALgAAVVV+VVT//////v/////+VVV+VVUAAC4AAAAALgAAAAAuAAAAAC4AAAAALgAAAAAtAAAB4B4AAGX0LgAAufR+qqm59H///776v///v//656+++vbnn/n259uf9fbX21+19kufXxH/b24fBv6+fh9v+vm9H//29fgfpfaW4C8B9BvQLwH0f1V+AfX9L/0B9KQa5ACgAAAAAaAAoAAV4AH0AC7xqvqoLvL///0+9Vb5VH/9VfVUf/7///659v///7nwVVflpfVVV+QB/////gb/////b/l+V+T/8C4D0KXwH4PQAfALg9AB8AJD0AHwAqvQAeAC/9ABkAFqQFQuAAAAvX+qqql//////hv1qv6pC+AA+ABv9AD4AL70APgAubgA+AAR+ar+qQb+///+G/6r/qlvvQH4AL59APgA+H0A+ABQfQD4AAB8APgAALlV+VVq+v///3/2////K5BVVVVkVtAeEL224B+4f/X4H74f4LgfbwvQJB9aL9VG//6/7+f//mb74W+VAvXgH4AL9eAvgB/14C/Qf/Xgf9C99eB/4GX14LnwAfX79fQB9f/0uBbx/+B9L+Hr0D4vkEuALwAACkAJABAZAkBUtC0HgL75flvUf+f///0f1v//+S/AbgfQf9BuB9C/1v//+mbr///+B+VVVVUL4FVVUB/h///0f+H+q/T64fVVtKbh///0AuH///QC4eQBtBbh+Vb0f+H///R/kKqqoAAAeAAAAAB9AABVVX5VVP/////+v/////4AG+QAAAAfkAUAAL5Ab0AC+AG+AAvlV/gAH///4AAL//9EAAAH+S4AABvkL0AAf4AfgAL+AAvQC/lVa+Af////9Bv/qqb4AVAAALQf////+C/////9G/////gAAH4AAAAAfgAAAAB+AAAAAH4AAAaqvqqQH/////Qf////9AVVvmlQAAB+LQAAAH4/QAAAfh+AAAB+C+AAAH4C4AAAfgGQb/////6//////2/////6L/////0//////hqqv6qpAAAuAAAAAC4AAAAALgAAAAAuAAAAAD4AAAaqv6qkD/////gL////9AAAfkAAAAAuAAAAAC4AAAAALgAAAAAuAAAAAC4AAGqqv6qpv/////+//////7/5qqqpv/7///5r5av+qQfAAfQAB8AC4AAHwAfgAAvQC/kAf/gf/0C//S//gBvUf+vQB8H65uAHxvXh9Afb0eC5B9pB4H4H+QHgLgv8AeAZb+QB4AD+QAHgAKQAAeAAAAABkAAAAFCgABVQtfQAv/n19AC/+v/+pBvX///4B4fm+VQHi4H0ABfWlvVUf/////5v+r///gfQC/4AB4Af/gAHgC//QAfofvvAB/359+Av+vX29L+b0fS9aS9B9H4AGQH0GQAAAPAAaqX///i//v///b/69fl9G9Hg9H0Hwfr6vQfB///9B9H6/v1v5eH0fb/54PR9b/n6+r0H0f///AfAavqkB8AB9AAH0ar+qQfp///9B/2q+qRv+AD0AP+VVvqpuQv///8QC////wAAAtAAaqQH4AC//q/6qmvn////B8GvqqkHwC4CkAfAvQLgG9H5Vvi/+v///W/m//++B8BVUR4HwKKWhAfB9teAB+n218UH/vbX2m/m4tffvkfS19+kH8LX7wAvQtf+AB0Bgahv/9v//X//7//+FflFblQq+pq/pC//2//4FvlFblR//+///r/////+FVvr9VQBb4L+QBv/6b/kv+b/2/66QauRrhqqqqqUH////9AGqqq/0AAABb9AAFWv+QAC//6QAAL/pAAAAAACkABVVVflVP/////+r6v///ofBX1uZB8eb/m4Hx5v+bgfXrl+uL//ur/4v/////QfVVvVUB8f///4Hy////0fLm5ufR++fW59H/6//72/vqqrvfkuABq9UC4AH/0AGQAGpABQGQAAAeAuAAAC8C4AAALgLgAAB+qvqqQL/////R/////5L0AuAAB+AC4AAL0ALgAApABuQAAH////9Av////4AVWvlVAAAC4AAAAALgAAAAAuAAAVVW9VVb/////+v/////5//////r//////vqq+qr+8AH4AL7wAfgAvvVW+VW+//////7//////vVV+VX+8AH4AL7wAfgAvvlW+VX+//////3/////+FVV+VVQAAH4AAAAAfgAAAAB+AAAAAH0AAAAALQAAAAC0AAAVVflVQL/////gv/////S5VflW9LgA9AH0uAD0AfS+qv6q9L/////0vqr6qvS4APQB9LgA9AH0vqr+qvS/////8Bqq+qqUAAD0AB4AAPQALgAA+VW+AAC///kAABv/5B/////0L/////QvVb5W9C+qvqr0L/////Qvqr6q9C9VvlX0L/////Qb////5Fqqqqql//////+v6/qqqguC9AHgC4H9C+ALgH+vkAuAH/4AC4am/kAL7+B/5Av/kBv+B6UAAW0AAApAAAAAH4AAYaqv6qr2/////7rq+qqpuuH0AAB64v//+Rbn///9Auvm+VQH60H0AL/mVvVV/+v///9X6////gfQB/0AC8AL/gALgB+vgC9Bvkvgfhv5Avn9L+AAv6QuQAAaAAAeAAAAVW9VVab/////+/////6/15AAAH/X1RqoL9v/r/4X2/+uvgfvvS0uB+54LS6/7r1tLv/v/+0uV9v/rS4HwL0tLguA/i0uD4L/bS4fR+utLn4bh+5uvS9C//5kKQFf/QAAfQAAAAC9AAAWqv6qlL/////+///////9VVVVf/wAAAA//AAAAD/8AAAAP/0AAAB///////////////6qqqq//AAAAD/8AAAAP/wAAAA//QAAAH/+qqqqv//////+aqqqqqm//////v//////aqq+qqkAAL0AAAAAvQAACqr+qpAf////9C+qqqv0L0AAAvQvQAAB9C9AAAH0L6qqq/Qv////9C+qqqv0L0AAAfQvQAAB9C9AAAH0L5VVVvQv////9B/////gAAB4AAAFVblVQB/////gL/////QuVVVV9C/////0L/////QuVVVV9C/////0H////+AFVVVVUGqqqqqkf/////gVVb5VVBqqvqqQL/////Qaqv6qoFVVvVVU//////7//////gAKAGQAKB9A9AB9H0L1VX0fR///fR9b//59H2+FAH0fvhpAfR+kH5B9H0AG4CgfQAG0BVpVVWQL////4B/////0H1vW5fQeB4Lh9B4HguH0HgeC4fRvW9bl+f/////+//////4pAKQAAC4B+VVUH0L///4Pi////gufh+W9Al4H4L0BpAv19AbgH/lQC9G+f5Avm/gf+b5v4Ab/qX5VVaob////5B/////0H1vW5fQfR4Lh9B9HguH0H1vW5fW//////7/////+AAB4AAAVVb1VVL/////9v/////0VVb1VVAaq/6qAB////9AL5VVb0AvqqqvQC////9AL1VVX0AvVVVfQC////9AL1VVX0AvlVVvQC////9ALlVVX0FuVVVfk//////6//////gC0AVVUALgL//4AuAv//wG4C5Vvb//rgB9//++VbwX5S///AvgL//8D/guVbwf/S4AfC//bgB8f++v//3756///vbhblW+kuAuAHwC4C4AfALgLlW8AuAv//wC0Bv/+AGQAAAAAACkAAGqqvqqpv/////5qqr6qqQaqv6qQC////+ALlVVW4AvqqqvgC+qqquALqqqq4Av////gC5VVVuAL////4AuqqqrgX5VVVvW//////mr/6//qFr+C/6S/+gBr/r6QAAG+f/////6//////mqv+qqpAAfkAAAAC9AAAAAfgAAAAC+AAAAAv///5AH////0B/6qqvgf9AAB+H/0AAH4v/QAAfi59AAB+BH0AAH4AfQAAfgB9AAB+AH6qqr4Af////QAv///5AAAACkAaqqALgC//5VvVFvpb//+B9A///4LgD4AAAuUPQAAH/09AAAv/j0AAH9uPQAAvy49AAC/Lj0AAG8ufQAAHy59AAAfLnwAAB8uuAAAH774AAAP//QAAAar4AAAAAfQAAAVVADwAL/+AfQAv/+r+qlblf///guAa+qlH0AH0AAfVVvVVC/////+f/////7+fR9VUP59L1VAvn0v//kufS///S59FVb4Ln0ABvQufRVb0C59f/+AL/0r/+Qf+AFv/QFQAAW9AAAAKABVVQB9AL/+Vb5Ub/6///4H0L///wuAuH0uC4C0fS0f5Ll9VC/9v//4fr2///2+PbvQuP49uuC4vj219fQuPfS64C499H/QLj70P9AufuC/4C//5v/5G//v5b4AB69ALgAAAaAAFVQB9AC//qr6qW/r///+C4KvqukLgB9C0B9ALwfQH0B/m+Av9bv/+H/69f1+/r/R+B6+eUHgBR54VfVUHnv///4ee////h54AfQAHrgB9AAf+AH0AAqkAfQAAAAAoAAAAABoACqqQL0Af/+v//QW9W//+Bb1LQC4L/9uqrga+m//+AHlLVW4Gv9uqrh//m//+GpVFqqUb/////q//////hW/lVVVAf+qqpAb////4L/5VVbg+vVVVuAB////4AC////QAGQAVQABuQL/gBv/l/+AL//bm9Qutu9H/S5676v4v//v//T//9eW9H7m19vgfbbW/5R8f+v//ngaWpaqaWqqqqn//////2q/qqqpAb+qqqRr////9P/1VVW4ZvqqqvgB////9AaQACgAB+AAfQAC4AB9AGv5ar6pv/6///9Vvfm+bwC59H0fAfT4fR8C4P///wvg////H/n5fW9///R9H//r+H0fp9H+vr8H0L///wfQVb5VB9AAfQAH0AB9AAPQAH0AAsAAPQAAqqkVUAH//n/4B/r/v/wb4L+V+L/6/9H0/m/n5uBvX9L/0AvvQL+AB/+q/+Qb/////r+VVVW//lVVVWpv////+S/////4AaV+WUAC4C4fQAvgLh/gL4V+Bvi+C/4BvWgH/QBpBkBVVVQLgv///gfS///+a+lVVVS//b//5Gr6///4AfblVbgC4vqq+Afh///0C/VqqpQv////+L/////9+9vR9H1Xx+r6vQfH///9B8fq+r0Hx9H0fQfH6vq9B8P///0HgaqqpAAAeAAAFVW+VVW//////6/////+CR+W+GQeC//kuB4b//i4H2+Vvbgf////+Aqq/6qkBVX5VVAv////+X/////9fRuQVH19H0G0PX1/q/g9fX///T19FVVuvX0AAB/9fAAACvgAAAFapAaqr//0C////qAGqr5QAAAAfQAAAAB9AABqqv+qqn/////+FVb/lVUAAv/QAAAL//QAAC++/QAAvn1/QAL4fR/gG+B9Bvl/gH0Bvr0AfQAuVAB9AAQAAD0AAAAAKAAAAWpAKQAv/0B9AC/5AH0AFfBqvqkB9L///2r6/r6vv//4fR9r+vh9Hwf4uH0fC/24fR8f/7h9Hy//+H0ffvr5fm+59L///6Xwf//+AfAAfQAB8AB9AAHwAH0AAfAAfQAAkAApABWqBVVQv/5///i/+X///RbgfVW9AuB4AH1r+rgAfb//uAB9a/m4AH0D9H0AfQf4fqr9C/5///gf/1aalC/7RkeAf+Efi9C+4C9C9LbgfgH4UuH5AL0C5vQALgLn0AAeAZZAAAQAWQaQAGr/C//gv/kv/+Br4H5H0ALh/VuQVub///j//6qqvav6aqq9B/S///0L+GqqvQ/+VVW9H+////0v5ar6pL/gBbQQ+uKufbSi5+4Z+ALrngb9Au9fr+4C7gv+XwGQAFAFAAB5AAAFVb5VVC/////9f/////19FkGluH1vgv/4L/5Bb/1/5FVW/j+q///+f/////4W9R+AAALgH5VUAuAf//gC4Aqq+ALgAAC4BvpAALi//4FAuL/qR+r0FQAG/+AAAABqkAAAeAAAFVW9VVR//////W/////5AH4AfQBVflW+Vf//////qqqqqqoGqqqqkAv////QC+VVW9ALgAAD0AvVVVvQC////9AGr+vqgAAfR9ALAG4H0B9a/QP6vr/kAv/5ukAAapQAAHkAABqqvqqof/////0avqq+pFV+Vb5V//////+qqqqqqgVVVVVQH/////Qfqr6q9B+qvqr0H6r/q/QfVb5W9B/////0Bqq+qpAv////+Sqq/6qpVVW+VVX//////6qqqqqqB4AC0AAH0APgAAuQB9AAH//7//of/////y+9b6v1frgfQuC9uD4C4Li4fQLgZLgUAuAAuAAC4AC4AALgALgAAuAAuAAC4AC4AALgALgAAuAAuAAC4AC4BqvgALgL/+AAeAGqgAGQAHQAEtFVuVR21////nrrqv6peu5q/qQu7r///RrpVflUVuf///6//6qqqq/6VVVUC+C///gL+Pqq+B/9+qr4L/7///h/6vqq+LrQ///49tD5VbhS0PQFuALQ9C/4AtC0G+QVVVVqvb/////9v///6pQVb+UAQAG+QBrgC/lVv9Af///6QBqr/5ZAABv5B+AGvpAX+C//r//9f///qq8VVX0UGgLQfS4AC9B9L4AfgH0L4H9AfQb4vQq9Ab30C/0AbVAGqAAUAGgHwAAZfQfRaC5/p+v9Ln/7/6QufVflGi5+q9Aff//76r///5f//qqvgblUBv+a+AAKv//mgAFv+kfgG/+lW/g//////iqqvlVuAbQ9LkAb9H0v5H+avQv9uR/9AL4QBqgAFAC4AAAAAfgaqqkH9C///h/QGr+pL0KQLwC+G9AvAL//gC8Av/4ALwAW+QAvAAfkAC8AH5AALwAvqkAvAH//gC8ALqpALwAAAUAvAAAb0C8AAb/QLwBv/mq/qr+kf///uQAqqqoApAFAAAL4C4AAB/QfgAAf0C//+S+Gv///vh/5VW//v/QAH//+UAAfa/gFAB8L4AuAHx+QB+Aff6qS8B///9L0H7+pQfgvAAAAuC8ABpBULwGv0AA/b/5Bpb7/5AH//alAAb/kAZAGRQAC4AefkAvQC9vgH4ULwaBuX1vqpL1////4/v7/6pS/9FfQABvgB+apC4Cr//4vVf/6pH/+puBgf+kC9vQVQAH74AAaAf+ZAb9W/h4r/r/+Hr+S/m+uqQGUC/0AAAAC+AGQB5AAB+Af/+QL0C//9B9AflfgLhX9B9B9f/lb1L7////5v/////0b5vW5fQvR8Lh9H0HwuH0vZfr+vX/+///9f+r6qqgVAfAAGgAW8AAfBb/wAB9v+vlVfr6R///9VABv/+QBkGQAAALgvqqQC9C//+Afgfqr4C9V/qvgfX2qr9C+/VVb5L/////+W+av+qkLgBvkWB9Bv/W9P6rq//h//Vv/8H+lv270FAL5f7QAbpb/uBr9G++4v+q/b266S+v+HxAGR/gKH/////4v/////y5b5b1vLgfQuB8uB9C9Hy+v////L/////8FX5VVVQAv6qqpAL////4C/qqqvhv0AAC9f9pAAfi+X+QC9GkH+QvgAAG/b5AAAG//QBqqv/kAH///kAAb/qUAAB/////0L/////gvm9bluC4LguC4LguC4Lgvr+v6+B/////4CqqqqqQVVVVVVH/////9f/////0VVX1VVALQflVQA9B//+AD0H//4APQfVVAA9B9AABb5b5VVf//////v/////4f////+C/////9LluW5X0vr+v6vS/////9Bqvr6qQVV9fQAH//1//+f//X//4VV9flVWqr1+VUf//X//4qq9f//QAH19AAqqvX6qn//9f//2qr1/qqAAfX0AAAB9PQAAADgtAAAGQAGQAAvQB9ABW+Vb1Vv/////5v////+hVVvVVQL/////Qf////5AAAfQAAaqq+qqm//////mqqvqqpWqq+qqm//////mqq/6qpAAb/kAAAG9v5ABb+Qf+kv/gAb/++kAABvgAZAGQAAH4AvgAC/VBvkBvm9Fv4v5vi5f79b4L9b1S/q/9FAL/+r0AFVVVWUC//2//4b//r//0ZVuGVfS4C4tB9H0Li4H0GpuBqfQb64H99L+bm/X2+l+vpvWX/4W/9AG+QCqQZCgAAAC4fqqqpHi////8fblb1b3//UeUfb//1+18B9bn7nxr5fuffL/9u4t8a+QXgXwHwKuC/FvV+4f+///nn/2v7+f/vAufh/58H29H5HwvGQeBfH4Av5v8uAC/i/hkABUBUv//r//m//+///X5W5/l9H+bi/n0H+uG/vW/m5/p9v6br6bkfqr6q9B+VvlX0H6q+qvQfqr6q9Aq/qv6gL/////gqvqr+qFW+Vb5V//////9WvlW/pWv9AG/5/6QABr6pAAAAGgABoAAAAAHwAGAaq/qq9C/////0Gqv6v9AAAfR/gGqq+r+p//////6qqv/qqQAF/0AAABv5AUAFv5Ab4G/5Fv/Q//q/+lCp//5QaAC6UAB8ALgAALgAvVVW+AC////kAC///5C///v/+L//+//9G5fhVfgL79Lm9Avr0v/gC+vQv9AL79b/9AuX7/b9b///kH9/++Vbmhar6/+AB///6WgG/r+R/Qb9L+v0L+Vv/5AuW/5/QBW/vhvgb/5uAv2/5C4AbmkAGQAFAABoAAAAAL0AAGqq/qqp//////7+qv6qvvgC/kA++Af/0D74L+v5Pvm/Qb9++vkoL375kH0FPvgAvQA++AH+AD74B//QPvgf2/k++b9B/n76+QBufvmQAB+++AAAL/60AAAaqAAAaQAAFVW+VVS//////r/////+Bv5Vb9Av+qq/9C///+r+FVVVVW4L////1R/////gH5VVVuAf6qqr4B/////gH5VVVuAf////4B/////gH0AAAuAfQAGW4B9AAf/gC0ABv9AapCqqpH/4v//4fri+qvh9eLgAuH14uAC4fri4ALh/+LkAuH74v//4fXi///h9eLlVuH24uAC4f/i4ALh/+LgAuH24vqr4fXi///h8eGqqpLh4AAAAubqqqqr7+v///vflqqqpAALXgBUqq+vWvn//6//5aqvr6loFa+vQH7//6+qv/6vn//0VVpWqlAv////kC/////QPlVVV9A/////0D/////QPlVVW9A/////0D+qqq/QPgAAB9A+AAFb0C4AB//QLgAC/4BVUB4AAf/gLwAC/+B+GgLm4PwfQuHi9AuC5ufgB9L/6+Wr4v/r///65uv6pbrh4VAAaubiqqqS/+f//+L/5+qr4ubn0ALi4efAAuLh58AC4uHn0ALj1uf6q+Pv5///45uRqqpAVVBR4AC/4LbgAf/h9uAB9uL29VH24v//9frn///l/+vW5UH/+4LgAfb/QuAB9uUC4AH64av6of/i///x++Gr+pH24ALgAfbgAuAB8uAC4ALi4ALgAubmq/qn6+v///rb1qqqpApAGQAAL1keAKR+Lh4b9b0fr7/i/r/v/kL///+QZalW/gC4aqpvlvn//1//9flfiqqR+q+ZAAH//64Bpflfrmv1+V+v/9H//6/pVfqvrkB99AuuAL31r6+q+fX/X//koGkGqlAVQH6UAL/gv/4B/+Aa/0H64VVVAfbn/9AR+uL/4Ln/4ALh+f/lUvb19uv6++H26/r/0frguv+B/+C6/gH/4Lr+Afbh9u+B9uLi69Ly5+Ln4uLrwuL25v9W4L/v/X/ga9vgL9AAAAVCgYC/h4fS0f/X18eB99br25H32///4ffWr6qR/9VvVVH/7///+ffa/r+l99L5b0H32///5f//6r/9/+qQH2n30fqvkefS///h49FVVuLj1qqC4ufb/+bT79VV/9OagAB/gAABpAAAABv+QAABv//kAG/5Bv+S/5QBb/r/////+F////5UBVb1VQAAAfQAAv/////n//////lVVvlVUAAB9AAAG////gAv////QD5VVW9APQAAD0A+VVVfQC////9AL////0AGQAAAAC+AAAAAv////+b/////5ptLn19Br+/vr6r/////+F+bn19Qr+/vr6W/////9FvVVV9QH/+ar6Qvr6///b4fXm+W/19tH0Gb/S5flAb4L//5r+Aar6b+QAAfQVQAAApAAC5VVAAAf//9AAH///0AB/VW+AAf0Af0Ab+VW+VC/////9P/////4b0B9AbgfQD0AuB9AfQG4H/////gf////9B+qqqqQH0AAAAofQAAAHx9AAAAvH+VVVb4L/////QG////kALQAHgAA+AAvAGr+qr+p//////5q+qqvqQD0ZC4AALS9HgAAEH4FABVVb1VU//////7//////lflVVVUAuAAAAAC4AAAAALgAAAAAuAAAAAC4AAAAAL6qqqkAv////gBv///9AApACgAAH0AfQC/////+b/////+Vb5VvlUAPQB9AABoCSgAALgfQBQB9B9BvQfgH0f5C9Afb+Av0B/+QL/Qb+QAu9f/gAUC6+9AHwLWX0AfAtAfQB8C0B+VbwLQD//+AtAG//gAZAAZABW5VW5Uv////////////1W9VW9VAGQoGQAFVb5VUAv////gH/////QflX1W9B9AfQH0b6q+qvn//////6qr//qqAAb/5AAAG+b5AAG/gb+QG/0AH/l/5AAG/i5AAABpACgAZAAAfQC4AG/////5v/////4VflW5VAAtAHgAGqqqqqm//////r6qvqq+uAB8AC65qr6qrRf////UAVv/5UAAG//kAAB/vb0ABvl9b5Bv4H0L+f5AfQH+pAB9ABkAACgAAAB4AC0AFb1VflS//////n/////+Fb1VflQFuVVtUL/////5v/////65VX1VfrgAfQB9WkB8AWQL0LgH0Ab0/R+AAbX+bkAAF+/9AAAfl/gAAb5B/kBv+ABv6f+QAAb+qQAAAG4AKQAoABV+VX1Uv/////6v////+gG9Ab0AAuQH1AAL0QvqqB9Ln//9fm++Vb2//r0AfWv1+kB9B+GrwH0fgAfgfW+vQuB9f/4B9H1qVACkfABaQAC4a/+Blfi/+kL/9GlAAb/gABkAKQAFblVuVG/////+L/////4ebgpuAC+ZX5lQC+v///gC6///+BVR+WVQf9L1tABr1//+pAPX///4A9FV+VAD1VX5VAPb///9B+qr/qkf9AH0AH/+laVVvW////9kBv///wAsAHgAFX1VuVT//////r/////+BX1VuVAULQC1QC5+APbgH/0B9fgb9AH0eG/2q/7+vvr///5V+Vb5VQf9AvwAH/0H/gC+bQvvQPktH1+QoH1uB+QWvv0C+S//5AC+G9uQAC0AGQBoABVuVX1Vv/////+//////gFuVb1ACr+qvqAf////9B+b1+b0H0eC0fQfW5fl9B/////0C////+AAb+qqpAb////4f/qqq/S+qQAb4BQvkb+AFVv//QC///+QAL//pQAAACkAKABqvqq+qb//////Vb5VvlVqvqq+qb//////uaqqqm91////bhVVVVVZf/////5q//+q+ha//gWkf+q/r/RqW+//kBr+r+uAf6a/19AVr+fS9Gv6q9G9vpH/gClUAaoAAAC0ABoAavqqr6n//////2r6vq+pqvq+r6r//////2qv6q6pBv6WvUAGr/+m4Ba+lQL4v/qqr/6vqqqpbxqqqqqpH/////gvlb5V+C+qvqr4L/////gvlb5V+B/////4H/////QAHgAoAGqvqr6pv/////9Vb5W++RQaVW64eb////59v////n72qq4Uf/v/7i0a+65efVb77p64v/v/7/h++5br9C376uvlfff/5+t5965L27rn7l//9tf//v6n0ar4vgFAAeApAGgAKABqvqq+qf/////+qr7qvqkaueG60D/4tubQfvn///R9uf//9H65W5VUf/////5+v////n25vVb0frr5tv1///n7/n66vfuZeLhu9oC4ub775Lm/+vb9+/qf9H6m5AvgFAAB4AAAAAH6qqQAAf//+AAC9VVQGqv+qqkf/////i5X1VV+L6v7+H0v//6puC9X1ULgLgP6q+AuAv//kC4AVVUALgqqpAAuH//4BS4fVbgffS4AuB+9vgC+r/r4AL/+pqAAGqQAAeQAAAAB+qqkAAH///gFVvlVVB/////+L+/6qv4uB9VULi+r//guL//qqbguR+qW4C4H///QLgG59UAuALX0QC54tfXgLr219vB9frX24H0utffQvq/+++n6/////vVVVVVVAGQAAAAAuAAAAAW5S//+L//r//5//+VvlX664B9AfbrgHwB9uuAfAH264B8AfbrgHwB9uuAfAH//4B8AP//gHwAa+pAfAAC5oB8AALn0H0AV//qvqb/////+v6l/qqlVACkAAAUAAKAAH0AB9AAfQFb1UC+q///0P/////h+uuH0uLi64fS4+bbh9Lj+UuH0uF8C4fS4HwLm9bgfAv//+B8Br/+kHwAB9KAfWQH0+B+9AfS4H/lW+v0f6////h+b/6luBQVUABoAAH0AAAaqvqqQH/////Afqv6q9B4AfQH0HgC9AfQf////9B/////gBVW+W+BVVb5X+P/////9v/+qqr8Wqqqlah/////0L//v+/QuG0Lh9C4LQtH0bl+X5fX////////////+AZABoAAW1AHwAH/+a/pAf/5//4AW5RfrwFv+q9fF//6/196r5H/37mvS/mb9f9GkAfgalblVZAv////QH+r+q9AfVblW0B/q/6/QC////9ABVblb0Gqq/r/gf///+vQVVVUAYAAHwtAAaqvX6qm//9f//RVb1+VUaq/X+qhv/9f/+BVX19VUv//X//6//9f//gAGq5AABVa+lVAL////9B+qvqr0H0B9AfQf+v+r9Av////0AVW+VvSqqv///f///+q/aVVVAB8AAHgAAAAAvAAAAAH4AAAGqv6qkB/////0H+/r+/QfS4Ph9B9Lg+H0H0uD4fQfS4Ph9B9Lg+H0H0uD4fQfS4Ph9B9Lg+H0H0uD4fQfS4Ph9B9Lg+H0b5vX5vm//////r/////+AaBVVVAC9f//+Avh///4L4BVVVR+QAAAAHlQFVVQAfb///4C5////wvRVVvlH9AAB9B/wAAH0P/AAAfQq8AAB9AHwAAH0AfAAAfQB8AAB9AHwAVX0AfAH//QB8AL/4AGgAFVAALWgAVQB9fVL/gfi/+v+X4f/5VQ+S5AAACkfQAAAAb+qq/+C6////4fW+pW5C8C0AHgv2vqQeD/v//R4F9r6pHgHwLQAeAfAtAB4B8C0UHgHwLrgeAfAv+m4B4C/X/gHgGkL9AAAGgAAAAAfQAAFVW+VVS//////m/////9AAL+AAAAA/8AJAAL70G9AB+bh/gAf0vv4AH9B/9AB/gC+QAf+AC9AL+4AH9AubgAL9BQuAUL+AC9r0H+AL//QG8Av+kABAB+QAAAABkAZAAFblS54B///rn4G//5uH0ALgC4Gaq/qv6p//////5Vb1W+VRVvVX1kf///vbhr/qp+9AH4GS/wB+l9L+Bv7/gf1f/b9B+eq9b5f54H7mr/7gf9G+b+BqQfgf0AAAkAaBqqpFC0f//9tLgr+qn0uAf6pPS4b//49Li/lvT0uFfr4LS4Fv+QGvi//mgf9KqQfQqQaqq/qqm//////mqv/qqpAG+uQuAB/hub0Bv4B/9Av/hR/kC5vvRv6VB/5Av+AH5AAW3//////2qr6vqpGq/r+qQfq+r6+B+r6vr4C+v6qqQL1/qqqi+vqqqlvn+qqqRlr5VVuAfb6qr4H4uVVbhvR/+q+P9BvqqQr1v//+Aff/5v4B9qv7+AH1W//6Uff/6//gpupBapC////9Af////4B+VVVfgH0AQAuAfQLgC4B9AuALgH0C4AuAfQLgC4B9A+oLgH0H/wuAfQf/C4B9C+8LgHgPrweAFC9fAQAAfh8AKAL9HwB8G/QfQL2/kB/r//0AH//35AAGqpAAAaAAQApB9ALQD4H4B9AH4Lkbka/////l//////71VVVVvvVVVVW5+////7ib6qq/lAuAUB9AC4HgH0ALguAfQAuH+R9AC4v+H0AGX64KaAG/bgB8W/0uVbr/5B//9vlABqqQCgAAAAAvqlqqkH//b//0vW4b5vX5fgfR9v//n5bwv/+vb+C5560ukLnrn20Av/+fvlC//6//+Lnn/r+kuuvoLQC//5q+pLr7r//4teeav6Xwl4AtAuBrgC0C0L+ALQGAGQAZAALQBValq/pv//X//6+qkFflLlVQa/pv//n//3+/pFflfS0Aq+C4LQC/0fQtAaqW+WlX//////qqqqqqpCqqqqqAKqqqqkAqqqqqgCqqqqpAf////4C+qqqr0L6qqq/Qaqqqq4BpAFVVQH5H///4L9f///wL4VvVvALgC4B9VEALgH7+AB9Avv4AfhW4bgH9f/guB/R/5C4HkBZQLgG//6QuAf//+C4R+qr4LnnwALgu+eAAuC/x4AC4L9H1Vfgvgf//+B4Bv//0tACgAAC9AfqqQH9C///QH4vqr4AGn5AvQVR////7/b/////9b5VVVH0LhVVAfQuf/9B9C6//0H0LrkfQfQuuB9B9m25r0H//br+Qf+9uWWh/ry4AfH9uL1X8PX0f//gkfAv/4HgBoAeAfgH4C4AvgLgfgAuVvm+UAV////2kGq/6qv0AB9ABvgAH0AAuBq/6pC4L///0LgVb5VAuAAfQAC4FV+VULr////wv////+C/kB9AAL9AH0AAvQAfQAC0AB9AAAAACkACkAeALQf0W9V+Uf3////wbavqvqAEB9V9BVAG//0L4BWvpQvwf///gfB9b1vR8H6vq9Hwb///gfAVb1VB8L///+Hxv///4fZVb1VB/6///9H/b///kf5Vb1VB+f///+Dk////4AAGgAABVVvVVUf/////5qqqqqqQaqqqqQC+qqq9AGqqqqkBVVVVVUv/////76qqqqr/b///+upq/+qmkVr/0GkH+q/7/QVq+v/kAv6r/vQCqr69vQa/vv0vl6Uv+AfgABqgAVC////+AP////9B+VflX0r6q+qvr//////2+qvqr5H0B9AfQf6r+q9Av////0BVVVVVAGqqqqoA/////0H6qqqvQfQGQA9B9AvQD0D0L6pKAKG+f+kBa/gb/5v/0AFv5/lAAAbhVVAKAAf/9B8AC//0H0ALkbQf6puFtB//6560H6qbnrQfQAuetB9VC561v/9Lrrr//4uuuuVbi6664AuLrbbgC4a9ZuALgH5C4AuAv9LgC4L39uVbh9G6//+PgBX//koAAAAAAAAAAGVGqp/9tpv/3/6265bFVLWrWuVW+Ztq////62rqvv6batR8tAtq3ny4C2refrgLat5/+Atq3n64C7refHhnup58PbF5XnwtsL4efq6x61+/7/bX7/5f64L+kAvqAFQABtb/5v//h//3///LlffVV8uB9+qry6n3///LrffVV8ut9///y633//+LrfX6qUut8f//6633///rrfuvvuu5/n265rhZubbgfgbl4uC/m5fS4ufqX4Ln0fW+q9+AVvn/2gAC0GpAAAGQAAAAAuAAAL////+B/////9BVVuVVQAAC4AAGqqv6qpv/////9qq/r6qgAD0fQAApPR9tAH19H24AvH0fX0H4fR9LgvS8H0vX4fgfR+vS9B9C5ofqv0GQH5v+AAAeRqkAAALQBkAAAtAHgAGr+kuVQv//n//hV+Vf//VX5W5bm////guGv/7+D0Fuub8fQq66/19Hrrvbbgeuu4uuC226x/0PfbrC+A59tsL4Cbi1R/gB9LQf/gbm9b5vi9/7+QvmRpbgAuAaAApAAB8AH4AGv6Qv4Af/+L70AW9R+L0AHwLlf0Wvq9uf3///r4f2r6q+aaKfC/W8B99blvQH3+Vv1off5v5bh+9L5b9H/wFa+Qf/Rr/gC6+b+kALi//6qp9Bv///2gAFqqpABkAAAAALgaqqhq/q///b//1vW9avpC4H0VuQLQfb//19V9v///b/gVuW4apBi4GVaUPbkv//h9v6///X2/rgB9frkuAH1/+C/q/X/4L//4vv0FVVS4v6qqqfQb///+9AGqqqkL////4B/////0H6qqqvQfQAAB9B9AAAH0H+qqqvQf////9Aqqv6qgAEB9AAACkD0AAAPQPqqkB9A///gH0D//+AvQPVVQD/Q9AAAf/X0AAC5//QAAvRv/6qr4Ab////QAFaqpBVQChQAv/gfbkD/+B9fgPV4H0aQ8HmvqqT0ev///Pq5v6qkv/guAABb1C+qpEeAP//05+l/1fXn/r/S4efVuubh54H1+9HnluC/gev/0L9B///B/5L/r0v75+Q+b5H9QCk+AGgAAAoAAGqkL6qQv/h///S5uL6r4LS6/QfQtL//X4C6/5/vQL/5B/0Ab+Rr/kBbh/+v9eub+Qf56/6pVqXr/v//0euV///R64H0B9HrmfQH0fv+9AfS//n6q9P+Qf//0pQAaqpAv+H//9C/8v6v0PXy5Vbg9PH//9D08KqqgPX1VRVQv/v+v/Rv6665tFtLnrm160v+v/Xr5qqqkev1V9VR61v///nrS///6etQL/QB6/R//QH/5vv/gv5b59v25C5D0fgAFAKAVAAC4AAABVb1VAAf////QC////9ALlVVX0AvqqqvQC////9ALlVVX6gvqqqv/C/////4LlVVb+AuVVVvgv////9C//+//0BVQX+fQAAG/R9AAb/kH0Bv+UavQf6QC/9ApAAGqQAKAAGQAB4AAtABblVb5Vf//////v+qv+qouAAfQAC6kB9AAffX///699v///776b5VVv/9fQABq+S/qqQD0L//+APqVVf1q/9AC9P/+mUvgqvQv/4AA9Bv/5AD0AGv+ALQAAb4ALgC1kBq/qbr0P//+uL0av6m4aBVuVblUv/////6//////hflVblkr//5ubS///259C+ZVH/gL24Af9A/v6l/gC///T9KBW5Uv08Vb6r/n7///+vvar6/l/8ALi4B/gAZFABoH/////4v/////i9VVVVULhVVVVAuf///9C5v///kLgAAAAAuVVVVVC/////+L/////4ub29VVC4uH4B9Li4L1v0uLgf/5H0uAv+AfS4Av0C8L2pv0Pgv/gv59C/5Af5QGkAAbmQAAAWkvkaqv/hvl///5AfSqvVAAUAC4AAAAALgAAAAAuAAVUVW5VS/n////r+v////B4VW5VQHgALgAAeAAuAAB4AC4AAHwALgAAvQAuAAL+QB4AC+vpVVVPhv///+pAav//4UACkHgH4APQfQb4V+W+Ub2////wKL///+AAB9B9AAAD0H0GpAPQfQ/4B9B9Cv2////gff////B9W+W+UHwLgH0AfC9AfQB9fgB9AH25AH0B/5QAFAb/+qqqq9b////7gFaqqpZAAB0AC+QALgAH/RW+VQG+f///gBl///+AAH1VW4AAeAALhqh9VVuL/X///4a9f///gD19VVuAPXgAC4A9eAALgD19VVuAPX///4B+f///Qf+VVVUH6/pVVVuS////5kBa///hQAtAKAfgC4B9AvgH4LkAvb///6AV////4ABVb5VQABQeAAakeB4Hi/24HguGvbgeC4B9vW9bgH2///+AfX///4B9BW5VAH0AfgAAvQH9AAH/UvQAB/v7+qqb0v///+ZAaqqqkpGqqqoH5v///0L+v+r/AH0fgf0AFBvr+QAAv///gUH///+L9fV9W4/5+r6vhvn///+Aufm+W4C5+b5bgLn///+Aufq/r4C59H0bgLn0Pb+C/uApv0vv5VWun5v/////Qb///+AACgBkBUAfQLgL0F+W+Uf2////4b7////gZFW+VUAAb//+AUC///9L9L1Vb0/4v///Rfi+qq9AuL5Vb0C4v///QLi9VW9AuL6qv0C9v///Qf5VVVUH/+qqqk/W////60Bq//+S//+v/4f/////0aq+v6/QZC4tC8C4Li0fgPguLR9B+X59LgH///1+Af///X4AVv59L0AC/i0fgAv+LQfQH74tA+B+bi0C8f0uLQL39C4tAv/Vfi6/6l/+Lv/QH/0takAGpBkAAAeABVVBW9Uv/9f//6//1///rlvB9V5uD4D4Hi4fQLwuLi9BfX1uLgv///5+C////i9BVVVuH4Gqqm4L0v//bgPi+q+uAvLgC64B8uALrgLy5V+uq+L//66/kf//bhUAFVQdAAFVVAKQD//9AuAP//6r+pF3Vf//0HdRrqqX//gtHgv//H0uC7e8fS4Lt72/v0u3vfv/27e+4vrr5//R9evR/ULQW5V+q+qb/////+vqvqv6m5V9AuAL//wC0Af/+ALQAFVQAtAL//n//+///v//5rul+qvhe1H//+v/+v//6//69Vbru7r6q+tqev//62p5/v6ba3n09Aur+fr6m6f+///rkX/q+ptVf5X5S//+///r6vn//+tAeBX1C6q9Vflb//7///v/+v//8f////9C/////4L6q+qvguAH0AuC+qvqr4L/////gv////+C5AfQG4LkB9ALgv////+B/////4Cqq+qqQAAH0AABqqvqqkL/////wv////+AAAfQAAVVW+VVX////////////+Gqqqr+Av////8Bqq/qpQVVW9VVT//////r/////+Gqq+qqQf////9C+qvqr4L1W+Vfgv////+C+qvqr4L6q+qvgf////9AaqvqqQKqr/qqQv////+FVVvlVU//////7//////i//6//4P//r//09uuVV/T214pH0Pv/i++A//+H/kD664H9APbXlb1U++uv//y//6///GvqRbm4BtAAuLmv+oC59f//gLrgV+VAutAD1UC4QAf/0LgBv/+q+AL+lC/0AZQAGuQAAAGkAAAAB/4AAAAv/5AAAb5b+QAb+AH/gb/UAG/3//////6n///9aAFW+VQAAAH0AABqq/6qkL/////gaqr6qpALQfQZAAuR9C8AB+H0LgAC4fR9AFWV+b1S//////n/////9BAoBkAAeD0LlVC4fR//+Lh9L//4uH1+fVC4fXkvQLh9ZB+AeD/9C4AAf/+VQAb+W/5Bv/lW//v//////qar/qlkFVb5VUB/////0Cv7/r+QAtH0fQFW5fm9V/////////////wPQC0AAB+QPgAAL/h+VVR/+b///L1B///9uUfkAL7/6+AAf//rrQB+r0VvQHwfQB+Qfa+kB9B///gBrn6/pAG+fB9AW/l8H0W/kHwfXvkAvB++UAC8H/gCqvgf4Af/9ApAAb/QGQAJKQAuAB5vgC+kLxuAf/gfRpC9Vq//4LgL///h/+qvlQP/9B9AAu9QH5akHgav//mvm//ql//2m4bRr5AH39AeAAf/QB4UB/0AHr1v+Hgf/v79uB/v5H/4H5pAH/QFAAAGkB4AoAKQLkHwAtAv5vVX5H/r///4fVf/7/i5AfQH0f/19APT//X0A9KuUfQD0B4B9VfQblH//9L/+f//0v/59VfQblH0A9AeFfQD0B559APQH/n0A9Af5fqr0B+R///QGgBqqkAeABCkAC9QtPQAL/m49AB/+fr6lH1C///4uUL7/qX/59H0Av/7gfQC70aV+VQfB////a+mq/6q//gC+AGvpAL4AB8AB/0AHxQLrgAffS9fgB/5vgfQH+b4Avgfm+AAvAkGgABoHgFVVQAuW///0D/r///gf+blW9C5AvQfgflBvb4C/+Bv+AP/0W/5Qq5b///kLT/rm/luaUuBV//qr+qSv6v//9AtBVvVQC0AC4AALW///+Qu////9C/lW5VQHkAHgAAEAAeAAB4AQAHgH0LkBuAv9f5f0C/kb/9AfUAH/kC4AB//0P6Rv1v6//f5Ub7vlpHgFV4BVuVQH0f///r/6///+v/hVuVQX0Ch54AeAeHn0B5m4eLgH7vR4fQf/4bguB+fX+B8Cgkf4CQeAVQeAC5L/i4Af+/+b1R/r26/+LkLXr/9+AteLn7/664uf//r/i5+rgteLnwuC14ufr+bXi5//+/+LX2+W/59fC4LXn18LltefHwur1/4fC/vv/h8L+//9bwvv6br+BkZAtfkCgAAAAAfUb//4C/2///0f+blVfS5AuAB9flS+qr2/+L///f/oar6kV4AAfQAHgb//+mvm//////76+q9r5uH4HweB4v5fB5rn6+8H7/+G/wf//0BvB/r5AW8H4eAC/wFBoAGpAoAHQAAH1B//+Av+f//9D/r/RvgfQv/b4C4Bl/+Qf/gW/6S/+b/r/mvRqqlqB4Cq/qlr6f///r/9VblUa+Vq/qgHgL///QeFVblUB+6q/qkH/v///gf4Vb1VB+AAuAABQAB4AAKAaAGgB9S9AvAL/X4D4B/5b1vgLkH///guUf//+H/59AC4v/ngALhr0fVVuAeB///4b+m///i//R+fUFvkH18AB4AfXwUHhR9fHwfuLh8fB/69H18H+vgf/gfn5Av5AUKQAVAHQAAVZAuRqr/4H/r//6Qf+VX0AC4FqvqpfUf///6/9v77+f/0ufXgq4G59uQLS////m+v///+//i59uCv5Lj14AtBufrlC0v///4Lb6v+qgv9AfQAC/qq+qkL5////guBqqqpAoAApAAHgFX5VQvm////H/mq/qouUKr6pH5R///9v/rlVX3/+fqqvauR+qq9C4H1Vb1v5v///f/+5VV9X5X+qv0LgfqqvQua9VV9C/////8L/////gv2vkv5C5v5Ab8GSpAAGgeAVVVUC5b///4L+v///h/4V59ULlGr76h+Av///b/m659t//brr71bkv///QtAVVVUb6Wqqqn//v///W+lVVVUC0b///4LW////guuZbmUC/60uuQL++W6+Qvvl/h+BUpG9BkB4AAGQALgAB+AAuABv4AC4Af9AALgb+QAAub/QAAC6/kAAALqkAAAa/qqqqq//////2r6vqqpAuB+AAAC4C9AAALgH9AAAuAH5AAC4AL9AALhuL+QAvv4H/kC/5AG/gH5AABpD4BVVVQL0v///gbi///+AZBVVX5kAC0ALrgAfQAuuAB9AC64ALgALrgAuQAuuAH+QC64Av+QLrgL1/QuuB+B/S64fkB+br79AB++vuQAB765QAABLrgAAAa+uAAAB/5kAAABqB9AVVVUH9L///4H4v///wGQVVVvtAAAAC/4FVVUL/i///0v+L///i/4uQB+L/i4AD4v+LgAPi/4uAA+L/i4AD4v+L6qvi/4v//9L/hVVVQv+AAAAC/4AAAKv/gAAB//pAAABakaAAAAAC+BqqqpG+L///4G4VVVvmBAAAA+9KqqkD70v//wPvRZVvA+9C0C4D70LgLgPvQvq/k+9C///n70FVVufvVVVS5++v//bn71qqpuPvQAGr0+9AAv/r70AAVX/qQAAAGkVVQB4AD//QLwAP/+AvAA9b0C8AD0vQLwAPS4AvAA9fQC9AD19AL0APW4A/gA9H0H/AD0Lgv9APQuH64A9H4vX0D+/X4PgP/5+AvQ+Vf0AvT0H+AB+PS/gAC+9P4AAC+kpAAABVVUAfQA//0B+AD+v6r+qvR/////9LmvlVX19C4AAPX0LlVU9vQv//31+C+q/vS8PgB+9D1+AH70PX0AfvR9fQB+//28AH7/5fgAffQC9AB99AfhUL30H9b/+PQ/Qv/0pBkAVVCqqGqqqf/+v//+/v6+qr70vbgAPvS5uAA+9fi4AD729LgAPvrguAA+++C+qr774L///vX4vqq+9L24AD70frgAPvQv+AA+9C/4AD70L/gAPvr+uVV++/m///71lH///aQAFVVUqqkaqqn//3////7+f6q/+H1+AC/4vX4AL/n4flVv+vR////6+H////i9flVv+H1+AC/4Pn5Vb/h+f///+r6//////b5Vb/6l/QAv9AL4AC/0B/RVb/Qf4L//9C+Af/6gGgAVVBVUC1VQv/gv//j/+H//+PW5/lb09fv/i+D1+9//kPbhS/9A9tGv/6T26/6r/vX6pbVp9LlV+VT0u////fW6+/6o//rQ+AD/59D4APQH///69Af////0AVX5VfQAALgAoAAApABqpaqqpP/5///4/vr6qvj19fAAuPX1+VX49uH///j24fqq+Prh8AC49vH1Vfj09f//+PS6//6k9H729C74vvH0v/768Lr5//bwf+T6kfAvkPQB8B/g9AH71/n0Af/R//QBukBvAFBoGQAB9HgvQAfkfB/gH9B8L/h/QH2+vrkAv+QvFFr/gAVr/+uAAP/+m+VUq/////4H5W+VVQfVX5VUB/////gH5W+VVAfqr6qkB/////gH1V9VUAfqr6qqB/////8GlVVVVAHgAUkAAfALn0AC9A+fgG//n5uUf/////4b5r+/6QfR/h9AC4L+X1QLqq///R+4L//9LrguX1B+9C4fQLr6L6+pt+tv//0H266vpAvb7h8AH///r6kf6v///gUBr6qpAAAeAAAVVQttAH//n25Aar6uH0AZfb+v6i4u///+LS/+b1R8L/0fAHl+fq+lv/+///6//76vqRb9fR8AB/0ub1QLvS///h9tL7+pfi0tHwC4LS0eAOQ9LV9VRr0v//8H/S6qqgFkKQAAH/////Qv////+BVVvlVUqqr/qqr///////lVvVVv+v69/6+1qX2qbRFVfVVAB/69/9AGqWmqQBv////kH/////gFVVVV+Aqqqqr4H/////gKqqqq+AVVVVX4L/////Qf////5Av////0Cqq/qqAqqr6qqb/////+uVV9VV65qn2qXmWpfWpZAqptqpAFVWlVVS/////+L6q/qqouAC4AAC6qv6qkLv////guVb5VuC0AvQC4fQb0ALh9b+AV+Lr+QD/0peQAK9Av////9Bv////gVVW+VVS//////v6q/qq/9qm5qm/3/rr/rqVVuVVZB/25/4AGqXmqgAVVVVVAL/////Qvqv6r9C4BuQH0L6r+q/Qv////9C5VvVX0LlW9VvQv////9B/////gC/////AL////4AVVflVUb/////6+qr+qvrmqbapuuaptqq65qm2qvWWqLaqob+WqqvR/9v//4BvhVvVAG/qq+qku/////X25VvVUL/ar/qQf9v//9B//6pVUvm////64Ba///Qv////gCqr/qqBqqr6qqb//////uVV+am+6qn2qr3mqfVVuAqp9qpQFqr6qlB/////9H6qqqqQeb///9B9qqqqkH6qqqqof/////i69v1vkLn0v79B9fW//lLx//r/+uH/oFv4L////9Aqqv6qkGqq+qql//////n2qfqquef5tv65lqm2qmQH+baqAAHgZVVAVvW//+H///6r4a/6+VbgH/S//+Av/blW4H7/+qrh+vv//+Lh5vlW4oHguqrgAeC//+AB4FqqkC/////QGqr6qoGqqvqqpv/////65aX5qbnmqbWpeFqq9qoVfqvmqkL/////4H1bn1bgLqtfVuAa+l//4L//n1bgtuffquC//5//4FblX1biq/quAuKr+r4W4AHgfX/gAeAoL5B/////gCqr/qqAaqr6qqX/////+fqq+qr5+qn2qviqqfaq9Bqp9rpQaqpluVB//7//9Llvb//kv/9Lh4C//m/v5LlVv//4v/9VvlT//2q+pf9fv//66/9VvVWb/gB4AAFUAGgAAAHgAABqqvqqUf/////waqr6qpB/////kGqr+qqBqqr6qqf/////+VqqqqpUG////kAv////gD5VVV+AP////4A/qqqvgD6qqq+AP////4A+VVVfgD0AAp+APQAH/0AtAAL+QAaAAAAAV9Uaqqr//6///v//hX28B9AAfXwHwAB9fKvqSn19//9fvXxb1R99fAfALrx9q+ptuH7//9W4fVvr0fR8B8PS9HwHw9fgfAfb29B8B//vgLwH1r5a+AfAuS/0B4BkBpAAAfQAABVV+VVAv////+S/////9Bb5VflQAfgB9AGq/qr6pv/////9qqqqqqgFVVVVAB////+AL////4AuVVVbgC+qqquAL////4AvqqqvgC4AAAuAL1VVW4Av////gB////9Bqqv///v//////r+mq+qkH0ALgAAfAq/qkB8H///gHwfqq+AfB8GS4B8HwtLgHwfC4uAfB8LS4B8Hw9LgHwfH0uAfB8fS4B8H25LgHwav+tAfAb6/kv8b+G/2/n/QBv1pfkAAeH////4Av////0C5VVVvQLgABR9AuAAfX0C5oB8fQLr4Lh9Aub19H0C4f/gfQLgf9B9AuAv0H0C4C/gfQLgv/h9A+L5vX2X6+B/fffvgB9++9oABS/rgAAAH+9AAAAb2kAAAAaL///4AU////0G5qqqvQvgAAC9L5AAAL1/QAAAvv0AAAC/9AAAAL/0AAAAfv0AAAB9f4AAAH0f4AAAfgfgAAAuAZAAAC9BoAAAH4LwAAAP0vAAAAvm8AAAAv/gAAABv9AAAABvgGQBoAAAuALgAAD4AuVVQf/X///i/+v//+fn65pH69fvXwvflq9fC8q0fh8LgLgoL0YAuAAvgAC4AC+AALgAf9AAuAC+4AC5ofn4ALrm9L0Av9vgfkC/b4AfkLl+QAvgUHkAAuAVVVaqAL////9A////+gBVV9UAAVVX5VVX/////+b/////4Ab779AAH+fb+QG/R9H/m/kCkG//qv///+Vv///9QC5VVX0ALqqqvQAv///9AC6qqr0ALlVVfQAv///9AC////0Af////QC////+ALlVUG4Av//QLgC6quAuBrqq+q+f//////+qqqqq/1VVVVX/v////+++qqq/1n6qqr1Af////QB+VVW9AH////0Af////QB9AAB9AH0AKv0AfQAv+AAoABakAFUEAaAC/+5q+pfr6///5+bX76qX+tFv/+eq0L69W+/kvv6f//5v/++W/4aqT6rrn/+H/9euV9fW16//1//XrqvX+9evq9fW16+r1//Xri/X1uutL4fW7/qql9/+v//ymqgaqpAABoAAAAAL0AAKqq/6qqv/////5WqqqqlQL///+AB+qqq9AH1VVX0Af////AAqqqqkBqqqqqpL/////9vlVVVb24qqqpfbn///59ufqqrn25+qq+fbm///69uBVVX/14AAAL+AAAuAAABVX5VVAf////9B/////0H0BuAfQfqr6q9B/////0H6q+qvQfQLgB9B+q/qr0H/////QFq/6ukAAH/j2QABv+ufQAb27++AH9Lv6+B/guVC9v4C+qvr5AL//9uQAFVVQAAAD0AGqkFvlAv/n///halv///QAC4L19AAL6/r2qq////f//6vq9a+bm+X0Llv///R+5///4Hm0L+pAuLgv6lH1vL/utv/++v66/6/2//2lH9LluAB/gv/4AL0B/+QAZAAVQCkAAoAAfQAH0AG+Sq/6p//f///7699W9vvH36v6+8ff///7x99X1fvr31vV+//f///7/9v//+fXwC+ZA8fAf55Dx8C//ePHwf/+99vH6/+7/9/b1X6qv0vq/AC9B//4APQBqpC/////9L/////4tVW5fVC1VfVuULv////0tq/q/qS0L5C+QLb9eB/k//m9W/z6////1fblfVfB9v///8Hy5b1bweL6vquB4av/ukLgBv5mFuBf7qt/1v5fqrvf5B//9YpABqqQAAB0AAAFVb1VUC/////8fq/qv6h5q6WupHr/+v/4eW/hv5B5v/b/4H7rr664f5f+XWx+r/+ukHr6r6vQevqvq9B6+r+r0Hr6vqvQuar//4C0Bv+6VfRb27q+6/5L+v7b5Av/9B0AAAAAL6WqWqR/+v9v+Lr222159vbbbXr79v9v+f/5/l/k62hVBVDraf//5P+5///k//lVVVDrbqqqqOtu///8//l9VVBqpH6qkAAUf//gFr0VV+G/+RVb4vpQv//QUABv/kApAACQQH6kpeHQv/S55tH19X770uHi///7+/W//6X/+G//keu6+ef163/h4bn/+vVS0f/4/6vl63n77/XruueW0f/757rQqqr/utABZH6/+Fv4fX/6/+X4BtLpB+AC0AAGgAKAAAAGgAFVABvQA/+Gv/qT/4v//+Pbi9pX49uLi0Lj24uL0uPbi4LT49uLgWvj24uAL9Pbi5AVQ9uL///n24v///vbgVVV+9uVVVS77////bv////9+qpFVVb4AAAAf/QAAABv4FAAALQC9VUW+VH//7//8H//v6r0Gn19UfQAfT219tB9PXn29H09KuC9fT0v4C19PR+QBH0/r6QUfS//+C5+Wqr4PX+AALh9f+qpuL7+//64v+RVVbn2QABV+uAAAf/10AAAr5AC0BRkUBblbXngv/+euuC/+pq65Lq1f//4v/9a/5S7u5v/kLZn/rr4u7v4eGi//5RlkLlZLVfQui0vr/i7bnvb5Lv/9qbQ+66/ttHrbV+75eu+n3/66/+uF+bbbrgC0EAAoAKAAGQB0AAVuVblQL/////gr////6AAuALgAar+q/qm//////mqqvqqpAaq+qpAL////4AvqvqvgC9W+VuAL////4AvVvlbgC+q+q+AL////4AG+Vb6QFv0Av+S/5AAa/r5AAABpC////+Qf////9B9ufm70H259ffQfH3199B9ffbn0H/////QL////9AVVflVQGqr/qqQf////+BVVflVUf/////5//////gVWVZVUC0eC4fQfR4Lh+H4HwvB+uQfB4C1kAUBQBBWqQVVAv/+b/+D+qRv/9PlVBVb0//9f//T+qlqq9PlVVVb0//////RqqqqqkKaRqkKA+/n/59D1vvW70PVV5BfQ++H7k9n2+fv23vRp4abu9GXwZu7/+fr6/v+l/+X+qQGpAGkACkCkAAAfQf4AAB9Av5Bqr6qv6f/////+qr/v6qoAH0pAAAAfT4BQAC4PgvAALg+H4AB9D5/QAL0Pr0AA+A/9AAH0H/QuB+G/0C4L6/+ALi+/74Auvmpf5b74AAv//aQABv/kAC0AAAAAf///QAG///9AAvVVvgAL4AH5AG/+r/6gv/////S/Vb1V9B9AuAH0H6r+qvQf////9B+VvVX0H0B4APQflb5W9B/////0Cqr/qq4AALgAHwAAfVVuAAB///0AABv/5AAGQpAAAAuH0AAAC4fQBQALh9AvFV+H0L6//4fm+b//h+/kFV+H/4AAC4f9AAALh+QAAAuH0AAAH4fQAAB/h9AZAv+H0C4b/4fQL3+bh9Av/guH4C6kC4f6vgALgv/9AAuBr6QUAAKQAH0AAuAAb0VW5VUb7////wav6qq/AB9AAC9oH1VVbr4L///4L4KqqqQLgAAAAAFFVVVVAp////4H2///+guALm4AH4A+LgAvQL0uHn4B+C4fvRvkLm/4L5Av/mApAAqpAHgAPABqvqq+qb/////+ar66vqkpab7/pG9b/7/0G//+b9ABaX//lWpv////v6qX1alrmqvqpAeKq/qkB4ar6qAHi///9AeGq+qkB5////gL6VflVG/+q+qpvlv///94AVqqqQoeAAAVH19AGS4v/+pfLn///69uvq+qb25kH0Avbmq/qq9uf///725qr6pvbgAfQC9uG//+b24v//+vbi9vn69uLh9Lr24uH0uvbi4fS5ouLh9fhC4uH7+Kvhkfblv+AB4EBrk=",
  "words": [
    {
      "name": "热情",
      "id": 10001,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "勇敢",
      "id": 10002,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "温和",
      "id": 10003,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "谨慎",
      "id": 10004,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "稳重",
      "id": 10005,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "急躁",
      "id": 10006,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "憨厚",
      "id": 10007,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "热情似火",
      "id": 10201,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "勇敢牛牛",
      "id": 10202,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "温和似水",
      "id": 10203,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "谨慎如鼠",
      "id": 10204,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "稳重如龟",
      "id": 10205,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "急躁如虎",
      "id": 10206,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "憨厚似土",
      "id": 10207,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "热血沸腾",
      "id": 10301,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "无所畏惧",
      "id": 10302,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "温文尔雅",
      "id": 10303,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "小心翼翼",
      "id": 10304,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "从容不迫",
      "id": 10305,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "飞扬跋扈",
      "id": 10306,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "厚实沉稳",
      "id": 10307,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "赤胆忠心",
      "id": 10401,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "勇往直前",
      "id": 10402,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "厚德载物",
      "id": 10403,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "谨小慎微",
      "id": 10404,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "处变不惊",
      "id": 10405,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "一往无前",
      "id": 10406,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "稳如泰山",
      "id": 10407,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "火金灵体",
      "id": 11001,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "土火灵体",
      "id": 11002,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "木土灵体",
      "id": 11003,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "金雷灵体",
      "id": 11004,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "雷水灵体",
      "id": 11005,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "天火圣体",
      "id": 11006,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "天土圣体",
      "id": 11007,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "天金圣体",
      "id": 11008,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "天水圣体",
      "id": 11009,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "天木圣体",
      "id": 11010,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "金道胎",
      "id": 11011,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "木道胎",
      "id": 11012,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "水道胎",
      "id": 11013,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "火道胎",
      "id": 11014,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "土道胎",
      "id": 11015,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "雷道胎",
      "id": 11016,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "天雷圣体",
      "id": 11017,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "水木灵体",
      "id": 11018,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "金灵体",
      "id": 11019,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "木灵体",
      "id": 11020,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "水灵体",
      "id": 11021,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "火灵体",
      "id": 11022,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "土灵体",
      "id": 11023,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "雷灵体",
      "id": 11024,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "离火化身",
      "id": 11025,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "莲花化神",
      "id": 11026,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "邪灵体",
      "id": 11101,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "体灵体",
      "id": 11102,
      "quality": 1,
      "kind": "exclude"
    },
    {
      "name": "邪火灵体",
      "id": 11201,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "体木灵体",
      "id": 11202,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "玄金灵体",
      "id": 11203,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "玄木灵体",
      "id": 11204,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "玄水灵体",
      "id": 11205,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "玄火灵体",
      "id": 11206,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "玄土灵体",
      "id": 11207,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "玄雷灵体",
      "id": 11208,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "玄邪灵体",
      "id": 11209,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "玄体灵体",
      "id": 11210,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "天邪圣体",
      "id": 11301,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "天体圣体",
      "id": 11302,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "雷元圣体",
      "id": 11303,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "覆水圣体",
      "id": 11304,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "青木圣体",
      "id": 11305,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "金锋圣体",
      "id": 11306,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "厚土圣体",
      "id": 11307,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "魔罗圣体",
      "id": 11308,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "玄元圣体",
      "id": 11309,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "劫火圣体",
      "id": 11310,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "雷系2紫色",
      "id": 11311,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "月灵圣体",
      "id": 11312,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "木系2紫色",
      "id": 11313,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "金系2紫色",
      "id": 11314,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "土系2紫色",
      "id": 11315,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "邪系2紫色",
      "id": 11316,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "体系2紫色",
      "id": 11317,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "邪道胎",
      "id": 11401,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "体道胎",
      "id": 11402,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "阳雷灌顶",
      "id": 11403,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "善水朝元",
      "id": 11404,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "万木化神",
      "id": 11405,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "金刚化神",
      "id": 11406,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "镇岳化神",
      "id": 11407,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "修罗化神",
      "id": 11408,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "混元化神",
      "id": 11409,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "焚罪化神",
      "id": 11410,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "焚罪化身",
      "id": 11410,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "雷系2橙色",
      "id": 11411,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "北极化神",
      "id": 11412,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "木系2橙色",
      "id": 11413,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "金系2橙色",
      "id": 11414,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "土系2橙色",
      "id": 11415,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "邪系2橙色",
      "id": 11416,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "体系2橙色",
      "id": 11417,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "从小爱剑",
      "id": 12001,
      "quality": 1,
      "kind": "innate"
    },
    {
      "name": "从小爱枪",
      "id": 12002,
      "quality": 1,
      "kind": "innate"
    },
    {
      "name": "异宝品鉴",
      "id": 12003,
      "quality": 1,
      "kind": "innate"
    },
    {
      "name": "精通乐理",
      "id": 12004,
      "quality": 1,
      "kind": "innate"
    },
    {
      "name": "醉心防御",
      "id": 12005,
      "quality": 1,
      "kind": "innate"
    },
    {
      "name": "剑痴",
      "id": 12006,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "枪痴",
      "id": 12007,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "异痴",
      "id": 12008,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "乐痴",
      "id": 12009,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "御痴",
      "id": 12010,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "剑仙转世",
      "id": 12011,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "枪仙转世",
      "id": 12012,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "异仙转世",
      "id": 12013,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "乐仙转世",
      "id": 12014,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "御仙转世",
      "id": 12015,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "全能大师",
      "id": 12016,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "天生爱幡",
      "id": 12017,
      "quality": 1,
      "kind": "innate"
    },
    {
      "name": "碧血映川",
      "id": 12018,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "丹心照夜",
      "id": 12019,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "全抗大师",
      "id": 12020,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "天官赐福",
      "id": 12021,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "地官赦罪",
      "id": 12022,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "水官解厄",
      "id": 12023,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "天生爱刀",
      "id": 12101,
      "quality": 1,
      "kind": "innate"
    },
    {
      "name": "天生爱锤",
      "id": 12102,
      "quality": 1,
      "kind": "innate"
    },
    {
      "name": "闯关利刃",
      "id": 12103,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "闯关铁壁",
      "id": 12104,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "竞技利刃",
      "id": 12105,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "竞技铁壁",
      "id": 12106,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "游历利刃",
      "id": 12107,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "游历铁壁",
      "id": 12108,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "摸石熟手",
      "id": 12109,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "摸玉熟手",
      "id": 12110,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "摸矿熟手",
      "id": 12111,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "摸钱熟手",
      "id": 12112,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "种植熟手",
      "id": 12113,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "小偷小摸",
      "id": 12114,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "夺石小兵",
      "id": 12115,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "夺矿小兵",
      "id": 12116,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "商业奇才",
      "id": 12117,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "幡痴",
      "id": 12118,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "刀痴",
      "id": 12201,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "锤痴",
      "id": 12202,
      "quality": 2,
      "kind": "innate"
    },
    {
      "name": "闯关玄刃",
      "id": 12203,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "闯关玄壁",
      "id": 12204,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "竞技玄刃",
      "id": 12205,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "竞技玄壁",
      "id": 12206,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "威慑四方",
      "id": 12207,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "稳扎稳打",
      "id": 12208,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "摸石高手",
      "id": 12209,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "摸玉高手",
      "id": 12210,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "摸矿高手",
      "id": 12211,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "摸钱高手",
      "id": 12212,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "种植高手",
      "id": 12213,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "大偷大摸",
      "id": 12214,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "夺石大兵",
      "id": 12215,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "夺矿大兵",
      "id": 12216,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "商业天才",
      "id": 12217,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "幡仙转世",
      "id": 12218,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "枯荣传承",
      "id": 12219,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "锐金传承",
      "id": 12220,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "磐地传承",
      "id": 12221,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "蜚廉传承",
      "id": 12222,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "鸿蒙传承",
      "id": 12223,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "劫麟传承",
      "id": 12224,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "雷系2传承",
      "id": 12225,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "浣月传承",
      "id": 12226,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "木系2传承",
      "id": 12227,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "金系2传承",
      "id": 12228,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "土系2传承",
      "id": 12229,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "邪系2传承",
      "id": 12230,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "体系2传承",
      "id": 12231,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "刀仙转世",
      "id": 12301,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "锤仙转世",
      "id": 12302,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "闯关圣刃",
      "id": 12303,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "闯关圣壁",
      "id": 12304,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "竞技圣刃",
      "id": 12305,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "竞技圣壁",
      "id": 12306,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "战无不胜",
      "id": 12307,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "不动如山",
      "id": 12308,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "摸石校尉",
      "id": 12309,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "摸玉校尉",
      "id": 12310,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "摸矿校尉",
      "id": 12311,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "摸钱校尉",
      "id": 12312,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "种植圣手",
      "id": 12313,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "再世盗圣",
      "id": 12314,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "夺石奇兵",
      "id": 12315,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "夺矿奇兵",
      "id": 12316,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "离火化身(废弃)",
      "id": 12317,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "离火传承",
      "id": 12318,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "雷部真传",
      "id": 12319,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "柔水克刚",
      "id": 12320,
      "quality": 3,
      "kind": "innate"
    },
    {
      "name": "商业鬼才",
      "id": 12321,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "莲花化身(废弃)",
      "id": 12401,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "灵珠转世",
      "id": 12402,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "先天神雷",
      "id": 12403,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "共工赐福",
      "id": 12404,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "剑圣转世",
      "id": 12405,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "枪圣转世",
      "id": 12406,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "异圣转世",
      "id": 12407,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "乐圣转世",
      "id": 12408,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "御圣转世",
      "id": 12409,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "刀圣转世",
      "id": 12410,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "锤圣转世",
      "id": 12411,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "幡圣转世",
      "id": 12412,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "神木转世",
      "id": 12413,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "帝器转世",
      "id": 12414,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "土皇转世",
      "id": 12415,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "兵主转世",
      "id": 12416,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "天枢转世",
      "id": 12417,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "荧惑转世",
      "id": 12418,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "雷系2转世",
      "id": 12419,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "天蓬转世",
      "id": 12420,
      "quality": 4,
      "kind": "innate"
    },
    {
      "name": "木系2转世",
      "id": 12421,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "金系2转世",
      "id": 12422,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "土系2转世",
      "id": 12423,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "邪系2转世",
      "id": 12424,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "体系2转世",
      "id": 12425,
      "quality": 4,
      "kind": "exclude"
    },
    {
      "name": "锋芒",
      "id": 20101,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "锐意",
      "id": 20102,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "怒魂",
      "id": 20103,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "裂甲",
      "id": 20104,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "趁虚",
      "id": 20105,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "饮煞",
      "id": 20106,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "无影",
      "id": 20201,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "蛰伏",
      "id": 20202,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "回春",
      "id": 20203,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "侵蚀",
      "id": 20204,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "烈毒",
      "id": 20205,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "吸髓",
      "id": 20206,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "潮反",
      "id": 20301,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "汲取",
      "id": 20302,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "守势",
      "id": 20303,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "霜降",
      "id": 20304,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "刺骨",
      "id": 20305,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "寒流",
      "id": 20306,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "炎舞",
      "id": 20401,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "炽刃",
      "id": 20402,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "狂热",
      "id": 20403,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "灼击",
      "id": 20404,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "流火",
      "id": 20405,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "炎爆",
      "id": 20406,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "千钧",
      "id": 20501,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "崩斧",
      "id": 20502,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "撼锤",
      "id": 20503,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "龟息",
      "id": 20504,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "磐石",
      "id": 20505,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "山崩",
      "id": 20506,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "感电",
      "id": 20601,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "雷伐",
      "id": 20602,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "天诏",
      "id": 20603,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "余震",
      "id": 20604,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "积雷",
      "id": 20605,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "震慑",
      "id": 20606,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "豪情",
      "id": 30101,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "饮血",
      "id": 30102,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "殒命",
      "id": 30103,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "剑意",
      "id": 30201,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "剑心",
      "id": 30202,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "剑势",
      "id": 30203,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "乐涌",
      "id": 30301,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "咏殇",
      "id": 30302,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "喧天",
      "id": 30303,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "润物",
      "id": 30401,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "聚势",
      "id": 30402,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "混元",
      "id": 30403,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "玄甲",
      "id": 30501,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "固本",
      "id": 30502,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "天罡",
      "id": 30503,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "蓄意",
      "id": 30701,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "斩命",
      "id": 30702,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "真形",
      "id": 30703,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "积势",
      "id": 30801,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "崩裂",
      "id": 30802,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "护身",
      "id": 30803,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "招魂",
      "id": 30901,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "倾泻",
      "id": 30902,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "循环",
      "id": 30903,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "斗势",
      "id": 31001,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "剑制",
      "id": 31101,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "剑狱",
      "id": 31101,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "噬命",
      "id": 20107,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "殒锋",
      "id": 20108,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "凝罡",
      "id": 20109,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "生机",
      "id": 20207,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "韧性",
      "id": 20208,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "进化",
      "id": 20209,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "封冻",
      "id": 20307,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "朔风",
      "id": 20308,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "凌厉",
      "id": 20309,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "祭生",
      "id": 20407,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "浴火",
      "id": 20408,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "燃尽",
      "id": 20409,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "排山",
      "id": 20507,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "破壁",
      "id": 20508,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "碎脉",
      "id": 20509,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "雷相",
      "id": 20607,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "天威",
      "id": 20608,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "裁决",
      "id": 20609,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "血怒",
      "id": 20701,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "祭愈",
      "id": 20702,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "昭命",
      "id": 20703,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "猎魇",
      "id": 20704,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "涤煞",
      "id": 20705,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "舍魄",
      "id": 20706,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "炼魂",
      "id": 20707,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "狂躁",
      "id": 20708,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "增生",
      "id": 20709,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "炼体",
      "id": 20801,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "强健",
      "id": 20802,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "极限",
      "id": 20803,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "金身",
      "id": 20804,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "庇护",
      "id": 20805,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "化身",
      "id": 20806,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "觉醒",
      "id": 20807,
      "quality": 2,
      "kind": "exclude"
    },
    {
      "name": "吸引",
      "id": 20808,
      "quality": 5,
      "kind": "exclude"
    },
    {
      "name": "贯通",
      "id": 20809,
      "quality": 3,
      "kind": "exclude"
    },
    {
      "name": "五金店员",
      "id": 101001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "好战分子",
      "id": 101002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "背后捅刀",
      "id": 101003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "富家子弟",
      "id": 101004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "暗榜刺客",
      "id": 101005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "破甲兵王",
      "id": 101006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "黄金斗士",
      "id": 101007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "捣药童子",
      "id": 102001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "不倒药翁",
      "id": 102002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "炼蛊术士",
      "id": 102003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "锄禾老农",
      "id": 102004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "药王传人",
      "id": 102005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "绝命毒师",
      "id": 102006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "再世神农",
      "id": 102007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "浪里白条",
      "id": 103001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "灌水狂徒",
      "id": 103002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "问斧河伯",
      "id": 103003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "澡堂宗师",
      "id": 103004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "海军大将",
      "id": 103005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "千年玄武",
      "id": 103006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "归位龙王",
      "id": 103007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "鬼火少年",
      "id": 104001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "夜市烤官",
      "id": 104002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "爆破鬼才",
      "id": 104003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "火钳流民",
      "id": 104004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "火锅英雄",
      "id": 104005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "侥幸焚帝",
      "id": 104006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "火云邪神",
      "id": 104007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "泥地打滚",
      "id": 105001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "搬砖师傅",
      "id": 105002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "拆迁队长",
      "id": 105003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "河坝监工",
      "id": 105004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "土木教授",
      "id": 105005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "地产大鳄",
      "id": 105006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "基建狂魔",
      "id": 105007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "见习电工",
      "id": 106001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "超载焊工",
      "id": 106002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "阴雷老道",
      "id": 106003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "浑元雷师",
      "id": 106004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "十万伏特",
      "id": 106005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "线圈狂人",
      "id": 106006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "雷电法王",
      "id": 106007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "反派路人",
      "id": 107001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "吸血黄牛",
      "id": 107002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "双花红棍",
      "id": 107003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "魔教护法",
      "id": 107004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "黑市庄家",
      "id": 107005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "极道教父",
      "id": 107006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "混世魔王",
      "id": 107007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "体育委员",
      "id": 108001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "贴身保镖",
      "id": 108002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "气功大师",
      "id": 108003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "健美先生",
      "id": 108004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "大力水手",
      "id": 108005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "罗汉金刚",
      "id": 108006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "肉身成圣",
      "id": 108007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "剑窍",
      "id": 202001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "剑道果",
      "id": 202002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "白虹剑胎",
      "id": 202003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "青竹剑胎",
      "id": 202004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "剑心通明",
      "id": 202005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "誓约神剑",
      "id": 202006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "剑道灵种",
      "id": 202007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "乐窍",
      "id": 203001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "乐道果",
      "id": 203002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "惊鸿乐胎",
      "id": 203003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "漱玉乐胎",
      "id": 203004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "音心化境",
      "id": 203005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "大音希声",
      "id": 203006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "乐道灵种",
      "id": 203007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "异窍",
      "id": 204001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "异道果",
      "id": 204002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "千机异胎",
      "id": 204003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "衔珠异胎",
      "id": 204004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "异宝千机",
      "id": 204005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "变形金刚",
      "id": 204006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "异道灵种",
      "id": 204007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "御窍",
      "id": 205001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "御道果",
      "id": 205002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "天衣御胎",
      "id": 205003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "逆鳞御胎",
      "id": 205004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "御心守一",
      "id": 205005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "不动如山",
      "id": 205006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "御道灵种",
      "id": 205007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "枪窍",
      "id": 206001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "枪道果",
      "id": 206002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "霸王枪胎",
      "id": 206003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "沥泉枪胎",
      "id": 206004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "枪意凌虚",
      "id": 206005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "天翔龙闪",
      "id": 206006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "枪道灵种",
      "id": 206007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "刀窍",
      "id": 207001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "刀道果",
      "id": 207002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "偃月刀胎",
      "id": 207003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "雪饮刀胎",
      "id": 207004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "刀意归藏",
      "id": 207005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "屠龙刀尊",
      "id": 207006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "刀道灵种",
      "id": 207007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "锤窍",
      "id": 208001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "锤道果",
      "id": 208002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "博浪锤胎",
      "id": 208003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "雷公锤胎",
      "id": 208004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "锤魂撼岳",
      "id": 208005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "帝皇战锤",
      "id": 208006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "锤道灵种",
      "id": 208007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "幡窍",
      "id": 209001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "幡道果",
      "id": 209002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "垂云幡胎",
      "id": 209003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "招魂幡胎",
      "id": 209004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "幡影通幽",
      "id": 209005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "尊魂血幡",
      "id": 209006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "幡道灵种",
      "id": 209007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "刀剑小成",
      "id": 301001,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "枪剑小成",
      "id": 301002,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "刀枪小成",
      "id": 301003,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "剑乐小成",
      "id": 301004,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "剑异小成",
      "id": 301005,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "乐异小成",
      "id": 301006,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "剑御小成",
      "id": 301007,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "剑锤小成",
      "id": 301008,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "御锤小成",
      "id": 301009,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "刀乐小成",
      "id": 301010,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "刀异小成",
      "id": 301011,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "御幡小成",
      "id": 301014,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "锤幡小成",
      "id": 301015,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "枪幡小成",
      "id": 301016,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "枪乐小成",
      "id": 301017,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "乐幡小成",
      "id": 301018,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "刀幡小成",
      "id": 301020,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "御异小成",
      "id": 301023,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "锤异小成",
      "id": 301024,
      "quality": 2,
      "kind": "acquired"
    },
    {
      "name": "刀剑双绝",
      "id": 302001,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "枪剑双绝",
      "id": 302002,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "刀枪双绝",
      "id": 302003,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "剑乐双绝",
      "id": 302004,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "剑异双绝",
      "id": 302005,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "乐异双绝",
      "id": 302006,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "剑御双绝",
      "id": 302007,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "剑锤双绝",
      "id": 302008,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "御锤双绝",
      "id": 302009,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "刀乐双绝",
      "id": 302010,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "刀异双绝",
      "id": 302011,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "御幡双绝",
      "id": 302014,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "锤幡双绝",
      "id": 302015,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "枪幡双绝",
      "id": 302016,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "枪乐双绝",
      "id": 302017,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "幡乐双绝",
      "id": 302018,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "刀幡双绝",
      "id": 302020,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "御异双绝",
      "id": 302023,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "锤异双绝",
      "id": 302024,
      "quality": 3,
      "kind": "acquired"
    },
    {
      "name": "刀剑通神",
      "id": 303001,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "枪剑通神",
      "id": 303002,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "刀枪通神",
      "id": 303003,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "剑乐通神",
      "id": 303004,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "剑异通神",
      "id": 303005,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "乐异通神",
      "id": 303006,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "剑御通神",
      "id": 303007,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "剑锤通神",
      "id": 303008,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "御锤通神",
      "id": 303009,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "刀乐通神",
      "id": 303010,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "刀异通神",
      "id": 303011,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "御幡通神",
      "id": 303012,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "锤幡通神",
      "id": 303013,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "枪幡通神",
      "id": 303014,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "枪乐通神",
      "id": 303015,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "乐幡通神",
      "id": 303016,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "刀幡通神",
      "id": 303017,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "御异通神",
      "id": 303018,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "锤异通神",
      "id": 303019,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "鸣剑饮刀",
      "id": 303101,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "金戈剑胆",
      "id": 303102,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "铩刃金枪",
      "id": 303103,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "刃影毒香",
      "id": 303104,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "青芒枯荣",
      "id": 303105,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "森罗乐异",
      "id": 303106,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "剑御潮生",
      "id": 303107,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "沧刃玄锤",
      "id": 303108,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "玄水御镇",
      "id": 303109,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "烈刃琴心",
      "id": 303110,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "焚锋疾异",
      "id": 303111,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "炎律燎异",
      "id": 303112,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "磐石御锤",
      "id": 303113,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "泰御灵幡",
      "id": 303114,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "锤幡定岳",
      "id": 303115,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "雷锋怒幡",
      "id": 303116,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "霆律惊戈",
      "id": 303117,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "雷铎神幡",
      "id": 303118,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "裂魂刀枪",
      "id": 303119,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "邪刃魔幡",
      "id": 303120,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "冥枪诡旗",
      "id": 303121,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "百御千锤",
      "id": 303122,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "金刚御异",
      "id": 303123,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "无相撼异",
      "id": 303124,
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 101002,
      "name": "锐锋骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 101003,
      "name": "金刑骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 101004,
      "name": "金道基",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 101005,
      "name": "锐金法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 101006,
      "name": "监兵法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 101007,
      "name": "庚金道体",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 102001,
      "name": "乡野人家",
      "quality": 2,
      "kind": "acquired"
    },
    {
      "id": 102002,
      "name": "长生骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 102003,
      "name": "毒藤骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 102004,
      "name": "木道基",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 102005,
      "name": "青冥法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 102006,
      "name": "森罗法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 102007,
      "name": "甲木道体",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 103002,
      "name": "流波骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 103003,
      "name": "沧澜骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 103004,
      "name": "水道基",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 103005,
      "name": "壬水法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 103006,
      "name": "玄冥法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 103007,
      "name": "沧溟道体",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 104002,
      "name": "焚心骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 104003,
      "name": "烬灭骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 104004,
      "name": "火道基",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 104005,
      "name": "红莲法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 104006,
      "name": "赤帝法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 104007,
      "name": "丙火道体",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 105002,
      "name": "戊土骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 105003,
      "name": "磐石骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 105004,
      "name": "土道基",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 105005,
      "name": "镇岳法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 105006,
      "name": "庚辰法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 105007,
      "name": "坤元道体",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 106001,
      "name": "见习雷工",
      "quality": 2,
      "kind": "acquired"
    },
    {
      "id": 106002,
      "name": "阳雷骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 106003,
      "name": "阴雷骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 106004,
      "name": "雷道基",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 106005,
      "name": "霹雳法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 106006,
      "name": "景震法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 106007,
      "name": "雷殛道体",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 107002,
      "name": "摄魂骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 107003,
      "name": "血煞骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 107004,
      "name": "邪道基",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 107005,
      "name": "噬魂法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 107006,
      "name": "幽冥法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 107007,
      "name": "血罗道体",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 108002,
      "name": "天行骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 108003,
      "name": "怒罡骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 108004,
      "name": "体道基",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 108005,
      "name": "琉璃法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 108006,
      "name": "明王法身",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 108007,
      "name": "乾元道体",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 202002,
      "name": "剑道骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 202004,
      "name": "青萝剑胎",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 202006,
      "name": "剑意无双",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 203002,
      "name": "乐道骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 203005,
      "name": "乐心通明",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 203006,
      "name": "乐意无双",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 204002,
      "name": "异道骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 204005,
      "name": "异心通明",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 204006,
      "name": "异意无双",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 205002,
      "name": "御道骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 205005,
      "name": "御心通明",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 205006,
      "name": "御意无双",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 206002,
      "name": "枪道骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 206005,
      "name": "枪心通明",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 206006,
      "name": "枪意无双",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 207002,
      "name": "刀道骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 207003,
      "name": "龙雀刀胎",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 207005,
      "name": "刀心通明",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 207006,
      "name": "刀意无双",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 208002,
      "name": "锤道骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 208005,
      "name": "锤心通明",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 208006,
      "name": "锤道无双",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 209002,
      "name": "幡道骨",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 209005,
      "name": "幡心通明",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 209006,
      "name": "幡意无双",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 301001,
      "name": "剑刀小成",
      "quality": 2,
      "kind": "acquired"
    },
    {
      "id": 301002,
      "name": "剑枪小成",
      "quality": 2,
      "kind": "acquired"
    },
    {
      "id": 301018,
      "name": "幡乐小成",
      "quality": 2,
      "kind": "acquired"
    },
    {
      "id": 302001,
      "name": "剑刀双绝",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 302002,
      "name": "剑枪双绝",
      "quality": 3,
      "kind": "acquired"
    },
    {
      "id": 303001,
      "name": "剑刀通神",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 303002,
      "name": "剑枪通神",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "id": 303016,
      "name": "幡乐通神",
      "quality": 4,
      "kind": "acquired"
    },
    {
      "name": "先天特性",
      "id": -1,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "后天机缘",
      "id": -2,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "后天仙缘",
      "id": -2,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "共鸣神通",
      "id": -3,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "弟子详情",
      "id": -4,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "仙缘不足",
      "id": -5,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "天赋不足",
      "id": -6,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "未获得",
      "id": -7,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "可替换",
      "id": -8,
      "quality": 0,
      "kind": "exclude"
    },
    {
      "name": "尚未获得",
      "id": -9,
      "quality": 0,
      "kind": "exclude"
    }
  ]
}));