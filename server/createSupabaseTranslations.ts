import { createClient } from '@supabase/supabase-js';
import { completeTranslations } from './completeTranslations';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function createAndPopulateTranslationsTable() {
  try {
    console.log('Creating translations table in Supabase...');
    
    // Create the table with proper schema
    const { error: createError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS translations (
          id SERIAL PRIMARY KEY,
          key VARCHAR(500) NOT NULL,
          lang VARCHAR(10) NOT NULL,
          value TEXT NOT NULL,
          category VARCHAR(100) DEFAULT 'ui',
          context TEXT,
          created_at TIMESTAMP DEFAULT NOW()
        );
        
        CREATE INDEX IF NOT EXISTS idx_translations_key_lang ON translations(key, lang);
        CREATE INDEX IF NOT EXISTS idx_translations_lang ON translations(lang);
        CREATE INDEX IF NOT EXISTS idx_translations_category ON translations(category);
      `
    });

    if (createError) {
      console.error('Error creating table:', createError);
      throw createError;
    }

    console.log('Table created successfully. Populating with translations...');

    // Clear existing data
    const { error: clearError } = await supabase
      .from('translations')
      .delete()
      .neq('id', 0);

    if (clearError) {
      console.warn('Warning clearing existing data:', clearError);
    }

    // Prepare all translation entries
    const translationEntries = [];
    
    for (const [language, translations] of Object.entries(completeTranslations)) {
      for (const [key, value] of Object.entries(translations)) {
        const category = getCategoryFromKey(key);
        translationEntries.push({
          key,
          lang: language,
          value,
          category,
          context: `Translation for ${key} in ${language}`
        });
      }
    }

    console.log(`Inserting ${translationEntries.length} translations...`);

    // Insert in batches to avoid payload limits
    const batchSize = 100;
    for (let i = 0; i < translationEntries.length; i += batchSize) {
      const batch = translationEntries.slice(i, i + batchSize);
      const { error: insertError } = await supabase
        .from('translations')
        .insert(batch);

      if (insertError) {
        console.error(`Error inserting batch ${i / batchSize + 1}:`, insertError);
        throw insertError;
      }
    }

    console.log(`Successfully inserted ${translationEntries.length} translations`);

    // Verify the count
    const { count, error: countError } = await supabase
      .from('translations')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      console.error('Error counting translations:', countError);
    } else {
      console.log(`Total translations in database: ${count}`);
    }

    return true;
  } catch (error) {
    console.error('Error creating and populating translations table:', error);
    return false;
  }
}

function getCategoryFromKey(key: string): string {
  if (key.startsWith('welcome.')) return 'welcome';
  if (key.startsWith('ui.')) return 'ui';
  if (key.startsWith('admin.')) return 'admin';
  if (key.startsWith('tabs.')) return 'navigation';
  if (key.startsWith('travel.')) return 'travel';
  if (key.startsWith('destination.')) return 'destinations';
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