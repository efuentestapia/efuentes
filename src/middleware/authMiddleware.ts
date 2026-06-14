import { NextApiRequest, NextApiResponse } from 'next';
import { authService } from '../services/authService';
import { securityMonitorService } from '../services/securityMonitorService';

export function authMiddleware(handler: (req: NextApiRequest, res: NextApiResponse) => Promise<void>) {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      securityMonitorService.logUnauthorizedAccess(req.url || 'unknown', req.socket.remoteAddress || 'unknown');
      return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
      const user = await authService.verifyToken(token);
      if (!user) {
        securityMonitorService.logUnauthorizedAccess(req.url || 'unknown', req.socket.remoteAddress || 'unknown');
        return res.status(401).json({ error: 'Invalid token' });
      }
      req.user = user;
      return handler(req, res);
    } catch (error) {
      securityMonitorService.logSuspiciousActivity('Token verification failed', { error: error.message });
      return res.status(401).json({ error: 'Invalid token' });
    }
  };
}

