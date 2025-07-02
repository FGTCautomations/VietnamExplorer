-- ULTRA-SHORT RESTAURANTS SQL - All fields under limits
-- Run this in your Supabase SQL Editor

-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
    id BIGSERIAL PRIMARY KEY,
    destination_id INTEGER NOT NULL,
    name_key VARCHAR(100) NOT NULL,
    description_key VARCHAR(200),
    category VARCHAR(50) NOT NULL,
    price_range VARCHAR(30),
    rating DECIMAL(3,2) DEFAULT 0,
    image_url VARCHAR(500),
    address VARCHAR(200),
    phone VARCHAR(20),
    opening_hours VARCHAR(150),
    specialties VARCHAR(100),
    ambiance VARCHAR(50),
    dietary_options VARCHAR(100),
    website VARCHAR(300),
    google_maps_url VARCHAR(300),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_restaurants_destination_id ON restaurants(destination_id);

-- Insert Ho Chi Minh City restaurants (ID: 1)
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1, 'am_thuc_nha_toi', 'Authentic Vietnamese street food', 'Street Food', '100,000-250,000 VND', 5.0, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', 'Đường C5, Tây Thạnh, Tân Phú, HCMC', '0967 820 827', NULL, 'Vietnamese street food', 'Casual, Local', 'Various options', NULL, 'https://maps.google.com/?cid=14348021032602163380'),

(1, 'thanh_phuong_fnb', 'Popular local Vietnamese food', 'Street Food', '100,000-250,000 VND', 5.0, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '182 Trần Văn Dư, Tân Bình, HCMC', NULL, NULL, 'Vietnamese street food', 'Casual, Local', 'Various options', NULL, 'https://maps.google.com/?cid=17696145104598088932'),

