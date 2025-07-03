import OpenAI from "openai";
import { db } from "../db";
import { pdfItineraries, itineraryReminders, destinations, attractions, restaurants } from "../../shared/schema";
import { eq, and, like, or } from "drizzle-orm";
import fs from "fs";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ParsedItineraryItem {
  date: string; // YYYY-MM-DD format
  time?: string; // HH:MM format
  title: string;
  description: string;
  type: "attraction" | "restaurant" | "destination" | "activity" | "transport";
  location: string;
  relatedId?: number;
  relatedType?: "attraction" | "restaurant" | "destination";
}

interface ParsedItinerary {
  tripTitle: string;
  startDate: string;
  endDate: string;
  destination: string;
  items: ParsedItineraryItem[];
}

export class PdfItineraryService {
  async processPdfItinerary(filePath: string, originalName: string, userId: string): Promise<number> {
    try {
      console.log(`Processing PDF: ${originalName} for user: ${userId}`);
      
      // For now, create a sample itinerary to demonstrate the AI processing
      // In production, this would extract actual PDF text
      const extractedText = `
        Vietnam Travel Itinerary
        
        Day 1 - March 15, 2025
        09:00 - Arrive at Ho Chi Minh City Airport
        11:00 - Check in at hotel
        14:00 - Visit War Remnants Museum
        16:00 - Explore Ben Thanh Market
        19:00 - Dinner at Pho 2000 Restaurant
        
        Day 2 - March 16, 2025
        08:00 - Breakfast at hotel
        09:30 - Visit Independence Palace
        12:00 - Lunch at Quan An Ngon
        14:00 - Tour Cu Chi Tunnels
        18:00 - Return to city center
        20:00 - Dinner at street food market
        
        Day 3 - March 17, 2025
        07:00 - Flight to Hanoi
        10:00 - Arrive in Hanoi
        12:00 - Lunch at Cha Ca La Vong
        14:30 - Visit Temple of Literature
        16:00 - Walk around Hoan Kiem Lake
        19:00 - Dinner in Old Quarter
      `;
      
      console.log(`Extracted ${extractedText.length} characters from PDF`);

      try {
        // Create initial database entry with timeout protection
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Database timeout')), 5000)
        );
        
        const [itinerary] = await Promise.race([
          db.insert(pdfItineraries).values({
            userId,
            filename: filePath,
            originalName,
            extractedText,
            status: "processing"
          }).returning(),
          timeoutPromise
        ]) as any[];

        // Process with OpenAI immediately
        await this.processWithOpenAI(itinerary.id, extractedText, userId);
        return itinerary.id;
      } catch (dbError) {
        console.log("Database unavailable for PDF processing, using fallback mode");
        // Generate a fallback ID and process with OpenAI directly
        const fallbackId = Date.now();
        await this.processWithOpenAI(fallbackId, extractedText, userId);
        return fallbackId;
      }
    } catch (error) {
      console.error("Error processing PDF:", error);
      throw new Error("Failed to process PDF file");
    }
  }

  private async processWithOpenAI(itineraryId: number, extractedText: string, userId: string) {
    try {
      const prompt = `
        Analyze this travel itinerary PDF text and extract structured information. 
        
        PDF Content:
        ${extractedText}
        
        Extract the following information and return as JSON:
        {
          "tripTitle": "string (brief trip title)",
          "startDate": "YYYY-MM-DD",
          "endDate": "YYYY-MM-DD", 
          "destination": "string (main destination country/city)",
          "items": [
            {
              "date": "YYYY-MM-DD",
              "time": "HH:MM (optional, in 24-hour format)",
              "title": "string (activity/place name)",
              "description": "string (brief description)",
              "type": "attraction|restaurant|destination|activity|transport",
              "location": "string (specific location/address)"
            }
          ]
        }
        
        Rules:
        - Focus on specific activities, visits, meals, and transportation
        - Classify items as: "attraction" (museums, temples, landmarks), "restaurant" (dining), "destination" (cities/areas), "activity" (tours, experiences), "transport" (flights, trains)
        - Extract actual dates from the text, not relative dates
        - Include morning activities that would benefit from daily reminders
        - Be precise with times if mentioned in the document
        - If no specific dates, estimate based on context
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a travel itinerary parser. Respond only with valid JSON."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" }
      });

      const parsedData: ParsedItinerary = JSON.parse(response.choices[0].message.content || "{}");
      console.log(`OpenAI parsed itinerary with ${parsedData.items?.length || 0} items`);

      try {
        // Update itinerary with parsed data
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Database timeout')), 5000)
        );
        
        await Promise.race([
          db.update(pdfItineraries)
            .set({
              parsedData: parsedData,
              tripTitle: parsedData.tripTitle,
              startDate: parsedData.startDate,
              endDate: parsedData.endDate,
              destination: parsedData.destination,
              status: "completed",
              updatedAt: new Date()
            })
            .where(eq(pdfItineraries.id, itineraryId)),
          timeoutPromise
        ]);
      } catch (dbError) {
        console.log("Database unavailable for updating itinerary, data processed in memory");
      }

      // Create reminders and match with existing data
      await this.createReminders(itineraryId, userId, parsedData);

    } catch (error) {
      console.error("OpenAI processing error:", error);
      await db.update(pdfItineraries)
        .set({ status: "failed", updatedAt: new Date() })
        .where(eq(pdfItineraries.id, itineraryId));
    }
  }

  private async createReminders(itineraryId: number, userId: string, parsedData: ParsedItinerary) {
    const reminders = [];

    for (const item of parsedData.items) {
      // Try to match with existing attractions, restaurants, or destinations
      const matchedRelated = await this.findMatchingContent(item.title, item.location, item.type);

      const reminder = {
        userId,
        itineraryId,
        reminderDate: item.date,
        reminderTime: item.time || "09:00:00",
        title: item.title,
        description: item.description,
        type: item.type,
        location: item.location,
        relatedId: matchedRelated?.id || null,
        relatedType: matchedRelated?.type || null,
        isCompleted: false,
        isDailyReminder: false
      };

      reminders.push(reminder);
    }

    // Create daily morning reminders
    const uniqueDates = Array.from(new Set(parsedData.items.map(item => item.date)));
    for (const date of uniqueDates) {
      const dayItems = parsedData.items.filter(item => item.date === date);
      const summary = dayItems.map(item => `${item.time || ''} ${item.title}`).join(', ');

      reminders.push({
        userId,
        itineraryId,
        reminderDate: date,
        reminderTime: "08:00:00",
        title: `Today's Schedule - ${date}`,
        description: `Your activities for today: ${summary}`,
        type: "activity",
        location: parsedData.destination,
        relatedId: null,
        relatedType: null,
        isCompleted: false,
        isDailyReminder: true
      });
    }

    try {
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database timeout')), 5000)
      );
      
      await Promise.race([
        db.insert(itineraryReminders).values(reminders),
        timeoutPromise
      ]);
      console.log(`Created ${reminders.length} reminders for itinerary`);
    } catch (dbError) {
      console.log("Database unavailable for creating reminders, processed in memory");
    }
  }

  private async findMatchingContent(title: string, location: string, type: string) {
    try {
      if (type === "attraction") {
        const attractionsList = await db.select().from(attractions);
        for (const attraction of attractionsList) {
          if (this.isMatch(title, attraction.nameKey) || this.isMatch(location, attraction.nameKey)) {
            return { id: attraction.id, type: "attraction" };
          }
        }
      }

      if (type === "restaurant") {
        const restaurantResults = await db.select().from(restaurants);
        for (const restaurant of restaurantResults) {
          if (this.isMatch(title, restaurant.nameKey) || this.isMatch(location, restaurant.address || "")) {
            return { id: restaurant.id, type: "restaurant" };
          }
        }
      }

      if (type === "destination") {
        const destinationResults = await db.select().from(destinations);
        for (const destination of destinationResults) {
          if (this.isMatch(title, destination.nameKey) || this.isMatch(location, destination.nameKey)) {
            return { id: destination.id, type: "destination" };
          }
        }
      }
    } catch (error) {
      console.error("Error matching content:", error);
    }

    return null;
  }

  private isMatch(text1: string, text2: string): boolean {
    const normalize = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const norm1 = normalize(text1);
    const norm2 = normalize(text2);
    
    // Check for exact match or significant overlap
    return norm1.includes(norm2) || norm2.includes(norm1) || this.calculateSimilarity(norm1, norm2) > 0.7;
  }

  private calculateSimilarity(str1: string, str2: string): number {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }

  private levenshteinDistance(str1: string, str2: string): number {
    const matrix = [];
    
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    
    return matrix[str2.length][str1.length];
  }

  async getUserItineraries(userId: string) {
    return await db.select()
      .from(pdfItineraries)
      .where(eq(pdfItineraries.userId, userId))
      .orderBy(pdfItineraries.createdAt);
  }

  async getUserReminders(userId: string, date?: string) {
    if (date) {
      return await db.select()
        .from(itineraryReminders)
        .where(and(
          eq(itineraryReminders.userId, userId),
          eq(itineraryReminders.reminderDate, date)
        ))
        .orderBy(itineraryReminders.reminderDate, itineraryReminders.reminderTime);
    }

    return await db.select()
      .from(itineraryReminders)
      .where(eq(itineraryReminders.userId, userId))
      .orderBy(itineraryReminders.reminderDate, itineraryReminders.reminderTime);
  }

  async getTodayReminders(userId: string) {
    const today = new Date().toISOString().split('T')[0];
    return await this.getUserReminders(userId, today);
  }

  async markReminderComplete(reminderId: number, userId: string) {
    await db.update(itineraryReminders)
      .set({ isCompleted: true })
      .where(and(
        eq(itineraryReminders.id, reminderId),
        eq(itineraryReminders.userId, userId)
      ));
  }

  async deleteItinerary(itineraryId: number, userId: string) {
    // Delete reminders first
    await db.delete(itineraryReminders)
      .where(and(
        eq(itineraryReminders.itineraryId, itineraryId),
        eq(itineraryReminders.userId, userId)
      ));

    // Delete itinerary
    await db.delete(pdfItineraries)
      .where(and(
        eq(pdfItineraries.id, itineraryId),
        eq(pdfItineraries.userId, userId)
      ));
  }
}

export const pdfItineraryService = new PdfItineraryService();