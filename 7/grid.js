const sections=$('.cat-top .filters')
sections.innerHTML=tabs('tab',-1)
const initial=['gent','chair','dombai','elbrus','baikal','mont'].map(get)
function setGroup(i){
 $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==i))
 renderCards($('#grid'),i===-1?initial:catalog.filter(m=>m.group===i))
 $('.full').dataset.store=i
}
setGroup(-1)
$$('[data-tab]').forEach(b=>b.onclick=()=>setGroup(+b.dataset.tab))
