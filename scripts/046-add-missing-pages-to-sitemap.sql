-- Add missing pages to the sitemap that exist in the app but not in page_routes table
INSERT INTO page_routes (page_key, url_slug, page_name, page_category) VALUES
  -- Services & Software
  ('next-one', '/next-one', 'NeXT One', 'services'),
  ('next-intelligence', '/next-intelligence', 'Next Intelligence', 'services'),
  ('apps', '/apps', 'Приложения', 'services'),
  ('final-cut-pro', '/final-cut-pro', 'Final Cut Pro', 'services'),
  ('logic-pro', '/logic-pro', 'Logic Pro', 'services'),
  ('next-personal-software', '/next-personal-software', 'Next Personal Software', 'services'),
  ('next-website-build', '/next-website-build', 'Next Website Build', 'services'),
  ('next-mobile-dev', '/next-mobile-dev', 'Next Mobile Dev', 'services'),
  ('ad-services', '/ad-services', 'Рекламни услуги', 'services'),
  
  -- Support & Services
  ('genius-bar', '/genius-bar', 'Genius Bar', 'services'),
  ('guide', '/guide', 'Ръководство', 'services'),
  
  -- Technology & Innovation
  ('augmented-reality', '/augmented-reality', 'Добавена реалност', 'services'),
  ('scm', '/scm', 'SCM', 'services'),
  ('system-overview', '/system-overview', 'Преглед на системата', 'services'),
  ('maps', '/maps', 'Карти', 'services'),
  ('ai', '/ai', 'Изкуствен интелект', 'services'),
  
  -- Products
  ('next-phone', '/next-phone', 'Next Phone', 'shopping'),
  ('next-station', '/next-station', 'Next Station', 'shopping'),
  ('next-station-pro', '/next-station-pro', 'Next Station Pro', 'shopping'),
  
  -- Company & Careers
  ('about-us', '/about-us', 'За нас', 'bulgare'),
  ('life-at-next', '/life-at-next', 'Живот в Next', 'bulgare'),
  ('our-values', '/our-values', 'Нашите ценности', 'bulgare'),
  ('work-with-next', '/work-with-next', 'Работа с Next', 'bulgare'),
  ('benefits', '/benefits', 'Предимства', 'bulgare'),
  ('developers', '/developers', 'Разработчици', 'bulgare'),
  
  -- Healthcare & Research
  ('research-and-care', '/research-and-care', 'Изследвания и грижи', 'services')
ON CONFLICT (page_key) DO UPDATE SET
  url_slug = EXCLUDED.url_slug,
  page_name = EXCLUDED.page_name,
  page_category = EXCLUDED.page_category,
  updated_at = CURRENT_TIMESTAMP;
