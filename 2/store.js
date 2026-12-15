const $=(s,el=document)=>el.querySelector(s)
const $$=(s,el=document)=>[...el.querySelectorAll(s)]
const photo=key=>'assets/'+key+'.webp'
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
const sign='<span class="sign">'+icon('plus')+'</span>'
const rub=price=>price.toLocaleString('ru-RU')+' ₽'
const gram=text=>'https://t.me/elbrus_home?text='+encodeURIComponent('Здравствуйте! '+text)
const catalog=[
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
 ['mekong','Меконг','Газовый камин',144000,'Низкая консоль с круглой чашей огня. Поверхность рядом с чашей можно использовать как столик.','150 × 80 × 45 см',1.1],
 ['baikal','Байкал','Купель фурако',343000,'Круглая купель со встроенной печью из нержавеющей стали. Для отделки подойдут термоясень, термолипа или лиственница.','Встроенная печь с регулировкой нагрева',.93,'spa'],
 ['ladoga','Ладога','Купель фурако',285000,'Квадратная купель с интегрированной печью. Поддерживает температуру воды для купания на открытом воздухе круглый год.','Дополнительно — подсветка и чехол',.94],
 ['mini','Мини-Ладога','Купель фурако',285000,'Компактная деревянная купель для двоих. Подойдёт для небольшой террасы рядом с баней или загородным домом.','На два места',.97],
 ['komi','Коми','Ледяная ванна',230000,'Ванна на двоих из нержавеющей стали. Можно добавить отделку термоясенем и чиллер со встроенным ледогенератором.','Стандартный размер 135 × 70 × 70 см','cover'],
 ['chair','Шезлонг','Термоясень',45000,'Низкое кресло для отдыха на террасе. Сиденье и наклонная спинка выполнены из термоясеня.','Высота 89 см · Ширина 58 см · Глубина 100 см',.87],
 ['swing','Неаполь','Подвесное кресло',25200,'Подвесное кресло с плетёным основанием и мягкими подушками для террасы или беседки.','Одноместная модель',.98],
 ['corner','Угловой диван','Садовая мебель',114000,'Угловой диван с мягкими подушками для зоны отдыха на открытом воздухе.','Для веранды и террасы',1.06],
 ['woven','Колос','Плетёный стул',23600,'Обеденный стул с плетением из роупа для уличной столовой.','57 × 62 × 80 см','cover'],
 ['sphere','Купольная','BBQ-зона',673300,'Комплект для участка с купольной беседкой, гриль-очагом, вытяжкой и уличной мебелью. Размеры и комплектацию подберём под ваш проект.','С индивидуальной планировкой',1.04,'lodge'],
 ['barn','Барн','Беседка',271936,'Деревянная беседка GreenWood с двускатной крышей для сада или обеденной зоны на участке.','Двускатная крыша','cover'],
 ['standard','Стандарт','Беседка',843265,'Открытая деревянная беседка GreenWood с односкатной крышей. Подходит для уличной кухни и зоны отдыха.','Односкатная крыша','cover'],
 ['camp','Кемпинг','Беседка',434723,'Компактная садовая беседка GreenWood с ломаной линией крыши и деревянной отделкой.','Ломаная кровля','cover'],
 ['sina','Синай','Стол-камин',216000,'Уличный стол на восемь персон со встроенной газовой горелкой.','8 мест','cover','breakfast'],
 ['garda','Гарда','Газовый камин',142000,'Прямоугольный корпус и круглая горелка для открытой террасы.','150 × 80 × 50 см','cover','deck'],
 ['outdoor','Уличная кухня','Кухня',550000,'Подберём модули для приготовления еды на участке. Кухню можно заказать отдельно или вместе с беседкой и мебелью.','Размер 300 × 275 × 60 см','cover','kitchen']
].map(([id,name,kind,price,description,details,scale,scene])=>({id,name,kind,price,description,details,scale,img:['sina','garda','outdoor'].includes(id)?scene:id,scene}))
const get=id=>catalog.find(m=>m.id===id)
const categories=['Гриль-столы','Гриль-очаги','Камины','Купели','Мебель','Беседки']
const selections=[
 ['Терраса','deck',['garda','sina','chair','tibet']],
 ['Сад','lodge',['sphere','barn','elbrus','dombai']],
 ['Уличная кухня','kitchen',['outdoor','mont','gent','woven']],
 ['Банная зона','lake',['baikal','ladoga','mini','komi']]
]
const slides=[
 ['emerald','Круглый камин для вечеров в саду',[[49,54,'Газовая горелка без дыма и копоти'],[60,74,'Круглая чаша диаметром 120 см']]],
 ['sina','Обеденный стол с живым огнём',[[52,47,'Встроенная газовая горелка'],[30,68,'За столом хватит места для восьмерых']]],
 ['garda','Открытый очаг с круглой горелкой',[[51,58,'Живой огонь без дров'],[62,76,'Корпус длиной 150 см']]]
]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const dlg=$('dialog'),content=$('#content')
let cart={}
try{cart=JSON.parse(localStorage.getItem('form-bag')||'{}')}catch{}
function itemImage(m,css='stage'){
 return '<span data-img="'+m.id+'" class="'+css+(m.scale==='cover'?' photo':'')+'" style="--zoom:'+(m.scale==='cover'?1:m.scale)+'"><img src="'+photo(m.img)+'" alt=""></span>'
}
function rowCaption(m){
 return '<span class="caption"><span><b>'+m.name+'</b><small>'+m.kind+'</small></span><span class="price">'+rub(m.price)+'</span></span>'
}
function category(i){
 $$('.tabs button').forEach((t,n)=>t.setAttribute('aria-pressed',n===i))
 $('#items').innerHTML=catalog.slice(i*4,i*4+4).map((m,n)=>'<button class="product" style="--i:'+n+'" data-product="'+m.id+'">'+itemImage(m).replace('</span>',sign+'</span>')+rowCaption(m)+'</button>').join('')
}
$('.tabs').innerHTML=categories.map(c=>'<button>'+c+'</button>').join('')
$$('.tabs button').forEach((t,i)=>t.onclick=()=>category(i))
category(0)
$('.tape').innerHTML=('<span class="coin">'+icon('ring')+'</span>').repeat(36)
$('#places-grid').innerHTML=selections.map(([name,image],i)=>'<button class="place" data-selection="'+i+'"><img loading="lazy" src="'+photo(image)+'" alt=""><span>'+name+sign+'</span></button>').join('')
function tag(id,line){
 const m=get(id)
 return '<b>'+m.kind+' «'+m.name+'»</b><small>'+line+'</small><span class="row"><span class="price">'+rub(m.price)+'</span>'+sign+'</span>'
}
$('#spa-tag').innerHTML=tag('baikal','Деревянная купель со встроенной печью')
$('#chair-tag').innerHTML='<span><b>Кресло-шезлонг</b><small>Термоясень</small><strong class="price">'+rub(45000)+'</strong></span>'+sign
let slide=0,startX,startY
const frame=$('.feature')
function scene(index){
 slide=(index+slides.length)%slides.length
 const [id,desc,pins]=slides[slide],m=get(id)
 const old=$('#feature-image img:last-child')
 const img=new Image()
 img.alt=desc;img.src=photo(m.scene)
 $('#feature-image').append(img)
 if(old)setTimeout(()=>old.remove(),850)
 const card=$('#feature-card')
 card.dataset.product=id;card.innerHTML=tag(id,desc)
 $('.dots').innerHTML=slides.map((s,i)=>'<button aria-label="Фото '+(i+1)+'" class="'+(i===slide?'current':'')+'"></button>').join('')
 $$('.dots button').forEach((dot,i)=>dot.onclick=()=>scene(i))
 $('.hotspots').innerHTML=pins.map(([x,y,label])=>'<button class="spot" style="left:'+x+'%;top:'+y+'%" aria-expanded="false">'+sign+'<span class="hint">'+label+'</span></button>').join('')
 $$('.spot').forEach(btn=>{
  const open=()=>{closeHints();const tip=$('.hint',btn);tip.style.left=Math.max(14-btn.offsetLeft,Math.min(-110,frame.clientWidth-234-btn.offsetLeft))+btn.offsetWidth/2+'px';btn.setAttribute('aria-expanded','true')}
  btn.onpointerenter=e=>{if(e.pointerType==='mouse')open()}
  btn.onpointerleave=e=>{if(e.pointerType==='mouse')closeHints()}
  btn.onfocus=()=>{if(btn.matches(':focus-visible'))open()}
  btn.onblur=closeHints
  btn.onclick=e=>{if(e.pointerType==='touch'&&btn.getAttribute('aria-expanded')==='true')closeHints();else open()}
 })
}
function closeHints(){$$('.spot').forEach(b=>b.setAttribute('aria-expanded','false'))}
$('.previous').onclick=()=>scene(slide-1)
$('.following').onclick=()=>scene(slide+1)
frame.ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY}
frame.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-startY))scene(slide+(dx<0?1:-1))}
scene(0)
const watching=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return
 watching.unobserve(e.target)
 if(!reduced.matches)e.target.animate([{opacity:.15,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:750,easing:'cubic-bezier(.2,.74,.18,1)'})
}),{threshold:.08})
$$('h2,.feature,.pair>button,.place,.plan,.craft>div,.advice').forEach(n=>watching.observe(n))
let back=null
function panel(html,mode='normal'){
 dlg.className=mode
 content.innerHTML=html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 $('.dismiss').focus({preventScroll:true})
 if(!reduced.matches)content.animate([{opacity:.25},{opacity:1}],{duration:280})
}
const head=text=>'<h2 id="dialog-title">'+text+'</h2>'
function product(id){
 const m=get(id)
 panel('<div class="item-view">'+(m.scene?'<img class="room" src="'+photo(m.scene)+'" alt="'+m.name+'">':itemImage(m,'detail-photo'))+'<div class="copy">'+(back?'<button class="back">Назад к подборке</button>':'')+'<p class="kind">'+m.kind+'</p>'+head(m.name)+'<strong class="amount">'+rub(m.price)+'</strong><p>'+m.description+'</p><p class="measure">'+m.details+'</p><button class="solid" data-add="'+id+'">'+icon('cart')+'В корзину</button><button class="subtle" data-info="shipping">Доставка и оплата</button></div></div>','detail')
 if(back)$('.back').onclick=back
}
function list(rows){
 return rows.map(m=>'<button class="row result" data-product="'+m.id+'"><img src="'+photo(m.img)+'" alt=""><span><b>'+m.name+'</b><small>'+m.kind+'</small></span><span class="price">'+rub(m.price)+'</span></button>').join('')
}
function search(q=''){
 panel(head('Поиск по каталогу')+'<label class="field">'+icon('search')+'<input type="text" inputmode="search" placeholder="Название или тип изделия" aria-label="Поиск товаров"></label><div class="results" aria-live="polite"></div>')
 const input=$('.field input')
 input.value=q
 const norm=v=>v.toLowerCase().replace(/ё/g,'е').replace(/[ -]+/g,' ').trim()
 function filter(){
  const query=norm(input.value)
  const found=catalog.filter((m,i)=>norm([m.name,m.kind,categories[Math.floor(i/4)],m.description].join(' ')).includes(query))
  $('.results').innerHTML=found.length?list(found):'<p class="empty">Ничего не найдено. Попробуйте «гриль» или «купель».</p>'
  back=()=>search(input.value)
 }
 input.oninput=filter;filter();input.focus()
}
function selection(index){
 const [label,,ids]=selections[index]
 back=()=>selection(index)
 panel(head(label)+list(ids.map(get)))
}
function updateBadge(){
 const count=Object.values(cart).reduce((sum,n)=>sum+n,0)
 $('#count').hidden=!count;$('#count').textContent=count
 try{localStorage.setItem('form-bag',JSON.stringify(cart))}catch{}
}
function change(id,n){
 cart[id]=(cart[id]||0)+n
 if(cart[id]<=0)delete cart[id]
 updateBadge()
 bag()
}
function bag(){
 const entries=Object.entries(cart)
 if(!entries.length){
  panel(head('Корзина')+'<p class="empty">В корзине пока нет товаров.</p><a class="solid" href="#catalog">Смотреть каталог</a>');return
 }
 const total=entries.reduce((sum,[id,n])=>sum+get(id).price*n,0)
 const order=entries.map(([id,n])=>get(id).name+' × '+n).join(', ')
 panel(head('Корзина')+entries.map(([id,n])=>{
  const m=get(id)
  return '<div class="cart-row"><img src="'+photo(m.img)+'" alt=""><div><b>'+m.name+'</b><div class="quantity"><button data-delta="-1" data-id="'+id+'" aria-label="Уменьшить количество">−</button>'+n+'<button data-delta="1" data-id="'+id+'" aria-label="Увеличить количество">+</button></div></div><span class="price">'+rub(m.price*n)+'</span><button class="remove" data-delta="-'+n+'" data-id="'+id+'" aria-label="Удалить '+m.name+'">'+icon('close')+'</button></div>'
 }).join('')+'<div class="total"><b>Итого</b><b>'+rub(total)+'</b></div><p class="muted">Доставку рассчитаем отдельно для вашего города.</p><a class="solid" target="_blank" rel="noopener" href="'+gram('Хочу оформить заказ. '+order+'. Сумма без доставки '+rub(total)+'. Уточните, пожалуйста, сроки и стоимость доставки.')+'">Оформить через Telegram</a><button class="subtle" data-close>Продолжить покупки</button>')
}
updateBadge()
const info={
 company:['О бренде','studio','Elbrus Home — семейство гриль-столов, очагов и купелей для загородного дома. На собственном производстве в Перми площадью 2 000 м² мы изготовили более 2 000 грилей и 300 купелей фурако.','На жарочные поверхности наших грилей действует пожизненная гарантия.'],
 shipping:['Доставка и оплата','lodge','Доставляем по всей России и СНГ. Подберём транспортную компанию или железнодорожный маршрут и пришлём трек-номер после отправки. Стоимость зависит от модели и города.','Оплата картой, переводом или наличными. Доступна рассрочка до 6 месяцев без процентов и первого взноса.'],
 custom:['Изготовление на заказ','lunch','Изменим размер, цвет и отделку под вашу террасу. Для столешницы можно выбрать натуральный камень, термоясень или дуб. В комплектацию BBQ-зоны входят беседка, очаг, вытяжка и мебель.','Изготовление гриль-стола занимает до 30 дней. Срок зависит от модели, материалов и изменений в конструкции.']
}
function information(key){
 const [title,pic,a,b]=info[key]
 panel('<img class="info-image" src="'+photo(pic)+'" alt="">'+head(title)+'<p>'+a+'</p><p>'+b+'</p><a class="solid" target="_blank" rel="noopener" href="'+gram(key==='shipping'?'Хочу рассчитать стоимость доставки.':'Хочу обсудить подбор модели и комплектацию.')+'">'+(key==='shipping'?'Рассчитать доставку в Telegram':'Написать в Telegram')+'</a>','information')
}
$('.dismiss').onclick=()=>dlg.close()
dlg.onclose=()=>back=null
dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeHints()})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.spot'))closeHints()})
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a')
 if(!el)return
 const d=el.dataset
 if(d.product)product(d.product)
 else if(d.selection!==undefined)selection(+d.selection)
 else if(d.open==='search')search()
 else if(d.open==='cart')bag()
 else if(d.open==='menu')panel(head('Меню')+'<div class="mobile-nav">'+$('header nav').innerHTML+'</div>')
 else if(d.info)information(d.info)
 else if(d.add)change(d.add,1)
 else if(d.delta)change(d.id,Number(d.delta))
 else if(d.close!==undefined||el.matches('dialog a[href^="#"]'))dlg.close()
})
const sample=$('.sample')
function previewPlan(key){
 const model=get(key)
 $$('.plan-tabs button').forEach(button=>button.setAttribute('aria-pressed',button.dataset.example===key))
 sample.dataset.product=key
 sample.setAttribute('aria-label','Открыть модель «'+model.name+'»')
 const image=$('img',sample)
 image.src=photo(model.img)
 image.alt=model.kind+' «'+model.name+'»'
 $('.monthly').textContent=rub(model.price/6)+' в месяц'
 $('.full-price').textContent=model.kind+' «'+model.name+'» · '+rub(model.price)+' на 6 месяцев'
 if(!reduced.matches){
  image.animate([{opacity:0,transform:'translateY(8px) scale(.97)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'})
  $('.estimate').animate([{opacity:.25},{opacity:1}],{duration:370})
 }
}
previewPlan('elbrus')
$$('.plan-tabs button').forEach(button=>button.onclick=()=>previewPlan(button.dataset.example))
$('.finance-link').onclick=()=>{
 $('.interests [value="Рассрочка"]').checked=true
 const category=sample.dataset.product==='ladoga'?'Купели':'Грили'
 $('.interests [value="'+category+'"]').checked=true
}
const advice=$('.advice-form')
advice.addEventListener('submit',event=>event.preventDefault())
$('button',advice).onclick=()=>advice.reportValidity()
