// Refactored Data Service - Clean Architecture with Proper Types
import { Destination, Attraction, Restaurant, Festival, ApiResponse } from "@shared/types";
import { fallbackDestinations, fallbackAttractions, fallbackRestaurants, fallbackFestivals } from "../fallbackData";

export class DataService {
  private storage: any;
  private appCache: any;
  
  constructor(storage: any, appCache: any) {
    this.storage = storage;
    this.appCache = appCache;
  }

  // Destinations
  async getDestinations(): Promise<ApiResponse<Destination[]>> {
    try {
      const cacheKey = "destinations";
      const cached = this.appCache.get(cacheKey);
      
      if (cached) {
        return { data: cached };
      }

      const destinations = await this.storage.getDestinations();
      
      if (destinations && destinations.length > 0) {
        this.appCache.set(cacheKey, destinations);
        return { data: destinations };
      }
      
      // Use fallback if no database data
      this.appCache.set(cacheKey, fallbackDestinations);
      return { data: fallbackDestinations };
      
    } catch (error: any) {
      console.error("Error in getDestinations:", error);
      return { 
        data: fallbackDestinations, 
        error: "Failed to fetch destinations from database, using fallback data" 
      };
    }
  }

  async getDestinationBySlug(slug: string): Promise<ApiResponse<Destination>> {
    try {
      const destinations = await this.getDestinations();
      const destination = destinations.data?.find((d: any) => d.slug === slug);
      
      if (destination) {
        return { data: destination };
      }
      
      return { error: "Destination not found" };
    } catch (error: any) {
      console.error("Error in getDestinationBySlug:", error);
      return { error: "Failed to fetch destination" };
    }
  }

  // Attractions
  async getAttractionsByDestination(destinationId: number): Promise<ApiResponse<Attraction[]>> {
    try {
      const cacheKey = `attractions:${destinationId}`;
      const cached = this.appCache.get(cacheKey);
      
      if (cached) {
        return { data: cached };
      }

      const attractions = await this.storage.getAttractionsByDestination(destinationId);
      
      if (attractions && attractions.length > 0) {
        this.appCache.set(cacheKey, attractions, 5 * 60 * 1000); // 5 minutes
        return { data: attractions };
      }
      
      // Use fallback data
      const fallbackAttractionData = fallbackAttractions.filter(a => a.destination_id === destinationId);
      this.appCache.set(cacheKey, fallbackAttractionData, 5 * 60 * 1000);
      return { data: fallbackAttractionData };
      
    } catch (error: any) {
      console.error("Error in getAttractionsByDestination:", error);
      const fallbackAttractionData = fallbackAttractions.filter(a => a.destination_id === destinationId);
      return { 
        data: fallbackAttractionData, 
        error: "Failed to fetch attractions from database, using fallback data" 
      };
    }
  }

