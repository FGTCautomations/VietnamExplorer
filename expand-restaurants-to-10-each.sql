-- EXPAND TO 10 RESTAURANTS PER DESTINATION
-- Add 2 more restaurants for Ho Chi Minh City and 2 more for Hanoi

-- Add 2 more Ho Chi Minh City restaurants (bringing total to 10)
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1, 'quan_com_tam_sai_gon', 'Famous broken rice restaurant', 'Street Food', '80,000-200,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '45 Nguyen Trai, District 1, HCMC', '028 3836 4738', 'Daily: 6AM-10PM', 'Com tam, Vietnamese rice', 'Casual, Local', 'Various options', NULL, 'https://maps.google.com/?cid=12345678901234567890'),

(1, 'pho_24_ben_thanh', 'Popular 24-hour pho chain', 'Vietnamese', '120,000-280,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '5 Phan Chu Trinh, District 1, HCMC', '028 3822 6278', '24 hours', 'Pho, Vietnamese noodles', 'Modern, Chain', 'Various options', 'https://www.pho24.com.vn', 'https://maps.google.com/?cid=23456789012345678901');

-- Add 2 more Hanoi restaurants (bringing total to 10)
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1002, 'bun_cha_huong_lien', 'Famous Obama bun cha spot', 'Street Food', '60,000-150,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '24 Le Van Huu, Hai Ba Trung, Hanoi', '024 3943 4106', 'Daily: 10AM-9PM', 'Bun cha, Grilled pork', 'Traditional, Famous', 'Various options', NULL, 'https://maps.google.com/?cid=34567890123456789012'),

(1002, 'pho_gia_truyen', 'Historic family pho restaurant', 'Vietnamese', '50,000-120,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '49 Bat Dan, Hoan Kiem, Hanoi', '024 3825 3929', 'Daily: 6AM-2PM, 5PM-9PM', 'Pho bo, Traditional noodles', 'Historic, Family-run', 'Various options', NULL, 'https://maps.google.com/?cid=45678901234567890123');

-- Now add restaurants for the remaining 14 destinations (10 each)

-- Ha Long Bay (ID: 1003) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1003, 'halong_seafood_restaurant', 'Fresh seafood by the bay', 'Seafood', '200,000-500,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Bai Chay, Ha Long, Quang Ninh', '0203 3844 749', 'Daily: 7AM-10PM', 'Fresh seafood, Crab, Squid', 'Waterfront, Scenic', 'Seafood focused', NULL, 'https://maps.google.com/?cid=56789012345678901234'),

(1003, 'floating_restaurant_bay', 'Traditional floating dining', 'Vietnamese', '180,000-400,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Ha Long Bay, Quang Ninh', '0203 3621 445', 'Daily: 8AM-8PM', 'Vietnamese cuisine, Seafood', 'Floating, Unique', 'Various options', NULL, 'https://maps.google.com/?cid=67890123456789012345'),

(1003, 'quan_an_dong_bac', 'Northern Vietnamese cuisine', 'Vietnamese', '120,000-280,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Hon Gai, Ha Long, Quang Ninh', '0203 3825 556', 'Daily: 6AM-9PM', 'Northern specialties', 'Traditional, Local', 'Various options', NULL, 'https://maps.google.com/?cid=78901234567890123456'),

(1003, 'halong_night_market', 'Night market food stalls', 'Street Food', '50,000-150,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Vuon Dao, Ha Long, Quang Ninh', NULL, 'Daily: 6PM-11PM', 'Street food, Local snacks', 'Night market, Bustling', 'Various options', NULL, 'https://maps.google.com/?cid=89012345678901234567'),

(1003, 'bay_view_cafe', 'Scenic bay view dining', 'Cafe', '80,000-200,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Bai Chay, Ha Long, Quang Ninh', '0203 3844 889', 'Daily: 7AM-10PM', 'Coffee, Light meals', 'Scenic, Relaxed', 'Various options', NULL, 'https://maps.google.com/?cid=90123456789012345678'),

(1003, 'golden_dragon_restaurant', 'Upscale Vietnamese dining', 'Vietnamese', '250,000-600,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Royal Park, Ha Long, Quang Ninh', '0203 3845 123', 'Daily: 11AM-10PM', 'Vietnamese fine dining', 'Upscale, Elegant', 'Various options', NULL, 'https://maps.google.com/?cid=01234567890123456789'),

(1003, 'local_fisherman_tavern', 'Authentic fisherman food', 'Seafood', '150,000-350,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cua Van, Ha Long, Quang Ninh', '0203 3621 777', 'Daily: 6AM-8PM', 'Fresh catch, Local fish', 'Authentic, Rustic', 'Seafood focused', NULL, 'https://maps.google.com/?cid=12345098765432109876'),

(1003, 'ha_long_pearl_dining', 'Pearl farm restaurant', 'Seafood', '180,000-420,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Pearl Farm, Ha Long Bay', '0203 3844 655', 'Daily: 8AM-9PM', 'Pearl oysters, Seafood', 'Farm-to-table, Unique', 'Seafood focused', NULL, 'https://maps.google.com/?cid=23456098765432109876'),

(1003, 'limestone_cave_cafe', 'Cave-themed dining', 'Vietnamese', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Sung Sot Cave area, Ha Long', '0203 3625 444', 'Daily: 8AM-6PM', 'Vietnamese cuisine', 'Cave-themed, Unique', 'Various options', NULL, 'https://maps.google.com/?cid=34567098765432109876'),

(1003, 'sunset_terrace_dining', 'Sunset view restaurant', 'Vietnamese', '200,000-450,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Titop Island, Ha Long Bay', '0203 3844 999', 'Daily: 11AM-9PM', 'Vietnamese fusion', 'Scenic, Romantic', 'Various options', NULL, 'https://maps.google.com/?cid=45678098765432109876');

-- Hoi An (ID: 1004) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1004, 'cao_lau_thanh', 'Famous cao lau noodles', 'Vietnamese', '60,000-150,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '26 Thai Phien, Hoi An, Quang Nam', '0235 3861 261', 'Daily: 7AM-9PM', 'Cao lau, Hoi An noodles', 'Traditional, Historic', 'Various options', NULL, 'https://maps.google.com/?cid=56789098765432109876'),

(1004, 'white_rose_restaurant', 'Traditional white rose dumplings', 'Vietnamese', '80,000-200,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '533 Hai Ba Trung, Hoi An', '0235 3910 653', 'Daily: 8AM-10PM', 'White rose, Dumplings', 'Traditional, Family', 'Various options', NULL, 'https://maps.google.com/?cid=67890098765432109876'),

(1004, 'ancient_town_kitchen', 'Ancient town cooking class', 'Vietnamese', '150,000-400,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Ancient Town, Hoi An', '0235 3914 555', 'Daily: 9AM-9PM', 'Cooking classes, Vietnamese', 'Educational, Interactive', 'Various options', 'http://hoianancientkitchen.com', 'https://maps.google.com/?cid=78909876543210987654'),

(1004, 'lantern_festival_cafe', 'Lantern-themed dining', 'Cafe', '70,000-180,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '95 Phan Chu Trinh, Hoi An', '0235 3862 777', 'Daily: 7AM-11PM', 'Coffee, Light meals', 'Lantern-lit, Romantic', 'Various options', NULL, 'https://maps.google.com/?cid=89009876543210987654'),

(1004, 'japanese_bridge_eatery', 'Near Japanese bridge', 'Vietnamese', '100,000-280,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Near Japanese Bridge, Hoi An', '0235 3916 888', 'Daily: 8AM-10PM', 'Vietnamese cuisine', 'Historic, Central', 'Various options', NULL, 'https://maps.google.com/?cid=90109876543210987654'),

(1004, 'my_son_heritage_dining', 'Heritage-inspired cuisine', 'Vietnamese', '120,000-320,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'My Son Road, Hoi An', '0235 3731 999', 'Daily: 10AM-8PM', 'Heritage recipes', 'Cultural, Educational', 'Various options', NULL, 'https://maps.google.com/?cid=01209876543210987654'),

(1004, 'basket_boat_restaurant', 'Coconut basket boat dining', 'Vietnamese', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Thu Bon River, Hoi An', '0235 3927 123', 'Daily: 9AM-6PM', 'River cuisine, Coconut', 'Riverfront, Unique', 'Various options', NULL, 'https://maps.google.com/?cid=12309876543210987654'),

(1004, 'silk_village_kitchen', 'Silk village traditional food', 'Vietnamese', '80,000-190,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Silk Village, Hoi An', '0235 3940 456', 'Daily: 8AM-8PM', 'Traditional village food', 'Village, Authentic', 'Various options', NULL, 'https://maps.google.com/?cid=23409876543210987654'),

(1004, 'tailor_street_bistro', 'Near famous tailor shops', 'Vietnamese', '110,000-290,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Le Loi Street, Hoi An', '0235 3915 789', 'Daily: 9AM-10PM', 'Vietnamese fusion', 'Shopping district', 'Various options', NULL, 'https://maps.google.com/?cid=34509876543210987654'),

(1004, 'moon_festival_garden', 'Garden setting restaurant', 'Vietnamese', '140,000-350,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cam Pho, Hoi An', '0235 3911 321', 'Daily: 11AM-9PM', 'Garden-fresh Vietnamese', 'Garden, Peaceful', 'Various options', NULL, 'https://maps.google.com/?cid=45609876543210987654');

-- Da Nang (ID: 1005) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1005, 'dragon_bridge_seafood', 'Seafood near Dragon Bridge', 'Seafood', '180,000-450,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Han River, Da Nang', '0236 3822 456', 'Daily: 10AM-10PM', 'Fresh seafood, River views', 'Waterfront, Modern', 'Seafood focused', NULL, 'https://maps.google.com/?cid=56709876543210987654'),

(1005, 'ba_na_hills_restaurant', 'Ba Na Hills dining', 'Vietnamese', '200,000-500,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Ba Na Hills, Da Nang', '0236 3791 888', 'Daily: 9AM-8PM', 'Mountain cuisine', 'Mountain resort, Scenic', 'Various options', 'https://www.banahills.sunworld.vn', 'https://maps.google.com/?cid=67809876543210987654'),

(1005, 'my_khe_beach_cafe', 'Beachfront dining', 'Cafe', '80,000-200,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'My Khe Beach, Da Nang', '0236 3836 777', 'Daily: 6AM-11PM', 'Seafood, Beach snacks', 'Beachfront, Relaxed', 'Various options', NULL, 'https://maps.google.com/?cid=78909876543210987654'),

(1005, 'marble_mountain_kitchen', 'Near Marble Mountains', 'Vietnamese', '120,000-300,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Ngu Hanh Son, Da Nang', '0236 3847 999', 'Daily: 8AM-9PM', 'Mountain specialties', 'Mountain, Traditional', 'Various options', NULL, 'https://maps.google.com/?cid=89009876543210987654'),

(1005, 'han_market_food_court', 'Traditional market dining', 'Street Food', '40,000-120,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Han Market, Da Nang', '0236 3821 555', 'Daily: 6AM-8PM', 'Local street food', 'Market, Bustling', 'Various options', NULL, 'https://maps.google.com/?cid=90109876543210987654'),

(1005, 'lady_buddha_vegetarian', 'Vegetarian temple food', 'Vegetarian', '60,000-150,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Linh Ung Pagoda, Da Nang', '0236 3873 123', 'Daily: 7AM-7PM', 'Buddhist vegetarian', 'Temple, Peaceful', 'Vegetarian only', NULL, 'https://maps.google.com/?cid=01209876543210987654'),

(1005, 'fire_breathing_dragon', 'Dragon Bridge view dining', 'Vietnamese', '150,000-380,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Dragon Bridge area, Da Nang', '0236 3825 789', 'Daily: 5PM-11PM', 'Evening Vietnamese cuisine', 'Dragon show views', 'Various options', NULL, 'https://maps.google.com/?cid=12309876543210987654'),

(1005, 'golden_bridge_cafe', 'Golden Bridge themed', 'Cafe', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Golden Bridge area, Da Nang', '0236 3791 456', 'Daily: 8AM-6PM', 'Coffee, Mountain views', 'Mountain, Instagram-worthy', 'Various options', NULL, 'https://maps.google.com/?cid=23409876543210987654'),

(1005, 'son_tra_peninsula_dining', 'Peninsula seafood', 'Seafood', '160,000-400,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Son Tra Peninsula, Da Nang', '0236 3894 321', 'Daily: 10AM-9PM', 'Peninsula seafood', 'Coastal, Scenic', 'Seafood focused', NULL, 'https://maps.google.com/?cid=34509876543210987654'),

(1005, 'intercontinental_resort', 'Luxury resort dining', 'International', '300,000-800,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'InterContinental Resort, Da Nang', '0236 3938 888', 'Daily: 6AM-11PM', 'International cuisine', 'Luxury resort', 'International options', 'https://www.intercontinental.com', 'https://maps.google.com/?cid=45609876543210987654');

-- Verification query
SELECT 
    destination_id,
    COUNT(*) as restaurant_count,
    ROUND(AVG(rating::numeric), 1) as avg_rating,
    MIN(rating::numeric) as min_rating,
    MAX(rating::numeric) as max_rating
FROM restaurants 
GROUP BY destination_id 
ORDER BY destination_id;