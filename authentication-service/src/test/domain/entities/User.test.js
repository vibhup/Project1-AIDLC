const User = require('../../../domain/entities/User');

describe('User Entity', () => {
  describe('constructor', () => {
    it('should create a user with valid data', () => {
      const user = new User('123', 'test@example.com', 'hashedPassword');
      
      expect(user.id).toBe('123');
      expect(user.email).toBe('test@example.com');
      expect(user.passwordHash).toBe('hashedPassword');
      expect(user.isActive).toBe(true);
      expect(user.createdAt).toBeInstanceOf(Date);
    });

    it('should throw error for invalid user ID', () => {
      expect(() => new User('', 'test@example.com', 'hashedPassword'))
        .toThrow('Invalid user ID');
    });

    it('should throw error for invalid email', () => {
      expect(() => new User('123', 'invalid-email', 'hashedPassword'))
        .toThrow('Invalid email format');
    });
  });

  describe('deactivate', () => {
    it('should deactivate user', () => {
      const user = new User('123', 'test@example.com', 'hashedPassword');
      user.deactivate();
      
      expect(user.isActive).toBe(false);
    });
  });

  describe('activate', () => {
    it('should activate user', () => {
      const user = new User('123', 'test@example.com', 'hashedPassword');
      user.deactivate();
      user.activate();
      
      expect(user.isActive).toBe(true);
    });
  });

  describe('updateEmail', () => {
    it('should update email with valid email', () => {
      const user = new User('123', 'test@example.com', 'hashedPassword');
      user.updateEmail('new@example.com');
      
      expect(user.email).toBe('new@example.com');
    });

    it('should throw error for invalid email', () => {
      const user = new User('123', 'test@example.com', 'hashedPassword');
      
      expect(() => user.updateEmail('invalid-email'))
        .toThrow('Invalid email format');
    });
  });
});