-- Criar tabela de contas de países
CREATE TABLE IF NOT EXISTS country_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  country_code VARCHAR(5) NOT NULL UNIQUE,
  country_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar tabela de postagens
CREATE TABLE IF NOT EXISTS country_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  country_code VARCHAR(5) NOT NULL REFERENCES country_accounts(country_code) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE country_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE country_posts ENABLE ROW LEVEL SECURITY;

-- Políticas para postagens: todos podem ler
CREATE POLICY "Anyone can read posts" ON country_posts 
  FOR SELECT USING (true);

-- Políticas para contas: apenas leitura pública do código do país
CREATE POLICY "Anyone can read country accounts" ON country_accounts 
  FOR SELECT USING (true);

-- Inserir contas dos países (senhas em texto simples para este exemplo educacional)
-- Brasil: 123, EUA: 321, China: 213
INSERT INTO country_accounts (country_code, country_name, email, password_hash) VALUES
  ('br', 'Brasil', 'brasil@onu.org', '123'),
  ('us', 'Estados Unidos da América', 'usa@onu.org', '321'),
  ('cn', 'China', 'china@onu.org', '213')
ON CONFLICT (country_code) DO NOTHING;
