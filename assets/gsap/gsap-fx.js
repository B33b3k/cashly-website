/* GSAP motion layer (free GSAP + ScrollTrigger). Respects reduced motion. */
(function(){
  if(!window.gsap) return;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(rm) return;
  gsap.registerPlugin(ScrollTrigger);gsap.config({nullTargetWarn:false});
  var q = function(s){return gsap.utils.toArray(s)};
  var ease = 'power3.out';

  // Intro timeline
  var tl = gsap.timeline({defaults:{ease:ease}});
  if(!document.querySelector('.hero')){ScrollTrigger.refresh();}
  tl.from('nav.top', {y:-60, autoAlpha:0, duration:.6})
    .from('.hero h1', {y:40, autoAlpha:0, duration:.8}, '-=.2')
    .from('.hero h1 em', {backgroundPosition:'0 0', scale:.96, transformOrigin:'left center', duration:.7}, '<.25')
    .from('.hero .wrap > div:first-child > p', {y:24, autoAlpha:0, duration:.6}, '-=.45')
    .from('.hero .cta .btn', {y:20, autoAlpha:0, stagger:.1, duration:.5}, '-=.35')
    .from('.hero .chip', {scale:.7, autoAlpha:0, stagger:.08, duration:.4, ease:'back.out(2)'}, '-=.25');
  var phone = document.querySelector('.cx-phone, .hero .shot, .hero .wrap > div:last-child');
  if(phone){
    tl.from(phone, {y:70, rotate:3, autoAlpha:0, duration:1, ease:'power4.out'}, 0.3);
    gsap.to(phone, {y:-8, duration:3, ease:'sine.inOut', yoyo:true, repeat:-1, delay:1.6});
    // subtle parallax as the hero scrolls away
    gsap.to(phone, {yPercent:-6, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  }
  // Simple index/list pages: stagger app rows
  var apps=q('a.app');
  if(apps.length){gsap.from('.wrap > h1',{y:30,autoAlpha:0,duration:.7,ease:ease});
    gsap.from(apps,{y:30,autoAlpha:0,stagger:.1,duration:.6,ease:ease,delay:.2});
    apps.forEach(function(a){a.addEventListener('mouseenter',function(){gsap.to(a,{x:6,duration:.2})});a.addEventListener('mouseleave',function(){gsap.to(a,{x:0,duration:.2})})});}
  // Count-up on the demo balance (if present)
  var bal = document.getElementById('cxBalance');
  if(bal){
    var target = parseFloat(bal.textContent.replace(/[^0-9.]/g,''));
    if(target){
      var o = {v:0};
      gsap.to(o, {v:target, duration:1.6, delay:.5, ease:'power2.out',
        onUpdate:function(){bal.textContent='$'+o.v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})},
        onComplete:function(){bal.textContent='$'+target.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}});
    }
  }
  var fill = document.getElementById('cxBudgetFill');
  if(fill){var w = fill.style.width; gsap.fromTo(fill,{width:'0%'},{width:w,duration:1.2,delay:.9,ease:'power2.out'});}

  // Scroll reveals
  function reveal(sel, vars, stag){
    q(sel).forEach(function(group){
      var kids = group.matches('.grid,.tags,.strip') ? group.children : [group];
      gsap.from(kids, Object.assign({autoAlpha:0, y:36, duration:.7, ease:ease, stagger:stag||0.1,
        scrollTrigger:{trigger:group, start:'top 85%', once:true}}, vars||{}));
    });
  }
  q('section.s h2, section.s .lead').forEach(function(e){
    gsap.from(e,{autoAlpha:0,y:28,duration:.7,ease:ease,scrollTrigger:{trigger:e,start:'top 88%',once:true}});
  });
  reveal('.grid');
  reveal('.strip', {x:60, y:0, stagger:.12});
  reveal('.tags', {scale:.8, y:10, stagger:.05});
  reveal('.band', {y:50, scale:.97});
  reveal('.final', {y:50, scale:.97});
  q('details').forEach(function(d,i){
    gsap.from(d,{autoAlpha:0,x:-24,duration:.5,ease:ease,scrollTrigger:{trigger:d,start:'top 92%',once:true}});
  });
  q('.btn').forEach(function(b){
    b.addEventListener('mouseenter',function(){gsap.to(b,{scale:1.05,duration:.2})});
    b.addEventListener('mouseleave',function(){gsap.to(b,{scale:1,duration:.2})});
  });
  q('.card').forEach(function(c){
    c.addEventListener('mouseenter',function(){gsap.to(c,{y:-6,boxShadow:'0 14px 30px rgba(0,0,0,.12)',duration:.25})});
    c.addEventListener('mouseleave',function(){gsap.to(c,{y:0,boxShadow:'0 0 0 rgba(0,0,0,0)',duration:.25})});
  });
  // Animate the interactive demo's list rows when the Home view renders
  var list = document.getElementById('cxList');
  if(list){
    gsap.from(list.children,{x:-20,autoAlpha:0,stagger:.07,duration:.45,delay:.8,ease:ease});
  }
  window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
