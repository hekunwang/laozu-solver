'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const test = require('node:test');

// Drive the built worker coordinator and its real ranking functions with
// controlled progress messages and timeouts.
const app = fs.readFileSync(require.resolve('../app.js'), 'utf8');
const start = app.indexOf(',u0=', app.indexOf('ts=function mainRunner('));
const end = app.indexOf(',Jn=', start);
assert(start >= 0 && end > start);

async function recover(salvagedWins) {
  const workers = [], timers = new Map();
  let nextTimer = 0;
  class Worker {
    constructor() { workers.push(this); }
    emit(data) { this.onmessage({data}); }
    postMessage() {}
    terminate() {}
  }
  const state = {Worker, In:Worker, K1:4, Yn:40, wn:200, la:()=>42,
    setTimeout(fn,ms){const id=++nextTimer;timers.set(id,{fn,ms});return id;},
    clearTimeout(id){timers.delete(id);}
  };
  const run = vm.runInNewContext('const ' + app.slice(start+1,end) + ';Vn', state);
  const task = run({}, {board:{}, seed:17, budgetMs:100, objective:{fillBonus:1}}, {threads:2});
  for (const w of workers) w.emit({type:'ready'});
  const progress = (ms, score, cells) => workers[0].emit({type:'progress', progress:{
    elapsedMs:ms, iterations:ms*9, bestScore:score,
    best:{pieces:[{equipId:score}], score, filledCells:cells, atk:3, def:4, hp:5}
  }});
  progress(10,500,1);
  // More occupied cells can improve the fill-first objective with a lower score.
  for(let ms=11;ms<=100;ms++) progress(ms, ms+100, 2);
  progress(125,200,2);
  workers[0].emit({type:'progress',progress:{elapsedMs:126,iterations:9999,bestScore:200,best:null}});
  const done = {score:salvagedWins?100:900,filledCells:2,pieces:[{equipId:786}],
    iterations:10,history:[{ms:3,score:8}],milestones:[{ms:3,score:8,pieces:[]}]};
  workers[1].emit({type:'done',result:done});
  const watchdog = [...timers].find(([,t])=>t.ms===1600);
  assert(watchdog);timers.delete(watchdog[0]);watchdog[1].fn();
  const result=JSON.parse(JSON.stringify(await task.promise));
  assert.equal(timers.size,0);assert(result.partial);
  if(!salvagedWins){
    assert.deepEqual(result.history,done.history);
    assert.deepEqual(result.milestones,done.milestones);
    return;
  }
  assert.equal(result.seed,17);assert.equal(result.iterations,125*9+10);
  const {milestones,history}=result;
  assert(milestones.length>1 && milestones.length<=40);
  assert.equal(milestones[0].ms,10);
  assert.equal(milestones[0].score,500);
  assert.equal(milestones.at(-1).ms,100);
  assert.deepEqual(milestones.at(-1).pieces,result.pieces);
  assert.deepEqual(history.at(-1),{ms:125,score:200,filledCells:2});
  for(const [i,p] of milestones.entries()){
    assert(!i||p.ms>milestones[i-1].ms);
    assert.deepEqual(history[i],{ms:p.ms,score:p.score,filledCells:p.filledCells});
    assert.equal(p.iterations,p.ms*9);
    assert.equal(p.pieces[0].equipId,p.score);
  }
}
test('watchdog retains the winning progress snapshots',()=>recover(true));
test('a winning completed worker keeps its own full history',()=>recover(false));
