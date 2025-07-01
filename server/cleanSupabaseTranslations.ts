import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';

// Create direct Supabase client
const supabaseClient = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false
  }
});

// In-memory cache for translations
const translationCache = new Map<string, Record<string, string>>();

// Complete translation dataset for Leo Loves Travel App
const TRANSLATIONS = {
  en: {
    'nav.destinations': 'Destinations',
    'nav.food': 'Food',
    'nav.calendar': 'Calendar',
    'nav.transport': 'Transport',
    'nav.currency': 'Currency',
    'nav.photos': 'Photos',
    'nav.culture': 'Culture',
    'travel.your_travel_period': 'Your Travel Period',
    'travel.start_date': 'Start Date',
    'travel.end_date': 'End Date',
    'travel.winter_season': 'Winter Season',
    'travel.period.title': 'Travel Period',
    'travel.period.from': 'From',
    'travel.period.to': 'To',
    'travel.period.save': 'Save Travel Dates',
    'travel.select_dates': 'Select Dates',
    'travel.travel_dates': 'Travel Dates',
    'travel.duration': 'Duration',
    'travel.days': 'days',
    'ui.loading': 'Loading...',
    'ui.error': 'Error',
    'ui.save': 'Save',
    'ui.cancel': 'Cancel',
    'ui.edit': 'Edit',
    'ui.delete': 'Delete',
    'food.restaurants': 'Restaurants',
    'food.cuisine': 'Cuisine',
    'food.rating': 'Rating',
    'calendar.festivals': 'Local Festivals',
    'calendar.during.travel': 'During your travel period',
    'currency.converter': 'Currency Converter',
    'currency.amount': 'Amount',
    'photos.upload': 'Upload Photos',
    'photos.gallery': 'Photo Gallery',
    'transport.options': 'Transport Options',
    'culture.guide': 'Cultural Guide',
    'culture.etiquette': 'Local Etiquette',
    'payment.premium': 'Premium Access',
    'payment.price': '$5 Lifetime Access',
    'common.attractions': 'attractions',
    'common.restaurants': 'restaurants',
    'common.festivals': 'festivals'
  },
  vi: {
    'nav.destinations': 'Điểm đến',
    'nav.food': 'Ẩm thực',
    'nav.calendar': 'Lịch trình',
    'nav.transport': 'Giao thông',
    'nav.currency': 'Tiền tệ',
    'nav.photos': 'Ảnh',
    'nav.culture': 'Văn hóa',
    'travel.your_travel_period': 'Thời Gian Du Lịch Của Bạn',
    'travel.start_date': 'Ngày Bắt Đầu',
    'travel.end_date': 'Ngày Kết Thúc',
    'travel.winter_season': 'Mùa Đông',
    'travel.period.title': 'Thời gian du lịch',
    'travel.period.from': 'Từ',
    'travel.period.to': 'Đến',
    'travel.period.save': 'Lưu ngày du lịch',
    'travel.select_dates': 'Chọn Ngày',
    'travel.travel_dates': 'Ngày Du Lịch',
    'travel.duration': 'Thời Gian',
    'travel.days': 'ngày',
    'ui.loading': 'Đang tải...',
    'ui.error': 'Lỗi',
    'ui.save': 'Lưu',
    'ui.cancel': 'Hủy',
    'ui.edit': 'Sửa',
    'ui.delete': 'Xóa',
    'food.restaurants': 'Nhà hàng',
    'food.cuisine': 'Ẩm thực',
    'food.rating': 'Đánh giá',
    'calendar.festivals': 'Lễ hội địa phương',
    'calendar.during.travel': 'Trong thời gian du lịch của bạn',
    'currency.converter': 'Chuyển đổi tiền tệ',
    'currency.amount': 'Số tiền',
    'photos.upload': 'Tải ảnh lên',
    'photos.gallery': 'Thư viện ảnh',
    'transport.options': 'Phương tiện giao thông',
    'culture.guide': 'Hướng dẫn văn hóa',
    'culture.etiquette': 'Phép lịch sự địa phương',
    'payment.premium': 'Truy cập cao cấp',
    'payment.price': 'Truy cập trọn đời $5',
    'common.attractions': 'điểm tham quan',
    'common.restaurants': 'nhà hàng',
    'common.festivals': 'lễ hội'
  },
  zh: {
    'nav.destinations': '目的地',
    'nav.food': '美食',
    'nav.calendar': '日历',
    'nav.transport': '交通',
    'nav.currency': '货币',
    'nav.photos': '照片',
    'nav.culture': '文化',
    'travel.your_travel_period': '您的旅行时间',
    'travel.start_date': '开始日期',
    'travel.end_date': '结束日期',
    'travel.winter_season': '冬季',
    'travel.period.title': '旅行时间',
    'travel.period.from': '从',
    'travel.period.to': '到',
    'travel.period.save': '保存旅行日期',
    'travel.select_dates': '选择日期',
    'travel.travel_dates': '旅行日期',
    'travel.duration': '持续时间',
    'travel.days': '天',
    'ui.loading': '加载中...',
    'ui.error': '错误',
    'ui.save': '保存',
    'ui.cancel': '取消',
    'ui.edit': '编辑',
    'ui.delete': '删除',
    'food.restaurants': '餐厅',
    'food.cuisine': '美食',
    'food.rating': '评分',
    'calendar.festivals': '地方节日',
    'calendar.during.travel': '在您的旅行期间',
    'currency.converter': '货币转换器',
    'currency.amount': '金额',
    'photos.upload': '上传照片',
    'photos.gallery': '照片库',
    'transport.options': '交通选择',
    'culture.guide': '文化指南',
    'culture.etiquette': '当地礼仪',
    'payment.premium': '高级访问',
    'payment.price': '5美元终身访问',
    'common.attractions': '景点',
    'common.restaurants': '餐厅',
    'common.festivals': '节日'
  },
  es: {
    'nav.destinations': 'Destinos',
    'nav.food': 'Comida',
    'nav.calendar': 'Calendario',
    'nav.transport': 'Transporte',
    'nav.currency': 'Moneda',
    'nav.photos': 'Fotos',
    'nav.culture': 'Cultura',
    'travel.your_travel_period': 'Tu Período de Viaje',
    'travel.start_date': 'Fecha de Inicio',
    'travel.end_date': 'Fecha de Fin',
    'travel.winter_season': 'Temporada de Invierno',
    'travel.period.title': 'Período de viaje',
    'travel.period.from': 'Desde',
    'travel.period.to': 'Hasta',
    'travel.period.save': 'Guardar fechas de viaje',
    'travel.select_dates': 'Seleccionar Fechas',
    'travel.travel_dates': 'Fechas de Viaje',
    'travel.duration': 'Duración',
    'travel.days': 'días',
    'ui.loading': 'Cargando...',
    'ui.error': 'Error',
    'ui.save': 'Guardar',
    'ui.cancel': 'Cancelar',
    'ui.edit': 'Editar',
    'ui.delete': 'Eliminar',
    'food.restaurants': 'Restaurantes',
    'food.cuisine': 'Cocina',
    'food.rating': 'Calificación',
    'calendar.festivals': 'Festivales Locales',
    'calendar.during.travel': 'Durante tu período de viaje',
    'currency.converter': 'Convertidor de Moneda',
    'currency.amount': 'Cantidad',
    'photos.upload': 'Subir Fotos',
    'photos.gallery': 'Galería de Fotos',
    'transport.options': 'Opciones de Transporte',
    'culture.guide': 'Guía Cultural',
    'culture.etiquette': 'Etiqueta Local',
    'payment.premium': 'Acceso Premium',
    'payment.price': 'Acceso de por vida $5',
    'common.attractions': 'atracciones',
    'common.restaurants': 'restaurantes',
    'common.festivals': 'festivales'
  },
  fr: {
    'nav.destinations': 'Destinations',
    'nav.food': 'Cuisine',
    'nav.calendar': 'Calendrier',
    'nav.transport': 'Transport',
    'nav.currency': 'Devise',
    'nav.photos': 'Photos',
    'nav.culture': 'Culture',
    'travel.your_travel_period': 'Votre Période de Voyage',
    'travel.start_date': 'Date de Début',
    'travel.end_date': 'Date de Fin',
    'travel.winter_season': 'Saison d\'Hiver',
    'travel.period.title': 'Période de voyage',
    'travel.period.from': 'Du',
    'travel.period.to': 'Au',
    'travel.period.save': 'Sauvegarder les dates de voyage',
    'travel.select_dates': 'Sélectionner les Dates',
    'travel.travel_dates': 'Dates de Voyage',
    'travel.duration': 'Durée',
    'travel.days': 'jours',
    'ui.loading': 'Chargement...',
    'ui.error': 'Erreur',
    'ui.save': 'Enregistrer',
    'ui.cancel': 'Annuler',
    'ui.edit': 'Modifier',
    'ui.delete': 'Supprimer',
    'food.restaurants': 'Restaurants',
    'food.cuisine': 'Cuisine',
    'food.rating': 'Note',
    'calendar.festivals': 'Festivals Locaux',
    'calendar.during.travel': 'Pendant votre période de voyage',
    'currency.converter': 'Convertisseur de Devise',
    'currency.amount': 'Montant',
    'photos.upload': 'Télécharger des Photos',
    'photos.gallery': 'Galerie de Photos',
    'transport.options': 'Options de Transport',
    'culture.guide': 'Guide Culturel',
    'culture.etiquette': 'Étiquette Locale',
    'payment.premium': 'Accès Premium',
    'payment.price': 'Accès à vie 5$',
    'common.attractions': 'attractions',
    'common.restaurants': 'restaurants',
    'common.festivals': 'festivals'
  }
};

