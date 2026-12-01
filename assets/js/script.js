'use strict';

const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

sidebarBtn.addEventListener('click', () => {
  sidebar.classList.toggle('active');
  sidebarBtn.setAttribute('aria-expanded', sidebar.classList.contains('active'));
});

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

function showPage(name) {
  const target = document.querySelector(`[data-page="${name}"]`);
  if (!target) return;

  pages.forEach(page => page.classList.toggle('active', page === target));
  navigationLinks.forEach(link => {
    const isActive = link.textContent.trim().toLowerCase() === name ||
      (name === 'experience' && link.textContent.trim().toLowerCase() === 'practice') ||
      (name === 'portfolio' && link.textContent.trim().toLowerCase() === 'clinical work');
    link.classList.toggle('active', isActive);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  target.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
  history.replaceState(null, '', `#${name}`);
}

navigationLinks.forEach(link => {
  link.addEventListener('click', () => showPage(link.getAttribute('aria-controls')));
});

document.querySelectorAll('[data-nav-footer]').forEach(link => {
  link.addEventListener('click', () => showPage(link.dataset.navFooter));
});

const initialPage = location.hash.replace('#', '');
if ([...pages].some(page => page.dataset.page === initialPage)) showPage(initialPage);

document.querySelector('[data-book-appointment]').addEventListener('click', () => showPage('contact'));
document.querySelector('[data-scroll-services]').addEventListener('click', () => {
  document.querySelector('#services').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const modalLayer = document.querySelector('[data-modal-layer]');
const modalBody = document.querySelector('[data-modal-body]');
const modalClose = document.querySelector('[data-modal-close]');
const overlay = document.querySelector('[data-overlay]');
let lastModalTrigger = null;

function openModal(html, trigger) {
  lastModalTrigger = trigger || document.activeElement;
  modalBody.innerHTML = html;
  modalLayer.classList.add('active');
  modalLayer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalClose.focus();
}

function closeModal() {
  modalLayer.classList.remove('active');
  modalLayer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastModalTrigger) lastModalTrigger.focus();
}

modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modalLayer.classList.contains('active')) closeModal();
});

const serviceDescriptions = {
  consultation: 'Professional assessment and consultation to identify the root cause of pain, injury or mobility issues and determine the most suitable treatment plan.',
  rehabilitation: 'Effective physiotherapy care to relieve pain, restore movement and support recovery from injuries, surgeries or chronic conditions.',
  exercise: 'Personalized therapeutic exercise programs designed to improve strength, flexibility, posture and overall physical function.',
  prevention: 'Guidance and physiotherapy techniques that support injury prevention, recovery and long-term physical well-being.'
};

document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    const title = button.closest('.service-card').querySelector('h3').textContent;
    openModal(`<h2 id="modal-title">${title}</h2><p>${serviceDescriptions[button.dataset.service]}</p><button class="btn btn-primary" type="button" data-modal-appointment>Book an Appointment</button>`, button);
  });
});

modalBody.addEventListener('click', event => {
  if (event.target.closest('[data-modal-appointment]')) {
    closeModal();
    showPage('contact');
  }
});

document.querySelectorAll('[data-testimonial]').forEach(card => {
  card.addEventListener('click', () => {
    const quote = card.querySelector(':scope > p').textContent.trim();
    openModal(`<img class="modal-avatar" src="${card.dataset.avatar}" alt=""><h2 id="modal-title">${card.dataset.name}</h2><h3>Patient feedback</h3><p>“${quote}”</p>`, card);
  });
});

const filterItems = document.querySelectorAll('[data-filter-item]');
const filterButtons = document.querySelectorAll('[data-filter-btn]');
const select = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-select-value]');

function filterProjects(value) {
  filterItems.forEach(item => {
    item.classList.toggle('active', value === 'all' || item.dataset.category === value);
  });
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    selectValue.textContent = button.textContent;
    filterProjects(button.textContent.toLowerCase());
  });
});

select.addEventListener('click', () => {
  select.classList.toggle('active');
  select.setAttribute('aria-expanded', select.classList.contains('active'));
});

selectItems.forEach(item => {
  item.addEventListener('click', () => {
    selectValue.textContent = item.textContent;
    select.classList.remove('active');
    select.setAttribute('aria-expanded', 'false');
    filterProjects(item.textContent.toLowerCase());
  });
});

document.querySelectorAll('[data-blog]').forEach(card => {
  card.querySelector('.text-link').addEventListener('click', () => {
    openModal(`
      <p class="section-kicker">${card.dataset.category} · ${card.dataset.date}</p>
      <h2 id="modal-title">${card.dataset.title}</h2>
      <p>${card.dataset.summary}</p>
    `, card);
  });
});

const form = document.querySelector('[data-form]');
const formStatus = document.querySelector('[data-form-status]');

form.addEventListener('submit', event => {
  event.preventDefault();
  const inputs = [...form.querySelectorAll('input, textarea')];
  let valid = true;

  inputs.forEach(input => {
    const isValid = input.checkValidity();
    input.classList.toggle('invalid', !isValid);
    if (!isValid) valid = false;
  });

  if (!valid) {
    formStatus.textContent = 'Please complete all required fields with a valid email address.';
  } else {
    formStatus.textContent = 'Form validation passed. This demo is frontend-only and does not send or store your message.';
    form.reset();
  }
});

form.addEventListener('input', event => {
  if (event.target.matches('input, textarea')) event.target.classList.remove('invalid');
});

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}

const backToTop = document.querySelector('[data-back-top]');
window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500), { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelector('[data-year]').textContent = new Date().getFullYear();
