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
const languageSelect = document.querySelector('#languageSelect');

function setLanguage(language) {
  currentLanguage = language === 'fr' ? 'fr' : 'en';
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-en][data-fr]').forEach(el => {
    const value = el.dataset[currentLanguage];
    if (value !== undefined) el.textContent = value;
  });

  const placeholders = currentLanguage === 'fr'
    ? {name:'Votre nom', email:'Votre courriel', phone:'Votre numéro de téléphone', message:'Parlez-nous de votre propriété ou de vos besoins locatifs...'}
    : {name:'Your name', email:'Your email', phone:'Your phone number', message:'Tell us about your property or rental needs...'};
  const nameField = document.querySelector('#name');
  const emailField = document.querySelector('#email');
  const phoneField = document.querySelector('#phone');
  const messageField = document.querySelector('#message');
  if (nameField) nameField.placeholder = placeholders.name;
  if (emailField) emailField.placeholder = placeholders.email;
  if (phoneField) phoneField.placeholder = placeholders.phone;
  if (messageField) messageField.placeholder = placeholders.message;

  if (languageSelect) languageSelect.value = currentLanguage;
}

languageSelect?.addEventListener('change', event => setLanguage(event.target.value));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent('Website inquiry — Trusti Property Management');
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\nHow can we help?\n${data.get('message') || 'Not provided'}`
  );
  document.querySelector('#formNote').textContent = currentLanguage === 'fr'
    ? 'Votre application de courriel va s’ouvrir avec votre demande.'
    : 'Your email app will open with your inquiry ready to send.';
  window.location.href = `mailto:info@trustipm.com?subject=${subject}&body=${body}`;
});
