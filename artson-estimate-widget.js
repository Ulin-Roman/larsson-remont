/* Artson's independent, client-side estimate widget. No external services. */
(function () {
  'use strict';
  function init() {
    if (document.getElementById('artson-estimate-widget')) return;
    const slug = location.pathname.split('/').filter(Boolean).pop() || 'index.html';
    const defaults = {
      object: slug.includes('novostrojki') ? 'new' : slug.includes('vtorichki') ? 'old' : '',
      area: slug.includes('odnokomnatnoj') ? 38 : slug.includes('dvuhkomnatnoj') ? 58 : slug.includes('trehkomnatnoj') ? 80 : 55,
      rooms: slug.includes('odnokomnatnoj') ? '1' : slug.includes('dvuhkomnatnoj') ? '2' : slug.includes('trehkomnatnoj') ? '3' : '',
      repair: slug.includes('kapitalnyj') ? 'capital' : slug.includes('dizajnerskij') ? 'designer' : slug.includes('materialami') ? 'standard' : '',
      materials: 'all',
      timing: ''
    };
    let answers = { ...defaults }, step = 0;
    // Contacts are a demo gate only: never send, persist or include them in summaries.
    let contactName='', contactPhone='';
    const steps = [
      { key:'object', title:'Где планируется ремонт?', help:'Выберите состояние квартиры.', options:[['new','Новостройка','Без отделки или от застройщика'],['old','Вторичное жильё','С существующей отделкой'],['other','Пока не определились','Уточним при обсуждении']] },
      { key:'area', title:'Какая площадь квартиры?', help:'Укажите общую площадь для расчёта.' },
      { key:'rooms', title:'Сколько комнат?', help:'Не считая кухни, санузла и прихожей.', options:[['studio','Студия'],['1','1 комната'],['2','2 комнаты'],['3','3 комнаты'],['4','4 и более']] },
      { key:'repair', title:'Какой ремонт вам нужен?', help:'Выберите наиболее подходящий вариант.', options:[['standard','Под ключ','Комплексный ремонт и отделка'],['capital','Капитальный','С заменой инженерных коммуникаций'],['designer','Дизайнерский','Индивидуальные решения и сложная отделка']] },
      { key:'materials', title:'Что включить в расчёт?', help:'Можно учесть материалы вместе с работой.', options:[['all','Работы и материалы','Черновые и чистовые'],['rough','Работы и черновые материалы','Чистовые материалы приобрету отдельно'],['work','Только работы','Материалы не включены']] },
      { key:'timing', title:'Когда хотите начать?', help:'Это поможет уточнить возможность выезда.', options:[['soon','В ближайшее время'],['month','В течение месяца'],['later','Через 2–3 месяца'],['undecided','Пока изучаю варианты']] }
    ];
    const contactStep=steps.length, totalSteps=steps.length+1;
    function validName(value) {
      const name=value.trim();
      return name.length>=2&&name.length<=80&&/^[\p{L}\p{M}][\p{L}\p{M} .’'\-]*$/u.test(name)&&/\p{L}.*\p{L}/u.test(name);
    }
    function normalizePhone(value) {
      const raw=value.trim();
      if(!/^\+?[\d\s().-]+$/.test(raw))return '';
      let digits=raw.replace(/\D/g,'');
      if(raw.startsWith('+')&&(digits.length!==11||digits[0]!=='7'))return '';
      if(digits.length===11 && /^[78]/.test(digits))digits=digits.slice(1);
      return /^[3489]\d{9}$/.test(digits)?'+7'+digits:'';
    }
    function clearContacts(){contactName='';contactPhone='';}
    const root = document.createElement('div');
    root.id = 'artson-estimate-widget';
    root.innerHTML = '<button type="button" class="aew-launch" aria-expanded="false" aria-controls="artson-estimate-panel"><span class="aew-launch-icon" aria-hidden="true"><img src="/larsson-remont/larsson-original/ver_3.1/img/masters/frame-272smetchik-longaev-kontsantin.webp" alt="" width="43" height="43" decoding="async"></span><span class="aew-launch-text"><strong>Рассчитать ремонт</strong><small>Узнайте стоимость за 1 минуту</small></span><span class="aew-launch-chevron" aria-hidden="true">›</span></button><section id="artson-estimate-panel" class="aew-panel" role="dialog" aria-modal="false" aria-labelledby="aew-dialog-title" hidden><header class="aew-header"><div><span>ARTSON</span><strong id="aew-dialog-title">Расчёт ремонта</strong></div><button class="aew-close" aria-label="Свернуть расчёт" type="button">×</button></header><div class="aew-content"></div></section>';
    document.body.append(root);
    const launch = root.querySelector('.aew-launch'), panel = root.querySelector('.aew-panel'), content = root.querySelector('.aew-content'), close = root.querySelector('.aew-close');
    function escape(s) { return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }
    function label(key) {
      if (key === 'area') return answers.area+' м²';
      const value = steps.find(s=>s.key===key)?.options?.find(o=>o[0]===answers[key]);
      return value ? value[1] : 'Не указано';
    }
    const currency = n => new Intl.NumberFormat('ru-RU').format(n)+' ₽';
    // Demonstration ranges, not company price-list values. Easy to configure later.
    const inclusive = {standard:[25000,35000], capital:[26000,35000], designer:[40000,60000]};
    const prices = {all:1,rough:.77,work:.55};
    function quote() {
      let [low,high] = inclusive[answers.repair] || inclusive.standard;
      if (answers.object === 'old') { low+=3000; high+=3000; }
      const m=prices[answers.materials]||1, area=Number(answers.area);
      return [Math.round(low*m*area/10000)*10000, Math.round(high*m*area/10000)*10000];
    }
    function setOpen(open) {
      root.dataset.open=String(open);
      launch.setAttribute('aria-expanded',String(open));
      panel.hidden=!open;
      launch.hidden=open;
      if(open){render();close.focus();}else{
        clearContacts();
        if(step===totalSteps)step=contactStep;
        content.replaceChildren();
        launch.focus();
      }
    }
    function valid() {
      if(step===contactStep)return validName(contactName)&&!!normalizePhone(contactPhone);
      if(step>=totalSteps) return true;
      const s=steps[step],v=answers[s.key];
      return s.key==='area' ? Number.isInteger(Number(v)) && Number(v)>=15 && Number(v)<=300 : !!v;
    }
    function render() {
      const final=step===totalSteps;
      content.innerHTML='<div class="aew-progress-info"><span>'+(final?'Расчёт готов':'Шаг '+(step+1)+' из '+totalSteps)+'</span><span>'+Math.round((final?totalSteps:step+1)/totalSteps*100)+'%</span></div><progress class="aew-progress" value="'+(final?totalSteps:step+1)+'" max="'+totalSteps+'" aria-label="Прогресс расчёта"></progress>';
      if(final) {
        const [low,high]=quote();
        content.innerHTML+='<h2 class="aew-question" tabindex="-1">Ориентир стоимости</h2><div class="aew-price"><strong>'+currency(low)+' — '+currency(high)+'</strong><span>Демонстрационный расчёт</span></div><dl class="aew-summary">'+steps.map(s=>'<div><dt>'+escape({object:'Объект',area:'Площадь',rooms:'Комнаты',repair:'Ремонт',materials:'Включено',timing:'Начало'}[s.key])+'</dt><dd>'+escape(label(s.key))+'</dd></div>').join('')+'</dl><p class="aew-help">Расчёт иллюстративный, не является сметой или предложением компании.</p><div class="aew-result-cta"><button type="button" class="aew-primary aew-consult">Получить консультацию</button><a class="aew-secondary aew-phone" href="tel:+74996811094">Позвонить: +7 (499) 681-10-94</a></div><p class="aew-status" aria-live="polite">Демонстрационная форма. Контактные данные не отправлены и не сохранены.</p><div class="aew-result-nav"><button class="aew-link" data-action="back" type="button">Изменить ответы</button><button class="aew-link" data-action="reset" type="button">Начать заново</button></div>';
        content.querySelector('.aew-consult').addEventListener('click',()=>{
          const status=content.querySelector('.aew-status');
          status.textContent='Демонстрационная заявка заполнена, данные не отправляются.';
          status.classList.add('aew-status-demo');
        });
      }else if(step===contactStep){
        content.innerHTML+='<h2 class="aew-question" tabindex="-1">Остался последний шаг</h2><p class="aew-help">Укажите имя и номер телефона, чтобы увидеть предварительную стоимость ремонта.</p><div class="aew-contact"><label for="aew-contact-name">Ваше имя <span aria-hidden="true">*</span></label><input type="text" id="aew-contact-name" required minlength="2" maxlength="80" autocomplete="off" placeholder="Как к вам обращаться?" value="'+escape(contactName)+'" aria-describedby="aew-name-error"><span class="aew-input-error" id="aew-name-error" aria-live="polite"></span><label for="aew-contact-phone">Номер телефона <span aria-hidden="true">*</span></label><input type="tel" id="aew-contact-phone" required maxlength="32" inputmode="tel" autocomplete="off" placeholder="+7 (___) ___-__-__" value="'+escape(contactPhone)+'" aria-describedby="aew-phone-help aew-phone-error"><small id="aew-phone-help">Например: +7 (900) 000-00-00</small><span class="aew-input-error" id="aew-phone-error" aria-live="polite"></span></div><p class="aew-demo-note">Демонстрационная форма. Данные не отправляются и не сохраняются. Для проверки можно указать тестовые контакты.</p><div class="aew-actions"><button type="button" class="aew-secondary" data-action="back">Назад</button><button type="button" class="aew-primary" data-action="next" '+(!valid()?'disabled':'')+'>Узнать стоимость</button></div>';
        const nameInput=content.querySelector('#aew-contact-name'),phoneInput=content.querySelector('#aew-contact-phone');
        const nameError=content.querySelector('#aew-name-error'),phoneError=content.querySelector('#aew-phone-error');
        function feedback(input,node,pass,message,force=false){
          const showError=!pass&&(force||input.value.length>0);
          input.setAttribute('aria-invalid',String(showError));
          node.textContent=showError?message:'';
        }
        function syncContact(force=false){
          contactName=nameInput.value;contactPhone=phoneInput.value;
          feedback(nameInput,nameError,validName(contactName),'Введите имя — не менее двух букв.',force);
          feedback(phoneInput,phoneError,!!normalizePhone(contactPhone),'Укажите 10 цифр телефона или номер с +7 / 8.',force);
          updateNext();
        }
        [nameInput,phoneInput].forEach(input=>{
          input.addEventListener('input',()=>syncContact());
          input.addEventListener('blur',()=>syncContact());
          input.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();syncContact(true);if(valid())go('next');}});
        });
      }else{
        const current=steps[step];
        content.innerHTML+='<h2 class="aew-question" tabindex="-1">'+escape(current.title)+'</h2><p class="aew-help">'+escape(current.help)+'</p>';
        if(current.key==='area'){
          content.innerHTML+='<div class="aew-area"><label for="aew-area-number">Площадь, м²</label><input type="number" id="aew-area-number" min="15" max="300" step="1" inputmode="numeric" value="'+escape(answers.area)+'"><label class="aew-sr" for="aew-area-range">Изменить площадь</label><input type="range" id="aew-area-range" min="15" max="300" step="1" value="'+escape(answers.area)+'"><div class="aew-range-labels"><span>15 м²</span><span>300 м²</span></div></div>';
          const number=content.querySelector('#aew-area-number'), range=content.querySelector('#aew-area-range');
          number.addEventListener('input',()=>{answers.area=number.value;range.value=number.value;updateNext();});
          range.addEventListener('input',()=>{answers.area=range.value;number.value=range.value;updateNext();});
        }else{
          content.innerHTML+='<fieldset class="aew-options"><legend class="aew-sr">'+escape(current.title)+'</legend>'+current.options.map(([value,title,desc])=>'<label class="aew-option"><input type="radio" name="aew-choice" value="'+escape(value)+'" '+(answers[current.key]===value?'checked':'')+'><span><strong>'+escape(title)+'</strong>'+(desc?'<small>'+escape(desc)+'</small>':'')+'</span></label>').join('')+'</fieldset>';
          content.querySelectorAll('[name="aew-choice"]').forEach(input=>input.addEventListener('change',()=>{answers[current.key]=input.value;updateNext();}));
        }
        content.insertAdjacentHTML('beforeend','<div class="aew-actions"><button type="button" class="aew-secondary" data-action="back" '+(!step?'disabled':'')+'>Назад</button><button type="button" class="aew-primary" data-action="next" '+(!valid()?'disabled':'')+'>Далее</button></div>');
      }
      content.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>go(button.dataset.action)));
    }
    function updateNext(){const button=content.querySelector('[data-action="next"]');if(button)button.disabled=!valid();}
    function go(action){
      if(action==='reset'){answers={...defaults};step=0;clearContacts();}
      if(action==='back')step=Math.max(0,step-1);
      if(action==='next'&&valid()){
        if(step===contactStep)clearContacts();
        step=Math.min(totalSteps,step+1);
      }
      render();content.querySelector('.aew-question')?.focus();
    }
    launch.addEventListener('click',()=>setOpen(true));
    close.addEventListener('click',()=>setOpen(false));
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden&&!document.body.matches('.fancybox-active,.modal-open,.ae-gallery-open')&&!document.documentElement.classList.contains('ae-gallery-open')){event.stopPropagation();setOpen(false);}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
