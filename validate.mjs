import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root=new URL('./dist/assets/anatomy/',import.meta.url);
const data=JSON.parse(await readFile(new URL('manifest.json',root),'utf8'));
assert.equal(data.systems.length,9);
assert.equal(data.structures.length,250);
assert.equal(new Set(data.structures.map(x=>x.id)).size,250);
for(const s of data.systems){
  const file=await readFile(new URL(s.file,root));
  assert.equal(file.toString('ascii',0,4),'glTF');assert.equal(file.length,s.bytes);
  assert.equal(file.readUInt32LE(8),file.length);
  const gltf=JSON.parse(file.toString('utf8',20,20+file.readUInt32LE(12)));
  const nodes=new Set(gltf.nodes.filter(n=>n.mesh!=null).map(n=>n.name));
  const entries=data.structures.filter(x=>x.system===s.id);
  assert.equal(entries.length,s.structureCount);
  for(const entry of entries)assert(nodes.has(entry.id),entry.id);
}
console.log('Verified 250 mesh IDs, nine GLB layers and file sizes.');
