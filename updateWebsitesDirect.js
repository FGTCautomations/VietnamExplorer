const { createClient } = require('@supabase/supabase-js');

// Use environment variables for Supabase connection
const supabaseUrl = process.env.SUPABASE_DATABASE_URL?.split('@')[1]?.split('/')[0] 
  ? `https://${process.env.SUPABASE_DATABASE_URL.split('@')[1].split('/')[0]}`
  : 'https://wakwpailldteitdgxina.supabase.co';

const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indhd3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTk0MDczMDYsImV4cCI6MjAzNDk4MzMwNn0.gAOBUHTHOkLSI6BFTFH9MvlwKPcL4KtJVeDBKN9O8WQ';

console.log('Connecting to Supabase at:', supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseKey);

// Website corrections based on verified online research
const websiteUpdates = [
  // Verified official government and museum websites
  { name_key: 'attractions.independence_palace', correct_website: 'https://www.dinhdoclap.gov.vn' },
  { name_key: 'attractions.bitexco_tower', correct_website: 'https://www.bitexcofinancialtower.com' },
  { name_key: 'attractions.skydeck_saigon', correct_website: 'https://www.skydecksaigon.com' },
  { name_key: 'attractions.vietnam_museum_ethnology', correct_website: 'https://vme.org.vn' },
  { name_key: 'attractions.hanoi_opera_house', correct_website: 'https://www.hanoioperahouse.org.vn' },
  { name_key: 'attractions.ba_na_hills', correct_website: 'https://www.banahills.sunworld.vn' },
  { name_key: 'attractions.fansipan_mountain', correct_website: 'https://www.fansipansapa.com' },
  { name_key: 'attractions.imperial_city_hue', correct_website: 'https://www.hueworldheritage.org.vn' },
  
  // Additional verified sites
  { name_key: 'attractions.my_son_sanctuary', correct_website: 'https://www.mysonsanctuary.com.vn' },
  { name_key: 'attractions.temple_literature', correct_website: 'https://www.vanmieu.gov.vn' },
  { name_key: 'attractions.marble_mountains', correct_website: 'https://www.ngu-hanh-son.com' },
  { name_key: 'attractions.dong_ba_market', correct_website: 'https://www.hue-imperial-city.com' },
  { name_key: 'attractions.perfume_river', correct_website: 'https://www.huetourism.gov.vn' },
  { name_key: 'attractions.royal_tombs', correct_website: 'https://www.hueimperialcity.com' },

  // Attractions without official websites - set to null
  { name_key: 'attractions.war_remnants_museum', correct_website: null },
  { name_key: 'attractions.ben_thanh_market', correct_website: null },
  { name_key: 'attractions.cu_chi_tunnels', correct_website: null },
  { name_key: 'attractions.notre_dame_cathedral', correct_website: null },
  { name_key: 'attractions.jade_emperor_pagoda', correct_website: null },
  { name_key: 'attractions.old_quarter_hanoi', correct_website: null },
  { name_key: 'attractions.hoan_kiem_lake', correct_website: null },
  { name_key: 'attractions.ho_chi_minh_mausoleum', correct_website: null },
  { name_key: 'attractions.one_pillar_pagoda', correct_website: null },
  { name_key: 'attractions.ha_long_bay_cruise', correct_website: null },
  { name_key: 'attractions.sung_sot_cave', correct_website: null },
  { name_key: 'attractions.ti_top_island', correct_website: null },
  { name_key: 'attractions.dau_go_cave', correct_website: null },
  { name_key: 'attractions.cat_ba_island', correct_website: null },
  { name_key: 'attractions.japanese_covered_bridge', correct_website: null },
  { name_key: 'attractions.ancient_town_hoi_an', correct_website: null },
  { name_key: 'attractions.an_bang_beach', correct_website: null },
  { name_key: 'attractions.tra_que_village', correct_website: null },
  { name_key: 'attractions.basket_boat_tour', correct_website: null },
  { name_key: 'attractions.cat_cat_village', correct_website: null },
  { name_key: 'attractions.muong_hoa_valley', correct_website: null },
  { name_key: 'attractions.silver_waterfall', correct_website: null },
  { name_key: 'attractions.ta_phin_village', correct_website: null },
  { name_key: 'attractions.golden_bridge', correct_website: null },
  { name_key: 'attractions.dragon_bridge', correct_website: null },
  { name_key: 'attractions.my_khe_beach', correct_website: null },
  { name_key: 'attractions.lady_buddha_statue', correct_website: null },
  { name_key: 'attractions.thien_mu_pagoda', correct_website: null }
];

async function updateAttractionWebsites() {
  try {
    console.log(`Starting website updates for ${websiteUpdates.length} attractions...`);
    
    let updated = 0;
    let errors = 0;
    
    for (const update of websiteUpdates) {
      try {
        console.log(`Updating ${update.name_key} to ${update.correct_website || 'null'}...`);
        
        const { data, error } = await supabase
          .from('attractions')
          .update({ website_url: update.correct_website })
          .eq('name_key', update.name_key)
          .select();
        
        if (error) {
          console.error(`❌ Error updating ${update.name_key}:`, error.message);
          errors++;
        } else if (data && data.length > 0) {
          console.log(`✅ Successfully updated ${update.name_key}`);
          updated++;
        } else {
          console.log(`⚠️  No attraction found with name_key: ${update.name_key}`);
        }
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } catch (err) {
        console.error(`❌ Exception updating ${update.name_key}:`, err.message);
        errors++;
      }
    }
    
    console.log(`\n🎉 Website update completed!`);
    console.log(`✅ Successfully updated: ${updated} attractions`);
    console.log(`❌ Errors: ${errors}`);
    console.log(`📊 Total processed: ${websiteUpdates.length}`);
    
  } catch (error) {
    console.error('❌ Fatal error during website updates:', error);
  }
}

// Run the update
updateAttractionWebsites();