// Coalesce only overlapping work. Failures are never retained, so a later call can retry.
export function singleFlight(){
 const pending=new Map();
 return (key,task)=>{
  if(!pending.has(key))pending.set(key,Promise.resolve().then(task).finally(()=>pending.delete(key)));
  return pending.get(key);
 };
}
