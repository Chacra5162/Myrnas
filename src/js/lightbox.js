export function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const items = document.querySelectorAll('.gallery-item[data-lightbox]');
  const content = lightbox.querySelector('.lightbox-content');
  const buttons = lightbox.querySelectorAll('button');
  const closeBtn = buttons[0];
  const prevBtn = buttons[1];
  const nextBtn = buttons[2];
  const counter = lightbox.querySelector('[aria-live="polite"]');

  let current = 0;
  let triggerEl = null;

  function show(index) {
    current = index;
    const item = items[index];
    const src = item.getAttribute('data-lightbox');

    if (src) {
      content.innerHTML = `<img class="max-w-[90vw] max-h-[85vh] object-contain" src="${src}" alt="Gallery image ${index + 1}">`;
    } else {
      content.innerHTML = '<div class="w-[60vw] max-w-[600px] aspect-[4/3] bg-[#2D2D2D] flex items-center justify-center text-[#6B6B6B] text-[13px] tracking-[2px] uppercase">Photo coming soon</div>';
    }

    if (counter) counter.textContent = `${index + 1} / ${items.length}`;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function hide() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (triggerEl) triggerEl.focus();
  }

  function prev() { show(current <= 0 ? items.length - 1 : current - 1); }
  function next() { show(current >= items.length - 1 ? 0 : current + 1); }

  items.forEach((item, i) => {
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `View image ${i + 1} in lightbox`);

    item.addEventListener('click', () => { triggerEl = item; show(i); });
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerEl = item; show(i); }
    });
  });

  closeBtn.addEventListener('click', hide);
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) hide(); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') hide();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });

  lightbox.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !lightbox.classList.contains('active')) return;
    const focusable = lightbox.querySelectorAll('button');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}
