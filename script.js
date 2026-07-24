const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 20);
});

toggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const email = String(data.get('email') || '').trim();
  const service = String(data.get('service') || '').trim();
  const message = String(data.get('message') || '').trim();

  if (!name || (!phone && !email) || !message) {
    status.textContent = 'Bitte Name, Nachricht und mindestens eine Kontaktmöglichkeit angeben.';
    status.style.color = '#b52d2d';
    return;
  }

  const subject = encodeURIComponent(`Projektanfrage von ${name} – ${service || 'Allgemein'}`);
  const body = encodeURIComponent(
    `Name: ${name}\nTelefon: ${phone}\nE-Mail: ${email}\nLeistung: ${service}\n\nNachricht:\n${message}`
  );
  window.location.href = `mailto:info@nole-design.de?subject=${subject}&body=${body}`;
  status.textContent = 'Ihr E-Mail-Programm wird geöffnet. Alternativ können Sie uns direkt anrufen.';
  status.style.color = '#287a4b';
});

document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});