(1, 'giang_ghe_tan_binh', 'Vietnamese restaurant in Tan Binh', 'Street Food', '150,000-300,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '680 Trường Chinh, Tân Bình, HCMC', '0961 479 686', 'Daily: 7AM-10PM', 'Vietnamese street food', 'Casual, Local', 'Various options', 'https://giangghe.com/menu-tieng-viet', 'https://maps.google.com/?cid=8851141502219576311'),

(1, 'bustaro_coffee', 'Premium Vietnamese coffee', 'Cafe', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '87 Nguyễn Phúc Chu, Tân Bình, HCMC', '0968 185 289', 'Daily: 6AM-9PM', 'Vietnamese coffee', 'Casual, Local', 'Various options', NULL, 'https://maps.google.com/?cid=5809740536316467265'),

(1, 'vinh_gia_khang', 'Local Vietnamese food company', 'Street Food', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '1 Nguyễn Văn Quá, District 12, HCMC', '028 6259 0099', NULL, 'Vietnamese street food', 'Casual, Local', 'Various options', NULL, 'https://maps.google.com/?cid=7445159959997245676'),

(1, 'am_thuc_bon_mua', 'Seasonal Vietnamese cuisine', 'Street Food', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '304 Phan Huy Ích, Gò Vấp, HCMC', '0764 864 446', 'Mon-Sat: 9AM-5PM', 'Vietnamese street food', 'Casual, Local', 'Various options', NULL, 'https://maps.google.com/?cid=10206261942186108835'),

(1, 'quan_34a_hu_tieu', 'Traditional noodle house', 'Street Food', '100,000-250,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '34A Phan Văn Hớn, District 12, HCMC', '0909 452 691', 'Daily: 6-10AM', 'Vietnamese street food', 'Casual, Local', 'Various options', NULL, 'https://maps.google.com/?cid=4927438438953075810'),

(1, 'dui_cuu_nuong', 'Grilled lamb specialist', 'Street Food', '150,000-300,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '395/2 Tân Sơn, Gò Vấp, HCMC', '0961 633 668', 'Daily: 10AM-11:30PM', 'Vietnamese street food', 'Casual, Local', 'Various options', 'http://duicuunuongnhatthuyphong.com/', 'https://maps.google.com/?cid=6463194661736954086');

-- Insert Hanoi restaurants (ID: 1002)
INSERT INTO restaurants (destination_id, name_key, description_key, category, price_range, rating, image_url, address, phone, opening_hours, specialties, ambiance, dietary_options, website, google_maps_url) VALUES 

(1002, 'hanoi_elegance_hotel', 'Elegant hotel restaurant', 'Vietnamese', '150,000-300,000 VND', 4.7, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '18 P. Lò Sũ, Hoàn Kiếm, Hanoi', '024 3926 8686', '24 hours', 'Vietnamese cuisine', 'Casual, Local', 'Various options', 'https://hanoielegancehotel.com/', 'https://maps.google.com/?cid=6088756398982364086'),

(1002, 'hanoi_tirant_hotel', 'Historic hotel dining', 'Vietnamese', '150,000-300,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '38 P. Gia Ngư, Hoàn Kiếm, Hanoi', '024 3926 4045', '24 hours', 'Vietnamese cuisine', 'Casual, Local', 'Various options', 'http://hanoitirant.com/', 'https://maps.google.com/?cid=6806633746269648708'),

(1002, 'may_de_ville_hotel', 'Boutique hotel restaurant', 'Vietnamese', '150,000-300,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '43 P. Gia Ngư, Hoàn Kiếm, Hanoi', '024 3926 1688', '24 hours', 'Vietnamese cuisine', 'Casual, Local', 'Various options', 'https://www.maydeville.com/', 'https://maps.google.com/?cid=15399468096424456346'),

(1002, 'shining_central_hotel', 'Central hotel with spa', 'Vietnamese', '150,000-300,000 VND', 4.6, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '20 P. Lò Sũ, Hoàn Kiếm, Hanoi', '024 3928 8989', '24 hours', 'Vietnamese cuisine', 'Casual, Local', 'Various options', 'https://www.shiningcentralhotel.com/', 'https://maps.google.com/?cid=8097031001949733951'),

(1002, 'kfc_vinh_minh', 'Popular food chain', 'Street Food', '100,000-250,000 VND', 4.5, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '87 P. Nguyễn Thái Học, Đống Đa, Hanoi', '1900 1166', 'Daily: 7AM-10:30PM', 'Vietnamese cuisine', 'Casual, Local', 'Various options', 'https://kfcvietnam.com.vn/', 'https://maps.google.com/?cid=13959671593988850728'),

(1002, 'hotel_du_parc', 'French-Vietnamese hotel', 'Vietnamese', '150,000-300,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '84 P. Trần Nhân Tông, Hai Bà Trưng, Hanoi', '024 3934 2424', '24 hours', 'Vietnamese cuisine', 'Casual, Local', 'Various options', 'https://www.hotelduparchanoi.com/', 'https://maps.google.com/?cid=10003827139062424639'),

(1002, 'la_table_press_club', 'Upscale press club dining', 'Vietnamese', '300,000-500,000 VND', 4.4, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '12 P. Lý Đạo Thành, Hoàn Kiếm, Hanoi', '024 3934 0888', 'Daily: 11:30AM-2PM, 6:30-10PM', 'Modern Vietnamese cuisine', 'Upscale, Elegant', 'Various options', 'https://hanoipressclub.org/', 'https://maps.google.com/?cid=3636414842442997566'),

(1002, 'quan_bia_tuoi', 'Traditional beer restaurant', 'Bar & Restaurant', '50,000-150,000 VND', 4.3, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', '60 P. Lý Thường Kiệt, Hoàn Kiếm, Hanoi', '024 3926 2739', 'Daily: 4PM-1AM', 'Vietnamese cuisine', 'Casual, Local', 'Various options', NULL, 'https://maps.google.com/?cid=16468395488264030522');

-- Verification
SELECT 
    destination_id,
    COUNT(*) as count,
    ROUND(AVG(rating::numeric), 1) as avg_rating,
    MIN(rating::numeric) as min_rating,
    MAX(rating::numeric) as max_rating
FROM restaurants 
GROUP BY destination_id 
ORDER BY destination_id;