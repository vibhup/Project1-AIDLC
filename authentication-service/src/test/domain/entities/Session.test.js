const Session = require('../../../domain/entities/Session');

describe('Session Entity', () => {
  describe('constructor', () => {
    it('should create a session with valid data', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const session = new Session('session123', 'user123', 'accessToken', 'refreshToken', expiresAt);
      
      expect(session.id).toBe('session123');
      expect(session.userId).toBe('user123');
      expect(session.accessToken).toBe('accessToken');
      expect(session.refreshToken).toBe('refreshToken');
      expect(session.expiresAt).toBe(expiresAt);
      expect(session.isActive).toBe(true);
      expect(session.createdAt).toBeInstanceOf(Date);
    });
  });

  describe('isExpired', () => {
    it('should return false for non-expired session', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const session = new Session('session123', 'user123', 'accessToken', 'refreshToken', expiresAt);
      
      expect(session.isExpired()).toBe(false);
    });

    it('should return true for expired session', () => {
      const expiresAt = new Date(Date.now() - 3600000);
      const session = new Session('session123', 'user123', 'accessToken', 'refreshToken', expiresAt);
      
      expect(session.isExpired()).toBe(true);
    });
  });

  describe('deactivate', () => {
    it('should deactivate session', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const session = new Session('session123', 'user123', 'accessToken', 'refreshToken', expiresAt);
      session.deactivate();
      
      expect(session.isActive).toBe(false);
    });
  });

  describe('isValid', () => {
    it('should return true for active non-expired session', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const session = new Session('session123', 'user123', 'accessToken', 'refreshToken', expiresAt);
      
      expect(session.isValid()).toBe(true);
    });

    it('should return false for inactive session', () => {
      const expiresAt = new Date(Date.now() + 3600000);
      const session = new Session('session123', 'user123', 'accessToken', 'refreshToken', expiresAt);
      session.deactivate();
      
      expect(session.isValid()).toBe(false);
    });

    it('should return false for expired session', () => {
      const expiresAt = new Date(Date.now() - 3600000);
      const session = new Session('session123', 'user123', 'accessToken', 'refreshToken', expiresAt);
      
      expect(session.isValid()).toBe(false);
    });
  });
});