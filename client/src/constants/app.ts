import type { Language } from '@/types';

// Application constants
export const APP_CONFIG = {
  name: 'Leo Loves Travel App',
  version: '1.0.0',
  description: 'Premium Vietnam travel companion application',
  copyright: '© 2025 Leo Loves Travel — All rights reserved.',
  paymentAmount: 5, // USD
  maxFileSize: 10 * 1024 * 1024, // 10MB
  supportedImageTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
  defaultTravelDates: {
    startDate: '2026-02-01',
    endDate: '2026-03-01'
  }
} as const;

// Language configuration
export const LANGUAGE_CONFIG = {
  default: 'en' as Language,
  supported: ['en', 'vi', 'zh', 'es', 'fr'] as Language[],
  names: {
    en: 'English',
    vi: 'Tiếng Việt', 
    zh: '中文',
    es: 'Español',
    fr: 'Français'
  }
} as const;

// API endpoints
export const API_ENDPOINTS = {
  auth: {
    user: '/api/auth/user',
    login: '/api/auth/login',
    signup: '/api/auth/signup',
    logout: '/api/auth/logout'
  },
  destinations: {
    list: '/api/destinations',
    featured: '/api/destinations/featured',
    byId: (id: number) => `/api/destinations/${id}`,
    bySlug: (slug: string) => `/api/destinations/slug/${slug}`
  },
  attractions: {
    list: '/api/attractions',
    byDestination: (destinationId: number) => `/api/attractions/destination/${destinationId}`,
    byId: (id: number) => `/api/attractions/${id}`
  },
  restaurants: {
    list: '/api/restaurants',
    byDestination: (destinationId: number) => `/api/restaurants/destination/${destinationId}`,
    byId: (id: number) => `/api/restaurants/${id}`
  },
  festivals: {
    list: '/api/festivals',
    byId: (id: number) => `/api/festivals/${id}`,
    byDestination: (destinationId: number) => `/api/festivals/destination/${destinationId}`,
    byDateRange: '/api/festivals/date-range'
  },
  travel: {
    period: '/api/travel-period',
    photos: '/api/photos'
  },
  itinerary: {
    list: '/api/itinerary',
    byId: (id: number) => `/api/itinerary/${id}`
  },
  admin: {
    images: '/api/admin/images',
    users: '/api/admin/users',
    translations: '/api/admin/translations'
  },
  transport: '/api/transport',
  payment: '/api/payment'
} as const;

// Image categories
export const IMAGE_CATEGORIES = [
  'destinations',
  'restaurants',
  'attractions', 
  'festivals',
  'culture',
  'transport',
  'backgrounds',
  'general',
  'photos'
] as const;

// Admin management sections
export const ADMIN_SECTIONS = [
  'destinations',
  'attractions',
  'restaurants',
  'festivals',
  'transport',
  'translations',
  'images',
  'users'
] as const;

// Currency codes supported by the converter
export const SUPPORTED_CURRENCIES = [
  'VND', 'USD', 'EUR', 'GBP', 'JPY', 'KRW', 'CNY', 'THB', 
  'SGD', 'MYR', 'IDR', 'PHP', 'LAK', 'KHR', 'MMK', 'BND'
] as const;

// Form validation constants
export const VALIDATION = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  },
  password: {
    minLength: 6,
    message: 'Password must be at least 6 characters long'
  },
  loginCode: {
    length: 6,
    pattern: /^[A-Z0-9]{6}$/,
    message: 'Login code must be 6 uppercase letters or numbers'
  },
  phone: {
    pattern: /^\+?[\d\s\-\(\)]+$/,
    message: 'Please enter a valid phone number'
  }
} as const;

// UI configuration
export const UI_CONFIG = {
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1280px'
  },
  animations: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms'
    },
    easing: {
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)'
    }
  },
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modal: 1040,
    popover: 1050,
    tooltip: 1060,
    toast: 1070
  }
} as const;

// External service URLs
export const EXTERNAL_URLS = {
  grab: {
    ios: 'https://apps.apple.com/app/grab-taxi-bike-car-delivery/id647268330',
    android: 'https://play.google.com/store/apps/details?id=com.grabtaxi.passenger'
  },
  photoAlbums: {
    shutterfly: 'https://www.shutterfly.com/photo-books',
    mixbook: 'https://www.mixbook.com/photo-books'
  },
  stripe: {
    publishableKey: import.meta.env.VITE_STRIPE_PUBLIC_KEY
  },
  googlePlaces: {
    baseUrl: 'https://maps.googleapis.com/maps/api/place'
  }
} as const;