import { createClient } from '@supabase/supabase-js';
import { completeTranslations } from './completeTranslations';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

function getCategoryFromKey(key: string): string {
  if (key.startsWith('welcome.')) return 'welcome';
  if (key.startsWith('ui.')) return 'ui';
  if (key.startsWith('admin.')) return 'admin';
  if (key.startsWith('tabs.') || key.startsWith('header.') || key.startsWith('navigation.')) return 'navigation';
  if (key.startsWith('travel.') || key.startsWith('itinerary.')) return 'travel';
  if (key.startsWith('destination.') || key.startsWith('destinations.')) return 'destinations';
  if (key.startsWith('calendar.')) return 'calendar';
  if (key.startsWith('currency.')) return 'currency';
  if (key.startsWith('food.')) return 'food';
  if (key.startsWith('culture.')) return 'culture';
  if (key.startsWith('transport.')) return 'transport';
  if (key.startsWith('photos.')) return 'photos';
  if (key.startsWith('payment.')) return 'payment';
  if (key.startsWith('common.')) return 'common';
  return 'ui';
}

export async function populateAllTranslations(): Promise<boolean> {
  try {
    console.log('🚀 Starting complete translation population to Supabase...');
    
    // First, create the table if it doesn't exist
    const { error: createError } = await supabase.rpc('sql', {
      query: `
        CREATE TABLE IF NOT EXISTS public.translations (
          id SERIAL PRIMARY KEY,
          key VARCHAR(500) NOT NULL,
          lang VARCHAR(10) NOT NULL,
          value TEXT NOT NULL,
          category VARCHAR(100) DEFAULT 'ui',
          context TEXT,
          created_at TIMESTAMP DEFAULT NOW()
        );
        
        CREATE INDEX IF NOT EXISTS idx_translations_key_lang ON public.translations(key, lang);
        CREATE INDEX IF NOT EXISTS idx_translations_lang ON public.translations(lang);
        CREATE INDEX IF NOT EXISTS idx_translations_category ON public.translations(category);
      `
    });

    if (createError) {
      console.log('Table might already exist, proceeding with data insertion...');
    }

    // Clear existing translations
    console.log('🗑️ Clearing existing translations...');
    const { error: clearError } = await supabase
      .from('translations')
      .delete()
      .gte('id', 0);

    if (clearError) {
      console.warn('Warning clearing data:', clearError.message);
    }

    // Prepare all translation entries
    const translationEntries = [];
    let totalTranslations = 0;
    
    for (const [language, translations] of Object.entries(completeTranslations)) {
      const langCount = Object.keys(translations).length;
      console.log(`📝 Preparing ${langCount} ${language} translations...`);
      
      for (const [key, value] of Object.entries(translations)) {
        const category = getCategoryFromKey(key);
        translationEntries.push({
          key,
          lang: language,
          value,
          category,
          context: `Translation for ${key} in ${language}`
        });
        totalTranslations++;
      }
    }

    console.log(`📊 Total translations to insert: ${totalTranslations}`);

    // Insert in batches to avoid payload limits
    const batchSize = 50;
    let inserted = 0;
    
    for (let i = 0; i < translationEntries.length; i += batchSize) {
      const batch = translationEntries.slice(i, i + batchSize);
      
      const { error: insertError } = await supabase
        .from('translations')
        .insert(batch);

      if (insertError) {
        console.error(`❌ Error inserting batch ${Math.floor(i / batchSize) + 1}:`, insertError);
        continue;
      }
      
      inserted += batch.length;
      const progress = Math.round((inserted / totalTranslations) * 100);
      console.log(`✅ Progress: ${inserted}/${totalTranslations} (${progress}%)`);
    }

    // Verify the final count
    const { count, error: countError } = await supabase
      .from('translations')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      console.error('❌ Error counting final translations:', countError);
      return false;
    }

    // Get count by language
    const { data: languageCounts, error: langError } = await supabase
      .from('translations')
      .select('lang')
      .then(async (result) => {
        if (result.error) return { data: null, error: result.error };
        
        const counts: Record<string, number> = {};
        result.data?.forEach((row: any) => {
          counts[row.lang] = (counts[row.lang] || 0) + 1;
        });
        
        return { data: counts, error: null };
      });

    console.log('\n🎉 TRANSLATION POPULATION COMPLETE!');
    console.log(`📊 Total translations in database: ${count}`);
    
    if (languageCounts && !langError) {
      console.log('📈 Breakdown by language:');
      Object.entries(languageCounts).forEach(([lang, count]) => {
        console.log(`   ${lang}: ${count} translations`);
      });
    }

    console.log('\n🔗 View your translations at:');
    console.log('   https://supabase.com/dashboard/project/wakwpailldteitdgxina/editor');
    console.log('   → Click "translations" table');

    return true;
  } catch (error) {
    console.error('❌ Error populating translations:', error);
    return false;
  }
}

// Auto-run the population
populateAllTranslations()
  .then(success => {
    console.log(success ? '✅ SUCCESS!' : '❌ FAILED!');
    process.exit(success ? 0 : 1);
  })
  .catch(err => {
    console.error('💥 Script error:', err);
    process.exit(1);
  });