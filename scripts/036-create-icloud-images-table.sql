-- Create new table for managing iCloud page images
CREATE TABLE IF NOT EXISTS icloud_images (
    id SERIAL PRIMARY KEY,
    component_name VARCHAR(100) NOT NULL,
    image_key VARCHAR(100) NOT NULL UNIQUE,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    width INTEGER,
    height INTEGER,
    image_type VARCHAR(20) DEFAULT 'image',
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert all current iCloud page images
INSERT INTO icloud_images (component_name, image_key, image_url, alt_text, width, height, image_type, description) VALUES

-- Hero Section Images
('icloud-hero', 'main_cloud_icon', '/placeholder.svg?height=160&width=200', 'Уеб икона', 160, 200, 'placeholder', 'Main cloud icon in hero section'),
('icloud-hero', 'calendar_icon', '/placeholder.svg?height=80&width=80', 'Календар икона', 80, 80, 'placeholder', 'Calendar icon in hero'),
('icloud-hero', 'user_avatar_1', '/placeholder.svg?height=100&width=100', 'User avatar 1', 100, 100, 'placeholder', 'First user avatar in hero'),
('icloud-hero', 'user_avatar_2', '/placeholder.svg?height=120&width=120', 'User avatar 2', 120, 120, 'placeholder', 'Second user avatar in hero'),
('icloud-hero', 'folder_icon', '/placeholder.svg?height=60&width=60', 'Folder icon', 60, 60, 'placeholder', 'Folder icon in hero'),
('icloud-hero', 'chat_bubble_icon', '/placeholder.svg?height=50&width=50', 'Chat bubble icon', 50, 50, 'placeholder', 'Chat bubble icon in hero'),
('icloud-hero', 'email_icon', '/placeholder.svg?height=40&width=40', 'Email icon', 40, 40, 'placeholder', 'Email icon in hero'),
('icloud-hero', 'refresh_icon', '/placeholder.svg?height=50&width=50', 'Refresh icon', 50, 50, 'placeholder', 'Refresh icon in hero'),
('icloud-hero', 'charts_icon', '/placeholder.svg?height=70&width=70', 'Charts icon', 70, 70, 'placeholder', 'Charts icon in hero'),

-- Photos Section Images
('icloud-photos', 'family_photo_sharing', 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-MwTYccbRQ8LrYBgvxHDOO4bK34v5Y8.png', 'Семейство се наслаждава на сладолед на iPad с iPhone показващ споделена фото активност и семейна фото галерия', 800, 600, 'blob', 'Family enjoying ice cream on iPad with iPhone showing shared photo activity'),

-- Web Section Images
('icloud-web', 'web_interface', 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9zjcQXnl7p1S45idExuQ9T3R5F92hQ.png', 'Уеб интерфейс показващ Дизайни, Имейл, Хранилище и Бележки с потребителски профил', 1000, 700, 'blob', 'Web interface showing Designs, Email, Storage and Notes with user profile'),

-- App Features Images
('icloud-app-features', 'web_design_icon', '/notes-app-icon-yellow-notepad.jpg', 'Икона за уеб дизайн', 60, 60, 'static', 'Web design icon in app features'),
('icloud-app-features', 'ux_design_interface', '/iphone-showing-photo-sharing-interface-with-people.jpg', 'UX дизайн интерфейс', 200, 300, 'static', 'UX design interface'),
('icloud-app-features', 'ecommerce_interface', '/calendar-notification-lunch-with-miku-and-kai-time.jpg', 'Електронен магазин интерфейс', 400, 200, 'static', 'E-commerce interface'),
('icloud-app-features', 'frontend_development', '/safari-on-macbook-and-iphone-showing-synchronized-.jpg', 'Front-end разработка на различни устройства', 400, 250, 'static', 'Front-end development on various devices'),
('icloud-app-features', 'backend_development_icon', '/colorful-keychain-icon-blue-and-yellow.jpg', 'Икона за back-end разработка', 60, 60, 'static', 'Back-end development icon'),
('icloud-app-features', 'web_portals_icon', '/contacts-app-icon-grey-with-person-silhouette.jpg', 'Икона за уеб портали', 60, 60, 'static', 'Web portals icon'),

-- Features Section Images
('icloud-features', 'responsive_design_1', '/placeholder.svg?height=100&width=100', 'Responsive design 1', 100, 100, 'placeholder', 'Responsive design example 1'),
('icloud-features', 'responsive_design_2', '/placeholder.svg?height=100&width=100', 'Responsive design 2', 100, 100, 'placeholder', 'Responsive design example 2'),
('icloud-features', 'responsive_design_3', '/placeholder.svg?height=100&width=100', 'Responsive design 3', 100, 100, 'placeholder', 'Responsive design example 3'),
('icloud-features', 'responsive_design_4', '/placeholder.svg?height=100&width=100', 'Responsive design 4', 100, 100, 'placeholder', 'Responsive design example 4'),
('icloud-features', 'responsive_design_5', '/placeholder.svg?height=100&width=100', 'Responsive design 5', 100, 100, 'placeholder', 'Responsive design example 5'),
('icloud-features', 'responsive_design_6', '/placeholder.svg?height=100&width=100', 'Responsive design 6', 100, 100, 'placeholder', 'Responsive design example 6'),
('icloud-features', 'ecommerce_development', '/images/e-commerce-development.png', 'E-commerce Development interface', 500, 400, 'static', 'E-commerce development interface'),
('icloud-features', 'frontend_development_illustration', '/frontend-development-illustration.jpg', 'Front-end Development', 120, 150, 'static', 'Front-end development illustration'),
('icloud-features', 'backend_development_illustration', '/backend-development-illustration.jpg', 'Back-end Development', 120, 150, 'static', 'Back-end development illustration'),
('icloud-features', 'web_portals_illustration', '/web-portals-illustration.jpg', 'Web Portals interface', 500, 400, 'static', 'Web portals interface illustration'),

-- Privacy Section Images
('icloud-privacy', 'landing_pages_design', '/placeholder.svg?height=120&width=120', 'Лендинг страници дизайн', 120, 120, 'placeholder', 'Landing pages design icon'),
('icloud-privacy', 'homekit_devices', '/images/homekit-devices.png', 'Персонализирани уеб решения на различни устройства', 400, 300, 'static', 'Custom web solutions on various devices'),

-- Mail Messages Section Images
('icloud-mail-messages', 'website_development_interface', 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0Zm1BC9ZZzunzrRL60zqHsHNzmYGPp.png', 'Интерфейс за разработка на уебсайт показващ дизайн процеса и различни устройства', 800, 450, 'blob', 'Website development interface showing design process'),
('icloud-mail-messages', 'client_communication_interface', 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8kTGoWw13PFMBZE07wKgmdN1VxyG3b.png', 'Интерфейс за комуникация с клиенти и управление на проекти', 600, 300, 'blob', 'Client communication and project management interface'),

-- Family Privacy Section Images
('icloud-family-privacy', 'combined_background', '/images/icloud-family-privacy-combined-bg.png', 'Combined background for family privacy section', 800, 400, 'static', 'Background image for family privacy section'),

-- FAQ Section Images
('icloud-faq', 'bulgare_one_logo', '/images/apple-one-logo.png', 'Bulgare One Лого', 200, 70, 'static', 'Bulgare One logo in FAQ section');

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_icloud_images_component ON icloud_images(component_name);
CREATE INDEX IF NOT EXISTS idx_icloud_images_key ON icloud_images(image_key);
CREATE INDEX IF NOT EXISTS idx_icloud_images_active ON icloud_images(is_active);
