/* izach.tech service worker: offline courses, stories and the site shell. Bump VERSION on deploys that change cached files. */
const VERSION = 'iz-2026-12-06c';
const CORE = [
  '/', '/index.html', '/manifest.webmanifest', '/favicon.ico',
  '/assets/v2/content-articles.js', '/assets/v2/content-academy.js', '/assets/v2/content-academy-arabic.js',
  '/assets/v2/content-rumi.js', '/assets/v2/content-stories.js', '/assets/v2/stories-full.js',
  '/assets/v2/stories-full-thinkers.js', '/assets/v2/stories-full-exodus-gospels.js',
  '/assets/v2/brand/iz-glyph.webp', '/assets/v2/brand/iz-light.webp', '/assets/v2/brand/iz-dark.webp',
  '/assets/v2/brand/icon-192.png', '/assets/v2/life/headshot-sm.webp'
];
const EXTRA = { 'computer-packages': ['/docs/computer-packages-booklet.pdf'] };

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'iz-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function saveAll(urls, client, id){
  const c = await caches.open(VERSION); let done = 0, failed = 0; const q = urls.slice();
  const tell = m => client && client.postMessage(Object.assign({id}, m));
  async function worker(){ while(q.length){ const u = q.shift();
    try { if(!(await c.match(u))){ const res = await fetch(u, {cache:'no-cache'}); if(res.ok) await c.put(u, res); else failed++; } } catch(e){ failed++; }
    done++; if(done % 5 === 0 || done === urls.length) tell({type:'progress', done, total: urls.length}); } }
  await Promise.all([worker(),worker(),worker(),worker(),worker(),worker()]);
  tell({type:'saved', ok: failed === 0, failed, total: urls.length});
}
self.addEventListener('message', e => {
  const d = e.data || {}, client = e.source;
  if (d.type === 'save-course') e.waitUntil(saveAll(CORE.concat(EXTRA[d.id] || []), client, d.id));
  if (d.type === 'save-site') e.waitUntil(fetch('/offline-manifest.json', {cache:'no-cache'}).then(r => r.json()).then(m => saveAll(CORE.concat(m.files), client, 'site'))
    .catch(() => client && client.postMessage({type:'saved', id:'site', ok:false})));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.hostname.includes('goatcounter') || u.hostname.includes('zgo.at') || u.pathname.startsWith('/api/') || u.pathname.startsWith('/counter/') || u.pathname === '/offline-manifest.json') return;
  // Google Fonts: cache first
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open('iz-fonts').then(c => c.match(r).then(hit => hit || fetch(r).then(res => { c.put(r, res.clone()); return res; }))));
    return;
  }
  // Cross-origin images (client logos on mobkazi.com): cache whatever we have seen
  if (u.origin !== location.origin) {
    if (r.destination === 'image') e.respondWith(caches.open('iz-fonts').then(c => c.match(r).then(hit => {
      const net = fetch(r).then(res => { c.put(r, res.clone()); return res; }).catch(() => hit); return hit || net; })));
    return;
  }
  // Pages: network first, fall back to the cached app shell
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put('/index.html', cp)); return res; })
      .catch(() => caches.match('/index.html').then(x => x || caches.match('/'))));
    return;
  }
  // Videos and range requests: straight to network
  if (r.headers.has('range') || /\.(mp4|webm|zip)$/i.test(u.pathname)) return;
  // Everything else: stale-while-revalidate
  e.respondWith(caches.open(VERSION).then(c => c.match(r).then(hit => {
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
