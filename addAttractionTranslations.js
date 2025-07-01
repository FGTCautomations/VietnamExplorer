import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// First, let's get all attractions from the database to see what name_keys exist
async function getAttractionKeys() {
  console.log('🔍 Fetching all attractions from database...');
  
  const { data: attractions, error } = await supabase
    .from('attractions')
    .select('name_key, description_key, category')
    .order('id');

  if (error) {
    console.error('Error fetching attractions:', error);
    return [];
  }

  console.log(`📊 Found ${attractions.length} attractions in database`);
  
  // Extract unique name and description keys
  const keys = new Set();
  attractions.forEach(attraction => {
    if (attraction.name_key) keys.add(attraction.name_key);
    if (attraction.description_key) keys.add(attraction.description_key);
  });
  
  console.log(`🔑 Found ${keys.size} unique attraction translation keys needed`);
  
  // Show sample keys
  const sampleKeys = Array.from(keys).slice(0, 10);
  console.log('📝 Sample keys:', sampleKeys);
  
  return Array.from(keys);
}

// Attraction translations for Ho Chi Minh City (from the logs we can see these keys)
const attractionTranslations = [
  // Ho Chi Minh City attractions
  { key: 'attractions.war_remnants_museum', en: 'War Remnants Museum', vi: 'Bảo tàng Chứng tích Chiến tranh', zh: '战争遗迹博物馆', es: 'Museo de Vestigios de Guerra', fr: 'Musée des Vestiges de Guerre' },
  { key: 'attractions.war_remnants_museum_description', en: 'Powerful museum documenting the Vietnam War with photographs, military equipment, and historical artifacts', vi: 'Bảo tàng mạnh mẽ ghi lại Chiến tranh Việt Nam với ảnh, thiết bị quân sự và hiện vật lịch sử', zh: '记录越南战争的强大博物馆，展示照片、军事装备和历史文物', es: 'Poderoso museo que documenta la Guerra de Vietnam con fotografías, equipo militar y artefactos históricos', fr: 'Musée puissant documentant la guerre du Vietnam avec des photographies, du matériel militaire et des artefacts historiques' },

  { key: 'attractions.ben_thanh_market', en: 'Ben Thanh Market', vi: 'Chợ Bến Thành', zh: '边青市场', es: 'Mercado Ben Thanh', fr: 'Marché Ben Thanh' },
  { key: 'attractions.ben_thanh_market_description', en: 'Historic central market famous for souvenirs, local food, and traditional Vietnamese goods', vi: 'Chợ trung tâm lịch sử nổi tiếng với đồ lưu niệm, thức ăn địa phương và hàng hóa truyền thống Việt Nam', zh: '历史悠久的中央市场，以纪念品、当地食物和传统越南商品而闻名', es: 'Mercado central histórico famoso por souvenirs, comida local y productos tradicionales vietnamitas', fr: 'Marché central historique célèbre pour les souvenirs, la nourriture locale et les produits traditionnels vietnamiens' },

  { key: 'attractions.independence_palace', en: 'Independence Palace', vi: 'Dinh Độc Lập', zh: '独立宫', es: 'Palacio de la Independencia', fr: 'Palais de l\'Indépendance' },
  { key: 'attractions.independence_palace_description', en: 'Former presidential palace showcasing 1960s architecture and Vietnam War history', vi: 'Cung điện tổng thống cũ trưng bày kiến trúc những năm 1960 và lịch sử Chiến tranh Việt Nam', zh: '前总统府，展示1960年代建筑和越南战争历史', es: 'Antiguo palacio presidencial que muestra la arquitectura de los años 60 y la historia de la Guerra de Vietnam', fr: 'Ancien palais présidentiel présentant l\'architecture des années 1960 et l\'histoire de la guerre du Vietnam' },

  { key: 'attractions.cu_chi_tunnels', en: 'Cu Chi Tunnels', vi: 'Địa đạo Củ Chi', zh: '古芝地道', es: 'Túneles de Cu Chi', fr: 'Tunnels de Cu Chi' },
  { key: 'attractions.cu_chi_tunnels_description', en: 'Underground tunnel network used by Viet Cong during the Vietnam War, now a historical site', vi: 'Mạng lưới đường hầm dưới lòng đất được Việt Cộng sử dụng trong Chiến tranh Việt Nam, nay là di tích lịch sử', zh: '越共在越南战争期间使用的地下隧道网络，现为历史遗址', es: 'Red de túneles subterráneos utilizados por el Viet Cong durante la Guerra de Vietnam, ahora sitio histórico', fr: 'Réseau de tunnels souterrains utilisé par le Viet Cong pendant la guerre du Vietnam, maintenant site historique' },

  { key: 'attractions.notre_dame_cathedral', en: 'Notre Dame Cathedral', vi: 'Nhà thờ Đức Bà', zh: '圣母大教堂', es: 'Catedral de Notre Dame', fr: 'Cathédrale Notre-Dame' },
  { key: 'attractions.notre_dame_cathedral_description', en: 'French colonial cathedral built in the 1880s with twin bell towers and beautiful architecture', vi: 'Nhà thờ thuộc địa Pháp được xây dựng vào những năm 1880 với hai tháp chuông đôi và kiến trúc đẹp', zh: '建于1880年代的法国殖民地教堂，有双钟楼和美丽的建筑', es: 'Catedral colonial francesa construida en los años 1880 con torres campanarias gemelas y hermosa arquitectura', fr: 'Cathédrale coloniale française construite dans les années 1880 avec des clochers jumeaux et une belle architecture' },

  { key: 'attractions.jade_emperor_pagoda', en: 'Jade Emperor Pagoda', vi: 'Chùa Ngọc Hoàng', zh: '玉皇庙', es: 'Pagoda del Emperador de Jade', fr: 'Pagode de l\'Empereur de Jade' },
  { key: 'attractions.jade_emperor_pagoda_description', en: 'Atmospheric Taoist temple dedicated to the Jade Emperor, filled with incense and statues', vi: 'Ngôi đền Đạo giáo không khí tôn thờ Ngọc Hoàng, đầy hương và tượng', zh: '供奉玉皇大帝的大气道教寺庙，充满香火和雕像', es: 'Templo taoísta atmosférico dedicado al Emperador de Jade, lleno de incienso y estatuas', fr: 'Temple taoïste atmosphérique dédié à l\'Empereur de Jade, rempli d\'encens et de statues' },

  { key: 'attractions.saigon_central_post_office', en: 'Saigon Central Post Office', vi: 'Bưu điện Trung tâm Sài Gòn', zh: '西贡中央邮局', es: 'Oficina Central de Correos de Saigón', fr: 'Bureau de Poste Central de Saïgon' },
  { key: 'attractions.saigon_central_post_office_description', en: 'Beautiful French colonial post office designed by Gustave Eiffel, still in operation today', vi: 'Bưu điện thuộc địa Pháp đẹp do Gustave Eiffel thiết kế, vẫn hoạt động đến ngày nay', zh: '由古斯塔夫·埃菲尔设计的美丽法国殖民地邮局，至今仍在运营', es: 'Hermosa oficina de correos colonial francesa diseñada por Gustave Eiffel, aún en funcionamiento hoy', fr: 'Belle poste coloniale française conçue par Gustave Eiffel, encore en activité aujourd\'hui' },

  { key: 'attractions.bitexco_financial_tower', en: 'Bitexco Financial Tower', vi: 'Tháp Tài chính Bitexco', zh: 'Bitexco金融塔', es: 'Torre Financiera Bitexco', fr: 'Tour Financière Bitexco' },
  { key: 'attractions.bitexco_financial_tower_description', en: 'Iconic skyscraper with observation deck offering panoramic views of Ho Chi Minh City', vi: 'Tòa nhà chọc trời biểu tượng với đài quan sát cung cấp tầm nhìn toàn cảnh thành phố Hồ Chí Minh', zh: '标志性摩天大楼，设有观景台，可俯瞰胡志明市全景', es: 'Rascacielos icónico con mirador que ofrece vistas panorámicas de la Ciudad Ho Chi Minh', fr: 'Gratte-ciel emblématique avec pont d\'observation offrant des vues panoramiques de Ho Chi Minh-Ville' },

  { key: 'attractions.binh_tay_market', en: 'Binh Tay Market', vi: 'Chợ Bình Tây', zh: '平西市场', es: 'Mercado Binh Tay', fr: 'Marché Binh Tay' },
  { key: 'attractions.binh_tay_market_description', en: 'Historic wholesale market in Chinatown known for bulk goods and traditional Chinese architecture', vi: 'Chợ bán buôn lịch sử ở Khu phố Tàu nổi tiếng với hàng bán buôn và kiến trúc Trung Hoa truyền thống', zh: '唐人街的历史批发市场，以批发商品和传统中式建筑而闻名', es: 'Mercado mayorista histórico en Chinatown conocido por productos al por mayor y arquitectura china tradicional', fr: 'Marché de gros historique à Chinatown connu pour les produits en vrac et l\'architecture chinoise traditionnelle' },

  { key: 'attractions.mekong_delta_day_trip', en: 'Mekong Delta Day Trip', vi: 'Chuyến du lịch một ngày Đồng bằng sông Cửu Long', zh: '湄公河三角洲一日游', es: 'Excursión de un día al Delta del Mekong', fr: 'Excursion d\'une journée au Delta du Mékong' },
  { key: 'attractions.mekong_delta_day_trip_description', en: 'Explore floating markets, fruit orchards, and traditional villages in the fertile Mekong Delta', vi: 'Khám phá chợ nổi, vườn cây ăn quả và làng truyền thống ở Đồng bằng sông Cửu Long màu mỡ', zh: '探索肥沃的湄公河三角洲的水上市场、果园和传统村庄', es: 'Explora mercados flotantes, huertos frutales y pueblos tradicionales en el fértil Delta del Mekong', fr: 'Explorez les marchés flottants, les vergers et les villages traditionnels dans le fertile Delta du Mékong' }
];

