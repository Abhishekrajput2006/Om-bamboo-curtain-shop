(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// sticky header shadow
const hd=$('header.site');addEventListener('scroll',()=>hd&&hd.classList.toggle('scrolled',scrollY>20),{passive:true});
// scroll reveal with auto stagger
$$('[data-stag]').forEach(p=>[...p.children].forEach((c,i)=>{c.classList.add('rv',c.dataset.fx||p.dataset.stag||'up');c.style.setProperty('--d',(i*.1)+'s')}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.clip').forEach(el=>io.observe(el));
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,t=el.dataset.count,n=parseFloat(t.replace(/,/g,'')),suf=t.replace(/[0-9.,]/g,'');
 if(isNaN(n)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const st=performance.now(),dur=1600;
 (function f(now){const p=Math.min((now-st)/dur,1),v=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString('en-IN')+suf;if(p<1)requestAnimationFrame(f)})(st)}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));
// mobile dock: sliding bubble, animate on tap, then navigate
const dock=$('.dock'),bub=$('.dock .bubble');
if(dock){
 const items=$$('.dock li'),cur=items.findIndex(li=>$('a,button',li).classList.contains('on'));
 const move=i=>{bub.style.transform=`translateX(${i*100}%)`;items.forEach((li,j)=>$('a,button',li).classList.toggle('on',j===i))};
 if(cur>=0){bub.style.transition='none';move(cur);requestAnimationFrame(()=>requestAnimationFrame(()=>bub.style.transition=''));
  // landing pop on the active item
  const ic=$('svg',items[cur]);ic&&ic.animate([{transform:'scale(.4) rotate(-25deg)'},{transform:'scale(1.3)'},{transform:'scale(1.18)'}],{duration:700,easing:'cubic-bezier(.5,1.6,.5,1)',delay:250,fill:'backwards'});
 }else{bub.style.opacity=0}
 items.forEach((li,i)=>{const a=$('a',li);if(!a)return;a.addEventListener('click',e=>{
  if(a.classList.contains('on')){e.preventDefault();scrollTo({top:0,behavior:'smooth'});return}
  e.preventDefault();bub.style.opacity=1;move(i);const href=a.href;document.body.classList.add('leaving');setTimeout(()=>location.href=href,380)})});
 const sh=$('.sheet'),mb=$('#moreBtn');
 if(sh&&mb){mb.addEventListener('click',()=>{const o=sh.classList.toggle('open');mb.classList.toggle('on',o);if(o){bub.style.opacity=1;bub.style.transform=`translateX(${items.length-1}00%)`}else{cur>=0?move(cur):bub.style.opacity=0;if(cur>=0)items.forEach((li,j)=>$('a,button',li).classList.toggle('on',j===cur))}});
  $('.bd',sh).addEventListener('click',()=>mb.click());
  $$('.pn a',sh).forEach(a=>a.addEventListener('click',e=>{if(a.classList.contains('active'))return;e.preventDefault();a.style.background='var(--gold)';const h=a.href;document.body.classList.add('leaving');setTimeout(()=>location.href=h,300)}))}
}
// page fade
const st=document.createElement('style');st.textContent='body{transition:opacity .35s,transform .35s}body.leaving{opacity:0;transform:translateY(10px)}';document.head.appendChild(st);
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});
// gallery filter + lightbox
const fs=$$('.filters button');
fs.forEach(b=>b.addEventListener('click',()=>{fs.forEach(x=>x.classList.remove('on'));b.classList.add('on');const k=b.dataset.f;
 $$('.mason figure').forEach(f=>{const show=k==='all'||f.dataset.c.split(' ').includes(k);f.classList.toggle('hide',!show);if(show){f.style.opacity=0;f.style.transform='scale(.92)';requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.opacity=1;f.style.transform='none'}))}})}));
const lb=$('.lb');
if(lb){const im=$('img',lb),cp=$('p',lb);
 $$('.mason figure').forEach(f=>f.addEventListener('click',()=>{im.src=$('img',f).src;im.alt=$('img',f).alt;cp.textContent=f.dataset.cap;lb.classList.add('open')}));
 lb.addEventListener('click',e=>{if(e.target!==im)lb.classList.remove('open')});addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('open'))}
// FAQ: one open at a time
$$('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('details').forEach(o=>o!==d&&(o.open=false))}));
// enquiry form -> WhatsApp
const f=$('form.enq');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
 const msg=`Hello Om Bamboo Curtain Shop,%0AName: ${encodeURIComponent(d.get('name'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0ALooking for: ${encodeURIComponent(d.get('interest'))}%0AMessage: ${encodeURIComponent(d.get('message')||'-')}`;
 window.open('https://wa.me/917055602328?text='+msg,'_blank');
 const b=$('button',f);b.innerHTML='Opening WhatsApp… ✓';setTimeout(()=>b.innerHTML='Send enquiry on WhatsApp',3500)});
})();
