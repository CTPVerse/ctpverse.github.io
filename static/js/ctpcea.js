/* CTPCEA — CTP Conscious Energy Activator.
   Random 10-second rotator over the ten eye-slit strips, with "< >" arrows
   and an on/off toggle persisted in localStorage (default ON). */
(function(){
  var section = document.getElementById('ctpcea');
  var toggle = document.getElementById('ctpceaToggle');
  if(!section) return;
  var slides = [].slice.call(section.querySelectorAll('.ctpcea-slide'));
  if(slides.length < 2) return;
  var idx = Math.floor(Math.random() * slides.length);
  var timer = null;
  var reduceMotion = false;
  try{ reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
  function show(n){
    var prev = slides[idx];
    idx = (n + slides.length) % slides.length;
    var next = slides[idx];
    loadSlide(next);
    if(prev !== next){
      prev.classList.remove('is-active');
      next.classList.add('is-active');
    }
  }
  function randomNext(){
    var pool = [];
    for(var i=0;i<slides.length;i++){ if(i!==idx) pool.push(i); }
    return pool[Math.floor(Math.random()*pool.length)];
  }
  /* Mobile delivery: strips beyond the active one carry their image in
     data-src / data-srcset (and data-srcset on the <picture> <source>) so
     the browser fetches nothing for them on page load. Set the real
     attributes just before a strip is shown. */
  function loadSlide(slide){
    if(!slide || slide.dataset.slideLoaded) return;
    var pic=slide.querySelector('picture');
    var img=slide.querySelector('img');
    if(!img) return;
    if(pic){
      var srcEl=pic.querySelector('source[data-srcset]');
      if(srcEl){ srcEl.setAttribute('srcset',srcEl.getAttribute('data-srcset')); srcEl.removeAttribute('data-srcset'); }
    }
    if(img.hasAttribute('data-src')){ img.setAttribute('src',img.getAttribute('data-src')); img.removeAttribute('data-src'); }
    slide.dataset.slideLoaded='1';
  }
  function stop(){ if(timer){ clearInterval(timer); timer = null; } }
  function start(){
    stop();
    if(reduceMotion || section.classList.contains('is-off')) return;
    timer = setInterval(function(){ show(randomNext()); }, 10000);
  }
  function isOff(){
    try{ return localStorage.getItem('ctpcea-off') === '1'; }catch(e){ return false; }
  }
  function applyOff(off){
    section.classList.toggle('is-off', off);
    if(toggle){
      toggle.setAttribute('aria-pressed', off ? 'false' : 'true');
      toggle.classList.toggle('is-off', off);
    }
    try{ localStorage.setItem('ctpcea-off', off ? '1' : '0'); }catch(e){}
    if(off) stop(); else { loadSlide(slides[idx]); start(); }
  }
  /* Random start on every visit (never the same strip twice in a row). */
  slides.forEach(function(s,i){ s.classList.toggle('is-active', i===idx); });
  if(isOff()){ applyOff(true); } else { loadSlide(slides[idx]); start(); }
  if(toggle){
    toggle.addEventListener('click', function(){
      applyOff(!section.classList.contains('is-off'));
    });
  }
  var prevBtn = document.getElementById('ctpceaPrev');
  var nextBtn = document.getElementById('ctpceaNext');
  function manual(n){ show(n); start(); }
  if(prevBtn){ prevBtn.addEventListener('click', function(){ manual(idx-1); }); }
  if(nextBtn){ nextBtn.addEventListener('click', function(){ manual(idx+1); }); }
  document.addEventListener('visibilitychange', function(){
    if(document.hidden){ stop(); } else { start(); }
  });
})();
