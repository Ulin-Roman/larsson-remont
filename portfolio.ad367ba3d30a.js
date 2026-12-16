const routes={"capital": "/larsson-remont/kapitalnyj-remont.ebfc6ede6092.json", "design": "/larsson-remont/dizajnerskij-remont.729dabc0cff9.json", "materials": "/larsson-remont/remont-s-materialami.56f930aefcf2.json", "new-building": "/larsson-remont/remont-novostrojki.6558bf57eb88.json", "secondary": "/larsson-remont/remont-vtorichki.bfd4e3ecf54d.json", "one-room": "/larsson-remont/remont-odnokomnatnoj-kvartiry.d3b62fa93ac6.json", "two-room": "/larsson-remont/remont-dvuhkomnatnoj-kvartiry.6fe2f37d469d.json", "three-room": "/larsson-remont/remont-trehkomnatnoj-kvartiry.d9c233054da6.json"};
const portfolio=document.querySelector('#portfolio');
const grid=portfolio.querySelector('.portfolio-container');
const more=portfolio.querySelector('.js-portfolio-btn');
const status=portfolio.querySelector('[role=status]');
const tabs=Array.from(portfolio.querySelectorAll('[data-portfolio-service]'));
const groups=new Map([['all',Array.from(grid.children)]]);
let inflight;
function display(limit=4){
  Array.from(grid.children).forEach((el,i)=>{
    const visible=i<limit;
    el.hidden=!visible;
    Object.assign(el.style,{display:visible?'block':'none',opacity:visible?'1':'0'});
  });
  more.hidden=limit>=grid.childElementCount;
  more.style.display=more.hidden?'none':'block';more.setAttribute('aria-expanded',more.hidden);
}
async function activate(tab){
  inflight?.abort();
  const request=inflight=new AbortController();
  const key=tab.dataset.portfolioService;
  grid.setAttribute('aria-busy','true');status.textContent='';
  try{
    if(!groups.has(key)){
      const response=await fetch(routes[key],{signal:request.signal});
      if(!response.ok)throw Error('portfolio');
      const tpl=document.createElement('template');tpl.innerHTML=(await response.json()).cards;
      const cards=Array.from(tpl.content.querySelectorAll('#service-portfolio-grid > .portfolio_item'));
      if(!cards.length)throw Error('portfolio');
      groups.set(key,cards);
    }
    if(request.signal.aborted)return;
    grid.replaceChildren(...groups.get(key));display();
    grid.setAttribute('aria-labelledby',tab.id);
    for(const t of tabs){t.classList.toggle('active',t===tab);t.setAttribute('aria-selected',t===tab);t.tabIndex=t===tab?0:-1}
  }catch(e){if(!request.signal.aborted)status.textContent='Не удалось загрузить проекты. Повторите выбор.'}
  finally{if(request===inflight)grid.setAttribute('aria-busy','false')}
}
more.addEventListener('click',()=>display(Infinity));display();
tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>activate(tab));
  tab.addEventListener('keydown',e=>{
    const j={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}[e.key];if(j==null)return;
    e.preventDefault();const next=tabs[(j+tabs.length)%tabs.length];next.focus();activate(next);
  });
});
