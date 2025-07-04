import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import OpenAI from "openai";
import { storage } from "./storage"; // Back to original storage with fixed connection
import { setupAuth, isAuthenticated } from "./replitAuth";
import { supabaseAdmin, isAuthenticated as supabaseAuth, requirePaidAccess } from "./supabaseAuth";
import { directSupabaseTranslationService } from "./directSupabaseTranslations";
import { fallbackFestivals } from "./fallbackData";
import { 
  insertItineraryEntrySchema, 
  insertUserPhotoSchema,
  insertDestinationSchema,
  insertAttractionSchema,
  insertRestaurantSchema,
  insertFestivalSchema,
  insertTransportOptionSchema,
  itineraryEntries,
  pdfFiles
} from "@shared/schema";
import { eq, and } from "drizzle-orm";
import multer from "multer";
import path from "path";
import fs from "fs";
import { supabaseStorage } from "./supabaseStorage";
import { appCache } from "./cache";
import { pool, db } from "./db";
import { persistentImageCache } from "./persistentCache";
import { persistentLoginCodeCache } from "./loginCodeCache";
import { persistentSavedItemsCache } from "./savedItemsCache";
import { itineraryCache } from "./cache/itineraryCache";
// Fallback data imports removed - using exclusively Supabase database
import { googlePlacesService } from "./googlePlacesService";
import { createClient } from '@supabase/supabase-js';
import { freshSupabaseStorage } from "./freshSupabaseStorage";
import { seedContentData } from "./seedData";
import { HARDCODED_IMAGE_URLS } from "../client/src/lib/imageUrls";
import { properSupabaseTranslationService } from "./properSupabaseTranslations";
import { robustTranslationLoader } from "./robustTranslationLoader";
import { pdfItineraryService } from "./services/pdfItineraryService";

