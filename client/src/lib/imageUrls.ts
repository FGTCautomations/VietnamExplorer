// Hardcoded image URLs - Updated when admin changes images
export const HARDCODED_IMAGE_URLS: Record<string, string> = {
  // Hero images
  'hero-1': 'https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnam-travel-images//1751014074198-download.jpeg',
  
  // Destination images  
  'destination-1': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400', // Ho Chi Minh City
  'destination-2': 'https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnam-travel-images//hanoi.jpg', // Hanoi
  'destination-3': 'https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnam-travel-images//1751014074198-download.jpeg', // Da Nang
  'destination-4': 'https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnam-travel-images//ammie-ngo-vcu-OZBxxRk-unsplash.jpg', // Hoi An
  'destination-5': 'https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnam-travel-images//ChatGPT%20Image%2027%20mei%202025,%2010_54_29.png', // Nha Trang
  'destination-6': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400', // Phu Quoc
  
  // Restaurant images
  'restaurant-1': 'https://images.unsplash.com/photo-1559567003-b0b0b8b6e3e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  'restaurant-2': 'https://images.unsplash.com/photo-1559567003-b0b0b8b6e3e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  'restaurant-3': 'https://images.unsplash.com/photo-1559567003-b0b0b8b6e3e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  
  // Food images
  'food-pho': 'https://images.unsplash.com/photo-1559567003-b0b0b8b6e3e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  'food-banh-mi': 'https://images.unsplash.com/photo-1559567003-b0b0b8b6e3e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  'food-spring-rolls': 'https://images.unsplash.com/photo-1559567003-b0b0b8b6e3e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  
  // Festival images
  'festival-tet': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  'festival-lantern': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  'festival-hue': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  
  // Transport images
  'transport-motorbike': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  'transport-boat': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  'transport-bus': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
  
  // Festival images
  'festival-405': 'https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnam-travel-images//ChatGPT%20Image%2027%20mei%202025,%2016_48_41.png'
};

// Helper function to get hardcoded image URL by key
export function getHardcodedImageUrl(key: string): string {
  return HARDCODED_IMAGE_URLS[key] || '';
}

// Helper function to get destination image by ID
export function getDestinationImageUrl(destinationId: number): string {
  return HARDCODED_IMAGE_URLS[`destination-${destinationId}`] || '';
}

// Helper function to get restaurant image by ID
export function getRestaurantImageUrl(restaurantId: number): string {
  return HARDCODED_IMAGE_URLS[`restaurant-${restaurantId}`] || '';
}