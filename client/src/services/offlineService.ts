// Offline service for downloading and managing travel guides and maps
import { supabase } from '../lib/supabaseClient';

export interface OfflineGuide {
  id: string;
  destinationId: number;
  destinationName: string;
  guideData: {
    destinations: any[];
    attractions: any[];
    restaurants: any[];
    festivals: any[];
    translations: Record<string, any>;
  };
  mapData: {
    coordinates: { lat: number; lng: number };
    bounds: any;
    staticMapUrl: string;
    offlineMapTiles: string[];
  };
  downloadedAt: string;
  lastUpdated: string;
  size: number; // in bytes
  version: string;
}

export interface OfflineMap {
  destinationId: number;
  tiles: string[];
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  zoom: number;
  staticUrl: string;
}

class OfflineService {
  private dbName = 'VietnamTravelOffline';
  private dbVersion = 1;
  private db: IDBDatabase | null = null;

  async initialize(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        // Create object stores
        if (!db.objectStoreNames.contains('guides')) {
          const guidesStore = db.createObjectStore('guides', { keyPath: 'id' });
          guidesStore.createIndex('destinationId', 'destinationId', { unique: false });
        }

        if (!db.objectStoreNames.contains('maps')) {
          const mapsStore = db.createObjectStore('maps', { keyPath: 'destinationId' });
        }

        if (!db.objectStoreNames.contains('translations')) {
          db.createObjectStore('translations', { keyPath: 'language' });
        }

        if (!db.objectStoreNames.contains('images')) {
          db.createObjectStore('images', { keyPath: 'url' });
        }
      };
    });
  }

  async downloadGuide(destinationId: number): Promise<OfflineGuide> {
    if (!this.db) await this.initialize();

    console.log(`Starting download for destination ${destinationId}`);
    
    try {
      // Fetch all destination data in parallel for much faster download
      const [destinationResponse, attractionsResponse, restaurantsResponse, festivalsResponse] = await Promise.all([
        fetch(`/api/destinations/${destinationId}`),
        fetch(`/api/destinations/${destinationId}/attractions`),
        fetch(`/api/destinations/${destinationId}/restaurants`),
        fetch(`/api/destinations/${destinationId}/festivals`)
      ]);

      const [destination, attractions, restaurants, festivals] = await Promise.all([
        destinationResponse.json(),
        attractionsResponse.json(),
        restaurantsResponse.json(),
        festivalsResponse.json()
      ]);

      // Fetch translations for all languages in parallel for faster download
      const translations: Record<string, any> = {};
      const languages = ['en', 'vi', 'zh', 'es', 'fr'];
      
      const translationPromises = languages.map(async (lang) => {
        const translationResponse = await fetch(`/api/translations/${lang}`);
        const data = await translationResponse.json();
        return { lang, data };
      });
      
      const translationResults = await Promise.all(translationPromises);
      translationResults.forEach(({ lang, data }) => {
        translations[lang] = data;
      });

      // Generate map data
      const mapData = await this.generateMapData(destination);

      // Download and cache images
      await this.cacheImages([
        destination.imageUrl,
        ...attractions.map((a: any) => a.imageUrl).filter(Boolean),
        ...restaurants.map((r: any) => r.imageUrl).filter(Boolean),
        ...festivals.map((f: any) => f.imageUrl).filter(Boolean)
      ]);

      const guideData = {
        destinations: [destination],
        attractions,
        restaurants,
        festivals,
        translations
      };

      const guide: OfflineGuide = {
        id: `guide_${destinationId}_${Date.now()}`,
        destinationId,
        destinationName: destination.name,
        guideData,
        mapData,
        downloadedAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        size: this.calculateDataSize(guideData, mapData),
        version: '1.0.0'
      };

      // Store in IndexedDB
      await this.storeGuide(guide);
      
      console.log(`Guide downloaded successfully for ${destination.name}`);
      return guide;

    } catch (error) {
      console.error('Error downloading guide:', error);
      throw new Error(`Failed to download guide for destination ${destinationId}`);
    }
  }

  private async generateMapData(destination: any): Promise<any> {
    const { lat, lng } = destination;
    
    // Generate static map URL
    const staticMapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=13&size=800x600&markers=color:red%7C${lat},${lng}&key=${process.env.GOOGLE_MAPS_API_KEY || 'demo'}`;
    
    // For offline tiles, we'll use OpenStreetMap tiles
    const offlineMapTiles = await this.generateOfflineMapTiles(lat, lng);

    return {
      coordinates: { lat, lng },
      bounds: {
        north: lat + 0.01,
        south: lat - 0.01,
        east: lng + 0.01,
        west: lng - 0.01
      },
      staticMapUrl,
      offlineMapTiles
    };
  }

  private async generateOfflineMapTiles(lat: number, lng: number): Promise<string[]> {
    const tiles: string[] = [];
    const zoom = 13;
    const radius = 2; // Download 5x5 tile grid

    // Calculate tile coordinates
    const tileX = Math.floor((lng + 180) / 360 * Math.pow(2, zoom));
    const tileY = Math.floor((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom));

    for (let x = tileX - radius; x <= tileX + radius; x++) {
      for (let y = tileY - radius; y <= tileY + radius; y++) {
        const tileUrl = `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`;
        tiles.push(tileUrl);
        
        // Cache the tile
        try {
          const response = await fetch(tileUrl);
          const blob = await response.blob();
          await this.cacheMapTile(tileUrl, blob);
        } catch (error) {
          console.warn(`Failed to cache tile ${tileUrl}:`, error);
        }
      }
    }

    return tiles;
  }

  private async cacheImages(imageUrls: string[]): Promise<void> {
    const transaction = this.db!.transaction(['images'], 'readwrite');
    const store = transaction.objectStore('images');

    for (const url of imageUrls.filter(Boolean)) {
      try {
        const response = await fetch(url);
        const blob = await response.blob();
        const arrayBuffer = await blob.arrayBuffer();
        
        await store.put({
          url,
          data: arrayBuffer,
          type: blob.type,
          cachedAt: new Date().toISOString()
        });
      } catch (error) {
        console.warn(`Failed to cache image ${url}:`, error);
      }
    }
  }

  private async cacheMapTile(url: string, blob: Blob): Promise<void> {
    const transaction = this.db!.transaction(['images'], 'readwrite');
    const store = transaction.objectStore('images');
    const arrayBuffer = await blob.arrayBuffer();

    await store.put({
      url,
      data: arrayBuffer,
      type: blob.type,
      cachedAt: new Date().toISOString(),
      isMapTile: true
    });
  }

  private calculateDataSize(guideData: any, mapData: any): number {
    return JSON.stringify({ guideData, mapData }).length;
  }

  private async storeGuide(guide: OfflineGuide): Promise<void> {
    const transaction = this.db!.transaction(['guides'], 'readwrite');
    const store = transaction.objectStore('guides');
    await store.put(guide);
  }

  async getOfflineGuides(): Promise<OfflineGuide[]> {
    if (!this.db) await this.initialize();
    
    const transaction = this.db!.transaction(['guides'], 'readonly');
    const store = transaction.objectStore('guides');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  async getOfflineGuide(destinationId: number): Promise<OfflineGuide | null> {
    if (!this.db) await this.initialize();
    
    const transaction = this.db!.transaction(['guides'], 'readonly');
    const store = transaction.objectStore('guides');
    const index = store.index('destinationId');
    
    return new Promise((resolve, reject) => {
      const request = index.get(destinationId);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  async deleteOfflineGuide(guideId: string): Promise<void> {
    if (!this.db) await this.initialize();
    
    const transaction = this.db!.transaction(['guides'], 'readwrite');
    const store = transaction.objectStore('guides');
    await store.delete(guideId);
  }

  async getCachedImage(url: string): Promise<Blob | null> {
    if (!this.db) await this.initialize();
    
    const transaction = this.db!.transaction(['images'], 'readonly');
    const store = transaction.objectStore('images');
    
    return new Promise((resolve, reject) => {
      const request = store.get(url);
      request.onsuccess = () => {
        const result = request.result;
        if (result) {
          resolve(new Blob([result.data], { type: result.type }));
        } else {
          resolve(null);
        }
      };
      request.onerror = () => reject(request.error);
    });
  }

  async isOnline(): Promise<boolean> {
    if (!navigator.onLine) return false;
    
    try {
      const response = await fetch('/api/health', { 
        method: 'HEAD',
        cache: 'no-cache'
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  async getStorageUsage(): Promise<{ used: number; available: number }> {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      const estimate = await navigator.storage.estimate();
      return {
        used: estimate.usage || 0,
        available: estimate.quota || 0
      };
    }
    return { used: 0, available: 0 };
  }

  async clearOfflineData(): Promise<void> {
    if (!this.db) await this.initialize();
    
    const transaction = this.db!.transaction(['guides', 'images'], 'readwrite');
    
    await Promise.all([
      transaction.objectStore('guides').clear(),
      transaction.objectStore('images').clear()
    ]);
  }
}

export const offlineService = new OfflineService();