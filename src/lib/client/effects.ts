let revealObserver: IntersectionObserver | null = null;
let progressElement: HTMLElement | null = null;
let listenersBound = false;
let ticking = false;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function updateScrollProgress(): void {
  ticking = false;
  if (!progressElement) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  progressElement.style.setProperty('--scroll-progress', ratio.toFixed(4));
}

function handleScroll(): void {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(updateScrollProgress);
}

function handlePointerMove(event: PointerEvent): void {
  const target =
    event.target instanceof Element ? event.target.closest<HTMLElement>('.project-card') : null;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  target.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

function handleDocumentClick(event: MouseEvent): void {
  const trigger =
    event.target instanceof Element ? event.target.closest<HTMLElement>('[data-print-cv]') : null;
  if (trigger) {
    window.print();
  }
}

function bindGlobalListeners(): void {
  if (listenersBound) return;
  listenersBound = true;

  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('click', handleDocumentClick);

  if (!prefersReducedMotion() && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', handlePointerMove, { passive: true });
  }
}

function initReveals(): void {
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }

  const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (revealNodes.length === 0) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    for (const node of revealNodes) node.classList.add('is-revealed');
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        revealObserver?.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
  );

  for (const node of revealNodes) revealObserver.observe(node);
}

export function initPageEffects(): void {
  progressElement = document.querySelector<HTMLElement>('.header-progress');
  bindGlobalListeners();
  updateScrollProgress();
  initReveals();
}
