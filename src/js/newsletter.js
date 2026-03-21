export function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  const input = form.querySelector('input[type="email"]');
  const msg = form.parentElement.querySelector('.newsletter-msg');
  const btn = form.querySelector('button');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = input.value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = 'Please enter a valid email address.';
      msg.className = 'newsletter-msg error';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Signing up...';

    // Simulate — replace with real endpoint later
    setTimeout(() => {
      msg.textContent = 'You\'re on the list! Watch your inbox.';
      msg.className = 'newsletter-msg success';
      input.value = '';
      btn.disabled = false;
      btn.textContent = 'Subscribe';
      setTimeout(() => { msg.textContent = ''; msg.className = 'newsletter-msg'; }, 5000);
    }, 800);
  });
}
