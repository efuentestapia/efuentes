import { NextApiRequest, NextApiResponse } from 'next';
import { generateToken, validateToken } from '../utils/csrfUtils';

export function csrfMiddleware(handler: (req: NextApiRequest, res: NextApiResponse) => Promise<void>) {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    if (req.method === 'GET') {
      const token = generateToken();
      res.setHeader('X-CSRF-Token', token);
    } else if (['POST', 'PUT', 'DELETE'].includes(req.method || '')) {
      const token = req.headers['x-csrf-token'] as string;
      if (!token || !validateToken(token)) {
        return res.status(403).json({ error: 'Invalid CSRF token' });
      }
    }
    return handler(req, res);
  };
}

