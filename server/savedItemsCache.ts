import fs from 'fs';
import path from 'path';

interface SavedItem {
  id: number;
  userId: string;
  itemType: string;
  itemId: number;
  itemName: string;
  itemImage?: string;
  createdAt: string;
}

class PersistentSavedItemsCache {
  private cacheFile: string;
  private cache: Map<string, SavedItem[]> = new Map();

  constructor() {
    this.cacheFile = path.join(process.cwd(), 'uploads', 'saved-items.json');
    this.loadCache();
  }

  private loadCache(): void {
    try {
      if (fs.existsSync(this.cacheFile)) {
        const data = fs.readFileSync(this.cacheFile, 'utf8');
        const savedData = JSON.parse(data);
        
        // Convert plain object back to Map
        for (const [userId, items] of Object.entries(savedData)) {
          this.cache.set(userId, items as SavedItem[]);
        }
        
        console.log(`Loaded ${this.cache.size} users' saved items from disk`);
      }
    } catch (error) {
      console.warn('Could not load saved items cache from disk:', error);
    }
  }

  private saveCache(): void {
    try {
      // Convert Map to plain object for JSON serialization
      const dataToSave: Record<string, SavedItem[]> = {};
      for (const [userId, items] of this.cache.entries()) {
        dataToSave[userId] = items;
      }
      
      const uploadsDir = path.dirname(this.cacheFile);
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }
      
      fs.writeFileSync(this.cacheFile, JSON.stringify(dataToSave, null, 2));
    } catch (error) {
      console.warn('Could not save saved items cache to disk:', error);
    }
  }

  addSavedItem(userId: string, item: Omit<SavedItem, 'id' | 'userId' | 'createdAt'>): SavedItem {
    const existingItems = this.cache.get(userId) || [];
    
    // Check if item already exists
    const exists = existingItems.some(saved => 
      saved.itemType === item.itemType && saved.itemId === item.itemId
    );
    
    if (!exists) {
      const savedItem: SavedItem = {
        id: Date.now(),
        userId,
        createdAt: new Date().toISOString(),
        ...item
      };
      
      existingItems.unshift(savedItem);
      this.cache.set(userId, existingItems);
      this.saveCache();
      
      console.log(`Added saved item ${item.itemType}:${item.itemId} for user: ${userId}`);
      return savedItem;
    }
    
    // Return existing item if already saved
    return existingItems.find(saved => 
      saved.itemType === item.itemType && saved.itemId === item.itemId
    )!;
  }

  getSavedItems(userId: string): SavedItem[] {
    return this.cache.get(userId) || [];
  }

  removeSavedItem(userId: string, itemType: string, itemId: number): void {
    const existingItems = this.cache.get(userId) || [];
    const filtered = existingItems.filter(item => 
      !(item.itemType === itemType && item.itemId === itemId)
    );
    
    this.cache.set(userId, filtered);
    this.saveCache();
    
    console.log(`Removed saved item ${itemType}:${itemId} for user: ${userId}`);
  }

  isSaved(userId: string, itemType: string, itemId: number): boolean {
    const savedItems = this.getSavedItems(userId);
    return savedItems.some(item => 
      item.itemType === itemType && item.itemId === itemId
    );
  }

  debugListItems(userId: string): void {
    const items = this.getSavedItems(userId);
    console.log(`Saved items for user ${userId}:`, items.map(item => `${item.itemType}:${item.itemId}`));
  }
}

export const persistentSavedItemsCache = new PersistentSavedItemsCache();