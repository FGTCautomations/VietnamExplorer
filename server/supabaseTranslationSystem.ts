import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';

// Create Supabase admin client for direct database operations
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export interface Translation {
  id?: number;
  key: string;
  language: string;
  value: string;
  category?: string;
  created_at?: string;
}

// Complete translation dataset for Leo Loves Travel App
const COMPLETE_TRANSLATIONS: Omit<Translation, 'id' | 'created_at'>[] = [
  // Navigation
  { key: 'nav.destinations', language: 'en', value: 'Destinations', category: 'navigation' },
  { key: 'nav.destinations', language: 'vi', value: 'Điểm đến', category: 'navigation' },
  { key: 'nav.destinations', language: 'zh', value: '目的地', category: 'navigation' },
  { key: 'nav.destinations', language: 'es', value: 'Destinos', category: 'navigation' },
  { key: 'nav.destinations', language: 'fr', value: 'Destinations', category: 'navigation' },
  
  { key: 'nav.food', language: 'en', value: 'Food', category: 'navigation' },
  { key: 'nav.food', language: 'vi', value: 'Ẩm thực', category: 'navigation' },
  { key: 'nav.food', language: 'zh', value: '美食', category: 'navigation' },
  { key: 'nav.food', language: 'es', value: 'Comida', category: 'navigation' },
  { key: 'nav.food', language: 'fr', value: 'Cuisine', category: 'navigation' },
  
  { key: 'nav.calendar', language: 'en', value: 'Calendar', category: 'navigation' },
  { key: 'nav.calendar', language: 'vi', value: 'Lịch trình', category: 'navigation' },
  { key: 'nav.calendar', language: 'zh', value: '日历', category: 'navigation' },
  { key: 'nav.calendar', language: 'es', value: 'Calendario', category: 'navigation' },
  { key: 'nav.calendar', language: 'fr', value: 'Calendrier', category: 'navigation' },
  
  { key: 'nav.transport', language: 'en', value: 'Transport', category: 'navigation' },
  { key: 'nav.transport', language: 'vi', value: 'Giao thông', category: 'navigation' },
  { key: 'nav.transport', language: 'zh', value: '交通', category: 'navigation' },
  { key: 'nav.transport', language: 'es', value: 'Transporte', category: 'navigation' },
  { key: 'nav.transport', language: 'fr', value: 'Transport', category: 'navigation' },
  
  { key: 'nav.currency', language: 'en', value: 'Currency', category: 'navigation' },
  { key: 'nav.currency', language: 'vi', value: 'Tiền tệ', category: 'navigation' },
  { key: 'nav.currency', language: 'zh', value: '货币', category: 'navigation' },
  { key: 'nav.currency', language: 'es', value: 'Moneda', category: 'navigation' },
  { key: 'nav.currency', language: 'fr', value: 'Devise', category: 'navigation' },
  
  { key: 'nav.photos', language: 'en', value: 'Photos', category: 'navigation' },
  { key: 'nav.photos', language: 'vi', value: 'Ảnh', category: 'navigation' },
  { key: 'nav.photos', language: 'zh', value: '照片', category: 'navigation' },
  { key: 'nav.photos', language: 'es', value: 'Fotos', category: 'navigation' },
  { key: 'nav.photos', language: 'fr', value: 'Photos', category: 'navigation' },
  
  { key: 'nav.culture', language: 'en', value: 'Culture', category: 'navigation' },
  { key: 'nav.culture', language: 'vi', value: 'Văn hóa', category: 'navigation' },
  { key: 'nav.culture', language: 'zh', value: '文化', category: 'navigation' },
  { key: 'nav.culture', language: 'es', value: 'Cultura', category: 'navigation' },
  { key: 'nav.culture', language: 'fr', value: 'Culture', category: 'navigation' },
  
  // Travel Period Translations - Essential for the app
  { key: 'travel.your_travel_period', language: 'en', value: 'Your Travel Period', category: 'travel' },
  { key: 'travel.your_travel_period', language: 'vi', value: 'Thời Gian Du Lịch Của Bạn', category: 'travel' },
  { key: 'travel.your_travel_period', language: 'zh', value: '您的旅行时间', category: 'travel' },
  { key: 'travel.your_travel_period', language: 'es', value: 'Tu Período de Viaje', category: 'travel' },
  { key: 'travel.your_travel_period', language: 'fr', value: 'Votre Période de Voyage', category: 'travel' },
  
  { key: 'travel.start_date', language: 'en', value: 'Start Date', category: 'travel' },
  { key: 'travel.start_date', language: 'vi', value: 'Ngày Bắt Đầu', category: 'travel' },
  { key: 'travel.start_date', language: 'zh', value: '开始日期', category: 'travel' },
  { key: 'travel.start_date', language: 'es', value: 'Fecha de Inicio', category: 'travel' },
  { key: 'travel.start_date', language: 'fr', value: 'Date de Début', category: 'travel' },
  
  { key: 'travel.end_date', language: 'en', value: 'End Date', category: 'travel' },
  { key: 'travel.end_date', language: 'vi', value: 'Ngày Kết Thúc', category: 'travel' },
  { key: 'travel.end_date', language: 'zh', value: '结束日期', category: 'travel' },
  { key: 'travel.end_date', language: 'es', value: 'Fecha de Fin', category: 'travel' },
  { key: 'travel.end_date', language: 'fr', value: 'Date de Fin', category: 'travel' },
  
  { key: 'travel.winter_season', language: 'en', value: 'Winter Season', category: 'travel' },
  { key: 'travel.winter_season', language: 'vi', value: 'Mùa Đông', category: 'travel' },
  { key: 'travel.winter_season', language: 'zh', value: '冬季', category: 'travel' },
  { key: 'travel.winter_season', language: 'es', value: 'Temporada de Invierno', category: 'travel' },
  { key: 'travel.winter_season', language: 'fr', value: 'Saison d\'Hiver', category: 'travel' },
  
  { key: 'travel.period.title', language: 'en', value: 'Travel Period', category: 'travel' },
  { key: 'travel.period.title', language: 'vi', value: 'Thời gian du lịch', category: 'travel' },
  { key: 'travel.period.title', language: 'zh', value: '旅行时间', category: 'travel' },
  { key: 'travel.period.title', language: 'es', value: 'Período de viaje', category: 'travel' },
  { key: 'travel.period.title', language: 'fr', value: 'Période de voyage', category: 'travel' },
  
  { key: 'travel.period.from', language: 'en', value: 'From', category: 'travel' },
  { key: 'travel.period.from', language: 'vi', value: 'Từ', category: 'travel' },
  { key: 'travel.period.from', language: 'zh', value: '从', category: 'travel' },
  { key: 'travel.period.from', language: 'es', value: 'Desde', category: 'travel' },
  { key: 'travel.period.from', language: 'fr', value: 'Du', category: 'travel' },
  
  { key: 'travel.period.to', language: 'en', value: 'To', category: 'travel' },
  { key: 'travel.period.to', language: 'vi', value: 'Đến', category: 'travel' },
  { key: 'travel.period.to', language: 'zh', value: '到', category: 'travel' },
  { key: 'travel.period.to', language: 'es', value: 'Hasta', category: 'travel' },
  { key: 'travel.period.to', language: 'fr', value: 'Au', category: 'travel' },
  
  { key: 'travel.period.save', language: 'en', value: 'Save Travel Dates', category: 'travel' },
  { key: 'travel.period.save', language: 'vi', value: 'Lưu ngày du lịch', category: 'travel' },
  { key: 'travel.period.save', language: 'zh', value: '保存旅行日期', category: 'travel' },
  { key: 'travel.period.save', language: 'es', value: 'Guardar fechas de viaje', category: 'travel' },
  { key: 'travel.period.save', language: 'fr', value: 'Sauvegarder les dates de voyage', category: 'travel' },
  
  { key: 'travel.select_dates', language: 'en', value: 'Select Dates', category: 'travel' },
  { key: 'travel.select_dates', language: 'vi', value: 'Chọn Ngày', category: 'travel' },
  { key: 'travel.select_dates', language: 'zh', value: '选择日期', category: 'travel' },
  { key: 'travel.select_dates', language: 'es', value: 'Seleccionar Fechas', category: 'travel' },
  { key: 'travel.select_dates', language: 'fr', value: 'Sélectionner les Dates', category: 'travel' },
  
  { key: 'travel.travel_dates', language: 'en', value: 'Travel Dates', category: 'travel' },
  { key: 'travel.travel_dates', language: 'vi', value: 'Ngày Du Lịch', category: 'travel' },
  { key: 'travel.travel_dates', language: 'zh', value: '旅行日期', category: 'travel' },
  { key: 'travel.travel_dates', language: 'es', value: 'Fechas de Viaje', category: 'travel' },
  { key: 'travel.travel_dates', language: 'fr', value: 'Dates de Voyage', category: 'travel' },
  
  { key: 'travel.duration', language: 'en', value: 'Duration', category: 'travel' },
  { key: 'travel.duration', language: 'vi', value: 'Thời Gian', category: 'travel' },
  { key: 'travel.duration', language: 'zh', value: '持续时间', category: 'travel' },
  { key: 'travel.duration', language: 'es', value: 'Duración', category: 'travel' },
  { key: 'travel.duration', language: 'fr', value: 'Durée', category: 'travel' },
  
  { key: 'travel.days', language: 'en', value: 'days', category: 'travel' },
  { key: 'travel.days', language: 'vi', value: 'ngày', category: 'travel' },
  { key: 'travel.days', language: 'zh', value: '天', category: 'travel' },
  { key: 'travel.days', language: 'es', value: 'días', category: 'travel' },
  { key: 'travel.days', language: 'fr', value: 'jours', category: 'travel' },
  
  // UI Elements
  { key: 'ui.loading', language: 'en', value: 'Loading...', category: 'ui' },
  { key: 'ui.loading', language: 'vi', value: 'Đang tải...', category: 'ui' },
  { key: 'ui.loading', language: 'zh', value: '加载中...', category: 'ui' },
  { key: 'ui.loading', language: 'es', value: 'Cargando...', category: 'ui' },
  { key: 'ui.loading', language: 'fr', value: 'Chargement...', category: 'ui' },
  
  { key: 'ui.error', language: 'en', value: 'Error', category: 'ui' },
  { key: 'ui.error', language: 'vi', value: 'Lỗi', category: 'ui' },
  { key: 'ui.error', language: 'zh', value: '错误', category: 'ui' },
  { key: 'ui.error', language: 'es', value: 'Error', category: 'ui' },
  { key: 'ui.error', language: 'fr', value: 'Erreur', category: 'ui' },
  
  { key: 'ui.save', language: 'en', value: 'Save', category: 'ui' },
  { key: 'ui.save', language: 'vi', value: 'Lưu', category: 'ui' },
  { key: 'ui.save', language: 'zh', value: '保存', category: 'ui' },
  { key: 'ui.save', language: 'es', value: 'Guardar', category: 'ui' },
  { key: 'ui.save', language: 'fr', value: 'Enregistrer', category: 'ui' },
  
  { key: 'ui.cancel', language: 'en', value: 'Cancel', category: 'ui' },
  { key: 'ui.cancel', language: 'vi', value: 'Hủy', category: 'ui' },
  { key: 'ui.cancel', language: 'zh', value: '取消', category: 'ui' },
  { key: 'ui.cancel', language: 'es', value: 'Cancelar', category: 'ui' },
  { key: 'ui.cancel', language: 'fr', value: 'Annuler', category: 'ui' },
  
  { key: 'ui.edit', language: 'en', value: 'Edit', category: 'ui' },
  { key: 'ui.edit', language: 'vi', value: 'Sửa', category: 'ui' },
  { key: 'ui.edit', language: 'zh', value: '编辑', category: 'ui' },
  { key: 'ui.edit', language: 'es', value: 'Editar', category: 'ui' },
  { key: 'ui.edit', language: 'fr', value: 'Modifier', category: 'ui' },
  
  { key: 'ui.delete', language: 'en', value: 'Delete', category: 'ui' },
  { key: 'ui.delete', language: 'vi', value: 'Xóa', category: 'ui' },
  { key: 'ui.delete', language: 'zh', value: '删除', category: 'ui' },
  { key: 'ui.delete', language: 'es', value: 'Eliminar', category: 'ui' },
  { key: 'ui.delete', language: 'fr', value: 'Supprimer', category: 'ui' },
  
  // Food & Restaurants
  { key: 'food.restaurants', language: 'en', value: 'Restaurants', category: 'food' },
  { key: 'food.restaurants', language: 'vi', value: 'Nhà hàng', category: 'food' },
  { key: 'food.restaurants', language: 'zh', value: '餐厅', category: 'food' },
  { key: 'food.restaurants', language: 'es', value: 'Restaurantes', category: 'food' },
  { key: 'food.restaurants', language: 'fr', value: 'Restaurants', category: 'food' },
  
  { key: 'food.cuisine', language: 'en', value: 'Cuisine', category: 'food' },
  { key: 'food.cuisine', language: 'vi', value: 'Ẩm thực', category: 'food' },
  { key: 'food.cuisine', language: 'zh', value: '美食', category: 'food' },
  { key: 'food.cuisine', language: 'es', value: 'Cocina', category: 'food' },
  { key: 'food.cuisine', language: 'fr', value: 'Cuisine', category: 'food' },
  
  { key: 'food.rating', language: 'en', value: 'Rating', category: 'food' },
  { key: 'food.rating', language: 'vi', value: 'Đánh giá', category: 'food' },
  { key: 'food.rating', language: 'zh', value: '评分', category: 'food' },
  { key: 'food.rating', language: 'es', value: 'Calificación', category: 'food' },
  { key: 'food.rating', language: 'fr', value: 'Note', category: 'food' },
  
  // Calendar & Events
  { key: 'calendar.festivals', language: 'en', value: 'Local Festivals', category: 'calendar' },
  { key: 'calendar.festivals', language: 'vi', value: 'Lễ hội địa phương', category: 'calendar' },
  { key: 'calendar.festivals', language: 'zh', value: '地方节日', category: 'calendar' },
  { key: 'calendar.festivals', language: 'es', value: 'Festivales Locales', category: 'calendar' },
  { key: 'calendar.festivals', language: 'fr', value: 'Festivals Locaux', category: 'calendar' },
  
  { key: 'calendar.during.travel', language: 'en', value: 'During your travel period', category: 'calendar' },
  { key: 'calendar.during.travel', language: 'vi', value: 'Trong thời gian du lịch của bạn', category: 'calendar' },
  { key: 'calendar.during.travel', language: 'zh', value: '在您的旅行期间', category: 'calendar' },
  { key: 'calendar.during.travel', language: 'es', value: 'Durante tu período de viaje', category: 'calendar' },
  { key: 'calendar.during.travel', language: 'fr', value: 'Pendant votre période de voyage', category: 'calendar' },
  
  // Currency
  { key: 'currency.converter', language: 'en', value: 'Currency Converter', category: 'currency' },
  { key: 'currency.converter', language: 'vi', value: 'Chuyển đổi tiền tệ', category: 'currency' },
  { key: 'currency.converter', language: 'zh', value: '货币转换器', category: 'currency' },
  { key: 'currency.converter', language: 'es', value: 'Convertidor de Moneda', category: 'currency' },
  { key: 'currency.converter', language: 'fr', value: 'Convertisseur de Devise', category: 'currency' },
  
  { key: 'currency.amount', language: 'en', value: 'Amount', category: 'currency' },
  { key: 'currency.amount', language: 'vi', value: 'Số tiền', category: 'currency' },
  { key: 'currency.amount', language: 'zh', value: '金额', category: 'currency' },
  { key: 'currency.amount', language: 'es', value: 'Cantidad', category: 'currency' },
  { key: 'currency.amount', language: 'fr', value: 'Montant', category: 'currency' },
  
  // Photos
  { key: 'photos.upload', language: 'en', value: 'Upload Photos', category: 'photos' },
  { key: 'photos.upload', language: 'vi', value: 'Tải ảnh lên', category: 'photos' },
  { key: 'photos.upload', language: 'zh', value: '上传照片', category: 'photos' },
  { key: 'photos.upload', language: 'es', value: 'Subir Fotos', category: 'photos' },
  { key: 'photos.upload', language: 'fr', value: 'Télécharger des Photos', category: 'photos' },
  
  { key: 'photos.gallery', language: 'en', value: 'Photo Gallery', category: 'photos' },
  { key: 'photos.gallery', language: 'vi', value: 'Thư viện ảnh', category: 'photos' },
  { key: 'photos.gallery', language: 'zh', value: '照片库', category: 'photos' },
  { key: 'photos.gallery', language: 'es', value: 'Galería de Fotos', category: 'photos' },
  { key: 'photos.gallery', language: 'fr', value: 'Galerie de Photos', category: 'photos' },
  
  // Transport
  { key: 'transport.options', language: 'en', value: 'Transport Options', category: 'transport' },
  { key: 'transport.options', language: 'vi', value: 'Phương tiện giao thông', category: 'transport' },
  { key: 'transport.options', language: 'zh', value: '交通选择', category: 'transport' },
  { key: 'transport.options', language: 'es', value: 'Opciones de Transporte', category: 'transport' },
  { key: 'transport.options', language: 'fr', value: 'Options de Transport', category: 'transport' },
  
  // Culture
  { key: 'culture.guide', language: 'en', value: 'Cultural Guide', category: 'culture' },
  { key: 'culture.guide', language: 'vi', value: 'Hướng dẫn văn hóa', category: 'culture' },
  { key: 'culture.guide', language: 'zh', value: '文化指南', category: 'culture' },
  { key: 'culture.guide', language: 'es', value: 'Guía Cultural', category: 'culture' },
  { key: 'culture.guide', language: 'fr', value: 'Guide Culturel', category: 'culture' },
  
  { key: 'culture.etiquette', language: 'en', value: 'Local Etiquette', category: 'culture' },
  { key: 'culture.etiquette', language: 'vi', value: 'Phép lịch sự địa phương', category: 'culture' },
  { key: 'culture.etiquette', language: 'zh', value: '当地礼仪', category: 'culture' },
  { key: 'culture.etiquette', language: 'es', value: 'Etiqueta Local', category: 'culture' },
  { key: 'culture.etiquette', language: 'fr', value: 'Étiquette Locale', category: 'culture' },
  
  // Payment & Premium
  { key: 'payment.premium', language: 'en', value: 'Premium Access', category: 'payment' },
  { key: 'payment.premium', language: 'vi', value: 'Truy cập cao cấp', category: 'payment' },
  { key: 'payment.premium', language: 'zh', value: '高级访问', category: 'payment' },
  { key: 'payment.premium', language: 'es', value: 'Acceso Premium', category: 'payment' },
  { key: 'payment.premium', language: 'fr', value: 'Accès Premium', category: 'payment' },
  
  { key: 'payment.price', language: 'en', value: '$5 Lifetime Access', category: 'payment' },
  { key: 'payment.price', language: 'vi', value: 'Truy cập trọn đời $5', category: 'payment' },
  { key: 'payment.price', language: 'zh', value: '5美元终身访问', category: 'payment' },
  { key: 'payment.price', language: 'es', value: 'Acceso de por vida $5', category: 'payment' },
  { key: 'payment.price', language: 'fr', value: 'Accès à vie 5$', category: 'payment' },
  
  // Common terms
  { key: 'common.attractions', language: 'en', value: 'attractions', category: 'common' },
  { key: 'common.attractions', language: 'vi', value: 'điểm tham quan', category: 'common' },
  { key: 'common.attractions', language: 'zh', value: '景点', category: 'common' },
  { key: 'common.attractions', language: 'es', value: 'atracciones', category: 'common' },
  { key: 'common.attractions', language: 'fr', value: 'attractions', category: 'common' },
  
  { key: 'common.restaurants', language: 'en', value: 'restaurants', category: 'common' },
  { key: 'common.restaurants', language: 'vi', value: 'nhà hàng', category: 'common' },
  { key: 'common.restaurants', language: 'zh', value: '餐厅', category: 'common' },
  { key: 'common.restaurants', language: 'es', value: 'restaurantes', category: 'common' },
  { key: 'common.restaurants', language: 'fr', value: 'restaurants', category: 'common' },
  
  { key: 'common.festivals', language: 'en', value: 'festivals', category: 'common' },
  { key: 'common.festivals', language: 'vi', value: 'lễ hội', category: 'common' },
  { key: 'common.festivals', language: 'zh', value: '节日', category: 'common' },
  { key: 'common.festivals', language: 'es', value: 'festivales', category: 'common' },
  { key: 'common.festivals', language: 'fr', value: 'festivals', category: 'common' },
];

