import postgres from 'postgres';

// Use the same database connection as the server
const sql = postgres(process.env.SUPABASE_DATABASE_URL, {
  ssl: 'prefer',
  transform: postgres.camel,
  onnotice: () => {},
  max: 20
});

const criticalTranslations = [
  // English
  { key: 'camera.object_recognition', language: 'en', value: 'Object Recognition' },
  { key: 'camera.description', language: 'en', value: 'Description' },
  { key: 'camera.take_photo', language: 'en', value: 'Take Photo' },
  { key: 'camera.use_device_camera', language: 'en', value: 'Use device camera' },
  { key: 'camera.upload_photo', language: 'en', value: 'Upload Photo' },
  { key: 'camera.choose_from_gallery', language: 'en', value: 'Choose from gallery' },
  { key: 'camera.capture', language: 'en', value: 'Capture' },
  { key: 'camera.cancel', language: 'en', value: 'Cancel' },
  { key: 'camera.analyze_image', language: 'en', value: 'Analyze Image' },
  { key: 'camera.analyzing', language: 'en', value: 'Analyzing...' },

  // Vietnamese  
  { key: 'camera.object_recognition', language: 'vi', value: 'Nhận Diện Đối Tượng' },
  { key: 'camera.description', language: 'vi', value: 'Mô Tả' },
  { key: 'camera.take_photo', language: 'vi', value: 'Chụp Ảnh' },
  { key: 'camera.use_device_camera', language: 'vi', value: 'Sử dụng camera thiết bị' },
  { key: 'camera.upload_photo', language: 'vi', value: 'Tải Ảnh Lên' },
  { key: 'camera.choose_from_gallery', language: 'vi', value: 'Chọn từ thư viện' },
  { key: 'camera.capture', language: 'vi', value: 'Chụp' },
  { key: 'camera.cancel', language: 'vi', value: 'Hủy' },
  { key: 'camera.analyze_image', language: 'vi', value: 'Phân Tích Hình Ảnh' },
  { key: 'camera.analyzing', language: 'vi', value: 'Đang phân tích...' },

  // Chinese
  { key: 'camera.object_recognition', language: 'zh', value: '物体识别' },
  { key: 'camera.description', language: 'zh', value: '描述' },
  { key: 'camera.take_photo', language: 'zh', value: '拍照' },
  { key: 'camera.use_device_camera', language: 'zh', value: '使用设备相机' },
  { key: 'camera.upload_photo', language: 'zh', value: '上传照片' },
  { key: 'camera.choose_from_gallery', language: 'zh', value: '从图库选择' },
  { key: 'camera.capture', language: 'zh', value: '捕获' },
  { key: 'camera.cancel', language: 'zh', value: '取消' },
  { key: 'camera.analyze_image', language: 'zh', value: '分析图像' },
  { key: 'camera.analyzing', language: 'zh', value: '正在分析...' },

  // Spanish
  { key: 'camera.object_recognition', language: 'es', value: 'Reconocimiento de Objetos' },
  { key: 'camera.description', language: 'es', value: 'Descripción' },
  { key: 'camera.take_photo', language: 'es', value: 'Tomar Foto' },
  { key: 'camera.use_device_camera', language: 'es', value: 'Usar cámara del dispositivo' },
  { key: 'camera.upload_photo', language: 'es', value: 'Subir Foto' },
  { key: 'camera.choose_from_gallery', language: 'es', value: 'Elegir de galería' },
  { key: 'camera.capture', language: 'es', value: 'Capturar' },
  { key: 'camera.cancel', language: 'es', value: 'Cancelar' },
  { key: 'camera.analyze_image', language: 'es', value: 'Analizar Imagen' },
  { key: 'camera.analyzing', language: 'es', value: 'Analizando...' },

  // French
  { key: 'camera.object_recognition', language: 'fr', value: 'Reconnaissance d\'Objets' },
  { key: 'camera.description', language: 'fr', value: 'Description' },
  { key: 'camera.take_photo', language: 'fr', value: 'Prendre une Photo' },
  { key: 'camera.use_device_camera', language: 'fr', value: 'Utiliser la caméra de l\'appareil' },
  { key: 'camera.upload_photo', language: 'fr', value: 'Télécharger Photo' },
  { key: 'camera.choose_from_gallery', language: 'fr', value: 'Choisir dans la galerie' },
  { key: 'camera.capture', language: 'fr', value: 'Capturer' },
  { key: 'camera.cancel', language: 'fr', value: 'Annuler' },
  { key: 'camera.analyze_image', language: 'fr', value: 'Analyser l\'Image' },
  { key: 'camera.analyzing', language: 'fr', value: 'Analyse en cours...' }
];

async function addCameraTranslations() {
  try {
    console.log('Adding camera translations directly to Supabase...');
    
    let addedCount = 0;
    let skippedCount = 0;
    
    for (const translation of criticalTranslations) {
      try {
        // Try to insert, update if exists
        const result = await sql`
          INSERT INTO translations (key, language, value, created_at, updated_at)
          VALUES (${translation.key}, ${translation.language}, ${translation.value}, NOW(), NOW())
          ON CONFLICT (key, language) 
          DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
          RETURNING *
        `;
        
        if (result.length > 0) {
          console.log(`✓ Added/Updated: ${translation.key} (${translation.language})`);
          addedCount++;
        }
      } catch (error) {
        console.error(`✗ Failed: ${translation.key} (${translation.language}):`, error.message);
        skippedCount++;
      }
    }
    
    console.log(`\nCamera translations completed!`);
    console.log(`Added/Updated: ${addedCount} translations`);
    console.log(`Failed: ${skippedCount} translations`);
    
    // Verify the translations were added
    const count = await sql`SELECT COUNT(*) FROM translations WHERE key LIKE 'camera.%'`;
    console.log(`\nTotal camera translations in database: ${count[0].count}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error adding camera translations:', error);
    process.exit(1);
  }
}

addCameraTranslations();