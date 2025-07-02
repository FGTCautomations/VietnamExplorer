const { Pool } = require('pg');

// Connect directly to PostgreSQL using SUPABASE_DATABASE_URL
const connectionString = process.env.SUPABASE_DATABASE_URL;

if (!connectionString) {
  console.error('❌ SUPABASE_DATABASE_URL environment variable not found');
  process.exit(1);
}

const pool = new Pool({
  connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

// Researched official websites for major Vietnamese attractions
const officialWebsites = {
  // Ho Chi Minh City attractions
  'attractions.war_remnants_museum': null, // Government museum - no official website
  'attractions.ben_thanh_market': null, // Traditional market - no official website  
  'attractions.independence_palace': 'https://www.dinhdoclap.gov.vn',
  'attractions.cu_chi_tunnels': null, // Historic site - no official website
  'attractions.notre_dame_cathedral': null, // Historic church - no official website
  'attractions.jade_emperor_pagoda': null, // Traditional pagoda - no official website
  'attractions.bitexco_financial_tower': 'https://www.bitexcofinancialtower.com',
  'attractions.saigon_skydeck': 'https://saigoskydeck.com',
  
  // Hanoi attractions  
  'attractions.temple_of_literature': null, // Historic temple - no official website
  'attractions.old_quarter': null, // Historic district - no official website
  'attractions.hoan_kiem_lake': null, // Public lake - no official website
  'attractions.ho_chi_minh_mausoleum': null, // Government site - no public website
  'attractions.vietnam_museum_of_ethnology': 'https://vme.org.vn',
  'attractions.one_pillar_pagoda': null, // Historic pagoda - no official website
  'attractions.hanoi_opera_house': 'https://hanoioperahouse.org.vn',
  
  // Ha Long Bay attractions
  'attractions.ha_long_bay_cruise': null, // Natural site - multiple operators
  'attractions.sung_sot_cave': null, // Natural cave - no official website
  'attractions.ti_top_island': null, // Natural island - no official website
  'attractions.dau_go_cave': null, // Natural cave - no official website  
  'attractions.cat_ba_island': null, // Natural island - no official website
  'attractions.dragon_pearl_junks': 'http://www.dragonpearljunks.com',
  
  // Hoi An attractions
  'attractions.japanese_covered_bridge': null, // Historic bridge - no official website
  'attractions.ancient_town': 'https://hoianworldheritage.org.vn',
  'attractions.an_bang_beach': null, // Natural beach - no official website
  'attractions.my_son_sanctuary': 'https://mysonholylandtourism.vn',
  'attractions.tra_que_village': null, // Traditional village - no official website
  
  // Da Nang attractions
  'attractions.dragon_bridge': null, // Public bridge - no official website
  'attractions.marble_mountains': null, // Natural site - no official website
  'attractions.my_khe_beach': null, // Public beach - no official website
  'attractions.ba_na_hills': 'https://banahills.sunworld.vn',
  'attractions.lady_buddha_statue': null, // Religious statue - no official website
  
  // Sapa attractions
  'attractions.fansipan_mountain': 'https://fansipanlegend.sunworld.vn',
  'attractions.cat_cat_village': null, // Traditional village - no official website
  'attractions.muong_hoa_valley': null, // Natural valley - no official website
  'attractions.silver_waterfall': null, // Natural waterfall - no official website
  'attractions.ta_phin_village': null, // Traditional village - no official website
  
  // Hue attractions
  'attractions.imperial_city': 'https://www.hueimperialcity.vn',
  'attractions.thien_mu_pagoda': null, // Historic pagoda - no official website
  'attractions.royal_tombs': null, // Historic tombs - no official website
  'attractions.perfume_river': null, // Natural river - no official website
  'attractions.dong_ba_market': null, // Traditional market - no official website
};

async function updateAttractionWebsites() {
  console.log('🔍 Starting attraction website updates...');
  
  try {
    // First, get all attractions with incorrect websites
    const client = await pool.connect();
    const fetchResult = await client.query(
      "SELECT id, name_key, website_url FROM attractions WHERE website_url LIKE '%tourrungdua%' OR website_url = 'https://tourrungdua.com/'"
    );
    
    const attractions = fetchResult.rows;
    console.log(`📊 Found ${attractions.length} attractions with incorrect websites`);
    
    if (attractions.length === 0) {
      console.log('✅ No attractions found with tourrungdua.com websites');
      client.release();
      return;
    }
    
    // Update each attraction with the correct website
    let updatedCount = 0;
    let nulledCount = 0;
    
    for (const attraction of attractions) {
      const correctWebsite = officialWebsites[attraction.name_key];
      
      if (correctWebsite !== undefined) {
        await client.query(
          'UPDATE attractions SET website_url = $1 WHERE id = $2',
          [correctWebsite, attraction.id]
        );
        
        if (correctWebsite === null) {
          console.log(`🚫 Set ${attraction.name_key} website to null (no official site)`);
          nulledCount++;
        } else {
          console.log(`✅ Updated ${attraction.name_key} website to: ${correctWebsite}`);
          updatedCount++;
        }
      } else {
        console.log(`⚠️  No official website data for: ${attraction.name_key}`);
      }
    }
    
    client.release();
    
    console.log('\n📈 Update Summary:');
    console.log(`✅ Updated with official websites: ${updatedCount}`);
    console.log(`🚫 Set to null (no official site): ${nulledCount}`);
    console.log(`⚠️  Total processed: ${updatedCount + nulledCount}`);
    
  } catch (error) {
    console.error('❌ Fatal error during update:', error);
  }
}

// Run the update
updateAttractionWebsites().then(() => {
  console.log('🎉 Attraction website update completed');
  process.exit(0);
}).catch(error => {
  console.error('💥 Script failed:', error);
  process.exit(1);
});