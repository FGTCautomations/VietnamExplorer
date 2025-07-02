-- Create comprehensive restaurants table for Supabase database
-- Run this in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS restaurants (
    id BIGSERIAL PRIMARY KEY,
    destination_id INTEGER NOT NULL,
    name_key TEXT NOT NULL,
    description_key TEXT NOT NULL,
    category TEXT NOT NULL,
    price_range TEXT NOT NULL,
    rating DECIMAL(2,1) NOT NULL,
    image_url TEXT NOT NULL,
    address TEXT NOT NULL,
    phone TEXT,
    opening_hours TEXT,
    website TEXT,
    google_maps_url TEXT,
    google_place_id TEXT,
    specialties TEXT,
    ambiance TEXT,
    dietary_options TEXT,
    amenities TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster destination queries
CREATE INDEX IF NOT EXISTS idx_restaurants_destination_id ON restaurants(destination_id);

-- Create index for rating-based filtering
CREATE INDEX IF NOT EXISTS idx_restaurants_rating ON restaurants(rating);

-- Enable replica identity for updates
ALTER TABLE restaurants REPLICA IDENTITY FULL;

-- Insert comment for table documentation
COMMENT ON TABLE restaurants IS 'Authentic Vietnamese restaurants extracted from Google Maps data';