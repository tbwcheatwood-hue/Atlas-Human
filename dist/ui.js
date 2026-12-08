import {systemLabels,colors,hex,views,rank,shown} from './state.js';
import {sliceAxes} from './dissection.js';
import * as ref from './details.js';
export const $=id=>document.getElementById(id);
const node=(tag,value,cl)=>{const e=document.createElement(tag);if(value!=null)e.textContent=value;if(cl)e.className=cl;return e;};
const btn=(label,action,pressed)=>{const b=node('button',label);b.type='button';b.onclick=action;if(pressed!=null)b.setAttribute('aria-pressed',pressed);return b;};
const dot=system=>{const e=node('span',null,'dot');e.style.setProperty('--cl',hex(colors[system]));return e;};
const notes=ref.structureNotes??{};
const chapter='https://openstax.org/books/anatomy-and-physiology-2e/pages/';
const relevantFacts={function:'Function',bloodSupply:'Blood supply',innervation:'Innervation',origin:'Origin',insertion:'Insertion'};
const asText=value=>Array.isArray(value)?value.join('; '):value;
export function makeUI(state,slices,loader,search,actions,has3D){
 const layerMap=new Map();
 for(const s of state.manifest.systems){
  const row=node('div',null,'layer-row');
  const b=btn('',()=>actions.layer(s.id));b.setAttribute('aria-label',systemLabels[s.id]+' layer');
  const label=node('span',systemLabels[s.id]), count=node('small',s.structureCount,'count');
  b.append(dot(s.id),label,count);
  const ghost=btn('Ghost',()=>actions.ghost(s.id));ghost.className='ghost-toggle';ghost.setAttribute('aria-label','Ghost '+systemLabels[s.id]+' layer');
  if(!has3D)ghost.disabled=true;
  row.append(b,ghost);$('layers').append(row);layerMap.set(s.id,{b,ghost,count});
 }
 const viewControls=[],gizmoLabels={top:'S',left:'L',front:'A',right:'R',back:'P',bottom:'I'};
 for(const view of Object.keys(views)){
  const b=btn(views[view].label,()=>actions.view(view));b.disabled=!has3D;$('views').append(b);viewControls.push([view,b]);
 }
 $('views').append(btn('Fit',()=>actions.fit()));
 for(const view of ['top','left','front','right','back','bottom']){
  const b=btn(gizmoLabels[view],()=>actions.view(view));b.setAttribute('aria-label',views[view].label+' orientation');b.title=views[view].label;b.disabled=!has3D;
  $('gizmo').append(b);viewControls.push([view,b]);
 }
 const sliceMap=new Map();
 for(const {axis,label} of sliceAxes){
  const row=node('div',null,'slice'),lab=node('label'),on=node('input'),range=node('input'),out=node('output');
  on.type='checkbox';on.disabled=!has3D;on.onchange=()=>actions.slice(axis,{on:on.checked});lab.append(on,node('span',label));
  const flip=btn('Flip',()=>actions.slice(axis,{flipped:!slices.controls[axis].flipped}));flip.setAttribute('aria-label','Flip '+label+' section');
  range.type='range';range.min=0;range.max=100;range.value=50;range.setAttribute('aria-label',label+' section depth');range.oninput=()=>actions.slice(axis,{position:+range.value});
  row.append(lab,out,flip,range);$('slices').append(row);sliceMap.set(axis,{on,range,out,flip});
 }
 const updateSearch=e=>{if(state.query!==e.target.value){state.query=e.target.value;renderList();}};
 $('search').addEventListener('input',updateSearch);$('search').addEventListener('search',updateSearch);$('search').addEventListener('change',updateSearch);
 $('search').addEventListener('keyup',updateSearch);
 $('savedOnly').onclick=()=>{state.savedOnly=!state.savedOnly;renderList();};
 $('study').onclick=actions.startQuiz;$('explore').onclick=actions.exitQuiz;
 $('study').disabled=!has3D;$('explode').disabled=!has3D;$('explodeMode').disabled=!has3D;
 $('undo').onclick=actions.undo;$('reset').onclick=actions.reset;
 $('explode').oninput=e=>actions.explode(+e.target.value/100,e.type==='change');
 $('explode').onchange=e=>actions.explode(+e.target.value/100,true);
 $('explodeMode').onchange=e=>actions.explodeMode(e.target.value);
 $('about').onclick=()=>$('info').showModal();$('closeInfo').onclick=()=>$('info').close();
 function visual(){
  for(const [id,m] of layerMap){
   const status=loader?.status.get(id)??'idle', s=state.manifest.systems.find(x=>x.id===id);
   m.b.setAttribute('aria-pressed',state.visible.has(id));
   m.ghost.setAttribute('aria-pressed',state.ghost.has(id));m.ghost.disabled=!has3D||!!state.quiz;
   m.b.disabled=!!state.quiz;
   m.count.textContent=status==='error'?'Retry':status==='loading'?'Loading':s.structureCount;
   m.count.className=status==='loading'||status==='error'?'layer-status '+status:'count';
  }
  for(const [v,b] of viewControls)b.setAttribute('aria-pressed',v===state.view);
  $('viewName').textContent=(views[state.view]?.label??'Free orbit').toUpperCase();
  const n=state.quiz?.activeId?1:state.manifest.structures.filter(x=>shown(state,x)&&loader?.status.get(x.system)!=='error').length;
  $('shown').textContent=n+' shown · '+state.manifest.structures.length+' total';
  const active=state.quiz?.activeId?new Set([state.byId.get(state.quiz.activeId).system]):state.visible;
  const loading=[...active].some(id=>loader?.status.get(id)==='loading');
  const failed=[...active].some(id=>loader?.status.get(id)==='error');
  const msg=$('message');
  msg.hidden=has3D&&n>0&&!loading&&!failed;
  msg.textContent=!has3D?'WebGL 2 is unavailable. The structure index still works.':loading?'Loading anatomy layers…':failed?'A layer didn’t load. Use its Retry control.':!n?'No structures shown. Add a layer or undo a hide operation.':'';
  $('undo').disabled=!state.history.length||!!state.quiz;
  $('hiddenCount').textContent=state.hidden.size+' hidden';$('reset').disabled=!!state.quiz;
  $('explodeValue').textContent=Math.round(state.explode*100)+'%';
  $('explode').value=Math.round(state.explode*100);$('explodeMode').value=state.explodeMode;
  $('explode').disabled=!has3D||!!state.quiz;$('explodeMode').disabled=!has3D||!!state.quiz;
  for(const [axis,m] of sliceMap){
   const c=slices.controls[axis];m.on.checked=c.on;m.range.value=c.position;m.out.textContent=c.position+'%';
   m.on.disabled=!has3D||!!state.quiz;m.range.disabled=!has3D||!c.on||!!state.quiz;m.flip.disabled=m.range.disabled;m.flip.setAttribute('aria-pressed',c.flipped);
  }
  $('explore').setAttribute('aria-pressed',!state.quiz);$('study').setAttribute('aria-pressed',!!state.quiz);
 }
 function renderList(){
  $('savedOnly').setAttribute('aria-pressed',state.savedOnly);
  const q=state.query.trim();
  const list=q?rank(search,q):state.manifest.structures.filter(x=>state.savedOnly||state.visible.has(x.system)).sort((a,b)=>a.name.localeCompare(b.name));
  const filtered=list.filter(x=>!state.savedOnly||state.saved.has(x.id));
  const result=$('results');
  result.replaceChildren(...(filtered.length?filtered.map(x=>{
   const b=btn('',()=>actions.select(x.id,true));b.className='entry'+(state.selected===x.id?' selected':'')+(state.hidden.has(x.id)?' hidden-part':'');
   if(state.selected===x.id)b.setAttribute('aria-current','true');
   const t=node('span',x.name);t.append(node('small',systemLabels[x.system]));b.append(dot(x.system),t);return b;
  }):[node('p',state.savedOnly?'No saved structures match.':'No matching structures. Try a shorter name or another layer.','empty')]));
 }
 function renderInspector(){
  const p=$('inspector');p.replaceChildren();
  if(state.quiz){quizPanel(p);return;}
  const x=state.byId.get(state.selected);
  p.append(node('span','STRUCTURE INSPECTOR','eyebrow'));
  if(!x){
   p.append(node('h2','Explore the body'),node('p','Pick from the model or search the index. Ghost a layer to see deeper structures in context.','info-copy'),node('p','START HERE','eyebrow'));
   for(const id of ['heart','brain','lung-left','liver','skull']){
    if(!state.byId.has(id))continue;
    const b=btn(state.byId.get(id).name,()=>actions.focus(id,true));b.className='linkbtn';p.append(b);
   }
   return;
  }
  const note=notes[x.id]??{};
  p.append(node('h2',x.name),node('span',systemLabels[x.system],'tag'));
  if(x.side)p.append(node('span',x.side==='L'?'Left':'Right','tag'));
  if(x.tissue)p.append(node('span',x.tissue.replaceAll('-',' '),'tag'));
  if(x.origin==='ahi-procedural')p.append(node('span','Procedural geometry','tag'));
  if(note.latin)p.append(node('p',asText(note.latin),'muted'));
  if(note.scope)p.append(node('p',asText(note.scope),'muted'));
  const fact=ref.details[x.id]||ref.details[x.id.replace(/-(left|right)$/,'')];
  if(fact)p.append(node('p',fact,'info-copy'));
  const dl=node('dl',null,'anatomy-facts');
  for(const [k,l] of Object.entries(relevantFacts))if(note[k]&&(k!=='function'||note[k]!==fact))dl.append(node('dt',l),node('dd',asText(note[k])));
  if(dl.children.length)p.append(dl);
  const row=node('div',null,'actionrow');
  const focus=btn(state.focus?'Show context':'Focus',()=>actions.focus(x.id,!state.focus),state.focus);focus.disabled=!has3D;
  const hide=btn('Hide',()=>actions.hide(x.id));hide.disabled=!has3D;
  row.append(focus,hide,btn(state.saved.has(x.id)?'★ Saved':'☆ Save',()=>actions.save(x.id),state.saved.has(x.id)));p.append(row);
  const span=x.max.map((m,i)=>((m-x.min[i])*100).toFixed(1)).join(' × ');
  p.append(node('p','Model span: '+span+' cm (width × height × depth). Not a clinical measurement.','muted'));
  const other=x.id.replace(/-left$|-right$/,m=>m==='-left'?'-right':'-left');
  const related=[...new Set([...(other!==x.id&&state.byId.has(other)?[other]:[]),...(note.related??[])])].filter(id=>state.byId.has(id)&&id!==x.id);
  if(related.length===0){
   const distance=y=>y.center.reduce((n,m,i)=>n+(m-x.center[i])**2,0);
   related.push(...state.manifest.structures.filter(y=>y.id!==x.id&&y.system===x.system).sort((a,b)=>distance(a)-distance(b)).slice(0,3).map(y=>y.id));
  }
  if(related.length)p.append(node('p',note.related?.length?'RELATED STRUCTURES':'NEARBY IN THIS LAYER','eyebrow section-line'));
  for(const id of related){const b=btn(state.byId.get(id).name,()=>actions.select(id,true));b.className='linkbtn';p.append(b);}
  const src=node('a',note.source?'Read the anatomy reference':'Read the OpenStax chapter');src.href=note.source||chapter+(ref.sections[x.system]??'preface');src.target='_blank';src.rel='noopener noreferrer';p.append(src);
 }
 function quizPanel(p){
  const q=state.quiz;
  p.append(node('span','PIN & IDENTIFY','eyebrow'));
  if(q.done){p.append(node('h2',q.correct+' / '+q.pool.length+' correct'),node('p','Revisit the atlas or start another round with the same visible layers.','info-copy'),btn('Play again',()=>{actions.exitQuiz();actions.startQuiz();}),btn('Back to atlas',actions.exitQuiz));return;}
  p.append(node('h2','Identify the highlighted structure'),node('p','Question '+(q.index+1)+' of '+q.pool.length+' · '+q.correct+' correct','muted'));
  const box=node('div',null,'study-list');
  for(const id of q.options){
   const b=btn(state.byId.get(id).name,()=>actions.answer(id));
   if(q.answer){b.disabled=true;if(id===q.activeId)b.className='correct';else if(id===q.answer)b.className='wrong';}
   box.append(b);
  }
  p.append(box);
  if(q.answer)p.append(node('p',q.answer===q.activeId?'Correct.':'Answer: '+state.byId.get(q.activeId).name,'info-copy'),btn(q.index+1===q.pool.length?'See score':'Next structure',actions.nextQuiz));
 }
 function labelAt(pos,name){
  const el=$('callout');const rect=$('stage').getBoundingClientRect();el.hidden=!pos||pos[0]<3||pos[1]<45||pos[0]>rect.width-82||pos[1]>rect.height-62;
  if(!el.hidden){if(el.textContent!==name)el.textContent=name;el.style.left=pos[0]+'px';el.style.top=pos[1]+'px';}
 }
 return {visual,renderList,renderInspector,labelAt,render(){visual();renderList();renderInspector();}};
}
