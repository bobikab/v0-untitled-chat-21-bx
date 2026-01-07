-- Create icloud_text table to store all editable text content for the iCloud page
CREATE TABLE IF NOT EXISTS icloud_text (
  id SERIAL PRIMARY KEY,
  section VARCHAR(100) NOT NULL,
  text_key VARCHAR(100) NOT NULL,
  text_value TEXT NOT NULL,
  language VARCHAR(10) DEFAULT 'bg',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(section, text_key, language)
);

-- Insert banner section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('banner', 'sticky_title', 'Уеб Дизайн+'),
('banner', 'sticky_button', 'Започнете'),
('banner', 'message', 'Създайте уникални уеб решения за най-важните моменти на вашия бизнес с нашите услуги.'),
('banner', 'link_text', 'Научете повече'),
('banner', 'link_href', '/services');

-- Insert hero section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('hero', 'subtitle', 'Уеб Дизайн+'),
('hero', 'title_line1', 'Едно мощно'),
('hero', 'title_line2', 'свързано изживяване.'),
('hero', 'cta_button', 'Започнете днес'),
('hero', 'description', 'Нашите уеб услуги са вградени в всеки проект. Те пазят вашите данни, дизайни, файлове и още много безопасни, автоматично архивирани и достъпни навсякъде - с безплатна консултация. Когато се обърнете към нас за Уеб Дизайн+, получавате още повече функционалности, уникални решения за вашия бизнес и подобрени функции за сигурност, които защитават вас и вашите данни.');

-- Insert pricing section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('pricing', 'intro_text', 'Нашите уеб услуги са вградени в всеки проект. Те пазят вашите дизайни, файлове, данни и още много безопасни, автоматично архивирани и достъпни навсякъде - с безплатна консултация. Когато се обърнете към нас за Уеб Дизайн+, получавате още повече функционалности, уникални решения за вашия бизнес и подобрени функции за сигурност, които защитават вас и вашите данни. Това е цялата мощ на уеб дизайна. Плюс.'),
('pricing', 'plan1_category', 'Лендинг Страници'),
('pricing', 'plan1_price', '500лв/проект'),
('pricing', 'plan1_name', 'Базов'),
('pricing', 'plan1_description', 'Професионални лендинг страници за вашия бизнес.'),
('pricing', 'plan1_button', 'Започнете'),
('pricing', 'plan2_category', 'Уеб Сайтове'),
('pricing', 'plan2_price', '1500лв/проект'),
('pricing', 'plan2_name', 'Стандарт'),
('pricing', 'plan2_description', 'Пълнофункционални уеб сайтове с модерен дизайн.'),
('pricing', 'plan2_button', 'Започнете'),
('pricing', 'plan3_category', 'Е-магазини'),
('pricing', 'plan3_price', '3000лв/проект'),
('pricing', 'plan3_name', 'Премиум'),
('pricing', 'plan3_description', 'Пълнофункционални електронни магазини с всички необходими функции.'),
('pricing', 'plan3_button', 'Започнете'),
('pricing', 'footer_text', 'Всеки план включва UX дизайн, респонсив дизайн, SEO оптимизация, хостинг поддръжка и техническа поддръжка. Допълнителните планове имат още повече функционалности.'),
('pricing', 'compare_button', 'Сравнете всички планове');

-- Insert photos section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('photos', 'heading_line1', 'Всичко което има значение.'),
('photos', 'heading_line2', 'Запазено и сигурно.');

