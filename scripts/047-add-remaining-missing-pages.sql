-- Add all remaining pages that exist in the app but are not yet in page_routes table
INSERT INTO page_routes (page_key, url_slug, page_name, page_category) VALUES
  -- Partner & Expert Services
  ('browse-partners', '/browse-partners', 'Преглед на партньори', 'business'),
  ('hire-experts', '/hire-experts', 'Наемане на експерти', 'business'),
  ('get-matched', '/get-matched', 'Намери съвпадение', 'business'),
  
  -- Website Management
  ('manage-websites', '/manage-websites', 'Управление на уебсайтове', 'services'),
  
  -- Templates
  ('templates', '/templates', 'Шаблони', 'services'),
  
  -- Additional Business Inquiry
  ('business-inquiry', '/business-inquiry', 'Бизнес запитване', 'business')
ON CONFLICT (page_key) DO UPDATE SET
  url_slug = EXCLUDED.url_slug,
  page_name = EXCLUDED.page_name,
  page_category = EXCLUDED.page_category,
  updated_at = CURRENT_TIMESTAMP;
