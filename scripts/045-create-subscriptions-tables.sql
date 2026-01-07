-- Create tables for subscriptions page content

-- Hero section content
CREATE TABLE IF NOT EXISTS subscriptions_hero (
  id SERIAL PRIMARY KEY,
  video_url TEXT NOT NULL,
  logo_text TEXT NOT NULL,
  main_heading TEXT NOT NULL,
  description TEXT NOT NULL,
  cta_button_text TEXT NOT NULL,
  compare_plans_text TEXT NOT NULL,
  promotional_banner_text TEXT NOT NULL,
  promotional_banner_link_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pricing plans in hero section
CREATE TABLE IF NOT EXISTS subscriptions_pricing_plans (
  id SERIAL PRIMARY KEY,
  plan_order INTEGER NOT NULL,
  heading TEXT NOT NULL,
  subheading TEXT NOT NULL,
  description TEXT NOT NULL,
  link_text TEXT,
  link_url TEXT,
  cta_button_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Content sections (Live, Classical, Exclusive, New sections)
CREATE TABLE IF NOT EXISTS subscriptions_content_sections (
  id SERIAL PRIMARY KEY,
  section_order INTEGER NOT NULL,
  section_type TEXT NOT NULL, -- 'live', 'classical', 'exclusive', 'new_one', 'new_two'
  image_url TEXT NOT NULL,
  logo_text TEXT NOT NULL,
  heading TEXT NOT NULL,
  description TEXT NOT NULL,
  cta_text TEXT NOT NULL,
  cta_type TEXT NOT NULL, -- 'button' or 'link'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pricing comparison section header
CREATE TABLE IF NOT EXISTS subscriptions_pricing_header (
  id SERIAL PRIMARY KEY,
  heading TEXT NOT NULL,
  subheading TEXT NOT NULL,
  availability_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pricing plans in comparison table
CREATE TABLE IF NOT EXISTS subscriptions_comparison_plans (
  id SERIAL PRIMARY KEY,
  plan_order INTEGER NOT NULL,
  plan_name TEXT NOT NULL,
  price TEXT NOT NULL,
  cta_button_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Features in pricing comparison table
CREATE TABLE IF NOT EXISTS subscriptions_pricing_features (
  id SERIAL PRIMARY KEY,
  feature_order INTEGER NOT NULL,
  feature_text TEXT NOT NULL,
  student_plan BOOLEAN DEFAULT FALSE,
  individual_plan BOOLEAN DEFAULT FALSE,
  family_plan BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Promotional cards
CREATE TABLE IF NOT EXISTS subscriptions_promotional_cards (
  id SERIAL PRIMARY KEY,
  card_order INTEGER NOT NULL,
  logo_text TEXT NOT NULL,
  heading TEXT NOT NULL,
  link_text TEXT,
  link_url TEXT,
  link_text_2 TEXT,
  link_url_2 TEXT,
  image_url TEXT,
  additional_images TEXT[], -- Array of image URLs for the second card
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Student plan banner
CREATE TABLE IF NOT EXISTS subscriptions_student_banner (
  id SERIAL PRIMARY KEY,
  heading TEXT NOT NULL,
  cta_button_text TEXT NOT NULL,
  link_text TEXT NOT NULL,
  gradient_start TEXT NOT NULL,
  gradient_end TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- FAQ section
CREATE TABLE IF NOT EXISTS subscriptions_faq (
  id SERIAL PRIMARY KEY,
  section_heading TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS subscriptions_faq_items (
  id SERIAL PRIMARY KEY,
  item_order INTEGER NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Working with Apple Music section
CREATE TABLE IF NOT EXISTS subscriptions_working (
  id SERIAL PRIMARY KEY,
  heading TEXT NOT NULL,
  description TEXT NOT NULL,
  link_text_1 TEXT NOT NULL,
  link_url_1 TEXT NOT NULL,
  link_text_2 TEXT NOT NULL,
  link_url_2 TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sticky navigation
CREATE TABLE IF NOT EXISTS subscriptions_sticky_nav (
  id SERIAL PRIMARY KEY,
  brand_name TEXT NOT NULL,
  cta_button_text TEXT NOT NULL,
  promotional_text TEXT NOT NULL,
  promotional_link_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default data for hero section
INSERT INTO subscriptions_hero (video_url, logo_text, main_heading, description, cta_button_text, compare_plans_text, promotional_banner_text, promotional_banner_link_text)
VALUES (
  'https://video.wixstatic.com/video/c9c8e7_f7919d378257459eb9c2c44996093edd/720p/mp4/file.mp4',
  'Музика',
  'За любовта към музиката.',
  'Слушайте над 100 милиона песни, винаги без реклами. Насладете се на следващо ниво качество на звука с Пространствено аудио¹ и lossless аудио.² Заемете централно място с Bulgare Music Sing. Достъпвайте ексклузивни интервюта и концерти на живо. И слушайте на всичките си устройства, онлайн или офлайн. Музикалното приложение за любителите на музиката е тук.',
  'Изпробвайте 1 месец безплатно*',
  'Сравнете планове ›',
  'Вземете 3 месеца Bulgare Music безплатно при закупуване на отговарящи на условията устройства.*',
  'Проверете допустимостта ›'
);

-- Insert pricing plans
INSERT INTO subscriptions_pricing_plans (plan_order, heading, subheading, description, link_text, link_url, cta_button_text)
VALUES
  (1, '1 месец безплатно', 'за нови абонати', 'Новите абонати получават 1 месец Bulgare Music безплатно, след което плащат $10.99 на месец.', NULL, NULL, 'Изпробвайте безплатно*'),
  (2, '1 месец безплатно', 'с Bulgare One', 'Комбинирайте Bulgare Music с до 5 други страхотни услуги на една ниска месечна цена.', 'Научете повече ›', '#', 'Изпробвайте Bulgare One безплатно*'),
  (3, 'Студентският план идва', 'с Bulgare TV+', 'Студентите получават 1 месец Bulgare Music безплатно, плюс достъп до Bulgare TV+.', NULL, NULL, 'Изпробвайте безплатно*');

-- Insert content sections
INSERT INTO subscriptions_content_sections (section_order, section_type, image_url, logo_text, heading, description, cta_text, cta_type)
VALUES
  (1, 'live', '/placeholder.svg?height=600&width=1200', 'Bulgare Музика На Живо', 'Пеги Гу', 'Изживейте наелектризиращото изпълнение на Пеги Гу на живо.', 'Гледайте сега', 'button'),
  (2, 'classical', '/placeholder.svg?height=600&width=1200', 'Bulgare Музика Класика', 'Най-големият класически музикален каталог в света.', 'Разгледайте милиони класически парчета, подбрани плейлисти и ексклузивни записи.', 'Научете повече', 'button'),
  (3, 'exclusive', '/placeholder.svg?height=600&width=1200', 'Ексклузивно съдържание', 'Невероятен достъп. Наистина само тук.', 'Потопете се в ексклузивни интервюта, документални филми и изпълнения на живо, които няма да намерите никъде другаде.', 'Разгледайте ексклузивно съдържание', 'button'),
  (4, 'new_one', '/placeholder.svg?height=700&width=1200', 'Ново изживяване', 'Открийте следващия си фаворит.', 'Потопете се в персонализирани препоръки, ексклузивно съдържание от артисти и свят от звук, създаден специално за вас.', 'Разгледайте сега ›', 'link'),
  (5, 'new_two', '/placeholder.svg?height=700&width=1200', 'Свържете се и създавайте', 'Свирете с приятели, навсякъде.', 'Изживейте съвместни плейлисти в реално време и споделени сесии за слушане с приятелите си, независимо къде се намирате.', 'Започнете сесия ›', 'link');

-- Insert pricing header
INSERT INTO subscriptions_pricing_header (heading, subheading, availability_text)
VALUES (
  'Изберете плана, който е подходящ за вас.',
  'Без обвързване. Отменете по всяко време.',
  'Bulgare Music е наличен в iTunes, както и за iOS и Android устройства.'
);

-- Insert comparison plans
INSERT INTO subscriptions_comparison_plans (plan_order, plan_name, price, cta_button_text)
VALUES
  (1, 'Student³', '$5.99/mo.', 'Try it free'),
  (2, 'Individual', '$10.99/mo.', 'Try it free*'),
  (3, 'Family⁹', '$16.99/mo.', 'Try it free**');

-- Insert pricing features
INSERT INTO subscriptions_pricing_features (feature_order, feature_text, student_plan, individual_plan, family_plan)
VALUES
  (1, '100 million songs and more than 30,000 expert-curated playlists', TRUE, TRUE, TRUE),
  (2, 'Request any track, album, playlist, or station simply by asking Siri or with Type to Siri', TRUE, TRUE, TRUE),
  (3, 'Free trial with no commitment¹⁰', TRUE, TRUE, TRUE),
  (4, 'Stream ad-free music', TRUE, TRUE, TRUE),
  (5, 'Original shows, concerts, and exclusives — and live and on-demand radio stations hosted by artists', TRUE, TRUE, TRUE),
  (6, 'Available on Apple devices', TRUE, TRUE, TRUE),
  (7, 'The Apple Music Classical app — featuring the largest classical catalog in the world', TRUE, TRUE, TRUE),
  (8, 'Available on other supported devices', TRUE, TRUE, TRUE),
  (9, 'Spatial Audio with Dolby Atmos', TRUE, TRUE, TRUE),
  (10, 'Full catalog in lossless audio', TRUE, TRUE, TRUE),
  (11, 'Apple Music Sing, with beat-by-beat lyrics and adjustable vocals⁵', TRUE, TRUE, TRUE),
  (12, 'Download 100,000 songs to your library, access your entire library from any device, and listen online or off', TRUE, TRUE, TRUE),
  (13, 'See what your friends are listening to', TRUE, TRUE, TRUE),
  (14, 'Unlimited access for up to six people', FALSE, FALSE, TRUE),
  (15, 'Personal music library for each family member', FALSE, FALSE, TRUE),
  (16, 'Personalized recommendations for each family member', FALSE, FALSE, TRUE);

-- Insert promotional cards
INSERT INTO subscriptions_promotional_cards (card_order, logo_text, heading, link_text, link_url, link_text_2, link_url_2, image_url, additional_images)
VALUES
  (1, 'Музика', 'Вземете 3 месеца Bulgare Music безплатно с отговарящи на условията устройства.', 'Научете повече ›', '#', NULL, NULL, '/placeholder.svg?height=200&width=300', NULL),
  (2, 'Едно', 'Обединете до 6 Bulgare услуги. И се насладете на повече за по-малко.', 'Изпробвайте безплатно³', '#', 'Научете повече ›', '#', NULL, ARRAY['/placeholder.svg?height=64&width=64', '/placeholder.svg?height=64&width=64', '/placeholder.svg?height=64&width=64', '/placeholder.svg?height=64&width=64', '/placeholder.svg?height=64&width=64', '/placeholder.svg?height=64&width=64']);

-- Insert student banner
INSERT INTO subscriptions_student_banner (heading, cta_button_text, link_text, gradient_start, gradient_end)
VALUES (
  'Bulgare Music Студентски план идва с Bulgare TV+ безплатно.⁴',
  'Изпробвайте безплатно',
  'Научете повече за Bulgare TV+ ›',
  '#fa2d55',
  '#ff5a7a'
);

-- Insert FAQ section
INSERT INTO subscriptions_faq (section_heading)
VALUES ('Questions? Answers.');

INSERT INTO subscriptions_faq_items (item_order, question, answer)
VALUES
  (1, 'What is Apple Music? Is it the same as iTunes?', 'Apple Music is a streaming service that allows you to listen to millions of songs, ad-free. It is separate from iTunes, which is a media player and store for your music, movies, and TV shows.'),
  (2, 'How can I listen to Apple Music?', 'You can listen to Apple Music on your iPhone, iPad, Apple Watch, Apple TV, Mac, HomePod, CarPlay, and on your PC with iTunes. You can also listen on the web at music.apple.com.'),
  (3, 'What does Apple Music cost?', 'Apple Music offers various plans, including individual, family, and student subscriptions. Pricing varies by region and plan type.'),
  (4, 'Is there an Apple Music student subscription?', 'Yes, eligible college students can get a discounted Apple Music subscription. This often includes Apple TV+ for a limited time.'),
  (5, 'Does Siri work with all plans?', 'Yes, Siri works with all Apple Music plans, allowing you to control playback, search for music, and more using voice commands.'),
  (6, 'What is Dolby Atmos music and how can I listen to it?', 'Dolby Atmos music offers an immersive audio experience with sound coming from all directions. You can listen to it on compatible Apple devices with supported headphones or speakers.'),
  (7, 'What is lossless audio and how can I listen to it?', 'Lossless audio retains every detail of the original recording, providing higher fidelity sound. You can listen to lossless audio on Apple Music with compatible devices and accessories.'),
  (8, 'Can I share with my family?', 'Yes, with an Apple Music Family Plan, up to six family members can enjoy unlimited access to Apple Music.'),
  (9, 'Are there commercials?', 'No, all Apple Music plans are ad-free, allowing for uninterrupted listening.'),
  (10, 'Am I eligible for a three-month Apple Music free offer? How do I redeem it?', 'Eligibility for free trials varies. New subscribers are often eligible. You can usually redeem it directly through the Apple Music app or website when signing up.'),
  (11, 'What is Apple Music Classical?', 'Apple Music Classical is a standalone app designed for classical music enthusiasts, offering a specialized experience with a vast catalog and detailed metadata.'),
  (12, 'Why a separate app for classical music?', 'A separate app allows for a specialized interface and features tailored to classical music, such as advanced search capabilities for composers, conductors, and works, which differ from typical modern music search patterns.');

-- Insert working section
INSERT INTO subscriptions_working (heading, description, link_text_1, link_url_1, link_text_2, link_url_2)
VALUES (
  'Working with Apple Music.',
  'Apple Music supports artists with tools to create, release, promote, and measure music across a global stage. Celebrate big moments with your fans with unique Shareable Milestones for plays, Stream count, and playlist adds. Discover all the ways to showcase content on Apple Music — including MusicKit, RSS feeds, widgets, brand guidelines, badge-art, and more.',
  'Apple Music for Artists ›',
  '#',
  'Apple Performance Partners Program ›',
  '#'
);

-- Insert sticky nav
INSERT INTO subscriptions_sticky_nav (brand_name, cta_button_text, promotional_text, promotional_link_text)
VALUES (
  'Bulgare Музика',
  'Изпробвайте 1 месец безплатно*',
  'Започнете безплатен пробен период и чуйте разликата.',
  'Научете повече ›'
);
