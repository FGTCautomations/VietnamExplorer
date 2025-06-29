import type { Express } from "express";
import { supabaseTranslationService } from './supabaseTranslationSystem';

export function setupTranslationRoutes(app: Express) {
  // Initialize the translation system
  supabaseTranslationService.initialize().catch(console.error);
  
  // Get translations for a specific language
  app.get('/api/translations/:language', async (req, res) => {
    try {
      const { language } = req.params;
      
      // Validate language parameter
      const validLanguages = ['en', 'vi', 'zh', 'es', 'fr'];
      if (!validLanguages.includes(language)) {
        return res.status(400).json({ error: 'Invalid language code' });
      }
      
      const translations = await supabaseTranslationService.getTranslations(language);
      
      res.json(translations);
    } catch (error) {
      console.error(`Error fetching ${req.params.language} translations:`, error);
      res.status(500).json({ error: 'Failed to fetch translations' });
    }
  });
  
  // Get all available languages
  app.get('/api/translations', async (req, res) => {
    try {
      const languages = ['en', 'vi', 'zh', 'es', 'fr'];
      const allTranslations: Record<string, Record<string, string>> = {};
      
      for (const lang of languages) {
        allTranslations[lang] = await supabaseTranslationService.getTranslations(lang);
      }
      
      res.json(allTranslations);
    } catch (error) {
      console.error('Error fetching all translations:', error);
      res.status(500).json({ error: 'Failed to fetch translations' });
    }
  });
  
  // Health check for translation system
  app.get('/api/translations/health', async (req, res) => {
    try {
      const englishTranslations = await supabaseTranslationService.getTranslations('en');
      const translationCount = Object.keys(englishTranslations).length;
      
      res.json({
        status: 'healthy',
        translationCount,
        languages: ['en', 'vi', 'zh', 'es', 'fr'],
        sampleKeys: Object.keys(englishTranslations).slice(0, 5)
      });
    } catch (error) {
      console.error('Translation health check failed:', error);
      res.status(500).json({ 
        status: 'unhealthy',
        error: 'Translation system not responding'
      });
    }
  });
}