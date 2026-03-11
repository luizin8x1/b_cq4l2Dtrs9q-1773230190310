CREATE TABLE IF NOT EXISTS country_accounts (
  id SERIAL PRIMARY KEY,
  country_code TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO country_accounts (country_code, password_hash) VALUES
  ('br', '123'),
  ('us', '321'),
  ('cn', '213')
ON CONFLICT (country_code) DO NOTHING;
