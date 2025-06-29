import { VALIDATION } from '@/constants/app';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export class Validator {
  static email(email: string): ValidationResult {
    if (!email.trim()) {
      return { isValid: false, error: 'Email is required' };
    }
    
    if (!VALIDATION.email.pattern.test(email)) {
      return { isValid: false, error: VALIDATION.email.message };
    }
    
    return { isValid: true };
  }

  static password(password: string): ValidationResult {
    if (!password) {
      return { isValid: false, error: 'Password is required' };
    }
    
    if (password.length < VALIDATION.password.minLength) {
      return { isValid: false, error: VALIDATION.password.message };
    }
    
    return { isValid: true };
  }

  static loginCode(code: string): ValidationResult {
    if (!code) {
      return { isValid: false, error: 'Login code is required' };
    }
    
    if (code.length !== VALIDATION.loginCode.length) {
      return { isValid: false, error: VALIDATION.loginCode.message };
    }
    
    if (!VALIDATION.loginCode.pattern.test(code)) {
      return { isValid: false, error: VALIDATION.loginCode.message };
    }
    
    return { isValid: true };
  }

  static phone(phone: string): ValidationResult {
    if (!phone.trim()) {
      return { isValid: false, error: 'Phone number is required' };
    }
    
    if (!VALIDATION.phone.pattern.test(phone)) {
      return { isValid: false, error: VALIDATION.phone.message };
    }
    
    return { isValid: true };
  }

  static required(value: string, fieldName: string): ValidationResult {
    if (!value?.trim()) {
      return { isValid: false, error: `${fieldName} is required` };
    }
    
    return { isValid: true };
  }

  static minLength(value: string, minLength: number, fieldName: string): ValidationResult {
    if (value.length < minLength) {
      return { 
        isValid: false, 
        error: `${fieldName} must be at least ${minLength} characters long` 
      };
    }
    
    return { isValid: true };
  }

  static maxLength(value: string, maxLength: number, fieldName: string): ValidationResult {
    if (value.length > maxLength) {
      return { 
        isValid: false, 
        error: `${fieldName} must be no more than ${maxLength} characters long` 
      };
    }
    
    return { isValid: true };
  }

  static url(url: string): ValidationResult {
    if (!url.trim()) {
      return { isValid: false, error: 'URL is required' };
    }
    
    try {
      new URL(url);
      return { isValid: true };
    } catch {
      return { isValid: false, error: 'Please enter a valid URL' };
    }
  }

  static rating(rating: string | number): ValidationResult {
    const numRating = typeof rating === 'string' ? parseFloat(rating) : rating;
    
    if (isNaN(numRating)) {
      return { isValid: false, error: 'Rating must be a number' };
    }
    
    if (numRating < 0 || numRating > 5) {
      return { isValid: false, error: 'Rating must be between 0 and 5' };
    }
    
    return { isValid: true };
  }

  static date(dateString: string): ValidationResult {
    if (!dateString.trim()) {
      return { isValid: false, error: 'Date is required' };
    }
    
    const date = new Date(dateString);
    
    if (isNaN(date.getTime())) {
      return { isValid: false, error: 'Please enter a valid date' };
    }
    
    return { isValid: true };
  }

  static dateRange(startDate: string, endDate: string): ValidationResult {
    const startValidation = this.date(startDate);
    if (!startValidation.isValid) {
      return { isValid: false, error: `Start date: ${startValidation.error}` };
    }
    
    const endValidation = this.date(endDate);
    if (!endValidation.isValid) {
      return { isValid: false, error: `End date: ${endValidation.error}` };
    }
    
    if (new Date(startDate) >= new Date(endDate)) {
      return { isValid: false, error: 'End date must be after start date' };
    }
    
    return { isValid: true };
  }

  static fileSize(file: File, maxSizeBytes: number): ValidationResult {
    if (file.size > maxSizeBytes) {
      const maxSizeMB = Math.round(maxSizeBytes / (1024 * 1024));
      return { 
        isValid: false, 
        error: `File size must be less than ${maxSizeMB}MB` 
      };
    }
    
    return { isValid: true };
  }

  static fileType(file: File, allowedTypes: string[]): ValidationResult {
    if (!allowedTypes.includes(file.type)) {
      return { 
        isValid: false, 
        error: `File type must be one of: ${allowedTypes.join(', ')}` 
      };
    }
    
    return { isValid: true };
  }
}