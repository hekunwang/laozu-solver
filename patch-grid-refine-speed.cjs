'use strict';

// A no-op refinement returns the input object. On the same immutable bitmap,
// running it again would select the same anchors and examine the same candidates.
// A changed grid must still receive the second pass (including after row shifts).
function refineGridPair(bitmap, grid, refine) {
  // Within one Worker request, fitting and recognition can reach the same
  // geometry in different objects. Cache only proven no-ops. A hit returns
  // this caller's grid, preserving the original object-identity contract.
  const stable = bitmap?.stableGlyphRefinements;
  function once(candidate) {
    if (!stable) return refine(bitmap, candidate);
    const key = [candidate.ox, candidate.oy, candidate.pw, candidate.ph].join(',');
    if (stable.has(key)) return candidate;
    const result = refine(bitmap, candidate);
    if (result === candidate) stable.add(key);
    return result;
  }
  const first = once(grid);
  return first === grid ? first : once(first);
}

// Keep the original coordinate arithmetic, RGB addition order, Float64 values,
// row-major accumulation, variance and normalization. Only remove repeated axis
// calculations, per-pixel RGB arrays and the second patch-sized allocation.
function sampleGlyphPatch(bitmap, grid, row, col, box, shiftX = 0, shiftY = 0, scratch) {
  const size = GLYPH_GEOMETRY.patchSize;
  const patch = scratch?.patch ?? new Float64Array(size * size);
  const xs = scratch?.xs ?? new Float64Array(size);
  let sum = 0;
  const rgba = bitmap.gridRgba, rgb = bitmap.gridRgb;
  for (let x = 0; x < size; x++) {
    const u = box[0] + (x + .5) / size * (box[2] - box[0]) + shiftX;
    xs[x] = Math.round(grid.ox + col * grid.pw + u * grid.pw);
  }
  for (let y = 0; y < size; y++) {
    const v = box[1] + (y + .5) / size * (box[3] - box[1]) + shiftY;
    const py = Math.round(grid.oy + row * grid.ph + v * grid.ph);
    for (let x = 0; x < size; x++) {
      const px = xs[x];
      let value = 128;
      if (px >= 0 && py >= 0 && px < bitmap.w && py < bitmap.h) {
        if (rgba) {
          const offset = (py * bitmap.w + px) * 4;
          value = (rgba[offset] + rgba[offset + 1] + rgba[offset + 2]) / 3;
        } else if (rgb) {
          const offset = (py * bitmap.w + px) * 3;
          value = (rgb[offset] + rgb[offset + 1] + rgb[offset + 2]) / 3;
        } else {
          const pixel = bitmap.px(px, py);
          value = (pixel[0] + pixel[1] + pixel[2]) / 3;
        }
      }
      patch[y * size + x] = value;
      sum += value;
    }
  }
  const mean = sum / patch.length;
  let variance = 0;
  for (let i = 0; i < patch.length; i++) variance += (patch[i] - mean) ** 2;
  const deviation = Math.sqrt(variance / patch.length) || 1;
  for (let i = 0; i < patch.length; i++) patch[i] = (patch[i] - mean) / deviation;
  return patch;
}

function gridGlyphScratch(size) {
  return {patch:new Float64Array(size * size), xs:new Float64Array(size)};
}

// Each shift has one normalized sample shared by every element template.
// The template order and maxima match the original per-template searches.
function gridGlyphScores(bitmap, grid, row, col, box, templates, shifts, sample, correlate, scratch) {
  const scores = new Float64Array(templates.length).fill(-2);
  for (const dx of shifts) for (const dy of shifts) {
    const patch = sample(bitmap,grid,row,col,box,dx,dy,scratch);
    for (let i = 0; i < templates.length; i++) {
      const value = correlate(patch,templates[i]);
      if (value > scores[i]) scores[i] = value;
    }
  }
  return scores;
}

module.exports = function patchGridRefineSpeed({app, change}) {
  for (const [name, next, geometry] of [['Ma', 'Sa', 'fe'], ['K', 'V', 'g']]) {
    const start = app.indexOf('function ' + name + '(');
    const end = app.indexOf('const ' + next + '=', start);
    if (start < 0 || end < start) throw Error('Glyph patch sampler anchor missing: ' + name);
    const sampler = sampleGlyphPatch.toString()
      .replace('function sampleGlyphPatch(', 'function ' + name + '(')
      .replace('GLYPH_GEOMETRY', geometry);
    app = change(app, app.slice(start, end), [gridGlyphScratch,gridGlyphScores,sampler].join('\n'));
  }
  // Only synchronous consumers reuse a patch. Every outer call owns its scratch.
  for (const [sampler,box,size] of [['Ma','Le','fe'],['K','b','g']]) {
    const anchor='const n=a.slice(0,21),l=c=>{let u=0;for(const f of n){const v='+sampler+'(t,c,f.r,f.c,'+box+'.elementBox)';
    app=change(app, anchor, anchor.replace('l=c=>','scratch=gridGlyphScratch('+size+'.patchSize),l=c=>').replace('.elementBox)','.elementBox,0,0,scratch)'));
  }
  app=change(app,'vs=(t,e,s=!1)=>{const a=[...i1.keys()],','vs=(t,e,s=!1)=>{const a=[...i1.values()],scratch=gridGlyphScratch(fe.patchSize),');
  app=change(app,'for(const m of a){const A=s?M1(t,e,o,c,H0.elementBox,i1.get(m),[0]):M1(t,e,o,c,H0.elementBox,i1.get(m));',
    'for(const A of gridGlyphScores(t,e,o,c,H0.elementBox,a,s?[0]:fe.shifts,Ma,Sa,scratch)){');
  app=change(app,'_=(t,A,n=!1)=>{const c=[...G.keys()],','_=(t,A,n=!1)=>{const c=[...G.values()],scratch=gridGlyphScratch(g.patchSize),');
  app=change(app,'for(const s of c){const B=n?Z(t,A,f,a,b.elementBox,G.get(s),[0]):Z(t,A,f,a,b.elementBox,G.get(s));',
    'for(const B of gridGlyphScores(t,A,f,a,b.elementBox,c,n?[0]:g.shifts,K,V,scratch)){');
  // This patch follows patch-grid-lattice, which emits both implementations.
  for (const name of ['gs', 'refineLatticeGlyphs']) {
    app = change(app, 'function ' + name + '(', refineGridPair.toString() + '\nfunction ' + name + '(');
  }
  app = change(app, 'refine(bitmap,refine(bitmap,candidate.grid))',
    'refineGridPair(bitmap,candidate.grid,refine)', 2);
  app = change(app, 'function Jr(t,e){const s=gs(t,gs(t,e)),',
    'function Jr(t,e){const s=refineGridPair(t,e,gs),');
  return app;
};
module.exports.refineGridPair = refineGridPair;
module.exports.sampleGlyphPatch = sampleGlyphPatch;
