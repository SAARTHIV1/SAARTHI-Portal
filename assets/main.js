(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  document.querySelectorAll('[data-newsletter-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const email = form.querySelector('input[type="email"]')?.value.trim();
      const message = form.querySelector('.form-message');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (message) message.textContent = 'Please enter a valid email address.';
        return;
      }
      if (message) message.textContent = 'Thanks! The form is a demo right now. Connect Brevo before collecting real subscribers.';
      form.reset();
    });
  });
})();
