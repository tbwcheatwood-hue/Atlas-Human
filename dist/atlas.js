import {makeState,shown,hide,undoHide,resetDissection,searchIndex,shuffle} from './state.js';
import {makeSlices,offsetFor} from './dissection.js';
import {makeScene} from './scene.js';
import {loadManifest,makeLoader} from './loader.js';
import {makeCamera} from './camera.js';
import {makeUI,$} from './ui.js';
import * as ref from './details.js';
const getSaved=()=>{try{return JSON.parse(localStorage.getItem('atlas-human-saved')||'[]');}catch{return [];}};
try{
 const data=await loadManifest();
 const state=makeState(data,getSaved()),slices=makeSlices(data.bounds);
 let world, ui, camera;
 try{world=makeScene($('stage'),state,slices);}catch(e){console.warn('WebGL viewer unavailable',e);}
 const loader=world?makeLoader(data,(id,group)=>world.addLayer(id,group),()=>ui?.visual()):null;
 if(world)camera=makeCamera(world.camera,world.controls,data.bounds,{onView(v){state.view=v;ui?.visual();}});
 const index=searchIndex(data.structures,ref.structureNotes);
 function focusFrame(entry,preset,immediate=false){
  if(!camera)return;
  camera.frame({view:preset==='orbit'?undefined:preset,entry,extra:entry?0:state.explode*.55,offset:entry?offsetFor(entry,state.explode,state.explodeMode):undefined,immediate});
 }
 function drawState(full=true){world?.sync();if(full)ui?.render();else ui?.visual();}
 function showLayer(s){state.visible.add(s);loader?.load(s);}
 function activate(id,{fly=false,focus=state.focus,keepSlice=false}={}){
  const entry=state.byId.get(id);if(!entry)return;
  if(state.quiz)exitQuiz();
  state.selected=id;state.hidden.delete(id);state.history=state.history.filter(h=>h.id!==id);state.focus=!!focus;
  showLayer(entry.system);
  if(!keepSlice)slices.reset();
  if(fly||focus)focusFrame(entry);
  drawState();
 }
 function layer(id){
  if(state.quiz)return;
  if(loader?.status.get(id)==='error')showLayer(id);
  else if(state.visible.has(id)){
   state.visible.delete(id);
   if(state.byId.get(state.selected)?.system===id){state.selected=null;state.focus=false;focusFrame(null,state.view);}
  }else showLayer(id);
  drawState();
 }
 function ghost(id){
  if(state.quiz)return;
  if(state.ghost.has(id))state.ghost.delete(id);else{showLayer(id);state.ghost.add(id);}
  drawState();
 }
 function hideSelected(id=state.selected){
  if(!world||state.quiz||!id)return;
  if(hide(state,id))drawState();
 }
 function undo(){
  if(state.quiz)return;
  if(undoHide(state)){
   const e=state.byId.get(state.selected);if(e)showLayer(e.system);
   if(state.focus&&e)focusFrame(e);
   drawState();
  }
 }
 function reset(){
  if(state.quiz)return;
  resetDissection(state);slices.reset();
  for(const s of state.visible)loader?.load(s);
  focusFrame(null,'front');drawState();
 }
 function fit(){focusFrame(state.quiz?state.byId.get(state.quiz.activeId):state.focus?state.byId.get(state.selected):null,state.view);}
 function save(id){
  state.saved.has(id)?state.saved.delete(id):state.saved.add(id);
  try{localStorage.setItem('atlas-human-saved',JSON.stringify([...state.saved]));}catch{}
  ui.render();
 }
 function startQuiz(){
  if(state.quiz||!world)return;
  const visible=data.structures.filter(x=>shown(state,x)&&loader.status.get(x.system)==='ready');
  if(!visible.length)return;
  const pool=shuffle(visible).slice(0,8).map(x=>x.id);
  state.quiz={pool,index:0,answer:null,activeId:null,options:[],correct:0,done:false,previous:{selected:state.selected,focus:state.focus,view:state.view,explode:state.explode,slices:Object.entries(slices.controls).map(([a,c])=>[a,{on:c.on,position:c.position,flipped:c.flipped}])}};
  state.explode=0;slices.reset();quizStep();
 }
 function quizStep(){
  const q=state.quiz,x=state.byId.get(q.pool[q.index]);q.activeId=x.id;q.answer=null;state.selected=x.id;
  const rest=shuffle(data.structures.filter(y=>y.name!==x.name&&y.system===x.system));
  const other=shuffle(data.structures.filter(y=>y.name!==x.name&&y.system!==x.system));
  const names=new Set([x.name]);const opts=[x.id];
  for(const a of [...rest,...other]){if(names.has(a.name))continue;names.add(a.name);opts.push(a.id);if(opts.length>=4)break;}
  q.options=shuffle(opts);focusFrame(x);drawState();
 }
 function exitQuiz(){
  if(!state.quiz)return;
  const {previous}=state.quiz;state.quiz=null;state.selected=previous.selected;state.focus=previous.focus;state.explode=previous.explode;
  for(const [axis,props] of previous.slices)slices.set(axis,props);
  focusFrame(state.focus?state.byId.get(state.selected):null,previous.view);drawState();
 }
 const actions={layer,ghost,hide:hideSelected,undo,reset,fit,save,startQuiz,exitQuiz,
  select:(id,fly)=>activate(id,{fly}),
  focus:(id,on)=>{activate(id,{focus:on,fly:on});if(!on)focusFrame(null,state.view);},
  view:v=>focusFrame(state.quiz?state.byId.get(state.quiz.activeId):state.focus?state.byId.get(state.selected):null,v),
  slice:(axis,p)=>{slices.set(axis,p);drawState(false);},
  explode:(v,end)=>{state.explode=v;if(end)fit();drawState(false);},
  explodeMode:v=>{state.explodeMode=v;fit();drawState(false);},
  answer:id=>{const q=state.quiz;if(!q||q.answer)return;q.answer=id;q.correct+=Number(id===q.activeId);ui.render();},
  nextQuiz:()=>{const q=state.quiz;if(!q||!q.answer)return;if(++q.index>=q.pool.length){q.done=true;ui.render();}else quizStep();}
 };
 ui=makeUI(state,slices,loader,index,actions,!!world);
 ui.render();
 if(world){
  const cv=world.canvas;let down;
  cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
  cv.addEventListener('pointerup',e=>{
   if(e.button!==0||state.quiz||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
   const id=world.pick(e);
   if(id)activate(id,{keepSlice:true,focus:false});
   else if(state.selected){state.selected=null;state.focus=false;drawState();}
  });
  cv.addEventListener('dblclick',e=>{
   if(state.quiz)return;
   const id=world.pick(e);if(id)activate(id,{fly:true,focus:true,keepSlice:true});
  });
  document.addEventListener('keydown',e=>{
   if(state.quiz||$('info').open||e.target.closest?.('input, textarea, select, [contenteditable=true]'))return;
   if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&e.key.toLowerCase()==='h'&&state.selected){e.preventDefault();hideSelected();}
   if((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==='z'&&state.history.length){e.preventDefault();undo();}
  });
  focusFrame(null,'front',true);
  world.renderer.setAnimationLoop(now=>{
   const moving=camera.tick(now);if(!world.draw(moving))return;
   const e=!state.quiz&&state.byId.get(state.selected);
   ui.labelAt(e?world.project(e):null,e?.name);
  });
  for(const s of state.visible)loader.load(s);
 }
}catch(e){$('message').hidden=false;$('message').textContent='The atlas could not load. Refresh to try again.';console.error(e);}
