// D1 と同じ形(prepare().bind().run()/all()/first())を node:sqlite で再現するテスト用アダプタ
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function makeDb() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(join(__dirname, '..', 'migrations', '0001_init.sql'), 'utf-8'));
  const prepare = (sql: string) => {
    let args: unknown[] = [];
    const stmt = {
      bind: (...a: unknown[]) => { args = a; return stmt; },
      run: async () => { const r = db.prepare(sql).run(...(args as never[])); return { success: true, meta: { changes: Number(r.changes) } }; },
      all: async () => ({ results: db.prepare(sql).all(...(args as never[])) }),
      first: async () => db.prepare(sql).get(...(args as never[])) ?? null,
    };
    return stmt;
  };
  return { prepare, raw: db } as unknown as D1Database & { raw: DatabaseSync };
}
