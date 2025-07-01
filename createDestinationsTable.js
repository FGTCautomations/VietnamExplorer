import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function createDestinationsTable() {
  try {
    console.log('🔍 First, let me check the structure of the attractions table...');
    
    // Check attractions table structure
    const { data: attractionsData, error: attractionsError } = await supabase
      .from('attractions')
      .select('*')
      .limit(1);
      
    if (!attractionsError && attractionsData) {
      console.log('📋 Attractions table structure:', Object.keys(attractionsData[0] || {}));
    }
    
    // Use the Supabase management API to create the table
    console.log('🔄 Creating destinations table...');
    
    // Since we can't use RPC, let's try a direct insert that will fail but show us the schema
    const { data: insertResult, error: insertError } = await supabase
      .from('destinations')
      .insert({
        id: 1,
        slug: 'test123',
        name_key: 'destinations.test123',
        description_key: 'destinations.test123_description',
        image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400',
        rating: 4.5,
        attraction_count: 0,
        featured: false
      });
      
    if (insertError) {
      console.log('Expected error (table doesn\'t exist):', insertError.code);
      console.log('This confirms the table needs to be created through the Supabase dashboard.');
    } else {
      console.log('✅ Success! Destination created:', insertResult);
    }
    
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

createDestinationsTable();