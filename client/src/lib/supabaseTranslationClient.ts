class SupabaseTranslationService {
  private cache = new Map<string, Record<string, string>>();
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;
    // DISABLED: This service was competing with the complete Supabase translation dataset
    // causing only 42 translations to load instead of all 77 per language
    this.isInitialized = true;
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