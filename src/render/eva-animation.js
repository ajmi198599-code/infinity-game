const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function gaitStep(state,distance,dt){
 const travel=Number.isFinite(distance)?Math.max(0,distance):0;
 const step=Number.isFinite(dt)?clamp(dt,0,.1):0;
 const speed=step>0?travel/step:0,blend=1-Math.exp(-step*9);
 const target=clamp(speed/5.8,0,1),amplitude=state.amplitude+(target-state.amplitude)*blend;
 const phase=(state.phase+travel*3.4)%(Math.PI*2);
 return {phase,amplitude,speed};
}
export function limbPose(phase,amplitude,side){
 const p=phase+(side<0?0:Math.PI),s=Math.sin(p),swing=Math.max(0,s);
 return {shoulder:-s*.46*amplitude,elbow:-.12-swing*.40*amplitude,wrist:-s*.07*amplitude,hip:s*.55*amplitude,knee:swing*.8*amplitude,ankle:-swing*.23*amplitude};
}
export function resetEVA(person){
 if(!person)return;person.userData.gait={phase:0,amplitude:0,speed:0};
 const rig=person.userData.evaRig;if(rig){for(const [name,j] of Object.entries(rig.joints)){j.rotation.x=0;j.rotation.y=0;j.rotation.z=0}rig.root.position.y=0}
 for(const l of person.userData.limbs||[]){l.arm.rotation.x=0;l.leg.rotation.x=0}
}
export function animateEVA(person,travel,dt){
 const state=person.userData.gait=gaitStep(person.userData.gait||{phase:0,amplitude:0},travel,dt),rig=person.userData.evaRig;
 if(rig){
  const {phase,amplitude}=state;
  for(const [suffix,side] of [['L',-1],['R',1]]){
   const p=limbPose(phase,amplitude,side),j=rig.joints;
   j['Shoulder_'+suffix].rotation.x=p.shoulder;j['Shoulder_'+suffix].rotation.z=side*.07;
   j['Elbow_'+suffix].rotation.x=p.elbow;j['Wrist_'+suffix].rotation.x=p.wrist;
   j['Hip_'+suffix].rotation.x=p.hip;j['Knee_'+suffix].rotation.x=p.knee;j['Ankle_'+suffix].rotation.x=p.ankle;
  }
  rig.root.position.y=Math.abs(Math.sin(phase))*.035*amplitude;
  rig.joints.SuitBody.rotation.y=Math.sin(phase)*.045*amplitude;
  rig.joints.Helmet.rotation.y=-Math.sin(phase)*.025*amplitude;
 }else for(const l of person.userData.limbs||[]){const p=limbPose(state.phase,state.amplitude,l.s);l.arm.rotation.x=p.shoulder;l.leg.rotation.x=p.hip}
}
