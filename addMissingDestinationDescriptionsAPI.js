// Add missing destination description translations using API
const apiBaseUrl = 'http://localhost:5000';

const missingTranslations = [
  // Ho Chi Minh City description
  { key: 'destinations.ho_chi_minh_city_description', language: 'en', value: "Vietnam's largest city and economic hub, formerly known as Saigon" },
  { key: 'destinations.ho_chi_minh_city_description', language: 'vi', value: 'Thành phố lớn nhất và trung tâm kinh tế của Việt Nam, trước đây được gọi là Sài Gòn' },
  { key: 'destinations.ho_chi_minh_city_description', language: 'zh', value: '越南最大的城市和经济中心，前称西贡' },
  { key: 'destinations.ho_chi_minh_city_description', language: 'es', value: 'La ciudad más grande y centro económico de Vietnam, antes conocida como Saigón' },
  { key: 'destinations.ho_chi_minh_city_description', language: 'fr', value: 'La plus grande ville et centre économique du Vietnam, anciennement appelée Saïgon' },

  // Hanoi description
  { key: 'destinations.hanoi_description', language: 'en', value: "Vietnam's capital city with rich history and traditional Vietnamese culture" },
  { key: 'destinations.hanoi_description', language: 'vi', value: 'Thủ đô của Việt Nam với lịch sử phong phú và văn hóa truyền thống' },
  { key: 'destinations.hanoi_description', language: 'zh', value: '越南首都，拥有丰富的历史和传统越南文化' },
  { key: 'destinations.hanoi_description', language: 'es', value: 'La capital de Vietnam con rica historia y cultura tradicional vietnamita' },
  { key: 'destinations.hanoi_description', language: 'fr', value: 'La capitale du Vietnam avec une riche histoire et culture traditionnelle vietnamienne' },

  // Ha Long Bay description
  { key: 'destinations.ha_long_bay_description', language: 'en', value: 'UNESCO World Heritage site famous for emerald waters and thousands of limestone karsts' },
  { key: 'destinations.ha_long_bay_description', language: 'vi', value: 'Di sản thế giới UNESCO nổi tiếng với vùng nước màu ngọc lục bảo và hàng nghìn núi đá vôi' },
  { key: 'destinations.ha_long_bay_description', language: 'zh', value: '联合国教科文组织世界遗产，以翠绿的海水和数千座石灰岩喀斯特地貌而闻名' },
  { key: 'destinations.ha_long_bay_description', language: 'es', value: 'Patrimonio Mundial de la UNESCO famoso por aguas esmeralda y miles de karsts de piedra caliza' },
  { key: 'destinations.ha_long_bay_description', language: 'fr', value: 'Site du patrimoine mondial de l\'UNESCO célèbre pour ses eaux émeraude et milliers de karsts calcaires' },

  // Hoi An description
  { key: 'destinations.hoi_an_description', language: 'en', value: 'UNESCO World Heritage ancient trading port with well-preserved architecture and lantern-lit streets' },
  { key: 'destinations.hoi_an_description', language: 'vi', value: 'Di sản thế giới UNESCO - cảng thương mại cổ với kiến trúc được bảo tồn tốt và những con phố thắp đèn lồng' },
  { key: 'destinations.hoi_an_description', language: 'zh', value: '联合国教科文组织世界遗产古代贸易港，拥有保存完好的建筑和灯笼照明的街道' },
  { key: 'destinations.hoi_an_description', language: 'es', value: 'Puerto comercial antiguo Patrimonio Mundial de la UNESCO con arquitectura bien conservada y calles iluminadas con linternas' },
  { key: 'destinations.hoi_an_description', language: 'fr', value: 'Port commercial ancien patrimoine mondial de l\'UNESCO avec architecture bien préservée et rues éclairées aux lanternes' },

  // Sapa description
  { key: 'destinations.sapa_description', language: 'en', value: 'Mountain town famous for terraced rice fields, ethnic minorities, and Fansipan peak' },
  { key: 'destinations.sapa_description', language: 'vi', value: 'Thị trấn miền núi nổi tiếng với ruộng bậc thang, các dân tộc thiểu số và đỉnh Fansipan' },
  { key: 'destinations.sapa_description', language: 'zh', value: '山区小镇，以梯田、少数民族和番西邦峰而闻名' },
  { key: 'destinations.sapa_description', language: 'es', value: 'Pueblo de montaña famoso por terrazas de arroz, minorías étnicas y el pico Fansipan' },
  { key: 'destinations.sapa_description', language: 'fr', value: 'Ville de montagne célèbre pour ses rizières en terrasses, minorités ethniques et pic Fansipan' },

  // Da Nang description
  { key: 'destinations.da_nang_description', language: 'en', value: 'Coastal city with beautiful beaches, Dragon Bridge, and gateway to central Vietnam' },
  { key: 'destinations.da_nang_description', language: 'vi', value: 'Thành phố ven biển với những bãi biển đẹp, cầu Rồng và cửa ngõ vào miền Trung Việt Nam' },
  { key: 'destinations.da_nang_description', language: 'zh', value: '沿海城市，拥有美丽的海滩、龙桥，是越南中部的门户' },
  { key: 'destinations.da_nang_description', language: 'es', value: 'Ciudad costera con hermosas playas, Puente del Dragón y puerta de entrada al centro de Vietnam' },
  { key: 'destinations.da_nang_description', language: 'fr', value: 'Ville côtière avec de belles plages, pont du Dragon et porte d\'entrée du centre du Vietnam' },

  // Hue description
  { key: 'destinations.hue_description', language: 'en', value: 'Former imperial capital with UNESCO World Heritage citadel and royal tombs' },
  { key: 'destinations.hue_description', language: 'vi', value: 'Cố đô hoàng gia với thành cổ di sản thế giới UNESCO và các lăng tẩm hoàng gia' },
  { key: 'destinations.hue_description', language: 'zh', value: '前皇都，拥有联合国教科文组织世界遗产城堡和皇家陵墓' },
  { key: 'destinations.hue_description', language: 'es', value: 'Antigua capital imperial con ciudadela Patrimonio Mundial de la UNESCO y tumbas reales' },
  { key: 'destinations.hue_description', language: 'fr', value: 'Ancienne capitale impériale avec citadelle patrimoine mondial de l\'UNESCO et tombeaux royaux' },

  // Can Tho description
  { key: 'destinations.can_tho_description', language: 'en', value: 'Mekong Delta hub famous for floating markets and river life' },
  { key: 'destinations.can_tho_description', language: 'vi', value: 'Trung tâm đồng bằng sông Cửu Long nổi tiếng với chợ nổi và đời sống sông nước' },
  { key: 'destinations.can_tho_description', language: 'zh', value: '湄公河三角洲中心，以水上市场和河流生活而闻名' },
  { key: 'destinations.can_tho_description', language: 'es', value: 'Centro del Delta del Mekong famoso por mercados flotantes y vida fluvial' },
  { key: 'destinations.can_tho_description', language: 'fr', value: 'Centre du delta du Mékong célèbre pour ses marchés flottants et vie fluviale' },

  // Da Lat description
  { key: 'destinations.da_lat_description', language: 'en', value: 'Highland city with cool climate, flower gardens, and French colonial architecture' },
  { key: 'destinations.da_lat_description', language: 'vi', value: 'Thành phố cao nguyên với khí hậu mát mẻ, vườn hoa và kiến trúc thuộc địa Pháp' },
  { key: 'destinations.da_lat_description', language: 'zh', value: '高原城市，气候凉爽，有花园和法国殖民地建筑' },
  { key: 'destinations.da_lat_description', language: 'es', value: 'Ciudad de las tierras altas con clima fresco, jardines de flores y arquitectura colonial francesa' },
  { key: 'destinations.da_lat_description', language: 'fr', value: 'Ville des hauts plateaux au climat frais, jardins de fleurs et architecture coloniale française' }
];

