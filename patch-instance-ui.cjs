'use strict';

function awMatchLayoutCopies(pieces, holdings, options) {
  const groups = new Map();
  const copies = new Array(pieces.length);
  const requiredLevels = new Array(pieces.length);
  for (const [index, piece] of pieces.entries()) {
    const id = piece.equipId;
    let group = groups.get(id);
    if (!group) {
      const count = holdings[id] || 0;
      group = {levels: Array.from({length:count}, (_, copy) => awLevel(options, id, copy)),
        used: new Set(), needed: 0};
      groups.set(id, group);
    }
    if (++group.needed > group.levels.length) return {equipId: id, level: null};
    const level = awPieceLevel(piece, options);
    requiredLevels[index] = level;
    // Keep matching numbers where possible. Screenshot numbering reflects its
    // discovery order, so the other placements match by equipment and level.
    const preferred = piece.copyIndex ?? 0;
    if (group.levels[preferred] === level && !group.used.has(preferred)) {
      copies[index] = preferred;
      group.used.add(preferred);
    }
  }
  for (const [index, piece] of pieces.entries()) {
    if (copies[index] !== undefined) continue;
    const group = groups.get(piece.equipId), level = requiredLevels[index];
    const copy = group.levels.findIndex((value, i) => value === level && !group.used.has(i));
    if (copy < 0) return {equipId: piece.equipId, level};
    copies[index] = copy;
    group.used.add(copy);
  }
  return {copies};
}