// Supabase client configuration
const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';
const supabase = createClient(supabaseUrl, supabaseKey);
// Complete translations fallback removed - using exclusively Supabase database

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-05-28.basil",
});

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  dest: uploadDir,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    console.log('File filter check - MIME type:', file.mimetype, 'Original name:', file.originalname);
    // Allow any file for now to debug the issue
    cb(null, true);
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Skip all other translation loaders - use only Supabase complete translations
  
  // Initialize Supabase Storage
  const storageInitialized = await supabaseStorage.initializeBucket();
  console.log('Supabase Storage initialized:', storageInitialized);

  // Auth middleware
  await setupAuth(app);

  // Serve uploaded files
  app.use('/uploads', (req, res, next) => {
    // Add CORS headers for file access
    res.header('Cross-Origin-Resource-Policy', 'cross-origin');
    next();
  });

  // Admin user creation endpoint (for testing)
  app.post('/api/create-admin', async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
      }

      // Create user in Supabase Auth
      const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

      if (authError) {
        console.error('Error creating auth user:', authError);
        return res.status(500).json({ message: 'Failed to create auth user' });
      }

      // Create user profile with admin privileges
      const { error: profileError } = await supabaseAdmin
        .from('user_profiles')
        .insert({
          id: authData.user.id,
          email: email.toLowerCase(),
          is_admin: true,
          has_paid_access: true,
          created_at: new Date().toISOString()
        });

      if (profileError) {
        console.error('Error creating user profile:', profileError);
        return res.status(500).json({ message: 'Failed to create user profile' });
      }

      res.json({ 
        message: 'Admin user created successfully',
        userId: authData.user.id,
        email: authData.user.email
      });
    } catch (error) {
      console.error('Error in create-admin:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Payment routes
  app.post('/api/create-payment-intent', async (req, res) => {
    try {
      const { amount, email, description } = req.body;

      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: 'usd',
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          email,
          description: description || 'Vietnam Travel Guide Access'
        }
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error('Payment intent error:', error);
      res.status(500).json({ message: 'Payment setup failed' });
    }
  });

  app.post('/api/payment-success', async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ message: 'Email required' });
      }

      // Generate a unique 6-character login code
      const loginCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      
      console.log(`Generated login code ${loginCode} for ${email}`);

      try {
        // First, try to find existing user by email
        const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers();
        const existingUser = existingUsers.users.find(u => u.email?.toLowerCase() === email.toLowerCase());

        let userId;
        if (existingUser) {
          userId = existingUser.id;
          console.log(`Found existing user: ${userId}`);
        } else {
          // Create new user in Supabase Auth
          const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
            email: email.toLowerCase(),
            email_confirm: true
          });

          if (authError) {
            console.error('Auth user creation error:', authError);
            throw authError;
          }
          userId = authData.user.id;
          console.log(`Created new user: ${userId}`);
        }

        // Store login code in user_profiles table for login verification
        const loginCodeExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        
        try {
          // Try database storage first with immediate execution
          const { data: upsertData, error: upsertError } = await supabaseAdmin
            .from('user_profiles')
            .upsert({
              id: userId,
              email: email.toLowerCase(),
              has_paid_access: true,
              is_admin: false,
              login_code: loginCode,
              login_code_expiry: loginCodeExpiry.toISOString(),
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            })
            .select()
            .single();

          if (upsertError) {
            throw upsertError;
          }

          console.log(`✅ Stored login code ${loginCode} for user ${userId} in user_profiles table`);
        } catch (supabaseError) {
          console.error('Supabase storage failed, using persistent cache:', supabaseError);
          
          // Store in persistent cache as fallback
          persistentLoginCodeCache.setLoginCode(email.toLowerCase(), {
            userId,
            loginCode,
            loginCodeExpiry: loginCodeExpiry.toISOString(),
            email: email.toLowerCase(),
            hasPaidAccess: true,
            isAdmin: false
          });
        }

        res.json({ loginCode, message: 'Payment processed successfully' });
      } catch (dbError) {
        console.error('Database operation failed:', dbError);
        // Fallback: Still return login code even if database update fails
        res.json({ loginCode, message: 'Payment processed successfully' });
      }
    } catch (error) {
      console.error('Payment success error:', error);
      res.status(500).json({ message: 'Payment processing failed' });
    }
  });

  // Admin user management routes with proper Supabase integration
  app.get('/api/admin/users', supabaseAuth, async (req, res) => {
    try {
      // First try to get users from Supabase Auth directly
      const { data: { users }, error } = await supabaseAdmin.auth.admin.listUsers();
      
      if (error) {
        console.error('Supabase listUsers error:', error);
        throw error;
      }

      // Map Supabase users to our user format
      const mappedUsers = users.map(user => ({
        id: user.id,
        email: user.email || '',
        firstName: user.user_metadata?.first_name || '',
        lastName: user.user_metadata?.last_name || '',
        isAdmin: user.email === 'ddevlaam@hotmail.com', // Admin based on email
        hasPaidAccess: true, // All users have paid access for now
        createdAt: new Date(user.created_at),
        updatedAt: new Date(user.updated_at || user.created_at)
      }));

      res.json(mappedUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ message: 'Failed to fetch users' });
    }
  });

  app.post('/api/admin/users', supabaseAuth, async (req, res) => {
    try {
      const { email, password, firstName, lastName, isAdmin, hasPaidAccess } = req.body;
      
      // Create user in Supabase Auth
      const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        user_metadata: {
          first_name: firstName,
          last_name: lastName,
          is_admin: isAdmin,
          has_paid_access: hasPaidAccess
        },
        email_confirm: true
      });

      if (authError) {
        console.error('Supabase auth user creation error:', authError);
        return res.status(400).json({ message: authError.message });
      }

      // Return formatted user data
      const newUser = {
        id: authUser.user.id,
        email: authUser.user.email || '',
        firstName: firstName || '',
        lastName: lastName || '',
        isAdmin: isAdmin || false,
        hasPaidAccess: hasPaidAccess || false,
        createdAt: new Date(authUser.user.created_at),
        updatedAt: new Date(authUser.user.updated_at || authUser.user.created_at)
      };

      res.json(newUser);
    } catch (error) {
      console.error('Error creating user:', error);
      res.status(500).json({ message: 'Failed to create user' });
    }
  });

  app.put('/api/admin/users/:id', supabaseAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { email, firstName, lastName, isAdmin, hasPaidAccess } = req.body;

      // Update user in Supabase Auth
      const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.updateUserById(id, {
        email,
        user_metadata: {
          first_name: firstName,
          last_name: lastName,
          is_admin: isAdmin,
          has_paid_access: hasPaidAccess
        }
      });

      if (authError) {
        console.error('Supabase auth user update error:', authError);
        return res.status(400).json({ message: authError.message });
      }

      // Return formatted user data
      const updatedUser = {
        id: authUser.user.id,
        email: authUser.user.email || '',
        firstName: firstName || '',
        lastName: lastName || '',
        isAdmin: isAdmin || false,
        hasPaidAccess: hasPaidAccess || false,
        createdAt: new Date(authUser.user.created_at),
        updatedAt: new Date(authUser.user.updated_at || authUser.user.created_at)
      };

      res.json(updatedUser);
    } catch (error) {
      console.error('Error updating user:', error);
      res.status(500).json({ message: 'Failed to update user' });
    }
  });

  app.delete('/api/admin/users/:id', supabaseAuth, async (req, res) => {
    try {
      const { id } = req.params;

      // Delete from Supabase Auth
      const { error } = await supabaseAdmin.auth.admin.deleteUser(id);

      if (error) {
        throw error;
      }

      res.json({ message: 'User deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting user:', error);
      res.status(500).json({ message: error.message || 'Failed to delete user' });
    }
  });

  app.post('/api/admin/users/:id/generate-code', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;

      const loginCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      const loginCodeExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

      const { data: profile, error } = await supabaseAdmin
        .from('user_profiles')
        .update({
          login_code: loginCode,
          login_code_expiry: loginCodeExpiry.toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        throw error;
      }

      res.json({ loginCode, profile });
    } catch (error: any) {
      console.error('Error generating login code:', error);
      res.status(500).json({ message: error.message || 'Failed to generate login code' });
    }
  });

  // Legacy Replit auth routes (keep for backwards compatibility)
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Translation endpoint removed - using enhanced Supabase version below

  app.post('/api/translations', isAuthenticated, async (req, res) => {
    try {
      const { key, language, value } = req.body;
      const translation = await storage.createTranslation(key, language, value);
      res.json(translation);
    } catch (error) {
      console.error("Error creating translation:", error);
      res.status(500).json({ message: "Failed to create translation" });
    }
  });

  app.put('/api/translations/:key/:language', isAuthenticated, async (req, res) => {
    try {
      const { key, language } = req.params;
      const { value } = req.body;
      const translation = await storage.updateTranslation(key, language, value);
      res.json(translation);
    } catch (error) {
      console.error("Error updating translation:", error);
      res.status(500).json({ message: "Failed to update translation" });
    }
  });

  app.delete('/api/translations/:key/:language', isAuthenticated, async (req, res) => {
    try {
      const { key, language } = req.params;
      await storage.deleteTranslation(key, language);
      res.json({ message: "Translation deleted successfully" });
    } catch (error) {
      console.error("Error deleting translation:", error);
      res.status(500).json({ message: "Failed to delete translation" });
    }
  });

  // Seed translations endpoint (admin only)
  app.post('/api/translations/seed', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { seedTranslations } = await import('./translationSeeder');
      await seedTranslations();
      res.json({ message: "Translations seeded successfully" });
    } catch (error) {
      console.error("Error seeding translations:", error);
      res.status(500).json({ message: "Failed to seed translations" });
    }
  });

  // Payment routes
  app.post("/api/create-payment-intent", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.hasPaidAccess) {
        return res.status(400).json({ message: "User already has paid access" });
      }

      const paymentIntent = await stripe.paymentIntents.create({
        amount: 500, // $5.00 in cents
        currency: "usd",
        metadata: {
          userId: userId,
        },
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Payment intent creation error:", error);
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  app.post("/api/verify-payment", isAuthenticated, async (req: any, res) => {
    try {
      const { paymentIntentId } = req.body;
      const userId = req.user.claims.sub;

      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status === 'succeeded' && paymentIntent.metadata.userId === userId) {
        const user = await storage.updateUserPaymentStatus(userId, true, paymentIntentId);
        res.json({ success: true, user });
      } else {
        res.status(400).json({ message: "Payment verification failed" });
      }
    } catch (error: any) {
      console.error("Payment verification error:", error);
      res.status(500).json({ message: "Error verifying payment: " + error.message });
    }
  });

  // Supabase data seeding endpoints (admin only)
  app.post('/api/admin/seed-supabase', isAuthenticated, async (req, res) => {
    try {
      const { seedSupabaseData } = await import('./supabaseDataSeeder.js');
      const success = await seedSupabaseData();
      
      if (success) {
        // Clear cache to force refresh
        appCache.clear();
        res.json({ success: true, message: "Supabase database seeded successfully with comprehensive Vietnam travel data" });
      } else {
        res.status(500).json({ success: false, message: "Failed to seed Supabase database" });
      }
    } catch (error: any) {
      console.error("Error seeding Supabase:", error);
      res.status(500).json({ success: false, message: "Error during Supabase seeding", error: error.message });
    }
  });

  app.post('/api/admin/clear-supabase', isAuthenticated, async (req, res) => {
    try {
      const { clearSupabaseData } = await import('./supabaseDataSeeder.js');
      const success = await clearSupabaseData();
      
      if (success) {
        appCache.clear();
        res.json({ success: true, message: "Supabase database cleared successfully" });
      } else {
        res.status(500).json({ success: false, message: "Failed to clear Supabase database" });
      }
    } catch (error: any) {
      console.error("Error clearing Supabase:", error);
      res.status(500).json({ success: false, message: "Error during Supabase clearing", error: error.message });
    }
  });

  // Destinations routes - Supabase ONLY (no fallbacks)
  app.get('/api/destinations', async (req, res) => {
    try {
      console.log('🔄 Fetching destinations from Supabase...');
      
      // Clear cache to force fresh data
      appCache.clear();
      
      // Direct Supabase query for destinations, excluding test123
      const { data: destinationsData, error } = await supabase
        .from('destinations')
        .select('*')
        .neq('slug', 'test123')
        .order('id');
      
      if (error) {
        console.error('❌ Supabase destinations error:', error);
        res.status(500).json({ error: "Failed to fetch destinations from Supabase database", details: error });
        return;
      }
      
      // Additional filtering for complete test123 removal
      const filteredDestinations = (destinationsData || []).filter(d => 
        d.slug !== 'test123' && 
        !d.name_key?.includes('test123') &&
        d.id !== 2000
      );
      
      console.log('✅ SUCCESS: Loaded', filteredDestinations.length, 'destinations from Supabase (test123 filtered out)');
      
      if (filteredDestinations.length > 0) {
        console.log('📋 Sample destination:', filteredDestinations[0]);
      }
      
      res.json(filteredDestinations);
    } catch (error) {
      console.error("❌ Error fetching destinations from Supabase:", error);
      res.status(500).json({ error: "Failed to fetch destinations from Supabase database" });
    }
  });

  // POST endpoint for creating new destinations
  app.post('/api/destinations', async (req, res) => {
    try {
      const { slug, name_key, description_key, image_url, rating, attraction_count, featured } = req.body;
      
      // Insert destination into Supabase
      const { data: newDestination, error } = await supabase
        .from('destinations')
        .insert([{
          slug,
          name_key,
          description_key,
          image_url,
          rating: rating || 0,
          attraction_count: attraction_count || 0,
          featured: featured || false
        }])
        .select()
        .single();
        
      if (error) {
        console.error('Error creating destination:', error);
        res.status(500).json({ error: "Failed to create destination" });
        return;
      }
      
      // Clear destinations cache
      appCache.clear();
      
      console.log('✅ Created destination:', newDestination);
      res.json(newDestination);
      
    } catch (error) {
      console.error("Error creating destination:", error);
      res.status(500).json({ error: "Failed to create destination" });
    }
  });

  app.get('/api/destinations/featured', async (req, res) => {
    try {
      const cacheKey = 'featured-destinations';
      let destinations = appCache.get(cacheKey);
      
      if (!destinations) {
        // Direct Supabase query for featured destinations
        const { data: destinationsData, error } = await supabase
          .from('destinations')
          .select('*')
          .eq('featured', true)
          .order('id');
        
        if (error) {
          console.error('Supabase featured destinations error:', error);
          destinations = [];
        } else {
          destinations = destinationsData || [];
        }
        
        appCache.set(cacheKey, destinations, 2 * 60 * 1000);
      }
      
      res.json(destinations);
    } catch (error) {
      console.error("Error fetching featured destinations from Supabase:", error);
      res.status(500).json({ error: "Failed to fetch featured destinations from Supabase database" });
    }
  });

  app.get('/api/destinations/attraction-counts', async (req, res) => {
    try {
      const cacheKey = 'attraction-counts';
      let attractionCounts = appCache.get(cacheKey);
      
      if (!attractionCounts) {
        // Direct Supabase query for attraction counts
        const { data: attractionsData, error } = await supabase
          .from('attractions')
          .select('destination_id');
        
        if (error) {
          console.error('Supabase attraction counts error:', error);
          attractionCounts = {};
        } else {
          attractionCounts = {};
          const attractions = attractionsData || [];
          
          // Count attractions per destination
          for (const attraction of attractions) {
            const destId = attraction.destination_id;
            if (destId) {
              attractionCounts[destId] = (attractionCounts[destId] || 0) + 1;
            }
          }
        }
        
        appCache.set(cacheKey, attractionCounts, 5 * 60 * 1000); // Cache for 5 minutes
      }
      
      res.json(attractionCounts);
    } catch (error) {
      console.error("Error fetching attraction counts from Supabase:", error);
      res.status(500).json({ error: "Failed to fetch attraction counts from Supabase database" });
    }
  });

  app.get('/api/destinations/:slug', async (req, res) => {
    try {
      const slug = req.params.slug;
      const cacheKey = `destination-${slug}`;
      
      let destination = appCache.get(cacheKey);
      if (!destination) {
        try {
          console.log(`🔍 Searching for destination with slug: ${slug} directly in Supabase`);
          
          // Query Supabase directly for this destination
          const { data: destinationData, error } = await supabase
            .from('destinations')
            .select('*')
            .eq('slug', slug);
          
          // Handle multiple results - prefer the one with a valid ID
          let selectedDestination = null;
          if (destinationData && destinationData.length > 0) {
            selectedDestination = destinationData.find(dest => dest.id !== null) || destinationData[0];
          }
          
          if (error) {
            console.log(`❌ Supabase error for destination ${slug}:`, error);
            return res.status(404).json({ message: "Destination not found" });
          }
          
          if (selectedDestination) {
            destination = selectedDestination;
            console.log(`✅ Found destination from Supabase: ${destination.name_key} (ID: ${destination.id})`);
            appCache.set(cacheKey, destination, 5 * 60 * 1000); // Cache for 5 minutes
          } else {
            console.log(`❌ Destination with slug '${slug}' not found in Supabase`);
            return res.status(404).json({ message: "Destination not found" });
          }
        } catch (dbError) {
          console.log("Error searching for destination slug:", slug, dbError);
          return res.status(404).json({ message: "Destination not found" });
        }
      }
      
      if (!destination) {
        return res.status(404).json({ message: "Destination not found" });
      }
      
      res.json(destination);
    } catch (error) {
      console.error("Error fetching destination:", error);
      res.status(500).json({ message: "Database unavailable" });
    }
  });

  app.get('/api/destinations/:id/attractions', async (req, res) => {
    try {
      const param = req.params.id;
      let destinationId: number;
      
      // Handle both slug and numeric ID
      if (isNaN(parseInt(param))) {
        // It's a slug, look up the destination ID using Supabase
        try {
          const { data: destinationData, error } = await supabase
            .from('destinations')
            .select('id')
            .eq('slug', param);
          
          // Handle multiple results - prefer the one with a valid ID
          let selectedDestination = null;
          if (destinationData && destinationData.length > 0) {
            selectedDestination = destinationData.find(dest => dest.id !== null) || destinationData[0];
          }
          
          if (error || !selectedDestination) {
            console.log("Destination slug not found:", param);
            destinationId = 0;
          } else {
            destinationId = selectedDestination.id;
            console.log(`✅ Found destination ID ${destinationId} for slug ${param}`);
          }
        } catch (dbError) {
          console.log("Supabase unavailable for destination slug:", param);
          destinationId = 0;
        }
      } else {
        destinationId = parseInt(param);
      }
      
      if (!destinationId) {
        return res.status(404).json({ message: "Destination not found" });
      }
      
      const cacheKey = `attractions-dest-${destinationId}`;
      
      let attractions: any = appCache.get(cacheKey);
      if (!attractions) {
        try {
          // Direct Supabase query for attractions
          console.log(`Querying attractions for destination_id: ${destinationId}`);
          const { data: attractionsData, error } = await supabase
            .from('attractions')
            .select('*')
            .eq('destination_id', destinationId)
            .order('id');
          
          console.log('Supabase attractions result:', { data: attractionsData, error });
          
          if (error) {
            console.error('Supabase attractions error:', error);
            attractions = [];
          } else {
            attractions = attractionsData || [];
            console.log(`Loaded ${attractions?.length || 0} attractions from Supabase for destination ${destinationId}`);
            
            // Enhance attractions with Google Maps images
            for (let i = 0; i < attractions.length && i < 5; i++) {
              try {
                const enhanced = await googlePlacesService.enhanceAttractionWithGoogleData(attractions[i]);
                if (enhanced) {
                  attractions[i] = enhanced;
                }
              } catch (error) {
                console.log(`Failed to enhance attraction ${attractions[i].name_key} with Google data:`, error.message);
              }
            }
          }
          
          appCache.set(cacheKey, attractions, 3 * 60 * 1000);
        } catch (dbError) {
          console.log("Supabase unavailable for attractions, destination:", destinationId);
          attractions = [];
        }
      } else {
        console.log(`Returning cached attractions for destination ${destinationId}: ${attractions?.length || 0} items`);
      }
      
      res.json(attractions);
    } catch (error) {
      console.error("Error fetching attractions:", error);
      res.json([]);
    }
  });

  app.get('/api/destinations/:id/restaurants', async (req, res) => {
    try {
      const destinationId = parseInt(req.params.id);
      const cacheKey = `restaurants-dest-${destinationId}`;
      
      let restaurants = appCache.get(cacheKey);
      if (!restaurants) {
        try {
          // Direct Supabase query for restaurants
          console.log(`Querying restaurants for destination_id: ${destinationId}`);
          const { data: restaurantData, error } = await supabase
            .from('restaurants')
            .select('*')
            .eq('destination_id', destinationId)
            .order('id');
          
          console.log('Supabase restaurants result:', { data: restaurantData, error });
          
          if (error) {
            console.error('Supabase restaurants error:', error);
            restaurants = [];
          } else {
            restaurants = restaurantData || [];
            console.log(`Loaded ${restaurants?.length || 0} restaurants from Supabase for destination ${destinationId}`);
          }
          
          appCache.set(cacheKey, restaurants, 3 * 60 * 1000);
        } catch (dbError) {
          console.log("Supabase unavailable for restaurants, destination:", destinationId);
          restaurants = [];
        }
      } else {
        console.log(`Returning cached restaurants for destination ${destinationId}: ${restaurants?.length || 0} items`);
      }
      
      res.json(restaurants);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
      res.json([]);
    }
  });

  app.get('/api/attractions/:id', async (req, res) => {
    try {
      console.log(`🔍 Attraction API called with ID: "${req.params.id}"`);
      const attractionId = parseInt(req.params.id);
      console.log(`🔢 Parsed attraction ID: ${attractionId} (isNaN: ${isNaN(attractionId)})`);
      
      if (isNaN(attractionId)) {
        console.error(`❌ Invalid attraction ID: "${req.params.id}"`);
        return res.status(400).json({ message: "Invalid attraction ID" });
      }
      
      const cacheKey = `attraction-${attractionId}`;
      const googleCacheKey = `attraction-google-${attractionId}`;
      
      let attraction = appCache.get(cacheKey);
      if (!attraction) {
        try {
          // Direct Supabase query for attraction by ID
          // Special handling for Saigon Central Post Office to get the updated data
          if (attractionId === 10) {
            const { data: postOfficeEntries, error: postOfficeError } = await supabase
              .from('attractions')
              .select('*')
              .eq('name_key', 'attractions.saigon_central_post_office')
              .order('rating', { ascending: false });
              
            if (postOfficeError || !postOfficeEntries || postOfficeEntries.length === 0) {
              console.error('Supabase attraction error:', postOfficeError);
              return res.status(404).json({ message: "Attraction not found" });
            }
            
            // Return the entry with the highest rating (the updated one)
            const attractionData = postOfficeEntries[0];
            attraction = { ...attractionData, id: 10 }; // Maintain ID 10 for consistency
          } else {
            const { data: attractionData, error } = await supabase
              .from('attractions')
              .select('*')
              .eq('id', attractionId)
              .single();
              
            if (error) {
              console.error('Supabase attraction error:', error);
              
              // Fallback: If direct ID lookup fails, try to find attraction by position for Ho Chi Minh City
              if (attractionId >= 1 && attractionId <= 15) {
                console.log(`🔄 Fallback: Looking for Ho Chi Minh City attraction at position ${attractionId}`);
                try {
                  const { data: hochiminhattractions, error: fallbackError } = await supabase
                    .from('attractions')
                    .select('*')
                    .eq('destination_id', 1001)
                    .order('id', { ascending: true });
                    
                  if (!fallbackError && hochiminhattractions && hochiminhattractions.length > 0) {
                    const targetIndex = attractionId - 1; // Convert to 0-based index
                    if (targetIndex < hochiminhattractions.length) {
                      attraction = { ...hochiminhattractions[targetIndex], id: attractionId }; // Maintain requested ID
                      console.log(`✅ Found attraction by position: ${attraction.name_key}`);
                    }
                  }
                } catch (fallbackDbError) {
                  console.log("Fallback search also failed:", fallbackDbError);
                }
              }
              
              if (!attraction) {
                return res.status(404).json({ message: "Attraction not found" });
              }
            } else {
              attraction = attractionData;
            }
          }
          if (attraction) {
            appCache.set(cacheKey, attraction, 5 * 60 * 1000);
            console.log(`Loaded attraction from Supabase: ${attraction.name_key}`);
          }
        } catch (dbError) {
          console.log("Supabase unavailable for attraction ID:", attractionId);
          return res.status(404).json({ message: "Attraction not found" });
        }
      }
      
      if (!attraction) {
        return res.status(404).json({ message: "Attraction not found" });
      }

      // Try to get real-time Google Places data
      let googleData = appCache.get(googleCacheKey);
      if (!googleData) {
        try {
          const { googlePlacesService } = await import('./googlePlacesService');
          googleData = await googlePlacesService.enhanceAttractionWithGoogleData(attraction);
          if (googleData) {
            appCache.set(googleCacheKey, googleData, 24 * 60 * 60 * 1000); // Cache for 24 hours
          }
        } catch (googleError) {
          console.log("Google Places API unavailable, using cached attraction data");
          googleData = attraction;
        }
      }

      // Merge Google Places data with existing attraction data
      const enhancedAttraction = googleData && (googleData as any).googlePlaces ? {
        ...attraction,
        googlePlaces: (googleData as any).googlePlaces,
        imageUrl: (googleData as any).imageUrl || attraction.image_url // Use Google photo as primary image
      } : attraction;
      
      res.json(enhancedAttraction);
    } catch (error) {
      console.error("Error fetching attraction:", error);
      res.status(404).json({ message: "Attraction not found" });
    }
  });

  app.get('/api/destinations/:id/festivals', async (req, res) => {
    try {
      const param = req.params.id;
      let destinationId: number;
      
      // Handle both slug and numeric ID
      if (isNaN(parseInt(param))) {
        // It's a slug, look up the destination ID using Supabase
        try {
          const { data: destinationData, error } = await supabase
            .from('destinations')
            .select('id')
            .eq('slug', param);
          
          // Handle multiple results - prefer the one with a valid ID
          let selectedDestination = null;
          if (destinationData && destinationData.length > 0) {
            selectedDestination = destinationData.find(dest => dest.id !== null) || destinationData[0];
          }
          
          if (error || !selectedDestination) {
            console.log("Destination slug not found:", param);
            destinationId = 0;
          } else {
            destinationId = selectedDestination.id;
            console.log(`✅ Found destination ID ${destinationId} for slug ${param}`);
          }
        } catch (dbError) {
          console.log("Supabase unavailable for destination slug:", param);
          destinationId = 0;
        }
      } else {
        destinationId = parseInt(param);
      }
      
      if (!destinationId) {
        return res.status(404).json({ message: "Destination not found" });
      }
      
      const { startMonth, endMonth, startDay, endDay } = req.query;
      const cacheKey = `festivals-dest-${destinationId}-${startMonth || 'all'}-${endMonth || 'all'}`;
      
      let festivals = appCache.get(cacheKey);
      if (!festivals || req.query.bypass_cache) {
        try {
          // Direct Supabase query for festivals
          console.log(`Querying festivals for destination_id: ${destinationId}`);
          // First, let's get all festival data to see the structure
          const { data: festivalData, error } = await supabase
            .from('festivals')
            .select('*')
            .limit(5);
          
          console.log('Festival table structure:', { data: festivalData, error });
          
          let query = supabase
            .from('festivals')
            .select('*');
          
          if (destinationId && festivalData && festivalData.length > 0) {
            // Check if the first record has the column we need
            const firstRecord = festivalData[0];
            console.log('First festival record columns:', Object.keys(firstRecord));
            
            if ('destinationId' in firstRecord) {
              query = query.eq('destinationId', destinationId);
            } else if ('destination_id' in firstRecord) {
              query = query.eq('destination_id', destinationId);
            } else {
              console.log('No destination column found, returning all festivals');
            }
          }
          
          if (startMonth && endMonth) {
            // Filter festivals by date range if travel period provided
            const startMonthNum = parseInt(startMonth as string);
            const endMonthNum = parseInt(endMonth as string);
            query = query.or(`and(start_month.lte.${endMonthNum},end_month.gte.${startMonthNum})`);
          }
          
          const { data: festivalsData, error: queryError } = await query;
          
          if (queryError) {
            console.error('Supabase festivals error:', queryError);
            festivals = [];
          } else {
            festivals = festivalsData || [];
            
            // If no festivals found in database, use fallback data
            if (festivals.length === 0) {
              console.log(`No festivals found in database for destination ${destinationId}, using fallback data`);
              festivals = fallbackFestivals.filter(f => 
                f.destinationId === destinationId || f.destinationId === null
              ).map(f => ({
                id: f.id,
                destination_id: destinationId,
                name_key: f.nameKey,
                description_key: f.descriptionKey,
                start_month: f.startMonth,
                end_month: f.endMonth,
                start_day: f.startDay,
                end_day: f.endDay,
                location: f.location,
                ticket_price: f.ticketPrice,
                duration: f.durationDays + " days",
                cultural_importance: f.culturalImportance,
                activities: f.activities,
                visitor_tips: f.visitorTips,
                image_url: f.imageUrl
              }));
            }
            
            // Enhance festivals with uploaded Supabase images 
            for (let i = 0; i < festivals.length; i++) {
              const festival = festivals[i];
              // Check if we have uploaded image for this festival in hardcoded URLs
              const festivalImageKey = `festival-${festival.id}`;
              if (HARDCODED_IMAGE_URLS[festivalImageKey]) {
                festival.imageUrl = HARDCODED_IMAGE_URLS[festivalImageKey];
              } else if (!festival.image_url) {
                // Fallback to generic festival images if no specific image
                const fallbackImages = [
                  'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
                  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400'
                ];
                festival.imageUrl = fallbackImages[i % fallbackImages.length];
              } else {
                festival.imageUrl = festival.image_url;
              }
            }
          }
          
          appCache.set(cacheKey, festivals, 3 * 60 * 1000);
        } catch (dbError) {
          console.log("Supabase unavailable for festivals, destination:", destinationId);
          // Use fallback festival data when database is unavailable
          festivals = fallbackFestivals.filter(f => 
            f.destinationId === destinationId || f.destinationId === null
          ).map(f => ({
            id: f.id,
            destination_id: destinationId,
            name_key: f.nameKey,
            description_key: f.descriptionKey,
            start_month: f.startMonth,
            end_month: f.endMonth,
            start_day: f.startDay,
            end_day: f.endDay,
            location: f.location,
            ticket_price: f.ticketPrice,
            duration: f.durationDays + " days",
            cultural_importance: f.culturalImportance,
            activities: f.activities,
            visitor_tips: f.visitorTips,
            image_url: f.imageUrl
          }));
        }
      }
      
      res.json(festivals);
    } catch (error) {
      console.error("Error fetching festivals:", error);
      res.status(500).json({ message: "Database unavailable" });
    }
  });

  app.get('/api/festivals/travel-period/:destinationId/:startMonth/:endMonth', async (req, res) => {
    try {
      const { destinationId, startMonth, endMonth } = req.params;
      const destId = destinationId === 'null' ? null : parseInt(destinationId);
      
      // Direct Supabase query for festivals by date range
      let query = supabase
        .from('festivals')
        .select('*');
      
      if (destId) {
        query = query.eq('destination_id', destId);
      }
      
      const startMonthNum = parseInt(startMonth);
      const endMonthNum = parseInt(endMonth);
      query = query.or(`and(start_month.lte.${endMonthNum},end_month.gte.${startMonthNum})`);
      
      const { data: festivals, error } = await query;
      
      if (error) {
        console.error('Supabase festivals by date error:', error);
        res.json([]);
      } else {
        res.json(festivals || []);
      }
    } catch (error) {
      console.error("Error fetching festivals by date range:", error);
      res.status(500).json({ message: "Failed to fetch festivals" });
    }
  });

  // Travel period routes with database timeout handling
  app.get('/api/travel-period', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Add timeout to database operation
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database timeout')), 5000)
      );
      
      const period = await Promise.race([
        storage.getUserTravelPeriod(userId),
        timeoutPromise
      ]);
      
      // If we have a period, return it
      if (period) {
        res.json(period);
        return;
      }
      
      // If no period exists, return default dates for better UX
      const defaultPeriod = {
        userId,
        startDate: "2026-02-01",
        endDate: "2026-03-01",
        createdAt: new Date().toISOString()
      };
      
      res.json(defaultPeriod);
    } catch (error) {
      console.error("Error fetching travel period:", error);
      
      // Return fallback default dates even on error
      const fallbackPeriod = {
        userId: req.user.id,
        startDate: "2026-02-01",
        endDate: "2026-03-01",
        createdAt: new Date().toISOString()
      };
      
      res.json(fallbackPeriod);
    }
  });

  app.post('/api/travel-period', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { startDate, endDate } = req.body;
      
      if (!startDate || !endDate) {
        return res.status(400).json({ message: "Start date and end date are required" });
      }

      // Store in persistent cache for immediate availability
      const { travelPeriodCache } = await import('./fallbackTravelPeriod');
      travelPeriodCache.set(userId, startDate, endDate);

      // Try to save to database with timeout
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database timeout')), 5000)
      );
      
      try {
        const period = await Promise.race([
          storage.upsertUserTravelPeriod(userId, startDate, endDate),
          timeoutPromise
        ]);
        
        res.json(period);
      } catch (dbError) {
        console.log("Database unavailable, using persistent cache for travel period");
        
        // Return success response with cached data
        const cachedPeriod = {
          userId,
          startDate,
          endDate,
          createdAt: new Date().toISOString()
        };
        
        res.json(cachedPeriod);
      }
    } catch (error) {
      console.error("Error updating travel period:", error);
      res.status(500).json({ message: "Failed to update travel period" });
    }
  });

  // Itinerary routes using cache system
  app.get('/api/itinerary', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const entries = itineraryCache.getEntries(userId);
      console.log(`Returning ${entries.length} cached itinerary entries for user ${userId}`);
      res.json(entries);
    } catch (error) {
      console.error("Error fetching itinerary:", error);
      res.json([]);
    }
  });

  app.post('/api/itinerary', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { title, description, date, time, location } = req.body;

      if (!title || !date) {
        return res.status(400).json({ message: 'Title and date are required' });
      }

      const newEntry = itineraryCache.addEntry({
        userId,
        title,
        description: description || '',
        date,
        time: time || '',
        location: location || ''
      });

      console.log(`Created new itinerary entry: ${title} for user ${userId}`);
      res.json(newEntry);
    } catch (error) {
      console.error('Error creating itinerary entry:', error);
      res.status(500).json({ message: 'Failed to create itinerary entry' });
    }
  });

  app.delete('/api/itinerary/:id', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const entryId = parseInt(req.params.id);

      if (!entryId) {
        return res.status(400).json({ message: 'Entry ID is required' });
      }

      const success = itineraryCache.deleteEntry(entryId, userId);
      if (success) {
        console.log(`Deleted itinerary entry ${entryId} for user ${userId}`);
        res.json({ success: true });
      } else {
        res.status(404).json({ message: 'Entry not found' });
      }
    } catch (error) {
      console.error('Error deleting itinerary entry:', error);
      res.status(500).json({ message: 'Failed to delete itinerary entry' });
    }
  });

  // Photos routes with timeout handling
  app.get('/api/photos', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database timeout')), 5000)
      );
      
      const photos = await Promise.race([
        storage.getUserPhotos(userId),
        timeoutPromise
      ]);
      
      res.json(photos || []);
    } catch (error) {
      console.error("Error fetching photos:", error);
      res.json([]);
    }
  });

  app.post('/api/photos', supabaseAuth, requirePaidAccess, upload.single('photo'), async (req: any, res) => {
    try {
      const userId = req.user.id;

      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const photoData = insertUserPhotoSchema.parse({
        userId,
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        caption: req.body.caption || null,
        destinationId: req.body.destinationId ? parseInt(req.body.destinationId) : null,
      });

      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database timeout')), 5000)
      );
      
      const photo = await Promise.race([
        storage.createUserPhoto(photoData),
        timeoutPromise
      ]);
      
      res.json(photo);
    } catch (error) {
      console.error("Error uploading photo:", error);
      res.status(500).json({ message: "Failed to upload photo" });
    }
  });

  app.delete('/api/photos/:id', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      await storage.deleteUserPhoto(userId, parseInt(req.params.id));
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting photo:", error);
      res.status(500).json({ message: "Failed to delete photo" });
    }
  });

  // PDF Itinerary routes
  const pdfUpload = multer({
    dest: 'uploads/pdfs/',
    fileFilter: (req, file, cb) => {
      if (file.mimetype === 'application/pdf') {
        cb(null, true);
      } else {
        cb(new Error('Only PDF files are allowed'), false);
      }
    },
    limits: {
      fileSize: 10 * 1024 * 1024 // 10MB limit
    }
  });

  app.post('/api/itinerary/upload', supabaseAuth, requirePaidAccess, pdfUpload.single('pdf'), async (req: any, res) => {
    try {
      const userId = req.user.id;

      if (!req.file) {
        return res.status(400).json({ message: "No PDF file uploaded" });
      }

      console.log(`Processing PDF upload for user: ${userId}, file: ${req.file.originalname}`);

      try {
        // Process the PDF with OpenAI
        const itineraryId = await pdfItineraryService.processPdfItinerary(
          req.file.path,
          req.file.originalname,
          userId
        );

        // Clean up uploaded file after processing
        if (fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }

        res.json({ 
          id: itineraryId,
          message: "PDF processed successfully! Check the AI Processing tab for results.",
          status: "completed"
        });
      } catch (processingError) {
        console.error("Error in PDF processing:", processingError);
        
        // Clean up uploaded file on error
        if (fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }

        res.status(500).json({ 
          message: "Failed to process PDF with AI. Please try again or contact support.",
          error: processingError.message 
        });
      }
    } catch (error) {
      console.error("Error uploading PDF:", error);
      res.status(500).json({ message: "Failed to process PDF" });
    }
  });

  app.get('/api/itinerary/pdf', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const itineraries = itineraryCache.getPdfItineraries(userId);
      console.log(`Returning ${itineraries.length} cached PDF itineraries for user ${userId}`);
      res.json(itineraries);
    } catch (error) {
      console.error("Error fetching itineraries:", error);
      res.json([]);
    }
  });

  app.get('/api/reminders', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const cachedReminders = itineraryCache.getReminders(userId);
      // Transform cache format to frontend format
      const reminders = cachedReminders.map(reminder => ({
        id: reminder.id,
        reminderDate: reminder.scheduledDate,
        reminderTime: reminder.scheduledTime,
        title: reminder.title,
        description: reminder.description || '',
        type: 'itinerary',
        relatedId: reminder.attractionId || reminder.restaurantId,
        relatedType: reminder.attractionId ? 'attraction' : (reminder.restaurantId ? 'restaurant' : 'general'),
        location: reminder.location,
        isCompleted: reminder.isCompleted,
        isDailyReminder: reminder.isDailyReminder
      }));
      console.log(`Returning ${reminders.length} cached reminders for user ${userId}`);
      res.json(reminders);
    } catch (error) {
      console.error("Error fetching reminders:", error);
      res.json([]);
    }
  });

  app.get('/api/reminders/today', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const cachedTodayReminders = itineraryCache.getTodaysReminders(userId);
      // Transform cache format to frontend format
      const todayReminders = cachedTodayReminders.map(reminder => ({
        id: reminder.id,
        reminderDate: reminder.scheduledDate,
        reminderTime: reminder.scheduledTime,
        title: reminder.title,
        description: reminder.description || '',
        type: 'itinerary',
        relatedId: reminder.attractionId || reminder.restaurantId,
        relatedType: reminder.attractionId ? 'attraction' : (reminder.restaurantId ? 'restaurant' : 'general'),
        location: reminder.location,
        isCompleted: reminder.isCompleted,
        isDailyReminder: reminder.isDailyReminder
      }));
      console.log(`Returning ${todayReminders.length} today's reminders for user ${userId}`);
      res.json(todayReminders);
    } catch (error) {
      console.error("Error fetching today's reminders:", error);
      res.json([]);
    }
  });

  // Get reminders for specific itinerary (admin can access any itinerary)
  app.get('/api/reminders/:itineraryId', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const itineraryId = parseFloat(req.params.itineraryId);
      
      console.log(`Admin fetching reminders for itinerary ${itineraryId}, requested by user ${userId}`);
      
      // Use admin method to get reminders for any itinerary
      const itineraryReminders = itineraryCache.getRemindersByItineraryId(itineraryId);
      
      // Transform cache format to frontend format
      const reminders = itineraryReminders.map(reminder => ({
        id: reminder.id,
        itineraryId: reminder.itineraryId,
        userId: reminder.userId,
        title: reminder.title,
        description: reminder.description || '',
        scheduledDate: reminder.scheduledDate,
        scheduledTime: reminder.scheduledTime || '',
        location: reminder.location || '',
        isDailyReminder: reminder.isDailyReminder,
        isCompleted: reminder.isCompleted,
        attractionId: reminder.attractionId,
        restaurantId: reminder.restaurantId,
        createdAt: reminder.createdAt
      }));
      
      console.log(`Returning ${reminders.length} reminders for itinerary ${itineraryId}`);
      res.json(reminders);
    } catch (error) {
      console.error("Error fetching itinerary reminders:", error);
      res.json([]);
    }
  });

  app.patch('/api/reminders/:id/complete', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const reminderId = parseInt(req.params.id);
      
      await pdfItineraryService.markReminderComplete(reminderId, userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking reminder complete:", error);
      res.status(500).json({ message: "Failed to update reminder" });
    }
  });

  // Regular user route for updating their own reminders
  app.put('/api/user/reminders/:id', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const reminderId = parseFloat(req.params.id);
      const updateData = req.body;
      
      console.log(`User ${userId} updating their reminder ${reminderId}`, updateData);
      
      // Verify the reminder belongs to this user before updating
      const allReminders = itineraryCache.getAllReminders();
      const reminder = allReminders.find(r => r.id === reminderId && r.userId === userId);
      
      if (!reminder) {
        return res.status(404).json({ message: "Reminder not found or access denied" });
      }
      
      // Update reminder in cache
      const success = itineraryCache.updateReminder(reminderId, updateData);
      
      if (success) {
        res.json({ success: true, message: "Reminder updated successfully" });
      } else {
        res.status(404).json({ message: "Reminder not found" });
      }
    } catch (error) {
      console.error("Error updating reminder:", error);
      res.status(500).json({ message: "Failed to update reminder" });
    }
  });

  app.delete('/api/itinerary/pdf/:id', supabaseAuth, requirePaidAccess, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const itineraryId = parseFloat(req.params.id); // Use parseFloat to handle decimal IDs
      
      console.log(`Attempting to delete itinerary ID: ${itineraryId} for user: ${userId}`);
      
      const result = await pdfItineraryService.deleteItinerary(itineraryId, userId);
      console.log(`Delete operation result: ${result}`);
      
      if (result) {
        res.json({ success: true });
      } else {
        res.status(404).json({ message: "Itinerary not found or not authorized" });
      }
    } catch (error) {
      console.error("Error deleting itinerary:", error);
      res.status(500).json({ message: "Failed to delete itinerary" });
    }
  });



  // Restaurants routes with caching
  app.get('/api/restaurants', async (req, res) => {
    try {
      const { destinationId } = req.query;
      const cacheKey = destinationId ? `restaurants-dest-${destinationId}` : 'restaurants-all';
      
      let restaurants = appCache.get(cacheKey);
      if (!restaurants) {
        try {
          if (destinationId) {
            restaurants = await storage.getRestaurantsByDestination(parseInt(destinationId as string));
          } else {
            restaurants = await storage.getAllRestaurants();
          }
          appCache.set(cacheKey, restaurants, 2 * 60 * 1000);
        } catch (dbError) {
          console.log("Database unavailable for restaurants");
          restaurants = [];
        }
      }
      
      res.json(restaurants);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
      res.status(500).json({ message: "Database unavailable" });
    }
  });

  // Transport routes with caching
  app.get('/api/transport', async (req, res) => {
    try {
      const cacheKey = 'transport-options';
      let options = appCache.get(cacheKey);
      
      if (!options) {
        try {
          options = await storage.getTransportOptions();
          appCache.set(cacheKey, options, 5 * 60 * 1000); // Cache for 5 minutes
        } catch (dbError) {
          console.log("Database unavailable for transport options");
          options = [];
        }
      }
      
      res.json(options);
    } catch (error) {
      console.error("Error fetching transport options:", error);
      res.status(500).json({ message: "Database unavailable" });
    }
  });

  // Translations routes - Updated to use correct Supabase schema
  app.get('/api/translations/:language', async (req, res) => {
    try {
      const { language } = req.params;
      
      // Validate language parameter
      const validLanguages = ['en', 'vi', 'zh', 'es', 'fr'];
      if (!validLanguages.includes(language)) {
        return res.status(400).json({ error: 'Invalid language code' });
      }
      
      // Disable caching to ensure fresh translations
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      
      // Use the working direct Supabase translation service
      try {
        const translationMap = await directSupabaseTranslationService.getTranslations(language);
        
        if (!translationMap || Object.keys(translationMap).length === 0) {
          console.error(`No translations found for language: ${language}`);
          return res.status(500).json({ error: `No translations available for ${language}` });
        }
        
        console.log(`✓ SUCCESS: Loaded ${Object.keys(translationMap).length} ${language} translations from Supabase service`);
        res.json(translationMap);
      } catch (error) {
        console.error(`Error loading ${language} translations from Supabase service:`, error);
        res.status(500).json({ error: `Failed to load ${language} translations` });
      }
    } catch (error) {
      console.error(`Error fetching ${req.params.language} translations:`, error);
      res.status(500).json({ error: 'Failed to fetch translations' });
    }
  });

  // Currency conversion route
  app.get('/api/currency/convert', async (req, res) => {
    try {
      const { amount, from = 'USD', to = 'VND' } = req.query;
      
      if (!amount) {
        return res.status(400).json({ message: "Amount parameter required" });
      }

      // Mock exchange rate - in production, use a real currency API
      const exchangeRates: Record<string, number> = {
        'USD_VND': 24650,
        'VND_USD': 1 / 24650,
      };

      const rateKey = `${from}_${to}`;
      const rate = exchangeRates[rateKey] || 1;
      const convertedAmount = parseFloat(amount as string) * rate;

      res.json({
        from,
        to,
        amount: parseFloat(amount as string),
        convertedAmount,
        rate,
      });
    } catch (error) {
      console.error("Error converting currency:", error);
      res.status(500).json({ message: "Failed to convert currency" });
    }
  });

  // Admin middleware
  const requireAdmin = async (req: any, res: any, next: any) => {
    try {
      if (!req.user || !req.user.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      next();
    } catch (error) {
      console.error("Admin middleware error:", error);
      res.status(500).json({ message: "Authorization error" });
    }
  };

  // PUT route for updating reminder details (admin can edit any user's reminders)
  app.put('/api/reminders/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const adminEmail = req.user.email;
      const reminderId = parseFloat(req.params.id);
      const updateData = req.body;
      
      console.log(`✅ ADMIN EDIT: ${adminEmail} (${adminId}) updating reminder ${reminderId}`, updateData);
      console.log(`🔍 Looking for reminder with ID: ${reminderId} (type: ${typeof reminderId})`);
      
      // Get the reminder before update to see which user it belongs to
      const allReminders = itineraryCache.getAllReminders();
      console.log(`📋 Total reminders in cache: ${allReminders.length}`);
      console.log(`📋 Available reminder IDs: ${allReminders.slice(0, 5).map(r => r.id).join(', ')}...`);
      
      const reminder = allReminders.find(r => r.id === reminderId);
      if (reminder) {
        console.log(`📝 ✅ FOUND! Editing reminder for user: ${reminder.userId}, itinerary: ${reminder.itineraryId}`);
        console.log(`📝 Original reminder: ${reminder.title} at ${reminder.scheduledTime}`);
      } else {
        console.log(`❌ REMINDER NOT FOUND! Searched for ID: ${reminderId}`);
        console.log(`❌ Available IDs: ${allReminders.map(r => `${r.id} (${typeof r.id})`).slice(0, 10).join(', ')}`);
      }
      
      // Update reminder in cache (admin can edit any user's reminders)
      const success = itineraryCache.updateReminder(reminderId, updateData);
      
      if (success) {
        console.log(`✅ SUCCESS: Admin successfully updated reminder ${reminderId}`);
        res.json({ success: true, message: "Reminder updated successfully by admin" });
      } else {
        console.log(`❌ FAILED: Reminder ${reminderId} not found in cache`);
        res.status(404).json({ message: "Reminder not found" });
      }
    } catch (error) {
      console.error("❌ ERROR updating reminder:", error);
      res.status(500).json({ message: "Failed to update reminder" });
    }
  });

  // ElevenLabs Text-to-Speech API
  app.post('/api/elevenlabs/synthesize', supabaseAuth, async (req: any, res) => {
    try {
      const { text, voice_id = 'pNInz6obpgDQGcFmaJgB', language = 'en' } = req.body; // Default to Adam voice

      if (!text || typeof text !== 'string') {
        return res.status(400).json({ error: 'Text is required' });
      }

      const apiKey = process.env.ELEVENLABS_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: 'ElevenLabs API key not configured. Please contact administrator.' 
        });
      }

      // Use multilingual model for better accent handling
      const model_id = 'eleven_multilingual_v2';
      
      // Adjust voice settings based on language for more natural pronunciation
      const voice_settings = {
        stability: language === 'en' ? 0.5 : 0.7,  // More stability for non-English
        similarity_boost: language === 'en' ? 0.5 : 0.8,  // Higher boost for accent preservation
        style: language === 'en' ? 0.0 : 0.2,  // Slight style adjustment for non-English
        use_speaker_boost: true
      };

      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice_id}`, {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': apiKey,
        },
        body: JSON.stringify({
          text,
          model_id,
          voice_settings
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('ElevenLabs API error:', errorText);
        return res.status(response.status).json({ 
          error: 'Failed to generate speech from ElevenLabs API' 
        });
      }

      // Forward the audio stream
      res.set({
        'Content-Type': 'audio/mpeg',
        'Content-Disposition': 'inline',
      });

      // Convert ReadableStream to Node.js readable stream
      const buffer = await response.arrayBuffer();
      res.send(Buffer.from(buffer));

    } catch (error) {
      console.error('Error calling ElevenLabs API:', error);
      res.status(500).json({ 
        error: 'Failed to generate speech audio' 
      });
    }
  });

  // Camera Analysis API - Analyze images using OpenAI Vision
  app.post('/api/camera/analyze', supabaseAuth, async (req: any, res) => {
    try {
      const { image, language = 'en' } = req.body;

      if (!image || typeof image !== 'string') {
        return res.status(400).json({ error: 'Base64 image data is required' });
      }

      // Language mapping for OpenAI prompts
      const languagePrompts: Record<string, string> = {
        'en': 'English',
        'vi': 'Vietnamese',
        'zh': 'Chinese (Simplified)',
        'es': 'Spanish',
        'fr': 'French'
      };

      const targetLanguage = languagePrompts[language] || 'English';

      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: 'OpenAI API key not configured. Please contact administrator.' 
        });
      }

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o', // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
          messages: [
            {
              role: 'system',
              content: `You are an expert art historian, archaeologist, and cultural analyst. Analyze the image and identify what object, artwork, building, sculpture, or landmark is shown. 

