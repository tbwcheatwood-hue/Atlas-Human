import * as THREE from 'three';
import {views} from './state.js';
const asVector=v=>new THREE.Vector3(...v);
export function makeCamera(camera,controls,bounds,{onView}={}){
 let motion=null;
 const smallMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 controls.addEventListener('start',()=>{motion=null;onView?.('orbit');});
 function frame({view,entry,offset=asVector([0,0,0]),extra=0,immediate=false}={}){
  const center=entry?asVector(entry.center).add(offset):asVector(bounds.min).add(asVector(bounds.max)).multiplyScalar(.5);
  const spread=asVector(entry?.max??bounds.max).sub(asVector(entry?.min??bounds.min));
  const dir=views[view]?asVector(views[view].dir):camera.position.clone().sub(controls.target).normalize();
  if(dir.lengthSq()<1e-8)dir.set(0,0,1);
  const fov=THREE.MathUtils.degToRad(camera.fov/2);
  const narrow=Math.max(.3,camera.aspect);
  let width=spread.x,height=spread.y;
  if(view==='top'||view==='bottom'){height=spread.z;width=spread.x;}
  else if(view==='left'||view==='right')width=spread.z;
  else if(!view){width=Math.max(spread.x,spread.z);height=Math.max(spread.y,Math.min(spread.z,spread.y+.10));}
  const radius=Math.max(.075,Math.max(height,width/narrow)*.67/Math.tan(fov)+Math.max(spread.z*.28,extra));
  dir.normalize();
  if(immediate||smallMotion){
   motion=null;controls.target.copy(center);camera.position.copy(center).addScaledVector(dir,radius);controls.update();
  }else{
   const from=camera.position.clone().sub(controls.target);
   const r0=from.length();
   from.normalize();
   const rotation=new THREE.Quaternion().setFromUnitVectors(from,dir);
   motion={time:performance.now(),target0:controls.target.clone(),center,from,dir,rotation,r0,radius};
  }
  if(view)onView?.(view);
 }
 function tick(now){
  if(!motion)return false;
  const m=motion,t=Math.min(1,(now-m.time)/550),e=t*t*(3-2*t);
  controls.target.copy(m.target0).lerp(m.center,e);
  const q=new THREE.Quaternion().slerp(m.rotation,e);
  camera.position.copy(m.from).applyQuaternion(q).multiplyScalar(THREE.MathUtils.lerp(m.r0,m.radius,e)).add(controls.target);
  if(t===1)motion=null;
  return true;
 }
 return {frame,tick,cancel(){motion=null;}};
}
