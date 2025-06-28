import { translationService } from './translationSystem';

// Database content translation mappings
const databaseTranslations = {
  // Destinations
  "Ho Chi Minh City": {
    en: "Ho Chi Minh City",
    vi: "Thành phố Hồ Chí Minh",
    zh: "胡志明市",
    es: "Ciudad Ho Chi Minh",
    fr: "Hô-Chi-Minh-Ville"
  },
  "Hanoi": {
    en: "Hanoi",
    vi: "Hà Nội",
    zh: "河内",
    es: "Hanói",
    fr: "Hanoï"
  },
  "Hạ Long Bay": {
    en: "Ha Long Bay",
    vi: "Vịnh Hạ Long",
    zh: "下龙湾",
    es: "Bahía de Ha Long",
    fr: "Baie d'Ha Long"
  },
  "Hoi An": {
    en: "Hoi An",
    vi: "Hội An",
    zh: "会安",
    es: "Hoi An",
    fr: "Hoi An"
  },
  "Sapa": {
    en: "Sapa",
    vi: "Sa Pa",
    zh: "萨帕",
    es: "Sapa",
    fr: "Sapa"
  },
  "Da Nang": {
    en: "Da Nang",
    vi: "Đà Nẵng",
    zh: "岘港",
    es: "Da Nang",
    fr: "Da Nang"
  },
  "Hue": {
    en: "Hue",
    vi: "Huế",
    zh: "顺化",
    es: "Hue",
    fr: "Hué"
  },
  "Phu Quoc": {
    en: "Phu Quoc",
    vi: "Phú Quốc",
    zh: "富国岛",
    es: "Phu Quoc",
    fr: "Phu Quoc"
  },
  "Nha Trang": {
    en: "Nha Trang",
    vi: "Nha Trang",
    zh: "芽庄",
    es: "Nha Trang",
    fr: "Nha Trang"
  },
  "Dalat": {
    en: "Dalat",
    vi: "Đà Lạt",
    zh: "大叻",
    es: "Dalat",
    fr: "Dalat"
  },
  "Can Tho": {
    en: "Can Tho",
    vi: "Cần Thơ",
    zh: "芹苴",
    es: "Can Tho",
    fr: "Can Tho"
  },
  "Vung Tau": {
    en: "Vung Tau",
    vi: "Vũng Tàu",
    zh: "头顿",
    es: "Vung Tau",
    fr: "Vung Tau"
  },
  "My Tho": {
    en: "My Tho",
    vi: "Mỹ Tho",
    zh: "美拖",
    es: "My Tho",
    fr: "My Tho"
  },
  "Mui Ne": {
    en: "Mui Ne",
    vi: "Mũi Né",
    zh: "美奈",
    es: "Mui Ne",
    fr: "Mui Ne"
  },
  "Con Dao": {
    en: "Con Dao",
    vi: "Côn Đảo",
    zh: "昆岛",
    es: "Con Dao",
    fr: "Con Dao"
  },
  "Ha Giang": {
    en: "Ha Giang",
    vi: "Hà Giang",
    zh: "河江",
    es: "Ha Giang",
    fr: "Ha Giang"
  },

  // Festival Names
  "Tet Nguyen Dan": {
    en: "Vietnamese New Year (Tet)",
    vi: "Tết Nguyên Đán",
    zh: "越南春节（节）",
    es: "Año Nuevo Vietnamita (Tet)",
    fr: "Nouvel An Vietnamien (Tet)"
  },
  "Hoi An Legendary Night": {
    en: "Hoi An Legendary Night",
    vi: "Đêm Huyền Thoại Hội An",
    zh: "会安传奇之夜",
    es: "Noche Legendaria de Hoi An",
    fr: "Nuit Légendaire de Hoi An"
  },
  "Mid-Autumn Festival": {
    en: "Mid-Autumn Festival",
    vi: "Tết Trung Thu",
    zh: "中秋节",
    es: "Festival de Medio Otoño",
    fr: "Fête de la Mi-Automne"
  },
  "Hue Festival": {
    en: "Hue Festival",
    vi: "Festival Huế",
    zh: "顺化节",
    es: "Festival de Hue",
    fr: "Festival de Hué"
  },
  "Buddha's Birthday": {
    en: "Buddha's Birthday",
    vi: "Phật Đản",
    zh: "佛诞节",
    es: "Cumpleaños de Buda",
    fr: "Anniversaire de Bouddha"
  },
  "Wandering Souls Day": {
    en: "Wandering Souls Day",
    vi: "Vu Lan",
    zh: "盂兰节",
    es: "Día de las Almas Errantes",
    fr: "Jour des Âmes Errantes"
  },

  // Attraction Names
  "War Remnants Museum": {
    en: "War Remnants Museum",
    vi: "Bảo tàng Chứng tích Chiến tranh",
    zh: "战争遗迹博物馆",
    es: "Museo de los Vestigios de Guerra",
    fr: "Musée des Vestiges de Guerre"
  },
  "Ben Thanh Market": {
    en: "Ben Thanh Market",
    vi: "Chợ Bến Thành",
    zh: "边青市场",
    es: "Mercado Ben Thanh",
    fr: "Marché Ben Thanh"
  },
  "Independence Palace": {
    en: "Independence Palace",
    vi: "Dinh Độc Lập",
    zh: "独立宫",
    es: "Palacio de la Independencia",
    fr: "Palais de l'Indépendance"
  },
  "Cu Chi Tunnels": {
    en: "Cu Chi Tunnels",
    vi: "Địa đạo Củ Chi",
    zh: "古芝地道",
    es: "Túneles de Cu Chi",
    fr: "Tunnels de Cu Chi"
  },
  "Notre Dame Cathedral": {
    en: "Notre Dame Cathedral",
    vi: "Nhà thờ Đức Bà",
    zh: "圣母大教堂",
    es: "Catedral de Notre Dame",
    fr: "Cathédrale Notre-Dame"
  },
  "Jade Emperor Pagoda": {
    en: "Jade Emperor Pagoda",
    vi: "Chùa Ngọc Hoàng",
    zh: "玉皇庙",
    es: "Pagoda del Emperador de Jade",
    fr: "Pagode de l'Empereur de Jade"
  },
  "Temple of Literature": {
    en: "Temple of Literature",
    vi: "Văn Miếu",
    zh: "文庙",
    es: "Templo de la Literatura",
    fr: "Temple de la Littérature"
  },
  "Old Quarter": {
    en: "Old Quarter",
    vi: "Phố Cổ",
    zh: "古街区",
    es: "Barrio Antiguo",
    fr: "Vieux Quartier"
  },
  "Hoan Kiem Lake": {
    en: "Hoan Kiem Lake",
    vi: "Hồ Hoàn Kiếm",
    zh: "还剑湖",
    es: "Lago Hoan Kiem",
    fr: "Lac Hoan Kiem"
  },
  "Ho Chi Minh Mausoleum": {
    en: "Ho Chi Minh Mausoleum",
    vi: "Lăng Chủ tịch Hồ Chí Minh",
    zh: "胡志明陵墓",
    es: "Mausoleo de Ho Chi Minh",
    fr: "Mausolée d'Hô Chi Minh"
  },
  "Vietnam Museum of Ethnology": {
    en: "Vietnam Museum of Ethnology",
    vi: "Bảo tàng Dân tộc học Việt Nam",
    zh: "越南民族学博物馆",
    es: "Museo de Etnología de Vietnam",
    fr: "Musée d'Ethnologie du Vietnam"
  },
  "One Pillar Pagoda": {
    en: "One Pillar Pagoda",
    vi: "Chùa Một Cột",
    zh: "一柱庙",
    es: "Pagoda de Un Pilar",
    fr: "Pagode au Pilier Unique"
  },
  "Ha Long Bay Cruise": {
    en: "Ha Long Bay Cruise",
    vi: "Du thuyền Vịnh Hạ Long",
    zh: "下龙湾游轮",
    es: "Crucero por la Bahía de Ha Long",
    fr: "Croisière dans la Baie d'Ha Long"
  },
  "Sung Sot Cave": {
    en: "Sung Sot Cave",
    vi: "Hang Sửng Sốt",
    zh: "惊讶洞",
    es: "Cueva Sung Sot",
    fr: "Grotte Sung Sot"
  },
  "Ti Top Island": {
    en: "Ti Top Island",
    vi: "Đảo Ti Tốp",
    zh: "迪独岛",
    es: "Isla Ti Top",
    fr: "Île Ti Top"
  },
  "Japanese Covered Bridge": {
    en: "Japanese Covered Bridge",
    vi: "Chùa Cầu",
    zh: "日本廊桥",
    es: "Puente Cubierto Japonés",
    fr: "Pont Couvert Japonais"
  },
  "Ancient Town": {
    en: "Ancient Town",
    vi: "Phố Cổ",
    zh: "古镇",
    es: "Ciudad Antigua",
    fr: "Ville Ancienne"
  },
  "An Bang Beach": {
    en: "An Bang Beach",
    vi: "Bãi biển An Bàng",
    zh: "安邦海滩",
    es: "Playa An Bang",
    fr: "Plage An Bang"
  },
  "My Son Sanctuary": {
    en: "My Son Sanctuary",
    vi: "Thánh địa Mỹ Sơn",
    zh: "美山圣地",
    es: "Santuario My Son",
    fr: "Sanctuaire de My Son"
  },

  // Restaurant Categories and Common Terms
  "Vietnamese": {
    en: "Vietnamese",
    vi: "Việt Nam",
    zh: "越南菜",
    es: "Vietnamita",
    fr: "Vietnamien"
  },
  "French": {
    en: "French",
    vi: "Pháp",
    zh: "法国菜",
    es: "Francés",
    fr: "Français"
  },
  "Seafood": {
    en: "Seafood",
    vi: "Hải sản",
    zh: "海鲜",
    es: "Mariscos",
    fr: "Fruits de mer"
  },
  "Fine Dining": {
    en: "Fine Dining",
    vi: "Nhà hàng cao cấp",
    zh: "高级餐厅",
    es: "Alta Cocina",
    fr: "Gastronomie"
  },
  "Street Food": {
    en: "Street Food",
    vi: "Đồ ăn đường phố",
    zh: "街头美食",
    es: "Comida Callejera",
    fr: "Cuisine de rue"
  },
  "Casual Dining": {
    en: "Casual Dining",
    vi: "Nhà hàng bình dân",
    zh: "休闲餐厅",
    es: "Comida Casual",
    fr: "Cuisine décontractée"
  },
  "Upscale": {
    en: "Upscale",
    vi: "Cao cấp",
    zh: "高档",
    es: "De lujo",
    fr: "Haut de gamme"
  },
  "Traditional": {
    en: "Traditional",
    vi: "Truyền thống",
    zh: "传统",
    es: "Tradicional",
    fr: "Traditionnel"
  },
  "Modern": {
    en: "Modern",
    vi: "Hiện đại",
    zh: "现代",
    es: "Moderno",
    fr: "Moderne"
  }
};

