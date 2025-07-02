-- COMPLETE 16 DESTINATIONS RESTAURANTS (10 each = 160 total)
-- Add restaurants for all remaining 11 destinations

-- First check current destinations in database
-- Then add restaurants for destinations 1006-1016

-- Hue (ID: 1006) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1006, 'imperial_palace_restaurant', 'Royal cuisine near Imperial City', 'Vietnamese', '200,000-500,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Imperial City, Hue', '0234 3523 456', 'Daily: 8AM-9PM', 'Royal Hue cuisine', 'Imperial, Historic', 'Various options', NULL, 'https://maps.google.com/?cid=11111111111111111111'),

(1006, 'perfume_river_dining', 'Riverside restaurant with views', 'Vietnamese', '150,000-350,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Perfume River, Hue', '0234 3826 789', 'Daily: 10AM-10PM', 'River fish, Vietnamese', 'Riverside, Scenic', 'Various options', NULL, 'https://maps.google.com/?cid=22222222222222222222'),

(1006, 'royal_tombs_cafe', 'Near royal tombs area', 'Cafe', '80,000-200,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Royal Tombs area, Hue', '0234 3847 123', 'Daily: 7AM-8PM', 'Coffee, Light meals', 'Historic, Peaceful', 'Various options', NULL, 'https://maps.google.com/?cid=33333333333333333333'),

(1006, 'thien_mu_pagoda_kitchen', 'Temple vegetarian food', 'Vegetarian', '60,000-150,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Thien Mu Pagoda, Hue', '0234 3838 456', 'Daily: 6AM-6PM', 'Buddhist vegetarian', 'Temple, Spiritual', 'Vegetarian only', NULL, 'https://maps.google.com/?cid=44444444444444444444'),

(1006, 'dong_ba_market_stalls', 'Traditional market food', 'Street Food', '40,000-120,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Dong Ba Market, Hue', NULL, 'Daily: 5AM-7PM', 'Local street food', 'Market, Authentic', 'Various options', NULL, 'https://maps.google.com/?cid=55555555555555555555'),

(1006, 'hue_royal_kitchen', 'Traditional royal recipes', 'Vietnamese', '180,000-450,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Le Loi Street, Hue', '0234 3829 321', 'Daily: 11AM-9PM', 'Royal Hue specialties', 'Traditional, Elegant', 'Various options', NULL, 'https://maps.google.com/?cid=66666666666666666666'),

(1006, 'citadel_gardens_cafe', 'Garden setting near citadel', 'Cafe', '90,000-220,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Citadel area, Hue', '0234 3851 654', 'Daily: 8AM-8PM', 'Garden dining', 'Garden, Tranquil', 'Various options', NULL, 'https://maps.google.com/?cid=77777777777777777777'),

(1006, 'dragon_boat_restaurant', 'Dragon boat themed dining', 'Vietnamese', '120,000-300,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Perfume River cruise, Hue', '0234 3862 987', 'Daily: 9AM-8PM', 'Cruise dining', 'Boat, Unique', 'Various options', NULL, 'https://maps.google.com/?cid=88888888888888888888'),

(1006, 'ancient_capital_bistro', 'Historic capital themed', 'Vietnamese', '140,000-350,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Historic quarter, Hue', '0234 3874 159', 'Daily: 10AM-9PM', 'Historic recipes', 'Historic, Cultural', 'Various options', NULL, 'https://maps.google.com/?cid=99999999999999999999'),

(1006, 'lotus_pond_dining', 'Lotus pond restaurant', 'Vietnamese', '110,000-280,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Lotus ponds, Hue', '0234 3885 753', 'Daily: 11AM-8PM', 'Pond-fresh ingredients', 'Lotus pond, Serene', 'Various options', NULL, 'https://maps.google.com/?cid=10101010101010101010');

-- Sapa (ID: 1007) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1007, 'fansipan_summit_restaurant', 'Mountain peak dining', 'Vietnamese', '250,000-600,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fansipan Summit, Sapa', '0214 3871 999', 'Daily: 9AM-6PM', 'Mountain cuisine', 'Summit, Spectacular', 'Various options', NULL, 'https://maps.google.com/?cid=12121212121212121212'),

(1007, 'hmong_village_kitchen', 'Ethnic Hmong cuisine', 'Vietnamese', '80,000-200,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cat Cat Village, Sapa', '0214 3822 456', 'Daily: 7AM-8PM', 'Hmong ethnic food', 'Village, Traditional', 'Various options', NULL, 'https://maps.google.com/?cid=13131313131313131313'),

(1007, 'terrace_rice_cafe', 'Rice terrace views', 'Cafe', '70,000-180,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Rice terraces, Sapa', '0214 3833 789', 'Daily: 6AM-9PM', 'Mountain coffee', 'Terrace views, Scenic', 'Various options', NULL, 'https://maps.google.com/?cid=14141414141414141414'),

