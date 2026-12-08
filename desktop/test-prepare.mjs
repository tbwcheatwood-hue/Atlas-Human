import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, readdir, access} from 'node:fs/promises';
import {resolve, relative, dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {prepare,relativeSpecifier} from './prepare-assets.mjs';
const folder=await mkdtemp(resolve(tmpdir(),'atlas-desktop-test-'));
try{
 await prepare(folder);
 const html=await readFile(resolve(folder,'index.html'),'utf8');
 assert.match(html,/OFFLINE DESKTOP EDITION/);
 assert.doesNotMatch(html,/importmap|sw\.js|offline\.js|app\.webmanifest/);
 for(const x of ['sw.js','offline.js','app.webmanifest'])await assert.rejects(access(resolve(folder,x)));
 assert.equal(relativeSpecifier('loader.js','three/addons/loaders/GLTFLoader.js'),'./assets/three/examples/jsm/loaders/GLTFLoader.js');
 const files=await readdir(folder,{recursive:true,withFileTypes:true});
 for (const f of files.filter(f=>f.isFile()&&f.name.endsWith('.js'))){
  const p=resolve(f.parentPath,f.name), text=await readFile(p,'utf8');
  assert.doesNotMatch(text,/\bfrom\s*['"]three(?:['"]|\/addons\/)/,relative(folder,p));
  const imports=text.matchAll(/(?:^|\n)(?:import\s+[\s\S]{0,3500}?\sfrom\s+|export\s*\{[^}]+\}\s*from\s+)(['"])(\.\.?\/[^'"]+)\1/g);
  for(const [, ,spec] of imports)await access(resolve(dirname(p),spec));
 }
 const m=JSON.parse(await readFile(resolve(folder,'assets/anatomy/manifest.json'),'utf8'));
 assert.equal(m.systems.length,9);
 for(const s of m.systems)assert.equal((await readFile(resolve(folder,'assets/anatomy',s.file))).length,s.bytes);
 console.log('Verified desktop-only shell, local module paths, and all nine embedded layers.');
}finally{await rm(folder,{recursive:true,force:true});}
