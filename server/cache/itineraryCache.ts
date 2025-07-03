import fs from 'fs';
import path from 'path';

interface CachedItineraryEntry {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location?: string;
  createdAt: string;
  userId: string;
}

interface CachedPdfItinerary {
  id: number;
  userId: string;
  filename: string;
  originalName: string;
  extractedText?: string;
  parsedData?: any;
  tripTitle?: string;
  startDate?: string;
  endDate?: string;
  destination?: string;
  status: 'processing' | 'completed' | 'error';
  createdAt: string;
  updatedAt: string;
}

interface CachedReminder {
  id: number;
  itineraryId: number;
  userId: string;
  title: string;
  description?: string;
  scheduledDate: string;
  scheduledTime?: string;
  location?: string;
  attractionId?: number;
  restaurantId?: number;
  isDailyReminder: boolean;
  isCompleted: boolean;
  createdAt: string;
}

class ItineraryCache {
  private entries: CachedItineraryEntry[] = [];
  private pdfItineraries: CachedPdfItinerary[] = [];
  private reminders: CachedReminder[] = [];
  private cacheDir = './cache';
  private entriesFile = path.join(this.cacheDir, 'itinerary_entries.json');
  private pdfFile = path.join(this.cacheDir, 'pdf_itineraries.json');
  private remindersFile = path.join(this.cacheDir, 'reminders.json');

  constructor() {
    this.ensureCacheDir();
    this.loadFromDisk();
  }

  private ensureCacheDir() {
    if (!fs.existsSync(this.cacheDir)) {
      fs.mkdirSync(this.cacheDir, { recursive: true });
    }
  }

  private loadFromDisk() {
    try {
      if (fs.existsSync(this.entriesFile)) {
        this.entries = JSON.parse(fs.readFileSync(this.entriesFile, 'utf8'));
      }
      if (fs.existsSync(this.pdfFile)) {
        this.pdfItineraries = JSON.parse(fs.readFileSync(this.pdfFile, 'utf8'));
      }
      if (fs.existsSync(this.remindersFile)) {
        this.reminders = JSON.parse(fs.readFileSync(this.remindersFile, 'utf8'));
      }
      console.log(`Loaded itinerary cache: ${this.entries.length} entries, ${this.pdfItineraries.length} PDF itineraries, ${this.reminders.length} reminders`);
    } catch (error) {
      console.log('No existing cache found, starting fresh');
    }
  }

  private saveToDisk() {
    try {
      fs.writeFileSync(this.entriesFile, JSON.stringify(this.entries, null, 2));
      fs.writeFileSync(this.pdfFile, JSON.stringify(this.pdfItineraries, null, 2));
      fs.writeFileSync(this.remindersFile, JSON.stringify(this.reminders, null, 2));
    } catch (error) {
      console.error('Failed to save cache to disk:', error);
    }
  }

  // Manual Entry Methods
  addEntry(entry: Omit<CachedItineraryEntry, 'id' | 'createdAt'>): CachedItineraryEntry {
    const newEntry: CachedItineraryEntry = {
      ...entry,
      id: Date.now() + Math.random(),
      createdAt: new Date().toISOString()
    };
    this.entries.push(newEntry);
    this.saveToDisk();
    return newEntry;
  }

  getEntries(userId: string): CachedItineraryEntry[] {
    return this.entries.filter(entry => entry.userId === userId);
  }

  deleteEntry(entryId: number, userId: string): boolean {
    const index = this.entries.findIndex(entry => entry.id === entryId && entry.userId === userId);
    if (index >= 0) {
      this.entries.splice(index, 1);
      this.saveToDisk();
      return true;
    }
    return false;
  }

