import fetch from 'node-fetch';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_DATABASE_URL?.replace('postgresql://', '').replace(/:[^@]*@/, ':@').replace('@', '://').replace(/\?.*$/, '');
const supabaseKey = 'your-supabase-anon-key'; // This might need to be provided
const supabase = createClient(`https://${supabaseUrl}`, supabaseKey);

const restaurantTranslations = [
  // Base restaurant translations
  { key: 'restaurants.find_local', en: 'Find Local Restaurants', vi: 'Tìm Nhà Hàng Địa Phương', zh: '寻找当地餐厅', es: 'Encuentra Restaurantes Locales', fr: 'Trouver des Restaurants Locaux' },
  { key: 'restaurants.google_description', en: 'Discover authentic Vietnamese restaurants with 4.3+ star ratings using Google Places API.', vi: 'Khám phá những nhà hàng Việt Nam chính thống với đánh giá 4.3+ sao sử dụng Google Places API.', zh: '使用Google Places API发现评分4.3星以上的正宗越南餐厅。', es: 'Descubre auténticos restaurantes vietnamitas con calificaciones de 4.3+ estrellas usando Google Places API.', fr: 'Découvrez d\'authentiques restaurants vietnamiens avec des notes de 4.3+ étoiles en utilisant l\'API Google Places.' },
  { key: 'restaurants.find_top_rated', en: 'Find Top-Rated Restaurants', vi: 'Tìm Nhà Hàng Được Đánh Giá Cao', zh: '寻找顶级餐厅', es: 'Encuentra Restaurantes Mejor Calificados', fr: 'Trouver les Restaurants les Mieux Notés' },
  { key: 'restaurants.open_maps', en: 'Open Maps', vi: 'Mở Bản Đồ', zh: '打开地图', es: 'Abrir Mapas', fr: 'Ouvrir les Cartes' },
  { key: 'restaurants.maps', en: 'Maps', vi: 'Bản Đồ', zh: '地图', es: 'Mapas', fr: 'Cartes' },
  { key: 'restaurants.top_rated_found', en: 'Top-Rated Restaurants Found', vi: 'Đã Tìm Thấy Nhà Hàng Được Đánh Giá Cao', zh: '找到顶级餐厅', es: 'Restaurantes Mejor Calificados Encontrados', fr: 'Restaurants les Mieux Notés Trouvés' },
  { key: 'restaurants.view', en: 'View', vi: 'Xem', zh: '查看', es: 'Ver', fr: 'Voir' },
  { key: 'restaurants.view_all_in_maps', en: 'View All in Maps', vi: 'Xem Tất Cả Trong Bản Đồ', zh: '在地图中查看全部', es: 'Ver Todo en Mapas', fr: 'Voir Tout sur les Cartes' },
  { key: 'restaurants.no_results', en: 'No restaurants found. Try searching manually.', vi: 'Không tìm thấy nhà hàng nào. Hãy thử tìm kiếm thủ công.', zh: '未找到餐厅。请尝试手动搜索。', es: 'No se encontraron restaurantes. Intenta buscar manualmente.', fr: 'Aucun restaurant trouvé. Essayez de rechercher manuellement.' },
  { key: 'restaurants.search_manually', en: 'Search Manually', vi: 'Tìm Kiếm Thủ Công', zh: '手动搜索', es: 'Buscar Manualmente', fr: 'Rechercher Manuellement' },
  { key: 'restaurants.search_error', en: 'Failed to load restaurants. Please try again.', vi: 'Không thể tải nhà hàng. Vui lòng thử lại.', zh: '无法加载餐厅。请重试。', es: 'No se pudieron cargar los restaurantes. Inténtalo de nuevo.', fr: 'Impossible de charger les restaurants. Veuillez réessayer.' },
  { key: 'restaurants.open_now', en: 'Open Now', vi: 'Đang Mở Cửa', zh: '营业中', es: 'Abierto Ahora', fr: 'Ouvert Maintenant' },
  { key: 'restaurants.closed', en: 'Closed', vi: 'Đã Đóng Cửa', zh: '已关闭', es: 'Cerrado', fr: 'Fermé' },
  
  // Common translations that might be missing
  { key: 'common.loading', en: 'Loading...', vi: 'Đang Tải...', zh: '加载中...', es: 'Cargando...', fr: 'Chargement...' },
  { key: 'common.expand', en: 'Expand', vi: 'Mở Rộng', zh: '展开', es: 'Expandir', fr: 'Étendre' },
  { key: 'common.collapse', en: 'Collapse', vi: 'Thu Gọn', zh: '折叠', es: 'Colapsar', fr: 'Réduire' }
];

async function addTranslations() {
  console.log('Adding restaurant translations to database...');
  
  try {
    // Add translations to the database via API calls
    for (const translation of restaurantTranslations) {
      const languages = ['en', 'vi', 'zh', 'es', 'fr'];
      
      for (const lang of languages) {
        if (translation[lang]) {
          try {
            const response = await fetch('http://localhost:5000/api/translations', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                key: translation.key,
                language: lang,
                value: translation[lang]
              })
            });
            
            if (!response.ok) {
              console.log(`Warning: Failed to add ${translation.key} (${lang})`);
            } else {
              console.log(`✓ Added: ${translation.key} (${lang})`);
            }
          } catch (error) {
            console.log(`Error adding ${translation.key} (${lang}):`, error.message);
          }
        }
      }
    }
    
    console.log('Finished adding restaurant translations');
  } catch (error) {
    console.error('Error adding translations:', error);
  }
}

// Run the script
addTranslations();