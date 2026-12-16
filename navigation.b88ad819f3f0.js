(()=>{
  const menu=document.getElementById('artson-mobile-menu');
  const opener=document.querySelector('.amh-menu-open');
  if(!menu||!opener||typeof menu.showModal!=='function')return;
  const closer=menu.querySelector('.amh-menu-close');
  const mq=window.matchMedia('(max-width: 1279.98px)');
  const lock=()=>document.documentElement.classList.add('amh-menu-open-lock');
  const unlock=()=>document.documentElement.classList.remove('amh-menu-open-lock');
  const close=()=>{if(menu.open)menu.close();};
  opener.addEventListener('click',()=>{if(!mq.matches||menu.open)return;menu.showModal();opener.setAttribute('aria-expanded','true');lock();});
  closer.addEventListener('click',close);
  menu.addEventListener('click',e=>{
    if(e.target!==menu)return;
    const r=menu.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
  });
  menu.addEventListener('click',e=>{if(e.target.closest('a[href]'))close();},true);
  menu.addEventListener('close',()=>{unlock();opener.setAttribute('aria-expanded','false');if(mq.matches)opener.focus({preventScroll:true});});
  if(mq.addEventListener)mq.addEventListener('change',e=>{if(!e.matches)close();});
  else if(mq.addListener)mq.addListener(e=>{if(!e.matches)close();});
})();
/* Mobile-only anchor offset with the new sticky header. Avoid the legacy fixed-header offset. */
(()=>{
  const mobile=window.matchMedia('(max-width:1279.98px)');
  const anchors=new Set(['#hero-calc','#clc','#masters','#portfolio','#how_to_work','#reviews','#office']);
  document.addEventListener('click',event=>{
    if(!mobile.matches||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const link=event.target.closest('a[href]');if(!link)return;
    const hash=link.getAttribute('href');if(!anchors.has(hash))return;
    const target=document.getElementById(hash.slice(1));if(!target)return;
    event.preventDefault();event.stopImmediatePropagation();
    const drawer=document.getElementById('artson-mobile-menu');if(drawer?.open)drawer.close();
    if(location.hash!==hash)history.pushState(null,'',hash);
    requestAnimationFrame(()=>target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'}));
  },true);
})();
