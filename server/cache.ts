// In-memory cache for database queries with TTL
interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class InMemoryCache {
  private cache = new Map<string, CacheEntry<any>>();
  private defaultTTL = 5 * 60 * 1000; // 5 minutes
  
  constructor() {
    // Pre-populate cache with fallback data for instant responses
    this.preloadFallbackData().catch(console.error);
  }
  
  private async preloadFallbackData() {
    const { fallbackAppImages, fallbackDestinations, fallbackRestaurants } = await import('./fallbackData');
    const { persistentImageCache } = await import('./persistentCache');
    
    // Update fallback images with persistent cache overrides
    const updatedFallbackImages = persistentImageCache.updateFallbackData(fallbackAppImages);
    
    // Cache fallback images for all categories with persistent overrides applied
    this.set('app-images-all', updatedFallbackImages, 30 * 60 * 1000); // 30 minutes
    
    const categories = ['hero', 'destinations', 'food', 'restaurants', 'festivals', 'transport', 'culture', 'photos'];
    categories.forEach(category => {
      const categoryImages = updatedFallbackImages.filter((img: any) => img.category === category);
      this.set(`app-images-${category}`, categoryImages, 30 * 60 * 1000);
    });
    
    // Cache destinations and restaurants
    this.set('destinations', fallbackDestinations, 30 * 60 * 1000);
    this.set('featured-destinations', fallbackDestinations.filter((d: any) => d.isFeatured), 30 * 60 * 1000);
    this.set('restaurants', fallbackRestaurants, 30 * 60 * 1000);
  }

  set<T>(key: string, data: T, ttl: number = this.defaultTTL): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const now = Date.now();
    if (now - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  clear(): void {
    this.cache.clear();
  }

  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) return false;

    const now = Date.now();
    if (now - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  // Update specific item in cached array
  updateArrayItem<T>(key: string, itemId: number, updatedItem: T): void {
    const entry = this.cache.get(key);
    if (!entry || !Array.isArray(entry.data)) return;

    const itemIndex = entry.data.findIndex((item: any) => item.id === itemId);
    if (itemIndex !== -1) {
      entry.data[itemIndex] = { ...entry.data[itemIndex], ...updatedItem };
      entry.timestamp = Date.now(); // Refresh cache timestamp
    }
  }

  // Update image across all relevant cache entries
  updateImageInAllCaches(imageId: number, updatedImage: any): void {
    const allCacheKeys = Array.from(this.cache.keys());
    
    allCacheKeys.forEach(key => {
      if (key.startsWith('app-images')) {
        const entry = this.cache.get(key);
        if (entry && Array.isArray(entry.data)) {
          const index = entry.data.findIndex((item: any) => item.id === imageId);
          if (index !== -1) {
            entry.data[index] = { ...entry.data[index], ...updatedImage };
            entry.timestamp = Date.now();
            console.log(`Updated image ${imageId} in cache: ${key}`);
          }
        }
      }
    });
  }

  // Add new image to relevant cache entries
  addImageToCache(newImage: any): void {
    const category = newImage.category;
    
    // Add to 'all' cache
    const allEntry = this.cache.get('app-images-all');
    if (allEntry && Array.isArray(allEntry.data)) {
      allEntry.data.unshift(newImage);
      allEntry.timestamp = Date.now();
    }
    
    // Add to category-specific cache
    if (category) {
      const categoryEntry = this.cache.get(`app-images-${category}`);
      if (categoryEntry && Array.isArray(categoryEntry.data)) {
        categoryEntry.data.unshift(newImage);
        categoryEntry.timestamp = Date.now();
      }
    }
  }

  // Saved items management
  addSavedItem(userId: string, item: any): void {
    const key = `saved-items-${userId}`;
    const existing = this.get<any[]>(key) || [];
    
    // Check if item already exists
    const exists = existing.some(saved => 
      saved.itemType === item.itemType && saved.itemId === item.itemId
    );
    
    if (!exists) {
      existing.unshift(item);
      this.set(key, existing, 365 * 24 * 60 * 60 * 1000); // 1 year - persistent until user removes
    }
  }

  getSavedItems(userId: string): any[] {
    const key = `saved-items-${userId}`;
    return this.get<any[]>(key) || [];
  }

  removeSavedItem(userId: string, itemType: string, itemId: number): void {
    const key = `saved-items-${userId}`;
    const existing = this.get<any[]>(key) || [];
    const filtered = existing.filter(item => 
      !(item.itemType === itemType && item.itemId === itemId)
    );
    this.set(key, filtered, 365 * 24 * 60 * 60 * 1000); // 1 year - persistent until user removes
  }

  isSaved(userId: string, itemType: string, itemId: number): boolean {
    const savedItems = this.getSavedItems(userId);
    return savedItems.some(item => 
      item.itemType === itemType && item.itemId === itemId
    );
  }
}

export const appCache = new InMemoryCache();