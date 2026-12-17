export interface SlotRef { page: string; slot: string; slug?: string }
export interface TrackerDeps {
  pvId: string;
  send: (payload: SlotRef & { pv_id: string }) => void;
  setTimer: (fn: () => void, ms: number) => number;
  clearTimer: (id: number) => void;
}
export const VISIBLE_RATIO = 0.5;
export const VISIBLE_MS = 1000;

/** 枠が50%以上・1秒以上見えたら1ページ表示につき1回だけ送る */
export function createTracker(d: TrackerDeps) {
  const done = new Set<string>();
  const pending = new Map<string, number>();
  return {
    update(ref: SlotRef, ratio: number) {
      const key = `${ref.page}|${ref.slot}`;
      if (done.has(key)) return;
      if (ratio >= VISIBLE_RATIO) {
        if (pending.has(key)) return;
        pending.set(key, d.setTimer(() => {
          pending.delete(key);
          done.add(key);
          d.send({ ...ref, pv_id: d.pvId });
        }, VISIBLE_MS));
      } else if (pending.has(key)) {
        d.clearTimer(pending.get(key)!);
        pending.delete(key);
      }
    },
  };
}
