-- Create festivals table in Supabase
CREATE TABLE IF NOT EXISTS festivals (
    id SERIAL PRIMARY KEY,
    destination_id INTEGER,
    name_key TEXT NOT NULL,
    description_key TEXT,
    start_month INTEGER,
    end_month INTEGER,
    start_day INTEGER,
    end_day INTEGER,
    location TEXT,
    ticket_price TEXT,
    duration TEXT,
    cultural_importance TEXT,
    activities TEXT,
    visitor_tips TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert authentic Vietnamese festivals
INSERT INTO festivals (destination_id, name_key, description_key, start_month, end_month, start_day, end_day, location, ticket_price, duration, cultural_importance, activities, visitor_tips, image_url) VALUES

-- Ho Chi Minh City festivals (destination_id = 1)
(1, 'Tet Nguyen Dan', 'Vietnamese Lunar New Year - the most important celebration bringing families together', 1, 2, 29, 2, 'Nationwide', 'Free', '7 days', 'National holiday celebrating new beginnings, family reunion, and Vietnamese heritage', 'Dragon dances, fireworks, temple visits, family gatherings, traditional foods', 'Book accommodations early, expect closures, participate in temple visits', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

(1, 'Hung Kings Temple Festival', 'National festival honoring the legendary founders of Vietnam', 4, 4, 10, 10, 'Hung Kings Temple, Phu Tho Province', 'Free', '1 day', 'Celebrates Vietnamese national identity and ancient origins', 'Temple ceremonies, traditional performances, historical reenactments', 'Public holiday, visit temples, learn about Vietnamese origins', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

(1, 'Mid-Autumn Festival', 'Traditional children festival celebrating harvest moon and family unity', 9, 9, 15, 15, 'Nationwide, especially parks and public spaces', 'Free', '1 day', 'Ancient festival celebrating children, harvest, and family bonds', 'Lantern displays, mooncake sharing, cultural performances, children parades', 'Join lantern parades, try mooncakes, enjoy family activities', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'),

(1, 'Saigon Food Festival', 'Annual culinary celebration showcasing Vietnamese cuisine', 4, 4, 15, 20, 'Le Van Tam Park, District 1', '50,000 VND', '5 days', 'Promotes Vietnamese culinary heritage and local food culture', 'Cooking demonstrations, food stalls, cultural shows, chef competitions', 'Come hungry, try diverse regional specialties from across Vietnam', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=800&q=80'),

(1, 'Vesak Day', 'Buddhist festival celebrating Buddha birth, enlightenment and death', 5, 5, 15, 15, 'Jade Emperor Pagoda, temples citywide', 'Free', '1 day', 'Most sacred Buddhist holiday in Vietnam', 'Temple visits, meditation, lantern releases, vegetarian meals', 'Dress modestly, participate respectfully in temple ceremonies', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

-- Hanoi festivals (destination_id = 1002)
(1002, 'Tet Nguyen Dan', 'Vietnamese Lunar New Year - the most important celebration bringing families together', 1, 2, 29, 2, 'Nationwide', 'Free', '7 days', 'National holiday celebrating new beginnings, family reunion, and Vietnamese heritage', 'Dragon dances, fireworks, temple visits, family gatherings, traditional foods', 'Book accommodations early, expect closures, participate in temple visits', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

(1002, 'Hung Kings Temple Festival', 'National festival honoring the legendary founders of Vietnam', 4, 4, 10, 10, 'Hung Kings Temple, Phu Tho Province', 'Free', '1 day', 'Celebrates Vietnamese national identity and ancient origins', 'Temple ceremonies, traditional performances, historical reenactments', 'Public holiday, visit temples, learn about Vietnamese origins', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

(1002, 'Mid-Autumn Festival', 'Traditional children festival celebrating harvest moon and family unity', 9, 9, 15, 15, 'Nationwide, especially parks and public spaces', 'Free', '1 day', 'Ancient festival celebrating children, harvest, and family bonds', 'Lantern displays, mooncake sharing, cultural performances, children parades', 'Join lantern parades, try mooncakes, enjoy family activities', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'),

(1002, 'Hanoi Autumn Festival', 'Celebration of Hanoi beautiful autumn season with cultural performances', 10, 10, 1, 7, 'Old Quarter, Hoan Kiem Lake area', 'Free-200,000 VND', '7 days', 'Showcases Hanoi seasonal beauty and cultural heritage', 'Cultural performances, art exhibitions, traditional crafts, lake activities', 'Perfect weather for walking, enjoy street performances, visit lakes', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80'),

(1002, 'Temple of Literature Festival', 'Traditional ceremony honoring Confucius and celebrating education', 2, 2, 10, 15, 'Temple of Literature, Hanoi', '30,000 VND', '6 days', 'Celebrates Vietnamese commitment to education and learning', 'Traditional ceremonies, calligraphy demonstrations, scholarly competitions', 'Learn about Vietnamese education history, attend traditional ceremonies', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

(1002, 'Dong Da Hill Festival', 'Commemorates Emperor Quang Trung victory over Chinese invaders', 2, 2, 14, 14, 'Dong Da District, Hanoi', 'Free', '1 day', 'Important historical commemoration of Vietnamese independence spirit', 'Memorial ceremonies, historical reenactments, traditional music', 'Early morning for ceremonies, bring incense for offerings', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

(1002, 'Perfume Pagoda Festival', 'Spring pilgrimage to sacred Buddhist sites in the mountains', 2, 4, 1, 30, 'Perfume Pagoda, Hanoi', '100,000 VND', '60 days', 'Most important Buddhist pilgrimage in Vietnam', 'Mountain hiking, pagoda visits, boat rides, prayers', 'Wear comfortable shoes, bring water, expect crowds', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

-- Ha Long Bay festivals (destination_id = 1006)
(1006, 'Tet Nguyen Dan', 'Vietnamese Lunar New Year - the most important celebration bringing families together', 1, 2, 29, 2, 'Nationwide', 'Free', '7 days', 'National holiday celebrating new beginnings, family reunion, and Vietnamese heritage', 'Dragon dances, fireworks, temple visits, family gatherings, traditional foods', 'Book accommodations early, expect closures, participate in temple visits', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

(1006, 'Ha Long Bay Tourism Festival', 'Annual celebration promoting Ha Long Bay natural beauty and heritage', 4, 4, 28, 30, 'Ha Long Bay, Quang Ninh Province', 'Free-500,000 VND', '3 days', 'Promotes sustainable tourism and UNESCO World Heritage protection', 'Boat parades, cultural shows, seafood festivals, kayaking competitions', 'Book boat tours early, try local seafood, bring camera for stunning views', 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80'),

(1006, 'Mid-Autumn Festival', 'Traditional children festival celebrating harvest moon and family unity', 9, 9, 15, 15, 'Nationwide, especially parks and public spaces', 'Free', '1 day', 'Ancient festival celebrating children, harvest, and family bonds', 'Lantern displays, mooncake sharing, cultural performances, children parades', 'Join lantern parades, try mooncakes, enjoy family activities', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'),

-- Hoi An festivals (destination_id = 1007)
(1007, 'Tet Nguyen Dan', 'Vietnamese Lunar New Year - the most important celebration bringing families together', 1, 2, 29, 2, 'Nationwide', 'Free', '7 days', 'National holiday celebrating new beginnings, family reunion, and Vietnamese heritage', 'Dragon dances, fireworks, temple visits, family gatherings, traditional foods', 'Book accommodations early, expect closures, participate in temple visits', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'),

(1007, 'Hoi An Lantern Festival', 'Monthly full moon celebration with lantern displays and traditional performances', 1, 12, 14, 14, 'Hoi An Ancient Town', 'Free', '1 day monthly', 'Monthly celebration of traditional Vietnamese culture and unity', 'Lantern displays, traditional music, boat rides, cultural performances', 'Visit on 14th of lunar month, join lantern processions, take photos', 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80'),

(1007, 'Mid-Autumn Festival', 'Traditional children festival celebrating harvest moon and family unity', 9, 9, 15, 15, 'Hoi An Ancient Town', 'Free', '1 day', 'Ancient festival celebrating children, harvest, and family bonds', 'Lantern displays, mooncake sharing, cultural performances, children parades', 'Join lantern parades, try mooncakes, enjoy family activities', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80');