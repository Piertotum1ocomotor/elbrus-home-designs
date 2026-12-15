const $=(s,el=document)=>el.querySelector(s)
const $$=(s,el=document)=>[...el.querySelectorAll(s)]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const models={
 tibet:['Гриль-стол','Тибет',175000,'terrace','Круглый стол со съёмной столешницей из термоберёзы. В центре — стальная жарочная поверхность для готовки на живом огне.','Диаметр стола 1490, 1620 или 1820 мм','Высота 750 мм'],
 monblan:['Гриль-стол','Монблан',420500,'stone','Прямоугольный стол с поленницей в основании. Для столешницы можно выбрать один из четырёх оттенков натурального камня.','Размер 2100 × 1400 или 2800 × 1400 мм','Высота 750 мм'],
 gentlemen:['Гриль-стол','Джентльмены',567000,'gentlemen','Стол с бездымной технологией BBQ для террасы загородного дома или ресторана. Столешницу изготавливаем из дерева или натурального камня.','Размер 2500 × 1300 или 3200 × 1300 мм','Высота 750 мм'],
 elbrus:['Гриль-очаг','Эльбрус',73200,'fire','Очаг со сквозной поленницей. На стальном кольце можно одновременно готовить мясо, рыбу и овощи при разной температуре.','Диаметр жарочной поверхности 850, 1000 или 1200 мм','Высота 1000 мм'],
 baikal:['Купель фурако','Байкал',343000,'baikal','Круглая купель со встроенной печью для равномерного нагрева воды. Для отделки можно выбрать термоясень, термолипу или лиственницу.','Круглая чаша','Дополнительно — подсветка и чехол'],
 ladoga:['Купель фурако','Ладога',285000,'ladoga','Квадратная купель со встроенной печью. Живой огонь нагревает воду и поддерживает её температуру даже зимой.','Квадратная чаша','Дополнительно — подсветка и чехол'],
 caucasus:['Газовый стол-камин','Кавказ',250000,'caucasus','Газовый стол с полосой живого огня в центре. Выберите столешницу из лиственницы или натурального камня.','Размер 2500 × 1300 мм','Высота 750 мм'],
 dome:['BBQ-зона под ключ','Купольная беседка',673300,'garden','В комплект входят купольная беседка, гриль-очаг, вытяжная система и уличная мебель. Размеры и расположение мебели подбираем под участок.','Гриль-очаг с вытяжкой','Комплект мебели'],
 kitchen:['Уличные кухни','Уличная кухня',550000,'kitchen','Подберём модули для вашей террасы. Кухню можно заказать отдельно или в составе BBQ-зоны с беседкой и мебелью.','Размер 3000 × 2750 × 600 мм'],
 furniture:['Уличная мебель','Мебель для террасы',18500,'furniture','Плетёные стулья из роупа, кресла, шезлонги и лавки для обеденной группы и зоны вокруг очага.','Стулья из роупа — от 18 500 ₽','Кресла «Неаполь» — от 42 000 ₽'],
 ice:['Ледяная ванна','Коми',230000,'ice','Ванна на двоих из нержавеющей стали. Можно добавить обшивку из термоясеня и встроенный чиллер с ледогенератором.','Стандартная модель 1350 × 700 × 700 мм','С чиллером 2000 × 700 × 700 мм']
}
const features=[
 ['tibet','table','terrace','Гриль-столы',[
  [22,66,'Съёмная столешница','Термоберёза шириной 30 см'],
  [39,59,'Жарочная поверхность','Три диаметра от 85 до 120 см'],
  [54,65,'Размер на выбор','Диаметр стола от 149 до 182 см'],
  [33,83,'Высота 75 см','Удобно готовить сидя за столом']
 ]],
 ['monblan','marble','monblan','Гриль-столы',[
  [26,44,'Натуральный гранит','Четыре оттенка на выбор'],
  [71,35,'Живой огонь','Гриль можно использовать как камин'],
  [77,60,'Сменные решётки','Для казана, шампуров и гриля'],
  [42,76,'Индивидуальный размер','Изготовим стол по размерам террасы']
 ]],
 ['baikal','tub','baikal','Купели фурако',[
  [17,53,'Встроенная печь','Из нержавеющей стали'],
  [47,47,'Равномерный нагрев','Регулируйте температуру воды'],
  [76,56,'Защита древесины','Пропитка от плесени внутри чаши'],
  [59,77,'Отделка на выбор','Термоясень, термолипа или лиственница']
 ]],
 ['elbrus','hearth','fire','Гриль-очаги',[
  [34,49,'Стальное кольцо','Диаметр от 85 до 120 см'],
  [53,44,'Разные зоны нагрева','Готовьте мясо и овощи одновременно'],
  [56,61,'Два варианта корпуса','Сталь с эмалью или COR-TEN'],
  [46,78,'Сквозная поленница','Дрова под рукой с обеих сторон']
 ]],
 ['gentlemen','oak','gentlemen','Гриль-столы',[
  [26,64,'Столешница на выбор','Натуральный камень или дерево'],
  [45,56,'Двойные стенки печи','Сталь толщиной 5 мм'],
  [62,38,'Бездымный гриль','Дым уходит через встроенный дымоход'],
  [63,72,'Под заказ','Подберём длину и комплектацию стола']
 ]]
]
const rub=n=>'от '+n.toLocaleString('ru-RU').replace(/ /g,' ')+' ₽'
const asset=n=>'assets/'+n+'.webp'
const animate=el=>{if(!motion.matches)el.animate([{opacity:.25,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:580,easing:'ease-out'})}
function slider(root,count,render){
 let i=0,x,y
 const move=delta=>{i=(i+count+delta)%count;render(i)}
 $('.prev',root).onclick=()=>move(-1)
 $('.next',root).onclick=()=>move(1)
 root.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 root.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-y)*1.5)move(dx>0?-1:1)},{passive:true})
}
slider($('.hero'),3,i=>{
 $$('.scenes img').forEach((img,j)=>img.classList.toggle('active',j===i))
 $('.progress span').textContent='0'+(i+1)
 $('.track i').style.transform='translateX('+i*100+'%)'
})
let featured
function feature(i){
 const [key,cut,scene,series,pins]=features[i]
 featured=key
 const [kind,name,price]=models[key]
 const img=$('.show-product img')
 img.src=asset(cut);img.alt=kind+' «'+name+'»'
 $('.sheet-info>div').innerHTML='<p class="kind">'+kind+'</p><h3>'+name+'</h3><p class="price">'+rub(price)+'</p>'
 $('#series').textContent=series
 const old=$('.room img')
 const photo=new Image()
 photo.alt=img.alt;photo.src=asset(scene)
 $('.room').append(photo)
 if(old){
  photo.style.opacity=0
  photo.decode().catch(()=>{}).then(()=>{
   photo.style.opacity=1
   if(motion.matches)old.remove()
   else photo.animate([{opacity:0,transform:'scale(1.055)'},{opacity:1,transform:'scale(1)'}],{duration:700}).onfinish=()=>old.remove()
  })
  animate($('.sheet-info>div'));animate(img)
 }
 const layer=$('.pins')
 layer.replaceChildren()
 for(const [x,y,title,line] of pins){
  const pin=document.createElement('button')
  pin.className='pin'
  pin.style.left=x+'%';pin.style.top=y+'%'
  pin.setAttribute('aria-label',title)
  pin.setAttribute('aria-expanded','false')
  const id='benefit-'+key+'-'+layer.childElementCount
  pin.setAttribute('aria-describedby',id)
  pin.innerHTML='<span class="tip" role="tooltip" id="'+id+'"><b>'+title+'</b>'+line+'</span>'
  pin.onpointerenter=e=>{if(e.pointerType==='mouse')openTip(pin)}
  pin.onpointerleave=e=>{if(e.pointerType==='mouse')hideTip(pin)}
  pin.onfocus=()=>{if(pin.matches(':focus-visible'))openTip(pin)}
  pin.onblur=()=>hideTip(pin)
  pin.onclick=e=>{
   if(e.pointerType==='mouse'||e.detail===0)openTip(pin)
   else if(pin.getAttribute('aria-expanded')==='true')hideTip(pin)
   else openTip(pin)
  }
  layer.append(pin)
 }
}
function hideTip(pin){
 pin.setAttribute('aria-expanded','false')
}
function closeTips(){
 $$('.pin[aria-expanded=true]').forEach(hideTip)
}
function openTip(pin){
 if(pin.getAttribute('aria-expanded')==='true')return
 closeTips()
 positionTip(pin)
 pin.setAttribute('aria-expanded','true')
}
function positionTip(pin){
 const tip=$('.tip',pin),box=$('.story')
 const center=pin.offsetLeft
 const left=Math.max(16,Math.min(center-tip.offsetWidth/2,box.clientWidth-tip.offsetWidth-16))
 tip.style.left=(left-center+pin.clientWidth/2)+'px'
 const title=$('.story-top')
 const limit=left+tip.offsetWidth>title.offsetLeft-8?title.offsetTop+title.offsetHeight+12:12
 const space=pin.offsetTop-pin.offsetHeight/2-18-tip.offsetHeight
 const below=space<limit
 tip.classList.toggle('below',below)
 const top=pin.offsetTop-pin.clientHeight/2+tip.offsetTop
 for(const other of $$('.pin',box)){
  const intersects=other.offsetLeft>left-26 && other.offsetLeft<left+tip.offsetWidth+26 &&
    other.offsetTop>top-26 && other.offsetTop<top+tip.offsetHeight+26
  other.classList.toggle('occluded',other!==pin && intersects)
 }
}
new ResizeObserver(()=>{
 const pin=$('.pin[aria-expanded=true]')
 if(pin)positionTip(pin)
}).observe($('.story'))
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.pin'))closeTips()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTips()})
feature(0)
slider($('.featured'),features.length,feature)
const menu=$('#menu'),modal=$('#modal'),inner=$('#inner')
$('.burger').onclick=()=>menu.showModal()
$$('#menu a').forEach(a=>a.onclick=()=>menu.close())
for(const d of [menu,modal]){
 $('.close',d).onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}
}
function show(html){
 inner.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('.close',modal).focus({preventScroll:true})
 animate(inner)
}
function product(key){
 const [kind,name,price,image,desc,...specs]=models[key]
 const group=Object.keys(models).filter(k=>models[k][0]===kind)
 const options=group.length>1?'<div class="options">'+group.map(k=>'<button data-key="'+k+'" aria-pressed="'+(key===k)+'">'+models[k][1]+'</button>').join('')+'</div>':''
 show('<div class="product"><img src="'+asset(image)+'" alt="'+name+'"><div class="data"><p class="kind">'+kind+'</p><h2 id="modal-title">'+name+'</h2><p class="amount">'+rub(price)+'</p>'+options+'<p>'+desc+'</p><div class="specs">'+specs.map(s=>'<p>'+s+'</p>').join('')+'</div><button class="action dark order">Обсудить заказ</button></div></div>')
 $$('[data-key]').forEach(b=>b.onclick=()=>product(b.dataset.key))
 $('.order').onclick=()=>request('Заказ',key)
}
$$('.show-product,.open-model').forEach(b=>b.onclick=()=>product(featured))
$$('[data-item]').forEach(b=>{
 const m=models[b.dataset.item]
 const price=document.createElement('small');price.textContent=rub(m[2]);($('span',b)||b).append(price)
 b.onclick=()=>product(b.dataset.item)
})
function request(topic,key){
 const ship=topic==='Расчёт доставки'
 const msg=ship?'Укажите город и модель. В Telegram откроется сообщение для расчёта стоимости и сроков доставки.':topic==='Заказ'?'Обсудите комплектацию и сроки изготовления с менеджером в Telegram или по телефону.':topic==='Каталог продукции'?'Запросите у менеджера полный каталог Elbrus Home с ценами и вариантами отделки.':'Расскажите менеджеру о вашем проекте. Подберём материал, цвет и размеры изделия.'
 show('<div class="request"><p class="kind">Elbrus Home</p><h2 id="modal-title">'+(key?models[key][1]:topic)+'</h2><p>'+msg+'</p>'+(ship?'<label>Город доставки<input required maxlength="100" placeholder="Ваш город" autocomplete="address-level2"></label><label>Модель<select>'+Object.values(models).map(m=>'<option>'+m[1]+'</option>').join('')+'</select></label>':'')+'<a class="action dark send" href="https://t.me/elbrus_home" target="_blank" rel="noopener">Написать в Telegram</a><a class="tel" href="tel:+79587100612">+7 (958) 710-06-12</a></div>')
 const send=$('.send')
 function update(){
  const text=key?'Хочу обсудить заказ «'+models[key][1]+'».':ship?'Прошу рассчитать доставку модели «'+$('select',modal).value+'» в город '+$('input',modal).value.trim()+'.':topic==='Каталог продукции'?'Хочу получить каталог Elbrus Home с ценами.':'Помогите подобрать материалы и отделку.'
  send.href='https://t.me/elbrus_home?text='+encodeURIComponent('Добрый день! '+text)
 }
 if(ship){
  const city=$('input',modal)
  city.oninput=()=>{city.setCustomValidity('');update()}
  $('select',modal).onchange=update
  send.onclick=e=>{if(!city.value.trim()){e.preventDefault();city.setCustomValidity('Укажите город доставки');city.reportValidity()}else update()}
 }
 update()
}
$$('[data-request]').forEach(b=>b.onclick=()=>request(b.dataset.request))
const observer=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  observer.unobserve(e.target)
  if(!motion.matches)e.target.animate([{opacity:.25,transform:'translateY(26px)'},{opacity:1,transform:'translateY(0)'}],{duration:850,easing:'cubic-bezier(.2,.68,.2,1)'})
 }
},{threshold:.025})
$$('.mosaic button,.main-about,.numbers>div,.qualities>div,.delivery-info>*,.faq>*,.footer-up,.assurance-copy,.terms>*,.inquiry-copy,.contact-form').forEach(el=>observer.observe(el))
const hero=$('.hero'),scenes=$('.scenes')
function shift(){scenes.style.transform=motion.matches?'none':'translateY('+Math.min(Math.max(scrollY,0),hero.offsetHeight)*.16+'px)'}
addEventListener('scroll',shift,{passive:true})
motion.addEventListener('change',shift)
const contactForm=$('.contact-form')
contactForm.addEventListener('submit',event=>event.preventDefault())
$('button',contactForm).onclick=()=>contactForm.reportValidity()
$('#term-link').onclick=()=>$('#topic').value='Условия рассрочки'
const lineObserver=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){
  $('.infinite').classList.add('drawn')
  lineObserver.disconnect()
 }
})
lineObserver.observe($('.infinite'))
