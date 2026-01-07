-- Drop the table if it exists to start fresh
DROP TABLE IF EXISTS menu_items;

-- Create the menu_items table to store the navigation structure
CREATE TABLE menu_items (
    id SERIAL PRIMARY KEY,
    parent_id INTEGER REFERENCES menu_items(id),
    name VARCHAR(255) NOT NULL,
    href VARCHAR(255),
    position INTEGER NOT NULL,
    has_dropdown BOOLEAN DEFAULT FALSE,
    dropdown_group VARCHAR(255),
    is_main_link_in_dropdown BOOLEAN DEFAULT FALSE
);

-- Insert top-level navigation items
INSERT INTO menu_items (id, parent_id, name, href, position, has_dropdown) VALUES
(1, NULL, 'Store', '#', 1, TRUE),
(2, NULL, 'Domains', '#', 2, TRUE),
(3, NULL, 'eCloud', '#', 3, TRUE),
(4, NULL, 'eBuild', '#', 4, TRUE),
(5, NULL, 'Apps', '#', 5, TRUE),
(6, NULL, 'Maria', '#', 6, TRUE),
(7, NULL, 'Intelligence', '#', 7, TRUE),
(8, NULL, 'bSystems', '#', 8, TRUE),
(9, NULL, 'Hardware', '#', 9, TRUE),
(10, NULL, 'Services', '#', 10, TRUE),
(11, NULL, 'Support', '#', 11, TRUE);

-- Manually set sequence for IDs to avoid conflicts
ALTER SEQUENCE menu_items_id_seq RESTART WITH 12;

-- Insert "Store" dropdown items
-- Shop Group
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(1, 'Shop Latest', '/store', 1, 'Shop', TRUE),
(1, 'Business', '/', 2, 'Shop', TRUE),
(1, 'Systems', '/', 3, 'Shop', TRUE),
(1, 'Get out', '/', 4, 'Shop', TRUE),
(1, 'AI', '/', 5, 'Shop', TRUE),
(1, 'Maria', '/', 6, 'Shop', TRUE),
(1, 'Accessories', '/', 7, 'Shop', TRUE);
-- Quick Links Group
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(1, 'Find a Store', '/', 1, 'Quick Links', FALSE),
(1, 'Order Status', '/', 2, 'Quick Links', FALSE),
(1, 'Apple Trade In', '/', 3, 'Quick Links', FALSE),
(1, 'Financing', '/', 4, 'Quick Links', FALSE),
(1, 'Personal Setup', '/', 5, 'Quick Links', FALSE);
-- Shop Special Stores Group
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(1, 'Certified Refurbished', '/', 1, 'Shop Special Stores', FALSE),
(1, 'Education', '/', 2, 'Shop Special Stores', FALSE),
(1, 'Business', '/', 3, 'Shop Special Stores', FALSE),
(1, 'Veterans and Military', '/', 4, 'Shop Special Stores', FALSE),
(1, 'Government', '/', 5, 'Shop Special Stores', FALSE);

-- Insert "Domains" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(2, 'Domain Registration', '/', 1, 'Domain Services', TRUE),
(2, 'Domain Transfer', '/', 2, 'Domain Services', TRUE),
(2, 'Domain Management', '/', 3, 'Domain Services', TRUE),
(2, 'Premium Domains', '/', 4, 'Domain Services', TRUE),
(2, 'Domain Marketplace', '/', 5, 'Domain Services', TRUE),
(2, 'Bulk Registration', '/', 6, 'Domain Services', TRUE),
(2, 'WHOIS Privacy', '/', 1, 'Features', FALSE),
(2, 'DNS Management', '/', 2, 'Features', FALSE),
(2, 'Domain Forwarding', '/', 3, 'Features', FALSE),
(2, 'Email Forwarding', '/', 4, 'Features', FALSE),
(2, 'Domain Lock', '/', 5, 'Features', FALSE),
(2, 'Domain Pricing', '/', 1, 'Resources', FALSE),
(2, 'Domain FAQs', '/', 2, 'Resources', FALSE),
(2, 'WHOIS Lookup', '/', 3, 'Resources', FALSE),
(2, 'Domain Suggestions', '/', 4, 'Resources', FALSE),
(2, 'Domain Appraisal', '/', 5, 'Resources', FALSE);

-- Insert "eCloud" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(3, 'Cloud Storage', '/', 1, 'Cloud Services', TRUE),
(3, 'Cloud Computing', '/', 2, 'Cloud Services', TRUE),
(3, 'Cloud Databases', '/', 3, 'Cloud Services', TRUE),
(3, 'Cloud Security', '/', 4, 'Cloud Services', TRUE),
(3, 'Cloud Networking', '/', 5, 'Cloud Services', TRUE),
(3, 'Serverless', '/', 6, 'Cloud Services', TRUE),
(3, 'AI Platform', '/', 1, 'AI Solutions', FALSE),
(3, 'Machine Learning', '/', 2, 'AI Solutions', FALSE),
(3, 'Natural Language', '/', 3, 'AI Solutions', FALSE),
(3, 'Computer Vision', '/', 4, 'AI Solutions', FALSE),
(3, 'AI Infrastructure', '/', 5, 'AI Solutions', FALSE),
(3, 'Documentation', '/', 1, 'Resources', FALSE),
(3, 'Tutorials', '/', 2, 'Resources', FALSE),
(3, 'Case Studies', '/', 3, 'Resources', FALSE),
(3, 'Pricing Calculator', '/', 4, 'Resources', FALSE),
(3, 'Community', '/', 5, 'Resources', FALSE);

