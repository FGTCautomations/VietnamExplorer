// Direct database translation addition using the same connection as the server
import postgres from 'postgres';

const databaseUrl = process.env.SUPABASE_DATABASE_URL;
if (!databaseUrl) {
  console.error('SUPABASE_DATABASE_URL not found');
  process.exit(1);
}

const sql = postgres(databaseUrl, {
  ssl: 'prefer',
  transform: postgres.camel,
  onnotice: () => {},
  max: 20
});

const cameraTranslations = [
  // English translations
  { key: 'camera.object_recognition', language: 'en', value: 'Object Recognition' },
  { key: 'camera.description', language: 'en', value: 'Description' },
  { key: 'camera.take_photo', language: 'en', value: 'Take Photo' },
  { key: 'camera.capture', language: 'en', value: 'Capture' },
  { key: 'camera.analyze_image', language: 'en', value: 'Analyze Image' },
  { key: 'camera.analyzing', language: 'en', value: 'Analyzing...' },
  { key: 'camera.creator', language: 'en', value: 'Creator' },
  { key: 'camera.location', language: 'en', value: 'Location' },
  { key: 'camera.creation_date', language: 'en', value: 'Creation Date' },
  { key: 'camera.historical_significance', language: 'en', value: 'Historical Significance' },
  { key: 'camera.cultural_context', language: 'en', value: 'Cultural Context' },
  { key: 'camera.additional_facts', language: 'en', value: 'Additional Facts' },

  // Vietnamese translations
  { key: 'camera.object_recognition', language: 'vi', value: 'Nhận Diện Đối Tượng' },
  { key: 'camera.description', language: 'vi', value: 'Mô Tả' },
  { key: 'camera.take_photo', language: 'vi', value: 'Chụp Ảnh' },
  { key: 'camera.capture', language: 'vi', value: 'Chụp' },
  { key: 'camera.analyze_image', language: 'vi', value: 'Phân Tích Hình Ảnh' },
  { key: 'camera.analyzing', language: 'vi', value: 'Đang phân tích...' },
  { key: 'camera.creator', language: 'vi', value: 'Tác Giả' },
  { key: 'camera.location', language: 'vi', value: 'Vị Trí' },
  { key: 'camera.creation_date', language: 'vi', value: 'Ngày Tạo' },
  { key: 'camera.historical_significance', language: 'vi', value: 'Ý Nghĩa Lịch Sử' },
  { key: 'camera.cultural_context', language: 'vi', value: 'Bối Cảnh Văn Hóa' },
  { key: 'camera.additional_facts', language: 'vi', value: 'Thông Tin Thêm' },

  // Chinese translations
  { key: 'camera.object_recognition', language: 'zh', value: '物体识别' },
  { key: 'camera.description', language: 'zh', value: '描述' },
  { key: 'camera.take_photo', language: 'zh', value: '拍照' },
  { key: 'camera.capture', language: 'zh', value: '捕获' },
  { key: 'camera.analyze_image', language: 'zh', value: '分析图像' },
  { key: 'camera.analyzing', language: 'zh', value: '正在分析...' },
  { key: 'camera.creator', language: 'zh', value: '创作者' },
  { key: 'camera.location', language: 'zh', value: '位置' },
  { key: 'camera.creation_date', language: 'zh', value: '创建日期' },
  { key: 'camera.historical_significance', language: 'zh', value: '历史意义' },
  { key: 'camera.cultural_context', language: 'zh', value: '文化背景' },
  { key: 'camera.additional_facts', language: 'zh', value: '其他信息' },

  // Spanish translations
  { key: 'camera.object_recognition', language: 'es', value: 'Reconocimiento de Objetos' },
  { key: 'camera.description', language: 'es', value: 'Descripción' },
  { key: 'camera.take_photo', language: 'es', value: 'Tomar Foto' },
  { key: 'camera.capture', language: 'es', value: 'Capturar' },
  { key: 'camera.analyze_image', language: 'es', value: 'Analizar Imagen' },
  { key: 'camera.analyzing', language: 'es', value: 'Analizando...' },
  { key: 'camera.creator', language: 'es', value: 'Creador' },
  { key: 'camera.location', language: 'es', value: 'Ubicación' },
  { key: 'camera.creation_date', language: 'es', value: 'Fecha de Creación' },
  { key: 'camera.historical_significance', language: 'es', value: 'Significado Histórico' },
  { key: 'camera.cultural_context', language: 'es', value: 'Contexto Cultural' },
  { key: 'camera.additional_facts', language: 'es', value: 'Información Adicional' },

  // French translations
  { key: 'camera.object_recognition', language: 'fr', value: 'Reconnaissance d\'Objets' },
  { key: 'camera.description', language: 'fr', value: 'Description' },
  { key: 'camera.take_photo', language: 'fr', value: 'Prendre une Photo' },
  { key: 'camera.capture', language: 'fr', value: 'Capturer' },
  { key: 'camera.analyze_image', language: 'fr', value: 'Analyser l\'Image' },
  { key: 'camera.analyzing', language: 'fr', value: 'Analyse en cours...' },
  { key: 'camera.creator', language: 'fr', value: 'Créateur' },
  { key: 'camera.location', language: 'fr', value: 'Emplacement' },
  { key: 'camera.creation_date', language: 'fr', value: 'Date de Création' },
  { key: 'camera.historical_significance', language: 'fr', value: 'Signification Historique' },
  { key: 'camera.cultural_context', language: 'fr', value: 'Contexte Culturel' },
  { key: 'camera.additional_facts', language: 'fr', value: 'Informations Supplémentaires' }
];

async function addCameraTranslations() {
  try {
    console.log('Adding camera translations directly to Supabase...');
    
    // Insert translations with ON CONFLICT handling
    for (const translation of cameraTranslations) {
      try {
        await sql`
          INSERT INTO translations (key, language, value, created_at, updated_at)
          VALUES (${translation.key}, ${translation.language}, ${translation.value}, NOW(), NOW())
          ON CONFLICT (key, language) 
          DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
        `;
        console.log(`✓ Added: ${translation.key} (${translation.language})`);
      } catch (error) {
        console.error(`✗ Failed: ${translation.key} (${translation.language}):`, error.message);
      }
    }
    
    console.log('Camera translations addition completed!');
    
    // Verify the translations were added
    const count = await sql`SELECT COUNT(*) FROM translations WHERE key LIKE 'camera.%'`;
    console.log(`Total camera translations in database: ${count[0].count}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error adding camera translations:', error);
    process.exit(1);
  }
}

addCameraTranslations();