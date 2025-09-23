const ValidationService = require('../../../domain/services/ValidationService');

describe('ValidationService', () => {
  describe('validateEmail', () => {
    it('should pass for valid email', () => {
      expect(() => ValidationService.validateEmail('test@example.com')).not.toThrow();
    });

    it('should throw error for invalid email format', () => {
      expect(() => ValidationService.validateEmail('invalid-email'))
        .toThrow('Invalid email format');
    });

    it('should throw error for empty email', () => {
      expect(() => ValidationService.validateEmail(''))
        .toThrow('Invalid email format');
    });

    it('should throw error for null email', () => {
      expect(() => ValidationService.validateEmail(null))
        .toThrow('Invalid email format');
    });
  });

  describe('validatePassword', () => {
    it('should pass for valid password', () => {
      expect(() => ValidationService.validatePassword('Password123')).not.toThrow();
    });

    it('should throw error for short password', () => {
      expect(() => ValidationService.validatePassword('Pass1'))
        .toThrow('Password must be at least 8 characters long');
    });

    it('should throw error for password without uppercase', () => {
      expect(() => ValidationService.validatePassword('password123'))
        .toThrow('Password must contain at least one uppercase letter, one lowercase letter, and one number');
    });

    it('should throw error for password without lowercase', () => {
      expect(() => ValidationService.validatePassword('PASSWORD123'))
        .toThrow('Password must contain at least one uppercase letter, one lowercase letter, and one number');
    });

    it('should throw error for password without number', () => {
      expect(() => ValidationService.validatePassword('Password'))
        .toThrow('Password must contain at least one uppercase letter, one lowercase letter, and one number');
    });

    it('should throw error for empty password', () => {
      expect(() => ValidationService.validatePassword(''))
        .toThrow('Password must be at least 8 characters long');
    });
  });

  describe('validateUserId', () => {
    it('should pass for valid user ID', () => {
      expect(() => ValidationService.validateUserId('user123')).not.toThrow();
    });

    it('should throw error for empty user ID', () => {
      expect(() => ValidationService.validateUserId(''))
        .toThrow('Invalid user ID');
    });

    it('should throw error for null user ID', () => {
      expect(() => ValidationService.validateUserId(null))
        .toThrow('Invalid user ID');
    });

    it('should throw error for non-string user ID', () => {
      expect(() => ValidationService.validateUserId(123))
        .toThrow('Invalid user ID');
    });
  });

  describe('validateSessionData', () => {
    it('should pass for valid session data', () => {
      const sessionData = { userId: 'user123', accessToken: 'token123' };
      expect(() => ValidationService.validateSessionData(sessionData)).not.toThrow();
    });

    it('should throw error for missing userId', () => {
      const sessionData = { accessToken: 'token123' };
      expect(() => ValidationService.validateSessionData(sessionData))
        .toThrow('Invalid session data');
    });

    it('should throw error for missing accessToken', () => {
      const sessionData = { userId: 'user123' };
      expect(() => ValidationService.validateSessionData(sessionData))
        .toThrow('Invalid session data');
    });

    it('should throw error for null session data', () => {
      expect(() => ValidationService.validateSessionData(null))
        .toThrow('Invalid session data');
    });
  });

  describe('validateTokenData', () => {
    it('should pass for valid token data', () => {
      const tokenData = { 
        value: 'token123', 
        type: 'access', 
        expiresAt: new Date() 
      };
      expect(() => ValidationService.validateTokenData(tokenData)).not.toThrow();
    });

    it('should throw error for missing value', () => {
      const tokenData = { type: 'access', expiresAt: new Date() };
      expect(() => ValidationService.validateTokenData(tokenData))
        .toThrow('Invalid token data');
    });

    it('should throw error for missing type', () => {
      const tokenData = { value: 'token123', expiresAt: new Date() };
      expect(() => ValidationService.validateTokenData(tokenData))
        .toThrow('Invalid token data');
    });

    it('should throw error for missing expiresAt', () => {
      const tokenData = { value: 'token123', type: 'access' };
      expect(() => ValidationService.validateTokenData(tokenData))
        .toThrow('Invalid token data');
    });
  });
});