import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function addDestination() {
  try {
    console.log('Adding destination "test123" to Supabase...');
    
    const { data, error } = await supabase
      .from('destinations')
      .insert([
        {
          slug: 'test123',
          name_key: 'destinations.test123',
          description_key: 'destinations.test123_description',
          image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400',
          rating: 4.5,
          attraction_count: 0,
          featured: false,
          created_at: new Date().toISOString()
        }
      ])
      .select();

    if (error) {
      console.error('Error adding destination:', error);
    } else {
      console.log('Successfully added destination:', data);
    }
  } catch (err) {
    console.error('Script error:', err);
  }
}

addDestination();