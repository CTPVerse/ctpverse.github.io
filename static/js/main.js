(function(){
(function(){
  // Date line — always the visitor's live current date (v79: was a hardcoded
  // "Sunday, November 8, 2026", one day stale on Nov 9). Format matches the
  // old text: "Monday, November 9, 2026". The news-item dates are
  // real publication stamps and stay as they are.
  // v83: the fill ran once per load only, so a tab left open overnight kept
  // showing yesterday (Nov 10 screenshot still read Nov 9). Re-check every
  // minute so the line rolls over at midnight without a reload.
  var todayEl=document.getElementById('todayDate');
  function updateDate(){
    if(todayEl){ try{ todayEl.textContent=new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'}); }catch(e){} }
  }
  updateDate();
  setInterval(updateDate,60000);
  var toast=document.getElementById('toast');
  function show(msg){ toast.textContent=msg; toast.classList.add('show'); setTimeout(function(){toast.classList.remove('show')},1800); }
  function copyText(text,msg){
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(function(){show(msg)}).catch(function(){show(text)}); }
    else{ show(text); }
  }
  // Theme drop-down — 59 themes: CTP Phase I first, then the 4 Club CTP themes, then CTP-EOS Calamares, then the 4 logo-derived CTP-EOS themes, then the 4 CTP Space Cadet themes, then the 5 CTP Founder themes, then the 2 CTP Midnight themes, then the 2 Tecknotronic themes, then CTPIX, then the 4 C-domain themes, then the 4 Frey Grey Blue themes, then Light / Medium / Dark, then the 11 CTP-EOS GitHub IO themes, then Void Signal, Plasma Field, Cathode Green and Deep Current, then the 5 CTP Convergence themes, then Corporate.
  // CTP-EOS CTP Phase I is first in the list; CTP-EOS Cynamic is the default; the choice is remembered on this device.
  var THEME_KEY='ctpverse-dashboard-theme';
  var VALID_THEMES=['ctp-phase-i','club-ctp-light','club-ctp-medium','club-ctp-medium-dark','club-ctp-dark','calamares','eos','eos-light','eos-medium','eos-medium-dark','eos-dark','space-cadet-light','space-cadet-medium','space-cadet-medium-dark','space-cadet-dark','founder','founder-light','founder-medium','founder-medium-dark','founder-dark','midnight-blue','midnight','ctpeteams','ctpeteams-ii','ctpenn','ctpenn-ii','tecknotronic-psy','tecknotronic-matrix','ctpix','cdomain-light','cdomain-medium','cdomain-medium-dark','cdomain-dark','cdomain-singularity','cdomain-singularity-light','cdomain-singularity-medium','cdomain-singularity-medium-dark','cdomain-singularity-dark','frey-light','frey-medium','frey-medium-dark','frey-dark','light','medium','dark','nuke-dark','matrix','amber','catppuccin','cerulean','synthwave','dracula','nord','cyberpunk','tokyonight','solarized','void-signal','plasma-field','cathode-green','deep-current','convergence','convergence-light','convergence-medium','convergence-medium-dark','convergence-dark','corporate','l-files-dark','l-files-white','l-files-ctp-light','l-files-ctp-medium','l-files-ctp-medium-dark','l-files-ctp-dark'];
  var LIGHT_THEMES={'ctp-phase-i':true,'club-ctp-light':true,'club-ctp-medium':true,light:true,medium:true,corporate:true,'eos-light':true,'eos-medium':true,'cdomain-light':true,'cdomain-singularity-light':true,'cdomain-singularity-medium':true,'frey-light':true,'frey-medium':true,'founder-light':true,'founder-medium':true,'convergence-light':true,'convergence-medium':true,'l-files-white':true,'l-files-ctp-light':true,'l-files-ctp-medium':true};
  var THEME_LABELS={'ctp-phase-i':'CTP Phase I','club-ctp-light':'Club CTP Light','club-ctp-medium':'Club CTP Medium','club-ctp-medium-dark':'Club CTP Medium Dark','club-ctp-dark':'Club CTP Dark',calamares:'CTP-EOS Calamares',eos:'CTP-EOS Cynamic','eos-light':'CTP-EOS Light','eos-medium':'CTP-EOS Medium','eos-medium-dark':'CTP-EOS Medium Dark','eos-dark':'CTP-EOS Dark','space-cadet-light':'CTP Space Cadet Light','space-cadet-medium':'CTP Space Cadet Medium','space-cadet-medium-dark':'CTP Space Cadet Medium Dark','space-cadet-dark':'CTP Space Cadet Dark',founder:'CTP Founder','founder-light':'CTP Founder Light','founder-medium':'CTP Founder Medium','founder-medium-dark':'CTP Founder Medium Dark','founder-dark':'CTP Founder Dark','midnight-blue':'CTP Midnight Blue','midnight':'CTP Midnight',ctpeteams:'CTPETEAMS','ctpeteams-ii':'CTPETEAMS II',ctpenn:'CTPENN','ctpenn-ii':'CTPENN II','tecknotronic-psy':'CTP Tecknotronic Psy','tecknotronic-matrix':'CTP Tecknotronic Matrix',ctpix:'CTPIX','cdomain-light':'C-domain Light','cdomain-medium':'C-domain Medium','cdomain-medium-dark':'C-domain Medium Dark','cdomain-dark':'C-domain Dark','cdomain-singularity':'CTP C-domain Singularity','cdomain-singularity-light':'CTP C-domain Singularity Light','cdomain-singularity-medium':'CTP C-domain Singularity Medium','cdomain-singularity-medium-dark':'CTP C-domain Singularity Medium Dark','cdomain-singularity-dark':'CTP C-domain Singularity Dark','frey-light':'Frey Light','frey-medium':'Frey Medium','frey-medium-dark':'Frey Medium Dark','frey-dark':'Frey Dark',light:'CTP Light',medium:'CTP Medium',dark:'CTP Dark','nuke-dark':'CTP Nuke Dark',matrix:'CTP Matrix',amber:'CTP Amber',catppuccin:'CTP Catppuccin',cerulean:'CTP Cerulean',synthwave:'CTP Synthwave',dracula:'CTP Dracula',nord:'CTP Nord',cyberpunk:'CTP Cyberpunk',tokyonight:'CTP Tokyo Night',solarized:'CTP Solarized','void-signal':'CTP Void Signal','plasma-field':'CTP Plasma Field','cathode-green':'CTP Cathode Green','deep-current':'CTP Deep Current',convergence:'CTP Convergence','convergence-light':'CTP Convergence Light','convergence-medium':'CTP Convergence Medium','convergence-medium-dark':'CTP Convergence Medium Dark','convergence-dark':'CTP Convergence Dark',corporate:'CTP Corporate','l-files-dark':'CTP L-Files News Dark','l-files-white':'CTP L-Files News Light','l-files-ctp-light':'CTP L-Files Light','l-files-ctp-medium':'CTP L-Files Medium','l-files-ctp-medium-dark':'CTP L-Files Medium Dark','l-files-ctp-dark':'CTP L-Files Dark'};
  var themeSelect=document.getElementById('themeSelect');
  function loadTheme(){
    try{ return localStorage.getItem(THEME_KEY); }catch(e){ return null; }
  }
  function saveTheme(name){
    try{ localStorage.setItem(THEME_KEY,name); }catch(e){}
  }
  function setTheme(name,silent,persist){
    if(VALID_THEMES.indexOf(name)===-1) name='eos';
    document.documentElement.setAttribute('data-theme',name);
    if(themeSelect) themeSelect.value=name;
    var cs=document.querySelector('meta[name="color-scheme"]');
    if(cs) cs.setAttribute('content', LIGHT_THEMES[name]?'light':'dark');
    if(persist) saveTheme(name);
    if(!silent) show('Theme: '+(THEME_LABELS[name]||name));
  }
  if(themeSelect){
    var applyThemeSelect=function(){ setTheme(themeSelect.value,false,true); };
    /* 'change' is the standard event; 'input' is added because some phone
       browsers / in-app webviews fire only 'input' for <select> picks. Both
       call the same handler, and setTheme is idempotent. */
    themeSelect.addEventListener('change',applyThemeSelect);
    themeSelect.addEventListener('input',applyThemeSelect);
  }
  setTheme(loadTheme()||document.documentElement.getAttribute('data-theme')||'eos',true,false);
  // Width toggle — classic Nuke width (default) vs FULL spread. The choice is
  // remembered on this device and restored before first paint (head script).
  var WIDTH_KEY='ctpverse-dashboard-width';
  var widthBtn=document.getElementById('widthToggle');
  function loadWidth(){
    try{ return localStorage.getItem(WIDTH_KEY); }catch(e){ return null; }
  }
  function saveWidth(mode){
    try{ localStorage.setItem(WIDTH_KEY,mode); }catch(e){}
  }
  function setWidth(mode,silent){
    if(mode!=='full') mode='nuke';
    if(mode==='full'){ document.documentElement.setAttribute('data-width','full'); }
    else{ document.documentElement.removeAttribute('data-width'); }
    if(widthBtn) widthBtn.textContent=mode==='full'?'WIDTH: Full':'WIDTH: Nuke';
    if(!silent) show(mode==='full'?'Width: Full spread':'Width: Nuke');
  }
  if(widthBtn){
    widthBtn.addEventListener('click',function(){
      var next=document.documentElement.getAttribute('data-width')==='full'?'nuke':'full';
      setWidth(next,false); saveWidth(next);
    });
  }
  setWidth(loadWidth()==='full'?'full':'nuke',true);
  var ce=document.getElementById('copyEmail'); if(ce){ce.addEventListener('click',function(){copyText('info@ctp-energy.com','Email copied — info@ctp-energy.com')});}
  var input=document.getElementById('unitSearch'), cards=[].slice.call(document.querySelectorAll('#unitGrid .card')), noRes=document.getElementById('noResults');
  if(input){
    input.addEventListener('input',function(){
      var q=input.value.trim().toLowerCase(), visible=0;
      cards.forEach(function(c){ var hit=!q || (c.textContent+' '+c.getAttribute('data-search')).toLowerCase().indexOf(q)>-1; c.classList.toggle('hidden',!hit); if(hit)visible++; });
      noRes.classList.toggle('hidden',visible!==0);
    });
  }
  // LinkedIn directory search
  var liInput=document.getElementById('liSearch'), liRows=[].slice.call(document.querySelectorAll('#liDirectory .li-row')), liGroups=[].slice.call(document.querySelectorAll('#liDirectory .li-group')), liNoRes=document.getElementById('liNoResults');
  if(liInput){
    liInput.addEventListener('input',function(){
      var q=liInput.value.trim().toLowerCase(), visible=0;
      liRows.forEach(function(r){ var hit=!q || (r.textContent+' '+r.getAttribute('data-search')).toLowerCase().indexOf(q)>-1; r.classList.toggle('hidden',!hit); if(hit)visible++; });
      liGroups.forEach(function(g){ var any=[].slice.call(g.querySelectorAll('.li-row')).some(function(r){return !r.classList.contains('hidden')}); g.classList.toggle('hidden',!any); });
      liNoRes.classList.toggle('hidden',visible!==0);
    });
  }
  // Featured article — randomly pull one of 11 verified LinkedIn articles from Resofactor Prime
  // Source: ~/workspace/ctpverse-dashboard/linkedin-articles-full-list.md (verified 2026-11-08).
  // Only article 11 has a verified individual Pulse URL; the other 10 link to the profile — no individual URLs are invented.
  var _fd=document.getElementById('featured-data');
  var featuredArticles=_fd?JSON.parse(_fd.textContent):[];
  var fKicker=document.getElementById('featuredKicker'), fTitle=document.getElementById('featuredTitle'), fExcerpt=document.getElementById('featuredExcerpt'), fCount=document.getElementById('featuredCount'), fNext=document.getElementById('featuredNext'), fRead=document.getElementById('featuredRead');
  var featuredIdx=-1;
  function showFeatured(idx){
    featuredIdx=idx;
    var a=featuredArticles[idx];
    if(fKicker) fKicker.textContent=a.kicker;
    if(fTitle) fTitle.textContent=a.title;
    if(fExcerpt) fExcerpt.textContent=a.excerpt;
    if(fRead && a.url) fRead.href=a.url;
    if(fCount) fCount.textContent='Article '+(idx+1)+' of '+featuredArticles.length+' \u00B7 From LinkedIn \u2014 Resofactor Prime';
  }
  function randomFeatured(){
    if(featuredArticles.length<2) return 0;
    var n; do{ n=Math.floor(Math.random()*featuredArticles.length); }while(n===featuredIdx);
    return n;
  }
  if(fTitle && featuredArticles.length){
    showFeatured(Math.floor(Math.random()*featuredArticles.length));
    if(fNext) fNext.addEventListener('click',function(){ showFeatured(randomFeatured()); });
  }
  // Random video — randomly pull one of the CTP craft videos verified on Resofactor's LinkedIn (verified live 2026-11-08).
  // LinkedIn's videos tab / recent-activity list sits behind the sign-in wall, so no individual profile video posts are
  // publicly verifiable. Both entries below were verified live inside Resofactor's LinkedIn article "The CTP Era"
  // (CTP Space Systems, Jul 12, 2026): entry 1 is the CTP Energy LinkedIn video post embedded in that article (it has no
  // public standalone post URL, so Watch opens the article where the video plays); entry 2 is the craft clip embedded in
  // the article's "CTP Technologies Demonstrated" section, with its title and URL exactly as verified. No titles or URLs invented.
  var _vd=document.getElementById('videos-data');
  var craftVideos=_vd?JSON.parse(_vd.textContent):[];
  var vKicker=document.getElementById('videoKicker'), vTitle=document.getElementById('videoTitle'), vExcerpt=document.getElementById('videoExcerpt'), vCount=document.getElementById('videoCount'), vNext=document.getElementById('videoNext'), vWatch=document.getElementById('videoWatch');
  var videoIdx=-1;
  function showVideo(idx){
    videoIdx=idx;
    var v=craftVideos[idx];
    if(vKicker) vKicker.textContent=v.kicker;
    if(vTitle) vTitle.textContent=v.title;
    if(vExcerpt) vExcerpt.textContent=v.excerpt;
    if(vWatch && v.url) vWatch.href=v.url;
    if(vWatch && v.btn) vWatch.textContent=v.btn;
    if(vCount) vCount.textContent='Video '+(idx+1)+' of '+craftVideos.length+' \u00B7 From LinkedIn \u2014 Resofactor';
  }
  function randomVideo(){
    if(craftVideos.length<2) return 0;
    var n; do{ n=Math.floor(Math.random()*craftVideos.length); }while(n===videoIdx);
    return n;
  }
  if(vTitle && craftVideos.length){
    showVideo(Math.floor(Math.random()*craftVideos.length));
    if(vNext) vNext.addEventListener('click',function(){ showVideo(randomVideo()); });
  }
  // CTP Space Systems Showcase — randomly pull one of 9 verified showcase items.
  // Source: ~/workspace/ctpverse-dashboard/linkedin-showcase-content-full-list.md (verified 2026-11-08).
  // Only item 1 has a verified individual Pulse URL; items 2-9 link to the showcase page — no individual post URLs are invented.
  var _sd=document.getElementById('showcase-data');
  var showcaseItems=_sd?JSON.parse(_sd.textContent):[];
  var sKicker=document.getElementById('showcaseKicker'), sTitle=document.getElementById('showcaseTitle'), sExcerpt=document.getElementById('showcaseExcerpt'), sCount=document.getElementById('showcaseCount'), sNext=document.getElementById('showcaseNext'), sRead=document.getElementById('showcaseRead');
  var showcaseIdx=-1;
  function showShowcase(idx){
    showcaseIdx=idx;
    var s=showcaseItems[idx];
    if(sKicker) sKicker.textContent=s.kicker;
    if(sTitle) sTitle.textContent=s.title;
    if(sExcerpt) sExcerpt.textContent=s.excerpt;
    if(sRead && s.url) sRead.href=s.url;
    if(sRead && s.btn) sRead.textContent=s.btn;
    if(sCount) sCount.textContent='Showcase item '+(idx+1)+' of '+showcaseItems.length;
  }
  function randomShowcase(){
    if(showcaseItems.length<2) return 0;
    var n; do{ n=Math.floor(Math.random()*showcaseItems.length); }while(n===showcaseIdx);
    return n;
  }
  if(sTitle && showcaseItems.length){
    showShowcase(Math.floor(Math.random()*showcaseItems.length));
    if(sNext) sNext.addEventListener('click',function(){ showShowcase(randomShowcase()); });
  }
  // Active nav on scroll
  var links=[].slice.call(document.querySelectorAll('.nav a[href^="#"], .nav a[href^="/#"]'));
  function navHash(a){ var h=a.getAttribute('href'); return h.charAt(0)==='/'?h.slice(1):h; }
  var secs=links.map(function(a){ return document.querySelector(navHash(a)); }).filter(Boolean);
  function onScroll(){
    if(!secs.length) return;
    var y=window.scrollY+90, cur=secs[0];
    secs.forEach(function(s){ if(s.offsetTop<=y) cur=s; });
    links.forEach(function(a){ a.classList.toggle('active', navHash(a)==='#'+cur.id); });
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
})();
})();
