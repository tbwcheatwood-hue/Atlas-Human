import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const origin = 'https://atlas.invalid/atlas/';
const listeners = {};
const stored = new Map();
const cache = {
  keys: async () => [...stored.keys()].map(url => new Request(url)),
  match: async key => stored.get(key)?.clone(),
  put: async (key, response) => { stored.set(key, response.clone()); },
  delete: async key => stored.delete(key),
};
const manifest = JSON.parse(await readFile(new URL('./dist/assets/anatomy/manifest.json', import.meta.url)));
const types = {html:'text/html', js:'text/javascript', css:'text/css', json:'application/json',
  webmanifest:'application/manifest+json', png:'image/png', svg:'image/svg+xml',
  glb:'model/gltf-binary', md:'text/markdown'};
let network = 'normal';
const calls = [];
const sandbox = {
  URL, Request, Response, DataView,
  self: {registration:{scope:origin}, addEventListener:(key, fn) => listeners[key] = fn},
  caches: { open: async () => cache },
  fetch: async req => {
    calls.push(req.url);
    const path = req.url.slice(origin.length) || 'index.html';
    if (network === 'offline') throw TypeError('Offline');
    if (network === 'unauthorized') return new Response('Sign in', {status:401,headers:{'Content-Type':'text/html'}});
    if (network === 'login') return new Response('<h1>Sign in</h1>', {headers:{'Content-Type':'text/html'}});
    if (network === 'badMesh' && path.endsWith('.glb'))
      return new Response(new Uint8Array(5), {headers:{'Content-Type':'model/gltf-binary'}});
    // Read real build artifacts. The newer modules must exist before running this test.
    const body = await readFile(new URL('./dist/' + path, import.meta.url));
    return new Response(body, {headers:{'Content-Type':types[path.split('.').at(-1)] || 'text/plain'}});
  },
};
vm.runInNewContext(await readFile(new URL('./dist/sw.js', import.meta.url), 'utf8'), sandbox);
async function message(type) {
  const updates = [];
  let wait;
  listeners.message({data:{type}, source:{url:origin}, ports:[{postMessage:v => updates.push(v)}],
    waitUntil:p => {wait = p;}});
  await wait;
  return updates;
}
function request(path, headers) {
  let answer;
  listeners.fetch({request:new Request(new URL(path, origin), {headers}),
    respondWith:p => {answer = p;}});
  return answer;
}

assert.equal((await message('ATLAS_OFFLINE_STATUS')).at(-1).state, 'missing');
assert.equal(calls.length, 0, 'Checking status does not prefetch anything');
assert.equal((await request('index.html')).status, 200);
assert.equal(calls.length, 1, 'Ordinary navigation does not fetch every layer');
assert.equal(request('sign-in'), undefined, 'Authentication routes pass through');
assert.equal(request('https://another.invalid/file.js'), undefined, 'Cross-origin assets pass through');
assert.equal(request('assets/anatomy/muscular.glb', {'Range':'bytes=0-99'}), undefined);
network = 'login';
assert.equal(await (await request('index.html')).text(), '<h1>Sign in</h1>');
assert.equal((await message('ATLAS_OFFLINE_DOWNLOAD')).at(-1).state, 'error');
network = 'badMesh';
assert.equal((await message('ATLAS_OFFLINE_DOWNLOAD')).at(-1).state, 'error');
network = 'normal';
const completed = await message('ATLAS_OFFLINE_DOWNLOAD');
assert.equal(completed.at(-1).state, 'ready');
assert.equal(completed.at(-2).done, completed.at(-2).total);
assert.equal((await message('ATLAS_OFFLINE_STATUS')).at(-1).state, 'ready');
network = 'unauthorized';
assert.equal((await request('index.html')).status, 401, 'An auth failure does not serve cached HTML');
network = 'offline';
assert.match(await (await request('index.html')).text(), /id="stage"/);
for (const {file,bytes} of manifest.systems) {
  const response = await request('assets/anatomy/' + file);
  assert.equal((await response.arrayBuffer()).byteLength, bytes, file);
}
await cache.delete(new URL('assets/anatomy/muscular.glb', origin).href);
assert.equal((await message('ATLAS_OFFLINE_STATUS')).at(-1).state, 'missing', 'Eviction revokes readiness');
console.log('Verified offline save, all nine cached meshes, cache eviction, auth passthrough, and lazy start.');
