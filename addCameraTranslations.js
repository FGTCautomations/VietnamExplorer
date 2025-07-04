import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA5MTE3MDIsImV4cCI6MjA2NjQ4NzcwMn0.uc08woE2PMvYs4cPWEfPQ9dJbqyiFkv46Vv9XkBp0-w';

const supabase = createClient(supabaseUrl, supabaseKey);

// Camera translations to add
const cameraTranslations = {
  'camera.title': {
    'en': 'Object Recognition',
    'vi': 'Nhận diện Đối tượng',
    'zh': '物体识别',
    'es': 'Reconocimiento de Objetos',
    'fr': 'Reconnaissance d\'Objets'
  },
  'camera.subtitle': {
    'en': 'Take a photo to discover details about famous artworks, buildings, and sculptures',
    'vi': 'Chụp ảnh để khám phá chi tiết về các tác phẩm nghệ thuật, tòa nhà và tượng điêu khắc nổi tiếng',
    'zh': '拍照发现著名艺术品、建筑和雕塑的详细信息',
    'es': 'Toma una foto para descubrir detalles sobre obras de arte, edificios y esculturas famosas',
    'fr': 'Prenez une photo pour découvrir les détails sur les œuvres d\'art, bâtiments et sculptures célèbres'
  },
  'camera.page_title': {
    'en': 'Camera Recognition',
    'vi': 'Nhận diện Máy ảnh',
    'zh': '相机识别',
    'es': 'Reconocimiento por Cámara',
    'fr': 'Reconnaissance Caméra'
  },
  'camera.page_subtitle': {
    'en': 'Discover the history behind what you see',
    'vi': 'Khám phá lịch sử đằng sau những gì bạn nhìn thấy',
    'zh': '发现你所看到的历史背景',
    'es': 'Descubre la historia detrás de lo que ves',
    'fr': 'Découvrez l\'histoire derrière ce que vous voyez'
  },
  'camera.take_photo': {
    'en': 'Take Photo',
    'vi': 'Chụp ảnh',
    'zh': '拍照',
    'es': 'Tomar Foto',
    'fr': 'Prendre Photo'
  },
  'camera.take_photo_desc': {
    'en': 'Use device camera',
    'vi': 'Sử dụng camera thiết bị',
    'zh': '使用设备相机',
    'es': 'Usar cámara del dispositivo',
    'fr': 'Utiliser la caméra de l\'appareil'
  },
  'camera.upload_photo': {
    'en': 'Upload Photo',
    'vi': 'Tải lên Ảnh',
    'zh': '上传照片',
    'es': 'Subir Foto',
    'fr': 'Télécharger Photo'
  },
  'camera.upload_photo_desc': {
    'en': 'Choose from gallery',
    'vi': 'Chọn từ thư viện',
    'zh': '从图库选择',
    'es': 'Elegir de la galería',
    'fr': 'Choisir dans la galerie'
  },
  'camera.capture': {
    'en': 'Capture',
    'vi': 'Chụp',
    'zh': '捕获',
    'es': 'Capturar',
    'fr': 'Capturer'
  },
  'camera.cancel': {
    'en': 'Cancel',
    'vi': 'Hủy',
    'zh': '取消',
    'es': 'Cancelar',
    'fr': 'Annuler'
  },
  'camera.analyzing': {
    'en': 'Analyzing...',
    'vi': 'Đang phân tích...',
    'zh': '分析中...',
    'es': 'Analizando...',
    'fr': 'Analyse en cours...'
  },
  'camera.analyze': {
    'en': 'Analyze Image',
    'vi': 'Phân tích Hình ảnh',
    'zh': '分析图像',
    'es': 'Analizar Imagen',
    'fr': 'Analyser l\'Image'
  },
  'camera.creator': {
    'en': 'Creator',
    'vi': 'Người tạo ra',
    'zh': '创作者',
    'es': 'Creador',
    'fr': 'Créateur'
  },
  'camera.creation_date': {
    'en': 'Created',
    'vi': 'Được tạo',
    'zh': '创建时间',
    'es': 'Creado',
    'fr': 'Créé'
  },
  'camera.location': {
    'en': 'Location',
    'vi': 'Vị trí',
    'zh': '位置',
    'es': 'Ubicación',
    'fr': 'Emplacement'
  },
  'camera.historical_significance': {
    'en': 'Historical Significance',
    'vi': 'Ý nghĩa Lịch sử',
    'zh': '历史意义',
    'es': 'Importancia Histórica',
    'fr': 'Importance Historique'
  },
  'camera.cultural_context': {
    'en': 'Cultural Context',
    'vi': 'Bối cảnh Văn hóa',
    'zh': '文化背景',
    'es': 'Contexto Cultural',
    'fr': 'Contexte Culturel'
  },
  'camera.additional_facts': {
    'en': 'Additional Facts',
    'vi': 'Thông tin thêm',
    'zh': '附加事实',
    'es': 'Datos Adicionales',
    'fr': 'Faits Supplémentaires'
  }
};

async function addCameraTranslations() {
  console.log('Starting to add camera translations...');
  
  try {
    let successCount = 0;
    let errorCount = 0;

    for (const [key, translations] of Object.entries(cameraTranslations)) {
      for (const [language, value] of Object.entries(translations)) {
        try {
          const { data, error } = await supabase
            .from('translations')
            .insert({
              key: key,
              language: language,
              value: value
            });

          if (error) {
            console.error(`Error adding translation ${key} (${language}):`, error);
            errorCount++;
          } else {
            console.log(`✅ Added: ${key} (${language}) = "${value}"`);
            successCount++;
          }
        } catch (insertError) {
          console.error(`Failed to insert ${key} (${language}):`, insertError);
          errorCount++;
        }
      }
    }

    console.log('\n=== CAMERA TRANSLATIONS SUMMARY ===');
    console.log(`✅ Successfully added: ${successCount} translations`);
    console.log(`❌ Errors: ${errorCount} translations`);
    console.log(`📊 Total keys processed: ${Object.keys(cameraTranslations).length}`);
    console.log('=================================\n');

  } catch (error) {
    console.error('Error in addCameraTranslations:', error);
  }
}

addCameraTranslations();