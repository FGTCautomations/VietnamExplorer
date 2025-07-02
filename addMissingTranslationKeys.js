// Add missing translation keys identified by the user
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Missing translation keys that need to be added
const missingKeys = [
  // Restaurant-related keys
  { key: 'restaurants.rating', en: 'Rating', vi: 'Đánh giá', zh: '评分', es: 'Calificación', fr: 'Note' },
  { key: 'restaurants.authentic', en: 'Authentic', vi: 'Địa phương', zh: '正宗', es: 'Auténtico', fr: 'Authentique' },
  { key: 'restaurants.reviews', en: 'Reviews', vi: 'Đánh giá', zh: '评论', es: 'Reseñas', fr: 'Avis' },
  { key: 'restaurants.verified', en: 'Verified', vi: 'Đã xác minh', zh: '已验证', es: 'Verificado', fr: 'Vérifié' },
  { key: 'restaurants.google_verified', en: 'Google Verified', vi: 'Google Xác minh', zh: 'Google验证', es: 'Google Verificado', fr: 'Google Vérifié' },
  { key: 'restaurants.local_favorite', en: 'Local Favorite', vi: 'Ưa thích địa phương', zh: '当地最爱', es: 'Favorito Local', fr: 'Favori Local' },
  
  // Attraction-related keys
  { key: 'attractions.entrance_fee', en: 'Entrance Fee', vi: 'Phí vào cửa', zh: '门票', es: 'Tarifa de Entrada', fr: 'Droit d\'Entrée' },
  { key: 'attractions.opening_hours', en: 'Opening Hours', vi: 'Giờ mở cửa', zh: '开放时间', es: 'Horarios', fr: 'Heures d\'Ouverture' },
  { key: 'attractions.best_time', en: 'Best Time to Visit', vi: 'Thời gian tốt nhất', zh: '最佳参观时间', es: 'Mejor Hora para Visitar', fr: 'Meilleur Moment' },
  { key: 'attractions.duration', en: 'Duration', vi: 'Thời gian', zh: '持续时间', es: 'Duración', fr: 'Durée' },
  { key: 'attractions.difficulty', en: 'Difficulty', vi: 'Độ khó', zh: '难度', es: 'Dificultad', fr: 'Difficulté' },
  
  // General travel keys
  { key: 'travel.distance', en: 'Distance', vi: 'Khoảng cách', zh: '距离', es: 'Distancia', fr: 'Distance' },
  { key: 'travel.duration', en: 'Duration', vi: 'Thời gian', zh: '持续时间', es: 'Duración', fr: 'Durée' },
  { key: 'travel.recommended', en: 'Recommended', vi: 'Khuyên dùng', zh: '推荐', es: 'Recomendado', fr: 'Recommandé' },
  { key: 'travel.popular', en: 'Popular', vi: 'Phổ biến', zh: '受欢迎', es: 'Popular', fr: 'Populaire' },
  { key: 'travel.featured', en: 'Featured', vi: 'Nổi bật', zh: '特色', es: 'Destacado', fr: 'En Vedette' },
  
  // Food and dining keys
  { key: 'food.authentic_cuisine', en: 'Authentic Vietnamese Cuisine', vi: 'Ẩm thực Việt Nam địa phương', zh: '正宗越南菜', es: 'Cocina Vietnamita Auténtica', fr: 'Cuisine Vietnamienne Authentique' },
  { key: 'food.local_specialties', en: 'Local Specialties', vi: 'Đặc sản địa phương', zh: '当地特色菜', es: 'Especialidades Locales', fr: 'Spécialités Locales' },
  { key: 'food.street_food', en: 'Street Food', vi: 'Đồ ăn đường phố', zh: '街头食品', es: 'Comida Callejera', fr: 'Cuisine de Rue' },
  { key: 'food.fine_dining', en: 'Fine Dining', vi: 'Nhà hàng cao cấp', zh: '高档餐厅', es: 'Alta Cocina', fr: 'Cuisine Gastronomique' },
  { key: 'food.vegetarian_options', en: 'Vegetarian Options', vi: 'Lựa chọn chay', zh: '素食选择', es: 'Opciones Vegetarianas', fr: 'Options Végétariennes' },
  
  // Status and quality indicators
  { key: 'status.verified', en: 'Verified', vi: 'Đã xác minh', zh: '已验证', es: 'Verificado', fr: 'Vérifié' },
  { key: 'status.recommended', en: 'Recommended', vi: 'Khuyên dùng', zh: '推荐', es: 'Recomendado', fr: 'Recommandé' },
  { key: 'status.top_rated', en: 'Top Rated', vi: 'Đánh giá cao', zh: '评分最高', es: 'Mejor Calificado', fr: 'Mieux Noté' },
  { key: 'status.google_verified', en: 'Google Verified', vi: 'Google Xác minh', zh: 'Google验证', es: 'Google Verificado', fr: 'Google Vérifié' },
  
  // Location and navigation
  { key: 'location.address', en: 'Address', vi: 'Địa chỉ', zh: '地址', es: 'Dirección', fr: 'Adresse' },
  { key: 'location.directions', en: 'Get Directions', vi: 'Chỉ đường', zh: '获取路线', es: 'Obtener Direcciones', fr: 'Obtenir un Itinéraire' },
  { key: 'location.nearby', en: 'Nearby', vi: 'Gần đây', zh: '附近', es: 'Cerca', fr: 'À Proximité' },
  { key: 'location.coordinates', en: 'Coordinates', vi: 'Tọa độ', zh: '坐标', es: 'Coordenadas', fr: 'Coordonnées' },
  
  // Quality and experience indicators
  { key: 'quality.excellent', en: 'Excellent', vi: 'Xuất sắc', zh: '优秀', es: 'Excelente', fr: 'Excellent' },
  { key: 'quality.authentic', en: 'Authentic Experience', vi: 'Trải nghiệm địa phương', zh: '正宗体验', es: 'Experiencia Auténtica', fr: 'Expérience Authentique' },
  { key: 'quality.must_visit', en: 'Must Visit', vi: 'Phải ghé thăm', zh: '必去', es: 'Visita Obligada', fr: 'Incontournable' },
  { key: 'quality.hidden_gem', en: 'Hidden Gem', vi: 'Viên ngọc ẩn', zh: '隐藏宝石', es: 'Joya Oculta', fr: 'Perle Cachée' }
];

