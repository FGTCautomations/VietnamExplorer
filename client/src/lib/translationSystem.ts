import React from "react";
import { databaseTranslationService } from './databaseTranslationService';

export type Language = 'en' | 'vi' | 'zh' | 'es' | 'fr';

// Comprehensive translation data that works without database
export const translations = {
  // Navigation and UI
  'nav.destinations': {
    en: 'Destinations',
    vi: 'Điểm đến',
    zh: '目的地',
    es: 'Destinos',
    fr: 'Destinations'
  },
  'nav.food': {
    en: 'Food',
    vi: 'Ẩm thực',
    zh: '美食',
    es: 'Comida',
    fr: 'Nourriture'
  },
  'nav.photos': {
    en: 'Photos',
    vi: 'Hình ảnh',
    zh: '照片',
    es: 'Fotos',
    fr: 'Photos'
  },
  'nav.transport': {
    en: 'Transport',
    vi: 'Giao thông',
    zh: '交通',
    es: 'Transporte',
    fr: 'Transport'
  },
  'nav.currency': {
    en: 'Currency',
    vi: 'Tiền tệ',
    zh: '货币',
    es: 'Moneda',
    fr: 'Devise'
  },
  'nav.culture': {
    en: 'Culture',
    vi: 'Văn hóa',
    zh: '文化',
    es: 'Cultura',
    fr: 'Culture'
  },
  'nav.itinerary': {
    en: 'Itinerary',
    vi: 'Lịch trình',
    zh: '行程',
    es: 'Itinerario',
    fr: 'Itinéraire'
  },
  'nav.admin': {
    en: 'Admin',
    vi: 'Quản trị',
    zh: '管理',
    es: 'Admin',
    fr: 'Admin'
  },
  'nav.saved': {
    en: 'Saved',
    vi: 'Đã Lưu',
    zh: '已保存',
    es: 'Guardado',
    fr: 'Sauvegardé'
  },

  // Camera specific translations - Critical for fast loading
  'camera.object_recognition': {
    en: 'Object Recognition',
    vi: 'Nhận Diện Đối Tượng',
    zh: '物体识别',
    es: 'Reconocimiento de Objetos',
    fr: 'Reconnaissance d\'Objets'
  },
  'camera.page_description': {
    en: 'Discover the history behind what you see',
    vi: 'Khám phá lịch sử đằng sau những gì bạn nhìn thấy',
    zh: '发现您所看到的历史背景',
    es: 'Descubre la historia detrás de lo que ves',
    fr: 'Découvrez l\'histoire derrière ce que vous voyez'
  },

  // Travel Period - Critical for fast loading
  'travel.your_travel_period': {
    en: 'Your Travel Period',
    vi: 'Thời Gian Du Lịch Của Bạn',
    zh: '您的旅行时间',
    es: 'Tu Período de Viaje',
    fr: 'Votre Période de Voyage'
  },
  'travel.start_date': {
    en: 'Start Date',
    vi: 'Ngày Bắt Đầu',
    zh: '开始日期',
    es: 'Fecha de Inicio',
    fr: 'Date de Début'
  },
  'travel.end_date': {
    en: 'End Date',
    vi: 'Ngày Kết Thúc',
    zh: '结束日期',
    es: 'Fecha de Fin',
    fr: 'Date de Fin'
  },
  'travel.period_updated': {
    en: 'Travel Period Updated',
    vi: 'Cập Nhật Thời Gian Du Lịch',
    zh: '旅行时间已更新',
    es: 'Período de Viaje Actualizado',
    fr: 'Période de Voyage Mise à Jour'
  },
  'travel.dates_saved': {
    en: 'Your travel dates have been saved',
    vi: 'Ngày du lịch của bạn đã được lưu',
    zh: '您的旅行日期已保存',
    es: 'Tus fechas de viaje han sido guardadas',
    fr: 'Vos dates de voyage ont été sauvegardées'
  },

  // Destination names - Critical for fast loading
  'destinations.ho_chi_minh_city': {
    en: 'Ho Chi Minh City',
    vi: 'Thành phố Hồ Chí Minh',
    zh: '胡志明市',
    es: 'Ciudad Ho Chi Minh',
    fr: 'Hô Chi Minh-Ville'
  },
  'destinations.hanoi': {
    en: 'Hanoi',
    vi: 'Hà Nội',
    zh: '河内',
    es: 'Hanoi',
    fr: 'Hanoï'
  },
  'destinations.ha_long_bay': {
    en: 'Ha Long Bay',
    vi: 'Vịnh Hạ Long',
    zh: '下龙湾',
    es: 'Bahía de Ha Long',
    fr: 'Baie d\'Ha Long'
  },
  'destinations.hoi_an': {
    en: 'Hoi An',
    vi: 'Hội An',
    zh: '会安',
    es: 'Hoi An',
    fr: 'Hoi An'
  },
  'destinations.sapa': {
    en: 'Sapa',
    vi: 'Sa Pa',
    zh: '萨帕',
    es: 'Sapa',
    fr: 'Sapa'
  },
  'destinations.da_nang': {
    en: 'Da Nang',
    vi: 'Đà Nẵng',
    zh: '岘港',
    es: 'Da Nang',
    fr: 'Da Nang'
  },
  'destinations.hue': {
    en: 'Hue',
    vi: 'Huế',
    zh: '顺化',
    es: 'Hue',
    fr: 'Hué'
  },
  'destinations.can_tho': {
    en: 'Can Tho',
    vi: 'Cần Thơ',
    zh: '芹苴',
    es: 'Can Tho',
    fr: 'Can Tho'
  },
  'destinations.da_lat': {
    en: 'Da Lat',
    vi: 'Đà Lạt',
    zh: '大叻',
    es: 'Da Lat',
    fr: 'Da Lat'
  },
  'destinations.nha_trang': {
    en: 'Nha Trang',
    vi: 'Nha Trang',
    zh: '芽庄',
    es: 'Nha Trang',
    fr: 'Nha Trang'
  },
  'destinations.phu_quoc': {
    en: 'Phu Quoc',
    vi: 'Phú Quốc',
    zh: '富国',
    es: 'Phu Quoc',
    fr: 'Phu Quoc'
  },

  // Destination descriptions - Critical for fast loading
  'destinations.ho_chi_minh_city_description': {
    en: 'Vietnam\'s largest city and economic hub, formerly known as Saigon',
    vi: 'Thành phố lớn nhất và trung tâm kinh tế của Việt Nam, trước đây được gọi là Sài Gòn',
    zh: '越南最大的城市和经济中心，前称西贡',
    es: 'La ciudad más grande y centro económico de Vietnam, antes conocida como Saigón',
    fr: 'La plus grande ville et centre économique du Vietnam, anciennement appelée Saïgon'
  },
  'destinations.hanoi_description': {
    en: 'Vietnam\'s capital city with rich history and traditional Vietnamese culture',
    vi: 'Thủ đô của Việt Nam với lịch sử phong phú và văn hóa truyền thống',
    zh: '越南首都，拥有丰富的历史和传统越南文化',
    es: 'La capital de Vietnam con rica historia y cultura tradicional vietnamita',
    fr: 'La capitale du Vietnam avec une riche histoire et culture traditionnelle vietnamienne'
  },
  'destinations.ha_long_bay_description': {
    en: 'UNESCO World Heritage site famous for emerald waters and limestone islands',
    vi: 'Di sản thế giới UNESCO nổi tiếng với nước biển xanh ngọc và các đảo đá vôi',
    zh: '联合国教科文组织世界遗产，以翡翠色海水和石灰岩岛屿闻名',
    es: 'Patrimonio Mundial de la UNESCO famoso por aguas esmeralda e islas de piedra caliza',
    fr: 'Site du patrimoine mondial de l\'UNESCO célèbre pour ses eaux émeraude et îles calcaires'
  },
  'destinations.hoi_an_description': {
    en: 'UNESCO World Heritage ancient trading port with well-preserved architecture and lantern-lit streets',
    vi: 'Di sản thế giới UNESCO - cảng thương mại cổ với kiến trúc được bảo tồn tốt và những con phố thắp đèn lồng',
    zh: '联合国教科文组织世界遗产古代贸易港，拥有保存完好的建筑和灯笼照明的街道',
    es: 'Puerto comercial antiguo Patrimonio de la UNESCO con arquitectura bien conservada y calles iluminadas con faroles',
    fr: 'Port commercial ancien du patrimoine UNESCO avec une architecture bien préservée et des rues éclairées aux lanternes'
  },
  'destinations.da_nang_description': {
    en: 'Coastal city with beautiful beaches, Dragon Bridge, and gateway to central Vietnam',
    vi: 'Thành phố ven biển với những bãi biển đẹp, Cầu Rồng và cửa ngõ đến miền Trung Việt Nam',
    zh: '拥有美丽海滩、龙桥的沿海城市，是越南中部的门户',
    es: 'Ciudad costera con hermosas playas, Puente del Dragón y puerta de entrada al centro de Vietnam',
    fr: 'Ville côtière avec de belles plages, le pont du Dragon et porte d\'entrée du centre du Vietnam'
  },
  'destinations.hue_description': {
    en: 'Former imperial capital with UNESCO World Heritage citadel and royal tombs',
    vi: 'Cố đô với kinh thành di sản thế giới UNESCO và các lăng tẩm hoàng gia',
    zh: '前帝都，拥有联合国教科文组织世界遗产城堡和皇家陵墓',
    es: 'Antigua capital imperial con ciudadela Patrimonio de la UNESCO y tumbas reales',
    fr: 'Ancienne capitale impériale avec citadelle patrimoine UNESCO et tombeaux royaux'
  },
  'destinations.can_tho_description': {
    en: 'Mekong Delta hub famous for floating markets and river life',
    vi: 'Trung tâm đồng bằng sông Cửu Long nổi tiếng với chợ nổi và đời sống sông nước',
    zh: '湄公河三角洲中心，以水上市场和河流生活闻名',
    es: 'Centro del Delta del Mekong famoso por mercados flotantes y vida fluvial',
    fr: 'Centre du delta du Mékong célèbre pour ses marchés flottants et la vie fluviale'
  },
  'destinations.da_lat_description': {
    en: 'Highland city with cool climate, flower gardens, and French colonial architecture',
    vi: 'Thành phố cao nguyên với khí hậu mát mẻ, vườn hoa và kiến trúc thuộc địa Pháp',
    zh: '高原城市，气候凉爽，有花园和法国殖民建筑',
    es: 'Ciudad montañosa con clima fresco, jardines de flores y arquitectura colonial francesa',
    fr: 'Ville des hauts plateaux au climat frais, jardins fleuris et architecture coloniale française'
  },
  'destinations.nha_trang_description': {
    en: 'Coastal resort city famous for pristine beaches, diving, and vibrant nightlife',
    vi: 'Thành phố nghỉ dưỡng ven biển nổi tiếng với bãi biển nguyên sơ, lặn biển và đời sống về đêm sôi động',
    zh: '沿海度假城市，以原始海滩、潜水和充满活力的夜生活闻名',
    es: 'Ciudad balneario costera famosa por playas prístinas, buceo y vida nocturna vibrante',
    fr: 'Ville balnéaire côtière célèbre pour ses plages vierges, la plongée et la vie nocturne animée'
  },
  'destinations.mui_ne_description': {
    en: 'Beach town famous for sand dunes, kitesurfing, and stunning sunrise views',
    vi: 'Thị trấn biển nổi tiếng với đồi cát, lướt ván diều và cảnh bình minh tuyệt đẹp',
    zh: '以沙丘、风筝冲浪和美丽日出景色闻名的海滨小镇',
    es: 'Pueblo costero famoso por dunas de arena, kitesurf y vistas impresionantes del amanecer',
    fr: 'Ville balnéaire célèbre pour ses dunes de sable, le kitesurf et les magnifiques levers de soleil'
  },
  'destinations.vung_tau_description': {
    en: 'Coastal city near Ho Chi Minh City, popular for weekend getaways and seafood',
    vi: 'Thành phố ven biển gần TP. Hồ Chí Minh, nổi tiếng cho các chuyến nghỉ cuối tuần và hải sản',
    zh: '靠近胡志明市的沿海城市，是周末度假和海鲜美食的热门去处',
    es: 'Ciudad costera cerca de Ciudad Ho Chi Minh, popular para escapadas de fin de semana y mariscos',
    fr: 'Ville côtière près de Ho Chi Minh Ville, populaire pour les escapades de week-end et les fruits de mer'
  },
  'destinations.bien_hoa_description': {
    en: 'Industrial city near Ho Chi Minh City with historical sites and local culture',
    vi: 'Thành phố công nghiệp gần TP. Hồ Chí Minh với các di tích lịch sử và văn hóa địa phương',
    zh: '靠近胡志明市的工业城市，拥有历史遗迹和当地文化',
    es: 'Ciudad industrial cerca de Ciudad Ho Chi Minh con sitios históricos y cultura local',
    fr: 'Ville industrielle près de Ho Chi Minh Ville avec des sites historiques et la culture locale'
  },
  'destinations.ninh_binh_description': {
    en: 'Ancient capital known as "Halong Bay on land" with stunning limestone karsts and rivers',
    vi: 'Cố đô được gọi là "Vịnh Hạ Long trên cạn" với những núi đá vôi và sông ngòi tuyệt đẹp',
    zh: '被称为"陆地下龙湾"的古都，拥有令人惊叹的石灰岩喀斯特地貌和河流',
    es: 'Antigua capital conocida como "Bahía de Halong en tierra" con impresionantes karsts calizos y ríos',
    fr: 'Ancienne capitale connue sous le nom de "Baie d\'Halong terrestre" avec d\'époustouflants karsts calcaires et rivières'
  },
  'destinations.cat_ba_description': {
    en: 'Largest island in Halong Bay, famous for national park and pristine beaches',
    vi: 'Đảo lớn nhất ở Vịnh Hạ Long, nổi tiếng với vườn quốc gia và bãi biển nguyên sơ',
    zh: '下龙湾最大的岛屿，以国家公园和原始海滩闻名',
    es: 'Isla más grande en la Bahía de Halong, famosa por el parque nacional y playas prístinas',
    fr: 'Plus grande île de la baie d\'Halong, célèbre pour le parc national et les plages vierges'
  },
  'destinations.phu_quoc_description': {
    en: 'Tropical island paradise famous for beaches, pepper farms, and fish sauce production',
    vi: 'Thiên đường đảo nhiệt đới nổi tiếng với bãi biển, vườn tiêu và sản xuất nước mắm',
    zh: '热带岛屿天堂，以海滩、胡椒农场和鱼露生产闻名',
    es: 'Paraíso de isla tropical famoso por playas, granjas de pimienta y producción de salsa de pescado',
    fr: 'Paradis d\'île tropicale célèbre pour ses plages, fermes de poivre et production de sauce de poisson'
  },
  'destinations.sapa_description': {
    en: 'Mountain town famous for terraced rice fields, ethnic minorities, and Fansipan peak',
    vi: 'Thị trấn miền núi nổi tiếng với ruộng bậc thang, các dân tộc thiểu số và đỉnh Fansipan',
    zh: '以梯田、少数民族和番西邦峰闻名的山城',
    es: 'Pueblo montañoso famoso por campos de arroz en terrazas, minorías étnicas y el pico Fansipan',
    fr: 'Ville de montagne célèbre pour ses rizières en terrasses, minorités ethniques et le pic Fansipan'
  },

  // Transportation translations - Critical for fast loading
  'transport.options': {
    en: 'Transportation Options',
    vi: 'Các Lựa Chọn Giao Thông',
    zh: '交通选择',
    es: 'Opciones de Transporte',
    fr: 'Options de Transport'
  },
  'transport.grab_taxi': {
    en: 'Grab / Taxi',
    vi: 'Grab / Taxi',
    zh: 'Grab / 出租车',
    es: 'Grab / Taxi',
    fr: 'Grab / Taxi'
  },
  'transport.convenient_reliable': {
    en: 'Convenient & reliable',
    vi: 'Tiện lợi & đáng tin cậy',
    zh: '方便可靠',
    es: 'Conveniente y confiable',
    fr: 'Pratique et fiable'
  },
  'transport.per_km': {
    en: 'per km',
    vi: 'mỗi km',
    zh: '每公里',
    es: 'por km',
    fr: 'par km'
  },
  'transport.motorbike_rental': {
    en: 'Motorbike Rental',
    vi: 'Thuê Xe Máy',
    zh: '摩托车租赁',
    es: 'Alquiler de Motocicleta',
    fr: 'Location de Moto'
  },
  'transport.freedom_explore': {
    en: 'Freedom to explore',
    vi: 'Tự do khám phá',
    zh: '自由探索',
    es: 'Libertad para explorar',
    fr: 'Liberté d\'explorer'
  },
  'transport.per_day': {
    en: 'per day',
    vi: 'mỗi ngày',
    zh: '每天',
    es: 'por día',
    fr: 'par jour'
  },
  'transport.public_bus': {
    en: 'Public Bus',
    vi: 'Xe Buýt Công Cộng',
    zh: '公共汽车',
    es: 'Autobús Público',
    fr: 'Bus Public'
  },
  'transport.budget_friendly': {
    en: 'Budget-friendly',
    vi: 'Tiết kiệm chi phí',
    zh: '经济实惠',
    es: 'Económico',
    fr: 'Économique'
  },
  'transport.per_trip': {
    en: 'per trip',
    vi: 'mỗi chuyến',
    zh: '每次行程',
    es: 'por viaje',
    fr: 'par trajet'
  },

  // Currency and other common translations
  'currency.refresh_rates': {
    en: 'Refresh Rates',
    vi: 'Làm Mới Tỷ Giá',
    zh: '刷新汇率',
    es: 'Actualizar Tipos',
    fr: 'Actualiser les Taux'
  },
  'currency.quick_convert': {
    en: 'Quick Convert (VND)',
    vi: 'Chuyển Đổi Nhanh (VND)',
    zh: '快速转换 (VND)',
    es: 'Conversión Rápida (VND)',
    fr: 'Conversion Rapide (VND)'
  },
  'saved.items': {
    en: 'Saved Items',
    vi: 'Mục Đã Lưu',
    zh: '收藏项目',
    es: 'Elementos Guardados',
    fr: 'Éléments Sauvegardés'
  },
  'saved.no_items': {
    en: 'No saved items yet',
    vi: 'Chưa có mục nào được lưu',
    zh: '尚无收藏项目',
    es: 'Aún no hay elementos guardados',
    fr: 'Aucun élément sauvegardé pour le moment'
  },
  'saved.start_exploring': {
    en: 'Start exploring and save your favorite destinations, attractions, festivals, and restaurants!',
    vi: 'Bắt đầu khám phá và lưu những điểm đến, điểm tham quan, lễ hội và nhà hàng yêu thích!',
    zh: '开始探索并收藏您喜欢的目的地、景点、节日和餐厅！',
    es: '¡Comienza a explorar y guarda tus destinos, atracciones, festivales y restaurantes favoritos!',
    fr: 'Commencez à explorer et sauvegardez vos destinations, attractions, festivals et restaurants préférés !'
  },
  'saved.explore_vietnam': {
    en: 'Explore Vietnam',
    vi: 'Khám Phá Việt Nam',
    zh: '探索越南',
    es: 'Explorar Vietnam',
    fr: 'Explorer le Vietnam'
  },

  // Restaurant finder - Critical for fast loading
  'restaurants.find_local': {
    en: 'Find Local Restaurants',
    vi: 'Tìm Nhà Hàng Địa Phương',
    zh: '寻找当地餐厅',
    es: 'Encontrar Restaurantes Locales',
    fr: 'Trouver des Restaurants Locaux'
  },
  'restaurants.google_description': {
    en: 'Discover authentic Vietnamese restaurants with high ratings using Google Maps. Find the best local dining experiences with verified reviews and directions.',
    vi: 'Khám phá các nhà hàng Việt Nam chính thống với xếp hạng cao bằng Google Maps. Tìm những trải nghiệm ẩm thực địa phương tốt nhất với đánh giá đã xác minh và chỉ đường.',
    zh: '使用谷歌地图发现高评分的正宗越南餐厅。寻找最佳本地用餐体验，包含经过验证的评价和导航。',
    es: 'Descubre auténticos restaurantes vietnamitas con altas calificaciones usando Google Maps. Encuentra las mejores experiencias gastronómicas locales con reseñas verificadas y direcciones.',
    fr: 'Découvrez d\'authentiques restaurants vietnamiens bien notés grâce à Google Maps. Trouvez les meilleures expériences culinaires locales avec des avis vérifiés et des itinéraires.'
  },
  'restaurants.open_maps': {
    en: 'Open Maps',
    vi: 'Mở Bản Đồ',
    zh: '打开地图',
    es: 'Abrir Mapas',
    fr: 'Ouvrir les Cartes'
  },
  'restaurants.maps': {
    en: 'Maps',
    vi: 'Bản Đồ',
    zh: '地图',
    es: 'Mapas',
    fr: 'Cartes'
  },

  // Destinations tab
  'destinations.search_placeholder': {
    en: 'Search destinations...',
    vi: 'Tìm kiếm điểm đến...',
    zh: '搜索目的地...',
    es: 'Buscar destinos...',
    fr: 'Rechercher des destinations...'
  },
  'destinations.top_destinations': {
    en: 'Top Destinations',
    vi: 'Điểm Đến Hàng Đầu',
    zh: '热门目的地',
    es: 'Destinos Principales',
    fr: 'Principales Destinations'
  },
  'destinations.featured_destinations': {
    en: 'Featured Destinations',
    vi: 'Điểm Đến Nổi Bật',
    zh: '精选目的地',
    es: 'Destinos Destacados',
    fr: 'Destinations Vedettes'
  },
  'destinations.featured': {
    en: 'Featured Destinations',
    vi: 'Điểm Đến Nổi Bật',
    zh: '精选目的地',
    es: 'Destinos Destacados',
    fr: 'Destinations Vedettes'
  },
  'destinations.all': {
    en: 'All Destinations',
    vi: 'Tất Cả Điểm Đến',
    zh: '所有目的地',
    es: 'Todos los Destinos',
    fr: 'Toutes les Destinations'
  },
  'destinations.featured_badge': {
    en: 'Featured',
    vi: 'Nổi Bật',
    zh: '精选',
    es: 'Destacado',
    fr: 'Vedette'
  },
  'destinations.other_destinations': {
    en: 'Other Destinations',
    vi: 'Điểm Đến Khác',
    zh: '其他目的地',
    es: 'Otros Destinos',
    fr: 'Autres Destinations'
  },
  'destinations.view_details': {
    en: 'View Details',
    vi: 'Xem Chi Tiết',
    zh: '查看详情',
    es: 'Ver Detalles',
    fr: 'Voir les Détails'
  },

  // Food tab
  'food.vietnamese_street_food': {
    en: 'Vietnamese Street Food',
    vi: 'Ẩm Thực Đường Phố Việt Nam',
    zh: '越南街头美食',
    es: 'Comida Callejera Vietnamita',
    fr: 'Cuisine de Rue Vietnamienne'
  },
  'food.top_restaurants': {
    en: 'Top Restaurants',
    vi: 'Nhà Hàng Hàng Đầu',
    zh: '顶级餐厅',
    es: 'Mejores Restaurantes',
    fr: 'Meilleurs Restaurants'
  },
  'food.price_range': {
    en: 'Price Range',
    vi: 'Mức Giá',
    zh: '价格范围',
    es: 'Rango de Precios',
    fr: 'Gamme de Prix'
  },
  'food.view_menu': {
    en: 'View Menu',
    vi: 'Xem Thực Đơn',
    zh: '查看菜单',
    es: 'Ver Menú',
    fr: 'Voir le Menu'
  },

  // Calendar tab
  'calendar.my_itinerary': {
    en: 'My Travel Itinerary',
    vi: 'Lịch Trình Du Lịch Của Tôi',
    zh: '我的旅行行程',
    es: 'Mi Itinerario de Viaje',
    fr: 'Mon Itinéraire de Voyage'
  },
  'calendar.add_entry': {
    en: 'Add Entry',
    vi: 'Thêm Mục',
    zh: '添加条目',
    es: 'Agregar Entrada',
    fr: 'Ajouter une Entrée'
  },
  'calendar.no_entries': {
    en: 'No itinerary entries yet',
    vi: 'Chưa có mục lịch trình nào',
    zh: '还没有行程条目',
    es: 'Aún no hay entradas de itinerario',
    fr: 'Pas encore d\'entrées d\'itinéraire'
  },
  'calendar.start_planning': {
    en: 'Start planning your Vietnam adventure!',
    vi: 'Bắt đầu lên kế hoạch cuộc phiêu lưu Việt Nam của bạn!',
    zh: '开始规划您的越南冒险之旅！',
    es: '¡Comienza a planificar tu aventura en Vietnam!',
    fr: 'Commencez à planifier votre aventure au Vietnam !'
  },
  'calendar.date': {
    en: 'Date',
    vi: 'Ngày',
    zh: '日期',
    es: 'Fecha',
    fr: 'Date'
  },
  'calendar.title': {
    en: 'Title',
    vi: 'Tiêu Đề',
    zh: '标题',
    es: 'Título',
    fr: 'Titre'
  },
  'calendar.description': {
    en: 'Description',
    vi: 'Mô Tả',
    zh: '描述',
    es: 'Descripción',
    fr: 'Description'
  },
  'calendar.location': {
    en: 'Location',
    vi: 'Địa Điểm',
    zh: '位置',
    es: 'Ubicación',
    fr: 'Emplacement'
  },
  'calendar.save_entry': {
    en: 'Save Entry',
    vi: 'Lưu Mục',
    zh: '保存条目',
    es: 'Guardar Entrada',
    fr: 'Sauvegarder l\'Entrée'
  },
  'calendar.cancel': {
    en: 'Cancel',
    vi: 'Hủy',
    zh: '取消',
    es: 'Cancelar',
    fr: 'Annuler'
  },

  // Transport tab
  'transport.download_grab': {
    en: 'Download Grab App',
    vi: 'Tải Ứng Dụng Grab',
    zh: '下载Grab应用',
    es: 'Descargar App Grab',
    fr: 'Télécharger l\'App Grab'
  },
  'transport.grab_super_app': {
    en: 'Grab - Southeast Asia\'s Super App',
    vi: 'Grab - Siêu Ứng Dụng Đông Nam Á',
    zh: 'Grab - 东南亚超级应用',
    es: 'Grab - La Super App del Sudeste Asiático',
    fr: 'Grab - La Super App de l\'Asie du Sud-Est'
  },
  'transport.safe_reliable': {
    en: 'Safe, reliable transportation & food delivery',
    vi: 'Giao thông và giao đồ ăn an toàn, đáng tin cậy',
    zh: '安全可靠的交通和送餐服务',
    es: 'Transporte y entrega de comida segura y confiable',
    fr: 'Transport et livraison de nourriture sûrs et fiables'
  },
  'transport.app_store': {
    en: 'App Store',
    vi: 'App Store',
    zh: '应用商店',
    es: 'App Store',
    fr: 'App Store'
  },
  'transport.google_play': {
    en: 'Google Play',
    vi: 'Google Play',
    zh: '谷歌商店',
    es: 'Google Play',
    fr: 'Google Play'
  },
  'transport.available_cities': {
    en: '• Available in Ho Chi Minh City, Hanoi, Da Nang & more',
    vi: '• Có sẵn tại TP. Hồ Chí Minh, Hà Nội, Đà Nẵng và nhiều nơi khác',
    zh: '• 在胡志明市、河内、岘港等地可用',
    es: '• Disponible en Ciudad Ho Chi Minh, Hanoi, Da Nang y más',
    fr: '• Disponible à Ho Chi Minh Ville, Hanoi, Da Nang et plus'
  },
  'transport.book_rides': {
    en: '• Book rides, order food, and make payments',
    vi: '• Đặt chuyến đi, gọi đồ ăn và thanh toán',
    zh: '• 预订行程、订餐和付款',
    es: '• Reservar viajes, pedir comida y hacer pagos',
    fr: '• Réserver des trajets, commander de la nourriture et effectuer des paiements'
  },
  'transport.english_support': {
    en: '• Supports English language for tourists',
    vi: '• Hỗ trợ tiếng Anh cho du khách',
    zh: '• 为游客提供英语支持',
    es: '• Soporta idioma inglés para turistas',
    fr: '• Supporte l\'anglais pour les touristes'
  },

  'transport.popular_routes': {
    en: 'Popular Routes',
    vi: 'Tuyến Đường Phổ Biến',
    zh: '热门路线',
    es: 'Rutas Populares',
    fr: 'Itinéraires Populaires'
  },
  'transport.travel_tips': {
    en: '🚗 Travel Tips',
    vi: '🚗 Mẹo Du Lịch',
    zh: '🚗 旅行贴士',
    es: '🚗 Consejos de Viaje',
    fr: '🚗 Conseils de Voyage'
  },
  'transport.grab_tip': {
    en: 'Download Grab for convenient rides. Widely available in major cities.',
    vi: 'Tải Grab để di chuyển thuận tiện. Có sẵn rộng rãi ở các thành phố lớn.',
    zh: '下载Grab享受便捷出行。在主要城市广泛可用。',
    es: 'Descarga Grab para viajes convenientes. Ampliamente disponible en ciudades principales.',
    fr: 'Téléchargez Grab pour des trajets pratiques. Largement disponible dans les grandes villes.'
  },
  'transport.motorbike_safety': {
    en: 'Always wear a helmet and have an international driving permit.',
    vi: 'Luôn đội mũ bảo hiểm và có giấy phép lái xe quốc tế.',
    zh: '始终佩戴头盔并持有国际驾驶许可证。',
    es: 'Siempre usa casco y ten un permiso de conducir internacional.',
    fr: 'Portez toujours un casque et ayez un permis de conduire international.'
  },
  'transport.public_transport': {
    en: 'Bus routes can be complex. Have your destination written in Vietnamese.',
    vi: 'Tuyến xe buýt có thể phức tạp. Hãy viết địa điểm đến bằng tiếng Việt.',
    zh: '公交路线可能复杂。请用越南语写下您的目的地。',
    es: 'Las rutas de autobús pueden ser complejas. Ten tu destino escrito en vietnamita.',
    fr: 'Les itinéraires de bus peuvent être complexes. Ayez votre destination écrite en vietnamien.'
  },
  'transport.train_travel': {
    en: 'Book sleeper trains in advance for overnight journeys between cities.',
    vi: 'Đặt tàu giường nằm trước cho các chuyến đi qua đêm giữa các thành phố.',
    zh: '提前预订卧铺列车进行城市间过夜旅行。',
    es: 'Reserva trenes cama con anticipación para viajes nocturnos entre ciudades.',
    fr: 'Réservez des trains-couchettes à l\'avance pour les voyages de nuit entre les villes.'
  },

  // Currency tab
  'currency.converter': {
    en: 'Currency Converter',
    vi: 'Chuyển Đổi Tiền Tệ',
    zh: '货币转换器',
    es: 'Conversor de Moneda',
    fr: 'Convertisseur de Devises'
  },
  'currency.updated': {
    en: 'Updated',
    vi: 'Cập nhật',
    zh: '更新时间',
    es: 'Actualizado',
    fr: 'Mis à jour'
  },
  'currency.exchange_rates': {
    en: 'Exchange rates from European Central Bank & Bank of Vietnam',
    vi: 'Tỷ giá hối đoái từ Ngân hàng Trung ương Châu Âu & Ngân hàng Việt Nam',
    zh: '汇率来自欧洲央行和越南银行',
    es: 'Tipos de cambio del Banco Central Europeo y Banco de Vietnam',
    fr: 'Taux de change de la Banque Centrale Européenne et Banque du Vietnam'
  },
  'currency.from': {
    en: 'From',
    vi: 'Từ',
    zh: '从',
    es: 'De',
    fr: 'De'
  },
  'currency.to': {
    en: 'To',
    vi: 'Đến',
    zh: '到',
    es: 'A',
    fr: 'Vers'
  },
  'currency.enter_amount': {
    en: 'Enter amount',
    vi: 'Nhập số tiền',
    zh: '输入金额',
    es: 'Ingrese cantidad',
    fr: 'Entrez le montant'
  },


  // Photos tab
  'photos.my_vietnam_photos': {
    en: 'My Vietnam Photos',
    vi: 'Ảnh Việt Nam Của Tôi',
    zh: '我的越南照片',
    es: 'Mis Fotos de Vietnam',
    fr: 'Mes Photos du Vietnam'
  },
  'photos.add': {
    en: 'Add',
    vi: 'Thêm',
    zh: '添加',
    es: 'Agregar',
    fr: 'Ajouter'
  },
  'photos.upload_photos': {
    en: 'Upload Photos',
    vi: 'Tải Ảnh Lên',
    zh: '上传照片',
    es: 'Subir Fotos',
    fr: 'Télécharger des Photos'
  },
  'photos.caption_optional': {
    en: 'Caption (optional)',
    vi: 'Chú thích (tùy chọn)',
    zh: '标题（可选）',
    es: 'Título (opcional)',
    fr: 'Légende (optionnel)'
  },
  'photos.describe_photo': {
    en: 'Describe your photo...',
    vi: 'Mô tả ảnh của bạn...',
    zh: '描述您的照片...',
    es: 'Describe tu foto...',
    fr: 'Décrivez votre photo...'
  },
  'photos.select_photos': {
    en: 'Select Photos',
    vi: 'Chọn Ảnh',
    zh: '选择照片',
    es: 'Seleccionar Fotos',
    fr: 'Sélectionner des Photos'
  },
  'photos.upload_memories': {
    en: 'Upload your travel memories',
    vi: 'Tải lên kỷ niệm du lịch của bạn',
    zh: '上传您的旅行回忆',
    es: 'Sube tus recuerdos de viaje',
    fr: 'Téléchargez vos souvenirs de voyage'
  },
  'photos.no_photos': {
    en: 'No photos yet',
    vi: 'Chưa có ảnh nào',
    zh: '还没有照片',
    es: 'Aún no hay fotos',
    fr: 'Pas encore de photos'
  },
  'photos.upload_first': {
    en: 'Upload your first travel photo',
    vi: 'Tải lên ảnh du lịch đầu tiên',
    zh: '上传您的第一张旅行照片',
    es: 'Sube tu primera foto de viaje',
    fr: 'Téléchargez votre première photo de voyage'
  },
  'photos.create_album': {
    en: '📖 Create Photo Album',
    vi: '📖 Tạo Album Ảnh',
    zh: '📖 创建相册',
    es: '📖 Crear Álbum de Fotos',
    fr: '📖 Créer un Album Photo'
  },
  'photos.transform_memories': {
    en: 'Transform your Vietnam memories into a professional photo book',
    vi: 'Biến kỷ niệm Việt Nam thành sách ảnh chuyên nghiệp',
    zh: '将您的越南回忆转化为专业相册',
    es: 'Transforma tus recuerdos de Vietnam en un libro de fotos profesional',
    fr: 'Transformez vos souvenirs du Vietnam en livre photo professionnel'
  },
  'photos.create_shutterfly': {
    en: 'Create with Shutterfly',
    vi: 'Tạo với Shutterfly',
    zh: '使用Shutterfly创建',
    es: 'Crear con Shutterfly',
    fr: 'Créer avec Shutterfly'
  },
  'photos.create_mixbook': {
    en: 'Create with Mixbook',
    vi: 'Tạo với Mixbook',
    zh: '使用Mixbook创建',
    es: 'Crear con Mixbook',
    fr: 'Créer avec Mixbook'
  },

  // Common UI elements
  'button.login': {
    en: 'Login',
    vi: 'Đăng nhập',
    zh: '登录',
    es: 'Iniciar sesión',
    fr: 'Se connecter'
  },
  'button.logout': {
    en: 'Logout',
    vi: 'Đăng xuất',
    zh: '退出',
    es: 'Cerrar sesión',
    fr: 'Se déconnecter'
  },
  'button.signup': {
    en: 'Sign Up',
    vi: 'Đăng ký',
    zh: '注册',
    es: 'Registrarse',
    fr: "S'inscrire"
  },
  'button.save': {
    en: 'Save',
    vi: 'Lưu',
    zh: '保存',
    es: 'Guardar',
    fr: 'Sauvegarder'
  },
  'button.cancel': {
    en: 'Cancel',
    vi: 'Hủy',
    zh: '取消',
    es: 'Cancelar',
    fr: 'Annuler'
  },
  
  // Common terms
  'common.attractions': {
    en: 'attractions',
    vi: 'điểm tham quan',
    zh: '景点',
    es: 'atracciones',
    fr: 'attractions'
  },
  'button.edit': {
    en: 'Edit',
    vi: 'Sửa',
    zh: '编辑',
    es: 'Editar',
    fr: 'Modifier'
  },
  'button.delete': {
    en: 'Delete',
    vi: 'Xóa',
    zh: '删除',
    es: 'Eliminar',
    fr: 'Supprimer'
  },
  'button.view_more': {
    en: 'View More',
    vi: 'Xem thêm',
    zh: '查看更多',
    es: 'Ver más',
    fr: 'Voir plus'
  },

  // Landing page
  'landing.title': {
    en: 'Discover Vietnam',
    vi: 'Khám phá Việt Nam',
    zh: '探索越南',
    es: 'Descubre Vietnam',
    fr: 'Découvrez le Vietnam'
  },
  'landing.subtitle': {
    en: 'Your ultimate travel companion for exploring Vietnam',
    vi: 'Người bạn đồng hành lý tưởng để khám phá Việt Nam',
    zh: '您探索越南的终极旅行伴侣',
    es: 'Tu compañero de viaje definitivo para explorar Vietnam',
    fr: 'Votre compagnon de voyage ultime pour explorer le Vietnam'
  },
  'landing.get_started': {
    en: 'Get Started',
    vi: 'Bắt đầu',
    zh: '开始',
    es: 'Comenzar',
    fr: 'Commencer'
  },
  'landing.featured_destinations': {
    en: 'Featured Destinations',
    vi: 'Điểm đến nổi bật',
    zh: '精选目的地',
    es: 'Destinos destacados',
    fr: 'Destinations vedettes'
  },

  // Travel period
  'travel_period.title': {
    en: 'Set Your Travel Period',
    vi: 'Đặt thời gian du lịch',
    zh: '设置旅行时间',
    es: 'Establecer período de viaje',
    fr: 'Définir votre période de voyage'
  },
  'travel_period.start_date': {
    en: 'Start Date',
    vi: 'Ngày bắt đầu',
    zh: '开始日期',
    es: 'Fecha de inicio',
    fr: 'Date de début'
  },
  'travel_period.end_date': {
    en: 'End Date',
    vi: 'Ngày kết thúc',
    zh: '结束日期',
    es: 'Fecha de fin',
    fr: 'Date de fin'
  },

  // Language selector
  'language.english': {
    en: 'English',
    vi: 'Tiếng Anh',
    zh: '英语',
    es: 'Inglés',
    fr: 'Anglais'
  },
  'language.vietnamese': {
    en: 'Vietnamese',
    vi: 'Tiếng Việt',
    zh: '越南语',
    es: 'Vietnamita',
    fr: 'Vietnamien'
  },
  'language.chinese': {
    en: 'Chinese',
    vi: 'Tiếng Trung',
    zh: '中文',
    es: 'Chino',
    fr: 'Chinois'
  },
  'language.spanish': {
    en: 'Spanish',
    vi: 'Tiếng Tây Ban Nha',
    zh: '西班牙语',
    es: 'Español',
    fr: 'Espagnol'
  },
  'language.french': {
    en: 'French',
    vi: 'Tiếng Pháp',
    zh: '法语',
    es: 'Francés',
    fr: 'Français'
  },

  // Destinations
  'destinations.title': {
    en: 'Vietnam Destinations',
    vi: 'Điểm đến Việt Nam',
    zh: '越南目的地',
    es: 'Destinos de Vietnam',
    fr: 'Destinations du Vietnam'
  },
  'destinations.attractions': {
    en: 'attractions',
    vi: 'điểm tham quan',
    zh: '景点',
    es: 'atracciones',
    fr: 'attractions'
  },
  'destinations.explore': {
    en: 'Explore',
    vi: 'Khám phá',
    zh: '探索',
    es: 'Explorar',
    fr: 'Explorer'
  },

  // Food & Restaurants
  'food.title': {
    en: 'Vietnamese Cuisine',
    vi: 'Ẩm thực Việt Nam',
    zh: '越南美食',
    es: 'Cocina vietnamita',
    fr: 'Cuisine vietnamienne'
  },
  'food.all_restaurants': {
    en: 'Restaurants',
    vi: 'Nhà hàng',
    zh: '餐厅',
    es: 'Restaurantes',
    fr: 'Restaurants'
  },
  'food.rating': {
    en: 'Rating',
    vi: 'Đánh giá',
    zh: '评分',
    es: 'Calificación',
    fr: 'Note'
  },
  'food.specialties': {
    en: 'Specialties',
    vi: 'Đặc sản',
    zh: '特色菜',
    es: 'Especialidades',
    fr: 'Spécialités'
  },

  // Currency converter
  'currency.title': {
    en: 'Currency Converter',
    vi: 'Chuyển đổi tiền tệ',
    zh: '货币转换器',
    es: 'Convertidor de moneda',
    fr: 'Convertisseur de devises'
  },
  'currency.amount': {
    en: 'Amount',
    vi: 'Số tiền',
    zh: '金额',
    es: 'Cantidad',
    fr: 'Montant'
  },


  // Admin panel
  'admin.title': {
    en: 'Admin Panel',
    vi: 'Bảng quản trị',
    zh: '管理面板',
    es: 'Panel de administración',
    fr: "Panneau d'administration"
  },
  'admin.users': {
    en: 'Users',
    vi: 'Người dùng',
    zh: '用户',
    es: 'Usuarios',
    fr: 'Utilisateurs'
  },
  'admin.content': {
    en: 'Content',
    vi: 'Nội dung',
    zh: '内容',
    es: 'Contenido',
    fr: 'Contenu'
  },
  'admin.images': {
    en: 'Images',
    vi: 'Hình ảnh',
    zh: '图片',
    es: 'Imágenes',
    fr: 'Images'
  },

  // Common terms
  'common.loading': {
    en: 'Loading...',
    vi: 'Đang tải...',
    zh: '加载中...',
    es: 'Cargando...',
    fr: 'Chargement...'
  },
  'common.error': {
    en: 'Error',
    vi: 'Lỗi',
    zh: '错误',
    es: 'Error',
    fr: 'Erreur'
  },
  'common.success': {
    en: 'Success',
    vi: 'Thành công',
    zh: '成功',
    es: 'Éxito',
    fr: 'Succès'
  },
  'common.close': {
    en: 'Close',
    vi: 'Đóng',
    zh: '关闭',
    es: 'Cerrar',
    fr: 'Fermer'
  },
  'common.search': {
    en: 'Search',
    vi: 'Tìm kiếm',
    zh: '搜索',
    es: 'Buscar',
    fr: 'Rechercher'
  },
  'common.filter': {
    en: 'Filter',
    vi: 'Lọc',
    zh: '筛选',
    es: 'Filtrar',
    fr: 'Filtrer'
  },
  'common.all': {
    en: 'All',
    vi: 'Tất cả',
    zh: '全部',
    es: 'Todo',
    fr: 'Tout'
  },
  'common.none': {
    en: 'None',
    vi: 'Không có',
    zh: '无',
    es: 'Ninguno',
    fr: 'Aucun'
  },

  // Home page
  'home.welcome': {
    en: 'Welcome to Leo Loves Travel',
    vi: 'Chào mừng đến với Leo Loves Travel',
    zh: '欢迎来到Leo Loves Travel',
    es: 'Bienvenido a Leo Loves Travel',
    fr: 'Bienvenue à Leo Loves Travel'
  },
  'home.explore_vietnam': {
    en: 'Explore Vietnam',
    vi: 'Khám phá Việt Nam',
    zh: '探索越南',
    es: 'Explorar Vietnam',
    fr: 'Explorer le Vietnam'
  },

  // Festival translation keys for instant loading
  'festivals.lantern_festival': {
    en: 'Lantern Festival',
    vi: 'Lễ Hội Đèn Lồng',
    zh: '灯笼节',
    es: 'Festival de Linternas',
    fr: 'Festival des Lanternes'
  },
  'festivals.lantern_festival_description': {
    en: 'Traditional festival celebrating the first full moon of the year with colorful lanterns',
    vi: 'Lễ hội truyền thống chào mừng trăng tròn đầu tiên trong năm với những chiếc đèn lồng đầy màu sắc',
    zh: '庆祝新年第一个满月的传统节日，装饰着五彩缤纷的灯笼',
    es: 'Festival tradicional que celebra la primera luna llena del año con linternas coloridas',
    fr: 'Festival traditionnel célébrant la première pleine lune de l\'année avec des lanternes colorées'
  },
  'festivals.tet_festival': {
    en: 'Tet Festival',
    vi: 'Tết Nguyên Đán',
    zh: '春节',
    es: 'Festival Tet',
    fr: 'Festival du Têt'
  },
  'festivals.tet_festival_description': {
    en: 'Vietnamese New Year celebration, the most important festival in Vietnamese culture',
    vi: 'Lễ kỷ niệm Tết Nguyên Đán, lễ hội quan trọng nhất trong văn hóa Việt Nam',
    zh: '越南新年庆典，越南文化中最重要的节日',
    es: 'Celebración del Año Nuevo vietnamita, el festival más importante de la cultura vietnamita',
    fr: 'Célébration du Nouvel An vietnamien, le festival le plus important de la culture vietnamienne'
  },
  'festivals.hue_festival': {
    en: 'Hue Festival',
    vi: 'Festival Huế',
    zh: '顺化节',
    es: 'Festival de Hue',
    fr: 'Festival de Hué'
  },
  'festivals.hue_festival_description': {
    en: 'Biennial cultural festival showcasing the royal heritage and traditional arts of Hue',
    vi: 'Lễ hội văn hóa hai năm một lần trưng bày di sản hoàng gia và nghệ thuật truyền thống của Huế',
    zh: '两年一度的文化节，展示顺化的皇家遗产和传统艺术',
    es: 'Festival cultural bienal que muestra el patrimonio real y las artes tradicionales de Hue',
    fr: 'Festival culturel biennal présentant l\'héritage royal et les arts traditionnels de Hué'
  },
  'festivals.mid_autumn_festival': {
    en: 'Mid-Autumn Festival',
    vi: 'Tết Trung Thu',
    zh: '中秋节',
    es: 'Festival de Medio Otoño',
    fr: 'Festival de la Mi-Automne'
  },
  'festivals.mid_autumn_festival_description': {
    en: 'Traditional harvest festival celebrated with mooncakes, lanterns, and lion dances',
    vi: 'Lễ hội mùa gặt truyền thống được tổ chức với bánh nướng, đèn lồng và múa lân',
    zh: '庆祝丰收的传统节日，有月饼、灯笼和舞狮表演',
    es: 'Festival tradicional de la cosecha celebrado con pasteles de luna, linternas y danzas del león',
    fr: 'Festival traditionnel des récoltes célébré avec des gâteaux de lune, des lanternes et des danses du lion'
  }
} as const;

