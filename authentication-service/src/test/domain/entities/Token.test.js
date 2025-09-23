const Token = require('../../../domain/entities/Token');

describe('Token Entity', () => {
  describe('constructor', () => {
    it('should create a token with valid data', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      
      expect(token.value).toBe('tokenValue');
      expect(token.type).toBe('access');
      expect(token.expiresAt).toBe(expiresAt);
      expect(token.userId).toBe('user123');
      expect(token.isRevoked).toBe(false);
      expect(token.createdAt).toBeInstanceOf(Date);
    });
  });

  describe('isExpired', () => {
    it('should return false for non-expired token', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      
      expect(token.isExpired()).toBe(false);
    });

    it('should return true for expired token', () => {
      const expiresAt = new Date(Date.now() - 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      
      expect(token.isExpired()).toBe(true);
    });
  });

  describe('revoke', () => {
    it('should revoke token', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      token.revoke();
      
      expect(token.isRevoked).toBe(true);
    });
  });

  describe('isValid', () => {
    it('should return true for non-revoked non-expired token', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      
      expect(token.isValid()).toBe(true);
    });

    it('should return false for revoked token', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      token.revoke();
      
      expect(token.isValid()).toBe(false);
    });

    it('should return false for expired token', () => {
      const expiresAt = new Date(Date.now() - 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      
      expect(token.isValid()).toBe(false);
    });
  });

  describe('getRemainingTime', () => {
    it('should return remaining time for non-expired token', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      
      const remainingTime = token.getRemainingTime();
      expect(remainingTime).toBeGreaterThan(3500000);
      expect(remainingTime).toBeLessThanOrEqual(3600000);
    });

    it('should return 0 for expired token', () => {
      const expiresAt = new Date(Date.now() - 3600000);
      const token = new Token('tokenValue', 'access', expiresAt, 'user123');
      
      expect(token.getRemainingTime()).toBe(0);
    });
  });
});