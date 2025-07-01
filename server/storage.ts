import {
  users,
  destinations,
  attractions,
  userPhotos,
  itineraryEntries,
  restaurants,
  transportOptions,
  appImages,
  translations,
  userTravelPeriods,
  festivals,
  type User,
  type UpsertUser,
  type Destination,
  type Attraction,
  type UserPhoto,
  type ItineraryEntry,
  type Restaurant,
  type TransportOption,
  type AppImage,
  type Translation,
  type UserTravelPeriod,
  type Festival,
  type InsertDestination,
  type InsertAttraction,
  type InsertUserPhoto,
  type InsertFestival,
  type InsertItineraryEntry,
  type InsertRestaurant,
  type InsertTransportOption,
  type InsertAppImage,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, like, or, gte, lte, isNull, sql } from "drizzle-orm";
import { nanoid } from "nanoid";
import { fallbackAttractions, fallbackDestinations, fallbackRestaurants, fallbackFestivals, fallbackTransportOptions, fallbackAppImages } from "./fallbackData";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserPaymentStatus(userId: string, hasPaidAccess: boolean, stripePaymentIntentId?: string): Promise<User>;
  getAllUsers(): Promise<User[]>;
  createUser(userData: Omit<UpsertUser, 'id'> & { password: string }): Promise<User>;
  updateUser(id: string, userData: Partial<UpsertUser>): Promise<User>;
  deleteUser(id: string): Promise<void>;
  
  // Destinations
  getDestinations(): Promise<Destination[]>;
  getFeaturedDestinations(): Promise<Destination[]>;
  getDestinationBySlug(slug: string): Promise<Destination | undefined>;
  createDestination(destination: InsertDestination): Promise<Destination>;
  
  // Attractions
  getAttractionsByDestination(destinationId: number): Promise<Attraction[]>;
  getAttractionById(id: number): Promise<Attraction | undefined>;
  createAttraction(attraction: InsertAttraction): Promise<Attraction>;
  
  // User Travel Periods
  getUserTravelPeriod(userId: string): Promise<UserTravelPeriod | undefined>;
  upsertUserTravelPeriod(userId: string, startDate: string, endDate: string): Promise<UserTravelPeriod>;
  
  // User Photos
  getUserPhotos(userId: string): Promise<UserPhoto[]>;
  createUserPhoto(photo: InsertUserPhoto): Promise<UserPhoto>;
  deleteUserPhoto(userId: string, photoId: number): Promise<void>;
  
  // Itinerary
  getUserItinerary(userId: string): Promise<ItineraryEntry[]>;
  createItineraryEntry(entry: InsertItineraryEntry): Promise<ItineraryEntry>;
  updateItineraryEntry(id: number, entry: Partial<InsertItineraryEntry>): Promise<ItineraryEntry>;
  deleteItineraryEntry(userId: string, entryId: number): Promise<void>;
  
  // Restaurants
  getRestaurantsByDestination(destinationId: number): Promise<Restaurant[]>;
  getAllRestaurants(): Promise<Restaurant[]>;
  createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant>;
  updateRestaurant(id: number, restaurant: Partial<InsertRestaurant>): Promise<Restaurant>;
  deleteRestaurant(id: number): Promise<void>;
  
  // Transport
  getTransportOptions(): Promise<TransportOption[]>;
  createTransportOption(transport: InsertTransportOption): Promise<TransportOption>;
  
  // App Images
  getAppImages(category?: string): Promise<AppImage[]>;
  createAppImage(image: InsertAppImage): Promise<AppImage>;
  updateAppImage(id: number, image: Partial<InsertAppImage>): Promise<AppImage>;
  deleteAppImage(id: number): Promise<void>;
  
  // Translations
  getTranslations(language: string): Promise<Translation[]>;
  getTranslation(key: string, language: string): Promise<Translation | undefined>;
  createTranslation(key: string, language: string, value: string): Promise<Translation>;
  updateTranslation(key: string, language: string, value: string): Promise<Translation>;
  deleteTranslation(key: string, language: string): Promise<void>;
  bulkCreateTranslations(translations: Array<{key: string, language: string, value: string}>): Promise<Translation[]>;
  
  // Festivals
  getFestivalsByDestination(destinationId: number): Promise<Festival[]>;
  getFestivalsByDateRange(destinationId: number | null, startMonth: number, endMonth: number): Promise<Festival[]>;
  createFestival(festival: InsertFestival): Promise<Festival>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserPaymentStatus(userId: string, hasPaidAccess: boolean, stripePaymentIntentId?: string): Promise<User> {
    const updateData: any = { hasPaidAccess, updatedAt: new Date() };
    if (stripePaymentIntentId) {
      updateData.stripePaymentIntentId = stripePaymentIntentId;
    }
    
    const [user] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  async createUser(userData: Omit<UpsertUser, 'id'> & { password: string }): Promise<User> {
    const userId = nanoid();
    const [user] = await db
      .insert(users)
      .values({
        id: userId,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        profileImageUrl: userData.profileImageUrl,
        isAdmin: userData.isAdmin || false,
        hasPaidAccess: userData.hasPaidAccess || false,
      })
      .returning();
    return user;
  }

  async updateUser(id: string, userData: Partial<UpsertUser>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        ...userData,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async deleteUser(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  // Destinations
  async getDestinations(): Promise<Destination[]> {
    return await db.select().from(destinations).orderBy(destinations.nameKey);
  }

  async getFeaturedDestinations(): Promise<Destination[]> {
    return await db.select().from(destinations).where(eq(destinations.featured, true)).orderBy(destinations.nameKey);
  }

  async getDestinationBySlug(slug: string): Promise<Destination | undefined> {
    const [destination] = await db.select().from(destinations).where(eq(destinations.slug, slug));
    return destination;
  }

  async createDestination(destination: InsertDestination): Promise<Destination> {
    const [newDestination] = await db.insert(destinations).values(destination).returning();
    return newDestination;
  }

  // Attractions
  async getAttractionsByDestination(destinationId: number): Promise<Attraction[]> {
    try {
      return await db.select().from(attractions).where(eq(attractions.destinationId, destinationId));
    } catch (error) {
      console.log(`Database unavailable, using fallback attractions for destination: ${destinationId}`);
      const filtered = fallbackAttractions.filter(attraction => attraction.destinationId === destinationId);
      console.log(`Found ${filtered.length} attractions in fallback data for destination ${destinationId}`);
      console.log(`Total fallback attractions: ${fallbackAttractions.length}`);
      console.log(`Sample IDs found: ${filtered.slice(0, 5).map(a => a.id).join(', ')}`);
      if (filtered.length < 15) {
        console.log(`All attraction IDs for destination ${destinationId}: ${filtered.map(a => a.id).join(', ')}`);
      }
      return filtered;
    }
  }

  async getAttractionById(id: number): Promise<Attraction | undefined> {
    const [attraction] = await db.select().from(attractions).where(eq(attractions.id, id));
    return attraction || undefined;
  }

  async createAttraction(attraction: InsertAttraction): Promise<Attraction> {
    const [newAttraction] = await db.insert(attractions).values(attraction).returning();
    return newAttraction;
  }

  // User Travel Periods
  async getUserTravelPeriod(userId: string): Promise<UserTravelPeriod | undefined> {
    try {
      const [period] = await db.select().from(userTravelPeriods)
        .where(eq(userTravelPeriods.userId, userId))
        .orderBy(desc(userTravelPeriods.createdAt));
      return period;
    } catch (error) {
      console.log(`Database unavailable for travel period, using fallback cache for user: ${userId}`);
      const { travelPeriodCache } = await import('./fallbackTravelPeriod');
      const cached = travelPeriodCache.get(userId);
      if (cached) {
        return {
          id: 1,
          userId: cached.userId,
          startDate: cached.startDate,
          endDate: cached.endDate,
          createdAt: cached.createdAt
        };
      }
      return undefined;
    }
  }

  async upsertUserTravelPeriod(userId: string, startDate: string, endDate: string): Promise<UserTravelPeriod> {
    try {
      // Delete existing periods for user
      await db.delete(userTravelPeriods).where(eq(userTravelPeriods.userId, userId));
      
      // Insert new period
      const [period] = await db.insert(userTravelPeriods).values({
        userId,
        startDate,
        endDate,
      }).returning();
      return period;
    } catch (error) {
      console.log(`Database unavailable for travel period, using fallback cache for user: ${userId}`);
      const { travelPeriodCache } = await import('./fallbackTravelPeriod');
      const cached = travelPeriodCache.set(userId, startDate, endDate);
      return {
        id: 1,
        userId: cached.userId,
        startDate: cached.startDate,
        endDate: cached.endDate,
        createdAt: cached.createdAt
      };
    }
  }

  // User Photos
  async getUserPhotos(userId: string): Promise<UserPhoto[]> {
    return await db.select().from(userPhotos)
      .where(eq(userPhotos.userId, userId))
      .orderBy(desc(userPhotos.createdAt));
  }

  async createUserPhoto(photo: InsertUserPhoto): Promise<UserPhoto> {
    const [newPhoto] = await db.insert(userPhotos).values(photo).returning();
    return newPhoto;
  }

  async deleteUserPhoto(userId: string, photoId: number): Promise<void> {
    await db.delete(userPhotos).where(
      and(eq(userPhotos.id, photoId), eq(userPhotos.userId, userId))
    );
  }

  // Itinerary
  async getUserItinerary(userId: string): Promise<ItineraryEntry[]> {
    return await db.select().from(itineraryEntries)
      .where(eq(itineraryEntries.userId, userId))
      .orderBy(itineraryEntries.date);
  }

  async createItineraryEntry(entry: InsertItineraryEntry): Promise<ItineraryEntry> {
    const [newEntry] = await db.insert(itineraryEntries).values(entry).returning();
    return newEntry;
  }

  async updateItineraryEntry(id: number, entry: Partial<InsertItineraryEntry>): Promise<ItineraryEntry> {
    const [updatedEntry] = await db.update(itineraryEntries)
      .set(entry)
      .where(eq(itineraryEntries.id, id))
      .returning();
    return updatedEntry;
  }

  async deleteItineraryEntry(userId: string, entryId: number): Promise<void> {
    await db.delete(itineraryEntries).where(
      and(eq(itineraryEntries.id, entryId), eq(itineraryEntries.userId, userId))
    );
  }

  // Restaurants
  async getRestaurantsByDestination(destinationId: number): Promise<Restaurant[]> {
    try {
      return await db.select().from(restaurants)
        .where(eq(restaurants.destinationId, destinationId))
        .orderBy(desc(restaurants.rating));
    } catch (error) {
      console.log(`Database unavailable, fetching real Google Places data for destination: ${destinationId}`);
      
      // Import Google Places service and fetch real data
      const { googlePlacesService } = await import('./googlePlacesService');
      const { fallbackDestinations } = await import('./fallbackData');
      
      const destination = fallbackDestinations.find(d => d.id === destinationId);
      if (!destination) return [];
      
      const cityName = destination.nameKey;
      const googlePlaces = await googlePlacesService.searchRestaurants(cityName);
      
      if (googlePlaces.length > 0) {
        console.log(`Found ${googlePlaces.length} real Google restaurants for ${cityName}`);
        return googlePlaces.map((place, index) => 
          googlePlacesService.convertToRestaurant(place, destinationId, index)
        );
      }
      
      // Fallback to static data only if Google API fails
      const { googleTopRestaurants } = await import('./newRestaurantData');
      return googleTopRestaurants
        .filter(restaurant => restaurant.destinationId === destinationId)
        .map(restaurant => ({ 
          ...restaurant, 
          googleMapsUrl: restaurant.googleMapsUrl || null,
          website: restaurant.websiteUrl || null,
          createdAt: null,
          averageMealDuration: null,
          reservationRequired: null,
          wifiAvailable: null,
          parkingAvailable: null,
          acceptsCreditCards: null
        }))
        .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
  }

  async getAllRestaurants(): Promise<Restaurant[]> {
    try {
      return await db.select().from(restaurants).orderBy(desc(restaurants.rating));
    } catch (error) {
      console.log(`Database unavailable, fetching real Google Places data for all restaurants`);
      
      // Import Google Places service and fetch real data for major cities
      const { googlePlacesService } = await import('./googlePlacesService');
      const { fallbackDestinations } = await import('./fallbackData');
      
      const allRestaurants = [];
      const majorCities = ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Hoi An'];
      
      for (const destination of fallbackDestinations.filter(d => majorCities.includes(d.nameKey))) {
        const googlePlaces = await googlePlacesService.searchRestaurants(destination.nameKey);
        if (googlePlaces.length > 0) {
          const restaurants = googlePlaces.slice(0, 5).map((place, index) => 
            googlePlacesService.convertToRestaurant(place, destination.id, index + destination.id * 100)
          );
          allRestaurants.push(...restaurants);
        }
      }
      
      if (allRestaurants.length > 0) {
        console.log(`Found ${allRestaurants.length} real Google restaurants across major cities`);
        return allRestaurants.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
      }
      
      // Fallback to static data only if Google API fails
      const { googleTopRestaurants } = await import('./newRestaurantData');
      return googleTopRestaurants
        .map(restaurant => ({ 
          ...restaurant, 
          googleMapsUrl: restaurant.googleMapsUrl || null,
          website: restaurant.websiteUrl || null,
          createdAt: null,
          averageMealDuration: null,
          reservationRequired: null,
          wifiAvailable: null,
          parkingAvailable: null,
          acceptsCreditCards: null
        }))
        .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
  }

  async createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant> {
    const [newRestaurant] = await db.insert(restaurants).values(restaurant).returning();
    return newRestaurant;
  }

  async updateRestaurant(id: number, restaurant: Partial<InsertRestaurant>): Promise<Restaurant> {
    const [updatedRestaurant] = await db.update(restaurants)
      .set(restaurant)
      .where(eq(restaurants.id, id))
      .returning();
    return updatedRestaurant;
  }

  async deleteRestaurant(id: number): Promise<void> {
    await db.delete(restaurants).where(eq(restaurants.id, id));
  }

  // Transport
  async getTransportOptions(): Promise<TransportOption[]> {
    return await db.select().from(transportOptions).orderBy(transportOptions.nameKey);
  }

  async createTransportOption(transport: InsertTransportOption): Promise<TransportOption> {
    const [newTransport] = await db.insert(transportOptions).values(transport).returning();
    return newTransport;
  }

  // App Images
  async getAppImages(category?: string): Promise<AppImage[]> {
    if (category) {
      return await db.select().from(appImages)
        .where(and(eq(appImages.category, category), eq(appImages.isActive, true)))
        .orderBy(desc(appImages.createdAt));
    }
    return await db.select().from(appImages)
      .where(eq(appImages.isActive, true))
      .orderBy(desc(appImages.createdAt));
  }

  async createAppImage(image: InsertAppImage): Promise<AppImage> {
    const [newImage] = await db.insert(appImages).values(image).returning();
    return newImage;
  }

  async updateAppImage(id: number, image: Partial<InsertAppImage>): Promise<AppImage> {
    // Build the update object, filtering out undefined values
    const updateData: any = {};
    if (image.filename !== undefined) updateData.filename = image.filename;
    if (image.originalName !== undefined) updateData.originalName = image.originalName;
    if (image.url !== undefined) updateData.url = image.url;
    if (image.altText !== undefined) updateData.altText = image.altText;
    if (image.category !== undefined) updateData.category = image.category;

    const [updatedImage] = await db.update(appImages)
      .set(updateData)
      .where(eq(appImages.id, id))
      .returning();
    return updatedImage;
  }

  async deleteAppImage(id: number): Promise<void> {
    await db.update(appImages)
      .set({ isActive: false })
      .where(eq(appImages.id, id));
  }

  // Translations
  async getTranslations(language: string): Promise<Translation[]> {
    try {
      // Increase timeout to 15 seconds and use a more efficient query
      const result = await Promise.race([
        db.select().from(translations).where(eq(translations.language, language)).orderBy(translations.key),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Database query timeout')), 15000)
        )
      ]);
      const translationRows = result as Translation[];
      console.log(`Successfully loaded ${translationRows.length} translations for ${language} from database`);
      return translationRows;
    } catch (error) {
      console.error(`Failed to get translations for ${language}:`, error);
      // Return empty array instead of throwing to prevent cascading failures
      return [];
    }
  }

  async getTranslation(key: string, language: string): Promise<Translation | undefined> {
    const [translation] = await db.select().from(translations)
      .where(and(eq(translations.key, key), eq(translations.language, language)));
    return translation;
  }

  async createTranslation(key: string, language: string, value: string): Promise<Translation> {
    const [translation] = await db.insert(translations).values({
      key,
      language,
      value,
    }).returning();
    return translation;
  }

  async updateTranslation(key: string, language: string, value: string): Promise<Translation> {
    const [translation] = await db.update(translations)
      .set({ value })
      .where(and(eq(translations.key, key), eq(translations.language, language)))
      .returning();
    return translation;
  }

  async deleteTranslation(key: string, language: string): Promise<void> {
    await db.delete(translations)
      .where(and(eq(translations.key, key), eq(translations.language, language)));
  }

  async bulkCreateTranslations(translationsData: Array<{key: string, language: string, value: string}>): Promise<Translation[]> {
    const results = await db.insert(translations)
      .values(translationsData)
      .returning();
    return results;
  }

  // Festivals
  async getFestivalsByDestination(destinationId: number): Promise<Festival[]> {
    try {
      return await db.select().from(festivals).where(eq(festivals.destinationId, destinationId));
    } catch (error) {
      console.log(`Database unavailable, using fallback festivals for destination: ${destinationId}`);
      const { fallbackFestivals } = await import('./fallbackData');
      return fallbackFestivals.filter(festival => festival.destinationId === destinationId || festival.destinationId === null);
    }
  }

  async getFestivalsByDateRange(destinationId: number | null, startMonth: number, endMonth: number): Promise<Festival[]> {
    if (destinationId) {
      // Get festivals for specific destination + national festivals
      const destinationFestivals = await db.select().from(festivals)
        .where(eq(festivals.destinationId, destinationId));
      const nationalFestivals = await db.select().from(festivals)
        .where(isNull(festivals.destinationId));
      
      const allFestivals = [...destinationFestivals, ...nationalFestivals];
      
      // Filter by date range
      return allFestivals.filter(festival => {
        return (festival.startMonth >= startMonth && festival.endMonth <= endMonth) ||
               (festival.startMonth <= startMonth && festival.endMonth >= startMonth) ||
               (festival.startMonth <= endMonth && festival.endMonth >= endMonth);
      });
    } else {
      // Get only national festivals
      const nationalFestivals = await db.select().from(festivals)
        .where(isNull(festivals.destinationId));
      
      return nationalFestivals.filter(festival => {
        return (festival.startMonth >= startMonth && festival.endMonth <= endMonth) ||
               (festival.startMonth <= startMonth && festival.endMonth >= startMonth) ||
               (festival.startMonth <= endMonth && festival.endMonth >= endMonth);
      });
    }
  }

  async createFestival(festival: InsertFestival): Promise<Festival> {
    const [newFestival] = await db.insert(festivals).values(festival).returning();
    return newFestival;
  }
}

export const storage = new DatabaseStorage();
