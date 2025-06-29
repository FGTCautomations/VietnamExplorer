import { supabase } from './supabaseClient';
import { translations, type Language } from './translationSystem';

export interface SupabaseTranslation {
  id: number;
  key: string;
  language: string;
  value: string;
  category?: string;
  context?: string;
  created_at?: string;
  updated_at?: string;
}

class SupabaseTranslationService {
  private cache = new Map<string, Map<string, string>>();
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;
    
    try {
      console.log('Initializing Supabase translation service...');
      await this.loadAllTranslations();
      this.isInitialized = true;
      console.log('Supabase translation service initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Supabase translation service:', error);
      // Fall back to local translations if Supabase fails
      this.loadLocalTranslations();
      this.isInitialized = true;
    }
  }

  private loadLocalTranslations() {
    console.log('Loading local fallback translations...');
    Object.entries(translations).forEach(([key, languageMap]) => {
      Object.entries(languageMap).forEach(([lang, value]) => {
        const langCache = this.cache.get(lang) || new Map();
        langCache.set(key, value);
        this.cache.set(lang, langCache);
      });
    });
  }

  private async loadAllTranslations() {
    if (!supabase) {
      throw new Error('Supabase client not available');
    }

    const { data, error } = await supabase
      .from('translations')
      .select('*');

    if (error) {
      console.error('Error loading translations from Supabase:', error);
      throw error;
    }

    if (data) {
      data.forEach((translation: SupabaseTranslation) => {
        const langCache = this.cache.get(translation.language) || new Map();
        langCache.set(translation.key, translation.value);
        this.cache.set(translation.language, langCache);
      });
      console.log(`Loaded ${data.length} translations from Supabase`);
    }
  }

  async getTranslation(key: string, language: Language): Promise<string> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const langCache = this.cache.get(language);
    const translation = langCache?.get(key);
    
    if (translation) {
      return translation;
    }

    // Try to fetch missing translation from Supabase
    try {
      if (!supabase) {
        throw new Error('Supabase client not available');
      }

      const { data, error } = await supabase
        .from('translations')
        .select('value')
        .eq('key', key)
        .eq('language', language)
        .single();

      if (data && !error) {
        const langCacheUpdated = this.cache.get(language) || new Map();
        langCacheUpdated.set(key, data.value);
        this.cache.set(language, langCacheUpdated);
        return data.value;
      }
    } catch (error) {
      console.warn(`Failed to fetch translation for key: ${key}, language: ${language}`, error);
    }

    // Fall back to English if available
    if (language !== 'en') {
      const englishCache = this.cache.get('en');
      const englishTranslation = englishCache?.get(key);
      if (englishTranslation) {
        return englishTranslation;
      }
    }

    // Return the key if no translation is found
    console.warn(`Missing translation for key: ${key}, language: ${language}`);
    return key;
  }

  async createTranslation(key: string, language: Language, value: string, category: string = 'ui'): Promise<void> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not available');
      }

      const { error } = await supabase
        .from('translations')
        .insert({
          key,
          language,
          value,
          category
        });

      if (error) {
        console.error('Error creating translation:', error);
        throw error;
      }

      // Update cache
      const langCache = this.cache.get(language) || new Map();
      langCache.set(key, value);
      this.cache.set(language, langCache);

      console.log(`Created translation: ${key} -> ${value} (${language})`);
    } catch (error) {
      console.error('Failed to create translation:', error);
      throw error;
    }
  }

  async updateTranslation(key: string, language: Language, value: string): Promise<void> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not available');
      }

      const { error } = await supabase
        .from('translations')
        .update({ value, updated_at: new Date().toISOString() })
        .eq('key', key)
        .eq('language', language);

      if (error) {
        console.error('Error updating translation:', error);
        throw error;
      }

      // Update cache
      const langCache = this.cache.get(language) || new Map();
      langCache.set(key, value);
      this.cache.set(language, langCache);

      console.log(`Updated translation: ${key} -> ${value} (${language})`);
    } catch (error) {
      console.error('Failed to update translation:', error);
      throw error;
    }
  }

  async deleteTranslation(key: string, language: Language): Promise<void> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not available');
      }

      const { error } = await supabase
        .from('translations')
        .delete()
        .eq('key', key)
        .eq('language', language);

      if (error) {
        console.error('Error deleting translation:', error);
        throw error;
      }

      // Update cache
      const langCache = this.cache.get(language);
      if (langCache) {
        langCache.delete(key);
      }

      console.log(`Deleted translation: ${key} (${language})`);
    } catch (error) {
      console.error('Failed to delete translation:', error);
      throw error;
    }
  }

  async bulkCreateTranslations(translationsData: Array<{
    key: string;
    language: Language;
    value: string;
    category?: string;
  }>): Promise<void> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not available');
      }

      const { error } = await supabase
        .from('translations')
        .insert(translationsData);

      if (error) {
        console.error('Error bulk creating translations:', error);
        throw error;
      }

      // Update cache
      translationsData.forEach(({ key, language, value }) => {
        const langCache = this.cache.get(language) || new Map();
        langCache.set(key, value);
        this.cache.set(language, langCache);
      });

      console.log(`Bulk created ${translationsData.length} translations`);
    } catch (error) {
      console.error('Failed to bulk create translations:', error);
      throw error;
    }
  }

  async getTranslationsByLanguage(language: Language): Promise<Map<string, string>> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    return this.cache.get(language) || new Map();
  }

  async getTranslationsByCategory(language: Language, category: string): Promise<Map<string, string>> {
    try {
      if (!supabase) {
        console.error('Supabase client not available for category translations');
        return new Map();
      }

      const { data, error } = await supabase
        .from('translations')
        .select('key, value')
        .eq('language', language)
        .eq('category', category);

      if (error) {
        console.error('Error fetching translations by category:', error);
        return new Map();
      }

      const categoryTranslations = new Map<string, string>();
      data?.forEach(({ key, value }) => {
        categoryTranslations.set(key, value);
      });

      return categoryTranslations;
    } catch (error) {
      console.error('Failed to get translations by category:', error);
      return new Map();
    }
  }

  async getAllTranslationKeys(): Promise<string[]> {
    try {
      if (!supabase) {
        console.error('Supabase client not available for translation keys');
        return [];
      }

      const { data, error } = await supabase
        .from('translations')
        .select('key')
        .eq('language', 'en'); // Use English as base for all keys

      if (error) {
        console.error('Error fetching translation keys:', error);
        return [];
      }

      return data?.map(({ key }) => key) || [];
    } catch (error) {
      console.error('Failed to get translation keys:', error);
      return [];
    }
  }

  async getMissingTranslations(language: Language): Promise<string[]> {
    const allKeys = await this.getAllTranslationKeys();
    const languageTranslations = await this.getTranslationsByLanguage(language);
    
    return allKeys.filter(key => !languageTranslations.has(key));
  }

  // Seed initial translations from local data
  async seedTranslations(): Promise<void> {
    console.log('Seeding translations to Supabase...');
    
    const translationsToSeed: Array<{
      key: string;
      language: Language;
      value: string;
      category: string;
    }> = [];

    Object.entries(translations).forEach(([key, languageMap]) => {
      Object.entries(languageMap).forEach(([lang, value]) => {
        translationsToSeed.push({
          key,
          language: lang as Language,
          value,
          category: this.getCategoryFromKey(key)
        });
      });
    });

    // Insert in batches to avoid overwhelming Supabase
    const batchSize = 100;
    for (let i = 0; i < translationsToSeed.length; i += batchSize) {
      const batch = translationsToSeed.slice(i, i + batchSize);
      try {
        if (!supabase) {
          console.error('Supabase client not available for seeding batch');
          continue;
        }

        const { error } = await supabase
          .from('translations')
          .upsert(batch, { 
            onConflict: 'key,language',
            ignoreDuplicates: false 
          });

        if (error) {
          console.error(`Error seeding translation batch ${i}-${i + batchSize}:`, error);
        } else {
          console.log(`Seeded translation batch ${i}-${i + batchSize}`);
        }
      } catch (error) {
        console.error(`Failed to seed translation batch ${i}-${i + batchSize}:`, error);
      }
    }

    console.log(`Completed seeding ${translationsToSeed.length} translations`);
    await this.loadAllTranslations(); // Refresh cache
  }

  private getCategoryFromKey(key: string): string {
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
    return 'ui';
  }
}

export const supabaseTranslationService = new SupabaseTranslationService();