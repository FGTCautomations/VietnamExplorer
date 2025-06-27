// In-memory cache for database queries with TTL
interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class InMemoryCache {
  private cache = new Map<string, CacheEntry<any>>();
  private defaultTTL = 5 * 60 * 1000; // 5 minutes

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

    return entry.data;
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
}

export const appCache = new InMemoryCache();