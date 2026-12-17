const pick=(s,root=document)=>root.querySelector(s);
const calc=pick('#hero-calc');
const area=pick('#lr-area'), range=pick('#lr-range');

const active=name=>pick('input[name="lr-'+name+'"]:checked',calc).value;
function sync(source){
  if(source===range)area.value=range.value;
  if(area.validity.valid)range.value=area.value;
  range.style.setProperty('--pos',(range.value-15)/2.85+'%');
  range.setAttribute('aria-valuetext',range.value+' м²');
}
[range,area].forEach(field=>field.addEventListener('input',()=>sync(field)));
sync(area);
calc.addEventListener('click',event=>{
  const button=event.target.closest('button[data-lr]');
  if(!button)return;
  if(!area.reportValidity()){event.preventDefault();event.stopPropagation();return}
  const form=document.querySelector(button.dataset.src+' form');
  const extras=Array.from(calc.querySelectorAll('input[name=lr-extra]:checked'),el=>el.value);
  form.elements.namedItem('calc_result').value=[calc.dataset.service,
    area.value+' м² · '+active('rooms')+' комн. · '+active('type'),active('repair'),
    extras.join(', ')||'Только работы'].join('\n');
  let summary=form.querySelector('.lr-picked');
  if(!summary){
    summary=document.createElement('div');summary.className='lr-picked';
    form.prepend(summary);
  }
  summary.textContent=form.elements.namedItem('calc_result').value.split('\n').slice(1).join('\n');
});
const menu=pick('.amh-drawer-inner');
if(menu){
  const estimate=pick('.amh-link[href="#clc"]',menu);
  if(estimate){estimate.href='#hero-calc';estimate.textContent='Рассчитать ремонт'}
  const reviews=pick('.amh-link[href="#reviews"]',menu);
  for(const [hash,label] of [['#masters','Команда'],['#how_to_work','Этапы работ']]){
    const link=document.createElement('a');link.className='amh-link';link.href=hash;link.textContent=label;reviews?.before(link);
  }
}
const tablet=pick('#header .artson-mobile-header');
if(tablet){
  const link=document.createElement('a');link.className='lr-tab-quote';link.href='#hero-calc';link.textContent='Рассчитать ремонт';
  pick('.amh-logo',tablet).after(link);
}

;(() => {
  const slider = document.querySelector('#clc .ae-wide input[type="range"]');
  if(!slider) return;
  const draw = () => slider.style.setProperty('--pos', ((slider.value - slider.min) / (slider.max - slider.min)) * 100 + '%');
  slider.closest('.ae-field').addEventListener('input', () => requestAnimationFrame(draw));
  slider.closest('.ae-field').addEventListener('change', () => requestAnimationFrame(draw));
  draw();
})();

