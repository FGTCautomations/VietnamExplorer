import { createClient } from '@supabase/supabase-js';
import { completeTranslations } from './completeTranslations';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

interface CleanTranslation {
  key: string;
  value: string;
  language: string;
  created_at?: string;
  updated_at?: string;
}

class CleanSupabaseTranslationService {
  private cache = new Map<string, Record<string, string>>();
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;
    
    try {
      console.log('Initializing clean Supabase translation service...');
      await this.loadTranslationsFromDatabase();
      this.initialized = true;
      console.log('Clean Supabase translation service ready');
    } catch (error) {
      console.error('Failed to initialize clean Supabase translation service:', error);
      this.preloadCache();
      this.initialized = true;
    }
  }

  private async loadTranslationsFromDatabase(): Promise<void> {
    const languages = ['en', 'vi', 'zh', 'es', 'fr'];
    
    for (const language of languages) {
      try {
        const { data: translations, error } = await supabase
          .from('translations')
          .select('key, value')
          .eq('language', language);

        if (error) {
          console.error(`Error loading ${language} translations:`, error);
          continue;
        }

        const translationMap: Record<string, string> = {};
        translations?.forEach((t: CleanTranslation) => {
          translationMap[t.key] = t.value;
        });

        this.cache.set(language, translationMap);
        console.log(`Loaded ${translations?.length || 0} ${language} translations from Supabase`);
      } catch (error) {
        console.error(`Failed to load ${language} translations:`, error);
      }
    }
  }

  private preloadCache(): void {
    console.log('Preloading cache with complete translations...');
    
    Object.entries(completeTranslations).forEach(([key, translations]) => {
      ['en', 'vi', 'zh', 'es', 'fr'].forEach(language => {
        if (!this.cache.has(language)) {
          this.cache.set(language, {});
        }
        
        const langMap = this.cache.get(language)!;
        const langCode = language as keyof typeof translations;
        if (translations[langCode]) {
          langMap[key] = translations[langCode];
        }
      });
    });

    this.cache.forEach((translations, language) => {
      console.log(`Preloaded ${Object.keys(translations).length} ${language} translations from complete dataset`);
    });
  }

  async getTranslations(language: string): Promise<Record<string, string>> {
    if (!this.initialized) {
      await this.initialize();
    }

    return this.cache.get(language) || {};
  }

  async getTranslation(key: string, language: string): Promise<string | null> {
    const translations = await this.getTranslations(language);
    return translations[key] || null;
  }

  async createTranslation(key: string, language: string, value: string): Promise<CleanTranslation> {
    const { data, error } = await supabase
      .from('translations')
      .insert({ key, language, value })
      .select()
      .single();

    if (error) {
      throw error;
    }

    // Update cache
    if (!this.cache.has(language)) {
      this.cache.set(language, {});
    }
    this.cache.get(language)![key] = value;

    return data;
  }

  async updateTranslation(key: string, language: string, value: string): Promise<CleanTranslation> {
    const { data, error } = await supabase
      .from('translations')
      .update({ value, updated_at: new Date().toISOString() })
      .eq('key', key)
      .eq('language', language)
      .select()
      .single();

    if (error) {
      throw error;
    }

    // Update cache
    if (this.cache.has(language)) {
      this.cache.get(language)![key] = value;
    }

    return data;
  }

  async deleteTranslation(key: string, language: string): Promise<void> {
    const { error } = await supabase
      .from('translations')
      .delete()
      .eq('key', key)
      .eq('language', language);

    if (error) {
      throw error;
    }

    // Update cache
    if (this.cache.has(language)) {
      delete this.cache.get(language)![key];
    }
  }

  async bulkCreateTranslations(translations: Array<{key: string, language: string, value: string}>): Promise<CleanTranslation[]> {
    const { data, error } = await supabase
      .from('translations')
      .insert(translations)
      .select();

    if (error) {
      throw error;
    }

    // Update cache
    translations.forEach(({ key, language, value }) => {
      if (!this.cache.has(language)) {
        this.cache.set(language, {});
      }
      this.cache.get(language)![key] = value;
    });

    return data || [];
  }

  async getTranslationCount(): Promise<number> {
    const { count, error } = await supabase
      .from('translations')
      .select('*', { count: 'exact' });

    if (error) {
      console.error('Error getting translation count:', error);
      return 0;
    }

    return count || 0;
  }
}

export const cleanSupabaseTranslationService = new CleanSupabaseTranslationService();