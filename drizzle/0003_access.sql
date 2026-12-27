CREATE TABLE IF NOT EXISTS access_orders (
  reference TEXT PRIMARY KEY,
  owner TEXT NOT NULL,
  mode TEXT NOT NULL CHECK(mode IN ('test','live')),
  created INTEGER NOT NULL,
  expires INTEGER NOT NULL,
  link_id TEXT UNIQUE,
  checkout_url TEXT,
  payment_id TEXT UNIQUE,
  paid_at INTEGER,
  reversed INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS access_by_owner ON access_orders(owner, mode, created);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS reversed_payments (
  payment_id TEXT PRIMARY KEY
);
