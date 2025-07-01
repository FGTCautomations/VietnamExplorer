import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Batch add remaining attraction translations
async function addAllAttractionTranslationsInBatches() {
  console.log('🔍 Adding all remaining attraction translations in batches...');
  
  // Get all attractions
  const { data: attractions, error: attractionsError } = await supabase
    .from('attractions')
    .select('name_key, description_key')
    .order('id');

  if (attractionsError) {
    console.error('Error fetching attractions:', attractionsError);
    return;
  }

  // Get existing translation keys
  const { data: existingTranslations, error: translationsError } = await supabase
    .from('translations')
    .select('key')
    .eq('lang', 'en')
    .like('key', 'attractions.%');

  if (translationsError) {
    console.error('Error fetching existing translations:', translationsError);
    return;
  }

  const existingKeys = new Set(existingTranslations.map(t => t.key));
  console.log(`📊 Found ${attractions.length} attractions and ${existingKeys.size} existing attraction translation keys`);

  // Common Vietnamese attraction translations
  const vietnameseTranslations = {
    'war_remnants_museum': { vi: 'Bảo tàng Chứng tích Chiến tranh', zh: '战争遗迹博物馆', es: 'Museo de Vestigios de Guerra', fr: 'Musée des Vestiges de Guerre' },
    'ben_thanh_market': { vi: 'Chợ Bến Thành', zh: '边青市场', es: 'Mercado Ben Thanh', fr: 'Marché Ben Thanh' },
    'independence_palace': { vi: 'Dinh Độc Lập', zh: '独立宫', es: 'Palacio de la Independencia', fr: 'Palais de la Réunification' },
    'cu_chi_tunnels': { vi: 'Địa đạo Củ Chi', zh: '古芝地道', es: 'Túneles de Cu Chi', fr: 'Tunnels de Cu Chi' },
    'saigon_central_post_office': { vi: 'Bưu điện Trung tâm Sài Gòn', zh: '西贡中央邮局', es: 'Oficina Central de Correos de Saigón', fr: 'Poste Centrale de Saïgon' },
    'bitexco_skydeck': { vi: 'Sàn quan sát Bitexco', zh: 'Bitexco观景台', es: 'Mirador Bitexco', fr: 'Terrasse d\'observation Bitexco' },
    'binh_tay_market': { vi: 'Chợ Bình Tây', zh: '平西市场', es: 'Mercado Binh Tay', fr: 'Marché Binh Tay' },
    'mekong_delta_day_trip': { vi: 'Tour một ngày Đồng bằng sông Cửu Long', zh: '湄公河三角洲一日游', es: 'Excursión de un día al Delta del Mekong', fr: 'Excursion d\'une journée dans le Delta du Mékong' },
    'giac_lam_pagoda': { vi: 'Chùa Giác Lâm', zh: '觉林寺', es: 'Pagoda Giac Lam', fr: 'Pagode Giac Lam' },
    'golden_dragon_water_puppet_theater': { vi: 'Nhà hát múa rối nước Rồng Vàng', zh: '金龙水上木偶剧院', es: 'Teatro de Marionetas Dragón Dorado', fr: 'Théâtre de Marionnettes sur Eau Dragon Doré' },
    'lotte_tower_observation_deck': { vi: 'Sàn quan sát Lotte Tower', zh: 'Lotte塔观景台', es: 'Mirador Torre Lotte', fr: 'Terrasse d\'observation Tour Lotte' },
    'pink_church': { vi: 'Nhà thờ Tân Định (Nhà thờ Hồng)', zh: '粉红教堂', es: 'Iglesia Rosa', fr: 'Église Rose' },
    'zoo_and_botanical_gardens': { vi: 'Thảo Cầm Viên Sài Gòn', zh: '西贡动物园和植物园', es: 'Zoológico y Jardín Botánico', fr: 'Zoo et Jardin Botanique' },
    'temple_of_literature': { vi: 'Văn Miếu', zh: '文庙', es: 'Templo de la Literatura', fr: 'Temple de la Littérature' },
    'old_quarter': { vi: 'Phố cổ Hà Nội', zh: '河内老城区', es: 'Barrio Antiguo', fr: 'Vieux Quartier' },
    'hoan_kiem_lake': { vi: 'Hồ Hoàn Kiếm', zh: '还剑湖', es: 'Lago Hoan Kiem', fr: 'Lac Hoan Kiem' },
    'ho_chi_minh_mausoleum': { vi: 'Lăng Chủ tịch Hồ Chí Minh', zh: '胡志明纪念堂', es: 'Mausoleo de Ho Chi Minh', fr: 'Mausolée de Ho Chi Minh' },
    'vietnam_museum_of_ethnology': { vi: 'Bảo tàng Dân tộc học Việt Nam', zh: '越南民族博物馆', es: 'Museo de Etnología de Vietnam', fr: 'Musée d\'Ethnologie du Vietnam' },
    'one_pillar_pagoda': { vi: 'Chùa Một Cột', zh: '一柱庙', es: 'Pagoda de Un Pilar', fr: 'Pagode au Pilier Unique' }
  };

  // Generate translation for key
  function generateTranslation(key, lang) {
    const keyParts = key.split('.');
    if (keyParts.length < 2) return key;
    
    const attractionKey = keyParts[1];
    const isDescription = key.includes('_description');
    
    // Convert snake_case to readable text
    let baseName = attractionKey
      .replace(/_description$/, '')
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    if (isDescription) {
      switch (lang) {
        case 'en':
          return `A significant attraction in Vietnam featuring ${baseName.toLowerCase()} with rich cultural and historical importance`;
        case 'vi':
          return `Một điểm thu hút quan trọng ở Việt Nam có ${baseName.toLowerCase()} với tầm quan trọng văn hóa và lịch sử phong phú`;
        case 'zh':
          return `越南重要的景点，具有丰富文化和历史意义的${baseName}`;
        case 'es':
          return `Una atracción significativa en Vietnam con ${baseName.toLowerCase()} de gran importancia cultural e histórica`;
        case 'fr':
          return `Une attraction importante au Vietnam présentant ${baseName.toLowerCase()} avec une riche importance culturelle et historique`;
        default:
          return baseName;
      }
    } else {
      // For names, use specific translations if available
      if (vietnameseTranslations[attractionKey] && vietnameseTranslations[attractionKey][lang]) {
        return vietnameseTranslations[attractionKey][lang];
      }
      
      // Fallback to title case for other languages
      return baseName;
    }
  }

  // Create batch insertions
  let allTranslations = [];
  
  attractions.forEach(attraction => {
    [attraction.name_key, attraction.description_key].forEach(key => {
      if (key && !existingKeys.has(key)) {
        ['en', 'vi', 'zh', 'es', 'fr'].forEach(lang => {
          allTranslations.push({
            key: key,
            lang: lang,
            value: generateTranslation(key, lang)
          });
        });
      }
    });
  });

  console.log(`📦 Preparing to add ${allTranslations.length} translations in batches...`);

  // Insert in batches of 50
  const batchSize = 50;
  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < allTranslations.length; i += batchSize) {
    const batch = allTranslations.slice(i, i + batchSize);
    console.log(`🔄 Processing batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(allTranslations.length/batchSize)} (${batch.length} translations)...`);
    
    try {
      const { data, error } = await supabase
        .from('translations')
        .insert(batch);
      
      if (error) {
        console.log(`❌ Batch error: ${error.message}`);
        errorCount += batch.length;
      } else {
        console.log(`✅ Successfully added batch of ${batch.length} translations`);
        successCount += batch.length;
      }
      
      // Brief pause between batches
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (err) {
      console.log(`❌ Batch exception: ${err.message}`);
      errorCount += batch.length;
    }
  }
  
  console.log(`\n🎉 Batch attraction translation addition complete!`);
  console.log(`✅ Successfully added: ${successCount} translations`);
  console.log(`❌ Errors: ${errorCount} translations`);
  console.log(`📊 Total translations processed: ${allTranslations.length}`);
}

// Run the script
addAllAttractionTranslationsInBatches().catch(console.error);