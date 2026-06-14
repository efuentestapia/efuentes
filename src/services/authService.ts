import { User, Role, Permission } from '../types/auth';

class AuthService {
  private users: Map<string, User> = new Map();
  private roles: Map<string, Role> = new Map();

  constructor() {
    this.initializeRoles();
  }

  private initializeRoles() {
    this.roles.set('admin', {
      name: 'Admin',
      permissions: ['read', 'write', 'delete', 'manage_users']
    });
    this.roles.set('editor', {
      name: 'Editor',
      permissions: ['read', 'write']
    });
    this.roles.set('viewer', {
      name: 'Viewer',
      permissions: ['read']
    });
  }

  async createUser(username: string, password: string, role: string): Promise<User> {
    if (this.users.has(username)) {
      throw new Error('User already exists');
    }
    const user: User = {
      id: Date.now().toString(),
      username,
      password: await this.hashPassword(password),
      role
    };
    this.users.set(username, user);
    return user;
  }

  async authenticate(username: string, password: string): Promise<User | null> {
    const user = this.users.get(username);
    if (user && await this.verifyPassword(password, user.password)) {
      return user;
    }
    return null;
  }

  hasPermission(user: User, permission: Permission): boolean {
    const role = this.roles.get(user.role);
    return role ? role.permissions.includes(permission) : false;
  }

  private async hashPassword(password: string): Promise<string> {
    // In a real-world scenario, use a proper password hashing library like bcrypt
    return Buffer.from(password).toString('base64');
  }

  private async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    // In a real-world scenario, use a proper password verification method
    return Buffer.from(password).toString('base64') === hashedPassword;
  }
}

export const authService = new AuthService();

