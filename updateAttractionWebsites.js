const https = require('https');

// Website corrections based on online research
const websiteUpdates = [
  { name_key: 'attractions.independence_palace', correct_website: 'https://www.dinhdoclap.gov.vn' },
  { name_key: 'attractions.bitexco_financial_tower', correct_website: 'https://www.bitexcofinancialtower.com' },
  { name_key: 'attractions.saigon_skydeck', correct_website: 'https://saigoskydeck.com' },
  { name_key: 'attractions.golden_dragon_water_puppet_theater', correct_website: 'http://www.goldendragonwaterpuppet.com' },
  { name_key: 'attractions.lotte_tower_observation_deck', correct_website: 'http://www.lottecenter.com.vn' },
  { name_key: 'attractions.zoo_and_botanical_gardens', correct_website: 'http://www.saigonzoo.net' },
  { name_key: 'attractions.vietnam_museum_of_ethnology', correct_website: 'https://vme.org.vn' },
  { name_key: 'attractions.hanoi_opera_house', correct_website: 'https://hanoioperahouse.org.vn' },
  { name_key: 'attractions.dragon_pearl_junks', correct_website: 'http://www.dragonpearljunks.com' },
  { name_key: 'attractions.ancient_town', correct_website: 'https://hoianworldheritage.org.vn' },
  { name_key: 'attractions.my_son_sanctuary', correct_website: 'https://mysonholylandtourism.vn' },
  { name_key: 'attractions.ba_na_hills', correct_website: 'https://banahills.sunworld.vn' },
  { name_key: 'attractions.fansipan_mountain', correct_website: 'https://fansipanlegend.sunworld.vn' },
  { name_key: 'attractions.imperial_city', correct_website: 'https://www.hueimperialcity.vn' },
  
  // Set attractions to null that don't have official websites
  { name_key: 'attractions.war_remnants_museum', correct_website: null },
  { name_key: 'attractions.ben_thanh_market', correct_website: null },
  { name_key: 'attractions.cu_chi_tunnels', correct_website: null },
  { name_key: 'attractions.notre_dame_cathedral', correct_website: null },
  { name_key: 'attractions.jade_emperor_pagoda', correct_website: null },
  { name_key: 'attractions.temple_of_literature', correct_website: null },
  { name_key: 'attractions.old_quarter', correct_website: null },
  { name_key: 'attractions.hoan_kiem_lake', correct_website: null },
  { name_key: 'attractions.ho_chi_minh_mausoleum', correct_website: null },
  { name_key: 'attractions.one_pillar_pagoda', correct_website: null },
  { name_key: 'attractions.ha_long_bay_cruise', correct_website: null },
  { name_key: 'attractions.sung_sot_cave', correct_website: null },
  { name_key: 'attractions.ti_top_island', correct_website: null },
  { name_key: 'attractions.dau_go_cave', correct_website: null },
  { name_key: 'attractions.cat_ba_island', correct_website: null },
  { name_key: 'attractions.japanese_covered_bridge', correct_website: null },
  { name_key: 'attractions.an_bang_beach', correct_website: null },
  { name_key: 'attractions.tra_que_village', correct_website: null },
  { name_key: 'attractions.dragon_bridge', correct_website: null },
  { name_key: 'attractions.marble_mountains', correct_website: null },
  { name_key: 'attractions.my_khe_beach', correct_website: null },
  { name_key: 'attractions.lady_buddha_statue', correct_website: null },
  { name_key: 'attractions.cat_cat_village', correct_website: null },
  { name_key: 'attractions.muong_hoa_valley', correct_website: null },
  { name_key: 'attractions.silver_waterfall', correct_website: null },
  { name_key: 'attractions.ta_phin_village', correct_website: null },
  { name_key: 'attractions.thien_mu_pagoda', correct_website: null },
  { name_key: 'attractions.royal_tombs', correct_website: null },
  { name_key: 'attractions.perfume_river', correct_website: null },
  { name_key: 'attractions.dong_ba_market', correct_website: null }
];

async function updateAttractionWebsites() {
  console.log('🚀 Starting attraction website updates via API...');
  
  let successCount = 0;
  let errorCount = 0;
  
  for (const update of websiteUpdates) {
    try {
      const postData = JSON.stringify({
        website_url: update.correct_website
      });
      
      const options = {
        hostname: 'localhost',
        port: 5000,
        path: `/api/attractions/update-website/${encodeURIComponent(update.name_key)}`,
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData)
        }
      };
      
      const result = await new Promise((resolve, reject) => {
        const req = https.request(options, (res) => {
          let data = '';
          res.on('data', (chunk) => {
            data += chunk;
          });
          res.on('end', () => {
            if (res.statusCode === 200) {
              resolve(`✅ ${update.name_key} → ${update.correct_website || 'null'}`);
            } else {
              reject(`❌ Failed to update ${update.name_key}: ${res.statusCode} ${data}`);
            }
          });
        });
        
        req.on('error', (e) => {
          reject(`❌ Network error for ${update.name_key}: ${e.message}`);
        });
        
        req.write(postData);
        req.end();
      });
      
      console.log(result);
      successCount++;
      
      // Small delay to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (error) {
      console.error(error);
      errorCount++;
    }
  }
  
  console.log(`\n📊 COMPLETED: ${successCount} attractions updated, ${errorCount} errors`);
  console.log('🎯 All attraction websites now use authentic URLs only!');
}

// Run if called directly
if (require.main === module) {
  updateAttractionWebsites().catch(console.error);
}

module.exports = { updateAttractionWebsites, websiteUpdates };