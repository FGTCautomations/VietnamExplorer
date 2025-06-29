import { supabase } from './supabaseAuth';
import fs from 'fs';
import path from 'path';

// Helper function to categorize translation keys
function getCategoryFromKey(key: string): string {
  if (key.startsWith('nav.')) return 'navigation';
  if (key.startsWith('destinations.')) return 'destinations';
  if (key.startsWith('food.')) return 'food';
  if (key.startsWith('calendar.')) return 'calendar';
  if (key.startsWith('transport.')) return 'transport';
  if (key.startsWith('currency.')) return 'currency';
  if (key.startsWith('photos.')) return 'photos';
  if (key.startsWith('culture.')) return 'culture';
  if (key.startsWith('admin.')) return 'admin';
  if (key.startsWith('button.')) return 'buttons';
  if (key.startsWith('common.')) return 'common';
  if (key.startsWith('landing.')) return 'landing';
  if (key.startsWith('travel_period.')) return 'travel_period';
  if (key.startsWith('language.')) return 'language';
  if (key.startsWith('payment.')) return 'payment';
  if (key.startsWith('home.')) return 'home';
  return 'ui';
}

export async function seedSupabaseTranslations(): Promise<void> {
  if (!supabase) {
    console.error('Supabase client not available');
    return;
  }

  try {
    console.log('Starting Supabase translation seeding...');

    // Read the translation system file
    const translationFilePath = path.join(process.cwd(), 'client/src/lib/translationSystem.ts');
    const translationContent = fs.readFileSync(translationFilePath, 'utf8');
    
    // Extract translations object
    const translationsMatch = translationContent.match(/export const translations = ({[\s\S]*?}) as const;/);
    
    if (!translationsMatch) {
      throw new Error('Could not extract translations from source file');
    }

    // Parse translations (using eval in controlled environment)
    const translationsData = eval(`(${translationsMatch[1]})`);
    
    const translationsToInsert: Array<{
      key: string;
      language: string;
      value: string;
      category: string;
      created_at: Date;
      updated_at: Date;
    }> = [];
    
    Object.entries(translationsData).forEach(([key, languageMap]: [string, any]) => {
      Object.entries(languageMap).forEach(([lang, value]: [string, any]) => {
        translationsToInsert.push({
          key,
          language: lang,
          value: value as string,
          category: getCategoryFromKey(key),
          created_at: new Date(),
          updated_at: new Date()
        });
      });
    });

    console.log(`Preparing to seed ${translationsToInsert.length} translations`);

    // Insert in batches
    const batchSize = 100;
    let seededCount = 0;

    for (let i = 0; i < translationsToInsert.length; i += batchSize) {
      const batch = translationsToInsert.slice(i, i + batchSize);
      
      try {
        const { data, error } = await supabase
          .from('translations')
          .upsert(batch, { 
            onConflict: 'key,language',
            ignoreDuplicates: false 
          });

        if (error) {
          console.error(`Error seeding translation batch ${i}-${i + batchSize}:`, error);
        } else {
          seededCount += batch.length;
          console.log(`Seeded translation batch ${i}-${i + batchSize} (${batch.length} items)`);
        }
      } catch (batchError) {
        console.error(`Failed to seed translation batch ${i}-${i + batchSize}:`, batchError);
      }
    }

    console.log(`Successfully seeded ${seededCount}/${translationsToInsert.length} translations to Supabase`);
  } catch (error) {
    console.error('Error seeding Supabase translations:', error);
    throw error;
  }
}

export async function checkMissingTranslations(language: string): Promise<{
  language: string;
  missingKeys: string[];
  count: number;
  totalKeys: number;
  existingKeys: number;
}> {
  if (!supabase) {
    throw new Error('Supabase client not available');
  }

  try {
    // Get all English keys as the base
    const { data: englishKeys, error: englishError } = await supabase
      .from('translations')
      .select('key')
      .eq('language', 'en');

    if (englishError) {
      console.error('Error fetching English translation keys:', englishError);
      throw englishError;
    }

    // Get existing keys for the requested language
    const { data: languageKeys, error: languageError } = await supabase
      .from('translations')
      .select('key')
      .eq('language', language);

    if (languageError) {
      console.error(`Error fetching ${language} translation keys:`, languageError);
      throw languageError;
    }

    const allKeys = englishKeys?.map((row: any) => row.key) || [];
    const existingKeys = new Set(languageKeys?.map((row: any) => row.key) || []);
    const missingKeys = allKeys.filter((key: any) => !existingKeys.has(key));
    
    return {
      language,
      missingKeys,
      count: missingKeys.length,
      totalKeys: allKeys.length,
      existingKeys: existingKeys.size
    };
  } catch (error) {
    console.error('Error checking missing translations:', error);
    throw error;
  }
}

// Run directly if called as script
const isMainModule = process.argv[1] === import.meta.url.replace('file://', '');
if (isMainModule) {
  seedSupabaseTranslations()
    .then(() => {
      console.log('Translation seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Translation seeding failed:', error);
      process.exit(1);
    });
}