class TranslationService {
  private currentLanguage: Language = 'vi';
  private isSupabaseEnabled = true;
  private initialized = false;
  private translationsReady = false;

  constructor() {
    this.initializeLanguage();
  }

  async initializeLanguage(): Promise<void> {
    const savedLanguage = localStorage.getItem('leo-travel-language') as Language;
    if (savedLanguage && ['en', 'vi', 'zh', 'es', 'fr'].includes(savedLanguage)) {
      this.currentLanguage = savedLanguage;
    } else {
      // Default to Vietnamese for Vietnam travel app
      this.currentLanguage = 'vi';
      localStorage.setItem('leo-travel-language', 'vi');
    }

    // Initialize Supabase translation service
    if (!this.initialized) {
      try {
        await databaseTranslationService.initialize();
        this.isSupabaseEnabled = true;
        this.initialized = true;
        this.translationsReady = true;
        console.log('Translation service connected to Supabase');
        
        // Trigger re-render of components that use translations
        window.dispatchEvent(new CustomEvent('translationsLoaded'));
        
        // Force immediate re-render by dispatching multiple events
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('translationsLoaded'));
          window.dispatchEvent(new CustomEvent('languageChange', { detail: { language: this.currentLanguage } }));
        }, 100);
      } catch (error) {
        console.warn('Failed to connect to Supabase, using local translations:', error);
        this.isSupabaseEnabled = false;
        this.initialized = true;
      }
    }
  }

  setLanguage(language: Language): void {
    this.currentLanguage = language;
    localStorage.setItem('leo-travel-language', language);
    window.dispatchEvent(new CustomEvent('languageChange', { detail: { language } }));
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage;
  }

  translate(key: string, fallback?: string): string {
    // Always check database translations first, regardless of ready state
    const dbTranslation = databaseTranslationService.getCachedTranslation(key, this.currentLanguage);
    if (dbTranslation) {
      return dbTranslation;
    }

    // Try English from database as fallback
    if (this.currentLanguage !== 'en') {
      const dbEnglishTranslation = databaseTranslationService.getCachedTranslation(key, 'en');
      if (dbEnglishTranslation) {
        return dbEnglishTranslation;
      }
    }

    // Fall back to local translations only if database doesn't have the key
    const translationObj = translations[key as keyof typeof translations];
    if (translationObj && translationObj[this.currentLanguage]) {
      return translationObj[this.currentLanguage];
    }
    
    // Try English as fallback
    if (this.currentLanguage !== 'en' && translationObj && translationObj.en) {
      return translationObj.en;
    }
    
    // Return fallback or key
    return fallback || key;
  }

  async translateAsync(key: string, fallback?: string): Promise<string> {
    if (!this.initialized) {
      await this.initializeLanguage();
    }

    if (this.isSupabaseEnabled) {
      try {
        return await databaseTranslationService.translate(key, this.currentLanguage);
      } catch (error) {
        console.warn(`Database translation failed for key: ${key}`, error);
        // Fall back to local translations
      }
    }

    // Local translation fallback
    return this.translate(key, fallback);
  }
}

