// Distances are game metres; world coordinates use JS float64.
export const R=24000, MOON=[-71000,29000,-85000], SITE=[0,0,1];
export function hash(x,y,z,seed=931){let n=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(z|0,1274126177)^seed;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295}
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
export function noise(x,y,z){let X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),a=smooth(x-X),b=smooth(y-Y),c=smooth(z-Z);return mix(mix(mix(hash(X,Y,Z),hash(X+1,Y,Z),a),mix(hash(X,Y+1,Z),hash(X+1,Y+1,Z),a),b),mix(mix(hash(X,Y,Z+1),hash(X+1,Y,Z+1),a),mix(hash(X,Y+1,Z+1),hash(X+1,Y+1,Z+1),a),b),c)}
export function fbm(x,y,z,n=5){let s=0,w=.5;for(let i=0;i<n;i++){s+=w*noise(x,y,z);x=x*2.07+17;y=y*2.07-11;z=z*2.07+7;w*=.5}return s}
export function height(x,y,z){const broad=fbm(x*4+19,y*4,z*4,5),ridge=1-Math.abs(2*noise(x*15+3,y*15,z*15)-1),fine=fbm(x*150,y*150,z*150,5);const high=160+960*(broad-.28)+330*ridge**3+100*(fine-.5);const local=Math.hypot(x,y);const plateau=local<.028&&z>0?1-smooth(clamp((local-.008)/.020,0,1)):0;return mix(high,310+12*noise(x*150,y*150,z*150),plateau)}
export function direction(face,u,v){let a;switch(face){case 0:a=[1,v,-u];break;case 1:a=[-1,v,u];break;case 2:a=[u,1,-v];break;case 3:a=[u,-1,v];break;case 4:a=[u,v,1];break;default:a=[-u,v,-1]}const l=Math.hypot(...a);return a.map(t=>t/l)}
export function surface(x,y,z){const l=Math.hypot(x,y,z);return l===0?-R:l-R-height(x/l,y/l,z/l)}
export function point(x,y,z,offset=0){const l=Math.hypot(x,y,z);x/=l;y/=l;z/=l;const r=R+height(x,y,z)+offset;return[x*r,y*r,z*r]}
export function seedSystem(x,y,z){const seed=hash(x,y,z,12345);return {id:[x,y,z].join(':'),seed,planetCount:1+Math.floor(seed*7),stellarClass:['K','G','F','M'][Math.floor(hash(x,y,z,77)*4)]}}
export const stages=['Detect the orbital signal','Land at the research outpost','Exit the spacecraft','Recover the data core','Return to the spacecraft','Launch and transmit from orbit'];
export function nextStage(stage,event){const expected=['scan','land','exit','recover','board','transmit'];return expected[stage]===event?Math.min(stage+1,6):stage}
export function rebase(global,origin){return global.map((v,i)=>v-origin[i])}
