import {validateCheckpoint} from './checkpoint.js';
const NAME='infinity-first-contact';
let queue=Promise.resolve();
function open(){return new Promise((resolve,reject)=>{if(!globalThis.indexedDB)return reject(Error('No IndexedDB'));const req=indexedDB.open(NAME,1);req.onupgradeneeded=()=>req.result.createObjectStore('state');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('IndexedDB blocked'))})}
function backup(){try{return JSON.parse(localStorage.getItem(NAME)||'null')}catch{return null}}
export async function load(){
  await queue;
  let raw=null;
  try{const db=await open();try{raw=await new Promise((resolve,reject)=>{const t=db.transaction('state','readonly'),r=t.objectStore('state').get('checkpoint');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}finally{db.close()}}catch{}
  const local=backup();
  if((local?.savedAt||0)>(raw?.savedAt||0))return validateCheckpoint(local)||validateCheckpoint(raw);
  return validateCheckpoint(raw)||validateCheckpoint(local);
}
export function save(value){
  const snapshot=validateCheckpoint(value);
  if(!snapshot)return Promise.resolve(false);
  snapshot.savedAt=Date.now();
  // Synchronous backup protects the latest checkpoint during pagehide.
  let backedUp=false;
  try{localStorage.setItem(NAME,JSON.stringify(snapshot));backedUp=true}catch{}
  queue=queue.catch(()=>{}).then(async()=>{try{const db=await open();try{await new Promise((resolve,reject)=>{const t=db.transaction('state','readwrite');t.objectStore('state').put(snapshot,'checkpoint');t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}finally{db.close()}return true}catch{return backedUp}});
  return queue;
}
