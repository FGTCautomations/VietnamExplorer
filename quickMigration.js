import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function quickMigration() {
  try {
    console.log('🔍 Checking translations table structure...');
    
    // Get one translation to see the structure
    const { data: sampleTranslation, error: sampleError } = await supabase
      .from('translations')
      .select('*')
      .limit(1);
      
    if (sampleError) {
      console.error('❌ Error getting sample translation:', sampleError);
      return;
    }
    
    if (sampleTranslation?.length > 0) {
      console.log('📋 Translation table columns:', Object.keys(sampleTranslation[0]));
      console.log('📋 Sample translation:', sampleTranslation[0]);
    }
    
    // Add translations using the correct column structure
    console.log('🔄 Adding test123 translations...');
    
    // Use the correct column name (likely 'lang' instead of 'language')
    const translations = [
      { key: 'destinations.test123', lang: 'en', value: 'Test123' },
      { key: 'destinations.test123_description', lang: 'en', value: 'A test destination for development purposes' },
      { key: 'destinations.test123', lang: 'vi', value: 'Test123' },
      { key: 'destinations.test123_description', lang: 'vi', value: 'Một điểm đến thử nghiệm cho mục đích phát triển' }
    ];
    
    for (const translation of translations) {
      const { data, error } = await supabase
        .from('translations')
        .insert(translation);
        
      if (error) {
        console.log(`❌ Error adding ${translation.lang}:`, error.code, error.message);
      } else {
        console.log(`✅ Added ${translation.lang}: ${translation.key}`);
      }
    }
    
    // Check final count
    const { data: allTranslations } = await supabase
      .from('translations')
      .select('*')
      .like('key', 'destinations.test123%');
      
    console.log('✅ Added translations:', allTranslations?.length || 0);
    
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

quickMigration();