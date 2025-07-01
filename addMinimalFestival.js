import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

// Test with minimal festival data matching schema exactly
const testFestival = {
  name_key: 'festivals.test_festival',
  description_key: 'Test festival description',
  start_month: 6,
  end_month: 6,
  start_day: 1,
  end_day: 3,
  is_lunar: false,
  destination_id: 1,
  category: 'cultural'
};

async function addTestFestival() {
  console.log('Testing minimal festival addition...');
  
  try {
    const { data, error } = await supabase
      .from('festival')
      .insert([testFestival])
      .select();
    
    if (error) {
      console.error('Error:', error);
    } else {
      console.log('✅ Success:', data);
    }
    
  } catch (error) {
    console.error('Failed:', error);
  }
}

addTestFestival();