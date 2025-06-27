export interface Translation {
  key: string;
  en: string;
  vi: string;
  zh: string;
}

// Base translations for the app
export const baseTranslations: Record<string, Translation> = {
  app_title: {
    key: "app_title",
    en: "Vietnam Guide",
    vi: "Hướng Dẫn Việt Nam",
    zh: "越南指南"
  },
  welcome: {
    key: "welcome",
    en: "Your Premium Vietnam Travel Companion",
    vi: "Người Bạn Đồng Hành Du Lịch Việt Nam Cao Cấp",
    zh: "您的高级越南旅行伴侣"
  },
  destinations: {
    key: "destinations",
    en: "Destinations",
    vi: "Điểm Đến",
    zh: "目的地"
  },
  calendar: {
    key: "calendar",
    en: "Calendar",
    vi: "Lịch",
    zh: "日历"
  },
  transport: {
    key: "transport",
    en: "Transport",
    vi: "Giao Thông",
    zh: "交通"
  },
  food: {
    key: "food",
    en: "Food",
    vi: "Ẩm Thực",
    zh: "美食"
  },
  photos: {
    key: "photos",
    en: "Photos",
    vi: "Hình Ảnh",
    zh: "照片"
  },
  travel_period: {
    key: "travel_period",
    en: "Your Travel Period",
    vi: "Thời Gian Du Lịch",
    zh: "您的旅行时间"
  },
  start_date: {
    key: "start_date",
    en: "Start Date",
    vi: "Ngày Bắt Đầu",
    zh: "开始日期"
  },
  end_date: {
    key: "end_date",
    en: "End Date",
    vi: "Ngày Kết Thúc",
    zh: "结束日期"
  },
  premium: {
    key: "premium",
    en: "Premium",
    vi: "Cao Cấp",
    zh: "高级"
  },
  free: {
    key: "free",
    en: "Free",
    vi: "Miễn Phí",
    zh: "免费"
  },
  search_destinations: {
    key: "search_destinations",
    en: "Search destinations...",
    vi: "Tìm kiếm điểm đến...",
    zh: "搜索目的地..."
  },
  top_destinations: {
    key: "top_destinations",
    en: "Top Destinations",
    vi: "Điểm Đến Hàng Đầu",
    zh: "热门目的地"
  },
  all_destinations: {
    key: "all_destinations",
    en: "All Destinations",
    vi: "Tất Cả Điểm Đến",
    zh: "所有目的地"
  },
  attractions: {
    key: "attractions",
    en: "attractions",
    vi: "điểm tham quan",
    zh: "景点"
  },
  currency_converter: {
    key: "currency_converter",
    en: "Currency Converter",
    vi: "Chuyển Đổi Tiền Tệ",
    zh: "货币转换器"
  },
  vietnamese_cuisine: {
    key: "vietnamese_cuisine",
    en: "Vietnamese Cuisine",
    vi: "Ẩm Thực Việt Nam",
    zh: "越南料理"
  },
  street_food: {
    key: "street_food",
    en: "Street Food Must-Try",
    vi: "Ẩm Thực Đường Phố Phải Thử",
    zh: "必尝街头美食"
  },
  top_restaurants: {
    key: "top_restaurants",
    en: "Top Restaurants",
    vi: "Nhà Hàng Hàng Đầu",
    zh: "顶级餐厅"
  },
  transportation_options: {
    key: "transportation_options",
    en: "Transportation Options",
    vi: "Phương Tiện Giao Thông",
    zh: "交通选择"
  },
  popular_routes: {
    key: "popular_routes",
    en: "Popular Routes",
    vi: "Tuyến Đường Phổ Biến",
    zh: "热门路线"
  },
  travel_itinerary: {
    key: "travel_itinerary",
    en: "Travel Itinerary",
    vi: "Lịch Trình Du Lịch",
    zh: "旅行行程"
  },
  my_vietnam_photos: {
    key: "my_vietnam_photos",
    en: "My Vietnam Photos",
    vi: "Hình Ảnh Việt Nam Của Tôi",
    zh: "我的越南照片"
  },
  upload_photo: {
    key: "upload_photo",
    en: "Upload your travel memories",
    vi: "Tải lên kỷ niệm du lịch",
    zh: "上传您的旅行回忆"
  }
};

export type Language = 'en' | 'vi' | 'zh';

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