async function addMissingTranslations() {
  console.log('🔍 ADDING MISSING TRANSLATION KEYS\n');
  
  let addedCount = 0;
  let skippedCount = 0;
  
  for (const translation of missingKeys) {
    console.log(`\n📝 Processing: ${translation.key}`);
    
    // Check if key already exists for English
    const { data: existing } = await supabase
      .from('translations')
      .select('key')
      .eq('key', translation.key)
      .eq('language', 'en')
      .single();
    
    if (existing) {
      console.log(`   ⏭️ Key already exists - skipping`);
      skippedCount++;
      continue;
    }
    
    // Add translations for all languages
    const translationsToAdd = [
      { key: translation.key, language: 'en', value: translation.en },
      { key: translation.key, language: 'vi', value: translation.vi },
      { key: translation.key, language: 'zh', value: translation.zh },
      { key: translation.key, language: 'es', value: translation.es },
      { key: translation.key, language: 'fr', value: translation.fr }
    ];
    
    const { error } = await supabase
      .from('translations')
      .insert(translationsToAdd);
    
    if (error) {
      console.error(`   ❌ Error adding ${translation.key}:`, error.message);
    } else {
      console.log(`   ✅ Added translations for: ${translation.key}`);
      console.log(`      EN: ${translation.en}`);
      console.log(`      VI: ${translation.vi}`);
      console.log(`      ZH: ${translation.zh}`);
      addedCount++;
    }
    
    // Small delay to avoid overwhelming the API
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  
  console.log('\n📊 TRANSLATION ADDITION SUMMARY:');
  console.log(`✅ New translation keys added: ${addedCount}`);
  console.log(`⏭️ Keys already existed: ${skippedCount}`);
  console.log(`📝 Total keys processed: ${missingKeys.length}`);
  console.log(`🌍 Languages per key: 5 (EN, VI, ZH, ES, FR)`);
  console.log(`📈 Total translations added: ${addedCount * 5}`);
  
  // Get final translation count
  const { data: allTranslations, error: countError } = await supabase
    .from('translations')
    .select('key', { count: 'exact', head: true });
  
  if (!countError) {
    console.log(`🎯 Total translations in database: ${allTranslations?.length || 'Unknown'}`);
  }
  
  if (addedCount > 0) {
    console.log('\n🎉 SUCCESS: Missing translation keys have been added!');
    console.log('   App now has comprehensive multilingual support');
  }
}

addMissingTranslations();