import intro6 from '../assets/images/Design/intro/story-intro-06.webp?url';
import intro5 from '../assets/images/Design/intro/story-intro-05.webp?url';
import intro2 from '../assets/images/Design/intro/story-intro-02.webp?url';
import intro3 from '../assets/images/Design/intro/story-intro-03.webp?url';
import intro4 from '../assets/images/Design/intro/story-intro-04.webp?url';
import intro1 from '../assets/images/Design/intro/story-intro-01.webp?url';
import ending1 from '../assets/images/Design/ending/story-ending-01.webp?url';
import ending2 from '../assets/images/Design/ending/story-ending-02.webp?url';
import ending3 from '../assets/images/Design/ending/story-ending-03.webp?url';
import ending4 from '../assets/images/Design/ending/story-ending-04.webp?url';
import ending5 from '../assets/images/Design/ending/story-ending-05.webp?url';
import ending6 from '../assets/images/Design/ending/story-ending-06.webp?url';
export function mountStory(root,kind,onDone){
 if(kind==='intro'||kind==='ending'){
  const scenes=kind==='ending'?[[ending1,'파슈','엄마… 나 여기까지 왔어.'],[ending2,'엄마','파슈야—!'],[ending3,'파슈','엄마? …엄마다!'],[ending4,'파슈','엄마! 보고 싶었어!'],[ending5,'','엄마: “엄마도 많이 보고 싶었어.”\n파슈: “이제 손 안 놓을래.”'],[ending6,'','엄마: “우리, 같이 집에 가자.”\n파슈: “응! 꼭 붙어서!”']]:[
   [intro1,'파슈','엄마! 이번엔 내가 잡을게!'],
   [intro2,'엄마','파슈야, 엄마 보이는 데서 놀자.'],
   [intro3,'파슈','우와! 잠깐만, 나비야!'],
   [intro4,'파슈','엄마…? 어디 있어?'],
   [intro5,'','엄마: “파슈야! 어디 있니?”\n파슈: “엄마 목소리가 안 들려…”'],
   [intro6,'파슈','무섭지만… 엄마를 찾아갈 거야!']
  ];
  let disposed=false,index=0,busy=false,unlock;
  const section=document.createElement('section');section.className='story-screen story-illustrated';
  const art=document.createElement('div');art.className='story-art-wrap';
  const image=document.createElement('img');image.className='story-full-art';image.draggable=false;art.append(image);
  const panel=document.createElement('div');panel.className='story-dialogue';
  const speaker=document.createElement('strong');
  const line=document.createElement('p');line.setAttribute('aria-live','polite');
  const next=document.createElement('button');next.type='button';next.className='story-next';
  const skip=document.createElement('button');skip.type='button';skip.className='story-skip';skip.textContent='건너뛰기';
  const finish=()=>{if(disposed)return;disposed=true;clearTimeout(unlock);onDone();};
  function show(){
   const scene=scenes[index];image.src=scene[0];image.alt=scene[1]+' — '+scene[2];
   speaker.textContent=scene[1];speaker.hidden=!scene[1];line.textContent=scene[2];next.textContent=index===scenes.length-1?(kind==='ending'?'메인으로':'엄마 찾으러 가기'):'다음';
  }
  next.onclick=()=>{if(disposed||busy)return;if(index===scenes.length-1){finish();return;}busy=true;index++;show();unlock=setTimeout(()=>{busy=false;},300);};
  skip.onclick=finish;panel.append(speaker,line,next);section.append(art,panel,skip);root.replaceChildren(section);show();
  return ()=>{disposed=true;clearTimeout(unlock);};
 }
}
