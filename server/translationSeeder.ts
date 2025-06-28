import { storage } from "./storage";

// Comprehensive translation data for all content in the app
export const translationData = [
  // UI Components
  { key: "app_title", category: "ui", en: "Leo Loves Travel App", vi: "Ứng Dụng Leo Loves Travel", zh: "Leo热爱旅行应用", es: "App Leo Loves Travel", fr: "App Leo Loves Travel" },
  { key: "welcome", category: "ui", en: "Welcome", vi: "Chào Mừng", zh: "欢迎", es: "Bienvenido", fr: "Bienvenue" },
  { key: "discover_vietnam", category: "ui", en: "Discover Vietnam", vi: "Khám Phá Việt Nam", zh: "探索越南", es: "Descubre Vietnam", fr: "Découvrez le Vietnam" },
  { key: "get_started", category: "ui", en: "Get Started", vi: "Bắt Đầu", zh: "开始", es: "Comenzar", fr: "Commencer" },
  { key: "login", category: "ui", en: "Login", vi: "Đăng Nhập", zh: "登录", es: "Iniciar Sesión", fr: "Connexion" },
  { key: "signup", category: "ui", en: "Sign Up", vi: "Đăng Ký", zh: "注册", es: "Registrarse", fr: "S'inscrire" },
  { key: "logout", category: "ui", en: "Sign Out", vi: "Đăng Xuất", zh: "登出", es: "Cerrar Sesión", fr: "Se Déconnecter" },
  { key: "admin", category: "ui", en: "Admin", vi: "Quản Trị", zh: "管理员", es: "Administrador", fr: "Administrateur" },
  { key: "premium", category: "ui", en: "Premium", vi: "Cao Cấp", zh: "高级", es: "Premium", fr: "Premium" },
  { key: "free", category: "ui", en: "Free", vi: "Miễn Phí", zh: "免费", es: "Gratis", fr: "Gratuit" },

  // Navigation
  { key: "destinations", category: "navigation", en: "Destinations", vi: "Điểm Đến", zh: "目的地", es: "Destinos", fr: "Destinations" },
  { key: "food", category: "navigation", en: "Food", vi: "Ẩm Thực", zh: "美食", es: "Comida", fr: "Nourriture" },
  { key: "transport", category: "navigation", en: "Transport", vi: "Giao Thông", zh: "交通", es: "Transporte", fr: "Transport" },
  { key: "culture", category: "navigation", en: "Culture", vi: "Văn Hóa", zh: "文化", es: "Cultura", fr: "Culture" },
  { key: "currency", category: "navigation", en: "Currency", vi: "Tiền Tệ", zh: "货币", es: "Moneda", fr: "Devise" },
  { key: "photos", category: "navigation", en: "Photos", vi: "Hình Ảnh", zh: "照片", es: "Fotos", fr: "Photos" },
  { key: "itinerary", category: "navigation", en: "Itinerary", vi: "Lịch Trình", zh: "行程", es: "Itinerario", fr: "Itinéraire" },

  // Travel Period
  { key: "travel_period", category: "travel", en: "Your Travel Period", vi: "Thời Gian Du Lịch", zh: "您的旅行时间", es: "Tu Período de Viaje", fr: "Votre Période de Voyage" },
  { key: "start_date", category: "travel", en: "Start Date", vi: "Ngày Bắt Đầu", zh: "开始日期", es: "Fecha de Inicio", fr: "Date de Début" },
  { key: "end_date", category: "travel", en: "End Date", vi: "Ngày Kết Thúc", zh: "结束日期", es: "Fecha de Fin", fr: "Date de Fin" },
  { key: "save_dates", category: "travel", en: "Save Dates", vi: "Lưu Ngày", zh: "保存日期", es: "Guardar Fechas", fr: "Enregistrer les Dates" },

  // Destinations Content
  { key: "top_destinations", category: "destinations", en: "Top Destinations", vi: "Điểm Đến Hàng Đầu", zh: "热门目的地", es: "Destinos Principales", fr: "Principales Destinations" },
  { key: "all_destinations", category: "destinations", en: "All Destinations", vi: "Tất Cả Điểm Đến", zh: "所有目的地", es: "Todos los Destinos", fr: "Toutes les Destinations" },
  { key: "featured_destinations", category: "destinations", en: "Featured Destinations", vi: "Điểm Đến Nổi Bật", zh: "精选目的地", es: "Destinos Destacados", fr: "Destinations en Vedette" },
  { key: "search_destinations", category: "destinations", en: "Search destinations...", vi: "Tìm kiếm điểm đến...", zh: "搜索目的地...", es: "Buscar destinos...", fr: "Rechercher des destinations..." },
  { key: "attractions", category: "destinations", en: "Attractions", vi: "Điểm Thu Hút", zh: "景点", es: "Atracciones", fr: "Attractions" },
  { key: "rating", category: "destinations", en: "Rating", vi: "Đánh Giá", zh: "评分", es: "Calificación", fr: "Évaluation" },

  // Food & Restaurants
  { key: "restaurants", category: "food", en: "Restaurants", vi: "Nhà Hàng", zh: "餐厅", es: "Restaurantes", fr: "Restaurants" },
  { key: "street_food", category: "food", en: "Street Food Must-Try", vi: "Ẩm Thực Đường Phố Phải Thử", zh: "必尝街头美食", es: "Comida Callejera Imperdible", fr: "Street Food à Essayer" },
  { key: "top_restaurants", category: "food", en: "Top Restaurants", vi: "Nhà Hàng Hàng Đầu", zh: "顶级餐厅", es: "Mejores Restaurantes", fr: "Meilleurs Restaurants" },
  { key: "vietnamese_cuisine", category: "food", en: "Vietnamese Cuisine", vi: "Ẩm Thực Việt Nam", zh: "越南菜", es: "Cocina Vietnamita", fr: "Cuisine Vietnamienne" },
  { key: "price_range", category: "food", en: "Price Range", vi: "Khoảng Giá", zh: "价格范围", es: "Rango de Precios", fr: "Gamme de Prix" },

  // Transportation
  { key: "transportation_options", category: "transport", en: "Transportation Options", vi: "Phương Tiện Giao Thông", zh: "交通选择", es: "Opciones de Transporte", fr: "Options de Transport" },
  { key: "popular_routes", category: "transport", en: "Popular Routes", vi: "Tuyến Đường Phổ Biến", zh: "热门路线", es: "Rutas Populares", fr: "Routes Populaires" },
  { key: "motorbike", category: "transport", en: "Motorbike", vi: "Xe Máy", zh: "摩托车", es: "Motocicleta", fr: "Moto" },
  { key: "taxi", category: "transport", en: "Taxi", vi: "Taxi", zh: "出租车", es: "Taxi", fr: "Taxi" },
  { key: "bus", category: "transport", en: "Bus", vi: "Xe Buýt", zh: "公交车", es: "Autobús", fr: "Bus" },

  // Culture
  { key: "vietnamese_culture", category: "culture", en: "Vietnamese Culture", vi: "Văn Hóa Việt Nam", zh: "越南文化", es: "Cultura Vietnamita", fr: "Culture Vietnamienne" },
  { key: "festivals", category: "culture", en: "Festivals", vi: "Lễ Hội", zh: "节日", es: "Festivales", fr: "Festivals" },
  { key: "traditions", category: "culture", en: "Traditions", vi: "Truyền Thống", zh: "传统", es: "Tradiciones", fr: "Traditions" },
  { key: "etiquette", category: "culture", en: "Etiquette", vi: "Phép Lịch Sự", zh: "礼仪", es: "Etiqueta", fr: "Étiquette" },

  // User Content
  { key: "my_vietnam_photos", category: "user", en: "My Vietnam Photos", vi: "Ảnh Việt Nam Của Tôi", zh: "我的越南照片", es: "Mis Fotos de Vietnam", fr: "Mes Photos du Vietnam" },
  { key: "travel_itinerary", category: "user", en: "Travel Itinerary", vi: "Lịch Trình Du Lịch", zh: "旅行行程", es: "Itinerario de Viaje", fr: "Itinéraire de Voyage" },
  { key: "upload_photos", category: "user", en: "Upload your travel memories", vi: "Tải lên kỷ niệm du lịch", zh: "上传您的旅行回忆", es: "Sube tus recuerdos de viaje", fr: "Téléchargez vos souvenirs de voyage" },

  // Destination Names
  { key: "ho_chi_minh_city", category: "destinations", en: "Ho Chi Minh City", vi: "Thành phố Hồ Chí Minh", zh: "胡志明市", es: "Ciudad Ho Chi Minh", fr: "Hô-Chi-Minh-Ville" },
  { key: "hanoi", category: "destinations", en: "Hanoi", vi: "Hà Nội", zh: "河内", es: "Hanói", fr: "Hanoï" },
  { key: "ha_long_bay", category: "destinations", en: "Ha Long Bay", vi: "Vịnh Hạ Long", zh: "下龙湾", es: "Bahía de Ha Long", fr: "Baie d'Ha Long" },
  { key: "hoi_an", category: "destinations", en: "Hoi An", vi: "Hội An", zh: "会安", es: "Hoi An", fr: "Hoi An" },
  { key: "sapa", category: "destinations", en: "Sapa", vi: "Sa Pa", zh: "萨帕", es: "Sapa", fr: "Sapa" },
  { key: "da_nang", category: "destinations", en: "Da Nang", vi: "Đà Nẵng", zh: "岘港", es: "Da Nang", fr: "Da Nang" },
  { key: "hue", category: "destinations", en: "Hue", vi: "Huế", zh: "顺化", es: "Hue", fr: "Hué" },

  // Destination Descriptions
  { key: "ho_chi_minh_description", category: "destinations", en: "Vietnam's economic center", vi: "Trung tâm kinh tế Việt Nam", zh: "越南的经济中心", es: "Centro económico de Vietnam", fr: "Centre économique du Vietnam" },
  { key: "hanoi_description", category: "destinations", en: "Vietnam's cultural capital", vi: "Thủ đô văn hóa Việt Nam", zh: "越南的文化首都", es: "Capital cultural de Vietnam", fr: "Capitale culturelle du Vietnam" },
  { key: "ha_long_bay_description", category: "destinations", en: "UNESCO World Heritage site", vi: "Di sản thế giới UNESCO", zh: "联合国教科文组织世界遗产", es: "Sitio Patrimonio Mundial UNESCO", fr: "Site du patrimoine mondial UNESCO" },

  // Common Actions
  { key: "view_details", category: "actions", en: "View Details", vi: "Xem Chi Tiết", zh: "查看详情", es: "Ver Detalles", fr: "Voir les Détails" },
  { key: "book_now", category: "actions", en: "Book Now", vi: "Đặt Ngay", zh: "立即预订", es: "Reservar Ahora", fr: "Réserver Maintenant" },
  { key: "save", category: "actions", en: "Save", vi: "Lưu", zh: "保存", es: "Guardar", fr: "Enregistrer" },
  { key: "cancel", category: "actions", en: "Cancel", vi: "Hủy", zh: "取消", es: "Cancelar", fr: "Annuler" },
  { key: "edit", category: "actions", en: "Edit", vi: "Chỉnh Sửa", zh: "编辑", es: "Editar", fr: "Modifier" },
  { key: "delete", category: "actions", en: "Delete", vi: "Xóa", zh: "删除", es: "Eliminar", fr: "Supprimer" },

  // Status & Messages
  { key: "loading", category: "status", en: "Loading...", vi: "Đang tải...", zh: "加载中...", es: "Cargando...", fr: "Chargement..." },
  { key: "error", category: "status", en: "Error", vi: "Lỗi", zh: "错误", es: "Error", fr: "Erreur" },
  { key: "success", category: "status", en: "Success", vi: "Thành Công", zh: "成功", es: "Éxito", fr: "Succès" },
  { key: "no_data", category: "status", en: "No data available", vi: "Không có dữ liệu", zh: "无数据", es: "No hay datos", fr: "Aucune donnée" },

  // Currency
  { key: "currency_converter", category: "currency", en: "Currency Converter", vi: "Chuyển Đổi Tiền Tệ", zh: "货币转换器", es: "Conversor de Moneda", fr: "Convertisseur de Devises" },
  { key: "exchange_rate", category: "currency", en: "Exchange Rate", vi: "Tỷ Giá Hối Đoái", zh: "汇率", es: "Tipo de Cambio", fr: "Taux de Change" },
  { key: "amount", category: "currency", en: "Amount", vi: "Số Tiền", zh: "金额", es: "Cantidad", fr: "Montant" },

  // Admin Panel
  { key: "admin_panel", category: "admin", en: "Admin Panel", vi: "Bảng Quản Trị", zh: "管理面板", es: "Panel de Administrador", fr: "Panneau d'Administration" },
  { key: "manage_content", category: "admin", en: "Manage Content", vi: "Quản Lý Nội Dung", zh: "管理内容", es: "Gestionar Contenido", fr: "Gérer le Contenu" },
  { key: "user_management", category: "admin", en: "User Management", vi: "Quản Lý Người Dùng", zh: "用户管理", es: "Gestión de Usuarios", fr: "Gestion des Utilisateurs" },
];

export async function seedTranslations() {
  console.log("Seeding translations...");
  
  const languages = ['en', 'vi', 'zh', 'es', 'fr'];
  
  for (const item of translationData) {
    for (const lang of languages) {
      const value = item[lang as keyof typeof item] as string;
      if (value) {
        try {
          await storage.createTranslation(item.key, lang, value, item.category);
        } catch (error) {
          // Translation might already exist, try to update it
          try {
            await storage.updateTranslation(item.key, lang, value);
          } catch (updateError) {
            console.error(`Failed to create/update translation: ${item.key} (${lang})`, updateError);
          }
        }
      }
    }
  }
  
  console.log("Translation seeding completed!");
}