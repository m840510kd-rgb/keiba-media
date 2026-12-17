import { createTracker } from './tracker';

const tracker = createTracker({
  pvId: crypto.randomUUID(),
  send: (p) => navigator.sendBeacon('/api/imp', JSON.stringify(p)),
  setTimer: (fn, ms) => window.setTimeout(fn, ms),
  clearTimer: (id) => window.clearTimeout(id),
});

const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const el = e.target as HTMLElement;
    const [page, slot] = (el.dataset.slot ?? '').split(':');
    if (!page || !slot) continue;
    tracker.update({ page, slot, slug: el.dataset.slug }, e.intersectionRatio);
  }
}, { threshold: [0, 0.5, 1] });

document.querySelectorAll<HTMLElement>('[data-slot]').forEach((el) => io.observe(el));
