// Simple script to add camera translations via server API
const translations = [
  // English translations
  { key: 'camera.object_recognition', language: 'en', value: 'Object Recognition' },
  { key: 'camera.description', language: 'en', value: 'Take a photo to discover details about famous artworks, buildings, and sculptures' },
  { key: 'camera.take_photo', language: 'en', value: 'Take Photo' },
  { key: 'camera.use_device_camera', language: 'en', value: 'Use device camera' },
  { key: 'camera.upload_photo', language: 'en', value: 'Upload Photo' },
  { key: 'camera.choose_from_gallery', language: 'en', value: 'Choose from gallery' },
  { key: 'camera.capture', language: 'en', value: 'Capture' },
  { key: 'camera.cancel', language: 'en', value: 'Cancel' },
  { key: 'camera.analyzing', language: 'en', value: 'Analyzing...' },
  { key: 'camera.analyze_image', language: 'en', value: 'Analyze Image' },

  // Vietnamese translations
  { key: 'camera.object_recognition', language: 'vi', value: 'Nhận dạng đối tượng' },
  { key: 'camera.description', language: 'vi', value: 'Chụp ảnh để khám phá chi tiết về các tác phẩm nghệ thuật, tòa nhà và tượng điêu khắc nổi tiếng' },
  { key: 'camera.take_photo', language: 'vi', value: 'Chụp ảnh' },
  { key: 'camera.use_device_camera', language: 'vi', value: 'Sử dụng camera thiết bị' },
  { key: 'camera.upload_photo', language: 'vi', value: 'Tải ảnh lên' },
  { key: 'camera.choose_from_gallery', language: 'vi', value: 'Chọn từ thư viện' },
  { key: 'camera.capture', language: 'vi', value: 'Chụp' },
  { key: 'camera.cancel', language: 'vi', value: 'Hủy' },
  { key: 'camera.analyzing', language: 'vi', value: 'Đang phân tích...' },
  { key: 'camera.analyze_image', language: 'vi', value: 'Phân tích hình ảnh' },

  // Chinese translations
  { key: 'camera.object_recognition', language: 'zh', value: '物体识别' },
  { key: 'camera.description', language: 'zh', value: '拍照以发现著名艺术品、建筑和雕塑的详细信息' },
  { key: 'camera.take_photo', language: 'zh', value: '拍照' },
  { key: 'camera.use_device_camera', language: 'zh', value: '使用设备相机' },
  { key: 'camera.upload_photo', language: 'zh', value: '上传照片' },
  { key: 'camera.choose_from_gallery', language: 'zh', value: '从图库选择' },
  { key: 'camera.capture', language: 'zh', value: '拍摄' },
  { key: 'camera.cancel', language: 'zh', value: '取消' },
  { key: 'camera.analyzing', language: 'zh', value: '分析中...' },
  { key: 'camera.analyze_image', language: 'zh', value: '分析图像' },

  // Spanish translations
  { key: 'camera.object_recognition', language: 'es', value: 'Reconocimiento de objetos' },
  { key: 'camera.description', language: 'es', value: 'Toma una foto para descubrir detalles sobre obras de arte, edificios y esculturas famosas' },
  { key: 'camera.take_photo', language: 'es', value: 'Tomar foto' },
  { key: 'camera.use_device_camera', language: 'es', value: 'Usar cámara del dispositivo' },
  { key: 'camera.upload_photo', language: 'es', value: 'Subir foto' },
  { key: 'camera.choose_from_gallery', language: 'es', value: 'Elegir de la galería' },
  { key: 'camera.capture', language: 'es', value: 'Capturar' },
  { key: 'camera.cancel', language: 'es', value: 'Cancelar' },
  { key: 'camera.analyzing', language: 'es', value: 'Analizando...' },
  { key: 'camera.analyze_image', language: 'es', value: 'Analizar imagen' },

  // French translations
  { key: 'camera.object_recognition', language: 'fr', value: 'Reconnaissance d\'objets' },
  { key: 'camera.description', language: 'fr', value: 'Prenez une photo pour découvrir des détails sur des œuvres d\'art, bâtiments et sculptures célèbres' },
  { key: 'camera.take_photo', language: 'fr', value: 'Prendre une photo' },
  { key: 'camera.use_device_camera', language: 'fr', value: 'Utiliser l\'appareil photo' },
  { key: 'camera.upload_photo', language: 'fr', value: 'Télécharger une photo' },
  { key: 'camera.choose_from_gallery', language: 'fr', value: 'Choisir dans la galerie' },
  { key: 'camera.capture', language: 'fr', value: 'Capturer' },
  { key: 'camera.cancel', language: 'fr', value: 'Annuler' },
  { key: 'camera.analyzing', language: 'fr', value: 'Analyse en cours...' },
  { key: 'camera.analyze_image', language: 'fr', value: 'Analyser l\'image' },

  // Historical context translation keys (English)
  { key: 'camera.creator', language: 'en', value: 'Creator' },
  { key: 'camera.creation_date', language: 'en', value: 'Creation Date' },
  { key: 'camera.location', language: 'en', value: 'Location' },
  { key: 'camera.historical_significance', language: 'en', value: 'Historical Significance' },
  { key: 'camera.cultural_context', language: 'en', value: 'Cultural Context' },
  { key: 'camera.additional_facts', language: 'en', value: 'Additional Facts' },

  // Historical context translation keys (Vietnamese)
  { key: 'camera.creator', language: 'vi', value: 'Người tạo' },
  { key: 'camera.creation_date', language: 'vi', value: 'Ngày tạo' },
  { key: 'camera.location', language: 'vi', value: 'Vị trí' },
  { key: 'camera.historical_significance', language: 'vi', value: 'Ý nghĩa lịch sử' },
  { key: 'camera.cultural_context', language: 'vi', value: 'Bối cảnh văn hóa' },
  { key: 'camera.additional_facts', language: 'vi', value: 'Thông tin bổ sung' },

  // Historical context translation keys (Chinese)
  { key: 'camera.creator', language: 'zh', value: '创作者' },
  { key: 'camera.creation_date', language: 'zh', value: '创作日期' },
  { key: 'camera.location', language: 'zh', value: '位置' },
  { key: 'camera.historical_significance', language: 'zh', value: '历史意义' },
  { key: 'camera.cultural_context', language: 'zh', value: '文化背景' },
  { key: 'camera.additional_facts', language: 'zh', value: '其他事实' },

  // Historical context translation keys (Spanish)
  { key: 'camera.creator', language: 'es', value: 'Creador' },
  { key: 'camera.creation_date', language: 'es', value: 'Fecha de creación' },
  { key: 'camera.location', language: 'es', value: 'Ubicación' },
  { key: 'camera.historical_significance', language: 'es', value: 'Significado histórico' },
  { key: 'camera.cultural_context', language: 'es', value: 'Contexto cultural' },
  { key: 'camera.additional_facts', language: 'es', value: 'Datos adicionales' },

  // Historical context translation keys (French)
  { key: 'camera.creator', language: 'fr', value: 'Créateur' },
  { key: 'camera.creation_date', language: 'fr', value: 'Date de création' },
  { key: 'camera.location', language: 'fr', value: 'Lieu' },
  { key: 'camera.historical_significance', language: 'fr', value: 'Signification historique' },
  { key: 'camera.cultural_context', language: 'fr', value: 'Contexte culturel' },
  { key: 'camera.additional_facts', language: 'fr', value: 'Faits supplémentaires' },
];

async function addTranslations() {
  console.log('Adding camera UI translations...');
  
  for (const translation of translations) {
    try {
      const response = await fetch('http://localhost:5000/api/translations/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(translation)
      });
      
      if (response.ok) {
        console.log(`✓ Added: ${translation.key} (${translation.language})`);
      } else {
        console.log(`⚠ Skipped: ${translation.key} (${translation.language}) - may already exist`);
      }
    } catch (error) {
      console.error(`Error adding ${translation.key}:`, error.message);
    }
  }
  
  console.log('Camera translations addition complete!');
}

addTranslations();