;(() => {
  const root = document.querySelector('#clc');
  if (!root || !window.MutationObserver) return;

  // Keep the native field and its options as the single source for the estimate.
  const fields = new Map();
  let active, serial = 0, frame;
  function close() {
    if (!active) return;
    active.box.setAttribute('aria-expanded', 'false');
    active.box.removeAttribute('aria-activedescendant');
    active.list.hidden = true;
    active = null;
  }

  function place() {
    frame = 0;
    if (!active) return;
    const {box, list} = active;
    const rect = box.getBoundingClientRect();
    const view = window.visualViewport;
    const x = view?.offsetLeft || 0, y = view?.offsetTop || 0;
    const w = view?.width || document.documentElement.clientWidth;
    const h = view?.height || window.innerHeight;
    if (!rect.width || rect.bottom < y || rect.top > y+h || rect.right < x || rect.left > x+w) return close();
    const width = Math.min(rect.width, w - 16);
    list.style.width = width + 'px';
    list.style.left = Math.max(x+8, Math.min(rect.left, x+w-width-8)) + 'px';
    const below = y+h-rect.bottom-14, above = rect.top-y-14;
    const up = below < Math.min(list.scrollHeight + 2, 320) && above > below;
    const available = Math.max(0, up ? above : below);
    list.style.maxHeight = Math.min(320, available) + 'px';
    list.style.top = (up ? rect.top-6-list.offsetHeight : rect.bottom+6) + 'px';
  }
  function queuePlace(event) {
    if (active && event.target !== active.list && !frame) frame = requestAnimationFrame(place);
  }
  function highlight(index) {
    const {list,box} = active;
    const row = list.children[index];
    if (!row) return;
    active.index = index;
    list.querySelector('.lr-current')?.classList.remove('lr-current');
    row.classList.add('lr-current');
    box.setAttribute('aria-activedescendant', row.id);
    const top = row.offsetTop, end = top + row.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (end > list.scrollTop + list.clientHeight) list.scrollTop = end-list.clientHeight;
  }
  function install(select) {
    if (fields.has(select) || select.multiple || select.size > 1) return;
    const id = 'lr-choice-' + (++serial);
    const box = document.createElement('button');
    const list = document.createElement('div');
    box.type = 'button';
    box.id = id;
    box.className = 'lr-select';
    box.setAttribute('role','combobox');
    box.setAttribute('aria-haspopup','listbox');
    box.setAttribute('aria-expanded','false');
    list.className = 'lr-options';
    list.id = id + '-list';
    list.hidden = true;
    list.setAttribute('role','listbox');
    box.setAttribute('aria-controls',list.id);
    const label = select.labels?.[0] || select.closest('.calc_item')?.querySelector('.header');
    if (label) {
      if (!label.id) label.id = id + '-label';
      if (label.htmlFor === select.id && select.id) label.htmlFor = id;
    }
    const ref = select.getAttribute('aria-labelledby') || label?.id;
    const name = select.getAttribute('aria-label') || select.name;
    for (const element of [box,list]) {
      if (ref) element.setAttribute('aria-labelledby',ref);
      else if (name) element.setAttribute('aria-label',name);
    }
    if (select.hasAttribute('aria-describedby')) box.setAttribute('aria-describedby',select.getAttribute('aria-describedby'));

    function sync() {
      if (active?.box === box) close();
      box.textContent = select.selectedOptions[0]?.label || '';
      box.disabled = select.matches(':disabled');
      box.hidden = select.hidden;
      box.setAttribute('aria-required',String(select.required));
    }
    function choose(index) {
      const option = select.options[index];
      if (!option || option.matches(':disabled') || option.hidden) return;
      close();
      if (select.selectedIndex === index) return;
      select.selectedIndex = index;
      for (const type of ['input','change']) select.dispatchEvent(new Event(type,{bubbles:true}));
      sync();
    }
    function open() {
      close();
      sync();
      if (box.disabled) return;
      const enabled = [];
      list.replaceChildren();
      for (const option of select.options) {
        const row = document.createElement('div');
        row.id = id + '-' + option.index;
        row.setAttribute('role','option');
        row.setAttribute('aria-selected',String(option.selected));
        row.textContent = option.label;
        row.hidden = option.hidden;
        if (option.matches(':disabled')) row.setAttribute('aria-disabled','true');
        else if (!row.hidden) enabled.push(option.index);
        row.addEventListener('click', () => choose(option.index));
        list.append(row);
      }
      if (!enabled.length) return;
      box.focus({preventScroll:true});
      active = {box,list,enabled};
      list.hidden = false;
      box.setAttribute('aria-expanded','true');
      place();
      if (active) highlight(enabled.includes(select.selectedIndex) ? select.selectedIndex : enabled[0]);
    }

    box.addEventListener('click', () => active?.box === box ? close() : open());
    list.addEventListener('mousedown', e => e.preventDefault());
    box.addEventListener('blur', () => { if (active?.box === box) close(); });
    box.addEventListener('keydown', e => {
      const key = e.key, isOpen = active?.box === box;
      if (key === 'Tab') {
        if (isOpen) choose(active.index);
        return;
      }
      if (key === 'Escape' && isOpen) {
        e.preventDefault(); e.stopPropagation(); close(); return;
      }
      if (e.ctrlKey || e.metaKey || e.isComposing) return;
      const toggle = key === ' ' || key === 'Enter';
      const typing = key.length === 1 && !toggle && !e.altKey;
      if (!toggle && !typing && !['ArrowUp','ArrowDown','Home','End'].includes(key)) return;
      e.preventDefault();
      if (toggle && e.repeat) return;
      if (isOpen && (toggle || (e.altKey && key === 'ArrowUp'))) return choose(active.index);
      if (!isOpen) open();
      if (!active || toggle || e.altKey) return;
      const {enabled,index} = active;
      let pos = enabled.indexOf(index);
      if (typing) {
        const letter = key.toLowerCase();
        const prefix = e.timeStamp - active.time < 650 ? active.query : '';
        active.query = prefix === letter ? letter : prefix + letter;
        active.time = e.timeStamp;
        const start = pos + (active.query.length === 1 ? 1 : 0);
        const match = enabled.slice(start).concat(enabled.slice(0,start))
          .find(i => select.options[i].label.toLowerCase().startsWith(active.query));
        if (match !== undefined) highlight(match);
        return;
      }
      if (key === 'Home') pos = 0;
      if (key === 'End') pos = enabled.length-1;
      if (key === 'ArrowUp') pos--;
      if (key === 'ArrowDown') pos++;
      highlight(enabled[Math.max(0, Math.min(pos,enabled.length-1))]);
    });

    select.addEventListener('input',sync);
    select.addEventListener('change',sync);
    select.form?.addEventListener('reset',() => requestAnimationFrame(sync));
    const observer = new MutationObserver(sync);
    observer.observe(select,{childList:true,subtree:true,characterData:true,attributes:true,
      attributeFilter:['selected','disabled','label','hidden','required']});
    sync();
    select.after(box);
    document.body.append(list);
    select.classList.add('lr-native');
    fields.set(select,{box,list,sync,observer});
  }
  function scan() {
    for (const [field, entry] of fields) {
      if (root.contains(field)) continue;
      if (active?.box === entry.box) close();
      entry.observer.disconnect();
      entry.box.remove(); entry.list.remove(); fields.delete(field);
    }
    root.querySelectorAll('select').forEach(install);
  }
  scan();
  new MutationObserver(scan).observe(root,{childList:true,subtree:true});
  window.addEventListener('pageshow',() => fields.forEach(entry => entry.sync()));
  document.addEventListener('pointerdown', e => {
    if (active && !active.box.contains(e.target) && !active.list.contains(e.target)) close();
  },true);
  for (const target of [window,window.visualViewport]) {
    target?.addEventListener('resize',queuePlace);
    target?.addEventListener('scroll',queuePlace,{capture:true,passive:true});
  }
})();
;(() => {
  const valid = entry => typeof entry?.score === 'string' && /^(?:[1-4]\.\d|5\.0)$/.test(entry.score) &&
    Number.isInteger(entry.reviews) && entry.reviews >= 0 && entry.reviews <= 9999999;
  const count = n => n + ' ' + (n%100 >= 11 && n%100 <= 14 ? 'отзывов' :
    ['отзывов','отзыв','отзыва','отзыва','отзыва'][n%10] || 'отзывов');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  fetch('https://remont-pod-kluch-v-dom.ru/larsson-remont/larsson-rating.php', {credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal})
    .then(response => response.ok ? response.json() : null)
    .then(data => {
      if (valid(data)) {
        document.querySelectorAll('[data-ya-score]').forEach(node => { node.textContent = data.score; node.dataset.yaScore = 'synced'; });
        document.querySelectorAll('[data-ya-stars]').forEach(node => node.style.setProperty('--score', data.score));
        document.querySelectorAll('[data-ya-reviews]').forEach(node => { node.textContent = count(data.reviews); });
      }
      const yell = data?.yell;
      if (!valid(yell) || !yell.reviews) return;
      document.querySelectorAll('[data-yell]').forEach(box => {
        const score = box.querySelector('.first-rating__item-ttl') || box.querySelector('span');
        const total = box.querySelector('.first-rating__item-ttl + .lr-stars + span, p:not(.first-rating__item-ttl)');
        if (score) score.textContent = box.classList.contains('reviews-item') ? yell.score.replace('.', ',') : yell.score;
        box.querySelector('.lr-stars')?.style.setProperty('--score', yell.score);
        if (total) total.textContent = count(yell.reviews);
        box.dataset.yell = 'synced';
      });
    }).catch(() => { /* Keep the verified figures embedded in the page. */ })
    .finally(() => clearTimeout(timeout));
})();
