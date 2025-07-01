import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function addTest123Destination() {
  try {
    console.log('🔄 Testing destinations table...');
    
    // First check if destinations table exists and what's in it
    const { data: existingData, error: selectError } = await supabase
      .from('destinations')
      .select('*');
      
    if (selectError) {
      console.error('❌ Table access error:', selectError);
      return;
    }
    
    console.log('✅ Destinations table exists!');
    console.log('📋 Current destinations:', existingData?.length || 0);
    if (existingData?.length > 0) {
      console.log('First destination structure:', Object.keys(existingData[0]));
    }
    
    // Check if test123 already exists
    const existingTest123 = existingData?.find(d => d.slug === 'test123');
    if (existingTest123) {
      console.log('✅ test123 already exists:', existingTest123);
      return;
    }
    
    // Add test123 destination
    console.log('🔄 Adding test123 destination...');
    const { data: insertData, error: insertError } = await supabase
      .from('destinations')
      .insert([{
        slug: 'test123',
        name_key: 'destinations.test123',
        description_key: 'destinations.test123_description',
        image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400',
        rating: 4.5,
        attraction_count: 0,
        featured: false
      }])
      .select();
      
    if (insertError) {
      console.error('❌ Insert error:', insertError);
    } else {
      console.log('✅ SUCCESS! test123 destination added:', insertData);
    }
    
    // Verify the insert
    const { data: finalData, error: finalError } = await supabase
      .from('destinations')
      .select('*');
      
    if (!finalError) {
      console.log('📋 Total destinations now:', finalData?.length || 0);
      const test123 = finalData?.find(d => d.slug === 'test123');
      if (test123) {
        console.log('✅ CONFIRMED: test123 is in database:', test123);
      }
    }
    
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

addTest123Destination();