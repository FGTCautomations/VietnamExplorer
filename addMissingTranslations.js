import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Essential missing translations based on the analysis
const missingTranslations = [
  // Admin section
  { key: 'admin.destinations', en: 'Destinations', vi: 'Điểm đến', zh: '目的地', es: 'Destinos', fr: 'Destinations' },
  { key: 'admin.attractions', en: 'Attractions', vi: 'Điểm tham quan', zh: '景点', es: 'Atracciones', fr: 'Attractions' },
  { key: 'admin.restaurants', en: 'Restaurants', vi: 'Nhà hàng', zh: '餐厅', es: 'Restaurantes', fr: 'Restaurants' },
  { key: 'admin.festivals', en: 'Festivals', vi: 'Lễ hội', zh: '节日', es: 'Festivales', fr: 'Festivals' },
  { key: 'admin.transport', en: 'Transport', vi: 'Vận chuyển', zh: '交通', es: 'Transporte', fr: 'Transport' },
  { key: 'admin.translations', en: 'Translations', vi: 'Bản dịch', zh: '翻译', es: 'Traducciones', fr: 'Traductions' },
  { key: 'admin.images', en: 'Images', vi: 'Hình ảnh', zh: '图片', es: 'Imágenes', fr: 'Images' },
  { key: 'admin.users', en: 'Users', vi: 'Người dùng', zh: '用户', es: 'Usuarios', fr: 'Utilisateurs' },
  { key: 'admin.select_section', en: 'Select Section', vi: 'Chọn mục', zh: '选择部分', es: 'Seleccionar Sección', fr: 'Sélectionner une Section' },
  { key: 'admin.back_to_dashboard', en: 'Back to Dashboard', vi: 'Về bảng điều khiển', zh: '返回仪表板', es: 'Volver al Panel', fr: 'Retour au Tableau de Bord' },
  { key: 'admin.content_management', en: 'Content Management', vi: 'Quản lý nội dung', zh: '内容管理', es: 'Gestión de Contenido', fr: 'Gestion de Contenu' },
  { key: 'admin.destination_created', en: 'Destination created successfully', vi: 'Tạo điểm đến thành công', zh: '目的地创建成功', es: 'Destino creado exitosamente', fr: 'Destination créée avec succès' },

  // Common messages
  { key: 'common.success', en: 'Success', vi: 'Thành công', zh: '成功', es: 'Éxito', fr: 'Succès' },
  { key: 'common.error', en: 'Error', vi: 'Lỗi', zh: '错误', es: 'Error', fr: 'Erreur' },

  // Itinerary section  
  { key: 'itinerary.title', en: 'Travel Itinerary', vi: 'Lịch trình du lịch', zh: '旅行行程', es: 'Itinerario de Viaje', fr: 'Itinéraire de Voyage' },
  { key: 'itinerary.add_entry', en: 'Add Entry', vi: 'Thêm mục', zh: '添加条目', es: 'Agregar Entrada', fr: 'Ajouter une Entrée' },
  { key: 'itinerary.upload_pdf', en: 'Upload PDF', vi: 'Tải lên PDF', zh: '上传PDF', es: 'Subir PDF', fr: 'Télécharger PDF' },
  { key: 'itinerary.drag_drop_pdf', en: 'Drag & drop PDF files here', vi: 'Kéo thả tệp PDF tại đây', zh: '将PDF文件拖放到此处', es: 'Arrastra y suelta archivos PDF aquí', fr: 'Glissez-déposez les fichiers PDF ici' },
  { key: 'itinerary.or_click_browse', en: 'or click to browse', vi: 'hoặc nhấp để duyệt', zh: '或点击浏览', es: 'o haz clic para navegar', fr: 'ou cliquez pour parcourir' },
  { key: 'itinerary.browse_files', en: 'Browse Files', vi: 'Duyệt tệp', zh: '浏览文件', es: 'Explorar Archivos', fr: 'Parcourir les Fichiers' },
  { key: 'itinerary.your_itinerary', en: 'Your Itinerary', vi: 'Lịch trình của bạn', zh: '您的行程', es: 'Su Itinerario', fr: 'Votre Itinéraire' },
  { key: 'itinerary.no_entries', en: 'No itinerary entries yet', vi: 'Chưa có mục lịch trình', zh: '还没有行程条目', es: 'Aún no hay entradas de itinerario', fr: 'Aucune entrée d\'itinéraire pour le moment' },
  { key: 'itinerary.add_first_entry', en: 'Add your first entry', vi: 'Thêm mục đầu tiên', zh: '添加您的第一个条目', es: 'Agregue su primera entrada', fr: 'Ajoutez votre première entrée' },

  // Currency converter
  { key: 'currency.updated', en: 'Last updated', vi: 'Cập nhật lần cuối', zh: '最后更新', es: 'Última actualización', fr: 'Dernière mise à jour' },
  { key: 'currency.exchange_rates', en: 'Exchange rates from European Central Bank & Bank of Vietnam', vi: 'Tỷ giá từ Ngân hàng Trung ương Châu Âu & Ngân hàng Việt Nam', zh: '来自欧洲央行和越南银行的汇率', es: 'Tipos de cambio del Banco Central Europeo y Banco de Vietnam', fr: 'Taux de change de la Banque Centrale Européenne et Banque du Vietnam' },
  { key: 'currency.from', en: 'From', vi: 'Từ', zh: '从', es: 'Desde', fr: 'De' },

  // Food section
  { key: 'food.top_restaurants', en: 'Top Restaurants', vi: 'Nhà hàng hàng đầu', zh: '顶级餐厅', es: 'Mejores Restaurantes', fr: 'Meilleurs Restaurants' },
  { key: 'restaurant.category.vietnamese', en: 'Vietnamese', vi: 'Việt Nam', zh: '越南菜', es: 'Vietnamita', fr: 'Vietnamien' },
  { key: 'food.dining_culture', en: 'Dining Culture', vi: 'Văn hóa ẩm thực', zh: '饮食文化', es: 'Cultura Gastronómica', fr: 'Culture Culinaire' },
  { key: 'food.street_food_etiquette', en: 'Street Food Etiquette', vi: 'Phép tắc ăn vặt', zh: '街头美食礼仪', es: 'Etiqueta de Comida Callejera', fr: 'Étiquette de la Street Food' },
  { key: 'food.street_food_tip', en: 'Look for busy stalls with high turnover for the freshest food', vi: 'Tìm những quầy đông khách với lượng bán cao để có thức ăn tươi nhất', zh: '寻找繁忙的摊位，客流量高，食物最新鲜', es: 'Busque puestos concurridos con alta rotación para la comida más fresca', fr: 'Recherchez les stands occupés avec un roulement élevé pour la nourriture la plus fraîche' },
  { key: 'food.chopstick_tips', en: 'Chopstick Tips', vi: 'Mẹo dùng đũa', zh: '筷子技巧', es: 'Consejos de Palillos', fr: 'Conseils pour les Baguettes' },
  { key: 'food.chopstick_tip', en: 'It\'s okay to lift the bowl closer to your mouth when eating rice or noodles', vi: 'Bạn có thể nâng bát lên gần miệng khi ăn cơm hoặc mì', zh: '吃米饭或面条时，可以把碗举到靠近嘴边', es: 'Está bien levantar el tazón cerca de tu boca al comer arroz o fideos', fr: 'Il est acceptable de lever le bol près de votre bouche en mangeant du riz ou des nouilles' },
  { key: 'food.payment', en: 'Payment', vi: 'Thanh toán', zh: '付款', es: 'Pago', fr: 'Paiement' },
  { key: 'food.payment_tip', en: 'Cash is preferred at street food stalls and local restaurants', vi: 'Tiền mặt được ưa chuộng tại quầy ăn vặt và nhà hàng địa phương', zh: '街头小摊和当地餐厅更喜欢现金支付', es: 'Se prefiere efectivo en puestos de comida callejera y restaurantes locales', fr: 'L\'argent liquide est préféré dans les stands de nourriture de rue et restaurants locaux' },
  { key: 'food.best_times', en: 'Best Times to Eat', vi: 'Thời gian ăn tốt nhất', zh: '最佳用餐时间', es: 'Mejores Horarios para Comer', fr: 'Meilleurs Moments pour Manger' },
  { key: 'food.best_times_tip', en: 'Peak meal times: 11:30 AM - 1:00 PM (lunch), 6:00 PM - 8:00 PM (dinner)', vi: 'Giờ ăn cao điểm: 11:30 - 13:00 (trưa), 18:00 - 20:00 (tối)', zh: '用餐高峰时间：上午11:30-下午1:00（午餐），下午6:00-8:00（晚餐）', es: 'Horarios pico de comida: 11:30 AM - 1:00 PM (almuerzo), 6:00 PM - 8:00 PM (cena)', fr: 'Heures de pointe des repas : 11h30 - 13h00 (déjeuner), 18h00 - 20h00 (dîner)' }
];

async function addMissingTranslationsInBatches() {
  console.log('🔄 Adding missing translation keys...');
  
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
  
  console.log(`\n🎉 Translation addition complete!`);
  console.log(`✅ Successfully added: ${successCount} translations`);
  console.log(`❌ Errors: ${errorCount} translations`);
  console.log(`📊 Total keys processed: ${missingTranslations.length}`);
}

// Run the script
addMissingTranslationsInBatches().catch(console.error);