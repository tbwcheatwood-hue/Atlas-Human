import {cp, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {dirname, relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {pathToFileURL} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const vendor='assets/three/';
export const desktopBundle=resolve(root,'desktop/.bundle');
export function relativeSpecifier(file, spec) {
  let path;
  if (spec==='three') path=vendor+'build/three.module.js';
  else if (spec.startsWith('three/addons/')) path=vendor+'examples/jsm/'+spec.slice('three/addons/'.length);
  else return spec;
  const result=relative(dirname(file),path).split(sep).join('/');
  return result.startsWith('.')?result:'./'+result;
}
export async function prepare(out=desktopBundle) {
  await rm(out,{recursive:true,force:true});
  await cp(resolve(root,'dist'),out,{recursive:true,filter:src=>!['app.webmanifest','offline.js','sw.js'].includes(relative(resolve(root,'dist'),src))});
  const index=resolve(out,'index.html');
  let html=await readFile(index,'utf8');
  html=html.replace(/<link rel="manifest"[^>]*>/,'')
    .replace(/<script type="importmap">[\s\S]*?<\/script>/,'')
    .replace(/<script type="module" src="\.\/offline\.js"><\/script>/,'')
    .replace(/<span id="offlineStatus" role="status"><\/span>/,'<span>OFFLINE DESKTOP EDITION</span>');
  await writeFile(index,html);
  const files=await readdir(out,{recursive:true,withFileTypes:true});
  for (const f of files) {
    if(!f.isFile()||!f.name.endsWith('.js'))continue;
    const full=resolve(f.parentPath,f.name), original=await readFile(full,'utf8');
    const name=relative(out,full);
    const adjusted=original.replace(/(\bfrom\s*)(['"])(three(?:\/addons\/[^'"]+)?)\2/g,
      (_,pre,quote,spec)=>pre+quote+relativeSpecifier(name,spec)+quote);
    if(adjusted!==original)await writeFile(full,adjusted);
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)await prepare();
