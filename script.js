const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

let currentLanguage = 'en';
const languageButton = document.querySelector('.language-toggle');
languageButton?.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-en][data-fr]').forEach(el => {
    const value = el.dataset[currentLanguage];
    if (value) el.textContent = value;
  });
  languageButton.querySelectorAll('span').forEach((span, index) => {
    span.classList.toggle('active', (currentLanguage === 'en' && index === 0) || (currentLanguage === 'fr' && index === 1));
  });
  const placeholders = currentLanguage === 'fr'
    ? {name:'Votre nom', email:'Votre courriel', phone:'Votre numéro de téléphone', message:'Parlez-nous de votre propriété ou de vos besoins locatifs...'}
    : {name:'Your name', email:'Your email', phone:'Your phone number', message:'Tell us about your property or rental needs...'};
  document.querySelector('#name').placeholder = placeholders.name;
  document.querySelector('#email').placeholder = placeholders.email;
  document.querySelector('#phone').placeholder = placeholders.phone;
  document.querySelector('#message').placeholder = placeholders.message;
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();
const formNote = document.querySelector('#formNote');
if (formNote) formNote.hidden = true;

document.querySelector('#contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent('Website inquiry — Trusti Property Management');
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\nHow can we help?\n${data.get('message') || 'Not provided'}`
  );
  const note = document.querySelector('#formNote');
  if (note) {
    note.hidden = false;
    note.textContent = currentLanguage === 'fr'
      ? 'Votre application de courriel va s’ouvrir avec votre demande.'
      : 'Your email app will open with your inquiry ready to send.';
  }
  window.location.href = `mailto:info@trustipm.com?subject=${subject}&body=${body}`;
});
