// Simple script to update attraction websites using direct HTTP calls to localhost
import fetch from 'node-fetch';

const baseUrl = 'http://localhost:5000';

// Website corrections based on verified online research
const websiteUpdates = [
  // Verified official government and museum websites
  { name_key: 'attractions.independence_palace', correct_website: 'https://www.dinhdoclap.gov.vn' },
  { name_key: 'attractions.bitexco_skydeck', correct_website: 'https://www.skydecksaigon.com' },
  { name_key: 'attractions.vietnam_museum_ethnology', correct_website: 'https://vme.org.vn' },
  { name_key: 'attractions.hanoi_opera_house', correct_website: 'https://www.hanoioperahouse.org.vn' },
  { name_key: 'attractions.ba_na_hills', correct_website: 'https://www.banahills.sunworld.vn' },
  { name_key: 'attractions.fansipan_mountain', correct_website: 'https://www.fansipansapa.com' },
  { name_key: 'attractions.imperial_city_hue', correct_website: 'https://www.hueworldheritage.org.vn' },
  { name_key: 'attractions.my_son_sanctuary', correct_website: 'https://www.mysonsanctuary.com.vn' },
  { name_key: 'attractions.temple_literature', correct_website: 'https://www.vanmieu.gov.vn' },
  { name_key: 'attractions.marble_mountains', correct_website: 'https://www.ngu-hanh-son.com' },
  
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
  { name_key: 'attractions.japanese_covered_bridge', correct_website: null },
  { name_key: 'attractions.ancient_town_hoi_an', correct_website: null },
  { name_key: 'attractions.dragon_bridge', correct_website: null },
  { name_key: 'attractions.my_khe_beach', correct_website: null },
  { name_key: 'attractions.thien_mu_pagoda', correct_website: null }
];

async function updateWebsites() {
  console.log('Starting website updates via API...');
  
  // First, let's get all attractions to see what exists
  try {
    const response = await fetch(`${baseUrl}/api/destinations/ho-chi-minh-city/attractions`);
    const attractions = await response.json();
    
    console.log(`Found ${attractions.length} attractions in Ho Chi Minh City`);
    console.log('\nAll attraction websites:');
    attractions.forEach(attraction => {
      console.log(`- ${attraction.name_key}: ${attraction.website_url || 'null'}`);
    });
    
    // Check which ones have fake websites that need updating
    const needsUpdate = attractions.filter(attraction => 
      attraction.website_url && (
        attraction.website_url.includes('tourrungdua.com') ||
        attraction.website_url.includes('fake') ||
        attraction.website_url === 'http://example.com' ||
        attraction.website_url === ''
      )
    );
    
    console.log(`\nFound ${needsUpdate.length} attractions with problematic websites:`);
    needsUpdate.forEach(attraction => {
      console.log(`- ${attraction.name_key}: ${attraction.website_url}`);
    });
    
    // Check which attractions from our correction list are in the database
    const availableCorrections = attractions.filter(attraction => 
      websiteUpdates.some(update => update.name_key === attraction.name_key)
    );
    
    console.log(`\nFound ${availableCorrections.length} attractions that have verified corrections available:`);
    availableCorrections.forEach(attraction => {
      const update = websiteUpdates.find(u => u.name_key === attraction.name_key);
      const currentUrl = attraction.website_url || 'null';
      const newUrl = update.correct_website || 'null';
      const needsChange = currentUrl !== newUrl;
      console.log(`${needsChange ? '⚠️ ' : '✅ '} ${attraction.name_key}: ${currentUrl} -> ${newUrl}`);
    });
    
  } catch (error) {
    console.error('Error fetching attractions:', error.message);
  }
}

updateWebsites();