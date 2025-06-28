import * as fs from 'fs';
import * as path from 'path';

interface LoginCodeEntry {
  userId: string;
  loginCode: string;
  loginCodeExpiry: string;
  email: string;
  hasPaidAccess: boolean;
  isAdmin: boolean;
}

class PersistentLoginCodeCache {
  private cacheFile: string;
  private cache: Map<string, LoginCodeEntry> = new Map();

  constructor() {
    this.cacheFile = path.join(process.cwd(), 'uploads', 'login-codes.json');
    this.loadCache();
    console.log(`Initialized persistent login code cache with ${this.cache.size} entries`);
  }

  private loadCache(): void {
    try {
      if (fs.existsSync(this.cacheFile)) {
        const data = fs.readFileSync(this.cacheFile, 'utf8');
        const parsed = JSON.parse(data);
        
        // Convert object back to Map and filter expired codes
        const now = new Date();
        Object.entries(parsed).forEach(([key, entry]: [string, any]) => {
          if (new Date(entry.loginCodeExpiry) > now) {
            this.cache.set(key, entry);
          }
        });
        
        console.log(`Loaded ${this.cache.size} valid login codes from disk`);
      }
    } catch (error) {
      console.error('Failed to load login code cache:', error);
    }
  }

  private saveCache(): void {
    try {
      // Ensure uploads directory exists
      const uploadsDir = path.dirname(this.cacheFile);
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      // Convert Map to object for JSON serialization
      const cacheObject = Object.fromEntries(this.cache);
      fs.writeFileSync(this.cacheFile, JSON.stringify(cacheObject, null, 2));
      console.log(`Saved ${this.cache.size} login codes to disk`);
    } catch (error) {
      console.error('Failed to save login code cache:', error);
    }
  }

  setLoginCode(email: string, entry: LoginCodeEntry): void {
    const key = `login-code-${email.toLowerCase()}`;
    this.cache.set(key, entry);
    this.saveCache();
    console.log(`✅ Stored login code ${entry.loginCode} for ${email} in persistent cache`);
  }

  getLoginCode(email: string): LoginCodeEntry | null {
    const key = `login-code-${email.toLowerCase()}`;
    const entry = this.cache.get(key);
    
    if (!entry) {
      return null;
    }

    // Check if expired
    if (new Date(entry.loginCodeExpiry) <= new Date()) {
      this.cache.delete(key);
      this.saveCache();
      return null;
    }

    return entry;
  }

  clearLoginCode(email: string): void {
    const key = `login-code-${email.toLowerCase()}`;
    if (this.cache.delete(key)) {
      this.saveCache();
      console.log(`🗑️ Cleared login code for ${email}`);
    }
  }

  hasLoginCode(email: string): boolean {
    return this.getLoginCode(email) !== null;
  }

  // Clean up expired codes periodically
  cleanupExpired(): void {
    const now = new Date();
    let cleaned = 0;
    
    const entries = Array.from(this.cache.entries());
    for (const [key, entry] of entries) {
      if (new Date(entry.loginCodeExpiry) <= now) {
        this.cache.delete(key);
        cleaned++;
      }
    }
    
    if (cleaned > 0) {
      this.saveCache();
      console.log(`🧹 Cleaned up ${cleaned} expired login codes`);
    }
  }

  // Debug: List all current codes
  debugListCodes(): void {
    console.log('🔍 Current login codes in persistent cache:');
    const entries = Array.from(this.cache.entries());
    for (const [key, entry] of entries) {
      console.log(`  - ${key}: ${entry.loginCode} (expires: ${entry.loginCodeExpiry})`);
    }
  }
}

export const persistentLoginCodeCache = new PersistentLoginCodeCache();

// Clean up expired codes every hour
setInterval(() => {
  persistentLoginCodeCache.cleanupExpired();
}, 60 * 60 * 1000);