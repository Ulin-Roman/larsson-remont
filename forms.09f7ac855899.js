const lrNick=value=>/^@[a-z][a-z0-9_]{4,31}$/i.test(value.trim());
const lrNumber=value=>/^[+0-9() .-]+$/.test(value) && /^(?:7|8)?[3489][0-9]{9}$/.test(value.replace(/[^0-9]/g,''));
// Read contacts at explicit submission only. No draft capture.
(()=>{
 const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
 const headings=['Объект','Ремонт','Комнаты','Площадь','Материалы','Доступ','Расположение'];
 const choicesText=(arr)=>arr.map((ans,i)=>headings[i]+': '+ans).join('\n');
 function parseQuiz(box){
  const steps=Array.from(box.querySelectorAll('.question-wrapper')).slice(0,7);
  const labels=[],choices=[];
  for(const s of steps){
   const inputs=Array.from(s.querySelectorAll('.answer-variants input[type=radio]'));
   const i=inputs.findIndex(el=>el.checked);
   if(i<0)throw Error('Для расчёта ответьте на все вопросы.');
   choices.push(i);labels.push(clean(inputs[i].closest('.answer-variants__variant').querySelector('.answer__title').textContent));
  }
  return {details:choicesText(labels),choices};
 }
 function calcDetails(){
  return Array.from(document.querySelectorAll('.calc_wide .calc_item'),row=>{
   const label=clean(row.querySelector('.header')?.textContent);
   if(!label)return '';
   const fields=Array.from(row.querySelectorAll('input:checked, select,.input-format')).filter(x=>!x.closest('.calc_wide_rem_item:not(.active)'));
   const value=fields.map(x=>clean(x.tagName==='SELECT'?x.selectedOptions[0]?.textContent:x.matches('.input-format')?x.value+' м²':(x.labels?.[0]?.textContent||x.parentElement.textContent||x.value))).join(', ');
   return label+' '+(value||'Не выбрано');
  }).filter(Boolean).join('\n');
 }
 function readForm(f){
  const get=n=>clean(f.elements.namedItem(n)?.value);
  const consent=f.querySelector('input[type=checkbox][data-agree],input[name=agreement]')?.checked===true;
  const data={id:f.id,name:get('name'),phone:get('phone'),consent,website:Array.from(f.querySelectorAll('[name=website]')).map(el=>el.value).join('').trim(),channel:get('form_callback')||'Звонок',details:'',choices:[]};
  if(f.classList.contains('form-quiz')){
   const box=f.closest('.quiz-full');data.id=box.id==='quiz-modal'?'quiz_modal':'quiz_inline';
   Object.assign(data,parseQuiz(box));
  }else if(f.id.startsWith('calc_wide_')){
   data.details=calcDetails();const msg=get('message');
   if(msg&&!f.elements.namedItem('message')?.matches('.calc_result,.calc_result2'))data.details+='\nКомментарий: '+msg;
  }else if(f.classList.contains('call_calc_form')){
   data.id='hero';
   data.channel=f.id==='call_calc_form_wt'?get('contact'):'Звонок';
   data.details=f.elements.namedItem('calc_result').value;
  }
  return data;
 }
 const svc=document.querySelector('#artson-estimate-dialog form');
 if(svc){
  const btn=svc.querySelector('.ae-submit');
  svc.querySelector('.ae-demo').innerHTML='<label style="display:flex;align-items:center;gap:8px;line-height:1.4;margin:8px 0"><input type="checkbox" style="width:18px;height:18px" checked required> Согласен на <a href="/larsson-remont/soglashenie.html" target="_blank" rel="noopener">обработку данных</a></label>';
  btn.type='submit';
 }
 function handle(data){
  if(!data.consent)throw Error('Для отправки подтвердите согласие на обработку данных.');
  if(data.website)throw Error('Проверьте заполнение полей.');
  if(data.id==='exit_estimate'){
   if(lrNick(data.phone))return submitLead(data);
   if(!lrNumber(data.phone))throw Error('Проверьте телефон или ник в Telegram.');
  }
  const n=data.phone.replace(/\D/g,'').replace(/^[78](?=\d{10}$)/,'');
  if(n.length!==10)throw Error('Проверьте номер телефона.');
  data.phone='+7'+n;
  return submitLead(data);
 }
 document.addEventListener('submit',e=>{
  e.preventDefault(); const f=e.target;
  if(f===svc){
   const get=k=>f.elements.namedItem(k).value.trim();
   try{handle({id:'service',name:get('name'),phone:get('phone'),consent:f.querySelector('input[type=checkbox]').checked,channel:get('contact')==='Телефон'?'Звонок':get('messenger'),details:get('calc_result'),choices:[]})}catch(err){alert(err.message)}return;
  }
  if(!f.matches('form.form'))return;
  try{handle(readForm(f))}catch(err){alert(err.message)}
 },true);
 document.addEventListener('lr:estimate-request',e=>{try{handle(e.detail)}catch(err){alert(err.message)}});

 const modal=document.createElement('dialog');modal.className='lr-receipt';modal.setAttribute('aria-labelledby','lr-receipt-head');
 modal.innerHTML='<strong id="lr-receipt-head"></strong><p role="status" aria-live="polite"></p><button class="lr-request" type="button">Закрыть</button>';
 const heading=modal.querySelector('strong'),note=modal.querySelector('p'),ok=modal.querySelector('button');document.body.append(modal);
 ok.onclick=()=>modal.close();
 function submitLead(d){
  if(!(d.id==='exit_estimate'&&lrNick(d.phone)) && (!/^\+7[3489]\d{9}$/.test(d.phone)||/(\d)\1{8}$/.test(d.phone)))throw Error('Проверьте номер телефона.');
  heading.textContent='Демонстрационная версия';
  note.textContent='Заявка не отправлена. Данные остались в браузере.';
  if(!modal.open)modal.showModal();
  ok.focus();
 }
})();
const panel=document.createElement('dialog');
panel.className='ls-dialog';document.body.append(panel);
const close=document.createElement('button');close.type='button';close.className='ls-close';close.textContent='×';close.setAttribute('aria-label','Закрыть');
let restore;
function hide(){
  restore?.();restore=null;panel.replaceChildren();document.body.classList.remove('modal-open');
}
close.addEventListener('click',()=>panel.close());
panel.addEventListener('close',()=>{if(!panel.open)hide()});
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
function open(content){
  if(panel.open){panel.close();hide()}
  const marker=document.createComment('dialog');
  const quiz=content.id==='quiz-modal';
  const original=content.getAttribute('style');
  if(content.parentNode)content.replaceWith(marker);
  panel.classList.toggle('ls-exit',content.id==='magnet-popup');
  panel.classList.toggle('ls-quiz',quiz);
  panel.classList.toggle('ls-video',content.tagName==='VIDEO');
  panel.removeAttribute('aria-labelledby');
  panel.setAttribute('aria-label',content.querySelector('header,.title')?.textContent.trim()||(content.tagName==='VIDEO'?'Видеоотзыв':content.id.startsWith('text-review-')?'Отзыв клиента':'Просмотр'));
  panel.append(content);if(!quiz)panel.append(close);
  content.style.display='block';content.classList.add('ls-active');
  if(quiz){content.dispatchEvent(new Event('ls:reopen'));content.classList.add('show');content.setAttribute('aria-hidden','false')}
  restore=()=>{
    if(content.tagName==='VIDEO')content.pause();
    if(quiz){content.classList.remove('show');content.setAttribute('aria-hidden','true')}
    content.classList.remove('ls-active');
    if(original===null)content.removeAttribute('style');else content.setAttribute('style',original);
    marker.replaceWith(content);
  };
  document.body.classList.add('modal-open');panel.showModal();
  if(content.matches('.text-review__hidden'))content.querySelector('blockquote').scrollTop=0;
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-bs-dismiss=modal], [data-fancybox-close]')){panel.close();return}
  const link=e.target.closest('[data-fancybox],[data-bs-toggle=modal]');
  if(!link)return;
  const href=link.dataset.src||link.dataset.bsTarget||link.getAttribute('href')||'';
  if(href.startsWith('#')){
    if(href==='#quiz-modal'){
      const lazy=document.getElementById('lr-quiz-template');
      if(lazy){
        const quiz=lazy.content.querySelector('#quiz-modal');
        lazy.replaceWith(lazy.content);
        quiz.dispatchEvent(new CustomEvent('lr:quiz-mounted',{bubbles:true}));
        for(const f of quiz.querySelectorAll('form')){
          f.addEventListener('input',()=>validate(f));validate(f);
        }
      }
    }
    const item=document.getElementById(href.slice(1));if(!item)return;
    e.preventDefault();const owner=link.closest('dialog[open]');if(owner&&owner!==panel)owner.close();open(item);
  }else if(link.matches('.video-link')&&href.startsWith('https://')){
    const video=document.createElement('video');video.controls=true;video.playsInline=true;
    video.src=href;video.autoplay=true;e.preventDefault();open(video);
  }
});
function validate(form){
  const tel=form.querySelector('input[data-tel-input]');
  const contact=form.querySelector('[data-exit-contact]');
  const valid=!contact||lrNick(contact.value)||lrNumber(contact.value);
  if(contact){
   const msg=form.querySelector('#exit-error');
   msg.hidden=valid||!contact.value||document.activeElement===contact;
   if(!msg.hidden)msg.textContent='Укажите номер с кодом города или ник в формате @username';
   contact.setAttribute('aria-invalid',String(!msg.hidden));
  }
  const agreement=form.querySelector('input[type=checkbox][data-agree],input[name=agreement]');
  for(const submit of form.querySelectorAll('input[type=submit],button[type=submit]')){
    if(!tel&&!agreement)continue;
    const ok=(!agreement||agreement.checked)&&(!tel||(/^7[3489]\d{9}$/.test(tel.value.replace(/\D/g,''))&&!/(\d)\1{8}/.test(tel.value.replace(/\D/g,''))));
    submit.disabled=!ok||!valid;
  }
}
for(const form of document.querySelectorAll('.fancy-popup form, .quiz-full form,.consultation_form')){
  form.addEventListener('input',()=>validate(form));validate(form);
}
document.addEventListener('input',e=>{
  const tel=e.target;if(!tel.matches('input[data-tel-input]'))return;
  let digits=tel.value.replace(/\D/g,'');
  if(!digits||(/^[78]$/.test(digits)&&e.inputType?.startsWith('delete')))return void(tel.value='');
  digits=digits.replace(/^[78]/,'').slice(0,10);
  const chunks=[digits.slice(0,3),digits.slice(3,6),digits.slice(6,8),digits.slice(8)].filter(Boolean);
  tel.value='+7'+chunks.map((s,i)=>[' (',') ','-','-'][i]+s).join('');
},true);
document.addEventListener('focusout',e=>{if(e.target.matches('input[data-tel-input]')&&e.target.value==='+7')e.target.value=''});
const calc=document.querySelector('.calc_wide');
if(calc){
  const line=calc.querySelector('#slider_range_wide');
  const range=document.createElement('input');
  Object.assign(range,{type:'range',min:15,max:200,value:70,step:1});
  range.setAttribute('aria-label','Площадь квартиры, м²');line.append(range);
  const field=calc.querySelector('.input-format');
  field.inputMode='numeric';field.setAttribute('aria-label','Площадь квартиры, м²');
  function sync(){field.value=range.value;calc.querySelector('#input_range_wide_value').textContent=range.value;range.style.setProperty('--pos',(range.value-15)/1.85+'%')}
  range.addEventListener('input',sync);field.addEventListener('change',()=>{range.value=Number(field.value)||70;sync()});sync();
  calc.addEventListener('change',e=>{
    if(e.target.name==='calc_w_obj')calc.querySelectorAll('.calc_wide_rem_item').forEach((el,i)=>el.classList.toggle('active',i===Number(e.target.id.slice(-1))-1));
  });
  calc.addEventListener('click',e=>{
    if(!e.target.closest('[data-src]'))return;
    const values=Array.from(calc.querySelectorAll('.calc_item')).map(row=>{
      const answer=Array.from(row.querySelectorAll('input:checked, select,.input-format')).filter(x=>!x.closest('.calc_wide_rem_item:not(.active)')).map(x=>x.type==='checkbox'?x.parentElement.textContent.trim():x.value).join(', ');
      return (row.querySelector('.header')?.textContent.trim()||'')+' '+answer;
    });
    document.querySelectorAll(':is(#calc_wide_1_form,#calc_wide_2_form) :is(.calc_result,.calc_result2)').forEach(field=>field.value=values.join('\n'));
  });
}

