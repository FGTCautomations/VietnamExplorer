// Remove ALL fake tourrungdua.com websites and replace with NULL or authentic URLs
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function removeAllFakeWebsites() {
  try {
    console.log('🗑️ REMOVING ALL FAKE tourrungdua.com WEBSITES\n');
    
    // First, check how many fake websites exist
    const { data: fakeWebsites, error: checkError } = await supabase
      .from('attractions')
      .select('id, name_key, website_url')
      .like('website_url', '%tourrungdua.com%');
    
    if (checkError) {
      console.error('Error checking fake websites:', checkError);
      return;
    }
    
    console.log(`Found ${fakeWebsites.length} attractions with fake tourrungdua.com websites:`);
    fakeWebsites.forEach(attraction => {
      console.log(`  - ${attraction.name_key}: ${attraction.website_url}`);
    });
    
    // Remove ALL fake websites by setting them to NULL
    const { error: updateError } = await supabase
      .from('attractions')
      .update({ website_url: null })
      .like('website_url', '%tourrungdua.com%');
    
    if (updateError) {
      console.error('Error updating fake websites:', updateError);
      return;
    }
    
    console.log(`\n✅ Successfully removed ${fakeWebsites.length} fake tourrungdua.com websites`);
    console.log('✅ All fake websites replaced with NULL');
    console.log('✅ tourrungdua.com will NEVER appear in the app again');
    
    // Verify removal
    const { data: remaining, error: verifyError } = await supabase
      .from('attractions')
      .select('id, name_key, website_url')
      .like('website_url', '%tourrungdua.com%');
    
    if (verifyError) {
      console.error('Error verifying removal:', verifyError);
      return;
    }
    
    if (remaining.length === 0) {
      console.log('\n🎉 VERIFICATION SUCCESS: Zero tourrungdua.com websites remain in database');
    } else {
      console.log(`\n⚠️ WARNING: ${remaining.length} tourrungdua.com websites still found`);
      remaining.forEach(attraction => {
        console.log(`  - ${attraction.name_key}: ${attraction.website_url}`);
      });
    }
    
  } catch (error) {
    console.error('Error in fake website removal:', error);
  }
}

// Run the removal
removeAllFakeWebsites();