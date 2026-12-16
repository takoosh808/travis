import { projects } from './projects.js';
const grid=document.querySelector('#projects');
const slides=document.querySelector('#slides');
const picks=document.querySelector('#picks');
const escapeHTML=value=>value.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
projects.filter(p=>!p.featured).forEach(p=>{
 const card=document.createElement('article');card.className='project';card.dataset.category=p.filter;
 card.innerHTML=`<div class="card-heading"><span class="meta">${escapeHTML(p.category)}</span></div><h3><button class="project-title" data-project="${p.id}">${escapeHTML(p.title)}</button></h3><p>${escapeHTML(p.description)}</p><div class="tags">${p.tags.map(t=>`<span>${escapeHTML(t)}</span>`).join('')}</div><div class="card-footer"><span class="project-stage">${escapeHTML(p.status)}</span><button class="detail-link" data-project="${p.id}" aria-label="View ${escapeHTML(p.title)} details">View project <span aria-hidden="true">→</span></button></div>`;
 grid.append(card);
});
const featured=projects.filter(p=>p.featured);
featured.forEach((p,i)=>{
 const slide=document.createElement('article');slide.className='slide';
 slide.innerHTML=`<div class="shot"><img src="./projects/${p.id}.webp" alt="Screenshot of ${escapeHTML(p.title)}"${i?' loading="lazy"':''}></div><div class="slide-info"><span class="meta">${escapeHTML(p.category)}</span><h2>${escapeHTML(p.title)}</h2>${p.stat?`<strong class="stat">${escapeHTML(p.stat)}</strong>`:''}<p>${escapeHTML(p.description)}</p><button class="detail-link" data-project="${p.id}" aria-label="View ${escapeHTML(p.title)} details">View project <span aria-hidden="true">→</span></button></div>`;
 slides.append(slide);
 const pick=document.createElement('button');pick.type='button';pick.textContent=p.title;pick.addEventListener('click',()=>show(i));picks.append(pick);
});
let current=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function show(i){
 current=(i+featured.length)%featured.length;
 [...slides.children].forEach((el,j)=>{el.classList.toggle('active',j===current);el.inert=j!==current;});
 [...picks.children].forEach((el,j)=>el.setAttribute('aria-current',String(j===current)));
 restart();
}
let timer;
const carousel=document.querySelector('#featured'),pause=document.querySelector('#pause');
function restart(){
 clearInterval(timer);pause.textContent=paused?'Play':'Pause';
 if(!paused)timer=setInterval(()=>{if(!document.hidden&&!document.querySelector('dialog[open]')&&!carousel.matches(':hover, :has(:focus-visible)'))show(current+1);},5000);
}
pause.addEventListener('click',()=>{paused=!paused;restart();});
document.querySelector('#prev').addEventListener('click',()=>show(current-1));
document.querySelector('#next').addEventListener('click',()=>show(current+1));
show(0);
const dialog=document.querySelector('dialog');
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
 const p=projects.find(p=>p.id===button.dataset.project);
 for(const field of ['title','category','status','description','exploration'])document.querySelector(`#detail-${field}`).textContent=p[field];
 document.querySelector('#detail-tags').replaceChildren(...p.tags.map(tag=>{const el=document.createElement('span');el.textContent=tag;return el;}));dialog.showModal();
}));
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
 grid.querySelectorAll('.project').forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter);
}));
