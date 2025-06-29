import type { Language } from '@/types';

export class Formatter {
  /**
   * Format currency with proper symbols and locale
   */
  static currency(amount: number, currency: string = 'VND', locale: string = 'vi-VN'): string {
    const formatOptions: Intl.NumberFormatOptions = {
      style: 'currency',
      currency: currency.toUpperCase(),
      minimumFractionDigits: currency === 'VND' ? 0 : 2
    };

    try {
      return new Intl.NumberFormat(locale, formatOptions).format(amount);
    } catch {
      // Fallback for unsupported currencies
      return `${amount.toLocaleString()} ${currency.toUpperCase()}`;
    }
  }

  /**
   * Format rating display with stars
   */
  static rating(rating: string | number): string {
    const numRating = typeof rating === 'string' ? parseFloat(rating) : rating;
    
    if (isNaN(numRating)) return 'No rating';
    
    const stars = '★'.repeat(Math.floor(numRating)) + '☆'.repeat(5 - Math.floor(numRating));
    return `${stars} (${numRating.toFixed(1)})`;
  }

  /**
   * Format date for display
   */
  static date(dateString: string, locale: string = 'en-US'): string {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  }

  /**
   * Format date range
   */
  static dateRange(startDate: string, endDate: string, locale: string = 'en-US'): string {
    try {
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      const options: Intl.DateTimeFormatOptions = {
        month: 'short',
        day: 'numeric'
      };
      
      if (start.getFullYear() !== end.getFullYear()) {
        options.year = 'numeric';
      }
      
      const startFormatted = start.toLocaleDateString(locale, options);
      const endFormatted = end.toLocaleDateString(locale, options);
      
      return `${startFormatted} - ${endFormatted}`;
    } catch {
      return `${startDate} - ${endDate}`;
    }
  }

  /**
   * Format time for display
   */
  static time(timeString: string): string {
    try {
      const [hours, minutes] = timeString.split(':');
      const hour24 = parseInt(hours);
      const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
      const ampm = hour24 >= 12 ? 'PM' : 'AM';
      
      return `${hour12}:${minutes} ${ampm}`;
    } catch {
      return timeString;
    }
  }

  /**
   * Format file size in human readable format
   */
  static fileSize(bytes: number): string {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    
    if (bytes === 0) return '0 Bytes';
    
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    const size = bytes / Math.pow(1024, i);
    
    return `${Math.round(size * 100) / 100} ${sizes[i]}`;
  }

  /**
   * Format phone number
   */
  static phone(phoneNumber: string): string {
    // Remove all non-digit characters
    const cleaned = phoneNumber.replace(/\D/g, '');
    
    // Format based on length
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    } else if (cleaned.length === 11 && cleaned[0] === '1') {
      return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
    }
    
    return phoneNumber; // Return original if no formatting rule matches
  }

  /**
   * Truncate text with ellipsis
   */
  static truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength - 3) + '...';
  }

  /**
   * Format address for display
   */
  static address(address: string): string {
    // Remove common prefixes and clean up
    return address
      .replace(/^(Address:|Địa chỉ:)\s*/i, '')
      .trim();
  }

  /**
   * Format opening hours
   */
  static openingHours(hours: string): string {
    if (!hours) return 'Hours not available';
    
    // Handle common formats
    if (hours.includes('24/7') || hours.includes('24 hours')) {
      return 'Open 24 hours';
    }
    
    return hours;
  }

  /**
   * Format price range
   */
  static priceRange(range: string): string {
    const symbols = {
      '$': '💰',
      '$$': '💰💰',
      '$$$': '💰💰💰',
      '$$$$': '💰💰💰💰'
    };
    
    return symbols[range as keyof typeof symbols] || range;
  }

  /**
   * Format percentage
   */
  static percentage(value: number, decimals: number = 1): string {
    return `${value.toFixed(decimals)}%`;
  }

  /**
   * Capitalize first letter of each word
   */
  static titleCase(text: string): string {
    return text
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  /**
   * Format slug for URLs
   */
  static slug(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  }

  /**
   * Format language name
   */
  static languageName(code: Language): string {
    const names = {
      en: 'English',
      vi: 'Tiếng Việt',
      zh: '中文',
      es: 'Español',
      fr: 'Français'
    };
    
    return names[code] || code.toUpperCase();
  }

  /**
   * Format distance
   */
  static distance(meters: number): string {
    if (meters < 1000) {
      return `${Math.round(meters)}m`;
    } else {
      return `${(meters / 1000).toFixed(1)}km`;
    }
  }

  /**
   * Format duration
   */
  static duration(minutes: number): string {
    if (minutes < 60) {
      return `${minutes}min`;
    } else if (minutes < 1440) { // Less than 24 hours
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}min` : `${hours}h`;
    } else {
      const days = Math.floor(minutes / 1440);
      const remainingHours = Math.floor((minutes % 1440) / 60);
      return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days}d`;
    }
  }

  /**
   * Format list of items
   */
  static list(items: string[], separator: string = ', ', lastSeparator: string = ' and '): string {
    if (items.length === 0) return '';
    if (items.length === 1) return items[0];
    if (items.length === 2) return items.join(lastSeparator);
    
    return items.slice(0, -1).join(separator) + lastSeparator + items[items.length - 1];
  }

  /**
   * Format error message for display
   */
  static errorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }
    
    if (typeof error === 'string') {
      return error;
    }
    
    return 'An unexpected error occurred';
  }
}