const exitForm=document.getElementById('exit_estimate');
exitForm?.addEventListener('focusout',()=>requestAnimationFrame(()=>validate(exitForm)));
// Offer the exit form once per tab, on a fresh move to the browser's top edge.
(function setupExitOffer(){
 const offer=document.getElementById('magnet-popup');
 if(!offer)return;
 const key='larsson:exit:v1';
 let elapsed=0,done=false;
 try{
  const state=JSON.parse(sessionStorage.getItem(key));
  if(state && Date.now()-state.at<1800000){elapsed=Number(state.ms)||0;done=!!state.done}
 }catch{}
 if(done)return;
 let start=document.hidden?null:0;
 function save(){try{sessionStorage.setItem(key,JSON.stringify({ms:elapsed,done,at:Date.now()}))}catch{}}
 function pause(){if(start!==null){elapsed+=performance.now()-start;start=null}save()}
 function resume(){if(!document.hidden&&start===null)start=performance.now()}
 window.addEventListener('pagehide',pause);
 window.addEventListener('pageshow',resume);
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
 document.addEventListener('lr:lead-accepted',()=>{done=true;save()});
 let lastY=null;
 function leave(e){
  if(done||start===null||document.hidden||e.buttons||e.clientY>0||e.clientX<=0||e.clientX>=innerWidth)return;
  if(e.type==='mouseout'&&e.relatedTarget!==null)return;
  if(e.sourceCapabilities?.firesTouchEvents||!matchMedia('(any-hover: hover) and (any-pointer: fine)').matches)return;
  if(elapsed+performance.now()-start<5000||document.querySelector('dialog[open],.amh-drawer[open]')||document.fullscreenElement)return;
  if(document.body.classList.contains('modal-open'))return;
  open(offer);done=true;save();
 }
 document.addEventListener('mousemove',e=>{if(lastY>0 && e.clientY===0)leave(e);lastY=e.clientY},{passive:true});
 document.addEventListener('mouseout',leave,{passive:true});
})();
