/* coi-sw.js — a tiny helper for solvra.html (Solvra Turbo).
 *
 * Browsers only let a web page use several processor threads when the page is "cross-origin isolated", which means its
 * HTML arrives with two extra headers. GitHub Pages can't send headers, so this service worker adds them to the
 * solvra page only (see the scope in solvra.html). The rest of Sovarexo is not touched, so sign-in and embeds there
 * keep working exactly as before.
 *
 * It does nothing else: no caching, no tracking, no changes to any other request.
 */
const MODE = new URL(self.location.href).searchParams.get('m') === 'credentialless' ? 'credentialless' : 'require-corp';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode !== 'navigate') return;                                    // only the page itself needs the headers
  if (r.cache === 'only-if-cached' && r.mode !== 'same-origin') return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.status === 0 || res.type === 'opaqueredirect') return res;
      const h = new Headers(res.headers);
      h.set('Cross-Origin-Embedder-Policy', MODE);
      h.set('Cross-Origin-Opener-Policy', 'same-origin');
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    }).catch(() => Response.error())
  );
});
