import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {colors,shown} from './state.js';
import {offsetFor} from './dissection.js';
const profiles={integumentary:[.58,.05],skeletal:[.91,0],muscular:[.71,.01],cardiovascular:[.36,.02],respiratory:[.55,0],nervous:[.66,0],digestive:[.41,.015],urinary:[.35,.012],other:[.49,.015]};
function studio(renderer,scene){
 const room=new THREE.Scene();room.background=new THREE.Color(0x273b45);
 const cards=[];
 const panel=(w,h,color,intensity,at)=>{
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(intensity),side:THREE.DoubleSide}));
  mesh.position.set(...at);mesh.lookAt(0,0,0);room.add(mesh);cards.push(mesh);
 };
 panel(5,6,0xffe9d6,2.3,[4,4,3]);panel(2,5,0x97ccff,1.8,[-4,1,1]);
 panel(3,5,0xa9fbeb,2,[0,3,-4]);panel(4,2,0xffffff,2.5,[0,6,0]);
 const pmrem=new THREE.PMREMGenerator(renderer), env=pmrem.fromScene(room,.12);
 scene.environment=env.texture;scene.environmentIntensity=.75;pmrem.dispose();
 for(const m of cards){m.geometry.dispose();m.material.dispose();}
 return env;
}
function materialFor(entry){
 const base=entry.tissue==='vein'?0x657ba9:entry.tissue==='nerve'?0xd7b978:colors[entry.system];
 const [roughness,metalness]=profiles[entry.system];
 const material=new THREE.MeshPhysicalMaterial({color:base,roughness,metalness,clearcoat:entry.system==='cardiovascular'||entry.system==='urinary'?.22:0,clearcoatRoughness:.57,side:THREE.DoubleSide});
 const rim={value:0};
 const textureStyle={value:entry.system==='skeletal'?1:entry.system==='muscular'?2:0};
 material.onBeforeCompile=shader=>{
  shader.uniforms.atlasRim=rim;
  shader.uniforms.atlasTexture=textureStyle;
  shader.vertexShader='varying vec3 atlasWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\natlasWorld = (modelMatrix * vec4(position, 1.0)).xyz;');
  shader.fragmentShader='uniform float atlasRim;\nuniform float atlasTexture;\nvarying vec3 atlasWorld;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif (atlasTexture > 0.5) { vec3 pattern = atlasWorld * (atlasTexture < 1.5 ? vec3(330., 310., 300.) : vec3(650., 90., 440.)); float grain = sin(pattern.x + sin(pattern.y) + sin(pattern.z)) * sin(pattern.z - pattern.y); roughnessFactor = clamp(roughnessFactor + grain * .075, .24, 1.0); diffuseColor.rgb *= 1.0 + grain * (atlasTexture < 1.5 ? .037 : .055); }').replace('#include <opaque_fragment>','#include <opaque_fragment>\nfloat edge = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.7);\ngl_FragColor.rgb += vec3(.13,.58,.61) * edge * atlasRim;\ngl_FragColor.a = min(1.0, gl_FragColor.a + .18 * edge * atlasRim);');
 };
 return {material,base,rim};
}
export function makeScene(stage,state,slices){
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(39,1,.004,25),meshes=new Map();
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.localClippingEnabled=true;renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 const canvas=renderer.domElement;canvas.setAttribute('aria-label','Interactive 3D anatomy. The index is a keyboard alternative for picking structures.');stage.append(canvas);
 const controls=new OrbitControls(camera,canvas);controls.minDistance=.045;controls.maxDistance=9;controls.enableDamping=true;controls.dampingFactor=.11;controls.zoomToCursor=false;
 const env=studio(renderer,scene);
 let dirty=true;
 scene.add(new THREE.HemisphereLight(0xe2eefe,0x887968,1.05));
 for(const [c,int,pos] of [[0xffe8cf,1.8,[2,3,3]],[0x99d2ff,1.05,[-3,1,-2]],[0xcff5ec,1.0,[.5,1,-3]]]){
  const l=new THREE.DirectionalLight(c,int);l.position.set(...pos);scene.add(l);
 }
 const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);dirty=true;};
 const observer=new ResizeObserver(size);observer.observe(stage);size();
 function addLayer(id,group){
  group.traverse(o=>{
   if(!o.isMesh)return;
   const x=state.byId.get(o.name);
   if(!x||x.system!==id){o.visible=false;return;}
   const p=materialFor(x);o.material=p.material;
   meshes.set(x.id,{mesh:o,p,entry:x,initial:o.position.clone()});
  });
  scene.add(group);sync();
 }
 function sync(){
  dirty=true;
  controls.enablePan=!state.focus&&!state.quiz;
  for(const [id,{mesh,p,entry,initial}] of meshes){
   const active=state.selected===id;
   const q=state.quiz?.activeId;
   mesh.visible=q?id===q:shown(state,entry);
   mesh.position.copy(initial).add(offsetFor(entry,state.explode,state.explodeMode));
   const focused=state.focus&&state.selected&&!state.hidden.has(state.selected);
   const ghost=!active&&(focused||state.ghost.has(entry.system));
   const opacity=ghost?(focused?.10:.24):1;
   p.rim.value=ghost?1:0;
   if(p.material.transparent!==Boolean(ghost)||p.material.clippingPlanes?.length!==slices.active.length){
    p.material.transparent=Boolean(ghost);p.material.needsUpdate=true;
   }
   p.material.clippingPlanes=slices.active;p.material.depthWrite=!ghost;p.material.opacity=opacity;
   p.material.color.setHex(active?0x8ceac9:p.base);p.material.emissive.setHex(active?0x215b4d:0);
   mesh.renderOrder=ghost?2:0;
  }
 }
 const ray=new THREE.Raycaster(), mouse=new THREE.Vector2();
 function pick(e){
  const rect=canvas.getBoundingClientRect();
  mouse.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);
  scene.updateMatrixWorld(true);ray.setFromCamera(mouse,camera);
  const candidates=[...meshes.values()].filter(x=>x.mesh.visible).map(x=>x.mesh);
  const hits=ray.intersectObjects(candidates,false).filter(h=>!slices.clips(h.point));
  if(e.altKey)return hits[0]?.object.name??null;
  return (hits.find(h=>!h.object.material.transparent)||hits[0])?.object.name??null;
 }
 function project(entry){
  const mesh=meshes.get(entry.id)?.mesh;
  const center=new THREE.Vector3(...entry.center).add(offsetFor(entry,state.explode,state.explodeMode));
  if(!mesh?.visible||slices.clips(center))return null;
  const p=center.project(camera);if(p.z<-1||p.z>1)return null;
  return [(p.x+1)/2*stage.clientWidth,(1-p.y)/2*stage.clientHeight];
 }
 return {renderer,controls,camera,canvas,addLayer,sync,pick,project,draw(moving){const changed=controls.update();if(!dirty&&!changed&&!moving)return false;dirty=false;renderer.render(scene,camera);return true;},dispose(){observer.disconnect();renderer.setAnimationLoop(null);controls.dispose();env.dispose();renderer.dispose();}};
}