export const translationService = new TranslationService();

// React hook for translations
export function useTranslation() {
  const [language, setLanguageState] = React.useState<Language>(
    translationService.getCurrentLanguage()
  );
  const [, forceUpdate] = React.useState({});

  React.useEffect(() => {
    let mounted = true;
    
    // Wait for translations to be ready before initializing
    const initializeTranslations = async () => {
      await translationService.initializeLanguage();
      if (mounted) {
        setLanguageState(translationService.getCurrentLanguage());
        forceUpdate({}); // Force re-render after translations are loaded
      }
    };
    
    initializeTranslations();

    const handleLanguageChange = (event: CustomEvent) => {
      if (mounted) {
        setLanguageState(event.detail.language);
      }
    };

    const handleTranslationsLoaded = () => {
      if (mounted) {
        forceUpdate({}); // Force re-render when translations are loaded
      }
    };

    window.addEventListener('languageChange', handleLanguageChange as EventListener);
    window.addEventListener('translationsLoaded', handleTranslationsLoaded as EventListener);
    
    return () => {
      mounted = false;
      window.removeEventListener('languageChange', handleLanguageChange as EventListener);
      window.removeEventListener('translationsLoaded', handleTranslationsLoaded as EventListener);
    };
  }, []);

  const setLanguage = (newLanguage: Language) => {
    translationService.setLanguage(newLanguage);
    setLanguageState(newLanguage);
  };

  const t = (key: string, fallback?: string): string => {
    return translationService.translate(key, fallback);
  };

  return {
    language,
    setLanguage,
    t,
  };
}