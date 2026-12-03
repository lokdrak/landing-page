export function initMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealNodes = document.querySelectorAll('[data-reveal]');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  requestAnimationFrame(() => {
    document.querySelectorAll('.panel-hero [data-reveal]').forEach((el) => {
      el.classList.add('is-visible');
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -36px 0px' },
  );

  revealNodes.forEach((el) => {
    if (!el.closest('.panel-hero')) {
      observer.observe(el);
    }
  });
}
