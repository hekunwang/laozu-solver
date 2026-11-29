// Local-only recognition of the flame badge ABOVE the resonance disk.
// The small white glyph masks contain only the game's digit strokes, no
// screenshot, player information, or external OCR service.
const AW_GLYPHS={
  // The game uses a narrow 1 without a bottom foot, unlike a generic font.
  1:['#### ','#####','#####','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','  ###','   ##'],
  2:['     ##    ','   ######  ',' ########  ',' ###  #### ',' ##    ### ','###    ### ',' #     ### ','      ###  ','      ###  ','     ###   ','    ####   ','   ####    ','  ####     ',' ####      ',' ######### ','###########',' ######### '],
  3:['    ##    ','  ######  ',' ######## ',' ##    ## ',' ##    ## ','       ## ','      ### ','    ####  ','    ##### ','      ####','       ###','        ##','##     ###','####  ####',' ######## ','  ######  '],
  // Digits 4/5 sampled from the original Unity renderer, native white strokes.
  4:["       ####   ","      ######  ","      ######  ","     #######  ","     #######  ","    ###  ###  ","   ###   ###  ","   ###   ###  ","  ###    ###  ","  ###    ###  "," ###     ###  "," ###    ####  ","##############","##############","##############","        ####  ","         ###  ","         ###  ","         ###  "],
  5:["   ######## ","  ##########","  ##########","  ###       ","  ###       ","  ###       ","  ###       "," #########  "," ########## ","  ###  #####","        ####","         ###","         ###","         ###","        ####","##      ####","####  ##### ","########### "," #########  ","     #      "]
};
function awColorFamily(rgb){
  const [r,g,b]=rgb,max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
  if(max<100||delta<50||delta/max<.27)return 0;
  const hue=((max===r?(g-b)/delta:max===g?(b-r)/delta+2:(r-g)/delta+4)*60+360)%360;
  return hue>=245&&hue<=310?3:hue>=170&&hue<=235?2:hue>=70&&hue<=165?1:hue>=25&&hue<70?4:hue>=320?5:0;
}
function awComponents(width,height,predicate,gap=1){
  const seen=new Uint8Array(width*height),out=[];
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const first=y*width+x;if(seen[first])continue;seen[first]=1;if(!predicate(x,y))continue;
    const todo=[first],points=[];let x0=x,x1=x,y0=y,y1=y;
    while(todo.length){const p=todo.pop(),px=p%width,py=Math.floor(p/width);points.push([px,py]);x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py);
      for(let dy=-gap;dy<=gap;dy++)for(let dx=-gap;dx<=gap;dx++){const nx=px+dx,ny=py+dy,i=ny*width+nx;if(nx<0||ny<0||nx>=width||ny>=height||seen[i])continue;seen[i]=1;if(predicate(nx,ny))todo.push(i);}
    }
    out.push({x:x0,y:y0,width:x1-x0+1,height:y1-y0+1,points});
  }
  return out;
}
function awGlyphScore(component,rows){
  // Compare tiny digits at their native resolution. Enlarging a 7x10 glyph
  // with nearest-neighbor sampling loses thin strokes against the large mask.
  const small=component.height<14,width=small?component.width:12,height=small?component.height:18;
  const tw=Math.max(...rows.map(row=>row.length)),th=rows.length;
  const points=new Set(component.points.map(([x,y])=>(y-component.y)*component.width+x-component.x));
  let both=0,a=0,b=0;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const on=points.has(Math.min(component.height-1,Math.floor((y+.5)*component.height/height))*component.width+Math.min(component.width-1,Math.floor((x+.5)*component.width/width)));
    let target;
    if(small){
      const x0=x*tw/width,x1=(x+1)*tw/width,y0=y*th/height,y1=(y+1)*th/height;
      let ink=0;
      for(let sy=Math.floor(y0);sy<Math.ceil(y1);sy++)for(let sx=Math.floor(x0);sx<Math.ceil(x1);sx++){
        if(rows[sy]?.[sx]==='#')ink+=(Math.min(x1,sx+1)-Math.max(x0,sx))*(Math.min(y1,sy+1)-Math.max(y0,sy));
      }
      target=ink/((x1-x0)*(y1-y0))>=.5;
    }else target=rows[Math.min(th-1,Math.floor((y+.5)*th/height))][Math.min(tw-1,Math.floor((x+.5)*tw/width))]==='#';
    if(on)a++;if(target)b++;if(on&&target)both++;
  }
  return a+b?2*both/(a+b):0;
}
const AW_SOFT_GLYPH_CACHE=new Map();
function awSoftGlyphScores(glyph,rgb){
  // A tiny antialiased stroke is not binary: clipping its gray edge can turn
  // a 3 into a broken 1/2. Compare native grayscale against area-resampled
  // masks, with only a quarter-pixel phase allowance. No new digit templates.
  const width=glyph.width,height=glyph.height,key=width+'x'+height;
  let templates=AW_SOFT_GLYPH_CACHE.get(key);
  if(!templates){
    templates=Object.entries(AW_GLYPHS).map(([level,rows])=>{
      const tw=Math.max(...rows.map(row=>row.length)),th=rows.length,phases=[];
      for(const dy of [-.25,0,.25])for(const dx of [-.25,0,.25]){
        const values=new Float64Array(width*height);let sum=0;
        for(let y=0;y<height;y++)for(let x=0;x<width;x++){
          const x0=(x+dx)*tw/width,x1=(x+1+dx)*tw/width,y0=(y+dy)*th/height,y1=(y+1+dy)*th/height;let ink=0;
          for(let sy=Math.floor(y0);sy<Math.ceil(y1);sy++)for(let sx=Math.floor(x0);sx<Math.ceil(x1);sx++){
            if(rows[sy]?.[sx]==='#')ink+=(Math.min(x1,sx+1)-Math.max(x0,sx))*(Math.min(y1,sy+1)-Math.max(y0,sy));
          }
          const value=ink/((x1-x0)*(y1-y0));values[y*width+x]=value;sum+=value;
        }
        const mean=sum/values.length;let norm=0;
        for(let i=0;i<values.length;i++){values[i]-=mean;norm+=values[i]*values[i];}
        norm=Math.sqrt(norm)||1;for(let i=0;i<values.length;i++)values[i]/=norm;
        phases.push(values);
      }
      return {level:Number(level),phases};
    });
    // Lazy, bounded cache: ordinary successful readings never build it.
    if(AW_SOFT_GLYPH_CACHE.size>=64)AW_SOFT_GLYPH_CACHE.delete(AW_SOFT_GLYPH_CACHE.keys().next().value);
    AW_SOFT_GLYPH_CACHE.set(key,templates);
  }
  const values=new Float64Array(width*height);let sum=0;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){const value=Math.min(...rgb(glyph.x+x,glyph.y+y));values[y*width+x]=value;sum+=value;}
  const mean=sum/values.length;let norm=0;
  for(let i=0;i<values.length;i++){values[i]-=mean;norm+=values[i]*values[i];}
  norm=Math.sqrt(norm);if(!norm)return [];
  return templates.map(({level,phases})=>({level,score:Math.max(...phases.map(template=>{let dot=0;for(let i=0;i<values.length;i++)dot+=values[i]*template[i];return dot/norm;}))})).sort((a,b)=>b.score-a.score);
}
function awZeroSignature(bitmap,box,columns=8,rows=8){
  const signature=[];
  for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
    const x0=Math.floor(col*box.width/columns),x1=Math.floor((col+1)*box.width/columns);
    const y0=Math.floor(row*box.height/rows),y1=Math.floor((row+1)*box.height/rows);
    const sum=[0,0,0];let count=0;
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
      const px=box.x+x,py=box.y+y,ix=Math.floor(px),iy=Math.floor(py),fx=px-ix,fy=py-iy;
      const pixel=[...bitmap.px(ix,iy)];
      if(fx||fy){
        const right=bitmap.px(ix+(fx?1:0),iy),below=bitmap.px(ix,iy+(fy?1:0)),diagonal=bitmap.px(ix+(fx?1:0),iy+(fy?1:0));
        for(let channel=0;channel<3;channel++)pixel[channel]=pixel[channel]*(1-fx)*(1-fy)+right[channel]*fx*(1-fy)+below[channel]*(1-fx)*fy+diagonal[channel]*fx*fy;
      }
      for(let channel=0;channel<3;channel++)sum[channel]+=pixel[channel];count++;
    }
    signature.push(...sum.map(value=>count?value/count:0));
  }
  return signature;
}
function awZeroSampleBox(box,grid,cell){
  // The recognition search box crosses the cell edge. Background references
  // must exclude the next cell (or the backpack frame at the rightmost edge).
  return {...box,width:Math.min(box.width,Math.floor(grid.ox+(cell.col+1)*grid.pw+1e-9)-box.x)};
}
function awMatchesZeroSample(bitmap,box,piece,small=false){
  if(typeof AW_ZERO_SAMPLES==='undefined'||AW_ZERO_SAMPLES.version!==1)return false;
  const equip=piece.equip||(typeof Er==='function'&&piece.signature&&piece.candidates?.length===2?Er(piece.signature,piece.candidates)?.equip:null);
  if(!equip)return false;
  const samples=AW_ZERO_SAMPLES.samples.filter(sample=>sample.equipId===equip.id);
  if(!samples.length)return false;
  const offsets=[[0,0]];
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(dx||dy)offsets.push([dx,dy]);
  // A resized icon may sit between pixels. Try half-pixel alignment only for
  // the zero-reference comparison, after all original integer alignments.
  for(let dy=-2;dy<=2;dy+=.5)for(let dx=-2;dx<=2;dx+=.5)if(dx%1||dy%1)offsets.push([dx,dy]);
  for(const [dx,dy]of offsets){
    const shifted={...box,x:box.x+dx,y:box.y+dy};
    if(shifted.x<0||shifted.y<0||shifted.x+shifted.width>bitmap.w||shifted.y+shifted.height>bitmap.h)continue;
    const signature=awZeroSignature(bitmap,shifted,AW_ZERO_SAMPLES.columns,AW_ZERO_SAMPLES.rows);
    if(samples.some(sample=>{
      if(sample.sig.length!==signature.length)return false;
      let total=0,maxBlock=0,luma=0;const bias=[0,0,0];
      for(let i=0;i<signature.length;i+=3){
        const dr=signature[i]-sample.sig[i],dg=signature[i+1]-sample.sig[i+1],db=signature[i+2]-sample.sig[i+2];
        const error=(Math.abs(dr)+Math.abs(dg)+Math.abs(db))/3;
        total+=error;maxBlock=Math.max(maxBlock,error);
        if(small){luma+=Math.abs(.299*dr+.587*dg+.114*db);bias[0]+=dr;bias[1]+=dg;bias[2]+=db;}
      }
      // Both the whole corner and every local block must agree. Alignment is
      // limited to two pixels; it never changes the nonzero badge search box.
      const blocks=signature.length/3;
      if(maxBlock>18)return false;
      if(total/blocks<=3)return true;
      // JPEG chroma subsampling can move color across tiny artwork edges
      // without changing their luminance. Accept only a modest RGB residual
      // with matching brightness, no overall color shift, and the same local
      // block limit; a missing digit alone is never evidence for level zero.
      return small&&total/blocks<=5&&luma/blocks<=3&&bias.every(value=>Math.abs(value/blocks)<=2);
    }))return true;
  }
  return false;
}
// Before a would-be zero result, a readable 4/5 digit can contradict absence
// of a flame in the usual body region. A small vertical grid shift can leave
// only its upper tip; a genuinely grayscale crop can remove its hue entirely.
// Require independent digit geometry and strokes; never assign a level here.
function awHasUnresolvedBadge(bitmap,grid,cell,box){
  const {pw,ph}=grid,left=grid.ox+cell.col*pw,top=grid.oy+cell.row*ph;
  const counts=[0,0,0,0,0,0],minimum=Math.max(3,pw*ph*.001);let achromatic=true;
  const x0=Math.max(box.x,Math.ceil(left+.68*pw)),x1=Math.min(box.x+box.width,Math.ceil(left+pw));
  const y0=Math.max(box.y,Math.ceil(top+.20*ph)),y1=Math.min(box.y+box.height,Math.ceil(top+.30*ph));
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const pixel=bitmap.px(x,y),max=Math.max(...pixel),min=Math.min(...pixel),family=awColorFamily(pixel);
    if(max!==min)achromatic=false;
    if(family>=4&&max>=215&&(max-min)/max>=.55)counts[family]++;
  }
  if(counts[4]<minimum&&counts[5]<minimum&&!achromatic)return false;
  // Reuse the original small-digit antialias pass, including its bright core.
  for(const smallPass of [false,...(pw<=80&&ph<=80?[true]:[])]){
  const glyphs=awComponents(box.width,box.height,(x,y)=>{
    const ax=box.x+x,ay=box.y+y;
    if(ax<x0||ax>=x1||ay<top+.25*ph||ay>top+.70*ph)return false;
    const pixel=bitmap.px(ax,ay);return Math.min(...pixel)>(smallPass?190:205)&&Math.max(...pixel)-Math.min(...pixel)<45;
  });
  for(const glyph of glyphs){
    const cx=(box.x+glyph.x+glyph.width/2-left)/pw,cy=(box.y+glyph.y+glyph.height/2-top)/ph;
    if(glyph.height<Math.max(5,ph*.09)||glyph.height>ph*.30||glyph.width<pw*.025||glyph.width>pw*.25||glyph.points.length<5||glyph.width/glyph.height<.4||cx<.75||cx>1||cy<.30||cy>.65)continue;
    if(smallPass&&glyph.points.filter(([x,y])=>Math.min(...bitmap.px(box.x+x,box.y+y))>205).length<5)continue;
    const scores=Object.entries(AW_GLYPHS).map(([level,rows])=>({level:Number(level),score:awGlyphScore(glyph,rows)})).sort((a,b)=>b.score-a.score);
    const best=scores[0];
    if(best.level>=4&&(counts[best.level]>=minimum||achromatic)&&best.score>=.72&&best.score-scores[1].score>=.065)return true;
  }
  }
  return false;
}
function awRecognizeBitmap(bitmap,grid,piece){
  const cell=piece.numberCell;if(!cell||!grid||!bitmap)return {awakenLevel:null,awakenConfidence:0,awakenStatus:'uncertain'};
  const pw=grid.pw,ph=grid.ph,left=grid.ox+cell.col*pw,top=grid.oy+cell.row*ph;
  // Stabilize exact pixel boundaries after decimal grid arithmetic. A real
  // negative coordinate still fails the bounds check below.
  const x=Math.floor(left+.55*pw+1e-9),y=Math.floor(top+.12*ph+1e-9),width=Math.ceil(.51*pw),height=Math.ceil(.62*ph);
  const box={x,y,width,height},result=(level,confidence,status,extra={})=>({awakenLevel:level,awakenConfidence:confidence,awakenStatus:status,awakenBox:box,...extra});
  if(![pw,ph,x,y,width,height].every(Number.isFinite)||pw<24||ph<24||x<0||y<0||x+width>bitmap.w||y+height>bitmap.h)return result(null,0,'uncertain');
  const rgb=(cx,cy)=>bitmap.px(x+cx,y+cy);
  // Keep a purple flame separate from adjacent blue/green equipment artwork.
  // Orange/red equipment backgrounds share the new flame hues. A real new
  // badge is enclosed inside the search box; an edge-connected background
  // component is not flame evidence and must not turn unawakened into unknown.
  // Every color pass reads the same immutable crop. Compute hue once per
  // pixel and remember the bright orange/red subset for the recovery passes.
  const families=new Uint8Array(width*height),brightFamilies=new Uint8Array(width*height);
  let newBadgeCorePixels=0,newBadgeZeroRiskPixels=0;
  for(let py=0;py<height;py++)for(let px=0;px<width;px++){
    const index=py*width+px,pixel=rgb(px,py),family=awColorFamily(pixel);
    families[index]=family;
    if(family<4)continue;
    const max=Math.max(...pixel),min=Math.min(...pixel),saturation=(max-min)/max;
    if(max>=200&&saturation>=.45)brightFamilies[index]=family;
    if(x+px<left+.68*pw||x+px>=left+pw||y+py<top+.30*ph||y+py>top+.65*ph)continue;
    if(max>=215&&saturation>=.55){
      newBadgeZeroRiskPixels++;
      if(x+px>=left+.75*pw)newBadgeCorePixels++;
    }
  }
  const flameColors=(gap=1,bright=false)=>(bright?[4,5]:[1,2,3,4,5]).flatMap(family=>
    awComponents(width,height,(cx,cy)=>(bright?brightFamilies:families)[cy*width+cx]===family,gap)
    .filter(c=>family<4||(c.points.length>=8&&c.width>=pw*.11&&c.height>=ph*.19&&c.x>0&&c.y>0&&c.x+c.width<width&&c.y+c.height<height)));
  const colored=flameColors();
  // Equipment artwork can enter the broad search box at its top/left edge.
  // Only the flame body can establish color evidence for an unreadable badge.
  const bodyColorPixels=colored.reduce((n,c)=>n+c.points.filter(([px,py])=>
    x+px>=left+.75*pw&&y+py>=top+.30*ph&&y+py<=top+.65*ph).length,0);
  // New flames can merge with similarly colored artwork or a blurred digit.
  // Keep their bright, saturated core as negative evidence for level zero,
  // independently of the enclosed components used to read a digit. This
  // guard never assigns 4/5 from color alone.
  const hasNewBadgeCore=newBadgeCorePixels>=Math.max(3,pw*ph*.001);
  // A slightly shifted grid can move the flame left of the reading core.
  // This wider guard only prevents a false zero; it cannot enable 4/5 recovery.
  const hasNewBadgeZeroRisk=newBadgeZeroRiskPixels>=Math.max(3,pw*ph*.001);
  const candidates=[];let hasFlameShape=false,hasDigitEvidence=false,hasConflictingDigit=false;
  // JPEG can split tiny flame outlines and dim the antialiased digit edge.
  // Keep the original pass first; only unresolved small badges get a second
  // pass bridging at most two missing pixels in the colored outline.
  const smallBadge=pw<=80&&ph<=80;
  let lastBrightColors;
  // Compression can join a 4/5 flame to darker equipment art of the same hue.
  // After both original passes fail, separate its bright saturated body. Keep
  // the same enclosed-component, glyph-score, margin and color-agreement tests.
  // The independent bright-core guard is required; neither color nor a broken
  // digit can establish a level through this recovery path.
  // A compressed bright core can end above the digit's last white strokes.
  // Keep the original extension first. Only a still-unread small badge gets
  // one longer bounded crop, with the same bright core, color/digit agreement,
  // complete-glyph, position and confidence gates; the resonance area remains
  // excluded by the existing 70%-of-cell limit.
  for(const pass of [{small:false,bright:false},...(smallBadge?[{small:true,bright:false}]:[]),
      {small:false,bright:true},...(smallBadge?[{small:true,bright:true}]:[]),
      {small:smallBadge,bright:true,extendBottom:true},
      ...(smallBadge?[{small:true,bright:true,extendBottom:true,lowerExtension:.16}]:[])]){
  const smallPass=pass.small;
  if((smallPass||pass.bright)&&hasConflictingDigit)break;
  if(pass.bright&&!hasNewBadgeCore)break;
  // A bright flame core may stop above the white digit baseline. Only
  // after all original passes fail, allow a bounded lower crop extension.
  // Reuse the last bright components; this does not rerun color extraction.
  const colors=pass.extendBottom?lastBrightColors:pass.bright?flameColors(smallPass?3:1,true):(smallPass?flameColors(3):colored);
  if(pass.bright&&!pass.extendBottom)lastBrightColors=colors;
  for(const color of colors){
    const cx=(x+color.x+color.width/2-left)/pw,cy=(y+color.y+color.height/2-top)/ph;
    if(color.points.length<Math.max(8,pw*ph*.005)||color.width<pw*.11||color.width>pw*.48||color.height<ph*.19||color.height>ph*.63||cx<.68||cx>1.03||cy<.28||cy>.65)continue;
    hasFlameShape=true;
    const familyCounts=[0,0,0,0,0,0];for(const [px,py]of color.points)familyCounts[families[py*width+px]]++;
    const family=familyCounts.indexOf(Math.max(...familyCounts));
    const glyphBottom=pass.extendBottom?Math.min(color.y+color.height+Math.ceil(ph*(pass.lowerExtension||.10)),top+.70*ph-y):color.y+color.height;
    const glyphs=awComponents(width,height,(px,py)=>{
      // One side of a tiny flame may be disconnected across the digit's dark
      // outline. Include its adjacent two pixels, keeping the center check.
      const pad=smallPass?2:0;
      if(px<color.x-pad||px>=color.x+color.width+pad||py<color.y+color.height*.33||py>=glyphBottom)return false;
      const pixel=rgb(px,py);return Math.min(...pixel)>(smallPass?190:205)&&Math.max(...pixel)-Math.min(...pixel)<45;
    });
    for(const glyph of glyphs){
      const centerX=glyph.x+glyph.width/2,centerY=glyph.y+glyph.height/2;
      if(glyph.height<Math.max(5,ph*.09)||glyph.height>ph*.30||glyph.width<pw*.025||glyph.width>pw*.25||glyph.points.length<5||Math.abs(centerX-(color.x+color.width/2))>pw*.11||centerY<color.y+color.height*.45)continue;
      // Antialiasing may extend real strokes, but cannot replace their bright
      // core. Erased or dimmed digits must still require manual confirmation.
      if(smallPass&&glyph.points.filter(([px,py])=>Math.min(...rgb(px,py))>205).length<5)continue;
      const scores=Object.entries(AW_GLYPHS).map(([level,rows])=>({level:Number(level),score:awGlyphScore(glyph,rows)})).sort((a,b)=>b.score-a.score);
      const best=scores[0];
      // A lower color crop can cut the top off a connected white digit and
      // make the remaining strokes resemble 4/5. Do not accept that fragment
      // while a bright stroke is still connected just outside the crop.
      const glyphTop=Math.ceil(color.y+color.height*.33);
      if(best.level>=4&&glyph.y===glyphTop&&glyphTop>0&&glyph.points.some(([px,py])=>py===glyphTop&&[-1,0,1].some(dx=>{
        const nx=px+dx;if(nx<0||nx>=width)return false;
        const pixel=rgb(nx,py-1);return Math.min(...pixel)>(smallPass?190:205)&&Math.max(...pixel)-Math.min(...pixel)<45;
      })))continue;
      // New templates below the existing absolute acceptance threshold cannot
      // invalidate a previously separated 1–3 glyph merely as weak runners-up.
      const runner=best.level<=3?scores.slice(1).find(s=>s.level<=3||s.score>=.72):scores[1];
      const margin=best.score-(runner?.score??0);
      // Normalizing a three-pixel-wide 1 can resemble a 3. The wider digits
      // must retain their width; flame color cannot resolve a collapsed glyph.
      if(glyph.height<14&&best.level>1&&glyph.width/glyph.height<.4)continue;
      if(best.score>=.72&&margin>=.065){hasDigitEvidence=true;if(best.level!==family)hasConflictingDigit=true;}
      // A colored flame and a readable digit must agree. Color alone never
      // assigns a nonzero level, nor can the white resonance disk enter here.
      if(best.level!==family||best.score<.72||margin<.065)continue;
      candidates.push({level:best.level,confidence:Math.min(.99,.65+.30*best.score+.3*margin),glyph:{x:x+glyph.x,y:y+glyph.y,width:glyph.width,height:glyph.height},score:best.score,margin});
    }
  }
  candidates.sort((a,b)=>b.confidence-a.confidence);
  if(candidates.length){const best=candidates[0];if(candidates.some(c=>c.level!==best.level&&best.confidence-c.confidence<.08))return result(null,best.confidence,'uncertain');return result(best.level,best.confidence,'recognized',{awakenGlyphBox:best.glyph});}
  }
  // This fallback is confined to unresolved, small purple badges. A gray
  // outline may complete the component, but at least five original bright
  // stroke pixels and an independently separated grayscale digit are needed.
  // Previously recognized 1–5 readings keep their original path and result;
  // zero still needs the existing independent absence/background evidence.
  if(smallBadge&&hasFlameShape)for(const color of colored){
    const cx=(x+color.x+color.width/2-left)/pw,cy=(y+color.y+color.height/2-top)/ph;
    if(color.points.length<Math.max(8,pw*ph*.005)||color.width<pw*.11||color.width>pw*.48||color.height<ph*.19||color.height>ph*.63||cx<.68||cx>1.03||cy<.28||cy>.65||awColorFamily(rgb(...color.points[0]))!==3)continue;
    const glyphs=awComponents(width,height,(px,py)=>{
      if(px<color.x-2||px>=color.x+color.width+2||py<color.y+color.height*.33||py>=color.y+color.height)return false;
      const pixel=rgb(px,py);return Math.min(...pixel)>180&&Math.max(...pixel)-Math.min(...pixel)<45;
    });
    for(const glyph of glyphs){
      const centerX=glyph.x+glyph.width/2,centerY=glyph.y+glyph.height/2;
      if(glyph.height<Math.max(5,ph*.09)||glyph.height>Math.min(13,ph*.30)||glyph.width<pw*.025||glyph.width>pw*.25||glyph.width/glyph.height<.4||glyph.points.filter(([px,py])=>Math.min(...rgb(px,py))>205).length<5||Math.abs(centerX-(color.x+color.width/2))>pw*.11||centerY<color.y+color.height*.45)continue;
      const scores=awSoftGlyphScores(glyph,rgb),best=scores[0],margin=best?.score-(scores[1]?.score??0);
      if(best?.level!==3||best.score<.72||margin<.15)continue;
      return result(3,Math.min(.99,.65+.30*best.score+.3*margin),'recognized',{awakenGlyphBox:{x:x+glyph.x,y:y+glyph.y,width:glyph.width,height:glyph.height}});
    }
  }
  // The same antialiased reading can recover a split 2/5, a clipped 4, or
  // a larger 3. Keep the old purple recovery first. Only unresolved shaped
  // flames reach these bounded passes; color and all five digit masks must
  // independently agree, with a stronger margin than the purple-only path.
  if(hasFlameShape&&!hasConflictingDigit&&pw<=180&&ph<=180){
    for(const pass of [{gap:1,extend:false},...(smallBadge?[{gap:2,extend:false}]:[]),{gap:1,extend:true}]){
      for(const color of colored){
        const family=awColorFamily(rgb(...color.points[0]));
        const cx=(x+color.x+color.width/2-left)/pw,cy=(y+color.y+color.height/2-top)/ph;
        if(family<2||color.points.length<Math.max(8,pw*ph*.005)||color.width<pw*.11||color.width>pw*.48||color.height<ph*.19||color.height>ph*.63||cx<.68||cx>1.03||cy<.28||cy>.65)continue;
        // Extension is for a flame whose color ends above the digit baseline;
        // it cannot include the white resonance disk below 70% of the cell.
        if(pass.extend&&family!==4&&family!==5)continue;
        const bottom=pass.extend?Math.min(color.y+color.height+Math.ceil(ph*.10),top+.70*ph-y):color.y+color.height;
        const glyphs=awComponents(width,height,(px,py)=>{
          if(px<color.x-2||px>=color.x+color.width+2||py<color.y+color.height*.33||py>=bottom)return false;
          const pixel=rgb(px,py);return Math.min(...pixel)>180&&Math.max(...pixel)-Math.min(...pixel)<45;
        },pass.gap);
        for(const glyph of glyphs){
          const centerX=glyph.x+glyph.width/2,centerY=glyph.y+glyph.height/2;
          if(glyph.height<Math.max(5,ph*.09)||glyph.height>Math.min(28,ph*.30)||glyph.width<pw*.025||glyph.width>pw*.25||glyph.width/glyph.height<.4||glyph.points.filter(([px,py])=>Math.min(...rgb(px,py))>205).length<5||Math.abs(centerX-(color.x+color.width/2))>pw*.11||centerY<color.y+color.height*.45)continue;
          const scores=awSoftGlyphScores(glyph,rgb),best=scores[0],margin=best?.score-(scores[1]?.score??0);
          if(best?.level!==family||best.score<(family>=4?.82:.78)||margin<.20)continue;
          return result(best.level,Math.min(.99,.65+.30*best.score+.3*margin),'recognized',{awakenGlyphBox:{x:x+glyph.x,y:y+glyph.y,width:glyph.width,height:glyph.height}});
        }
      }
    }
  }
  // Missing color cannot establish level zero in a low-resolution or very
  // dark crop. In the latter case the flame may have fallen below the color
  // threshold too, so leave it for manual confirmation.
  if(!hasDigitEvidence&&pw>=45&&ph>=45){
    let luminance=0;
    for(let cy=0;cy<height;cy++)for(let cx=0;cx<width;cx++){
      const [r,g,b]=rgb(cx,cy);luminance+=.2126*r+.7152*g+.0722*b;
    }
    // Orange/red equipment art can itself trigger the 4/5 color guard. That
    // guard still blocks absence-only zero, but a complete match to an old
    // independently rendered zero corner is stronger evidence than hue.
    if(luminance/(width*height)>=80&&((!hasNewBadgeZeroRisk&&!hasFlameShape&&bodyColorPixels<Math.max(5,pw*ph*.001))||awMatchesZeroSample(bitmap,awZeroSampleBox(box,grid,cell),piece,pw<=80&&ph<=80))){
      if(awHasUnresolvedBadge(bitmap,grid,cell,box))return result(null,0,'uncertain');
      return result(0,.9,'none');
    }
  }
  return result(null,0,'uncertain');
}
