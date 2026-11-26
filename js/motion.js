(function(){
  window.__motionReady=true;
  var rm=window.matchMedia('(prefers-reduced-motion: reduce)');
  var rvs=document.querySelectorAll('.rv');

  function showAll(){
    for(var i=0;i<rvs.length;i++){
      rvs[i].style.removeProperty('--rv-d');
      rvs[i].classList.add('in');
    }
  }

  function watchReveal(){
    if(!rvs.length)return;
    if(rm.matches||!('IntersectionObserver' in window)){showAll();return}
    var io=new IntersectionObserver(function(entries){
      var n=0;
      for(var i=0;i<entries.length;i++){
        var x=entries[i];
        if(!x.isIntersecting)continue;
        if(n)x.target.style.setProperty('--rv-d',(n*70)+'ms');
        x.target.classList.add('in');
        io.unobserve(x.target);
        n++;
      }
    },{threshold:0.08,rootMargin:'0px 0px -8% 0px'});
    for(var i=0;i<rvs.length;i++)io.observe(rvs[i]);
  }

  var wide=window.matchMedia('(min-width:768px)');
  var imgs=document.querySelectorAll('.ph img, .ph2 img');
  var ticking=false;

  function clearParallax(){
    for(var i=0;i<imgs.length;i++)imgs[i].style.transform='';
  }

  function updateParallax(){
    ticking=false;
    if(rm.matches||!wide.matches){clearParallax();return}
    var vh=window.innerHeight;
    for(var i=0;i<imgs.length;i++){
      var el=imgs[i],r=el.getBoundingClientRect();
      if(r.bottom<0||r.top>vh)continue;
      var p=(r.top+r.height/2-vh/2)/vh;
      var y=Math.max(-14,Math.min(14,p*-22));
      el.style.transform='translate3d(0,'+y.toFixed(1)+'px,0) scale(1.08)';
    }
  }

  function onScroll(){
    if(ticking)return;
    ticking=true;
    requestAnimationFrame(updateParallax);
  }

  function bindParallax(){
    if(!imgs.length)return;
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll,{passive:true});
    if(wide.addEventListener)wide.addEventListener('change',onScroll);
    onScroll();
  }

  watchReveal();
  bindParallax();
  if(rm.addEventListener)rm.addEventListener('change',function(){
    if(rm.matches){showAll();clearParallax()}
    else onScroll();
  });
})();
