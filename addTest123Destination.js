import { createClient } from '@supabase/supabase-js';

// Direct configuration for your Supabase project
const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcxOTU1MzY5OSwiZXhwIjoyMDM1MTI5Njk5fQ.Y1J9yEHddNz6mZgY_f1OgBxJIaqNT6lw08AQ19D0DKU';

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase configuration');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addTest123Destination() {
  try {
    console.log('🔄 Adding test123 destination to Supabase...');
    
    // Insert the test123 destination
    const { data, error } = await supabase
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

    if (error) {
      console.error('❌ Error inserting destination:', error);
      return;
    }

    console.log('✅ Successfully added test123 destination:', data);
    
    // Verify it was added
    const { data: verification, error: verifyError } = await supabase
      .from('destinations')
      .select('*')
      .eq('slug', 'test123');
      
    if (verifyError) {
      console.error('❌ Error verifying destination:', verifyError);
      return;
    }
    
    console.log('✅ Verification - destination exists:', verification);
    
  } catch (error) {
    console.error('❌ Script error:', error);
  }
}

addTest123Destination();