import {parseSettings} from './settings.js';
const ready = new Promise((resolve,reject)=>{
  const req=indexedDB.open('quiet-field-audio',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('files',{keyPath:'id'});
  req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
});
export async function files(action,value) {
  const db=await ready;
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('files',action==='getAll'||action==='get'?'readonly':'readwrite');
    const store=tx.objectStore('files');
    const req=action==='setIcon'?store.get(value.id):store[action](value);
    if(action==='setIcon')req.onsuccess=()=>{
      if(!req.result?.custom){tx.abort();return;}
      store.put({...req.result,icon:value.icon});
    };
    tx.oncomplete=()=>resolve(req.result); tx.onerror=()=>reject(tx.error); tx.onabort=()=>reject(tx.error);
  });
}
export function readSettings() {
  try {return parseSettings(localStorage.getItem('quiet-field-settings'));} catch {return parseSettings(null);}
}
