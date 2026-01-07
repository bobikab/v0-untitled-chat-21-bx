CREATE TABLE IF NOT EXISTS homepage_buttons (
    id SERIAL PRIMARY KEY,
    button_key VARCHAR(255) UNIQUE NOT NULL,
    text VARCHAR(255) NOT NULL,
    link VARCHAR(255),
    bg_class VARCHAR(255),
    text_class VARCHAR(255),
    hover_bg_class VARCHAR(255),
    border_class VARCHAR(255),
    order_index INTEGER
);

INSERT INTO homepage_buttons (button_key, text, link, bg_class, text_class, hover_bg_class, border_class, order_index) VALUES
('bulgare_domain_learn_more', 'Learn more', '#', 'bg-white', 'text-[#1d1d1f]', 'hover:bg-opacity-90', NULL, 1),
('ecloud_learn_more', 'Learn more', '#', 'bg-[#0071e3]', 'text-white', 'hover:bg-[#0077ed]', NULL, 1),
('ecloud_shop', 'Shop eCloud', '#', 'bg-white', 'text-[#0071e3]', 'hover:bg-[#f5f5f7]', 'border border-[#d2d2d7]', 2),
('ebuild_learn_more', 'Learn more', '#', 'bg-white', 'text-[#1d1d1f]', 'hover:bg-opacity-90', NULL, 1),
('maria_ai_get_estimate', 'Get your estimate', '#', 'bg-[#0071e3]', 'text-white', 'hover:bg-[#0077ed]', NULL, 1),
('intelligence_deals_find_deal', 'Find your deal', '#', 'bg-[#0071e3]', 'text-white', 'hover:bg-[#0077ed]', NULL, 1),
('bsystems_learn_more', 'Learn more', '#', 'bg-[#0071e3]', 'text-white', 'hover:bg-[#0077ed]', NULL, 1),
('bsystems_buy', 'Buy', '#', 'bg-white', 'text-[#1d1d1f]', 'hover:bg-opacity-90', NULL, 2),
('hardware_learn_more', 'Learn more', '#', 'bg-[#0071e3]', 'text-white', 'hover:bg-[#0077ed]', NULL, 1),
('apps_learn_more', 'Learn more', '#', 'bg-[#0071e3]', 'text-white', 'hover:bg-[#0077ed]', NULL, 1),
('apps_buy', 'Buy', '#', 'bg-white', 'text-[#1d1d1f]', 'hover:bg-opacity-90', NULL, 2),
('services_plus_try_free', 'Try it free', '#', 'bg-white', 'text-[#1d1d1f]', 'hover:bg-opacity-90', NULL, 1)
ON CONFLICT (button_key) DO UPDATE SET
    text = EXCLUDED.text,
    link = EXCLUDED.link,
    bg_class = EXCLUDED.bg_class,
    text_class = EXCLUDED.text_class,
    hover_bg_class = EXCLUDED.hover_bg_class,
    border_class = EXCLUDED.border_class,
    order_index = EXCLUDED.order_index;
