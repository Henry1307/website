(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const languageSelect = document.querySelector('#languageSelect');
  const header = document.querySelector('.site-header');

  const isMobile = () => window.matchMedia('(max-width: 760px)').matches;

  function closeMenu({ returnFocus = false } = {}) {
    if (!menuButton || !nav) return;
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
    if (returnFocus) menuButton.focus();
  }

  function openMenu() {
    if (!menuButton || !nav) return;
    nav.classList.add('open');
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    document.body.classList.add('menu-open');
  }

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('click', event => {
    if (!isMobile() || !nav?.classList.contains('open')) return;
    if (header && !header.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) {
      closeMenu({ returnFocus: true });
    }
  });

  window.addEventListener('resize', () => {
    if (!isMobile()) closeMenu();
  }, { passive: true });

  let currentLanguage = 'en';

  function setLanguage(language) {
    currentLanguage = language === 'fr' ? 'fr' : 'en';
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll('[data-en][data-fr]').forEach(element => {
      const value = element.dataset[currentLanguage];
      if (value !== undefined) element.textContent = value;
    });

    const placeholders = currentLanguage === 'fr'
      ? {
          name: 'Votre nom',
          email: 'Votre courriel',
          phone: 'Votre numéro de téléphone',
          message: 'Parlez-nous de votre propriété ou de vos besoins locatifs...'
        }
      : {
          name: 'Your name',
          email: 'Your email',
          phone: 'Your phone number',
          message: 'Tell us about your property or rental needs...'
        };

    const fields = {
      name: document.querySelector('#name'),
      email: document.querySelector('#email'),
      phone: document.querySelector('#phone'),
      message: document.querySelector('#message')
    };
    Object.entries(fields).forEach(([key, field]) => {
      if (field) field.placeholder = placeholders[key];
    });

    const formNote = document.querySelector('#formNote');
    if (formNote) {
      formNote.textContent = currentLanguage === 'fr'
        ? 'Votre application de courriel va s’ouvrir avec votre demande.'
        : 'Your email app will open with your inquiry ready to send.';
    }

    if (languageSelect) languageSelect.value = currentLanguage;
  }

  languageSelect?.addEventListener('change', event => {
    setLanguage(event.target.value);
  });

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add('is-visible'));
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelector('#contactForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = encodeURIComponent(
      currentLanguage === 'fr'
        ? 'Demande depuis le site — Trusti Property Management'
        : 'Website inquiry — Trusti Property Management'
    );
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\nHow can we help?\n${data.get('message') || 'Not provided'}`
    );

    const formNote = document.querySelector('#formNote');
    if (formNote) {
      formNote.textContent = currentLanguage === 'fr'
        ? 'Votre application de courriel va s’ouvrir avec votre demande.'
        : 'Your email app will open with your inquiry ready to send.';
    }
    window.location.href = `mailto:info@trustipm.com?subject=${subject}&body=${body}`;
  });
})();
