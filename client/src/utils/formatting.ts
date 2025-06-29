// Formatting utilities for the application
export class Formatter {
  static rating(rating: string | number | undefined): number {
    if (!rating) return 0;
    return parseFloat(String(rating)) || 0;
  }

  static currency(amount: string | number, currency: string = 'VND'): string {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (isNaN(num)) return '0';
    
    if (currency === 'VND') {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(num);
    }
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(num);
  }

  static address(address: string | undefined): string {
    return address || '';
  }

  static phone(phone: string | undefined): string {
    return phone || '';
  }

  static stars(rating: string | number | undefined): string {
    const num = this.rating(rating);
    return '★'.repeat(Math.floor(num)) + '☆'.repeat(5 - Math.floor(num));
  }

  static truncate(text: string | undefined, maxLength: number = 100): string {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  }
}