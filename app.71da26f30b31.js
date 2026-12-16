const header=document.querySelector('#header');
const topControl=document.querySelector('#back-to-top');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function scrollState(){
  const y=window.scrollY;
  header.classList.toggle('white',y>0);
  if(topControl.hidden!==(y<400))topControl.hidden=y<400;
}
window.addEventListener('scroll',scrollState,{passive:true});
window.addEventListener('pageshow',scrollState);
topControl.addEventListener('click',()=>{
  if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'});
});
const menus=[...document.querySelectorAll('.header-tt .services-menu')];
const mouse=matchMedia('(hover:hover) and (pointer:fine)');
for(const menu of menus){
  let timer;
  menu.addEventListener('pointerenter',e=>{
    if(!mouse.matches||e.pointerType!=='mouse')return;
    clearTimeout(timer);menus.forEach(m=>m.open=m===menu);
  });
  menu.addEventListener('pointerleave',()=>{
    clearTimeout(timer);
    if(mouse.matches)timer=setTimeout(()=>{if(!menu.matches(':hover,:focus-within'))menu.open=false},120);
  });
  menu.querySelector('summary').addEventListener('click',e=>{if(mouse.matches&&e.detail&&menu.matches(':hover')){e.preventDefault();menu.open=true}});
  menu.addEventListener('focusout',()=>requestAnimationFrame(()=>{if(!menu.matches(':focus-within,:hover'))menu.open=false}));
}
document.addEventListener('click',e=>menus.forEach(menu=>{if(!menu.contains(e.target))menu.open=false}));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menus.forEach(menu=>{if(menu.open){menu.open=false;menu.querySelector('summary').focus()}});
  if(['Enter',' '].includes(e.key)&&e.target.matches('a[role=button]:not([href]),.sh-tel_btn,.sh-mail_btn')){e.preventDefault();e.target.click()}
});
for(const key of ['mail','tel']){
  const btn=document.querySelector('.sh-'+key+'_btn');
  btn?.addEventListener('click',async()=>{
    const link=btn.parentElement.querySelector('.sh-'+key);
    try{await navigator.clipboard.writeText(link.textContent.trim());btn.title='Скопировано'}
    catch{if(link)window.getSelection().selectAllChildren(link)}
  });
}
