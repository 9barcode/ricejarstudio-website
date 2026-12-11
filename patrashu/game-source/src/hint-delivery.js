import {storage} from './storage.js';
import {spendHint} from './hints.js';
import {spendPaidHint} from './commerce.js';
import {singleFlight} from './async.js';
export function createHintDelivery({store,free,paid,persist=(key,value)=>store.setItem(key,value),id=()=>crypto.randomUUID()}){
 const flight=singleFlight(),key=stage=>'pashu-hint-delivery:'+stage;
 const pending=stage=>{try{const value=JSON.parse(store.getItem(key(stage))||'null');return value&&typeof value.answerId==='string'&&typeof value.requestId==='string'?value:null;}catch{return null;}};
 return {pending,clear(stage,answer){const value=pending(stage);if(value?.answerId===answer)store.setItem(key(stage),'null');},
 request(stage,answer){return flight(stage,async()=>{
  let value=pending(stage);
  if(!value){value={answerId:answer,requestId:id(),source:free()?'free':'paid',spent:false};value.spent=value.source==='free';persist(key(stage),JSON.stringify(value));}
  if(!value.spent){if(!await paid(value.requestId)){store.setItem(key(stage),'null');return false;}value.spent=true;persist(key(stage),JSON.stringify(value));}
  return value;
 });}};
}
export const hintDelivery=createHintDelivery({store:storage,free:spendHint,paid:spendPaidHint,id:()=>storage.getItem('pashu-pending-hint-spend')||crypto.randomUUID(),persist(key,value){
 // A paid spend must not start unless its recovery ID is durably stored.
 localStorage.setItem(key,value);if(localStorage.getItem(key)!==value)throw Error('hint_recovery_storage');storage.setItem(key,value);
}});
