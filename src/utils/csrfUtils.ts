import crypto from 'crypto';

const SECRET_KEY = process.env.CSRF_SECRET_KEY || 'default-secret-key';

export function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function validateToken(token: string): boolean {
  // In a real-world scenario, you'd want to store and validate tokens
  // This is a simplified example
  return token.length === 64;
}

