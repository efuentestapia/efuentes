import { createLogger, format, transports } from 'winston';

class SecurityMonitorService {
  private logger;

  constructor() {
    this.logger = createLogger({
      level: 'info',
      format: format.combine(
        format.timestamp(),
        format.json()
      ),
      transports: [
        new transports.File({ filename: 'security.log' }),
        new transports.Console()
      ]
    });
  }

  logLoginAttempt(username: string, success: boolean, ip: string) {
    this.logger.info('Login attempt', { username, success, ip });
  }

  logUnauthorizedAccess(route: string, ip: string) {
    this.logger.warn('Unauthorized access attempt', { route, ip });
  }

  logSuspiciousActivity(activity: string, details: any) {
    this.logger.warn('Suspicious activity detected', { activity, details });
  }
}

export const securityMonitorService = new SecurityMonitorService();

