export function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const success = form.querySelector('.form-success');

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Validate
    let valid = true;
    form.querySelectorAll('[required]').forEach(input => {
      const errEl = input.parentElement.querySelector('.form-error');
      if (!input.value.trim()) {
        if (errEl) errEl.textContent = 'This field is required';
        valid = false;
      } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        if (errEl) errEl.textContent = 'Please enter a valid email';
        valid = false;
      } else {
        if (errEl) errEl.textContent = '';
      }
    });

    if (!valid) return;

    // Show success (no backend yet)
    form.reset();
    if (success) {
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 5000);
    }
  });

  // Clear errors on input
  form.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      const errEl = el.parentElement.querySelector('.form-error');
      if (errEl) errEl.textContent = '';
    });
  });
}
