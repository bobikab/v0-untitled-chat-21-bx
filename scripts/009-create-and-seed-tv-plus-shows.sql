-- Drop the table if it exists to start fresh
DROP TABLE IF EXISTS tv_plus_shows;

-- Create the tv_plus_shows table
CREATE TABLE tv_plus_shows (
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

-- Insert data into the tv_plus_shows table
INSERT INTO tv_plus_shows (show_key, title, description, image_url, tagline, cta, position) VALUES
('the-studio', 'The Studio', 'Seth Rogen dives into the wild chaos of Hollywood in this all-star satire.', 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=2070&auto=format&fit=crop', 'Comedy', 'Stream now', 1),
('foundation', 'Foundation', 'Based on the award-winning novels by Isaac Asimov.', 'https://images.unsplash.com/photo-1618022035358-7dc49525549a?q=80&w=1964&auto=format&fit=crop', 'Sci-Fi', 'New Season', 2),
('monarch', 'Monarch', 'Witness the rise and fall of the greatest disaster in human history.', 'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=2070&auto=format&fit=crop', 'Drama', 'Watch now', 3),
('slow-horses', 'Slow Horses', 'Intelligence agents serve in a dumping ground department of MI5.', 'https://images.unsplash.com/photo-1524995728-39869048b3da?q=80&w=2070&auto=format&fit=crop', 'Thriller', 'Stream now', 4),
('ted-lasso', 'Ted Lasso', 'An American football coach is hired to manage a British soccer team.', 'https://images.unsplash.com/photo-1551854384-16a2a4a44e02?q=80&w=2070&auto=format&fit=crop', 'Comedy', 'All Seasons', 5),
('morning-show', 'The Morning Show', 'An inside look at the modern workplace through the lens of the people who help wake America up.', 'https://images.unsplash.com/photo-1505682634904-d7c8d95cdc50?q=80&w=2070&auto=format&fit=crop', 'Drama', 'New Episodes', 6),
('severance', 'Severance', 'Mark leads a team whose memories have been surgically divided between work and personal lives.', 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop', 'Thriller', 'Stream now', 7),
('for-all-mankind', 'For All Mankind', 'The USSR beats the USA to the moon, and the space race continues on an epic scale.', 'https://images.unsplash.com/photo-1610296669228-602fa82701f3?q=80&w=1974&auto=format&fit=crop', 'Sci-Fi', 'New Season', 8),
('shrinking', 'Shrinking', 'A grieving therapist starts to tell his clients exactly what he thinks.', 'https://images.unsplash.com/photo-1573497019940-1c60c12539e0?q=80&w=2070&auto=format&fit=crop', 'Comedy', 'Stream now', 9),
('silo', 'Silo', 'The last ten thousand people on earth live in a mile-deep silo.', 'https://images.unsplash.com/photo-1533310266562-31a39ab05254?q=80&w=1974&auto=format&fit=crop', 'Sci-Fi', 'Watch now', 10);
