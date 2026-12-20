/* Thème sombre fixe (la marque). Plus de bouton de bascule. */
(function(){
  document.documentElement.setAttribute('data-theme','sombre');
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('img[src*="logo-dreamsbox-"]').forEach(function(i){i.src='assets/logo-dreamsbox-blanc.png';});
  });
})();
