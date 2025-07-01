import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Destination translations that are missing
const destinationTranslations = {
  'destinations.ho_chi_minh_city': {
    en: 'Ho Chi Minh City',
    vi: 'Thành phố Hồ Chí Minh',
    zh: '胡志明市',
    es: 'Ciudad Ho Chi Minh',
    fr: 'Hô Chi Minh-Ville'
  },
  'destinations.ho_chi_minh_city_description': {
    en: 'Vietnam\'s largest city and economic hub, formerly known as Saigon',
    vi: 'Thành phố lớn nhất và trung tâm kinh tế của Việt Nam, trước đây được gọi là Sài Gòn',
    zh: '越南最大的城市和经济中心，前称西贡',
    es: 'La ciudad más grande y centro económico de Vietnam, antes conocida como Saigón',
    fr: 'La plus grande ville et centre économique du Vietnam, anciennement appelée Saïgon'
  },
  'destinations.hanoi': {
    en: 'Hanoi',
    vi: 'Hà Nội',
    zh: '河内',
    es: 'Hanoi',
    fr: 'Hanoï'
  },
  'destinations.hanoi_description': {
    en: 'Vietnam\'s capital city with rich history and traditional Vietnamese culture',
    vi: 'Thủ đô của Việt Nam với lịch sử phong phú và văn hóa truyền thống',
    zh: '越南首都，拥有丰富的历史和传统越南文化',
    es: 'La capital de Vietnam con rica historia y cultura tradicional vietnamita',
    fr: 'La capitale du Vietnam avec une riche histoire et culture traditionnelle vietnamienne'
  },
  'destinations.ha_long_bay': {
    en: 'Ha Long Bay',
    vi: 'Vịnh Hạ Long',
    zh: '下龙湾',
    es: 'Bahía de Ha Long',
    fr: 'Baie d\'Ha Long'
  },
  'destinations.ha_long_bay_description': {
    en: 'UNESCO World Heritage site famous for its emerald waters and limestone islands',
    vi: 'Di sản thế giới UNESCO nổi tiếng với nước màu ngọc lục bảo và các đảo đá vôi',
    zh: '联合国教科文组织世界遗产，以翡翠色海水和石灰岩岛屿闻名',
    es: 'Sitio Patrimonio Mundial de la UNESCO famoso por sus aguas esmeralda e islas de piedra caliza',
    fr: 'Site du patrimoine mondial de l\'UNESCO célèbre pour ses eaux émeraude et îles calcaires'
  },
  'destinations.hoi_an': {
    en: 'Hoi An',
    vi: 'Hội An',
    zh: '会安',
    es: 'Hoi An',
    fr: 'Hoi An'
  },
  'destinations.hoi_an_description': {
    en: 'Ancient trading port with well-preserved architecture and lantern-lit streets',
    vi: 'Cảng thương mại cổ với kiến trúc được bảo tồn tốt và những con phố được thắp sáng bằng đèn lồng',
    zh: '古代贸易港口，拥有保存完好的建筑和灯笼照明的街道',
    es: 'Antiguo puerto comercial con arquitectura bien conservada y calles iluminadas con farolillos',
    fr: 'Ancien port commercial avec architecture bien préservée et rues éclairées aux lanternes'
  },
  'destinations.sapa': {
    en: 'Sapa',
    vi: 'Sa Pa',
    zh: '沙巴',
    es: 'Sapa',
    fr: 'Sapa'
  },
  'destinations.sapa_description': {
    en: 'Mountain town famous for stunning rice terraces and ethnic minority cultures',
    vi: 'Thị trấn miền núi nổi tiếng với ruộng bậc thang tuyệt đẹp và văn hóa dân tộc thiểu số',
    zh: '山区小镇，以美丽的梯田和少数民族文化而闻名',
    es: 'Pueblo de montaña famoso por impresionantes terrazas de arroz y culturas de minorías étnicas',
    fr: 'Ville de montagne célèbre pour ses magnifiques rizières en terrasses et cultures ethniques minoritaires'
  },
  'destinations.da_nang': {
    en: 'Da Nang',
    vi: 'Đà Nẵng',
    zh: '岘港',
    es: 'Da Nang',
    fr: 'Da Nang'
  },
  'destinations.da_nang_description': {
    en: 'Coastal city with beautiful beaches, modern attractions, and the famous Dragon Bridge',
    vi: 'Thành phố ven biển với những bãi biển đẹp, điểm tham quan hiện đại và cây cầu Rồng nổi tiếng',
    zh: '沿海城市，拥有美丽的海滩、现代景点和著名的龙桥',
    es: 'Ciudad costera con hermosas playas, atracciones modernas y el famoso Puente del Dragón',
    fr: 'Ville côtière avec de belles plages, attractions modernes et le célèbre pont du Dragon'
  },
  'destinations.hue': {
    en: 'Hue',
    vi: 'Huế',
    zh: '顺化',
    es: 'Hue',
    fr: 'Hué'
  },
  'destinations.hue_description': {
    en: 'Former imperial capital with royal tombs, pagodas, and UNESCO World Heritage citadel',
    vi: 'Cố đô với lăng tẩm hoàng gia, chùa chiền và kinh thành di sản thế giới UNESCO',
    zh: '前帝都，拥有皇陵、宝塔和联合国教科文组织世界遗产城堡',
    es: 'Antigua capital imperial con tumbas reales, pagodas y ciudadela Patrimonio Mundial de la UNESCO',
    fr: 'Ancienne capitale impériale avec tombeaux royaux, pagodes et citadelle patrimoine mondial UNESCO'
  },
  'destinations.can_tho': {
    en: 'Can Tho',
    vi: 'Cần Thơ',
    zh: '芹苴',
    es: 'Can Tho',
    fr: 'Can Tho'
  },
  'destinations.can_tho_description': {
    en: 'Heart of the Mekong Delta with floating markets and river life experiences',
    vi: 'Trung tâm của đồng bằng sông Cửu Long với chợ nổi và trải nghiệm cuộc sống sông nước',
    zh: '湄公河三角洲的心脏，有水上市场和河流生活体验',
    es: 'Corazón del Delta del Mekong con mercados flotantes y experiencias de vida fluvial',
    fr: 'Cœur du delta du Mékong avec marchés flottants et expériences de vie fluviale'
  },
  'destinations.da_lat': {
    en: 'Da Lat',
    vi: 'Đà Lạt',
    zh: '大叻',
    es: 'Da Lat',
    fr: 'Da Lat'
  },
  'destinations.da_lat_description': {
    en: 'Mountain resort town with cool climate, flower gardens, and French colonial architecture',
    vi: 'Thành phố nghỉ dưỡng trên núi với khí hậu mát mẻ, vườn hoa và kiến trúc thuộc địa Pháp',
    zh: '山地度假小镇，气候凉爽，有花园和法国殖民建筑',
    es: 'Ciudad turística de montaña con clima fresco, jardines de flores y arquitectura colonial francesa',
    fr: 'Ville de villégiature de montagne avec climat frais, jardins de fleurs et architecture coloniale française'
  },
  'destinations.nha_trang': {
    en: 'Nha Trang',
    vi: 'Nha Trang',
    zh: '芽庄',
    es: 'Nha Trang',
    fr: 'Nha Trang'
  },
  'destinations.nha_trang_description': {
    en: 'Coastal resort city famous for pristine beaches, diving, and vibrant nightlife',
    vi: 'Thành phố nghỉ dưỡng ven biển nổi tiếng với những bãi biển nguyên sơ, lặn biển và cuộc sống về đêm sôi động',
    zh: '沿海度假城市，以原始海滩、潜水和充满活力的夜生活而闻名',
    es: 'Ciudad turística costera famosa por playas prístinas, buceo y vida nocturna vibrante',
    fr: 'Ville balnéaire célèbre pour ses plages immaculées, plongée et vie nocturne animée'
  },
  'destinations.mui_ne': {
    en: 'Mui Ne',
    vi: 'Mũi Né',
    zh: '美奈',
    es: 'Mui Ne',
    fr: 'Mui Ne'
  },
  'destinations.mui_ne_description': {
    en: 'Beach town famous for sand dunes, kitesurfing, and stunning sunrise views',
    vi: 'Thị trấn biển nổi tiếng với cồn cát, lướt ván diều và cảnh bình minh tuyệt đẹp',
    zh: '海滩小镇，以沙丘、风筝冲浪和美丽的日出景色而闻名',
    es: 'Pueblo costero famoso por dunas de arena, kitesurf y vistas impresionantes del amanecer',
    fr: 'Ville balnéaire célèbre pour ses dunes de sable, kitesurf et vues magnifiques sur le lever du soleil'
  },
  'destinations.vung_tau': {
    en: 'Vung Tau',
    vi: 'Vũng Tàu',
    zh: '头顿',
    es: 'Vung Tau',
    fr: 'Vung Tau'
  },
  'destinations.vung_tau_description': {
    en: 'Coastal city near Ho Chi Minh City, popular for weekend getaways and seafood',
    vi: 'Thành phố ven biển gần Thành phố Hồ Chí Minh, phổ biến cho các chuyến đi cuối tuần và hải sản',
    zh: '靠近胡志明市的沿海城市，是周末度假和海鲜的热门去处',
    es: 'Ciudad costera cerca de Ho Chi Minh, popular para escapadas de fin de semana y mariscos',
    fr: 'Ville côtière près de Hô Chi Minh-Ville, populaire pour les escapades de week-end et fruits de mer'
  },
  'destinations.bien_hoa': {
    en: 'Bien Hoa',
    vi: 'Biên Hòa',
    zh: '边和',
    es: 'Bien Hoa',
    fr: 'Bien Hoa'
  },
  'destinations.bien_hoa_description': {
    en: 'Industrial city near Ho Chi Minh City with historical sites and local culture',
    vi: 'Thành phố công nghiệp gần Thành phố Hồ Chí Minh với các di tích lịch sử và văn hóa địa phương',
    zh: '靠近胡志明市的工业城市，拥有历史遗迹和当地文化',
    es: 'Ciudad industrial cerca de Ho Chi Minh con sitios históricos y cultura local',
    fr: 'Ville industrielle près de Hô Chi Minh-Ville avec sites historiques et culture locale'
  },
  'destinations.ninh_binh': {
    en: 'Ninh Binh',
    vi: 'Ninh Bình',
    zh: '宁平',
    es: 'Ninh Binh',
    fr: 'Ninh Binh'
  },
  'destinations.ninh_binh_description': {
    en: 'Ancient capital with stunning karst landscapes, caves, and scenic river trips',
    vi: 'Cố đô với phong cảnh karst tuyệt đẹp, hang động và các chuyến đi sông thơ mộng',
    zh: '古都，拥有令人惊叹的喀斯特地貌、洞穴和风景优美的河流之旅',
    es: 'Antigua capital con impresionantes paisajes kársticos, cuevas y viajes fluviales escénicos',
    fr: 'Ancienne capitale avec paysages karstiques époustouflants, grottes et excursions fluviales pittoresques'
  },
  'destinations.cat_ba': {
    en: 'Cat Ba',
    vi: 'Cát Bà',
    zh: '吉婆',
    es: 'Cat Ba',
    fr: 'Cat Ba'
  },
  'destinations.cat_ba_description': {
    en: 'Island near Ha Long Bay with national park, beaches, and adventure activities',
    vi: 'Hòn đảo gần Vịnh Hạ Long với vườn quốc gia, bãi biển và các hoạt động phiêu lưu',
    zh: '靠近下龙湾的岛屿，有国家公园、海滩和冒险活动',
    es: 'Isla cerca de la Bahía de Ha Long con parque nacional, playas y actividades de aventura',
    fr: 'Île près de la baie d\'Ha Long avec parc national, plages et activités d\'aventure'
  },
  'destinations.phu_quoc': {
    en: 'Phu Quoc',
    vi: 'Phú Quốc',
    zh: '富国',
    es: 'Phu Quoc',
    fr: 'Phu Quoc'
  },
  'destinations.phu_quoc_description': {
    en: 'Tropical island paradise with pristine beaches, pepper farms, and luxury resorts',
    vi: 'Thiên đường đảo nhiệt đới với những bãi biển nguyên sơ, nông trại tiêu và khu nghỉ dưỡng sang trọng',
    zh: '热带岛屿天堂，拥有原始海滩、胡椒农场和豪华度假村',
    es: 'Paraíso de isla tropical con playas prístinas, granjas de pimienta y resorts de lujo',
    fr: 'Paradis d\'île tropicale avec plages immaculées, fermes de poivre et complexes de luxe'
  }
};

async function addDestinationTranslations() {
  console.log('Adding missing destination translations to Supabase...');
  
  let totalAdded = 0;
  
  for (const [key, translations] of Object.entries(destinationTranslations)) {
    for (const [language, value] of Object.entries(translations)) {
      try {
        const { data, error } = await supabase
          .from('translations')
          .upsert(
            { key, language, value },
            { onConflict: 'key,language' }
          );
        
        if (error) {
          console.log(`Error adding ${key} (${language}):`, error.message);
        } else {
          console.log(`✓ Added: ${key} (${language})`);
          totalAdded++;
        }
      } catch (err) {
        console.log(`Error adding ${key} (${language}):`, err.message);
      }
    }
  }
  
  console.log(`\n✅ Successfully added ${totalAdded} destination translations to Supabase`);
  console.log('Destination names should now display properly in the app!');
}

addDestinationTranslations().catch(console.error);