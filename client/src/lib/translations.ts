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
  search_destinations: {
    key: "search_destinations",
    en: "Search destinations...",
    vi: "Tìm kiếm điểm đến...",
    zh: "搜索目的地...",
    es: "Buscar destinos...",
    fr: "Rechercher des destinations..."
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
  logout: {
    key: "logout",
    en: "Logout",
    vi: "Đăng Xuất",
    zh: "退出登录",
    es: "Cerrar Sesión",
    fr: "Déconnexion"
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
  }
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
