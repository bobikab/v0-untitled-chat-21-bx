-- Remove text content from services table while keeping images
UPDATE services 
SET 
    title = '',
    subtitle = ''
WHERE id IN (
    'today-top-stories',
    'oceanhorn-2', 
    'dance-with-latonya',
    'essential-albums',
    'the-elephant-queen',
    'asphalt-8',
    'arcade-casino',
    'music-interview',
    'fitness-strength',
    'music-playlist',
    'fitness-stretch',
    'arcade-golf',
    'news-daily',
    'arcade-adventure',
    'fitness-dance',
    'music-essentials',
    'tv-documentary',
    'arcade-racing',
    'fitness-mindfulness'
);
