import {playAnswer} from './audio';
import {ownsSkin,commerceEnabled,storePrice,buyProduct,restorePurchases,initializeCommerce,onWalletChange} from './commerce.js';
import coral from '../assets/images/Design/marker-coral.webp?url';
import rabbit from '../assets/images/Design/marker-rabbit-ribbon.webp?url';
import cat from '../assets/images/Design/marker-cat-moon.webp?url';
import bee from '../assets/images/Design/marker-honeycomb.webp?url';
import fish from '../assets/images/Design/marker-tidal-fin.webp?url';
import deer from '../assets/images/Design/marker-deer.webp?url';
import raccoon from '../assets/images/Design/marker-raccoon.webp?url';
import sheep from '../assets/images/Design/marker-sheep.webp?url';
import tiger from '../assets/images/Design/marker-tiger.webp?url';

export const skins=[
 {id:'coral',name:'기본 표시',src:coral},
 {id:'rabbit',name:'토끼 리본',src:rabbit},
 {id:'cat',name:'고양이 달빛',src:cat},
 {id:'bee',name:'꿀벌 허니',src:bee},
 {id:'fish',name:'물결 지느러미',src:fish},
 {id:'deer',name:'사슴 숲빛',src:deer},
 {id:'raccoon',name:'라쿤 꼬리',src:raccoon},
 {id:'sheep',name:'양 구름',src:sheep},
 {id:'tiger',name:'호랑이 줄무늬',src:tiger},
];
// Enable paid ownership only after the store and receipt verifier are connected.
export const skinPriceKRW=550;
export function canEquipSkin(id){return id==='coral'||ownsSkin(id);}
const key='pashu-marker-skin';
export function selectedSkin(){
 let id;try{id=localStorage.getItem(key);}catch{}
 return skins.find(s=>s.id===id&&canEquipSkin(id))||skins[0];
}
export function selectSkin(id){
 const skin=skins.find(s=>s.id===id);
 if(!skin||!canEquipSkin(id))return false;
 try{localStorage.setItem(key,id);}catch{return false;}
 return true;
}

export function openSkins(app,previewSrc){
 const dialog=document.createElement('dialog');dialog.className='skins-dialog';
 dialog.setAttribute('aria-labelledby','skins-title');
 const heading=document.createElement('h2');heading.id='skins-title';heading.textContent='꾸미기';
 const preview=document.createElement('div');preview.className='skins-preview';
 const art=document.createElement('img');art.className='skins-preview-art';art.src=previewSrc;art.alt='적용 미리보기';art.draggable=false;
 const mark=document.createElement('img');mark.className='skins-preview-mark';mark.alt='';mark.draggable=false;preview.append(art,mark);
 const status=document.createElement('p');status.className='skins-status';status.setAttribute('aria-live','polite');
 const grid=document.createElement('div');grid.className='skins-grid';grid.setAttribute('role','group');grid.setAttribute('aria-label','정답 표시 프레임');
 const cards=[];
 let previewed=selectedSkin();
 const equip=document.createElement('button');equip.type='button';equip.className='skins-equip';
 const note=document.createElement('p');note.className='skins-sale-note';note.textContent=commerceEnabled()?'원하는 프레임을 골라보세요.':'꾸미기 각 550원 · 판매 준비 중';
 function refresh(){
  const current=selectedSkin();mark.src=previewed.src;status.textContent=previewed.name+(previewed.id===current.id?' · 사용 중':' · 미리보기');
  for(const [skin,card,state] of cards){card.setAttribute('aria-pressed',String(skin.id===previewed.id));state.textContent=skin.id===current.id?'사용 중':skin.id==='coral'?'무료':canEquipSkin(skin.id)?'보유 중':commerceEnabled()?(storePrice('skin_'+skin.id)||'상품 확인 중'):`${skinPriceKRW}원 · 판매 예정`;}
  equip.disabled=previewed.id===current.id||(!canEquipSkin(previewed.id)&&(!commerceEnabled()||!storePrice('skin_'+previewed.id)));
  equip.textContent=!canEquipSkin(previewed.id)?(commerceEnabled()?`구매 · ${storePrice('skin_'+previewed.id)||'상품 확인 중'}`:'판매 준비 중'):previewed.id===current.id?'사용 중':'장착하기';
 }
 equip.onclick=async()=>{if(!canEquipSkin(previewed.id)){equip.disabled=true;try{await buyProduct('skin_'+previewed.id);note.textContent='구매 완료! 장착할 수 있어요.';}catch{note.textContent='구매를 완료하지 못했어요. 잠시 후 다시 확인해 주세요.';}refresh();return;}if(selectSkin(previewed.id))refresh();else status.textContent='장착 상태를 저장하지 못했어요.';};
 for(const skin of skins){
  const card=document.createElement('button');card.type='button';card.className='skins-card';card.setAttribute('aria-label',skin.name+' 미리보기');
  const img=document.createElement('img');img.src=skin.src;img.alt='';img.draggable=false;
  const name=document.createElement('strong');name.textContent=skin.name;
  const state=document.createElement('span');card.append(img,name,state);
  card.onclick=()=>{previewed=skin;refresh();playAnswer(skin.id);};
  cards.push([skin,card,state]);grid.append(card);
 }
 const close=document.createElement('button');close.type='button';close.className='skins-close';close.textContent='닫기';close.onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 const restore=document.createElement('button');restore.type='button';restore.className='skins-restore';restore.textContent='구매 복원';restore.hidden=!commerceEnabled();restore.onclick=async()=>{restore.disabled=true;try{await restorePurchases();note.textContent='구매 내역을 확인했어요.';}catch{note.textContent='구매 내역을 확인하지 못했어요.';}finally{restore.disabled=false;refresh();}};
 const unsubscribe=onWalletChange(refresh);dialog.addEventListener('close',unsubscribe,{once:true});initializeCommerce().then(refresh).catch(()=>{});
 dialog.append(heading,preview,status,note,grid,equip,restore,close);app.append(dialog);refresh();dialog.showModal();
}


