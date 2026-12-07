/* fabao offline release 9a3ad0740926c6ebb79e */
(function offlineWorker(config) {
  'use strict';
  const base = self.registration.scope;
  const prefix = 'fabao-offline:' + encodeURIComponent(base) + ':';
  const cacheName = prefix + config.version;
  const indexUrl = new URL('index.html', base).href;
  const predecessorsUrl = new URL('__fabao-cache-predecessors__', base).href;
  const resources = config.resources.map(row => ({...row, url: new URL(row.name, base).href,
    // Static hosts canonicalize /index.html to /. Fetch the canonical root
    // directly, retaining the fixed cache key and HTML integrity digest.
    fetchUrl: row.name === 'index.html' ? base : new URL(row.name, base).href}));
  const allowed = new Set(resources.map(row => row.url));
  const gear = resources.find(row => /^assets\/recognition-worker\.[a-f0-9]{12}\.js$/.test(row.name));
  const clientPages = new Map();
  async function complete() {
    if (!(await caches.has(cacheName))) return false;
    const cache = await caches.open(cacheName);
    return (await Promise.all(resources.map(row => cache.match(row.url)))).every(Boolean);
  }
  async function download(cache, rows) {
    return Promise.allSettled(rows.map(async row => {
      const load = mode => fetch(new Request(row.fetchUrl, {
        cache: mode, credentials: 'same-origin', integrity: row.integrity
      }));
      // A fingerprinted asset may already be in the HTTP
      // cache from this navigation. Fetch still verifies its full SRI digest.
      let response;
      if (/^assets\/[^/]+\.[a-f0-9]{12}\.(?:js|css|png)$/.test(row.name)) {
        try { response = await load('force-cache'); } catch {}
      }
      if (!response?.ok || response.redirected) response = await load('reload');
      if (!response.ok || response.redirected) throw Error('Offline resource unavailable');
      await cache.put(row.url, response);
    }));
  }
  self.addEventListener('install', event => {
    event.waitUntil((async () => {
      const predecessors=(await caches.keys()).filter(name=>name.startsWith(prefix)&&name!==cacheName);
      const cache = await caches.open(cacheName);
      // Settle all writes before discarding an incomplete cache.
      const gearResults = gear ? await download(cache, [gear]) : [];
      const results = gearResults.concat(await download(cache, resources.filter(row => row !== gear)));
      if (results.some(result => result.status === 'rejected') || !(await complete())) {
        await caches.delete(cacheName);
        throw Error('Offline preparation incomplete');
      }
      // Remember only caches that predate this install. A status request from
      // an older worker must never delete a newer worker's staging cache.
      try { await cache.put(predecessorsUrl,new Response(JSON.stringify(predecessors))); }
      catch(error){await caches.delete(cacheName);throw error;}
      // Keep old pages running, but never let them block a newer navigation.
      // Their fingerprinted assets remain available in their original caches.
      await self.skipWaiting();
    })());
  });
  self.addEventListener('activate', event => {
    event.waitUntil((async () => {
      if (!(await complete())) throw Error('Offline cache incomplete');
      await self.clients.claim();
    })());
  });
  self.addEventListener('message', event => {
    if (!['FABAO_OFFLINE_STATUS', 'FABAO_OFFLINE_REPAIR'].includes(event.data?.type) || !event.ports?.[0]) return;
    event.waitUntil((async () => {
      let ready = false;
      try {
        if (event.source?.id && event.data.pageVersion) clientPages.set(event.source.id, event.data.pageVersion);
        if (event.data.type === 'FABAO_OFFLINE_REPAIR') {
          const cache = await caches.open(cacheName), missing = [];
          for (const row of resources) if (!(await cache.match(row.url))) missing.push(row);
          await download(cache, missing);
        }
        ready = (!event.data.pageVersion || event.data.pageVersion === config.pageVersion) && await complete();
        // Clean old releases only when every remaining page has identified
        // itself as this release. Unknown/legacy tabs retain their lazy assets.
        if (ready && event.data.pageVersion === config.pageVersion) {
          const pages = await self.clients.matchAll({type:'window',includeUncontrolled:true});
          if (pages.every(page => clientPages.get(page.id) === config.pageVersion)) {
            const record=await (await caches.open(cacheName)).match(predecessorsUrl);
            const predecessors=record?await record.json():[];
            if(Array.isArray(predecessors))for(const name of predecessors)
              if(typeof name==='string'&&name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
          }
        }
      } catch { /* Storage unavailable: keep online use and existing data intact. */ }
      event.ports[0].postMessage({type: 'FABAO_OFFLINE_STATUS', ready, version: config.version, pageVersion:config.pageVersion});
    })());
  });
  async function loadNavigation(request) {
    const cache = await caches.open(cacheName), cached = await cache.match(indexUrl);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), config.navigationTimeoutMs || 4000);
    try {
      // A tiny revalidated manifest decides whether the cached document is
      // current. Cache-Control on HTTP alone cannot update Cache Storage.
      const response = await fetch(new Request(new URL('manifest.json',base), {
        cache:'no-store',credentials:'same-origin',signal:controller.signal
      }));
      if (!response.ok) throw Error('Version check unavailable');
      const manifest = await response.json(), release = manifest.offline?.pageVersion || manifest.offline?.version;
      const document = manifest.files?.find(row=>row.name==='index.html');
      if (!/^[a-f0-9]{20}$/.test(release||'') || !/^[a-f0-9]{64}$/.test(document?.sha256||'')) throw Error('Invalid release manifest');
      if (release === config.pageVersion && cached) return cached;
      const digest = btoa(String.fromCharCode(...document.sha256.match(/../g).map(byte=>parseInt(byte,16))));
      const latest = await fetch(new Request(base, {
        cache:'no-store',credentials:'same-origin',signal:controller.signal,integrity:'sha256-'+digest
      }));
      if (!latest.ok || latest.redirected) throw Error('New page unavailable');
      // Never overwrite the old complete release with only a newer HTML file.
      // The page can render now; the new worker caches its whole release later.
      return latest;
    } catch (error) {
      if (cached) return cached;
      throw error;
    } finally { clearTimeout(timer); }
  }
  self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url), scope = new URL(base);
    if (url.origin !== scope.origin) return;
    const navigation = event.request.mode === 'navigate' &&
      (url.pathname === scope.pathname || url.pathname === new URL(indexUrl).pathname);
    // Cache only release assets: no APIs, uploads or unrelated pages.
    if (navigation) { event.respondWith(loadNavigation(event.request)); return; }
    const key = url.origin + url.pathname;
    const immutable = url.pathname.startsWith(scope.pathname+'assets/') && /\.[a-f0-9]{12}\.(?:js|css|png)$/.test(url.pathname);
    if (!allowed.has(key) && !immutable) return;
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      const current = await cache.match(key);
      if (current) return current;
      if (immutable) for (const name of await caches.keys()) {
        if (!name.startsWith(prefix) || name===cacheName) continue;
        const previous = await (await caches.open(name)).match(key);
        if (previous) return previous;
      }
      return fetch(event.request);
    })());
  });
})({"version":"9a3ad0740926c6ebb79e","pageVersion":"928977b474df206eb5b9","resources":[{"name":"index.html","integrity":"sha256-J18udUQYfOIXyaN/r++eBNMrJHwD9ReACxJfkImAUi8="},{"name":"assets/app.2ad14ef26ed0.js","integrity":"sha256-KtFO8m7QiD6Uu42VvgDzeEoOQMUOuI9WNmkZ3hQD4m0="},{"name":"assets/app.f5cf1e889c94.css","integrity":"sha256-9c8eiJyUKZbWQAfjGNDIu7IVDJ0uMIktadbSWzq3oVs="},{"name":"assets/recognition-worker.d2498ed8c491.js","integrity":"sha256-0kmO2MSR9GICvXtJPEs4KHiYY+nS29IpysYVYp1bCVk="},{"name":"assets/talent-worker.7365a6b40e68.js","integrity":"sha256-c2WmtA5oy0jDOGQ5WOj5fSvwAzlxS8gqKVWLW1fyx3g="},{"name":"assets/board-photo.9f7204d0eade.js","integrity":"sha256-n3IE0OrecAfZIoUNj9wxfXiBNZE3DAHhwKHXZ2Hr+4I="},{"name":"assets/exact-worker.2c87fd9b0bd6.js","integrity":"sha256-LIf9mwvWG9kgD0nGmp0wTdL2VeEcGgzV0404CAvgCAU="},{"name":"assets/offline-client.4ffcebd0df21.js","integrity":"sha256-T/zr0N8hllYhkoOMntLG91TUdfsfBl3D+K6dwr+nZGI="},{"name":"assets/offline-icon-192.fe8f2ce50a08.png","integrity":"sha256-/o8s5QoIy8TyhblNMhx6qq36O2DY5zAmd/NMYybMjaU="},{"name":"assets/offline-icon-512.d7cef0341bf0.png","integrity":"sha256-187wNBvwKsgxRpS17TIQejT8BoesoF0yI3+kFHMHIcQ="},{"name":"app.webmanifest","integrity":"sha256-rY/eEdAqs0BLSRvuLpt1RpuaCC2zwpN/957YmUeD03c="}],"navigationTimeoutMs":4000});
