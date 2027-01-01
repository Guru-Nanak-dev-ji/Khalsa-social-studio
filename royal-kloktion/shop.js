const $=id=>document.getElementById(id),box=$('box');
const items=[
['Wine Punjabi Suit','वाइन रंग का पंजाबी सूट, सुनहरी कढ़ाई और दुपट्टा।',1,3],
['Sage Kurta Set','आइवरी कुर्ता पायजामा और सेज ग्रीन जैकेट।',2,3],
['Marigold Lehenga','सुनहरी कढ़ाई और केसरिया दुपट्टे वाला लहंगा।',1,3],
['Sky Blue Suit','आसमानी कुर्ता, सफ़ेद कढ़ाई और पैंट।',1,4],
['Indigo Shirt','गहरी नीली डेनिम शर्ट और हल्की चिनोज़।',2,4],
['Blush Saree','हल्की गुलाबी साड़ी और पतला सिल्वर बॉर्डर।',1,3]];
function paint(el,i){el.style.backgroundImage='url('+(i>2?'everyday':'collection')+'.webp)';el.style.setProperty('--x',(i%3)*50+'%')}
items.forEach(([name,desc],i)=>{
let btn=document.createElement('button');btn.className='look';btn.innerHTML='<span class="art"></span><h3>'+name+'</h3><span class="minor">RK-0'+(i+1)+' · '+desc+'</span><br><span class="ask">कीमत और साइज़ पूछें</span>';paint(btn.firstChild,i);$('grid').append(btn);
btn.onclick=()=>{paint($('photo'),i);$('product').textContent=name;$('code').textContent='RK-0'+(i+1)+' · डिज़ाइन नमूना';$('desc').textContent=desc;$('size').value='';function link(){let size=$('size').value.trim(),msg=encodeURIComponent('सत श्री अकाल! Royal kloktion के RK-0'+(i+1)+' '+name+(size?' (साइज़ '+size+')':'')+' की असली फ़ोटो, कीमत और उपलब्धता बताइए।');$('india').href='https://wa.me/919872996454?text='+msg;$('canada').href='https://wa.me/14372303338?text='+msg}
$('size').oninput=link;link();box.showModal()}})
document.querySelector('.close').onclick=()=>box.close();
let filters=document.querySelectorAll('.tabs button');filters.forEach((b,i)=>b.onclick=()=>{filters.forEach(el=>el.setAttribute('aria-pressed',el===b));[...$('grid').children].forEach((el,j)=>el.hidden=!!i&&!items[j].includes(i))});
let page=location.href.split('#')[0];
function caption(){return $('seva').querySelector('h2').textContent+'\n'+$('seva').querySelector('p').textContent+'\n'+$('seva').querySelector('.tags').innerText+'\n'+$('mission').innerText+'\n'+page}
async function copy(txt){try{await navigator.clipboard.writeText(txt);$('status').textContent='कॉपी हो गया';$('status').hidden=false;setTimeout(()=>$('status').hidden=true,2200)}catch{prompt('कॉपी करें',txt)}}
async function share(txt){if(navigator.share){try{await navigator.share({title:'Royal kloktion',text:txt});return}catch(e){if(e.name==='AbortError')return}}await copy(txt)}
$('share').onclick=()=>share('Royal kloktion · पंजाबी और भारतीय परिधान\n'+page);
$('caption').onclick=()=>copy(caption());$('send').onclick=()=>share(caption())
