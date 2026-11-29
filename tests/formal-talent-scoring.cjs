'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const manifest = JSON.parse(read('web/manifest.json'));
const bundle = read(path.join('web', manifest.app));
const window = {matchMedia: () => ({matches: false}), addEventListener() {}};
const saved = new Map();
const localStorage = {
  getItem: key => saved.get(key) ?? null,
  setItem: (key, value) => saved.set(key, value),
  removeItem: key => saved.delete(key)
};
// Run the built application up to its DOM mount, using its real state and scoring APIs.
const start = bundle.indexOf('var g0');
const mount = bundle.lastIndexOf(',Ha=document.getElementById');
assert(start >= 0 && mount > start);
vm.runInNewContext(bundle.slice(start, mount) +
  ';window.prepareIncumbent=awPrepareIncumbentRequest;window.matchLayoutCopies=awMatchLayoutCopies;', {
  window, localStorage, console, atob, Uint8ClampedArray, navigator: {hardwareConcurrency: 4},
  B: (object, key, value) => { object[key] = value; }, setTimeout: () => 0, clearTimeout() {}
});
const app = window.laozuLocal;
const catalog = app.catalog;
const plain = value => JSON.parse(JSON.stringify(value));
const worker = {postMessage() {}};
const ready = 'q({type:"ready"})';
assert.equal(app.workerSource.split(ready).length, 2);
vm.runInNewContext(app.workerSource.replace(ready,
  'self.engine={compile:mt,Layout:St,tableBuilder:st};' + ready),
  {self: worker, setTimeout: () => 0, performance: {now: () => 0}});

const glyphs = JSON.parse(read('data/talent-glyphs.json'));
const limited = [12021, 12022, 12023];
const placeholders = JSON.parse(read('data/Ability.json'))
  .filter(row => row.iType === 4 && row.iLevel === 0 && row.szDesc === '待补充');
const resourceManifest = JSON.parse(read('data/manifest.json'));
assert.match(bundle, new RegExp('觉醒配置来自正式服资源 ' + resourceManifest.awakeningResourceVersion));
assert.equal(catalog.talents.find(talent => talent.id === 12020).form, 0);
assert.equal(catalog.talents.length, 104);
assert.equal(catalog.acquiredTalents.length, 193);
assert.equal(placeholders.length, 14);
for (const row of placeholders) {
  assert(!catalog.talents.some(talent => talent.id === row.iAbilityID));
  assert(!glyphs.words.some(word => word.id === row.iAbilityID && word.kind === 'innate'));
}
const limitedEffects = [
  [2082, 500, 2128, 500, 2126, 500, 2070, 500, 2037, 500],
  [2084, 500, 2129, 500, 2127, 500, 2071, 500, 2038, 500],
  [2004, 500, 2005, 500, 2006, 500]
];
for (const [index, id] of limited.entries()) {
  const row = catalog.talents.find(talent => talent.id === id);
  assert.equal(row.form, 0);
  assert.equal(row.attr, 0);
  assert.equal(row.value, 0);
  assert.equal(row.appliesToAllForms, undefined);
  assert.deepEqual(plain(row.globalEffects), limitedEffects[index]);
  assert.match(row.desc, /弟子.*各 \+5%/);
  assert(glyphs.words.some(word => word.id === id && word.kind === 'innate' && word.name === row.name));
}

function select(innate, acquired) {
  app.talentReview.apply({innate, acquired});
  return app.objective.value;
}
// Restore a pre-update plan, then round-trip a new plan through the same importer.
select([12001], [208003]);
const oldConfig = plain(app.serialize());
select(limited, [208006]);
const newConfig = plain(app.serialize());
for (const config of [oldConfig, newConfig]) {
  assert(app.importState(config).saved);
  assert.deepEqual(plain(app.talentReview.read()), {
    innate: config.talentPicks, acquired: config.acquiredTalentPicks
  });
}
assert.throws(() => select([12021, 12021], []), /重复/);
assert.throws(() => select([...limited, 12001, 12002], []), /四格/);

