import {storage} from './storage.js';
import {singleFlight} from './async.js';
const base=import.meta.env.VITE_RANKING_API;
const flight=singleFlight();let sessionPromise;
async function session(){
 if(!sessionPromise)sessionPromise=(async()=>{
  let saved;try{saved=JSON.parse(storage.getItem('pashu-ranking-session')||'null');}catch{}
  if(saved?.token)return saved;
  const r=await fetch(`${base}/api/ranking/session`,{method:'POST',signal:AbortSignal.timeout(10000)});
  if(!r.ok)throw Error('session_failed');const data=await r.json();storage.setItem('pashu-ranking-session',JSON.stringify(data));return data;
 })().catch(error=>{sessionPromise=null;throw error;});
 return sessionPromise;
}
async function request(path,body){
 if(!base)throw Error('ranking_not_configured');const {token}=await session();
 const r=await fetch(`${base}/api/ranking/${path}`,{method:body?'POST':'GET',headers:{Authorization:`Bearer ${token}`,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('ranking_request_failed');return r.json();
}
export const ranking={enabled:()=>Boolean(base)&&navigator.onLine,challenge:stageId=>request('challenge',{stageId}),start:challengeId=>request('start',{challengeId}),touch:(challengeId,x,y)=>request('touch',{challengeId,x,y}),list:stageId=>flight('list:'+stageId,()=>request(`leaderboard?stage=${encodeURIComponent(stageId)}`))};
