import CryptoJS from 'crypto-js';
import { logService } from './logService';

class EncryptionService {
  private secretKey: string;

  constructor() {
    // En una aplicación real, esta clave debería ser almacenada de forma segura
    // y no estar en el código fuente
    this.secretKey = process.env.REACT_APP_ENCRYPTION_KEY || 'default-secret-key';
  }

  encrypt(data: string): string {
    try {
      return CryptoJS.AES.encrypt(data, this.secretKey).toString();
    } catch (error) {
      logService.error('Encryption failed', error);
      throw new Error('Encryption failed');
    }
  }

  decrypt(encryptedData: string): string {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      logService.error('Decryption failed', error);
      throw new Error('Decryption failed');
    }
  }
}

export const encryptionService = new EncryptionService();