-- Insert "eBuild" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(4, 'Shared Hosting', '/', 1, 'Hosting Services', TRUE),
(4, 'VPS Hosting', '/', 2, 'Hosting Services', TRUE),
(4, 'Dedicated Servers', '/', 3, 'Hosting Services', TRUE),
(4, 'WordPress Hosting', '/', 4, 'Hosting Services', TRUE),
(4, 'Reseller Hosting', '/', 5, 'Hosting Services', TRUE),
(4, 'Cloud Hosting', '/', 6, 'Hosting Services', TRUE),
(4, 'cPanel', '/', 1, 'Features', FALSE),
(4, 'One-Click Installs', '/', 2, 'Features', FALSE),
(4, 'SSD Storage', '/', 3, 'Features', FALSE),
(4, 'Free SSL', '/', 4, 'Features', FALSE),
(4, 'DDoS Protection', '/', 5, 'Features', FALSE),
(4, 'Support', '/', 1, 'Resources', FALSE);

-- Insert "Apps" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(5, 'Web Apps', '/', 1, 'Applications', TRUE),
(5, 'Mobile Apps', '/', 2, 'Applications', TRUE),
(5, 'Desktop Apps', '/', 3, 'Applications', TRUE),
(5, 'Enterprise Apps', '/', 4, 'Applications', TRUE),
(5, 'Cloud Apps', '/', 5, 'Applications', TRUE),
(5, 'AI Apps', '/', 6, 'Applications', TRUE),
(5, 'Cross-Platform', '/', 1, 'Features', FALSE),
(5, 'Scalability', '/', 2, 'Features', FALSE),
(5, 'Security', '/', 3, 'Features', FALSE),
(5, 'Integration', '/', 4, 'Features', FALSE),
(5, 'Customization', '/', 5, 'Features', FALSE),
(5, 'Documentation', '/', 1, 'Resources', FALSE),
(5, 'Tutorials', '/', 2, 'Resources', FALSE),
(5, 'Case Studies', '/', 3, 'Resources', FALSE),
(5, 'Pricing', '/', 4, 'Resources', FALSE),
(5, 'Support', '/', 5, 'Resources', FALSE);

-- Insert "Maria" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(6, 'Maria Registration', '/', 1, 'Maria Services', TRUE),
(6, 'Maria Transfer', '/', 2, 'Maria Services', TRUE),
(6, 'Maria Management', '/', 3, 'Maria Services', TRUE),
(6, 'Premium Maria', '/', 4, 'Maria Services', TRUE),
(6, 'Maria Marketplace', '/', 5, 'Maria Services', TRUE),
(6, 'Bulk Registration', '/', 6, 'Maria Services', TRUE),
(6, 'WHOIS Privacy', '/', 1, 'Features', FALSE),
(6, 'DNS Management', '/', 2, 'Features', FALSE),
(6, 'Maria Forwarding', '/', 3, 'Features', FALSE),
(6, 'Email Forwarding', '/', 4, 'Features', FALSE),
(6, 'Maria Lock', '/', 5, 'Features', FALSE),
(6, 'Maria Pricing', '/', 1, 'Resources', FALSE),
(6, 'Maria FAQs', '/', 2, 'Resources', FALSE),
(6, 'WHOIS Lookup', '/', 3, 'Resources', FALSE),
(6, 'Maria Suggestions', '/', 4, 'Resources', FALSE),
(6, 'Maria Appraisal', '/', 5, 'Resources', FALSE);

-- Insert "Intelligence" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(7, 'Intelligence Registration', '/', 1, 'Intelligence Services', TRUE),
(7, 'Intelligence Transfer', '/', 2, 'Intelligence Services', TRUE),
(7, 'Intelligence Management', '/', 3, 'Intelligence Services', TRUE),
(7, 'Premium Intelligence', '/', 4, 'Intelligence Services', TRUE),
(7, 'Intelligence Marketplace', '/', 5, 'Intelligence Services', TRUE),
(7, 'Bulk Registration', '/', 6, 'Intelligence Services', TRUE),
(7, 'WHOIS Privacy', '/', 1, 'Features', FALSE),
(7, 'DNS Management', '/', 2, 'Features', FALSE),
(7, 'Intelligence Forwarding', '/', 3, 'Features', FALSE),
(7, 'Email Forwarding', '/', 4, 'Features', FALSE),
(7, 'Intelligence Lock', '/', 5, 'Features', FALSE),
(7, 'Intelligence Pricing', '/', 1, 'Resources', FALSE),
(7, 'Intelligence FAQs', '/', 2, 'Resources', FALSE),
(7, 'WHOIS Lookup', '/', 3, 'Resources', FALSE),
(7, 'Intelligence Suggestions', '/', 4, 'Resources', FALSE),
(7, 'Intelligence Appraisal', '/', 5, 'Resources', FALSE);