  // Restaurants
  async getRestaurantsByDestination(destinationId: number): Promise<ApiResponse<Restaurant[]>> {
    try {
      const cacheKey = `restaurants:${destinationId}`;
      const cached = this.appCache.get(cacheKey);
      
      if (cached) {
        return { data: cached };
      }

      const restaurants = await this.storage.getRestaurantsByDestination(destinationId);
      
      if (restaurants && restaurants.length > 0) {
        this.appCache.set(cacheKey, restaurants, 3 * 60 * 1000); // 3 minutes
        return { data: restaurants };
      }
      
      // Use comprehensive fallback data
      const fallbackRestaurantData = fallbackRestaurants
        .filter(r => r.destination_id === destinationId)
        .map(restaurant => ({
          id: restaurant.id,
          name_key: restaurant.nameKey,
          description_key: restaurant.descriptionKey,
          destination_id: restaurant.destinationId,
          category: restaurant.category,
          price_range: restaurant.priceRange,
          rating: restaurant.rating,
          image_url: restaurant.imageUrl,
          address: restaurant.address,
          phone: restaurant.phone,
          openingHours: restaurant.openingHours,
          specialties: restaurant.specialties,
          ambiance: restaurant.ambiance,
          dietaryOptions: restaurant.dietaryOptions,
          averageMealDuration: restaurant.averageMealDuration,
          reservationRequired: restaurant.reservationRequired,
          wifiAvailable: restaurant.wifiAvailable,
          parkingAvailable: restaurant.parkingAvailable,
          website: restaurant.website,
          googleMapsUrl: restaurant.googleMapsUrl
        }));
      
      console.log(`Loaded ${fallbackRestaurantData.length} restaurants from comprehensive fallback data for destination ${destinationId}`);
      this.appCache.set(cacheKey, fallbackRestaurantData, 3 * 60 * 1000);
      return { data: fallbackRestaurantData };
      
    } catch (error: any) {
      console.error("Error in getRestaurantsByDestination:", error);
      const fallbackRestaurantData = fallbackRestaurants.filter(r => r.destination_id === destinationId);
      return { 
        data: fallbackRestaurantData, 
        error: "Failed to fetch restaurants from database, using fallback data" 
      };
    }
  }

  // Festivals
  async getFestivalsByDestination(destinationId: number, params?: any): Promise<ApiResponse<Festival[]>> {
    try {
      const cacheKey = `festivals:${destinationId}`;
      const cached = this.appCache.get(cacheKey);
      
      if (cached) {
        return { data: cached };
      }

      const festivals = await this.storage.getFestivalsByDestination(destinationId);
      
      if (festivals && festivals.length > 0) {
        this.appCache.set(cacheKey, festivals, 10 * 60 * 1000); // 10 minutes
        return { data: festivals };
      }
      
      // Use fallback data
      const fallbackFestivalData = fallbackFestivals.filter(f => f.destination_id === destinationId);
      this.appCache.set(cacheKey, fallbackFestivalData, 10 * 60 * 1000);
      return { data: fallbackFestivalData };
      
    } catch (error: any) {
      console.error("Error in getFestivalsByDestination:", error);
      const fallbackFestivalData = fallbackFestivals.filter(f => f.destination_id === destinationId);
      return { 
        data: fallbackFestivalData, 
        error: "Failed to fetch festivals from database, using fallback data" 
      };
    }
  }

  // Attraction Counts
  async getAttractionCounts(): Promise<ApiResponse<Record<number, number>>> {
    try {
      const cacheKey = "attractionCounts";
      const cached = this.appCache.get(cacheKey);
      
      if (cached) {
        return { data: cached };
      }

      const counts = await this.storage.getAttractionCounts();
      
      if (counts && Object.keys(counts).length > 0) {
        this.appCache.set(cacheKey, counts);
        return { data: counts };
      }
      
      // Generate fallback counts
      const fallbackCounts: Record<number, number> = {};
      fallbackDestinations.forEach(dest => {
        fallbackCounts[dest.id] = fallbackAttractions.filter(a => a.destination_id === dest.id).length;
      });
      
      this.appCache.set(cacheKey, fallbackCounts);
      return { data: fallbackCounts };
      
    } catch (error: any) {
      console.error("Error in getAttractionCounts:", error);
      return { data: {}, error: "Failed to fetch attraction counts" };
    }
  }

  // Featured Destinations
  getFeaturedDestinations(): Destination[] {
    return fallbackDestinations.slice(0, 2); // First 2 destinations as featured
  }

  // Utilities
  clearCache(pattern?: string): void {
    if (pattern) {
      this.appCache.clear();
    } else {
      this.appCache.clear();
    }
  }

  // Health Check
  async healthCheck(): Promise<{ status: string; timestamp: string; cache: any }> {
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      cache: {
        size: this.appCache.cache?.size || 0
      }
    };
  }
}

// Export singleton instance
export const createDataService = (storage: any, appCache: any) => new DataService(storage, appCache);