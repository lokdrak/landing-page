import { REAL_CASES, buildWhatsAppUrl } from '../data/solutions.js';

export function initPreviewModal() {
  const modal = document.getElementById('preview-modal');
  const closeBtn = document.getElementById('modal-close');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  const titleEl = document.getElementById('modal-title');
  const imgEl = document.getElementById('modal-img');
  const captionEl = document.getElementById('modal-caption');
  const ctaEl = document.getElementById('modal-cta');

  if (!modal || !closeBtn || !prevBtn || !nextBtn || !titleEl || !imgEl || !captionEl || !ctaEl) {
    return;
  }

  const caseMap = new Map(REAL_CASES.map((item) => [item.id, item]));
  let activeCase = null;
  let activeIndex = 0;
  let lastTrigger = null;

  function renderSlide() {
    if (!activeCase) return;
    const screens = activeCase.screens;
    const current = screens[activeIndex] || screens[0];
    titleEl.textContent = activeCase.title;
    imgEl.src = current.src;
    imgEl.alt = current.alt;
    captionEl.textContent = `${current.label} (${activeIndex + 1}/${screens.length})`;
    ctaEl.href = buildWhatsAppUrl(activeCase.whatsappMessage);
  }

  function openGallery(caseId, screenIndex, trigger) {
    const found = caseMap.get(caseId);
    if (!found) return;
    activeCase = found;
    activeIndex = Math.max(0, Math.min(Number(screenIndex) || 0, found.screens.length - 1));
    lastTrigger = trigger || null;
    renderSlide();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-case-id]');
    if (trigger) {
      openGallery(trigger.dataset.caseId, trigger.dataset.screenIndex, trigger);
    }
  });

  prevBtn.addEventListener('click', () => {
    if (!activeCase) return;
    activeIndex = (activeIndex - 1 + activeCase.screens.length) % activeCase.screens.length;
    renderSlide();
  });

  nextBtn.addEventListener('click', () => {
    if (!activeCase) return;
    activeIndex = (activeIndex + 1) % activeCase.screens.length;
    renderSlide();
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') prevBtn.click();
    if (event.key === 'ArrowRight') nextBtn.click();
  });
}
