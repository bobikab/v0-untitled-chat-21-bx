-- Clear existing footer data
DELETE FROM footer_links;
DELETE FROM footer_sections;

-- Insert Apple footer sections
INSERT INTO footer_sections (title, position) VALUES
('Shop and Learn', 1),
('Account', 2),
('Apple Store', 3),
('For Business', 4),
('Apple Values', 5);

-- Insert Shop and Learn links
INSERT INTO footer_links (section_title, section_position, link_name, link_href, link_position) VALUES
('Shop and Learn', 1, 'Store', '#', 1),
('Shop and Learn', 1, 'Mac', '#', 2),
('Shop and Learn', 1, 'iPad', '#', 3),
('Shop and Learn', 1, 'iPhone', '#', 4),
('Shop and Learn', 1, 'Watch', '#', 5),
('Shop and Learn', 1, 'Vision', '#', 6),
('Shop and Learn', 1, 'AirPods', '#', 7),
('Shop and Learn', 1, 'TV & Home', '#', 8),
('Shop and Learn', 1, 'AirTag', '#', 9),
('Shop and Learn', 1, 'Accessories', '#', 10),
('Shop and Learn', 1, 'Gift Cards', '#', 11),
('Shop and Learn', 1, 'Apple Wallet', '#', 12),
('Shop and Learn', 1, 'Wallet', '#', 13),
('Shop and Learn', 1, 'Apple Card', '#', 14),
('Shop and Learn', 1, 'Apple Pay', '#', 15),
('Shop and Learn', 1, 'Apple Cash', '#', 16);

-- Insert Account section links (including Entertainment subsection)
INSERT INTO footer_links (section_title, section_position, link_name, link_href, link_position) VALUES
('Account', 2, 'Manage Your Apple Account', '#', 1),
('Account', 2, 'Apple Store Account', '#', 2),
('Account', 2, 'iCloud.com', '#', 3),
('Account', 2, 'Entertainment', '#', 4),
('Account', 2, 'Apple One', '#', 5),
('Account', 2, 'Apple TV+', '#', 6),
('Account', 2, 'Apple Music', '#', 7),
('Account', 2, 'Apple Arcade', '#', 8),
('Account', 2, 'Apple Fitness+', '#', 9),
('Account', 2, 'Apple News+', '#', 10),
('Account', 2, 'Apple Podcasts', '#', 11),
('Account', 2, 'Apple Books', '#', 12),
('Account', 2, 'App Store', '#', 13);

-- Insert Apple Store links
INSERT INTO footer_links (section_title, section_position, link_name, link_href, link_position) VALUES
('Apple Store', 3, 'Find a Store', '#', 1),
('Apple Store', 3, 'Genius Bar', '#', 2),
('Apple Store', 3, 'Today at Apple', '#', 3),
('Apple Store', 3, 'Group Reservations', '#', 4),
('Apple Store', 3, 'Apple Camp', '#', 5),
('Apple Store', 3, 'Apple Store App', '#', 6),
('Apple Store', 3, 'Certified Refurbished', '#', 7),
('Apple Store', 3, 'Apple Trade In', '#', 8),
('Apple Store', 3, 'Financing', '#', 9),
('Apple Store', 3, 'Carrier Deals at Apple', '#', 10),
('Apple Store', 3, 'Order Status', '#', 11),
('Apple Store', 3, 'Shopping Help', '#', 12);

-- Insert For Business links (including Education, Healthcare, Government subsections)
INSERT INTO footer_links (section_title, section_position, link_name, link_href, link_position) VALUES
('For Business', 4, 'Apple and Business', '#', 1),
('For Business', 4, 'Shop for Business', '#', 2),
('For Business', 4, 'For Education', '#', 3),
('For Business', 4, 'Apple and Education', '#', 4),
('For Business', 4, 'Shop for K-12', '#', 5),
('For Business', 4, 'Shop for College', '#', 6),
('For Business', 4, 'For Healthcare', '#', 7),
('For Business', 4, 'Apple and Healthcare', '#', 8),
('For Business', 4, 'For Government', '#', 9),
('For Business', 4, 'Apple and Government', '#', 10),
('For Business', 4, 'Shop for Veterans and Military', '#', 11),
('For Business', 4, 'Shop for State and Local Employees', '#', 12),
('For Business', 4, 'Shop for Federal Employees', '#', 13);

-- Insert Apple Values links (including About Apple subsection)
INSERT INTO footer_links (section_title, section_position, link_name, link_href, link_position) VALUES
('Apple Values', 5, 'Accessibility', '#', 1),
('Apple Values', 5, 'Education', '#', 2),
('Apple Values', 5, 'Environment', '#', 3),
('Apple Values', 5, 'Inclusion and Diversity', '#', 4),
('Apple Values', 5, 'Privacy', '#', 5),
('Apple Values', 5, 'Racial Equity and Justice', '#', 6),
('Apple Values', 5, 'Supply Chain Innovation', '#', 7),
('Apple Values', 5, 'About Apple', '#', 8),
('Apple Values', 5, 'Newsroom', '#', 9),
('Apple Values', 5, 'Apple Leadership', '#', 10),
('Apple Values', 5, 'Career Opportunities', '#', 11),
('Apple Values', 5, 'Investors', '#', 12),
('Apple Values', 5, 'Ethics & Compliance', '#', 13),
('Apple Values', 5, 'Events', '#', 14),
('Apple Values', 5, 'Contact Apple', '#', 15);
