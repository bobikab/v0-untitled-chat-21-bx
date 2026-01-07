-- Create a table for footer bottom content (shop info, copyright, legal links)
CREATE TABLE IF NOT EXISTS footer_bottom_content (
  id SERIAL PRIMARY KEY,
  content_type VARCHAR(50) NOT NULL, -- 'shop_text', 'shop_link', 'copyright', 'legal_link', 'country'
  text_content TEXT,
  link_href VARCHAR(255),
  link_text VARCHAR(255),
  position INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert "More ways to shop" text and links
INSERT INTO footer_bottom_content (content_type, text_content, position) VALUES
('shop_text', 'More ways to shop:', 1);

INSERT INTO footer_bottom_content (content_type, link_text, link_href, position) VALUES
('shop_link', 'Find a Bulgare Store', '#', 2),
('shop_link', 'other retailer', '#', 3);

INSERT INTO footer_bottom_content (content_type, text_content, position) VALUES
('shop_text', 'near you. Or call 1-800-MY-BULGARE.', 4);

-- Insert copyright text
INSERT INTO footer_bottom_content (content_type, text_content, position) VALUES
('copyright', 'Copyright © 2025 Bulgare Inc. All rights reserved.', 5);

-- Insert legal links
INSERT INTO footer_bottom_content (content_type, link_text, link_href, position) VALUES
('legal_link', 'Privacy Policy', '#', 6),
('legal_link', 'Terms of Use', '#', 7),
('legal_link', 'Sales and Refunds', '#', 8),
('legal_link', 'Legal', '#', 9),
('legal_link', 'Site Map', '#', 10);

-- Insert country text
INSERT INTO footer_bottom_content (content_type, text_content, position) VALUES
('country', 'United States', 11);
