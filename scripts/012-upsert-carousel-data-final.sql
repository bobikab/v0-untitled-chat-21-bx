-- Create tv_plus_shows table if it doesn't exist
CREATE TABLE IF NOT EXISTS tv_plus_shows (
  id SERIAL PRIMARY KEY,
  show_key VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image_url TEXT,
  logo_url TEXT,
  tagline VARCHAR(255),
  cta VARCHAR(255),
  position INTEGER NOT NULL
);

-- Insert or update data in the tv_plus_shows table
INSERT INTO tv_plus_shows (show_key, title, description, image_url, tagline, cta, position)
VALUES
  ('the-studio', 'The Studio', 'Seth Rogen dives into the wild chaos of Hollywood in this all-star satire.', 'https://images.pexels.com/photos/7234320/pexels-photo-7234320.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Comedy', 'Stream now', 1),
  ('foundation', 'Foundation', 'Based on the award-winning novels by Isaac Asimov.', 'https://images.pexels.com/photos/2156/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Sci-Fi', 'New Season', 2),
  ('monarch', 'Monarch', 'Witness the rise and fall of the greatest disaster in human history.', 'https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Drama', 'Watch now', 3),
  ('slow-horses', 'Slow Horses', 'Intelligence agents serve in a dumping ground department of MI5.', 'https://images.pexels.com/photos/274192/pexels-photo-274192.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Thriller', 'Stream now', 4),
  ('ted-lasso', 'Ted Lasso', 'An American football coach is hired to manage a British soccer team.', 'https://images.pexels.com/photos/270053/pexels-photo-270053.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Comedy', 'All Seasons', 5),
  ('morning-show', 'The Morning Show', 'An inside look at the modern workplace through the lens of the people who help wake America up.', 'https://images.pexels.com/photos/2627945/pexels-photo-2627945.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Drama', 'New Episodes', 6),
  ('severance', 'Severance', 'Mark leads a team whose memories have been surgically divided between work and personal lives.', 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Thriller', 'Stream now', 7),
  ('for-all-mankind', 'For All Mankind', 'The USSR beats the USA to the moon, and the space race continues on an epic scale.', 'https://images.pexels.com/photos/220201/pexels-photo-220201.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Sci-Fi', 'New Season', 8),
  ('shrinking', 'Shrinking', 'A grieving therapist starts to tell his clients exactly what he thinks.', 'https://images.pexels.com/photos/6147251/pexels-photo-6147251.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Comedy', 'Stream now', 9),
  ('silo', 'Silo', 'The last ten thousand people on earth live in a mile-deep silo.', 'https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'Sci-Fi', 'Watch now', 10)
ON CONFLICT (show_key) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url,
  tagline = EXCLUDED.tagline,
  cta = EXCLUDED.cta,
  position = EXCLUDED.position;

-- Create services table if it doesn't exist
CREATE TABLE IF NOT EXISTS services (
  id VARCHAR(255) PRIMARY KEY,
  title TEXT,
  subtitle TEXT,
  image_url TEXT,
  background_color TEXT,
  text_color TEXT,
  position INTEGER
);

-- Insert or update data in the services table
INSERT INTO services (id, title, subtitle, image_url, background_color, text_color, position)
VALUES
    ('today-top-stories', 'Today''s Top Stories', 'Daily briefing', 'https://images.pexels.com/photos/163064/play-stone-network-networked-163064.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '#3b82f6', '#ffffff', 1),
    ('oceanhorn-2', 'Oceanhorn 2', 'Adventure Awaits', 'https://images.pexels.com/photos/1576937/pexels-photo-1576937.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '#8b5cf6', '#ffffff', 2),
    ('dance-with-latonya', 'Dance with LaTonya', '30 min HIIT', 'https://images.pexels.com/photos/3775566/pexels-photo-3775566.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '#f97316', '#ffffff', 3),
    ('essential-albums', 'Essential Albums', 'Editor''s Choice', 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '#22c55e', '#ffffff', 4),
    ('the-elephant-queen', 'The Elephant Queen', 'A gentle giant''s journey.', 'https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '#4f46e5', '#ffffff', 5),
    ('asphalt-8', 'Asphalt 8: Airborne', 'Race at top speed', 'https://images.pexels.com/photos/3862622/pexels-photo-3862622.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '#ef4444', '#ffffff', 6)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    subtitle = EXCLUDED.subtitle,
    image_url = EXCLUDED.image_url,
    background_color = EXCLUDED.background_color,
    text_color = EXCLUDED.text_color,
    position = EXCLUDED.position;