-- Insert features section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('features', 'intro_bold', 'Уеб Дизайн'),
('features', 'intro_text', 'създаваме професионални и модерни уеб сайтове, които отразяват вашия бранд и привличат клиенти. Нашият екип от дизайнери и разработчици работи с най-новите технологии за да доставим високо качествени решения, които са оптимизирани за всички устройства и браузъри.'),
('features', 'responsive_title', 'Респонсивен Уеб Дизайн'),
('features', 'responsive_description', 'създаваме уеб сайтове, които изглеждат перфектно на всички устройства - от мобилни телефони до настолни компютри. Всеки дизайн е оптимизиран за потребителското изживяване и се адаптира автоматично към размера на екрана.'),
('features', 'ux_title', 'UX/UI Дизайн'),
('features', 'ux_description', 'разработваме интуитивни потребителски интерфейси, които са лесни за използване и навигация. Фокусираме се върху потребителското изживяване, за да гарантираме, че посетителите на вашия сайт ще намерят това, което търсят бързо и лесно.'),
('features', 'ecommerce_title', 'Електронни Магазини'),
('features', 'ecommerce_description', 'разработваме пълнофункционални онлайн магазини с интегрирани платежни системи, управление на продукти и поръчки. Всеки е-магазин е оптимизиран за конверсии и предлага безопасно пазаруване за вашите клиенти.'),
('features', 'frontend_title', 'Front-end Разработка'),
('features', 'frontend_description', 'създаваме интерактивни и динамични потребителски интерфейси, използвайки най-новите технологии като React, Vue.js и Angular. Всеки проект е оптимизиран за скорост и производителност.'),
('features', 'backend_title', 'Back-end Разработка'),
('features', 'backend_description', 'разработваме стабилни и сигурни сървърни решения, които поддържат вашите уеб приложения. Използваме модерни технологии и бази данни за да гарантираме надеждност и мащабируемост.'),
('features', 'portals_title', 'Уеб Портали'),
('features', 'portals_description', 'създаваме сложни уеб портали за управление на данни, потребители и бизнес процеси. Всеки портал е персонализиран според нуждите на вашия бизнес и включва модули за автентикация, отчети и администрация.');

-- Insert web section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('web', 'heading', 'Вашите ежедневни основи, достъпни навсякъде.'),
('web', 'intro_bold', 'Нашият уеб портал'),
('web', 'intro_text', 'е преработен, така че лесно можете да преглеждате, управлявате и редактирате това, което сте съхранили в нашите системи на всяко устройство. И с нашето приложение за Windows, можете да получите достъп до дизайни и файлове, които сте запазили директно от вашия компютър.'),
('web', 'link_text', 'Посетете нашия портал');

-- Insert app features section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('app_features', 'feature1_title', 'Уеб Дизайн.'),
('app_features', 'feature1_description', 'Разработваме модерни, отзивчиви дизайни, които работят перфектно на всички устройства - от мобилни телефони до настолни компютри.'),
('app_features', 'feature2_title', 'UX Дизайн.'),
('app_features', 'feature2_description', 'Създаваме интуитивни потребителски интерфейси, които осигуряват отлично потребителско изживяване и увеличават конверсиите.'),
('app_features', 'feature3_title', 'Електронни Магазини.'),
('app_features', 'feature3_description', 'Изграждаме пълнофункционални онлайн магазини с интегрирани платежни системи, управление на продукти и анализи на продажбите.'),
('app_features', 'feature4_title', 'Front-end Разработка.'),
('app_features', 'feature4_description', 'Програмираме интерактивни потребителски интерфейси с най-новите технологии като React, Vue.js и Angular за максимална производителност.'),
('app_features', 'feature5_title', 'Back-end Разработка.'),
('app_features', 'feature5_description', 'Създаваме стабилни сървърни приложения, API интеграции и бази данни, които осигуряват сигурност и скалируемост на вашия проект.'),
('app_features', 'feature6_title', 'Уеб Портали.'),
('app_features', 'feature6_description', 'Разработваме сложни корпоративни портали с потребителски панели, системи за управление на съдържание и интеграции с външни услуги.');

