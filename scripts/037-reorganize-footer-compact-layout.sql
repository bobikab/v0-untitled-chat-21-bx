-- Reorganize footer to be more compact by moving Bulgare Values under Account
-- and adding more items under For Business

-- First, let's move the Bulgare Values links to be under Account section
-- We'll add them to the Account section (section_id = 3)

-- Add Bulgare Values links to Account section
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(3, 'Accessibility', '#', 4),
(3, 'Education', '#', 5),
(3, 'Environment', '#', 6),
(3, 'Inclusion and Diversity', '#', 7),
(3, 'Privacy', '#', 8),
(3, 'Racial Equity and Justice', '#', 9),
(3, 'Supplier Responsibility', '#', 10);

-- Add more items to For Business section to make it more comprehensive
INSERT INTO footer_links (section_id, link_name, link_href, link_position) VALUES
(5, 'Enterprise Solutions', '#', 3),
(5, 'Business Consulting', '#', 4),
(5, 'Corporate Training', '#', 5),
(5, 'Volume Licensing', '#', 6),
(5, 'Business Support', '#', 7),
(5, 'Partner Program', '#', 8);

-- Remove the standalone Bulgare Values section since we moved its content
DELETE FROM footer_links WHERE section_id = 8;
DELETE FROM footer_sections WHERE id = 8;

-- Update positions to close the gap left by removing Bulgare Values section
UPDATE footer_sections SET position = position - 1 WHERE position > 8;

-- The new structure will be:
-- 1. Shop and Learn
-- 2. Services  
-- 3. Account (now includes Bulgare Values)
-- 4. Bulgare Store
-- 5. For Business (now expanded)
-- 6. For Education
-- 7. For Healthcare  
-- 8. About Bulgare
