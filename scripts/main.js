import {
  CONTACT_CONFIG,
  DEFAULT_CONTACT_MESSAGE,
  FEATURED_CASES,
  SERVICES,
  PROCESS_STEPS,
  DIAGNOSTIC_TOPICS,
  buildWhatsAppUrl,
  buildEmailComposeUrl,
} from './data/portfolio-data.js';
import { createCaseModal } from './modules/case-modal.js';
import {
  initMobileNav,
  initRevealObserver,
  initDiagnosticSelector,
  showToast,
} from './modules/ui-interactions.js';

const SERVICE_ICONS = {
  menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><path d="M14 14h3v3h-3zM20 14v.01M14 20h7M20 17v3"></path></svg>',
  web: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
  stamp: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"></path></svg>',
  pos: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
};

function renderServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  SERVICES.forEach((service, index) => {
    const card = document.createElement('article');
    card.className = `sticker-card ${service.colorClass} reveal`;
    card.style.setProperty('--delay', `${index * 0.06}s`);
    card.innerHTML = `
      <span class="sticker-badge">${SERVICE_ICONS[service.iconKey] || ''}</span>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
    `;
    grid.appendChild(card);
  });
}

function renderCases(onOpenCase) {
  const stack = document.getElementById('cases-stack');
  if (!stack) return;

  FEATURED_CASES.forEach((project, index) => {
    const folder = document.createElement('article');
    folder.className = `folder-card ${project.accentClass} reveal`;
    folder.style.setProperty('--delay', `${index * 0.08}s`);

    const paletteHtml = project.palette
      .map((hex) => `<span class="palette-dot" style="background:${hex}" title="${hex}"></span>`)
      .join('');

    const tagsHtml = project.tags
      .map((tag) => `<span class="folder-tag">${tag}</span>`)
      .join('');

    folder.innerHTML = `
      <span class="folder-tab">${project.folderLabel}</span>
      <div class="folder-body">
        <div class="folder-media">
          <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" />
        </div>
        <div class="folder-info">
          <div class="folder-meta">
            <span class="folder-category">${project.category}</span>
            <div class="palette-dots" aria-label="Paleta de color">${paletteHtml}</div>
          </div>
          <h3 class="folder-title">${project.title}</h3>
          <p class="folder-summary">${project.summary}</p>
          <div class="folder-tags">${tagsHtml}</div>
          <div class="folder-actions">
            <button type="button" class="btn btn-ink btn-sm" data-open-case="${project.id}">
              Abrir expediente
            </button>
            <a
              class="btn btn-paper btn-sm"
              href="${project.liveUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Probar demo ↗
            </a>
          </div>
        </div>
      </div>
    `;

    const openBtn = folder.querySelector('[data-open-case]');
    openBtn.addEventListener('click', () => onOpenCase(project.id, openBtn));

    stack.appendChild(folder);
  });
}

function renderProcess() {
  const grid = document.getElementById('process-grid');
  if (!grid) return;

  PROCESS_STEPS.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'process-card reveal';
    card.style.setProperty('--delay', `${index * 0.07}s`);
    card.innerHTML = `
      <span class="process-num">${item.step}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    `;
    grid.appendChild(card);
  });
}

function copyEmailQuietly(email) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(email).then(() => true).catch(() => false);
  }
  try {
    const temp = document.createElement('textarea');
    temp.value = email;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return Promise.resolve(ok);
  } catch {
    return Promise.resolve(false);
  }
}

function hydrateContactLinks() {
  const waUrl = buildWhatsAppUrl(DEFAULT_CONTACT_MESSAGE);
  const mailUrl = buildEmailComposeUrl('Consulta desde tu portafolio', DEFAULT_CONTACT_MESSAGE);

  document.querySelectorAll('[data-wa-link]').forEach((link) => {
    link.href = waUrl;
  });
  document.querySelectorAll('[data-ig-link]').forEach((link) => {
    link.href = CONTACT_CONFIG.instagramUrl;
  });
  document.querySelectorAll('[data-mail-link]').forEach((link) => {
    link.href = mailUrl;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    link.addEventListener('click', () => {
      copyEmailQuietly(CONTACT_CONFIG.email).then((copied) => {
        showToast(copied ? 'Abriendo correo · dirección copiada' : 'Abriendo correo...');
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const modal = createCaseModal(FEATURED_CASES);

  renderServices();
  renderCases(modal.openById);
  renderProcess();
  hydrateContactLinks();

  initMobileNav();
  initDiagnosticSelector(DIAGNOSTIC_TOPICS, DEFAULT_CONTACT_MESSAGE);
  initRevealObserver();
});
