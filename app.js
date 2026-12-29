const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const items=[
{id:"fly",kind:"art",cls:"fly",ru:"GO! GO! FLY.",en:"GO! GO! FLY.",descRu:"Работа о хрупком состоянии между тем, кем ты была, и тем, кем тебе предстоит стать. Крылья уже формируются, но мир требует полёта раньше, чем закончится перерождение. В этом напряжении между зовом извне и внутренней тишиной рождается желание спрятаться ещё на мгновение. Иногда нужно не больше смелости, а немного больше времени. Оригинальная авторская работа, единственный экземпляр.",descEn:"A fragile state between who you were and who you are becoming. Wings are already forming, but the world demands flight before metamorphosis is complete. Between the call from outside and the quiet within comes the desire to remain hidden a little longer. Sometimes what we need is not more courage, but more time. One-of-a-kind original artwork."},
{id:"triptych",kind:"art",cls:"triptych",ru:"Триптих. Графика",en:"Triptych. Drawing",descRu:"«Жванецкий», «Без названия», «Ахматова». Серия авторской графики на листах А3. Серия продаётся целиком, рамы включены.",descEn:"Zhvanetsky, Untitled, Akhmatova. A series of original A3 drawings. Available as a complete series, frames included."},
{id:"face1",kind:"model",cls:"face-1",ru:"Портрет",en:"Portrait",descRu:"Лицо A—GEN. Портретная визуальная разработка в рамках проекта.",descEn:"A face of A—GEN. A portrait study developed for the project."},
{id:"studies",kind:"study",cls:"studies",ru:"Генотип линии",en:"Genotype of a line",descRu:"Исследование рукописной графики: пересечения, повторения и неожиданные формы. Фрагменты авторских рисунков.",descEn:"A study of hand-drawn lines: intersections, repetition and unexpected forms. Fragments of original drawings."},
{id:"face2",kind:"model",cls:"face-2",ru:"Портрет",en:"Portrait",descRu:"Портретное исследование A—GEN. Визуальный концепт.",descEn:"A—GEN portrait research. Visual concept."},
{id:"zhvanetsky",kind:"art",cls:"zhvanetsky",ru:"Жванецкий",en:"Zhvanetsky",descRu:"Часть графической серии. Работа представлена в интерьерной визуализации. Приобретается в составе триптиха.",descEn:"Part of a graphic series, shown in a display visualization. Available as part of the triptych."},
{id:"face3",kind:"model",cls:"face-3",ru:"Портрет",en:"Portrait",descRu:"Характер, пластика и образ. Визуальная разработка для A—GEN.",descEn:"Character, movement and image. A visual study for A—GEN."},
{id:"abstract",kind:"study",cls:"abstract",ru:"Мутация",en:"Mutation",descRu:"Свободная ручная графика. Линия и форма развиваются через повторение и нарушение ритма.",descEn:"Freehand drawing. Line and form develop through repetition and disruption of rhythm."},
{id:"face4",kind:"model",cls:"face-4",ru:"Портрет",en:"Portrait",descRu:"Портретное исследование A—GEN. Визуальный концепт.",descEn:"A—GEN portrait research. Visual concept."},
{id:"sketch",kind:"study",cls:"sketch",ru:"Фрагмент / исследование",en:"Fragment / study",descRu:"Графика на листе в клетку: столкновение органической формы и архитектурной сетки.",descEn:"A drawing on squared paper: the encounter of organic form and architectural grid."},
{id:"face5",kind:"model",cls:"face-5",ru:"Портрет",en:"Portrait",descRu:"",descEn:""}
];
let lang='ru', filter='all', activeItem=null;
const category={art:{ru:"Искусство",en:"Art"},model:{ru:"Лица",en:"Faces"},study:{ru:"Исследование",en:"Study"}};
const name=i=>i[lang];
function setLanguage(l){lang=l;document.documentElement.lang=l;$$('[data-ru][data-en]').forEach(el=>{el.innerHTML=el.dataset[l]});$('#lang').textContent=l==='ru'?'EN':'RU';updateMotionLabel();renderArchive();updateHelixLabels();renderTetris();if(activeItem)fillDetail(activeItem);}
$('#lang').addEventListener('click',()=>setLanguage(lang==='ru'?'en':'ru'));
function makeVisual(i){let el=document.createElement('span');el.className='visual '+i.cls;el.setAttribute('role','img');el.setAttribute('aria-label',name(i));return el}
function makeArchive(i){let card=document.createElement('article');card.className='archive-card';card.dataset.item=i.id;let b=document.createElement('button');b.type='button';b.className='archive-open';b.append(makeVisual(i));let info=document.createElement('span');info.className='card-info';let label=document.createElement('span');label.className='archive-index';label.textContent=String(items.indexOf(i)+1).padStart(2,'0')+' / '+category[i.kind][lang];let title=document.createElement('strong');title.textContent=name(i);info.append(label,title);b.append(info);b.addEventListener('click',()=>openDetail(i.id));card.append(b);if(i.kind==='art'){const contact=document.createElement('a');contact.className='archive-contact';contact.href='https://t.me/+sCXnY9hcAOlmNzY6';contact.target='_blank';contact.rel='noopener';contact.textContent=lang==='ru'?'В КОЛЛЕКЦИЮ ↗':'COLLECT ↗';card.append(contact)}return card}
function renderArchive(){$('#archiveGrid').replaceChildren(...items.filter(i=>i.kind!=='model'&&(filter==='all'||i.kind===filter)).map(makeArchive));}
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;$$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderArchive()}));
const snapViewport=$('#detailVisual'), snapModal=$('#detail');
let snapScale=0, snapFitScale=0, snapAutoFit=true, snapDrag=null;
function snapImage(){return $('#snapOriginal')}
function getFitScale(img){return Math.min(1,Math.max(1,snapViewport.clientWidth-16)/img.naturalWidth,Math.max(1,snapViewport.clientHeight-16)/img.naturalHeight)}
function setSnapScale(target,fit=false,center=true){const img=snapImage();if(!img||!img.naturalWidth||!snapModal.open||!snapViewport.clientWidth)return;const w=snapViewport.clientWidth,h=snapViewport.clientHeight;snapFitScale=getFitScale(img);const previous=snapScale;const oldW=img.offsetWidth,oldH=img.offsetHeight;const fx=oldW?Math.max(0,Math.min(1,(snapViewport.scrollLeft+w/2-Math.max(8,(w-oldW)/2))/oldW)):.5;const fy=oldH?Math.max(0,Math.min(1,(snapViewport.scrollTop+h/2-Math.max(8,(h-oldH)/2))/oldH)):.5;
snapAutoFit=fit;snapScale=Math.min(1,Math.max(snapFitScale,fit?snapFitScale:target));img.style.width=Math.max(1,Math.round(img.naturalWidth*snapScale))+'px';img.style.height='auto';img.style.visibility='visible';
$('#snapPercent').textContent=Math.round(snapScale*100)+'%';$('#snapMinus').disabled=snapScale<=snapFitScale+.001;$('#snapPlus').disabled=snapScale>=.999;$('#snapNative').setAttribute('aria-pressed',String(snapScale>=.999));$('#snapFit').setAttribute('aria-pressed',String(snapAutoFit));snapViewport.classList.toggle('snap-is-zoomed',snapScale>snapFitScale+.001);
if(center){const nw=img.offsetWidth,nh=img.offsetHeight;snapViewport.scrollLeft=Math.max(0,(previous?fx:.5)*nw+Math.max(8,(w-nw)/2)-w/2);snapViewport.scrollTop=Math.max(0,(previous?fy:.5)*nh+Math.max(8,(h-nh)/2)-h/2)}}
function fitSnap(){const img=snapImage();if(img&&img.naturalWidth&&snapModal.open){img.style.width='1px';snapViewport.scrollLeft=0;snapViewport.scrollTop=0;}setSnapScale(0,true,false)}
$('#snapMinus').addEventListener('click',()=>setSnapScale(snapScale/1.35));
$('#snapPlus').addEventListener('click',()=>setSnapScale(snapScale*1.35));
$('#snapFit').addEventListener('click',fitSnap);
$('#snapNative').addEventListener('click',()=>setSnapScale(1));
snapViewport.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||!snapViewport.classList.contains('snap-is-zoomed')||e.button!==0)return;snapDrag={id:e.pointerId,x:e.clientX,y:e.clientY,left:snapViewport.scrollLeft,top:snapViewport.scrollTop};snapViewport.setPointerCapture(e.pointerId);e.preventDefault();});
snapViewport.addEventListener('pointermove',e=>{if(!snapDrag||snapDrag.id!==e.pointerId)return;snapViewport.scrollLeft=snapDrag.left-(e.clientX-snapDrag.x);snapViewport.scrollTop=snapDrag.top-(e.clientY-snapDrag.y)});
for(const type of ['pointerup','pointercancel','lostpointercapture'])snapViewport.addEventListener(type,()=>{snapDrag=null});
let snapTouch=null;
function touchCenter(t){return t.length>1?{x:(t[0].clientX+t[1].clientX)/2,y:(t[0].clientY+t[1].clientY)/2,d:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}:{x:t[0].clientX,y:t[0].clientY,d:0}}
function startSnapTouch(t){const img=snapImage();if(!img||!img.naturalWidth||!t.length){snapTouch=null;return}const c=touchCenter(t),r=img.getBoundingClientRect();snapTouch={x:c.x,y:c.y,d:c.d,scale:snapScale,fx:Math.max(0,Math.min(1,(c.x-r.left)/r.width)),fy:Math.max(0,Math.min(1,(c.y-r.top)/r.height))}}
snapViewport.addEventListener('touchstart',e=>{if(!snapModal.classList.contains('model-open'))return;if(e.cancelable)e.preventDefault();startSnapTouch(e.touches)},{passive:false});
snapViewport.addEventListener('touchmove',e=>{if(!snapModal.classList.contains('model-open'))return;if(e.cancelable)e.preventDefault();const img=snapImage();if(!img||!snapTouch||!e.touches.length)return;const c=touchCenter(e.touches);if(c.d&&snapTouch.d){setSnapScale(snapTouch.scale*c.d/Math.max(1,snapTouch.d),false,false);const rect=img.getBoundingClientRect();snapViewport.scrollLeft+=rect.left+rect.width*snapTouch.fx-c.x;snapViewport.scrollTop+=rect.top+rect.height*snapTouch.fy-c.y;}else if(!c.d&&!snapTouch.d){snapViewport.scrollLeft-=c.x-snapTouch.x;snapViewport.scrollTop-=c.y-snapTouch.y;snapTouch.x=c.x;snapTouch.y=c.y;}else startSnapTouch(e.touches)},{passive:false});
for(const event of ['touchend','touchcancel'])snapViewport.addEventListener(event,e=>{if(!snapModal.classList.contains('model-open'))return;if(e.cancelable)e.preventDefault();startSnapTouch(e.touches)},{passive:false});
for(const event of ['gesturestart','gesturechange','gestureend'])snapModal.addEventListener(event,e=>{if(snapModal.classList.contains('model-open')&&e.cancelable)e.preventDefault()},{passive:false});
snapModal.addEventListener('touchmove',e=>{if(snapModal.classList.contains('model-open')&&e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
window.addEventListener('resize',()=>{if(snapModal.open&&snapImage())setSnapScale(snapScale,snapAutoFit,false)});
function fillDetail(i){activeItem=i;let v=snapViewport;v.className='detail-visual visual '+i.cls;v.replaceChildren();v.style.backgroundImage='';v.setAttribute('role','img');v.setAttribute('aria-label',name(i));$('#detailType').textContent=category[i.kind][lang]+' / '+String(items.indexOf(i)+1).padStart(2,'0');$('#detailTitle').textContent=name(i);$('#detailDesc').textContent=i[lang==='ru'?'descRu':'descEn'];const isModel=i.kind==='model',isArt=i.kind==='art';snapModal.classList.toggle('art-open',isArt);$('#detailContact').textContent=isArt?(lang==='ru'?'В КОЛЛЕКЦИЮ ↗':'COLLECT ↗'):(lang==='ru'?'СВЯЗЬ / TELEGRAM':'CONTACT / TELEGRAM');snapModal.classList.toggle('model-open',isModel);$('#detail .dialog-wrap').classList.toggle('model-detail',isModel);$('#snapZoom').hidden=!isModel;['#detailType','#detailTitle','#detailDesc'].forEach(s=>$(s).hidden=isModel);
if(isModel){v.className='detail-visual snap-viewport';v.setAttribute('role','region');v.setAttribute('aria-label',lang==='ru'?'Полный снеп модели. Прокрутка при увеличении.':'Model snapshot. Scroll when zoomed.');v.tabIndex=0;snapScale=0;snapFitScale=0;snapAutoFit=true;$('#snapPercent').textContent='—';$('#snapMinus').disabled=true;$('#snapPlus').disabled=true;$('#snapNative').disabled=true;const surface=document.createElement('div');surface.className='snap-surface';const img=document.createElement('img');img.id='snapOriginal';img.alt=lang==='ru'?'Полный оригинальный снеп модели':'Original full snapshot';img.draggable=false;img.style.width='1px';img.style.visibility='hidden';img.addEventListener('load',()=>{if(img!==snapImage())return;$('#snapNative').disabled=false;if(snapModal.open)fitSnap()});img.src='assets/snap-'+i.id.slice(4)+(i.id==='face5'?'.png':'.jpg');surface.append(img);v.append(surface);v.scrollLeft=v.scrollTop=0;}else{v.removeAttribute('tabindex')}}
function openDetail(id){const i=items.find(a=>a.id===id);if(!i)return;fillDetail(i);snapModal.showModal();if(i.kind==='model')requestAnimationFrame(()=>{const img=snapImage();if(img&&img.complete&&img.naturalWidth){$('#snapNative').disabled=false;fitSnap()}})}
snapModal.addEventListener('close',()=>{activeItem=null;snapDrag=null;snapTouch=null;snapScale=0;snapViewport.replaceChildren()});
$$('dialog').forEach(d=>{d.querySelector('.dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()})});
let paused=false, fallbackFailed=false, motionAttempt=0;
const video=$('#intro'),introFallback=$('#introFallback'),introGif=introFallback.getAttribute('src'),mobileMotion=matchMedia('(max-width: 640px)');
video.muted=true;video.defaultMuted=true;video.playsInline=true;
function updateMotionLabel(){const start=paused||fallbackFailed;$('#motion').textContent=start?(lang==='ru'?'ЗАПУСТИТЬ АНИМАЦИЮ':'PLAY ANIMATION'):(lang==='ru'?'ПАУЗА ДВИЖЕНИЯ':'PAUSE MOTION')}
function showIntroFallback(animated){if(animated&&fallbackFailed)return;const src=animated?introGif:video.poster;if(introFallback.getAttribute('src')!==src)introFallback.src=src;introFallback.hidden=false}
introFallback.addEventListener('error',()=>{if(introFallback.getAttribute('src')===introGif){fallbackFailed=true;showIntroFallback(false);updateMotionLabel()}});
video.addEventListener('playing',()=>{if(paused||mobileMotion.matches){video.pause();return}introFallback.hidden=true;introFallback.src=video.poster;fallbackFailed=false;updateMotionLabel()});
function playIntro(){const attempt=++motionAttempt;fallbackFailed=false;video.muted=true;video.playsInline=true;if(mobileMotion.matches){video.pause();showIntroFallback(true);updateMotionLabel();return}const fallback=()=>{if(attempt===motionAttempt&&!paused&&(video.paused||video.readyState<2)){showIntroFallback(true);updateMotionLabel()}};try{const playing=video.play();if(playing&&playing.catch)playing.catch(fallback)}catch(e){fallback()}setTimeout(fallback,4500);updateMotionLabel()}
video.addEventListener('error',()=>{if(!paused){showIntroFallback(true);updateMotionLabel()}});
if(paused){video.pause();showIntroFallback(false);document.body.classList.add('pause-motion');updateMotionLabel()}else playIntro();
$('#motion').addEventListener('click',()=>{if(paused||fallbackFailed){paused=false;document.body.classList.remove('pause-motion');playIntro()}else{paused=true;++motionAttempt;video.pause();if(!introFallback.hidden)showIntroFallback(false);document.body.classList.add('pause-motion');updateMotionLabel()}});
const motionResize=()=>{if(!paused)playIntro()};if(mobileMotion.addEventListener)mobileMotion.addEventListener('change',motionResize);else if(mobileMotion.addListener)mobileMotion.addListener(motionResize);

const orbit=$('#helixCards'),canvas=$('#helixCanvas'),ctx=canvas.getContext('2d');
const helixItems=items.filter(i=>i.kind==='model');
let cards=helixItems.map(i=>{let b=document.createElement('button');b.type='button';b.className='helix-card';b.dataset.item=i.id;b.append(makeVisual(i));b.setAttribute('aria-label',lang==='ru'?'Открыть портрет':'Open portrait');b.addEventListener('click',()=>{if(!dragMoved)openDetail(i.id)});orbit.append(b);return b});
function updateHelixLabels(){cards.forEach((b,k)=>{b.setAttribute('aria-label',lang==='ru'?'Открыть портрет':'Open portrait');b.querySelector('.visual').setAttribute('aria-label',name(helixItems[k]))})}
let W=0,H=0,dpr=1,phase=.065,dragging=false,dragMoved=false,startX=0,startY=0,lastX=0,lastY=0,hover=false,lastT=0;
let pageNavigating=false,helixVisible=true;
if(typeof IntersectionObserver==='function')new IntersectionObserver(entries=>{helixVisible=entries[0].isIntersecting;},{rootMargin:'120px'}).observe(orbit);
function resize(){const r=orbit.getBoundingClientRect();if(!r.width||!r.height)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);canvas.width=W*dpr;canvas.height=H*dpr;if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0)}
if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(orbit);else window.addEventListener('resize',resize);resize();
function point(u,side=0){let a=u*Math.PI*(W<640?3.5:5.2)+phase*Math.PI*2+side*Math.PI,z=Math.cos(a);if(W<640){return{x:W*.5+Math.sin(a)*W*.24,y:90+u*Math.max(1,H-180),z}}return{x:40+u*(W-80),y:H*.48+Math.sin(a)*H*.22,z}}
function renderHelix(time){const dt=Math.min(.05,(time-lastT)/1000||0);lastT=time;if(!helixVisible||pageNavigating){requestAnimationFrame(renderHelix);return}if(W&&H){if(!paused&&!dragging&&!hover)phase=(phase+dt*.036)%1;if(ctx){ctx.clearRect(0,0,W,H);const gradient=ctx.createRadialGradient(W*.5,H*.55,10,W*.5,H*.55,Math.max(W,H)*.65);gradient.addColorStop(0,'#1c2028');gradient.addColorStop(1,'#0e1013');ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
for(let s=0;s<2;s++){for(let j=-1;j<2;j++){ctx.beginPath();for(let x=0;x<=180;x++){let p=point(x/180,s);ctx[x?'lineTo':'moveTo'](p.x+(s?-1:1)*j*4,p.y+j*4)}ctx.strokeStyle=s?'rgba(130,163,242,'+(j===0?.73:.18)+')':'rgba(224,228,231,'+(j===0?.62:.18)+')';ctx.lineWidth=j===0?1.6:.6;ctx.stroke()}}
for(let k=0;k<=27;k++){let a=point(k/27),b=point(k/27,1);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle='rgba(158,167,186,.14)';ctx.lineWidth=.9;ctx.stroke()}}
cards.forEach((card,i)=>{let u=((i/cards.length+phase)%1+1)%1,p=point(u,i%2),scale=.64+(p.z+1)*.19;if(W<640)scale*=.87;card.style.transform='translate3d('+Math.round(p.x-W/2)+'px,'+Math.round(p.y-H/2)+'px,0) translate(-50%,-50%) scale('+scale.toFixed(3)+') rotate('+Math.sin(u*6.28+i)*3+'deg)';card.style.zIndex=String(3+Math.round((p.z+1)*32));card.style.opacity=String(Math.min(1,.22+Math.min(u,1-u)*7));});
}requestAnimationFrame(renderHelix)}
renderHelix(performance.now());
orbit.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});orbit.addEventListener('pointerleave',()=>{hover=false;dragging=false});orbit.addEventListener('pointerdown',e=>{dragging=true;dragMoved=false;startX=lastX=e.clientX;startY=lastY=e.clientY;});
window.addEventListener('pointermove',e=>{if(!dragging)return;let delta=e.clientX-lastX;phase=((phase+delta/Math.max(W,H))%1+1)%1;if(Math.abs(e.clientX-startX)+Math.abs(e.clientY-startY)>8)dragMoved=true;lastX=e.clientX;lastY=e.clientY});
window.addEventListener('pointerup',e=>{dragging=false;if(e.pointerType!=='mouse')hover=false;setTimeout(()=>dragMoved=false,90)});window.addEventListener('pointercancel',()=>{dragging=false;hover=false;dragMoved=false});
orbit.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey){e.preventDefault();phase=((phase+(e.deltaX||e.deltaY)*.001)%1+1)%1}},{passive:false});
$('#helixPrev').addEventListener('click',()=>phase=(phase+.88)%1);$('#helixNext').addEventListener('click',()=>phase=(phase+.12)%1);orbit.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();phase=(phase+(e.key==='ArrowLeft'?.88:.12))%1}});
const modelStats={"face1":{"height":163,"age":19},"face2":{"height":174,"bust":82,"waist":59,"hips":89,"shoes":39,"hair":["Тёмно-каштановые","Dark brown"],"eyes":["Зелёные","Green"]},"face3":{"height":180,"bust":84,"waist":62,"hips":92},"face4":{"height":173,"bust":84,"waist":62,"hips":90,"shoes":39,"age":23},"face5":{"height":176,"bust":84,"waist":62,"hips":92,"shoes":39,"hair":["Каштановые","Brown"],"eyes":["Сине-зелёные","Blue-green"]}};
let gridOrder=items.map((i,k)=>i.kind==='model'?k:-1).filter(k=>k>=0), currentAngle='full';
function modelStatsMarkup(i){const m=modelStats[i.id]||{},ru=lang==='ru',unit=ru?'см':'cm';let h='<div class="model-height">'+(m.height||'')+' <span>'+unit+'</span></div>';if(m.bust&&m.waist&&m.hips)h+='<div class="model-measure"><span>'+(ru?'ОГ / ОТ / ОБ':'B / W / H')+'</span><b>'+m.bust+' / '+m.waist+' / '+m.hips+'</b></div>';const extra=(label,value)=>'<div class="model-extra"><span>'+label+'</span><span>'+value+'</span></div>';if(m.shoes)h+=extra(ru?'Обувь':'Shoes',m.shoes);if(m.age)h+=extra(ru?'Возраст':'Age',m.age);if(m.hair)h+=extra(ru?'Волосы':'Hair',m.hair[ru?0:1]);if(m.eyes)h+=extra(ru?'Глаза':'Eyes',m.eyes[ru?0:1]);return h;}
function renderTetris(){const grid=$('#modelGrid');grid.classList.toggle('body-view',currentAngle==='full'||currentAngle==='back');const nodes=gridOrder.map(index=>{const i=items[index];let b=document.createElement('a');b.href='assets/snap-'+i.id.slice(4)+(i.id==='face5'?'.png':'.jpg');b.className='model-tile';b.dataset.item=i.id;b.setAttribute('aria-label',lang==='ru'?'Открыть полный снеп':'Open full snapshot');const pic=document.createElement('div');pic.className='model-photo';let img=document.createElement('img');img.src='assets/angle-'+i.id.slice(4)+'-'+currentAngle+'.jpg';img.alt=lang==='ru'?'Снеп модели':'Model digital';img.decoding='async';pic.append(img);const info=document.createElement('div');info.className='model-stats';info.innerHTML=modelStatsMarkup(i);b.append(pic,info);b.addEventListener('click',e=>{e.preventDefault();openDetail(i.id)});return b});grid.replaceChildren(...nodes);}
function mutate(){const g=$('#modelGrid');if(g.classList.contains('mutating'))return;g.classList.add('mutating');setTimeout(()=>{gridOrder=gridOrder.map((v,i,a)=>a[(i+1)%a.length]);renderTetris();requestAnimationFrame(()=>g.classList.remove('mutating'));},300)}
$$('[data-angle]').forEach(b=>b.addEventListener('click',()=>{currentAngle=b.dataset.angle;$$('[data-angle]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderTetris()}));$('#mutate').addEventListener('click',mutate);
$('#roomFocus').addEventListener('click',()=>openDetail($('#roomFocus').dataset.item));
renderArchive();renderTetris();

// Use a single native, compositor-driven movement for the corner navigation.
// Heavy canvas updates are suspended until the scroll settles.
let pageNavRun=0;
function navigatePage(toBottom){
  const viewport=$('#pageViewport');
  const scroller=mobileMotion.matches?viewport:document.scrollingElement;
  if(!scroller)return;
  const target=toBottom?Math.max(0,scroller.scrollHeight-scroller.clientHeight):0;
  const serial=++pageNavRun;
  const finish=()=>{if(serial!==pageNavRun)return;pageNavigating=false;document.body.classList.remove('page-navigating');};
  if(Math.abs(scroller.scrollTop-target)<2){finish();return;}
  pageNavigating=true;document.body.classList.add('page-navigating');
  const start=performance.now();
  const settle=now=>{if(serial!==pageNavRun||!pageNavigating)return;if(Math.abs(scroller.scrollTop-target)<2||now-start>2200){finish();return;}requestAnimationFrame(settle);};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  try{scroller.scrollTo({top:target,behavior:reduced?'instant':'smooth'});}catch(e){scroller.scrollTop=target;}
  requestAnimationFrame(settle);
}
function releasePageNavigation(){if(!pageNavigating)return;++pageNavRun;pageNavigating=false;document.body.classList.remove('page-navigating');}
for(const type of ['wheel','touchstart','keydown'])window.addEventListener(type,releasePageNavigation,{passive:true});
for(const [id,bottom] of [['pageTop',false],['pageBottom',true]])$('#'+id).addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();navigatePage(bottom);});
