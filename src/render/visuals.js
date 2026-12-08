import * as T from 'three/webgpu';
import {hash,noise} from '../world.js';
export function makeRegolithTexture(){
 const n=128,data=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  // Integer-frequency periodic waves and fine-grained mineral flecks.
  const a=x/n*Math.PI*2,b=y/n*Math.PI*2,g=hash(x,y,19);
  const ridges=Math.sin(a*7+Math.sin(b*4))*Math.cos(b*5+Math.sin(a*3));
  const value=Math.round(Math.max(120,Math.min(255,218+ridges*16+(g-.5)*45)));
  const i=(y*n+x)*4;data[i]=value;data[i+1]=value;data[i+2]=value;data[i+3]=255;
 }
 const tex=new T.DataTexture(data,n,n,T.RGBAFormat);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.anisotropy=4;tex.needsUpdate=true;return tex;
}
const armor=new T.MeshStandardMaterial({color:0xb2bec5,roughness:.42,metalness:.36});
const charcoal=new T.MeshStandardMaterial({color:0x172535,roughness:.56,metalness:.45});
const copper=new T.MeshStandardMaterial({color:0xb37b46,roughness:.48,metalness:.42});
const nav=new T.MeshStandardMaterial({color:0x9be5ff,emissive:0x75cfff,emissiveIntensity:2.1,roughness:.3});
function part(g,geo,mat,x,y,z){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m}
function batch(g,geo,mat,items){const mesh=new T.InstancedMesh(geo,mat,items.length),dummy=new T.Object3D();items.forEach((o,i)=>{dummy.position.set(...o.p);dummy.rotation.set(...(o.r||[0,0,0]));dummy.scale.set(...(o.s||[1,1,1]));dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});mesh.instanceMatrix.needsUpdate=true;g.add(mesh);return mesh}
export function detailShip(g){
 const panels=[],vents=[],bolts=[],lights=[];
 for(const s of [-1,1]){
  for(let i=0;i<5;i++){panels.push({p:[s*(.55+i*.12),.76,-2.2+i*.72],r:[0,s*.07,0],s:[1,1,1]});vents.push({p:[s*2.3,.56,.55+i*.26]});bolts.push({p:[s*1.14,.79,-2.4+i*.64]})}
  for(let i=0;i<8;i++){const a=i*Math.PI/4;bolts.push({p:[s*2.3+Math.cos(a)*.60,-.05+Math.sin(a)*.60,3.38]})}
  const ring=part(g,new T.TorusGeometry(.54,.065,8,36),charcoal,s*2.3,-.05,3.40);ring.castShadow=true;
  const inner=part(g,new T.TorusGeometry(.39,.035,8,32),nav,s*2.3,-.05,3.47);
  const emitter=new T.MeshBasicMaterial({color:0x70d9ff,transparent:true,opacity:.12,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
  const plume=part(g,new T.ConeGeometry(.48,2.0,24,1,true),emitter,s*2.3,-.05,4.45);plume.rotation.x=Math.PI/2;plume.material.side=T.DoubleSide;plume.visible=false;lights.push(plume);
  part(g,new T.BoxGeometry(.14,.08,.8),copper,s*3.2,.15,1.25);
  part(g,new T.BoxGeometry(.18,.12,.28),nav,s*3.6,.12,2.0);
 }
 batch(g,new T.BoxGeometry(.38,.055,.56),armor,panels);
 batch(g,new T.BoxGeometry(.58,.055,.12),charcoal,vents);
 batch(g,new T.SphereGeometry(.045,8,6),copper,bolts);
 g.userData.plumes=lights;g.userData.enginePower=0;
}
export function updateShipEffects(ship,thrust,speed,dt){
 const p=ship.userData.enginePower=(ship.userData.enginePower||0)+(Math.max(0,Math.min(1,thrust))-(ship.userData.enginePower||0))*Math.min(1,dt*8);
 for(const m of ship.userData.plumes||[]){m.visible=p>.035;m.scale.set(1,Math.max(.18,p*1.2+speed/900*.4),1);m.material.opacity=Math.min(.42,p*.32);m.position.z=3.45+m.scale.y}
}
export function addStationDetails(g){
 const lines=[],studs=[],windows=[];
 for(let i=0;i<24;i++){const a=i*Math.PI/12;lines.push({p:[Math.cos(a)*10.5,.45,Math.sin(a)*10.5],r:[0,-a,0]});studs.push({p:[Math.cos(a)*13.4,.52,Math.sin(a)*13.4]})}
 for(const s of [-1,1])for(let i=0;i<7;i++){windows.push({p:[s*21-2.1+i*.7,3.48,1.46]});lines.push({p:[s*21-2.1+i*.7,3.95,4.5],r:[0,Math.PI/2,0]})}
 batch(g,new T.BoxGeometry(.65,.035,.14),armor,lines);batch(g,new T.BoxGeometry(.13,.14,.13),nav,studs);batch(g,new T.BoxGeometry(.48,.16,.12),charcoal,windows);
 for(const s of [-1,1]){part(g,new T.BoxGeometry(4.2,.12,2.4),charcoal,s*21,4.06,5);part(g,new T.BoxGeometry(3.8,.07,1.9),armor,s*21,4.15,5);for(let i=0;i<3;i++)part(g,new T.BoxGeometry(1.1,.04,1.65),copper,s*21-1.25+i*1.25,4.21,5)}
}

export function makeSolarHalo(){
 const n=128,pixels=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.hypot((x+.5)/n*2-1,(y+.5)/n*2-1),fade=Math.max(0,1-r),glow=(Math.exp(-r*r*22)*.58+fade**3*.23)*Math.min(1,fade*4),i=(y*n+x)*4;pixels[i]=255;pixels[i+1]=Math.round(192+48*fade);pixels[i+2]=Math.round(142+83*fade);pixels[i+3]=Math.round(255*glow)}
 const tex=new T.DataTexture(pixels,n,n,T.RGBAFormat);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
 const mat=new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.52,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,fog:false,side:T.DoubleSide});
 return new T.Mesh(new T.PlaneGeometry(42000,42000),mat);
}
