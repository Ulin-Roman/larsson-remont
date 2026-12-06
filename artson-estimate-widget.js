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
    const steps = [
      { key:'object', title:'Где планируется ремонт?', help:'Выберите состояние квартиры.', options:[['new','Новостройка','Без отделки или от застройщика'],['old','Вторичное жильё','С существующей отделкой'],['other','Пока не определились','Уточним при обсуждении']] },
      { key:'area', title:'Какая площадь квартиры?', help:'Укажите общую площадь для расчёта.' },
      { key:'rooms', title:'Сколько комнат?', help:'Не считая кухни, санузла и прихожей.', options:[['studio','Студия'],['1','1 комната'],['2','2 комнаты'],['3','3 комнаты'],['4','4 и более']] },
      { key:'repair', title:'Какой ремонт вам нужен?', help:'Выберите наиболее подходящий вариант.', options:[['standard','Под ключ','Комплексный ремонт и отделка'],['capital','Капитальный','С заменой инженерных коммуникаций'],['designer','Дизайнерский','Индивидуальные решения и сложная отделка']] },
      { key:'materials', title:'Что включить в расчёт?', help:'Можно учесть материалы вместе с работой.', options:[['all','Работы и материалы','Черновые и чистовые'],['rough','Работы и черновые материалы','Чистовые материалы приобрету отдельно'],['work','Только работы','Материалы не включены']] },
      { key:'timing', title:'Когда хотите начать?', help:'Это поможет уточнить возможность выезда.', options:[['soon','В ближайшее время'],['month','В течение месяца'],['later','Через 2–3 месяца'],['undecided','Пока изучаю варианты']] }
    ];
    const root = document.createElement('div');
    root.id = 'artson-estimate-widget';
    root.innerHTML = '<button type="button" class="aew-launch" aria-expanded="false" aria-controls="artson-estimate-panel"><span class="aew-launch-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1m3 0h1m3 0h.2M8 16h1m3 0h1m3 0h.2" stroke-linecap="round"/></svg></span><span class="aew-launch-text"><strong>Рассчитать ремонт</strong><small>Узнайте стоимость за 1 минуту</small></span><span class="aew-launch-chevron" aria-hidden="true">›</span></button><section id="artson-estimate-panel" class="aew-panel" role="dialog" aria-modal="false" aria-labelledby="aew-dialog-title" hidden><header class="aew-header"><div><span>ARTSON</span><strong id="aew-dialog-title">Расчёт ремонта</strong></div><button class="aew-close" aria-label="Свернуть расчёт" type="button">×</button></header><div class="aew-content"></div></section>';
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
    function summary() {
      const [low,high] = quote();
      return ['Параметры ремонта Artson',...steps.map(s=>s.title+' '+label(s.key)),'Демонстрационный ориентир: '+currency(low)+' — '+currency(high),'Точная стоимость определяется по согласованной смете.'].join('\n');
    }
    function setOpen(open) {
      root.dataset.open=String(open);
      launch.setAttribute('aria-expanded',String(open));
      panel.hidden=!open;
      launch.hidden=open;
      if(open){render();close.focus();}else{launch.focus();}
    }
    function valid() {
      if(step>=steps.length) return true;
      const s=steps[step],v=answers[s.key];
      return s.key==='area' ? Number.isInteger(Number(v)) && Number(v)>=15 && Number(v)<=300 : !!v;
    }
    function render() {
      const final=step===steps.length;
      content.innerHTML='<div class="aew-progress-info"><span>'+(final?'Расчёт готов':'Шаг '+(step+1)+' из '+steps.length)+'</span><span>'+Math.round((final?steps.length:step+1)/steps.length*100)+'%</span></div><progress class="aew-progress" value="'+(final?steps.length:step+1)+'" max="'+steps.length+'" aria-label="Прогресс расчёта"></progress>';
      if(final) {
        const [low,high]=quote();
        content.innerHTML+='<h2 class="aew-question" tabindex="-1">Ориентир стоимости</h2><div class="aew-price"><strong>'+currency(low)+' — '+currency(high)+'</strong><span>Демонстрационный расчёт</span></div><dl class="aew-summary">'+steps.map(s=>'<div><dt>'+escape({object:'Объект',area:'Площадь',rooms:'Комнаты',repair:'Ремонт',materials:'Включено',timing:'Начало'}[s.key])+'</dt><dd>'+escape(label(s.key))+'</dd></div>').join('')+'</dl><p class="aew-help">Расчёт иллюстративный, не является сметой или предложением компании. Для точной стоимости согласуйте параметры с менеджером.</p><a class="aew-primary aew-phone" href="tel:+74996811094">Позвонить: +7 (499) 681-10-94</a><button class="aew-secondary aew-copy" type="button">Скопировать параметры</button><p class="aew-status" aria-live="polite">Заявка не отправлена.</p><div class="aew-result-nav"><button class="aew-link" data-action="back" type="button">Изменить ответы</button><button class="aew-link" data-action="reset" type="button">Начать заново</button></div>';
        content.querySelector('.aew-copy').addEventListener('click',copySummary);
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
        content.insertAdjacentHTML('beforeend','<div class="aew-actions"><button type="button" class="aew-secondary" data-action="back" '+(!step?'disabled':'')+'>Назад</button><button type="button" class="aew-primary" data-action="next" '+(!valid()?'disabled':'')+'>'+(step===steps.length-1?'Рассчитать':'Далее')+'</button></div>');
      }
      content.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>go(button.dataset.action)));
    }
    function updateNext(){const button=content.querySelector('[data-action="next"]');if(button)button.disabled=!valid();}
    function go(action){
      if(action==='reset'){answers={...defaults};step=0;}
      if(action==='back')step=Math.max(0,step-1);
      if(action==='next'&&valid())step=Math.min(steps.length,step+1);
      render();content.querySelector('.aew-question')?.focus();
    }
    async function copySummary(){
      const status=content.querySelector('.aew-status');
      try{
        if(!navigator.clipboard?.writeText)throw Error('clipboard unavailable');
        await navigator.clipboard.writeText(summary());
        status.textContent='Параметры скопированы. Заявка не отправлена.';
      }catch(_){
        let area=content.querySelector('.aew-copy-text');
        if(!area){area=document.createElement('textarea');area.className='aew-copy-text';area.readOnly=true;area.setAttribute('aria-label','Параметры для копирования');status.before(area);}
        area.value=summary();area.focus();area.select();status.textContent='Скопируйте выделенный текст. Заявка не отправлена.';
      }
    }
    launch.addEventListener('click',()=>setOpen(true));
    close.addEventListener('click',()=>setOpen(false));
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden&&!document.body.matches('.fancybox-active,.modal-open,.ae-gallery-open')&&!document.documentElement.classList.contains('ae-gallery-open')){event.stopPropagation();setOpen(false);}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
