import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function diagnoseTranslationLoading() {
  console.log('🔍 Diagnosing translation loading issues...');
  
  // Get total count of all translations
  const { count: totalTranslations } = await supabase
    .from('translations')
    .select('*', { count: 'exact' });
    
  console.log(`📊 Total translations in database: ${totalTranslations}`);

  // Get attraction-specific count
  const { count: attractionTranslations } = await supabase
    .from('translations')
    .select('*', { count: 'exact' })
    .like('key', 'attractions.%');
    
  console.log(`📊 Attraction translations in database: ${attractionTranslations}`);

  // Test loading with no limit to see if there's a pagination issue
  const { data: allTranslations, error } = await supabase
    .from('translations')
    .select('key, lang, value')
    .order('key');

  if (error) {
    console.log('❌ Error loading all translations:', error);
    return;
  }

  console.log(`📊 Successfully loaded ${allTranslations.length} translations from database`);

  // Group by language to see the actual counts
  const byLanguage = {};
  allTranslations.forEach(t => {
    if (!byLanguage[t.lang]) byLanguage[t.lang] = [];
    byLanguage[t.lang].push(t.key);
  });

  console.log('\n📊 Actual translation counts by language:');
  Object.keys(byLanguage).forEach(lang => {
    const attractionCount = byLanguage[lang].filter(key => key.startsWith('attractions.')).length;
    console.log(`   ${lang}: ${byLanguage[lang].length} total (${attractionCount} attractions)`);
  });

  // Check if there are any duplicate keys causing issues
  const keyGroups = {};
  allTranslations.forEach(t => {
    const keyLang = `${t.key}_${t.lang}`;
    if (!keyGroups[keyLang]) keyGroups[keyLang] = [];
    keyGroups[keyLang].push(t);
  });

  const duplicates = Object.values(keyGroups).filter(group => group.length > 1);
  if (duplicates.length > 0) {
    console.log(`⚠️  Found ${duplicates.length} duplicate key-language combinations`);
  } else {
    console.log('✅ No duplicate key-language combinations found');
  }

  // Test loading specific missing keys
  const missingKeys = ['attractions.war_remnants_museum', 'attractions.ben_thanh_market'];
  for (const key of missingKeys) {
    const { data: keyTranslations } = await supabase
      .from('translations')
      .select('lang, value')
      .eq('key', key);
      
    console.log(`\n🔍 Translations for "${key}":`);
    keyTranslations.forEach(t => {
      console.log(`   ${t.lang}: "${t.value}"`);
    });
  }

  // Check what the app API currently returns
  try {
    console.log('\n🌐 Testing app translation API...');
    const response = await fetch('http://localhost:5000/api/translations/en');
    const appTranslations = await response.json();
    const attractionKeys = Object.keys(appTranslations).filter(key => key.startsWith('attractions.'));
    
    console.log(`App loads ${attractionKeys.length} attraction keys out of ${byLanguage['en']?.filter(key => key.startsWith('attractions.')).length || 0} available`);
    
    // Show missing keys
    const dbAttractionKeys = byLanguage['en']?.filter(key => key.startsWith('attractions.')) || [];
    const missingFromApp = dbAttractionKeys.filter(key => !attractionKeys.includes(key));
    
    console.log(`❌ App is missing ${missingFromApp.length} attraction keys`);
    console.log('First 10 missing keys:', missingFromApp.slice(0, 10));
    
  } catch (err) {
    console.log('❌ Error testing app API:', err.message);
  }
}

diagnoseTranslationLoading().catch(console.error);