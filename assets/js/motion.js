/* AnyServe site motion (owner's Motion & Mobile Craft Bible, 15 Dec 2026): blocks cascade in on scroll,
   the chosen tab's highlight slides, a soft pill follows the mouse along the menu. Off with reduced motion. */
(function(){
  if(!window.matchMedia||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var d=document,$$=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
  d.documentElement.classList.add('mo');
  var CARDS='.card,.c,.demo,.ph,.st,.cd,.plan,.price,.tile';
  $$(CARDS).forEach(function(el){if(!el.closest('header'))el.classList.add('mo-card')});
  // cascade: blocks the page does not already reveal (.rv) rise in turn, 40ms apart inside each group
  var items=$$(CARDS+',.shots>*,.sg>*,section h2,section .lead').filter(function(el){
    return !el.classList.contains('rv')&&!el.closest('.rv')&&!el.closest('header')&&!el.closest('[hidden]')&&!(el.parentElement&&el.parentElement.closest('.mo-rv'));
  });
  items.forEach(function(el){
    var i=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;
    el.style.setProperty('--mo-d',Math.min(i,6)*40+'ms');
    el.classList.add('mo-rv');
    el.addEventListener('transitionend',function f(e){if(e.propertyName==='transform'&&el.classList.contains('mo-in')){el.classList.add('mo-done');el.removeEventListener('transitionend',f)}});
  });
  var show=function(el){el.classList.add('mo-in')};
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:.06,rootMargin:'0px 0px -4% 0px'});
    items.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)requestAnimationFrame(function(){requestAnimationFrame(function(){show(el)})});else io.observe(el)});
  }else items.forEach(show);
  // never leave anything hidden (printing, odd browsers)
  setTimeout(function(){items.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<innerHeight)show(el)})},2500);
  window.addEventListener('beforeprint',function(){items.forEach(show)});

  function spot(host,el){var h=host.getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-h.left+host.scrollLeft,y:r.top-h.top+host.scrollTop,w:r.width,h:r.height}}
  // tabs: the "on" highlight slides from the old choice to the new one
  var ON='.on,.a,.active,[aria-selected="true"],[aria-pressed="true"]';
  $$('.tabs,.seg,[role=tablist]').forEach(function(host){
    var was=null;
    var remember=function(){var on=host.querySelector(ON);was=on?spot(host,on):null};
    setTimeout(remember,300);
    host.addEventListener('click',function(){
      requestAnimationFrame(function(){requestAnimationFrame(function(){
        var on=host.querySelector(ON);if(!on)return;
        var now=spot(host,on),from=was;was=now;
        if(!from||!on.animate||(Math.abs(from.x-now.x)<1&&Math.abs(from.y-now.y)<1))return;
        var cs=getComputedStyle(on),p=d.createElement('i');
        p.className='mo-glide';p.setAttribute('aria-hidden','true');
        p.style.cssText='left:'+now.x+'px;top:'+now.y+'px;width:'+now.w+'px;height:'+now.h+'px;background:'+cs.backgroundColor+';border-radius:'+cs.borderRadius;
        host.classList.add('mo-host');host.insertBefore(p,host.firstChild);on.classList.add('mo-gliding');
        var a=p.animate([{transform:'translate('+(from.x-now.x)+'px,'+(from.y-now.y)+'px)',width:from.w+'px',height:from.h+'px'},{transform:'none',width:now.w+'px',height:now.h+'px'}],{duration:320,easing:'cubic-bezier(.28,1.18,.45,1)'});
        var end=function(){if(p.parentNode)p.parentNode.removeChild(p);on.classList.remove('mo-gliding')};
        a.onfinish=end;a.oncancel=end;setTimeout(end,500);
      })});
    });
  });
  // top menu: a soft pill follows the mouse between the links (computers only)
  if(matchMedia('(hover: hover) and (pointer: fine)').matches)$$('header nav').forEach(function(nav){
    var links=$$('a',nav);if(links.length<3)return;
    var pill=d.createElement('i');pill.className='mo-hover';pill.setAttribute('aria-hidden','true');
    var bg=(getComputedStyle(nav.closest('header')||nav).backgroundColor.match(/[\d.]+/g)||[]).map(Number);
    if(bg.length>=3&&bg[0]+bg[1]+bg[2]>480&&(bg[3]===undefined||bg[3]>0))pill.classList.add('light');
    nav.classList.add('mo-host');nav.insertBefore(pill,nav.firstChild);
    links.forEach(function(a){a.addEventListener('mouseenter',function(){var s=spot(nav,a);pill.style.width=s.w+'px';pill.style.height=s.h+'px';pill.style.transform='translate('+s.x+'px,'+s.y+'px)';pill.style.opacity='1'})});
    nav.addEventListener('mouseleave',function(){pill.style.opacity='0'});
  });
})();
