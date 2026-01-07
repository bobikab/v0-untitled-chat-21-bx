-- Create search_quick_links table to store the quick links in the search dropdown
CREATE TABLE IF NOT EXISTS search_quick_links (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  href VARCHAR(500) NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert the default quick links
INSERT INTO search_quick_links (name, href, position, is_active) VALUES
  ('Намери магазин', '/locations', 1, true),
  ('Хардуер', '/hardware', 2, true),
  ('Услуги', '/services', 3, true),
  ('BeNeXt Интелигентност', '/intelligence', 4, true),
  ('Поддръжка 24/7', '/support', 5, true)
ON CONFLICT DO NOTHING;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_search_quick_links_position ON search_quick_links(position);
CREATE INDEX IF NOT EXISTS idx_search_quick_links_active ON search_quick_links(is_active);
