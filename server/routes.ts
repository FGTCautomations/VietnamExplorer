import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertItineraryEntrySchema, insertUserPhotoSchema } from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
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
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, and WebP are allowed.'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Serve uploaded files
  app.use('/uploads', (req, res, next) => {
    // Add CORS headers for file access
    res.header('Cross-Origin-Resource-Policy', 'cross-origin');
    next();
  });

  // Auth routes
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

  // Destinations routes
  app.get('/api/destinations', async (req, res) => {
    try {
      const destinations = await storage.getDestinations();
      res.json(destinations);
    } catch (error) {
      console.error("Error fetching destinations:", error);
      res.status(500).json({ message: "Failed to fetch destinations" });
    }
  });

  app.get('/api/destinations/featured', async (req, res) => {
    try {
      const destinations = await storage.getFeaturedDestinations();
      res.json(destinations);
    } catch (error) {
      console.error("Error fetching featured destinations:", error);
      res.status(500).json({ message: "Failed to fetch featured destinations" });
    }
  });

  app.get('/api/destinations/:slug', async (req, res) => {
    try {
      const destination = await storage.getDestinationBySlug(req.params.slug);
      if (!destination) {
        return res.status(404).json({ message: "Destination not found" });
      }
      res.json(destination);
    } catch (error) {
      console.error("Error fetching destination:", error);
      res.status(500).json({ message: "Failed to fetch destination" });
    }
  });

  app.get('/api/destinations/:id/attractions', async (req, res) => {
    try {
      const attractions = await storage.getAttractionsByDestination(parseInt(req.params.id));
      res.json(attractions);
    } catch (error) {
      console.error("Error fetching attractions:", error);
      res.status(500).json({ message: "Failed to fetch attractions" });
    }
  });

  app.get('/api/destinations/:id/restaurants', async (req, res) => {
    try {
      const restaurants = await storage.getRestaurantsByDestination(parseInt(req.params.id));
      res.json(restaurants);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
      res.status(500).json({ message: "Failed to fetch restaurants" });
    }
  });

  app.get('/api/attractions/:id', async (req, res) => {
    try {
      const attraction = await storage.getAttractionById(parseInt(req.params.id));
      if (!attraction) {
        return res.status(404).json({ message: "Attraction not found" });
      }
      res.json(attraction);
    } catch (error) {
      console.error("Error fetching attraction:", error);
      res.status(500).json({ message: "Failed to fetch attraction" });
    }
  });

  app.get('/api/destinations/:id/festivals', async (req, res) => {
    try {
      const festivals = await storage.getFestivalsByDestination(parseInt(req.params.id));
      res.json(festivals);
    } catch (error) {
      console.error("Error fetching festivals:", error);
      res.status(500).json({ message: "Failed to fetch festivals" });
    }
  });

  app.get('/api/festivals/travel-period/:destinationId/:startMonth/:endMonth', async (req, res) => {
    try {
      const { destinationId, startMonth, endMonth } = req.params;
      const destId = destinationId === 'null' ? null : parseInt(destinationId);
      const festivals = await storage.getFestivalsByDateRange(destId, parseInt(startMonth), parseInt(endMonth));
      res.json(festivals);
    } catch (error) {
      console.error("Error fetching festivals by date range:", error);
      res.status(500).json({ message: "Failed to fetch festivals" });
    }
  });

  // Travel period routes
  app.get('/api/travel-period', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const period = await storage.getUserTravelPeriod(userId);
      res.json(period);
    } catch (error) {
      console.error("Error fetching travel period:", error);
      res.status(500).json({ message: "Failed to fetch travel period" });
    }
  });

  app.post('/api/travel-period', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { startDate, endDate } = req.body;
      
      if (!startDate || !endDate) {
        return res.status(400).json({ message: "Start date and end date are required" });
      }

      const period = await storage.upsertUserTravelPeriod(userId, startDate, endDate);
      res.json(period);
    } catch (error) {
      console.error("Error updating travel period:", error);
      res.status(500).json({ message: "Failed to update travel period" });
    }
  });

  // Itinerary routes
  app.get('/api/itinerary', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.hasPaidAccess) {
        return res.status(403).json({ message: "Paid access required" });
      }

      const entries = await storage.getUserItinerary(userId);
      res.json(entries);
    } catch (error) {
      console.error("Error fetching itinerary:", error);
      res.status(500).json({ message: "Failed to fetch itinerary" });
    }
  });

  app.post('/api/itinerary', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.hasPaidAccess) {
        return res.status(403).json({ message: "Paid access required" });
      }

      const validatedData = insertItineraryEntrySchema.parse({
        ...req.body,
        userId,
      });

      const entry = await storage.createItineraryEntry(validatedData);
      res.json(entry);
    } catch (error) {
      console.error("Error creating itinerary entry:", error);
      res.status(500).json({ message: "Failed to create itinerary entry" });
    }
  });

  app.delete('/api/itinerary/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.hasPaidAccess) {
        return res.status(403).json({ message: "Paid access required" });
      }

      await storage.deleteItineraryEntry(userId, parseInt(req.params.id));
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting itinerary entry:", error);
      res.status(500).json({ message: "Failed to delete itinerary entry" });
    }
  });

  // Photos routes
  app.get('/api/photos', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.hasPaidAccess) {
        return res.status(403).json({ message: "Paid access required" });
      }

      const photos = await storage.getUserPhotos(userId);
      res.json(photos);
    } catch (error) {
      console.error("Error fetching photos:", error);
      res.status(500).json({ message: "Failed to fetch photos" });
    }
  });

  app.post('/api/photos', isAuthenticated, upload.single('photo'), async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.hasPaidAccess) {
        return res.status(403).json({ message: "Paid access required" });
      }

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

      const photo = await storage.createUserPhoto(photoData);
      res.json(photo);
    } catch (error) {
      console.error("Error uploading photo:", error);
      res.status(500).json({ message: "Failed to upload photo" });
    }
  });

  app.delete('/api/photos/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.hasPaidAccess) {
        return res.status(403).json({ message: "Paid access required" });
      }

      await storage.deleteUserPhoto(userId, parseInt(req.params.id));
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting photo:", error);
      res.status(500).json({ message: "Failed to delete photo" });
    }
  });

  // Restaurants routes
  app.get('/api/restaurants', async (req, res) => {
    try {
      const { destinationId } = req.query;
      let restaurants;
      
      if (destinationId) {
        restaurants = await storage.getRestaurantsByDestination(parseInt(destinationId as string));
      } else {
        restaurants = await storage.getAllRestaurants();
      }
      
      res.json(restaurants);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
      res.status(500).json({ message: "Failed to fetch restaurants" });
    }
  });

  // Transport routes
  app.get('/api/transport', async (req, res) => {
    try {
      const options = await storage.getTransportOptions();
      res.json(options);
    } catch (error) {
      console.error("Error fetching transport options:", error);
      res.status(500).json({ message: "Failed to fetch transport options" });
    }
  });

  // Translations routes
  app.get('/api/translations/:language', async (req, res) => {
    try {
      const translations = await storage.getTranslations(req.params.language);
      res.json(translations);
    } catch (error) {
      console.error("Error fetching translations:", error);
      res.status(500).json({ message: "Failed to fetch translations" });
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

  // Admin routes
  app.get('/api/admin/images', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { category } = req.query;
      const images = await storage.getAppImages(category as string);
      res.json(images);
    } catch (error) {
      console.error("Error fetching admin images:", error);
      res.status(500).json({ message: "Failed to fetch images" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
