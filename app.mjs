import {STAYS,eligible,estimate} from './model.mjs';
const $=id=>document.getElementById(id), rooms=$('rooms'), form=$('inquiry-form'), result=$('estimate');
let current=null;
const euro=new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:0});
function render(){
  const visible=eligible($('filter').value); rooms.replaceChildren();
  for(const stay of visible){
    const card=document.createElement('article');card.className='room';
    const img=new Image();img.src='assets/'+stay.image;img.alt=stay.alt;img.loading='lazy';
    const label=document.createElement('div');label.className='room-label';
    const name=document.createElement('h3');name.textContent=stay.name;
    const text=document.createElement('p');text.textContent=stay.description;
    const rate=document.createElement('p');rate.className='room-rate';rate.textContent=euro.format(stay.rate)+' / night · up to '+stay.capacity+' guests';
    const choose=document.createElement('button');choose.className='room-link';choose.textContent='Plan this stay ↗';
    choose.addEventListener('click',()=>{$('stay').value=stay.id;$('guests').value=String(Math.min(stay.capacity,Math.max(1,Number($('filter').value))));clear();$('inquiry').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('stay').focus({preventScroll:true});});
    label.append(name,text,rate,choose);card.append(img,label);rooms.append(card);
  }
  $('room-status').textContent=visible.length+' of '+STAYS.length+' stays';
}
function clear(){current=null;result.textContent='Your estimated stay will appear here.';$('download').disabled=true;}
for(const s of STAYS){const o=document.createElement('option');o.value=s.id;o.textContent=s.name;$('stay').append(o);}
$('filter').addEventListener('change',render);render();
form.addEventListener('input',clear);
form.addEventListener('submit',e=>{e.preventDefault();clear();try{current=estimate(Object.fromEntries(new FormData(form)));result.textContent=euro.format(current.estimate)+' illustrative total · '+current.nights+' nights · '+current.guests+' guests. No booking is made.';$('download').disabled=false;}catch(err){result.textContent=err.message;}});
$('download').addEventListener('click',()=>{if(!current)return;const url=URL.createObjectURL(new Blob([JSON.stringify(current,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='asterfen-inquiry.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
const slides=[['lodge.webp','The lakeside arrival'],['lake.webp','A quiet lake room'],['cabin.webp','Inside the forest cabin'],['suite.webp','The fireside suite'],['dining.webp','The dining room'],['trail.webp','The forest path']];
let index=0;const dialog=$('gallery');
function slide(i){index=(i+slides.length)%slides.length;$('gallery-image').src='assets/'+slides[index][0];$('gallery-image').alt=slides[index][1];$('gallery-caption').textContent=(index+1)+' / '+slides.length+' · '+slides[index][1];}
$('open-gallery').addEventListener('click',()=>{slide(0);dialog.showModal();$('close-gallery').focus();});
$('close-gallery').addEventListener('click',()=>dialog.close());$('previous').addEventListener('click',()=>slide(index-1));$('next').addEventListener('click',()=>slide(index+1));dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();slide(index-1);}if(e.key==='ArrowRight'){e.preventDefault();slide(index+1);}});dialog.addEventListener('close',()=>$('open-gallery').focus());
const menu=document.querySelector('.menu'),nav=$('nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
