/* Increment VERSION when changing the app shell or anatomy assets. */
const VERSION = 'v2-workbench-1';
const root = new URL('./', self.registration.scope);
const namePrefix = 'atlas-human:' + root.pathname + ':';
const cacheName = namePrefix + VERSION;
const index = new URL('index.html', root).href;
const readyMarker = new URL('__atlas_offline_ready__', root).href;
const core = [
  'index.html','atlas.css','atlas.js','details.js','scene.js','loader.js',
  'dissection.js','camera.js','ui.js','state.js','offline.js',
  'app.webmanifest','icon.svg','app-icon-192.png','app-icon-512.png',
  'assets/anatomy/manifest.json','assets/anatomy/LICENSE.md','assets/three/LICENSE',
  'assets/three/build/three.module.js','assets/three/build/three.core.js',
  'assets/three/examples/jsm/controls/OrbitControls.js',
  'assets/three/examples/jsm/libs/meshopt_decoder.module.js',
  'assets/three/examples/jsm/loaders/GLTFLoader.js',
  'assets/three/examples/jsm/utils/BufferGeometryUtils.js',
];
const layers = [
  'integumentary','skeletal','muscular','cardiovascular','respiratory',
  'nervous','digestive','urinary','other',
].map(id => 'assets/anatomy/' + id + '.glb');
const paths = [...core, ...layers];
const known = new Map(paths.map(path => [new URL(path, root).href, path]));
const downloads = new Set();
let inflight;

function permitted(request, response, path) {
  if (!response || response.status !== 200 || response.redirected ||
      response.type === 'opaque' || response.type === 'opaqueredirect') return false;
  const dst = new URL(response.url || request.url);
  if (dst.origin !== root.origin || dst.pathname !== new URL(path, root).pathname &&
      !(path === 'index.html' && dst.pathname === root.pathname)) return false;
  const contentType = response.headers.get('Content-Type') || '';
  if (/\.html$/.test(path)) return /\btext\/html\b/i.test(contentType);
  if (/\.js$/.test(path)) return /\b(javascript|ecmascript)\b/i.test(contentType);
  if (/\.(json|webmanifest)$/.test(path)) return /\b(json|manifest)\b/i.test(contentType);
  if (/\.css$/.test(path)) return /\btext\/css\b/i.test(contentType);
  if (/\.glb$/.test(path)) return /\b(model\/gltf-binary|application\/octet-stream)\b/i.test(contentType);
  if (/\.png$/.test(path)) return /\bimage\/png\b/i.test(contentType);
  if (/\.svg$/.test(path)) return /\bimage\/svg\+xml\b/i.test(contentType);
  return !/\btext\/html\b/i.test(contentType);
}

async function validate(path, response) {
  if (path === 'index.html') {
    const body = await response.clone().text();
    if (!body.includes('id="stage"') || !body.includes('atlas.js')) throw Error('Expected Atlas Human app shell.');
  }
  if (path.endsWith('.glb')) {
    const b = await response.clone().arrayBuffer();
    const v = new DataView(b);
    if (b.byteLength < 20 || v.getUint32(0, true) !== 0x46546c67 || v.getUint32(4, true) !== 2 ||
        v.getUint32(8, true) !== b.byteLength) throw Error('Incomplete or invalid GLB asset.');
  }
}

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    self.clients.claim(),
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(namePrefix) && k !== cacheName).map(k => caches.delete(k)))),
  ]));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Range')) return;
  const target = new URL(request.url);
  if (target.origin !== root.origin || !target.pathname.startsWith(root.pathname)) return;
  // Ignore account routes, external links, and arbitrary URLs.
  const canonical = target.pathname === root.pathname && request.mode === 'navigate'
    ? index : target.origin + target.pathname;
  const path = known.get(canonical);
  if (!path || (request.mode === 'navigate' && path !== 'index.html')) return;
  event.respondWith(serve(request, canonical, path));
});
async function serve(request, canonical, path) {
  let response;
  try { response = await fetch(request); }
  catch {
    const cache = await caches.open(cacheName);
    return (await cache.match(canonical)) || Response.error();
  }
  // Only cache authenticated app responses, never redirected HTML or sign-in failures.
  if (permitted(request, response, path)) {
    try {
      if (path === 'index.html' || path.endsWith('.glb')) await validate(path, response);
      const cache = await caches.open(cacheName);
      await cache.put(canonical, response.clone());
    } catch { /* Storage or markup errors must not break the network response. */ }
  }
  return response;
}

function send(port, value) { try { port.postMessage(value); } catch {} }
function broadcast(value) { downloads.forEach(port => send(port, value)); }
async function check() {
  const cache = await caches.open(cacheName);
  const keys = new Set((await cache.keys()).map(request => request.url));
  return keys.has(readyMarker) && paths.every(path => keys.has(new URL(path, root).href));
}
async function download() {
  const cache = await caches.open(cacheName);
  await cache.delete(readyMarker);
  let next = 0;
  let completed = 0;
  let firstError;
  await Promise.all(Array.from({length:3}, async () => {
    while (!firstError && next < paths.length) {
      const path = paths[next++];
      const url = new URL(path, root).href;
      try {
        const request = new Request(url, {cache:'reload', credentials:'same-origin'});
        const response = await fetch(request);
        if (!permitted(request, response, path)) throw Error('Resource unavailable or access changed.');
        await validate(path, response);
        await cache.put(url, response);
        broadcast({state:'progress', done:++completed, total:paths.length});
      } catch (error) {
        firstError ||= Error(path + ': ' + error.message);
      }
    }
  }));
  if (firstError) throw firstError;
  await cache.put(readyMarker, new Response(VERSION));
  if (!await check()) throw Error('Browser storage did not retain every asset.');
}
self.addEventListener('message', event => {
  const port = event.ports[0];
  if (!port || !event.source || !event.source.url ||
      !event.source.url.startsWith(root.href)) return;
  if (event.data?.type === 'ATLAS_OFFLINE_STATUS') {
    event.waitUntil(check().then(ready => send(port, {state:ready ? 'ready' : 'missing'}))
      .catch(() => send(port, {state:'error'})));
  } else if (event.data?.type === 'ATLAS_OFFLINE_DOWNLOAD') {
    downloads.add(port);
    if (!inflight) inflight = download()
      .then(() => broadcast({state:'ready'}))
      .catch(error => broadcast({state:'error', detail:error.message}))
      .finally(() => {downloads.clear(); inflight = null;});
    event.waitUntil(inflight);
  }
});
