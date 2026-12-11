import {storage} from './storage.js';
export function loadProgress(stages){
 let list=[];try{list=JSON.parse(storage.getItem('pashu-cleared')||'[]');}catch{}
 const cleared=new Set(Array.isArray(list)?list.filter(id=>stages.some(s=>s.id===id)):[]);
 const next=stages.find(s=>!cleared.has(s.id));
 return {cleared,stageId:next?.id||stages.at(-1).id,completed:!next};
}
export function saveRecord(id,result){
 const key='pashu-record:'+id;
 let previous;try{previous=JSON.parse(storage.getItem(key)||'null');}catch{}
 const oldBest=Number.isFinite(previous?.bestMs)?previous.bestMs:null;
 const bestMs=result.hints===0?Math.min(oldBest??Infinity,result.elapsedMs):oldBest;
 const record={...result,bestMs};storage.setItem(key,JSON.stringify(record));return record;
}
export function readRecord(id){try{return JSON.parse(storage.getItem('pashu-record:'+id)||'null');}catch{return null;}}
export function createClock(now=()=>performance.now()){
 let started=0,pausedAt=null,pausedMs=0;
 return {start(){started=now();pausedAt=null;pausedMs=0;},pause(){if(pausedAt===null)pausedAt=now();},resume(){if(pausedAt!==null){pausedMs+=now()-pausedAt;pausedAt=null;}},elapsed(){return Math.max(0,(pausedAt??now())-started-pausedMs);}};
}
