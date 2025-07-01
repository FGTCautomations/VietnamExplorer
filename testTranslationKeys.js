async function testTranslationKeys() {
  console.log('🔍 Testing translation keys in app...');
  
  try {
    const response = await fetch('http://localhost:5000/api/translations/en');
    const translations = await response.json();
    
    console.log(`📊 Total translations loaded: ${Object.keys(translations).length}`);
    
    // Look for attraction-related keys
    const attractionKeys = Object.keys(translations).filter(key => key.startsWith('attractions.'));
    console.log(`📊 Attraction keys loaded: ${attractionKeys.length}`);
    
    // Show first 10 attraction keys
    console.log('\n🔑 First 10 attraction keys:');
    attractionKeys.slice(0, 10).forEach(key => {
      console.log(`   ${key}: "${translations[key]}"`);
    });
    
    // Specifically look for War Remnants Museum
    const warKeys = attractionKeys.filter(key => key.includes('war'));
    console.log(`\n🎯 War-related keys (${warKeys.length}):`);
    warKeys.forEach(key => {
      console.log(`   ${key}: "${translations[key]}"`);
    });
    
    // Check for ben thanh market
    const benKeys = attractionKeys.filter(key => key.includes('ben'));
    console.log(`\n🏪 Ben Thanh related keys (${benKeys.length}):`);
    benKeys.forEach(key => {
      console.log(`   ${key}: "${translations[key]}"`);
    });
    
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

testTranslationKeys();