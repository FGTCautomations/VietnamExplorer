// Comprehensive TypeScript definitions for Leo Loves Travel App

export interface Destination {
  id: number;
  slug: string;
  name_key: string;
  description_key: string;
  image_url?: string;
  rating?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Attraction {
  id: number;
  destination_id: number;
  name_key: string;
  description_key: string;
  category: string;
  price?: string;
  rating?: number;
  website_url?: string;
  image_url?: string;
  created_at?: string;
  image_id?: string;
}

export interface Restaurant {
  id: number;
  name_key: string;
  description_key: string;
  destination_id: number;
  category: string;
  price_range?: string;
  rating?: string;
  image_url?: string;
  address?: string;
  phone?: string;
  openingHours?: string;
  specialties?: string;
  ambiance?: string;
  dietaryOptions?: string;
  averageMealDuration?: number;
  reservationRequired?: boolean;
  wifiAvailable?: boolean;
  parkingAvailable?: boolean;
  website?: string;
  googleMapsUrl?: string;
}

export interface Festival {
  id: number;
  destination_id: number;
  name_key: string;
  description_key: string;
  date: string;
  category: string;
  image_url?: string;
  location?: string;
  duration?: string;
  ticket_pricing?: string;
  visitor_tips?: string;
  cultural_importance?: string;
  activities?: string;
}

export interface User {
  id: string;
  email: string;
  isAdmin: boolean;
  hasPaidAccess: boolean;
  createdAt: string;
}

export interface Translation {
  key: string;
  value: string;
  language: string;
  created_at?: string;
  updated_at?: string;
}

export interface TransportOption {
  id: number;
  name: string;
  type: string;
  description: string;
  price: string;
  image_url: string;
  features: string[];
}

export interface UserPhoto {
  id: number;
  user_id: string;
  filename: string;
  original_name: string;
  file_size: number;
  mime_type: string;
  uploaded_at: string;
}

export interface ItineraryEntry {
  id: number;
  user_id: string;
  date: string;
  title: string;
  description?: string;
  time?: string;
  location?: string;
  created_at: string;
}

export interface SavedItem {
  id: number;
  user_id: string;
  item_type: 'destination' | 'attraction' | 'restaurant' | 'festival';
  item_id: number;
  item_name: string;
  item_image?: string;
  saved_at: string;
}

export interface TravelPeriod {
  userId: string;
  startDate: string;
  endDate: string;
  createdAt: Date;
}

export interface ImageData {
  id: number;
  url: string;
  category: string;
  alt_text?: string;
  created_at: string;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface DestinationWithCounts extends Destination {
  attractionCount: number;
  imageUrl?: string;
}

export interface AttractionWithDetails extends Attraction {
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface RestaurantWithEnhancements extends Restaurant {
  photos?: string[];
  google_place_id?: string;
  imageUrl?: string;
}

export interface FestivalWithLocation extends Festival {
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface SignupForm {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ItineraryForm {
  date: string;
  title: string;
  description?: string;
  time?: string;
  location?: string;
}

export interface TravelPeriodForm {
  startDate: string;
  endDate: string;
}

// Component Props Types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface RestaurantModalProps extends ModalProps {
  restaurant: Restaurant | null;
}

export interface FestivalModalProps extends ModalProps {
  festival: Festival | null;
}

export interface AttractionDetailProps {
  attractionId: string;
}

export interface DestinationDetailProps {
  destinationSlug: string;
}

// Cache Types
export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

// Translation System Types
export interface TranslationService {
  getTranslations(language: string): Promise<Record<string, string>>;
  getTranslation(key: string, language: string): Promise<string | null>;
  createTranslation(key: string, language: string, value: string): Promise<Translation>;
  updateTranslation(key: string, language: string, value: string): Promise<Translation>;
  deleteTranslation(key: string, language: string): Promise<void>;
}

// Admin Types
export interface AdminImageWrapperProps {
  imageId: number;
  imageUrl: string;
  category: string;
  className?: string;
  children: React.ReactNode;
}

export interface ImageReplaceOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  imageId: number;
  currentImageUrl: string;
  category: string;
}

// Language Support
export type SupportedLanguage = 'en' | 'vi' | 'zh' | 'es' | 'fr';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

export interface ValidationError {
  field: string;
  message: string;
}

// Search Types
export interface SearchResult<T> {
  items: T[];
  total: number;
  query: string;
}

// Utility Types
export type Nullable<T> = T | null;
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & {
  [P in K]-?: T[P];
};