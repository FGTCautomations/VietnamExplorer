import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'VND'): string {
  if (currency === 'VND') {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
}

export function formatDate(date: string | Date, locale: string = 'en-US'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function getSeasonFromMonth(month: number): string {
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}

export function getSeasonalMessage(startDate: string, language: string = 'en'): string {
  if (!startDate) return '';
  
  const month = new Date(startDate).getMonth() + 1;
  const season = getSeasonFromMonth(month);
  
  const messages = {
    en: {
      spring: "✨ Perfect time for spring festivals and mild weather!",
      summer: "🌞 Summer season - great for beaches and water activities!",
      autumn: "🍂 Autumn weather - ideal for trekking and sightseeing!",
      winter: "❄️ Winter season - perfect for cool mountain escapes!"
    },
    vi: {
      spring: "✨ Thời điểm hoàn hảo cho lễ hội mùa xuân và thời tiết dịu mát!",
      summer: "🌞 Mùa hè - tuyệt vời cho bãi biển và hoạt động dưới nước!",
      autumn: "🍂 Thời tiết mùa thu - lý tưởng cho trekking và tham quan!",
      winter: "❄️ Mùa đông - hoàn hảo cho chuyến du ngoạn núi mát mẻ!"
    },
    zh: {
      spring: "✨ 春季节庆和温和天气的完美时光！",
      summer: "🌞 夏季 - 海滩和水上活动的好时节！",
      autumn: "🍂 秋季天气 - 徒步和观光的理想时间！",
      winter: "❄️ 冬季 - 清凉山地度假的完美选择！"
    }
  };
  
  const langMessages = messages[language as keyof typeof messages] || messages.en;
  return langMessages[season];
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function isValidDate(date: string): boolean {
  const dateObj = new Date(date);
  return dateObj instanceof Date && !isNaN(dateObj.getTime());
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function getDaysBetween(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
}
