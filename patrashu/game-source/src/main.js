import privacyDocument from './privacy-policy.html?raw';
import {storage} from './storage';
import {installAudio,setMuted} from './audio';
import {mountStory} from './story';
import {ranking} from './ranking';
import {stages} from './stages';
import {mountGame} from './game';
import {openSkins} from './skins';
import {hintBalance,openHintTickets,ticketIcon} from './hints';
import {loadProgress,readRecord} from './run-state.js';
import {initializeCommerce,onWalletChange,privacyOptions,adsEnabled} from './commerce.js';
import {Capacitor} from '@capacitor/core';
import {App} from '@capacitor/app';
import './styles.css';
const initial=loadProgress(stages);let stageId=initial.stageId;const cleared=initial.cleared;let completed=initial.completed,replaying=false;
let disposeGame=()=>{};
const currentStage=()=>stages.find(s=>s.id===stageId);
import titleImage from '../assets/images/Design/ui-title-screen.webp?url';
import homeImage from '../assets/images/Design/ui-home-screen.webp?url';
import gameImage from '../assets/images/Design/ui-game-screen.webp?url';
import stageImage from '../assets/images/original/stage-001.webp?url';
const url=name=>({'reference-title':titleImage,'reference-home':homeImage,'reference-game':gameImage,'stage-001':stageImage}[name]);
const app=document.querySelector('#app');
let screen='title',muted=storage.getItem('pashu-muted')==='true';
function button(label,cls,action){const b=document.createElement('button');b.className=cls;b.ariaLabel=label;b.onclick=action;return b;}
function modal(title,content){const d=document.createElement('dialog');d.innerHTML=`<h2>${title}</h2><div>${content}</div><button class="close">닫기</button>`;d.querySelector('.close').onclick=()=>d.close();d.onclose=()=>d.remove();app.append(d);d.showModal();}
function openPrivacy(){
 const content=new DOMParser().parseFromString(privacyDocument,'text/html').body.innerHTML;
 modal('개인정보처리방침',content);
 app.lastElementChild.classList.add('privacy-dialog');
}
function openSettings(){
 modal('설정',`<label><input type="checkbox" ${muted?'':'checked'} id="sound"> 소리</label><p><button type="button" class="privacy-policy">개인정보처리방침</button></p><p><a href="mailto:tarot1124@gmail.com">문의하기</a></p>`);
 app.lastElementChild.querySelector('.privacy-policy').onclick=openPrivacy;if(adsEnabled()){const privacy=document.createElement('button');privacy.textContent='광고 개인정보 설정';privacy.onclick=()=>privacyOptions().catch(()=>{});app.lastElementChild.append(privacy);}
}
function openGallery(){
 const total=30,pageSize=4,pageCount=Math.ceil(total/pageSize);
 let page=0;
 const dialog=document.createElement('dialog');
 dialog.className='gallery-dialog';
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 function action(label,extra,handler){
  const b=document.createElement('button');
  b.type='button';b.className='gallery-action'+(extra?' '+extra:'');b.textContent=label;b.onclick=handler;
  return b;
 }
 function renderDetail(stage){
  const number=stage.id.slice(-3);
  dialog.className='gallery-dialog is-detail';
  dialog.replaceChildren();
  const heading=document.createElement('header');heading.className='gallery-detail-heading';
  const title=document.createElement('h2');title.className='gallery-title';title.textContent='STAGE '+number;
  const caption=document.createElement('p');caption.className='gallery-detail-caption';caption.textContent='완료한 그림';
  const record=readRecord(stage.id);if(record)caption.textContent=record.bestMs!==null?`최고 기록 ${(record.bestMs/1000).toFixed(1)}초`:`최근 기록 ${(record.elapsedMs/1000).toFixed(1)}초`;heading.append(title,caption);
  const imageArea=document.createElement('div');imageArea.className='gallery-detail-image-wrap';
  const image=document.createElement('img');image.className='gallery-detail-art';image.src=stage.original;image.alt='스테이지 '+number+' 원화';image.draggable=false;
  imageArea.append(image);
  const footer=document.createElement('div');footer.className='gallery-detail-footer';
  footer.append(action('다시 도전하기','gallery-replay',()=>{dialog.close();replaying=true;stageId=stage.id;render('game');}),action('목록으로','secondary',()=>renderList()),action('닫기','',()=>dialog.close()));
  dialog.append(heading,imageArea,footer);
 }
 function renderList(message){
  dialog.className='gallery-dialog';
  dialog.replaceChildren();
  const header=document.createElement('header');header.className='gallery-header';
  const title=document.createElement('h2');title.className='gallery-title';title.textContent='도감';
  const opened=stages.filter(stage=>cleared.has(stage.id)).length;
  const count=document.createElement('span');count.className='gallery-count';count.textContent='공개 '+opened+' / '+total;
  header.append(title,count);
  const note=document.createElement('p');note.className='gallery-note';note.textContent=message||'완료한 그림을 누르면 크게 볼 수 있어요.';
  const grid=document.createElement('div');grid.className='gallery-grid';
  for(let n=page*pageSize+1;n<=Math.min(total,(page+1)*pageSize);n++){
   const number=String(n).padStart(2,'0');
   const id='stage-'+String(n).padStart(3,'0');
   const stage=stages.find(item=>item.id===id);
   const isPublic=Boolean(stage&&cleared.has(id));
   const card=document.createElement('button');card.type='button';card.className='gallery-card '+(isPublic?'is-public':'is-hidden');
   card.setAttribute('aria-label','스테이지 '+number+(isPublic?' 공개된 그림':' 미공개 그림'));
   const thumbnail=document.createElement('span');thumbnail.className='gallery-thumbnail';
   if(stage){
    const image=document.createElement('img');image.src=stage.original;image.alt='';image.draggable=false;image.loading='lazy';image.decoding='async';thumbnail.append(image);
   }else{
    const placeholder=document.createElement('span');placeholder.className='gallery-placeholder';placeholder.setAttribute('aria-hidden','true');thumbnail.append(placeholder);
   }
   if(!isPublic){
    const mask=document.createElement('span');mask.className='gallery-mask';
    const mark=document.createElement('strong');mark.className='gallery-lock-mark';mark.textContent='?';
    const hidden=document.createElement('small');hidden.textContent='미공개';
    mask.append(mark,hidden);thumbnail.append(mask);
   }
   const cardCaption=document.createElement('span');cardCaption.className='gallery-card-caption';
   const stageName=document.createElement('strong');stageName.className='gallery-stage-label';stageName.textContent='STAGE '+number;
   const state=document.createElement('small');state.className='gallery-stage-state';state.textContent=isPublic?'공개':'미공개';
   cardCaption.append(stageName,state);card.append(thumbnail,cardCaption);
   card.onclick=()=>{if(isPublic)renderDetail(stage);else note.textContent=stage?'STAGE '+number+'를 완료하면 그림이 공개돼요.':'STAGE '+number+' 그림은 아직 준비 중이에요.';};
   grid.append(card);
  }
  const pagination=document.createElement('nav');pagination.className='gallery-pagination';pagination.setAttribute('aria-label','도감 페이지');
  const previous=action('이전','secondary',()=>{page--;renderList();});previous.disabled=page===0;
  const pageLabel=document.createElement('span');pageLabel.className='gallery-page-number';pageLabel.textContent=(page+1)+' / '+pageCount;pageLabel.setAttribute('aria-live','polite');
  const next=action('다음','secondary',()=>{page++;renderList();});next.disabled=page===pageCount-1;
  pagination.append(previous,pageLabel,next);
  const footer=document.createElement('div');footer.className='gallery-footer';footer.append(action('닫기','',()=>dialog.close()));
  dialog.append(header,note,grid,pagination,footer);
 }
 app.append(dialog);
 renderList();
 dialog.showModal();
}
function render(next){disposeGame();disposeGame=()=>{};if(next==='game'&&!currentStage()){modal('스테이지 준비 중','원본과 변경 그림이 준비되면 플레이할 수 있어요.');return;}if(next==='intro'||next==='ending'){screen=next;disposeGame=mountStory(app,next,()=>{if(next==='intro')storage.setItem('pashu-intro-seen','1');render(next==='intro'?'game':'home');});return;}if(next==='home'){const p=loadProgress(stages);stageId=p.stageId;completed=p.completed;replaying=false;}screen=next;app.innerHTML='';const frame=document.createElement('section');frame.className=`screen ${screen}`;const image=document.createElement('img');image.className='reference';image.src=url(`reference-${screen}`);image.alt='';frame.append(image);image.onload=()=>frame.style.aspectRatio=`${image.naturalWidth}/${image.naturalHeight}`;app.append(frame);
if(screen==='title'){
frame.append(button('시작하기','start',()=>render(storage.getItem('pashu-intro-seen')==='1'||cleared.size>0?'home':'intro')),button('설정','settings',openSettings),button('소리 켜기 또는 끄기','sound',()=>{muted=!muted;setMuted(muted);frame.classList.toggle('muted',muted);}));frame.classList.toggle('muted',muted);
}else if(screen==='home'){
const settings=button('설정','settings home-settings',openSettings);settings.textContent='설정';frame.append(settings);
const tickets=button('힌트 티켓','home-tickets',()=>openHintTickets(app));
tickets.innerHTML=ticketIcon+`<span>힌트 <strong>${hintBalance()}</strong>장</span><span class="ticket-plus" aria-hidden="true">+</span>`;tickets.setAttribute('aria-label',`힌트 티켓 ${hintBalance()}장, 티켓 받기`);frame.append(tickets);
const preview=document.createElement('div');preview.className='preview';preview.innerHTML='<img src="'+(currentStage()?.original||url(stageId))+'" alt="다음 그림 미리보기"><span>다음 그림</span>';frame.append(preview);
const homeMeta=document.createElement('div');homeMeta.className='home-stage-meta';homeMeta.setAttribute('aria-hidden','true');frame.append(homeMeta);
const homeStage=document.createElement('span');homeStage.className='home-stage-number';homeStage.textContent='STAGE '+(currentStage()?.id||stageId).replace('stage-','').padStart(2,'0');frame.append(homeStage);
frame.append(button('이어하기','continue',()=>completed?openGallery():render('game')),button('도감','gallery',openGallery),button('꾸미기','shop',()=>openSkins(app,currentStage()?.original||stageImage)),button('홈','nav-home',()=>render('home')),button('도감','nav-gallery',openGallery),button('터치 표시 스킨','nav-shop',()=>openSkins(app,currentStage()?.original||stageImage)));
if(completed){const b=frame.querySelector('.continue');b.classList.add('all-complete');b.textContent='모험 완료 · 다시 도전';}
installTabs(frame);const ranks=button('스테이지 랭킹','ranking-button',async()=>{try{const data=await ranking.list(stageId);modal('스테이지 랭킹',data.records.length?data.records.map((r,i)=>`<p>${i+1}위 · ${String(r.playerId).slice(0,8)} · ${(r.elapsedMs/1000).toFixed(2)}초</p>`).join(''):'등록된 기록이 없어요.');}catch{modal('스테이지 랭킹','온라인 연결과 랭킹 서버 설정이 필요해요.');}});ranks.innerHTML='<svg class="ranking-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 21H22" fill="none" stroke="#101010" stroke-width="2.2" stroke-linecap="round"/><rect x="3" y="14" width="5" height="7" rx="1" fill="#82e2c3" stroke="#101010" stroke-width="1.7"/><rect x="9.5" y="8" width="5" height="13" rx="1" fill="#ffd943" stroke="#101010" stroke-width="1.7"/><rect x="16" y="16" width="5" height="5" rx="1" fill="#81c9f6" stroke="#101010" stroke-width="1.7"/></svg><span>랭킹</span>';if(ranking.enabled())frame.append(ranks);
}else{
disposeGame=mountGame(frame,currentStage(),{replay:replaying,onComplete:id=>{if(replaying)return false;cleared.add(id);storage.setItem('pashu-cleared',JSON.stringify([...cleared]));completed=cleared.has(stages.at(-1).id);storage.setItem('pashu-completed',completed?'1':'0');const index=stages.findIndex(s=>s.id===id);const hasNext=Boolean(stages[index+1]);if(hasNext){stageId=stages[index+1].id;storage.setItem('pashu-current-stage',stageId);}return hasNext;},onAdvance:()=>render('game'),onFinalComplete:()=>replaying?render('home'):render('ending'),onExit:()=>render('home')});
const back=button('메인 화면으로','back',()=>render('home'));back.textContent='‹';frame.append(back);
}
}
app.addEventListener('change',e=>{if(e.target.id==='sound'){muted=!e.target.checked;setMuted(muted);document.querySelector('.screen')?.classList.toggle('muted',muted);}});
installAudio();
initializeCommerce().catch(()=>{});
onWalletChange(()=>{const b=document.querySelector('.home-tickets');if(b){b.querySelector('strong').textContent=hintBalance();b.setAttribute('aria-label',`힌트 티켓 ${hintBalance()}장, 티켓 받기`);}});
if(Capacitor.isNativePlatform()){
 App.addListener('backButton',()=>{const dialog=[...app.querySelectorAll('dialog[open]')].at(-1);if(dialog){dialog.close();return;}if(screen==='home'||screen==='title')App.exitApp();else render('home');});
 App.addListener('appStateChange',({isActive})=>document.dispatchEvent(new CustomEvent('pashu-visibility',{detail:{hidden:!isActive}})));
}
render('title');

