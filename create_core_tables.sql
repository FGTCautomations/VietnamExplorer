-- Create missing core content tables in Supabase

-- Create destinations table
CREATE TABLE IF NOT EXISTS destinations (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    name_key VARCHAR(255) NOT NULL,
    description_key TEXT,
    image_url TEXT,
    rating DECIMAL(3,2),
    attraction_count INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    image_id INTEGER
);

-- Create attractions table  
CREATE TABLE IF NOT EXISTS attractions (
    id SERIAL PRIMARY KEY,
    destination_id INTEGER REFERENCES destinations(id),
    name_key VARCHAR(255) NOT NULL,
    description_key TEXT,
    category VARCHAR(100),
    price VARCHAR(100),
    rating DECIMAL(3,2),
    website_url TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    image_id INTEGER,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    address TEXT,
    opening_hours TEXT,
    phone VARCHAR(50),
    google_place_id VARCHAR(255),
    google_rating DECIMAL(3,2),
    price_level INTEGER,
    user_ratings_total INTEGER,
    business_status VARCHAR(50),
    historical_background TEXT,
    cultural_significance TEXT,
    visitor_tips TEXT,
    best_time_to_visit TEXT
);

-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
    id SERIAL PRIMARY KEY,
    destination_id INTEGER REFERENCES destinations(id),
    name_key VARCHAR(255) NOT NULL,
    description_key TEXT,
    category VARCHAR(100),
    price_range VARCHAR(50),
    rating DECIMAL(3,2),
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    image_id INTEGER,
    address TEXT,
    phone VARCHAR(50),
    hours TEXT,
    specialties TEXT,
    ambiance TEXT,
    dietary_options TEXT,
    amenities TEXT,
    website_url TEXT,
    google_place_id VARCHAR(255),
    google_rating DECIMAL(3,2),
    price_level INTEGER,
    user_ratings_total INTEGER
);

-- Create festivals table
CREATE TABLE IF NOT EXISTS festivals (
    id SERIAL PRIMARY KEY,
    destination_id INTEGER REFERENCES destinations(id),
    name_key VARCHAR(255) NOT NULL,
    description_key TEXT,
    start_month INTEGER,
    end_month INTEGER,
    start_day INTEGER,
    end_day INTEGER,
    is_lunar BOOLEAN DEFAULT false,
    lunar_date VARCHAR(100),
    category VARCHAR(100),
    image_url TEXT,
    significance TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    location TEXT,
    duration_days INTEGER,
    ticket_price VARCHAR(100),
    visitor_tips TEXT,
    best_time_to_visit TEXT,
    cultural_importance TEXT,
    activities TEXT,
    image_id INTEGER
);

-- Create app_images table
CREATE TABLE IF NOT EXISTS app_images (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255),
    size INTEGER,
    mime_type VARCHAR(100),
    category VARCHAR(100),
    usage_context TEXT,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data for testing
INSERT INTO destinations (id, slug, name_key, description_key, featured, rating, attraction_count) VALUES
(1, 'ho-chi-minh-city', 'Ho Chi Minh City', 'Vietnam''s largest city and economic hub, formerly known as Saigon', true, 4.5, 6),
(1002, 'hanoi', 'Hanoi', 'The capital city of Vietnam, rich in history and culture', true, 4.4, 6),
(1003, 'ha-long-bay', 'Ha Long Bay', 'UNESCO World Heritage site famous for limestone karsts and emerald waters', true, 4.6, 5)
ON CONFLICT (id) DO UPDATE SET 
    name_key = EXCLUDED.name_key,
    description_key = EXCLUDED.description_key,
    featured = EXCLUDED.featured,
    rating = EXCLUDED.rating,
    attraction_count = EXCLUDED.attraction_count;

-- Insert sample attractions
INSERT INTO attractions (id, destination_id, name_key, description_key, category, price, rating) VALUES
(1, 1, 'War Remnants Museum', 'Museum showcasing the Vietnam War from Vietnamese perspective', 'Museum', 'Free', 4.3),
(2, 1, 'Ben Thanh Market', 'Famous central market for shopping and Vietnamese street food', 'Market', 'Free entry', 4.1),
(3, 1, 'Independence Palace', 'Historic palace, former workplace of the President of South Vietnam', 'Historical Site', '40,000 VND', 4.2),
(4, 1002, 'Temple of Literature', 'Vietnam''s first university and temple dedicated to Confucius', 'Temple', '30,000 VND', 4.4),
(5, 1002, 'Hoan Kiem Lake', 'Scenic lake in the heart of Hanoi''s Old Quarter', 'Lake', 'Free', 4.3),
(6, 1003, 'Ha Long Bay Cruise', 'Scenic cruise through limestone karsts and emerald waters', 'Natural Wonder', '500,000-2,000,000 VND', 4.6)
ON CONFLICT (id) DO UPDATE SET 
    name_key = EXCLUDED.name_key,
    description_key = EXCLUDED.description_key,
    category = EXCLUDED.category,
    price = EXCLUDED.price,
    rating = EXCLUDED.rating;