import { CONTACT_CONFIG, REAL_CASES, buildWhatsAppUrl } from './data/solutions.js';
import { initSolutionStage } from './modules/selector.js';
import { initPreviewModal } from './modules/preview-modal.js';
import { initMotion } from './modules/motion.js';

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('app-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function renderRealCases() {
  const stack = document.getElementById('cases-stack');
  if (!stack) return;

  stack.innerHTML = '';
  REAL_CASES.forEach((item, idx) => {
    const block = document.createElement('article');
    block.className = `case-block ${item.frameClass}`;
    block.dataset.reveal = 'up';
    block.style.setProperty('--reveal-delay', `${idx * 0.06}s`);

    const top = document.createElement('div');
    top.className = 'case-top';

    const info = document.createElement('div');
    const tag = document.createElement('span');
    tag.className = 'case-tag';
    tag.textContent = item.tag;

    const title = document.createElement('h3');
    title.className = 'case-title';
    title.textContent = item.title;

    const hook = document.createElement('p');
    hook.className = 'case-hook';
    hook.textContent = item.hook;

    info.append(tag, title, hook);

    const actions = document.createElement('div');
    actions.className = 'case-actions';

    const galleryBtn = document.createElement('button');
    galleryBtn.type = 'button';
    galleryBtn.className = 'btn btn-outline-light btn-sm';
    galleryBtn.dataset.caseId = item.id;
    galleryBtn.dataset.screenIndex = '0';
    galleryBtn.textContent = 'Ver 3 pantallas';

    const waBtn = document.createElement('a');
    waBtn.className = 'btn btn-ink btn-sm';
    waBtn.href = buildWhatsAppUrl(item.whatsappMessage);
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.textContent = 'Cotizar';

    actions.append(galleryBtn, waBtn);
    top.append(info, actions);

    const screensRow = document.createElement('div');
    screensRow.className = 'case-screens';

    item.screens.forEach((screen, sIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'screen-shot';
      btn.dataset.caseId = item.id;
      btn.dataset.screenIndex = String(sIdx);
      btn.setAttribute('aria-label', `${item.title}: ${screen.label}`);

      const img = document.createElement('img');
      img.src = screen.src;
      img.alt = screen.alt;
      img.loading = 'lazy';
      img.decoding = 'async';

      const cap = document.createElement('span');
      cap.className = 'screen-cap';
      cap.textContent = screen.label;

      btn.append(img, cap);
      screensRow.appendChild(btn);
    });

    block.append(top, screensRow);
    stack.appendChild(block);
  });
}

function wireDirectContacts() {
  const defaultMsg = 'Hola Lokdrak, quiero cotizar una web o sistema a medida para mi negocio.';
  document.querySelectorAll('[data-wa-default]').forEach((el) => {
    el.href = buildWhatsAppUrl(defaultMsg);
  });

  document.querySelectorAll('[data-social-pending]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const network = btn.dataset.socialPending || 'Red social';
      showToast(`${network} pronto disponible · Escríbeme por WhatsApp o correo.`);
    });
  });

  const emailLink = document.getElementById('contact-email');
  if (emailLink) {
    emailLink.href = `mailto:${CONTACT_CONFIG.email}`;
    emailLink.textContent = CONTACT_CONFIG.email;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderRealCases();
  initSolutionStage();
  initPreviewModal();
  wireDirectContacts();
  initMotion();
});
