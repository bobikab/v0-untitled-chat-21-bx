-- Create tvshow_buttons table to store button links for TV shows
CREATE TABLE IF NOT EXISTS tvshow_buttons (
  id SERIAL PRIMARY KEY,
  show_key VARCHAR(255) NOT NULL UNIQUE,
  button_text VARCHAR(255) NOT NULL DEFAULT 'купи сега',
  button_link VARCHAR(500) NOT NULL DEFAULT '#',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert default button data for existing TV shows
INSERT INTO tvshow_buttons (show_key, button_text, button_link)
SELECT show_key, 'купи сега', '#'
FROM tv_plus_shows
ON CONFLICT (show_key) DO NOTHING;

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_tvshow_buttons_show_key ON tvshow_buttons(show_key);
