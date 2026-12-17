import { describe, it, expect, vi } from 'vitest';
import { createTracker } from '../src/scripts/tracker';

const setup = () => {
  const sent: any[] = [];
  let t = 0;
  const timers: { at: number; fn: () => void; id: number }[] = [];
  let nid = 1;
  const tr = createTracker({
    pvId: 'pv1',
    send: (p) => sent.push(p),
    setTimer: (fn, ms) => { const id = nid++; timers.push({ at: t + ms, fn, id }); return id; },
    clearTimer: (id) => { const i = timers.findIndex((x) => x.id === id); if (i >= 0) timers.splice(i, 1); },
  });
  const advance = (ms: number) => { t += ms; for (const x of [...timers]) if (x.at <= t) { timers.splice(timers.indexOf(x), 1); x.fn(); } };
  return { tr, sent, advance };
};
const slot = { page: 'top', slot: 'rank-1', slug: 'uma-mill' };

describe('impression tracker', () => {
  it('sends after 1s at ≥50% visibility', () => {
    const { tr, sent, advance } = setup();
    tr.update(slot, 0.6);
    advance(999);
    expect(sent).toHaveLength(0);
    advance(1);
    expect(sent).toEqual([{ ...slot, pv_id: 'pv1' }]);
  });
  it('does not send if it leaves before 1s', () => {
    const { tr, sent, advance } = setup();
    tr.update(slot, 0.6);
    advance(500);
    tr.update(slot, 0.2);
    advance(1000);
    expect(sent).toHaveLength(0);
  });
  it('counts once per page view even when re-shown', () => {
    const { tr, sent, advance } = setup();
    tr.update(slot, 0.9); advance(1000);
    tr.update(slot, 0); tr.update(slot, 0.9); advance(1000);
    expect(sent).toHaveLength(1);
  });
});
