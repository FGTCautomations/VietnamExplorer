import OpenAI from "openai";
import { itineraryCache } from "../cache/itineraryCache";
import * as fs from 'fs';
import { exec } from 'child_process';
import { promisify } from 'util';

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
  
  private async extractTextFromPdf(filePath: string): Promise<string> {
    try {
      console.log(`Extracting text from PDF: ${filePath}`);
      
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        throw new Error(`PDF file not found: ${filePath}`);
      }
      
      // Get file stats
      const stats = fs.statSync(filePath);
      console.log(`PDF file size: ${stats.size} bytes`);
      
      const execAsync = promisify(exec);
      
      try {
        // Try using pdftotext command if available
        const { stdout } = await execAsync(`pdftotext "${filePath}" -`);
        if (stdout && stdout.trim().length > 0) {
          console.log(`Successfully extracted ${stdout.length} characters using pdftotext`);
          return stdout.trim();
        }
      } catch (cmdError) {
        console.log('pdftotext not available, trying buffer extraction...');
      }
      
      // Fallback: Try to extract readable text from PDF buffer
      const buffer = fs.readFileSync(filePath);
      
      // Convert buffer to string and extract readable text
      const bufferString = buffer.toString('binary');
      
      // Look for text streams in PDF using basic regex
      const textRegex = new RegExp('BT\\s*.*?ET', 'g');
      const textMatches = bufferString.match(textRegex);
      
      let extractedText = '';
      if (textMatches) {
        for (const match of textMatches) {
          // Extract text from PDF text objects
          const cleanText = match
            .replace(/BT|ET/g, '')
            .replace(/\/\w+\s+\d+(\.\d+)?\s+Tf/g, '')
            .replace(/\d+(\.\d+)?\s+\d+(\.\d+)?\s+Td/g, '')
            .replace(/\[|\]|\(|\)/g, '')
            .trim();
          
          if (cleanText.length > 0) {
            extractedText += cleanText + ' ';
          }
        }
      }
      
      // If still no text, try simple ASCII extraction
      if (!extractedText || extractedText.length < 10) {
        const asciiMatches = bufferString.match(/[\x20-\x7E]{4,}/g);
        if (asciiMatches) {
          extractedText = asciiMatches
            .filter(text => text.length > 3 && /[a-zA-Z]/.test(text))
            .join(' ')
            .trim();
        }
      }
      
      // Final check - if no meaningful text extracted
      if (!extractedText || extractedText.length < 10) {
        throw new Error('Could not extract readable text from PDF. The file may be image-based, encrypted, or corrupted.');
      }
      
      console.log(`Successfully extracted ${extractedText.length} characters from PDF buffer`);
      return extractedText;
      
    } catch (error: any) {
      console.error('Error extracting text from PDF:', error);
      throw new Error(`Failed to extract text from PDF: ${error.message}`);
    }
  }

  async processPdfItinerary(filePath: string, originalName: string, userId: string): Promise<number> {
    try {
      console.log(`Processing PDF: ${originalName} for user: ${userId}`);
      
      // Extract actual text from the uploaded PDF
      const extractedText = await this.extractTextFromPdf(filePath);
      
      console.log(`Extracted ${extractedText.length} characters from actual PDF file`);
      console.log(`First 500 characters of extracted text:`, extractedText.substring(0, 500));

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
      console.log(`Sending ${extractedText.length} characters to OpenAI for processing`);

      const prompt = `
        You are a travel itinerary parser processing REAL PDF content uploaded by a user. 
        This is NOT sample data - this is actual extracted text from their uploaded PDF document.
        
        Parse the following REAL itinerary text extracted from the user's PDF and return a structured JSON response.
        
        Extract the following information from the ACTUAL document content:
        - Trip title (if mentioned, otherwise create from destination)
        - Start date (YYYY-MM-DD format, infer from the content)
        - End date (YYYY-MM-DD format, infer from the content) 
        - Main destination (extract from the actual content)
        - List of ALL itinerary items found in the document with date, time, title, description, type, and location
        
        Types should be one of: attraction, restaurant, destination, activity, transport
        
        ACTUAL EXTRACTED PDF CONTENT:
        ${extractedText}
        
        Important: Base your response ONLY on the actual content above. Do not make up activities or destinations not mentioned in the PDF.
        
        Return JSON in this exact format:
        {
          "tripTitle": "[Extract from document or create based on destination]",
          "startDate": "[YYYY-MM-DD from document]",
          "endDate": "[YYYY-MM-DD from document]", 
          "destination": "[Main destination from document]",
          "items": [
            {
              "date": "[YYYY-MM-DD from document]",
              "time": "[HH:MM from document if available]",
              "title": "[Actual activity from document]",
              "description": "[Details from document]",
              "type": "[attraction|restaurant|destination|activity|transport]",
              "location": "[Location from document]"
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

      const responseContent = response.choices[0].message.content || "{}";
      console.log(`OpenAI raw response:`, responseContent);
      
      const parsedData: ParsedItinerary = JSON.parse(responseContent);
      console.log(`OpenAI parsed itinerary with ${parsedData.items?.length || 0} items`);
      console.log(`Parsed data:`, JSON.stringify(parsedData, null, 2));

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