// Database translation service
export class DatabaseTranslationService {
  private translations = databaseTranslations;

  translateContent(key: string, language: string = 'en'): string {
    const translation = this.translations[key as keyof typeof this.translations];
    if (translation && translation[language as keyof typeof translation]) {
      return translation[language as keyof typeof translation];
    }
    
    // Fallback to English if translation not found
    if (translation && translation.en) {
      return translation.en;
    }
    
    // Return original key if no translation found
    return key;
  }

  translateDestination(destination: any, language: string = 'en') {
    return {
      ...destination,
      translatedName: this.translateContent(destination.nameKey || destination.name_key, language),
      translatedDescription: destination.descriptionKey ? 
        this.translateContent(destination.descriptionKey, language) : 
        destination.description
    };
  }

  translateAttraction(attraction: any, language: string = 'en') {
    return {
      ...attraction,
      translatedName: this.translateContent(attraction.nameKey || attraction.name_key, language),
      translatedDescription: attraction.descriptionKey ? 
        this.translateContent(attraction.descriptionKey, language) : 
        attraction.description,
      translatedCategory: this.translateContent(attraction.category, language)
    };
  }

  translateFestival(festival: any, language: string = 'en') {
    return {
      ...festival,
      translatedName: this.translateContent(festival.nameKey || festival.name_key, language),
      translatedDescription: festival.descriptionKey ? 
        this.translateContent(festival.descriptionKey, language) : 
        festival.description
    };
  }

