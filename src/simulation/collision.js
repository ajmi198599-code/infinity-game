const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// Stop at the first obstacle intersection, with clearance. Starting inside is
// allowed to escape so a legacy checkpoint never traps a player.
export function clipSegment(start,end,obstacles,padding=0){
 const d=end.map((x,i)=>x-start[i]),a=dot(d,d);if(a<1e-14)return end.slice();
 let limit=1;
 for(const {center,radius} of obstacles){
  const m=start.map((x,i)=>x-center[i]),r=radius+padding,c=dot(m,m)-r*r,b=dot(m,d);
  if(c<=0){if(b<0)limit=0;continue}
  const disc=b*b-a*c;if(disc<0)continue;
  const t=(-b-Math.sqrt(disc))/a;if(t>=0&&t<limit)limit=Math.max(0,t-.025/Math.sqrt(a));
 }
 return lerp(start,end,limit);
}
// Sample the entire short fixed-timestep flight segment, then bisect contact.
export function firstTerrainContact(start,end,altitude,clearance=2.3){
 const distance=Math.hypot(...end.map((x,i)=>x-start[i]));
 const count=Math.max(1,Math.ceil(distance/2.5));let prev=0;
 if(altitude(start)<clearance-1e-6)return start.slice();
 for(let i=1;i<=count;i++){
  const t=i/count;
  if(altitude(lerp(start,end,t))<clearance){let lo=prev,hi=t;for(let j=0;j<9;j++){const mid=(lo+hi)/2;if(altitude(lerp(start,end,mid))>=clearance)lo=mid;else hi=mid}return lerp(start,end,lo)}
  prev=t;
 }
 return null;
}
