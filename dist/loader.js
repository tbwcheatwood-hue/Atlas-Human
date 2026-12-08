import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
export async function loadManifest(){
 const res=await fetch('./assets/anatomy/manifest.json');
 if(!res.ok)throw Error('Manifest unavailable');
 return await res.json();
}
export function makeLoader(manifest,onLayer,onStatus){
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),layers=new Map();
 const status=new Map(manifest.systems.map(s=>[s.id,'idle']));
 async function load(id){
  if(layers.has(id))return layers.get(id);
  const spec=manifest.systems.find(s=>s.id===id);if(!spec)return null;
  status.set(id,'loading');onStatus(id,'loading');
  const task=loader.loadAsync('./assets/anatomy/'+spec.file).then(({scene})=>{
   onLayer(id,scene);status.set(id,'ready');onStatus(id,'ready');return scene;
  }).catch(e=>{
   layers.delete(id);status.set(id,'error');onStatus(id,'error');console.error('Anatomy layer '+id,e);return null;
  });
  layers.set(id,task);return task;
 }
 return {status,load};
}
