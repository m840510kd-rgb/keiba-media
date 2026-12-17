/** 景品表示法上リスクのある断定表現。ビルド時チェックとAI生成時の両方で使う */
export const BANNED_PHRASES = ['必ず当たる', '絶対', '確実に儲かる', '100%的中', '負けなし'] as const;

export function findBannedPhrases(text: string): string[] {
  return BANNED_PHRASES.filter((p) => text.includes(p));
}
