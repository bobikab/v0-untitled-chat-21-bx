-- Ensure 'extra_classes' is dropped if it still exists from a previous iteration
ALTER TABLE homepage_buttons
DROP COLUMN IF EXISTS extra_classes;

-- Initialize all new positioning columns to empty strings if they don't have a default,
-- or just update all existing entries.
UPDATE homepage_buttons
SET
    height_class = '',
    left_class = '',
    right_class = '',
    top_class = '',
    bottom_class = ''
WHERE height_class IS NULL OR left_class IS NULL OR right_class IS NULL OR top_class IS NULL OR bottom_class IS NULL;


-- Example: Update the 'bulgare_domain_learn_more' button to have specific positioning
-- To move it further up, decrease the 'top-' value.
UPDATE homepage_buttons
SET
    height_class = 'h-12', -- Sets a fixed height of 48px
    top_class = 'top-[100px]', -- Changed from 'top-[150px]' to 'top-[100px]' to move it higher
    left_class = 'left-[50px]', -- Example: positions it 50px from the left
    bg_class = 'bg-white',
    text_class = 'text-[#1d1d1f]',
    hover_bg_class = 'hover:bg-opacity-90'
WHERE button_key = 'bulgare_domain_learn_more';

-- Add more UPDATE statements here for other buttons if you want to set their specific positions:
-- UPDATE homepage_buttons SET height_class = 'h-10', bottom_class = 'bottom-5' WHERE button_key = 'ecloud_learn_more';
-- UPDATE homepage_buttons SET right_class = 'right-10' WHERE button_key = 'ecloud_shop';
