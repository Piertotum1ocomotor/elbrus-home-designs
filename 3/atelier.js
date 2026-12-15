const catalog=[
 ['himalaya','Гималаи','Гриль-стол',468500,'Круглый гриль-стол с гранитной столешницей. В основании предусмотрены дровница и система удаления золы.','Высота 75 см',1.23],
 ['tibet','Тибет','Гриль-стол',175000,'Круглый гриль-стол со съёмной столешницей из термоберёзы. На стальном кольце в центре можно готовить прямо за столом.','Диаметр стола 149, 162 или 182 см',.95],
 ['mont','Монблан','Гриль-стол',420500,'Обеденный стол, гриль и камин с поленницей в основании. Для гранитной столешницы можно выбрать один из четырёх оттенков.','Жарочная поверхность Ø 80 или 100 см',1.05],
 ['gent','Джентльмены','Гриль-стол',567000,'Бездымный гриль для просторной террасы. На выбор — столешница из дуба, термоясеня, термоберёзы или камня.','Длина 250 или 320 см',.98],
 ['everest','Эверест','Гриль-стол',512000,'Гриль с овальной гранитной столешницей и местом для дров в основании. Вечером за столом можно собраться вокруг огня.','Высота 76 см',1.12],
 ['elbrus','Эльбрус','Гриль-очаг',73200,'Очаг на высокой опоре со сквозной поленницей. Корпус из атмосферостойкой стали COR-TEN или стали с термостойкой эмалью.','Высота 100 см',.82],
 ['dombai','Домбай','Гриль-очаг',124000,'Сферическая бесшовная чаша на открытом основании из стальных прутьев. Возможны другие варианты подстолья.','Высота 60 см · Толщина чаши 6 мм',1.12],
 ['ark','Архыз','Гриль-очаг',134000,'Сферическая чаша с бесшовной поверхностью на конусообразном основании.','Высота 60 см · Толщина чаши 6 мм',1.16],
 ['etna','Этна','Гриль-очаг',54200,'Монолитная чаша для костровой зоны с несъёмной жарочной поверхностью.','Высота 60 см',1.12],
 ['stone','Непал','Стол-камин',287000,'Круглый газовый камин с высокой столешницей. Баллон скрыт внутри основания. Для корпуса можно выбрать листовую сталь или трубы.','Живой огонь без дыма и копоти',1,'nepal'],
 ['emerald','Эмеральд','Газовый камин',124000,'Низкий круглый камин для открытой террасы. Утопленное основание создаёт впечатление, что чаша парит над полом.','Диаметр 120 см · Высота 50 см',1.2,'forest'],
 ['tahoe','Тахо','Газовый камин',106000,'Квадратный уличный камин с металлической или каменной отделкой. Горелка встроена в центр столешницы.','100 × 100 × 50 см',1.09],
 ['baikal','Байкал','Купель фурако',343000,'Круглая купель со встроенной печью из нержавеющей стали. Для отделки подойдут термоясень, термолипа или лиственница.','Встроенная печь с регулировкой нагрева',.93,'spa'],
 ['ladoga','Ладога','Купель фурако',285000,'Квадратная купель с интегрированной печью. Поддерживает температуру воды для купания на открытом воздухе круглый год.','Дополнительно — подсветка и чехол',.94],
 ['komi','Коми','Ледяная ванна',230000,'Ванна на двоих из нержавеющей стали. Можно добавить отделку термоясенем и чиллер со встроенным ледогенератором.','Стандартный размер 135 × 70 × 70 см','cover'],
 ['chair','Шезлонг','Термоясень',45000,'Низкое кресло для отдыха на террасе. Сиденье и наклонная спинка выполнены из термоясеня.','Высота 89 см · Ширина 58 см · Глубина 100 см',.87],
 ['swing','Неаполь','Подвесное кресло',25200,'Подвесное кресло с плетёным основанием и мягкими подушками для террасы или беседки.','Одноместная модель',.98],
 ['corner','Угловой диван','Садовая мебель',114000,'Угловой диван с мягкими подушками для зоны отдыха на открытом воздухе.','Для веранды и террасы',1.06],
 ['sphere','Купольная','BBQ-зона',673300,'Комплект для участка с купольной беседкой, гриль-очагом, вытяжкой и уличной мебелью. Размеры и комплектацию подберём под ваш проект.','С индивидуальной планировкой',1.04,'lodge'],
 ['sina','Синай','Стол-камин',216000,'Уличный стол на восемь персон со встроенной газовой горелкой.','8 мест','cover','breakfast'],
 ['outdoor','Уличная кухня','Кухня',550000,'Подберём модули для приготовления еды на участке. Кухню можно заказать отдельно или вместе с беседкой и мебелью.','Размер 300 × 275 × 60 см','cover','kitchen']
].map(([id,name,kind,price,description,details,scale],i)=>({
 id,name,kind,price,description,details,scale,
 group:i<5?1:i<9?2:i<12||id==='sina'?3:i<15?4:i<18?5:6,
 image:({sina:'house',outdoor:'kitchen',tahoe:'firepit'})[id]||id
}))
const $=(q,el=document)=>el.querySelector(q)
const $$=(q,el=document)=>Array.from(el.querySelectorAll(q))
const photo=key=>'assets/'+key+'.webp'
const rub=m=>(m.id==='sphere'?'от ':'')+m.price.toLocaleString('ru-RU')+' ₽'
const model=id=>catalog.find(p=>p.id===id)
const groups=['Все','Гриль-столы','Гриль-очаги','Камины','Купели','Мебель','BBQ-зоны']
const interest=$('#interest')
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const plus='<svg aria-hidden="true"><use href="#plus"/></svg>'
function tile(m,i){
 const zoom=({tibet:.94,elbrus:.94,baikal:1,everest:1.18,dombai:1.37,stone:1.08,etna:1.45,chair:.92})[m.id]||m.scale
 return '<button class="tile" data-model="'+m.id+'" style="--i:'+i+';--scale:'+(zoom==='cover'?1:zoom)+'"><span class="tile-photo"><img loading="lazy" src="'+photo(m.image)+'" style="object-fit:'+(zoom==='cover'?'cover':'contain')+'" alt=""></span><small>'+m.name+'</small><strong>'+rub(m)+'</strong><span class="sign">'+plus+'</span></button>'
}
const strip=$('.preview-strip')
strip.innerHTML=['tibet','elbrus','baikal'].map(model).map(tile).join('')
strip.insertAdjacentHTML('afterend','<div class="dots" aria-hidden="true"><i class="on"></i><i></i></div>')
strip.onscroll=()=>$$('.dots i').forEach((dot,i)=>dot.classList.toggle('on',i===Number(strip.scrollLeft>strip.clientWidth*.21)))
$('#collection').innerHTML=['mont','dombai','stone','ladoga'].map(model).map(tile).join('')
const dialog=$('dialog'),inside=$('#inside')
let filter=0,returnTo=null
function show(type,html){
 dialog.className=type
 inside.innerHTML=html
 if(!dialog.open)dialog.showModal()
 $('.dismiss').focus({preventScroll:true})
 dialog.scrollTop=0
}
function list(scrollPosition=0){
 const buttons=groups.map((g,i)=>'<button class="pill '+(i===filter?'dark':'outline')+'" data-filter="'+i+'" aria-pressed="'+(i===filter)+'">'+g+'</button>').join('')
 const cards=catalog.filter(m=>!filter||filter===m.group).map(tile).join('')
 show('catalog','<h2 id="panel-heading">Каталог</h2><div class="filters">'+buttons+'</div><div class="results">'+cards+'</div>')
 dialog.scrollTop=scrollPosition
}
function openModel(id,scene){
 const m=model(id)
 returnTo=dialog.open&&dialog.className==='catalog'?dialog.scrollTop:null
 const back=returnTo===null?'':'<button class="underline back">К каталогу</button>'
 const src=scene||m.image
 show('product',back+'<div class="model"><img src="'+photo(src)+'" alt="'+m.name+'" class="'+(scene||m.scale==='cover'?'scene':'')+'"><div><p>'+m.kind+'</p><h2 id="panel-heading">'+m.name+'</h2><strong>'+rub(m)+'</strong><div>'+m.description+'</div><small>'+m.details+'</small><a class="pill dark" data-select="'+id+'" href="#request">Обсудить модель</a></div></div>')
}
function menu(){
 const sections={studio:'О мастерской',materials:'Материалы',warranty:'Гарантия',projects:'Проекты',payment:'Рассрочка',delivery:'Доставка и оплата',request:'Обсудить проект',contacts:'Контакты'}
 show('menu','<div class="brand" id="panel-heading">elbrus<span>home</span></div><button data-view="catalog">Каталог</button>'+Object.entries(sections).map(([id,text])=>'<a href="#'+id+'">'+text+'</a>').join(''))
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a,dialog')
 if(!t)return
 if(t===dialog){
 const rect=t.getBoundingClientRect()
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()
 return
 }
 if(t.matches('.dismiss'))dialog.close()
 if(t.matches('.back'))list(returnTo)
 if(t.dataset.view==='menu')menu()
 if(t.dataset.view==='catalog'){filter=0;list()}
 if(t.hasAttribute('data-filter')){filter=+t.dataset.filter;list();$('[data-filter="'+filter+'"]').focus({preventScroll:true})}
 if(t.dataset.model)openModel(t.dataset.model)
 if(t.matches('a[href^="#"]')){
 if(t.dataset.select){
 const m=model(t.dataset.select)
 $('#chosen')?.remove()
 const item=new Option(m.kind+' · '+m.name)
 item.id='chosen';interest.add(item);interest.selectedIndex=interest.length-1
 }else if(t.matches('#install'))interest.value='Рассрочка'
 else if(t.matches('.craft-grid a'))interest.value='Подбор отделки'
 else if(t.hash==='#request')interest.selectedIndex=0
 if(dialog.open)dialog.close()
 }
})
const textures=[
 ['ash','Термоясень','Плотная древесина для отделки купелей и гриль-столов. На обшивке остаётся меньше вмятин и случайных царапин.','Обшивка купели из термоясеня'],
 ['patina','COR-TEN','Атмосферостойкая сталь для уличных очагов. На воздухе сталь покрывается патиной, которая защищает металл от дальнейшей коррозии.','Стальной очаг с патиной'],
 ['granite','Гранит','Натуральный камень для столешницы гриль-стола. Для «Монблана» можно выбрать один из четырёх оттенков гранита.','Гранитная столешница гриль-стола']
]
function swap(img,src,alt){
 const fresh=new Image();fresh.alt=alt;fresh.src=photo(src)
 img.replaceWith(fresh)
 if(motion.matches)fresh.animate([{opacity:.2,scale:'1.08'}, {opacity:1,scale:'1'}],{duration:650,easing:'ease-out'})
}
$('.textures').innerHTML=textures.map(([src,title],i)=>'<button aria-pressed="'+(!i)+'" class="crop"><img src="'+photo(src)+'" alt="" loading="lazy"><span>'+title+'</span></button>').join('')
const textureBtns=$$('.textures button')
textureBtns.forEach((b,i)=>b.onclick=()=>{
 if(b.getAttribute('aria-pressed')==='true')return
 textureBtns.forEach(el=>el.setAttribute('aria-pressed',el===b))
 const [src,title,body,alt]=textures[i]
 swap($('.portrait img'),src,alt)
 $('.craft-copy h3').textContent=title
 $('.craft-copy p').textContent=body
 if(motion.matches)$('.craft-copy').animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:480})
})
const projects=[
 ['garden','sphere','Купольная беседка','Очаг, вытяжка и мебель под прозрачным куполом.',[[66,24,'Купол','Панорамный вид на сад'],[63,68,'Гриль-очаг','Вытяжка над зоной огня'],[79,74,'Мебель','Подбираем под размеры беседки']]],
 ['spa','baikal','Купель «Байкал»','Круглая купель фурако со встроенной печью.',[[36,54,'Встроенная печь','Нержавеющая сталь'],[72,69,'Обшивка','Термоясень, термолипа или лиственница']]],
 ['tahoe','tahoe','Камин «Тахо»','Открытая терраса с видом на озеро.',[[52,56,'Живой огонь','Газовая горелка в центре стола'],[45,78,'Корпус','Отделка камнем или металлом']]],
 ['house','sina','Стол-камин «Синай»','Обеденная зона на террасе для восьми человек.',[[55,44,'Газовая горелка','Встроена в столешницу'],[69,63,'Обеденный стол','Место для восьми гостей']]]
]
let current=0
const project=$('.project'),labels=$('.labels')
function renderProject(step=0){
 current=(current+step+projects.length)%projects.length
 const [img,id,title,desc,points]=projects[current]
 $('.project-img').innerHTML='<img loading="lazy" src="'+photo(img)+'" alt="'+title+'">'
 $('.project-details h3').textContent=title
 $('.project-details p').textContent=desc+' Цена '+rub(model(id))+'.'
 $('#open-project').onclick=()=>openModel(id,img)
 labels.replaceChildren()
 points.forEach(([x,y,name,desc])=>{
 const point=document.createElement('button')
 point.className='point'
 point.innerHTML=plus+'<span><b>'+name+'</b>'+desc+'</span>'
 labels.appendChild(point)
 const change=active=>{
  $$('.point').forEach(item=>{const yes=active&&item===point;item.classList.toggle('active',yes);item.setAttribute('aria-expanded',yes)})
 }
 point.setAttribute('aria-expanded','false')
 point.onpointerenter=e=>{if(e.pointerType==='mouse')change(true)}
 point.onpointerleave=e=>{if(e.pointerType==='mouse')change(false)}
 point.onfocus=()=>{if(point.matches(':focus-visible'))change(true)}
 point.onblur=()=>change(false)
 point.onclick=e=>change(e.pointerType==='mouse'||!point.classList.contains('active'))
 point.onkeydown=e=>{if(e.key==='Escape')change(false)}
 point.dataset.x=x;point.dataset.y=y
 })
 positionLabels()
}
function positionLabels(){
 const img=$('.project-img img')
 if(!img?.naturalWidth)return
 const w=project.offsetWidth,h=project.offsetHeight,k=Math.max(w/img.naturalWidth,h/img.naturalHeight)
 const iw=k*img.naturalWidth,ih=k*img.naturalHeight
 const cx=current===0 ? .76 : .5
 img.style.objectPosition=cx*100+'% 60%'
 $$('.point').forEach(p=>{
 const x=Math.max(34,Math.min(w-34,w*cx+iw*(p.dataset.x/100-cx)))
 const y=Math.max(55,Math.min(h-48,h*.6+ih*(p.dataset.y/100-.6)))
 p.style.left=x+'px';p.style.top=y+'px'
 const tip=$('span',p)
 tip.style.left=Math.min(w-x-tip.offsetWidth-14,Math.max(14-x,-tip.offsetWidth/2))+p.offsetWidth/2+'px'
 tip.style.bottom=y<tip.offsetHeight+45?'auto':'150%'
 tip.style.top=y<tip.offsetHeight+45?'150%':'auto'
 })
}
project.addEventListener('load',positionLabels,true)
new ResizeObserver(positionLabels).observe(project)
renderProject()
$('.previous').onclick=()=>renderProject(-1)
$('.next').onclick=()=>renderProject(1)
let start
project.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
project.addEventListener('touchend',e=>{
 if(!start)return
 const end=e.changedTouches[0],dx=start.clientX-end.clientX
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(start.clientY-end.clientY))renderProject(Math.sign(dx))
 start=null
})
const form=$('form')
form.onsubmit=e=>e.preventDefault()
$('button',form).onclick=()=>{
 if(form.reportValidity()&&motion.matches)$('button',form).animate([{scale:1},{scale:.96},{scale:1}],{duration:380})
}
if(motion.matches){
 const reveal=new IntersectionObserver(entries=>{
 entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 target.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:760,easing:'cubic-bezier(.16,.75,.22,1)'})
 reveal.unobserve(target)
 })
 },{threshold:.05})
 $$('.studio h2,.layout>*,.craft h2,.craft-grid,.lifetime h2,.section-title,.project,.project-details,#collection .tile,.payment .shell,.logistics>*,.inquiry>*,.foot-grid').forEach(el=>reveal.observe(el))
}
