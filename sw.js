// Guarda o jogo para abrir sem internet. Com internet, sempre busca a versão mais nova.
const CACHE = 'festa-pinhata-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Outros projetos podem dividir o mesmo domínio: só apaga caches deste jogo.
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('festa-pinhata-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const own = url.href.startsWith(self.registration.scope);
  const font = FONTS.includes(url.hostname);
  if (e.request.method !== 'GET' || !(own || font)) return; // a contagem de visitas passa direto
  const key = e.request.mode === 'navigate' ? './' : e.request;
  const net = () => fetch(e.request).then(r => {
    if (r.ok || (font && r.type === 'opaque')) {
      const copy = r.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy)));
    }
    return r;
  });
  e.respondWith(font
    ? caches.match(key).then(r => r || net())
    : net().catch(() => caches.match(key).then(r => r || Response.error())));
});