const board = {rows: 6, cols: 7, blocked: []};

// A previous screenshot numbers the same equipment in screenshot order. A
// valid incumbent must retain the level originally shown at each location.
const equipId = 150107;
const shape = catalog.shapes.find(row => row.id === catalog.equips.find(eq => eq.id === equipId).shapeId);
const prior = [4, 5].map((awakenLevel, copyIndex) => ({equipId, copyIndex, awakenLevel,
  cells: shape.cells.map(([row, col]) => row * 7 + col + copyIndex * 3)}));
const stock = {[equipId]: 2}, options = {kind: 'power', awaken: {[equipId]: [5, 4]}};
const frozenPrior = plain(prior);
const prepared = window.prepareIncumbent({board, holdings: [{equipId, count: 2}], objective: options}, {pieces: prior});
assert.deepEqual(plain(prepared.incumbents[0].pieces), frozenPrior.map(piece => ({...piece, copyIndex: 1 - piece.copyIndex})));
assert.deepEqual(plain(prior), frozenPrior);
assert.deepEqual(plain(window.matchLayoutCopies(prior, stock, options)), {copies: [1, 0]});
assert.deepEqual(plain(window.matchLayoutCopies([prior[0]], stock, options)), {copies: [1]});
assert.deepEqual(plain(window.matchLayoutCopies(prior, {[equipId]: 1}, options)), {equipId, level: null});
assert.deepEqual(plain(window.matchLayoutCopies(prior, stock, {...options, awaken: {[equipId]: [5, 5]}})), {equipId, level: 4});

