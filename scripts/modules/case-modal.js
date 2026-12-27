import { buildWhatsAppUrl } from '../data/portfolio-data.js';

export function createCaseModal(cases) {
  const backdrop = document.getElementById('case-modal');
  const closeBtn = document.getElementById('modal-close');
  const imgEl = document.getElementById('modal-case-img');
  const categoryEl = document.getElementById('modal-case-category');
  const paletteEl = document.getElementById('modal-case-palette');
  const titleEl = document.getElementById('modal-case-title');
  const locationEl = document.getElementById('modal-case-location');
  const problemEl = document.getElementById('modal-case-problem');
  const solutionEl = document.getElementById('modal-case-solution');
  const deliverablesEl = document.getElementById('modal-case-deliverables');
  const liveLinkEl = document.getElementById('modal-live-link');
  const waLinkEl = document.getElementById('modal-wa-link');

  if (!backdrop || !closeBtn) {
    return { openById: () => {} };
  }

  let lastTrigger = null;

  function renderPalette(colors = []) {
    if (!paletteEl) return;
    paletteEl.innerHTML = colors
      .map((hex) => `<span class="palette-dot" style="background:${hex}" title="${hex}"></span>`)
      .join('');
  }

  function renderDeliverables(items) {
    deliverablesEl.innerHTML = '';
    items.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      deliverablesEl.appendChild(li);
    });
  }

  function openById(caseId, triggerEl = null) {
    const project = cases.find((item) => item.id === caseId);
    if (!project) return;

    lastTrigger = triggerEl;
    imgEl.src = project.image;
    imgEl.alt = project.imageAlt;
    categoryEl.textContent = project.category;
    renderPalette(project.palette);
    titleEl.textContent = project.title;
    locationEl.textContent = project.location;
    problemEl.textContent = project.problem;
    solutionEl.textContent = project.solution;
    renderDeliverables(project.deliverables);

    liveLinkEl.href = project.liveUrl;
    waLinkEl.href = buildWhatsAppUrl(project.whatsappMessage);

    backdrop.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  }

  function close() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  closeBtn.addEventListener('click', close);

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) {
      close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !backdrop.hidden) {
      close();
    }
  });

  return { openById };
}
