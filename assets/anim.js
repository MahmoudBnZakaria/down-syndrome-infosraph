(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var g=document.getElementById('dots');
if(g){var f=document.createDocumentFragment();
for(var i=0;i<1100;i++){var s=document.createElement('i');s.style.setProperty('--d',Math.floor(i*1.2)+'ms');if(i===742)s.className='me';f.appendChild(s)}
g.appendChild(f)}
function count(el){
var end=parseFloat(el.dataset.count),dec=+el.dataset.dec||0,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
if(rm){el.textContent=pre+end.toFixed(dec)+suf;return}
var t0=performance.now(),d=1400;
(function tick(t){var p=Math.min((t-t0)/d,1),e=1-Math.pow(1-p,3);
el.textContent=pre+(end*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(tick)})(t0)}
function show(s){s.classList.add('in');s.querySelectorAll('[data-count]').forEach(count)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:.2});
document.querySelectorAll('[data-reveal]').forEach(function(s){rm?show(s):io.observe(s)});
})();
