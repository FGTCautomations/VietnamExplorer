import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Comprehensive attraction translations covering major Vietnamese destinations
const attractionTranslations = [
  // Remaining Ho Chi Minh City attractions
  { key: 'attractions.giac_lam_pagoda', en: 'Giac Lam Pagoda', vi: 'Chùa Giác Lâm', zh: '觉林寺', es: 'Pagoda Giac Lam', fr: 'Pagode Giac Lam' },
  { key: 'attractions.giac_lam_pagoda_description', en: 'Oldest Buddhist temple in Ho Chi Minh City, built in 1744, featuring traditional Vietnamese architecture', vi: 'Ngôi chùa Phật giáo lâu đời nhất ở thành phố Hồ Chí Minh, được xây dựng năm 1744, có kiến trúc Việt Nam truyền thống', zh: '胡志明市最古老的佛教寺庙，建于1744年，具有传统越南建筑特色', es: 'Templo budista más antiguo de la Ciudad Ho Chi Minh, construido en 1744, con arquitectura vietnamita tradicional', fr: 'Temple bouddhiste le plus ancien de Ho Chi Minh-Ville, construit en 1744, avec une architecture vietnamienne traditionnelle' },

  { key: 'attractions.golden_dragon_water_puppet_theater', en: 'Golden Dragon Water Puppet Theater', vi: 'Nhà hát múa rối nước Rồng Vàng', zh: '金龙水上木偶剧院', es: 'Teatro de Marionetas Acuáticas Dragón Dorado', fr: 'Théâtre de Marionnettes sur Eau Dragon d\'Or' },
  { key: 'attractions.golden_dragon_water_puppet_theater_description', en: 'Traditional Vietnamese water puppet performances featuring folk tales and cultural stories', vi: 'Biểu diễn múa rối nước truyền thống Việt Nam với các câu chuyện dân gian và văn hóa', zh: '传统越南水上木偶表演，以民间故事和文化故事为特色', es: 'Actuaciones tradicionales vietnamitas de marionetas acuáticas con cuentos folclóricos e historias culturales', fr: 'Spectacles traditionnels vietnamiens de marionnettes sur eau avec des contes folkloriques et des histoires culturelles' },

  { key: 'attractions.lotte_tower_observation_deck', en: 'Lotte Tower Observation Deck', vi: 'Đài quan sát Lotte Tower', zh: 'Lotte塔观景台', es: 'Mirador Torre Lotte', fr: 'Pont d\'Observation Tour Lotte' },
  { key: 'attractions.lotte_tower_observation_deck_description', en: 'Premium observation deck on the 49th floor offering 360-degree views of the city skyline', vi: 'Đài quan sát cao cấp ở tầng 49 cung cấp tầm nhìn 360 độ đường chân trời thành phố', zh: '49层的高级观景台，提供城市天际线360度全景', es: 'Mirador premium en el piso 49 que ofrece vistas de 360 grados del horizonte de la ciudad', fr: 'Pont d\'observation premium au 49e étage offrant une vue à 360 degrés sur l\'horizon de la ville' },

  { key: 'attractions.pink_church', en: 'Pink Church (Tan Dinh Church)', vi: 'Nhà thờ Hồng (Nhà thờ Tân Định)', zh: '粉红教堂（新定教堂）', es: 'Iglesia Rosa (Iglesia Tan Dinh)', fr: 'Église Rose (Église Tan Dinh)' },
  { key: 'attractions.pink_church_description', en: 'Distinctive pink Catholic church built in 1876, popular Instagram spot and architectural landmark', vi: 'Nhà thờ Công giáo màu hồng đặc biệt được xây dựng năm 1876, điểm Instagram phổ biến và cột mốc kiến trúc', zh: '建于1876年的独特粉红色天主教堂，受欢迎的Instagram景点和建筑地标', es: 'Iglesia católica rosa distintiva construida en 1876, lugar popular de Instagram y hito arquitectónico', fr: 'Église catholique rose distinctive construite en 1876, spot Instagram populaire et monument architectural' },

  { key: 'attractions.zoo_and_botanical_gardens', en: 'Saigon Zoo and Botanical Gardens', vi: 'Thảo Cầm Viên Sài Gòn', zh: '西贡动植物园', es: 'Zoológico y Jardín Botánico de Saigón', fr: 'Zoo et Jardin Botanique de Saïgon' },
  { key: 'attractions.zoo_and_botanical_gardens_description', en: 'Historic zoo and botanical garden established in 1864, home to diverse wildlife and tropical plants', vi: 'Vườn thú và thực vật lịch sử được thành lập năm 1864, là nơi sinh sống của động vật hoang dã đa dạng và thực vật nhiệt đới', zh: '建立于1864年的历史动植物园，拥有多样化野生动物和热带植物', es: 'Zoológico y jardín botánico histórico establecido en 1864, hogar de vida silvestre diversa y plantas tropicales', fr: 'Zoo et jardin botanique historique établi en 1864, abritant une faune diversifiée et des plantes tropicales' },

  // Hanoi attractions
  { key: 'attractions.temple_of_literature', en: 'Temple of Literature', vi: 'Văn Miếu', zh: '文庙', es: 'Templo de la Literatura', fr: 'Temple de la Littérature' },
  { key: 'attractions.temple_of_literature_description', en: 'Vietnam\'s first university, built in 1070, dedicated to Confucius and Vietnamese scholars', vi: 'Trường đại học đầu tiên của Việt Nam, được xây dựng năm 1070, dành riêng cho Khổng Tử và các học giả Việt Nam', zh: '越南第一所大学，建于1070年，供奉孔子和越南学者', es: 'Primera universidad de Vietnam, construida en 1070, dedicada a Confucio y académicos vietnamitas', fr: 'Première université du Vietnam, construite en 1070, dédiée à Confucius et aux érudits vietnamiens' },

  { key: 'attractions.old_quarter', en: 'Hanoi Old Quarter', vi: 'Phố cổ Hà Nội', zh: '河内老城区', es: 'Barrio Antiguo de Hanói', fr: 'Vieux Quartier de Hanoï' },
  { key: 'attractions.old_quarter_description', en: 'Historic quarter with narrow streets, traditional shop houses, and vibrant street food culture', vi: 'Khu phố lịch sử với những con phố hẹp, nhà ống truyền thống và văn hóa ẩm thực đường phố sôi động', zh: '历史街区，有狭窄的街道、传统商铺和充满活力的街头美食文化', es: 'Barrio histórico con calles estrechas, casas comerciales tradicionales y vibrante cultura de comida callejera', fr: 'Quartier historique avec des rues étroites, des maisons-boutiques traditionnelles et une culture culinaire de rue vibrante' },

  { key: 'attractions.hoan_kiem_lake', en: 'Hoan Kiem Lake', vi: 'Hồ Hoàn Kiếm', zh: '还剑湖', es: 'Lago Hoan Kiem', fr: 'Lac Hoan Kiem' },
  { key: 'attractions.hoan_kiem_lake_description', en: 'Legendary lake in the heart of Hanoi with Ngoc Son Temple and the iconic red bridge', vi: 'Hồ huyền thoại ở trung tâm Hà Nội với đền Ngọc Sơn và cây cầu đỏ mang tính biểu tượng', zh: '河内市中心的传奇湖泊，有玉山寺和标志性的红桥', es: 'Lago legendario en el corazón de Hanói con el Templo Ngoc Son y el icónico puente rojo', fr: 'Lac légendaire au cœur de Hanoï avec le Temple Ngoc Son et le pont rouge emblématique' },

  { key: 'attractions.ho_chi_minh_mausoleum', en: 'Ho Chi Minh Mausoleum', vi: 'Lăng Chủ tịch Hồ Chí Minh', zh: '胡志明纪念堂', es: 'Mausoleo de Ho Chi Minh', fr: 'Mausolée d\'Ho Chi Minh' },
  { key: 'attractions.ho_chi_minh_mausoleum_description', en: 'Monumental mausoleum where Ho Chi Minh\'s preserved body lies in state, significant historical site', vi: 'Lăng kỷ niệm vĩ đại nơi thi hài được bảo quản của Hồ Chí Minh được đặt, di tích lịch sử quan trọng', zh: '胡志明保存遗体安放的纪念陵墓，重要历史遗址', es: 'Mausoleo monumental donde yace el cuerpo preservado de Ho Chi Minh, sitio histórico significativo', fr: 'Mausolée monumental où repose le corps préservé d\'Ho Chi Minh, site historique important' },

  { key: 'attractions.vietnam_museum_of_ethnology', en: 'Vietnam Museum of Ethnology', vi: 'Bảo tàng Dân tộc học Việt Nam', zh: '越南民族学博物馆', es: 'Museo de Etnología de Vietnam', fr: 'Musée d\'Ethnologie du Vietnam' },
  { key: 'attractions.vietnam_museum_of_ethnology_description', en: 'Comprehensive museum showcasing the cultures and traditions of Vietnam\'s 54 ethnic groups', vi: 'Bảo tàng toàn diện trưng bày văn hóa và truyền thống của 54 dân tộc Việt Nam', zh: '全面展示越南54个民族文化和传统的博物馆', es: 'Museo integral que muestra las culturas y tradiciones de los 54 grupos étnicos de Vietnam', fr: 'Musée complet présentant les cultures et traditions des 54 groupes ethniques du Vietnam' },

  { key: 'attractions.one_pillar_pagoda', en: 'One Pillar Pagoda', vi: 'Chùa Một Cột', zh: '一柱庙', es: 'Pagoda de Un Pilar', fr: 'Pagode au Pilier Unique' },
  { key: 'attractions.one_pillar_pagoda_description', en: 'Iconic Buddhist temple built in 1049, designed to resemble a lotus blossom emerging from water', vi: 'Ngôi chùa Phật giáo mang tính biểu tượng được xây dựng năm 1049, được thiết kế giống như hoa sen nở ra từ nước', zh: '建于1049年的标志性佛教寺庙，设计成莲花从水中绽放的样子', es: 'Templo budista icónico construido en 1049, diseñado para parecerse a una flor de loto emergiendo del agua', fr: 'Temple bouddhiste emblématique construit en 1049, conçu pour ressembler à une fleur de lotus émergeant de l\'eau' },

  // Ha Long Bay attractions
  { key: 'attractions.ha_long_bay_cruise', en: 'Ha Long Bay Cruise', vi: 'Du thuyền Vịnh Hạ Long', zh: '下龙湾游船', es: 'Crucero Bahía de Ha Long', fr: 'Croisière Baie d\'Ha Long' },
  { key: 'attractions.ha_long_bay_cruise_description', en: 'Scenic boat cruise through limestone karsts and emerald waters of UNESCO World Heritage site', vi: 'Du thuyền ngắm cảnh qua núi đá vôi và nước xanh ngọc của di sản thế giới UNESCO', zh: '穿越联合国教科文组织世界遗产石灰岩喀斯特和翠绿海水的风景游船', es: 'Crucero escénico en barco a través de karsts de piedra caliza y aguas esmeralda del sitio Patrimonio Mundial de la UNESCO', fr: 'Croisière pittoresque en bateau à travers les karsts calcaires et les eaux émeraude du site du patrimoine mondial de l\'UNESCO' },

  { key: 'attractions.sung_sot_cave', en: 'Sung Sot Cave (Surprise Cave)', vi: 'Hang Sửng Sốt', zh: '惊讶洞', es: 'Cueva Sung Sot (Cueva Sorpresa)', fr: 'Grotte Sung Sot (Grotte Surprise)' },
  { key: 'attractions.sung_sot_cave_description', en: 'Largest cave in Ha Long Bay with impressive stalactites and stalagmites formations', vi: 'Hang động lớn nhất ở Vịnh Hạ Long với các khối nhũ thạch và măng đá ấn tượng', zh: '下龙湾最大的洞穴，有令人印象深刻的钟乳石和石笋形成', es: 'Cueva más grande en la Bahía de Ha Long con impresionantes formaciones de estalactitas y estalagmitas', fr: 'Plus grande grotte de la Baie d\'Ha Long avec d\'impressionnantes formations de stalactites et stalagmites' },

  // Hoi An attractions
  { key: 'attractions.japanese_covered_bridge', en: 'Japanese Covered Bridge', vi: 'Chùa Cầu', zh: '日本廊桥', es: 'Puente Cubierto Japonés', fr: 'Pont Couvert Japonais' },
  { key: 'attractions.japanese_covered_bridge_description', en: 'Historic covered bridge built by Japanese merchants in the 1590s, symbol of Hoi An', vi: 'Cây cầu có mái che lịch sử được xây dựng bởi các thương gia Nhật Bản vào những năm 1590, biểu tượng của Hội An', zh: '1590年代日本商人建造的历史廊桥，会安的象征', es: 'Puente cubierto histórico construido por comerciantes japoneses en la década de 1590, símbolo de Hoi An', fr: 'Pont couvert historique construit par des marchands japonais dans les années 1590, symbole de Hoi An' },

  { key: 'attractions.hoi_an_ancient_town', en: 'Hoi An Ancient Town', vi: 'Phố cổ Hội An', zh: '会安古镇', es: 'Ciudad Antigua de Hoi An', fr: 'Ancienne Ville de Hoi An' },
  { key: 'attractions.hoi_an_ancient_town_description', en: 'UNESCO World Heritage ancient trading port with well-preserved architecture and lantern-lit streets', vi: 'Cảng thương mại cổ di sản thế giới UNESCO với kiến trúc được bảo tồn tốt và những con phố thắp đèn lồng', zh: '联合国教科文组织世界遗产古代贸易港，拥有保存完好的建筑和灯笼照明的街道', es: 'Puerto comercial antiguo Patrimonio Mundial de la UNESCO con arquitectura bien conservada y calles iluminadas con linternas', fr: 'Port commercial ancien du patrimoine mondial de l\'UNESCO avec une architecture bien préservée et des rues éclairées aux lanternes' }
];

async function addAllAttractionTranslationsInBatches() {
  console.log('🔄 Adding comprehensive attraction translation keys...');
  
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
  
  console.log(`\n🎉 Comprehensive attraction translation addition complete!`);
  console.log(`✅ Successfully added: ${successCount} translations`);
  console.log(`❌ Errors: ${errorCount} translations`);
  console.log(`📊 Total attraction keys processed: ${attractionTranslations.length}`);
}

// Run the script
addAllAttractionTranslationsInBatches().catch(console.error);