  // PDF Itinerary Methods
  addPdfItinerary(data: Omit<CachedPdfItinerary, 'id' | 'createdAt' | 'updatedAt'>): CachedPdfItinerary {
    const newItinerary: CachedPdfItinerary = {
      ...data,
      id: Date.now() + Math.random(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.pdfItineraries.push(newItinerary);
    this.saveToDisk();
    return newItinerary;
  }

  updatePdfItinerary(id: number, updates: Partial<CachedPdfItinerary>): boolean {
    const index = this.pdfItineraries.findIndex(itinerary => itinerary.id === id);
    if (index >= 0) {
      this.pdfItineraries[index] = {
        ...this.pdfItineraries[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      this.saveToDisk();
      return true;
    }
    return false;
  }

  getPdfItineraries(userId: string): CachedPdfItinerary[] {
    return this.pdfItineraries.filter(itinerary => itinerary.userId === userId);
  }

  getAllPdfItineraries(): CachedPdfItinerary[] {
    return this.pdfItineraries;
  }

  deletePdfItinerary(itineraryId: number, userId: string): boolean {
    const index = this.pdfItineraries.findIndex(itinerary => itinerary.id === itineraryId && itinerary.userId === userId);
    
    if (index >= 0) {
      this.pdfItineraries.splice(index, 1);
      
      // Also delete associated reminders
      this.reminders = this.reminders.filter(reminder => !(reminder.itineraryId === itineraryId && reminder.userId === userId));
      
      this.saveToDisk();
      return true;
    }
    return false;
  }

  // Reminder Methods
  addReminders(reminders: Omit<CachedReminder, 'id' | 'createdAt'>[]): CachedReminder[] {
    const newReminders = reminders.map(reminder => ({
      ...reminder,
      id: Date.now() + Math.random(),
      createdAt: new Date().toISOString()
    }));
    this.reminders.push(...newReminders);
    this.saveToDisk();
    return newReminders;
  }

  getReminders(userId: string): CachedReminder[] {
    return this.reminders.filter(reminder => reminder.userId === userId);
  }

  getTodaysReminders(userId: string): CachedReminder[] {
    const today = new Date().toISOString().split('T')[0];
    return this.reminders.filter(reminder => 
      reminder.userId === userId && 
      reminder.scheduledDate === today &&
      !reminder.isCompleted
    );
  }

  markReminderComplete(reminderId: number, userId: string): boolean {
    const index = this.reminders.findIndex(reminder => reminder.id === reminderId && reminder.userId === userId);
    if (index >= 0) {
      this.reminders[index].isCompleted = true;
      this.saveToDisk();
      return true;
    }
    return false;
  }

  updateReminder(reminderId: number, updateData: Partial<CachedReminder>): boolean {
    const index = this.reminders.findIndex(reminder => reminder.id === reminderId);
    if (index >= 0) {
      // Update the reminder with new data
      this.reminders[index] = { 
        ...this.reminders[index], 
        ...updateData,
        id: reminderId // Ensure ID doesn't change
      };
      this.saveToDisk();
      return true;
    }
    return false;
  }

  // Admin method to get reminders for any user
  getAllReminders(): CachedReminder[] {
    return this.reminders;
  }

  // Admin method to get reminders for specific itinerary (any user)
  getRemindersByItineraryId(itineraryId: number): CachedReminder[] {
    return this.reminders.filter(reminder => reminder.itineraryId === itineraryId);
  }

  // Admin method to update itinerary name
  updateItineraryName(itineraryId: number, newName: string): boolean {
    const index = this.pdfItineraries.findIndex((itinerary: CachedPdfItinerary) => itinerary.id === itineraryId);
    if (index >= 0) {
      this.pdfItineraries[index].filename = newName;
      this.saveToDisk();
      return true;
    }
    return false;
  }

  // Admin method to delete a reminder (section)
  deleteReminder(reminderId: number): boolean {
    const index = this.reminders.findIndex(reminder => reminder.id === reminderId);
    if (index >= 0) {
      this.reminders.splice(index, 1);
      this.saveToDisk();
      return true;
    }
    return false;
  }
}

export const itineraryCache = new ItineraryCache();