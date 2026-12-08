import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import {details,sections} from './details.js';
const $=id=>document.getElementById(id);
const node=(tag,value,cl)=>{const e=document.createElement(tag);if(value!=null)e.textContent=value;if(cl)e.className=cl;return e;};
const btn=(label,action,pressed)=>{const b=node('button',label);b.type='button';b.onclick=action;if(pressed!=null)b.setAttribute('aria-pressed',pressed);return b;};
const labels={integumentary:'Skin',skeletal:'Skeletal',muscular:'Muscular',cardiovascular:'Cardiovascular',respiratory:'Respiratory',nervous:'Nervous',digestive:'Digestive',urinary:'Urinary',other:'Other organs'};
const palette={integumentary:0xc3a38c,skeletal:0xd9ccad,muscular:0xb66059,cardiovascular:0xc9535e,respiratory:0x9d819d,nervous:0xd6b87c,digestive:0x9e9470,urinary:0xb8798a,other:0x8e9f98};
const abbreviations={L:"Left",R:"Right"};
const hex=x=>'#'+x.toString(16).padStart(6,'0');
const visible=new Set(['skeletal','cardiovascular','respiratory']);
let saved;try{saved=new Set(JSON.parse(localStorage.getItem('atlas-human-saved')||'[]'));}catch{saved=new Set();}
let savedOnly=false, selected=null, isolated=null, quiz=null, data, axis='', cameraView='front', busy=0;
const meshes=new Map(), byId=new Map(), groups=new Map(), pending=new Map(), failures=new Set();
const stage=$('stage'), ray=new THREE.Raycaster(), pointer=new THREE.Vector2(), tmp=new THREE.Vector3(), plane=new THREE.Plane();
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(39,1,.005,30);
let renderer, controls;
try{
 renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.localClippingEnabled=true;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.23;
 renderer.domElement.setAttribute('aria-label','3D body. Use the structure index to select anatomy with the keyboard.');
 stage.append(renderer.domElement);
 controls=new OrbitControls(camera,renderer.domElement);controls.minDistance=.04;controls.maxDistance=9;controls.enableDamping=true;controls.dampingFactor=.105;
 scene.add(new THREE.HemisphereLight(0xdeeeff,0x756654,2.3));
 for(const [c,int,pos] of [[0xffe8cf,2.6,[2,3,3]],[0xa4d4ff,1.7,[-3,1,-2]],[0xd7f5ed,1.3,[.5,1,-3]]]){const l=new THREE.DirectionalLight(c,int);l.position.set(...pos);scene.add(l);}
 const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};
 new ResizeObserver(size).observe(stage);size();
}catch(err){console.warn(err);}
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
function setStatus(){
 const n=data?.structures.filter(x=>!failures.has(x.system)&&(isolated?x.id===isolated:visible.has(x.system))).length||0;
 $('shown').textContent=data?n+' shown · '+data.structures.length+' total':'Loading atlas…';
 const msg=$('message');
 msg.hidden=Boolean(renderer)&&busy===0&&n>0;
 if(!renderer)msg.textContent='3D needs WebGL 2. The searchable anatomy index is still available.';
 else if(busy)msg.textContent='Loading anatomy layers…';
 else if(!n)msg.textContent=failures.size?'A layer failed to load. Toggle it to retry.':'Choose a body layer to show it.';
}
async function loadLayer(id){
 if(!renderer||groups.has(id))return;
 if(pending.has(id))return pending.get(id);
 const system=data.systems.find(s=>s.id===id);if(!system)return;
 failures.delete(id);busy++;setStatus();
 const p=loader.loadAsync('./assets/anatomy/'+system.file).then(gl=>{
   const g=gl.scene;g.traverse(o=>{if(!o.isMesh)return;const entry=byId.get(o.name);if(!entry){o.visible=false;return;}
   const color=entry.tissue==='vein'?0x6f83ae:entry.tissue==='nerve'?0xd6b87c:palette[id];
   const m=new THREE.MeshStandardMaterial({color,roughness:.78,metalness:0,side:THREE.DoubleSide});
   o.material=m;o.userData={id:entry.id,base:color};meshes.set(entry.id,o);
   });scene.add(g);groups.set(id,g);
 }).catch(e=>{failures.add(id);console.error('Unable to load anatomy layer:',id,e);}).finally(()=>{busy--;pending.delete(id);refreshScene();});
 pending.set(id,p);return p;
}
function coordinates(entry){return new THREE.Vector3(...entry.center);}
function refreshScene(){
 for(const [id,obj] of meshes){
  const layer=byId.get(id).system, active=selected===id;
  obj.visible=isolated?id===isolated:visible.has(layer);
  obj.material.color.setHex(active?0x91efce:obj.userData.base);
  obj.material.emissive.setHex(active?0x215b4d:0);
  const ghost=layer==='integumentary'&&visible.size>1&&!isolated;
  obj.material.transparent=ghost&&!active;obj.material.opacity=ghost&&!active?.2:1;obj.material.depthWrite=!obj.material.transparent;
  const clipping=axis?[plane]:[];if(obj.material.clippingPlanes?.length!==clipping.length){obj.material.clippingPlanes=clipping;obj.material.needsUpdate=true;}
 }
 setStatus();
}
function cameraAt(view,entry){
 if(!controls)return;
 const tgt=entry?coordinates(entry):new THREE.Vector3(0,.855,0);
 const min=entry?new THREE.Vector3(...entry.min):new THREE.Vector3(-.34,0,-.15);
 const max=entry?new THREE.Vector3(...entry.max):new THREE.Vector3(.34,1.71,.15);
 const spread=max.clone().sub(min);const fov=THREE.MathUtils.degToRad(camera.fov/2);
 const distance=Math.max(.15,Math.max(spread.y,Math.min(.85,Math.max(spread.x,spread.z))/Math.min(1,camera.aspect))/2/Math.tan(fov)*1.30+(entry?.id==='heart'?.05:0));
 let dir={front:[0,0,1],back:[0,0,-1],left:[1,0,0],right:[-1,0,0]}[view];
 if(!dir)dir=camera.position.clone().sub(controls.target).normalize().toArray();
 camera.position.copy(tgt).add(new THREE.Vector3(...dir).multiplyScalar(distance));
 controls.target.copy(tgt);controls.update();
 cameraView=view||cameraView;
 $('viewName').textContent=({front:'ANTERIOR VIEW',back:'POSTERIOR VIEW',left:'LEFT LATERAL',right:'RIGHT LATERAL'})[cameraView];
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===cameraView));
}
function updateCut(){
 axis=$('cut').value;$('depth').disabled=!axis;
 if(axis){let index='xyz'.indexOf(axis);const t=Number($('depth').value)/100;const n=[0,0,0];n[index]=-1;plane.normal.set(...n);plane.constant=THREE.MathUtils.lerp(data.bounds.min[index],data.bounds.max[index],t);}
 refreshScene();
}
const dot=system=>{const e=node('span',null,'dot');e.style.setProperty('--cl',hex(palette[system]));return e;};
function renderLayers(){
 $('layers').replaceChildren(...data.systems.map(s=>{
  const b=btn('',async()=>{if(quiz)exitQuiz();if(isolated)isolated=null;if(visible.has(s.id)&&!failures.has(s.id))visible.delete(s.id);else{visible.add(s.id);loadLayer(s.id);}
    render();},visible.has(s.id));b.setAttribute('aria-label',labels[s.id]+' layer');
  b.append(dot(s.id),node('span',labels[s.id]),node('small',s.structureCount,'count'));return b;
 }));
}
const alias={skull:'cranium head',mandible:'jaw',spinal:'spine back',femur:'thigh leg',tibia:'shin leg',scapula:'shoulder blade',clavicle:'collarbone',sternum:'breastbone',cerebrum:'brain',patella:'kneecap',humerus:'upper arm',radius:'forearm',ulna:'forearm'};
function searchText(x){return [x.name,x.id,labels[x.system],x.tissue,abbreviations[x.side],...Object.entries(alias).filter(([id])=>x.id.includes(id)).map(([,v])=>v)].join(' ').toLowerCase().replace(/[-(),]/g,' ');}
function renderList(){
 const q=$('search').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const entries=data.structures.filter(x=>(!savedOnly||saved.has(x.id))&&(q.length?q.every(w=>searchText(x).includes(w)):(savedOnly||visible.has(x.system)))).sort((a,b)=>a.name.localeCompare(b.name));
 $('savedOnly').setAttribute('aria-pressed',savedOnly);
 $('results').replaceChildren(...(entries.length?entries.map(x=>{const b=btn('',()=>{if(quiz)exitQuiz();select(x.id,true);});b.className='entry'+(selected===x.id?' selected':'');if(selected===x.id)b.setAttribute('aria-current','true');const e=node('span',x.name);e.append(node('small',labels[x.system]));b.append(dot(x.system),e);return b;}):[node('p',savedOnly?'No saved structures match.':'No structures match. Try a different search or turn on a layer.','empty')]));
}
function sourceLink(x){const e=node('a','Read the OpenStax chapter');e.href='https://openstax.org/books/anatomy-and-physiology-2e/pages/'+sections[x.system];e.target='_blank';e.rel='noopener noreferrer';return e;}
function overview(p){p.append(node('span','STRUCTURE INSPECTOR','eyebrow'),node('h2','Explore the body'),node('p','Click a structure in the model, or find it in the index. Combine layers to study how nearby structures fit together.','info-copy'),node('p','START HERE','eyebrow'));
 for(const id of ['heart','brain','lung-left','liver','skull'])if(byId.has(id)){const b=btn(byId.get(id).name,()=>{select(id,true);isolate(id);});b.className='linkbtn';p.append(b);}
}
function detailFor(x){
 const p=$('inspector');p.append(node('span','STRUCTURE INSPECTOR','eyebrow'),node('h2',x.name),node('span',labels[x.system],'tag'));
 if(x.side)p.append(node('span',abbreviations[x.side],'tag'));
 if(x.tissue)p.append(node('span',x.tissue.replaceAll('-',' '),'tag'));
 if(x.origin==='ahi-procedural')p.append(node('span','Procedural model','tag'));
 const counterpart=byId.get(x.id.replace(/-left$|\-right$/,(m)=>m==='-left'?'-right':'-left'));
 const fact=details[x.id]||details[x.id.replace(/-(left|right)$/,'')];
 if(fact)p.append(node('p',fact,'info-copy'));
 const span=x.max.map((m,i)=>((m-x.min[i])*100).toFixed(1)).join(' × ');
 p.append(node('p','Model span: '+span+' cm (width × height × depth). These are bounds within this reference model, not clinical measurements.','muted'));
 const row=node('div',null,'actionrow');
 row.append(btn('Focus',()=>cameraAt('',x)),btn(isolated===x.id?'Show context':'Isolate',()=>isolate(x.id)),btn(saved.has(x.id)?'★ Saved':'☆ Save',()=>{saved.has(x.id)?saved.delete(x.id):saved.add(x.id);try{localStorage.setItem('atlas-human-saved',JSON.stringify([...saved]));}catch{}render();},saved.has(x.id)));
 if(!renderer)Array.from(row.children).slice(0,2).forEach(b=>b.disabled=true);
 p.append(row);
 if(counterpart&&counterpart!==x){const b=btn('Compare: '+counterpart.name,()=>select(counterpart.id,true));b.className='linkbtn';p.append(b);}
 const family=data.structures.filter(t=>t.system===x.system&&t.id!==x.id).sort((a,b)=>coordinates(a).distanceTo(coordinates(x))-coordinates(b).distanceTo(coordinates(x))).slice(0,3);
 if(family.length){p.append(node('p','NEARBY IN THIS LAYER','eyebrow section-line'));for(const a of family){const b=btn(a.name,()=>select(a.id,true));b.className='linkbtn';p.append(b);}}
 p.append(node('p','FURTHER READING','eyebrow section-line'),sourceLink(x));
}
function renderInspector(){const p=$('inspector');p.replaceChildren();if(quiz)renderQuiz(p);else if(selected)detailFor(byId.get(selected));else overview(p);}
function select(id,focus=false){
 const x=byId.get(id);if(!x)return;
 selected=id;visible.add(x.system);if(isolated)isolated=id;
 if(axis){$('cut').value='';updateCut();}
 loadLayer(x.system);if(focus)cameraAt('',x);render();
}
function isolate(id){isolated=isolated===id?null:id;const x=byId.get(id);if(isolated){$('cut').value='';updateCut();cameraAt('',x);}render();}
function shuffle(v){const a=[...v];for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a;}
function startQuiz(){
 if(!renderer||!data)return;
 if(quiz)return;
 const candidates=['heart','brain','lung-left','liver','skull','aorta','spinal-cord','trachea','stomach','spleen','pancreas','diaphragm','mandible','urinary-bladder','cerebellum','small-intestine','large-intestine','sternum','sacrum','esophagus'].filter(id=>byId.has(id));
 quiz={questions:shuffle(candidates).slice(0,8),index:0,correct:0,answer:null,finished:false,previous:{visible:[...visible],selected,isolated,view:cameraView}};
 nextAnswer();
}
function nextAnswer(){
 quiz.answer=null;const id=quiz.questions[quiz.index],x=byId.get(id);
 const same=data.structures.filter(y=>y.id!==id&&y.system===x.system&&y.name!==x.name&&!y.name.includes('Grouped')).map(y=>y.id);
 quiz.options=shuffle([id,...shuffle(same).slice(0,3)]);
 if(quiz.options.length<4)quiz.options=shuffle([...new Set([id,...quiz.options,...shuffle(quiz.questions.filter(v=>v!==id))])].slice(0,4));
 isolated=id;select(id,true);
}
function renderQuiz(p){
 p.append(node('span','ACTIVE RECALL','eyebrow'));
 if(quiz.finished){
  p.append(node('h2',quiz.correct+' / '+quiz.questions.length+' correct'),node('p','Use the atlas to revisit unfamiliar structures, or start another round.','info-copy'));
  p.append(btn('Play again',()=>{exitQuiz();startQuiz();}),btn('Back to atlas',exitQuiz));return;
 }
 p.append(node('h2','Identify the structure'),node('p','Question '+(quiz.index+1)+' of '+quiz.questions.length+' · '+quiz.correct+' correct','muted'));
 const box=node('div',null,'study-list'),id=quiz.questions[quiz.index];
 for(const opt of quiz.options){
  const b=btn(byId.get(opt).name,()=>{quiz.answer=opt;quiz.correct+=Number(opt===id);render();});
  if(quiz.answer){b.disabled=true;if(opt===id)b.classList.add('correct');else if(opt===quiz.answer)b.classList.add('wrong');}
  box.append(b);
 }
 p.append(box);
 if(quiz.answer)p.append(node('p',quiz.answer===id?'Correct.':('Answer: '+byId.get(id).name), 'info-copy'),btn(quiz.index+1===quiz.questions.length?'See score':'Next structure',()=>{if(++quiz.index>=quiz.questions.length){quiz.finished=true;render();}else nextAnswer();}));
}
function exitQuiz(){
 if(!quiz)return;
 const prev=quiz.previous;quiz=null;visible.clear();prev.visible.forEach(id=>visible.add(id));selected=prev.selected;isolated=prev.isolated;cameraAt(prev.view,isolated?byId.get(isolated):null);render();
}
function render(){renderLayers();renderList();renderInspector();refreshScene();$('explore').setAttribute('aria-pressed',!quiz);$('study').setAttribute('aria-pressed',Boolean(quiz));}
function setEvents(){
 $('search').oninput=renderList;$('savedOnly').onclick=()=>{savedOnly=!savedOnly;renderList();};
 $('study').onclick=startQuiz;$('explore').onclick=exitQuiz;$('study').disabled=!renderer;
 $('about').onclick=()=>$('info').showModal();$('closeInfo').onclick=()=>$('info').close();
 $('cut').onchange=updateCut;$('depth').oninput=updateCut;
 $('fit').onclick=()=>cameraAt(cameraView,isolated?byId.get(isolated):null);
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>cameraAt(b.dataset.view,isolated?byId.get(isolated):null));
 if(!renderer){$('cut').disabled=true;$('fit').disabled=true;document.querySelectorAll('[data-view]').forEach(b=>b.disabled=true);return;}
 const cv=renderer.domElement;let start;
 cv.onpointerdown=e=>{start=[e.clientX,e.clientY];};
 cv.onpointerup=e=>{
  if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5||quiz)return;
  const r=cv.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
  ray.setFromCamera(pointer,camera);
  const pick=ray.intersectObjects([...meshes.values()].filter(o=>o.visible&&!o.material.transparent),false).find(hit=>!axis||plane.distanceToPoint(hit.point)>=0);
  if(pick)select(pick.object.userData.id);else{selected=null;render();}
 };
}
function frame(){
 controls.update();renderer.render(scene,camera);
 const callout=$('callout');const entry=!quiz&&selected&&byId.get(selected);
 if(entry&&meshes.get(entry.id)?.visible){
  tmp.copy(coordinates(entry)).project(camera);
  const x=(tmp.x+1)/2*stage.clientWidth,y=(1-tmp.y)/2*stage.clientHeight;
  callout.hidden=tmp.z>=1||x<5||y<40||x>stage.clientWidth-110||y>stage.clientHeight-105;
  if(!callout.hidden){callout.textContent=entry.name;callout.style.left=x+'px';callout.style.top=y+'px';}
 }else callout.hidden=true;
}
try{
 const res=await fetch('./assets/anatomy/manifest.json');if(!res.ok)throw Error('Manifest unavailable');
 data=await res.json();data.structures.forEach(x=>byId.set(x.id,x));
 setEvents();cameraAt('front');render();if(renderer){renderer.setAnimationLoop(frame);await Promise.all([...visible].map(loadLayer));}
}catch(e){$('message').hidden=false;$('message').textContent='The atlas could not load. Refresh to try again.';console.error(e);}
