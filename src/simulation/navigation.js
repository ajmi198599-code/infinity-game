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
