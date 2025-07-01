import { freshSupabaseStorage } from './freshSupabaseStorage';

// Test script to verify fresh Supabase connection
export async function testFreshSupabaseConnection() {
  console.log('🚀 Testing fresh Supabase connection...');
  
  try {
    // Test basic connection
    const connectionOk = await freshSupabaseStorage.testConnection();
    if (!connectionOk) {
      console.error('❌ Basic connection test failed');
      return false;
    }

    // Test destinations query
    console.log('🔍 Testing destinations query...');
    const destinations = await freshSupabaseStorage.getDestinations();
    console.log(`✅ Destinations test passed: ${destinations.length} destinations found`);

    // Test festivals query
    console.log('🔍 Testing festivals query...');
    const festivals = await freshSupabaseStorage.getAllFestivals();
    console.log(`✅ Festivals test passed: ${festivals.length} festivals found`);

    // Test attraction counts
    console.log('🔍 Testing attraction counts...');
    const attractionCounts = await freshSupabaseStorage.getAttractionCounts();
    console.log(`✅ Attraction counts test passed: ${Object.keys(attractionCounts).length} destinations with attractions`);

    console.log('🎯 Fresh Supabase connection test completed successfully!');
    return true;

  } catch (error) {
    console.error('💥 Fresh Supabase connection test failed:', error);
    return false;
  }
}

// Run the test
if (require.main === module) {
  testFreshSupabaseConnection()
    .then(success => {
      process.exit(success ? 0 : 1);
    })
    .catch(error => {
      console.error('Test execution failed:', error);
      process.exit(1);
    });
}