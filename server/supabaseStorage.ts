import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Initialize Supabase client for storage operations
const supabaseUrl = process.env.SUPABASE_URL || process.env.SUPABASE_DATABASE_URL?.replace('postgresql://', '').split('@')[1]?.split('/')[0] 
  ? `https://${process.env.SUPABASE_DATABASE_URL.replace('postgresql://', '').split('@')[1].split('/')[0].split('.')[0]}.supabase.co`
  : 'https://wakwpailldteitdgxina.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseServiceKey) {
  throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY environment variable');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const BUCKET_NAME = 'vietnam-travel-images';

export class SupabaseStorageService {
  
  // Initialize the storage bucket
  async initializeBucket() {
    try {
      // Try to get the bucket first
      const { data: buckets, error: listError } = await supabase.storage.listBuckets();
      
      if (listError) {
        console.error('Error listing buckets:', listError);
        return false;
      }

      const bucketExists = buckets?.some(bucket => bucket.name === BUCKET_NAME);
      
      if (!bucketExists) {
        // Create the bucket if it doesn't exist
        const { data, error } = await supabase.storage.createBucket(BUCKET_NAME, {
          public: true,
          allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
          fileSizeLimit: 10485760 // 10MB
        });

        if (error) {
          console.error('Error creating bucket:', error);
          return false;
        }

        console.log('Created Supabase storage bucket:', BUCKET_NAME);
      }

      return true;
    } catch (error) {
      console.error('Error initializing Supabase storage:', error);
      return false;
    }
  }

  // Upload a file to Supabase Storage
  async uploadFile(filePath: string, fileName: string): Promise<{ url: string; path: string } | null> {
    try {
      // Read the file
      const fileBuffer = fs.readFileSync(filePath);
      
      // Generate unique filename
      const timestamp = Date.now();
      const uniqueFileName = `${timestamp}-${fileName}`;
      
      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(uniqueFileName, fileBuffer, {
          contentType: this.getMimeType(fileName),
          duplex: 'half'
        });

      if (error) {
        console.error('Error uploading to Supabase Storage:', error);
        return null;
      }

      // Get public URL
      const { data: publicUrlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(data.path);

      return {
        url: publicUrlData.publicUrl,
        path: data.path
      };
    } catch (error) {
      console.error('Error in uploadFile:', error);
      return null;
    }
  }

  // Delete a file from Supabase Storage
  async deleteFile(filePath: string): Promise<boolean> {
    try {
      const { error } = await supabase.storage
        .from(BUCKET_NAME)
        .remove([filePath]);

      if (error) {
        console.error('Error deleting from Supabase Storage:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error in deleteFile:', error);
      return false;
    }
  }

  // Get MIME type from filename
  private getMimeType(fileName: string): string {
    const ext = path.extname(fileName).toLowerCase();
    const mimeTypes: { [key: string]: string } = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.webp': 'image/webp',
      '.gif': 'image/gif'
    };
    return mimeTypes[ext] || 'image/jpeg';
  }

  // Check if Supabase Storage is available
  async isAvailable(): Promise<boolean> {
    try {
      const { data, error } = await supabase.storage.listBuckets();
      return !error;
    } catch (error) {
      console.error('Supabase Storage not available:', error);
      return false;
    }
  }
}

export const supabaseStorage = new SupabaseStorageService();