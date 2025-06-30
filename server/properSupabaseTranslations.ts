import { pool } from './db';

class ProperSupabaseTranslationService {
  private cache = new Map<string, Record<string, string>>();
  private initialized = false;

  async initialize(): Promise<void> {
    if (this.initialized) return;
    
    try {
      console.log('Setting up proper Supabase translation system...');
      
      // Load all translations directly from PostgreSQL
      await this.loadTranslationsFromPostgres();
      
      this.initialized = true;
      const totalTranslations = Array.from(this.cache.values()).reduce((sum, lang) => sum + Object.keys(lang).length, 0);
      console.log(`Proper translation system ready with ${totalTranslations} translations loaded from PostgreSQL`);
    } catch (error) {
      console.error('Error initializing proper translation service:', error);
      // Initialize empty cache for all languages
      const languages = ['en', 'vi', 'zh', 'es', 'fr'];
      for (const lang of languages) {
        this.cache.set(lang, {});
      }
      this.initialized = true;
    }
  }

  private async loadTranslationsFromPostgres(): Promise<void> {
    try {
      const client = await pool.connect();
      
      try {
        // Load all translations from the database
        const result = await client.query('SELECT key, language, value FROM translations ORDER BY key, language');
        
        // Clear existing cache
        this.cache.clear();

        // Group translations by language
        const translationsByLang = new Map<string, Record<string, string>>();
        
        for (const row of result.rows) {
          const { key, language, value } = row;
          
          if (!translationsByLang.has(language)) {
            translationsByLang.set(language, {});
          }
          translationsByLang.get(language)![key] = value;
        }

        // Store in cache
        for (const [language, translationMap] of translationsByLang) {
          this.cache.set(language, translationMap);
          console.log(`Loaded ${Object.keys(translationMap).length} ${language} translations from PostgreSQL`);
        }

        // Ensure we have all required languages
        const requiredLanguages = ['en', 'vi', 'zh', 'es', 'fr'];
        for (const lang of requiredLanguages) {
          if (!this.cache.has(lang)) {
            this.cache.set(lang, {});
            console.log(`Initialized empty cache for language: ${lang}`);
          }
        }

      } finally {
        client.release();
      }

    } catch (error) {
      console.error('PostgreSQL error loading translations:', error);
      throw error;
    }
  }

  async getTranslations(language: string): Promise<Record<string, string>> {
    if (!this.initialized) {
      await this.initialize();
    }

    return this.cache.get(language) || {};
  }

  async getTranslationCount(): Promise<number> {
    if (!this.initialized) {
      await this.initialize();
    }

    return Array.from(this.cache.values()).reduce((sum, lang) => sum + Object.keys(lang).length, 0);
  }
}

export const properSupabaseTranslationService = new ProperSupabaseTranslationService();