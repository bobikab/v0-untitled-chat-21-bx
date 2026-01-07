-- Add all remaining missing pages to the sitemap
INSERT INTO page_routes (page_key, url_slug, page_name, page_category) VALUES
  -- Partner & Expert Services
  ('browse-partners', '/browse-partners', 'Преглед на партньори', 'services'),
  ('hire-experts', '/hire-experts', 'Наемане на експерти', 'services'),
  ('get-matched', '/get-matched', 'Намери съвпадение', 'services'),
  
  -- Website Management
  ('manage-websites', '/manage-websites', 'Управление на уебсайтове', 'services'),
  
  -- Templates
  ('templates', '/templates', 'Шаблони', 'services')
ON CONFLICT (page_key) DO UPDATE SET
  url_slug = EXCLUDED.url_slug,
  page_name = EXCLUDED.page_name,
  page_category = EXCLUDED.page_category,
  updated_at = CURRENT_TIMESTAMP;
