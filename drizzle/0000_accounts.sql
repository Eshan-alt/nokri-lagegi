CREATE TABLE IF NOT EXISTS student_accounts (
  user_id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL,
  profile_json TEXT NOT NULL,
  progress_json TEXT NOT NULL DEFAULT '{}',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  verified_email TEXT,
  verify_digest TEXT,
  verify_nonce TEXT,
  verify_expires INTEGER NOT NULL DEFAULT 0,
  verify_sent INTEGER NOT NULL DEFAULT 0,
  verify_attempts INTEGER NOT NULL DEFAULT 0,
  reminder_day TEXT NOT NULL DEFAULT ''
);