module.exports=function patchInstanceUI({app,change}){
  const manifest=JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname,'data/manifest.json'),'utf8'));
  const preview=manifest.channel==='prerelease'&&manifest.localOnly===true&&process.argv.includes('--local-preview');
  const awakeningVersion=manifest.awakeningResourceVersion??(preview?manifest.resourceVersion:manifest.formalBaseVersion??manifest.resourceVersion);
  if(manifest.channel!=='formal'&&!preview)throw new Error('Awakening UI requires explicit local-preview provenance');
  app=change(app,'Aw.value=awValidate(t.awaken)','Aw.value=awRestore(t.awaken,ae.value)');
  app=change(app,'e>0?s[t]=e:delete s[t],ae.value=s,K()',
    'e>0?s[t]=e:delete s[t],ae.value=s,Aw.value=awRestore(Aw.value,s),K()');
  app=change(app,'ir=()=>{ae.value={},Bt.value={},K()}',
    'ir=()=>{ae.value={},Aw.value={},Bt.value={},K()}');
  app=change(app,'ae.value=s,e&&(Ae.value=e),K()',
    'ae.value=s,Aw.value=awRestore(Aw.value,s),e&&(Ae.value=e),K()');

  const start=app.indexOf('function bl(){'),end=app.indexOf('window.laozuLocal=',start);
  if(start<0||end<0)throw new Error('Awakening UI boundary missing');
  const panel=`
function awSetCopy(id,copy,level){const normalized=awRestore(Aw.value,ae.value),items=normalized[id]||[];if(copy<0||copy>=items.length)return;items[copy]=level;Aw.value=awValidate(normalized);K();}
function awLevelForPiece(piece){return awPieceLevel(piece,{awaken:Aw.value});}
${awMatchLayoutCopies.toString()}
function awLayoutStockMismatch(pieces,options=We.value){
  const result=awMatchLayoutCopies(pieces,ae.value,options);
  if(result.copies)return null;
  const name=gl.get(result.equipId)?.name??String(result.equipId);
  if(result.level===null)return name+'的持有数量不足';
  return name+'的'+(result.level===0?'未觉醒':'觉醒 '+result.level+' ')+'数量不足';
}
function awMetadata(piece,fallbackCopy=0){const out={copyIndex:Number.isInteger(piece.copyIndex)?piece.copyIndex:fallbackCopy};if(Number.isInteger(piece.awakenLevel))out.awakenLevel=piece.awakenLevel;return out;}
function bl(){
  const levels=Aw.value,items=wl().filter(eq=>AWDB[eq.id]);
  return r(R,{children:[r(blOriginal,{}),r('h3',{children:'法宝觉醒 · 每件单独设置'}),
    items.length?r('div',{class:'elder-rows',children:items.flatMap(eq=>Array.from({length:ae.value[eq.id]||0},(_,copy)=>{
      const level=awLevel({awaken:levels},eq.id,copy),data=AWDB[eq.id];
      return r('div',{class:'elder-row',children:[r('span',{class:'name',children:eq.name+' · 第'+(copy+1)+'件'}),
        r('select',{'aria-label':eq.name+'第'+(copy+1)+'件觉醒等级',class:level?'elder-select on':'elder-select',value:String(level),disabled:data.maxLevel===0,onChange:event=>awSetCopy(eq.id,copy,Number(event.target.value)),children:Array.from({length:data.maxLevel+1},(_,lv)=>r('option',{value:String(lv),children:lv?'觉醒 '+lv:'未觉醒'},lv))}),
        r('span',{class:data.maxLevel===0?'warn small':'muted small',children:data.maxLevel===0?'官方快照暂无觉醒配置':level?Array.from({length:level},(_,i)=>'觉醒'+(i+1)+'：'+(data.levels[i+1]?.description||'')).join('；'):'此件未觉醒'})]},eq.id+':'+copy);
    }))}):r('p',{class:'muted small',children:'添加长老红宝后，可逐件选择觉醒等级。'}),
    r(v0,{children:'支持逐件觉醒 0–5，觉醒配置来自${preview?'先遣本地验证资源':'正式服资源'} ${awakeningVersion}。${preview?'八风五觉按指定口径15%替换三觉8%，非官服实测确认。':''}技能升级按完整技能列表替换，不重复叠加旧值。同名红宝逐件设置；长老星级仍共享。新增法宝默认未觉醒；摆盘按每件实际等级计算，已选列表三围预览以第1件为准。缺少官方配置的等级不可选。'})]});
}
`;
  app=change(app,app.slice(start,end),panel);
  app=change(app,'ls=({score:t,live:e})=>e===null?null:',
    'ls=({score:t,live:e,mismatch:s})=>s?r("span",{class:"warn",children:[" · 暂不对照（",s,"）"]}):e===null?null:');
  app=change(app,'y=t&&(d==="saved"||d==="current"&&I)?h(t.pieces):null',
    'y=t&&!e0.value&&(d==="saved"||d==="current"&&I)?h(t.pieces):null');
  app=change(app,'r(ls,{score:b,live:y})',
    'r(ls,{score:b,live:(d==="saved"?S:$0.value)?null:y,mismatch:y===null?null:awLayoutStockMismatch(A)||awLayoutStockMismatch(t.pieces)})',2);
  app=change(app,'按当前口径得分 ','摆盘得分 ',2);

  // Preserve identity and level in imported, bookmarked and restored layouts.
  app=change(app,'const e=new Set,s=[];for(const a of t){',
    'const e=new Set,s=[],copies=new Map;for(const a of t){');
  app=change(app,'s.push({equipId:a.equipId,cells:[...a.cells].sort((n,l)=>n-l)})',
    'const copy=a.copyIndex??(copies.get(a.equipId)||0);if(!Number.isInteger(copy)||copy<0||copy>=99)return null;if(a.awakenLevel!==undefined&&(!Number.isInteger(a.awakenLevel)||a.awakenLevel<0||a.awakenLevel>(AWDB[a.equipId]?.maxLevel??0)))return null;copies.set(a.equipId,Math.max(copies.get(a.equipId)||0,copy+1));s.push({equipId:a.equipId,...awMetadata(a,copy),cells:[...a.cells].sort((n,l)=>n-l)})');
  app=change(app,'shapeId:n.shapeId,row:Math.min(...a.cells.map($e))',
    'shapeId:n.shapeId,...awMetadata(a),row:Math.min(...a.cells.map($e))');
  app=change(app,'pieces:e.map(o=>({equipId:o.equipId,cells:[...o.cells].sort((c,u)=>c-u)}))',
    'pieces:e.map(o=>({equipId:o.equipId,...awMetadata(o),awakenLevel:awLevelForPiece(o),cells:[...o.cells].sort((c,u)=>c-u)}))');
  app=change(app,'return a},A1="wydl-bag:v1:state"',
    'const usedCopies=new Set;for(const piece of t){if(piece.copyIndex===undefined)continue;const count=i.get(piece.equipId)||0,key=piece.equipId+":"+piece.copyIndex;if(!Number.isInteger(piece.copyIndex)||piece.copyIndex<0||piece.copyIndex>=count)a.push(piece.name+" 的单件编号不在持有清单内");if(usedCopies.has(key))a.push(piece.name+" 的同一件法宝被重复使用");usedCopies.add(key);}return a},A1="wydl-bag:v1:state"');

  // The element stays at the first cell; awakening is on the bottom-right
  // occupied cell of the whole piece, matching the in-game layout.
  app=change(app,'title:`#${M+1} ${T.name} ${T1(T.tier)} · ${Fe[T.element]}`',
    'title:`#${M+1} ${T.name} ${T1(T.tier)} · ${Fe[T.element]} · 觉醒 ${awLevelForPiece(T)} · 同款第${(T.copyIndex??0)+1}件`');
  app=change(app,'children:N.get(M)===q&&r(R,{children:[r("span",{class:`cell-el el${T.element}`,children:Fe[T.element]}),r("span",{class:"cell-num",children:M+1})]})',
    'children:[N.get(M)===q&&r(R,{children:[r("span",{class:`cell-el el${T.element}`,children:Fe[T.element]}),r("span",{class:"cell-num",children:M+1})]}),Math.max(...T.cells)===q&&awLevelForPiece(T)>0&&r("span",{class:"cell-awaken aw"+awLevelForPiece(T),title:"觉醒 "+awLevelForPiece(T),children:String(awLevelForPiece(T))})]');
  app=change(app,'"#",p+1," ",_.name,r("span",{class:"muted",children:',
    '"#",p+1," ",_.name,awLevelForPiece(_)>0&&r("b",{class:"star-tag",children:"觉"+awLevelForPiece(_)}),r("span",{class:"muted",children:');

  app=change(app,'validateAwaken:awValidate};',
    'validateAwaken:awValidate,effects:awEffects,level:awLevel,pieceLevel:awPieceLevel,candidateBuilder:Sn,snapshot:ia,restoreAwaken:awRestore,validatePieces:wa,restorePieces:pa,bookmark:gr,bookmarks:R1,validateLayout:Jn,holdings:ae};');
  return app;
};
