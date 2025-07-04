// Add missing camera translation keys
const translations = [
  // Missing keys identified by user
  { key: 'Captured', language: 'en', value: 'Captured' },
  { key: 'Captured', language: 'vi', value: 'Đã chụp' },
  { key: 'Captured', language: 'zh', value: '已捕获' },
  { key: 'Captured', language: 'es', value: 'Capturado' },
  { key: 'Captured', language: 'fr', value: 'Capturé' },

  // Error messages
  { key: 'camera.permission_denied', language: 'en', value: 'Camera permission denied. Please allow camera access to take photos.' },
  { key: 'camera.permission_denied', language: 'vi', value: 'Quyền truy cập camera bị từ chối. Vui lòng cho phép truy cập camera để chụp ảnh.' },
  { key: 'camera.permission_denied', language: 'zh', value: '相机权限被拒绝。请允许相机访问以拍照。' },
  { key: 'camera.permission_denied', language: 'es', value: 'Permiso de cámara denegado. Por favor, permite el acceso a la cámara para tomar fotos.' },
  { key: 'camera.permission_denied', language: 'fr', value: 'Permission de caméra refusée. Veuillez autoriser l\'accès à la caméra pour prendre des photos.' },

  { key: 'camera.permission_failed', language: 'en', value: 'Failed to access camera. Please check your permissions.' },
  { key: 'camera.permission_failed', language: 'vi', value: 'Không thể truy cập camera. Vui lòng kiểm tra quyền truy cập.' },
  { key: 'camera.permission_failed', language: 'zh', value: '无法访问相机。请检查您的权限。' },
  { key: 'camera.permission_failed', language: 'es', value: 'Error al acceder a la cámara. Por favor, verifica tus permisos.' },
  { key: 'camera.permission_failed', language: 'fr', value: 'Échec d\'accès à la caméra. Veuillez vérifier vos permissions.' },

  { key: 'camera.capture_failed', language: 'en', value: 'Failed to capture photo. Please try again.' },
  { key: 'camera.capture_failed', language: 'vi', value: 'Không thể chụp ảnh. Vui lòng thử lại.' },
  { key: 'camera.capture_failed', language: 'zh', value: '拍照失败。请重试。' },
  { key: 'camera.capture_failed', language: 'es', value: 'Error al capturar la foto. Por favor, inténtalo de nuevo.' },
  { key: 'camera.capture_failed', language: 'fr', value: 'Échec de capture de la photo. Veuillez réessayer.' },
];

async function addMissingKeys() {
  console.log('Adding missing camera translation keys...');
  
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
  
  console.log('Missing camera keys addition complete!');
}

addMissingKeys();