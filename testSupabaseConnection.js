import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    console.log('🔄 Creating destinations table...');
    
    // Create table first
    const createResult = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS public.destinations (
          id SERIAL PRIMARY KEY,
          slug VARCHAR(255) UNIQUE NOT NULL,
          name_key VARCHAR(255) NOT NULL,
          description_key VARCHAR(255) NOT NULL,
          image_url TEXT,
          rating DECIMAL(3,2),
          attraction_count INTEGER DEFAULT 0,
          featured BOOLEAN DEFAULT false,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    });
    
    if (createResult.error) {
      console.error('❌ Table creation error:', createResult.error);
    } else {
      console.log('✅ Table created or exists');
    }
    
    // Insert test123 destination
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
      console.log('✅ Inserted test123:', insertData);
    }
    
    // Test select
    const { data, error } = await supabase
      .from('destinations')
      .select('*');
    
    if (error) {
      console.error('❌ Select error:', error);
    } else {
      console.log('✅ SUCCESS: Found', data.length, 'destinations');
      console.log('📋 Destinations:', data);
    }
  } catch (err) {
    console.error('❌ Connection error:', err);
  }
}

testConnection();