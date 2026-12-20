/* FAQ par thèmes : onglets + glissement gauche/droite entre les thèmes */
(function(){
  var box=document.querySelector('.faqx');if(!box) return;
  var tabs=[].slice.call(box.querySelectorAll('.faq-tabs button')),track=box.querySelector('.faq-track'),panels=[].slice.call(track.children),cur=0;
  function set(i){cur=Math.max(0,Math.min(panels.length-1,i));tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===cur);});
    track.scrollTo({left:panels[cur].offsetLeft-track.offsetLeft,behavior:'smooth'});
    box.querySelector('.faq-prev').disabled=cur===0;box.querySelector('.faq-next').disabled=cur===panels.length-1;}
  tabs.forEach(function(t,k){t.addEventListener('click',function(){set(k);});});
  box.querySelector('.faq-prev').addEventListener('click',function(){set(cur-1);});
  box.querySelector('.faq-next').addEventListener('click',function(){set(cur+1);});
  var t;track.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){
    var k=Math.round(track.scrollLeft/panels[0].offsetWidth);if(k!==cur){cur=k;tabs.forEach(function(x,j){x.setAttribute('aria-selected',j===cur);});
    box.querySelector('.faq-prev').disabled=cur===0;box.querySelector('.faq-next').disabled=cur===panels.length-1;}},90);});
  set(0);
})();