async function addAttractionTranslationsInBatches() {
  console.log('🔄 Adding attraction translation keys...');
  
  let successCount = 0;
  let errorCount = 0;
  
  // Process each translation key
  for (const translationSet of attractionTranslations) {
    const { key, en, vi, zh, es, fr } = translationSet;
    
    // Add translations for each language
    const languages = [
      { lang: 'en', value: en },
      { lang: 'vi', value: vi },
      { lang: 'zh', value: zh },
      { lang: 'es', value: es },
      { lang: 'fr', value: fr }
    ];
    
    for (const { lang, value } of languages) {
      try {
        const { data, error } = await supabase
          .from('translations')
          .insert({
            key: key,
            lang: lang,
            value: value
          });
        
        if (error) {
          console.log(`❌ Error adding ${key} (${lang}): ${error.message}`);
          errorCount++;
        } else {
          console.log(`✅ Added: ${key} (${lang})`);
          successCount++;
        }
        
        // Small delay to avoid overwhelming the database
        await new Promise(resolve => setTimeout(resolve, 25));
        
      } catch (err) {
        console.log(`❌ Exception adding ${key} (${lang}): ${err.message}`);
        errorCount++;
      }
    }
  }
  
  console.log(`\n🎉 Attraction translation addition complete!`);
  console.log(`✅ Successfully added: ${successCount} translations`);
  console.log(`❌ Errors: ${errorCount} translations`);
  console.log(`📊 Total attraction keys processed: ${attractionTranslations.length}`);
}

// First show what keys exist, then add translations
async function main() {
  await getAttractionKeys();
  console.log('\n🔄 Starting attraction translation addition...');
  await addAttractionTranslationsInBatches();
}

main().catch(console.error);