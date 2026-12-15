const $=(s,el=document)=>el.querySelector(s)
const $$=(s,el=document)=>[...el.querySelectorAll(s)]
const photo=key=>'../assets/'+key+'.webp'
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
const sign='<span class="sign">'+icon('plus')+'</span>'
const rub=price=>price.toLocaleString('ru-RU')+' ₽'
const catalog=[
 ['tibet','Тибет','Гриль-стол',175000,'Круглый гриль-стол со съёмной столешницей из термоберёзы. На стальном кольце в центре можно готовить прямо за столом.','Диаметр стола 149, 162 или 182 см',.95],
 ['mont','Монблан','Гриль-стол',420500,'Обеденный стол, гриль и камин с поленницей в основании. Для гранитной столешницы можно выбрать один из четырёх оттенков.','Жарочная поверхность Ø 80 или 100 см',1.05],
 ['gent','Джентльмены','Гриль-стол',567000,'Бездымный гриль для просторной террасы. На выбор — столешница из дуба, термоясеня, термоберёзы или камня.','Длина 250 или 320 см',.98],
 ['everest','Эверест','Гриль-стол',512000,'Гриль с овальной гранитной столешницей и местом для дров в основании. Вечером за столом можно собраться вокруг огня.','Высота 76 см',1.12],
 ['elbrus','Эльбрус','Гриль-очаг',73200,'Очаг на высокой опоре со сквозной поленницей. Корпус из атмосферостойкой стали COR-TEN или стали с термостойкой эмалью.','Высота 100 см',.82],
 ['dombai','Домбай','Гриль-очаг',124000,'Сферическая бесшовная чаша на открытом основании из стальных прутьев. Возможны другие варианты подстолья.','Высота 60 см · Толщина чаши 6 мм',1.12],
 ['ark','Архыз','Гриль-очаг',134000,'Сферическая чаша с бесшовной поверхностью на конусообразном основании.','Высота 60 см · Толщина чаши 6 мм',1.16],
 ['etna','Этна','Гриль-очаг',54200,'Монолитная чаша для костровой зоны с несъёмной жарочной поверхностью.','Высота 60 см',1.12],
 ['stone','Непал','Стол-камин',287000,'Круглый газовый камин с высокой столешницей. Баллон скрыт внутри основания. Для корпуса можно выбрать листовую сталь или трубы.','Живой огонь без дыма и копоти',1,'hills'],
 ['emerald','Эмеральд','Газовый камин',124000,'Низкий круглый камин для открытой террасы. Утопленное основание создаёт впечатление, что чаша парит над полом.','Диаметр 120 см · Высота 50 см',1.2,'pines'],
 ['tahoe','Тахо','Газовый камин',106000,'Квадратный уличный камин с металлической или каменной отделкой. Горелка встроена в центр столешницы.','100 × 100 × 50 см',1.09],
 ['mekong','Меконг','Газовый камин',144000,'Низкая консоль с круглой чашей огня. Поверхность рядом с чашей можно использовать как столик.','150 × 80 × 45 см',1.1],
 ['baikal','Байкал','Купель фурако',343000,'Круглая купель со встроенной печью из нержавеющей стали. Для отделки подойдут термоясень, термолипа или лиственница.','Встроенная печь с регулировкой нагрева',.93,'bath'],
 ['ladoga','Ладога','Купель фурако',285000,'Квадратная купель с интегрированной печью. Поддерживает температуру воды для купания на открытом воздухе круглый год.','Дополнительно — подсветка и чехол',.94],
 ['mini','Мини-Ладога','Купель фурако',285000,'Компактная деревянная купель для двоих. Подойдёт для небольшой террасы рядом с баней или загородным домом.','На два места',.97],
 ['komi','Коми','Ледяная ванна',230000,'Ванна на двоих из нержавеющей стали. Можно добавить отделку термоясенем и чиллер со встроенным ледогенератором.','Стандартный размер 135 × 70 × 70 см','cover'],
 ['chair','Шезлонг','Термоясень',45000,'Низкое кресло для отдыха на террасе. Сиденье и наклонная спинка выполнены из термоясеня.','Высота 89 см · Ширина 58 см · Глубина 100 см',.87],
 ['swing','Неаполь','Подвесное кресло',25200,'Подвесное кресло с плетёным основанием и мягкими подушками для террасы или беседки.','Одноместная модель',.98],
 ['corner','Угловой диван','Садовая мебель',114000,'Угловой диван с мягкими подушками для зоны отдыха на открытом воздухе.','Для веранды и террасы',1.06],
 ['woven','Колос','Плетёный стул',23600,'Обеденный стул с плетением из роупа для уличной столовой.','57 × 62 × 80 см','cover'],
 ['sphere','Купольная','BBQ-зона',673300,'Комплект для участка с купольной беседкой, гриль-очагом, вытяжкой и уличной мебелью. Размеры и комплектацию подберём под ваш проект.','С индивидуальной планировкой',1.04,'patio'],
 ['barn','Барн','Беседка',271936,'Деревянная беседка GreenWood с двускатной крышей для сада или обеденной зоны на участке.','Двускатная крыша','cover'],
 ['standard','Стандарт','Беседка',843265,'Открытая деревянная беседка GreenWood с односкатной крышей. Подходит для уличной кухни и зоны отдыха.','Односкатная крыша','cover'],
 ['camp','Кемпинг','Беседка',434723,'Компактная садовая беседка GreenWood с ломаной линией крыши и деревянной отделкой.','Ломаная кровля','cover'],
 ['sina','Синай','Стол-камин',216000,'Уличный стол на восемь персон со встроенной газовой горелкой.','8 мест','cover','table'],
 ['garda','Гарда','Газовый камин',142000,'Прямоугольный корпус и круглая горелка для открытой террасы.','150 × 80 × 50 см','cover','forest'],
 ['outdoor','Уличная кухня','Кухня',550000,'Подберём модули для приготовления еды на участке. Кухню можно заказать отдельно или вместе с беседкой и мебелью.','Размер 300 × 275 × 60 см','cover','kitchen']
].map(([id,name,kind,price,description,details,scale,scene])=>({id,name,kind,price,description,details,scale,img:['sina','garda','outdoor'].includes(id)?scene:id,scene}))
catalog.push({id:'himalaya',name:'Гималаи',kind:'Гриль-стол',price:468500,description:'Круглый гриль-стол с гранитной столешницей. В основании предусмотрены дровница и система удаления золы.',details:'Высота 75 см',img:'himalaya',scene:'hood',scale:1.28})
const groups=['Гриль-столы','Гриль-очаги','Камины','Купели','Мебель','BBQ-зоны']
const extra={tibet:'finish',mont:'steel',elbrus:'steelbowl',ladoga:'frost',gent:'tall',tahoe:'forest'}
catalog.forEach((m,i)=>{m.group=i===27?0:i===24||i===25?2:i===26?5:Math.floor(i/4);if(!m.scene)m.scene=extra[m.id]})
const get=id=>catalog.find(m=>m.id===id)
const price=m=>(m.id==='sphere'?'от ':'')+rub(m.price)
const basket=new Map(),likes=new Set()
const useMotion=matchMedia('(prefers-reduced-motion:no-preference)').matches
function anim(el,delay=0,from={transform:'translateY(22px)',opacity:0}){
 if(useMotion)el.animate([from,{transform:'none',opacity:1}],{duration:700,delay,fill:'backwards',easing:'cubic-bezier(.16,.76,.22,1)'})
}
const shapes={
 heart:'<path d="M12 21 3.4 12.6c-5.3-5.8 2.6-13 8.6-6.7 6-6.3 13.9.9 8.6 6.7Z"/>',
 cart:'<path d="M2 3h3l3.1 12h11L22 6H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/>',
 phone:'<path d="m4 3 4-1 2.1 5.5L7.8 10a18 18 0 0 0 6.2 6.1l2.5-2.3L22 16l-1 4c-.5 2-4 2-7 1C6 18 2 10 2 6q0-2 2-3Z"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 double:'<path d="M4 3l9 9-9 9M12 3l9 9-9 9"/>',
 plus:'<path d="M12 3v18M3 12h18"/>',close:'<path d="m4 4 16 16m0-16L4 20"/>',
 menu:'<path d="M3 6h18M1 12h20M6 18h15"/>',
 arrow:'<path d="M2 12h20m-9-9 9 9-9 9"/>',
 diag:'<path d="M3 21 21 3M4 3h17v17"/>',
 person:'<circle cx="12" cy="7" r="4.5"/><path d="M2 21q0-7 10-7t10 7Z"/>'
}
const svg='<svg class="defs" aria-hidden="true">'+Object.entries(shapes).map(([id,s])=>'<symbol id="'+id+'" viewBox="0 0 24 24">'+s+'</symbol>').join('')+'</svg>'
const version=+document.body.dataset.design
document.body.insertAdjacentHTML('afterbegin',svg)
$$('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const stamp=(m,style='')=>'<span class="shot '+(m.scale==='cover'?'cover ':'')+style+'"><img src="'+photo(m.img)+'" style="--scale:'+(m.scale==='cover'?1:m.scale)+'" alt="'+m.name+'"></span>'
function card(m){
 return '<article class="item"><button class="open" data-model="'+m.id+'">'+stamp(m)+'<span class="info"><span><small>'+m.kind+'</small><b>'+m.name+'</b></span><strong>'+price(m)+'</strong></span></button><div class="controls">'+(version===5?'<button data-like="'+m.id+'" aria-pressed="'+likes.has(m.id)+'" aria-label="В избранное · '+m.name+'">'+icon('heart')+'</button>':'')+'<button data-add="'+m.id+'" aria-label="В корзину · '+m.name+'">'+icon('cart')+'</button></div></article>'
}
function renderCards(root,arr){root.innerHTML=arr.map(card).join('');$$('.item',root).forEach((e,i)=>anim(e,Math.min(i,5)*45))}
document.body.insertAdjacentHTML('beforeend','<dialog aria-labelledby="panelTitle"><button class="dismiss" aria-label="Закрыть">'+icon('close')+'</button><div class="inside"></div></dialog>')
const modal=$('dialog'),inside=$('.inside')
let previous=null
function panel(kind,title,markup){
 modal.className=kind
 inside.innerHTML='<h2 id="panelTitle">'+title+'</h2>'+markup
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('.dismiss').focus({preventScroll:true})
}
function model(id){
 const m=get(id)
 if(modal.open){
 const y=modal.scrollTop,k=modal.className,f=$('[data-filter][aria-pressed=true]',inside)?.dataset.filter,q=$('input',inside)?.value
 previous=()=>{if(k==='saved')saved();else if(k==='cart')cart();else storeView(f,q);modal.scrollTop=y}
 }else previous=null
 panel('product',m.name,(previous?'<button class="return">Назад</button>':'')+'<div class="model">'+stamp(m)+'<div><small>'+m.kind+'</small><h3>'+m.name+'</h3><strong>'+price(m)+'</strong><p>'+m.description+'</p><p class="spec">'+m.details+'</p><button class="action" data-add="'+id+'">В корзину</button><a href="#consult" data-order="'+id+'">Обсудить модель</a></div></div>')
}
const tabs=(attr,n,all=true)=>groups.map((g,i)=>[i,g]).concat(all?[[-1,'Все']]:[]).sort((a,b)=>a[0]-b[0]).map(([i,g])=>'<button data-'+attr+'="'+i+'" aria-pressed="'+(i==n)+'">'+g+'</button>').join('')
function storeView(group=-1,query='',focus=false){
 panel('catalog','Каталог','<input type="search" placeholder="Поиск по каталогу" aria-label="Поиск по каталогу"><div class="filters">'+tabs('filter',group)+'</div><div class="products"></div>')
 const input=$('input',inside)
 input.value=query
 const grid=$('.products',inside)
 function search(){
 const q=input.value.toLowerCase().replace(/ё/g,'е').trim()
 const list=catalog.filter(m=>(group==-1||m.group==group)&&(m.name+' '+m.kind+' '+groups[m.group]).toLowerCase().replace(/ё/g,'е').includes(q))
 renderCards(grid,list)
 if(!list.length)grid.innerHTML='<p class="none">Ничего не найдено. Попробуйте другую категорию или название.</p>'
 }
 input.oninput=search
 search()
 if(focus)input.focus()
}
function saved(){
 panel('saved','Избранное',likes.size?'<div class="products">'+[...likes].map(id=>card(get(id))).join('')+'</div>':'<p>Нажмите на сердце рядом с понравившейся моделью.</p><button class="action" data-store>К покупкам</button>')
}
function count(){
 $$('[data-cart] em').forEach(e=>e.textContent=[...basket.values()].reduce((a,b)=>a+b,0)||'')
 $$('[data-saved] em').forEach(e=>e.textContent=likes.size||'')
}
function cart(){
 const pos=modal.open&&modal.className==='cart'?modal.scrollTop:0
 const sum=[...basket].reduce((a,[id,n])=>a+get(id).price*n,0)
 panel('cart','Корзина',sum?[...basket].map(([id,n])=>{
 const m=get(id)
 return '<div class="line"><button data-model="'+id+'">'+stamp(m)+'</button><div><b>'+m.name+'</b><p>'+rub(m.price*n)+'</p><div class="qty"><button data-less="'+id+'" aria-label="Уменьшить количество">−</button>'+n+'<button data-add="'+id+'" aria-label="Увеличить количество">+</button></div></div><button data-remove="'+id+'" aria-label="Удалить">'+icon('close')+'</button></div>'
 }).join('')+'<div class="total">Итого <b>'+rub(sum)+'</b></div><a class="action" href="#consult" data-order="all">Обсудить заказ</a><button class="resume">Продолжить выбор</button>':'<p>В корзине пока нет товаров.</p><button class="action" data-store>К покупкам</button>')
 modal.scrollTop=pos;count()
}
const form=$('form')
form.innerHTML='<label>Ваше имя<input placeholder="Имя" maxlength="70" required></label><label>Телефон<input type="tel" placeholder="+7 (___) ___-__-__" minlength="6" maxlength="24" required></label><label>Что вас интересует?<select><option>Подбор модели</option>'+[...groups,'Рассрочка','Индивидуальный заказ'].map(g=>'<option>'+g+'</option>').join('')+'</select></label><label>О проекте<textarea rows="2" placeholder="Размеры, отделка или город доставки" maxlength="1200"></textarea></label><button class="action" type="button">Оставить заявку</button>'
form.onsubmit=e=>e.preventDefault()
$('button',form).onclick=e=>{if(form.reportValidity()&&useMotion)e.currentTarget.animate([{scale:1},{scale:.968},{scale:1}],{duration:320})}
function interest(value){
 const select=$('select',form)
 $('#custom')?.remove()
 if(![...select.options].some(o=>o.value===value)){const o=new Option(value);o.id='custom';select.add(o)}
 select.value=value
}
const info=[['Как выбрать размер?','Подберём модель и комплектацию под вашу площадку. Для индивидуального заказа укажите размеры террасы и желаемую отделку.'],['Когда будет готов гриль-стол?','Изготовление занимает до 30 дней. Срок зависит от материала столешницы и изменений в конструкции.'],['Куда доставляете?','По России и СНГ. Сравним стоимость перевозки автомобилем, по железной дороге и через транспортные компании. После отправки пришлём трек-номер.'],['Как оплатить заказ?','Принимаем банковские карты, переводы и наличные. Есть рассрочка до шести месяцев без процентов и первого взноса.']]
$('.faq').innerHTML=info.map(([q,a],i)=>'<details '+(!i?'open':'')+'><summary>'+q+icon('plus')+'</summary><p>'+a+'</p></details>').join('')
$('footer').insertAdjacentHTML('beforeend','<div class="contacts"><div><a href="tel:+79587100612">+7 (958) 710-06-12</a><a href="mailto:info@elbrus-grill.ru">info@elbrus-grill.ru</a></div><div><span>Пермь, ул. Соликамская, 319/2</span><span>Пн–Пт, 10:00–18:00</span></div><div><button data-store>Каталог</button><a href="#consult">Консультация</a></div><div><a href="https://t.me/elbrus_home" target="_blank" rel="noopener">Telegram</a><a href="#top">Наверх</a></div></div><div class="legal">© 2017–2026 ИП Ярыгин Денис Викторович <span>ОГРНИП 317595800063742</span><span>Не является публичной офертой</span></div>')
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 const d=b.dataset
 if(b.matches('.return')&&previous)previous()
 if(b.matches('.dismiss,.resume'))modal.close()
 if('store'in d)storeView(d.store||-1)
 if('search'in d)storeView(-1,'',true)
 if('filter'in d)storeView(d.filter,$('input',inside).value)
 if('menu'in d)panel('menu','Elbrus Home','<nav><button data-store>Каталог</button><a href="#about">О нас</a><a href="#warranty">Гарантия</a><a href="#delivery">Доставка и оплата</a><a href="#consult">Обсудить проект</a><a href="#contacts">Контакты</a><button data-cart>Корзина</button></nav>')
 if(d.model)model(d.model)
 if(d.like){
 if(likes.has(d.like))likes.delete(d.like);else likes.add(d.like)
 $$('[data-like="'+d.like+'"]').forEach(t=>t.setAttribute('aria-pressed',likes.has(d.like)))
 if(modal.open&&modal.className==='saved')saved();count()
 }
 if('saved'in d)saved()
 if('cart'in d)cart()
 if(d.add){basket.set(d.add,(basket.get(d.add)||0)+1);cart()}
 if(d.less||d.remove){const id=d.less||d.remove;if(d.remove||basket.get(id)===1)basket.delete(id);else basket.set(id,basket.get(id)-1);cart()}
 if(b.matches('a[href^="#"]')){
 if(b.hash==='#consult'){
 if(d.order==='all')interest([...basket].map(([id,n])=>get(id).name+' × '+n).join(', '))
 else if(d.order)interest(get(d.order).kind+' · '+get(d.order).name)
 else interest(d.topic||'Подбор модели')
 }
 if(modal.open)modal.close()
 }
})
modal.addEventListener('click',e=>{if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()})
$$('.hot').forEach(b=>{
 b.insertAdjacentHTML('afterbegin',icon('plus'))
 function show(on){$$('.hot').forEach(c=>{c.classList.toggle('show',c===b&&on);c.setAttribute('aria-expanded',c===b&&on)})}
 b.onpointerenter=e=>{if(e.pointerType==='mouse')show(true)}
 b.onpointerleave=e=>{if(e.pointerType==='mouse')show(false)}
 b.onfocus=()=>{if(b.matches(':focus-visible'))show(true)}
 b.onblur=()=>show(false)
 b.onclick=e=>show(e.pointerType==='mouse'||!b.classList.contains('show'))
 b.onkeydown=e=>{if(e.key==='Escape')show(false)}
})
if(useMotion){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){anim(e.target);observer.unobserve(e.target)}}),{threshold:.045})
 $$('main>section:not(:first-child),.reveal,footer').forEach(el=>observer.observe(el))
}
