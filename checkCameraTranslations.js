// Check if camera translations exist
async function checkTranslations() {
  console.log('Checking camera translations...');
  
  const cameraKeys = [
    'camera.object_recognition',
    'camera.description', 
    'camera.take_photo',
    'camera.capture',
    'camera.analyze_image',
    'camera.analyzing',
    'camera.creator',
    'camera.location'
  ];
  
  for (const key of cameraKeys) {
    try {
      const response = await fetch(`http://localhost:5000/api/translations/en`);
      const translations = await response.json();
      
      if (translations[key]) {
        console.log(`✓ Found: ${key} = "${translations[key]}"`);
      } else {
        console.log(`✗ Missing: ${key}`);
      }
    } catch (error) {
      console.error(`Error checking ${key}:`, error.message);
    }
  }
}

checkTranslations();