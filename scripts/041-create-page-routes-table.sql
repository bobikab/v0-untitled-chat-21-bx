-- Create page_routes table to store editable URLs for all pages
CREATE TABLE IF NOT EXISTS page_routes (
  id SERIAL PRIMARY KEY,
  page_key VARCHAR(255) UNIQUE NOT NULL,
  url_slug VARCHAR(500) NOT NULL,
  page_name VARCHAR(255) NOT NULL,
  page_category VARCHAR(100),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_page_routes_page_key ON page_routes(page_key);
CREATE INDEX IF NOT EXISTS idx_page_routes_url_slug ON page_routes(url_slug);
CREATE INDEX IF NOT EXISTS idx_page_routes_is_active ON page_routes(is_active);

-- Insert all pages from the sitemap
INSERT INTO page_routes (page_key, url_slug, page_name, page_category) VALUES
  -- Main Pages
  ('homepage', '/', 'Начало', 'main'),
  ('categories-links', '/categories-links', 'Връзки към категории', 'main'),
  ('category-links', '/category-links', 'Категории връзки', 'main'),
  ('all-products', '/all', 'Всички продукти', 'main'),
  ('all-iphone', '/all-iphone', 'Всички iPhone', 'main'),
  ('search', '/search', 'Търсене', 'main'),
  ('domain-results', '/domain-results', 'Резултати за домейни', 'main'),
  
  -- Products & Shopping
  ('shop', '/shop', 'Магазин', 'shopping'),
  ('store', '/store', 'Онлайн магазин', 'shopping'),
  ('store-by-category', '/store-by-category', 'Магазин по категории', 'shopping'),
  ('buy', '/buy', 'Купи', 'shopping'),
  ('compare', '/compare', 'Сравни', 'shopping'),
  ('configure', '/configure', 'Конфигурирай', 'shopping'),
  ('help-me-choose', '/help-me-choose', 'Помогни ми да избера', 'shopping'),
  ('shop-help-me-choose', '/shop/help-me-choose', 'Магазин - Помощ при избор', 'shopping'),
  ('mac-help-me-choose', '/mac/help-me-choose', 'Mac - Помощ при избор', 'shopping'),
  ('ipad-air', '/ipad-air', 'iPad Air', 'shopping'),
  ('product-iphone-16', '/product/iphone-16', 'iPhone 16', 'shopping'),
  ('product-iphone-16-pro', '/product/iphone-16-pro', 'iPhone 16 Pro', 'shopping'),
  
  -- Account & Checkout
  ('account', '/account', 'Акаунт', 'account'),
  ('signin', '/signin', 'Вход', 'account'),
  ('bag', '/bag', 'Количка', 'account'),
  ('software-cart', '/software-cart', 'Софтуерна количка', 'account'),
  ('software-checkout', '/software-checkout', 'Софтуерно плащане', 'account'),
  ('checkout', '/checkout', 'Плащане', 'account'),
  ('checkout-choose', '/checkout/choose', 'Избор на плащане', 'account'),
  ('checkout-details', '/checkout/details', 'Детайли за плащане', 'account'),
  ('checkout-success', '/checkout/success', 'Успешно плащане', 'account'),
  ('payment-success', '/payment-success', 'Успешно плащане', 'account'),
  
  -- Business & Enterprise
  ('business', '/business', 'Бизнес', 'business'),
  ('business-small-business', '/business/small-business', 'Малък бизнес', 'business'),
  ('small-business', '/small-business', 'Малък бизнес', 'business'),
  ('enterprise', '/enterprise', 'Корпоративни решения', 'business'),
  ('industry', '/industry', 'Индустрия', 'business'),
  ('tell-us-business', '/tell-us-business', 'Разкажете ни за бизнеса', 'business'),
  ('success-stories', '/success-stories', 'Истории на успеха', 'business'),
  
  -- Services & Support
  ('services', '/services', 'Услуги', 'services'),
  ('icloud', '/icloud', 'iCloud', 'services'),
  ('continuity', '/continuity', 'Непрекъснатост', 'services'),
  ('os', '/os', 'Операционни системи', 'services'),
  ('subscriptions', '/subscriptions', 'Абонаменти', 'services'),
  ('financing', '/financing', 'Финансиране', 'services'),
  ('getcash', '/getcash', 'Получи пари', 'services'),
  ('shipping-help', '/shipping-help', 'Помощ за доставка', 'services'),
  ('sharing', '/sharing', 'Споделяне', 'services'),
  
  -- Contact & Locations
  ('contact', '/contact', 'Контакти', 'contact'),
  ('contact-us', '/contact-us', 'Свържете се с нас', 'contact'),
  ('contactretail', '/contactretail', 'Контакт магазин', 'contact'),
  ('locations', '/locations', 'Локации', 'contact'),
  ('choose-country', '/choose-country', 'Избери държава', 'contact'),
  ('be', '/be', 'Белгия', 'contact'),
  
  -- Bulgare Specific
  ('bulgare-store', '/bulgare-store', 'Bulgare магазин', 'bulgare'),
  ('bulgare-events', '/bulgare-events', 'Bulgare събития', 'bulgare'),
  ('bulgare-gift-cards', '/bulgare-gift-cards', 'Bulgare подаръчни карти', 'bulgare'),
  ('newsroom', '/newsroom', 'Новини', 'bulgare'),
  
  -- Grocery & Beverage
  ('grocery-and-beverage', '/grocery-and-beverage', 'Хранителни стоки и напитки', 'grocery'),
  ('grocery-category', '/grocery-and-beverage/category', 'Категория хранителни стоки', 'grocery'),
  ('grocery-product', '/grocery-and-beverage/product', 'Продукт хранителни стоки', 'grocery'),
  ('grocery-signin', '/grocery-and-beverage/sign-in', 'Вход хранителни стоки', 'grocery'),
  
  -- Legal & Compliance
  ('legal', '/legal', 'Правна информация', 'legal'),
  ('privacy', '/privacy', 'Поверителност', 'legal'),
  ('terms-of-use', '/terms-of-use', 'Условия за използване', 'legal'),
  ('compliance', '/compliance', 'Съответствие', 'legal'),
  ('accessibility', '/accessibility', 'Достъпност', 'legal'),
  ('asl-session', '/asl-session', 'ASL сесия', 'legal'),
  ('diversity', '/diversity', 'Разнообразие', 'legal'),
  ('environment', '/environment', 'Околна среда', 'legal'),
  
  -- Site Information
  ('sitemap', '/sitemap', 'Карта на сайта', 'site')
ON CONFLICT (page_key) DO NOTHING;
