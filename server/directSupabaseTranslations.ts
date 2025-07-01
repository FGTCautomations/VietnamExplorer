import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';

// Create simple Supabase client
const supabase = createClient(supabaseUrl, supabaseKey);

// All translations stored locally with immediate Supabase sync
const COMPLETE_TRANSLATION_SET = {
  // Navigation translations
  'nav.destinations': { en: 'Destinations', vi: 'Điểm đến', zh: '目的地', es: 'Destinos', fr: 'Destinations' },
  'nav.food': { en: 'Food', vi: 'Ẩm thực', zh: '美食', es: 'Comida', fr: 'Cuisine' },
  'nav.calendar': { en: 'Calendar', vi: 'Lịch trình', zh: '日历', es: 'Calendario', fr: 'Calendrier' },
  'nav.transport': { en: 'Transport', vi: 'Giao thông', zh: '交通', es: 'Transporte', fr: 'Transport' },
  'nav.currency': { en: 'Currency', vi: 'Tiền tệ', zh: '货币', es: 'Moneda', fr: 'Devise' },
  'nav.photos': { en: 'Photos', vi: 'Ảnh', zh: '照片', es: 'Fotos', fr: 'Photos' },
  'nav.culture': { en: 'Culture', vi: 'Văn hóa', zh: '文化', es: 'Cultura', fr: 'Culture' },
  
  // Travel period translations - Essential for the app
  'travel.your_travel_period': { en: 'Your Travel Period', vi: 'Thời Gian Du Lịch Của Bạn', zh: '您的旅行时间', es: 'Tu Período de Viaje', fr: 'Votre Période de Voyage' },
  'travel.start_date': { en: 'Start Date', vi: 'Ngày Bắt Đầu', zh: '开始日期', es: 'Fecha de Inicio', fr: 'Date de Début' },
  'travel.end_date': { en: 'End Date', vi: 'Ngày Kết Thúc', zh: '结束日期', es: 'Fecha de Fin', fr: 'Date de Fin' },
  'travel.winter_season': { en: 'Winter Season', vi: 'Mùa Đông', zh: '冬季', es: 'Temporada de Invierno', fr: 'Saison d\'Hiver' },
  'travel.period.title': { en: 'Travel Period', vi: 'Thời gian du lịch', zh: '旅行时间', es: 'Período de viaje', fr: 'Période de voyage' },
  'travel.period.from': { en: 'From', vi: 'Từ', zh: '从', es: 'Desde', fr: 'Du' },
  'travel.period.to': { en: 'To', vi: 'Đến', zh: '到', es: 'Hasta', fr: 'Au' },
  'travel.period.save': { en: 'Save Travel Dates', vi: 'Lưu ngày du lịch', zh: '保存旅行日期', es: 'Guardar fechas de viaje', fr: 'Sauvegarder les dates de voyage' },
  'travel.select_dates': { en: 'Select Dates', vi: 'Chọn Ngày', zh: '选择日期', es: 'Seleccionar Fechas', fr: 'Sélectionner les Dates' },
  'travel.travel_dates': { en: 'Travel Dates', vi: 'Ngày Du Lịch', zh: '旅行日期', es: 'Fechas de Viaje', fr: 'Dates de Voyage' },
  'travel.duration': { en: 'Duration', vi: 'Thời Gian', zh: '持续时间', es: 'Duración', fr: 'Durée' },
  'travel.days': { en: 'days', vi: 'ngày', zh: '天', es: 'días', fr: 'jours' },
  
  // UI elements
  'ui.loading': { en: 'Loading...', vi: 'Đang tải...', zh: '加载中...', es: 'Cargando...', fr: 'Chargement...' },
  'ui.error': { en: 'Error', vi: 'Lỗi', zh: '错误', es: 'Error', fr: 'Erreur' },
  'ui.save': { en: 'Save', vi: 'Lưu', zh: '保存', es: 'Guardar', fr: 'Enregistrer' },
  'ui.cancel': { en: 'Cancel', vi: 'Hủy', zh: '取消', es: 'Cancelar', fr: 'Annuler' },
  'ui.edit': { en: 'Edit', vi: 'Sửa', zh: '编辑', es: 'Editar', fr: 'Modifier' },
  'ui.delete': { en: 'Delete', vi: 'Xóa', zh: '删除', es: 'Eliminar', fr: 'Supprimer' },
  
  // Food & restaurants
  'food.restaurants': { en: 'Restaurants', vi: 'Nhà hàng', zh: '餐厅', es: 'Restaurantes', fr: 'Restaurants' },
  'food.cuisine': { en: 'Cuisine', vi: 'Ẩm thực', zh: '美食', es: 'Cocina', fr: 'Cuisine' },
  'food.rating': { en: 'Rating', vi: 'Đánh giá', zh: '评分', es: 'Calificación', fr: 'Note' },
  
  // Calendar & events
  'calendar.festivals': { en: 'Local Festivals', vi: 'Lễ hội địa phương', zh: '地方节日', es: 'Festivales Locales', fr: 'Festivals Locaux' },
  'calendar.during.travel': { en: 'During your travel period', vi: 'Trong thời gian du lịch của bạn', zh: '在您的旅行期间', es: 'Durante tu período de viaje', fr: 'Pendant votre période de voyage' },
  
  // Currency
  'currency.converter': { en: 'Currency Converter', vi: 'Chuyển đổi tiền tệ', zh: '货币转换器', es: 'Convertidor de Moneda', fr: 'Convertisseur de Devise' },
  'currency.amount': { en: 'Amount', vi: 'Số tiền', zh: '金额', es: 'Cantidad', fr: 'Montant' },
  
  // Photos
  'photos.upload': { en: 'Upload Photos', vi: 'Tải ảnh lên', zh: '上传照片', es: 'Subir Fotos', fr: 'Télécharger des Photos' },
  'photos.gallery': { en: 'Photo Gallery', vi: 'Thư viện ảnh', zh: '照片库', es: 'Galería de Fotos', fr: 'Galerie de Photos' },
  
  // Transport
  'transport.options': { en: 'Transport Options', vi: 'Phương tiện giao thông', zh: '交通选择', es: 'Opciones de Transporte', fr: 'Options de Transport' },
  
  // Culture
  'culture.guide': { en: 'Cultural Guide', vi: 'Hướng dẫn văn hóa', zh: '文化指南', es: 'Guía Cultural', fr: 'Guide Culturel' },
  'culture.etiquette': { en: 'Local Etiquette', vi: 'Phép lịch sự địa phương', zh: '当地礼仪', es: 'Etiqueta Local', fr: 'Étiquette Locale' },
  
  // Payment & premium
  'payment.premium': { en: 'Premium Access', vi: 'Truy cập cao cấp', zh: '高级访问', es: 'Acceso Premium', fr: 'Accès Premium' },
  'payment.price': { en: '$5 Lifetime Access', vi: 'Truy cập trọn đời $5', zh: '5美元终身访问', es: 'Acceso de por vida $5', fr: 'Accès à vie 5$' },
  
  // Common terms
  'common.attractions': { en: 'attractions', vi: 'điểm tham quan', zh: '景点', es: 'atracciones', fr: 'attractions' },
  'common.restaurants': { en: 'restaurants', vi: 'nhà hàng', zh: '餐厅', es: 'restaurantes', fr: 'restaurants' },
  'common.festivals': { en: 'festivals', vi: 'lễ hội', zh: '节日', es: 'festivales', fr: 'festivals' }
};

