import { db } from './db';
import { 
  destinations, 
  attractions, 
  restaurants, 
  festivals, 
  translations,
  users,
  userPhotos,
  itineraryEntries,
  userTravelPeriods
} from "@shared/schema";
import { eq, and, gte, lte, sql } from 'drizzle-orm';
import type { 
  Destination, 
  Attraction, 
  Restaurant, 
  Festival, 
  Translation,
  User,
  UserPhoto,
  ItineraryEntry,
  UserTravelPeriod
} from "@shared/schema";

export class FreshSupabaseStorage {
  
  // Test database connection
  async testConnection(): Promise<boolean> {
    try {
      const result = await db.execute(sql`SELECT 1 as test`);
      console.log('✅ Fresh Supabase connection test passed');
      return true;
    } catch (error) {
      console.error('❌ Fresh Supabase connection test failed:', error);
      return false;
    }
  }

  // Get all destinations
  async getDestinations(): Promise<Destination[]> {
    try {
      console.log('🔍 Fetching destinations from Supabase...');
      const result = await db.select().from(destinations);
      console.log(`✅ Fetched ${result.length} destinations from Supabase`);
      return result;
    } catch (error) {
      console.error('❌ Error fetching destinations:', error);
      throw error;
    }
  }

  // Get destination by ID
  async getDestinationById(id: number): Promise<Destination | null> {
    try {
      console.log(`🔍 Fetching destination ${id} from Supabase...`);
      const result = await db.select().from(destinations).where(eq(destinations.id, id));
      if (result.length === 0) return null;
      console.log(`✅ Fetched destination ${id} from Supabase`);
      return result[0];
    } catch (error) {
      console.error(`❌ Error fetching destination ${id}:`, error);
      throw error;
    }
  }

  // Get attractions by destination
  async getAttractionsByDestination(destinationId: number): Promise<Attraction[]> {
    try {
      console.log(`🔍 Fetching attractions for destination ${destinationId}...`);
      const result = await db.select()
        .from(attractions)
        .where(eq(attractions.destinationId, destinationId));
      console.log(`✅ Fetched ${result.length} attractions for destination ${destinationId}`);
      return result;
    } catch (error) {
      console.error(`❌ Error fetching attractions for destination ${destinationId}:`, error);
      throw error;
    }
  }

  // Get restaurants by destination
  async getRestaurantsByDestination(destinationId: number): Promise<Restaurant[]> {
    try {
      console.log(`🔍 Fetching restaurants for destination ${destinationId}...`);
      const result = await db.select()
        .from(restaurants)
        .where(eq(restaurants.destinationId, destinationId));
      console.log(`✅ Fetched ${result.length} restaurants for destination ${destinationId}`);
      return result;
    } catch (error) {
      console.error(`❌ Error fetching restaurants for destination ${destinationId}:`, error);
      throw error;
    }
  }

  // Get festivals by destination
  async getFestivalsByDestination(destinationId: number): Promise<Festival[]> {
    try {
      console.log(`🔍 Fetching festivals for destination ${destinationId}...`);
      const result = await db.select()
        .from(festivals)
        .where(eq(festivals.destinationId, destinationId));
      console.log(`✅ Fetched ${result.length} festivals for destination ${destinationId}`);
      return result;
    } catch (error) {
      console.error(`❌ Error fetching festivals for destination ${destinationId}:`, error);
      throw error;
    }
  }

  // Get all festivals
  async getAllFestivals(): Promise<Festival[]> {
    try {
      console.log('🔍 Fetching all festivals from Supabase...');
      const result = await db.select().from(festivals);
      console.log(`✅ Fetched ${result.length} festivals from Supabase`);
      return result;
    } catch (error) {
      console.error('❌ Error fetching all festivals:', error);
      throw error;
    }
  }

  // Get translations by language
  async getTranslationsByLanguage(language: string): Promise<Translation[]> {
    try {
      console.log(`🔍 Fetching ${language} translations from Supabase...`);
      const result = await db.select()
        .from(translations)
        .where(eq(translations.language, language));
      console.log(`✅ Fetched ${result.length} ${language} translations from Supabase`);
      return result;
    } catch (error) {
      console.error(`❌ Error fetching ${language} translations:`, error);
      throw error;
    }
  }

  // Get user by ID
  async getUserById(id: string): Promise<User | null> {
    try {
      console.log(`🔍 Fetching user ${id} from Supabase...`);
      const result = await db.select().from(users).where(eq(users.id, id));
      if (result.length === 0) return null;
      console.log(`✅ Fetched user ${id} from Supabase`);
      return result[0];
    } catch (error) {
      console.error(`❌ Error fetching user ${id}:`, error);
      throw error;
    }
  }

  // Count attractions by destination
  async getAttractionCounts(): Promise<Record<number, number>> {
    try {
      console.log('🔍 Fetching attraction counts from Supabase...');
      const result = await db
        .select({
          destinationId: attractions.destinationId,
          count: sql<number>`count(*)`
        })
        .from(attractions)
        .groupBy(attractions.destinationId);
      
      const counts: Record<number, number> = {};
      result.forEach(row => {
        if (row.destinationId) {
          counts[row.destinationId] = Number(row.count);
        }
      });
      
      console.log(`✅ Fetched attraction counts for ${Object.keys(counts).length} destinations`);
      return counts;
    } catch (error) {
      console.error('❌ Error fetching attraction counts:', error);
      throw error;
    }
  }
}

// Export a singleton instance
export const freshSupabaseStorage = new FreshSupabaseStorage();