async function addTranslations() {
  console.log('Starting to add missing destination description translations...');
  
  // Get auth token from environment - using same logic as in the app
  const TOKEN = process.env.USER_TOKEN || 'eyJhbGciOiJIUzI1NiIsImtpZCI6IndpWVVqSFl2a2dDNVVRLzkiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL3dha3dwYWlsbGR0ZWl0ZGd4aW5hLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiIzZTkxMzFhMi03NDBlLTQwYzctODczMC04ZTIyNjlhYjIxMGMiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzUxMzY1NjYyLCJpYXQiOjE3NTEzNjIwNjIsImVtYWlsIjoiaW5mb0BkbGR2Lm5sIiwicGhvbmUiOiIiLCJhcHBfbWV0YWRhdGEiOnsicHJvdmlkZXIiOiJlbWFpbCIsInByb3ZpZGVycyI6WyJlbWFpbCJdfSwidXNlcl9tZXRhZGF0YSI6eyJhcHBfbmFtZSI6IlZpZXRuYW0gVHJhdmVsIEd1aWRlIiwiY29uZmlybWF0aW9uX3VybCI6Imh0dHBzOi8vZjY1NzljODUtY2FiYS00NWJhLTk5ZDMtODgxYThmYTA0ZjZjLTAwLTMwMW1qM3Y3M3p5dHEua2lyay5yZXBsaXQuZGV2L2xvZ2luP3ZlcmlmaWVkPXRydWUiLCJlbWFpbCI6ImluZm9AZGxkdi5ubCIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaG9uZV92ZXJpZmllZCI6ZmFsc2UsInNpdGVfdXJsIjoiaHR0cHM6Ly9mNjU3OWM4NS1jYWJhLTQ1YmEtOTlkMy04ODFhOGZhMDRmNmMtMDAtMzAxbWozdjczenl0cS5raXJrLnJlcGxpdC5kZXYiLCJzdWIiOiIzZTkxMzFhMi03NDBlLTQwYzctODczMC04ZTIyNjlhYjIxMGMifSwicm9sZSI6ImF1dGhlbnRpY2F0ZWQiLCJhYWwiOiJhYWwxIiwiYW1yIjpbeyJtZ';
  
  let addedCount = 0;
  
  for (const translation of missingTranslations) {
    try {
      const response = await fetch(`${apiBaseUrl}/api/translations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${TOKEN}`
        },
        body: JSON.stringify({
          key: translation.key,
          language: translation.language,
          value: translation.value
        })
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`✓ Added: ${translation.key} (${translation.language})`);
        addedCount++;
      } else if (response.status === 409) {
        console.log(`✓ Already exists: ${translation.key} (${translation.language})`);
      } else {
        console.log(`✗ Failed: ${translation.key} (${translation.language}) - ${response.status}`);
      }
    } catch (error) {
      console.log(`✗ Error: ${translation.key} (${translation.language}) - ${error.message}`);
    }
    
    // Small delay to avoid overwhelming the API
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  
  console.log(`\n🎉 Added ${addedCount} new destination description translations!`);
  console.log(`Total processed: ${missingTranslations.length}`);
}

addTranslations().catch(console.error);