// Knowledge Foundation — shared interactivity

document.addEventListener('DOMContentLoaded', () => {
  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  /* Mobile dropdown accordion (tap to expand on small screens) */
  document.querySelectorAll('.nav-item').forEach((item) => {
    const link = item.querySelector('.nav-link');
    const dropdown = item.querySelector('.dropdown');
    if (!dropdown) return;
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.nav-item.open').forEach((i) => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      }
    });
  });

  /* Close mobile nav when a leaf link is clicked */
  document.querySelectorAll('.nav-links a:not(.nav-link)').forEach((a) => {
    a.addEventListener('click', () => links && links.classList.remove('open'));
  });

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* Contact form validation */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');

      const setState = (input, ok) => {
        const field = input.closest('.field');
        field.classList.toggle('invalid', !ok);
      };

      const nameOk = name.value.trim().length > 0 && name.value.trim().length <= 30;
      setState(name, nameOk);
      valid = valid && nameOk;

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const emailOk = emailPattern.test(email.value.trim()) && email.value.trim().length <= 30;
      setState(email, emailOk);
      valid = valid && emailOk;

      const messageOk = message.value.trim().length > 0;
      setState(message, messageOk);
      valid = valid && messageOk;

      const successEl = document.getElementById('form-success');

      if (valid) {
        form.reset();
        if (successEl) {
          successEl.style.display = 'block';
          setTimeout(() => { successEl.style.display = 'none'; }, 5000);
        }
      }
    });
  }
});
