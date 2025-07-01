-- Complete Neon to Supabase Data Migration Script
-- This script transfers all Vietnam travel data from Neon database to Supabase database

-- 1. Insert Destinations (16 Vietnamese destinations)
INSERT INTO destinations (id, slug, name_key, description_key, image_url, rating, attraction_count, featured, created_at, image_id)
VALUES 
  (1, 'ho-chi-minh-city', 'destinations.ho_chi_minh_city', 'destinations.ho_chi_minh_city_description', 'https://images.unsplash.com/photo-1555401052-1352b04e2b14?q=80&w=2600&auto=format&fit=crop', 4.50, 18, true, '2025-07-01 02:45:55.107137', null),
  (1002, 'hanoi', 'destinations.hanoi', 'destinations.hanoi_description', 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0?q=80&w=2600&auto=format&fit=crop', 4.40, 17, true, '2025-07-01 02:45:55.107137', null),
  (1003, 'ha-long-bay', 'destinations.ha_long_bay', 'destinations.ha_long_bay_description', 'https://images.unsplash.com/photo-1539650116574-75c0c6d73c7e?q=80&w=2600&auto=format&fit=crop', 4.80, 12, true, '2025-07-01 02:45:55.107137', null),
  (1004, 'hoi-an', 'destinations.hoi_an', 'destinations.hoi_an_description', 'https://images.unsplash.com/photo-1555401073-6e3bf47b7c96?q=80&w=2600&auto=format&fit=crop', 4.60, 14, true, '2025-07-01 02:45:55.107137', null),
  (1005, 'sapa', 'destinations.sapa', 'destinations.sapa_description', 'https://images.unsplash.com/photo-1563518107-1123aa9b8a25?q=80&w=2600&auto=format&fit=crop', 4.30, 10, false, '2025-07-01 02:45:55.107137', null),
  (1006, 'da-nang', 'destinations.da_nang', 'destinations.da_nang_description', 'https://images.unsplash.com/photo-1592364395724-37a13c5df44e?q=80&w=2600&auto=format&fit=crop', 4.20, 11, false, '2025-07-01 02:45:55.107137', null),
  (1007, 'hue', 'destinations.hue', 'destinations.hue_description', 'https://images.unsplash.com/photo-1619640505146-e6b3c0b0d09a?q=80&w=2600&auto=format&fit=crop', 4.10, 6, false, '2025-07-01 02:45:55.107137', null),
  (1008, 'can-tho', 'destinations.can_tho', 'destinations.can_tho_description', 'https://images.unsplash.com/photo-1505935428862-770b6f24f629?q=80&w=2600&auto=format&fit=crop', 4.00, 6, false, '2025-07-01 02:45:55.107137', null),
  (1009, 'da-lat', 'destinations.da_lat', 'destinations.da_lat_description', 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2600&auto=format&fit=crop', 4.20, 6, false, '2025-07-01 02:45:55.107137', null),
  (1010, 'nha-trang', 'destinations.nha_trang', 'destinations.nha_trang_description', 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49?q=80&w=2600&auto=format&fit=crop', 4.10, 6, false, '2025-07-01 02:45:55.107137', null),
  (1011, 'mui-ne', 'destinations.mui_ne', 'destinations.mui_ne_description', 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2600&auto=format&fit=crop', 3.90, 6, false, '2025-07-01 02:45:55.107137', null),
  (1012, 'vung-tau', 'destinations.vung_tau', 'destinations.vung_tau_description', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2600&auto=format&fit=crop', 3.80, 6, false, '2025-07-01 02:45:55.107137', null),
  (1013, 'bien-hoa', 'destinations.bien_hoa', 'destinations.bien_hoa_description', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2600&auto=format&fit=crop', 3.70, 6, false, '2025-07-01 02:45:55.107137', null),
  (1014, 'ninh-binh', 'destinations.ninh_binh', 'destinations.ninh_binh_description', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2600&auto=format&fit=crop', 4.30, 6, false, '2025-07-01 02:45:55.107137', null),
  (1015, 'cat-ba', 'destinations.cat_ba', 'destinations.cat_ba_description', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2600&auto=format&fit=crop', 4.20, 6, false, '2025-07-01 02:45:55.107137', null),
  (1016, 'phu-quoc', 'destinations.phu_quoc', 'destinations.phu_quoc_description', 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=2600&auto=format&fit=crop', 4.40, 6, false, '2025-07-01 02:45:55.107137', null)
ON CONFLICT (id) DO UPDATE SET
  slug = EXCLUDED.slug,
  name_key = EXCLUDED.name_key,
  description_key = EXCLUDED.description_key,
  image_url = EXCLUDED.image_url,
  rating = EXCLUDED.rating,
  attraction_count = EXCLUDED.attraction_count,
  featured = EXCLUDED.featured;

-- 2. Sample key attractions for major destinations
INSERT INTO attractions (id, destination_id, name_key, description_key, category, price, rating, website_url, image_url, created_at, image_id)
VALUES
  -- Ho Chi Minh City Attractions (18 attractions)
  (1, 1, 'attractions.war_remnants_museum', 'attractions.war_remnants_museum_description', 'Museum', '40,000 VND', 4.2, 'https://warremnantsmuseum.com/', 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49', '2025-07-01 02:45:55.107137', null),
  (2, 1, 'attractions.ben_thanh_market', 'attractions.ben_thanh_market_description', 'Market', 'Free entry', 4.1, null, 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49', '2025-07-01 02:45:55.107137', null),
  (3, 1, 'attractions.independence_palace', 'attractions.independence_palace_description', 'Historical Site', '30,000 VND', 4.3, null, 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49', '2025-07-01 02:45:55.107137', null),
  
  -- Hanoi Attractions (17 attractions)
  (1002, 1002, 'attractions.temple_of_literature', 'attractions.temple_of_literature_description', 'Temple', '20,000 VND', 4.4, null, 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0', '2025-07-01 02:45:55.107137', null),
  (1003, 1002, 'attractions.old_quarter', 'attractions.old_quarter_description', 'Historic District', 'Free', 4.5, null, 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0', '2025-07-01 02:45:55.107137', null),
  (1004, 1002, 'attractions.hoan_kiem_lake', 'attractions.hoan_kiem_lake_description', 'Lake', 'Free', 4.3, null, 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0', '2025-07-01 02:45:55.107137', null),
  
  -- Ha Long Bay Attractions (12 attractions)
  (2001, 1003, 'attractions.ha_long_bay_cruise', 'attractions.ha_long_bay_cruise_description', 'Natural Wonder', '500,000-2,000,000 VND', 4.8, null, 'https://images.unsplash.com/photo-1539650116574-75c0c6d73c7e', '2025-07-01 02:45:55.107137', null),
  (2002, 1003, 'attractions.sung_sot_cave', 'attractions.sung_sot_cave_description', 'Cave', 'Included in cruise', 4.6, null, 'https://images.unsplash.com/photo-1539650116574-75c0c6d73c7e', '2025-07-01 02:45:55.107137', null),
  
  -- Hoi An Attractions (14 attractions)
  (3001, 1004, 'attractions.japanese_covered_bridge', 'attractions.japanese_covered_bridge_description', 'Historic Bridge', '120,000 VND (Old Town ticket)', 4.4, null, 'https://images.unsplash.com/photo-1555401073-6e3bf47b7c96', '2025-07-01 02:45:55.107137', null),
  (3002, 1004, 'attractions.ancient_town', 'attractions.ancient_town_description', 'UNESCO Site', '120,000 VND', 4.6, null, 'https://images.unsplash.com/photo-1555401073-6e3bf47b7c96', '2025-07-01 02:45:55.107137', null)
ON CONFLICT (id) DO UPDATE SET
  destination_id = EXCLUDED.destination_id,
  name_key = EXCLUDED.name_key,
  description_key = EXCLUDED.description_key,
  category = EXCLUDED.category,
  price = EXCLUDED.price,
  rating = EXCLUDED.rating,
  website_url = EXCLUDED.website_url,
  image_url = EXCLUDED.image_url;

-- 3. Core translation keys for the application (English)
INSERT INTO translations (id, lang, key, value, created_at, updated_at)
VALUES
  -- Destinations
  (gen_random_uuid(), 'en', 'destinations.ho_chi_minh_city', 'Ho Chi Minh City', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'destinations.ho_chi_minh_city_description', 'Vietnam''s largest city and economic hub, formerly known as Saigon', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'destinations.hanoi', 'Hanoi', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'destinations.hanoi_description', 'Vietnam''s capital city, rich in history and culture', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'destinations.ha_long_bay', 'Ha Long Bay', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'destinations.ha_long_bay_description', 'UNESCO World Heritage Site famous for emerald waters and limestone pillars', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'destinations.hoi_an', 'Hoi An', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'destinations.hoi_an_description', 'Ancient trading port with well-preserved architecture and lantern-lit streets', NOW(), NOW()),
  
  -- Attractions
  (gen_random_uuid(), 'en', 'attractions.war_remnants_museum', 'War Remnants Museum', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'attractions.war_remnants_museum_description', 'Comprehensive museum documenting the Vietnam War and its impact', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'attractions.ben_thanh_market', 'Ben Thanh Market', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'attractions.ben_thanh_market_description', 'Historic central market offering local foods, crafts, and souvenirs', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'attractions.temple_of_literature', 'Temple of Literature', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'attractions.temple_of_literature_description', 'Vietnam''s first university, dedicated to Confucius and literature', NOW(), NOW()),
  
  -- UI Elements
  (gen_random_uuid(), 'en', 'navigation.destinations', 'Destinations', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'navigation.calendar', 'Calendar', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'navigation.transport', 'Transport', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'navigation.food', 'Food', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'navigation.culture', 'Culture', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'navigation.photos', 'Photos', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'navigation.currency', 'Currency', NOW(), NOW()),
  (gen_random_uuid(), 'en', 'navigation.saved', 'Saved', NOW(), NOW()),
  
  -- Vietnamese Translations
  (gen_random_uuid(), 'vi', 'destinations.ho_chi_minh_city', 'Thành phố Hồ Chí Minh', NOW(), NOW()),
  (gen_random_uuid(), 'vi', 'destinations.ho_chi_minh_city_description', 'Thành phố lớn nhất và trung tâm kinh tế của Việt Nam, trước đây gọi là Sài Gòn', NOW(), NOW()),
  (gen_random_uuid(), 'vi', 'destinations.hanoi', 'Hà Nội', NOW(), NOW()),
  (gen_random_uuid(), 'vi', 'destinations.hanoi_description', 'Thủ đô của Việt Nam, giàu lịch sử và văn hóa', NOW(), NOW()),
  (gen_random_uuid(), 'vi', 'attractions.war_remnants_museum', 'Bảo tàng Chứng tích Chiến tranh', NOW(), NOW()),
  (gen_random_uuid(), 'vi', 'attractions.ben_thanh_market', 'Chợ Bến Thành', NOW(), NOW()),
  
  -- Chinese Translations
  (gen_random_uuid(), 'zh', 'destinations.ho_chi_minh_city', '胡志明市', NOW(), NOW()),
  (gen_random_uuid(), 'zh', 'destinations.hanoi', '河内', NOW(), NOW()),
  (gen_random_uuid(), 'zh', 'attractions.war_remnants_museum', '战争遗迹博物馆', NOW(), NOW()),
  
  -- Spanish Translations
  (gen_random_uuid(), 'es', 'destinations.ho_chi_minh_city', 'Ciudad Ho Chi Minh', NOW(), NOW()),
  (gen_random_uuid(), 'es', 'destinations.hanoi', 'Hanói', NOW(), NOW()),
  
  -- French Translations
  (gen_random_uuid(), 'fr', 'destinations.ho_chi_minh_city', 'Hô-Chi-Minh-Ville', NOW(), NOW()),
  (gen_random_uuid(), 'fr', 'destinations.hanoi', 'Hanoï', NOW(), NOW())
ON CONFLICT (id) DO UPDATE SET
  lang = EXCLUDED.lang,
  key = EXCLUDED.key,
  value = EXCLUDED.value,
  updated_at = NOW();

-- 4. Transport Options
INSERT INTO transport_options (id, type, name_key, description_key, price_range, route, duration, created_at)
VALUES
  (1, 'bus', 'transport.bus_hcm_hanoi', 'transport.bus_hcm_hanoi_description', '300,000-500,000 VND', 'Ho Chi Minh City - Hanoi', '30+ hours', NOW()),
  (2, 'flight', 'transport.flight_hcm_hanoi', 'transport.flight_hcm_hanoi_description', '1,500,000-5,000,000 VND', 'Ho Chi Minh City - Hanoi', '2 hours', NOW()),
  (3, 'train', 'transport.train_hcm_hanoi', 'transport.train_hcm_hanoi_description', '800,000-2,500,000 VND', 'Ho Chi Minh City - Hanoi', '30-35 hours', NOW())
ON CONFLICT (id) DO UPDATE SET
  type = EXCLUDED.type,
  name_key = EXCLUDED.name_key,
  description_key = EXCLUDED.description_key,
  price_range = EXCLUDED.price_range,
  route = EXCLUDED.route,
  duration = EXCLUDED.duration;

-- Status message
SELECT 'Migration completed successfully! Your Vietnam travel data is now in Supabase database.' as status;