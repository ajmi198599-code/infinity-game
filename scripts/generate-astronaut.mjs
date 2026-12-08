import {writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
export function generateAstronaut(){
 const bytes=[],views=[],accessors=[],meshes=[],nodes=[];
 const material=(name,color,metallicFactor,roughnessFactor,emissiveFactor)=>({name,pbrMetallicRoughness:{baseColorFactor:[...color,1],metallicFactor,roughnessFactor},...(emissiveFactor?{emissiveFactor}:{})});
 const materials=[material("Ivory composite",[.72,.74,.70],.12,.73),material("Graphite pressure fabric",[.09,.12,.15],.02,.93),material("Titanium fittings",[.35,.42,.47],.68,.36),material("Gold polarized visor",[.32,.18,.065],.62,.16),material("Safety orange",[.78,.25,.045],.08,.57),material("Telemetry lights",[.09,.55,.78],.05,.4,[.1,.7,1])];
 const put=(data,type,target)=>{while(bytes.length%4)bytes.push(0);const offset=bytes.length,ab=new ArrayBuffer(data.length*(type===5126?4:2)),dv=new DataView(ab);data.forEach((v,i)=>type===5126?dv.setFloat32(i*4,v,true):dv.setUint16(i*2,v,true));for(const x of new Uint8Array(ab))bytes.push(x);views.push({buffer:0,byteOffset:offset,byteLength:ab.byteLength,target});return views.length-1};
 const geo=()=>({p:[],n:[],i:[]});
 const ellipsoid=(g,c,r,segments=16,bands=10)=>{
  const offset=g.p.length/3;
  for(let j=0;j<=bands;j++){const t=Math.PI*j/bands;for(let i=0;i<=segments;i++){const a=2*Math.PI*i/segments,x=Math.sin(t)*Math.cos(a),y=Math.cos(t),z=Math.sin(t)*Math.sin(a),n=[x/r[0],y/r[1],z/r[2]],l=Math.hypot(...n);g.p.push(c[0]+r[0]*x,c[1]+r[1]*y,c[2]+r[2]*z);g.n.push(...n.map(v=>v/l));}}
  for(let j=0;j<bands;j++)for(let i=0;i<segments;i++){const a=offset+j*(segments+1)+i,b=a+1,d=a+segments+1,e=d+1;if(j>0)g.i.push(a,b,d);if(j<bands-1)g.i.push(b,e,d)}
 };
 const box=(g,c,d)=>{const v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(p=>p.map((x,i)=>c[i]+x*d[i]/2));for(const [a,b,e,f] of [[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]]){const u=v[b].map((x,i)=>x-v[a][i]),w=v[e].map((x,i)=>x-v[a][i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n),k=g.p.length/3;for(const id of [a,b,e,f]){g.p.push(...v[id]);g.n.push(...n.map(x=>x/l))}g.i.push(k,k+1,k+2,k,k+2,k+3)}};
 const node=(name,translation,build,children=[])=>{
  const groups=materials.map(geo);build?.((m,c,r,s,b)=>ellipsoid(groups[m],c,r,s,b),(m,c,d)=>box(groups[m],c,d));
  const primitives=[];for(let m=0;m<groups.length;m++){const g=groups[m];if(!g.i.length)continue;const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];g.p.forEach((x,i)=>{const k=i%3;min[k]=Math.min(min[k],x);max[k]=Math.max(max[k],x)});
   const p=accessors.length;accessors.push({bufferView:put(g.p,5126,34962),componentType:5126,count:g.p.length/3,type:"VEC3",min,max});const n=accessors.length;accessors.push({bufferView:put(g.n,5126,34962),componentType:5126,count:g.n.length/3,type:"VEC3"});const i=accessors.length;accessors.push({bufferView:put(g.i,5123,34963),componentType:5123,count:g.i.length,type:"SCALAR",min:[0],max:[g.p.length/3-1]});primitives.push({attributes:{POSITION:p,NORMAL:n},indices:i,material:m,mode:4});
  }
  const n={name,translation};if(primitives.length){n.mesh=meshes.length;meshes.push({name,primitives})}if(children.length)n.children=children;nodes.push(n);return nodes.length-1;
 };
 const limbs=[];
 for(const [suffix,s] of [["L",-1],["R",1]]){
  const hand=node("Wrist_"+suffix,[0,-.27,0],(e,b)=>{e(1,[0,-.035,0],[.084,.105,.077],12,8);e(0,[0,-.025,-.046],[.07,.075,.032],12,8);b(2,[0,.028,-.05],[.13,.045,.03]);e(1,[-s*.065,-.018,-.02],[.036,.064,.035],10,6)});
  const elbow=node("Elbow_"+suffix,[0,-.30,0],(e,b)=>{e(1,[0,0,0],[.104,.103,.105]);e(0,[0,-.145,0],[.105,.15,.104]);b(2,[0,-.10,-.09],[.115,.11,.03]);b(4,[0,-.18,-.094],[.09,.026,.03]);},[hand]);
  const shoulder=node("Shoulder_"+suffix,[s*.32,1.48,0],(e,b)=>{e(1,[0,-.035,0],[.125,.14,.13]);e(0,[s*.04,-.06,0],[.145,.15,.14]);e(0,[0,-.20,0],[.103,.14,.105]);b(4,[s*.10,-.067,0],[.06,.10,.12]);},[elbow]);
  const ankle=node("Ankle_"+suffix,[0,-.36,0],(e,b)=>{e(1,[0,-.006,0],[.10,.095,.10],12,8);e(0,[0,-.075,-.065],[.125,.099,.21],16,10);b(1,[0,-.145,-.06],[.23,.055,.38]);b(2,[0,-.064,-.23],[.16,.073,.035]);for(let j=0;j<3;j++)b(1,[0,-.169,-.17+j*.10],[.21,.022,.038]);});
  const knee=node("Knee_"+suffix,[0,-.37,0],(e,b)=>{e(1,[0,0,0],[.121,.12,.125]);e(0,[0,-.18,0],[.117,.19,.125]);e(2,[0,-.015,-.10],[.125,.12,.055]);b(4,[0,-.18,-.112],[.10,.045,.025]);},[ankle]);
  const hip=node("Hip_"+suffix,[s*.155,.91,0],(e,b)=>{e(1,[0,-.04,0],[.137,.15,.14]);e(0,[0,-.18,0],[.145,.20,.14]);b(2,[s*.12,-.14,.02],[.05,.16,.13]);},[knee]);
  limbs.push(shoulder,hip);
 }
 const head=node("Helmet",[0,1.74,0],(e,b)=>{e(1,[0,-.08,0],[.20,.07,.19]);e(0,[0,.105,0],[.268,.28,.252],24,16);e(3,[0,.12,-.185],[.222,.182,.101],24,16);for(const s of [-1,1]){e(2,[s*.246,.10,0],[.055,.105,.11],12,8);b(5,[s*.262,.09,-.045],[.025,.042,.045]);}b(2,[0,.33,.045],[.12,.055,.095]);});
 const torso=node("SuitBody",[0,0,0],(e,b)=>{e(1,[0,1.18,0],[.265,.37,.185]);e(0,[0,1.32,-.015],[.298,.28,.20],20,12);e(0,[0,.98,0],[.255,.15,.18]);b(2,[0,1.30,-.196],[.31,.18,.04]);b(5,[0,1.34,-.222],[.16,.038,.014]);for(const s of [-1,1]){b(4,[s*.20,1.42,-.153],[.09,.055,.04]);b(1,[s*.19,.94,-.12],[.09,.13,.07]);}b(2,[0,1.30,.225],[.44,.53,.23]);b(0,[0,1.32,.35],[.38,.44,.12]);for(const s of [-1,1]){e(2,[s*.155,1.33,.36],[.081,.25,.075],12,10);b(4,[s*.155,1.38,.423],[.1,.08,.02]);}b(5,[0,1.49,.423],[.14,.035,.015]);},[head,...limbs]);
 const root=node("EVA_Rig",[0,0,0],null,[torso]);while(bytes.length%4)bytes.push(0);
 const doc={asset:{version:"2.0",generator:"INFINITY EVA deterministic rigid joint generator",copyright:"Original INFINITY project asset"},scene:0,scenes:[{nodes:[root]}],nodes,meshes,materials,accessors,bufferViews:views,buffers:[{byteLength:bytes.length}],extras:{units:"metres",forward:"-Z",up:"+Y",rigType:"hierarchical rigid joints"}};
 const json=JSON.stringify(doc),pad=(4-json.length%4)%4,total=12+8+json.length+pad+8+bytes.length,ab=new ArrayBuffer(total),dv=new DataView(ab),out=new Uint8Array(ab);dv.setUint32(0,0x46546c67,true);dv.setUint32(4,2,true);dv.setUint32(8,total,true);dv.setUint32(12,json.length+pad,true);dv.setUint32(16,0x4e4f534a,true);for(let i=0;i<json.length;i++)out[20+i]=json.charCodeAt(i);out.fill(32,20+json.length,20+json.length+pad);const off=20+json.length+pad;dv.setUint32(off,bytes.length,true);dv.setUint32(off+4,0x004e4942,true);out.set(bytes,off+8);return out;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]){const dir=new URL('../public/assets/characters/',import.meta.url);mkdirSync(dir,{recursive:true});writeFileSync(new URL('eva-suit.glb',dir),generateAstronaut());console.log('Generated EVA suit GLB')}
