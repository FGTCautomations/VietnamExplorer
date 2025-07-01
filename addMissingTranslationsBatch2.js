import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Second batch of missing translations - focusing on the most critical ones
const missingTranslations = [
  // Header and Auth
  { key: 'error', en: 'Error', vi: 'Lỗi', zh: '错误', es: 'Error', fr: 'Erreur' },
  { key: 'failed_sign_out', en: 'Failed to sign out', vi: 'Đăng xuất thất bại', zh: '登出失败', es: 'Error al cerrar sesión', fr: 'Échec de la déconnexion' },
  { key: 'signed_out', en: 'Signed out', vi: 'Đã đăng xuất', zh: '已登出', es: 'Sesión cerrada', fr: 'Déconnecté' },
  { key: 'successfully_signed_out', en: 'Successfully signed out', vi: 'Đăng xuất thành công', zh: '成功登出', es: 'Sesión cerrada exitosamente', fr: 'Déconnexion réussie' },
  { key: 'admin', en: 'Admin', vi: 'Quản trị', zh: '管理员', es: 'Administrador', fr: 'Administrateur' },
  { key: 'premium', en: 'Premium', vi: 'Cao cấp', zh: '高级', es: 'Premium', fr: 'Premium' },
  { key: 'free', en: 'Free', vi: 'Miễn phí', zh: '免费', es: 'Gratuito', fr: 'Gratuit' },
  { key: 'logout', en: 'Logout', vi: 'Đăng xuất', zh: '登出', es: 'Cerrar sesión', fr: 'Déconnexion' },

  // Payment modal
  { key: 'payment.complete_guides', en: 'Complete destination guides', vi: 'Hướng dẫn điểm đến đầy đủ', zh: '完整目的地指南', es: 'Guías completas de destinos', fr: 'Guides de destination complets' },
  { key: 'payment.personalized_itinerary', en: 'Personalized itinerary planning', vi: 'Lập kế hoạch lịch trình cá nhân', zh: '个性化行程规划', es: 'Planificación de itinerario personalizada', fr: 'Planification d\'itinéraire personnalisée' },
  { key: 'payment.photo_album', en: 'Photo album creation', vi: 'Tạo album ảnh', zh: '创建相册', es: 'Creación de álbum de fotos', fr: 'Création d\'album photo' },
  { key: 'payment.multi_language', en: 'Multi-language support', vi: 'Hỗ trợ đa ngôn ngữ', zh: '多语言支持', es: 'Soporte multiidioma', fr: 'Support multilingue' },
  { key: 'payment.seasonal_recommendations', en: 'Seasonal recommendations', vi: 'Khuyến nghị theo mùa', zh: '季节性推荐', es: 'Recomendaciones estacionales', fr: 'Recommandations saisonnières' },
  { key: 'payment.premium_guides', en: 'Premium travel guides', vi: 'Hướng dẫn du lịch cao cấp', zh: '高级旅行指南', es: 'Guías de viaje premium', fr: 'Guides de voyage premium' },
  { key: 'payment.unlock_premium', en: 'Unlock Premium Features', vi: 'Mở khóa tính năng cao cấp', zh: '解锁高级功能', es: 'Desbloquear Funciones Premium', fr: 'Débloquer les Fonctionnalités Premium' },
  { key: 'payment.lifetime_access', en: 'Lifetime Access', vi: 'Truy cập trọn đời', zh: '终身访问', es: 'Acceso de por Vida', fr: 'Accès à Vie' },
  { key: 'payment.premium_features', en: 'Premium Features', vi: 'Tính năng cao cấp', zh: '高级功能', es: 'Funciones Premium', fr: 'Fonctionnalités Premium' },
  { key: 'payment.pay_lifetime', en: 'Pay $5 for Lifetime Access', vi: 'Trả $5 cho truy cập trọn đời', zh: '支付$5获得终身访问', es: 'Paga $5 por Acceso de por Vida', fr: 'Payez 5$ pour un Accès à Vie' },
  { key: 'payment.maybe_later', en: 'Maybe Later', vi: 'Có thể sau', zh: '稍后再说', es: 'Tal vez Después', fr: 'Peut-être Plus Tard' },
  { key: 'payment.secure_payment', en: 'Secure payment powered by Stripe', vi: 'Thanh toán an toàn với Stripe', zh: '由Stripe提供的安全支付', es: 'Pago seguro con Stripe', fr: 'Paiement sécurisé par Stripe' },

  // Photos section
  { key: 'photos.my_vietnam_photos', en: 'My Vietnam Photos', vi: 'Ảnh Việt Nam của tôi', zh: '我的越南照片', es: 'Mis Fotos de Vietnam', fr: 'Mes Photos du Vietnam' },
  { key: 'photos.add', en: 'Add Photos', vi: 'Thêm ảnh', zh: '添加照片', es: 'Agregar Fotos', fr: 'Ajouter des Photos' },
  { key: 'photos.upload_photos', en: 'Upload Photos', vi: 'Tải lên ảnh', zh: '上传照片', es: 'Subir Fotos', fr: 'Télécharger des Photos' },
  { key: 'photos.caption_optional', en: 'Caption (Optional)', vi: 'Chú thích (Tùy chọn)', zh: '标题（可选）', es: 'Leyenda (Opcional)', fr: 'Légende (Optionnel)' },
  { key: 'photos.describe_photo', en: 'Describe your photo', vi: 'Mô tả ảnh của bạn', zh: '描述您的照片', es: 'Describe tu foto', fr: 'Décrivez votre photo' },
  { key: 'photos.select_photos', en: 'Select photos', vi: 'Chọn ảnh', zh: '选择照片', es: 'Seleccionar fotos', fr: 'Sélectionner des photos' },

  // Transport section
  { key: 'transport.download_grab', en: 'Download Grab App', vi: 'Tải ứng dụng Grab', zh: '下载Grab应用', es: 'Descargar App Grab', fr: 'Télécharger l\'App Grab' },
  { key: 'transport.grab_super_app', en: 'Grab - Southeast Asia\'s super app for rides, food, and more', vi: 'Grab - Ứng dụng siêu việt của Đông Nam Á cho đi xe, đồ ăn và nhiều hơn', zh: 'Grab - 东南亚的超级应用，提供出行、美食等服务', es: 'Grab - La súper app de Sudeste Asiático para viajes, comida y más', fr: 'Grab - La super app d\'Asie du Sud-Est pour les trajets, la nourriture et plus' },
  { key: 'transport.safe_reliable', en: 'Safe & reliable transportation', vi: 'Vận chuyển an toàn & đáng tin cậy', zh: '安全可靠的交通', es: 'Transporte seguro y confiable', fr: 'Transport sûr et fiable' },
  { key: 'transport.app_store', en: 'Download on App Store', vi: 'Tải trên App Store', zh: '在App Store下载', es: 'Descargar en App Store', fr: 'Télécharger sur App Store' },
  { key: 'transport.google_play', en: 'Get it on Google Play', vi: 'Tải trên Google Play', zh: '在Google Play获取', es: 'Obtener en Google Play', fr: 'Obtenir sur Google Play' },
  { key: 'transport.available_cities', en: 'Available in major Vietnamese cities', vi: 'Có sẵn tại các thành phố lớn của Việt Nam', zh: '在越南主要城市可用', es: 'Disponible en las principales ciudades vietnamitas', fr: 'Disponible dans les principales villes vietnamiennes' },
  { key: 'transport.book_rides', en: 'Book rides, order food, and pay digitally', vi: 'Đặt chuyến đi, gọi đồ ăn và thanh toán kỹ thuật số', zh: '预订出行、订购食物和数字支付', es: 'Reserva viajes, pide comida y paga digitalmente', fr: 'Réservez des trajets, commandez de la nourriture et payez numériquement' },
  { key: 'transport.english_support', en: 'English language support available', vi: 'Hỗ trợ tiếng Anh có sẵn', zh: '提供英语支持', es: 'Soporte en inglés disponible', fr: 'Support en anglais disponible' },

  // Travel period
  { key: 'travel.saving_button', en: 'Saving...', vi: 'Đang lưu...', zh: '保存中...', es: 'Guardando...', fr: 'Sauvegarde...' },
  { key: 'travel.save_dates_button', en: 'Save Dates', vi: 'Lưu ngày', zh: '保存日期', es: 'Guardar Fechas', fr: 'Sauvegarder les Dates' }
];

