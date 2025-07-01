import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function completeAllAttractionTranslations() {
  console.log('🔍 Finding ALL missing attraction translation keys...');
  
  // Get ALL attractions from database
  const { data: attractions, error: attractionsError } = await supabase
    .from('attractions')
    .select('id, name_key, description_key, destination_id')
    .order('destination_id', { ascending: true })
    .order('id', { ascending: true });

  if (attractionsError) {
    console.error('Error fetching attractions:', attractionsError);
    return;
  }

  // Get ALL existing attraction translation keys
  const { data: existingTranslations, error: translationsError } = await supabase
    .from('translations')
    .select('key, lang')
    .like('key', 'attractions.%');

  if (translationsError) {
    console.error('Error fetching existing translations:', translationsError);
    return;
  }

  // Organize existing keys by language
  const existingByLang = {};
  existingTranslations.forEach(t => {
    if (!existingByLang[t.lang]) existingByLang[t.lang] = new Set();
    existingByLang[t.lang].add(t.key);
  });

  console.log(`📊 Found ${attractions.length} attractions in database`);
  console.log(`📊 Existing translation counts by language:`);
  ['en', 'vi', 'zh', 'es', 'fr'].forEach(lang => {
    const count = existingByLang[lang] ? existingByLang[lang].size : 0;
    console.log(`   ${lang}: ${count} attraction translations`);
  });

  // Comprehensive attraction name mappings for proper translations
  const attractionNameMappings = {
    // Ho Chi Minh City
    'war_remnants_museum': { 
      en: 'War Remnants Museum', 
      vi: 'Bảo tàng Chứng tích Chiến tranh', 
      zh: '战争遗迹博物馆', 
      es: 'Museo de Vestigios de Guerra', 
      fr: 'Musée des Vestiges de Guerre' 
    },
    'ben_thanh_market': { 
      en: 'Ben Thanh Market', 
      vi: 'Chợ Bến Thành', 
      zh: '边青市场', 
      es: 'Mercado Ben Thanh', 
      fr: 'Marché Ben Thanh' 
    },
    'independence_palace': { 
      en: 'Independence Palace', 
      vi: 'Dinh Độc Lập', 
      zh: '独立宫', 
      es: 'Palacio de la Independencia', 
      fr: 'Palais de la Réunification' 
    },
    'cu_chi_tunnels': { 
      en: 'Cu Chi Tunnels', 
      vi: 'Địa đạo Củ Chi', 
      zh: '古芝地道', 
      es: 'Túneles de Cu Chi', 
      fr: 'Tunnels de Cu Chi' 
    },
    'notre_dame_cathedral': { 
      en: 'Notre Dame Cathedral', 
      vi: 'Nhà thờ Đức Bà', 
      zh: '圣母大教堂', 
      es: 'Catedral de Notre Dame', 
      fr: 'Cathédrale Notre-Dame' 
    },
    'jade_emperor_pagoda': { 
      en: 'Jade Emperor Pagoda', 
      vi: 'Chùa Ngọc Hoàng', 
      zh: '玉皇庙', 
      es: 'Pagoda del Emperador de Jade', 
      fr: 'Pagode de l\'Empereur de Jade' 
    },
    'saigon_central_post_office': { 
      en: 'Saigon Central Post Office', 
      vi: 'Bưu điện Trung tâm Sài Gòn', 
      zh: '西贡中央邮局', 
      es: 'Oficina Central de Correos de Saigón', 
      fr: 'Poste Centrale de Saïgon' 
    },
    'bitexco_skydeck': { 
      en: 'Bitexco Financial Tower Skydeck', 
      vi: 'Sàn quan sát Bitexco', 
      zh: 'Bitexco观景台', 
      es: 'Mirador Torre Bitexco', 
      fr: 'Terrasse d\'observation Bitexco' 
    },
    'binh_tay_market': { 
      en: 'Binh Tay Market', 
      vi: 'Chợ Bình Tây', 
      zh: '平西市场', 
      es: 'Mercado Binh Tay', 
      fr: 'Marché Binh Tay' 
    },
    'mekong_delta_day_trip': { 
      en: 'Mekong Delta Day Trip', 
      vi: 'Tour một ngày Đồng bằng sông Cửu Long', 
      zh: '湄公河三角洲一日游', 
      es: 'Excursión de un día al Delta del Mekong', 
      fr: 'Excursion d\'une journée dans le Delta du Mékong' 
    },
    'giac_lam_pagoda': { 
      en: 'Giac Lam Pagoda', 
      vi: 'Chùa Giác Lâm', 
      zh: '觉林寺', 
      es: 'Pagoda Giac Lam', 
      fr: 'Pagode Giac Lam' 
    },
    'golden_dragon_water_puppet_theater': { 
      en: 'Golden Dragon Water Puppet Theater', 
      vi: 'Nhà hát múa rối nước Rồng Vàng', 
      zh: '金龙水上木偶剧院', 
      es: 'Teatro de Marionetas Acuáticas Dragón Dorado', 
      fr: 'Théâtre de Marionnettes sur Eau Dragon Doré' 
    },
    'lotte_tower_observation_deck': { 
      en: 'Lotte Tower Observation Deck', 
      vi: 'Sàn quan sát Lotte Tower', 
      zh: 'Lotte塔观景台', 
      es: 'Mirador Torre Lotte', 
      fr: 'Terrasse d\'observation Tour Lotte' 
    },
    'pink_church': { 
      en: 'Pink Church (Tan Dinh Church)', 
      vi: 'Nhà thờ Tân Định (Nhà thờ Hồng)', 
      zh: '粉红教堂（新定教堂）', 
      es: 'Iglesia Rosa (Iglesia Tan Dinh)', 
      fr: 'Église Rose (Église Tan Dinh)' 
    },
    'zoo_and_botanical_gardens': { 
      en: 'Saigon Zoo and Botanical Gardens', 
      vi: 'Thảo Cầm Viên Sài Gòn', 
      zh: '西贡动物园和植物园', 
      es: 'Zoológico y Jardín Botánico de Saigón', 
      fr: 'Zoo et Jardin Botanique de Saïgon' 
    },

    // Hanoi
    'temple_of_literature': { 
      en: 'Temple of Literature', 
      vi: 'Văn Miếu', 
      zh: '文庙', 
      es: 'Templo de la Literatura', 
      fr: 'Temple de la Littérature' 
    },
    'old_quarter': { 
      en: 'Hanoi Old Quarter', 
      vi: 'Phố cổ Hà Nội', 
      zh: '河内老城区', 
      es: 'Barrio Antiguo de Hanói', 
      fr: 'Vieux Quartier de Hanoï' 
    },
    'hoan_kiem_lake': { 
      en: 'Hoan Kiem Lake', 
      vi: 'Hồ Hoàn Kiếm', 
      zh: '还剑湖', 
      es: 'Lago Hoan Kiem', 
      fr: 'Lac Hoan Kiem' 
    },
    'ho_chi_minh_mausoleum': { 
      en: 'Ho Chi Minh Mausoleum', 
      vi: 'Lăng Chủ tịch Hồ Chí Minh', 
      zh: '胡志明纪念堂', 
      es: 'Mausoleo de Ho Chi Minh', 
      fr: 'Mausolée de Ho Chi Minh' 
    },
    'vietnam_museum_of_ethnology': { 
      en: 'Vietnam Museum of Ethnology', 
      vi: 'Bảo tàng Dân tộc học Việt Nam', 
      zh: '越南民族博物馆', 
      es: 'Museo de Etnología de Vietnam', 
      fr: 'Musée d\'Ethnologie du Vietnam' 
    },
    'one_pillar_pagoda': { 
      en: 'One Pillar Pagoda', 
      vi: 'Chùa Một Cột', 
      zh: '一柱庙', 
      es: 'Pagoda de Un Pilar', 
      fr: 'Pagode au Pilier Unique' 
    },

    // Ha Long Bay
    'ha_long_bay_cruise': { 
      en: 'Ha Long Bay Cruise', 
      vi: 'Du thuyền Vịnh Hạ Long', 
      zh: '下龙湾游船', 
      es: 'Crucero por la Bahía de Ha Long', 
      fr: 'Croisière dans la Baie d\'Ha Long' 
    },
    'sung_sot_cave': { 
      en: 'Sung Sot Cave (Surprise Cave)', 
      vi: 'Động Sửng Sốt', 
      zh: '惊奇洞', 
      es: 'Cueva Sung Sot (Cueva de la Sorpresa)', 
      fr: 'Grotte Sung Sot (Grotte de la Surprise)' 
    },
    'ti_top_island': { 
      en: 'Ti Top Island', 
      vi: 'Đảo Titop', 
      zh: 'Ti Top岛', 
      es: 'Isla Ti Top', 
      fr: 'Île Ti Top' 
    },

    // Hoi An
    'japanese_covered_bridge': { 
      en: 'Japanese Covered Bridge', 
      vi: 'Chùa Cầu', 
      zh: '日本廊桥', 
      es: 'Puente Cubierto Japonés', 
      fr: 'Pont-pagode Japonais' 
    },
    'ancient_town': { 
      en: 'Hoi An Ancient Town', 
      vi: 'Phố cổ Hội An', 
      zh: '会安古镇', 
      es: 'Ciudad Antigua de Hoi An', 
      fr: 'Vieille Ville de Hoi An' 
    },
    'an_bang_beach': { 
      en: 'An Bang Beach', 
      vi: 'Bãi biển An Bàng', 
      zh: '安邦海滩', 
      es: 'Playa An Bang', 
      fr: 'Plage An Bang' 
    },
    'my_son_sanctuary': { 
      en: 'My Son Sanctuary', 
      vi: 'Thánh địa Mỹ Sơn', 
      zh: '美山圣地', 
      es: 'Santuario de My Son', 
      fr: 'Sanctuaire de My Son' 
    }
  };

  // Generate translation for a key
  function generateTranslation(key, lang) {
    const keyParts = key.split('.');
    if (keyParts.length < 2) return key;
    
    const attractionKey = keyParts[1];
    const isDescription = key.includes('_description');
    
    if (isDescription) {
      // Remove _description suffix for lookup
      const baseKey = attractionKey.replace(/_description$/, '');
      
      if (attractionNameMappings[baseKey]) {
        const name = attractionNameMappings[baseKey][lang] || attractionNameMappings[baseKey]['en'];
        switch (lang) {
          case 'en':
            return `A historic and culturally significant attraction in Vietnam featuring ${name} with rich heritage and visitor experiences`;
          case 'vi':
            return `Một điểm thu hút lịch sử và có ý nghĩa văn hóa ở Việt Nam có ${name} với di sản phong phú và trải nghiệm của du khách`;
          case 'zh':
            return `越南具有历史和文化意义的景点，以${name}为特色，拥有丰富的遗产和游客体验`;
          case 'es':
            return `Una atracción histórica y culturalmente significativa en Vietnam que presenta ${name} con rico patrimonio y experiencias para visitantes`;
          case 'fr':
            return `Une attraction historique et culturellement significative au Vietnam présentant ${name} avec un riche patrimoine et des expériences pour les visiteurs`;
          default:
            return key;
        }
      } else {
        // Fallback for unknown attractions
        let baseName = attractionKey
          .replace(/_description$/, '')
          .split('_')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        
        switch (lang) {
          case 'en':
            return `A notable attraction in Vietnam featuring ${baseName.toLowerCase()} with cultural and historical significance`;
          case 'vi':
            return `Một điểm thu hút đáng chú ý ở Việt Nam có ${baseName.toLowerCase()} với ý nghĩa văn hóa và lịch sử`;
          case 'zh':
            return `越南著名景点，以${baseName}为特色，具有文化和历史意义`;
          case 'es':
            return `Una atracción notable en Vietnam que presenta ${baseName.toLowerCase()} con importancia cultural e histórica`;
          case 'fr':
            return `Une attraction notable au Vietnam présentant ${baseName.toLowerCase()} avec une importance culturelle et historique`;
          default:
            return baseName;
        }
      }
    } else {
      // For names, use specific mappings
      if (attractionNameMappings[attractionKey] && attractionNameMappings[attractionKey][lang]) {
        return attractionNameMappings[attractionKey][lang];
      }
      
      // Fallback to title case for unknown attractions
      return attractionKey
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    }
  }

  // Collect all missing translations
  const allMissingTranslations = [];
  const languages = ['en', 'vi', 'zh', 'es', 'fr'];

  attractions.forEach(attraction => {
    [attraction.name_key, attraction.description_key].forEach(key => {
      if (key) {
        languages.forEach(lang => {
          const existingKeys = existingByLang[lang] || new Set();
          if (!existingKeys.has(key)) {
            allMissingTranslations.push({
              key: key,
              lang: lang,
              value: generateTranslation(key, lang)
            });
          }
        });
      }
    });
  });

  console.log(`📦 Found ${allMissingTranslations.length} missing attraction translations to add`);

  if (allMissingTranslations.length === 0) {
    console.log('✅ All attraction translations are complete!');
    return;
  }

  // Insert in batches of 100
  const batchSize = 100;
  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < allMissingTranslations.length; i += batchSize) {
    const batch = allMissingTranslations.slice(i, i + batchSize);
    const batchNum = Math.floor(i/batchSize) + 1;
    const totalBatches = Math.ceil(allMissingTranslations.length/batchSize);
    
    console.log(`🔄 Processing batch ${batchNum}/${totalBatches} (${batch.length} translations)...`);
    
    try {
      const { data, error } = await supabase
        .from('translations')
        .insert(batch);
      
      if (error) {
        console.log(`❌ Batch ${batchNum} error: ${error.message}`);
        errorCount += batch.length;
      } else {
        console.log(`✅ Successfully added batch ${batchNum} with ${batch.length} translations`);
        successCount += batch.length;
      }
      
      // Brief pause between batches
      await new Promise(resolve => setTimeout(resolve, 150));
      
    } catch (err) {
      console.log(`❌ Batch ${batchNum} exception: ${err.message}`);
      errorCount += batch.length;
    }
  }
  
  console.log(`\n🎉 Complete attraction translation addition finished!`);
  console.log(`✅ Successfully added: ${successCount} translations`);
  console.log(`❌ Errors: ${errorCount} translations`);
  console.log(`📊 Total missing translations processed: ${allMissingTranslations.length}`);
  
  // Final count check
  const finalCheck = await supabase
    .from('translations')
    .select('key', { count: 'exact' })
    .like('key', 'attractions.%');
    
  console.log(`📈 Final attraction translation count: ${finalCheck.count || 'unknown'}`);
}

// Run the script
completeAllAttractionTranslations().catch(console.error);