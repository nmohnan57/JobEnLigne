-- Activer pgcrypto pour gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Table platforms : plateformes listées dans l'annuaire
CREATE TABLE IF NOT EXISTS platforms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE,
  url text NOT NULL,
  country text,
  countries_served text[],
  type text, -- ex: Freelance, Microtasks, Remote, Premium
  reliability_score integer, -- ex: 0-100
  avg_pay text,
  is_affiliate boolean DEFAULT false,
  affiliate_url text,
  logo_url text,
  tags text[],
  approved boolean DEFAULT false,
  notes text,
  added_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Indices utiles
CREATE INDEX IF NOT EXISTS idx_platforms_tags ON platforms USING gin (tags);
CREATE INDEX IF NOT EXISTS idx_platforms_countries_served ON platforms USING gin (countries_served);

-- Trigger pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION trigger_set_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_updated_at ON platforms;
CREATE TRIGGER set_updated_at BEFORE UPDATE ON platforms
FOR EACH ROW EXECUTE FUNCTION trigger_set_updated_at();

-- Exemple d'insertion (optionnel)
INSERT INTO platforms (name, slug, url, type, reliability_score, avg_pay, tags, approved)
VALUES
('Upwork', 'upwork', 'https://www.upwork.com', 'Freelance', 90, 'Varies', ARRAY['freelance','global'], true)
ON CONFLICT DO NOTHING;