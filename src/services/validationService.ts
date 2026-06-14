import { logService } from './logService';

class ValidationService {
  validateText(text: string, maxLength: number = 1000): boolean {
    if (typeof text !== 'string' || text.length > maxLength) {
      logService.warn('Invalid text input', { textLength: text.length, maxLength });
      return false;
    }
    return true;
  }

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      logService.warn('Invalid email input', { email });
      return false;
    }
    return true;
  }

  validateNumber(num: number, min: number, max: number): boolean {
    if (typeof num !== 'number' || num < min || num > max) {
      logService.warn('Invalid number input', { num, min, max });
      return false;
    }
    return true;
  }

  sanitizeHTML(html: string): string {
    // Esta es una implementación básica. En una aplicación real,
    // se debería usar una biblioteca robusta como DOMPurify
    return html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  }
}

export const validationService = new ValidationService();

