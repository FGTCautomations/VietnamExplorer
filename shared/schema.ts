import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  serial,
  integer,
  decimal,
  boolean,
  date,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  isAdmin: boolean("is_admin").default(false),
  hasPaidAccess: boolean("has_paid_access").default(false),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripePaymentIntentId: varchar("stripe_payment_intent_id"),
  loginCode: varchar("login_code", { length: 10 }),
  loginCodeExpiry: timestamp("login_code_expiry"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const translations = pgTable("translations", {
  key: varchar("key", { length: 500 }).notNull(),
  value: text("value").notNull(),
  language: varchar("language", { length: 10 }).notNull(),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("idx_translations_key_language").on(table.key, table.language),
  index("idx_translations_language").on(table.language)
]);

export const destinations = pgTable("destinations", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  nameKey: varchar("name_key", { length: 200 }).notNull(),
  descriptionKey: varchar("description_key", { length: 200 }).notNull(),
  imageUrl: varchar("image_url", { length: 500 }),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  attractionCount: integer("attraction_count").default(0),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const attractions = pgTable("attractions", {
  id: serial("id").primaryKey(),
  destinationId: integer("destination_id").references(() => destinations.id),
  nameKey: varchar("name_key", { length: 200 }).notNull(),
  descriptionKey: varchar("description_key", { length: 200 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  price: varchar("price", { length: 100 }),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  websiteUrl: varchar("website_url", { length: 500 }),
  imageUrl: varchar("image_url", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userTravelPeriods = pgTable("user_travel_periods", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userPhotos = pgTable("user_photos", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  filename: varchar("filename", { length: 255 }).notNull(),
  originalName: varchar("original_name", { length: 255 }).notNull(),
  mimeType: varchar("mime_type", { length: 100 }).notNull(),
  size: integer("size").notNull(),
  caption: text("caption"),
  destinationId: integer("destination_id").references(() => destinations.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const itineraryEntries = pgTable("itinerary_entries", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  date: date("date").notNull(),
  time: varchar("time", { length: 10 }),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  location: varchar("location", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const pdfFiles = pgTable("pdf_files", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  filename: varchar("filename", { length: 255 }).notNull(),
  originalName: varchar("original_name", { length: 255 }).notNull(),
  filepath: varchar("filepath", { length: 500 }).notNull(),
  size: integer("size").notNull(),
  uploadDate: timestamp("upload_date").defaultNow(),
});

export const restaurants = pgTable("restaurants", {
  id: serial("id").primaryKey(),
  destinationId: integer("destination_id").references(() => destinations.id),
  nameKey: varchar("name_key", { length: 200 }).notNull(),
  descriptionKey: varchar("description_key", { length: 1000 }),
  category: varchar("category", { length: 100 }).notNull(),
  priceRange: varchar("price_range", { length: 50 }),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  imageUrl: varchar("image_url", { length: 500 }),
  address: varchar("address", { length: 300 }),
  phone: varchar("phone", { length: 20 }),
  openingHours: varchar("opening_hours", { length: 200 }),
  specialties: text("specialties"),
  ambiance: varchar("ambiance", { length: 100 }),
  dietaryOptions: varchar("dietary_options", { length: 200 }),
  averageMealDuration: integer("average_meal_duration"),
  reservationRequired: boolean("reservation_required").default(false),
  wifiAvailable: boolean("wifi_available").default(true),
  parkingAvailable: boolean("parking_available").default(false),
  website: varchar("website", { length: 500 }),
  googleMapsUrl: varchar("google_maps_url", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const transportOptions = pgTable("transport_options", {
  id: serial("id").primaryKey(),
  type: varchar("type", { length: 100 }).notNull(),
  nameKey: varchar("name_key", { length: 200 }).notNull(),
  descriptionKey: varchar("description_key", { length: 200 }).notNull(),
  priceRange: varchar("price_range", { length: 100 }),
  route: varchar("route", { length: 255 }),
  duration: varchar("duration", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const festivals = pgTable("festival", {
  id: serial("id").primaryKey(),
  nameKey: varchar("name_key", { length: 200 }).notNull(),
  descriptionKey: text("description_key"),
  startMonth: integer("start_month").notNull(),
  endMonth: integer("end_month").notNull(),
  startDay: integer("start_day"),
  endDay: integer("end_day"),
  isLunar: boolean("is_lunar"),
  lunarDate: varchar("lunar_date", { length: 100 }),
  destinationId: integer("destination_id").references(() => destinations.id),
  category: varchar("category", { length: 100 }),
  imageUrl: varchar("image_url", { length: 500 }),
  significance: text("significance"),
  createdAt: timestamp("created_at").defaultNow(),
  location: varchar("location", { length: 300 }),
  durationDays: integer("duration_days"),
  ticketPrice: varchar("ticket_price", { length: 100 }),
  visitorTips: text("visitor_tips"),
  bestTimeToVisit: varchar("best_time_to_visit", { length: 200 }),
  culturalImportance: text("cultural_importance"),
  activities: text("activities"),
  imageId: integer("image_id"),
});


export const appImages = pgTable("app_images", {
  id: serial("id").primaryKey(),
  category: varchar("category", { length: 100 }).notNull(),
  filename: varchar("filename", { length: 255 }).notNull(),
  originalName: varchar("original_name", { length: 255 }).notNull(),
  altText: varchar("alt_text", { length: 255 }),
  url: varchar("url", { length: 500 }).notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// PDF Itinerary tables
export const pdfItineraries = pgTable("pdf_itineraries", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  filename: varchar("filename", { length: 255 }).notNull(),
  originalName: varchar("original_name", { length: 255 }).notNull(),
  extractedText: text("extracted_text"),
  parsedData: jsonb("parsed_data"), // Structured itinerary data from OpenAI
  tripTitle: varchar("trip_title", { length: 200 }),
  startDate: date("start_date"),
  endDate: date("end_date"),
  destination: varchar("destination", { length: 200 }),
  status: varchar("status", { length: 50 }).default("processing"), // processing, completed, failed
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const itineraryReminders = pgTable("itinerary_reminders", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  itineraryId: integer("itinerary_id").references(() => pdfItineraries.id).notNull(),
  reminderDate: date("reminder_date").notNull(),
  reminderTime: varchar("reminder_time", { length: 8 }), // HH:MM:SS format
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  type: varchar("type", { length: 50 }).notNull(), // "attraction", "restaurant", "destination", "activity", "transport"
  relatedId: integer("related_id"), // ID of related attraction/restaurant/destination
  relatedType: varchar("related_type", { length: 50 }), // "attraction", "restaurant", "destination"
  location: varchar("location", { length: 300 }),
  isCompleted: boolean("is_completed").default(false),
  isDailyReminder: boolean("is_daily_reminder").default(false), // true for morning overview reminders
  createdAt: timestamp("created_at").defaultNow(),
});

// Chat conversations between admin and users
export const chatConversations = pgTable("chat_conversations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  adminId: varchar("admin_id").references(() => users.id).notNull(),
  platform: varchar("platform", { length: 20 }).notNull(), // "whatsapp", "wechat"
  userPlatformId: varchar("user_platform_id", { length: 100 }), // WhatsApp phone number or WeChat ID
  adminPlatformId: varchar("admin_platform_id", { length: 100 }), // Admin WhatsApp number or WeChat ID
  title: varchar("title", { length: 200 }).default("Travel Support Chat"),
  status: varchar("status", { length: 20 }).default("active"), // active, closed, archived
  lastMessageAt: timestamp("last_message_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Individual chat messages
export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").references(() => chatConversations.id).notNull(),
  senderId: varchar("sender_id").references(() => users.id).notNull(),
  message: text("message").notNull(),
  messageType: varchar("message_type", { length: 20 }).default("text"), // text, image, file, location
  platform: varchar("platform", { length: 20 }).notNull(), // "whatsapp", "wechat"
  platformMessageId: varchar("platform_message_id", { length: 100 }), // External platform message ID
  isFromAdmin: boolean("is_from_admin").default(false),
  isRead: boolean("is_read").default(false),
  readAt: timestamp("read_at"),
  attachmentUrl: varchar("attachment_url", { length: 500 }), // For images/files
  attachmentType: varchar("attachment_type", { length: 50 }), // image, pdf, document
  metadata: jsonb("metadata"), // Platform-specific data
  createdAt: timestamp("created_at").defaultNow(),
});

// User platform preferences and contact information
export const userChatPreferences = pgTable("user_chat_preferences", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  whatsappNumber: varchar("whatsapp_number", { length: 20 }),
  wechatId: varchar("wechat_id", { length: 100 }),
  preferredPlatform: varchar("preferred_platform", { length: 20 }).default("whatsapp"), // whatsapp, wechat
  notificationsEnabled: boolean("notifications_enabled").default(true),
  availabilityStatus: varchar("availability_status", { length: 20 }).default("available"), // available, busy, offline
  timezone: varchar("timezone", { length: 50 }).default("UTC"),
  lastActiveAt: timestamp("last_active_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDestinationSchema = createInsertSchema(destinations).omit({
  id: true,
  createdAt: true,
});

export const insertAttractionSchema = createInsertSchema(attractions).omit({
  id: true,
  createdAt: true,
});

export const insertUserPhotoSchema = createInsertSchema(userPhotos).omit({
  id: true,
  createdAt: true,
});

export const insertItineraryEntrySchema = createInsertSchema(itineraryEntries).omit({
  id: true,
  createdAt: true,
});

export const insertPdfFileSchema = createInsertSchema(pdfFiles).omit({
  id: true,
  uploadDate: true,
});

export const insertRestaurantSchema = createInsertSchema(restaurants).omit({
  id: true,
  createdAt: true,
});

export const insertTransportOptionSchema = createInsertSchema(transportOptions).omit({
  id: true,
  createdAt: true,
});

export const insertAppImageSchema = createInsertSchema(appImages).omit({
  id: true,
  createdAt: true,
});

export const insertPdfItinerarySchema = createInsertSchema(pdfItineraries).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertItineraryReminderSchema = createInsertSchema(itineraryReminders).omit({
  id: true,
  createdAt: true,
});

export const insertChatConversationSchema = createInsertSchema(chatConversations).omit({
  id: true,
  createdAt: true,
  lastMessageAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

export const insertUserChatPreferencesSchema = createInsertSchema(userChatPreferences).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  lastActiveAt: true,
});

export type Destination = typeof destinations.$inferSelect;
export type Attraction = typeof attractions.$inferSelect;
export type UserPhoto = typeof userPhotos.$inferSelect;
export type ItineraryEntry = typeof itineraryEntries.$inferSelect;
export type PdfFile = typeof pdfFiles.$inferSelect;
export type Restaurant = typeof restaurants.$inferSelect;
export type TransportOption = typeof transportOptions.$inferSelect;
export type AppImage = typeof appImages.$inferSelect;
export type Translation = typeof translations.$inferSelect;
export type UserTravelPeriod = typeof userTravelPeriods.$inferSelect;
export type PdfItinerary = typeof pdfItineraries.$inferSelect;
export type ItineraryReminder = typeof itineraryReminders.$inferSelect;
export type ChatConversation = typeof chatConversations.$inferSelect;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type UserChatPreferences = typeof userChatPreferences.$inferSelect;

export type InsertDestination = z.infer<typeof insertDestinationSchema>;
export type InsertAttraction = z.infer<typeof insertAttractionSchema>;
export type InsertUserPhoto = z.infer<typeof insertUserPhotoSchema>;
export type InsertItineraryEntry = z.infer<typeof insertItineraryEntrySchema>;
export type InsertRestaurant = z.infer<typeof insertRestaurantSchema>;
export type InsertTransportOption = z.infer<typeof insertTransportOptionSchema>;
export type InsertAppImage = z.infer<typeof insertAppImageSchema>;
export type InsertPdfItinerary = z.infer<typeof insertPdfItinerarySchema>;
export type InsertItineraryReminder = z.infer<typeof insertItineraryReminderSchema>;

export const insertFestivalSchema = createInsertSchema(festivals).omit({
  id: true,
  createdAt: true,
});

export type Festival = typeof festivals.$inferSelect;
export type InsertFestival = z.infer<typeof insertFestivalSchema>;

// Saved items table for user favorites
export const savedItems = pgTable("saved_items", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  itemType: varchar("item_type", { length: 50 }).notNull(), // 'destination', 'attraction', 'restaurant', 'festival'
  itemId: integer("item_id").notNull(), // ID of the saved item
  itemName: varchar("item_name", { length: 200 }).notNull(), // Name for display
  itemImage: varchar("item_image", { length: 500 }), // Image URL for display
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSavedItemSchema = createInsertSchema(savedItems).omit({
  id: true,
  createdAt: true,
});

export type SavedItem = typeof savedItems.$inferSelect;
export type InsertSavedItem = z.infer<typeof insertSavedItemSchema>;

// Translation types matching your Supabase structure
export const insertTranslationSchema = createInsertSchema(translations).omit({
  created_at: true,
  updated_at: true,
});

export type InsertTranslation = z.infer<typeof insertTranslationSchema>;
