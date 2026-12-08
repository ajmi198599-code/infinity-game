import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const loader=new GLTFLoader();
export async function attachShipAsset(ship){
 try{
  const gltf=await loader.loadAsync(import.meta.env.BASE_URL+'assets/ships/pathfinder.glb');
  const high=gltf.scene.getObjectByName('LOD0'),low=gltf.scene.getObjectByName('LOD1');
  if(!high||!low||!gltf.scene.getObjectByName('gear'))throw Error('Asset missing LOD or gear');
  gltf.scene.name='PathfinderAsset';gltf.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  // Keep the existing animated thruster plumes while replacing static hull geometry.
  const plumes=new Set(ship.userData.plumes||[]);
  const fallback=ship.children.filter(c=>!plumes.has(c));ship.add(gltf.scene);
  for(const child of fallback)child.visible=false;
  // The legacy pose loop changes landing gear visibility by name; rename hidden
  // legacy gear to keep it disabled after attaching the imported model.
  for(const child of fallback)child.traverse(o=>{if(o.name==='gear')o.name='legacy-hidden-gear'});
  ship.userData.assetLOD={high,low};updateAssetLOD(ship,'high');return true;
 }catch(error){console.warn('Pathfinder asset unavailable; procedural ship retained.',error);return false}
}
export function updateAssetLOD(ship,tier){
 const lod=ship.userData.assetLOD;if(!lod)return;
 lod.high.visible=tier!=='low';lod.low.visible=tier==='low';
}

export async function attachSuitAsset(person){
 try{
  const gltf=await loader.loadAsync(import.meta.env.BASE_URL+'assets/characters/eva-suit.glb');
  const names=['Helmet','Shoulder_L','Shoulder_R','Elbow_L','Elbow_R','Wrist_L','Wrist_R','Hip_L','Hip_R','Knee_L','Knee_R','Ankle_L','Ankle_R','SuitBody'];
  const joints=Object.fromEntries(names.map(name=>[name,gltf.scene.getObjectByName(name)]));
  if(Object.values(joints).some(j=>!j))throw Error('Missing EVA joint');
  gltf.scene.name='EVAAsset';gltf.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  const fallback=person.children.slice();person.add(gltf.scene);for(const child of fallback)child.visible=false;
  person.userData.evaRig={joints,root:gltf.scene};return true;
 }catch(error){console.warn('EVA asset unavailable; procedural suit retained.',error);return false}
}
