import {writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
export function generateShip(){
 const material=(name,color,metallicFactor,roughnessFactor,emissiveFactor)=>({name,pbrMetallicRoughness:{baseColorFactor:[...color,1],metallicFactor,roughnessFactor},...(emissiveFactor?{emissiveFactor}:{})});
 const mats=[material("Ceramic armor",[.66,.72,.76],.36,.43),material("Titanium frame",[.095,.13,.17],.65,.38),material("Copper heat shielding",[.46,.23,.08],.63,.42),material("Polarized canopy",[.035,.10,.17],.32,.17),material("Ion emitters",[.14,.62,.9],.18,.26,[.15,.65,1]),material("Safety orange",[.8,.25,.065],.18,.57)];
 const vertices=[],views=[],accessors=[],meshes=[],nodes=[],bytes=[];
 const pushFloats=arr=>{const offset=bytes.length;const ab=new ArrayBuffer(arr.length*4),dv=new DataView(ab);arr.forEach((v,i)=>dv.setFloat32(i*4,v,true));for(const x of new Uint8Array(ab))bytes.push(x);views.push({buffer:0,byteOffset:offset,byteLength:arr.length*4,target:34962});return views.length-1};
 const addMesh=(name,tris,mat)=>{const p=[],n=[],min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(const t of tris){const [a,b,c]=t,u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),norm=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...norm);if(len<1e-9)continue;for(const pt of t){p.push(...pt);n.push(...norm.map(x=>x/len));pt.forEach((x,i)=>{min[i]=Math.min(min[i],x);max[i]=Math.max(max[i],x)})}}if(!p.length)throw Error("empty mesh "+name);
 const pos=accessors.length;accessors.push({bufferView:pushFloats(p),componentType:5126,count:p.length/3,type:"VEC3",min,max});const normal=accessors.length;accessors.push({bufferView:pushFloats(n),componentType:5126,count:n.length/3,type:"VEC3"});const mesh=meshes.length;meshes.push({name,primitives:[{attributes:{POSITION:pos,NORMAL:normal},material:mat,mode:4}]});nodes.push({name,mesh});return nodes.length-1};
 const section=(rings,n)=>{const tris=[],ring=rings.map(([z,xw,yh,cx=0,cy=0])=>Array.from({length:n},(_,i)=>{const a=2*Math.PI*i/n;return [cx+xw*Math.cos(a),cy+yh*Math.sin(a),z]}));for(let k=0;k<ring.length-1;k++)for(let i=0;i<n;i++){const j=(i+1)%n;tris.push([ring[k][i],ring[k][j],ring[k+1][i]],[ring[k][j],ring[k+1][j],ring[k+1][i]])}for(let i=1;i<n-1;i++){tris.push([ring[0][0],ring[0][i+1],ring[0][i]],[ring.at(-1)[0],ring.at(-1)[i],ring.at(-1)[i+1]])}return tris};
 const box=(cx,cy,cz,x,y,z)=>section([[cz-z/2,x/Math.SQRT2,y/Math.SQRT2,cx,cy],[cz+z/2,x/Math.SQRT2,y/Math.SQRT2,cx,cy]],4).map(t=>t.map(p=>{const a=p[0]-cx,b=p[1]-cy;return [cx+(a-b)/Math.SQRT2,cy+(a+b)/Math.SQRT2,p[2]]})); // use separate rectangular solid below
 const rect=(cx,cy,cz,x,y,z)=>{const v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(p=>[cx+p[0]*x/2,cy+p[1]*y/2,cz+p[2]*z/2]);return [[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]].flatMap(([a,b,c,d])=>[[v[a],v[b],v[c]],[v[a],v[c],v[d]]])};
 const wing=(s)=>{const p=[[s*.95,-.4],[s*3.85,1.25],[s*3.64,2.65],[s*1.12,2.44]].map(([x,z])=>[x,z]);const v=[...p.map(([x,z])=>[x,-.12,z]),...p.map(([x,z])=>[x,.12,z])];let faces=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]];if(s<0)faces=faces.map(f=>f.slice().reverse());return faces.flatMap(([a,b,c,d])=>[[v[a],v[b],v[c]],[v[a],v[c],v[d]]])};
 const groups=[];
 for(const high of [true,false]){
  const seg=high?16:8,children=[],prefix=high?"High":"Low",parts=Array.from({length:mats.length},()=>[]),put=(mat,geo)=>parts[mat].push(...geo);
  put(0,section([[-4.65,.12,.16,0,.04],[-3.5,.7,.38,0,.04],[-1.7,1.4,.58,0,.04],[.25,1.68,.64,0,.02],[2.8,1.35,.48,0,.01],[3.3,1.05,.34,0,0]],seg));
  put(1,section([[-3.4,.45,.17,0,-.23],[-1.4,1.15,.24,0,-.37],[2.7,1.12,.24,0,-.37],[3.3,.72,.16,0,-.2]],seg));
  put(3,section([[-3.05,.18,.09,0,.40],[-2.3,.58,.38,0,.48],[-1.2,.88,.49,0,.55],[.05,.62,.25,0,.52],[.45,.3,.11,0,.46]],seg));
  for(const s of [-1,1]){
   put(0,wing(s));put(1,section([[-.8,.40,.40,s*2.3,-.05],[.15,.65,.59,s*2.3,-.05],[2.5,.69,.61,s*2.3,-.05],[3.37,.57,.51,s*2.3,-.05]],seg));
   put(0,section([[.25,.67,.61,s*2.3,-.05],[.52,.71,.64,s*2.3,-.05],[1.75,.71,.64,s*2.3,-.05],[2,.67,.61,s*2.3,-.05]],seg));
   put(2,section([[2.68,.70,.63,s*2.3,-.05],[3.04,.72,.65,s*2.3,-.05],[3.37,.59,.53,s*2.3,-.05]],seg));
   put(4,section([[3.37,.44,.40,s*2.3,-.05],[3.40,.44,.40,s*2.3,-.05]],seg));
   put(5,rect(s*3.35,.14,1.62,.38,.055,.83));put(4,rect(s*3.67,.14,2.1,.15,.06,.21));
   put(1,rect(s*1.55,.1,-1.8,.17,.23,1.5));
   if(high){for(let i=0;i<6;i++){put(1,rect(s*2.3,.60,.60+i*.23,.54,.045,.10));put(2,rect(s*1.16,.52,-1.1+i*.40,.10,.06,.14))}for(let i=0;i<4;i++)put(0,rect(s*1.0,.63,.05+i*.40,.29,.065,.28))}
  }
  for(let i=0;i<parts.length;i++)if(parts[i].length)children.push(addMesh(prefix+"_"+mats[i].name.replace(/ /g,"_"),parts[i],i));
  nodes.push({name:high?"LOD0":"LOD1",children});groups.push(nodes.length-1);
 }
 const gear=[];for(const s of [-1,1]){gear.push(...rect(s*1.18,-.68,1.85,.14,.63,.17),...rect(s*1.18,-1.06,1.85,.67,.14,.91))}gear.push(...rect(0,-.68,-2.1,.15,.60,.17),...rect(0,-1.03,-2.1,.45,.15,.59));const gearNode=addMesh("gear",gear,1);
 nodes.push({name:"Aurelia_Pathfinder",children:[...groups,gearNode]});const doc={asset:{version:"2.0",generator:"INFINITY original deterministic asset generator",copyright:"Original INFINITY project asset; no third-party source"},scene:0,scenes:[{nodes:[nodes.length-1]}],nodes,meshes,materials:mats,accessors,bufferViews:views,buffers:[{byteLength:bytes.length}],extras:{units:"metres",forward:"-Z",up:"+Y"}};
 const json=JSON.stringify(doc),jp=(4-json.length%4)%4,bp=(4-bytes.length%4)%4,total=12+8+json.length+jp+8+bytes.length+bp,buffer=new ArrayBuffer(total),dv=new DataView(buffer),out=new Uint8Array(buffer);dv.setUint32(0,0x46546c67,true);dv.setUint32(4,2,true);dv.setUint32(8,total,true);dv.setUint32(12,json.length+jp,true);dv.setUint32(16,0x4e4f534a,true);for(let i=0;i<json.length;i++)out[20+i]=json.charCodeAt(i);out.fill(32,20+json.length,20+json.length+jp);const offset=20+json.length+jp;dv.setUint32(offset,bytes.length+bp,true);dv.setUint32(offset+4,0x004e4942,true);out.set(bytes,offset+8);return out;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]){const dir=new URL('../public/assets/ships/',import.meta.url);mkdirSync(dir,{recursive:true});writeFileSync(new URL('pathfinder.glb',dir),generateShip());console.log('Generated Pathfinder GLB')}
