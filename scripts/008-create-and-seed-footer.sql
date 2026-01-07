-- Drop tables if they exist to start fresh
DROP TABLE IF EXISTS footer_links;
DROP TABLE IF EXISTS footer_sections;

-- Create sections table to hold the main categories of the footer
CREATE TABLE footer_sections (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    position INTEGER NOT NULL UNIQUE
);

-- Create links table to hold individual links, associated with a section
CREATE TABLE footer_links (
    id SERIAL PRIMARY KEY,
    section_id INTEGER REFERENCES footer_sections(id) ON DELETE CASCADE,
    link_name VARCHAR(255) NOT NULL,
    link_href VARCHAR(255) NOT NULL,
    link_position INTEGER NOT NULL
);

-- Insert section data
INSERT INTO footer_sections (title, position) VALUES
('Shop and Learn', 1),
('Services', 2),
('Account', 3),
('Bulgare Store', 4),
('For Business', 5),
('For Education', 6),
('For Healthcare', 7),
('Bulgare Values', 8),
('About Bulgare', 9);

-- Insert link data for 'Shop and Learn'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(1, 'Store', '#', 1),
(1, 'Domains', '#', 2),
(1, 'eCloud', '#', 3),
(1, 'eBuild', '#', 4),
(1, 'Apps', '#', 5),
(1, 'Maria', '#', 6),
(1, 'Intelligence', '#', 7),
(1, 'bSystems', '#', 8),
(1, 'Hardware', '#', 9),
(1, 'Services', '#', 10),
(1, 'Support', '#', 11);

-- Insert link data for 'Services'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(2, 'Website Development', '#', 1),
(2, 'Mobile Development', '#', 2),
(2, 'Desktop Development', '#', 3),
(2, 'E-commerce Development', '#', 4),
(2, 'AI Development', '#', 5),
(2, 'Cloud Solutions', '#', 6),
(2, 'UI/UX Design', '#', 7),
(2, 'DevOps Services', '#', 8),
(2, 'API Integration', '#', 9),
(2, 'Maintenance & Support', '#', 10),
(2, 'Consulting Services', '#', 11);

-- Insert link data for 'Account'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(3, 'Manage Your Bulgare ID', '#', 1),
(3, 'Bulgare Store Account', '#', 2),
(3, 'eCloud.com', '#', 3);

-- Insert link data for 'Bulgare Store'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(4, 'Find a Store', '#', 1),
(4, 'Genius Bar', '#', 2),
(4, 'Today at Bulgare', '#', 3),
(4, 'Bulgare Camp', '#', 4),
(4, 'Bulgare Store App', '#', 5),
(4, 'Certified Refurbished', '#', 6),
(4, 'Bulgare Trade In', '#', 7),
(4, 'Financing', '#', 8),
(4, 'Order Status', '#', 9),
(4, 'Shopping Help', '#', 10);

-- Insert link data for 'For Business'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(5, 'Bulgare and Business', '#', 1),
(5, 'Shop for Business', '#', 2);

-- Insert link data for 'For Education'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(6, 'Bulgare and Education', '#', 1),
(6, 'Shop for K-12', '#', 2),
(6, 'Shop for College', '#', 3);

-- Insert link data for 'For Healthcare'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(7, 'Bulgare in Healthcare', '#', 1),
(7, 'Health on bWatch', '#', 2),
(7, 'Health Records on Hardware', '#', 3);

-- Insert link data for 'Bulgare Values'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(8, 'Accessibility', '#', 1),
(8, 'Education', '#', 2),
(8, 'Environment', '#', 3),
(8, 'Inclusion and Diversity', '#', 4),
(8, 'Privacy', '#', 5),
(8, 'Racial Equity and Justice', '#', 6),
(8, 'Supplier Responsibility', '#', 7);

-- Insert link data for 'About Bulgare'
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(9, 'Newsroom', '#', 1),
(9, 'Bulgare Leadership', '#', 2),
(9, 'Career Opportunities', '#', 3),
(9, 'Investors', '#', 4),
(9, 'Ethics & Compliance', '#', 5),
(9, 'Events', '#', 6),
(9, 'Contact Bulgare', '#', 7);
