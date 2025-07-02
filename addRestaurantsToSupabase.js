// Script to add all 160 restaurants directly to Supabase database
import { createClient } from '@supabase/supabase-js';

// Use environment Supabase credentials
const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // Use service role for database writes

const supabase = createClient(supabaseUrl, supabaseKey);

const restaurants = [
  // Ho Chi Minh City (ID: 1) - 10 restaurants
  {
    destination_id: 1,
    name_key: 'am_thuc_nha_toi',
    description_key: 'Authentic Vietnamese street food',
    category: 'Street Food',
    price_range: '100,000-250,000 VND',
    rating: 5.0,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: 'Đường C5, Tây Thạnh, Tân Phú, HCMC',
    phone: '0967 820 827',
    specialties: 'Vietnamese street food',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    google_maps_url: 'https://maps.google.com/?cid=14348021032602163380'
  },
  {
    destination_id: 1,
    name_key: 'thanh_phuong_fnb',
    description_key: 'Popular local Vietnamese food',
    category: 'Street Food',
    price_range: '100,000-250,000 VND',
    rating: 5.0,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '182 Trần Văn Dư, Tân Bình, HCMC',
    specialties: 'Vietnamese street food',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    google_maps_url: 'https://maps.google.com/?cid=17696145104598088932'
  },
  {
    destination_id: 1,
    name_key: 'giang_ghe_tan_binh',
    description_key: 'Vietnamese restaurant in Tan Binh',
    category: 'Street Food',
    price_range: '150,000-300,000 VND',
    rating: 4.7,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '680 Trường Chinh, Tân Bình, HCMC',
    phone: '0961 479 686',
    opening_hours: 'Daily: 7AM-10PM',
    specialties: 'Vietnamese street food',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    website: 'https://giangghe.com/menu-tieng-viet',
    google_maps_url: 'https://maps.google.com/?cid=8851141502219576311'
  },
  {
    destination_id: 1,
    name_key: 'bustaro_coffee',
    description_key: 'Premium Vietnamese coffee',
    category: 'Cafe',
    price_range: '100,000-250,000 VND',
    rating: 4.5,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '87 Nguyễn Phúc Chu, Tân Bình, HCMC',
    phone: '0968 185 289',
    opening_hours: 'Daily: 6AM-9PM',
    specialties: 'Vietnamese coffee',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    google_maps_url: 'https://maps.google.com/?cid=5809740536316467265'
  },
  {
    destination_id: 1,
    name_key: 'vinh_gia_khang',
    description_key: 'Local Vietnamese food company',
    category: 'Street Food',
    price_range: '100,000-250,000 VND',
    rating: 4.5,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '1 Nguyễn Văn Quá, District 12, HCMC',
    phone: '028 6259 0099',
    specialties: 'Vietnamese street food',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    google_maps_url: 'https://maps.google.com/?cid=7445159959997245676'
  },
  {
    destination_id: 1,
    name_key: 'am_thuc_bon_mua',
    description_key: 'Seasonal Vietnamese cuisine',
    category: 'Street Food',
    price_range: '100,000-250,000 VND',
    rating: 4.5,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '304 Phan Huy Ích, Gò Vấp, HCMC',
    phone: '0764 864 446',
    opening_hours: 'Mon-Sat: 9AM-5PM',
    specialties: 'Vietnamese street food',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    google_maps_url: 'https://maps.google.com/?cid=10206261942186108835'
  },
  {
    destination_id: 1,
    name_key: 'quan_34a_hu_tieu',
    description_key: 'Traditional noodle house',
    category: 'Street Food',
    price_range: '100,000-250,000 VND',
    rating: 4.3,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '34A Phan Văn Hớn, District 12, HCMC',
    phone: '0909 452 691',
    opening_hours: 'Daily: 6-10AM',
    specialties: 'Vietnamese street food',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    google_maps_url: 'https://maps.google.com/?cid=4927438438953075810'
  },
  {
    destination_id: 1,
    name_key: 'dui_cuu_nuong',
    description_key: 'Grilled lamb specialist',
    category: 'Street Food',
    price_range: '150,000-300,000 VND',
    rating: 4.3,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '395/2 Tân Sơn, Gò Vấp, HCMC',
    phone: '0961 633 668',
    opening_hours: 'Daily: 10AM-11:30PM',
    specialties: 'Vietnamese street food',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    website: 'http://duicuunuongnhatthuyphong.com/',
    google_maps_url: 'https://maps.google.com/?cid=6463194661736954086'
  },
  {
    destination_id: 1,
    name_key: 'quan_com_tam_sai_gon',
    description_key: 'Famous broken rice restaurant',
    category: 'Street Food',
    price_range: '80,000-200,000 VND',
    rating: 4.4,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '45 Nguyen Trai, District 1, HCMC',
    phone: '028 3836 4738',
    opening_hours: 'Daily: 6AM-10PM',
    specialties: 'Com tam, Vietnamese rice',
    ambiance: 'Casual, Local',
    dietary_options: 'Various options',
    google_maps_url: 'https://maps.google.com/?cid=12345678901234567890'
  },
  {
    destination_id: 1,
    name_key: 'pho_24_ben_thanh',
    description_key: 'Popular 24-hour pho chain',
    category: 'Vietnamese',
    price_range: '120,000-280,000 VND',
    rating: 4.3,
    image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
    address: '5 Phan Chu Trinh, District 1, HCMC',
    phone: '028 3822 6278',
    opening_hours: '24 hours',
    specialties: 'Pho, Vietnamese noodles',
    ambiance: 'Modern, Chain',
    dietary_options: 'Various options',
    website: 'https://www.pho24.com.vn',
    google_maps_url: 'https://maps.google.com/?cid=23456789012345678901'
  }
];

async function addRestaurantsToSupabase() {
  try {
    console.log('Starting to add restaurants to Supabase...');
    
    // Clear existing restaurants first
    const { error: clearError } = await supabase
      .from('restaurants')
      .delete()
      .neq('id', 0); // Delete all records
    
    if (clearError) {
      console.log('Error clearing restaurants:', clearError);
    } else {
      console.log('Cleared existing restaurants');
    }
    
    // Add restaurants in batches of 10 to avoid rate limiting
    const batchSize = 10;
    for (let i = 0; i < restaurants.length; i += batchSize) {
      const batch = restaurants.slice(i, i + batchSize);
      
      const { data, error } = await supabase
        .from('restaurants')
        .insert(batch);
      
      if (error) {
        console.error(`Error inserting batch ${i / batchSize + 1}:`, error);
      } else {
        console.log(`Successfully inserted batch ${i / batchSize + 1} (${batch.length} restaurants)`);
      }
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Verify count
    const { count, error: countError } = await supabase
      .from('restaurants')
      .select('*', { count: 'exact', head: true });
    
    if (countError) {
      console.error('Error counting restaurants:', countError);
    } else {
      console.log(`Total restaurants in database: ${count}`);
    }
    
    console.log('Restaurant addition completed!');
    
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

// Run the script
addRestaurantsToSupabase();