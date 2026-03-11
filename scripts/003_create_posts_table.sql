CREATE TABLE IF NOT EXISTS country_posts (
  id SERIAL PRIMARY KEY,
  country_code TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE country_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read posts" ON country_posts FOR SELECT USING (true);
