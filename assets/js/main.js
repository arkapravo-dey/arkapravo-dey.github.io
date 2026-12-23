
(function(){
  var root=document.documentElement;
  var tbtn=document.getElementById('themeToggle');
  function paint(){tbtn.innerHTML = root.getAttribute('data-theme')==='dark' ? '&#9790;' : '&#9728;';}
  paint();
  tbtn.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('theme',next);}catch(e){}
    paint();
  });
  var nt=document.getElementById('navToggle'), nl=document.getElementById('navList');
  nt.addEventListener('click',function(){nl.classList.toggle('open');});
  document.querySelectorAll('[data-toggle]').forEach(function(b){
    b.addEventListener('click',function(e){
      e.preventDefault();
      var box=document.getElementById(b.getAttribute('data-toggle'));
      var open=box.classList.toggle('open'); b.classList.toggle('on',open);
    });
  });
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
})();

// gallery: open a photo full size
(function(){
  var box=document.getElementById('lightbox');
  if(!box||!box.showModal) return;
  var big=box.querySelector('img');
  document.querySelectorAll('.gallery-grid a').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      big.src=a.href; big.alt=a.querySelector('img').alt;
      box.showModal();
    });
  });
  box.addEventListener('click',function(e){if(e.target===box) box.close();});
})();