async function addMissingTranslationsInBatches() {
  console.log('🔄 Adding batch 2 of missing translation keys...');
  
  let successCount = 0;
  let errorCount = 0;
  
  // Process each translation key
  for (const translationSet of missingTranslations) {
    const { key, en, vi, zh, es, fr } = translationSet;
    
    // Add translations for each language
    const languages = [
      { lang: 'en', value: en },
      { lang: 'vi', value: vi },
      { lang: 'zh', value: zh },
      { lang: 'es', value: es },
      { lang: 'fr', value: fr }
    ];
    
    for (const { lang, value } of languages) {
      try {
        const { data, error } = await supabase
          .from('translations')
          .insert({
            key: key,
            lang: lang,
            value: value
          });
        
        if (error) {
          console.log(`❌ Error adding ${key} (${lang}): ${error.message}`);
          errorCount++;
        } else {
          console.log(`✅ Added: ${key} (${lang}) = "${value}"`);
          successCount++;
        }
        
        // Small delay to avoid overwhelming the database
        await new Promise(resolve => setTimeout(resolve, 25));
        
      } catch (err) {
        console.log(`❌ Exception adding ${key} (${lang}): ${err.message}`);
        errorCount++;
      }
    }
  }
  
  console.log(`\n🎉 Batch 2 translation addition complete!`);
  console.log(`✅ Successfully added: ${successCount} translations`);
  console.log(`❌ Errors: ${errorCount} translations`);
  console.log(`📊 Total keys processed: ${missingTranslations.length}`);
}

// Run the script
addMissingTranslationsInBatches().catch(console.error);