/* Artson demonstration website — no external lead submissions. */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const getControlledElement = (button, fallback) => {
    const id = button.getAttribute('aria-controls');
    return (id && document.getElementById(id)) || fallback || null;
  };

  const menuToggle = $('[data-menu-toggle]');
  const nav = menuToggle && getControlledElement(menuToggle, $('.nav'));
  const desktop = window.matchMedia('(min-width: 901px)');

  const menuOpen = () => menuToggle?.getAttribute('aria-expanded') === 'true';
  function setMenu(open) {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    nav.classList.toggle('open', open);
    nav.hidden = !desktop.matches && !open;
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  const dropdowns = $$('[data-dropdown-toggle]').map(button => {
    const wrapper = button.closest('.nav-dropdown') || button.parentElement;
    const menu = getControlledElement(button, $('.nav-dropdown-menu, .dropdown-menu, [data-dropdown-menu]', wrapper));
    return { button, wrapper, menu };
  }).filter(item => item.menu);

  function setDropdown(item, open) {
    item.button.setAttribute('aria-expanded', String(open));
    item.menu.hidden = !open;
    item.wrapper.classList.toggle('is-open', open);
    item.wrapper.classList.toggle('open', open);
  }
  function closeDropdowns(except = null) {
    dropdowns.forEach(item => { if (item !== except) setDropdown(item, false); });
  }

  dropdowns.forEach(item => {
    const { button, wrapper } = item;
    setDropdown(item, false);
    button.addEventListener('click', event => {
      event.preventDefault();
      const open = button.getAttribute('aria-expanded') !== 'true';
      closeDropdowns(item);
      setDropdown(item, open);
    });
    button.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        closeDropdowns(item);
        setDropdown(item, true);
        $('a, button', item.menu)?.focus();
      }
    });
    wrapper.addEventListener('focusout', event => {
      if (event.relatedTarget && !wrapper.contains(event.relatedTarget)) setDropdown(item, false);
    });
  });

  if (menuToggle && nav) {
    setMenu(false);
    menuToggle.addEventListener('click', () => {
      const open = !menuOpen();
      setMenu(open);
      if (!open) closeDropdowns();
    });
    $$('a[href]', nav).forEach(link => link.addEventListener('click', () => {
      if (link.hasAttribute('data-dropdown-toggle')) return;
      closeDropdowns();
      setMenu(false);
    }));
    desktop.addEventListener('change', () => {
      closeDropdowns();
      setMenu(false);
    });
  }

  document.addEventListener('click', event => {
    dropdowns.forEach(item => {
      if (!item.wrapper.contains(event.target)) setDropdown(item, false);
    });
    if (menuOpen() && !nav?.contains(event.target) && !menuToggle?.contains(event.target)) setMenu(false);
  });

  // Gallery controls use thumbnail metadata instead of remote/shared state.
  const modal = $('[data-gallery-modal]');
  const modalImage = modal && $('[data-modal-image], .modal-image, img', modal);
  const modalCounter = modal && $('[data-modal-count], [data-gallery-count]', modal);
  const modalCaption = modal && $('[data-modal-caption]', modal);
  let activeGallery = null;
  let beforeModal = null;

  function modalVisible() {
    return Boolean(modal && (modal instanceof HTMLDialogElement ? modal.open : !modal.hidden));
  }

  function setModalImage(gallery) {
    if (!modalImage) return;
    const item = gallery.photos[gallery.index];
    modalImage.src = item.src;
    modalImage.alt = item.alt;
    if (modalCaption) modalCaption.textContent = item.label || item.alt;
    if (modalCounter) modalCounter.textContent = `${gallery.index + 1} / ${gallery.photos.length}`;
    $$('[data-modal-prev], [data-modal-next]', modal).forEach(button => { button.disabled = gallery.photos.length < 2; });
  }

  function openModal(gallery, trigger) {
    if (!modal || !modalImage) return;
    activeGallery = gallery;
    beforeModal = trigger;
    setModalImage(gallery);
    modal.hidden = false;
    if (modal instanceof HTMLDialogElement) {
      if (!modal.open) modal.showModal();
    } else {
      modal.classList.add('is-open');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('role', 'dialog');
    }
    document.body.classList.add('modal-open');
    $('[data-modal-close]', modal)?.focus();
  }

  function closeModal() {
    if (!modal || !modalVisible()) return;
    if (modal instanceof HTMLDialogElement) modal.close();
    else {
      modal.hidden = true;
      modal.classList.remove('is-open');
      modal.removeAttribute('aria-modal');
      resetModal();
    }
  }

  function resetModal() {
    document.body.classList.remove('modal-open');
    activeGallery = null;
    if (beforeModal?.isConnected) beforeModal.focus();
    beforeModal = null;
  }

  $$('.project-card').forEach(card => {
    const image = $('[data-project-main]', card);
    const thumbnailButtons = $$('[data-photo-src]', card);
    if (!image || !thumbnailButtons.length) return;
    const photos = thumbnailButtons.map(button => {
      const thumbnail = $('img', button);
      return {
        src: button.dataset.photoSrc,
        alt: button.dataset.photoAlt || thumbnail?.alt || image.alt || 'Интерьер и этапы ремонта',
        label: button.dataset.photoLabel || button.dataset.phase || '',
        button
      };
    }).filter(photo => photo.src);
    if (!photos.length) return;
    const gallery = { card, photos, index: Math.max(0, photos.findIndex(photo => photo.button.getAttribute('aria-pressed') === 'true' || photo.button.classList.contains('is-active'))) };
    const caption = $('[data-project-caption], [data-phase-label]', card);
    const count = $('[data-project-count], [data-photo-count]', card);

    function select(index) {
      const length = gallery.photos.length;
      gallery.index = (index + length) % length;
      const photo = gallery.photos[gallery.index];
      image.src = photo.src;
      image.alt = photo.alt;
      gallery.photos.forEach((entry, position) => {
        const selected = gallery.index === position;
        entry.button.classList.toggle('is-active', selected);
        entry.button.classList.toggle('active', selected);
        entry.button.setAttribute('aria-pressed', String(selected));
      });
      if (caption && photo.label) caption.textContent = photo.label;
      if (count) count.textContent = `${gallery.index + 1} / ${length}`;
      if (activeGallery === gallery && modalVisible()) setModalImage(gallery);
    }
    gallery.select = select;
    gallery.prev = () => select(gallery.index - 1);
    gallery.next = () => select(gallery.index + 1);
    photos.forEach((photo, position) => {
      photo.button.addEventListener('click', event => {
        event.preventDefault();
        select(position);
      });
      photo.button.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          select(position + (event.key === 'ArrowLeft' ? -1 : 1));
          photos[gallery.index].button.focus();
        }
      });
      photo.button.setAttribute('aria-label', photo.label ? `Показать: ${photo.label}` : `Показать фото ${position + 1}`);
    });
    $$('[data-prev], [data-next]', card).forEach(button => {
      button.disabled = photos.length < 2;
      button.addEventListener('click', event => {
        event.preventDefault();
        if (button.hasAttribute('data-prev')) gallery.prev();
        else gallery.next();
      });
    });
    $$('[data-gallery-open]', card).forEach(button => button.addEventListener('click', event => {
      event.preventDefault();
      openModal(gallery, button);
    }));
    select(gallery.index);
  });

  if (modal) {
    if (!(modal instanceof HTMLDialogElement)) modal.hidden = true;
    $$('[data-modal-close]', modal).forEach(button => button.addEventListener('click', closeModal));
    $$('[data-modal-prev]', modal).forEach(button => button.addEventListener('click', () => activeGallery?.prev()));
    $$('[data-modal-next]', modal).forEach(button => button.addEventListener('click', () => activeGallery?.next()));
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    modal.addEventListener('close', resetModal);
    modal.addEventListener('cancel', event => { event.preventDefault(); closeModal(); });
  }

  document.addEventListener('keydown', event => {
    if (modalVisible()) {
      if (event.key === 'Escape') { event.preventDefault(); closeModal(); return; }
      if (event.key === 'ArrowLeft') { event.preventDefault(); activeGallery?.prev(); }
      if (event.key === 'ArrowRight') { event.preventDefault(); activeGallery?.next(); }
      if (event.key === 'Tab' && !(modal instanceof HTMLDialogElement)) {
        const focusables = $$('button:not([disabled]), a[href], input, [tabindex="0"]', modal).filter(element => !element.hidden && element.getClientRects().length);
        if (!focusables.length) return;
        if (event.shiftKey && document.activeElement === focusables[0]) { event.preventDefault(); focusables.at(-1).focus(); }
        else if (!event.shiftKey && document.activeElement === focusables.at(-1)) { event.preventDefault(); focusables[0].focus(); }
      }
      return;
    }
    if (event.key === 'Escape') {
      const openDropdown = dropdowns.find(item => item.button.getAttribute('aria-expanded') === 'true');
      if (openDropdown) {
        setDropdown(openDropdown, false);
        openDropdown.button.focus();
      } else if (menuOpen()) {
        setMenu(false);
        menuToggle?.focus();
      }
    }
  });

  // Local-only estimate demo: never persist submitted values nor contact real recipients.
  $$('.estimate-form').forEach(form => {
    const area = $('[name="area"]', form) || $('[data-area-input]', form);
    const areaRange = $('input[type="range"]', form);
    const areaOutput = $('[data-area-output]', form);
    const priceOutput = $('[data-price-output]', form.closest('.estimator') || form);
    const object = $('[name="object"]', form);
    const level = $('[name="level"]', form);
    const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
    function showPrice() {
      if (!priceOutput) return;
      const squareMetres = Number((area || areaRange)?.value);
      if (!Number.isFinite(squareMetres) || squareMetres <= 0) {
        priceOutput.textContent = '—';
        return;
      }
      const isDesign = level?.value === 'design';
      const isSecondary = object?.value === 'secondary';
      if (isDesign && isSecondary) {
        priceOutput.textContent = 'По индивидуальной смете';
        return;
      }
      const rates = isDesign ? [35000, 50000] : isSecondary ? [22000, 37000] : [20000, 35000];
      priceOutput.textContent = `${money.format(squareMetres * rates[0])} – ${money.format(squareMetres * rates[1])} ₽`;
    }
    function showArea(input = area || areaRange) {
      if (!input) { showPrice(); return; }
      if (area && areaRange && area !== areaRange) {
        if (input === area && area.value) areaRange.value = area.value;
        if (input === areaRange) area.value = areaRange.value;
      }
      if (areaOutput) areaOutput.textContent = `${input.value || '—'} м²`;
      showPrice();
    }
    [...new Set([area, areaRange].filter(Boolean))].forEach(input => input.addEventListener('input', () => showArea(input)));
    [object, level].filter(Boolean).forEach(input => input.addEventListener('change', showPrice));
    showArea();

    let status = $('[data-form-status]', form);
    if (!status) {
      status = document.createElement('p');
      status.setAttribute('data-form-status', '');
      status.className = 'form-status notice';
      status.hidden = true;
      form.append(status);
    }
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');

    const phone = $('input[type="tel"]', form);
    if (phone) {
      phone.addEventListener('input', () => { phone.setCustomValidity(''); });
      phone.addEventListener('blur', () => {
        const digits = phone.value.replace(/\D/g, '');
        if (phone.value.trim() && (digits.length < 10 || digits.length > 15)) phone.setCustomValidity('Укажите телефон целиком, включая код региона.');
        else phone.setCustomValidity('');
      });
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (phone) {
        const digits = phone.value.replace(/\D/g, '');
        if (phone.value.trim() && (digits.length < 10 || digits.length > 15)) phone.setCustomValidity('Укажите телефон целиком, включая код региона.');
        else phone.setCustomValidity('');
      }
      if (!form.checkValidity()) { form.reportValidity(); return; }
      status.textContent = 'Демонстрация формы завершена. Данные не сохранены и не отправлены: этот шаблон не подключён к сервису заявок.';
      status.hidden = false;
      status.classList.add('is-success');
      status.setAttribute('tabindex', '-1');
      form.reset();
      showArea();
      status.focus();
    });
  });
})();
