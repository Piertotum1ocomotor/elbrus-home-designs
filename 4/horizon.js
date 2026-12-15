const items=[
 ['tibet','Тибет','Гриль-стол',175000,1,[1,2],'Круглый стол со съёмной столешницей из термоберёзы. На стальном кольце в центре можно готовить прямо за столом.','Диаметр 149, 162 или 182 см'],
 ['tahoe','Тахо','Газовый камин',106000,2,[1,2],'Низкий квадратный камин со встроенной горелкой. Корпус можно отделать металлом или камнем.','100 × 100 × 50 см'],
 ['baikal','Байкал','Купель фурако',343000,3,[3,2],'Круглая купель со встроенной печью из нержавеющей стали. Для обшивки можно выбрать термоясень, термолипу или лиственницу.','Встроенная печь с регулировкой нагрева'],
 ['sphere','Купольная','Беседка с очагом',673300,4,[2,4],'Под куполом располагаются гриль-очаг, вытяжка и уличная мебель. Планировку подберём под ваш участок.','Индивидуальная комплектация'],
 ['sina','Синай','Стол-камин',216000,2,[1,2],'Обеденный стол на восемь человек с газовой горелкой по центру.','Для открытой террасы'],
 ['elbrus','Эльбрус','Гриль-очаг',73200,5,[2,4],'Очаг на высокой опоре со сквозной поленницей. Для корпуса можно выбрать сталь COR-TEN или сталь с термостойкой эмалью.','Высота 100 см'],
 ['garda','Гарда','Газовый камин',142000,2,[1,2],'Уличный камин с прямоугольным корпусом и круглой чашей огня. Свободный край можно использовать как столик.','150 × 80 × 50 см'],
 ['himalaya','Гималаи','Гриль-стол',468500,1,[4,1],'Круглый стол с гранитной столешницей. В основании предусмотрены дровница и система удаления золы.','Высота 75 см'],
 ['ladoga','Ладога','Купель фурако',285000,3,[3,2],'Квадратная купель с интегрированной печью для купания круглый год. В комплект можно добавить подсветку и чехол.','Для установки под открытым небом'],
 ['mont','Монблан','Гриль-стол',420500,1,[1,4],'Обеденный стол, гриль и камин с поленницей в основании. Гранитная столешница в четырёх оттенках.','Жарочная поверхность Ø 80 или 100 см'],
 ['nepal','Непал','Стол-камин',287000,2,[1,2],'Круглый газовый камин с высокой столешницей. Баллон скрыт внутри основания. Корпус из листовой стали или труб.','Живой огонь без дыма и копоти'],
 ['komi','Коми','Ледяная ванна',230000,3,[3],'Ванна из нержавеющей стали на двоих. Можно добавить отделку термоясенем и чиллер со встроенным ледогенератором.','135 × 70 × 70 см'],
 ['gent','Джентльмены','Гриль-стол',567000,1,[1,4],'Бездымный гриль для просторной террасы. Для столешницы можно выбрать дуб, термоясень, термоберёзу или камень.','Длина 250 или 320 см'],
 ['emerald','Эмеральд','Газовый камин',124000,2,[2,1],'Низкий круглый камин для зоны отдыха в саду. Утопленное основание создаёт впечатление, что чаша парит над полом.','Диаметр 120 см, высота 50 см'],
 ['kitchen','Уличная кухня','Кухня',550000,4,[1,4],'Соберём модули для приготовления еды на участке. Кухню можно заказать отдельно или вместе с беседкой и мебелью.','300 × 275 × 60 см'],
 ['lounge','Кровать','Садовая мебель',146000,6,[2,1],'Круглая кровать для отдыха на открытом воздухе.','Для сада или террасы'],
 ['kombo','Лаунж-зона','Садовая мебель',166000,6,[1,2],'Комплект из плетёной мебели для отдыха на четверых.','Плетение из роупа'],
 ['karelia','Карелия','Ледяная ванна',190000,3,[3],'Ледяная ванна для охлаждения после парной.','Для банной зоны']
].map(([id,name,type,price,group,zones,description,spec])=>({id,name,type,price,group,zones,description,spec}))
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>Array.from(p.querySelectorAll(s))
const photo=key=>'assets/'+key+'.webp'
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const currency=n=>n.toLocaleString('ru-RU')+' ₽'
const money=m=>(m.id==='sphere'?'от ':'')+currency(m.price)
const get=id=>items.find(m=>m.id===id)
const saved=new Set()
const animate=matchMedia('(prefers-reduced-motion:no-preference)').matches
function enter(el,delay=0){
 if(animate)el.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:650,delay,easing:'cubic-bezier(.16,.78,.2,1)',fill:'backwards'})
}
const fields=[
 ['Изделие','Все категории','Гриль-столы','Камины','Купели','BBQ-зоны','Гриль-очаги','Мебель'],
 ['Расположение','Любая зона','Терраса','Сад','Банная зона','Гриль-зона'],
 ['Бюджет','Любая цена','До 150 000 ₽','150–300 тыс. ₽','300–500 тыс. ₽','От 500 000 ₽'],
 ['Сортировка','По популярности','Сначала дешевле','Сначала дороже']
]
const selected=[0,0,0,0]
const zones=['','Терраса','Сад','Банная зона','Гриль-зона']
const section=$('#catalog'),dialog=$('dialog'),inside=$('.inside')
let limit=6,filtered=[]
function renderBar(bar,hero){
 bar.innerHTML=fields.map(([label,...values],i)=>'<label>'+label+'<select data-index="'+i+'">'+values.map((v,index)=>'<option value="'+index+'">'+v+'</option>').join('')+'</select>'+icon('chevron')+'</label>').join('')+
 (hero?'<button class="find">Подобрать</button>':'<button class="black find">'+icon('search')+'Найти</button>')
 bar.onchange=e=>{selected[e.target.dataset.index]=+e.target.value;apply()}
}
renderBar($('.hero-bar'),true)
renderBar($('.filters'),false)
function card(m){
 return '<article class="card"><button class="card-main" data-item="'+m.id+'"><span class="card-head"><span><b>'+m.name+'</b><small>'+m.type+'</small></span><strong>'+money(m)+'</strong></span><span class="photo"><img loading="lazy" src="'+photo(m.id)+'" alt=""><em>'+icon('pin')+zones[m.zones[0]]+'</em></span></button><button data-save="'+m.id+'" class="heart" aria-label="В избранное · '+m.name+'" aria-pressed="'+saved.has(m.id)+'">'+icon('heart')+'</button></article>'
}
function apply(reset=true){
 if(reset)limit=6
 $$('[data-index]').forEach(s=>s.value=selected[s.dataset.index])
 const [group,location,price,sort]=selected
 filtered=items.filter(m=>(!group||m.group===group)&&(!location||m.zones.includes(location))&&(!price||(m.price<150000?1:m.price<300000?2:m.price<500000?3:4)===price))
 if(sort)filtered.sort((a,b)=>(a.price-b.price)*(sort===1?1:-1))
 $('.result-meta').hidden=!selected.some(Boolean)
 $('.result-meta span').textContent='Найдено моделей — '+filtered.length
 const grid=$('.cards',section)
 grid.innerHTML=filtered.slice(0,limit).map(card).join('')||'<div class="empty"><h3>Нет подходящих моделей</h3><p>Попробуйте другую категорию или измените бюджет.</p><button class="black reset">Показать все изделия</button></div>'
 $('.more').hidden=filtered.length<=limit
 $$('.card',grid).slice(reset?0:limit-6).forEach((c,i)=>enter(c,i*45))
}
function choose(group=0){selected.splice(0,4,group,0,0,0);apply();section.scrollIntoView()}
apply()
$('.more').onclick=()=>{limit+=6;apply(false)}
const stories=[
 ['tibet','breakfast','Ужин на террасе','Готовьте прямо за столом и подавайте блюда с огня.','Гриль-столы'],
 ['baikal','baikal','После бани','Тёплая купель для долгих вечеров под открытым небом.','Купели'],
 ['sphere','mountain','Вечер в саду','Соберите у очага большую компанию под одной крышей.','BBQ-зоны'],
 ['garda','forest','Вокруг камина','Открытый огонь в центре зоны отдыха на террасе.','Камины'],
 ['elbrus','dinner','Обед на огне','Готовьте мясо и овощи на одной жарочной поверхности.','Гриль-очаги']
]
let current=0
const gallery=$('.gallery')
function slide(by=0){
 current=(current+by+stories.length)%stories.length
 const [id,,heading,copy]=stories[current]
 $('.story-text h3').textContent=heading
 $('.story-text p').textContent=copy
 $('#collection-link').onclick=()=>choose(get(id).group)
 $('.pager span').textContent='0'+(current+1)+' / 0'+stories.length
 gallery.innerHTML=[0,1,2].map(i=>{
 const [key,img,,,title]=stories[(current+i)%stories.length],item=get(key)
 return '<button class="scene" '+(i?'data-slide="'+i+'"':'data-item="'+key+'"')+'><span class="photo"><img loading="lazy" src="'+photo(img)+'" alt=""><em>'+title+'</em></span>'+(i?'':'<span><strong>'+item.type+' «'+item.name+'»</strong><small>'+money(item)+'</small></span>')+'</button>'
 }).join('')
 if(by){enter($('.story-text div'));$$('.scene').forEach((el,i)=>enter(el,i*65))}
}
$('.prev').onclick=()=>slide(-1)
$('.next').onclick=()=>slide(1)
let touch
gallery.ontouchstart=e=>touch=e.touches[0]
gallery.ontouchend=e=>{if(!touch)return;const dx=touch.clientX-e.changedTouches[0].clientX,dy=touch.clientY-e.changedTouches[0].clientY;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy))slide(Math.sign(dx));touch=null}
slide()
function panel(style,html){
 dialog.className=style;inside.innerHTML=html
 if(!dialog.open)dialog.showModal()
 $('.close').focus({preventScroll:true});dialog.scrollTop=0
}
function showItem(id){
 const m=get(id),back=dialog.open&&dialog.classList.contains('saved')
 panel('product','<div class="model"><div class="preview"><img src="'+photo(id)+'" alt="'+m.name+'"><button class="heart" data-save="'+id+'" aria-pressed="'+saved.has(id)+'" aria-label="В избранное">'+icon('heart')+'</button></div><div class="model-info">'+(back?'<button class="back">К избранному</button>':'')+'<div>'+m.type+'</div><h3 id="dialog-title">'+m.name+'</h3><strong>'+money(m)+'</strong><p>'+m.description+'</p><small>'+m.spec+'</small><a class="black" href="#consult" data-choose="'+id+'">Обсудить модель</a></div></div>')
}
function showSaved(){
 panel('saved','<h3 id="dialog-title">Избранное</h3>'+(saved.size?'<div class="cards">'+Array.from(saved,id=>card(get(id))).join('')+'</div>':'<div class="empty"><p>Нажмите на сердце в карточке, чтобы сохранить понравившуюся модель.</p><a class="black" href="#catalog">Выбрать модель</a></div>'))
}
function like(id){
 if(saved.has(id))saved.delete(id);else saved.add(id)
 $$('[data-save="'+id+'"]').forEach(b=>b.setAttribute('aria-pressed',saved.has(id)))
 $('.liked span').hidden=saved.size===0;$('.liked span').textContent=saved.size
 $('.liked').classList.toggle('has',saved.size>0)
 if(dialog.open&&dialog.classList.contains('saved'))showSaved()
}
$('#menu').onclick=()=>panel('menu','<h3 id="dialog-title">Elbrus Home</h3>'+$('header nav').innerHTML+'<a href="#consult">Консультация</a><a href="tel:+79587100612">+7 (958) 710-06-12</a>')
$('.liked').onclick=showSaved
$('.close').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 if(b.matches('.find')){apply();if(b.closest('.hero'))section.scrollIntoView();else $('.filters').scrollIntoView()}
 if(b.matches('.reset'))choose()
 if(b.dataset.item)showItem(b.dataset.item)
 if(b.dataset.save)like(b.dataset.save)
 if(b.dataset.slide)slide(+b.dataset.slide)
 if(b.matches('.back'))showSaved()
 if(b.matches('a[href^="#"]')){
 if(b.hash==='#consult'){
 const s=$('#interest')
 $('#chosen')?.remove()
 if(b.dataset.choose){const m=get(b.dataset.choose);const o=new Option(m.type+' · '+m.name);o.id='chosen';s.add(o);s.selectedIndex=s.length-1}
 else s.value=b.closest('.finance')?'Рассрочка':b.closest('.feature')?'Гриль-стол':'Подбор модели'
 }
 if(dialog.open)dialog.close()
 }
})
const parts=[
 ['Жарочная поверхность','Пожизненная гарантия',61,54,42,65],
 ['Столешница','Съёмная, из термоберёзы',80,69,79,72],
 ['Размер на выбор','Диаметр 149, 162 или 182 см',68,86,32,86]
]
$('.points').innerHTML=parts.map(([title,text,x,y,u,v])=>'<button class="point" aria-expanded="false" style="--x:'+x+'%;--y:'+y+'%;--u:'+u+'%;--v:'+v+'%">'+icon('plus')+'<span><strong>'+title+'</strong>'+text+'</span></button>').join('')
const points=$$('.point')
function togglePoint(el){
 points.forEach(b=>{b.classList.toggle('active',el===b);b.setAttribute('aria-expanded',el===b)})
}
points.forEach(b=>{
 b.onpointerenter=e=>{if(e.pointerType==='mouse')togglePoint(b)}
 b.onpointerleave=e=>{if(e.pointerType==='mouse')togglePoint()}
 b.onfocus=()=>{if(b.matches(':focus-visible'))togglePoint(b)}
 b.onblur=()=>togglePoint()
 b.onclick=e=>togglePoint(e.pointerType==='mouse'||!b.classList.contains('active')?b:null)
 b.onkeydown=e=>{if(e.key==='Escape')togglePoint()}
})
function payment(months){
 $('#monthly').textContent='≈ '+currency(Math.round(get('garda').price/months))
 $$('[data-months]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.months===months))
 enter($('#monthly'))
}
payment(6)
$$('[data-months]').forEach(b=>b.onclick=()=>payment(+b.dataset.months))
$('form').onsubmit=e=>e.preventDefault()
$('form button').onclick=e=>{if($('form').reportValidity()&&animate)e.currentTarget.animate([{scale:1},{scale:.97},{scale:1}],{duration:350})}
if(animate){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){enter(e.target);io.unobserve(e.target)}}),{threshold:.04})
 $$('.proof,.statement,.path,.stories,.title-row,.filters,.feature .frame,.about-images figure,.payment,.example,#faq>div,.consult .frame>*,.foot').forEach(el=>io.observe(el))
}
