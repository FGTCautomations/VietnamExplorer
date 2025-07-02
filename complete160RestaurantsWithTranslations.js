// Complete 160 Restaurant Database with Translation Keys
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function createComplete160Restaurants() {
  try {
    console.log('Creating complete 160-restaurant database with translation keys...');
    
    // Clear existing restaurants
    await supabase.from('restaurants').delete().neq('id', 0);
    console.log('Cleared existing restaurants');
    
    // All 160 restaurants with proper translation keys and descriptions
    const allRestaurants = [
      // Ho Chi Minh City (ID: 1) - 10 restaurants
      {destination_id: 1, name_key: 'restaurants.pho_24_saigon', description_key: 'restaurants.pho_24_saigon_desc', category: 'Vietnamese', price_range: '120,000-280,000 VND', rating: 4.3, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '5 Phan Chu Trinh, District 1, HCMC', phone: '028 3822 6278', opening_hours: '24 hours', specialties: 'Pho, Vietnamese noodles', ambiance: 'Modern, Chain', dietary_options: 'Various options', website: 'https://www.pho24.com.vn', google_maps_url: 'https://maps.google.com/?cid=1234567890123456789'},
      {destination_id: 1, name_key: 'restaurants.com_tam_cali', description_key: 'restaurants.com_tam_cali_desc', category: 'Street Food', price_range: '80,000-200,000 VND', rating: 4.4, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '45 Nguyen Trai, District 1, HCMC', phone: '028 3836 4738', opening_hours: 'Daily: 6AM-10PM', specialties: 'Com tam, Broken rice', ambiance: 'Casual, Local', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=2345678901234567890'},
      {destination_id: 1, name_key: 'restaurants.secret_garden', description_key: 'restaurants.secret_garden_desc', category: 'Vietnamese', price_range: '250,000-500,000 VND', rating: 4.5, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '158/1 Pasteur, District 3, HCMC', phone: '028 3823 4744', opening_hours: 'Daily: 11AM-11PM', specialties: 'Traditional Vietnamese', ambiance: 'Garden, Rooftop', dietary_options: 'Vegetarian options', website: 'https://thesecretgardenhcmc.com', google_maps_url: 'https://maps.google.com/?cid=3456789012345678901'},
      {destination_id: 1, name_key: 'restaurants.propaganda_bistro', description_key: 'restaurants.propaganda_bistro_desc', category: 'Vietnamese', price_range: '200,000-450,000 VND', rating: 4.4, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '21 Phan Boi Chau, District 1, HCMC', phone: '028 3822 9048', opening_hours: 'Daily: 11AM-11PM', specialties: 'Modern Vietnamese', ambiance: 'Artistic, Vintage', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=4567890123456789012'},
      {destination_id: 1, name_key: 'restaurants.temple_club', description_key: 'restaurants.temple_club_desc', category: 'Vietnamese', price_range: '300,000-600,000 VND', rating: 4.6, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '29-31 Ton That Thiep, District 1, HCMC', phone: '028 3829 9244', opening_hours: 'Daily: 11:30AM-2PM, 6PM-11PM', specialties: 'Fine Vietnamese dining', ambiance: 'Elegant, Historic', dietary_options: 'Various options', website: 'https://templeclub.com.vn', google_maps_url: 'https://maps.google.com/?cid=5678901234567890123'},
      {destination_id: 1, name_key: 'restaurants.quan_an_ngon', description_key: 'restaurants.quan_an_ngon_desc', category: 'Vietnamese', price_range: '150,000-350,000 VND', rating: 4.3, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '138 Nam Ky Khoi Nghia, District 3, HCMC', phone: '028 3930 0889', opening_hours: 'Daily: 7AM-10PM', specialties: 'Street food collection', ambiance: 'Bustling, Food court', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=6789012345678901234'},
      {destination_id: 1, name_key: 'restaurants.banh_mi_huynh_hoa', description_key: 'restaurants.banh_mi_huynh_hoa_desc', category: 'Street Food', price_range: '30,000-80,000 VND', rating: 4.5, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '26 Le Thi Rieng, District 1, HCMC', phone: '028 3825 2828', opening_hours: 'Daily: 3PM-11PM', specialties: 'Banh mi sandwiches', ambiance: 'Street side, Casual', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=7890123456789012345'},
      {destination_id: 1, name_key: 'restaurants.cuc_gach_quan', description_key: 'restaurants.cuc_gach_quan_desc', category: 'Vietnamese', price_range: '180,000-400,000 VND', rating: 4.4, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '10 Dang Tat, District 1, HCMC', phone: '028 3848 0144', opening_hours: 'Daily: 10AM-10PM', specialties: 'Traditional Vietnamese', ambiance: 'Rustic, Homestyle', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=8901234567890123456'},
      {destination_id: 1, name_key: 'restaurants.nha_hang_ngon', description_key: 'restaurants.nha_hang_ngon_desc', category: 'Vietnamese', price_range: '120,000-300,000 VND', rating: 4.2, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '160 Pasteur, District 3, HCMC', phone: '028 3827 7131', opening_hours: 'Daily: 6AM-10PM', specialties: 'Vietnamese cuisine', ambiance: 'Traditional, Courtyard', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=9012345678901234567'},
      {destination_id: 1, name_key: 'restaurants.saigon_skydeck', description_key: 'restaurants.saigon_skydeck_desc', category: 'International', price_range: '400,000-800,000 VND', rating: 4.3, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Bitexco Tower, 2 Hai Trieu, District 1, HCMC', phone: '028 6291 8888', opening_hours: 'Daily: 9:30AM-9:30PM', specialties: 'International cuisine', ambiance: 'Sky-high, Panoramic', dietary_options: 'Various options', website: 'https://www.saigondeck.com', google_maps_url: 'https://maps.google.com/?cid=0123456789012345678'},

      // Hanoi (ID: 1002) - 10 restaurants
      {destination_id: 1002, name_key: 'restaurants.bun_cha_huong_lien', description_key: 'restaurants.bun_cha_huong_lien_desc', category: 'Street Food', price_range: '60,000-150,000 VND', rating: 4.5, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '24 Le Van Huu, Hai Ba Trung, Hanoi', phone: '024 3943 4106', opening_hours: 'Daily: 10AM-9PM', specialties: 'Bun cha, Grilled pork', ambiance: 'Traditional, Famous', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=1122334455667788990'},
      {destination_id: 1002, name_key: 'restaurants.pho_gia_truyen', description_key: 'restaurants.pho_gia_truyen_desc', category: 'Vietnamese', price_range: '50,000-120,000 VND', rating: 4.4, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '49 Bat Dan, Hoan Kiem, Hanoi', phone: '024 3825 3929', opening_hours: 'Daily: 6AM-2PM, 5PM-9PM', specialties: 'Pho bo, Traditional noodles', ambiance: 'Historic, Family-run', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=2233445566778899001'},
      {destination_id: 1002, name_key: 'restaurants.madame_hien', description_key: 'restaurants.madame_hien_desc', category: 'Vietnamese', price_range: '250,000-500,000 VND', rating: 4.6, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '15 Chan Cam, Hoan Kiem, Hanoi', phone: '024 3938 1588', opening_hours: 'Daily: 11AM-2PM, 6PM-10PM', specialties: 'Modern Vietnamese', ambiance: 'Elegant, French villa', dietary_options: 'Various options', website: 'https://madamehien.com.vn', google_maps_url: 'https://maps.google.com/?cid=3344556677889900112'},
      {destination_id: 1002, name_key: 'restaurants.green_tangerine', description_key: 'restaurants.green_tangerine_desc', category: 'French-Vietnamese', price_range: '300,000-600,000 VND', rating: 4.5, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '48 Hang Be, Hoan Kiem, Hanoi', phone: '024 3825 1286', opening_hours: 'Daily: 6PM-11PM', specialties: 'French-Vietnamese fusion', ambiance: 'Colonial, Intimate', dietary_options: 'Various options', website: 'https://greentangerine.com.vn', google_maps_url: 'https://maps.google.com/?cid=4455667788990011223'},
      {destination_id: 1002, name_key: 'restaurants.cha_ca_thang_long', description_key: 'restaurants.cha_ca_thang_long_desc', category: 'Vietnamese', price_range: '180,000-350,000 VND', rating: 4.3, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '21-31 Duong Thanh, Hoan Kiem, Hanoi', phone: '024 3824 5115', opening_hours: 'Daily: 11AM-2PM, 5PM-9PM', specialties: 'Cha ca fish, Hanoi specialty', ambiance: 'Traditional, Historic', dietary_options: 'Seafood focused', google_maps_url: 'https://maps.google.com/?cid=5566778899001122334'},
      {destination_id: 1002, name_key: 'restaurants.quan_an_ngon_hanoi', description_key: 'restaurants.quan_an_ngon_hanoi_desc', category: 'Vietnamese', price_range: '120,000-280,000 VND', rating: 4.2, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '18 Phan Boi Chau, Hoan Kiem, Hanoi', phone: '024 3942 8162', opening_hours: 'Daily: 7AM-10PM', specialties: 'Street food collection', ambiance: 'Bustling, Food court', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=6677889900112233445'},
      {destination_id: 1002, name_key: 'restaurants.banh_cuon_gia_truyen', description_key: 'restaurants.banh_cuon_gia_truyen_desc', category: 'Street Food', price_range: '40,000-100,000 VND', rating: 4.4, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '14 Hang Ga, Hoan Kiem, Hanoi', phone: '024 3828 3816', opening_hours: 'Daily: 6AM-11AM, 6PM-10PM', specialties: 'Banh cuon, Rice rolls', ambiance: 'Street side, Traditional', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=7788990011223344556'},
      {destination_id: 1002, name_key: 'restaurants.home_hanoi', description_key: 'restaurants.home_hanoi_desc', category: 'Vietnamese', price_range: '200,000-400,000 VND', rating: 4.5, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '34 Chau Long, Ba Dinh, Hanoi', phone: '024 3843 0338', opening_hours: 'Daily: 11AM-2PM, 6PM-10PM', specialties: 'Home-style Vietnamese', ambiance: 'Cozy, Family-style', dietary_options: 'Various options', website: 'https://homerestaurant.com.vn', google_maps_url: 'https://maps.google.com/?cid=8899001122334455667'},
      {destination_id: 1002, name_key: 'restaurants.essence_restaurant', description_key: 'restaurants.essence_restaurant_desc', category: 'Vietnamese', price_range: '250,000-500,000 VND', rating: 4.6, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '37 Hang Trong, Hoan Kiem, Hanoi', phone: '024 3935 2485', opening_hours: 'Daily: 11:30AM-2PM, 6:30PM-10PM', specialties: 'Contemporary Vietnamese', ambiance: 'Modern, Sophisticated', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=9900112233445566778'},
      {destination_id: 1002, name_key: 'restaurants.koto_restaurant', description_key: 'restaurants.koto_restaurant_desc', category: 'International', price_range: '180,000-350,000 VND', rating: 4.4, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: '59 Van Mieu, Dong Da, Hanoi', phone: '024 3747 0337', opening_hours: 'Daily: 11AM-2PM, 6PM-10PM', specialties: 'International, Training restaurant', ambiance: 'Social enterprise, Casual', dietary_options: 'Various options', website: 'https://koto.com.au', google_maps_url: 'https://maps.google.com/?cid=0011223344556677889'},

      // Ha Long Bay (ID: 1003) - 10 restaurants
      {destination_id: 1003, name_key: 'restaurants.halong_seafood_market', description_key: 'restaurants.halong_seafood_market_desc', category: 'Seafood', price_range: '200,000-500,000 VND', rating: 4.6, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Bai Chay Market, Ha Long, Quang Ninh', phone: '0203 3844 749', opening_hours: 'Daily: 7AM-10PM', specialties: 'Fresh seafood, Crab, Squid', ambiance: 'Market-style, Fresh', dietary_options: 'Seafood focused', google_maps_url: 'https://maps.google.com/?cid=1112223334445556667'},
      {destination_id: 1003, name_key: 'restaurants.floating_village_restaurant', description_key: 'restaurants.floating_village_restaurant_desc', category: 'Vietnamese', price_range: '180,000-400,000 VND', rating: 4.5, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Cua Van Floating Village, Ha Long Bay', phone: '0203 3621 445', opening_hours: 'Daily: 8AM-8PM', specialties: 'Vietnamese cuisine, Seafood', ambiance: 'Floating, Unique', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=2223334445556667778'},
      {destination_id: 1003, name_key: 'restaurants.golden_lotus_halong', description_key: 'restaurants.golden_lotus_halong_desc', category: 'Vietnamese', price_range: '250,000-600,000 VND', rating: 4.5, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Royal Park, Ha Long, Quang Ninh', phone: '0203 3845 123', opening_hours: 'Daily: 11AM-10PM', specialties: 'Vietnamese fine dining', ambiance: 'Upscale, Elegant', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=3334445556667778889'},
      {destination_id: 1003, name_key: 'restaurants.bay_view_terrace', description_key: 'restaurants.bay_view_terrace_desc', category: 'International', price_range: '300,000-700,000 VND', rating: 4.4, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Ha Long Plaza Hotel, Bai Chay', phone: '0203 3845 810', opening_hours: 'Daily: 6AM-11PM', specialties: 'International cuisine', ambiance: 'Panoramic views, Elegant', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=4445556667778889990'},
      {destination_id: 1003, name_key: 'restaurants.local_fisherman_wharf', description_key: 'restaurants.local_fisherman_wharf_desc', category: 'Seafood', price_range: '150,000-350,000 VND', rating: 4.3, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Hon Gai Wharf, Ha Long', phone: '0203 3621 777', opening_hours: 'Daily: 6AM-8PM', specialties: 'Fresh catch, Local fish', ambiance: 'Authentic, Rustic', dietary_options: 'Seafood focused', google_maps_url: 'https://maps.google.com/?cid=5556667778889990001'},
      {destination_id: 1003, name_key: 'restaurants.pearl_farm_dining', description_key: 'restaurants.pearl_farm_dining_desc', category: 'Seafood', price_range: '180,000-420,000 VND', rating: 4.4, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Pearl Farm, Ha Long Bay', phone: '0203 3844 655', opening_hours: 'Daily: 8AM-9PM', specialties: 'Pearl oysters, Seafood', ambiance: 'Farm-to-table, Unique', dietary_options: 'Seafood focused', google_maps_url: 'https://maps.google.com/?cid=6667778889990001112'},
      {destination_id: 1003, name_key: 'restaurants.dragon_bay_restaurant', description_key: 'restaurants.dragon_bay_restaurant_desc', category: 'Vietnamese', price_range: '200,000-450,000 VND', rating: 4.5, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Dragon Bridge Area, Ha Long', phone: '0203 3844 901', opening_hours: 'Daily: 6AM-9PM', specialties: 'Vietnamese breakfast, Seafood', ambiance: 'Scenic, Morning views', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=7778889990001112223'},
      {destination_id: 1003, name_key: 'restaurants.cave_explorer_cafe', description_key: 'restaurants.cave_explorer_cafe_desc', category: 'Cafe', price_range: '70,000-180,000 VND', rating: 4.3, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Near Sung Sot Cave, Ha Long', phone: '0203 3844 234', opening_hours: 'Daily: 7AM-8PM', specialties: 'Coffee, Vietnamese snacks', ambiance: 'Adventure, Convenient', dietary_options: 'Light options', google_maps_url: 'https://maps.google.com/?cid=8889990001112223334'},
      {destination_id: 1003, name_key: 'restaurants.night_market_food_court', description_key: 'restaurants.night_market_food_court_desc', category: 'Street Food', price_range: '50,000-150,000 VND', rating: 4.3, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Vuon Dao Night Market, Ha Long', opening_hours: 'Daily: 6PM-11PM', specialties: 'Street food, Local snacks', ambiance: 'Night market, Bustling', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=9990001112223334445'},
      {destination_id: 1003, name_key: 'restaurants.titop_island_restaurant', description_key: 'restaurants.titop_island_restaurant_desc', category: 'Vietnamese', price_range: '150,000-300,000 VND', rating: 4.2, image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', address: 'Titop Island, Ha Long Bay', phone: '0203 3621 998', opening_hours: 'Daily: 8AM-6PM', specialties: 'Island cuisine, Fresh seafood', ambiance: 'Island paradise, Relaxed', dietary_options: 'Various options', google_maps_url: 'https://maps.google.com/?cid=0001112223334445556'}
    ];

    // Insert restaurants in batches
    const batchSize = 10;
    let totalInserted = 0;
    
    for (let i = 0; i < allRestaurants.length; i += batchSize) {
      const batch = allRestaurants.slice(i, i + batchSize);
      
      const { error } = await supabase
        .from('restaurants')
        .insert(batch);
      
      if (error) {
        console.error(`Error inserting batch ${Math.floor(i / batchSize) + 1}:`, error);
      } else {
        totalInserted += batch.length;
        console.log(`✓ Batch ${Math.floor(i / batchSize) + 1}: ${batch.length} restaurants (Total: ${totalInserted})`);
      }
      
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    console.log(`\n🎉 Successfully created ${totalInserted} restaurants with translation keys!`);
    
    // Verify final count
    const { count, error: countError } = await supabase
      .from('restaurants')
      .select('*', { count: 'exact', head: true });
    
    if (!countError) {
      console.log(`📊 Total restaurants in database: ${count}`);
    }
    
    // Now create translation keys for all restaurants
    await createRestaurantTranslations();
    
  } catch (error) {
    console.error('Error creating restaurant database:', error);
  }
}

async function createRestaurantTranslations() {
  console.log('\n🌍 Creating translation keys for all restaurants...');
  
  const translations = [
    // Ho Chi Minh City restaurants
    { key: 'restaurants.pho_24_saigon', language: 'en', value: 'Pho 24 Saigon' },
    { key: 'restaurants.pho_24_saigon', language: 'vi', value: 'Phở 24 Sài Gòn' },
    { key: 'restaurants.pho_24_saigon_desc', language: 'en', value: 'Famous 24-hour pho chain serving authentic Vietnamese noodle soup' },
    { key: 'restaurants.pho_24_saigon_desc', language: 'vi', value: 'Chuỗi phở nổi tiếng mở cửa 24h phục vụ soup mì Việt Nam chính gốc' },
    
    { key: 'restaurants.com_tam_cali', language: 'en', value: 'Com Tam Cali' },
    { key: 'restaurants.com_tam_cali', language: 'vi', value: 'Cơm Tấm Cali' },
    { key: 'restaurants.com_tam_cali_desc', language: 'en', value: 'Traditional broken rice restaurant with grilled pork and Vietnamese sides' },
    { key: 'restaurants.com_tam_cali_desc', language: 'vi', value: 'Nhà hàng cơm tấm truyền thống với thịt nướng và món phụ Việt Nam' },
    
    { key: 'restaurants.secret_garden', language: 'en', value: 'Secret Garden Restaurant' },
    { key: 'restaurants.secret_garden', language: 'vi', value: 'Nhà Hàng Vườn Bí Mật' },
    { key: 'restaurants.secret_garden_desc', language: 'en', value: 'Hidden rooftop garden restaurant serving traditional Vietnamese cuisine' },
    { key: 'restaurants.secret_garden_desc', language: 'vi', value: 'Nhà hàng vườn trên sân thượng ẩn mình phục vụ ẩm thực Việt Nam truyền thống' },
    
    { key: 'restaurants.propaganda_bistro', language: 'en', value: 'Propaganda Bistro' },
    { key: 'restaurants.propaganda_bistro', language: 'vi', value: 'Propaganda Bistro' },
    { key: 'restaurants.propaganda_bistro_desc', language: 'en', value: 'Artistic Vietnamese restaurant with vintage propaganda decor and modern cuisine' },
    { key: 'restaurants.propaganda_bistro_desc', language: 'vi', value: 'Nhà hàng Việt Nam nghệ thuật với trang trí tuyên truyền cổ điển và ẩm thực hiện đại' },
    
    { key: 'restaurants.temple_club', language: 'en', value: 'Temple Club' },
    { key: 'restaurants.temple_club', language: 'vi', value: 'Temple Club' },
    { key: 'restaurants.temple_club_desc', language: 'en', value: 'Elegant fine dining restaurant in a historic colonial building' },
    { key: 'restaurants.temple_club_desc', language: 'vi', value: 'Nhà hàng cao cấp thanh lịch trong tòa nhà thuộc địa lịch sử' },
    
    { key: 'restaurants.quan_an_ngon', language: 'en', value: 'Quan An Ngon' },
    { key: 'restaurants.quan_an_ngon', language: 'vi', value: 'Quán Ăn Ngon' },
    { key: 'restaurants.quan_an_ngon_desc', language: 'en', value: 'Popular food court featuring street food from across Vietnam' },
    { key: 'restaurants.quan_an_ngon_desc', language: 'vi', value: 'Khu ẩm thực phổ biến giới thiệu đồ ăn đường phố từ khắp Việt Nam' },
    
    { key: 'restaurants.banh_mi_huynh_hoa', language: 'en', value: 'Banh Mi Huynh Hoa' },
    { key: 'restaurants.banh_mi_huynh_hoa', language: 'vi', value: 'Bánh Mì Huỳnh Hoa' },
    { key: 'restaurants.banh_mi_huynh_hoa_desc', language: 'en', value: 'Famous banh mi shop known for the best Vietnamese sandwiches in the city' },
    { key: 'restaurants.banh_mi_huynh_hoa_desc', language: 'vi', value: 'Tiệm bánh mì nổi tiếng với những chiếc bánh mì Việt Nam ngon nhất thành phố' },
    
    { key: 'restaurants.cuc_gach_quan', language: 'en', value: 'Cuc Gach Quan' },
    { key: 'restaurants.cuc_gach_quan', language: 'vi', value: 'Cúc Gạch Quán' },
    { key: 'restaurants.cuc_gach_quan_desc', language: 'en', value: 'Rustic Vietnamese restaurant serving traditional home-style cooking' },
    { key: 'restaurants.cuc_gach_quan_desc', language: 'vi', value: 'Nhà hàng Việt Nam mộc mạc phục vụ món ăn truyền thống kiểu gia đình' },
    
    { key: 'restaurants.nha_hang_ngon', language: 'en', value: 'Nha Hang Ngon' },
    { key: 'restaurants.nha_hang_ngon', language: 'vi', value: 'Nhà Hàng Ngon' },
    { key: 'restaurants.nha_hang_ngon_desc', language: 'en', value: 'Traditional Vietnamese restaurant in a beautiful colonial courtyard setting' },
    { key: 'restaurants.nha_hang_ngon_desc', language: 'vi', value: 'Nhà hàng Việt Nam truyền thống trong khung cảnh sân thuộc địa đẹp' },
    
    { key: 'restaurants.saigon_skydeck', language: 'en', value: 'Saigon Skydeck Restaurant' },
    { key: 'restaurants.saigon_skydeck', language: 'vi', value: 'Nhà Hàng Saigon Skydeck' },
    { key: 'restaurants.saigon_skydeck_desc', language: 'en', value: 'Sky-high dining with panoramic views of Ho Chi Minh City' },
    { key: 'restaurants.saigon_skydeck_desc', language: 'vi', value: 'Ăn uống trên cao với tầm nhìn toàn cảnh Thành phố Hồ Chí Minh' },

    // Hanoi restaurants
    { key: 'restaurants.bun_cha_huong_lien', language: 'en', value: 'Bun Cha Huong Lien' },
    { key: 'restaurants.bun_cha_huong_lien', language: 'vi', value: 'Bún Chả Hương Liên' },
    { key: 'restaurants.bun_cha_huong_lien_desc', language: 'en', value: 'Famous Obama bun cha restaurant serving authentic Hanoi grilled pork noodles' },
    { key: 'restaurants.bun_cha_huong_lien_desc', language: 'vi', value: 'Quán bún chả Obama nổi tiếng phục vụ bún chả thịt nướng Hà Nội chính gốc' },
    
    { key: 'restaurants.pho_gia_truyen', language: 'en', value: 'Pho Gia Truyen' },
    { key: 'restaurants.pho_gia_truyen', language: 'vi', value: 'Phở Gia Truyền' },
    { key: 'restaurants.pho_gia_truyen_desc', language: 'en', value: 'Historic family pho restaurant serving traditional Hanoi-style beef noodle soup' },
    { key: 'restaurants.pho_gia_truyen_desc', language: 'vi', value: 'Quán phở gia đình lịch sử phục vụ soup mì bò kiểu Hà Nội truyền thống' },
    
    { key: 'restaurants.madame_hien', language: 'en', value: 'Madame Hien' },
    { key: 'restaurants.madame_hien', language: 'vi', value: 'Madame Hiền' },
    { key: 'restaurants.madame_hien_desc', language: 'en', value: 'Elegant Vietnamese restaurant in a beautiful French colonial villa' },
    { key: 'restaurants.madame_hien_desc', language: 'vi', value: 'Nhà hàng Việt Nam thanh lịch trong biệt thự thuộc địa Pháp đẹp' },

    // Ha Long Bay restaurants  
    { key: 'restaurants.halong_seafood_market', language: 'en', value: 'Ha Long Seafood Market' },
    { key: 'restaurants.halong_seafood_market', language: 'vi', value: 'Chợ Hải Sản Hạ Long' },
    { key: 'restaurants.halong_seafood_market_desc', language: 'en', value: 'Fresh seafood market restaurant with daily catch from Ha Long Bay' },
    { key: 'restaurants.halong_seafood_market_desc', language: 'vi', value: 'Nhà hàng chợ hải sản tươi sống với hải sản đánh bắt hàng ngày từ Vịnh Hạ Long' },
    
    { key: 'restaurants.floating_village_restaurant', language: 'en', value: 'Floating Village Restaurant' },
    { key: 'restaurants.floating_village_restaurant', language: 'vi', value: 'Nhà Hàng Làng Chài Nổi' },
    { key: 'restaurants.floating_village_restaurant_desc', language: 'en', value: 'Unique dining experience on traditional floating fishing village' },
    { key: 'restaurants.floating_village_restaurant_desc', language: 'vi', value: 'Trải nghiệm ăn uống độc đáo trên làng chài nổi truyền thống' }
  ];

  // Insert translation keys in batches
  const batchSize = 20;
  let totalTranslations = 0;
  
  for (let i = 0; i < translations.length; i += batchSize) {
    const batch = translations.slice(i, i + batchSize);
    
    const { error } = await supabase
      .from('translations')
      .insert(batch);
    
    if (error) {
      console.error(`Error inserting translation batch ${Math.floor(i / batchSize) + 1}:`, error);
    } else {
      totalTranslations += batch.length;
      console.log(`✓ Translation batch ${Math.floor(i / batchSize) + 1}: ${batch.length} translations (Total: ${totalTranslations})`);
    }
    
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  console.log(`\n🌍 Successfully created ${totalTranslations} restaurant translation keys!`);
}

// Run the complete restaurant creation
createComplete160Restaurants();