import musicUrl from '../assets/audio/forest-walk.mp3?url';
const soundUrls=import.meta.glob('../assets/audio/correct-*.mp3',{query:'?url',import:'default',eager:true});
import wrongUrl from '../assets/audio/wrong.mp3?url';

let context,musicGain,effectGain,musicSource,installed=false;
let nativeHidden=false;const hidden=()=>document.hidden||nativeHidden;
let muted=false;try{muted=localStorage.getItem('pashu-muted')==='true';}catch{}
const buffers=new Map(),active=new Set();let lastEffect=-Infinity;
async function buffer(url){
 if(!buffers.has(url))buffers.set(url,fetch(url).then(r=>{if(!r.ok)throw Error('audio_load');return r.arrayBuffer();}).then(bytes=>context.decodeAudioData(bytes)).catch(error=>{buffers.delete(url);throw error;}));
 return buffers.get(url);
}
async function unlock(){
 if(muted||hidden()||(musicSource&&context?.state==='running'))return;
 try{
  if(!context){
   const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
   context=new Audio();musicGain=context.createGain();effectGain=context.createGain();
   musicGain.gain.value=.32;effectGain.gain.value=.75;musicGain.connect(context.destination);effectGain.connect(context.destination);
  }
  await context.resume();
  if(muted||hidden()){await context.suspend();return;}
  const decoded=await buffer(musicUrl);
  if(musicSource||muted||hidden())return;
  const source=context.createBufferSource();source.buffer=decoded;source.loop=true;source.connect(musicGain);source.start();musicSource=source;
 }catch{/* Audio failure must never interrupt play; the next gesture can retry. */}
}
export function setMuted(value){
 muted=Boolean(value);try{localStorage.setItem('pashu-muted',String(muted));}catch{}
 if(musicGain)musicGain.gain.value=muted?0:.32;
 if(effectGain)effectGain.gain.value=muted?0:.75;
 if(muted){for(const source of active){try{source.stop();}catch{}}active.clear();context?.suspend().catch(()=>{});}
 else unlock();
}
export function installAudio(){
 if(installed)return;installed=true;
 document.addEventListener('pointerdown',unlock,{capture:true});
 document.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' ')unlock();},{capture:true});
 const visibility=event=>{if(event.type==='pashu-visibility')nativeHidden=Boolean(event.detail.hidden);if(hidden())context?.suspend().catch(()=>{});else if(!muted)unlock();};
 document.addEventListener('visibilitychange',visibility);document.addEventListener('pashu-visibility',visibility);
}
export async function playAnswer(id='coral',correct=true){
 if(muted||hidden()||!context||context.state!=='running')return;
 const now=performance.now();if(now-lastEffect<70)return;lastEffect=now;
 const url=correct?(soundUrls[`../assets/audio/correct-${id}.mp3`]||soundUrls['../assets/audio/correct-coral.mp3']):wrongUrl;
 try{
  const decoded=await buffer(url);if(muted||hidden()||context.state!=='running')return;
  const source=context.createBufferSource();source.buffer=decoded;source.connect(effectGain);active.add(source);source.onended=()=>active.delete(source);source.start();
 }catch{}
}

