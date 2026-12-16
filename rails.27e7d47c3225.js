// Accessible tabs, native touch scrolling and layout-aware pagination.
const all=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
function tabs(container){
  const buttons=all('[data-bs-toggle="pill"], [data-bs-toggle="tab"]',container);
  function select(current){
    for(const button of buttons){
      const active=button===current;
      button.setAttribute('aria-selected',active);
      button.tabIndex=active?0:-1;
      button.classList.toggle('active',active);
      const panel=document.querySelector(button.dataset.bsTarget);
      panel?.classList.toggle('active',active);
      panel?.classList.toggle('show',active);
    }
  }
  buttons.forEach((button,index)=>{
    button.addEventListener('click',()=>select(button));
    button.addEventListener('keydown',event=>{
      const next={Home:0,End:buttons.length-1,ArrowRight:index+1,ArrowLeft:index-1}[event.key];
      if(next===undefined)return;
      event.preventDefault();
      const target=buttons[(buttons.length+next)%buttons.length];
      target.focus();select(target);
    });
  });
}
for(const nav of all('#masters [role=tablist],#reviews [role=tablist]'))tabs(nav);
function button(label,css){
  const b=document.createElement('button');b.type='button';b.className=css;
  b.setAttribute('aria-label',label);return b;
}
function rail(root,team){
  const list=team?root.querySelector('.swiper-wrapper'):document.createElement('div');
  const slides=Array.from(team?list.children:root.children);
  const prev=team?root.parentElement.querySelector('.swiper-button-prev'):button('Назад','slick-arrow arrow_prev');
  const next=team?root.parentElement.querySelector('.swiper-button-next'):button('Вперёд','slick-arrow arrow_next');
  const dots=team?root.querySelector('.swiper-pagination'):document.createElement('ul');
  if(!team){
    root.classList.add('slick-initialized','slick-slider');
    const outer=document.createElement('div');outer.className='slick-list draggable';
    list.className='slick-track';dots.className='slick-dots';
    outer.append(list); root.append(prev,outer,next,dots);
    slides.forEach(item=>{
      const slide=document.createElement('div'),card=document.createElement('div');
      slide.className='slick-slide slick-active';item.style.width='100%';item.style.display='inline-block';
      card.append(item);slide.append(card);list.append(slide);
    });
  }else root.classList.add('swiper-initialized','swiper-horizontal');
  list.classList.add('ls-rail');
  const items=Array.from(list.children);
  let stride=1, max=0, origin=0;
  const index=()=>Math.min(max,Math.max(0,Math.round(list.scrollLeft/stride)));
  function go(to){
    if(!team&&max&&max<items.length-1){
      origin=(to+items.length)%items.length;
      items.forEach((item,i)=>item.style.order=String((i-origin+items.length)%items.length));
      list.scrollLeft=0;
      reflect();return;
    }
    const n=team?Math.max(0,Math.min(max,to)):(to+max+1)%(max+1);
    list.scrollTo({left:stride*n,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  function reflect(){
    const i=(origin+index())%items.length;
    if(!team){
      const small=matchMedia('(max-width:767.98px)').matches;
      list.parentElement.style.height=small?items[i].getBoundingClientRect().height+'px':'';
    }
    if(team)for(const [el,off] of [[prev,!i],[next,i===max]]){
      el.classList.toggle('swiper-button-disabled',off);el.setAttribute('aria-disabled',off);
    }
    Array.from(dots.children).forEach((el,j)=>{
      el.classList.toggle(team?'swiper-pagination-bullet-active':'slick-active',j===i);
      el.setAttribute('aria-current',j===i);
    });
  }
  let priorWidth=0, priorCount=0, priorGap=-1;
  function layout(){
    const available=list.parentElement.clientWidth;
    if(!available){priorWidth=0;return}
    const wide=matchMedia('(min-width:992px)').matches;
    const count=Math.min(items.length,wide?3:matchMedia('(min-width:768px)').matches?2:1);
    const gap=team?(wide?30:15):0;
    if(available===priorWidth&&count===priorCount&&gap===priorGap)return;
    priorWidth=available;priorCount=count;priorGap=gap;
    const style=getComputedStyle(list.parentElement);
    const right=parseFloat(style.paddingRight)||0;
    const inner=available-right-(parseFloat(style.paddingLeft)||0);
    const gutter=team?0:right;
    max=items.length-count;origin=0;items.forEach(el=>el.style.order='');
    list.style.width='calc(100% + '+gutter+'px)';
    list.style.paddingRight=gutter+'px';
    stride=(inner+gap)/count;
    list.style.gap=gap+'px';
    items.forEach(el=>{el.style.flex='0 0 '+(stride-gap-(team?0:20))+'px';el.style.width=(stride-gap-(team?0:20))+'px'});
    for(const node of [prev,next,dots])node.style.display=max?'':'none';
    dots.replaceChildren();
    root.classList.toggle('slick-dotted',!team&&max>0);
    for(let i=0;i<=(team?max:items.length-1)&&max;i++){
      const target=button('Слайд '+(i+1),team?'swiper-pagination-bullet':'');
      target.addEventListener('click',()=>go(i));
      if(team)dots.append(target);
      else{const li=document.createElement('li');li.append(target);dots.append(li)}
    }
    requestAnimationFrame(reflect);
  }
  for(const [el,by] of [[prev,-1],[next,1]]){
    el.addEventListener('click',()=>go(origin+index()+by));
    if(team){el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',by>0?'Вперёд':'Назад');
      el.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}})}
  }
  new ResizeObserver(layout).observe(list.parentElement);
  if(!team){const observer=new ResizeObserver(reflect);items.forEach(el=>observer.observe(el))}
  let scheduled=false;
  list.addEventListener('scroll',()=>{
    if(scheduled)return;
    scheduled=true;requestAnimationFrame(()=>{scheduled=false;reflect()});
  },{passive:true});
}
all('#masters .master-slider').forEach(el=>rail(el,true));
all('.rates_slider,.service_slider').forEach(el=>rail(el,false));
for(const btn of all('#reviews .btn-grey'))btn.addEventListener('click',()=>{
  const hidden=all('.video-review,.text-review',btn.closest('.tab-pane')).filter(e=>getComputedStyle(e).display==='none');
  hidden.slice(0,3).forEach(e=>e.style.display=e.classList.contains('text-review')?'flex':'block');
  if(hidden.length<=3)btn.style.display='none';
});

for (const button of document.querySelectorAll('#rates button.js-open[aria-controls]')) {
  const list = document.getElementById(button.getAttribute('aria-controls'));
  if (!list) continue;
  const label = button.textContent;
  button.addEventListener('click', () => {
    const expanded = list.classList.toggle('is-expanded');
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? 'Свернуть список' : label;
  });
}