-- Insert privacy section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('privacy', 'heading_line1', 'Повече качество.'),
('privacy', 'heading_line2', 'Повече функционалност.'),
('privacy', 'heading_line3', 'Повече успех.'),
('privacy', 'landing_title', 'Лендинг Страници'),
('privacy', 'landing_description', 'създаваме високо конвертиращи лендинг страници, оптимизирани за търсачки и фокусирани върху постигането на вашите бизнес цели. Всяка страница е проектирана да привлича и задържа посетителите, превръщайки ги в клиенти.*'),
('privacy', 'landing_link', 'Вижте примери от нашите лендинг страници'),
('privacy', 'software_title', 'Уеб Базиран Софтуер'),
('privacy', 'software_description', 'разработваме персонализирани уеб приложения и SaaS решения, които автоматизират бизнес процесите и повишават ефективността на вашата организация. От CRM системи до специализирани инструменти за управление на данни - всичко е разработено с фокус върху сигурността, скоростта и лесната употреба.*'),
('privacy', 'custom_title', 'Персонализирани Решения'),
('privacy', 'custom_description', 'създаваме уникални уеб решения, адаптирани специално за нуждите на вашия бизнес. От интеграции с външни API до сложни системи за управление на данни - всичко е разработено с фокус върху сигурността, скоростта и лесната употреба.*'),
('privacy', 'custom_link', 'Вижте нашите персонализирани проекти');

-- Insert mail/messages section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('mail', 'heading_line1', 'Свържете се с клиентите.'),
('mail', 'heading_line2', 'От идея'),
('mail', 'heading_line3', 'до реализация.'),
('mail', 'website_bold', 'Изработка на Уеб Сайт'),
('mail', 'website_text', 'е нашата основна специалност. Създаваме професионални уебсайтове, които работят безупречно на всички устройства и браузъри. От корпоративни сайтове до лични портфолиа - всеки проект е уникален и оптимизиран за търсачки. Използваме най-новите технологии и следваме най-добрите практики за сигурност и производителност.'),
('mail', 'communication_bold', 'Комуникация с Клиенти'),
('mail', 'communication_text', 'поддържаме през целия процес на разработка. От първоначалната консултация до финалното внедряване, ние сме на разположение за въпроси, промени и обратна връзка. Всеки проект включва редовни актуализации, демо версии и детайлна документация за лесно управление на готовия продукт.');

-- Insert plan comparison section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('plan_comparison', 'heading', 'Изберете плана, който е подходящ за вас.'),
('plan_comparison', 'subheading_bold', 'Всички Уеб Разработка+'),
('plan_comparison', 'subheading_text', 'планове включват пълна поддръжка и гаранция.'),
('plan_comparison', 'cta_button', 'Заявете Безплатна Консултация'),
('plan_comparison', 'plan0_name', 'Уеб Разработка Базов'),
('plan_comparison', 'plan0_price', 'Консултация'),
('plan_comparison', 'plan1_name', 'Уеб Разработка+ До 5 страници'),
('plan_comparison', 'plan1_price', '800лв'),
('plan_comparison', 'plan2_name', 'Уеб Разработка+ До 15 страници'),
('plan_comparison', 'plan2_price', '2500лв'),
('plan_comparison', 'plan3_name', 'Уеб Разработка+ До 30 страници'),
('plan_comparison', 'plan3_price', '5000лв'),
('plan_comparison', 'plan4_name', 'Уеб Разработка+ До 50 страници'),
('plan_comparison', 'plan4_price', '8500лв'),
('plan_comparison', 'plan5_name', 'Уеб Разработка+ Неограничено'),
('plan_comparison', 'plan5_price', '15000лв'),
('plan_comparison', 'header_basic', 'Базов'),
('plan_comparison', 'header_plus', 'Уеб Разработка+'),
('plan_comparison', 'scope_title', 'Обхват на Проекта'),
('plan_comparison', 'scope_description', 'Брой страници, функционалности и сложност.'),
('plan_comparison', 'scope_plan0', '1 страница'),
('plan_comparison', 'scope_plan1', 'До 5 страници'),
('plan_comparison', 'scope_plan2', 'До 15 страници'),
('plan_comparison', 'scope_plan3', 'До 30 страници'),
('plan_comparison', 'scope_plan4', 'До 50 страници'),
('plan_comparison', 'scope_plan5', 'Неограничено'),
('plan_comparison', 'responsive_title', 'Отзивчив Дизайн'),
('plan_comparison', 'responsive_description', 'Оптимизация за мобилни устройства, таблети и настолни компютри.'),
('plan_comparison', 'seo_title', 'SEO Оптимизация'),
('plan_comparison', 'seo_description', 'Оптимизация за търсачки и по-добра видимост.'),
('plan_comparison', 'cms_title', 'CMS Интеграция'),
('plan_comparison', 'cms_description', 'Система за управление на съдържание.'),
('plan_comparison', 'ecommerce_title', 'E-commerce Интеграция'),
('plan_comparison', 'ecommerce_description', 'Онлайн магазин с платежни системи и управление на продукти.');

