import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { details, sections, structureNotes } from './dist/details.js';

const root = process.argv[2]
  ? pathToFileURL(resolve(process.argv[2]) + sep)
  : new URL('./dist/assets/anatomy/', import.meta.url);
const data = JSON.parse(await readFile(new URL('manifest.json', root), 'utf8'));
const unique = (items, label) => {
  const ids = new Set();
  for (const id of items) {
    assert(typeof id === 'string' && id.trim(), 'Missing ' + label);
    assert(!ids.has(id), 'Duplicate ' + label + ': ' + id);
    ids.add(id);
  }
  return ids;
};
const populated = value => typeof value === 'string' && value.trim().length > 0;
const assertEqualIds = (actual, expected, layer) => {
  for (const id of actual) assert(expected.has(id), 'Orphan ' + layer + ': ' + id);
  for (const id of expected) assert(actual.has(id), 'Missing ' + layer + ': ' + id);
};
assert.equal(data.systems.length, 9, 'Expected nine manifest layers');
assert.equal(data.structures.length, 250, 'Expected 250 manifest structures');
const layerIds = unique(data.systems.map(s => s.id), 'manifest system ID');
const structureIds = unique(data.structures.map(n => n.id), 'manifest structure ID');
const bundleFiles = unique(data.systems.map(s => s.file), 'manifest GLB filename');
const directoryFiles = new Set((await readdir(root)).filter(name => name.endsWith('.glb')));
assertEqualIds(directoryFiles, bundleFiles, 'GLB file');
for (const n of data.structures) {
  assert(layerIds.has(n.system), 'Unknown layer for structure: ' + n.id);
  assert(populated(n.name), 'Missing display name: ' + n.id);
  for (const field of ['min', 'max', 'center']) {
    assert(Array.isArray(n[field]) && n[field].length === 3 && n[field].every(Number.isFinite),
      'Invalid ' + field + ' bounds: ' + n.id);
  }
  assert(n.min.every((min, axis) => min <= n.center[axis] && n.center[axis] <= n.max[axis]),
    'Inconsistent bounds: ' + n.id);
}
const globalMeshIds = new Set();
for (const layer of data.systems) {
  assert(/^[\w-]+\.glb$/.test(layer.file), 'Invalid bundle path: ' + layer.file);
  const file = await readFile(new URL(layer.file, root));
  assert(file.length >= 20 && file.toString('ascii', 0, 4) === 'glTF', 'Invalid GLB header: ' + layer.file);
  assert.equal(file.readUInt32LE(4), 2, 'Unsupported GLB version: ' + layer.file);
  assert.equal(file.length, layer.bytes, 'File size differs from manifest: ' + layer.file);
  assert.equal(file.readUInt32LE(8), file.length, 'Invalid GLB length: ' + layer.file);
  const jsonLength = file.readUInt32LE(12);
  assert(jsonLength > 0 && 20 + jsonLength <= file.length && file.toString('ascii', 16, 20) === 'JSON',
    'Invalid GLB JSON chunk: ' + layer.file);
  const gltf = JSON.parse(file.toString('utf8', 20, 20 + jsonLength));
  assert(Array.isArray(gltf.nodes) && Array.isArray(gltf.meshes), 'Invalid GLB object arrays: ' + layer.id);
  const entries = data.structures.filter(s => s.system === layer.id);
  assert.equal(entries.length, layer.structureCount, 'Manifest layer count differs: ' + layer.id);
  const expected = new Set(entries.map(n => n.id));
  const meshNodes = gltf.nodes.filter(n => n.mesh != null);
  const meshIds = unique(gltf.meshes.map(mesh => mesh.name), layer.id + ' mesh ID');
  const nodeIds = unique(meshNodes.map(node => node.name), layer.id + ' mesh-node ID');
  assertEqualIds(meshIds, expected, layer.id + ' mesh');
  assertEqualIds(nodeIds, expected, layer.id + ' mesh node');
  for (const node of meshNodes) {
    assert(Number.isInteger(node.mesh) && gltf.meshes[node.mesh]?.name === node.name,
      'Mesh-node reference does not match its mesh name in ' + layer.id + ': ' + node.name);
    assert(!globalMeshIds.has(node.name), 'Mesh ID appears in multiple layers: ' + node.name);
    globalMeshIds.add(node.name);
  }
}
assertEqualIds(new Set(Object.keys(sections)), layerIds, 'reference chapter');
for (const [id, description] of Object.entries(details)) {
  assert(structureIds.has(id), 'Unknown legacy description ID: ' + id);
  assert(populated(description), 'Empty legacy description: ' + id);
}
assertEqualIds(new Set(Object.keys(structureNotes)), structureIds, 'structure description');
for (const [id, note] of Object.entries(structureNotes)) {
  assert(populated(note.function), 'Missing functional description: ' + id);
  for (const field of ['bloodSupply', 'innervation', 'origin', 'insertion', 'latin', 'scope']) {
    if (field in note) assert(populated(note[field]), 'Empty ' + field + ': ' + id);
  }
  assert(populated(note.source), 'Missing reference source: ' + id);
  const ref = new URL(note.source);
  assert(ref.protocol === 'https:' && ref.hostname === 'openstax.org' &&
    ref.pathname.startsWith('/books/anatomy-and-physiology-2e/pages/'), 'Invalid source: ' + id);
  if (note.related) {
    assert(Array.isArray(note.related), 'Related links must be an array: ' + id);
    for (const key of unique(note.related, 'related ID for ' + id)) {
      assert(key !== id && structureIds.has(key), 'Broken related link: ' + id + ' -> ' + key);
    }
  }
}
const fields = ['function','latin','bloodSupply','innervation','origin','insertion','scope','related'];
console.log('Verified ' + globalMeshIds.size + ' one-to-one mesh and manifest IDs across ' +
  layerIds.size + ' GLB layers with exact descriptions; no orphan meshes or broken links.');
console.log('Metadata coverage: ' + fields.map(key => key + '=' +
  Object.values(structureNotes).filter(note => note[key] != null).length).join(', '));
