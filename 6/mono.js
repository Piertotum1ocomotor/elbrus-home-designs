const ids=['mont','elbrus','tibet','dombai','chair','everest','baikal','corner','gent']
const stage=$('.stage')
stage.innerHTML=ids.map(id=>'<button data-model="'+id+'" aria-label="'+get(id).name+'"><img src="'+photo(id)+'" alt=""></button>').join('')
let idx=2
function move(delta){
 idx=(idx+delta+ids.length)%ids.length
 $$('button',stage).forEach((node,i)=>{
 const p=(i-idx+13)%9-4,near=Math.abs(p)<3
 node.style.setProperty('--p',p)
 node.style.setProperty('--z',p===0?1:.76)
 node.style.setProperty('--vis',near?1:0)
 node.tabIndex=near?0:-1
 node.setAttribute('aria-hidden',!near)
 })
 const m=get(ids[idx])
 $('.switch span').textContent=m.name+' · '+price(m)
 anim($('.switch span'),0,{opacity:0})
}
move(0)
$('.prev').onclick=()=>move(-1)
$('.next').onclick=()=>move(1)
let start
stage.ontouchstart=e=>start=e.touches[0]
stage.ontouchend=e=>{if(!start)return;const dx=start.clientX-e.changedTouches[0].clientX;if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY))move(Math.sign(dx));start=null}
$('.band .filters').innerHTML=tabs('collection',0,false)
function loadGroup(n){
 $$('[data-collection]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.collection==n))
 renderCards($('#models'),catalog.filter(m=>m.group==n).slice(0,4))
 $('.more').dataset.store=n
}
loadGroup(0)
$$('[data-collection]').forEach(b=>b.onclick=()=>loadGroup(+b.dataset.collection))
