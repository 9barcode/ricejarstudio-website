const apps=[
 {name:'파슈파슈',category:'casual',tag:'MEMORY & DISCOVERY',image:'pashu.webp',text:'그림을 기억하고 달라진 다섯 곳을 찾는 관찰 게임. 아기사자 파슈의 엄마 찾기 여행을 함께해요.',policy:'/pashu-pashu/privacy'},
 {name:'포도키우기',category:'casual',tag:'DAILY GROWTH',image:'podo-planter.webp',contain:true,studio:true,text:'포도를 돌보고 화분을 꾸미며, 매일 조금씩 쌓이는 성장의 즐거움을 만나보세요.'},
 {name:'트리꾸미기',category:'casual',tag:'COZY DECORATION',image:'tree-green.webp',contain:true,studio:true,text:'장식을 모으고 트리를 꾸미는 아늑한 시간. 나만의 크리스마스 풍경을 만들어가요.'},
 {name:'카드대장간',category:'strategy',tag:'CARD COLLECTION',image:'card-forge-knight.webp',contain:true,studio:true,text:'카드를 수집하고 강화하며 나만의 컬렉션과 조합을 만들어가는 카드 게임.'},
 {name:'유리 키우기',category:'story',tag:'EVERYDAY STORIES',color:'#f1dfd9',text:'일하고 배우고 사람들을 만나는 유리의 일상. 작은 선택과 엉뚱한 사건이 새로운 이야기를 만듭니다.'},
 {name:'왕왕런',category:'casual',tag:'RUN & DODGE',color:'#dce8f0',text:'장애물을 피하고 앞으로 나아가는 캐주얼 러닝 게임 프로젝트.'},
 {name:'피트크루 키우기',category:'strategy',tag:'TEAM & GROWTH',color:'#e7dfed',text:'캐릭터와 역할을 조합하며 자신만의 피트크루 팀을 키우는 게임 프로젝트.'},
 {name:'동물원 운영하기',category:'story',tag:'ANIMALS & MANAGEMENT',color:'#e5e9ce',text:'동물과 시설을 돌보며 나만의 동물원을 만들어가는 운영 게임 프로젝트.'},
];
const grid=document.querySelector('#app-grid'),dialog=document.querySelector('#app-detail');let filter='all';
function show(app){
 document.querySelector('#detail-category').textContent=app.tag;
 document.querySelector('#detail-title').textContent=app.name;
 document.querySelector('#detail-description').textContent=app.text;
 document.querySelector('#detail-owner').textContent=app.studio?'쌀독탈출 · Rice Jar Studio 공동 프로젝트':'Patrashu 제작 프로젝트';
 const links=document.querySelector('#detail-links');links.replaceChildren();
 for(const [label,url] of [['이 앱 문의하기','mailto:tarot1124@gmail.com?subject='+encodeURIComponent(app.name+' 문의')],...(app.policy?[['개인정보처리방침',app.policy]]:[])]){const a=document.createElement('a');a.textContent=label;a.href=url;a.className='button';links.append(a);}
 dialog.showModal();
}
for(const app of apps){
 const card=document.createElement('article');card.className='app-card';card.dataset.name=app.name;card.dataset.category=app.category;
 const art=document.createElement('div');art.className='card-art'+(app.contain?' contain':'');
 if(app.image){const img=document.createElement('img');img.src='/images/'+app.image;img.alt=app.name+' 프로젝트 원화';img.loading='lazy';art.append(img);}else{art.classList.add('wordmark');art.style.setProperty('--card-color',app.color);const word=document.createElement('span');word.textContent=app.name;art.append(word);}
 const body=document.createElement('div');body.className='card-body';
 const tag=document.createElement('small');tag.textContent=app.tag;
 const name=document.createElement('h3');name.textContent=app.name;
 const description=document.createElement('p');description.textContent=app.text;
 const more=document.createElement('button');more.type='button';more.textContent='프로젝트 소개';more.setAttribute('aria-label',app.name+' 소개 보기');more.onclick=()=>show(app);
 body.append(tag,name,description,more);card.append(art,body);grid.append(card);
}
function update(){const query=document.querySelector('#search').value.trim().replace(/\s/g,'').toLowerCase();let count=0;for(const card of grid.children){card.hidden=!(filter==='all'||card.dataset.category===filter)||!card.dataset.name.replace(/\s/g,'').toLowerCase().includes(query);if(!card.hidden)count++;}document.querySelector('#empty').hidden=count>0;document.querySelector('#result-count').textContent=count+'개 프로젝트';}
document.querySelectorAll('.filter').forEach(button=>button.onclick=()=>{filter=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});update()});
document.querySelector('#search').addEventListener('input',update);
dialog.querySelector('.dialog-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});update();
