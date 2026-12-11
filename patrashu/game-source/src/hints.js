import {storage} from './storage.js';
import {paidBalance,spendPaidHint,buyProduct,showRewardAd,commerceEnabled,adsEnabled,storePrice,initializeCommerce,onWalletChange,recoveryCode,recoverWallet} from './commerce.js';

export const hintPack={quantity:5,priceKRW:550};
const key='pashu-hint-wallet-v1';
// Only the free welcome gift is stored locally. Paid/ad rewards require server verification.
function freeBalance(){
 const raw=storage.getItem(key);
 if(raw===null){storage.setItem(key,JSON.stringify({balance:3}));return 3;}
 try{
  const {balance}=JSON.parse(raw);
  return Number.isSafeInteger(balance)&&balance>=0?balance:0;
 }catch{return 0;}
}
export const hintBalance=()=>freeBalance()+paidBalance();
export async function useHint(){if(spendHint())return true;return spendPaidHint();}
export function spendHint(){
 const balance=freeBalance();
 if(balance<1)return false;
 storage.setItem(key,JSON.stringify({balance:balance-1}));
 return true;
}
export const ticketIcon='<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M3 3h26v5a4 4 0 0 0 0 8v5H3v-5a4 4 0 0 0 0-8Z"/><path d="M21 5v14" class="ticket-perforation"/></svg>';

export function openHintTickets(app){
 const dialog=document.createElement('dialog');dialog.className='hint-dialog';
 dialog.setAttribute('aria-labelledby','hint-title');
 const title=document.createElement('h2');title.id='hint-title';title.textContent='힌트 티켓';
 const balance=document.createElement('p');balance.className='hint-wallet';balance.textContent=`보유 티켓 ${hintBalance()}장`;
 const description=document.createElement('p');description.textContent='티켓 1장으로 못 찾은 곳 하나를 알려줘요.';
 const rules=document.createElement('p');rules.className='hint-rules';rules.textContent='모든 라운드에서 사용 · 유효기간 없음';
 const rankingNote=document.createElement('p');rankingNote.className='hint-rules';rankingNote.textContent='힌트를 쓴 판은 랭킹에 기록되지 않아요.';
 const purchase=document.createElement('button');purchase.type='button';purchase.className='hint-purchase';purchase.disabled=true;purchase.textContent=`${hintPack.quantity}장 · ${hintPack.priceKRW}원 · 판매 준비 중`;
 const ad=document.createElement('button');ad.type='button';ad.className='hint-ad';ad.disabled=true;ad.textContent='광고 보고 1장 받기 · 준비 중';
 const close=document.createElement('button');close.type='button';close.className='hint-close';close.textContent='닫기';close.onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 const feedback=document.createElement('p');feedback.className='hint-feedback';feedback.setAttribute('aria-live','polite');
 let busy=false;function refresh(){balance.textContent=`보유 티켓 ${hintBalance()}장`;purchase.disabled=busy||!commerceEnabled()||!storePrice('hint_5');purchase.textContent=commerceEnabled()?`5장 · ${storePrice('hint_5')||'상품 확인 중'}`:'5장 · 550원 · 판매 준비 중';ad.disabled=busy||!adsEnabled();ad.textContent=adsEnabled()?'광고 보고 1장 받기':'광고 보고 1장 받기 · 준비 중';}
 async function action(fn){if(busy)return;busy=true;purchase.disabled=true;ad.disabled=true;feedback.textContent='확인하고 있어요…';try{await fn();feedback.textContent='티켓이 반영됐어요.';}catch{feedback.textContent='완료하지 못했어요. 잠시 후 다시 확인해 주세요.';}finally{busy=false;if(dialog.isConnected)refresh();}}
 purchase.onclick=()=>action(()=>buyProduct('hint_5'));ad.onclick=()=>action(showRewardAd);
 const unsubscribe=onWalletChange(()=>{if(dialog.isConnected)refresh();});dialog.addEventListener('close',unsubscribe,{once:true});refresh();initializeCommerce().then(refresh).catch(()=>{feedback.textContent='상품을 불러오지 못했어요. 잠시 후 다시 확인해 주세요.';});
 const recovery=document.createElement('details');recovery.className='wallet-recovery';recovery.hidden=!commerceEnabled();
 const label=document.createElement('summary');label.textContent='티켓 잔액 백업·복구';
 const warning=document.createElement('p');warning.textContent='앱을 삭제하기 전에 복구 코드를 보관해 주세요. 이 코드를 아는 사람은 구매 잔액에 접근할 수 있어요.';
 const input=document.createElement('textarea');input.setAttribute('aria-label','구매 잔액 복구 코드');input.rows=3;
 const show=document.createElement('button');show.textContent='내 복구 코드 보기';show.onclick=async()=>{try{input.value=await recoveryCode();input.select();}catch{feedback.textContent='연결을 확인해 주세요.';}};
 const restore=document.createElement('button');restore.textContent='이 코드로 복구';restore.onclick=()=>action(()=>recoverWallet(input.value));recovery.append(label,warning,input,show,restore);
 dialog.append(title,balance,description,rules,rankingNote,purchase,ad,feedback,recovery,close);app.append(dialog);dialog.showModal();
}

