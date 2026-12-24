/* Guarda o app no aparelho, para abrir sem internet, e recebe livros pelo menu Compartilhar.
   Ao mudar qualquer arquivo da lista, suba o número da versão. */
const VERSAO = 'readnoir-1', RECEBIDOS = 'readnoir-recebidos';
const ARQUIVOS = [
  './',
  'instalar.js',
  'manifest.webmanifest',
  'vendor/purify.min.js',
  'fontes/fontes.css',
  'fontes/literata.woff2',
  'fontes/literata-ext.woff2',
  'fontes/literata-italico.woff2',
  'fontes/literata-ext-italico.woff2',
  'fontes/sofia-sans-400.woff2',
  'fontes/sofia-sans-500.woff2',
  'fontes/sofia-sans-600.woff2',
  'fontes/sofia-sans-700.woff2',
  'fontes/sofia-sans-800.woff2',
  'fontes/sofia-sans-extra-condensed-600.woff2',
  'fontes/sofia-sans-extra-condensed-700.woff2',
  'fontes/sofia-sans-extra-condensed-800.woff2',
  'icones/icone.svg',
  'icones/icone-192.png',
  'icones/icone-512.png'
];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSAO);
  await c.addAll(ARQUIVOS.map(a => new Request(a, { cache: 'reload' })));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  // só apaga o que é deste app: os outros sites do mesmo endereço também guardam coisas aqui
  for (const k of await caches.keys()) if (k.startsWith('readnoir-') && k !== VERSAO && k !== RECEBIDOS) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (e.request.method === 'POST' && u.pathname.endsWith('/receber')) return e.respondWith(recebe(e.request));
  if (e.request.method === 'GET') e.respondWith(e.request.mode === 'navigate' ? pagina(e.request) : guardado(e.request));
});

// A página vem da rede quando dá, para atualizar sozinha; sem rede, vem do aparelho.
async function pagina(req) {
  const c = await caches.open(VERSAO);
  try {
    const r = await fetch(req.url, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
    if (r.ok) await c.put('./', r.clone());
    return r;
  } catch { return await c.match('./') ?? Response.error(); }
}
async function guardado(req) {
  const c = await caches.open(VERSAO), g = await c.match(req, { ignoreSearch: true });
  if (g) return g;
  const r = await fetch(req);
  if (r.ok) await c.put(req, r.clone());
  return r;
}
// Android: Compartilhar > ReadNoir. O arquivo espera aqui até a página abrir.
async function recebe(req) {
  try {
    const c = await caches.open(RECEBIDOS);
    let i = 0;
    for (const f of (await req.formData()).getAll('livro')) await c.put(`./recebido-${Date.now()}-${i++}`, new Response(f, { headers: { 'x-nome': encodeURIComponent(f.name || 'livro.epub') } }));
  } catch {}
  return Response.redirect('./', 303);
}
