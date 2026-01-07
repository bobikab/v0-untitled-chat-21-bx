ALTER TABLE homepage_buttons
ADD COLUMN extra_classes VARCHAR(255);

-- Update existing rows to set extra_classes to NULL or an empty string
-- You can later update these values via your database UI or new SQL scripts
UPDATE homepage_buttons
SET extra_classes = NULL;
