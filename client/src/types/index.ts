// Central type definitions for the application
export interface Destination {
  id: number;
  nameKey: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  isFeatured: boolean;
  attractionCount?: number;
  attraction_count?: number;
  attractions?: number;
  rating?: number;
}

export interface Attraction {
  id: number;
  nameKey: string;
  destinationId: number;
  description?: string;
  imageUrl?: string;
  rating?: string;
  price?: string;
  openingHours?: string;
  websiteUrl?: string;
  address?: string;
  culturalSignificance?: string;
  ticketPrice?: string;
}

export interface Restaurant {
  id: number;
  nameKey: string;
  destinationId: number;
  rating: string | number;
  priceRange: string;
  address: string;
  phone?: string;
  description?: string;
  specialties?: string;
  ambiance?: string;
  imageUrl?: string;
  openingHours?: string;
  websiteUrl?: string;
  dietaryOptions?: string;
  amenities?: string;
}

export interface Festival {
  id: number;
  nameKey: string;
  destinationId: number;
  startDate: string;
  endDate: string;
  startMonth: number;
  endMonth: number;
  description?: string;
  location?: string;
  ticketPrice?: string;
  duration?: string;
  culturalImportance?: string;
  activities?: string;
  visitorTips?: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  isAdmin: boolean;
  hasPaidAccess: boolean;
  stripeCustomerId?: string;
  stripePaymentIntentId?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface UserTravelPeriod {
  id: number;
  userId: string;
  startDate: string;
  endDate: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ItineraryEntry {
  id: number;
  userId: string;
  title: string;
  description?: string;
  date: string;
  time?: string;
  location?: string;
  createdAt: Date;
}

export interface UserPhoto {
  id: number;
  userId: string;
  filename: string;
  originalName: string;
  imageUrl: string;
  caption?: string;
  createdAt: Date;
}

export interface TransportOption {
  id: number;
  type: string;
  name: string;
  description: string;
  priceRange: string;
  duration?: string;
  fromLocation?: string;
  toLocation?: string;
  bookingUrl?: string;
}

export interface AppImage {
  id: number;
  category: string;
  url: string;
  filename: string;
  originalName: string;
  altText?: string;
  isActive?: boolean;
}

export interface Translation {
  id: number;
  key: string;
  language: string;
  value: string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

// Language types
export type Language = 'en' | 'vi' | 'zh' | 'es' | 'fr';

// Admin management types
export type ManagementSection = 'destinations' | 'attractions' | 'restaurants' | 'festivals' | 'transport' | 'translations' | 'images' | 'users';

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Form types for creating new entities
export interface CreateDestinationForm {
  nameKey: string;
  descriptionKey: string;
  imageUrl?: string;
  rating?: string;
  category?: string;
}

export interface CreateRestaurantForm {
  nameKey: string;
  destinationId: number;
  rating?: string;
  priceRange?: string;
  address?: string;
  phone?: string;
  openingHours?: string;
  specialties?: string;
  ambiance?: string;
  dietaryOptions?: string;
  amenities?: string;
  descriptionKey: string;
  category: string;
}

export interface CreateAttractionForm {
  nameKey: string;
  destinationId: number;
  category: string;
  descriptionKey: string;
  imageUrl?: string;
  rating?: string;
  price?: string;
  openingHours?: string;
  address?: string;
  websiteUrl?: string;
  culturalSignificance?: string;
}

export interface CreateFestivalForm {
  nameKey: string;
  destinationId: number;
  startMonth: number;
  endMonth: number;
  descriptionKey?: string;
  imageUrl?: string;
  location?: string;
  ticketPrice?: string;
  duration?: string;
  culturalImportance?: string;
  activities?: string;
  category?: string;
}

export interface CreateItineraryEntryForm {
  date: string;
  title: string;
  description?: string;
  location?: string;
  time?: string;
}

// Form types
export interface CreateDestinationForm {
  nameKey: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  isFeatured: boolean;
}

export interface CreateAttractionForm {
  nameKey: string;
  destinationId: number;
  description?: string;
  imageUrl?: string;
  rating?: string;
  price?: string;
  openingHours?: string;
  websiteUrl?: string;
  address?: string;
}

export interface CreateRestaurantForm {
  nameKey: string;
  destinationId: number;
  rating: string;
  priceRange: string;
  address: string;
  phone?: string;
  description?: string;
  specialties?: string;
  ambiance?: string;
  imageUrl?: string;
}

export interface CreateFestivalForm {
  nameKey: string;
  destinationId: number;
  startDate: string;
  endDate: string;
  description?: string;
  location?: string;
  ticketPrice?: string;
  duration?: string;
}

// Error types
export interface AppError extends Error {
  code?: string;
  statusCode?: number;
}

// Constants
export const SUPPORTED_LANGUAGES: Language[] = ['en', 'vi', 'zh', 'es', 'fr'];

export const LANGUAGE_NAMES = {
  en: 'English',
  vi: 'Tiếng Việt',
  zh: '中文',
  es: 'Español',
  fr: 'Français'
} as const;

export const IMAGE_CATEGORIES = [
  'destinations',
  'restaurants', 
  'attractions',
  'festivals',
  'culture',
  'transport',
  'backgrounds',
  'general'
] as const;

export type ImageCategory = typeof IMAGE_CATEGORIES[number];