class SupabaseTranslationService {
  private cache = new Map<string, Record<string, string>>();
  
  async createTranslationsTable(): Promise<void> {
    try {
      const { error } = await supabase.rpc('create_translations_table', {
        table_sql: `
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
      
      if (error) {
        console.error('Error creating translations table:', error);
        // Try direct SQL approach
        await this.createTableDirectly();
      } else {
        console.log('Translations table created successfully via RPC');
      }
    } catch (error) {
      console.error('Error with RPC approach:', error);
      await this.createTableDirectly();
    }
  }
  
  private async createTableDirectly(): Promise<void> {
    try {
      const { error } = await supabase
        .from('_migrations')
        .insert({ name: 'create_translations_table', executed_at: new Date().toISOString() });
      
      // The table should be created via Supabase dashboard or migrations
      console.log('Fallback table creation attempted');
    } catch (error) {
      console.log('Using manual table creation approach');
    }
  }
  
  async populateTranslations(): Promise<void> {
    try {
      console.log('Populating Supabase with translations...');
      
      // Insert translations in batches of 50
      const batchSize = 50;
      for (let i = 0; i < COMPLETE_TRANSLATIONS.length; i += batchSize) {
        const batch = COMPLETE_TRANSLATIONS.slice(i, i + batchSize);
        
        const { error } = await supabase
          .from('translations')
          .upsert(batch, { 
            onConflict: 'key,language',
            ignoreDuplicates: false 
          });
        
        if (error) {
          console.error(`Error inserting batch ${Math.floor(i / batchSize) + 1}:`, error);
        } else {
          console.log(`Inserted batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(COMPLETE_TRANSLATIONS.length / batchSize)}`);
        }
      }
      
      // Verify insertion
      const { count, error } = await supabase
        .from('translations')
        .select('*', { count: 'exact', head: true });
      
      if (error) {
        console.error('Error verifying translations:', error);
      } else {
        console.log(`Successfully populated Supabase with ${count} translations`);
      }
      
    } catch (error) {
      console.error('Error populating translations:', error);
    }
  }
  
  async getTranslations(language: string): Promise<Record<string, string>> {
    try {
      // Check cache first
      if (this.cache.has(language)) {
        return this.cache.get(language)!;
      }
      
      const { data, error } = await supabase
        .from('translations')
        .select('key, value')
        .eq('language', language);
      
      if (error) {
        console.error(`Failed to fetch ${language} translations from Supabase:`, error);
        throw new Error(`Supabase translations unavailable for language: ${language}`);
      }
      
      const translations: Record<string, string> = {};
      data?.forEach(row => {
        translations[row.key] = row.value;
      });
      
      // Cache the result
      this.cache.set(language, translations);
      
      return translations;
    } catch (error) {
      console.error(`Failed to get ${language} translations from Supabase:`, error);
      throw new Error(`Supabase translations unavailable for language: ${language}`);
    }
  }
  
  private getFallbackTranslations(language: string): Record<string, string> {
    const translations: Record<string, string> = {};
    
    COMPLETE_TRANSLATIONS
      .filter(t => t.language === language)
      .forEach(t => {
        translations[t.key] = t.value;
      });
    
    return translations;
  }
  
  async initialize(): Promise<void> {
    try {
      await this.createTranslationsTable();
      await this.populateTranslations();
      console.log('Supabase translation system initialized successfully');
    } catch (error) {
      console.error('Error initializing Supabase translation system:', error);
    }
  }
}

export const supabaseTranslationService = new SupabaseTranslationService();