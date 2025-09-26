document.addEventListener('DOMContentLoaded', function () {
  
  const openBtns = document.querySelectorAll('#open-register, #open-register-2');
  const modal = document.getElementById('register-modal');
  const closeBtn = document.getElementById('close-modal');
  const cancelBtn = document.getElementById('cancel-modal');
  const form = document.getElementById('register-form');
  const thanks = document.getElementById('thanks');
  const thanksClose = document.getElementById('thanks-close');
  const firstInput = document.getElementById('input-name');

  let lastFocused;

  function openModal() {
    lastFocused = document.activeElement;
    modal.setAttribute('aria-hidden', 'false');
  
    setTimeout(() => firstInput.focus(), 100);
    document.addEventListener('keydown', onKeyDown);
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    thanks.hidden = true;
    form.hidden = false;
    form.reset();
    if (lastFocused) lastFocused.focus();
    document.removeEventListener('keydown', onKeyDown);
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') closeModal();
  }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  // Simple form handling (client-side demo)
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // show thanks message (no backend)
    form.hidden = true;
    thanks.hidden = false;
    thanksClose.focus();
    // you could send data to an API here if desired
  });

  thanksClose.addEventListener('click', closeModal);

  // Close modal if backdrop clicked
  document.getElementById('modal-backdrop').addEventListener('click', closeModal);

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(r => io.observe(r));

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const burger = document.getElementById('burger');
const nav = document.querySelector('.header__nav');

burger.addEventListener('click', () => {
  const expanded = burger.getAttribute('aria-expanded') === 'true' || false;
  burger.setAttribute('aria-expanded', !expanded);
  nav.classList.toggle('open');
});

});
