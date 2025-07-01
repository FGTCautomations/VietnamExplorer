import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function addDestination() {
  try {
    console.log('🔄 Adding translation keys for test123...');
    
    // Add translation keys for test123 in all languages
    const translations = [
      // English
      { key: 'destinations.test123', language: 'en', value: 'Test123' },
      { key: 'destinations.test123_description', language: 'en', value: 'A test destination for development purposes' },
      
      // Vietnamese  
      { key: 'destinations.test123', language: 'vi', value: 'Test123' },
      { key: 'destinations.test123_description', language: 'vi', value: 'Một điểm đến thử nghiệm cho mục đích phát triển' },
      
      // Chinese
      { key: 'destinations.test123', language: 'zh', value: 'Test123' },
      { key: 'destinations.test123_description', language: 'zh', value: '用于开发目的的测试目的地' },
      
      // Spanish
      { key: 'destinations.test123', language: 'es', value: 'Test123' },
      { key: 'destinations.test123_description', language: 'es', value: 'Un destino de prueba para fines de desarrollo' },
      
      // French
      { key: 'destinations.test123', language: 'fr', value: 'Test123' },
      { key: 'destinations.test123_description', language: 'fr', value: 'Une destination de test à des fins de développement' }
    ];
    
    for (const translation of translations) {
      const { data, error } = await supabase
        .from('translations')
        .upsert(translation, { onConflict: 'key,language' });
        
      if (error) {
        console.log(`Error adding ${translation.language} translation:`, error);
      } else {
        console.log(`✅ Added ${translation.language}: ${translation.key}`);
      }
    }
    
    console.log('🔄 Checking final state...');
    
    // Check destinations
    const { data: destinations } = await supabase
      .from('destinations')
      .select('*')
      .eq('slug', 'test123');
      
    // Check translations  
    const { data: translationCount } = await supabase
      .from('translations')
      .select('*')
      .like('key', 'destinations.test123%');
      
    console.log('✅ Final check:');
    console.log('- test123 destination:', destinations?.length > 0 ? 'EXISTS' : 'MISSING');
    console.log('- Translation keys:', translationCount?.length || 0);
    
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

addDestination();