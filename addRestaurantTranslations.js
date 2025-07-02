import pg from 'pg';

const { Pool } = pg;

const connectionString = process.env.SUPABASE_DATABASE_URL;

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

async function addTranslations() {
  console.log('Adding restaurant finder translations to Supabase...');
  
  const translations = [
    // restaurants.find_local
    { key: 'restaurants.find_local', language: 'en', value: 'Find Local Restaurants' },
    { key: 'restaurants.find_local', language: 'vi', value: 'Tìm Nhà Hàng Địa Phương' },
    { key: 'restaurants.find_local', language: 'zh', value: '寻找当地餐厅' },
    { key: 'restaurants.find_local', language: 'es', value: 'Encontrar Restaurantes Locales' },
    { key: 'restaurants.find_local', language: 'fr', value: 'Trouver des Restaurants Locaux' },
    
    // restaurants.google_description
    { key: 'restaurants.google_description', language: 'en', value: 'Discover authentic Vietnamese restaurants with high ratings using Google Maps. Find the best local dining experiences with verified reviews and directions.' },
    { key: 'restaurants.google_description', language: 'vi', value: 'Khám phá các nhà hàng Việt Nam chính thống với đánh giá cao bằng Google Maps. Tìm những trải nghiệm ẩm thực địa phương tốt nhất với đánh giá đã xác minh và chỉ đường.' },
    { key: 'restaurants.google_description', language: 'zh', value: '使用Google地图发现高评分的正宗越南餐厅。通过经过验证的评论和路线指引找到最佳的当地用餐体验。' },
    { key: 'restaurants.google_description', language: 'es', value: 'Descubre restaurantes vietnamitas auténticos con altas calificaciones usando Google Maps. Encuentra las mejores experiencias gastronómicas locales con reseñas verificadas y direcciones.' },
    { key: 'restaurants.google_description', language: 'fr', value: 'Découvrez des restaurants vietnamiens authentiques avec de hautes notes en utilisant Google Maps. Trouvez les meilleures expériences culinaires locales avec des avis vérifiés et des directions.' },
    
    // restaurants.open_maps
    { key: 'restaurants.open_maps', language: 'en', value: 'Open Maps' },
    { key: 'restaurants.open_maps', language: 'vi', value: 'Mở Bản Đồ' },
    { key: 'restaurants.open_maps', language: 'zh', value: '打开地图' },
    { key: 'restaurants.open_maps', language: 'es', value: 'Abrir Mapas' },
    { key: 'restaurants.open_maps', language: 'fr', value: 'Ouvrir les Cartes' }
  ];

  try {
    const client = await pool.connect();
    
    for (const translation of translations) {
      await client.query(
        `INSERT INTO translations (key, language, value, created_at, updated_at) 
         VALUES ($1, $2, $3, NOW(), NOW()) 
         ON CONFLICT (key, language) 
         DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [translation.key, translation.language, translation.value]
      );
      
      console.log(`✓ Added ${translation.key} translation for ${translation.language}`);
    }
    
    client.release();
    console.log('✓ Successfully added all restaurant finder translations');
  } catch (err) {
    console.error('Error adding translations:', err);
  } finally {
    await pool.end();
  }
}

addTranslations().catch(console.error);