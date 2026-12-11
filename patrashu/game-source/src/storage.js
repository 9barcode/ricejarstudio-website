// A corrupt or unavailable WebView store must not prevent starting the game.
const memory=new Map();
export const storage={
 getItem(key){try{return localStorage.getItem(key)??memory.get(key)??null;}catch{return memory.get(key)??null;}},
 setItem(key,value){memory.set(key,String(value));try{localStorage.setItem(key,String(value));}catch{}},
};
export function readCleared(){
 try{
  const value=JSON.parse(storage.getItem('pashu-cleared')||'[]');
  return Array.isArray(value)?value.filter(id=>typeof id==='string'&&/^stage-\d{3}$/.test(id)):[];
 }catch{return [];}
}
