import { db } from './db';
import { translations } from '../shared/schema';
import { eq, and } from 'drizzle-orm';

export interface SupabaseTranslation {
  id: number;
  key: string;
  language: string;
  value: string;
  category: string;
  context?: string;
  created_at: string;
}

class SupabaseTranslationService {
  async createTranslationsTable() {
    // Table already exists in Supabase
    return Promise.resolve();
  }

  async getAllTranslations(language: string): Promise<SupabaseTranslation[]> {
    try {
      const result = await db.select().from(translations).where(eq(translations.language, language));
      
      return result.map(row => ({
        id: row.id,
        key: row.key,
        language: row.language,
        value: row.value,
        category: row.category || 'ui',
        created_at: row.createdAt?.toISOString() || new Date().toISOString(),
      }));
    } catch (error) {
      console.error(`Error fetching ${language} translations:`, error);
      throw error;
    }
  }

  async getTranslation(key: string, language: string): Promise<SupabaseTranslation | null> {
    try {
      const result = await db.select().from(translations).where(
        and(eq(translations.key, key), eq(translations.language, language))
      );
      
      if (result.length === 0) {
        return null;
      }
      
      const row = result[0];
      return {
        id: row.id,
        key: row.key,
        language: row.language,
        value: row.value,
        category: row.category || 'ui',
        created_at: row.createdAt?.toISOString() || new Date().toISOString(),
      };
    } catch (error) {
      console.error(`Error fetching translation ${key}:`, error);
      return null;
    }
  }

