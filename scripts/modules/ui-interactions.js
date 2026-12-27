import { buildWhatsAppUrl } from '../data/portfolio-data.js';

let toastTimer = null;

export function showToast(message) {
  const toastEl = document.getElementById('app-toast');
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.hidden = false;

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

export function initMobileNav() {
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  function setOpen(isOpen) {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    drawer.hidden = !isOpen;
  }

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

export function initRevealObserver() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

export function initDiagnosticSelector(topics, defaultMessage) {
  const chipsContainer = document.getElementById('topic-chips');
  const previewEl = document.getElementById('diagnostic-preview');
  const ctaEl = document.getElementById('diagnostic-cta');

  if (!chipsContainer || !previewEl || !ctaEl || !topics.length) return;

  let activeId = null;

  function renderMessage() {
    const selected = topics.find((item) => item.id === activeId);
    const message = selected ? selected.message : defaultMessage;

    previewEl.textContent = `“${message}”`;
    ctaEl.href = buildWhatsAppUrl(message);

    chipsContainer.querySelectorAll('.topic-chip').forEach((btn) => {
      const isSelected = btn.dataset.topicId === activeId;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });
  }

  topics.forEach((topic) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'topic-chip';
    btn.dataset.topicId = topic.id;
    btn.textContent = topic.label;
    btn.addEventListener('click', () => {
      activeId = activeId === topic.id ? null : topic.id;
      renderMessage();
    });
    chipsContainer.appendChild(btn);
  });

  renderMessage();
}
