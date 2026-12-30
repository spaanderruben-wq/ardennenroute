// Offline support: keeps the page, map tiles, photos and fonts in the browser cache so the guide works without a signal.
const CACHE = 'ardennenroute-baeee71371';
const FILES = ["./","apple-touch-icon.png","fonts/barlow-condensed-latin-600-normal.woff2","fonts/barlow-condensed-latin-700-normal.woff2","fonts/barlow-latin-400-normal.woff2","fonts/barlow-latin-500-normal.woff2","fonts/barlow-latin-600-normal.woff2","icon-192.png","icon-512.png","img/p04.jpg","img/p12.jpg","img/p13.jpg","img/p20.jpg","img/p23.jpg","img/p25.jpg","img/p26.jpg","img/p31.jpg","img/p41.jpg","img/p43.jpg","img/p50.jpg","img/p53.jpg","img/p54.jpg","img/p58.jpg","img/p63.jpg","img/p66.jpg","img/p72.jpg","img/p78.jpg","img/p83.jpg","img/p86.jpg","manifest.webmanifest","tiles/10/525/348.png","tiles/10/525/349.png","tiles/10/525/350.png","tiles/10/526/347.png","tiles/10/526/348.png","tiles/10/526/349.png","tiles/10/527/343.png","tiles/10/527/344.png","tiles/10/527/345.png","tiles/10/527/346.png","tiles/10/527/347.png","tiles/10/527/348.png","tiles/10/528/338.png","tiles/10/528/339.png","tiles/10/528/340.png","tiles/10/528/341.png","tiles/10/528/342.png","tiles/10/528/343.png","tiles/10/528/344.png","tiles/10/528/345.png","tiles/10/528/346.png","tiles/10/528/347.png","tiles/10/528/348.png","tiles/10/529/338.png","tiles/10/529/339.png","tiles/10/529/340.png","tiles/10/529/341.png","tiles/10/529/342.png","tiles/11/1050/698.png","tiles/11/1050/699.png","tiles/11/1050/700.png","tiles/11/1051/697.png","tiles/11/1051/698.png","tiles/11/1051/699.png","tiles/11/1051/700.png","tiles/11/1052/695.png","tiles/11/1052/696.png","tiles/11/1052/697.png","tiles/11/1053/695.png","tiles/11/1053/696.png","tiles/11/1054/695.png","tiles/11/1055/688.png","tiles/11/1055/689.png","tiles/11/1055/694.png","tiles/11/1055/695.png","tiles/11/1056/677.png","tiles/11/1056/678.png","tiles/11/1056/684.png","tiles/11/1056/685.png","tiles/11/1056/686.png","tiles/11/1056/687.png","tiles/11/1056/688.png","tiles/11/1056/689.png","tiles/11/1056/690.png","tiles/11/1056/691.png","tiles/11/1056/692.png","tiles/11/1056/693.png","tiles/11/1056/694.png","tiles/11/1056/695.png","tiles/11/1057/676.png","tiles/11/1057/677.png","tiles/11/1057/678.png","tiles/11/1057/679.png","tiles/11/1057/680.png","tiles/11/1057/681.png","tiles/11/1057/683.png","tiles/11/1057/684.png","tiles/11/1057/685.png","tiles/11/1057/686.png","tiles/11/1057/692.png","tiles/11/1057/693.png","tiles/11/1058/679.png","tiles/11/1058/680.png","tiles/11/1058/681.png","tiles/11/1058/682.png","tiles/11/1058/683.png","tiles/11/1058/684.png","tiles/11/1059/681.png","tiles/11/1059/682.png","tiles/11/1059/683.png","tiles/12/2101/1397.png","tiles/12/2101/1398.png","tiles/12/2101/1399.png","tiles/12/2101/1400.png","tiles/12/2102/1397.png","tiles/12/2102/1398.png","tiles/12/2103/1393.png","tiles/12/2103/1394.png","tiles/12/2104/1393.png","tiles/12/2104/1394.png","tiles/12/2105/1392.png","tiles/12/2105/1393.png","tiles/12/2106/1392.png","tiles/12/2106/1393.png","tiles/12/2112/1375.png","tiles/12/2112/1380.png","tiles/12/2112/1381.png","tiles/12/2112/1384.png","tiles/12/2112/1385.png","tiles/12/2112/1388.png","tiles/12/2112/1389.png","tiles/12/2113/1375.png","tiles/12/2113/1380.png","tiles/12/2113/1381.png","tiles/12/2113/1384.png","tiles/12/2113/1385.png","tiles/12/2113/1386.png","tiles/12/2113/1387.png","tiles/12/2113/1388.png","tiles/12/2113/1389.png","tiles/12/2114/1386.png","tiles/12/2114/1387.png","tiles/12/2116/1367.png","tiles/12/2116/1368.png","tiles/12/2118/1364.png","tiles/12/2118/1365.png","tiles/13/4211/2785.png","tiles/13/4225/2760.png","tiles/13/4225/2761.png","tiles/13/4226/2760.png","tiles/13/4226/2761.png","tiles/7/65/42.png","tiles/7/65/43.png","tiles/7/66/42.png","tiles/7/66/43.png","tiles/8/130/84.png","tiles/8/130/85.png","tiles/8/130/86.png","tiles/8/130/87.png","tiles/8/131/84.png","tiles/8/131/85.png","tiles/8/131/86.png","tiles/8/131/87.png","tiles/8/132/84.png","tiles/8/132/85.png","tiles/8/132/86.png","tiles/8/132/87.png","tiles/9/262/173.png","tiles/9/262/174.png","tiles/9/262/175.png","tiles/9/263/168.png","tiles/9/263/169.png","tiles/9/263/170.png","tiles/9/263/171.png","tiles/9/263/172.png","tiles/9/263/173.png","tiles/9/263/174.png","tiles/9/263/175.png","tiles/9/264/168.png","tiles/9/264/169.png","tiles/9/264/170.png","tiles/9/264/171.png","tiles/9/264/172.png","tiles/9/264/173.png","tiles/9/264/174.png","tiles/9/265/170.png","tiles/9/265/171.png","vendor/leaflet.css","vendor/leaflet.js"];

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    const c = await caches.open(CACHE);
    // Small batches: one failed file must not stop the rest from being saved.
    for (let i = 0; i < FILES.length; i += 8) {
      await Promise.all(FILES.slice(i, i + 8).map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () { /* retried on next visit */ });
      }));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    const names = await caches.keys();
    await Promise.all(names.filter(function (n) { return n.indexOf('ardennenroute-') === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const page = req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
  if (page) {
    // The page itself: newest version when online, saved copy when not.
    e.respondWith((async function () {
      const c = await caches.open(CACHE);
      try {
        const res = await fetch(req.url, { cache: 'no-cache' });
        if (res && res.ok) c.put('./', res.clone());
        return res;
      } catch (err) {
        return (await c.match('./')) || (await c.match(req)) || Response.error();
      }
    })());
    return;
  }
  e.respondWith((async function () {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res && res.ok) c.put(req, res.clone());
    return res;
  })());
});