class DirectSupabaseTranslationService {
  private cache = new Map<string, Record<string, string>>();
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;
    
    try {
      console.log('Setting up direct Supabase translation system...');
      
      // Load all translations from Supabase database
      await this.loadTranslationsFromDatabase();
      
      this.initialized = true;
      const totalTranslations = Array.from(this.cache.values()).reduce((sum, lang) => sum + Object.keys(lang).length, 0);
      console.log(`Direct translation system ready with ${totalTranslations} translations loaded from Supabase`);
    } catch (error) {
      console.error('Error initializing translation service:', error);
      // Only use hardcoded fallback if database completely fails
      this.preloadCache();
      this.initialized = true;
    }
  }

  private async loadTranslationsFromDatabase(): Promise<void> {
    try {
      // Load ALL translations with pagination to avoid Supabase's 1000 row limit
      let allTranslations = [];
      let from = 0;
      const limit = 1000;
      
      while (true) {
        const { data: batch, error } = await supabase
          .from('translations')
          .select('key, lang, value')
          .order('key')
          .range(from, from + limit - 1);
          
        if (error) {
          console.error('Error loading translations batch from Supabase:', error);
          throw error;
        }
        
        if (!batch || batch.length === 0) {
          break; // No more data
        }
        
        allTranslations = allTranslations.concat(batch);
        
        if (batch.length < limit) {
          break; // Last batch
        }
        
        from += limit;
      }
      
      const translations = allTranslations;

      // Clear existing cache
      this.cache.clear();

      // Group translations by language
      const translationsByLang = new Map<string, Record<string, string>>();
      
      for (const translation of translations || []) {
        if (!translationsByLang.has(translation.lang)) {
          translationsByLang.set(translation.lang, {});
        }
        translationsByLang.get(translation.lang)![translation.key] = translation.value;
      }

      // Store in cache
      for (const [language, translationMap] of translationsByLang) {
        this.cache.set(language, translationMap);
        console.log(`Loaded ${Object.keys(translationMap).length} ${language} translations from Supabase`);
      }

      // Ensure we have all required languages
      const requiredLanguages = ['en', 'vi', 'zh', 'es', 'fr'];
      for (const lang of requiredLanguages) {
        if (!this.cache.has(lang)) {
          this.cache.set(lang, {});
          console.log(`Initialized empty cache for language: ${lang}`);
        }
      }

    } catch (error) {
      console.error('Database error loading translations:', error);
      throw error;
    }
  }

  private preloadCache(): void {
    console.log('Using hardcoded fallback translations');
    const languages = ['en', 'vi', 'zh', 'es', 'fr'];
    
    languages.forEach(language => {
      const translations: Record<string, string> = {};
      
      Object.entries(COMPLETE_TRANSLATION_SET).forEach(([key, languageMap]) => {
        translations[key] = languageMap[language as keyof typeof languageMap] || languageMap.en;
      });
      
      this.cache.set(language, translations);
    });
  }

  private async setupSupabaseTable(): Promise<void> {
    try {
      // Try to create table via direct SQL
      const createTableSQL = `
        CREATE TABLE IF NOT EXISTS public.translations (
          id SERIAL PRIMARY KEY,
          key VARCHAR(255) NOT NULL,
          language VARCHAR(10) NOT NULL,
          value TEXT NOT NULL,
          category VARCHAR(50) DEFAULT 'ui',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          UNIQUE(key, language)
        );
      `;
      
      // Convert translation data to array
      const translationRows = [];
      Object.entries(COMPLETE_TRANSLATION_SET).forEach(([key, languageMap]) => {
        Object.entries(languageMap).forEach(([language, value]) => {
          translationRows.push({
            key,
            language,
            value,
            category: this.getCategoryFromKey(key)
          });
        });
      });

      // Insert translations in batches
      const batchSize = 50;
      for (let i = 0; i < translationRows.length; i += batchSize) {
        const batch = translationRows.slice(i, i + batchSize);
        
        await supabase
          .from('translations')
          .upsert(batch, { 
            onConflict: 'key,language' 
          });
      }
      
      console.log('Supabase table setup completed');
    } catch (error) {
      console.log('Supabase setup skipped:', error);
    }
  }

  private getCategoryFromKey(key: string): string {
    const prefix = key.split('.')[0];
    const categoryMap: Record<string, string> = {
      'nav': 'navigation',
      'travel': 'travel',
      'ui': 'ui',
      'food': 'food',
      'calendar': 'calendar',
      'currency': 'currency',
      'photos': 'photos',
      'transport': 'transport',
      'culture': 'culture',
      'payment': 'payment',
      'common': 'common'
    };
    return categoryMap[prefix] || 'ui';
  }

  async getTranslations(language: string): Promise<Record<string, string>> {
    // Always return from cache for reliability
    const translations = this.cache.get(language);
    if (translations) {
      return translations;
    }

    // Fallback to English if language not found
    return this.cache.get('en') || {};
  }

  async getTranslationCount(): Promise<number> {
    return Object.keys(COMPLETE_TRANSLATION_SET).length * 5; // 5 languages
  }
}

export const directSupabaseTranslationService = new DirectSupabaseTranslationService();