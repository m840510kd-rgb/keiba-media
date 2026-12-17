CREATE TABLE clicks (
  click_id   TEXT PRIMARY KEY,
  ts         INTEGER NOT NULL,      -- epoch ms
  slug       TEXT NOT NULL,
  page       TEXT,
  slot       TEXT,
  src        TEXT NOT NULL,         -- seo | reward | ...
  reward_uid TEXT,
  is_bot     INTEGER NOT NULL DEFAULT 0,
  ua         TEXT,
  ip_hash    TEXT
);
CREATE INDEX clicks_ts ON clicks(ts);
CREATE INDEX clicks_slug_ts ON clicks(slug, ts);

CREATE TABLE impressions (
  ts    INTEGER NOT NULL,
  page  TEXT NOT NULL,
  slot  TEXT NOT NULL,
  slug  TEXT,
  pv_id TEXT NOT NULL,
  UNIQUE (pv_id, page, slot)
);
CREATE INDEX impressions_ts ON impressions(ts);
