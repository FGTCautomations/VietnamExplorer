import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_DATABASE_URL.split('@')[1].split('/')[0];
const supabaseKey = process.env.SUPABASE_DATABASE_URL.split('//')[1].split(':')[1].split('@')[0];

// Extract connection details
const urlParts = process.env.SUPABASE_DATABASE_URL.split('//')[1];
const [userPass, hostPart] = urlParts.split('@');
const [user, pass] = userPass.split(':');
const [host, dbPath] = hostPart.split('/');
const dbName = dbPath.split('?')[0];

// Create Supabase URL
const supabaseUrlFormatted = `https://${host.split('.')[0]}.supabase.co`;

console.log('Connecting to Supabase at:', supabaseUrlFormatted);

const supabase = createClient(supabaseUrlFormatted, pass);

async function removeTest123Destinations() {
  try {
    console.log('🔍 Searching for test123 destinations...');
    
    // First, get all test123 destinations
    const { data: test123Destinations, error: fetchError } = await supabase
      .from('destinations')
      .select('*')
      .eq('slug', 'test123');
    
    if (fetchError) {
      console.error('❌ Error fetching test123 destinations:', fetchError);
      return;
    }
    
    console.log('📋 Found test123 destinations:', test123Destinations);
    
    if (!test123Destinations || test123Destinations.length === 0) {
      console.log('✅ No test123 destinations found to remove');
      return;
    }
    
    // Delete all test123 destinations
    const { error: deleteError } = await supabase
      .from('destinations')
      .delete()
      .eq('slug', 'test123');
    
    if (deleteError) {
      console.error('❌ Error deleting test123 destinations:', deleteError);
      return;
    }
    
    console.log(`✅ Successfully removed ${test123Destinations.length} test123 destination(s)`);
    
    // Also remove any related translations
    console.log('🔍 Removing test123 translations...');
    
    const { error: translationError } = await supabase
      .from('translations')
      .delete()
      .like('key', '%test123%');
    
    if (translationError) {
      console.error('❌ Error deleting test123 translations:', translationError);
    } else {
      console.log('✅ Successfully removed test123 translations');
    }
    
    console.log('🎉 Test123 destination cleanup complete!');
    
  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

removeTest123Destinations();