import {Capacitor} from '@capacitor/core';
import {NativePurchases,PURCHASE_TYPE} from '@capgo/native-purchases';
import {AdMob,RewardAdPluginEvents,MaxAdContentRating} from '@capacitor-community/admob';
import {storage} from './storage.js';
import {singleFlight} from './async.js';
const flight=singleFlight();let transactionListener,adInitialization;
export const products=['hint_5',...['rabbit','cat','bee','fish','deer','raccoon','sheep','tiger'].map(s=>'skin_'+s)];
const env=/** @type {Record<string,string>} */ (import.meta.env||{});const base=env.VITE_COMMERCE_API;
export const commerceEnabled=()=>Capacitor.getPlatform()==='android'&&Boolean(base);
export const adsEnabled=()=>commerceEnabled()&&Boolean(env.VITE_ADMOB_REWARD_ID)&&['general','child'].includes(env.VITE_ADS_AUDIENCE);
let state={balance:0,skins:[]},catalog=[],sessionPromise,initializing,adReady=false;
const updates=new EventTarget();export const onWalletChange=fn=>{updates.addEventListener('change',fn);return ()=>updates.removeEventListener('change',fn);};
function receive(data){if(!Number.isSafeInteger(data.balance)||data.balance<0||!Array.isArray(data.skins))throw Error('Invalid wallet');const skins=[...new Set(data.skins.filter(x=>products.includes('skin_'+x)))].sort();if(state.balance===data.balance&&JSON.stringify(state.skins)===JSON.stringify(skins))return state;state={balance:data.balance,skins};updates.dispatchEvent(new Event('change'));return state;}
export const paidBalance=()=>state.balance;
export const ownsSkin=id=>state.skins.includes(id);
export const storePrice=id=>catalog.find(p=>p.identifier===id)?.priceString;
async function session(){
 if(sessionPromise)return sessionPromise;
 sessionPromise=(async()=>{let saved;try{saved=JSON.parse(storage.getItem('pashu-commerce-session')||'null');}catch{}
  if(saved?.token)return saved;
  const r=await fetch(base+'/api/commerce/session',{method:'POST',signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('session');const d=await r.json();storage.setItem('pashu-commerce-session',JSON.stringify(d));return d;
 })();try{return await sessionPromise;}catch(e){sessionPromise=null;throw e;}
}
async function request(path,body){const {token}=await session();const r=await fetch(base+'/api/commerce/'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(20000)});const d=await r.json();if(!r.ok)throw Error(d.error||'connection');return d;}
export async function refreshWallet(){if(!commerceEnabled())return state;return flight('wallet',async()=>receive(await request('wallet')));}
async function verify(transaction){
 if(transaction.purchaseState!=='1')throw Error('구매가 아직 완료되지 않았어요.');
 const productId=transaction.productIdentifier;
 if(!products.includes(productId)||!transaction.purchaseToken)throw Error('구매 정보를 확인하지 못했어요.');
 return flight('verify:'+transaction.purchaseToken,async()=>receive(await request('purchase',{productId,purchaseToken:transaction.purchaseToken})));
}
export function restorePurchases(){return flight('restore',restorePurchasesOnce);}
async function restorePurchasesOnce(){
 if(!commerceEnabled())throw Error('아직 판매 준비 중이에요.');
 const {purchases}=await NativePurchases.getPurchases({productType:PURCHASE_TYPE.INAPP});
 for(const purchase of purchases){if(purchase.purchaseState==='1'&&products.includes(purchase.productIdentifier))await verify(purchase);}
 await refreshWallet();
}
export async function initializeCommerce(){
 if(!commerceEnabled())return;
 if(initializing)return initializing;
 initializing=(async()=>{await NativePurchases.configure({autoFinishTransactions:false});const d=await NativePurchases.getProducts({productIdentifiers:products,productType:PURCHASE_TYPE.INAPP});catalog=d.products;
  if(!transactionListener)transactionListener=NativePurchases.addListener('transactionUpdated',transaction=>{verify(transaction).catch(()=>{});}).catch(error=>{transactionListener=null;throw error;});await transactionListener;
  await restorePurchases();
 })();try{await initializing;}catch(e){initializing=null;throw e;}
}
export async function buyProduct(id){
 if(!commerceEnabled())throw Error('아직 판매 준비 중이에요.');
 await initializeCommerce();const product=catalog.find(p=>p.identifier===id);if(!product)throw Error('상품을 불러오지 못했어요.');
 const transaction=await NativePurchases.purchaseProduct({productIdentifier:id,productType:PURCHASE_TYPE.INAPP,isConsumable:false,autoAcknowledgePurchases:false,...(product.offerToken?{offerToken:product.offerToken}:{})});
 // The server grants once, then consumes tickets or acknowledges permanent cosmetics.
 await verify(transaction);
}
export async function spendPaidHint(deliveryId){
 if(!commerceEnabled())return false;
 const key='pashu-pending-hint-spend';const requestId=deliveryId||storage.getItem(key)||crypto.randomUUID();if(!deliveryId)storage.setItem(key,requestId);
 const d=await request('spend',{requestId});receive(d);if(!d.spent)return false;storage.setItem(key,'');return true;
}
export async function showRewardAd(){
 if(!adsEnabled())throw Error('광고 준비 중이에요.');
 if(adReady)throw Error('광고를 준비하고 있어요.');adReady=true;
 let listener;
 try{
  const child=env.VITE_ADS_AUDIENCE==='child';
  if(!adInitialization)adInitialization=AdMob.initialize({tagForChildDirectedTreatment:child,tagForUnderAgeOfConsent:child,maxAdContentRating:child?MaxAdContentRating.General:MaxAdContentRating.ParentalGuidance}).catch(error=>{adInitialization=null;throw error;});await adInitialization;
  let consent=await AdMob.requestConsentInfo({tagForUnderAgeOfConsent:child});
  if(consent.isConsentFormAvailable&&consent.status==='REQUIRED')consent=await AdMob.showConsentForm();
  if(!consent.canRequestAds)throw Error('광고를 표시할 수 없어요.');
  const intent=await request('ad-intent',{});let rewarded=false;
  listener=await AdMob.addListener(RewardAdPluginEvents.Rewarded,()=>{rewarded=true;});
  await AdMob.prepareRewardVideoAd({adId:env.VITE_ADMOB_REWARD_ID,ssv:{userId:intent.playerId,customData:intent.id},isTesting:env.VITE_ADS_TEST_MODE==='true'});
  await AdMob.showRewardVideoAd();
  // Google SSV, not this callback, credits the ticket. Poll for its durable receipt.
  for(let i=0;i<10;i++){const d=await request('ad-status',{id:intent.id});if(d.granted){receive(d);return true;}if(i<9)await new Promise(r=>setTimeout(r,1000));}
  throw Error(rewarded?'광고 보상 확인 중이에요. 잠시 후 다시 확인해 주세요.':'광고 보상이 아직 확인되지 않았어요.');
 }finally{adReady=false;await listener?.remove();}
}
export async function privacyOptions(){if(adsEnabled())await AdMob.showPrivacyOptionsForm();}

// Optional private recovery code for consumable balances when no app login is used.
export async function recoveryCode(){if(!commerceEnabled())throw Error('not_configured');const s=await session();return btoa(JSON.stringify({playerId:s.playerId,token:s.token}));}
export async function recoverWallet(code){
 if(!commerceEnabled())throw Error('not_configured');const s=JSON.parse(atob(code.trim()));
 if(typeof s.playerId!=='string'||typeof s.token!=='string'||s.token.length>200)throw Error('invalid_code');
 const r=await fetch(base+'/api/commerce/wallet',{headers:{Authorization:'Bearer '+s.token},signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('invalid_code');const d=await r.json();receive(d);storage.setItem('pashu-commerce-session',JSON.stringify(s));sessionPromise=Promise.resolve(s);storage.setItem('pashu-pending-hint-spend','');
}

