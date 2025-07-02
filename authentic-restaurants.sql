-- Create restaurants table with authentic Google Places data
CREATE TABLE IF NOT EXISTS restaurants (
    id BIGSERIAL PRIMARY KEY,
    destination_id INTEGER NOT NULL,
    name_key TEXT NOT NULL,
    description_key TEXT NOT NULL,
    category TEXT NOT NULL,
    price_range TEXT NOT NULL,
    rating DECIMAL(2,1) NOT NULL,
    image_url TEXT NOT NULL DEFAULT 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400',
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

CREATE INDEX IF NOT EXISTS idx_restaurants_destination_id ON restaurants(destination_id);
CREATE INDEX IF NOT EXISTS idx_restaurants_rating ON restaurants(rating);
ALTER TABLE restaurants REPLICA IDENTITY FULL;

-- Clear any existing data
DELETE FROM restaurants;

-- Insert authentic restaurant data from Google Places API

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1, 'restaurants.m_thc_nh_ti', 'restaurants.m_thc_nh_ti_description', 'Street Food', '100,000-250,000 VND', 5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', 'RJ7C+RPM, Đường C5, Tây Thạnh, Tân Phú, Hồ Chí Minh, Vietnam', '0967 820 827', NULL, NULL, 'https://maps.google.com/?cid=14348021032602163380', 'ChIJ7ZaP890rdTERtNgVLhxpHsc', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Walk-in dining');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1, 'restaurants.thanh_phng_fnb', 'restaurants.thanh_phng_fnb_description', 'Street Food', '100,000-250,000 VND', 5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '182 Trần Văn Dư, Phường 13, Tân Bình, Hồ Chí Minh 700000, Vietnam', NULL, NULL, NULL, 'https://maps.google.com/?cid=17696145104598088932', 'ChIJKQwivkMpdTER5DxW5TZWlfU', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Walk-in dining');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1, 'restaurants.giang_gh_tn_bnh', 'restaurants.giang_gh_tn_bnh_description', 'Street Food', '150,000-300,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '680 Đ. Trường Chinh, Phường 15, Tân Bình, Hồ Chí Minh 700000, Vietnam', '0961 479 686', 'Monday: 7:00 AM – 10:00 PM; Tuesday: 7:00 AM – 10:00 PM; Wednesday: 7:00 AM – 10:00 PM; Thursday: 7:00 AM – 10:00 PM; Friday: 7:00 AM – 10:00 PM; Saturday: 7:00 AM – 10:00 PM; Sunday: 7:00 AM – 10:00 PM', 'https://giangghe.com/menu-tieng-viet', 'https://maps.google.com/?cid=8851141502219576311', 'ChIJgZmqLFopdTER9-ODCE2S1Xo', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Reservations available');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1, 'restaurants.bustaro_coffee_roastery', 'restaurants.bustaro_coffee_roastery_description', 'Cafe', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '87 Nguyễn Phúc Chu, Phường 15, Tân Bình, Hồ Chí Minh, Vietnam', '0968 185 289', 'Monday: 6:00 AM – 9:00 PM; Tuesday: 6:00 AM – 9:00 PM; Wednesday: 6:00 AM – 9:00 PM; Thursday: 6:00 AM – 9:00 PM; Friday: 6:00 AM – 9:00 PM; Saturday: 6:00 AM – 9:00 PM; Sunday: 6:00 AM – 9:00 PM', NULL, 'https://maps.google.com/?cid=5809740536316467265', 'ChIJb91dm2MpdTERQZhUiDxYoFA', 'Vietnamese coffee, Light meals', 'Casual, Local', 'Various options', 'Walk-in dining');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1, 'restaurants.cng_ty_tnhh_tmdv_vinh_gia_khang', 'restaurants.cng_ty_tnhh_tmdv_vinh_gia_khang_description', 'Street Food', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '1 Đ. Nguyễn Văn Quá, Đông Hưng Thuận, 12, Hồ Chí Minh, Vietnam', '028 6259 0099', NULL, NULL, 'https://maps.google.com/?cid=7445159959997245676', 'ChIJnYvAXtUrdTER7OiYl4mFUmc', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Walk-in dining');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1, 'restaurants.m_thc_bn_ma', 'restaurants.m_thc_bn_ma_description', 'Street Food', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '304 Phan Huy Ích, Phường 12, Gò Vấp, Hồ Chí Minh, Vietnam', '0764 864 446', 'Monday: 9:00 AM – 5:00 PM; Tuesday: 9:00 AM – 5:00 PM; Wednesday: 9:00 AM – 5:00 PM; Thursday: 9:00 AM – 5:00 PM; Friday: 9:00 AM – 5:00 PM; Saturday: 9:00 AM – 5:00 PM; Sunday: Closed', NULL, 'https://maps.google.com/?cid=10206261942186108835', 'ChIJvfQqw4QpdTERo2eXTCnto40', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Walk-in dining');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1, 'restaurants.qun_34a_h_tiu_b_kho_tham_lng', 'restaurants.qun_34a_h_tiu_b_kho_tham_lng_description', 'Street Food', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '34A Đ. Phan Văn Hớn, Tân Thới Nhất, Quận 12, Hồ Chí Minh, Vietnam', '0909 452 691', 'Monday: 6:00 – 10:00 AM; Tuesday: 6:00 – 10:00 AM; Wednesday: 6:00 – 10:00 AM; Thursday: 6:00 – 10:00 AM; Friday: 6:00 – 10:00 AM; Saturday: 6:00 – 10:00 AM; Sunday: 6:00 – 10:00 AM', NULL, 'https://maps.google.com/?cid=4927438438953075810', 'ChIJZ_U1zM8rdTERYkRnTifHYUQ', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Walk-in dining');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1, 'restaurants.i_cu_nng', 'restaurants.i_cu_nng_description', 'Street Food', '150,000-300,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '395/2 Đ. Tân Sơn, Phường 15, Gò Vấp, Hồ Chí Minh, Vietnam', '0961 633 668', 'Monday: 10:00 AM – 11:30 PM; Tuesday: 10:00 AM – 11:30 PM; Wednesday: 10:00 AM – 11:30 PM; Thursday: 10:00 AM – 11:30 PM; Friday: 10:00 AM – 11:30 PM; Saturday: 10:00 AM – 11:30 PM; Sunday: 10:00 AM – 11:30 PM', 'http://duicuunuongnhatthuyphong.com/', 'https://maps.google.com/?cid=6463194661736954086', 'ChIJ3wkGknApdTER5jgIJ03hsVk', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Reservations available');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1002, 'restaurants.hanoi_elegance_emerald_hotel', 'restaurants.hanoi_elegance_emerald_hotel_description', 'Street Food', '100,000-250,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '18 P. Lò Sũ, Lý Thái Tổ, Hoàn Kiếm, Hà Nội, Vietnam', '024 3935 1616', 'Monday: 12:00 AM – 11:30 PM; Tuesday: 12:00 AM – 11:30 PM; Wednesday: 12:00 AM – 11:30 PM; Thursday: 12:00 AM – 11:30 PM; Friday: 12:00 AM – 11:30 PM; Saturday: 12:00 AM – 11:30 PM; Sunday: 12:00 AM – 11:30 PM', NULL, 'https://maps.google.com/?cid=16091927814711735706', 'ChIJx7byy8GrNTERmvUeuxYDUt8', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Walk-in dining');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1002, 'restaurants.hanoi_tirant_hotel', 'restaurants.hanoi_tirant_hotel_description', 'Street Food', '100,000-250,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '38 P. Gia Ngư, Hàng Bạc, Hoàn Kiếm, Hà Nội, Vietnam', '024 6265 5999', 'Monday: Open 24 hours; Tuesday: Open 24 hours; Wednesday: Open 24 hours; Thursday: Open 24 hours; Friday: Open 24 hours; Saturday: Open 24 hours; Sunday: Open 24 hours', 'http://www.tiranthotel.com/', 'https://maps.google.com/?cid=12013051708373212204', 'ChIJK9ijgb-rNTERLBz8geHutqY', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Reservations available');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1002, 'restaurants.may_de_ville_old_quarter_hanoi_hotel', 'restaurants.may_de_ville_old_quarter_hanoi_hotel_description', 'Street Food', '100,000-250,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '43 P. Gia Ngư, Hàng Bạc, Hoàn Kiếm, Hà Nội 100000, Vietnam', '024 3933 5688', 'Monday: Open 24 hours; Tuesday: Open 24 hours; Wednesday: Open 24 hours; Thursday: Open 24 hours; Friday: Open 24 hours; Saturday: Open 24 hours; Sunday: Open 24 hours', 'https://maydevillelakesidehotel.com/', 'https://maps.google.com/?cid=15062706025625588470', 'ChIJORcGYcCrNTER9pKMHVN7CdE', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Reservations available');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1002, 'restaurants.shining_central_hotel_spa', 'restaurants.shining_central_hotel_spa_description', 'Street Food', '100,000-250,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '20 P. Lò Sũ, Lý Thái Tổ, Hoàn Kiếm, Hà Nội, Vietnam', '024 3282 8666', 'Monday: Open 24 hours; Tuesday: Open 24 hours; Wednesday: Open 24 hours; Thursday: Open 24 hours; Friday: Open 24 hours; Saturday: Open 24 hours; Sunday: Open 24 hours', 'http://shiningcentralhotel.com/', 'https://maps.google.com/?cid=7194602509786980964', 'ChIJV8oINcCrNTERZKL8L91c2GM', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Reservations available');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1002, 'restaurants.kfc_vinh_minh_qun', 'restaurants.kfc_vinh_minh_qun_description', 'Street Food', '150,000-300,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '87 P. Nguyễn Thái Học, Văn Miếu – Quốc Tử Giám, Đống Đa, Hà Nội 100000, Vietnam', '1900 6886', 'Monday: 10:00 AM – 10:00 PM; Tuesday: 10:00 AM – 10:00 PM; Wednesday: 10:00 AM – 10:00 PM; Thursday: 10:00 AM – 10:00 PM; Friday: 10:00 AM – 10:00 PM; Saturday: 10:00 AM – 10:00 PM; Sunday: 10:00 AM – 10:00 PM', 'http://www.kfcvietnam.com.vn/', 'https://maps.google.com/?cid=8024746881931960269', 'ChIJtVWrW5irNTERzV_6rcWgXW8', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Reservations available');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1002, 'restaurants.hotel_du_parc_hanoi', 'restaurants.hotel_du_parc_hanoi_description', 'Street Food', '100,000-250,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '84 P. Trần Nhân Tông, Nguyễn Du, Hai Bà Trưng, Hà Nội 100000, Vietnam', '024 3822 3535', NULL, 'https://hotelduparchanoi.com/', 'https://maps.google.com/?cid=15911128143656951985', 'ChIJIUXwmo-rNTERsaBk8r6uz9w', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Reservations available');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1002, 'restaurants.la_table_hanoia_press_club', 'restaurants.la_table_hanoia_press_club_description', 'Street Food', '300,000-500,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '12 P. Lý Đạo Thành, Tràng Tiền, Hoàn Kiếm, Hà Nội, Vietnam', '024 3934 0888', 'Monday: 7:00 AM – 11:00 PM; Tuesday: 7:00 AM – 11:00 PM; Wednesday: 7:00 AM – 11:00 PM; Thursday: 7:00 AM – 11:00 PM; Friday: 7:00 AM – 11:00 PM; Saturday: 7:00 AM – 11:00 PM; Sunday: 7:00 AM – 11:00 PM', 'https://latablehanoia.com/', 'https://maps.google.com/?cid=9685892498497658060', 'ChIJITrYlOurNTERzNySyegza4Y', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Reservations available');

INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, website, google_maps_url, google_place_id, specialties, ambiance, dietary_options, amenities) VALUES (1002, 'restaurants.qun_bia_ti', 'restaurants.qun_bia_ti_description', 'Street Food', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400', '60 P. Lý Thường Kiệt, Trần Hưng Đạo, Hoàn Kiếm, Hà Nội, Vietnam', NULL, 'Monday: 8:00 AM – 11:00 PM; Tuesday: 8:00 AM – 11:00 PM; Wednesday: 8:00 AM – 11:00 PM; Thursday: 8:00 AM – 11:00 PM; Friday: 8:00 AM – 11:00 PM; Saturday: 8:00 AM – 11:00 PM; Sunday: 8:00 AM – 11:00 PM', NULL, 'https://maps.google.com/?cid=7861456171200021609', 'ChIJC0WHNpGrNTERaQSuZbyAGW0', 'Vietnamese street food, Local specialties', 'Casual, Local', 'Various options', 'Walk-in dining');


-- Verification queries
SELECT 
    destination_id,
    COUNT(*) as restaurant_count,
    ROUND(AVG(rating), 1) as avg_rating,
    MIN(rating) as min_rating,
    MAX(rating) as max_rating
FROM restaurants 
GROUP BY destination_id 
ORDER BY destination_id;

SELECT 
    'Total Restaurants' as metric,
    COUNT(*)::text as value
FROM restaurants
UNION ALL
SELECT 
    'Avg Rating' as metric,
    ROUND(AVG(rating), 2)::text as value
FROM restaurants
UNION ALL
SELECT 
    'With Google Place IDs' as metric,
    COUNT(*)::text as value
FROM restaurants
WHERE google_place_id IS NOT NULL;