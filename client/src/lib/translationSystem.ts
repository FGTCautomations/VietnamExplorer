import React from "react";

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
    fr: 'À'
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
  }
} as const;

class TranslationService {
  private currentLanguage: Language = 'en';

  constructor() {
    this.initializeLanguage();
  }

  initializeLanguage(): void {
    const savedLanguage = localStorage.getItem('leo-travel-language') as Language;
    if (savedLanguage && ['en', 'vi', 'zh', 'es', 'fr'].includes(savedLanguage)) {
      this.currentLanguage = savedLanguage;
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
}

export const translationService = new TranslationService();

// React hook for translations
export function useTranslation() {
  const [language, setLanguageState] = React.useState<Language>(
    translationService.getCurrentLanguage()
  );

  React.useEffect(() => {
    translationService.initializeLanguage();
    setLanguageState(translationService.getCurrentLanguage());

    const handleLanguageChange = (event: CustomEvent) => {
      setLanguageState(event.detail.language);
    };

    window.addEventListener('languageChange', handleLanguageChange as EventListener);
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange as EventListener);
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