export class CleanSupabaseTranslationService {
  async initializeSupabaseTranslations(): Promise<void> {
    try {
      console.log('Creating translations table in Supabase...');
      
      // Create the translations table in Supabase
      const { error: createError } = await supabaseClient.rpc('exec_sql', {
        sql: `
          CREATE TABLE IF NOT EXISTS translations (
            id SERIAL PRIMARY KEY,
            key VARCHAR(255) NOT NULL,
            language VARCHAR(10) NOT NULL,
            value TEXT NOT NULL,
            category VARCHAR(50) DEFAULT 'ui',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(key, language)
          );
          
          CREATE INDEX IF NOT EXISTS idx_translations_key_lang ON translations(key, language);
          CREATE INDEX IF NOT EXISTS idx_translations_language ON translations(language);
        `
      });

      if (createError) {
        console.log('Table creation via RPC failed, using direct insert approach');
      }

      // Populate translations
      await this.populateTranslations();
      
      console.log('Supabase translation system initialized successfully');
    } catch (error) {
      console.error('Error initializing Supabase translations:', error);
      // Continue with fallback approach
    }
  }

  private async populateTranslations(): Promise<void> {
    try {
      console.log('Populating Supabase translations...');
      
      // Convert translations to array format
      const translationRows = [];
      for (const [language, translations] of Object.entries(TRANSLATIONS)) {
        for (const [key, value] of Object.entries(translations)) {
          const category = this.getCategoryFromKey(key);
          translationRows.push({
            key,
            language,
            value,
            category
          });
        }
      }

      // Insert in batches
      const batchSize = 50;
      for (let i = 0; i < translationRows.length; i += batchSize) {
        const batch = translationRows.slice(i, i + batchSize);
        
        const { error } = await supabaseClient
          .from('translations')
          .upsert(batch, { 
            onConflict: 'key,language',
            ignoreDuplicates: false 
          });

        if (error) {
          console.error(`Error inserting batch ${Math.floor(i / batchSize) + 1}:`, error);
        } else {
          console.log(`Inserted batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(translationRows.length / batchSize)}`);
        }
      }

      // Verify count
      const { count, error: countError } = await supabaseClient
        .from('translations')
        .select('*', { count: 'exact', head: true });

      if (!countError) {
        console.log(`Successfully populated Supabase with ${count} translations`);
      }

    } catch (error) {
      console.error('Error populating translations:', error);
    }
  }

