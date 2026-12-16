/* Floating repair request. Contacts live only in the open form. */
(function () {
  'use strict';
  function init() {
    if (document.getElementById('artson-estimate-widget')) return;
    const defaults={object:'',repair:'',rooms:'',area:'',materials:'',timing:'',place:'',channel:''};
    let answers={...defaults},step=0;
    function questions(){
      const resale=answers.object==='old';
      return [
        {key:'object',title:'Где планируется ремонт?',options:[['new','Новостройка'],['old','Вторичка']]},
        {key:'repair',title:resale?'Какой ремонт вторички вам нужен?':'Какой ремонт новостройки вам нужен?',options:[
          ...(resale?[['capital','Капитальный']]:[['rough','Черновой'],['finish','Чистовой']]),
          ['full','Под ключ'],['design','Дизайнерский'],['other','Другое']]},
        {key:'rooms',title:'Сколько комнат в квартире?',options:[['studio','Студия'],['1','1 комната'],['2','2 комнаты'],['3+','3 и более комнат']]},
        {key:'area',title:'Какая у вас общая площадь квартиры?',options:[['lt20','До 20 м²'],['20-45','От 20 до 45 м²'],['45-70','От 45 до 70 м²'],['70-95','От 70 до 95 м²'],['95-120','От 95 до 120 м²'],['gt120','Более 120 м²'],['unknown','Пока неизвестно']]},
        {key:'materials',title:'Какие материалы включить в расчёт?',options:[['rough','Включить черновые'],['finish','Включить чистовые'],['all','Черновые + чистовые'],['none','Не включать материалы']]},
        {key:'timing',title:'В какой срок хотите начать ремонт?',options:[['soon','Как можно раньше'],['month','В течение 1–2 месяцев'],['later','Через полгода'],['unknown','Пока не определились']]},
        {key:'place',title:'Где находится объект?',options:[['city','Внутри МКАД'],['near','В пределах 13 км от МКАД'],['far','В области, дальше 13 км от МКАД']]},
        {key:'channel',title:'Куда хотите получить расчёт?',options:[['Звонок','По телефону'],['Telegram','Telegram'],['WhatsApp','WhatsApp'],['MAX','MAX']]}
      ];
    }
    const total=questions().length+1;
    const root = document.createElement('div');
    root.id = 'artson-estimate-widget';
    root.innerHTML = '<button type="button" class="aew-launch" aria-expanded="false" aria-controls="artson-estimate-panel"><span class="aew-launch-icon" aria-hidden="true"><img src="/larsson-remont/144-8214e455e1103b.webp" alt="" width="43" height="43" decoding="async"></span><span class="aew-launch-text"><strong>Рассчитать ремонт</strong><small>Узнайте стоимость за 1 минуту</small></span><span class="aew-launch-chevron" aria-hidden="true">›</span></button><section id="artson-estimate-panel" class="aew-panel" role="dialog" aria-modal="false" aria-labelledby="aew-dialog-title" hidden><header class="aew-header"><div><strong id="aew-dialog-title">Расчёт ремонта</strong></div><button class="aew-close" aria-label="Свернуть расчёт" type="button">×</button></header><div class="aew-content"></div></section>';
    document.body.append(root);
    const launch = root.querySelector('.aew-launch'), panel = root.querySelector('.aew-panel'), content = root.querySelector('.aew-content'), close = root.querySelector('.aew-close');

    const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
    const label=q=>q.options.find(([id])=>id===answers[q.key])?.[1]||'';
    let timer=0;
    function setOpen(open){
      clearTimeout(timer);root.dataset.open=String(open);launch.setAttribute('aria-expanded',String(open));
      panel.hidden=!open;launch.hidden=open;
      if(open){render();close.focus()}else{content.replaceChildren();launch.focus()}
    }
    // Leave the bottom edge free while visitors operate either calculator.
    if('IntersectionObserver' in window){
      const targets=document.querySelectorAll('#hero-calc,#clc,.quiz-full-static,.consultation_form-tel');
      const covered=new Set();
      let observer;
      function watchBottom(){
        observer?.disconnect();covered.clear();
        observer=new IntersectionObserver(entries=>{
          for(const row of entries){
            if(row.isIntersecting)covered.add(row.target);else covered.delete(row.target);
          }
          root.dataset.covering=String(covered.size>0);
        },{rootMargin:'-'+Math.max(0,innerHeight-126)+'px 0px 0px 0px'});
        targets.forEach(el=>observer.observe(el));
      }
      watchBottom();window.addEventListener('resize',watchBottom,{passive:true});
    }
    const buildings={new:'image1.webp',old:'image2.webp'};
    function picture(key,id){
      if(key==='channel'){
        if(id==='Звонок')return '<svg width="21" height="21" viewBox="0 0 24 24" stroke="#165dbb" fill="none" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3H4a2 2 0 0 0-2 2c1 9 8 16 17 17a2 2 0 0 0 2-2v-3l-5-2-2 2a16 16 0 0 1-7-7l2-2z"/></svg>';
        const logos={Telegram:'i-tg.svg',WhatsApp:'i-wt.svg',MAX:'i-max.png'};
        return '<img width="21" height="21" alt="" src="/larsson-remont/larsson-original/lr-widget-quiz-rem-v3-messengers/assets/img/icons/'+logos[id]+'">';
      }
      if(key!=='object'||!buildings[id])return '';
      return '<img src="/larsson-remont/larsson-original/lr-widget-quiz-rem-v3-messengers/assets/img/11/'+buildings[id]+'" alt="" decoding="async" width="240" height="160">';
    }
    function render(){
      clearTimeout(timer);
      const steps=questions(),current=steps[step];
      content.innerHTML='<div class="aew-progress-info"><span>Шаг '+(step+1)+' из '+total+'</span><span>'+Math.round((step+1)/total*100)+'%</span></div><progress class="aew-progress" value="'+(step+1)+'" max="'+total+'" aria-label="Прогресс расчёта"></progress>';
      const back='<button type="button" class="aew-secondary" data-back>Назад</button>';
      if(current){
        content.innerHTML+='<h2 class="aew-question" tabindex="-1">'+esc(current.title)+'</h2><div class="aew-options '+(current.key==='area'?'lr-ranges':current.key==='object'?'lr-buildings':'')+'">'+current.options.map(([id,title,desc])=>'<button type="button" class="aew-option lr-pick" data-pick="'+esc(id)+'" aria-pressed="'+(id===answers[current.key])+'">'+picture(current.key,id)+'<span><strong>'+esc(title)+'</strong>'+(desc?'<small>'+esc(desc)+'</small>':'')+'</span></button>').join('')+'</div>'+(step?'<div class="aew-actions lr-prev">'+back+'</div>':'');
        content.querySelectorAll('[data-pick]').forEach(button=>button.addEventListener('click',()=>{
          if(timer)return;
          if(current.key==='object' && answers.object!==button.dataset.pick)answers.repair='';
          answers[current.key]=button.dataset.pick;
          content.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
          timer=setTimeout(()=>{if(!panel.hidden){step++;render()}},160);
        }));
      }else{
        content.innerHTML+='<h2 class="aew-question" tabindex="-1">Получить расчёт ремонта</h2><p class="aew-help">Демонстрационная форма. Заявки не отправляются.</p><div class="aew-contact"><label for="aew-contact-name">Ваше имя</label><input id="aew-contact-name" class="ym-disable-keys" type="text" autocomplete="name" placeholder="Как к вам обращаться?" maxlength="80"><label for="aew-contact-phone">Телефон</label><input id="aew-contact-phone" class="ym-disable-keys" type="tel" autocomplete="tel" inputmode="tel" data-tel-input placeholder="+7 (___) ___-__-__" required><span id="aew-phone-error" class="aew-input-error" aria-live="polite"></span></div><label class="lr-mini-agree"><input type="checkbox" class="aew-confirm" checked required><span>Я соглашаюсь на <a href="/larsson-remont/soglashenie.html" target="_blank" rel="noopener">обработку персональных данных</a> согласно <a href="/larsson-remont/politica.html" target="_blank" rel="noopener">политике конфиденциальности</a></span></label><div class="aew-actions">'+back+'<button type="button" class="aew-primary aew-consult" disabled>Получить расчёт</button></div>';
        const name=content.querySelector('#aew-contact-name'),phone=content.querySelector('#aew-contact-phone'),agree=content.querySelector('.aew-confirm'),send=content.querySelector('.aew-consult'),error=content.querySelector('#aew-phone-error');
        function sync(blur=false){
          const digits=phone.value.replace(/\D/g,'');
          const valid=/^7[3489]\d{9}$/.test(digits)&&!/(\d)\1{8}/.test(digits);
          send.disabled=!agree.checked||!valid;
          error.textContent=!valid&&digits&&(blur||digits.length===11)?'Проверьте номер телефона':'';
          phone.setAttribute('aria-invalid',String(!!error.textContent));
        }
        phone.addEventListener('input',()=>sync());phone.addEventListener('blur',()=>sync(true));agree.addEventListener('change',()=>sync());
        phone.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sync(true);if(!send.disabled)send.click()}});
        send.addEventListener('click',()=>{
          sync(true);if(send.disabled)return;
          const details=steps.map(q=>q.title+' '+label(q)).join('\n');
          document.dispatchEvent(new CustomEvent('lr:estimate-request',{detail:{id:'estimate',name:name.value.trim(),phone:phone.value,channel:answers.channel,choices:[],details,consent:agree.checked}}));
        });
      }
      content.querySelector('[data-back]')?.addEventListener('click',()=>{step=Math.max(0,step-1);render()});
      timer=0;panel.scrollTop=0;content.querySelector('.aew-question').focus({preventScroll:true});
    }
    launch.addEventListener('click',()=>setOpen(true));
    document.addEventListener('lr:clear-estimate',()=>{setOpen(false);step=0;answers={...defaults}});
    close.addEventListener('click',()=>setOpen(false));
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden&&!document.body.matches('.fancybox-active,.modal-open,.ae-gallery-open')&&!document.documentElement.classList.contains('ae-gallery-open')){event.stopPropagation();setOpen(false);}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

