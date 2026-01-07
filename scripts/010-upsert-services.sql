-- Create the table if it doesn't exist
    CREATE TABLE IF NOT EXISTS services (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      subtitle TEXT,
      image_url TEXT,
      background_color TEXT,
      text_color TEXT,
      position INTEGER NOT NULL
    );

    -- Insert or update data in the services table
    INSERT INTO services (id, title, subtitle, image_url, background_color, text_color, position)
    VALUES
      ('arcade-casino', 'Casino+', 'Play your cards right', 'https://images.unsplash.com/photo-1542595651-2363cde38056?q=80&w=2070&auto=format&fit=crop', '#8B0000', '#FFFFFF', 1),
      ('music-interview', 'Seth Rogen & Zane Lowe', 'The Zane Lowe Interview', 'https://images.unsplash.com/photo-1589903308904-1010c2294c6c?q=80&w=2070&auto=format&fit=crop', '#1E1E1E', '#FFFFFF', 2),
      ('fitness-strength', 'Strength with Gregg', '30-minute workout', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop', '#1A1A1A', '#FFFFFF', 3),
      ('music-playlist', 'A-List Pop', 'The hottest tracks right now', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop', '#FF1493', '#FFFFFF', 4),
      ('fitness-stretch', 'Strengthen and Stretch', 'For back and hips', 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop', '#FF6347', '#FFFFFF', 5),
      ('arcade-golf', 'PGA TOUR Pro Golf', 'Hit the green', 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop', '#2E8B57', '#FFFFFF', 6),
      ('news-daily', 'Today''s Top Stories', 'Daily Briefing', 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=2069&auto=format&fit=crop', '#4169E1', '#FFFFFF', 7),
      ('arcade-adventure', 'Oceanhorn 2', 'Adventure Awaits', 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=2070&auto=format&fit=crop', '#9932CC', '#FFFFFF', 8),
      ('fitness-dance', 'Dance with LaTonya', '30 min HIIT', 'https://images.unsplash.com/photo-1524594152303-9fd13543fece?q=80&w=2070&auto=format&fit=crop', '#FF4500', '#FFFFFF', 9),
      ('music-essentials', 'Essential Albums', 'Editor''s Choice', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1980&auto=format&fit=crop', '#1DB954', '#FFFFFF', 10),
      ('tv-documentary', 'The Elephant Queen', 'Award-winning Documentary', 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?q=80&w=1932&auto=format&fit=crop', '#483D8B', '#FFFFFF', 11),
      ('arcade-racing', 'Asphalt 8: Airborne+', 'Race at top speed', 'https://images.unsplash.com/photo-1552615526-40e47a79f9d7?q=80&w=2070&auto=format&fit=crop', '#B22222', '#FFFFFF', 12),
      ('fitness-mindfulness', 'Mindful Cooldown', 'With Jessica', 'https://images.unsplash.com/photo-1506126613408-4e05217cc1ad?q=80&w=2070&auto=format&fit=crop', '#20B2AA', '#FFFFFF', 13)
    ON CONFLICT (id) DO UPDATE SET
      title = EXCLUDED.title,
      subtitle = EXCLUDED.subtitle,
      image_url = EXCLUDED.image_url,
      background_color = EXCLUDED.background_color,
      text_color = EXCLUDED.text_color,
      position = EXCLUDED.position;
