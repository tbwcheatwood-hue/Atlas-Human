export const systemLabels={integumentary:'Skin',skeletal:'Skeletal',muscular:'Muscular',cardiovascular:'Cardiovascular',respiratory:'Respiratory',nervous:'Nervous',digestive:'Digestive',urinary:'Urinary',other:'Other organs'};
export const colors={integumentary:0xc3a38c,skeletal:0xdfd5bd,muscular:0xb26362,cardiovascular:0xc54e60,respiratory:0xa288a7,nervous:0xd7b978,digestive:0xb1a07b,urinary:0xb87792,other:0x8aaca0};
export const views={
 front:{label:'Anterior',dir:[0,0,1]},back:{label:'Posterior',dir:[0,0,-1]},
 left:{label:'Left lateral',dir:[1,0,0]},right:{label:'Right lateral',dir:[-1,0,0]},
 top:{label:'Superior',dir:[0,1,.0001]},bottom:{label:'Inferior',dir:[0,-1,.0001]}
};
export const initialLayers=['skeletal','cardiovascular','respiratory'];
export const hex=x=>'#'+x.toString(16).padStart(6,'0');
export function makeState(manifest, saved=[]){
 return {manifest,byId:new Map(manifest.structures.map(x=>[x.id,x])),visible:new Set(initialLayers),ghost:new Set(),hidden:new Set(),history:[],saved:new Set(saved),savedOnly:false,selected:null,focus:false,explode:0,explodeMode:'system',view:'front',query:'',quiz:null};
}
export function hide(state,id){
 if(!state.byId.has(id)||state.hidden.has(id))return false;
 state.history.push({id,selected:state.selected,focus:state.focus});
 state.hidden.add(id);
 if(state.selected===id){state.selected=null;state.focus=false;}
 return true;
}
export function undoHide(state){
 const step=state.history.pop();
 if(!step)return false;
 state.hidden.delete(step.id);state.selected=step.selected;state.focus=step.focus;return true;
}
export function shown(state,x){return state.visible.has(x.system)&&!state.hidden.has(x.id);}
export function resetDissection(state){
 state.hidden.clear();state.history.length=0;state.ghost.clear();
 state.explode=0;state.explodeMode='system';state.focus=false;state.selected=null;
 state.visible.clear();initialLayers.forEach(x=>state.visible.add(x));state.view='front';
}
const aliases={skull:'cranium head os cranii',mandible:'jaw mandibula',spinal:'spine back',femur:'thigh leg thighbone',tibia:'shin leg shinbone',fibula:'calf leg',scapula:'shoulder blade',clavicle:'collarbone',sternum:'breastbone',cerebrum:'brain',patella:'kneecap',humerus:'upper arm',radius:'forearm',ulna:'forearm',heart:'cor cardiac',kidney:'ren renal',lung:'pulmo pulmonary',liver:'hepar hepatic',stomach:'gaster gastric',spleen:'splen lien',bladder:'vesica urinaria',tongue:'lingua',trachea:'windpipe',diaphragm:'diaphragma respiratory muscle',gluteus:'buttock',biceps:'upper arm',gastrocnemius:'calf',quadriceps:'thigh'};
export function normalize(x){return String(x??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
function distance(a,b){
 const d=Array.from({length:a.length+1},(_,i)=>[i]);
 d[0]=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+Number(a[i-1]!==b[j-1]));
  if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
 }
 return d[a.length][b.length];
}
export function searchIndex(structures, notes={}){
 return structures.map(item=>{
  const name=normalize(item.name), curated=notes[item.id]??{};
  const text=normalize([item.id,name,curated.latin,item.system,systemLabels[item.system],item.tissue,item.side==='R'?'right':item.side==='L'?'left':'',...Object.entries(aliases).filter(([k])=>item.id.includes(k)).map(([,v])=>v)].join(' '));
  return {item,name,text,latin:normalize(curated.latin),common:normalize(aliases[item.id]),words:[...new Set(text.split(' '))]};
 });
}
export function rank(index,raw){
 const query=normalize(raw);if(!query)return index.map(x=>x.item);
 const terms=query.split(' ').slice(0,8);const matches=[];
 for(const x of index){
  let score=x.name===query?70:x.latin===query||x.common.split(' ').includes(query)?50:x.name.startsWith(query)?30:x.name.includes(query)?15:0;
  let matched=true;
  for(const term of terms){
   if(x.words.includes(term)){score+=12;continue;}
   if(x.words.some(w=>w.startsWith(term))){score+=8;continue;}
   if(x.text.includes(term)){score+=5;continue;}
   const n=term.length>=7?2:term.length>=4?1:0;
   if(n&&x.words.some(w=>Math.abs(w.length-term.length)<=n&&distance(w,term)<=n)){score+=2;continue;}
   matched=false;break;
  }
  if(matched)matches.push({item:x.item,score});
 }
 return matches.sort((a,b)=>b.score-a.score||a.item.name.localeCompare(b.item.name)).map(x=>x.item);
}
export function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
