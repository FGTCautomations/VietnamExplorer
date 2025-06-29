import { Language } from './translationSystem';
import { translations } from './translationSystem';

interface DatabaseTranslation {
  key: string;
  language: string;
  value: string;
  category?: string;
}

class DatabaseTranslationService {
  private cache = new Map<string, Map<string, string>>();
  private isInitialized = false;

  async initialize() {
    try {
      console.log('Initializing database translation service...');
      this.cache.clear(); // Clear cache to force fresh load
      await this.loadAllTranslations();
      this.isInitialized = true;
      console.log('Database translation service initialized successfully');
    } catch (error) {
      console.error('Failed to initialize database translation service:', error);
      // Fall back to local translations if database fails
      this.loadLocalTranslations();
      this.isInitialized = true;
    }
  }

  private async loadAllTranslations() {
    const languages: Language[] = ['en', 'vi', 'zh', 'es', 'fr'];
    
    for (const language of languages) {
      try {
        const response = await fetch(`/api/translations/${language}`);
        if (response.ok) {
          const data = await response.json();
          const languageMap = new Map<string, string>();
          
          Object.entries(data).forEach(([key, value]) => {
            languageMap.set(key, value as string);
          });
        
          this.cache.set(language, languageMap);
          console.log(`Loaded ${languageMap.size} ${language} translations from database`);
          
          // Debug: Log some key translations to verify loading
          if (language === 'en') {
            console.log('Sample translations:', {
              'travel.your_travel_period': languageMap.get('travel.your_travel_period'),
              'destinations.all': languageMap.get('destinations.all'),
              'nav.destinations': languageMap.get('nav.destinations')
            });
          }
        } else {
          console.error(`Failed to load ${language} translations:`, response.status);
        }
      } catch (error) {
        console.error(`Error loading ${language} translations:`, error);
      }
    }
  }

  private loadLocalTranslations() {
    console.log('Loading local fallback translations...');
    Object.entries(translations).forEach(([key, translationData]) => {
      Object.entries(translationData).forEach(([lang, value]) => {
        if (lang !== 'key' && typeof value === 'string') {
          if (!this.cache.has(lang)) {
            this.cache.set(lang, new Map());
          }
          this.cache.get(lang)!.set(key, value);
        }
      });
    });
  }

  getCachedTranslation(key: string, language: string): string | null {
    const languageMap = this.cache.get(language);
    if (languageMap && languageMap.has(key)) {
      return languageMap.get(key) || null;
    }
    return null;
  }

  translate(key: string, language: Language, fallback?: string): string {
    const languageMap = this.cache.get(language);
    if (languageMap && languageMap.has(key)) {
      return languageMap.get(key)!;
    }
    
    // Try fallback to English if available
    if (language !== 'en') {
      const englishMap = this.cache.get('en');
      if (englishMap && englishMap.has(key)) {
        return englishMap.get(key)!;
      }
    }
    
    // Use provided fallback or return key
    return fallback || key;
  }

  async refreshTranslations(language?: Language) {
    if (language) {
      try {
        const response = await fetch(`/api/translations/${language}`);
        if (response.ok) {
          const translationsData: DatabaseTranslation[] = await response.json();
          const languageMap = new Map<string, string>();
          
          translationsData.forEach(translation => {
            languageMap.set(translation.key, translation.value);
          });
          
          this.cache.set(language, languageMap);
          console.log(`Refreshed ${languageMap.size} ${language} translations`);
        }
      } catch (error) {
        console.error(`Error refreshing ${language} translations:`, error);
      }
    } else {
      // Refresh all languages
      await this.loadAllTranslations();
    }
  }

  getLanguageTranslations(language: string): Map<string, string> {
    return this.cache.get(language) || new Map();
  }
}

export const databaseTranslationService = new DatabaseTranslationService();