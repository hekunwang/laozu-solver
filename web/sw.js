/* fabao offline release 5eb0671b25b1f0d2d1d9 */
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
      const early = resources.filter(row=>row===gear || row.name.startsWith('assets/talent-worker.'));
      const earlyResults = await download(cache, early);
      const results = earlyResults.concat(await download(cache, resources.filter(row => !early.includes(row))));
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
    let cached;
    try { cached=await (await caches.open(cacheName)).match(indexUrl); }
    catch { return fetch(request); }
    if (cached && request.cache === 'default') return cached;
    let verifiedDigest = false;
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
      verifiedDigest = true;
      const latest = await fetch(new Request(base, {
        cache:'no-store',credentials:'same-origin',signal:controller.signal,integrity:'sha256-'+digest
      }));
      if (!latest.ok || latest.redirected) throw Error('New page unavailable');
      // Never overwrite the old complete release with only a newer HTML file.
      // The page can render now; the new worker caches its whole release later.
      return latest;
    } catch (error) {
      if (cached) return cached;
      // An unavailable manifest must not leave an evicted homepage unusable.
      // Never bypass a digest check once a release manifest was accepted.
      if (!verifiedDigest) return fetch(request);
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
      return null;
    })().catch(()=>null).then(hit=>hit || fetch(event.request)));
  });
})({"version":"5eb0671b25b1f0d2d1d9","pageVersion":"587df5df8f4107e29fb1","resources":[{"name":"index.html","integrity":"sha256-UgDg/z4DtW/6fCZzbBZLr7lOgjkJ/x0NqJkk/T4vuYg="},{"name":"assets/app.86bbe3488a4f.js","integrity":"sha256-hrvjSIpPj/RTsiNZgbFqpfZkeb8ESeJBBUpKXcsdl1c="},{"name":"assets/app.f5cf1e889c94.css","integrity":"sha256-9c8eiJyUKZbWQAfjGNDIu7IVDJ0uMIktadbSWzq3oVs="},{"name":"assets/recognition-worker.a83780417670.js","integrity":"sha256-qDeAQXZwtONs6ZlMRmWcELiR6+fI7nRjeIdzp38Rdcc="},{"name":"assets/talent-worker.ce125477556b.js","integrity":"sha256-zhJUd1VrmIMyrqx7Oho+ev4+zmO6Aqwx/W3Gjp7Sg8E="},{"name":"assets/board-photo.efe1e55a40a3.js","integrity":"sha256-7+HlWkCjMA0Ienh6PLCP9hvP0FQlt9SSw/bzIr6Ou7E="},{"name":"assets/exact-worker.8cd4523b8487.js","integrity":"sha256-jNRSO4SHyYd+q3QmUc305lhn87AlTywqjSNXcRSlGYM="},{"name":"assets/offline-client.3bbf5e40ebeb.js","integrity":"sha256-O79eQOvrP8T+8ndfOuSdiLN8IOjrYIXYuel6gE3pPaw="},{"name":"assets/offline-icon-192.fe8f2ce50a08.png","integrity":"sha256-/o8s5QoIy8TyhblNMhx6qq36O2DY5zAmd/NMYybMjaU="},{"name":"assets/offline-icon-512.d7cef0341bf0.png","integrity":"sha256-187wNBvwKsgxRpS17TIQejT8BoesoF0yI3+kFHMHIcQ="},{"name":"app.webmanifest","integrity":"sha256-rY/eEdAqs0BLSRvuLpt1RpuaCC2zwpN/957YmUeD03c="},{"name":"assets/diagnostic.fc3546954736.js","integrity":"sha256-/DVGlUc2qALP6m/sgXjmiclpxUKj7Lg8IivyzKRpV6Y="}],"navigationTimeoutMs":4000});