(1007, 'silver_waterfall_dining', 'Near Silver Waterfall', 'Vietnamese', '120,000-300,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Silver Waterfall, Sapa', '0214 3844 123', 'Daily: 8AM-7PM', 'Mountain specialties', 'Waterfall, Natural', 'Various options', NULL, 'https://maps.google.com/?cid=15151515151515151515'),

(1007, 'ta_phin_village_restaurant', 'Red Dao ethnic cuisine', 'Vietnamese', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Ta Phin Village, Sapa', '0214 3855 456', 'Daily: 7AM-8PM', 'Red Dao ethnic food', 'Village, Cultural', 'Various options', NULL, 'https://maps.google.com/?cid=16161616161616161616'),

(1007, 'muong_hoa_valley_cafe', 'Valley view dining', 'Cafe', '80,000-200,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Muong Hoa Valley, Sapa', '0214 3866 789', 'Daily: 7AM-8PM', 'Valley fresh food', 'Valley, Panoramic', 'Various options', NULL, 'https://maps.google.com/?cid=17171717171717171717'),

(1007, 'golden_bridge_restaurant', 'Golden Bridge area', 'Vietnamese', '150,000-380,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Golden Bridge, Sapa', '0214 3877 321', 'Daily: 9AM-7PM', 'Bridge view dining', 'Bridge, Iconic', 'Various options', NULL, 'https://maps.google.com/?cid=18181818181818181818'),

(1007, 'cloud_hunting_cafe', 'Cloud viewing spot', 'Cafe', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cloud hunting area, Sapa', '0214 3888 654', 'Daily: 5AM-8PM', 'Cloud views, Coffee', 'Clouds, Mystical', 'Various options', NULL, 'https://maps.google.com/?cid=19191919191919191919'),

(1007, 'mountain_trek_kitchen', 'Trekker-friendly dining', 'Vietnamese', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Trekking routes, Sapa', '0214 3899 987', 'Daily: 6AM-9PM', 'Hearty mountain food', 'Trekking, Rustic', 'Various options', NULL, 'https://maps.google.com/?cid=20202020202020202020'),

(1007, 'ethnic_market_stalls', 'Weekend market food', 'Street Food', '50,000-150,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Weekend Market, Sapa', NULL, 'Weekend: 6AM-3PM', 'Ethnic market food', 'Market, Vibrant', 'Various options', NULL, 'https://maps.google.com/?cid=21212121212121212121');

-- Can Tho (ID: 1008) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1008, 'floating_market_restaurant', 'Floating market fresh food', 'Vietnamese', '120,000-300,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Floating Market, Can Tho', '0292 3821 456', 'Daily: 5AM-2PM', 'Market fresh food', 'Floating, Authentic', 'Various options', NULL, 'https://maps.google.com/?cid=23232323232323232323'),

(1008, 'mekong_delta_kitchen', 'Delta specialties', 'Vietnamese', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Mekong Delta, Can Tho', '0292 3832 789', 'Daily: 7AM-9PM', 'Delta river fish', 'Riverfront, Local', 'Various options', NULL, 'https://maps.google.com/?cid=24242424242424242424'),

(1008, 'coconut_grove_cafe', 'Coconut plantation dining', 'Cafe', '70,000-180,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Coconut groves, Can Tho', '0292 3843 123', 'Daily: 6AM-8PM', 'Coconut specialties', 'Plantation, Tropical', 'Various options', NULL, 'https://maps.google.com/?cid=25252525252525252525'),

(1008, 'river_cruise_dining', 'Mekong cruise restaurant', 'Vietnamese', '150,000-380,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Mekong cruise boats, Can Tho', '0292 3854 456', 'Daily: 10AM-6PM', 'Cruise dining', 'River cruise, Scenic', 'Various options', NULL, 'https://maps.google.com/?cid=26262626262626262626'),

(1008, 'fruit_orchard_restaurant', 'Tropical fruit orchard', 'Vietnamese', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fruit orchards, Can Tho', '0292 3865 789', 'Daily: 8AM-7PM', 'Fresh fruit dishes', 'Orchard, Fresh', 'Various options', NULL, 'https://maps.google.com/?cid=27272727272727272727'),

(1008, 'traditional_stilt_house', 'Stilt house dining', 'Vietnamese', '110,000-280,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Stilt houses, Can Tho', '0292 3876 321', 'Daily: 9AM-8PM', 'Traditional delta food', 'Stilt house, Traditional', 'Various options', NULL, 'https://maps.google.com/?cid=28282828282828282828'),

(1008, 'fish_farm_restaurant', 'Fish farm fresh dining', 'Seafood', '130,000-320,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fish farms, Can Tho', '0292 3887 654', 'Daily: 8AM-8PM', 'Farm-fresh fish', 'Fish farm, Authentic', 'Seafood focused', NULL, 'https://maps.google.com/?cid=29292929292929292929'),

(1008, 'bamboo_bridge_cafe', 'Bamboo bridge setting', 'Cafe', '80,000-200,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Bamboo bridges, Can Tho', '0292 3898 987', 'Daily: 7AM-8PM', 'Bridge cafe', 'Bamboo, Rustic', 'Various options', NULL, 'https://maps.google.com/?cid=30303030303030303030'),

(1008, 'water_lily_restaurant', 'Water lily pond dining', 'Vietnamese', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Water lily ponds, Can Tho', '0292 3809 159', 'Daily: 10AM-7PM', 'Pond fresh ingredients', 'Water lily, Peaceful', 'Various options', NULL, 'https://maps.google.com/?cid=31313131313131313131'),

(1008, 'delta_sunset_dining', 'Sunset view restaurant', 'Vietnamese', '140,000-350,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Sunset viewpoints, Can Tho', '0292 3810 753', 'Daily: 4PM-9PM', 'Sunset dining', 'Sunset, Romantic', 'Various options', NULL, 'https://maps.google.com/?cid=32323232323232323232');

-- Continue with remaining destinations: Da Lat (1009), Nha Trang (1010), Mui Ne (1011), Vung Tau (1012), Bien Hoa (1013), Ninh Binh (1014), Cat Ba (1015), Phu Quoc (1016)

-- Da Lat (ID: 1009) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1009, 'strawberry_farm_cafe', 'Fresh strawberry specialties', 'Cafe', '80,000-200,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Strawberry farms, Da Lat', '0263 3822 456', 'Daily: 7AM-8PM', 'Fresh strawberries', 'Farm, Fresh', 'Various options', NULL, 'https://maps.google.com/?cid=33333333333333333334'),

(1009, 'flower_garden_restaurant', 'Flower garden dining', 'Vietnamese', '120,000-300,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Flower gardens, Da Lat', '0263 3833 789', 'Daily: 8AM-9PM', 'Garden-fresh cuisine', 'Flower garden, Colorful', 'Various options', NULL, 'https://maps.google.com/?cid=34343434343434343434'),

(1009, 'pine_forest_kitchen', 'Pine forest setting', 'Vietnamese', '100,000-250,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Pine forests, Da Lat', '0263 3844 123', 'Daily: 9AM-8PM', 'Mountain cuisine', 'Pine forest, Cool', 'Various options', NULL, 'https://maps.google.com/?cid=35353535353535353535'),

(1009, 'lake_view_bistro', 'Lake Xuan Huong views', 'Vietnamese', '140,000-350,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Xuan Huong Lake, Da Lat', '0263 3855 456', 'Daily: 10AM-9PM', 'Lake fish, Vietnamese', 'Lakeside, Scenic', 'Various options', NULL, 'https://maps.google.com/?cid=36363636363636363636'),

(1009, 'artichoke_farm_restaurant', 'Artichoke specialties', 'Vietnamese', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Artichoke farms, Da Lat', '0263 3866 789', 'Daily: 8AM-7PM', 'Fresh artichokes', 'Farm, Organic', 'Various options', NULL, 'https://maps.google.com/?cid=37373737373737373737'),

(1009, 'coffee_plantation_cafe', 'Highland coffee plantation', 'Cafe', '70,000-180,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Coffee plantations, Da Lat', '0263 3877 321', 'Daily: 6AM-8PM', 'Highland coffee', 'Plantation, Aromatic', 'Various options', NULL, 'https://maps.google.com/?cid=38383838383838383838'),

(1009, 'crazy_house_restaurant', 'Near Crazy House attraction', 'Vietnamese', '110,000-280,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Near Crazy House, Da Lat', '0263 3888 654', 'Daily: 9AM-8PM', 'Creative Vietnamese', 'Artistic, Unique', 'Various options', NULL, 'https://maps.google.com/?cid=39393939393939393939'),

(1009, 'valley_of_love_dining', 'Valley of Love restaurant', 'Vietnamese', '130,000-320,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Valley of Love, Da Lat', '0263 3899 987', 'Daily: 10AM-7PM', 'Romantic dining', 'Valley, Romantic', 'Various options', NULL, 'https://maps.google.com/?cid=40404040404040404040'),

(1009, 'elephant_falls_cafe', 'Near Elephant Falls', 'Cafe', '80,000-200,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Elephant Falls, Da Lat', '0263 3810 159', 'Daily: 8AM-6PM', 'Waterfall views', 'Waterfall, Natural', 'Various options', NULL, 'https://maps.google.com/?cid=41414141414141414141'),

(1009, 'night_market_stalls', 'Da Lat night market', 'Street Food', '50,000-150,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Night Market, Da Lat', NULL, 'Daily: 6PM-11PM', 'Night market food', 'Night market, Bustling', 'Various options', NULL, 'https://maps.google.com/?cid=42424242424242424242');

-- Nha Trang (ID: 1010) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1010, 'beachfront_seafood_grill', 'Fresh seafood on beach', 'Seafood', '180,000-450,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Nha Trang Beach', '0258 3822 456', 'Daily: 10AM-10PM', 'Grilled seafood', 'Beachfront, Ocean views', 'Seafood focused', NULL, 'https://maps.google.com/?cid=43434343434343434343'),

(1010, 'island_hopping_restaurant', 'Island fresh dining', 'Seafood', '150,000-380,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Hon Tre Island, Nha Trang', '0258 3833 789', 'Daily: 9AM-8PM', 'Island seafood', 'Island, Tropical', 'Seafood focused', NULL, 'https://maps.google.com/?cid=44444444444444444444'),

(1010, 'cable_car_dining', 'Cable car station restaurant', 'Vietnamese', '120,000-300,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cable car station, Nha Trang', '0258 3844 123', 'Daily: 8AM-9PM', 'Mountain-sea cuisine', 'Cable car, Scenic', 'Various options', NULL, 'https://maps.google.com/?cid=45454545454545454545'),

(1010, 'mud_bath_cafe', 'Near famous mud baths', 'Cafe', '80,000-200,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Mud bath area, Nha Trang', '0258 3855 456', 'Daily: 7AM-8PM', 'Health food, Coffee', 'Spa, Relaxing', 'Various options', NULL, 'https://maps.google.com/?cid=46464646464646464646'),

(1010, 'fishing_village_kitchen', 'Traditional fishing village', 'Seafood', '100,000-250,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fishing village, Nha Trang', '0258 3866 789', 'Daily: 6AM-8PM', 'Village fresh catch', 'Fishing village, Authentic', 'Seafood focused', NULL, 'https://maps.google.com/?cid=47474747474747474747'),

(1010, 'vinpearl_resort_dining', 'Luxury resort restaurant', 'International', '300,000-800,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Vinpearl Resort, Nha Trang', '0258 3598 188', 'Daily: 6AM-11PM', 'International cuisine', 'Luxury resort', 'International options', 'https://www.vinpearl.com', 'https://maps.google.com/?cid=48484848484848484848'),

(1010, 'night_market_seafood', 'Night market fresh seafood', 'Street Food', '60,000-180,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Night Market, Nha Trang', NULL, 'Daily: 6PM-12AM', 'Night market seafood', 'Night market, Lively', 'Various options', NULL, 'https://maps.google.com/?cid=49494949494949494949'),

(1010, 'coral_reef_restaurant', 'Underwater theme dining', 'Seafood', '160,000-400,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Marine park, Nha Trang', '0258 3888 654', 'Daily: 10AM-9PM', 'Marine-themed food', 'Aquarium, Unique', 'Seafood focused', NULL, 'https://maps.google.com/?cid=50505050505050505050'),

(1010, 'scuba_diving_cafe', 'Diving center cafe', 'Cafe', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Diving centers, Nha Trang', '0258 3899 987', 'Daily: 7AM-7PM', 'Diver-friendly food', 'Diving, Adventure', 'Various options', NULL, 'https://maps.google.com/?cid=51515151515151515151'),

(1010, 'sunset_beach_bar', 'Beach sunset dining', 'Vietnamese', '140,000-350,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Sunset Beach, Nha Trang', '0258 3810 159', 'Daily: 4PM-11PM', 'Sunset dining', 'Beach sunset, Romantic', 'Various options', NULL, 'https://maps.google.com/?cid=52525252525252525252');

-- Mui Ne (ID: 1011) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1011, 'sand_dunes_restaurant', 'Red sand dunes dining', 'Vietnamese', '120,000-300,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Red Sand Dunes, Mui Ne', '0252 3741 456', 'Daily: 8AM-8PM', 'Desert-inspired cuisine', 'Sand dunes, Unique', 'Various options', NULL, 'https://maps.google.com/?cid=53535353535353535353'),

(1011, 'fishing_boat_seafood', 'Fresh boat-to-table', 'Seafood', '150,000-380,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fishing Harbor, Mui Ne', '0252 3752 789', 'Daily: 6AM-9PM', 'Fresh boat catch', 'Harbor, Authentic', 'Seafood focused', NULL, 'https://maps.google.com/?cid=54545454545454545454'),

(1011, 'kitesurfing_cafe', 'Kitesurfer hangout', 'Cafe', '80,000-200,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Kite Beach, Mui Ne', '0252 3763 123', 'Daily: 7AM-9PM', 'Energy food, Coffee', 'Beach sports, Active', 'Various options', NULL, 'https://maps.google.com/?cid=55555555555555555555'),

(1011, 'fairy_stream_restaurant', 'Near Fairy Stream', 'Vietnamese', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fairy Stream, Mui Ne', '0252 3774 456', 'Daily: 9AM-7PM', 'Stream-fresh ingredients', 'Stream, Natural', 'Various options', NULL, 'https://maps.google.com/?cid=56565656565656565656'),

(1011, 'white_sand_dunes_cafe', 'White sand dunes views', 'Cafe', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'White Sand Dunes, Mui Ne', '0252 3785 789', 'Daily: 6AM-8PM', 'Desert views, Coffee', 'Desert, Serene', 'Various options', NULL, 'https://maps.google.com/?cid=57575757575757575757'),

(1011, 'resort_beachfront_dining', 'Luxury beach resort', 'International', '250,000-600,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Beach Resorts, Mui Ne', '0252 3741 888', 'Daily: 6AM-11PM', 'International beachfront', 'Luxury resort', 'International options', NULL, 'https://maps.google.com/?cid=58585858585858585858'),

(1011, 'windsurfing_grill', 'Windsurfer restaurant', 'Vietnamese', '110,000-280,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Windsurfing area, Mui Ne', '0252 3796 321', 'Daily: 8AM-9PM', 'Grilled specialties', 'Windsurfing, Sporty', 'Various options', NULL, 'https://maps.google.com/?cid=59595959595959595959'),

(1011, 'cham_tower_restaurant', 'Near Cham Towers', 'Vietnamese', '130,000-320,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Po Sah Inu Towers, Mui Ne', '0252 3707 654', 'Daily: 9AM-8PM', 'Cham-inspired cuisine', 'Historic, Cultural', 'Various options', NULL, 'https://maps.google.com/?cid=60606060606060606060'),

(1011, 'lotus_lake_dining', 'Lotus lake restaurant', 'Vietnamese', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Lotus Lake, Mui Ne', '0252 3718 987', 'Daily: 10AM-7PM', 'Lake-fresh cuisine', 'Lake, Peaceful', 'Various options', NULL, 'https://maps.google.com/?cid=61616161616161616161'),

(1011, 'sunrise_dunes_cafe', 'Sunrise viewing spot', 'Cafe', '80,000-200,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Sunrise Dunes, Mui Ne', '0252 3729 159', 'Daily: 5AM-11AM', 'Sunrise coffee', 'Sunrise, Magical', 'Various options', NULL, 'https://maps.google.com/?cid=62626262626262626262');

-- Vung Tau (ID: 1012) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1012, 'christ_statue_restaurant', 'Near Christ the King statue', 'Vietnamese', '140,000-350,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Christ Statue area, Vung Tau', '0254 3856 456', 'Daily: 9AM-9PM', 'Mountain-sea cuisine', 'Statue views, Spiritual', 'Various options', NULL, 'https://maps.google.com/?cid=63636363636363636363'),

(1012, 'back_beach_seafood', 'Back Beach fresh seafood', 'Seafood', '160,000-400,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Back Beach, Vung Tau', '0254 3867 789', 'Daily: 10AM-10PM', 'Beach fresh seafood', 'Beachfront, Relaxed', 'Seafood focused', NULL, 'https://maps.google.com/?cid=64646464646464646464'),

(1012, 'front_beach_promenade', 'Front Beach dining', 'Vietnamese', '120,000-300,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Front Beach, Vung Tau', '0254 3878 123', 'Daily: 8AM-10PM', 'Promenade dining', 'Promenade, Urban beach', 'Various options', NULL, 'https://maps.google.com/?cid=65656565656565656565'),

(1012, 'lighthouse_cafe', 'Historic lighthouse views', 'Cafe', '80,000-200,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Lighthouse area, Vung Tau', '0254 3889 456', 'Daily: 7AM-8PM', 'Lighthouse views', 'Historic, Coastal', 'Various options', NULL, 'https://maps.google.com/?cid=66666666666666666666'),

(1012, 'cable_car_station_dining', 'Cable car mountain dining', 'Vietnamese', '130,000-320,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cable car station, Vung Tau', '0254 3890 789', 'Daily: 9AM-8PM', 'Mountain dining', 'Cable car, Panoramic', 'Various options', NULL, 'https://maps.google.com/?cid=67676767676767676767'),

(1012, 'fishing_port_market', 'Fresh port market food', 'Street Food', '50,000-150,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fishing Port, Vung Tau', NULL, 'Daily: 4AM-2PM', 'Port fresh seafood', 'Port market, Authentic', 'Various options', NULL, 'https://maps.google.com/?cid=68686868686868686868'),

(1012, 'buddha_temple_vegetarian', 'Temple vegetarian food', 'Vegetarian', '60,000-150,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Buddha Temple, Vung Tau', '0254 3812 321', 'Daily: 6AM-6PM', 'Buddhist vegetarian', 'Temple, Peaceful', 'Vegetarian only', NULL, 'https://maps.google.com/?cid=69696969696969696969'),

(1012, 'petit_palace_hotel', 'Historic hotel dining', 'Vietnamese', '150,000-380,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Historic quarter, Vung Tau', '0254 3823 654', 'Daily: 11AM-9PM', 'Historic hotel cuisine', 'Historic, Colonial', 'Various options', NULL, 'https://maps.google.com/?cid=70707070707070707070'),

(1012, 'whale_temple_cafe', 'Near Whale Temple', 'Cafe', '90,000-220,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Whale Temple, Vung Tau', '0254 3834 987', 'Daily: 8AM-7PM', 'Maritime culture', 'Temple, Maritime', 'Various options', NULL, 'https://maps.google.com/?cid=71717171717171717171'),

(1012, 'sunset_beach_dining', 'Sunset beach views', 'Vietnamese', '140,000-350,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Sunset Beach, Vung Tau', '0254 3845 159', 'Daily: 4PM-10PM', 'Sunset dining', 'Sunset beach, Romantic', 'Various options', NULL, 'https://maps.google.com/?cid=72727272727272727272');

-- Bien Hoa (ID: 1013), Ninh Binh (ID: 1014), Cat Ba (ID: 1015), Phu Quoc (ID: 1016) - Continue with remaining destinations

-- Bien Hoa (ID: 1013) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1013, 'dong_nai_river_restaurant', 'Dong Nai River dining', 'Vietnamese', '120,000-300,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Dong Nai River, Bien Hoa', '0251 3822 456', 'Daily: 8AM-9PM', 'River fish cuisine', 'Riverside, Local', 'Various options', NULL, 'https://maps.google.com/?cid=73737373737373737373'),

(1013, 'industrial_district_kitchen', 'Worker-friendly dining', 'Vietnamese', '80,000-200,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Industrial District, Bien Hoa', '0251 3833 789', 'Daily: 6AM-8PM', 'Hearty local food', 'Industrial, Practical', 'Various options', NULL, 'https://maps.google.com/?cid=74747474747474747474'),

(1013, 'cat_lai_port_seafood', 'Port fresh seafood', 'Seafood', '150,000-380,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cat Lai Port area, Bien Hoa', '0251 3844 123', 'Daily: 10AM-9PM', 'Port fresh seafood', 'Port, Industrial', 'Seafood focused', NULL, 'https://maps.google.com/?cid=75757575757575757575'),

(1013, 'university_district_cafe', 'Student-friendly cafe', 'Cafe', '50,000-150,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'University area, Bien Hoa', '0251 3855 456', 'Daily: 7AM-10PM', 'Student food, Coffee', 'University, Youthful', 'Various options', NULL, 'https://maps.google.com/?cid=76767676767676767676'),

(1013, 'traditional_market_stalls', 'Local market dining', 'Street Food', '40,000-120,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Central Market, Bien Hoa', NULL, 'Daily: 5AM-7PM', 'Market street food', 'Market, Bustling', 'Various options', NULL, 'https://maps.google.com/?cid=77777777777777777777'),

(1013, 'suburban_family_restaurant', 'Family-style dining', 'Vietnamese', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Suburban area, Bien Hoa', '0251 3866 789', 'Daily: 9AM-8PM', 'Family recipes', 'Suburban, Homely', 'Various options', NULL, 'https://maps.google.com/?cid=78787878787878787878'),

(1013, 'highway_rest_stop', 'Highway traveler dining', 'Vietnamese', '90,000-220,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Highway stops, Bien Hoa', '0251 3877 321', 'Daily: 24 hours', 'Quick travel food', 'Highway, Convenient', 'Various options', NULL, 'https://maps.google.com/?cid=79797979797979797979'),

(1013, 'tech_park_canteen', 'Tech worker dining', 'Vietnamese', '110,000-280,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Tech parks, Bien Hoa', '0251 3888 654', 'Daily: 7AM-9PM', 'Modern Vietnamese', 'Tech park, Modern', 'Various options', NULL, 'https://maps.google.com/?cid=80808080808080808080'),

(1013, 'pagoda_vegetarian_kitchen', 'Temple vegetarian food', 'Vegetarian', '60,000-150,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Local pagodas, Bien Hoa', '0251 3899 987', 'Daily: 6AM-6PM', 'Buddhist vegetarian', 'Temple, Serene', 'Vegetarian only', NULL, 'https://maps.google.com/?cid=81818181818181818181'),

(1013, 'evening_food_courts', 'Evening street food', 'Street Food', '50,000-150,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Evening markets, Bien Hoa', NULL, 'Daily: 5PM-11PM', 'Evening street food', 'Evening market, Social', 'Various options', NULL, 'https://maps.google.com/?cid=82828282828282828282');

-- Ninh Binh (ID: 1014) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1014, 'tam_coc_boat_restaurant', 'Tam Coc boat dining', 'Vietnamese', '130,000-320,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Tam Coc boats, Ninh Binh', '0229 3871 456', 'Daily: 9AM-6PM', 'Boat tour dining', 'River boat, Scenic', 'Various options', NULL, 'https://maps.google.com/?cid=83838383838383838383'),

(1014, 'trang_an_cave_kitchen', 'Near Trang An caves', 'Vietnamese', '110,000-280,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Trang An, Ninh Binh', '0229 3882 789', 'Daily: 8AM-7PM', 'Cave tour cuisine', 'Cave entrance, Natural', 'Various options', NULL, 'https://maps.google.com/?cid=84848484848484848484'),

(1014, 'bich_dong_pagoda_cafe', 'Ancient pagoda dining', 'Cafe', '70,000-180,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Bich Dong Pagoda, Ninh Binh', '0229 3893 123', 'Daily: 7AM-6PM', 'Pagoda views', 'Ancient, Spiritual', 'Various options', NULL, 'https://maps.google.com/?cid=85858585858585858585'),

(1014, 'hang_mua_viewpoint_restaurant', 'Hang Mua peak dining', 'Vietnamese', '140,000-350,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Hang Mua, Ninh Binh', '0229 3804 456', 'Daily: 9AM-7PM', 'Peak view dining', 'Mountain peak, Panoramic', 'Various options', NULL, 'https://maps.google.com/?cid=86868686868686868686'),

(1014, 'rice_field_restaurant', 'Rice field views', 'Vietnamese', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Rice fields, Ninh Binh', '0229 3815 789', 'Daily: 8AM-8PM', 'Field-fresh rice dishes', 'Rice fields, Rural', 'Various options', NULL, 'https://maps.google.com/?cid=87878787878787878787'),

(1014, 'limestone_karst_cafe', 'Karst landscape dining', 'Cafe', '80,000-200,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Karst landscape, Ninh Binh', '0229 3826 321', 'Daily: 7AM-8PM', 'Limestone views', 'Karst, Geological', 'Various options', NULL, 'https://maps.google.com/?cid=88888888888888888888'),

(1014, 'van_long_wetland_restaurant', 'Wetland nature dining', 'Vietnamese', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Van Long Wetland, Ninh Binh', '0229 3837 654', 'Daily: 10AM-6PM', 'Wetland specialties', 'Wetland, Natural', 'Various options', NULL, 'https://maps.google.com/?cid=89898989898989898989'),

(1014, 'ancient_capital_dining', 'Hoa Lu ancient capital', 'Vietnamese', '120,000-300,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Hoa Lu, Ninh Binh', '0229 3848 987', 'Daily: 9AM-7PM', 'Ancient capital cuisine', 'Historic, Royal', 'Various options', NULL, 'https://maps.google.com/?cid=90909090909090909090'),

(1014, 'cycling_route_cafe', 'Cyclist-friendly stops', 'Cafe', '60,000-160,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cycling routes, Ninh Binh', '0229 3859 159', 'Daily: 6AM-8PM', 'Energy food, Coffee', 'Cycling, Active', 'Various options', NULL, 'https://maps.google.com/?cid=91919191919191919191'),

(1014, 'river_cruise_dining', 'Scenic river cruise', 'Vietnamese', '150,000-380,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'River cruises, Ninh Binh', '0229 3860 753', 'Daily: 10AM-5PM', 'Cruise dining', 'River cruise, Relaxing', 'Various options', NULL, 'https://maps.google.com/?cid=92929292929292929292');

-- Cat Ba (ID: 1015) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1015, 'cat_ba_harbor_seafood', 'Harbor fresh seafood', 'Seafood', '170,000-420,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cat Ba Harbor', '0225 3887 456', 'Daily: 10AM-10PM', 'Harbor fresh catch', 'Harbor, Maritime', 'Seafood focused', NULL, 'https://maps.google.com/?cid=93939393939393939393'),

(1015, 'national_park_restaurant', 'Cat Ba National Park', 'Vietnamese', '120,000-300,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'National Park, Cat Ba', '0225 3898 789', 'Daily: 8AM-7PM', 'Park eco-cuisine', 'National park, Natural', 'Various options', NULL, 'https://maps.google.com/?cid=94949494949494949494'),

(1015, 'cannon_fort_cafe', 'Historic fort views', 'Cafe', '80,000-200,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cannon Fort, Cat Ba', '0225 3809 123', 'Daily: 7AM-8PM', 'Historic fort views', 'Historic fort, Panoramic', 'Various options', NULL, 'https://maps.google.com/?cid=95959595959595959595'),

(1015, 'kayaking_base_restaurant', 'Kayaker dining spot', 'Vietnamese', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Kayaking base, Cat Ba', '0225 3810 456', 'Daily: 8AM-8PM', 'Energy-rich food', 'Kayaking, Adventure', 'Various options', NULL, 'https://maps.google.com/?cid=96969696969696969696'),

(1015, 'island_beach_grill', 'Beach BBQ specialist', 'Seafood', '140,000-350,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Island beaches, Cat Ba', '0225 3821 789', 'Daily: 11AM-9PM', 'Beach BBQ seafood', 'Beach, Casual', 'Seafood focused', NULL, 'https://maps.google.com/?cid=97979797979797979797'),

(1015, 'monkey_island_cafe', 'Near Monkey Island', 'Cafe', '70,000-180,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Monkey Island area, Cat Ba', '0225 3832 321', 'Daily: 8AM-6PM', 'Island views', 'Island, Wildlife', 'Various options', NULL, 'https://maps.google.com/?cid=98989898989898989898'),

(1015, 'floating_village_restaurant', 'Floating village dining', 'Seafood', '130,000-320,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Floating villages, Cat Ba', '0225 3843 654', 'Daily: 9AM-7PM', 'Village fresh seafood', 'Floating village, Authentic', 'Seafood focused', NULL, 'https://maps.google.com/?cid=99999999999999999999'),

(1015, 'rock_climbing_cafe', 'Climber-friendly spot', 'Cafe', '90,000-220,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Climbing areas, Cat Ba', '0225 3854 987', 'Daily: 7AM-8PM', 'Climber energy food', 'Rock climbing, Rugged', 'Various options', NULL, 'https://maps.google.com/?cid=10101010101010101011'),

(1015, 'sunset_viewpoint_dining', 'Sunset viewing restaurant', 'Vietnamese', '150,000-380,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Sunset points, Cat Ba', '0225 3865 159', 'Daily: 4PM-9PM', 'Sunset dining', 'Sunset, Scenic', 'Various options', NULL, 'https://maps.google.com/?cid=11111111111111111112'),

(1015, 'night_fishing_restaurant', 'Night fishing theme', 'Seafood', '110,000-280,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fishing areas, Cat Ba', '0225 3876 753', 'Daily: 6PM-12AM', 'Night catch seafood', 'Night fishing, Atmospheric', 'Seafood focused', NULL, 'https://maps.google.com/?cid=12121212121212121213');

-- Phu Quoc (ID: 1016) - 10 restaurants
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1016, 'pepper_farm_restaurant', 'Famous pepper plantation', 'Vietnamese', '150,000-380,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Pepper farms, Phu Quoc', '0297 3982 456', 'Daily: 8AM-8PM', 'Black pepper specialties', 'Pepper farm, Aromatic', 'Various options', NULL, 'https://maps.google.com/?cid=13131313131313131314'),

(1016, 'fish_sauce_factory_cafe', 'Traditional fish sauce tours', 'Vietnamese', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fish sauce factories, Phu Quoc', '0297 3993 789', 'Daily: 9AM-6PM', 'Fish sauce cuisine', 'Factory tour, Traditional', 'Various options', NULL, 'https://maps.google.com/?cid=14141414141414141415'),

(1016, 'sunset_beach_dining', 'World-famous sunset views', 'Seafood', '200,000-500,000 VND', 4.8, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Sunset Beach, Phu Quoc', '0297 3804 123', 'Daily: 4PM-11PM', 'Sunset seafood dining', 'Sunset beach, World-class', 'Seafood focused', NULL, 'https://maps.google.com/?cid=15151515151515151516'),

(1016, 'cable_car_summit_restaurant', 'Cable car peak dining', 'International', '300,000-800,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Cable car summit, Phu Quoc', '0297 3815 456', 'Daily: 9AM-8PM', 'Summit international cuisine', 'Cable car, Spectacular', 'International options', NULL, 'https://maps.google.com/?cid=16161616161616161617'),

(1016, 'night_market_seafood_stalls', 'Famous night market', 'Street Food', '80,000-220,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Night Market, Phu Quoc', NULL, 'Daily: 6PM-12AM', 'Night market seafood', 'Night market, Vibrant', 'Various options', NULL, 'https://maps.google.com/?cid=17171717171717171718'),

(1016, 'pearl_farm_restaurant', 'Pearl cultivation dining', 'Seafood', '180,000-450,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Pearl farms, Phu Quoc', '0297 3826 789', 'Daily: 10AM-7PM', 'Pearl farm seafood', 'Pearl farm, Unique', 'Seafood focused', NULL, 'https://maps.google.com/?cid=18181818181818181819'),

(1016, 'jungle_treehouse_dining', 'Jungle canopy restaurant', 'Vietnamese', '160,000-400,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Jungle areas, Phu Quoc', '0297 3837 321', 'Daily: 11AM-8PM', 'Jungle eco-cuisine', 'Jungle, Eco-adventure', 'Various options', NULL, 'https://maps.google.com/?cid=19191919191919191920'),

(1016, 'luxury_resort_beachfront', 'Five-star resort dining', 'International', '400,000-1,000,000 VND', 4.9, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Luxury resorts, Phu Quoc', '0297 3998 888', 'Daily: 6AM-12AM', 'World-class cuisine', 'Luxury resort, Opulent', 'International gourmet', 'https://www.luxuryresortphuquoc.com', 'https://maps.google.com/?cid=20202020202020202021'),

(1016, 'fishing_village_authentic', 'Traditional fishing village', 'Seafood', '120,000-300,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Fishing villages, Phu Quoc', '0297 3848 654', 'Daily: 6AM-8PM', 'Village authentic seafood', 'Fishing village, Traditional', 'Seafood focused', NULL, 'https://maps.google.com/?cid=21212121212121212122'),

(1016, 'island_hopping_boat_meals', 'Island hopping boat tours', 'Seafood', '140,000-350,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Island hopping tours, Phu Quoc', '0297 3859 987', 'Daily: 9AM-5PM', 'Boat tour meals', 'Island hopping, Adventure', 'Seafood focused', NULL, 'https://maps.google.com/?cid=22222222222222222223');

-- Final verification query
SELECT 
    destination_id,
    COUNT(*) as restaurant_count,
    ROUND(AVG(rating::numeric), 1) as avg_rating,
    MIN(rating::numeric) as min_rating,
    MAX(rating::numeric) as max_rating
FROM restaurants 
GROUP BY destination_id 
ORDER BY destination_id;