-- Insert "bSystems" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(8, 'bSystems Registration', '/', 1, 'bSystems Services', TRUE),
(8, 'bSystems Transfer', '/', 2, 'bSystems Services', TRUE),
(8, 'bSystems Management', '/', 3, 'bSystems Services', TRUE),
(8, 'Premium bSystems', '/', 4, 'bSystems Services', TRUE),
(8, 'bSystems Marketplace', '/', 5, 'bSystems Services', TRUE),
(8, 'Bulk Registration', '/', 6, 'bSystems Services', TRUE),
(8, 'WHOIS Privacy', '/', 1, 'Features', FALSE),
(8, 'DNS Management', '/', 2, 'Features', FALSE),
(8, 'bSystems Forwarding', '/', 3, 'Features', FALSE),
(8, 'Email Forwarding', '/', 4, 'Features', FALSE),
(8, 'bSystems Lock', '/', 5, 'Features', FALSE),
(8, 'bSystems Pricing', '/', 1, 'Resources', FALSE),
(8, 'bSystems FAQs', '/', 2, 'Resources', FALSE),
(8, 'WHOIS Lookup', '/', 3, 'Resources', FALSE),
(8, 'bSystems Suggestions', '/', 4, 'Resources', FALSE),
(8, 'bSystems Appraisal', '/', 5, 'Resources', FALSE);

-- Insert "Hardware" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(9, 'Hardware Registration', '/', 1, 'Hardware Services', TRUE),
(9, 'Hardware Transfer', '/', 2, 'Hardware Services', TRUE),
(9, 'Hardware Management', '/', 3, 'Hardware Services', TRUE),
(9, 'Premium Hardware', '/', 4, 'Hardware Services', TRUE),
(9, 'Hardware Marketplace', '/', 5, 'Hardware Services', TRUE),
(9, 'Bulk Registration', '/', 6, 'Hardware Services', TRUE),
(9, 'WHOIS Privacy', '/', 1, 'Features', FALSE),
(9, 'DNS Management', '/', 2, 'Features', FALSE),
(9, 'Hardware Forwarding', '/', 3, 'Features', FALSE),
(9, 'Email Forwarding', '/', 4, 'Features', FALSE),
(9, 'Hardware Lock', '/', 5, 'Features', FALSE),
(9, 'Hardware Pricing', '/', 1, 'Resources', FALSE),
(9, 'Hardware FAQs', '/', 2, 'Resources', FALSE),
(9, 'WHOIS Lookup', '/', 3, 'Resources', FALSE),
(9, 'Hardware Suggestions', '/', 4, 'Resources', FALSE),
(9, 'Hardware Appraisal', '/', 5, 'Resources', FALSE);

-- Insert "Services" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(10, 'Consulting', '/', 1, 'Services', TRUE),
(10, 'Development', '/', 2, 'Services', TRUE),
(10, 'Design', '/', 3, 'Services', TRUE),
(10, 'Marketing', '/', 4, 'Services', TRUE),
(10, 'Support', '/', 5, 'Services', TRUE),
(10, 'Training', '/', 6, 'Services', TRUE),
(10, 'Expert Team', '/', 1, 'Features', FALSE),
(10, 'Custom Solutions', '/', 2, 'Features', FALSE),
(10, '24/7 Support', '/', 3, 'Features', FALSE),
(10, 'Scalability', '/', 4, 'Features', FALSE),
(10, 'Security', '/', 5, 'Features', FALSE),
(10, 'Case Studies', '/', 1, 'Resources', FALSE),
(10, 'White Papers', '/', 2, 'Resources', FALSE),
(10, 'Blog', '/', 3, 'Resources', FALSE),
(10, 'Pricing', '/', 4, 'Resources', FALSE),
(10, 'Contact Us', '/', 5, 'Resources', FALSE);

-- Insert "Support" dropdown items
INSERT INTO menu_items (parent_id, name, href, position, dropdown_group, is_main_link_in_dropdown) VALUES
(11, 'Help Center', '/', 1, 'Support', TRUE),
(11, 'Contact Us', '/', 2, 'Support', TRUE),
(11, 'Live Chat', '/', 3, 'Support', TRUE),
(11, 'Email Support', '/', 4, 'Support', TRUE),
(11, 'Phone Support', '/', 5, 'Support', TRUE),
(11, '24/7 Support', '/', 1, 'Features', FALSE),
(11, 'Knowledge Base', '/', 2, 'Features', FALSE),
(11, 'Community Forums', '/', 3, 'Features', FALSE),
(11, 'Remote Assistance', '/', 4, 'Features', FALSE),
(11, 'Expert Team', '/', 5, 'Features', FALSE),
(11, 'Support FAQs', '/', 1, 'Resources', FALSE),
(11, 'Troubleshooting Guides', '/', 2, 'Resources', FALSE),
(11, 'Service Status', '/', 3, 'Resources', FALSE);