  translateRestaurant(restaurant: any, language: string = 'en') {
    return {
      ...restaurant,
      translatedName: this.translateContent(restaurant.nameKey || restaurant.name_key, language),
      translatedDescription: restaurant.descriptionKey ? 
        this.translateContent(restaurant.descriptionKey, language) : 
        restaurant.description,
      translatedCategory: this.translateContent(restaurant.category, language),
      translatedAmbiance: restaurant.ambiance ? 
        this.translateContent(restaurant.ambiance, language) : 
        restaurant.ambiance
    };
  }

  // Batch translation methods
  translateDestinations(destinations: any[], language: string = 'en') {
    return destinations.map(dest => this.translateDestination(dest, language));
  }

  translateAttractions(attractions: any[], language: string = 'en') {
    return attractions.map(attr => this.translateAttraction(attr, language));
  }

  translateFestivals(festivals: any[], language: string = 'en') {
    return festivals.map(fest => this.translateFestival(fest, language));
  }

  translateRestaurants(restaurants: any[], language: string = 'en') {
    return restaurants.map(rest => this.translateRestaurant(rest, language));
  }

  // Get current language from translation system
  getCurrentLanguage(): string {
    return translationService.getCurrentLanguage();
  }

  // Add new translation
  addTranslation(key: string, translations: Record<string, string>) {
    this.translations[key as keyof typeof this.translations] = translations as any;
  }
}

// Global database translation service instance
export const databaseTranslationService = new DatabaseTranslationService();

// React hook for database translations
export function useDatabaseTranslation() {
  const currentLanguage = databaseTranslationService.getCurrentLanguage();
  
  const translateContent = (key: string) => 
    databaseTranslationService.translateContent(key, currentLanguage);
    
  const translateDestination = (destination: any) => 
    databaseTranslationService.translateDestination(destination, currentLanguage);
    
  const translateAttraction = (attraction: any) => 
    databaseTranslationService.translateAttraction(attraction, currentLanguage);
    
  const translateFestival = (festival: any) => 
    databaseTranslationService.translateFestival(festival, currentLanguage);
    
  const translateRestaurant = (restaurant: any) => 
    databaseTranslationService.translateRestaurant(restaurant, currentLanguage);

  return {
    translateContent,
    translateDestination,
    translateAttraction,
    translateFestival,
    translateRestaurant,
    currentLanguage
  };
}