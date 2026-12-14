'use strict';

(() => {
  const cellSize = 72;
  const boardFrame = '#776948';
  const quality = ['#a39a8c', '#9cb496', '#90b4cc', '#c9a1ca', '#e4ac78', '#ce7461'];
  const elements = ['', '金', '木', '水', '火', '土', '雷', '邪', '体'];
  const elementColors = ['', '#58461f', '#375743', '#345570', '#873f34', '#67503a', '#524c73', '#603b64', '#50545b'];
  const awakeningTones = [
    null, ['#6b9c42', '#bddd79', '#354924'], ['#4395b6', '#8bd6ed', '#244954'],
    ['#a461d6', '#d491f2', '#4a2c5c'], ['#d28a3f', '#ffcf75', '#694222'],
    ['#c94e52', '#ff9390', '#692e35'],
  ];
  const awakeningFlare = new Path2D('M -1 -18 C 3 -15 7 -10 7 -6 Q 7 -4 9 -2 C 12 1 12 6 8 9 Q 5 12 0 11 Q -9 11 -11 5 C -13 1 -10 -4 -7 -6 Q -7 -2 -4 -1 C -7 -6 -1 -9 -3 -12 Q 1 -12 -1 -18 Z');
  const awakeningCore = new Path2D('M -1 -9 Q 3 -7 4 -3 Q 4 -1 7 1 C 9 6 5 9 0 9 Q -7 9 -8 4 Q -8 1 -5 0 Q -3 -1 -1 -9 Z');
  const awakeningOne = new Path2D('M -3 -2 L 0 -4 L 2 -4 L 2 7 L 0 7 L 0 -1 L -3 1 Z');
  const badgeStyles = {
    element: {width: 18, height: 18, radius: 6, border: '#ebd5a0', ink: '#fff1c9', size: 12},
    form: {width: 17, height: 17, radius: 4, fill: '#d4e4e7', border: '#55717a', ink: '#28444e', size: 12},
    resonance: {width: 20, height: 20, radius: 10, fill: '#423c30', border: '#e6d8b7', ink: '#fff9e9', size: 13},
    locked: {width: 19, height: 19, radius: 9.5, fill: '#392c22', border: '#efdb9b', ink: '#fff5df', size: 15},
  };
  const cache = new Map();
  const cacheLimit = 100;
  const script = document.currentScript;
  const base = new URL('./board-photo/', document.baseURI);
  const version = script.dataset.galleryVersion || '';
  const galleryBytes = Number(script.dataset.galleryBytes);
  const viewKey = 'fabao-board-photo:view:' + base.pathname;
  const canStoreGallery = /^[0-9a-f]{16}$/.test(version) && 'caches' in window;
  const galleryCacheName = 'fabao-board-photo:' + base.pathname + ':' + version;
  const galleryIndex = resourceUrl('gallery.json');
  let sessionView;

  function resourceUrl(file) {
    return new URL(version + '/' + file, base).href;
  }

  function imageUrl(id) {
    return resourceUrl('images/' + id + '.webp');
  }

  function initialView() {
    try {
      const saved = localStorage.getItem(viewKey);
      if (saved === 'photo' || saved === 'schematic') return saved;
    } catch {}
    return sessionView ?? (new URLSearchParams(location.search).has('photo') ? 'photo' : 'schematic');
  }

  function saveView(view) {
    sessionView = view;
    try { localStorage.setItem(viewKey, view); } catch {}
  }

  async function storedGallery() {
    if (!canStoreGallery) return null;
    try {
      return await caches.has(galleryCacheName) ? await caches.open(galleryCacheName) : null;
    } catch {
      return null;
    }
  }

  function validateGallery(data) {
    const valid = data?.version === version && data.bytes === galleryBytes && Array.isArray(data.images) &&
      data.images.every(row => Array.isArray(row) && /^(?:empty|\d{6})$/.test(row[0]) &&
        Number.isSafeInteger(row[1]) && row[1] > 0);
    if (!valid) throw Error('图库清单格式无效');
    const ids = new Set(data.images.map(([id]) => id));
    if (!ids.has('empty') || ids.size !== data.images.length ||
      data.images.reduce((sum, [, bytes]) => sum + bytes, 0) !== galleryBytes) {
      throw Error('图库清单不完整');
    }
    return data;
  }

  async function cachedUrls(storage) {
    return new Set((await storage.keys()).map(request => request.url));
  }

  async function galleryReady() {
    const storage = await storedGallery();
    if (!storage) return false;
    const complete = await storage.match(galleryIndex);
    if (!complete) return false;
    const gallery = validateGallery(await complete.json());
    const urls = await cachedUrls(storage);
    return gallery.images.every(([id]) => urls.has(imageUrl(id)));
  }

  async function downloadGallery(progress, retry) {
    if (await galleryReady().catch(() => false)) return;
    const response = await fetch(resourceUrl('gallery.pack'), {cache: retry ? 'reload' : 'default'});
    if (!response.ok || response.redirected) throw Error('图库暂时不可用');
    const bundle = await response.blob();
    if (bundle.size < 4) throw Error('图库下载不完整');
    const indexLength = new DataView(await bundle.slice(0, 4).arrayBuffer()).getUint32(0);
    const payloadOffset = 4 + indexLength;
    if (!indexLength || payloadOffset + galleryBytes !== bundle.size) throw Error('图库下载不完整');
    const gallery = validateGallery(JSON.parse(await bundle.slice(4, payloadOffset).text()));
    const storage = await caches.open(galleryCacheName);
    const urls = await cachedUrls(storage);
    let offset = payloadOffset, done = 0;
    for (const [id, bytes] of gallery.images) {
      const url = imageUrl(id);
      if (!urls.has(url)) {
        const image = bundle.slice(offset, offset + bytes, 'image/webp');
        await storage.put(url, new Response(image));
      }
      offset += bytes;
      progress(++done, gallery.images.length);
    }
    await storage.put(galleryIndex, new Response(JSON.stringify(gallery),
      {headers: {'Content-Type': 'application/json'}}));
  }

  function getImage(id, gallery) {
    if (cache.has(id)) {
      const existing = cache.get(id);
      cache.delete(id);
      cache.set(id, existing);
      return existing.then(bitmap => ({bitmap, id, bytes: 0}));
    }
    const request = (async () => {
      const url = imageUrl(id);
      const storage = await gallery;
      const stored = storage ? await storage.match(url).catch(() => null) : null;
      const response = stored ?? await fetch(url);
      if (!response.ok) throw Error('无法读取图片 ' + id);
      const blob = await response.blob();
      return {bitmap: await createImageBitmap(blob), id, bytes: stored ? 0 : blob.size};
    })();
    const bitmap = request.then(image => image.bitmap);
    cache.set(id, bitmap);
    // Handle the cached promise separately so a missing file can be retried.
    bitmap.catch(() => {
      if (cache.get(id) === bitmap) cache.delete(id);
    });
    if (cache.size > cacheLimit) cache.delete(cache.keys().next().value);
    return request;
  }

  function drawBadge(ctx, label, x, y, kind, color) {
    const style = badgeStyles[kind];
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x - style.width / 2, y - style.height / 2, style.width, style.height, style.radius);
    ctx.fillStyle = color ?? style.fill;
    ctx.strokeStyle = style.border;
    ctx.lineWidth = 1.2;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = style.ink;
    ctx.font = '700 ' + style.size + 'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, y + 0.5);
    ctx.restore();
  }

  function drawAwakeningBadge(ctx, level, x, y) {
    const [color, highlight, outline] = awakeningTones[level];
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.strokeStyle = outline;
    ctx.lineJoin = 'round';
    ctx.lineWidth = 1.5;
    ctx.fill(awakeningFlare);
    ctx.stroke(awakeningFlare);
    ctx.fillStyle = highlight;
    ctx.fill(awakeningCore);
    ctx.restore();

    ctx.save();
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#251b29';
    ctx.fillStyle = '#fffaf2';
    if (level === 1) {
      ctx.translate(x, y);
      ctx.stroke(awakeningOne);
      ctx.fill(awakeningOne);
    } else {
      ctx.strokeText(level, x, y + 2);
      ctx.fillText(level, x, y + 2);
    }
    ctx.restore();
  }

  function drawPieceBadges(ctx, piece, first, last) {
    if (piece.id === 200001) return;
    const [left, top] = first;
    const [right, bottom] = last;
    const element = elements[piece.element];
    if (element) {
      const paint = window.laozuLocal?.paintBoardElement;
      if (paint) paint(ctx, piece.element, left + 11, top + 11);
      else drawBadge(ctx, element, left + 11, top + 11, 'element', elementColors[piece.element]);
    }
    if (piece.form && piece.form !== '其他') drawBadge(ctx, piece.form, left + 11, top + 30, 'form');
    if (piece.reson) {
      const paint = window.laozuLocal?.paintBoardResonance;
      if (paint) paint(ctx, piece.reson, right + 60, bottom + 60);
      else drawBadge(ctx, piece.reson, right + 60, bottom + 60, 'resonance');
    }
    if (awakeningTones[piece.awaken]) drawAwakeningBadge(ctx, piece.awaken, right + 60, bottom + 36);
  }

  const photoEdges={"110205":[[72,72,2,2],[90,72,3,2]],"120107":[[72,72,2,2]],"120205":[[75,72,5,2],[88,72,5,2]],"120206":[[72,74,2,5]],"120503":[[72,72,5,8]],"130205":[[72,72,2,2],[75,72,5,2],[87,72,6,2],[72,100,2,3]],"130206":[[72,73,2,6]],"130503":[[72,72,5,8]],"140205":[[72,72,2,2],[75,72,5,2],[88,72,5,2],[72,99,3,4]],"140206":[[109,72,9,4],[72,74,2,5]],"140805":[[70,70,2,2]],"150104":[[72,72,2,5]],"150108":[[68,70,4,2]],"150109":[[60,70,4,2]],"150204":[[69,61,3,6],[48,68,4,4],[67,69,5,3]],"150307":[[72,77,2,3]],"150509":[[77,72,3,2]],"150704":[[72,88,4,10]],"250104":[[68,214,4,2]],"250204":[[70,69,2,3]],"250304":[[70,70,2,2]]};
function drawPhotoPieces(ctx,board,pictures,xy,locked){
  const {rows,cols,stride,pieces}=board;
  const layers=[];
  for(const piece of pieces){
    const {cells}=piece;
    if(!cells.length||cells.some(c=>!Number.isInteger(c)||c<0||c%stride>=cols||
      c>=rows*stride||locked.has(c)))continue;
    const positions=cells.map(xy);
    const x=Math.min(...positions.map(p=>p[0])),y=Math.min(...positions.map(p=>p[1]));
    for(const [px,py] of positions){
      ctx.fillStyle='#87664e';
      ctx.fillRect(px,py,cellSize,cellSize);
      ctx.beginPath();
      ctx.roundRect(px+1,py+1,cellSize-2,cellSize-2,4);
      ctx.fillStyle=quality[piece.tier]||quality[0];
      ctx.fill();
    }
    layers.push({piece,positions,x,y,image:pictures.get(piece.id)});
  }
  ctx.fillStyle=boardFrame;
  for(let c=0;c<cols;c++)ctx.fillRect(c*cellSize,0,1,rows*cellSize);
  for(let r=0;r<rows;r++)ctx.fillRect(0,r*cellSize,cols*cellSize,1);

  // Some non-rectangular sprites include small details just beyond their
  // occupied tiles. Put only those validated regions behind adjacent items.
  // Never copy a whole transparent margin over a lock, badge or flame.
  for(const {piece,x,y,image} of layers){
    const edges=photoEdges[piece.id];
    if(!image||!edges)continue;
    for(const [u,v,w,h] of edges){
      const col=Math.floor((x+u)/cellSize),row=Math.floor((y+v)/cellSize);
      const cell=row*stride+col;
      if(col>=cols||row>=rows||locked.has(cell)||piece.cells.includes(cell))continue;
      ctx.drawImage(image,u,v,w,h,x+u,y+v,w,h);
    }
  }
  let drawn=0;
  for(const {piece,positions,x,y,image} of layers){
    ctx.save();
    ctx.beginPath();
    for(const [px,py] of positions)ctx.rect(px,py,cellSize,cellSize);
    ctx.clip();
    if(image){
      ctx.drawImage(image,x,y);
      drawn++;
    }else{
      ctx.fillStyle='#fff5df';
      ctx.font='bold 12px system-ui';
      ctx.textAlign='center';
      ctx.fillText(piece.name,positions[0][0]+cellSize/2,positions[0][1]+cellSize/2,cellSize-4);
    }
    drawPieceBadges(ctx,piece,xy(Math.min(...piece.cells)),xy(Math.max(...piece.cells)));
    ctx.restore();
  }
  return drawn;
}

  function draw(canvas, board, pictures) {
    const {rows, cols, stride, blocked, pieces} = board;
    canvas.width = cols * cellSize;
    canvas.height = rows * cellSize;
    const ctx = canvas.getContext('2d');
    const xy = cell => [(cell % stride) * cellSize, Math.floor(cell / stride) * cellSize];
    const locked = new Set(blocked);
    ctx.fillStyle = boardFrame;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const cell = row * stride + col;
        const [x, y] = xy(cell);
        if (locked.has(cell)) {
          ctx.fillStyle = '#7d725d';
          ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
          drawBadge(ctx, '×', x + cellSize / 2, y + cellSize / 2, 'locked');
        } else if (pictures.has('empty')) {
          ctx.drawImage(pictures.get('empty'), x, y, cellSize, cellSize);
        }
      }
    }
    return drawPhotoPieces(ctx,board,pictures,xy,locked);
  }

  async function boardFileName(board) {
    const {rows, cols, stride} = board;
    const withinBoard = cell => cell >= 0 && cell % stride < cols && Math.floor(cell / stride) < rows;
    const blocked = [...new Set(board.blocked.filter(withinBoard))].sort((a, b) => a - b);
    const pieces = board.pieces.map(piece => [piece.id, piece.awaken ?? 0, [...piece.cells].sort((a, b) => a - b)])
      .sort((a, b) => a[2][0] - b[2][0]);
    const input = new TextEncoder().encode(JSON.stringify([rows, cols, stride, blocked, pieces]));
    const hash = await crypto.subtle.digest('SHA-256', input);
    const id = Array.from(new Uint8Array(hash, 0, 12), byte => byte.toString(16).padStart(2, '0')).join('');
    return '法宝摆盘-' + id + '.png';
  }

  async function saveCanvas(canvas, board) {
    if (!board) return;
    const margin = 6;
    const framed = document.createElement('canvas');
    framed.width = canvas.width + 2 * margin;
    framed.height = canvas.height + 2 * margin;
    const context = framed.getContext('2d');
    context.fillStyle = boardFrame;
    context.fillRect(0, 0, framed.width, framed.height);
    context.drawImage(canvas, margin, margin);
    const [blob, filename] = await Promise.all([
      new Promise((resolve, reject) => framed.toBlob(blob => blob ? resolve(blob) : reject(Error('图片编码失败')), 'image/png')),
      boardFileName(board),
    ]);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  class FabaoBoardPhoto extends HTMLElement {
    static observedAttributes = ['data-board-photo'];
    #version = 0;
    #board;
    #renderedBoard;
    #galleryState;

    connectedCallback() {
      if (this.panel) {
        this.#refresh();
        return;
      }
      const tabs = document.createElement('div');
      tabs.className = 'board-photo-tabs';
      tabs.setAttribute('role', 'tablist');
      tabs.setAttribute('aria-label', '摆盘显示方式');
      this.schematic = this.#createTab('示意图', 'fabao-schematic', 'schematic');
      this.photo = this.#createTab('真实截图', 'fabao-photo-panel', 'photo');
      tabs.append(this.schematic, this.photo);
      this.panel = document.createElement('div');
      this.panel.id = 'fabao-photo-panel';
      this.panel.setAttribute('role', 'tabpanel');
      this.panel.setAttribute('aria-labelledby', this.photo.id);
      const controls = document.createElement('div');
      controls.className = 'board-photo-controls';
      this.save = document.createElement('button');
      this.save.type = 'button';
      this.save.textContent = '保存 PNG';
      this.save.disabled = true;
      this.save.onclick = () => saveCanvas(this.canvas, this.#renderedBoard).catch(error => {
        this.note.textContent = '保存 PNG 失败：' + error.message;
      });
      this.download = document.createElement('button');
      this.download.type = 'button';
      this.download.className = 'board-photo-download';
      this.download.onclick = () => this.#downloadGallery();
      this.downloadNote = document.createElement('p');
      this.downloadNote.className = 'small muted';
      this.downloadNote.setAttribute('role', 'status');
      this.note = document.createElement('p');
      this.note.className = 'small muted';
      this.note.setAttribute('role', 'status');
      const frame = document.createElement('div');
      frame.className = 'board-photo-frame';
      this.canvas = document.createElement('canvas');
      this.canvas.setAttribute('aria-label', '法宝摆盘截图风格预览');
      this.canvas.hidden = true;
      frame.append(this.canvas);
      controls.append(this.save, this.download);
      this.panel.append(frame, controls, this.downloadNote, this.note);
      this.append(tabs, this.panel);
      this.#renderGallery(canStoreGallery ? 'available' : 'unavailable');
      this.#setView(initialView());
    }

    #createTab(label, panelId, view) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.id = view === 'photo' ? 'fabao-photo-tab' : 'fabao-schematic-tab';
      tab.textContent = label;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panelId);
      tab.onclick = () => this.#chooseView(view);
      tab.onkeydown = event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const photo = event.key === 'End' || (event.key !== 'Home' && view === 'schematic');
        this.#chooseView(photo ? 'photo' : 'schematic');
        (photo ? this.photo : this.schematic).focus();
      };
      return tab;
    }

    #chooseView(view) {
      saveView(view);
      this.#setView(view);
    }

    #setView(view) {
      const photo = view === 'photo';
      this.dataset.view = view;
      this.schematic.setAttribute('aria-selected', String(!photo));
      this.photo.setAttribute('aria-selected', String(photo));
      this.schematic.tabIndex = photo ? -1 : 0;
      this.photo.tabIndex = photo ? 0 : -1;
      this.panel.hidden = !photo;
      if (photo) this.#checkGallery();
      this.#refresh();
    }

    #renderGallery(state, note = '') {
      this.#galleryState = state;
      this.download.textContent = {
        available:'下载图库', checking:'下载图库', loading:'下载中…',
        complete:'图库已下载', failed:'重试下载图库', unavailable:'下载图库'
      }[state];
      this.download.disabled = !['available', 'failed'].includes(state);
      this.downloadNote.textContent = note || (state === 'available'
        ? '约 ' + (galleryBytes / 1e6).toFixed(1) + ' MB，下载后可重复使用。'
        : state === 'unavailable' ? '当前浏览器无法保存离线图库。' : '');
      this.downloadNote.hidden = !this.downloadNote.textContent;
    }

    async #checkGallery() {
      if (!canStoreGallery || !['available', 'complete'].includes(this.#galleryState)) return;
      this.#renderGallery('checking');
      const ready = await galleryReady().catch(() => false);
      this.#renderGallery(ready ? 'complete' : 'available');
    }

    async #downloadGallery() {
      if (!['available', 'failed'].includes(this.#galleryState)) return;
      const retry = this.#galleryState === 'failed';
      this.#renderGallery('loading', '正在下载约 ' + (galleryBytes / 1e6).toFixed(1) + ' MB 的图库…');
      try {
        const save = () => downloadGallery((done, total) => {
          if (done === total || done % 8 === 0) this.downloadNote.textContent = '已保存 ' + done + ' / ' + total + ' 张';
        }, retry);
        if (navigator.locks?.request) await navigator.locks.request(galleryCacheName, save);
        else await save();
        this.#renderGallery('complete', '本浏览器已缓存整套图库。');
        if (!this.panel.hidden) this.#refresh();
      } catch {
        this.#renderGallery('failed', '下载未完成，已保存的图片会在重试时复用。');
      }
    }

    attributeChangedCallback(name, oldValue, value) {
      if (value === oldValue || !value) return;
      this.#board = JSON.parse(value);
      this.#refresh();
    }

    disconnectedCallback() {
      this.#version++;
    }

    async #refresh() {
      if (!this.panel) return;
      const version = ++this.#version;
      if (this.panel.hidden) return;
      const board = this.#board;
      if (!board) return;
      this.save.disabled = true;
      this.note.textContent = '正在绘制…';
      const start = performance.now();
      const ids = ['empty', ...new Set(board.pieces.map(piece => piece.id))];
      const gallery = storedGallery();
      const loaded = await Promise.allSettled(ids.map(id => getImage(id, gallery)));
      if (version !== this.#version || !this.isConnected) return;
      const assets = loaded.flatMap(result => result.status === 'fulfilled' ? [result.value] : []);
      const images = new Map(assets.map(({id, bitmap}) => [id, bitmap]));
      const loadMs = performance.now() - start;
      const drawStart = performance.now();
      const drawn = draw(this.canvas, board, images);
      const drawMs = performance.now() - drawStart;
      this.canvas.hidden = false;
      this.#renderedBoard = board;
      this.save.disabled = false;
      const bytes = assets.reduce((sum, asset) => sum + asset.bytes, 0);
      const stats = {loadMs, drawMs, bytes, drawn, pieces: board.pieces.length, images: assets.length, running: Boolean(board.running)};
      this.dataset.metrics = JSON.stringify(stats);
      this.note.textContent = (board.running ? (board.pieces.length ? '求解中 · 当前最佳 · ' : '求解中 · 等待首个方案 · ') : '') + drawn + '/' + board.pieces.length +
        ' 件 · 读取与解码 ' + loadMs.toFixed(1) + ' ms · 绘制 ' + drawMs.toFixed(1) + ' ms · 新读 ' +
        (bytes / 1024).toFixed(1) + ' KiB';
    }
  }

  customElements.define('fabao-board-photo', FabaoBoardPhoto);
})();
