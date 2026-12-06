self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !['/', '/index.html'].includes(url.pathname)) return;

  // Fetch the latest server version. Project data and credentials stay outside the service worker cache.
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>MethodLab</title><body style="font:1rem system-ui;max-width:34rem;margin:10vh auto;padding:1rem"><h1>Connessione assente</h1><p>Ricollegati a Internet per aprire MethodLab e accedere ai dati Cloud.</p><a href="/">Riprova</a></body></html>',
    {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
