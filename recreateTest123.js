import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';
const supabase = createClient(supabaseUrl, supabaseKey);

async function recreateTest123() {
  try {
    console.log('🔧 Recreating test123 destination with proper ID...');
    
    // First, delete the old test123 record if it exists
    const { error: deleteError } = await supabase
      .from('destinations')
      .delete()
      .eq('slug', 'test123');
    
    if (deleteError) {
      console.log('⚠️ Delete error (might not exist):', deleteError.message);
    } else {
      console.log('✅ Old test123 record deleted');
    }
    
    // Now insert a new test123 record with proper ID
    const { data, error } = await supabase
      .from('destinations')
      .insert({
        id: 2000,  // Use ID 2000 to avoid conflicts
        slug: 'test123',
        name_key: 'destinations.test123',
        description_key: 'destinations.test123_description',
        image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400',
        rating: 4.5,
        attraction_count: 0,
        featured: false,
        created_at: new Date().toISOString(),
        image_id: null
      })
      .select();
    
    if (error) {
      console.error('❌ Error inserting test123:', error);
      return;
    }
    
    console.log('✅ Successfully recreated test123 destination:', data);
    
  } catch (error) {
    console.error('❌ Script error:', error);
  }
}

recreateTest123();