(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
const $=(s,r=document)=>[...r.querySelectorAll(s)];
const bar=document.createElement('div');bar.className='progress';document.body.prepend(bar);
const upd=()=>{const h=document.documentElement;bar.style.transform='scaleX('+Math.min(1,h.scrollTop/((h.scrollHeight-h.clientHeight)||1))+')'};
addEventListener('scroll',upd,{passive:true});upd();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target)}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
// reveal on scroll, staggered among siblings
$('.shead,.two>*,.type,.step,.atable,.support>div,.correction,section .wrap>p,.hbars .hrow,.obar,.chips,.srcs').forEach(e=>{
  const sib=[...e.parentNode.children].filter(c=>c.matches('.type,.step,.hrow,.obar'));
  const i=sib.indexOf(e);if(i>-1)e.style.setProperty('--d',(i*.1)+'s');
  e.classList.add('reveal');io.observe(e)});
// bars grow
$('.track>span,.stacked>i').forEach(e=>{e.classList.add('grow');const i=[...e.parentNode.children].indexOf(e);e.style.setProperty('--d',(.15+i*.1)+'s')});
// armed containers
$('.karyo,.chart,.obars,.hbars,.stacked').forEach(e=>{e.classList.add('armed');io.observe(e)});
// karyotype 1 and 2 hooks
$('#karyo1 use[fill="#0f6f66"]').forEach(u=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','third');u.replaceWith(g);g.append(u)});
// line charts
$('.chart svg').forEach(s=>{
  $('path',s).forEach(p=>{const f=p.getAttribute('fill');if(f==='none'){p.setAttribute('pathLength','1');p.classList.add('line')}else if(f&&f!=='none'&&p.getAttribute('d').includes('Z'))p.classList.add('area')});
  $('g[fill="#0f6f66"] circle',s).forEach((c,i)=>{c.classList.add('pt');c.style.setProperty('--i',i)});
  $('text',s).forEach(t=>{if(/^1 من/.test(t.textContent))t.classList.add('late')});
});
// count-up
const ease=t=>1-Math.pow(1-t,3);
const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;co.unobserve(e.target);
  const {n,to,dec,suf}=e.target._c,t0=performance.now(),D=1300;
  const f=now=>{const t=Math.min(1,(now-t0)/D);n.nodeValue=(to*ease(t)).toFixed(dec)+suf;if(t<1)requestAnimationFrame(f)};
  requestAnimationFrame(f)}),{threshold:.6});
$('.num').forEach(el=>{
  const n=[...el.childNodes].find(x=>x.nodeType===3&&/^\s*\d+(\.\d+)?%?\s*$/.test(x.nodeValue));if(!n)return;
  const m=n.nodeValue.trim().match(/^(\d+(?:\.\d+)?)(%?)$/);
  el._c={n,to:+m[1],dec:(m[1].split('.')[1]||'').length,suf:m[2]};n.nodeValue='0'+m[2];co.observe(el)});
})();
