import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_DATABASE_URL?.match(/\/\/(.+?):/)?.[1] 
  ? `https://${process.env.SUPABASE_DATABASE_URL.match(/\/\/(.+?):/)[1]}.supabase.co`
  : 'https://wakwpailldteitdgxina.supabase.co';

const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTk1NzA3MDMsImV4cCI6MjAzNTE0NjcwM30.WQBOCMvvRdWJCmXYJ0iuNTnTaJW8zI8fEkBfZ5_DOQM';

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