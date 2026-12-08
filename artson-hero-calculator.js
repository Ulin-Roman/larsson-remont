/* Artson: local, illustrative calculator. Contact details never leave this page. */
(function () {
  'use strict';

  const RATES = {
    standard: [25000, 35000],
    capital: [26000, 35000],
    designer: [40000, 60000]
  };
  const MATERIALS = { all: 1, rough: 0.77, work: 0.55 };
  const LABELS = {
    area: 'Площадь', rooms: 'Количество комнат', object: 'Тип квартиры',
    repair: 'Вид ремонта', materials: 'Материалы', condition: 'Состояние',
    finish: 'Отделка', demolition: 'Демонтаж', layout: 'Планировка',
    engineering: 'Инженерные сети', design: 'Дизайн-проект', timing: 'Когда начать',
    level: 'Уровень отделки', style: 'Стиль', scope: 'Объём работ',
    bathrooms: 'Санузлы'
  };
  const DISPLAYS = {
    object: { new: 'Новостройка', old: 'Вторичное жильё' },
    repair: { standard: 'Под ключ', capital: 'Капитальный', designer: 'Дизайнерский' },
    materials: { all: 'Работы и все материалы', rough: 'Работы и черновые материалы', work: 'Только работы' }
  };
  const money = new Intl.NumberFormat('ru-RU');
  const priceText = number => money.format(number) + ' ₽';

  function validName(value) {
    const name = value.trim();
    return name.length >= 2 && name.length <= 80 && /^[\p{L}\p{M}][\p{L}\p{M} .''\-]*$/u.test(name) && /\p{L}.*\p{L}/u.test(name);
  }

  function normalizePhone(value) {
    const raw = value.trim();
    if (!/^\+?[\d\s().-]+$/.test(raw)) return '';
    let digits = raw.replace(/\D/g, '');
    if (raw.startsWith('+') && (digits.length !== 11 || digits[0] !== '7')) return '';
    if (digits.length === 11 && /^[78]/.test(digits)) digits = digits.slice(1);
    return /^[3489]\d{9}$/.test(digits) ? '+7' + digits : '';
  }

  function initialize(card) {
    if (card.dataset.ahcReady === 'true') return;
    const initial = card.querySelector('.ahc-form');
    const contact = card.querySelector('.ahc-contact');
    const result = card.querySelector('.ahc-result');
    const area = initial?.querySelector('input[type="number"][name="area"]');
    const range = initial?.querySelector('input[type="range"][data-area-range]');
    const name = contact?.querySelector('#ahc-name');
    const phone = contact?.querySelector('#ahc-phone');
    const price = result?.querySelector('[data-ahc-price]');
    const summary = result?.querySelector('[data-ahc-summary]');
    const status = result?.querySelector('[data-ahc-status]');
    const nextButton = initial?.querySelector('[data-ahc-next]');
    const calculateButton = contact?.querySelector('[data-ahc-calculate]');
    if (!initial || !contact || !result || !area || !range || !name || !phone || !price || !summary || !status || !nextButton || !calculateButton) return;
    card.dataset.ahcReady = 'true';

    let params = null;
    let details = [];
    // Do not use native forms or submit handlers: legacy code submits all forms.
    // These controls only handle direct clicks and local keyboard interaction.
    name.required = true;
    phone.required = true;
    const defaults = [...initial.querySelectorAll('input,select')].map(control => ({
      control, value: control.value, checked: control.checked
    }));

    function reportControls(region) {
      for (const control of region.querySelectorAll('input,select')) {
        if (control.disabled || control.type === 'hidden' || control.type === 'range') continue;
        if (!control.reportValidity()) return false;
      }
      return true;
    }

    function clearContacts() {
      name.value = '';
      phone.value = '';
      name.setCustomValidity('');
      phone.setCustomValidity('');
      name.removeAttribute('aria-invalid');
      phone.removeAttribute('aria-invalid');
    }

    function show(region, moveFocus = true) {
      for (const section of [initial, contact, result]) section.hidden = section !== region;
      if (!moveFocus) return;
      const heading = region.querySelector('[data-ahc-heading],h2,h3,h4');
      const target = heading || region.querySelector('input:not([type="hidden"]),select,button');
      if (target) {
        if (heading) target.setAttribute('tabindex', '-1');
        target.focus();
      }
    }

    function paintRange() {
      const min = Number(range.min), max = Number(range.max);
      const percent = max > min ? Math.max(0, Math.min(100, (Number(range.value) - min) / (max - min) * 100)) : 0;
      range.style.setProperty('--ahc-fill', percent + '%');
    }
    function updateRange() {
      if (area.value !== '' && area.validity.valid) range.value = area.value;
      paintRange();
    }
    area.addEventListener('input', updateRange);
    area.addEventListener('change', updateRange);
    function syncRange() { area.value = range.value; paintRange(); }
    range.addEventListener('input', syncRange);
    range.addEventListener('change', syncRange);

    function label(control) {
      return control.dataset.label || LABELS[control.name] || control.name;
    }
    function displayValue(control) {
      if (control.name === 'area') return control.value + ' м²';
      if (control.tagName === 'SELECT') return control.selectedOptions[0]?.textContent.trim() || control.value;
      return control.dataset.display || DISPLAYS[control.name]?.[control.value] || control.value;
    }
    function collect() {
      const values = {};
      const rows = [];
      const seen = new Set();
      for (const control of initial.querySelectorAll('input[name],select[name]')) {
        if (control.disabled || !control.name || control.type === 'range' || control.type === 'submit' || control.type === 'button') continue;
        if (['radio','checkbox'].includes(control.type) && !control.checked) continue;
        if (!control.value || seen.has(control.name)) continue;
        seen.add(control.name);
        values[control.name] = control.value;
        rows.push([label(control), displayValue(control)]);
      }
      return { values, rows };
    }
    function renderSummary(rows) {
      const target = summary.tagName === 'DL' ? summary : document.createElement('dl');
      target.replaceChildren();
      if (target !== summary) {
        target.className = 'ahc-summary-list';
        summary.replaceChildren(target);
      }
      for (const [title, value] of rows) {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const definition = document.createElement('dd');
        term.textContent = title;
        definition.textContent = value;
        row.append(term, definition);
        target.append(row);
      }
    }
    function quote(values) {
      let [low, high] = RATES[values.repair] || RATES.standard;
      const factor = MATERIALS[values.materials] || 1;
      if (values.object === 'old') { low += 3000; high += 3000; }
      const squareMeters = Number(values.area);
      return [low, high].map(rate => Math.round(rate * factor * squareMeters / 10000) * 10000);
    }

    function next(event) {
      event?.preventDefault();
      if (!reportControls(initial) || !Number.isFinite(Number(area.value)) || Number(area.value) <= 0) return;
      const { values, rows } = collect();
      params = values;
      details = rows;
      clearContacts();
      show(contact);
    }
    nextButton.addEventListener('click', next);
    area.addEventListener('keydown', event => { if (event.key === 'Enter') next(event); });

    function validateContact(input, validateEmpty = false) {
      const pass = input === name ? validName(input.value) : !!normalizePhone(input.value);
      const invalid = !pass && (validateEmpty || !!input.value.trim());
      const error = input === name ? 'Введите имя — не менее двух букв.' : 'Введите корректный номер России: 10 цифр, либо 11 цифр с +7 / 8.';
      input.setCustomValidity(invalid ? error : '');
      input.setAttribute('aria-invalid', String(invalid));
      return pass;
    }
    for (const field of [name, phone]) {
      field.addEventListener('input', () => validateContact(field));
      field.addEventListener('blur', () => validateContact(field));
    }

    function calculate(event) {
      event?.preventDefault();
      if (!params) { clearContacts(); show(initial); return; }
      const valid = [name, phone].map(field => validateContact(field, true)).every(Boolean);
      if (!reportControls(contact) || !valid) return;
      const [low, high] = quote(params);
      clearContacts();
      price.textContent = priceText(low) + ' — ' + priceText(high);
      renderSummary(details);
      status.textContent = 'Демонстрационная форма. Контактные данные не переданы и не сохранены.';
      show(result);
    }
    calculateButton.addEventListener('click', calculate);
    for (const field of [name, phone]) {
      field.addEventListener('keydown', event => { if (event.key === 'Enter') calculate(event); });
    }

    function edit(event) {
      event?.preventDefault();
      clearContacts();
      show(initial);
    }
    for (const button of card.querySelectorAll('[data-ahc-back],[data-ahc-edit]')) {
      button.addEventListener('click', edit);
    }
    card.querySelector('[data-ahc-reset]')?.addEventListener('click', event => {
      event.preventDefault();
      for (const { control, value, checked } of defaults) {
        control.value = value;
        if (control.type === 'checkbox' || control.type === 'radio') control.checked = checked;
      }
      updateRange();
      clearContacts();
      params = null;
      details = [];
      price.textContent = '';
      summary.replaceChildren();
      status.textContent = '';
      show(initial);
    });
    card.querySelector('[data-ahc-consult]')?.addEventListener('click', event => {
      event.preventDefault();
      status.textContent = 'Демонстрационная заявка оформлена. Данные не отправлены: приём заявок пока не подключён.';
    });
    show(initial, false);
    updateRange();
  }

  function start() { document.querySelectorAll('.ahc-card').forEach(initialize); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
