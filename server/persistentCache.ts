import fs from 'fs';
import path from 'path';

// Persistent cache that survives server restarts
class PersistentImageCache {
  private cacheFile: string;
  private cache: Map<number, any> = new Map();

  constructor() {
    this.cacheFile = path.join(process.cwd(), 'uploads', 'image-cache.json');
    this.loadCache();
  }

  private loadCache(): void {
    try {
      if (fs.existsSync(this.cacheFile)) {
        const data = fs.readFileSync(this.cacheFile, 'utf8');
        const parsed = JSON.parse(data);
        this.cache = new Map(Object.entries(parsed).map(([k, v]) => [parseInt(k), v]));
        console.log(`Loaded ${this.cache.size} cached images from disk`);
      }
    } catch (error) {
      console.warn('Failed to load image cache:', error);
      this.cache = new Map();
    }
  }

  private saveCache(): void {
    try {
      const data = Object.fromEntries(this.cache);
      fs.writeFileSync(this.cacheFile, JSON.stringify(data, null, 2));
      console.log(`Saved ${this.cache.size} cached images to disk`);
    } catch (error) {
      console.warn('Failed to save image cache:', error);
    }
  }

  setImage(imageId: number, imageData: any): void {
    this.cache.set(imageId, imageData);
    this.saveCache();
    console.log(`Cached image ${imageId} persistently`);
  }

  getImage(imageId: number): any | null {
    return this.cache.get(imageId) || null;
  }

  hasImage(imageId: number): boolean {
    return this.cache.has(imageId);
  }

  getAllImages(): any[] {
    return Array.from(this.cache.values());
  }

  updateFallbackData(fallbackImages: any[]): any[] {
    // Create updated array with cached overrides
    const updatedImages = fallbackImages.map(img => {
      if (this.cache.has(img.id)) {
        const cachedImage = this.cache.get(img.id);
        console.log(`Applying persistent override for image ${img.id}: ${cachedImage?.filename || 'unknown'}`);
        return { ...img, ...cachedImage };
      }
      return img;
    });
    
    const overriddenCount = updatedImages.filter((img, index) => 
      img !== fallbackImages[index]
    ).length;
    
    if (overriddenCount > 0) {
      console.log(`Applied ${overriddenCount} persistent image overrides to fallback data`);
    }
    
    return updatedImages;
  }
}

export const persistentImageCache = new PersistentImageCache();