  private getCategoryFromKey(key: string): string {
    if (key.startsWith('nav.')) return 'navigation';
    if (key.startsWith('travel.')) return 'travel';
    if (key.startsWith('ui.')) return 'ui';
    if (key.startsWith('food.')) return 'food';
    if (key.startsWith('calendar.')) return 'calendar';
    if (key.startsWith('currency.')) return 'currency';
    if (key.startsWith('photos.')) return 'photos';
    if (key.startsWith('transport.')) return 'transport';
    if (key.startsWith('culture.')) return 'culture';
    if (key.startsWith('payment.')) return 'payment';
    if (key.startsWith('common.')) return 'common';
    return 'ui';
  }

  async getTranslations(language: string): Promise<Record<string, string>> {
    try {
      // Check cache first
      const cacheKey = `translations_${language}`;
      if (translationCache.has(cacheKey)) {
        return translationCache.get(cacheKey)!;
      }

      // Try to get from Supabase
      const { data, error } = await supabaseClient
        .from('translations')
        .select('key, value')
        .eq('language', language);

      if (error || !data || data.length === 0) {
        console.error(`Failed to load translations for ${language} from Supabase:`, error);
        throw new Error(`Supabase translations unavailable for language: ${language}`);
      }

      // Convert to object
      const translations: Record<string, string> = {};
      data.forEach(row => {
        translations[row.key] = row.value;
      });

      // Cache the result
      translationCache.set(cacheKey, translations);
      
      return translations;
    } catch (error) {
      console.error(`Failed to get ${language} translations from Supabase:`, error);
      throw new Error(`Supabase translations unavailable for language: ${language}`);
    }
  }

  private getFallbackTranslations(language: string): Record<string, string> {
    return TRANSLATIONS[language as keyof typeof TRANSLATIONS] || TRANSLATIONS.en;
  }
}

export const cleanSupabaseTranslationService = new CleanSupabaseTranslationService();