  async createTranslation(key: string, language: string, value: string, category: string = 'ui'): Promise<SupabaseTranslation> {
    try {
      const result = await db.insert(translations).values({
        key,
        language,
        value,
        category
      }).returning();

      const row = result[0];
      return {
        id: row.id,
        key: row.key,
        language: row.language,
        value: row.value,
        category: row.category || 'ui',
        created_at: row.createdAt?.toISOString() || new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error creating translation:', error);
      throw error;
    }
  }

  async updateTranslation(key: string, language: string, value: string): Promise<SupabaseTranslation> {
    try {
      const result = await db.update(translations)
        .set({ value })
        .where(and(eq(translations.key, key), eq(translations.language, language)))
        .returning();

      const row = result[0];
      return {
        id: row.id,
        key: row.key,
        language: row.language,
        value: row.value,
        category: row.category || 'ui',
        created_at: row.createdAt?.toISOString() || new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error updating translation:', error);
      throw error;
    }
  }

  async deleteTranslation(key: string, language: string): Promise<void> {
    const { error } = await supabaseAdmin
      .from('translations')
      .delete()
      .eq('key', key)
      .eq('language', language);

    if (error) {
      console.error('Error deleting translation:', error);
      throw error;
    }
  }

  async bulkCreateTranslations(translations: Array<{key: string, language: string, value: string, category?: string}>): Promise<SupabaseTranslation[]> {
    const { data, error } = await supabaseAdmin
      .from('translations')
      .insert(translations.map(t => ({
        key: t.key,
        language: t.language,
        value: t.value,
        category: t.category || 'ui'
      })))
      .select();

    if (error) {
      console.error('Error bulk creating translations:', error);
      throw error;
    }

    return data || [];
  }

  async initializeSupabaseTranslations() {
    try {
      // Create translations table if it doesn't exist
      await this.createTranslationsTable();
      console.log('Supabase translations table ready');
      
      // Check if translations already exist
      const { count } = await supabaseAdmin
        .from('translations')
        .select('*', { count: 'exact', head: true });

      if (count === 0) {
        console.log('Seeding Supabase with translations...');
        await this.seedTranslations();
      } else {
        console.log(`Supabase already has ${count} translations`);
      }
    } catch (error) {
      console.error('Error initializing Supabase translations:', error);
      throw error;
    }
  }

  async seedTranslations() {
    const translationData = [
      // Navigation
      { key: 'nav.destinations', en: 'Destinations', vi: 'Điểm đến', zh: '目的地', es: 'Destinos', fr: 'Destinations' },
      { key: 'nav.food', en: 'Food', vi: 'Ẩm thực', zh: '美食', es: 'Comida', fr: 'Nourriture' },
      { key: 'nav.calendar', en: 'Calendar', vi: 'Lịch trình', zh: '日历', es: 'Calendario', fr: 'Calendrier' },
      { key: 'nav.transport', en: 'Transport', vi: 'Phương tiện', zh: '交通', es: 'Transporte', fr: 'Transport' },
      { key: 'nav.currency', en: 'Currency', vi: 'Tiền tệ', zh: '货币', es: 'Moneda', fr: 'Devise' },
      { key: 'nav.photos', en: 'Photos', vi: 'Ảnh', zh: '照片', es: 'Fotos', fr: 'Photos' },
      { key: 'nav.culture', en: 'Culture', vi: 'Văn hóa', zh: '文化', es: 'Cultura', fr: 'Culture' },
      
      // Common UI
      { key: 'ui.loading', en: 'Loading...', vi: 'Đang tải...', zh: '加载中...', es: 'Cargando...', fr: 'Chargement...' },
      { key: 'ui.error', en: 'Error', vi: 'Lỗi', zh: '错误', es: 'Error', fr: 'Erreur' },
      { key: 'ui.save', en: 'Save', vi: 'Lưu', zh: '保存', es: 'Guardar', fr: 'Sauvegarder' },
      { key: 'ui.cancel', en: 'Cancel', vi: 'Hủy', zh: '取消', es: 'Cancelar', fr: 'Annuler' },
      { key: 'ui.delete', en: 'Delete', vi: 'Xóa', zh: '删除', es: 'Eliminar', fr: 'Supprimer' },
      { key: 'ui.edit', en: 'Edit', vi: 'Chỉnh sửa', zh: '编辑', es: 'Editar', fr: 'Modifier' },
      { key: 'ui.view', en: 'View', vi: 'Xem', zh: '查看', es: 'Ver', fr: 'Voir' },
      { key: 'ui.close', en: 'Close', vi: 'Đóng', zh: '关闭', es: 'Cerrar', fr: 'Fermer' },
      { key: 'ui.back', en: 'Back', vi: 'Quay lại', zh: '返回', es: 'Volver', fr: 'Retour' },
      { key: 'ui.next', en: 'Next', vi: 'Tiếp theo', zh: '下一个', es: 'Siguiente', fr: 'Suivant' },
      
      // Landing page
      { key: 'landing.title', en: 'Discover Vietnam', vi: 'Khám phá Việt Nam', zh: '探索越南', es: 'Descubre Vietnam', fr: 'Découvrez le Vietnam' },
      { key: 'landing.subtitle', en: 'Your comprehensive guide to Vietnam\'s most beautiful destinations', vi: 'Hướng dẫn toàn diện đến những điểm đến đẹp nhất Việt Nam', zh: '您探索越南最美目的地的综合指南', es: 'Tu guía completa a los destinos más hermosos de Vietnam', fr: 'Votre guide complet des plus belles destinations du Vietnam' },
      { key: 'landing.login', en: 'Log In', vi: 'Đăng nhập', zh: '登录', es: 'Iniciar sesión', fr: 'Se connecter' },
      
      // Destinations
      { key: 'destinations.featured', en: 'Featured Destinations', vi: 'Điểm đến nổi bật', zh: '精选目的地', es: 'Destinos destacados', fr: 'Destinations en vedette' },
      { key: 'destinations.all', en: 'All Destinations', vi: 'Tất cả điểm đến', zh: '所有目的地', es: 'Todos los destinos', fr: 'Toutes les destinations' },
      { key: 'destinations.attractions', en: 'attractions', vi: 'điểm tham quan', zh: '景点', es: 'atracciones', fr: 'attractions' },
      
      // Travel period
      { key: 'travel.period.title', en: 'Travel Period', vi: 'Thời gian du lịch', zh: '旅行时间', es: 'Período de viaje', fr: 'Période de voyage' },
      { key: 'travel.period.from', en: 'From', vi: 'Từ', zh: '从', es: 'Desde', fr: 'Du' },
      { key: 'travel.period.to', en: 'To', vi: 'Đến', zh: '到', es: 'Hasta', fr: 'Au' },
      { key: 'travel.period.save', en: 'Save Travel Dates', vi: 'Lưu ngày du lịch', zh: '保存旅行日期', es: 'Guardar fechas de viaje', fr: 'Sauvegarder les dates de voyage' },
      
      // Food & Restaurants
      { key: 'food.vietnamese.title', en: 'Vietnamese Cuisine', vi: 'Ẩm thực Việt Nam', zh: '越南美食', es: 'Cocina vietnamita', fr: 'Cuisine vietnamienne' },
      { key: 'food.restaurants', en: 'Top Restaurants', vi: 'Nhà hàng hàng đầu', zh: '顶级餐厅', es: 'Mejores restaurantes', fr: 'Meilleurs restaurants' },
      { key: 'food.rating', en: 'Rating', vi: 'Đánh giá', zh: '评分', es: 'Calificación', fr: 'Note' },
      { key: 'food.view.details', en: 'View Details', vi: 'Xem chi tiết', zh: '查看详情', es: 'Ver detalles', fr: 'Voir les détails' },
      
      // Calendar & Festivals
      { key: 'calendar.festivals', en: 'Local Festivals', vi: 'Lễ hội địa phương', zh: '当地节日', es: 'Festivales locales', fr: 'Festivals locaux' },
      { key: 'calendar.during.travel', en: 'During your travel period', vi: 'Trong thời gian du lịch của bạn', zh: '在您的旅行期间', es: 'Durante tu período de viaje', fr: 'Pendant votre période de voyage' },
      
      // Photos
      { key: 'photos.title', en: 'My Travel Photos', vi: 'Ảnh du lịch của tôi', zh: '我的旅行照片', es: 'Mis fotos de viaje', fr: 'Mes photos de voyage' },
      { key: 'photos.upload', en: 'Upload Photos', vi: 'Tải ảnh lên', zh: '上传照片', es: 'Subir fotos', fr: 'Télécharger des photos' },
      { key: 'photos.create.album', en: 'Create Photo Album', vi: 'Tạo album ảnh', zh: '创建相册', es: 'Crear álbum de fotos', fr: 'Créer un album photo' },
      
      // Currency
      { key: 'currency.converter', en: 'Currency Converter', vi: 'Quy đổi tiền tệ', zh: '货币转换器', es: 'Conversor de moneda', fr: 'Convertisseur de devise' },
      { key: 'currency.amount', en: 'Amount', vi: 'Số tiền', zh: '金额', es: 'Cantidad', fr: 'Montant' },
      { key: 'currency.from', en: 'From', vi: 'Từ', zh: '从', es: 'De', fr: 'De' },
      { key: 'currency.to', en: 'To', vi: 'Sang', zh: '到', es: 'A', fr: 'Vers' },
      
      // Transport
      { key: 'transport.options', en: 'Transportation Options', vi: 'Lựa chọn phương tiện', zh: '交通选择', es: 'Opciones de transporte', fr: 'Options de transport' },
      { key: 'transport.grab.download', en: 'Download Grab App', vi: 'Tải ứng dụng Grab', zh: '下载Grab应用', es: 'Descargar la app Grab', fr: 'Télécharger l\'app Grab' },
      
      // Culture
      { key: 'culture.guide.title', en: 'Vietnamese Culture Guide', vi: 'Hướng dẫn văn hóa Việt Nam', zh: '越南文化指南', es: 'Guía de la cultura vietnamita', fr: 'Guide de la culture vietnamienne' },
      { key: 'culture.respect', en: 'Cultural Respect', vi: 'Tôn trọng văn hóa', zh: '文化尊重', es: 'Respeto cultural', fr: 'Respect culturel' },
      
      // Payment
      { key: 'payment.title', en: 'Unlock Full Access', vi: 'Mở khóa toàn bộ quyền truy cập', zh: '解锁完整访问权限', es: 'Desbloquear acceso completo', fr: 'Débloquer l\'accès complet' },
      { key: 'payment.price', en: '$5 One-time Payment', vi: 'Thanh toán một lần $5', zh: '一次性付款5美元', es: 'Pago único de $5', fr: 'Paiement unique de 5$' },
      { key: 'payment.features', en: 'Access all destinations, restaurants, and travel features', vi: 'Truy cập tất cả điểm đến, nhà hàng và tính năng du lịch', zh: '访问所有目的地、餐厅和旅行功能', es: 'Accede a todos los destinos, restaurantes y características de viaje', fr: 'Accédez à toutes les destinations, restaurants et fonctionnalités de voyage' },
      { key: 'payment.secure', en: 'Secure payment with Stripe', vi: 'Thanh toán bảo mật với Stripe', zh: '使用Stripe安全支付', es: 'Pago seguro con Stripe', fr: 'Paiement sécurisé avec Stripe' },
      { key: 'payment.pay.now', en: 'Pay Now', vi: 'Thanh toán ngay', zh: '立即支付', es: 'Pagar ahora', fr: 'Payer maintenant' }
    ];

    const allTranslations = [];
    for (const item of translationData) {
      const { key, en, vi, zh, es, fr } = item;
      const category = key.split('.')[0];
      
      allTranslations.push(
        { key, language: 'en', value: en, category },
        { key, language: 'vi', value: vi, category },
        { key, language: 'zh', value: zh, category },
        { key, language: 'es', value: es, category },
        { key, language: 'fr', value: fr, category }
      );
    }

    await this.bulkCreateTranslations(allTranslations);
    console.log(`Seeded ${allTranslations.length} translations to Supabase`);
  }
}

export const supabaseTranslationService = new SupabaseTranslationService();