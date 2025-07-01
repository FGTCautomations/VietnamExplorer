import { Pool } from 'pg';

// Connect directly to Supabase database
const pool = new Pool({
  connectionString: process.env.SUPABASE_DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const criticalTranslations = [
  // Destination descriptions
  ['destinations.ho_chi_minh_city_description', 'en', "Vietnam's largest city and economic hub, formerly known as Saigon"],
  ['destinations.hanoi_description', 'en', "Vietnam's capital city with rich history and traditional Vietnamese culture"],
  ['destinations.ha_long_bay_description', 'en', 'UNESCO World Heritage site famous for emerald waters and thousands of limestone karsts'],
  ['destinations.hoi_an_description', 'en', 'UNESCO World Heritage ancient trading port with well-preserved architecture and lantern-lit streets'],
  ['destinations.sapa_description', 'en', 'Mountain town famous for terraced rice fields, ethnic minorities, and Fansipan peak'],
  ['destinations.da_nang_description', 'en', 'Coastal city with beautiful beaches, Dragon Bridge, and gateway to central Vietnam'],
  ['destinations.hue_description', 'en', 'Former imperial capital with UNESCO World Heritage citadel and royal tombs'],
  ['destinations.can_tho_description', 'en', 'Mekong Delta hub famous for floating markets and river life'],
  ['destinations.da_lat_description', 'en', 'Highland city with cool climate, flower gardens, and French colonial architecture'],
  ['destinations.nha_trang_description', 'en', 'Coastal resort city famous for pristine beaches, diving, and vibrant nightlife'],
  ['destinations.mui_ne_description', 'en', 'Beach town famous for sand dunes, kitesurfing, and stunning sunrise views'],
  ['destinations.vung_tau_description', 'en', 'Coastal city near Ho Chi Minh City, popular for weekend getaways and seafood'],
  ['destinations.bien_hoa_description', 'en', 'Industrial city near Ho Chi Minh City with historical sites and local culture'],
  ['destinations.ninh_binh_description', 'en', 'Ancient capital known as "Halong Bay on land" with stunning limestone karsts and rivers'],
  ['destinations.cat_ba_description', 'en', 'Largest island in Halong Bay, famous for national park and pristine beaches'],
  ['destinations.phu_quoc_description', 'en', 'Tropical island paradise famous for beaches, pepper farms, and fish sauce production'],
  
  // Critical attraction name translations
  ['attractions.war_remnants_museum', 'en', 'War Remnants Museum'],
  ['attractions.ben_thanh_market', 'en', 'Ben Thanh Market'],
  ['attractions.independence_palace', 'en', 'Independence Palace'],
  ['attractions.cu_chi_tunnels', 'en', 'Cu Chi Tunnels'],
  ['attractions.notre_dame_cathedral', 'en', 'Notre Dame Cathedral'],
  ['attractions.jade_emperor_pagoda', 'en', 'Jade Emperor Pagoda'],
  ['attractions.bitexco_skydeck', 'en', 'Bitexco Sky Deck'],
  ['attractions.saigon_opera_house', 'en', 'Saigon Opera House'],
  ['attractions.nguyen_hue_walking_street', 'en', 'Nguyen Hue Walking Street'],
  ['attractions.saigon_central_post_office', 'en', 'Saigon Central Post Office'],
  ['attractions.cao_dai_temple', 'en', 'Cao Dai Temple'],
  ['attractions.binh_tay_market', 'en', 'Binh Tay Market'],
  ['attractions.mekong_delta_day_trip', 'en', 'Mekong Delta Day Trip'],
  ['attractions.giac_lam_pagoda', 'en', 'Giac Lam Pagoda'],
  ['attractions.golden_dragon_water_puppet_theater', 'en', 'Golden Dragon Water Puppet Theater'],
  ['attractions.lotte_tower_observation_deck', 'en', 'Lotte Tower Observation Deck'],
  ['attractions.pink_church', 'en', 'Pink Church'],
  ['attractions.zoo_and_botanical_gardens', 'en', 'Zoo and Botanical Gardens']
];

async function addMissingTranslations() {
  console.log(`Adding ${criticalTranslations.length} critical missing translations...`);
  
  try {
    const client = await pool.connect();
    
    for (const [key, language, value] of criticalTranslations) {
      await client.query(
        'INSERT INTO translations (key, language, value, created_at, updated_at) VALUES ($1, $2, $3, NOW(), NOW()) ON CONFLICT (key, language) DO UPDATE SET value = $3, updated_at = NOW()',
        [key, language, value]
      );
    }
    
    client.release();
    console.log('✓ Successfully added all critical translations');
    console.log('Added translations for:');
    console.log('- 16 destination descriptions');
    console.log('- 18 key attraction names');
    console.log('Total: 34 critical translations added');
    
  } catch (error) {
    console.error('Failed to add translations:', error);
  } finally {
    await pool.end();
  }
}

addMissingTranslations();