let placements = 0;
function checkPieces(options, equipment, expected) {
  const engines = [app, worker.engine].map(engine => ({engine, compiled: engine.compile(catalog, options)}));
  for (const equip of equipment) {
    const shape = catalog.shapes.find(row => row.id === equip.shapeId);
    const piece = {equipId: equip.id, name: equip.name, cells: shape.cells.map(([r,c]) => r * 7 + c),
      copyIndex: 0, awakenLevel: 0};
    const detailed = app.score(catalog, [piece], options);
    const result = detailed.pieces[0];
    const {bonuses, advanced, sourceIds} = expected(equip);
    for (const attr of equip.base) {
      const rate = (bonuses[attr.attr] || 0) / 10000;
      const value = Math.round(Math.fround(attr.value * Math.fround(1 + Math.fround(rate))));
      assert.equal(result.base.find(row => row.attr === attr.attr).value, value, equip.name);
    }
    assert.deepEqual(plain(result.accumulated.map(row => [row.attr, row.value])), advanced, equip.name);
    const sources = result.sources.filter(row => row.kind === 'innate').map(row => row.skillName);
    const expectedSources = sourceIds.map(id => catalog.talents.find(row => row.id === id).name);
    assert.deepEqual(plain(sources).sort(), expectedSources.sort());
    for (const {engine, compiled} of engines) {
      const table = engine.tableBuilder([shape], board);
      const candidates = [{...piece, index: 0, equipIndex: compiled.equipIndexById.get(equip.id),
        shapeId: shape.id, tier: equip.tier, element: equip.element}];
      const layout = new engine.Layout(compiled, table, candidates);
      assert(layout.place(0, 0));
      assert(Math.abs(layout.total - detailed.powerTotal) < .001, equip.name + ' incremental score');
    }
    placements++;
  }
}
const examples = ids => ids.map(id => {
  const equip = catalog.equips.find(row => row.id === id);
  assert(equip);
  return equip;
});
const allForms = examples([110101,150106,150208,150205,150506,250104,150108,150504,150508]);
assert.deepEqual(new Set(allForms.map(eq => eq.weaponForm)), new Set(catalog.equips.map(eq => eq.weaponForm)));
checkPieces(select([...limited, 12001], []), allForms, equip => ({
  bonuses: equip.weaponForm === 2 ? {2001: 300} : {},
  advanced: [], sourceIds: equip.weaponForm === 2 ? [12001] : []
}));
const affected = examples([150205,150504,150106]);
for (const [id, forms, attr, value, damage] of [
  [204004,[4],2001,750,300], [204007,[4],2001,1000,600],
  [208003,[8],2002,750,300], [208006,[8],2002,1000,600], [303124,[4,8],2003,1000,500]
]) {
  checkPieces(select([], [id]), affected, equip => forms.includes(equip.weaponForm)
    ? {bonuses: {[attr]: value}, advanced: [[2025, damage]], sourceIds: []}
    : {bonuses: {}, advanced: [], sourceIds: []});
}
checkPieces(select([12022], [208006]), affected, equip => ({
  bonuses: equip.weaponForm === 8 ? {2002: 1000} : {},
  advanced: equip.weaponForm === 8 ? [[2025,600]] : [], sourceIds: []
}));
for (const [id, rate, attr, value] of [
  [106003,200,2037,300], [106006,400,2037,600], [107002,200,2082,200], [107005,400,2082,400]
]) {
  const row = catalog.acquiredTalents.find(talent => talent.id === id);
  assert.deepEqual(Object.fromEntries(row.effects.map(effect => [effect.attr,effect.value])),
    {2047: 10000, 2049: rate, [attr]: value});
  checkPieces(select([], [id]), affected, () => ({bonuses: {}, advanced: [], sourceIds: []}));
}
assert.match(catalog.acquiredTalents.find(row => row.id === 204004).desc, /7\.5%/);
for (const [id, text] of [[104,'无法返还'],[207,'并附加自身10%'],[208,'并附加自身30%'],[320,'最多5层']]) {
  assert(catalog.tips.find(row => row.id === id).desc.includes(text));
}
// Exercise local adjacency in both directions, a distant aura recipient, and
// rollback of a blocked move. Check every attribute, even those with zero weight.
for(const engine of [app, worker.engine]){
  const options={...select([12001], [208006]),awaken:{150104:[3]}};
  const equipment=examples([150104,140102,140101,140301,140309,140603]);
  const compiled=engine.compile(catalog,options);
  const table=engine.tableBuilder(catalog.shapes.filter(shape=>equipment.some(eq=>eq.shapeId===shape.id)),board);
  const candidates=equipment.map((eq,index)=>({...eq,index,equipId:eq.id,copyIndex:0,
    awakenLevel:index===0?3:0,equipIndex:compiled.equipIndexById.get(eq.id+':'+(index===0?3:0))}));
  const layout=new engine.Layout(compiled,table,candidates);
  function at(item,row,col){
    const range=table.byShape.get(candidates[item].shapeId);
    for(let i=range.start;i<range.end;i++)if(table.anchorRow[i]===row&&table.anchorCol[i]===col)return i;
    throw Error('Missing test placement');
  }
  function check(){
    const {values,pieceScore}=layout.scoring,prior=values.slice(),scores=pieceScore.slice(),total=layout.total;
    layout.recomputeAll();
    assert.deepEqual(values,prior);
    assert.deepEqual(pieceScore,scores);
    assert(Math.abs(layout.total-total)<1e-7);
  }
  for(const [item,row,col]of [[5,2,4],[0,0,0],[1,0,2],[2,1,2],[4,4,5],[3,1,3]]){
    assert(layout.place(item,at(item,row,col)));check();
  }
  assert(layout.move(3,at(3,4,4)));check();
  assert.equal(layout.move(2,at(2,0,2)),false);check();
  for(const item of [0,3,2,1,4,5]){
    assert(layout.remove(item)>=0);check();
  }
}
console.log(JSON.stringify({suite:'formal-talent-scoring', placements, forms:allForms.length,
  comparison:['detailed','incremental','solver worker'], innate:catalog.talents.length,
  acquired:catalog.acquiredTalents.length, placeholders:placeholders.length}));
