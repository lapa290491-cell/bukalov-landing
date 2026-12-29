/* Лайтбокс для превью публикаций на экране 2:
   открывается по тапу, закрывается тапом мимо картинки, крестиком или Esc */
(function(){
  var lb=document.getElementById('lb');
  if(!lb) return;
  var img=lb.querySelector('img'), src=lb.querySelector('source'), sc=lb.querySelector('.lb-scroll');
  var last=null;
  function open(f){
    var im=f.querySelector('img');
    last=f;
    if(f.dataset.fullWebp) src.setAttribute('srcset',f.dataset.fullWebp); else src.removeAttribute('srcset');
    img.src=f.dataset.full||im.currentSrc||im.src;
    img.alt=im.alt||'';
    lb.hidden=false; sc.scrollTop=0;
    document.documentElement.style.overflow='hidden';
    lb.querySelector('.lb-close').focus({preventScroll:true});
  }
  function close(){
    if(lb.hidden) return;
    lb.hidden=true; img.removeAttribute('src'); src.removeAttribute('srcset');
    document.documentElement.style.overflow='';
    if(last) last.focus({preventScroll:true});
  }
  document.querySelectorAll('.s2 .clip').forEach(function(f){
    f.addEventListener('click',function(){open(f);});
    f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(f);}});
  });
  lb.addEventListener('click',function(e){ if(e.target!==img) close(); });
  document.addEventListener('keydown',function(e){
    if(lb.hidden) return;
    if(e.key==='Escape') close();
    if(e.key==='Tab'){ e.preventDefault(); lb.querySelector('.lb-close').focus(); }
  });
})();
