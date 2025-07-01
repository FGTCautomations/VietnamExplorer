import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkMissingKeys() {
  console.log('🔍 Checking for missing attraction translation keys...');
  
  // Get specific attraction we know exists
  const { data: warRemnants, error: warError } = await supabase
    .from('attractions')
    .select('id, name_key, description_key')
    .eq('name_key', 'attractions.war_remnants_museum')
    .single();
    
  if (warError) {
    console.log('❌ Error finding war remnants museum:', warError);
  } else {
    console.log('✅ Found war remnants museum:', warRemnants);
  }

  // Check if we have the translation for it
  const { data: warTranslation, error: transError } = await supabase
    .from('translations')
    .select('key, lang, value')
    .eq('key', 'attractions.war_remnants_museum')
    .eq('lang', 'en');

  if (transError) {
    console.log('❌ Error finding war remnants translation:', transError);
  } else {
    console.log('📝 War remnants translations found:', warTranslation);
  }

  // Get total counts
  const { count: attractionCount } = await supabase
    .from('attractions')
    .select('*', { count: 'exact' });

  const { count: translationCount } = await supabase
    .from('translations')
    .select('*', { count: 'exact' })
    .like('key', 'attractions.%');

  console.log(`📊 Database stats:`);
  console.log(`   Total attractions: ${attractionCount}`);
  console.log(`   Total attraction translations: ${translationCount}`);

  // Sample a few attractions to see if they have translations
  const { data: sampleAttractions } = await supabase
    .from('attractions')
    .select('id, name_key, description_key')
    .limit(5);

  console.log('\n🔍 Checking sample attractions for translations:');
  for (const attraction of sampleAttractions || []) {
    const { data: nameTranslation } = await supabase
      .from('translations')
      .select('value')
      .eq('key', attraction.name_key)
      .eq('lang', 'en')
      .single();

    const hasName = nameTranslation ? '✅' : '❌';
    console.log(`${hasName} ${attraction.name_key}: ${nameTranslation?.value || 'MISSING'}`);
  }

  // Check if translations are being loaded by the app
  try {
    const response = await fetch('http://localhost:5000/api/translations/en');
    const translations = await response.json();
    const attractionKeys = Object.keys(translations).filter(key => key.startsWith('attractions.'));
    console.log(`\n🌐 App is loading ${attractionKeys.length} attraction translation keys`);
    
    // Show first few keys
    console.log('Sample keys loaded by app:', attractionKeys.slice(0, 10));
    
    // Check if war_remnants_museum is included
    const hasWarRemnants = translations['attractions.war_remnants_museum'];
    console.log(`War Remnants Museum name in app: ${hasWarRemnants || 'MISSING'}`);
    
  } catch (err) {
    console.log('❌ Error fetching translations from app:', err.message);
  }
}

checkMissingKeys().catch(console.error);