import { SOLUTION_PIECES, buildWhatsAppUrl } from '../data/solutions.js';

export function initSolutionStage() {
  const tabsEl = document.getElementById('piece-tabs');
  const stageEl = document.getElementById('solution-stage');
  const badgeEl = document.getElementById('stage-badge');
  const titleEl = document.getElementById('stage-title');
  const copyEl = document.getElementById('stage-copy');
  const ctaEl = document.getElementById('stage-cta');

  if (!tabsEl || !stageEl || !badgeEl || !titleEl || !copyEl || !ctaEl) return;

  let flipTimer = null;

  function applyPiece(piece, animate) {
    const updateDom = () => {
      badgeEl.textContent = piece.badge;
      titleEl.textContent = piece.title;
      copyEl.textContent = piece.copy;
      ctaEl.href = buildWhatsAppUrl(piece.prefill);
    };

    tabsEl.querySelectorAll('.piece-tab').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.pieceId === piece.id));
    });

    if (!animate) {
      updateDom();
      return;
    }

    clearTimeout(flipTimer);
    stageEl.classList.add('is-flipping');
    flipTimer = setTimeout(() => {
      updateDom();
      stageEl.classList.remove('is-flipping');
    }, 170);
  }

  tabsEl.innerHTML = '';
  SOLUTION_PIECES.forEach((piece, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'piece-tab';
    btn.dataset.pieceId = piece.id;
    btn.textContent = piece.tab;
    btn.setAttribute('aria-pressed', String(index === 0));
    btn.addEventListener('click', () => applyPiece(piece, true));
    tabsEl.appendChild(btn);
  });

  applyPiece(SOLUTION_PIECES[0], false);
}
