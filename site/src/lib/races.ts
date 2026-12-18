/** 今日から見て次に来る順に並べる。next.date が今日以降ならその日付、なければ例年のおおよその開催日で並べ、過ぎていれば翌年扱い */
export function upcomingOrder<T extends { month: number; typicalDay: number; next: { date: string } | null }>(races: T[], today: string): T[] {
  const y = Number(today.slice(0, 4));
  const md = today.slice(5);
  const key = (r: T) => {
    if (r.next && r.next.date >= today) return r.next.date;
    const t = `${String(r.month).padStart(2, '0')}-${String(r.typicalDay).padStart(2, '0')}`;
    const done = t < md || (r.next !== null && r.next.date.slice(0, 4) === String(y) && r.next.date < today);
    return `${done ? y + 1 : y}-${t}`;
  };
  return [...races].sort((a, b) => key(a).localeCompare(key(b)));
}

export const BET_TYPES = [
  { name: '単勝', how: '1着になる馬を1頭当てる', level: 'やさしい' },
  { name: '複勝', how: '3着までに入る馬を1頭当てる(出走が7頭以下なら2着まで)', level: 'いちばんやさしい' },
  { name: 'ワイド', how: '3着までに入る2頭を、着順に関係なく当てる', level: 'やさしい' },
  { name: '馬連', how: '1着と2着の2頭を、着順に関係なく当てる', level: 'ふつう' },
  { name: '馬単', how: '1着と2着の2頭を、着順どおりに当てる', level: 'むずかしい' },
  { name: '3連複', how: '1着から3着の3頭を、着順に関係なく当てる', level: 'むずかしい' },
  { name: '3連単', how: '1着から3着の3頭を、着順どおりに当てる', level: 'いちばんむずかしい' },
] as const;
