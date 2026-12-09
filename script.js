(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var roles=['Web Developer','Frontend Engineer','React Developer','Problem Solver'],ri=0,ci=0,del=false,el=document.getElementById('typed');
function type(){var w=roles[ri];el.textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(type,1500)}
 if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
 ci+=del?-1:1;setTimeout(type,del?40:90)}
if(reduce){el.textContent=roles[0]}else{type()}
var g=document.getElementById('glow');
addEventListener('pointermove',function(e){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'},{passive:true});
if(!reduce&&matchMedia('(hover:hover)').matches){document.querySelectorAll('.card').forEach(function(c){
 c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.transform='rotateY('+((x-.5)*16)+'deg) rotateX('+((.5-y)*16)+'deg) translateZ(10px)';c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});
 c.addEventListener('pointerleave',function(){c.style.transform=''})})}
function count(e){var to=+e.dataset.n,s=e.dataset.s||'',st=performance.now();
 (function f(now){var p=Math.min((now-st)/1300,1);e.textContent=Math.round(to*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(st)}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;var e=x.target;e.classList.add('in');
 e.querySelectorAll('[data-n]').forEach(count);io.unobserve(e)})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(e,i){e.style.setProperty('--s',(i%3)*100+'ms');io.observe(e)});
})();
