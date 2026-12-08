// Renderer-independent tangent-plane guidance; no teleport or mission-state mutation.
export function surfaceApproach(position,target,dt,speed=10,stop=3){
  const delta=target.map((v,i)=>v-position[i]),distance=Math.hypot(...delta);
  const radius=Math.hypot(...position);
  if(!Number.isFinite(distance)||radius<=0||distance<=stop||dt<=0||speed<=0)return {arrived:true,heading:[0,0,0],distance:0};
  const normal=position.map(v=>v/radius),radial=delta.reduce((s,v,i)=>s+v*normal[i],0);
  const tangent=delta.map((v,i)=>v-radial*normal[i]),length=Math.hypot(...tangent);
  if(length<1e-8)return {arrived:true,heading:[0,0,0],distance:0};
  return {arrived:false,heading:tangent.map(v=>v/length),distance:Math.min(speed*dt,length)};
}

// Visibility graph in the player's local tangent plane. Sample expanded obstacle
// rings so routes maintain clearance instead of repeatedly walking into walls.
// A start inside the extra planning margin can leave radially; physical collision
// remains authoritative. No teleports and no change to mission progression.
const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const norm=v=>{const n=Math.hypot(...v);return n>1e-9?v.map(x=>x/n):[0,0,0]};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function planSurfaceRoute(start,target,obstacles,padding=.8){
 const normal=norm(start),axis=norm(cross(Math.abs(normal[1])>.9?[1,0,0]:[0,1,0],normal)),side=cross(normal,axis);
 const project=v=>{const d=sub(v,start);return [dot(d,axis),dot(d,side)]};
 const end=project(target),length=Math.hypot(...end);
 const circles=obstacles.filter(o=>Math.hypot(...sub(o.center,start))<length+60).map(o=>({p:project(o.center),r:o.radius+padding}));
 const nodes=[[0,0],end];
 for(const c of circles)for(let k=0;k<16;k++){const angle=k*Math.PI/8,r=c.r+1.2;nodes.push([c.p[0]+Math.cos(angle)*r,c.p[1]+Math.sin(angle)*r])}
 const clear=(i,j)=>{
  const p=nodes[i],q=nodes[j],d=sub(q,p),len=dot(d,d);if(len<1e-9)return false;
  for(const c of circles){
   const m=sub(p,c.p),n=sub(q,c.p),r2=c.r*c.r;
   if(dot(m,m)<r2&&i===0&&dot(m,d)>=0&&dot(n,n)>=r2)continue;
   if(dot(n,n)<r2&&j===0&&dot(n,sub(p,q))>=0&&dot(m,m)>=r2)continue;
   const t=Math.max(0,Math.min(1,-dot(m,d)/len));
   const h=m.map((v,k)=>v+d[k]*t);
   if(dot(h,h)<r2-1e-7)return false;
  }return true;
 };
 const cost=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),seen=new Set();cost[0]=0;
 for(let k=0;k<nodes.length;k++){
  let i=-1;for(let j=0;j<nodes.length;j++)if(!seen.has(j)&&(i<0||cost[j]<cost[i]))i=j;
  if(i<0||!Number.isFinite(cost[i]))break;if(i===1)break;seen.add(i);
  for(let j=1;j<nodes.length;j++)if(!seen.has(j)&&clear(i,j)){
   const c=cost[i]+Math.hypot(...sub(nodes[i],nodes[j]));if(c<cost[j]){cost[j]=c;prev[j]=i}
  }
 }
 if(!Number.isFinite(cost[1]))return null;
 const route=[];for(let i=1;i>0;i=prev[i])route.unshift(i===1?target.slice():start.map((v,k)=>v+axis[k]*nodes[i][0]+side[k]*nodes[i][1]));
 return route;
}
