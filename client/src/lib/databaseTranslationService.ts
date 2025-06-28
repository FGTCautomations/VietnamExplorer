import React from "react";
import { apiRequest } from "./queryClient";

export type Language = 'en' | 'vi' | 'zh' | 'es' | 'fr';

interface Translation {
  id: number;
  key: string;
  language: string;
  value: string;
  category?: string;
}

class DatabaseTranslationService {
  private currentLanguage: Language = 'en';
  public translationsCache: Map<string, Translation[]> = new Map();
  private loadingPromises: Map<string, Promise<Translation[]>> = new Map();

  async loadTranslations(language: Language): Promise<Translation[]> {
    const cacheKey = language;
    
    // Return cached translations if available
    if (this.translationsCache.has(cacheKey)) {
      return this.translationsCache.get(cacheKey)!;
    }

    // Return existing promise if already loading
    if (this.loadingPromises.has(cacheKey)) {
      return this.loadingPromises.get(cacheKey)!;
    }

    // Create new loading promise
    const loadingPromise = this.fetchTranslations(language);
    this.loadingPromises.set(cacheKey, loadingPromise);

    try {
      const translations = await loadingPromise;
      this.translationsCache.set(cacheKey, translations);
      this.loadingPromises.delete(cacheKey);
      return translations;
    } catch (error) {
      this.loadingPromises.delete(cacheKey);
      console.error(`Failed to load translations for ${language}:`, error);
      return [];
    }
  }

  private async fetchTranslations(language: Language): Promise<Translation[]> {
    try {
      const response = await fetch(`/api/translations/${language}`);
      const data = await response.json();
      return data || [];
    } catch (error) {
      console.error(`Failed to fetch translations for ${language}:`, error);
      return [];
    }
  }

  async setLanguage(language: Language): Promise<void> {
    this.currentLanguage = language;
    localStorage.setItem('leo-travel-language', language);
    
    // Preload translations for the new language
    await this.loadTranslations(language);
    
    // Notify components of language change
    window.dispatchEvent(new CustomEvent('languageChange', { detail: { language } }));
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage;
  }

  async translate(key: string, fallback?: string): Promise<string> {
    try {
      const translations = await this.loadTranslations(this.currentLanguage);
      const translation = translations.find(t => t.key === key);
      
      if (translation) {
        return translation.value;
      }

      // Try English as fallback
      if (this.currentLanguage !== 'en') {
        const englishTranslations = await this.loadTranslations('en');
        const englishTranslation = englishTranslations.find(t => t.key === key);
        if (englishTranslation) {
          return englishTranslation.value;
        }
      }

      // Return fallback or key
      return fallback || key;
    } catch (error) {
      console.error(`Translation error for key "${key}":`, error);
      return fallback || key;
    }
  }

  async translateByCategory(category: string): Promise<Record<string, string>> {
    try {
      const response = await fetch(`/api/translations/${this.currentLanguage}/category/${category}`);
      const translations = await response.json() || [];
      
      const result: Record<string, string> = {};
      translations.forEach((t: Translation) => {
        result[t.key] = t.value;
      });
      
      return result;
    } catch (error) {
      console.error(`Failed to load translations for category "${category}":`, error);
      return {};
    }
  }

  // Initialize language from localStorage
  initializeLanguage(): void {
    const savedLanguage = localStorage.getItem('leo-travel-language') as Language;
    if (savedLanguage && ['en', 'vi', 'zh', 'es', 'fr'].includes(savedLanguage)) {
      this.currentLanguage = savedLanguage;
    }
  }

  // Clear cache when needed
  clearCache(): void {
    this.translationsCache.clear();
    this.loadingPromises.clear();
  }
}

export const databaseTranslationService = new DatabaseTranslationService();

// React hook for database translations
export function useDatabaseTranslation() {
  const [language, setLanguageState] = React.useState<Language>(
    databaseTranslationService.getCurrentLanguage()
  );
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    databaseTranslationService.initializeLanguage();
    setLanguageState(databaseTranslationService.getCurrentLanguage());

    const handleLanguageChange = (event: CustomEvent) => {
      setLanguageState(event.detail.language);
    };

    window.addEventListener('languageChange', handleLanguageChange as EventListener);
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange as EventListener);
    };
  }, []);

  const setLanguage = async (newLanguage: Language) => {
    setIsLoading(true);
    try {
      await databaseTranslationService.setLanguage(newLanguage);
      setLanguageState(newLanguage);
    } catch (error) {
      console.error('Failed to set language:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const t = async (key: string, fallback?: string): Promise<string> => {
    return databaseTranslationService.translate(key, fallback);
  };

  const tSync = (key: string, fallback?: string): string => {
    // Synchronous version that uses cached data
    const translations = databaseTranslationService.translationsCache.get(language) || [];
    const translation = translations.find(t => t.key === key);
    return translation?.value || fallback || key;
  };

  return {
    language,
    setLanguage,
    t,
    tSync,
    isLoading,
  };
}

// Simple synchronous translation hook for immediate use
export function useTranslationSync() {
  const { tSync, language } = useDatabaseTranslation();
  return { t: tSync, language };
}