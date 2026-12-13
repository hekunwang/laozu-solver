(function () {
  'use strict';
  const base = new URL('../', document.currentScript.src);
  const status = document.getElementById('offline-status');
  const text = document.getElementById('offline-status-text');
  const pageVersion = document.querySelector('meta[name="fabao-page-release"]')?.content;
  if (!status || !text) return;
  let registration, watchedRegistration, ready = false, starting = false;
  let warmGear, gearFallback = false;
  let reportedController, reportedPageVersion, reportSequence = 0;
  function render(message, canRetry = false) {
    text.textContent = message;
    status.dataset.ready = String(ready);
    status.dataset.retry = String(canRetry);
    status.title = message + (canRetry ? '（点击重试）' : '');
    status.setAttribute('aria-label', status.title);
  }
  function renderReady() {
    gearFallback = false;
    render(navigator.onLine ? '当前页面已可离线使用，联网刷新会检查新版' : '离线使用中');
    finishGearWarmup();
  }
  function finishGearWarmup() {
    const warm = warmGear;
    warmGear = undefined;
    warm?.();
  }
  function canWarmGearDirectly() {
    if (ready) return true;
    if (!gearFallback || starting) return false;
    // An older controller can report during an update. Let a new installer
    // finish using the shared cache before starting the document Worker.
    return ![registration?.installing, registration?.waiting, registration?.active]
      .some(worker => ['installing', 'installed', 'activating'].includes(worker?.state));
  }
  function renderUnavailable(message) {
    render(message, true);
    gearFallback = true;
    if (canWarmGearDirectly()) finishGearWarmup();
  }
  function report(action = 'FABAO_OFFLINE_STATUS') {
    const worker = navigator.serviceWorker.controller;
    if (!worker) return;
    const sequence = ++reportSequence;
    const current = () => sequence === reportSequence && navigator.serviceWorker.controller === worker;
    const channel = new MessageChannel();
    if (action === 'FABAO_OFFLINE_REPAIR') render('正在后台准备离线使用…');
    const timer = setTimeout(() => {
      channel.port1.close();
      if (current() && !ready) renderUnavailable('离线准备未完成，联网后可重试');
    }, action === 'FABAO_OFFLINE_REPAIR' ? 60000 : 5000);
    channel.port1.onmessage = event => {
      clearTimeout(timer);
      channel.port1.close();
      if (!current()) return;
      reportedController = worker;
      reportedPageVersion = event.data?.type === 'FABAO_OFFLINE_STATUS' ? event.data.pageVersion : undefined;
      ready = event.data?.ready === true && Boolean(pageVersion) && reportedPageVersion === pageVersion;
      if (ready) renderReady();
      else renderUnavailable('离线资源未缓存完整，联网后可重试');
    };
    worker.postMessage({type: action,pageVersion}, [channel.port2]);
  }
  function matchingController() {
    return Boolean(pageVersion && reportedController &&
      navigator.serviceWorker.controller === reportedController && reportedPageVersion === pageVersion);
  }
  function watch(worker) {
    if (!worker) return;
    const changed = () => {
      if (worker.state === 'activated') report();
      else if (worker.state === 'redundant' && !ready) renderUnavailable('离线准备未完成，联网后可重试');
    };
    worker.addEventListener('statechange', changed);
    changed();
  }
  async function start() {
    if (starting) return;
    starting = true;
    if (!ready) render('正在后台准备离线使用…');
    try {
      registration = await navigator.serviceWorker.register(new URL('sw.js', base).href, {
        scope: base.href, updateViaCache: 'none'
      });
      if (registration !== watchedRegistration) {
        registration.addEventListener('updatefound', () => watch(registration.installing));
        watchedRegistration = registration;
      }
      watch(registration.installing);
      report();
      if (ready) renderReady();
      if (registration.active && !registration.installing) registration.update().catch(()=>{});
    } catch {
      if (!ready) renderUnavailable('离线准备未完成，联网后可重试');
    } finally {
      starting = false;
      if (canWarmGearDirectly()) finishGearWarmup();
    }
  }
  if (!window.isSecureContext || !('serviceWorker' in navigator) || !('caches' in window)) {
    render('当前浏览环境仅支持在线使用');
    return;
  }
  // The app calls this after the first paint and on opening screenshot import.
  // Give the installer first use of the shared HTTP cache on cold PWA visits.
  window.prepareFabaoOfflineRecognition = warm => {
    if (canWarmGearDirectly()) return false;
    if (!warmGear) { warmGear = warm; start(); }
    return true;
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => report());
  window.addEventListener('offline', () => { if (ready) renderReady(); });
  window.addEventListener('pageshow',()=>report());
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')report();});
  window.addEventListener('online', () => {
    if (ready) renderReady();
    else if (matchingController()) report('FABAO_OFFLINE_REPAIR');
    start();
  });
  status.addEventListener('click', () => {
    if (status.dataset.retry !== 'true') return;
    if (matchingController()) report('FABAO_OFFLINE_REPAIR');
    else start();
  });
  report();
  function schedule() {
    const idle=()=>{
      if (warmGear || registration || starting) return;
      start();
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(idle,{timeout:300});
    else setTimeout(idle,30);
  }
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, {once: true});
})();
