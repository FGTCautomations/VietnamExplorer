export interface Translation {
  key: string;
  en: string;
  vi: string;
  zh: string;
  es: string;
  fr: string;
}

// Base translations for the app
export const baseTranslations: Record<string, Translation> = {
  app_title: {
    key: "app_title",
    en: "Leo Loves Travel",
    vi: "Leo Yêu Du Lịch",
    zh: "Leo爱旅行",
    es: "Leo Ama Viajar",
    fr: "Leo Aime Voyager"
  },
  welcome: {
    key: "welcome",
    en: "Your Premium Vietnam Travel Companion",
    vi: "Người Bạn Đồng Hành Du Lịch Việt Nam Cao Cấp",
    zh: "您的高级越南旅行伴侣",
    es: "Tu Compañero Premium de Viajes a Vietnam",
    fr: "Votre Compagnon de Voyage Premium au Vietnam"
  },
  select_language: {
    key: "select_language",
    en: "Select Language",
    vi: "Chọn Ngôn Ngữ",
    zh: "选择语言",
    es: "Seleccionar Idioma",
    fr: "Sélectionner la Langue"
  },
  destinations: {
    key: "destinations",
    en: "Destinations",
    vi: "Điểm Đến",
    zh: "目的地",
    es: "Destinos",
    fr: "Destinations"
  },
  calendar: {
    key: "calendar",
    en: "Calendar",
    vi: "Lịch",
    zh: "日历",
    es: "Calendario",
    fr: "Calendrier"
  },
  transport: {
    key: "transport",
    en: "Transport",
    vi: "Giao Thông",
    zh: "交通",
    es: "Transporte",
    fr: "Transport"
  },
  food: {
    key: "food",
    en: "Food",
    vi: "Ẩm Thực",
    zh: "美食",
    es: "Comida",
    fr: "Nourriture"
  },
  photos: {
    key: "photos",
    en: "Photos",
    vi: "Hình Ảnh",
    zh: "照片",
    es: "Fotos",
    fr: "Photos"
  },
  travel_period: {
    key: "travel_period",
    en: "Your Travel Period",
    vi: "Thời Gian Du Lịch",
    zh: "您的旅行时间",
    es: "Tu Período de Viaje",
    fr: "Votre Période de Voyage"
  },
  start_date: {
    key: "start_date",
    en: "Start Date",
    vi: "Ngày Bắt Đầu",
    zh: "开始日期",
    es: "Fecha de Inicio",
    fr: "Date de Début"
  },
  end_date: {
    key: "end_date",
    en: "End Date",
    vi: "Ngày Kết Thúc",
    zh: "结束日期",
    es: "Fecha de Fin",
    fr: "Date de Fin"
  },
  search_destinations: {
    key: "search_destinations",
    en: "Search destinations...",
    vi: "Tìm kiếm điểm đến...",
    zh: "搜索目的地...",
    es: "Buscar destinos...",
    fr: "Rechercher des destinations..."
  },
  "destinations.search_placeholder": {
    key: "destinations.search_placeholder",
    en: "Search destinations...",
    vi: "Tìm kiếm điểm đến...",
    zh: "搜索目的地...",
    es: "Buscar destinos...",
    fr: "Rechercher des destinations..."
  },
  "destinations.top_destinations": {
    key: "destinations.top_destinations",
    en: "Top Destinations",
    vi: "Điểm Đến Hàng Đầu",
    zh: "热门目的地",
    es: "Destinos Principales",
    fr: "Principales Destinations"
  },
  top_destinations: {
    key: "top_destinations",
    en: "Top Destinations",
    vi: "Điểm Đến Hàng Đầu",
    zh: "热门目的地",
    es: "Destinos Principales",
    fr: "Principales Destinations"
  },
  all_destinations: {
    key: "all_destinations",
    en: "All Destinations",
    vi: "Tất Cả Điểm Đến",
    zh: "所有目的地",
    es: "Todos los Destinos",
    fr: "Toutes les Destinations"
  },
  attractions: {
    key: "attractions",
    en: "attractions",
    vi: "điểm tham quan",
    zh: "景点",
    es: "atracciones",
    fr: "attractions"
  },
  currency_converter: {
    key: "currency_converter",
    en: "Currency Converter",
    vi: "Chuyển Đổi Tiền Tệ",
    zh: "货币转换器",
    es: "Conversor de Moneda",
    fr: "Convertisseur de Devise"
  },
  vietnamese_cuisine: {
    key: "vietnamese_cuisine",
    en: "Vietnamese Cuisine",
    vi: "Ẩm Thực Việt Nam",
    zh: "越南料理",
    es: "Cocina Vietnamita",
    fr: "Cuisine Vietnamienne"
  },
  street_food: {
    key: "street_food",
    en: "Street Food Must-Try",
    vi: "Ẩm Thực Đường Phố Phải Thử",
    zh: "必尝街头美食",
    es: "Comida Callejera Imperdible",
    fr: "Street Food à Essayer"
  },
  top_restaurants: {
    key: "top_restaurants",
    en: "Top Restaurants",
    vi: "Nhà Hàng Hàng Đầu",
    zh: "顶级餐厅",
    es: "Mejores Restaurantes",
    fr: "Meilleurs Restaurants"
  },
  transportation_options: {
    key: "transportation_options",
    en: "Transportation Options",
    vi: "Phương Tiện Giao Thông",
    zh: "交通选择",
    es: "Opciones de Transporte",
    fr: "Options de Transport"
  },
  popular_routes: {
    key: "popular_routes",
    en: "Popular Routes",
    vi: "Tuyến Đường Phổ Biến",
    zh: "热门路线",
    es: "Rutas Populares",
    fr: "Routes Populaires"
  },
  travel_itinerary: {
    key: "travel_itinerary",
    en: "Travel Itinerary",
    vi: "Lịch Trình Du Lịch",
    zh: "旅行行程",
    es: "Itinerario de Viaje",
    fr: "Itinéraire de Voyage"
  },
  my_vietnam_photos: {
    key: "my_vietnam_photos",
    en: "My Vietnam Photos",
    vi: "Hình Ảnh Việt Nam Của Tôi",
    zh: "我的越南照片",
    es: "Mis Fotos de Vietnam",
    fr: "Mes Photos du Vietnam"
  },
  upload_photo: {
    key: "upload_photo",
    en: "Upload your travel memories",
    vi: "Tải lên kỷ niệm du lịch",
    zh: "上传您的旅行回忆",
    es: "Sube tus recuerdos de viaje",
    fr: "Téléchargez vos souvenirs de voyage"
  },
  login: {
    key: "login",
    en: "Login",
    vi: "Đăng Nhập",
    zh: "登录",
    es: "Iniciar Sesión",
    fr: "Connexion"
  },

  signup: {
    key: "signup",
    en: "Sign Up",
    vi: "Đăng Ký",
    zh: "注册",
    es: "Registrarse",
    fr: "S'inscrire"
  },
  discover_vietnam: {
    key: "discover_vietnam",
    en: "Discover Vietnam",
    vi: "Khám Phá Việt Nam",
    zh: "探索越南",
    es: "Descubre Vietnam",
    fr: "Découvrez le Vietnam"
  },
  get_started: {
    key: "get_started",
    en: "Get Started",
    vi: "Bắt Đầu",
    zh: "开始",
    es: "Comenzar",
    fr: "Commencer"
  },


  "destinations.search_results": {
    key: "destinations.search_results",
    en: "Search Results",
    vi: "Kết Quả Tìm Kiếm",
    zh: "搜索结果",
    es: "Resultados de Búsqueda",
    fr: "Résultats de Recherche"
  },
  "destinations.explore_badge": {
    key: "destinations.explore_badge",
    en: "Explore",
    vi: "Khám Phá",
    zh: "探索",
    es: "Explorar",
    fr: "Explorer"
  },

  // Saved items functionality
  "saved.title": {
    key: "saved.title",
    en: "Saved Items",
    vi: "Mục Đã Lưu",
    zh: "已保存项目",
    es: "Elementos Guardados",
    fr: "Éléments Sauvegardés"
  },
  "saved.description": {
    key: "saved.description",
    en: "Your favorite destinations, attractions, restaurants, and festivals",
    vi: "Điểm đến, điểm tham quan, nhà hàng và lễ hội yêu thích của bạn",
    zh: "您最喜欢的目的地、景点、餐厅和节日",
    es: "Tus destinos, atracciones, restaurantes y festivales favoritos",
    fr: "Vos destinations, attractions, restaurants et festivals préférés"
  },
  "saved.empty_title": {
    key: "saved.empty_title",
    en: "No saved items yet",
    vi: "Chưa có mục nào được lưu",
    zh: "尚无保存的项目",
    es: "Aún no hay elementos guardados",
    fr: "Aucun élément sauvegardé pour le moment"
  },
  "saved.empty_description": {
    key: "saved.empty_description",
    en: "Start exploring and save your favorite places and experiences",
    vi: "Bắt đầu khám phá và lưu những địa điểm và trải nghiệm yêu thích",
    zh: "开始探索并保存您最喜欢的地方和体验",
    es: "Comienza a explorar y guarda tus lugares y experiencias favoritas",
    fr: "Commencez à explorer et sauvegardez vos lieux et expériences préférés"
  },
  "saved.explore_button": {
    key: "saved.explore_button",
    en: "Explore Vietnam",
    vi: "Khám Phá Việt Nam",
    zh: "探索越南",
    es: "Explorar Vietnam",
    fr: "Explorer le Vietnam"
  },
  "saved.saved_on": {
    key: "saved.saved_on",
    en: "Saved on",
    vi: "Đã lưu vào",
    zh: "保存于",
    es: "Guardado en",
    fr: "Sauvegardé le"
  },
  "saved.view": {
    key: "saved.view",
    en: "View",
    vi: "Xem",
    zh: "查看",
    es: "Ver",
    fr: "Voir"
  },
  "saved.remove": {
    key: "saved.remove",
    en: "Remove from saved",
    vi: "Xóa khỏi danh sách đã lưu",
    zh: "从已保存中移除",
    es: "Eliminar de guardados",
    fr: "Supprimer des sauvegardés"
  },
  "saved.removed": {
    key: "saved.removed",
    en: "Removed",
    vi: "Đã Xóa",
    zh: "已移除",
    es: "Eliminado",
    fr: "Supprimé"
  },
  "saved.item_removed": {
    key: "saved.item_removed",
    en: "Item has been removed from your saved items",
    vi: "Mục đã được xóa khỏi danh sách đã lưu",
    zh: "项目已从您的已保存项目中移除",
    es: "El elemento ha sido eliminado de tus guardados",
    fr: "L'élément a été supprimé de vos sauvegardés"
  },
  "saved.remove_error": {
    key: "saved.remove_error",
    en: "Failed to remove item. Please try again.",
    vi: "Không thể xóa mục. Vui lòng thử lại.",
    zh: "移除项目失败。请重试。",
    es: "Error al eliminar el elemento. Inténtalo de nuevo.",
    fr: "Impossible de supprimer l'élément. Veuillez réessayer."
  },
  attraction: {
    key: "attraction",
    en: "Attraction",
    vi: "Điểm Tham Quan",
    zh: "景点",
    es: "Atracción",
    fr: "Attraction"
  },
  restaurant: {
    key: "restaurant",
    en: "Restaurant",
    vi: "Nhà Hàng",
    zh: "餐厅",
    es: "Restaurante",
    fr: "Restaurant"
  },
  festival: {
    key: "festival",
    en: "Festival",
    vi: "Lễ Hội",
    zh: "节日",
    es: "Festival",
    fr: "Festival"
  },

  // Food categories
  "food.category.vietnamese": {
    key: "food.category.vietnamese",
    en: "Vietnamese",
    vi: "Việt Nam",
    zh: "越南",
    es: "Vietnamita",
    fr: "Vietnamien"
  },

  // Festival categories
  "festival.category.traditional": {
    key: "festival.category.traditional",
    en: "Traditional",
    vi: "Truyền Thống",
    zh: "传统",
    es: "Tradicional",
    fr: "Traditionnel"
  },

  // Admin Panel
  "admin.back_to_dashboard": {
    key: "admin.back_to_dashboard",
    en: "Back to Dashboard",
    vi: "Quay Về Bảng Điều Khiển",
    zh: "返回仪表板",
    es: "Volver al Panel",
    fr: "Retour au Tableau de Bord"
  },

  // Restaurant Categories
  "restaurant.category.street_food": {
    key: "restaurant.category.street_food",
    en: "Street Food",
    vi: "Ẩm Thực Đường Phố",
    zh: "街头美食",
    es: "Comida Callejera",
    fr: "Street Food"
  },
  "restaurant.category.fine_dining": {
    key: "restaurant.category.fine_dining",
    en: "Fine Dining",
    vi: "Nhà Hàng Cao Cấp",
    zh: "高级餐厅",
    es: "Alta Cocina",
    fr: "Gastronomie"
  },
  "restaurant.category.traditional": {
    key: "restaurant.category.traditional",
    en: "Traditional",
    vi: "Truyền Thống",
    zh: "传统",
    es: "Tradicional",
    fr: "Traditionnel"
  },
  "restaurant.category.international": {
    key: "restaurant.category.international",
    en: "International",
    vi: "Quốc Tế",
    zh: "国际",
    es: "Internacional",
    fr: "International"
  },
  "restaurant.category.cafe": {
    key: "restaurant.category.cafe",
    en: "Cafe",
    vi: "Quán Cà Phê",
    zh: "咖啡厅",
    es: "Café",
    fr: "Café"
  },

  // Food Tab Headers
  "food.top_restaurants": {
    key: "food.top_restaurants",
    en: "Top Restaurants",
    vi: "Nhà Hàng Hàng Đầu",
    zh: "顶级餐厅",
    es: "Mejores Restaurantes",
    fr: "Meilleurs Restaurants"
  },
  "food.dining_culture": {
    key: "food.dining_culture",
    en: "🍽️ Dining Culture",
    vi: "🍽️ Văn Hóa Ẩm Thực",
    zh: "🍽️ 餐饮文化",
    es: "🍽️ Cultura Gastronómica",
    fr: "🍽️ Culture Culinaire"
  },

  // Dining Culture Tips
  "food.street_food_etiquette": {
    key: "food.street_food_etiquette",
    en: "Street Food Etiquette",
    vi: "Phép Lịch Sự Ăn Đường Phố",
    zh: "街头美食礼仪",
    es: "Etiqueta de Comida Callejera",
    fr: "Étiquette Street Food"
  },
  "food.street_food_tip": {
    key: "food.street_food_tip",
    en: "Sit on low plastic stools and eat quickly. It's normal to share tables with strangers.",
    vi: "Ngồi trên ghế nhựa thấp và ăn nhanh. Bình thường khi chia sẻ bàn với người lạ.",
    zh: "坐在低矮的塑料凳上快速用餐。与陌生人共桌是正常的。",
    es: "Siéntate en taburetes de plástico bajos y come rápido. Es normal compartir mesa con extraños.",
    fr: "Asseyez-vous sur des tabourets en plastique bas et mangez rapidement. Il est normal de partager des tables avec des inconnus."
  },
  "food.chopstick_tips": {
    key: "food.chopstick_tips",
    en: "Chopstick Tips",
    vi: "Mẹo Dùng Đũa",
    zh: "筷子技巧",
    es: "Consejos para Palillos",
    fr: "Conseils pour Baguettes"
  },
  "food.chopstick_tip": {
    key: "food.chopstick_tip",
    en: "Never stick chopsticks upright in rice. Use spoon and chopsticks together for soup dishes.",
    vi: "Không bao giờ cắm đũa thẳng đứng vào cơm. Dùng thìa và đũa cùng nhau cho món súp.",
    zh: "永远不要将筷子直立插在米饭中。汤类菜肴要同时使用勺子和筷子。",
    es: "Nunca claves los palillos verticalmente en el arroz. Usa cuchara y palillos juntos para platos de sopa.",
    fr: "Ne jamais planter les baguettes droites dans le riz. Utilisez cuillère et baguettes ensemble pour les soupes."
  },
  "food.payment": {
    key: "food.payment",
    en: "Payment",
    vi: "Thanh Toán",
    zh: "付款",
    es: "Pago",
    fr: "Paiement"
  },
  "food.payment_tip": {
    key: "food.payment_tip",
    en: "Many street food vendors only accept cash. Tipping is not required but appreciated.",
    vi: "Nhiều quầy đường phố chỉ nhận tiền mặt. Không bắt buộc boa nhưng được đánh giá cao.",
    zh: "许多街头小贩只接受现金。小费不是必需的，但受到赞赏。",
    es: "Muchos vendedores callejeros solo aceptan efectivo. Las propinas no son obligatorias pero se agradecen.",
    fr: "Beaucoup de vendeurs de rue n'acceptent que les espèces. Le pourboire n'est pas requis mais apprécié."
  },
  "food.best_times": {
    key: "food.best_times",
    en: "Best Times",
    vi: "Thời Gian Tốt Nhất",
    zh: "最佳时间",
    es: "Mejores Horarios",
    fr: "Meilleurs Moments"
  },
  "food.best_times_tip": {
    key: "food.best_times_tip",
    en: "Street food is freshest in morning and evening. Avoid lunch rush for better service.",
    vi: "Thức ăn đường phố tươi nhất vào sáng và tối. Tránh giờ ăn trưa để có dịch vụ tốt hơn.",
    zh: "街头美食在早晨和傍晚最新鲜。避开午餐高峰以获得更好的服务。",
    es: "La comida callejera está más fresca por la mañana y la tarde. Evita la hora del almuerzo para mejor servicio.",
    fr: "La street food est plus fraîche le matin et le soir. Évitez l'heure du déjeuner pour un meilleur service."
  },

  // Admin Section Labels
  "admin.destinations": {
    key: "admin.destinations",
    en: "Destinations",
    vi: "Điểm Đến",
    zh: "目的地",
    es: "Destinos",
    fr: "Destinations"
  },
  "admin.attractions": {
    key: "admin.attractions",
    en: "Attractions",
    vi: "Điểm Tham Quan",
    zh: "景点",
    es: "Atracciones",
    fr: "Attractions"
  },
  "admin.restaurants": {
    key: "admin.restaurants",
    en: "Restaurants",
    vi: "Nhà Hàng",
    zh: "餐厅",
    es: "Restaurantes",
    fr: "Restaurants"
  },
  "admin.festivals": {
    key: "admin.festivals",
    en: "Festivals",
    vi: "Lễ Hội",
    zh: "节庆",
    es: "Festivales",
    fr: "Festivals"
  },
  "admin.transport": {
    key: "admin.transport",
    en: "Transport",
    vi: "Giao Thông",
    zh: "交通",
    es: "Transporte",
    fr: "Transport"
  },
  "admin.translations": {
    key: "admin.translations",
    en: "Translations",
    vi: "Dịch Thuật",
    zh: "翻译",
    es: "Traducciones",
    fr: "Traductions"
  },
  "admin.images": {
    key: "admin.images",
    en: "Images",
    vi: "Hình Ảnh",
    zh: "图片",
    es: "Imágenes",
    fr: "Images"
  },
  "admin.users": {
    key: "admin.users",
    en: "Users",
    vi: "Người Dùng",
    zh: "用户",
    es: "Usuarios",
    fr: "Utilisateurs"
  },

  // Admin Interface Text
  "admin.content_management": {
    key: "admin.content_management",
    en: "Content Management",
    vi: "Quản Lý Nội Dung",
    zh: "内容管理",
    es: "Gestión de Contenido",
    fr: "Gestion de Contenu"
  },
  "admin.select_section": {
    key: "admin.select_section",
    en: "Select a section to manage",
    vi: "Chọn phần để quản lý",
    zh: "选择要管理的部分",
    es: "Selecciona una sección para gestionar",
    fr: "Sélectionnez une section à gérer"
  },
  "admin.error_occurred": {
    key: "admin.error_occurred",
    en: "An error occurred",
    vi: "Đã xảy ra lỗi",
    zh: "发生错误",
    es: "Se produjo un error",
    fr: "Une erreur s'est produite"
  },

  // Common Interface Text
  "common.success": {
    key: "common.success",
    en: "Success",
    vi: "Thành Công",
    zh: "成功",
    es: "Éxito",
    fr: "Succès"
  },
  "common.error": {
    key: "common.error",
    en: "Error",
    vi: "Lỗi",
    zh: "错误",
    es: "Error",
    fr: "Erreur"
  },
  "common.create": {
    key: "common.create",
    en: "Create",
    vi: "Tạo",
    zh: "创建",
    es: "Crear",
    fr: "Créer"
  },
  "common.edit": {
    key: "common.edit",
    en: "Edit",
    vi: "Chỉnh Sửa",
    zh: "编辑",
    es: "Editar",
    fr: "Modifier"
  },
  "common.delete": {
    key: "common.delete",
    en: "Delete",
    vi: "Xóa",
    zh: "删除",
    es: "Eliminar",
    fr: "Supprimer"
  },
  "common.save": {
    key: "common.save",
    en: "Save",
    vi: "Lưu",
    zh: "保存",
    es: "Guardar",
    fr: "Enregistrer"
  },
  "common.cancel": {
    key: "common.cancel",
    en: "Cancel",
    vi: "Hủy",
    zh: "取消",
    es: "Cancelar",
    fr: "Annuler"
  },
  "common.loading": {
    key: "common.loading",
    en: "Loading...",
    vi: "Đang tải...",
    zh: "加载中...",
    es: "Cargando...",
    fr: "Chargement..."
  },
  "common.no_data": {
    key: "common.no_data",
    en: "No data available",
    vi: "Không có dữ liệu",
    zh: "无数据",
    es: "Sin datos",
    fr: "Aucune donnée"
  },

  // Admin Success Messages
  "admin.destination_created": {
    key: "admin.destination_created",
    en: "Destination created successfully",
    vi: "Tạo điểm đến thành công",
    zh: "目的地创建成功",
    es: "Destino creado exitosamente",
    fr: "Destination créée avec succès"
  },
  "admin.attraction_created": {
    key: "admin.attraction_created",
    en: "Attraction created successfully",
    vi: "Tạo điểm tham quan thành công",
    zh: "景点创建成功",
    es: "Atracción creada exitosamente",
    fr: "Attraction créée avec succès"
  },
  "admin.restaurant_created": {
    key: "admin.restaurant_created",
    en: "Restaurant created successfully",
    vi: "Tạo nhà hàng thành công",
    zh: "餐厅创建成功",
    es: "Restaurante creado exitosamente",
    fr: "Restaurant créé avec succès"
  },

  // Payment Modal Text
  "payment.unlock_premium": {
    key: "payment.unlock_premium",
    en: "Unlock Premium Access",
    vi: "Mở Khóa Truy Cập Cao Cấp",
    zh: "解锁高级访问",
    es: "Desbloquear Acceso Premium",
    fr: "Débloquer l'Accès Premium"
  },
  "payment.lifetime_access": {
    key: "payment.lifetime_access",
    en: "Get lifetime access to all features for just $5",
    vi: "Truy cập trọn đời với tất cả tính năng chỉ $5",
    zh: "仅需$5即可获得所有功能的终身访问权",
    es: "Obtén acceso de por vida a todas las funciones por solo $5",
    fr: "Obtenez un accès à vie à toutes les fonctionnalités pour seulement 5$"
  },
  "payment.premium_features": {
    key: "payment.premium_features",
    en: "Premium Features Include:",
    vi: "Tính Năng Cao Cấp Bao Gồm:",
    zh: "高级功能包括：",
    es: "Las Funciones Premium Incluyen:",
    fr: "Les Fonctionnalités Premium Incluent :"
  },
  "payment.complete_guides": {
    key: "payment.complete_guides",
    en: "Complete guides for 16 Vietnam destinations",
    vi: "Hướng dẫn đầy đủ cho 16 điểm đến Việt Nam",
    zh: "16个越南目的地的完整指南",
    es: "Guías completas para 16 destinos de Vietnam",
    fr: "Guides complets pour 16 destinations du Vietnam"
  },
  "payment.personalized_itinerary": {
    key: "payment.personalized_itinerary",
    en: "Personalized itinerary planner with PDF upload",
    vi: "Lập kế hoạch hành trình cá nhân với tải lên PDF",
    zh: "个性化行程规划器，支持PDF上传",
    es: "Planificador de itinerario personalizado con carga de PDF",
    fr: "Planificateur d'itinéraire personnalisé avec téléchargement PDF"
  },
  "payment.photo_album": {
    key: "payment.photo_album",
    en: "Photo album with unlimited uploads",
    vi: "Album ảnh với tải lên không giới hạn",
    zh: "无限上传的相册",
    es: "Álbum de fotos con cargas ilimitadas",
    fr: "Album photo avec téléchargements illimités"
  },
  "payment.multi_language": {
    key: "payment.multi_language",
    en: "Multi-language support (EN, VI, ZH)",
    vi: "Hỗ trợ đa ngôn ngữ (EN, VI, ZH)",
    zh: "多语言支持 (EN, VI, ZH)",
    es: "Soporte multiidioma (EN, VI, ZH)",
    fr: "Support multilingue (EN, VI, ZH)"
  },
  "payment.seasonal_recommendations": {
    key: "payment.seasonal_recommendations",
    en: "Seasonal travel recommendations",
    vi: "Khuyến nghị du lịch theo mùa",
    zh: "季节性旅行推荐",
    es: "Recomendaciones de viaje estacionales",
    fr: "Recommandations de voyage saisonnières"
  },
  "payment.premium_guides": {
    key: "payment.premium_guides",
    en: "Premium restaurant and transport guides",
    vi: "Hướng dẫn nhà hàng và giao thông cao cấp",
    zh: "高级餐厅和交通指南",
    es: "Guías premium de restaurantes y transporte",
    fr: "Guides premium de restaurants et transport"
  },
  "payment.upgrade_now": {
    key: "payment.upgrade_now",
    en: "Upgrade Now - $5",
    vi: "Nâng Cấp Ngay - $5",
    zh: "立即升级 - $5",
    es: "Actualizar Ahora - $5",
    fr: "Mettre à Niveau Maintenant - 5$"
  },
  "payment.maybe_later": {
    key: "payment.maybe_later",
    en: "Maybe Later",
    vi: "Để Sau",
    zh: "稍后再说",
    es: "Tal Vez Más Tarde",
    fr: "Peut-être Plus Tard"
  },
  "payment.pay_lifetime": {
    key: "payment.pay_lifetime",
    en: "Pay $5.00 - Lifetime Access",
    vi: "Thanh Toán $5.00 - Truy Cập Trọn Đời",
    zh: "支付 $5.00 - 终身访问",
    es: "Pagar $5.00 - Acceso de Por Vida",
    fr: "Payer 5,00$ - Accès à Vie"
  },
  "payment.secure_payment": {
    key: "payment.secure_payment",
    en: "Secure payment powered by Stripe. One-time payment, lifetime access.",
    vi: "Thanh toán an toàn bởi Stripe. Thanh toán một lần, truy cập trọn đời.",
    zh: "由Stripe提供的安全支付。一次付费，终身访问。",
    es: "Pago seguro con tecnología de Stripe. Pago único, acceso de por vida.",
    fr: "Paiement sécurisé par Stripe. Paiement unique, accès à vie."
  },

  // Travel Period Translations
  "travel.your_travel_period": {
    key: "travel.your_travel_period",
    en: "Your Travel Period",
    vi: "Thời Gian Du Lịch Của Bạn",
    zh: "您的旅行期间",
    es: "Tu Período de Viaje",
    fr: "Votre Période de Voyage"
  },
  "travel.start_date": {
    key: "travel.start_date",
    en: "Start Date",
    vi: "Ngày Bắt Đầu",
    zh: "开始日期",
    es: "Fecha de Inicio",
    fr: "Date de Début"
  },
  "travel.end_date": {
    key: "travel.end_date",
    en: "End Date",
    vi: "Ngày Kết Thúc",
    zh: "结束日期",
    es: "Fecha de Fin",
    fr: "Date de Fin"
  },
  "travel.winter_season": {
    key: "travel.winter_season",
    en: "Winter season - perfect for cool mountain escapes!",
    vi: "Mùa đông - hoàn hảo cho những chuyến đi núi mát mẻ!",
    zh: "冬季 - 完美的清凉山区度假!",
    es: "Temporada de invierno - ¡perfecto para escapadas frescas en las montañas!",
    fr: "Saison d'hiver - parfait pour les escapades fraîches en montagne!"
  },
  "search.destinations": {
    key: "search.destinations",
    en: "Search destinations...",
    vi: "Tìm kiếm điểm đến...",
    zh: "搜索目的地...",
    es: "Buscar destinos...",
    fr: "Rechercher des destinations..."
  },
  "destinations.featured": {
    key: "destinations.featured",
    en: "Featured Destinations",
    vi: "Điểm Đến Nổi Bật",
    zh: "精选目的地",
    es: "Destinos Destacados",
    fr: "Destinations Vedettes"
  },
  "destinations.all": {
    key: "destinations.all",
    en: "All Destinations",
    vi: "Tất Cả Điểm Đến",
    zh: "所有目的地",
    es: "Todos los Destinos",
    fr: "Toutes les Destinations"
  },
  "destinations.featured_badge": {
    key: "destinations.featured_badge",
    en: "Featured",
    vi: "Nổi Bật",
    zh: "精选",
    es: "Destacado",
    fr: "Vedette"
  },
  "common.attractions": {
    key: "common.attractions",
    en: "attractions",
    vi: "điểm tham quan",
    zh: "景点",
    es: "atracciones",
    fr: "attractions"
  },
  admin: {
    key: "admin",
    en: "Admin",
    vi: "Quản Trị",
    zh: "管理员",
    es: "Administrador",
    fr: "Administrateur"
  },
  culture: {
    key: "culture",
    en: "Culture",
    vi: "Văn Hóa",
    zh: "文化",
    es: "Cultura",
    fr: "Culture"
  },
  festivals: {
    key: "festivals",
    en: "Festivals",
    vi: "Lễ Hội",
    zh: "节日",
    es: "Festivales",
    fr: "Festivals"
  },
  save_travel_dates: {
    key: "save_travel_dates",
    en: "Save Travel Dates",
    vi: "Lưu Ngày Du Lịch",
    zh: "保存旅行日期",
    es: "Guardar Fechas de Viaje",
    fr: "Enregistrer les Dates de Voyage"
  },
  saving: {
    key: "saving",
    en: "Saving...",
    vi: "Đang Lưu...",
    zh: "保存中...",
    es: "Guardando...",
    fr: "Enregistrement..."
  },
  // Currency converter
  "currency.converter": {
    key: "currency.converter",
    en: "Currency Converter",
    vi: "Chuyển Đổi Tiền Tệ",
    zh: "货币转换器",
    es: "Convertidor de Moneda",
    fr: "Convertisseur de Devises"
  },
  "currency.updated": {
    key: "currency.updated",
    en: "Updated",
    vi: "Đã Cập Nhật",
    zh: "已更新",
    es: "Actualizado",
    fr: "Mis à jour"
  },
  "currency.exchange_rates": {
    key: "currency.exchange_rates",
    en: "Exchange rates from European Central Bank & Bank of Vietnam",
    vi: "Tỷ giá hối đoái từ Ngân hàng Trung ương Châu Âu & Ngân hàng Nhà nước Việt Nam",
    zh: "汇率来自欧洲央行和越南国家银行",
    es: "Tipos de cambio del Banco Central Europeo y Banco de Vietnam",
    fr: "Taux de change de la Banque Centrale Européenne et Banque du Vietnam"
  },
  "currency.from": {
    key: "currency.from",
    en: "From",
    vi: "Từ",
    zh: "从",
    es: "De",
    fr: "De"
  },
  // Restaurant finder
  "restaurants.find_local": {
    key: "restaurants.find_local",
    en: "Find Local Restaurants",
    vi: "Tìm Nhà Hàng Địa Phương",
    zh: "寻找当地餐厅",
    es: "Encuentra Restaurantes Locales",
    fr: "Trouver des Restaurants Locaux"
  },
  "restaurants.google_description": {
    key: "restaurants.google_description",
    en: "Discover authentic Vietnamese restaurants with 4.3+ star ratings using Google Places API.",
    vi: "Khám phá những nhà hàng Việt Nam chính thống với đánh giá 4.3+ sao sử dụng Google Places API.",
    zh: "使用Google Places API发现评分4.3星以上的正宗越南餐厅。",
    es: "Descubre auténticos restaurantes vietnamitas con calificaciones de 4.3+ estrellas usando Google Places API.",
    fr: "Découvrez d'authentiques restaurants vietnamiens avec des notes de 4.3+ étoiles en utilisant l'API Google Places."
  },
  "restaurants.find_top_rated": {
    key: "restaurants.find_top_rated",
    en: "Find Top-Rated Restaurants",
    vi: "Tìm Nhà Hàng Được Đánh Giá Cao",
    zh: "寻找顶级餐厅",
    es: "Encuentra Restaurantes Mejor Calificados",
    fr: "Trouver les Restaurants les Mieux Notés"
  },
  "restaurants.open_maps": {
    key: "restaurants.open_maps",
    en: "Open Maps",
    vi: "Mở Bản Đồ",
    zh: "打开地图",
    es: "Abrir Mapas",
    fr: "Ouvrir les Cartes"
  },
  "restaurants.maps": {
    key: "restaurants.maps",
    en: "Maps",
    vi: "Bản Đồ",
    zh: "地图",
    es: "Mapas",
    fr: "Cartes"
  },
  "restaurants.top_rated_found": {
    key: "restaurants.top_rated_found",
    en: "Top-Rated Restaurants Found",
    vi: "Đã Tìm Thấy Nhà Hàng Được Đánh Giá Cao",
    zh: "找到顶级餐厅",
    es: "Restaurantes Mejor Calificados Encontrados",
    fr: "Restaurants les Mieux Notés Trouvés"
  },
  "restaurants.view": {
    key: "restaurants.view",
    en: "View",
    vi: "Xem",
    zh: "查看",
    es: "Ver",
    fr: "Voir"
  },
  "restaurants.view_all_in_maps": {
    key: "restaurants.view_all_in_maps",
    en: "View All in Maps",
    vi: "Xem Tất Cả Trong Bản Đồ",
    zh: "在地图中查看全部",
    es: "Ver Todo en Mapas",
    fr: "Voir Tout sur les Cartes"
  },
  "restaurants.no_results": {
    key: "restaurants.no_results",
    en: "No restaurants found. Try searching manually.",
    vi: "Không tìm thấy nhà hàng nào. Hãy thử tìm kiếm thủ công.",
    zh: "未找到餐厅。请尝试手动搜索。",
    es: "No se encontraron restaurantes. Intenta buscar manualmente.",
    fr: "Aucun restaurant trouvé. Essayez de rechercher manuellement."
  },
  "restaurants.search_manually": {
    key: "restaurants.search_manually",
    en: "Search Manually",
    vi: "Tìm Kiếm Thủ Công",
    zh: "手动搜索",
    es: "Buscar Manualmente",
    fr: "Rechercher Manuellement"
  },
  "restaurants.search_error": {
    key: "restaurants.search_error",
    en: "Failed to load restaurants. Please try again.",
    vi: "Không thể tải nhà hàng. Vui lòng thử lại.",
    zh: "无法加载餐厅。请重试。",
    es: "No se pudieron cargar los restaurantes. Inténtalo de nuevo.",
    fr: "Impossible de charger les restaurants. Veuillez réessayer."
  },
  "restaurants.open_now": {
    key: "restaurants.open_now",
    en: "Open Now",
    vi: "Đang Mở Cửa",
    zh: "营业中",
    es: "Abierto Ahora",
    fr: "Ouvert Maintenant"
  },
  "restaurants.closed": {
    key: "restaurants.closed",
    en: "Closed",
    vi: "Đã Đóng Cửa",
    zh: "已关闭",
    es: "Cerrado",
    fr: "Fermé"
  },
  // Photos tab
  "photos.my_vietnam_photos": {
    key: "photos.my_vietnam_photos",
    en: "My Vietnam Photos",
    vi: "Ảnh Việt Nam Của Tôi",
    zh: "我的越南照片",
    es: "Mis Fotos de Vietnam",
    fr: "Mes Photos du Vietnam"
  },
  "photos.add": {
    key: "photos.add",
    en: "Add",
    vi: "Thêm",
    zh: "添加",
    es: "Agregar",
    fr: "Ajouter"
  },
  "photos.upload_photos": {
    key: "photos.upload_photos",
    en: "Upload Photos",
    vi: "Tải Lên Ảnh",
    zh: "上传照片",
    es: "Subir Fotos",
    fr: "Télécharger des Photos"
  },
  "photos.caption_optional": {
    key: "photos.caption_optional",
    en: "Caption (optional)",
    vi: "Chú Thích (tùy chọn)",
    zh: "标题（可选）",
    es: "Leyenda (opcional)",
    fr: "Légende (optionnel)"
  },
  "photos.describe_photo": {
    key: "photos.describe_photo",
    en: "Describe your photo...",
    vi: "Mô tả ảnh của bạn...",
    zh: "描述你的照片...",
    es: "Describe tu foto...",
    fr: "Décris ta photo..."
  },
  "photos.select_photos": {
    key: "photos.select_photos",
    en: "Select Photos",
    vi: "Chọn Ảnh",
    zh: "选择照片",
    es: "Seleccionar Fotos",
    fr: "Sélectionner des Photos"
  },
  featured_destinations: {
    key: "featured_destinations",
    en: "Featured Destinations",
    vi: "Điểm Đến Nổi Bật",
    zh: "精选目的地",
    es: "Destinos Destacados",
    fr: "Destinations Vedettes"
  },
  ready_to_explore: {
    key: "ready_to_explore",
    en: "Ready to Explore Vietnam?",
    vi: "Sẵn Sàng Khám Phá Việt Nam?",
    zh: "准备探索越南了吗？",
    es: "¿Listo para Explorar Vietnam?",
    fr: "Prêt à Explorer le Vietnam ?"
  },
  lifetime_access: {
    key: "lifetime_access",
    en: "Get Started - $5 Lifetime Access",
    vi: "Bắt Đầu - $5 Truy Cập Trọn Đời",
    zh: "开始 - $5 终身访问",
    es: "Comenzar - Acceso de por Vida $5",
    fr: "Commencer - Accès à Vie 5$"
  },
  what_youll_get: {
    key: "what_youll_get",
    en: "What you'll get:",
    vi: "Bạn sẽ nhận được:",
    zh: "您将获得：",
    es: "Lo que obtendrás:",
    fr: "Ce que vous obtiendrez :"
  },
  detailed_guides: {
    key: "detailed_guides",
    en: "Detailed guides for 16 major destinations",
    vi: "Hướng dẫn chi tiết cho 16 điểm đến chính",
    zh: "16个主要目的地的详细指南",
    es: "Guías detalladas para 16 destinos principales",
    fr: "Guides détaillés pour 16 destinations principales"
  },
  multilingual_support: {
    key: "multilingual_support",
    en: "Multi-language support (5 languages)",
    vi: "Hỗ trợ đa ngôn ngữ (5 ngôn ngữ)",
    zh: "多语言支持（5种语言）",
    es: "Soporte multiidioma (5 idiomas)",
    fr: "Support multilingue (5 langues)"
  },
  personalized_recommendations: {
    key: "personalized_recommendations",
    en: "Personalized travel period recommendations",
    vi: "Đề xuất thời gian du lịch cá nhân hóa",
    zh: "个性化旅行时期推荐",
    es: "Recomendaciones personalizadas de período de viaje",
    fr: "Recommandations personnalisées de période de voyage"
  },
  offline_premium: {
    key: "offline_premium",
    en: "Offline access and premium features",
    vi: "Truy cập ngoại tuyến và tính năng cao cấp",
    zh: "离线访问和高级功能",
    es: "Acceso sin conexión y características premium",
    fr: "Accès hors ligne et fonctionnalités premium"
  },
  join_travelers: {
    key: "join_travelers",
    en: "Join thousands of travelers who trust our comprehensive guide for their Vietnam adventures.",
    vi: "Tham gia cùng hàng nghìn du khách tin tưởng hướng dẫn toàn diện của chúng tôi cho cuộc phiêu lưu Việt Nam.",
    zh: "加入数千名信任我们全面指南的旅行者，开始您的越南冒险。",
    es: "Únete a miles de viajeros que confían en nuestra guía completa para sus aventuras en Vietnam.",
    fr: "Rejoignez des milliers de voyageurs qui font confiance à notre guide complet pour leurs aventures au Vietnam."
  },
  sixteen_destinations: {
    key: "sixteen_destinations",
    en: "16 Destinations",
    vi: "16 Điểm Đến",
    zh: "16个目的地",
    es: "16 Destinos",
    fr: "16 Destinations"
  },
  ho_chi_minh_hanoi: {
    key: "ho_chi_minh_hanoi",
    en: "Ho Chi Minh City, Hanoi, Halong Bay & more",
    vi: "TP. Hồ Chí Minh, Hà Nội, Vịnh Hạ Long & hơn thế nữa",
    zh: "胡志明市、河内、下龙湾等",
    es: "Ciudad Ho Chi Minh, Hanoi, Bahía de Halong y más",
    fr: "Hô Chi Minh-Ville, Hanoi, Baie d'Ha Long et plus"
  },
  smart_planning: {
    key: "smart_planning",
    en: "Smart Planning",
    vi: "Lập Kế Hoạch Thông Minh",
    zh: "智能规划",
    es: "Planificación Inteligente",
    fr: "Planification Intelligente"
  },
  seasonal_recommendations: {
    key: "seasonal_recommendations",
    en: "Seasonal recommendations & itineraries",
    vi: "Đề xuất theo mùa & lịch trình",
    zh: "季节性推荐和行程",
    es: "Recomendaciones estacionales e itinerarios",
    fr: "Recommandations saisonnières et itinéraires"
  },
  local_cuisine: {
    key: "local_cuisine",
    en: "Local Cuisine",
    vi: "Ẩm Thực Địa Phương",
    zh: "当地美食",
    es: "Cocina Local",
    fr: "Cuisine Locale"
  },
  authentic_restaurants: {
    key: "authentic_restaurants",
    en: "Authentic restaurants & street food",
    vi: "Nhà hàng chính thống & ẩm thực đường phố",
    zh: "正宗餐厅和街头美食",
    es: "Restaurantes auténticos y comida callejera",
    fr: "Restaurants authentiques et street food"
  },
  transport_guide: {
    key: "transport_guide",
    en: "Transport Guide",
    vi: "Hướng Dẫn Giao Thông",
    zh: "交通指南",
    es: "Guía de Transporte",
    fr: "Guide de Transport"
  },
  transport_options: {
    key: "transport_options",
    en: "Taxis, buses, motorbikes & more",
    vi: "Taxi, xe buýt, xe máy & hơn thế nữa",
    zh: "出租车、公交车、摩托车等",
    es: "Taxis, autobuses, motocicletas y más",
    fr: "Taxis, bus, motos et plus"
  },
  economic_center: {
    key: "economic_center",
    en: "Vietnam's economic center",
    vi: "Trung tâm kinh tế Việt Nam",
    zh: "越南的经济中心",
    es: "Centro económico de Vietnam",
    fr: "Centre économique du Vietnam"
  },
  unesco_heritage: {
    key: "unesco_heritage",
    en: "UNESCO World Heritage site",
    vi: "Di sản thế giới UNESCO",
    zh: "联合国教科文组织世界遗产",
    es: "Sitio Patrimonio Mundial UNESCO",
    fr: "Site du patrimoine mondial UNESCO"
  },
  premium: {
    key: "premium",
    en: "Premium",
    vi: "Cao Cấp",
    zh: "高级",
    es: "Premium",
    fr: "Premium"
  },
  free: {
    key: "free",
    en: "Free",
    vi: "Miễn Phí",
    zh: "免费",
    es: "Gratis",
    fr: "Gratuit"
  },
  logout: {
    key: "logout",
    en: "Sign Out",
    vi: "Đăng Xuất",
    zh: "登出",
    es: "Cerrar Sesión",
    fr: "Se Déconnecter"
  },
  error: {
    key: "error",
    en: "Error",
    vi: "Lỗi",
    zh: "错误",
    es: "Error",
    fr: "Erreur"
  },
  failed_sign_out: {
    key: "failed_sign_out",
    en: "Failed to sign out",
    vi: "Không thể đăng xuất",
    zh: "登出失败",
    es: "Error al cerrar sesión",
    fr: "Échec de la déconnexion"
  },
  signed_out: {
    key: "signed_out",
    en: "Signed out",
    vi: "Đã Đăng Xuất",
    zh: "已登出",
    es: "Sesión Cerrada",
    fr: "Déconnecté"
  },
  successfully_signed_out: {
    key: "successfully_signed_out",
    en: "You have been successfully signed out",
    vi: "Bạn đã đăng xuất thành công",
    zh: "您已成功登出",
    es: "Ha cerrado sesión exitosamente",
    fr: "Vous avez été déconnecté avec succès"
  },


};

export type Language = 'en' | 'vi' | 'zh' | 'es' | 'fr';

export class TranslationService {
  private currentLanguage: Language = 'en';
  private translations: Record<string, Translation> = baseTranslations;

  setLanguage(language: Language) {
    this.currentLanguage = language;
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage;
  }

  translate(key: string): string {
    const translation = this.translations[key];
    if (!translation) {
      console.warn(`Translation not found for key: ${key}`);
      return key;
    }
    return translation[this.currentLanguage] || translation.en || key;
  }

  addTranslations(newTranslations: Record<string, Translation>) {
    this.translations = { ...this.translations, ...newTranslations };
  }

  getAllTranslations(): Record<string, Translation> {
    return this.translations;
  }
}

// Global translation service instance
export const translationService = new TranslationService();

// React hook for translations
export function useTranslation() {
  const t = (key: string) => translationService.translate(key);
  const setLanguage = (language: Language) => translationService.setLanguage(language);
  const currentLanguage = translationService.getCurrentLanguage();

  return {
    t,
    setLanguage,
    currentLanguage,
  };
}
