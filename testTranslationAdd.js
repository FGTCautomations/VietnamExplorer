import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function testAddTranslation() {
  console.log('Testing single translation add...');
  
  try {
    const { data, error } = await supabase
      .from('translations')
      .insert({ 
        key: 'destinations.ho_chi_minh_city', 
        lang: 'en', 
        value: 'Ho Chi Minh City' 
      });
    
    if (error) {
      console.log('Error:', error.message);
    } else {
      console.log('✓ Successfully added translation');
    }
  } catch (err) {
    console.log('Exception:', err.message);
  }
}

testAddTranslation().catch(console.error);