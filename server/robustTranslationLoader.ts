import { pool } from './db';

interface TranslationData {
  [language: string]: Record<string, string>;
}

class RobustTranslationLoader {
  private cache: TranslationData = {};
  private isLoaded = false;

  async loadAllTranslations(): Promise<void> {
    if (this.isLoaded) return;

    try {
      console.log('Loading all translations from Supabase database...');
      
      // Get all translations in one query
      const client = await pool.connect();
      try {
        const result = await client.query('SELECT key, language, value FROM translations ORDER BY language, key');
        
        // Organize by language
        for (const row of result.rows) {
          if (!this.cache[row.language]) {
            this.cache[row.language] = {};
          }
          this.cache[row.language][row.key] = row.value;
        }

        // Log counts
        for (const [lang, translations] of Object.entries(this.cache)) {
          console.log(`Loaded ${Object.keys(translations).length} ${lang} translations from Supabase`);
        }

        this.isLoaded = true;
        console.log(`Total translations loaded: ${Object.values(this.cache).reduce((sum, lang) => sum + Object.keys(lang).length, 0)}`);
        
      } finally {
        client.release();
      }
    } catch (error) {
      console.error('Failed to load translations from Supabase:', error);
      this.isLoaded = false;
    }
  }

  getTranslations(language: string): Record<string, string> {
    return this.cache[language] || {};
  }

  isReady(): boolean {
    return this.isLoaded;
  }

  getTranslationCount(language: string): number {
    return Object.keys(this.cache[language] || {}).length;
  }
}

export const robustTranslationLoader = new RobustTranslationLoader();