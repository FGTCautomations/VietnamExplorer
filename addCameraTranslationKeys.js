import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_DATABASE_URL?.split('@')[1]?.split('/')[0] 
  ? `https://${process.env.SUPABASE_DATABASE_URL.split('@')[1].split('/')[0]}`
  : 'https://wakwpailldteitdgxina.supabase.co';

const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indhb3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTk1NzAzNzEsImV4cCI6MjAzNTE0NjM3MX0.4LFKzJKVZKHjhTzb3VHmMhbj3c_IgZQU5uyFAD_Sn7M';

const supabase = createClient(supabaseUrl, supabaseKey);

async function addCameraTranslationKeys() {
  console.log('Adding camera translation keys...');
  
  const newTranslations = [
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
    { key: 'camera.creator', language: 'en', value: 'Creator' },
    { key: 'camera.creation_date', language: 'en', value: 'Creation Date' },
    { key: 'camera.location', language: 'en', value: 'Location' },
    { key: 'camera.historical_significance', language: 'en', value: 'Historical Significance' },
    { key: 'camera.cultural_context', language: 'en', value: 'Cultural Context' },
    { key: 'camera.additional_facts', language: 'en', value: 'Additional Facts' },
    { key: 'camera.permission_denied', language: 'en', value: 'Camera permission denied. Please allow camera access to take photos.' },
    { key: 'camera.permission_failed', language: 'en', value: 'Failed to access camera. Please check your permissions.' },
    { key: 'camera.capture_failed', language: 'en', value: 'Failed to capture photo. Please try again.' },
    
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
    { key: 'camera.creator', language: 'vi', value: 'Người tạo' },
    { key: 'camera.creation_date', language: 'vi', value: 'Ngày tạo' },
    { key: 'camera.location', language: 'vi', value: 'Vị trí' },
    { key: 'camera.historical_significance', language: 'vi', value: 'Ý nghĩa lịch sử' },
    { key: 'camera.cultural_context', language: 'vi', value: 'Bối cảnh văn hóa' },
    { key: 'camera.additional_facts', language: 'vi', value: 'Thông tin bổ sung' },
    { key: 'camera.permission_denied', language: 'vi', value: 'Quyền truy cập camera bị từ chối. Vui lòng cho phép truy cập camera để chụp ảnh.' },
    { key: 'camera.permission_failed', language: 'vi', value: 'Không thể truy cập camera. Vui lòng kiểm tra quyền truy cập.' },
    { key: 'camera.capture_failed', language: 'vi', value: 'Không thể chụp ảnh. Vui lòng thử lại.' },
    
    // Chinese translations
    { key: 'camera.creator', language: 'zh', value: '创作者' },
    { key: 'camera.creation_date', language: 'zh', value: '创作日期' },
    { key: 'camera.location', language: 'zh', value: '位置' },
    { key: 'camera.historical_significance', language: 'zh', value: '历史意义' },
    { key: 'camera.cultural_context', language: 'zh', value: '文化背景' },
    { key: 'camera.additional_facts', language: 'zh', value: '附加信息' },
    { key: 'camera.permission_denied', language: 'zh', value: '相机权限被拒绝。请允许相机访问以拍照。' },
    { key: 'camera.permission_failed', language: 'zh', value: '无法访问相机。请检查您的权限。' },
    { key: 'camera.capture_failed', language: 'zh', value: '拍照失败。请重试。' },
    
    // Spanish translations
    { key: 'camera.creator', language: 'es', value: 'Creador' },
    { key: 'camera.creation_date', language: 'es', value: 'Fecha de creación' },
    { key: 'camera.location', language: 'es', value: 'Ubicación' },
    { key: 'camera.historical_significance', language: 'es', value: 'Importancia histórica' },
    { key: 'camera.cultural_context', language: 'es', value: 'Contexto cultural' },
    { key: 'camera.additional_facts', language: 'es', value: 'Datos adicionales' },
    { key: 'camera.permission_denied', language: 'es', value: 'Permiso de cámara denegado. Permita el acceso a la cámara para tomar fotos.' },
    { key: 'camera.permission_failed', language: 'es', value: 'No se pudo acceder a la cámara. Verifique sus permisos.' },
    { key: 'camera.capture_failed', language: 'es', value: 'No se pudo capturar la foto. Inténtelo de nuevo.' },
    
    // French translations
    { key: 'camera.creator', language: 'fr', value: 'Créateur' },
    { key: 'camera.creation_date', language: 'fr', value: 'Date de création' },
    { key: 'camera.location', language: 'fr', value: 'Emplacement' },
    { key: 'camera.historical_significance', language: 'fr', value: 'Importance historique' },
    { key: 'camera.cultural_context', language: 'fr', value: 'Contexte culturel' },
    { key: 'camera.additional_facts', language: 'fr', value: 'Faits supplémentaires' },
    { key: 'camera.permission_denied', language: 'fr', value: 'Permission de caméra refusée. Veuillez autoriser l\'accès à la caméra pour prendre des photos.' },
    { key: 'camera.permission_failed', language: 'fr', value: 'Impossible d\'accéder à la caméra. Vérifiez vos autorisations.' },
    { key: 'camera.capture_failed', language: 'fr', value: 'Impossible de capturer la photo. Veuillez réessayer.' },
  ];

  try {
    // Insert all translations
    const { data, error } = await supabase
      .from('translations')
      .insert(newTranslations);

    if (error) {
      console.error('Error adding camera translations:', error);
      return;
    }

    console.log(`✅ Successfully added ${newTranslations.length} camera translation keys`);
    console.log('Camera translation keys added successfully!');
    
  } catch (error) {
    console.error('Error during camera translation insertion:', error);
  }
}

addCameraTranslationKeys();