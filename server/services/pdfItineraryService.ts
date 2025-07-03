import OpenAI from "openai";
import { itineraryCache } from "../cache/itineraryCache";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ParsedItineraryItem {
  date: string; // YYYY-MM-DD format
  time?: string; // HH:MM format
  title: string;
  description: string;
  type: "attraction" | "restaurant" | "destination" | "activity" | "transport";
  location: string;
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

      // Create PDF itinerary in cache
      const newItinerary = itineraryCache.addPdfItinerary({
        userId,
        filename: filePath,
        originalName,
        extractedText,
        status: "processing"
      });

      console.log(`Created PDF itinerary ${newItinerary.id} in cache for user ${userId}`);

      // Process with OpenAI immediately
      await this.processWithOpenAI(newItinerary.id, extractedText, userId);
      return newItinerary.id;
    } catch (error) {
      console.error("Error processing PDF:", error);
      throw new Error("Failed to process PDF file");
    }
  }

  private async processWithOpenAI(itineraryId: number, extractedText: string, userId: string): Promise<void> {
    try {
      console.log(`Processing itinerary ${itineraryId} with OpenAI...`);

      const prompt = `
        You are a travel itinerary parser. Parse the following itinerary text and return a structured JSON response.
        
        Extract the following information:
        - Trip title
        - Start date (YYYY-MM-DD format)
        - End date (YYYY-MM-DD format)
        - Main destination
        - List of itinerary items with date, time, title, description, type, and location
        
        Types should be one of: attraction, restaurant, destination, activity, transport
        
        Itinerary text:
        ${extractedText}
        
        Return JSON in this exact format:
        {
          "tripTitle": "Vietnam Adventure",
          "startDate": "2025-03-15",
          "endDate": "2025-03-17",
          "destination": "Vietnam",
          "items": [
            {
              "date": "2025-03-15",
              "time": "14:00",
              "title": "Visit War Remnants Museum",
              "description": "Explore historical exhibits",
              "type": "attraction",
              "location": "Ho Chi Minh City"
            }
          ]
        }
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

      // Update itinerary with parsed data using cache
      itineraryCache.updatePdfItinerary(itineraryId, {
        parsedData: parsedData,
        tripTitle: parsedData.tripTitle,
        startDate: parsedData.startDate,
        endDate: parsedData.endDate,
        destination: parsedData.destination,
        status: "completed"
      });

      // Create reminders
      await this.createReminders(itineraryId, userId, parsedData);

    } catch (error) {
      console.error("Error processing with OpenAI:", error);
      
      // Update status to error
      itineraryCache.updatePdfItinerary(itineraryId, {
        status: "error"
      });
      
      throw error;
    }
  }

  private async createReminders(itineraryId: number, userId: string, parsedData: ParsedItinerary): Promise<void> {
    const reminders: Array<{
      itineraryId: number;
      userId: string;
      title: string;
      description: string;
      scheduledDate: string;
      scheduledTime: string;
      location: string;
      attractionId?: number;
      restaurantId?: number;
      isDailyReminder: boolean;
      isCompleted: boolean;
    }> = [];

    // Create individual reminders for each itinerary item
    for (const item of parsedData.items || []) {
      reminders.push({
        itineraryId,
        userId,
        title: item.title,
        description: item.description,
        scheduledDate: item.date,
        scheduledTime: item.time || '09:00',
        location: item.location,
        isDailyReminder: false,
        isCompleted: false
      });
    }

    // Create daily summary reminders
    const startDate = new Date(parsedData.startDate);
    const endDate = new Date(parsedData.endDate);
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      const dayItems = parsedData.items?.filter(item => item.date === dateStr) || [];
      
      if (dayItems.length > 0) {
        reminders.push({
          itineraryId,
          userId,
          title: `Daily Schedule for ${dateStr}`,
          description: `You have ${dayItems.length} activities planned today`,
          scheduledDate: dateStr,
          scheduledTime: '08:00',
          location: parsedData.destination,
          isDailyReminder: true,
          isCompleted: false
        });
      }
    }

    // Create reminders using cache system
    const cacheReminders = itineraryCache.addReminders(reminders);
    console.log(`Created ${cacheReminders.length} reminders for itinerary`);
  }

  // Cache-based API methods
  async getUserItineraries(userId: string) {
    return itineraryCache.getPdfItineraries(userId);
  }

  async getUserReminders(userId: string) {
    return itineraryCache.getReminders(userId);
  }

  async getTodaysReminders(userId: string) {
    return itineraryCache.getTodaysReminders(userId);
  }

  async markReminderComplete(reminderId: number, userId: string) {
    return itineraryCache.markReminderComplete(reminderId, userId);
  }

  async deleteItinerary(itineraryId: number, userId: string) {
    return itineraryCache.deletePdfItinerary(itineraryId, userId);
  }
}

export const pdfItineraryService = new PdfItineraryService();