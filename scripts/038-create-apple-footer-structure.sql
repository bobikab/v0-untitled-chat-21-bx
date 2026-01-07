-- Replace Bulgare footer with Apple footer structure based on provided layout
-- Drop existing footer data to start fresh
DELETE FROM footer_links;
DELETE FROM footer_sections;

-- Reset sequences
ALTER SEQUENCE footer_sections_id_seq RESTART WITH 1;
ALTER SEQUENCE footer_links_id_seq RESTART WITH 1;

-- Insert Apple footer sections with exact structure from provided layout
INSERT INTO footer_sections (title, position) VALUES
('Shop and Learn', 1),
('Account', 2),
('Apple Store', 3),
('For Business', 4),
('Apple Values', 5);

-- Insert Shop and Learn links
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(1, 'Store', '#', 1),
(1, 'Mac', '#', 2),
(1, 'iPad', '#', 3),
(1, 'iPhone', '#', 4),
(1, 'Watch', '#', 5),
(1, 'Vision', '#', 6),
(1, 'AirPods', '#', 7),
(1, 'TV & Home', '#', 8),
(1, 'AirTag', '#', 9),
(1, 'Accessories', '#', 10),
(1, 'Gift Cards', '#', 11),
(1, 'Apple Wallet', 12),
(1, 'Wallet', '#', 13),
(1, 'Apple Card', '#', 14),
(1, 'Apple Pay', '#', 15),
(1, 'Apple Cash', '#', 16);

-- Insert Account links (including Entertainment subsection)
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(2, 'Manage Your Apple Account', '#', 1),
(2, 'Apple Store Account', '#', 2),
(2, 'iCloud.com', '#', 3),
(2, 'Entertainment', '#', 4),
(2, 'Apple One', '#', 5),
(2, 'Apple TV+', '#', 6),
(2, 'Apple Music', '#', 7),
(2, 'Apple Arcade', '#', 8),
(2, 'Apple Fitness+', '#', 9),
(2, 'Apple News+', '#', 10),
(2, 'Apple Podcasts', '#', 11),
(2, 'Apple Books', '#', 12),
(2, 'App Store', '#', 13);

-- Insert Apple Store links
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(3, 'Find a Store', '#', 1),
(3, 'Genius Bar', '#', 2),
(3, 'Today at Apple', '#', 3),
(3, 'Group Reservations', '#', 4),
(3, 'Apple Camp', '#', 5),
(3, 'Apple Store App', '#', 6),
(3, 'Certified Refurbished', '#', 7),
(3, 'Apple Trade In', '#', 8),
(3, 'Financing', '#', 9),
(3, 'Carrier Deals at Apple', '#', 10),
(3, 'Order Status', '#', 11),
(3, 'Shopping Help', '#', 12);

-- Insert For Business links (including Education, Healthcare, Government subsections)
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(4, 'Apple and Business', '#', 1),
(4, 'Shop for Business', '#', 2),
(4, 'For Education', '#', 3),
(4, 'Apple and Education', '#', 4),
(4, 'Shop for K-12', '#', 5),
(4, 'Shop for College', '#', 6),
(4, 'For Healthcare', '#', 7),
(4, 'Apple and Healthcare', '#', 8),
(4, 'For Government', '#', 9),
(4, 'Apple and Government', '#', 10),
(4, 'Shop for Veterans and Military', '#', 11),
(4, 'Shop for State and Local Employees', '#', 12),
(4, 'Shop for Federal Employees', '#', 13);

-- Insert Apple Values links (including About Apple subsection)
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(5, 'Accessibility', '#', 1),
(5, 'Education', '#', 2),
(5, 'Environment', '#', 3),
(5, 'Inclusion and Diversity', '#', 4),
(5, 'Privacy', '#', 5),
(5, 'Racial Equity and Justice', '#', 6),
(5, 'Supply Chain Innovation', '#', 7),
(5, 'About Apple', '#', 8),
(5, 'Newsroom', '#', 9),
(5, 'Apple Leadership', '#', 10),
(5, 'Career Opportunities', '#', 11),
(5, 'Investors', '#', 12),
(5, 'Ethics & Compliance', '#', 13),
(5, 'Events', '#', 14),
(5, 'Contact Apple', '#', 15);
