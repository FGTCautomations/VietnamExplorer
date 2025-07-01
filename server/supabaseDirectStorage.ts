import { createClient } from '@supabase/supabase-js';
import type { IStorage } from './storage';
import type { 
  Destination, 
  Attraction, 
  Restaurant, 
  Festival, 
  TransportOption, 
  User, 
  UserPhoto, 
  ItineraryEntry, 
  UserTravelPeriod,
  InsertDestination,
  InsertAttraction,
  InsertRestaurant,
  InsertFestival,
  InsertTransportOption,
  UpsertUser,
  InsertUserPhoto,
  InsertItineraryEntry
} from '@shared/schema';

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || 'https://wakwpailldteitdgxina.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY;

if (!supabaseServiceKey) {
  throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

export class SupabaseDirectStorage implements IStorage {
  // Destinations
  async getDestinations(): Promise<Destination[]> {
    const { data, error } = await supabase.from('destinations').select('*');
    if (error) throw error;
    return data || [];
  }

  async getFeaturedDestinations(): Promise<Destination[]> {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('is_featured', true);
    if (error) throw error;
    return data || [];
  }

  async getDestinationBySlug(slug: string): Promise<Destination | undefined> {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('slug', slug)
      .single();
    if (error) return undefined;
    return data;
  }

  async getDestinationById(id: number): Promise<Destination | undefined> {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('id', id)
      .single();
    if (error) return undefined;
    return data;
  }

  async createDestination(destination: InsertDestination): Promise<Destination> {
    const { data, error } = await supabase
      .from('destinations')
      .insert(destination)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateDestination(id: number, destination: Partial<InsertDestination>): Promise<Destination> {
    const { data, error } = await supabase
      .from('destinations')
      .update(destination)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteDestination(id: number): Promise<void> {
    const { error } = await supabase
      .from('destinations')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  // Attractions
  async getAttractionsByDestination(destinationId: number): Promise<Attraction[]> {
    const { data, error } = await supabase
      .from('attractions')
      .select('*')
      .eq('destination_id', destinationId);
    if (error) {
      console.error(`Error fetching attractions for destination ${destinationId}:`, error);
      return [];
    }
    console.log(`Loaded ${data?.length || 0} attractions from Supabase for destination ${destinationId}`);
    return data || [];
  }

  async getAttractionById(id: number): Promise<Attraction | undefined> {
    const { data, error } = await supabase
      .from('attractions')
      .select('*')
      .eq('id', id)
      .single();
    if (error) return undefined;
    return data;
  }

  async createAttraction(attraction: InsertAttraction): Promise<Attraction> {
    const { data, error } = await supabase
      .from('attractions')
      .insert(attraction)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateAttraction(id: number, attraction: Partial<InsertAttraction>): Promise<Attraction> {
    const { data, error } = await supabase
      .from('attractions')
      .update(attraction)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteAttraction(id: number): Promise<void> {
    const { error } = await supabase
      .from('attractions')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  // Restaurants
  async getRestaurantsByDestination(destinationId: number): Promise<Restaurant[]> {
    const { data, error } = await supabase
      .from('restaurants')
      .select('*')
      .eq('destination_id', destinationId);
    if (error) {
      console.error(`Error fetching restaurants for destination ${destinationId}:`, error);
      return [];
    }
    return data || [];
  }

  async getRestaurantById(id: number): Promise<Restaurant | undefined> {
    const { data, error } = await supabase
      .from('restaurants')
      .select('*')
      .eq('id', id)
      .single();
    if (error) return undefined;
    return data;
  }

  async createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant> {
    const { data, error } = await supabase
      .from('restaurants')
      .insert(restaurant)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateRestaurant(id: number, restaurant: Partial<InsertRestaurant>): Promise<Restaurant> {
    const { data, error } = await supabase
      .from('restaurants')
      .update(restaurant)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteRestaurant(id: number): Promise<void> {
    const { error } = await supabase
      .from('restaurants')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  // Festivals
  async getFestivalsByDestination(destinationId: number): Promise<Festival[]> {
    const { data, error } = await supabase
      .from('festivals')
      .select('*')
      .eq('destination_id', destinationId);
    if (error) {
      console.error(`Error fetching festivals for destination ${destinationId}:`, error);
      return [];
    }
    return data || [];
  }

  async getFestivalById(id: number): Promise<Festival | undefined> {
    const { data, error } = await supabase
      .from('festivals')
      .select('*')
      .eq('id', id)
      .single();
    if (error) return undefined;
    return data;
  }

  async createFestival(festival: InsertFestival): Promise<Festival> {
    const { data, error } = await supabase
      .from('festivals')
      .insert(festival)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateFestival(id: number, festival: Partial<InsertFestival>): Promise<Festival> {
    const { data, error } = await supabase
      .from('festivals')
      .update(festival)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteFestival(id: number): Promise<void> {
    const { error } = await supabase
      .from('festivals')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  // Transport Options
  async getTransportOptions(): Promise<TransportOption[]> {
    const { data, error } = await supabase
      .from('transport_options')
      .select('*');
    if (error) throw error;
    return data || [];
  }

  async getTransportOptionById(id: number): Promise<TransportOption | undefined> {
    const { data, error } = await supabase
      .from('transport_options')
      .select('*')
      .eq('id', id)
      .single();
    if (error) return undefined;
    return data;
  }

  async createTransportOption(transportOption: InsertTransportOption): Promise<TransportOption> {
    const { data, error } = await supabase
      .from('transport_options')
      .insert(transportOption)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateTransportOption(id: number, transportOption: Partial<InsertTransportOption>): Promise<TransportOption> {
    const { data, error } = await supabase
      .from('transport_options')
      .update(transportOption)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteTransportOption(id: number): Promise<void> {
    const { error } = await supabase
      .from('transport_options')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  // Users
  async getUserById(id: string): Promise<User | undefined> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    if (error) return undefined;
    return data;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();
    if (error) return undefined;
    return data;
  }

  async createUser(user: InsertUser): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .insert(user)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateUser(id: string, user: Partial<InsertUser>): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .update(user)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteUser(id: string): Promise<void> {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  async getUsers(): Promise<User[]> {
    const { data, error } = await supabase
      .from('users')
      .select('*');
    if (error) throw error;
    return data || [];
  }

  // User Photos
  async getUserPhotos(userId: string): Promise<UserPhoto[]> {
    const { data, error } = await supabase
      .from('user_photos')
      .select('*')
      .eq('user_id', userId);
    if (error) throw error;
    return data || [];
  }

  async createUserPhoto(photo: InsertUserPhoto): Promise<UserPhoto> {
    const { data, error } = await supabase
      .from('user_photos')
      .insert(photo)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteUserPhoto(id: number): Promise<void> {
    const { error } = await supabase
      .from('user_photos')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  // Itinerary Entries
  async getItineraryEntries(userId: string): Promise<ItineraryEntry[]> {
    const { data, error } = await supabase
      .from('itinerary_entries')
      .select('*')
      .eq('user_id', userId);
    if (error) throw error;
    return data || [];
  }

  async createItineraryEntry(entry: InsertItineraryEntry): Promise<ItineraryEntry> {
    const { data, error } = await supabase
      .from('itinerary_entries')
      .insert(entry)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateItineraryEntry(id: number, entry: Partial<InsertItineraryEntry>): Promise<ItineraryEntry> {
    const { data, error } = await supabase
      .from('itinerary_entries')
      .update(entry)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteItineraryEntry(id: number): Promise<void> {
    const { error } = await supabase
      .from('itinerary_entries')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  // Travel Periods
  async getTravelPeriod(userId: string): Promise<TravelPeriod | undefined> {
    const { data, error } = await supabase
      .from('user_travel_periods')
      .select('*')
      .eq('user_id', userId)
      .single();
    if (error) return undefined;
    return data;
  }

  async createTravelPeriod(period: InsertTravelPeriod): Promise<TravelPeriod> {
    const { data, error } = await supabase
      .from('user_travel_periods')
      .upsert(period)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateTravelPeriod(userId: string, period: Partial<InsertTravelPeriod>): Promise<TravelPeriod> {
    const { data, error } = await supabase
      .from('user_travel_periods')
      .update(period)
      .eq('user_id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  // Sessions
  async getSession(sessionId: string): Promise<Session | undefined> {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('session_id', sessionId)
      .single();
    if (error) return undefined;
    return data;
  }

  async createSession(session: InsertSession): Promise<Session> {
    const { data, error } = await supabase
      .from('sessions')
      .insert(session)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async updateSession(sessionId: string, session: Partial<InsertSession>): Promise<Session> {
    const { data, error } = await supabase
      .from('sessions')
      .update(session)
      .eq('session_id', sessionId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteSession(sessionId: string): Promise<void> {
    const { error } = await supabase
      .from('sessions')
      .delete()
      .eq('session_id', sessionId);
    if (error) throw error;
  }

  async deleteExpiredSessions(): Promise<void> {
    const { error } = await supabase
      .from('sessions')
      .delete()
      .lt('expires_at', new Date().toISOString());
    if (error) throw error;
  }
}

export const supabaseDirectStorage = new SupabaseDirectStorage();