-- Insert FAQ section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('faq', 'heading', 'Въпроси? Отговори.'),
('faq', 'question1', 'Какво е Уеб Дизайн+?'),
('faq', 'answer1', 'Уеб Дизайн+ е премиум абонамент, който разширява безплатните уеб функции, предлагайки повече хранилище, частно прехвърляне, скриване на имейл и персонализиран имейл домейн.'),
('faq', 'question2', 'Как да надградя до Уеб Дизайн+?'),
('faq', 'answer2', 'Можете да надградите до Уеб Дизайн+ от вашия iPhone, iPad, iPod touch, Mac или PC. Отидете в Настройки > [вашето име] > Уеб > Управление на хранилището или Уеб хранилище, след това докоснете Купи повече хранилище или Промени плана за хранилище.'),
('faq', 'question3', 'Може ли моето семейство да споделя план за Уеб Дизайн+?'),
('faq', 'answer3', 'Да, всички планове за Уеб Дизайн+ могат да бъдат споделени с вашето семейство чрез Семейно споделяне, позволявайки на всички да получат достъп до функциите и хранилището.'),
('faq', 'question4', 'Има ли безплатна версия на Уеб Дизайн?'),
('faq', 'answer4', 'Да, всеки профил включва 1GB безплатно уеб хранилище за вашите данни.'),
('faq', 'question5', 'Включен ли е Уеб Дизайн+ в Bulgare One?'),
('faq', 'answer5', 'Да, Уеб Дизайн+ е включен във всички пакети Bulgare One, заедно с други услуги като Уеб Хостинг, Уеб Поддръжка, Уеб Анализи, SEO Оптимизация и Техническа Поддръжка.'),
('faq', 'bulgare_one_text', 'Обединете Уеб Дизайн+ с до пет други страхотни услуги. И се насладете на повече за по-малко.'),
('faq', 'bulgare_one_button', 'Опитайте Bulgare One безплатно');

-- Insert family/privacy section content
INSERT INTO icloud_text (section, text_key, text_value) VALUES
('family_privacy', 'family_title', 'Семейно Споделяне'),
('family_privacy', 'family_description', 'Споделете Уеб Дизайн+ с до петима членове на семейството — като личните дизайни и файлове на всеки се поддържат отделно.'),
('family_privacy', 'family_link', 'Научете повече за Семейното Споделяне'),
('family_privacy', 'privacy_title', 'Поверителност'),
('family_privacy', 'privacy_description', 'Иновативни функции като двуфакторна автентификация и Разширена защита на данните осигуряват най-високото ниво на сигурност на данните в облака.'),
('family_privacy', 'privacy_link', 'Научете повече за Поверителността');

-- Create index for faster queries
CREATE INDEX idx_icloud_text_section ON icloud_text(section);
CREATE INDEX idx_icloud_text_key ON icloud_text(text_key);
