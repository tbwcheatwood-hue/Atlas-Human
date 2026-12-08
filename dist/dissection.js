import * as THREE from 'three';
export const sliceAxes=[{axis:'x',label:'Sagittal',index:0},{axis:'y',label:'Axial',index:1},{axis:'z',label:'Coronal',index:2}];
export function makeSlices(bounds){
 const controls=Object.fromEntries(sliceAxes.map(({axis})=>[axis,{on:false,position:50,flipped:false,plane:new THREE.Plane()}]));
 const result={controls,active:[],set(axis,changes){if(!controls[axis])return;Object.assign(controls[axis],changes);sync();},reset(){for(const c of Object.values(controls))Object.assign(c,{on:false,position:50,flipped:false});sync();},clips(point){return result.active.some(p=>p.distanceToPoint(point)<-1e-7);}};
 function sync(){
  const active=[];
  for(const {axis,index} of sliceAxes){
   const c=controls[axis];const v=THREE.MathUtils.lerp(bounds.min[index],bounds.max[index],THREE.MathUtils.clamp(c.position,0,100)/100);
   c.plane.normal.set(0,0,0).setComponent(index,c.flipped?1:-1);c.plane.constant=c.flipped?-v:v;
   if(c.on)active.push(c.plane);
  }
  result.active=active;
 }
 sync();return result;
}
const order=['skeletal','integumentary','muscular','cardiovascular','respiratory','nervous','digestive','urinary','other'];
const center=new THREE.Vector3(0,.855,0);
export function offsetFor(entry,amount,mode,out=new THREE.Vector3()){
 if(!amount)return out.set(0,0,0);
 if(mode==='structure'){
  out.set(...entry.center).sub(center);out.y*=.5;
  if(out.lengthSq()<1e-7)out.set(0,0,1);
  return out.normalize().multiplyScalar(amount*.38);
 }
 const i=order.indexOf(entry.system);
 if(i===0)return out.set(0,0,0);
 const a=(i-1)*Math.PI*2/(order.length-1);
 return out.set(Math.cos(a),.16*Math.sin(a*2),Math.sin(a)).multiplyScalar(amount*.52);
}
