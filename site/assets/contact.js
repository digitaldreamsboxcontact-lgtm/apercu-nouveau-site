/* Contact : la section finale de la page s'agrandit sous le menu (le menu reste utilisable). Retour : touche Échap ou bouton précédent. */
(function(){
  var ov=null,busy=false,isOpen=false,lastFocus=null;
  function build(title){
    var d=document.createElement('div');d.className='ct';d.setAttribute('role','dialog');d.setAttribute('aria-label','Nous contacter');
    d.innerHTML='<div class="ct-bg"></div><div class="ct-in"><h2 class="ct-title"></h2>'
    +'<div class="ct-cols"><div class="ct-left"><p>Dites-nous en deux lignes ce qui vous freine. On vous répond avec un plan clair, sans jargon.</p>'
    +'<ul><li>Un échange de 30 minutes, sans engagement.</li><li>Si on n\'est pas la bonne agence pour vous, on vous le dit.</li><li>Une réponse écrite sous 2 heures ouvrées.</li></ul>'
    +'<div class="ct-acts"><a href="tel:+33688848145">Appeler directement</a><a class="g" href="assets/digital-dreamsbox.vcf" download>Ajouter au contact</a><a class="g" href="mailto:contact@digitaldreamsbox.com">Écrire un e-mail</a></div>'
    +'<div class="ct-info"><b>06 88 84 81 45</b><b>contact@digitaldreamsbox.com</b><span>Joignables de 8 h à 19 h</span><span>Sarrebourg, Moselle</span></div></div>'
    +'<form class="ct-form"><label>Votre nom<input name="nom" autocomplete="name" required></label><label>Téléphone ou e-mail<input name="contact" autocomplete="tel" required></label><label>Ce qui vous freine<textarea name="besoin"></textarea></label><button type="submit">Envoyer →</button></form></div>'
    +'<div class="ct-real"><a href="realisations.html"><img src="assets/realisations/table-marche.jpg" alt=""><i class="lbl"></i><span>La Table du Marché</span></a><a href="realisations.html"><img src="assets/realisations/best-burger.jpg" alt=""><i class="lbl"></i><span>Best Burger</span></a><a href="realisations.html"><img src="assets/realisations/share-music.jpg" alt=""><i class="lbl"></i><span>Share Music</span></a></div></div>';
    d.querySelector('.ct-title').textContent=title;
    d.querySelector('form').addEventListener('submit',function(e){e.preventDefault();this.innerHTML='<p class="merci">Merci. On vous répond sous 2 heures ouvrées.</p>';});
    document.body.appendChild(d);return d;}
  function open(src){
    if(busy||isOpen) return; busy=true; lastFocus=document.activeElement;
    var h=document.querySelector('header'),hh=h?Math.round(h.getBoundingClientRect().height):77;
    document.documentElement.style.setProperty('--hh',hh+'px');
    var h2=document.querySelector('.end h2'),title=h2?h2.textContent.trim():'Racontez-nous ce qui vous freine.';
    if(ov) ov.remove(); ov=build(title);
    var end=document.querySelector('.end'),r=end&&end.getBoundingClientRect(),vis=r&&r.bottom>hh&&r.top<innerHeight;
    if(!vis&&src) r=src.getBoundingClientRect();
    if(r){var bg=ov.querySelector('.ct-bg');bg.style.setProperty('--t',Math.max(0,r.top-hh)+'px');bg.style.setProperty('--r',Math.max(0,innerWidth-r.right)+'px');bg.style.setProperty('--b',Math.max(0,innerHeight-r.bottom)+'px');bg.style.setProperty('--l',Math.max(0,r.left)+'px');}
    document.body.classList.add('ct-lock'); isOpen=true;
    try{history.pushState({ct:1},'',location.href.split('#')[0]+'#contact');}catch(e){}
    var go=function(){ov.classList.add('on');setTimeout(function(){busy=false;},900);};
    if(window.__ctTest){ov.getBoundingClientRect();go();return;}
    requestAnimationFrame(function(){requestAnimationFrame(go);});
  }
  function close(fromPop){
    if(!isOpen) return; isOpen=false; busy=true; ov.classList.remove('on'); document.body.classList.remove('ct-lock');
    if(!fromPop&&history.state&&history.state.ct){try{history.back();}catch(e){}}
    setTimeout(function(){busy=false;if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});},750);
  }
  window.addEventListener('popstate',function(){if(isOpen)close(true);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen)close();});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.btn');if(!a) return;
    var h=a.getAttribute('href');if(h!=='#'&&h!=='#contact') return;
    e.preventDefault(); if(isOpen) return; open(a);});
  if(/[?&]contact=2/.test(location.search)){window.__ctTest=1;var st=document.createElement('style');st.textContent='.ct,.ct *{transition:none!important}';document.head.appendChild(st);open(null);}
  else if(/[?&]contact=1/.test(location.search)) window.addEventListener('load',function(){setTimeout(function(){open(null);},400);});
})();
