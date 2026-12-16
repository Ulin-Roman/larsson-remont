// An independent state machine for each instance (inline or modal).
function initQuiz(root){
  const steps=Array.from(root.querySelectorAll('.question-wrapper'));
  if(!steps.length)return;
  let current=0;
  const hints=Array.from(root.querySelectorAll('.assistant__text-height'),h=>h.parentElement);
  function updateOptions(){
    const fresh=steps[0].querySelector('input:checked')?.id.match(/^(radio62|modal-radio31)$/);
    const options=steps[1].querySelectorAll('.answer__title');
    options[0].textContent=fresh?'Черновой':'Капитальный';options[1].textContent=fresh?'Чистовой':'Косметический';
    steps[1].querySelector('.quiz__question-title .is-block').textContent=fresh?'Какой ремонт новостройки вам нужен?':'Какой ремонт вам нужен?';
  }
  function reflect(){
    const active=steps[current];
    const answered=!!active.querySelector('input[type=radio]:checked');
    const next=active.querySelector('[class*=quiz-navbar__button_next]');
    if(next){next.classList.toggle('disable-btn',!answered);next.setAttribute('aria-disabled',!answered);next.parentElement.classList.toggle('disable-on',!answered)}
  }
  function focusQuestion(i){
    const title=steps[i].querySelector('.quiz__question-title .is-block,.pluses-ttl,.quiz__question-title');
    if(!title)return;
    title.tabIndex=-1;
    title.id ||= steps[i].id+'-heading';
    title.setAttribute('role','heading');
    title.setAttribute('aria-level','3');
    const dialog=root.closest('dialog');
    if(dialog)dialog.setAttribute('aria-labelledby',title.id);
    requestAnimationFrame(()=>{
      if(i===current && (!dialog||dialog.open) && title.getClientRects().length)title.focus({preventScroll:true});
    });
  }
  function move(i){
    if(!steps[i])return;
    current=i;
    focusQuestion(i);
    const last=i===steps.length-1;
    root.querySelectorAll('.quiz__questions,.quiz__sidebar,.quiz__questions-modal,.quiz__sidebar-modal').forEach(el=>el.classList.toggle('last-step',last));
    root.querySelectorAll('.form-send-wrp').forEach(el=>el.style.display=last?'block':'none');
    steps.forEach((s,j)=>{s.style.display=i===j?'':'none';if(i===j&&getComputedStyle(s).display==='none')s.style.display='block'});
    hints.forEach((h,j)=>h.style.display=j===i?'block':'none');
    reflect();
    if(root.id==='quiz-modal')root.scrollTop=0;
    else if(root.getBoundingClientRect().top<-75)root.scrollIntoView({block:'start'});
  }
  root.addEventListener('change',e=>{
    if(!e.target.matches('.answer-variants input[type=radio]'))return;
    if(current===0)updateOptions();
    reflect();
    if(e.target.matches(":focus-visible"))return;
    const index=current;
    setTimeout(()=>{if(current===index)move(current+1)},200);
  });
  root.addEventListener('click',e=>{
    const prev=e.target.closest('[class*=quiz-navbar__button_prev]');
    const next=e.target.closest('[class*=quiz-navbar__button_next]');
    if(prev||next){e.preventDefault();if(prev)move(current-1);else if(steps[current].querySelector('input[type=radio]:checked'))move(current+1)}
    const tip=e.target.closest('[data-hint-btn]');
    if(tip){e.preventDefault();const text=tip.closest('[data-hint]')?.querySelector('[data-hint-text]');if(text){const show=getComputedStyle(text).display==='none';text.style.display=show?'block':'none';tip.setAttribute('aria-expanded',String(show))}}
  });
  if(root.id==='quiz-modal')root.addEventListener('ls:reopen',()=>{
    root.querySelectorAll('.answer-variants input:checked').forEach(el=>el.checked=false);
    move(0);
  });
  reflect();
}

document.querySelectorAll('.quiz-full').forEach(initQuiz);
document.addEventListener('lr:quiz-mounted',e=>initQuiz(e.target));
