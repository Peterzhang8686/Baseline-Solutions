(function(){
  var root=document.documentElement;
  function setLang(l){
    root.lang=l==='zh'?'zh-CN':'en';
    try{localStorage.setItem('bl-lang',l)}catch(e){}
    document.querySelectorAll('[data-title-'+l+']').forEach(function(){});
    var t=document.querySelector('meta[name="title-'+l+'"]');
    if(t)document.title=t.content;
  }
  var saved=null;try{saved=localStorage.getItem('bl-lang')}catch(e){}
  if(!saved&&navigator.language&&navigator.language.toLowerCase().indexOf('zh')===0)saved='zh';
  setLang(saved==='zh'?'zh':'en');
  document.addEventListener('click',function(e){
    var b=e.target.closest('.lang');
    if(b){setLang(root.lang==='en'?'zh':'en')}
    var m=e.target.closest('.menu-btn');
    if(m){var n=document.querySelector('.nav');var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)}
  });
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
