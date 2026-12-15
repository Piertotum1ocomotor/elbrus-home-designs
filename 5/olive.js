renderCards($('#hits'),['chair','tibet','elbrus','mont'].map(get))
const sets=[['tibet','everest'],['gent'],['ark','dombai'],['emerald','stone'],['baikal','ladoga'],['corner'],['sphere','outdoor']]
$('#types-list').innerHTML=sets.map((row,i)=>{
 const g=[0,0,1,2,3,4,5][i]
 return '<div class="category"><button class="link" '+(i===1?'data-model="gent"':'data-store="'+g+'"')+'>'+icon('double')+(i===1?'Бездымные грили':groups[g])+'</button>'+row.map(id=>'<button class="sample" data-model="'+id+'" aria-label="'+get(id).name+'">'+stamp(get(id))+'<span>'+get(id).name+' · '+price(get(id))+'</span></button>').join('')+'</div>'
}).join('')
const sidePhotos=['brunch','tall','chef','night','bath','forest','patio']
let sideIndex=0
function updateImage(){
 if(innerWidth<=1000)return
 const y=$('.sideview').getBoundingClientRect()
 const idx=$$('.category').findIndex(e=>e.getBoundingClientRect().bottom>y.top+y.height*.46)
 if(idx<0||idx===sideIndex)return
 sideIndex=idx
 const im=$('.sideview img')
 im.src=photo(sidePhotos[idx])
 anim(im,0,{transform:'scale(1.04)',opacity:.65})
}
addEventListener('scroll',updateImage,{passive:true})
