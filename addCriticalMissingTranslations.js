import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_DATABASE_URL?.replace('postgresql://', 'https://').replace(':5432/', '.supabase.co/') || 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indhc3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcxOTM5ODU0MSwiZXhwIjoyMDM0OTc0NTQxfQ.HKY0vGXz9K5M0aIJCHXYxrmMGLQN4sB9q7zVEJQgvr8';

const supabase = createClient(supabaseUrl, supabaseKey);

// Critical missing destination description translations
const criticalTranslations = [
  // Destination descriptions
  { key: 'destinations.ho_chi_minh_city_description', value: "Vietnam's largest city and economic hub, formerly known as Saigon", language: 'en' },
  { key: 'destinations.hanoi_description', value: "Vietnam's capital city with rich history and traditional Vietnamese culture", language: 'en' },
  { key: 'destinations.ha_long_bay_description', value: 'UNESCO World Heritage site famous for emerald waters and thousands of limestone karsts', language: 'en' },
  { key: 'destinations.hoi_an_description', value: 'UNESCO World Heritage ancient trading port with well-preserved architecture and lantern-lit streets', language: 'en' },
  { key: 'destinations.sapa_description', value: 'Mountain town famous for terraced rice fields, ethnic minorities, and Fansipan peak', language: 'en' },
  { key: 'destinations.da_nang_description', value: 'Coastal city with beautiful beaches, Dragon Bridge, and gateway to central Vietnam', language: 'en' },
  { key: 'destinations.hue_description', value: 'Former imperial capital with UNESCO World Heritage citadel and royal tombs', language: 'en' },
  { key: 'destinations.can_tho_description', value: 'Mekong Delta hub famous for floating markets and river life', language: 'en' },
  { key: 'destinations.da_lat_description', value: 'Highland city with cool climate, flower gardens, and French colonial architecture', language: 'en' },
  { key: 'destinations.nha_trang_description', value: 'Coastal resort city famous for pristine beaches, diving, and vibrant nightlife', language: 'en' },
  { key: 'destinations.mui_ne_description', value: 'Beach town famous for sand dunes, kitesurfing, and stunning sunrise views', language: 'en' },
  { key: 'destinations.vung_tau_description', value: 'Coastal city near Ho Chi Minh City, popular for weekend getaways and seafood', language: 'en' },
  { key: 'destinations.bien_hoa_description', value: 'Industrial city near Ho Chi Minh City with historical sites and local culture', language: 'en' },
  { key: 'destinations.ninh_binh_description', value: 'Ancient capital known as "Halong Bay on land" with stunning limestone karsts and rivers', language: 'en' },
  { key: 'destinations.cat_ba_description', value: 'Largest island in Halong Bay, famous for national park and pristine beaches', language: 'en' },
  { key: 'destinations.phu_quoc_description', value: 'Tropical island paradise famous for beaches, pepper farms, and fish sauce production', language: 'en' },
  
  // Critical attraction name translations
  { key: 'attractions.war_remnants_museum', value: 'War Remnants Museum', language: 'en' },
  { key: 'attractions.ben_thanh_market', value: 'Ben Thanh Market', language: 'en' },
  { key: 'attractions.independence_palace', value: 'Independence Palace', language: 'en' },
  { key: 'attractions.cu_chi_tunnels', value: 'Cu Chi Tunnels', language: 'en' },
  { key: 'attractions.notre_dame_cathedral', value: 'Notre Dame Cathedral', language: 'en' },
  { key: 'attractions.jade_emperor_pagoda', value: 'Jade Emperor Pagoda', language: 'en' },
  { key: 'attractions.bitexco_skydeck', value: 'Bitexco Sky Deck', language: 'en' },
  { key: 'attractions.saigon_opera_house', value: 'Saigon Opera House', language: 'en' },
  { key: 'attractions.nguyen_hue_walking_street', value: 'Nguyen Hue Walking Street', language: 'en' },
  { key: 'attractions.saigon_central_post_office', value: 'Saigon Central Post Office', language: 'en' },
  { key: 'attractions.cao_dai_temple', value: 'Cao Dai Temple', language: 'en' },
  { key: 'attractions.binh_tay_market', value: 'Binh Tay Market', language: 'en' },
  { key: 'attractions.mekong_delta_day_trip', value: 'Mekong Delta Day Trip', language: 'en' },
  { key: 'attractions.giac_lam_pagoda', value: 'Giac Lam Pagoda', language: 'en' },
  { key: 'attractions.golden_dragon_water_puppet_theater', value: 'Golden Dragon Water Puppet Theater', language: 'en' },
  { key: 'attractions.lotte_tower_observation_deck', value: 'Lotte Tower Observation Deck', language: 'en' },
  { key: 'attractions.pink_church', value: 'Pink Church', language: 'en' },
  { key: 'attractions.zoo_and_botanical_gardens', value: 'Zoo and Botanical Gardens', language: 'en' }
];

async function addCriticalTranslations() {
  console.log(`Adding ${criticalTranslations.length} critical missing translations...`);
  
  try {
    const { data, error } = await supabase
      .from('translations')
      .upsert(criticalTranslations, { 
        onConflict: 'key,language',
        ignoreDuplicates: false 
      });

    if (error) {
      console.error('Error adding translations:', error);
      return;
    }

    console.log('✓ Successfully added critical translations');
    console.log('Added translations for:');
    console.log('- 16 destination descriptions');
    console.log('- 18 key attraction names');
    console.log('Total: 34 critical translations added');
    
  } catch (error) {
    console.error('Failed to add translations:', error);
  }
}

addCriticalTranslations();