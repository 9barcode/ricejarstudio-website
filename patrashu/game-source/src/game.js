import {playAnswer} from './audio';
import {ranking} from './ranking';
import {validateStage,findAnswer} from './stages';
import {selectedSkin} from './skins';
import {hintBalance} from './hints';
import {hintDelivery} from './hint-delivery.js';
import {createClock,saveRecord} from './run-state.js';
import timerIcon from '../assets/images/Design/stopwatch-timer.webp?url';
import timerWarningIcon from '../assets/images/Design/stopwatch-timer-warning.webp?url';
import finishStamp from '../assets/images/Design/finish-stamp.webp?url';

const SOLVE_LIMIT_SECONDS=180;
const SOLVE_WARNING_SECONDS=170;
export function mountGame(frame,stage,{onComplete,onAdvance,onFinalComplete,onExit,replay=false}){
 validateStage(stage);
 let phase='loading',seconds=15,interval,prepInterval,disposed=false,attemptId=0,displayedElapsedSeconds=0;const found=new Set();let challenge=null,ranked=false;const pending=new Set();let hintedAnswer=null,usedHint=false;let background=false;let hintBusy=false;let wrongCount=0,hintCount=0,nextTapAt=0;const clock=createClock();let rankQueue=Promise.resolve();
 const board=document.createElement('div');board.className='play-area';
 const img=document.createElement('img');img.className='stage-art';img.draggable=false;
 const countdown=document.createElement('div');countdown.className='countdown-number';countdown.hidden=true;countdown.setAttribute('aria-hidden','true');
 const cover=document.createElement('div');cover.className='prep-cover';cover.hidden=true;cover.setAttribute('aria-hidden','true');board.append(img,countdown,cover);
 const timerWrap=document.createElement('div');timerWrap.className='timer';
 const timerArt=document.createElement('img');timerArt.src=timerIcon;timerArt.className='timer-art';timerArt.alt='';
 const count=document.createElement('output');count.className='timer-value';count.setAttribute('aria-live','polite');
 timerWrap.append(timerArt,count);
 const status=document.createElement('div');status.className='status';status.setAttribute('aria-live','polite');
 const statusText=document.createElement('strong');
 const prepCount=document.createElement('span');prepCount.className='prep-countdown';prepCount.hidden=true;prepCount.setAttribute('aria-live','polite');
 const giveUp=document.createElement('button');giveUp.type='button';giveUp.className='give-up';giveUp.textContent='포기하기';
 const giveUpDialog=document.createElement('dialog');giveUpDialog.className='give-up-dialog';
 const giveUpTitle=document.createElement('h2');giveUpTitle.id='give-up-title';giveUpTitle.textContent='다섯 군데인데… 여기서 포기?';
 giveUpDialog.setAttribute('aria-labelledby',giveUpTitle.id);
 const keepPlaying=document.createElement('button');keepPlaying.type='button';keepPlaying.className='give-up-continue';keepPlaying.textContent='오기 생겼다. 계속!';
 const leaveGame=document.createElement('button');leaveGame.type='button';leaveGame.className='give-up-leave';leaveGame.textContent='인정하고 나가기';
 keepPlaying.onclick=()=>giveUpDialog.close();
 leaveGame.onclick=()=>{giveUpDialog.close();onExit?.();};
 giveUpDialog.append(giveUpTitle,keepPlaying,leaveGame);frame.append(giveUpDialog);
 giveUp.onclick=()=>{if(disposed||phase==='complete'||giveUpDialog.open)return;giveUpDialog.showModal();keepPlaying.focus();};
 const hint=document.createElement('button');hint.type='button';hint.className='hint-button';hint.disabled=true;
 function refreshHint(){hint.textContent=`힌트 보기 · ${hintBalance()}장`;hint.disabled=hintBusy||phase!=='find'||(document.hidden||background)||Boolean(hintedAnswer);hint.hidden=phase==='complete'||phase==='timeout';}
 hint.onclick=async()=>{
  if(disposed||hintBusy||(document.hidden||background)||phase!=='find'||hintedAnswer)return;
  if(clock.elapsed()>=SOLVE_LIMIT_SECONDS*1000){finishTimeout();return;}
  const recovery=hintDelivery.pending(stage.id);
  const answer=stage.answers.find(a=>recovery?a.id===recovery.answerId:!found.has(a.id));
  if(!answer)return;
  hintBusy=true;clock.pause();refreshHint();let spent=false;
  try{spent=await hintDelivery.request(stage.id,answer.id);}catch{if(!disposed)message('티켓을 확인하지 못했어요. 다시 눌러주세요.');}
  finally{hintBusy=false;if(!(document.hidden||background))clock.resume();if(!disposed)refreshHint();}
  if(disposed)return;
  if(!spent){message('티켓이 없거나 확인 중이에요. 메인에서 확인해 주세요.');return;}
  usedHint=true;hintCount++;ranked=false;challenge=null;hintedAnswer=answer.id;
  const ring=document.createElement('span');ring.className='hint-marker';ring.setAttribute('aria-hidden','true');ring.style.left=`${answer.x*100}%`;ring.style.top=`${answer.y*100}%`;ring.style.width=`${Math.max(answer.rx*2.6,.12)*100}%`;ring.style.height=`${Math.max(answer.ry*2.6,.06)*100}%`;board.append(ring);
  message('반짝이는 곳을 눌러봐!');refreshHint();
 };
 status.append(statusText,prepCount,hint,giveUp);refreshHint();
 const progress=document.createElement('output');progress.className='live-progress';progress.textContent='찾은 차이 0 / 5';
 const badge=document.createElement('span');badge.className='live-stage';badge.textContent=`STAGE ${stage.id.replace('stage-','').padStart(2,'0')}`;
 frame.append(board,timerWrap,status,progress,badge);
 const delay=fn=>{const id=setTimeout(()=>{pending.delete(id);if(!disposed)fn();},650);pending.add(id);};
 function message(text){refreshHint();statusText.textContent=text;statusText.hidden=!text;status.hidden=!text;giveUp.hidden=phase==='complete';if(giveUpDialog.open&&(phase==='complete'||phase==='timeout'))giveUpDialog.close();}
 function fitTimerLabel(){
  count.style.fontSize='';
  const maxWidth=timerWrap.clientWidth*.64;
  count.style.width=`${maxWidth}px`;
  const available=count.clientWidth;
  const textWidth=count.scrollWidth;
  if(available>0&&textWidth>available){
   const baseSize=parseFloat(getComputedStyle(count).fontSize);
   count.style.fontSize=`${baseSize*available/textWidth}px`;
  }
 }
 function setTimerLabel(label){
  const match=/^(\d+)(초)$/.exec(label);
  count.replaceChildren();
  if(match){
   const digits=document.createElement('span');digits.className='timer-digits';digits.textContent=match[1];
   const unit=document.createElement('span');unit.className='timer-unit';unit.textContent=match[2];
   count.append(digits,unit);
  }else count.textContent=label;
  fitTimerLabel();
 }
 window.addEventListener('resize',fitTimerLabel);
 function finishTimeout(){
  if(phase!=='find')return;
  phase='timeout';clearInterval(interval);
  timerWrap.classList.add('warning');setTimerLabel(`${SOLVE_LIMIT_SECONDS}초`);
  message('시간 초과!');
  const retry=document.createElement('button');retry.type='button';retry.className='retry';retry.textContent='다시 도전하기';retry.onclick=retryStage;status.append(retry);
 }
 function updateSearchTimer(){
  if((document.hidden||background)||disposed||phase!=='find')return;
  const elapsedMs=clock.elapsed();
  const elapsedSeconds=Math.min(Math.floor(elapsedMs/1000),SOLVE_LIMIT_SECONDS);
  if(elapsedSeconds!==displayedElapsedSeconds){displayedElapsedSeconds=elapsedSeconds;setTimerLabel(`${elapsedSeconds}초`);}
  timerWrap.classList.toggle('warning',elapsedSeconds>=SOLVE_WARNING_SECONDS);
  if(elapsedMs>=SOLVE_LIMIT_SECONDS*1000)finishTimeout();
 }
 function retryStage(){
  clearInterval(interval);clearInterval(prepInterval);attemptId++;
  phase='loading';seconds=15;displayedElapsedSeconds=0;
  wrongCount=0;hintCount=0;nextTapAt=0;rankQueue=Promise.resolve();found.clear();challenge=null;ranked=false;hintedAnswer=null;usedHint=false;
  progress.textContent='찾은 차이 0 / 5';
  board.querySelectorAll('.answer-marker,.wrong-marker,.hint-marker').forEach(node=>node.remove());
  pending.forEach(clearTimeout);pending.clear();
  status.replaceChildren(statusText,prepCount,hint,giveUp);prepCount.hidden=true;prepCount.textContent='';
  countdown.hidden=true;timerArt.src=timerIcon;timerWrap.classList.remove('warning');
  count.setAttribute('aria-live','polite');setTimerLabel('');
  start();
 }
 function addMark(a){const mark=document.createElement('img');mark.src=selectedSkin().src;mark.alt='정답';mark.className='answer-marker';mark.style.left=`${a.x*100}%`;mark.style.top=`${a.y*100}%`;mark.style.width=`${(a.markerSize??Math.max(a.rx*2.6,.12))*100}%`;board.append(mark);}
 board.onclick=async e=>{
  if(phase!=='find'||hintBusy||(document.hidden||background)||performance.now()<nextTapAt)return;
  const tapElapsedMs=clock.elapsed();
  if(tapElapsedMs>=SOLVE_LIMIT_SECONDS*1000){finishTimeout();return;}
  const rect=img.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
  if(x<0||x>1||y<0||y>1)return;
  const answer=findAnswer(stage.answers,x,y);if(answer&&found.has(answer.id))return;
  if(ranked){const ticket=challenge.challengeId,attempt=attemptId;rankQueue=rankQueue.then(async()=>{
   if((disposed&&phase!=='complete')||attempt!==attemptId||!ranked||usedHint)return null;
   const result=await ranking.touch(ticket,x,y);
   if(result.complete&&!disposed&&attempt===attemptId&&ranked&&!usedHint&&phase==='complete'){
    statusText.textContent=`모두 찾았어! · 랭킹 ${(result.elapsedMs/1000).toFixed(2)}초`;
   }
   return result;
  }).catch(()=>{ranked=false;return null;});}
  if(answer){if(found.has(answer.id))return;found.add(answer.id);hintDelivery.clear(stage.id,answer.id);if(hintedAnswer===answer.id){board.querySelector('.hint-marker')?.remove();hintedAnswer=null;message('달라진 다섯 곳을 찾아봐!');}addMark(answer);playAnswer(selectedSkin().id);progress.textContent=`찾은 차이 ${found.size} / 5`;
   if(found.size===5){const result={elapsedMs:Math.min(clock.elapsed(),SOLVE_LIMIT_SECONDS*1000),wrong:wrongCount,hints:hintCount};saveRecord(stage.id,result);phase='complete';clearInterval(interval);const hasNext=onComplete?.(stage.id)===true;message('모두 찾았어!');const summary=document.createElement('p');summary.className='result-summary';summary.textContent=`${(result.elapsedMs/1000).toFixed(1)}초 · 오답 ${wrongCount} · 힌트 ${hintCount}`;status.append(summary);const stamp=document.createElement('img');stamp.src=finishStamp;stamp.alt='Finish';stamp.className='finish-stamp';stamp.draggable=false;board.append(stamp);const next=document.createElement('button');next.type='button';next.className='retry next-stage';if(hasNext&&onAdvance){next.textContent='다음 스테이지';next.onclick=onAdvance;}else{next.textContent='메인으로 돌아가기';next.onclick=onExit;}status.append(next);if(!hasNext&&onFinalComplete){const id=setTimeout(()=>{pending.delete(id);if(!disposed)onFinalComplete();},900);pending.add(id);}}
  }else{wrongCount++;nextTapAt=performance.now()+600;playAnswer('coral',false);const cross=document.createElement('span');cross.className='wrong-marker';cross.textContent='×';cross.ariaLabel='오답';cross.style.left=`${x*100}%`;cross.style.top=`${y*100}%`;board.append(cross);delay(()=>cross.remove());}
 };
 async function start(){
  cover.hidden=false;message('그림을 준비하고 있어!');
  try{
   const modified=new Image();modified.src=stage.modified;img.src=stage.original;
   await Promise.all([img.decode(),modified.decode()]);if(disposed)return;
   if(img.naturalWidth!==modified.naturalWidth||img.naturalHeight!==modified.naturalHeight)throw Error('Image dimensions differ');
   board.style.aspectRatio=`${img.naturalWidth}/${img.naturalHeight}`;
   challenge=null;ranked=false;const currentAttempt=attemptId;
   if(ranking.enabled()&&!replay)ranking.challenge(stage.id).then(result=>{if(disposed||usedHint||attemptId!==currentAttempt||!['loading','prompt','memory'].includes(phase))return;challenge=result;ranked=true;}).catch(()=>{if(attemptId===currentAttempt)ranked=false;});
   phase='prompt';seconds=15;setTimerLabel('');countdown.hidden=true;timerArt.src=timerIcon;timerWrap.classList.remove('warning');
   cover.hidden=false;message('그림을 잘 기억해!');prepCount.textContent='3';prepCount.hidden=false;
   let prepSeconds=3;
   prepInterval=setInterval(()=>{
    if((document.hidden||background)||disposed)return;
    prepSeconds--;
    if(prepSeconds>0){prepCount.textContent=String(prepSeconds);return;}
    clearInterval(prepInterval);prepCount.hidden=true;cover.hidden=true;
    phase='memory';seconds=15;setTimerLabel('15초');message('그림을 잘 기억해!');
    interval=setInterval(()=>{
     if((document.hidden||background)||disposed)return;
     seconds--;
     if(seconds>0){
      setTimerLabel(`${seconds}초`);
      if(seconds<=5){timerArt.src=timerWarningIcon;timerWrap.classList.add('warning');countdown.textContent=String(seconds);countdown.hidden=false;}
     }
     if(seconds===0){
      clearInterval(interval);countdown.hidden=true;timerArt.src=timerIcon;timerWrap.classList.remove('warning');
      if(ranked&&challenge)rankQueue=ranking.start(challenge.challengeId).catch(()=>{ranked=false;});
      img.src=stage.modified;phase='find';message('달라진 다섯 곳을 찾아봐!');
      count.setAttribute('aria-live','off');
      clock.start();displayedElapsedSeconds=0;setTimerLabel('0초');
      interval=setInterval(updateSearchTimer,250);
      if(hintDelivery.pending(stage.id))hint.onclick();
     }
    },1000);
   },1000);
  }catch{if(!disposed){phase='error';message('그림을 열지 못했어요');}}
 }

 function visibility(event){
  if(event.type==='pashu-visibility')background=Boolean(event.detail.hidden);
  if(document.hidden||background)ranked=false;
  if(phase==='find'){if(document.hidden||background)clock.pause();else if(!hintBusy)clock.resume();}
  refreshHint();
 }
 document.addEventListener('visibilitychange',visibility);document.addEventListener('pashu-visibility',visibility);
 start();
 return ()=>{disposed=true;document.removeEventListener('visibilitychange',visibility);document.removeEventListener('pashu-visibility',visibility);if(giveUpDialog.open)giveUpDialog.close();giveUpDialog.remove();clearInterval(interval);clearInterval(prepInterval);window.removeEventListener('resize',fitTimerLabel);pending.forEach(clearTimeout);pending.clear();board.onclick=null;};
}




