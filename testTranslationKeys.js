async function testTranslationKeys() {
  console.log('🔍 Testing translation keys in app...');
  
  try {
    const response = await fetch('http://localhost:5000/api/translations/en');
    const translations = await response.json();
    
    console.log(`📊 Total translations loaded: ${Object.keys(translations).length}`);
    
    // Look for restaurant-related keys
    const restaurantKeys = Object.keys(translations).filter(key => key.startsWith('restaurants.'));
    console.log(`📊 Restaurant keys loaded: ${restaurantKeys.length}`);
    
    // Show first 10 restaurant keys
    console.log('\n🔑 First 10 restaurant keys:');
    restaurantKeys.slice(0, 10).forEach(key => {
      console.log(`   ${key}: "${translations[key]}"`);
    });
    
    // Look for specific restaurants
    const phoBenKeys = restaurantKeys.filter(key => key.includes('pho_ben'));
    console.log(`\n🍜 Pho Ben related keys (${phoBenKeys.length}):`);
    phoBenKeys.forEach(key => {
      console.log(`   ${key}: "${translations[key]}"`);
    });
    
    // Check for banh mi keys
    const banhMiKeys = restaurantKeys.filter(key => key.includes('banh_mi'));
    console.log(`\n🥖 Banh Mi related keys (${banhMiKeys.length}):`);
    banhMiKeys.forEach(key => {
      console.log(`   ${key}: "${translations[key]}"`);
    });
    
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

testTranslationKeys();