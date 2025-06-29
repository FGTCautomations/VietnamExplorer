class SupabaseTranslationService {
  private cache = new Map<string, Record<string, string>>();
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;

    try {
      // Initialize cache for all languages by fetching from Supabase API
      const languages = ['en', 'vi', 'zh', 'es', 'fr'];
      
      for (const language of languages) {
        try {
          await this.loadTranslations(language);
        } catch (error) {
          console.error(`Error loading ${language} translations:`, error);
        }
      }

      this.isInitialized = true;
      console.log('Database translation service initialized successfully');
      console.log('Translation service connected to Supabase');
    } catch (error) {
      console.error('Failed to initialize database translation service:', error);
    }
  }

  async loadTranslations(language: string): Promise<Record<string, string>> {
    try {
      // Check cache first
      const cached = this.cache.get(language);
      if (cached) {
        return cached;
      }

      // Fetch from Supabase API
      const response = await fetch(`/api/translations/${language}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const translationMap = await response.json();

      // Cache the result
      this.cache.set(language, translationMap);
      console.log(`Loaded ${Object.keys(translationMap).length} ${language} translations from database`);
      
      return translationMap;
    } catch (error) {
      console.error(`Error loading ${language} translations:`, error);
      return this.getFallbackTranslations();
    }
  }

  getFallbackTranslations(): Record<string, string> {
    return {
      'nav.destinations': 'Destinations',
      'nav.food': 'Food',
      'nav.calendar': 'Calendar',
      'nav.transport': 'Transport',
      'nav.photos': 'Photos',
      'nav.culture': 'Culture',
      'nav.currency': 'Currency',
      'common.attractions': 'attractions',
      'common.restaurants': 'restaurants',
      'common.festivals': 'festivals',
      'travel.your_travel_period': 'Your Travel Period',
      'travel.period_selector': 'Travel Period Selector',
      'destinations.featured_badge': 'Featured',
      'restaurant.category.vietnamese': 'Vietnamese'
    };
  }

  getTranslation(key: string, language: string): string {
    const translations = this.cache.get(language);
    return translations?.[key] || key;
  }

  clearCache() {
    this.cache.clear();
    this.isInitialized = false;
  }
}

export const supabaseTranslationService = new SupabaseTranslationService();