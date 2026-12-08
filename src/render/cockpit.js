import * as T from 'three/webgpu';
// Original, lightweight first-person geometry fixed to the pilot camera.
// Instruments use live game state, not a prerecorded animation.
export function createCockpit(){
 const g=new T.Group();g.visible=false;
 const metal=new T.MeshStandardMaterial({color:0x263747,roughness:.48,metalness:.38});
 const trim=new T.MeshStandardMaterial({color:0x8293a4,roughness:.55,metalness:.25});
 const glow=new T.MeshBasicMaterial({color:0x75d8ff,toneMapped:false});
 const part=(geo,mat,x,y,z)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m};
 const bar=(a,b,r,mat)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p),mid=p.addScaledVector(d,.5);const m=part(new T.CylinderGeometry(r,r,d.length(),8),mat,...mid.toArray());m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())};
 for(const s of [-1,1]){
  bar([s*.49,-.65,-.92],[s*1.13,.44,-1.2],.038,metal);
  bar([s*1.13,.44,-1.2],[s*.78,.75,-1.25],.033,trim);
  bar([s*.78,.75,-1.25],[s*.48,.79,-1.25],.024,metal);
  const console=part(new T.BoxGeometry(.45,.18,.24),metal,s*.66,-.52,-.91);console.rotation.z=s*.15;
  part(new T.BoxGeometry(.17,.018,.06),glow,s*.66,-.42,-.96);
  for(let i=0;i<4;i++)part(new T.BoxGeometry(.035,.016,.04),trim,s*.56+i*.05,-.42,-.86);
 }
 bar([-.48,.79,-1.25],[.48,.79,-1.25],.025,metal);
 const c=document.createElement('canvas');c.width=512;c.height=128;
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.minFilter=T.LinearFilter;
 part(new T.BoxGeometry(.8,.22,.06),metal,0,-.54,-1.02);
 part(new T.PlaneGeometry(.75,.1875),new T.MeshBasicMaterial({map:tex,toneMapped:false}),0,-.53,-.984);
 g.userData={canvas:c,texture:tex,next:0};return g;
}
export function updateCockpit(g,state,time){
 const u=g.userData;if(time<u.next)return;u.next=time+.2;
 const c=u.canvas.getContext('2d');c.fillStyle='#081923';c.fillRect(0,0,512,128);
 c.strokeStyle='#386777';c.strokeRect(3,3,506,122);c.font='15px monospace';c.fillStyle='#85b5c7';c.fillText('AURELIA // '+(state.auto?'ASSIST ACTIVE':'MANUAL FLIGHT'),18,23);
 const entries=[['ALT',Math.round(state.altitude)+' M'],['SPD',Math.round(state.speed)+' M/S'],['HULL',Math.round(state.hull)+'%'],['PWR',Math.round(state.energy)+'%']];
 entries.forEach(([label,value],i)=>{const x=18+(i%2)*250,y=46+Math.floor(i/2)*38;c.fillStyle='#719aa9';c.font='12px monospace';c.fillText(label,x,y);c.fillStyle='#c6f5ff';c.font='bold 22px monospace';c.fillText(value,x+53,y+7)});
 u.texture.needsUpdate=true;
}