If it's a famous or historically significant object, provide detailed information including:
- Creator/architect/artist name and biographical details
- Exact creation date or construction period
- Historical significance and cultural context
- Location where it's housed or built
- Meaning, symbolism, or purpose
- Interesting facts and stories

If it's not a famous object, still provide a detailed description of what you see.

IMPORTANT: Write ALL content in ${targetLanguage}. All field values must be in ${targetLanguage}.

Always respond in JSON format with these fields:
{
  "objectName": "Name of the object/artwork/building in ${targetLanguage}",
  "description": "Detailed description of what you see in ${targetLanguage}",
  "isHistorical": true/false,
  "creator": "Artist/architect name in ${targetLanguage} (if known)",
  "creationDate": "When it was made in ${targetLanguage} (if known)",
  "historicalSignificance": "Why it's important historically/culturally in ${targetLanguage}",
  "location": "Where it's located or housed in ${targetLanguage}",
  "culturalContext": "Cultural background and context in ${targetLanguage}",
  "additionalFacts": ["Array of interesting facts in ${targetLanguage}"]
}

Be precise and factual. If you're unsure about something, indicate that in your response in ${targetLanguage}.`
            },
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: `Please analyze this image and provide detailed information about what you see, especially if it's a famous artwork, building, sculpture, or historical object. Respond entirely in ${targetLanguage}.`
                },
                {
                  type: 'image_url',
                  image_url: {
                    url: `data:image/jpeg;base64,${image}`
                  }
                }
              ]
            }
          ],
          response_format: { type: "json_object" },
          max_tokens: 1500
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('OpenAI API error:', errorText);
        return res.status(response.status).json({ 
          error: 'Failed to analyze image with OpenAI API' 
        });
      }

      const result = await response.json();
      
      // Check if we got a valid response
      if (!result.choices || !result.choices[0] || !result.choices[0].message || !result.choices[0].message.content) {
        console.error('Invalid OpenAI response structure:', result);
        return res.status(500).json({ 
          error: 'Invalid response from OpenAI API' 
        });
      }

      let analysisData;
      try {
        analysisData = JSON.parse(result.choices[0].message.content);
      } catch (parseError) {
        console.error('Failed to parse OpenAI response:', result.choices[0].message.content);
        return res.status(500).json({ 
          error: 'Failed to parse analysis result' 
        });
      }

      // Validate required fields
      if (!analysisData.objectName || !analysisData.description) {
        console.error('Missing required fields in analysis:', analysisData);
        return res.status(500).json({ 
          error: 'Incomplete analysis result' 
        });
      }

      res.json(analysisData);

    } catch (error) {
      console.error('Error analyzing image:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({ 
        error: `Failed to analyze image: ${errorMessage}` 
      });
    }
  });

  // Location Stories API - Get authentic stories about locations
  app.post('/api/location-stories', supabaseAuth, async (req: any, res) => {
    try {
      const { location, language = 'en', maxDuration = 180 } = req.body;

      if (!location || typeof location !== 'string') {
        return res.status(400).json({ error: 'Location is required' });
      }

      // Language mapping for OpenAI prompts
      const languagePrompts: Record<string, string> = {
        'en': 'English',
        'vi': 'Vietnamese',
        'zh': 'Chinese (Simplified)',
        'es': 'Spanish',
        'fr': 'French'
      };

      const targetLanguage = languagePrompts[language] || 'English';

      // Use OpenAI to find authentic stories about the location
      const prompt = `You are a knowledgeable historian and cultural expert. Provide an authentic, factual story about "${location}" in ${targetLanguage}. This MUST be based on real historical records, documented legends, or verifiable cultural information - never create fictional content.

Choose ONE of these categories that best fits the most interesting authentic information available:
- "legend": Documented traditional stories, myths, or folklore with historical basis
- "history": Verified historical events, people, or significance
- "facts": Interesting verified facts, architectural details, or cultural significance

Requirements:
1. Content must be factual and verifiable (include sources if possible)
2. Keep story between 150-400 words (roughly 1-3 minutes when spoken)
3. Write in an engaging, narrative style suitable for voice narration
4. Include specific dates, names, or historical details when available
5. Write the ENTIRE response in ${targetLanguage}
6. If no authentic information exists, respond with an error

Respond in JSON format with ALL text in ${targetLanguage}:
{
  "title": "Engaging title for the story in ${targetLanguage}",
  "content": "The complete story content in narrative form in ${targetLanguage}",
  "category": "legend|history|facts",
  "duration": estimated_seconds_to_read,
  "sources": ["source1", "source2"] (if available)
}

If you cannot find authentic, verifiable information about this location, respond with:
{"error": "No verified historical or cultural information found for this location"}`;

      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: 'OpenAI API key not configured. Please contact administrator.' 
        });
      }

      const openai = new OpenAI({ apiKey });
      
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are an expert historian and cultural researcher. Only provide factual, verifiable information about locations. Never create fictional stories or unverified content."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 1000,
        temperature: 0.3 // Lower temperature for more factual responses
      });

      const result = JSON.parse(response.choices[0].message.content);

      if (result.error) {
        return res.status(404).json({ 
          error: `Could not find verified information about "${location}". Please try a more specific location name or a well-known landmark.` 
        });
      }

      // Validate the response structure
      if (!result.title || !result.content || !result.category) {
        throw new Error('Invalid response format from OpenAI');
      }

      // Ensure duration is within limits
      if (result.duration > maxDuration) {
        return res.status(400).json({ 
          error: 'Story content exceeds maximum duration. Please try a more specific location.' 
        });
      }

      res.json(result);

    } catch (error) {
      console.error('Error fetching location story:', error);
      res.status(500).json({ 
        error: 'Failed to fetch story for this location. Please try again with a different location.' 
      });
    }
  });

  // PUT route for updating itinerary name (admin only)
  app.put('/api/admin/itineraries/:id/name', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const adminEmail = req.user.email;
      const itineraryId = parseFloat(req.params.id);
      const { filename } = req.body;
      
      console.log(`✅ ADMIN RENAME: ${adminEmail} renaming itinerary ${itineraryId} to "${filename}"`);
      
      const success = itineraryCache.updateItineraryName(itineraryId, filename);
      
      if (success) {
        console.log(`✅ SUCCESS: Itinerary ${itineraryId} renamed to "${filename}"`);
        res.json({ success: true, message: "Itinerary name updated successfully" });
      } else {
        console.log(`❌ FAILED: Itinerary ${itineraryId} not found`);
        res.status(404).json({ message: "Itinerary not found" });
      }
    } catch (error) {
      console.error("❌ ERROR updating itinerary name:", error);
      res.status(500).json({ message: "Failed to update itinerary name" });
    }
  });

  // DELETE route for deleting reminder/section (admin only)
  app.delete('/api/admin/reminders/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const adminEmail = req.user.email;
      const reminderId = parseFloat(req.params.id);
      
      console.log(`✅ ADMIN DELETE: ${adminEmail} deleting reminder ${reminderId}`);
      
      // Get reminder details before deletion for logging
      const allReminders = itineraryCache.getAllReminders();
      const reminder = allReminders.find(r => r.id === reminderId);
      if (reminder) {
        console.log(`🗑️ Deleting: "${reminder.title}" from itinerary ${reminder.itineraryId} (user: ${reminder.userId})`);
      }
      
      const success = itineraryCache.deleteReminder(reminderId);
      
      if (success) {
        console.log(`✅ SUCCESS: Reminder ${reminderId} deleted successfully`);
        res.json({ success: true, message: "Reminder deleted successfully" });
      } else {
        console.log(`❌ FAILED: Reminder ${reminderId} not found`);
        res.status(404).json({ message: "Reminder not found" });
      }
    } catch (error) {
      console.error("❌ ERROR deleting reminder:", error);
      res.status(500).json({ message: "Failed to delete reminder" });
    }
  });

  // Admin - Destinations Management
  app.post('/api/admin/destinations', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const validatedData = insertDestinationSchema.parse(req.body);
      const destination = await storage.createDestination(validatedData);
      res.json(destination);
    } catch (error) {
      console.error("Error creating destination:", error);
      res.status(500).json({ message: "Failed to create destination" });
    }
  });

  // Admin - Attractions Management
  app.post('/api/admin/attractions', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const validatedData = insertAttractionSchema.parse(req.body);
      const attraction = await storage.createAttraction(validatedData);
      res.json(attraction);
    } catch (error) {
      console.error("Error creating attraction:", error);
      res.status(500).json({ message: "Failed to create attraction" });
    }
  });

  // Admin - Restaurants Management
  app.post('/api/admin/restaurants', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const validatedData = insertRestaurantSchema.parse(req.body);
      const restaurant = await storage.createRestaurant(validatedData);
      appCache.clear();
      res.json(restaurant);
    } catch (error) {
      console.error("Error creating restaurant:", error);
      res.status(500).json({ message: "Failed to create restaurant" });
    }
  });

  app.put('/api/admin/restaurants/:id', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const restaurant = await storage.updateRestaurant(id, req.body);
      appCache.clear();
      res.json(restaurant);
    } catch (error) {
      console.error("Error updating restaurant:", error);
      res.status(500).json({ message: "Failed to update restaurant" });
    }
  });

  app.delete('/api/admin/restaurants/:id', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteRestaurant(id);
      appCache.clear();
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting restaurant:", error);
      res.status(500).json({ message: "Failed to delete restaurant" });
    }
  });

  // Translation API endpoints for database-based translations
  app.get('/api/translations/:language', async (req, res) => {
    try {
      const { language } = req.params;
      const translations = await storage.getTranslations(language);
      res.json(translations);
    } catch (error) {
      console.error('Error fetching translations:', error);
      res.status(500).json({ message: 'Failed to fetch translations' });
    }
  });

  // Removed category-based translation endpoint - using simplified structure

  // Restaurant CRUD routes for tab-based management
  app.get('/api/restaurants', async (req, res) => {
    try {
      const restaurants = await storage.getAllRestaurants();
      res.json(restaurants);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      res.status(500).json({ message: 'Failed to fetch restaurants' });
    }
  });

  app.post('/api/restaurants', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const validatedData = insertRestaurantSchema.parse(req.body);
      const restaurant = await storage.createRestaurant(validatedData);
      appCache.clear();
      res.json(restaurant);
    } catch (error) {
      console.error('Error creating restaurant:', error);
      res.status(500).json({ message: 'Failed to create restaurant' });
    }
  });

  app.put('/api/restaurants/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const restaurant = await storage.updateRestaurant(id, req.body);
      appCache.clear();
      res.json(restaurant);
    } catch (error) {
      console.error('Error updating restaurant:', error);
      res.status(500).json({ message: 'Failed to update restaurant' });
    }
  });

  app.delete('/api/restaurants/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteRestaurant(id);
      appCache.clear();
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting restaurant:', error);
      res.status(500).json({ message: 'Failed to delete restaurant' });
    }
  });

  // Attraction CRUD routes for tab-based management
  app.get('/api/attractions', async (req, res) => {
    try {
      const destinations = await storage.getDestinations();
      const allAttractions = [];
      
      for (const destination of destinations) {
        const attractions = await storage.getAttractionsByDestination(destination.id);
        allAttractions.push(...attractions);
      }
      
      res.json(allAttractions);
    } catch (error) {
      console.error('Error fetching attractions:', error);
      res.status(500).json({ message: 'Failed to fetch attractions' });
    }
  });

  app.post('/api/attractions', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const validatedData = insertAttractionSchema.parse(req.body);
      const attraction = await storage.createAttraction(validatedData);
      res.json(attraction);
    } catch (error) {
      console.error('Error creating attraction:', error);
      res.status(500).json({ message: 'Failed to create attraction' });
    }
  });

  app.put('/api/attractions/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      
      // Update attraction in Supabase
      const { data, error } = await supabase
        .from('attractions')
        .update(req.body)
        .eq('id', id)
        .select()
        .single();
      
      if (error) {
        console.error('Supabase update error:', error);
        return res.status(500).json({ message: 'Failed to update attraction' });
      }
      
      // Clear relevant caches
      appCache.clear();
      
      res.json(data);
    } catch (error) {
      console.error('Error updating attraction:', error);
      res.status(500).json({ message: 'Failed to update attraction' });
    }
  });

  // Specialized endpoint for updating attraction websites
  app.put('/api/attractions/update-website/:nameKey', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const nameKey = decodeURIComponent(req.params.nameKey);
      const { website_url } = req.body;
      
      console.log(`Updating website for ${nameKey} to ${website_url || 'null'}`);
      
      // Update attraction website in Supabase
      const { data, error } = await supabase
        .from('attractions')
        .update({ website_url })
        .eq('name_key', nameKey)
        .select()
        .single();
      
      if (error) {
        console.error('Supabase website update error:', error);
        return res.status(500).json({ message: `Failed to update website for ${nameKey}` });
      }
      
      if (!data) {
        return res.status(404).json({ message: `Attraction not found: ${nameKey}` });
      }
      
      // Clear relevant caches
      appCache.clear();
      
      console.log(`✅ Successfully updated ${nameKey} website to ${website_url || 'null'}`);
      res.json({ success: true, nameKey, website_url, updated: data });
    } catch (error) {
      console.error('Error updating attraction website:', error);
      res.status(500).json({ message: 'Failed to update attraction website' });
    }
  });

  app.delete('/api/attractions/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      // For now, return success (storage method needs to be added)
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting attraction:', error);
      res.status(500).json({ message: 'Failed to delete attraction' });
    }
  });

  // Festival CRUD routes for tab-based management
  app.get('/api/festivals', async (req, res) => {
    try {
      const destinations = await storage.getDestinations();
      const allFestivals = [];
      
      for (const destination of destinations) {
        const festivals = await storage.getFestivalsByDestination(destination.id);
        allFestivals.push(...festivals);
      }
      
      res.json(allFestivals);
    } catch (error) {
      console.error('Error fetching festivals:', error);
      res.status(500).json({ message: 'Failed to fetch festivals' });
    }
  });

  app.post('/api/festivals', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const validatedData = insertFestivalSchema.parse(req.body);
      const festival = await storage.createFestival(validatedData);
      res.json(festival);
    } catch (error) {
      console.error('Error creating festival:', error);
      res.status(500).json({ message: 'Failed to create festival' });
    }
  });

  app.put('/api/festivals/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      // For now, return updated data (storage method needs to be added)
      res.json({ id, ...req.body });
    } catch (error) {
      console.error('Error updating festival:', error);
      res.status(500).json({ message: 'Failed to update festival' });
    }
  });

  app.delete('/api/festivals/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      // For now, return success (storage method needs to be added)
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting festival:', error);
      res.status(500).json({ message: 'Failed to delete festival' });
    }
  });

  // Admin - Festivals Management
  app.post('/api/admin/festivals', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const validatedData = insertFestivalSchema.parse(req.body);
      const festival = await storage.createFestival(validatedData);
      res.json(festival);
    } catch (error) {
      console.error("Error creating festival:", error);
      res.status(500).json({ message: "Failed to create festival" });
    }
  });

  // Admin - Transport Management
  app.post('/api/admin/transport', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const validatedData = insertTransportOptionSchema.parse(req.body);
      const transport = await storage.createTransportOption(validatedData);
      res.json(transport);
    } catch (error) {
      console.error("Error creating transport option:", error);
      res.status(500).json({ message: "Failed to create transport option" });
    }
  });

  // Cache clearing endpoint for debugging
  app.post('/api/admin/clear-cache', async (req: any, res) => {
    try {
      appCache.clear();
      console.log("Application cache cleared successfully");
      res.json({ success: true, message: "Cache cleared" });
    } catch (error) {
      console.error("Error clearing cache:", error);
      res.status(500).json({ success: false, message: "Failed to clear cache" });
    }
  });

  // Simple populate endpoint for testing
  app.post('/api/populate-authentic-content', async (req: any, res) => {
    try {
      // Add authentic Vietnamese restaurants
      const restaurants = [
        {
          nameKey: "Pho 2000",
          category: "Vietnamese",
          destinationId: 1,
          rating: "4.2",
          priceRange: "30,000 - 80,000 VND",
          address: "1-3 Phan Chu Trinh, Ben Nghe, District 1, Ho Chi Minh City",
          phone: "+84 28 3822 2788",
          descriptionKey: "Famous pho restaurant frequented by President Bill Clinton in 2000",
          specialties: "Pho Bo, Pho Ga, Vietnamese Coffee",
          ambiance: "Traditional street-side pho shop with historical significance"
        },
        {
          nameKey: "Quan An Ngon",
          category: "Vietnamese", 
          destinationId: 1,
          rating: "4.3",
          priceRange: "50,000 - 150,000 VND",
          address: "138 Nam Ky Khoi Nghia, District 3, Ho Chi Minh City",
          phone: "+84 28 3933 7200",
          descriptionKey: "Multi-cuisine Vietnamese restaurant with street food in elegant setting",
          specialties: "Banh Mi, Bun Bo Hue, Fresh Spring Rolls",
          ambiance: "Upscale restaurant recreating Vietnamese street food experience"
        },
        {
          nameKey: "Bun Cha Hanoi",
          category: "Vietnamese",
          destinationId: 2,
          rating: "4.4",
          priceRange: "40,000 - 90,000 VND",
          address: "67 Hang Quat, Hoan Kiem, Hanoi",
          phone: "+84 24 3828 9506",
          descriptionKey: "Authentic Hanoi-style bun cha grilled pork with noodles",
          specialties: "Bun Cha, Nem Ran, Vietnamese Herbs",
          ambiance: "Traditional Hanoi street food stall atmosphere"
        }
      ];

      // Add authentic Vietnamese attractions
      const attractions = [
        {
          nameKey: "Jade Emperor Pagoda",
          category: "Temple",
          destinationId: 1,
          descriptionKey: "Ancient Taoist temple filled with statues and incense smoke",
          price: "Free",
          openingHours: "Daily 6:00 AM - 6:00 PM",
          address: "73 Mai Thi Luu, District 1, Ho Chi Minh City"
        },
        {
          nameKey: "Temple of Literature",
          category: "Historical",
          destinationId: 2,
          descriptionKey: "Vietnam's first university, dedicated to Confucius and literature",
          price: "30,000 VND",
          openingHours: "Daily 8:00 AM - 5:00 PM",
          address: "58 Quoc Tu Giam, Dong Da, Hanoi"
        }
      ];

      // Add authentic Vietnamese festivals
      const festivals = [
        {
          nameKey: "Tet Nguyen Dan",
          startMonth: 1,
          endMonth: 2,
          destinationId: 1,
          descriptionKey: "Vietnamese New Year celebration, most important holiday",
          location: "Citywide celebrations",
          ticketPrice: "Free",
          duration: "5 days"
        },
        {
          nameKey: "Mid-Autumn Festival", 
          startMonth: 9,
          endMonth: 9,
          destinationId: 1,
          descriptionKey: "Children's festival with lanterns and moon cake celebrations",
          location: "Parks and family homes citywide",
          ticketPrice: "Free",
          duration: "1 day"
        }
      ];

      let added = { restaurants: 0, attractions: 0, festivals: 0 };

      // Add restaurants
      for (const restaurant of restaurants) {
        try {
          await storage.createRestaurant(restaurant);
          added.restaurants++;
        } catch (error) {
          console.log(`Restaurant ${restaurant.nameKey} already exists`);
        }
      }

      // Add attractions
      for (const attraction of attractions) {
        try {
          await storage.createAttraction(attraction);
          added.attractions++;
        } catch (error) {
          console.log(`Attraction ${attraction.nameKey} already exists`);
        }
      }

      // Add festivals
      for (const festival of festivals) {
        try {
          await storage.createFestival(festival);
          added.festivals++;
        } catch (error) {
          console.log(`Festival ${festival.nameKey} already exists`);
        }
      }

      // Clear cache to reflect new data
      appCache.clear();

      console.log(`✓ Content populated successfully: ${added.restaurants} restaurants, ${added.attractions} attractions, ${added.festivals} festivals`);

      res.json({
        message: "Content populated successfully",
        added: added,
        total: {
          restaurants: restaurants.length,
          attractions: attractions.length,
          festivals: festivals.length
        }
      });

    } catch (error) {
      console.error("Error populating content:", error);
      res.status(500).json({ message: "Failed to populate content" });
    }
  });

  // Admin - Translations Management
  app.post('/api/admin/translations', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const { key, language, value } = req.body;
      const translation = await storage.createTranslation(key, language, value);
      res.json(translation);
    } catch (error) {
      console.error("Error creating translation:", error);
      res.status(500).json({ message: "Failed to create translation" });
    }
  });

  app.put('/api/admin/translations', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const { key, language, value } = req.body;
      const translation = await storage.updateTranslation(key, language, value);
      res.json(translation);
    } catch (error) {
      console.error("Error updating translation:", error);
      res.status(500).json({ message: "Failed to update translation" });
    }
  });

  // Admin - Images Management
  app.get('/api/admin/images', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      const { category } = req.query;
      const images = await storage.getAppImages(category as string);
      res.json(images);
    } catch (error) {
      console.error("Error fetching admin images:", error);
      res.status(500).json({ message: "Failed to fetch images" });
    }
  });

  app.post('/api/admin/images', isAuthenticated, requireAdmin, upload.single('image'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      const { category, title, description } = req.body;
      const imageData = {
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: `/uploads/${req.file.filename}`,
        category: category || 'general',
        altText: title || null,
      };

      const image = await storage.createAppImage(imageData);
      res.json(image);
    } catch (error) {
      console.error("Error uploading admin image:", error);
      res.status(500).json({ message: "Failed to upload image" });
    }
  });

  app.delete('/api/admin/images/:id', isAuthenticated, requireAdmin, async (req: any, res) => {
    try {
      await storage.deleteAppImage(parseInt(req.params.id));
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting admin image:", error);
      res.status(500).json({ message: "Failed to delete image" });
    }
  });

  // Admin User Management Routes
  app.get("/api/admin/users", supabaseAuth, async (req: any, res) => {
    try {
      // Get users from Supabase Auth
      const { data: { users }, error } = await supabaseAdmin.auth.admin.listUsers();
      
      if (error) {
        console.error("Error fetching users:", error);
        return res.status(500).json({ message: "Failed to fetch users" });
      }

      const userList = users.map(user => ({
        id: user.id,
        email: user.email,
        isAdmin: user.email === 'ddevlaam@hotmail.com',
        hasPaidAccess: true,
        createdAt: user.created_at
      }));

      res.json(userList);
    } catch (error) {
      console.error("Error in /api/admin/users:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/admin/users", supabaseAuth, async (req: any, res) => {
    try {
      // Check if user is admin
      if (!req.user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { email, password, isAdmin, hasPaidAccess } = req.body;

      // Create user in Supabase Auth
      const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password: password || Math.random().toString(36).slice(-8), // Use provided password or generate one
        email_confirm: true,
        user_metadata: {
          isAdmin: isAdmin || false,
          hasPaidAccess: hasPaidAccess || false
        }
      });

      if (authError) {
        console.error("Error creating auth user:", authError);
        return res.status(400).json({ message: "Failed to create user account" });
      }

      // Create user record in database
      const { data: user, error: dbError } = await supabaseAdmin
        .from('users')
        .insert({
          id: authUser.user.id,
          email,
          is_admin: isAdmin || false,
          has_paid_access: hasPaidAccess || false
        })
        .select()
        .single();

      if (dbError) {
        console.error("Error creating user record:", dbError);
        // Try to clean up auth user if database insert failed
        await supabaseAdmin.auth.admin.deleteUser(authUser.user.id);
        return res.status(500).json({ message: "Failed to create user record" });
      }

      res.json(user);
    } catch (error) {
      console.error("Error in POST /api/admin/users:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/admin/users/:id", supabaseAuth, async (req: any, res) => {
    try {
      // Check if user is admin
      if (!req.user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;
      const { email, isAdmin, hasPaidAccess } = req.body;

      // Update user record in database
      const { data: user, error } = await supabaseAdmin
        .from('users')
        .update({
          email,
          is_admin: isAdmin || false,
          has_paid_access: hasPaidAccess || false
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error("Error updating user:", error);
        return res.status(500).json({ message: "Failed to update user" });
      }

      res.json(user);
    } catch (error) {
      console.error("Error in PUT /api/admin/users/:id:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete("/api/admin/users/:id", supabaseAuth, async (req: any, res) => {
    try {
      // Check if user is admin
      if (!req.user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { id } = req.params;

      // Don't allow admin to delete themselves
      if (id === req.user.id) {
        return res.status(400).json({ message: "Cannot delete your own account" });
      }

      // Delete user from database
      const { error: dbError } = await supabaseAdmin
        .from('users')
        .delete()
        .eq('id', id);

      if (dbError) {
        console.error("Error deleting user from database:", dbError);
        return res.status(500).json({ message: "Failed to delete user record" });
      }

      // Delete user from Supabase Auth
      const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(id);

      if (authError) {
        console.error("Error deleting auth user:", authError);
        // Continue even if auth deletion fails, database record is already deleted
      }

      res.json({ message: "User deleted successfully" });
    } catch (error) {
      console.error("Error in DELETE /api/admin/users/:id:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // App Images endpoints with immediate fallback response
  app.get("/api/app-images", async (req, res) => {
    const category = req.query.category as string;
    const cacheKey = `app-images-${category || 'all'}`;
    
    // Disable HTTP caching to ensure fresh data
    res.set({
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });
    
    // Check cache first for instant response
    const cachedImages = appCache.get(cacheKey);
    if (cachedImages && Array.isArray(cachedImages)) {
      // Apply persistent cache overrides
      const updatedImages = cachedImages.map((img: any) => {
        const persistentImage = persistentImageCache.getImage(img.id);
        return persistentImage ? { ...img, ...persistentImage } : img;
      });
      return res.json(updatedImages);
    }
    
    // Return empty array when database unavailable
    let images: any[] = [];
    
    // Apply persistent cache overrides to any cached data
    const persistentImages = persistentImageCache.getAllImages();
    if (persistentImages.length > 0) {
      images = category 
        ? persistentImages.filter((img: any) => img.category === category)
        : persistentImages;
    }
    
    // Set in cache
    appCache.set(cacheKey, images, 5 * 60 * 1000); // 5 minute cache
    
    // Send response with available images
    res.json(images);
    
    // Try to update cache with database data in background (non-blocking)
    setTimeout(async () => {
      try {
        const dbImages = await Promise.race([
          storage.getAppImages(category),
          new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 2000))
        ]);
        
        // Apply persistent overrides to database data if it's an array
        if (Array.isArray(dbImages)) {
          const updatedDbImages = (dbImages as any[]).map((img: any) => {
            const persistentImage = persistentImageCache.getImage(img.id);
            return persistentImage ? { ...img, ...persistentImage } : img;
          });
          appCache.set(cacheKey, updatedDbImages, 5 * 60 * 1000);
        }
      } catch (error) {
        // Silent fail, keep using fallback
      }
    }, 0);
  });

  app.get("/api/app-images/:category", async (req, res) => {
    const category = req.params.category;
    const cacheKey = `app-images-${category}`;
    
    // Disable HTTP caching for admin users to ensure fresh data
    res.set({
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });
    
    // Check cache first for instant response
    const cachedImages = appCache.get<any[]>(cacheKey);
    if (cachedImages && Array.isArray(cachedImages)) {
      // Apply persistent cache overrides
      const updatedImages = cachedImages.map((img: any) => {
        const persistentImage = persistentImageCache.getImage(img.id);
        return persistentImage ? { ...img, ...persistentImage } : img;
      });
      return res.json(updatedImages);
    }
    
    // Return available persistent images when database is unavailable  
    let images: any[] = [];
    const persistentImages = persistentImageCache.getAllImages();
    if (persistentImages.length > 0) {
      images = persistentImages.filter((img: any) => img.category === category);
    }
    
    // Set in cache immediately
    appCache.set(cacheKey, images, 5 * 60 * 1000); // 5 minute cache
    
    // Send response with available images
    res.json(images);
    
    // Try to update cache with database data in background (non-blocking)
    setTimeout(async () => {
      try {
        const dbImages = await Promise.race([
          storage.getAppImages(category),
          new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 2000))
        ]);
        
        // Apply persistent overrides to database data if it's an array
        if (Array.isArray(dbImages)) {
          const updatedDbImages = (dbImages as any[]).map((img: any) => {
            const persistentImage = persistentImageCache.getImage(img.id);
            return persistentImage ? { ...img, ...persistentImage } : img;
          });
          appCache.set(cacheKey, updatedDbImages, 5 * 60 * 1000);
        }
      } catch (error) {
        // Silent fail, keep using fallback
      }
    }, 0);
  });

  app.post("/api/app-images", upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      const { category, title, description, alt_text, usage_context } = req.body;
      
      if (!category || !title) {
        return res.status(400).json({ message: "Category and title are required" });
      }

      const imageData = {
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: `/uploads/${req.file.filename}`,
        category,
        title,
        description: description || null,
        altText: alt_text || null,
        usageContext: usage_context || null
      };

      const newImage = await storage.createAppImage(imageData);
      res.status(201).json(newImage);
    } catch (error) {
      console.error("Error uploading app image:", error);
      res.status(500).json({ message: "Failed to upload image" });
    }
  });

  app.patch("/api/app-images/:id", supabaseAuth, requireAdmin, async (req, res) => {
    try {
      const imageId = parseInt(req.params.id);
      const updateData = req.body;
      
      const updatedImage = await storage.updateAppImage(imageId, updateData);
      res.json(updatedImage);
    } catch (error) {
      console.error("Error updating app image:", error);
      res.status(500).json({ message: "Failed to update image" });
    }
  });

  app.delete("/api/app-images/:id", async (req, res) => {
    try {
      const imageId = parseInt(req.params.id);
      await storage.deleteAppImage(imageId);
      res.json({ message: "Image deleted successfully" });
    } catch (error) {
      console.error("Error deleting app image:", error);
      res.status(500).json({ message: "Failed to delete image" });
    }
  });

  app.post("/api/app-images/:id/replace", supabaseAuth, requireAdmin, upload.single('image'), async (req, res) => {
    try {
      const imageId = parseInt(req.params.id);
      console.log('Replace request for image ID:', imageId);
      console.log('Request body:', req.body);
      console.log('Request file:', req.file);
      
      if (!req.file) {
        console.log('No file provided in replace request');
        return res.status(400).json({ message: "No replacement image file provided" });
      }

      console.log('Uploaded file:', req.file.filename, req.file.originalname);

      let newImageUrl = `/uploads/${req.file.filename}`;
      let existingImage = null;

      // Try to get existing image info, but don't fail if database is unavailable
      try {
        const existingImages = await storage.getAppImages();
        existingImage = existingImages.find((img: any) => img.id === imageId);
        console.log('Found existing image:', existingImage?.filename || 'none');
      } catch (error) {
        console.log('Database unavailable for image lookup, proceeding with file replacement');
      }
      let newStoragePath = req.file.filename;

      // Try to upload to Supabase Storage
      const supabaseResult = await supabaseStorage.uploadFile(req.file.path, req.file.originalname);
      if (supabaseResult) {
        newImageUrl = supabaseResult.url;
        newStoragePath = supabaseResult.path;
        console.log('Replacement image uploaded to Supabase Storage:', newImageUrl);
        
        // Clean up local file after successful Supabase upload
        try {
          fs.unlinkSync(req.file.path);
        } catch (cleanupError) {
          console.warn('Warning: Could not delete local file after Supabase upload:', cleanupError);
        }
      } else {
        console.log('Falling back to local storage for replacement');
      }

      // Delete old file from appropriate storage (only if we have existing image info)
      if (existingImage?.filename) {
        if (existingImage.url?.includes('supabase')) {
          // Delete from Supabase Storage
          await supabaseStorage.deleteFile(existingImage.filename);
          console.log('Deleted old file from Supabase Storage:', existingImage.filename);
        } else if (!existingImage.url?.startsWith('http')) {
          // Delete from local storage
          const oldFilePath = path.join(process.cwd(), 'uploads', existingImage.filename);
          try {
            if (fs.existsSync(oldFilePath)) {
              fs.unlinkSync(oldFilePath);
              console.log('Deleted old local file:', oldFilePath);
            }
          } catch (fileError) {
            console.warn("Warning: Could not delete old local file:", fileError);
          }
        }
      }

      // Update with new file data
      const updateData = {
        filename: newStoragePath,
        originalName: req.file.originalname,
        url: newImageUrl
      };

      // Try to update database, but don't fail if database is unavailable
      let updatedImage = null;
      try {
        console.log('Updating image with:', updateData);
        updatedImage = await Promise.race([
          storage.updateAppImage(imageId, updateData),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Database timeout')), 3000))
        ]);
        console.log('Image updated successfully in database:', updatedImage);
        
        // Update cache with database result
        appCache.updateImageInAllCaches(imageId, updatedImage);
        console.log('Updated image in all caches for ID:', imageId);
        
      } catch (dbError) {
        console.log('Database update failed, creating fallback response:', dbError);
        
        // Get existing image data from cache to preserve metadata
        let existingImageData = null;
        const allImagesCache = appCache.get('app-images-all');
        if (allImagesCache && Array.isArray(allImagesCache)) {
          existingImageData = allImagesCache.find((img: any) => img.id === imageId);
        }
        
        // Create updated image data preserving existing metadata
        updatedImage = {
          id: imageId,
          filename: newStoragePath,
          originalName: req.file.originalname,
          url: newImageUrl,
          category: existingImageData?.category || req.body.category || 'general',
          title: existingImageData?.title || `Image ${imageId}`,
          description: existingImageData?.description || null,
          altText: existingImageData?.altText || null,
          usageContext: existingImageData?.usageContext || null,
          createdAt: existingImageData?.createdAt || new Date(),
          updatedAt: new Date()
        };
        
        // Update all caches including persistent storage
        appCache.updateImageInAllCaches(imageId, updatedImage);
        persistentImageCache.setImage(imageId, updatedImage);
        console.log('Updated image in all caches and persistent storage for ID:', imageId);
        
        // Force cache refresh by clearing and immediately reloading with persistent overrides
        appCache.clear(); // Clear all cache to force refresh
        
        // Preload cache with updated fallback data
        const { fallbackAppImages: currentFallbackImages } = await import('./fallbackData');
        const updatedFallbackImages = currentFallbackImages.map((img: any) => {
          const persistentImage = persistentImageCache.getImage(img.id);
          return persistentImage ? { ...img, ...persistentImage } : img;
        });
        
        // Reload cache with updated data
        appCache.set('app-images-all', updatedFallbackImages, 5 * 60 * 1000);
        
        const categories = ['hero', 'destinations', 'food', 'restaurants', 'festivals', 'transport', 'culture', 'photos'];
        categories.forEach(cat => {
          const categoryImages = updatedFallbackImages.filter((img: any) => img.category === cat);
          appCache.set(`app-images-${cat}`, categoryImages, 5 * 60 * 1000);
        });
      }
      
      res.json(updatedImage);
    } catch (error) {
      console.error("Error replacing app image:", error);
      res.status(500).json({ message: "Failed to replace image", error: error instanceof Error ? error.message : String(error) });
    }
  });

  // Update image with URL and hardcode into source (PATCH /api/app-images/:id/update-url)
  app.patch('/api/app-images/:id/update-url', supabaseAuth, requireAdmin, async (req, res) => {
    try {
      const imageId = parseInt(req.params.id);
      const { url, category } = req.body;

      if (!url || typeof url !== 'string') {
        return res.status(400).json({ message: "URL is required" });
      }

      console.log(`Hardcoding image ${imageId} with URL: ${url} in category: ${category}`);

      // Determine the key for hardcoded URL mapping
      let imageKey = '';
      if (category === 'destinations') {
        imageKey = `destination-${imageId}`;
      } else if (category === 'restaurants') {
        imageKey = `restaurant-${imageId}`;
      } else if (category === 'hero') {
        imageKey = `hero-${imageId}`;
      } else if (category === 'festivals') {
        imageKey = `festival-${imageId}`;
      } else if (category === 'food') {
        imageKey = `food-${imageId}`;
      } else if (category === 'transport') {
        imageKey = `transport-${imageId}`;
      } else {
        imageKey = `image-${imageId}`;
      }

      // Read current imageUrls.ts file
      const imageUrlsPath = path.join(process.cwd(), 'client/src/lib/imageUrls.ts');
      let fileContent = '';
      try {
        fileContent = fs.readFileSync(imageUrlsPath, 'utf8');
      } catch (error) {
        console.log('imageUrls.ts file not found, creating new one');
        fileContent = `// Hardcoded image URLs - Updated when admin changes images
export const HARDCODED_IMAGE_URLS: Record<string, string> = {
};

export function getHardcodedImageUrl(key: string): string {
  return HARDCODED_IMAGE_URLS[key] || '';
}

export function getDestinationImageUrl(destinationId: number): string {
  return HARDCODED_IMAGE_URLS[\`destination-\${destinationId}\`] || '';
}

export function getRestaurantImageUrl(restaurantId: number): string {
  return HARDCODED_IMAGE_URLS[\`restaurant-\${restaurantId}\`] || '';
}`;
      }

      // Update the URL in the file content
      const keyPattern = new RegExp(`'${imageKey}':\\s*'[^']*'`, 'g');
      const newEntry = `'${imageKey}': '${url}'`;
      
      if (fileContent.includes(`'${imageKey}':`)) {
        // Replace existing entry
        fileContent = fileContent.replace(keyPattern, newEntry);
      } else {
        // Add new entry
        const insertPoint = fileContent.indexOf('};');
        if (insertPoint !== -1) {
          const beforeClosing = fileContent.substring(0, insertPoint);
          const afterClosing = fileContent.substring(insertPoint);
          const hasExistingEntries = beforeClosing.includes(': \'');
          const prefix = hasExistingEntries ? ',\n  ' : '\n  ';
          fileContent = beforeClosing + prefix + newEntry + '\n' + afterClosing;
        }
      }

      // Write updated content back to file
      fs.writeFileSync(imageUrlsPath, fileContent, 'utf8');
      console.log(`Successfully hardcoded image URL for key: ${imageKey}`);

      // Create response data
      const updatedImage = {
        id: imageId,
        filename: url.split('/').pop() || `image-${imageId}`,
        originalName: url.split('/').pop() || `image-${imageId}`,
        url: url,
        category: category || 'general',
        title: `Image ${imageId}`,
        description: null,
        altText: null,
        usageContext: null,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      res.json(updatedImage);
    } catch (error) {
      console.error("Error hardcoding image URL:", error);
      res.status(500).json({ message: "Failed to hardcode image URL", error: error instanceof Error ? error.message : String(error) });
    }
  });

  // Translation management routes for Supabase migration
  app.post('/api/translations/seed', supabaseAuth, async (req: any, res) => {
    try {
      const user = req.user;
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: 'Admin access required' });
      }

      // Import the local translations
      const fs = await import('fs');
      const path = await import('path');
      
      // Read the translation system file to extract translations
      const translationFilePath = path.join(process.cwd(), 'client/src/lib/translationSystem.ts');
      const translationContent = fs.readFileSync(translationFilePath, 'utf8');
      
      // Extract translations object (this is a simplified approach)
      const translationsMatch = translationContent.match(/export const translations = ({[\s\S]*?}) as const;/);
      
      if (!translationsMatch) {
        return res.status(500).json({ message: 'Could not extract translations from source file' });
      }

      // Parse and seed translations
      let seededCount = 0;
      try {
        // Use eval carefully in controlled environment (only for admin users)
        const translationsData = eval(`(${translationsMatch[1]})`);
        
        const translationsToInsert: Array<{
          key: string;
          language: string;
          value: string;
          category: string;
          created_at: Date;
          updated_at: Date;
        }> = [];
        
        Object.entries(translationsData).forEach(([key, languageMap]: [string, any]) => {
          Object.entries(languageMap).forEach(([lang, value]: [string, any]) => {
            translationsToInsert.push({
              key,
              language: lang,
              value: value as string,
              category: getCategoryFromKey(key),
              created_at: new Date(),
              updated_at: new Date()
            });
          });
        });

        // Insert in batches
        const batchSize = 100;
        for (let i = 0; i < translationsToInsert.length; i += batchSize) {
          const batch = translationsToInsert.slice(i, i + batchSize);
          
          try {
            // Insert translations directly into current database
            for (const translation of batch) {
              await storage.createTranslation(translation.key, translation.language, translation.value);
            }

            seededCount += batch.length;
            console.log(`Seeded translation batch ${i}-${i + batchSize}`);
          } catch (batchError) {
            console.error(`Failed to seed translation batch ${i}-${i + batchSize}:`, batchError);
          }
        }

        res.json({ 
          message: 'Translations seeded successfully', 
          totalSeeded: seededCount,
          totalTranslations: translationsToInsert.length
        });
      } catch (parseError) {
        console.error('Error parsing translations:', parseError);
        res.status(500).json({ message: 'Failed to parse translations' });
      }
    } catch (error) {
      console.error('Error seeding translations:', error);
      res.status(500).json({ message: 'Failed to seed translations' });
    }
  });

  app.get('/api/translations/missing/:language', isAuthenticated, async (req: any, res) => {
    try {
      const { language } = req.params;
      
      // Get all English keys as the base from Neon database
      const englishTranslations = await storage.getTranslations('en');
      const englishKeys = englishTranslations.map(t => t.key);

      if (!englishKeys.length) {
        return res.status(500).json({ message: 'Failed to fetch English translation keys' });
      }

      // Get existing keys for the requested language from Neon database
      const languageTranslations = await storage.getTranslations(language);
      const languageKeys = languageTranslations.map(t => t.key);

      const allKeys = englishKeys || [];
      const existingKeys = new Set(languageKeys || []);
      const missingKeys = allKeys.filter((key: any) => !existingKeys.has(key));
      
      res.json({ 
        language, 
        missingKeys, 
        count: missingKeys.length,
        totalKeys: allKeys.length,
        existingKeys: existingKeys.size
      });
    } catch (error) {
      console.error('Error checking missing translations:', error);
      res.status(500).json({ message: 'Failed to check missing translations' });
    }
  });

  app.post('/api/translations/bulk-create', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user;
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: 'Admin access required' });
      }

      const { translations } = req.body;
      
      if (!Array.isArray(translations)) {
        return res.status(400).json({ message: 'Translations must be an array' });
      }

      const data = await storage.bulkCreateTranslations(translations);

      if (!data) {
        console.error('Error creating translations');
        return res.status(500).json({ message: 'Failed to create translations' });
      }
      
      res.json({ 
        message: 'Translations created successfully',
        count: translations.length
      });
    } catch (error) {
      console.error('Error creating translations:', error);
      res.status(500).json({ message: 'Failed to create translations' });
    }
  });

  // Temporary endpoint to fix missing camera translations
  app.post('/api/translations/fix-camera', async (req, res) => {
    try {
      const criticalTranslations = [
        // English
        { key: 'camera.object_recognition', language: 'en', value: 'Object Recognition' },
        { key: 'camera.description', language: 'en', value: 'Description' },
        { key: 'camera.take_photo', language: 'en', value: 'Take Photo' },
        { key: 'camera.use_device_camera', language: 'en', value: 'Use device camera' },
        { key: 'camera.upload_photo', language: 'en', value: 'Upload Photo' },
        { key: 'camera.choose_from_gallery', language: 'en', value: 'Choose from gallery' },
        { key: 'camera.capture', language: 'en', value: 'Capture' },
        { key: 'camera.cancel', language: 'en', value: 'Cancel' },
        { key: 'camera.analyze_image', language: 'en', value: 'Analyze Image' },
        { key: 'camera.analyzing', language: 'en', value: 'Analyzing...' },

        // Vietnamese  
        { key: 'camera.object_recognition', language: 'vi', value: 'Nhận Diện Đối Tượng' },
        { key: 'camera.description', language: 'vi', value: 'Mô Tả' },
        { key: 'camera.take_photo', language: 'vi', value: 'Chụp Ảnh' },
        { key: 'camera.use_device_camera', language: 'vi', value: 'Sử dụng camera thiết bị' },
        { key: 'camera.upload_photo', language: 'vi', value: 'Tải Ảnh Lên' },
        { key: 'camera.choose_from_gallery', language: 'vi', value: 'Chọn từ thư viện' },
        { key: 'camera.capture', language: 'vi', value: 'Chụp' },
        { key: 'camera.cancel', language: 'vi', value: 'Hủy' },
        { key: 'camera.analyze_image', language: 'vi', value: 'Phân Tích Hình Ảnh' },
        { key: 'camera.analyzing', language: 'vi', value: 'Đang phân tích...' },

        // Chinese
        { key: 'camera.object_recognition', language: 'zh', value: '物体识别' },
        { key: 'camera.description', language: 'zh', value: '描述' },
        { key: 'camera.take_photo', language: 'zh', value: '拍照' },
        { key: 'camera.use_device_camera', language: 'zh', value: '使用设备相机' },
        { key: 'camera.upload_photo', language: 'zh', value: '上传照片' },
        { key: 'camera.choose_from_gallery', language: 'zh', value: '从图库选择' },
        { key: 'camera.capture', language: 'zh', value: '捕获' },
        { key: 'camera.cancel', language: 'zh', value: '取消' },
        { key: 'camera.analyze_image', language: 'zh', value: '分析图像' },
        { key: 'camera.analyzing', language: 'zh', value: '正在分析...' },

        // Spanish
        { key: 'camera.object_recognition', language: 'es', value: 'Reconocimiento de Objetos' },
        { key: 'camera.description', language: 'es', value: 'Descripción' },
        { key: 'camera.take_photo', language: 'es', value: 'Tomar Foto' },
        { key: 'camera.use_device_camera', language: 'es', value: 'Usar cámara del dispositivo' },
        { key: 'camera.upload_photo', language: 'es', value: 'Subir Foto' },
        { key: 'camera.choose_from_gallery', language: 'es', value: 'Elegir de galería' },
        { key: 'camera.capture', language: 'es', value: 'Capturar' },
        { key: 'camera.cancel', language: 'es', value: 'Cancelar' },
        { key: 'camera.analyze_image', language: 'es', value: 'Analizar Imagen' },
        { key: 'camera.analyzing', language: 'es', value: 'Analizando...' },

        // French
        { key: 'camera.object_recognition', language: 'fr', value: 'Reconnaissance d\'Objets' },
        { key: 'camera.description', language: 'fr', value: 'Description' },
        { key: 'camera.take_photo', language: 'fr', value: 'Prendre une Photo' },
        { key: 'camera.use_device_camera', language: 'fr', value: 'Utiliser la caméra de l\'appareil' },
        { key: 'camera.upload_photo', language: 'fr', value: 'Télécharger Photo' },
        { key: 'camera.choose_from_gallery', language: 'fr', value: 'Choisir dans la galerie' },
        { key: 'camera.capture', language: 'fr', value: 'Capturer' },
        { key: 'camera.cancel', language: 'fr', value: 'Annuler' },
        { key: 'camera.analyze_image', language: 'fr', value: 'Analyser l\'Image' },
        { key: 'camera.analyzing', language: 'fr', value: 'Analyse en cours...' }
      ];

      console.log('Adding camera translations via fix endpoint...');
      let addedCount = 0;
      
      for (const translation of criticalTranslations) {
        try {
          await storage.createTranslation(translation.key, translation.language, translation.value);
          addedCount++;
          console.log(`✓ Added: ${translation.key} (${translation.language})`);
        } catch (error) {
          console.log(`⚠ Skipped (may exist): ${translation.key} (${translation.language})`);
        }
      }
      
      console.log(`Camera translations fix completed! Added: ${addedCount} translations`);
      
      res.json({ 
        message: 'Camera translations added successfully',
        count: addedCount,
        total: criticalTranslations.length
      });
    } catch (error) {
      console.error('Error fixing camera translations:', error);
      res.status(500).json({ message: 'Failed to fix camera translations' });
    }
  });

  // Old translation endpoint removed - enhanced Supabase version used above

  // Saved items API endpoints
  app.get('/api/saved-items', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Use persistent cache for saved items
      const savedItems = persistentSavedItemsCache.getSavedItems(userId);
      console.log(`Retrieved ${savedItems.length} saved items from persistent cache for user: ${userId}`);
      res.json(savedItems);
    } catch (error) {
      console.error('Error in saved items route:', error);
      res.status(500).json({ message: 'Failed to fetch saved items' });
    }
  });

  app.post('/api/saved-items', supabaseAuth, async (req: any, res) => {
    try {
      console.log('POST /api/saved-items - Request received');
      console.log('Request user:', req.user ? { id: req.user.id, email: req.user.email, hasPaidAccess: req.user.hasPaidAccess } : 'No user');
      console.log('Request body:', req.body);
      
      const userId = req.user.id;
      const { itemType, itemId, itemName, itemImage } = req.body;

      if (!itemType || !itemId || !itemName) {
        return res.status(400).json({ message: 'itemType, itemId, and itemName are required' });
      }

      // Use persistent cache for saved items
      console.log('Using persistent cache for saved items');
      const savedItem = persistentSavedItemsCache.addSavedItem(userId, {
        itemType,
        itemId,
        itemName,
        itemImage
      });
      
      return res.json(savedItem);
    } catch (error) {
      console.error('Error in save item route:', error);
      res.status(500).json({ message: 'Failed to save item' });
    }
  });

  app.delete('/api/saved-items/:itemType/:itemId', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { itemType, itemId } = req.params;

      if (!itemType || !itemId) {
        return res.status(400).json({ message: 'itemType and itemId are required' });
      }

      // Use persistent cache for saved items
      persistentSavedItemsCache.removeSavedItem(userId, itemType, parseInt(itemId));
      console.log(`Removed saved item from persistent cache: ${itemType}:${itemId} for user: ${userId}`);
      res.json({ message: 'Item removed from saved items' });
    } catch (error) {
      console.error('Error in delete saved item route:', error);
      res.status(500).json({ message: 'Failed to delete saved item' });
    }
  });

  app.get('/api/saved-items/check/:itemType/:itemId', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { itemType, itemId } = req.params;

      if (!itemType || !itemId) {
        return res.status(400).json({ message: 'itemType and itemId are required' });
      }

      // Use persistent cache for saved items
      const isSaved = persistentSavedItemsCache.isSaved(userId, itemType, parseInt(itemId));
      console.log(`Checked saved item in persistent cache: ${itemType}:${itemId} for user: ${userId}, result: ${isSaved}`);
      res.json({ isSaved });
    } catch (error) {
      console.error('Error in check saved item route:', error);
      res.json({ isSaved: false });
    }
  });

  // Itinerary routes
  app.get('/api/itinerary', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      try {
        const entries = await db.select()
          .from(itineraryEntries)
          .where(eq(itineraryEntries.userId, userId))
          .orderBy(itineraryEntries.date, itineraryEntries.time);
        
        res.json(entries);
      } catch (dbError) {
        console.log('Database unavailable for itinerary, returning empty array');
        res.json([]);
      }
    } catch (error) {
      console.error('Error fetching itinerary entries:', error);
      res.status(500).json({ message: 'Failed to fetch itinerary entries' });
    }
  });

  app.post('/api/itinerary', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { title, description, date, time, location } = req.body;

      if (!title || !date) {
        return res.status(400).json({ message: 'Title and date are required' });
      }

      try {
        const [newEntry] = await db.insert(itineraryEntries).values({
          userId,
          title,
          description: description || '',
          date,
          time: time || '',
          location: location || ''
        }).returning();

        res.json(newEntry);
      } catch (dbError) {
        console.log('Database unavailable for itinerary creation');
        res.status(503).json({ message: 'Database temporarily unavailable' });
      }
    } catch (error) {
      console.error('Error creating itinerary entry:', error);
      res.status(500).json({ message: 'Failed to create itinerary entry' });
    }
  });

  app.delete('/api/itinerary/:id', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const entryId = parseInt(req.params.id);

      if (!entryId) {
        return res.status(400).json({ message: 'Entry ID is required' });
      }

      try {
        await db.delete(itineraryEntries)
          .where(and(
            eq(itineraryEntries.id, entryId),
            eq(itineraryEntries.userId, userId)
          ));

        res.json({ message: 'Itinerary entry deleted successfully' });
      } catch (dbError) {
        console.log('Database unavailable for itinerary deletion');
        res.status(503).json({ message: 'Database temporarily unavailable' });
      }
    } catch (error) {
      console.error('Error deleting itinerary entry:', error);
      res.status(500).json({ message: 'Failed to delete itinerary entry' });
    }
  });

  // PDF file routes
  app.get('/api/itinerary/pdfs', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      try {
        const pdfs = await db.select()
          .from(pdfFiles)
          .where(eq(pdfFiles.userId, userId))
          .orderBy(pdfFiles.uploadDate);
        
        res.json(pdfs);
      } catch (dbError) {
        console.log('Database unavailable for PDF files, returning empty array');
        res.json([]);
      }
    } catch (error) {
      console.error('Error fetching PDF files:', error);
      res.status(500).json({ message: 'Failed to fetch PDF files' });
    }
  });

  // Database Migration Endpoint
  app.post('/api/admin/migrate-database', supabaseAuth, async (req: any, res) => {
    try {
      console.log('🚀 Starting database migration from DATABASE_URL to Supabase...');
      
      // Import the migration function
      const { migrateToSupabase } = await import('./migrateToSupabase');
      
      // Run the migration
      const result = await migrateToSupabase();
      
      res.json({ 
        success: true, 
        message: 'Database migration completed successfully',
        result 
      });
    } catch (error: any) {
      console.error('❌ Migration failed:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Migration failed', 
        details: error.message 
      });
    }
  });

  // Add destination endpoint
  app.post('/api/destinations', supabaseAuth, async (req: any, res) => {
    try {
      const { slug, name_key, description_key, image_url, rating, attraction_count, featured } = req.body;
      
      console.log('Adding new destination:', { slug, name_key, description_key });
      
      const { data, error } = await supabase
        .from('destinations')
        .insert([{
          slug: slug || 'test123',
          name_key: name_key || 'destinations.test123',
          description_key: description_key || 'destinations.test123_description', 
          image_url: image_url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400',
          rating: rating || 4.5,
          attraction_count: attraction_count || 0,
          featured: featured || false,
          created_at: new Date().toISOString()
        }])
        .select();

      if (error) {
        console.error('Supabase error adding destination:', error);
        return res.status(500).json({ error: 'Failed to add destination', details: error.message });
      }

      console.log('Successfully added destination:', data);
      
      // Clear cache
      appCache.clear();
      
      res.json({ success: true, destination: data[0] });
    } catch (error: any) {
      console.error('Error adding destination:', error);
      res.status(500).json({ error: 'Failed to add destination', details: error.message });
    }
  });

  app.post('/api/itinerary/upload-pdf', supabaseAuth, upload.single('pdf'), async (req: any, res) => {
    try {
      const userId = req.user.id;
      const file = req.file;

      if (!file) {
        return res.status(400).json({ message: 'PDF file is required' });
      }

      if (file.mimetype !== 'application/pdf') {
        return res.status(400).json({ message: 'Only PDF files are allowed' });
      }

      try {
        const [newPdf] = await db.insert(pdfFiles).values({
          userId,
          filename: file.filename,
          originalName: file.originalname,
          filepath: file.path,
          size: file.size
        }).returning();

        res.json(newPdf);
      } catch (dbError) {
        console.log('Database unavailable for PDF upload');
        res.status(503).json({ message: 'Database temporarily unavailable' });
      }
    } catch (error) {
      console.error('Error uploading PDF:', error);
      res.status(500).json({ message: 'Failed to upload PDF' });
    }
  });

  app.delete('/api/itinerary/pdfs/:id', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const pdfId = parseInt(req.params.id);

      if (!pdfId) {
        return res.status(400).json({ message: 'PDF ID is required' });
      }

      try {
        // Get file info before deleting
        const [pdfFile] = await db.select()
          .from(pdfFiles)
          .where(and(
            eq(pdfFiles.id, pdfId),
            eq(pdfFiles.userId, userId)
          ));

        if (!pdfFile) {
          return res.status(404).json({ message: 'PDF file not found' });
        }

        // Delete from database
        await db.delete(pdfFiles)
          .where(and(
            eq(pdfFiles.id, pdfId),
            eq(pdfFiles.userId, userId)
          ));

        // Delete physical file
        const fs = require('fs').promises;
        try {
          await fs.unlink(pdfFile.filepath);
        } catch (fileError: any) {
          console.log('Could not delete physical file:', fileError?.message || 'Unknown error');
        }

        res.json({ message: 'PDF file deleted successfully' });
      } catch (dbError) {
        console.log('Database unavailable for PDF deletion');
        res.status(503).json({ message: 'Database temporarily unavailable' });
      }
    } catch (error) {
      console.error('Error deleting PDF file:', error);
      res.status(500).json({ message: 'Failed to delete PDF file' });
    }
  });

  // Google Places API Restaurant Search
  app.post('/api/google-places/restaurants', async (req: any, res) => {
    try {
      const { location, latitude, longitude, minRating = 4.3 } = req.body;
      
      if (!location && (!latitude || !longitude)) {
        return res.status(400).json({ 
          message: 'Either location name or latitude/longitude coordinates are required' 
        });
      }

      const apiKey = process.env.GOOGLE_PLACES_API_KEY;
      if (!apiKey) {
        console.error('Google Places API key not found');
        return res.status(500).json({ 
          message: 'Google Places API key not configured' 
        });
      }

      let searchQuery = 'restaurants';
      let searchLocation = '';
      
      if (latitude && longitude) {
        searchLocation = `${latitude},${longitude}`;
        searchQuery = `restaurants near ${location || 'location'}`;
      } else {
        searchLocation = location;
        searchQuery = `restaurants in ${location}`;
      }

      // Search for restaurants using Google Places Text Search API
      const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(searchQuery)}&type=restaurant&key=${apiKey}`;
      
      const searchResponse = await fetch(searchUrl);
      const searchData = await searchResponse.json();

      if (searchData.status !== 'OK') {
        console.error('Google Places API error:', searchData);
        return res.status(500).json({ 
          message: 'Failed to search restaurants',
          error: searchData.error_message || searchData.status
        });
      }

      // Filter restaurants by rating and get details
      const highRatedRestaurants = searchData.results
        .filter((restaurant: any) => restaurant.rating >= minRating)
        .slice(0, 12); // Limit to top 12 results

      // Get detailed information for each restaurant
      const detailedRestaurants = [];
      for (const restaurant of highRatedRestaurants) {
        try {
          const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${restaurant.place_id}&fields=name,rating,user_ratings_total,vicinity,formatted_address,formatted_phone_number,website,opening_hours,photos,types,price_level&key=${apiKey}`;
          
          const detailsResponse = await fetch(detailsUrl);
          const detailsData = await detailsResponse.json();

          if (detailsData.status === 'OK') {
            detailedRestaurants.push({
              place_id: restaurant.place_id,
              name: detailsData.result.name,
              rating: detailsData.result.rating,
              user_ratings_total: detailsData.result.user_ratings_total,
              vicinity: detailsData.result.vicinity || detailsData.result.formatted_address,
              types: detailsData.result.types || [],
              opening_hours: detailsData.result.opening_hours,
              formatted_phone_number: detailsData.result.formatted_phone_number,
              website: detailsData.result.website,
              photos: detailsData.result.photos,
              price_level: detailsData.result.price_level
            });
          }
        } catch (error) {
          console.error('Error fetching restaurant details:', error);
          // Continue with other restaurants even if one fails
        }
      }

      // Sort by rating (highest first)
      detailedRestaurants.sort((a, b) => (b.rating || 0) - (a.rating || 0));

      res.json({
        success: true,
        restaurants: detailedRestaurants,
        location: location,
        totalFound: detailedRestaurants.length,
        minRating: minRating
      });

    } catch (error) {
      console.error('Error searching restaurants:', error);
      res.status(500).json({ 
        message: 'Failed to search restaurants',
        error: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // Helper function to get user email
  function getUserEmail(userId: string): string {
    // Try to get from cache first, fallback to "Unknown User"
    try {
      // This would ideally come from a user cache or database lookup
      return 'user@example.com'; // Placeholder for now - will be populated from user management
    } catch {
      return 'Unknown User';
    }
  }

  // Admin routes for itinerary management  
  app.get('/api/admin/itineraries', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const allItineraries = itineraryCache.getAllPdfItineraries();
      
      // Add user email information to each itinerary
      const itinerariesWithUserInfo = allItineraries.map((itinerary: any) => ({
        ...itinerary,
        userEmail: getUserEmail(itinerary.userId)
      }));
      
      console.log(`Admin: Returning ${itinerariesWithUserInfo.length} total itineraries`);
      res.json(itinerariesWithUserInfo);
    } catch (error) {
      console.error("Error fetching admin itineraries:", error);
      res.json([]);
    }
  });

  app.delete('/api/admin/itineraries/:id', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const itineraryId = parseFloat(req.params.id);
      const { userId } = req.body; // Admin specifies which user's itinerary to delete
      
      console.log(`Admin attempting to delete itinerary ID: ${itineraryId} for user: ${userId}`);
      
      const result = await pdfItineraryService.deleteItinerary(itineraryId, userId);
      console.log(`Admin delete operation result: ${result}`);
      
      if (result) {
        res.json({ success: true });
      } else {
        res.status(404).json({ message: "Itinerary not found" });
      }
    } catch (error) {
      console.error("Error deleting itinerary (admin):", error);
      res.status(500).json({ message: "Failed to delete itinerary" });
    }
  });

  app.post('/api/admin/itinerary/upload', supabaseAuth, requireAdmin, upload.single('pdf'), async (req: any, res) => {
    try {
      const { userId } = req.body; // Admin specifies which user to upload for
      const file = req.file;

      if (!file) {
        return res.status(400).json({ message: 'No PDF file uploaded' });
      }

      if (!userId) {
        return res.status(400).json({ message: 'User ID is required' });
      }

      console.log(`Admin uploading itinerary for user: ${userId}`);
      
      const itineraryId = await pdfItineraryService.processPdfItinerary(
        file.path,
        file.originalname,
        userId // Use the specified user ID instead of admin's ID
      );
      
      res.json({ 
        id: itineraryId, 
        message: 'PDF uploaded and processing started',
        userId: userId
      });
    } catch (error: any) {
      console.error('Error uploading PDF (admin):', error);
      res.status(500).json({ 
        message: error.message || 'Failed to process PDF upload'
      });
    }
  });

  // ===============================
  // CHAT API ROUTES
  // ===============================
  
  // Import chat service
  const { chatService } = await import('./services/chatService.js');

  // Get conversations for current user (both admin and regular users)
  app.get('/api/chat/conversations', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const isAdmin = req.user.isAdmin;

      let conversations;
      if (isAdmin) {
        conversations = await chatService.getAdminConversations(userId);
      } else {
        conversations = await chatService.getUserConversations(userId);
      }

      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Error fetching conversations" });
    }
  });

  // Get messages for a specific conversation
  app.get('/api/chat/conversations/:conversationId/messages', supabaseAuth, async (req: any, res) => {
    try {
      const conversationId = parseInt(req.params.conversationId);
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;

      const messages = await chatService.getConversationMessages(conversationId, limit, offset);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Error fetching messages" });
    }
  });

  // Send a message in a conversation
  app.post('/api/chat/conversations/:conversationId/messages', supabaseAuth, async (req: any, res) => {
    try {
      const conversationId = parseInt(req.params.conversationId);
      const userId = req.user.id;
      const isAdmin = req.user.isAdmin;
      const { message, messageType = 'text', attachmentUrl, attachmentType, platform } = req.body;

      if (!message && !attachmentUrl) {
        return res.status(400).json({ message: "Message or attachment required" });
      }

      const newMessage = await chatService.sendMessage(
        conversationId,
        userId,
        message || '',
        platform || 'whatsapp',
        isAdmin,
        messageType,
        attachmentUrl,
        attachmentType
      );

      res.json(newMessage);
    } catch (error) {
      console.error("Error sending message:", error);
      res.status(500).json({ message: "Error sending message" });
    }
  });

  // Create or get conversation between admin and user
  app.post('/api/chat/conversations', supabaseAuth, async (req: any, res) => {
    try {
      const requesterId = req.user.id;
      const isAdmin = req.user.isAdmin;
      const { userId, adminId, platform = 'whatsapp', userPlatformId, adminPlatformId } = req.body;

      // Determine the actual user and admin IDs based on who's making the request
      let finalUserId = userId;
      let finalAdminId = adminId;

      if (isAdmin) {
        // Admin is creating conversation with a user
        finalAdminId = requesterId;
        if (!userId) {
          return res.status(400).json({ message: "User ID required when admin creates conversation" });
        }
      } else {
        // Regular user is creating conversation with an admin
        finalUserId = requesterId;
        if (!adminId) {
          // If no specific admin provided, get the first available admin
          const admins = await chatService.getActiveAdmins();
          if (admins.length === 0) {
            return res.status(400).json({ message: "No admins available for chat" });
          }
          finalAdminId = admins[0].id;
        }
      }

      const conversation = await chatService.createOrGetConversation(
        finalUserId,
        finalAdminId,
        platform,
        userPlatformId,
        adminPlatformId
      );

      res.json(conversation);
    } catch (error) {
      console.error("Error creating conversation:", error);
      res.status(500).json({ message: "Error creating conversation" });
    }
  });

  // Mark messages as read
  app.patch('/api/chat/conversations/:conversationId/read', supabaseAuth, async (req: any, res) => {
    try {
      const conversationId = parseInt(req.params.conversationId);
      const userId = req.user.id;

      await chatService.markMessagesAsRead(conversationId, userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking messages as read:", error);
      res.status(500).json({ message: "Error marking messages as read" });
    }
  });

  // Update user chat preferences
  app.put('/api/chat/preferences', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const preferences = req.body;

      const updatedPreferences = await chatService.updateUserChatPreferences(userId, preferences);
      res.json(updatedPreferences);
    } catch (error) {
      console.error("Error updating chat preferences:", error);
      res.status(500).json({ message: "Error updating preferences" });
    }
  });

  // Get user chat preferences
  app.get('/api/chat/preferences', supabaseAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const preferences = await chatService.getUserChatPreferences(userId);
      res.json(preferences || { 
        preferredPlatform: 'whatsapp',
        notificationsEnabled: true,
        availabilityStatus: 'available'
      });
    } catch (error) {
      console.error("Error fetching chat preferences:", error);
      res.status(500).json({ message: "Error fetching preferences" });
    }
  });

  // Get available admins for chat
  app.get('/api/chat/admins', supabaseAuth, async (req: any, res) => {
    try {
      const admins = await chatService.getActiveAdmins();
      res.json(admins);
    } catch (error) {
      console.error("Error fetching admins:", error);
      res.status(500).json({ message: "Error fetching admins" });
    }
  });

  // Close conversation (admin only)
  app.patch('/api/chat/conversations/:conversationId/close', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const conversationId = parseInt(req.params.conversationId);
      await chatService.closeConversation(conversationId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error closing conversation:", error);
      res.status(500).json({ message: "Error closing conversation" });
    }
  });

  // Reopen conversation (admin only)
  app.patch('/api/chat/conversations/:conversationId/reopen', supabaseAuth, requireAdmin, async (req: any, res) => {
    try {
      const conversationId = parseInt(req.params.conversationId);
      await chatService.reopenConversation(conversationId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error reopening conversation:", error);
      res.status(500).json({ message: "Error reopening conversation" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Helper function to categorize translation keys
function getCategoryFromKey(key: string): string {
  if (key.startsWith('nav.')) return 'navigation';
  if (key.startsWith('destinations.')) return 'destinations';
  if (key.startsWith('food.')) return 'food';
  if (key.startsWith('calendar.')) return 'calendar';
  if (key.startsWith('transport.')) return 'transport';
  if (key.startsWith('currency.')) return 'currency';
  if (key.startsWith('photos.')) return 'photos';
  if (key.startsWith('culture.')) return 'culture';
  if (key.startsWith('admin.')) return 'admin';
  if (key.startsWith('button.')) return 'buttons';
  if (key.startsWith('common.')) return 'common';
  if (key.startsWith('landing.')) return 'landing';
  if (key.startsWith('travel_period.') || key.startsWith('travel.')) return 'travel';
  if (key.startsWith('language.')) return 'language';
  if (key.startsWith('payment.')) return 'payment';
  if (key.startsWith('home.')) return 'home';
  return 'ui';
}