function installTabs(frame){
 const paths={home:'M5 11 16 2 27 11v17h-8v-9h-6v9H5Z',gallery:'M3 4h26v24H3Zm1 20 8-9 6 5 5-7 6 10',shop:'M13 7c0-7 9-6 9-1 0 3-6 4-6 7L2 25q-1 3 4 3h22q4 0 2-3L16 16'};
 const bar=document.createElement('nav');bar.className='live-tabs';bar.ariaLabel='하단 메뉴';
 for(const [id,label] of [['home','홈'],['gallery','도감'],['shop','꾸미기']]){const b=document.createElement('button');b.className='tab';b.ariaLabel=label;b.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${paths[id]}"/></svg>`;b.onclick=()=>{bar.querySelectorAll('button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-current',x===b?'page':'false')});if(id==='gallery')openGallery();if(id==='shop')openSkins(app,currentStage()?.original||stageImage);};bar.append(b);if(id==='home'){b.classList.add('active');b.setAttribute('aria-current','page');}}
 frame.append(bar);
 for(const cls of ['start','continue','gallery','shop']){const b=frame.querySelector(`.${cls}`);if(!b)continue;const feedback=document.createElement('span');feedback.className=`press-picture ${cls}-picture`;feedback.style.backgroundImage=`url("${url('reference-home')}")`;if(cls==='start')feedback.style.backgroundImage=`url("${url('reference-title')}")`;b.append(feedback);}
}
// Title gets the same image-based press feedback as home.
app.addEventListener('pointerdown',e=>{const b=e.target.closest('.start');if(b&&!b.firstChild){const p=document.createElement('span');p.className='press-picture start-picture';p.style.backgroundImage=`url("${url('reference-title')}")`;b.append(p);}});



// One shared press response for image buttons, tabs and dialog controls.
let pressedButton=null,pressedPointer=null;
function clearButtonPress(){
 pressedButton?.classList.remove('is-pressed');
 pressedButton=null;pressedPointer=null;
}
app.addEventListener('pointerdown',event=>{
 const target=event.target.closest('button');
 if(!target||target.disabled||event.button!==0)return;
 clearButtonPress();pressedButton=target;pressedPointer=event.pointerId;
 target.classList.add('is-pressed');
 if(event.pointerType==='touch'&&!muted){try{navigator.vibrate?.(8);}catch{}}
});
window.addEventListener('pointermove',event=>{
 if(!pressedButton||event.pointerId!==pressedPointer)return;
 const r=pressedButton.getBoundingClientRect();
 pressedButton.classList.toggle('is-pressed',event.clientX>=r.left&&event.clientX<=r.right&&event.clientY>=r.top&&event.clientY<=r.bottom);
});
window.addEventListener('pointerup',clearButtonPress);
window.addEventListener('pointercancel',clearButtonPress);
window.addEventListener('blur',clearButtonPress);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearButtonPress();});
app.addEventListener('keydown',event=>{
 const target=event.target.closest('button');
 if(target&&!target.disabled&&(event.key===' '||event.key==='Enter')){clearButtonPress();pressedButton=target;target.classList.add('is-pressed');}
});
window.addEventListener('keyup',event=>{if(event.key===' '||event.key==='Enter')clearButtonPress();});




