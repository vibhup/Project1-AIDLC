const SessionRepository = require('../../../infrastructure/repositories/SessionRepository');

describe('SessionRepository', () => {
  let sessionRepository;
  let mockLogger;

  beforeEach(() => {
    mockLogger = {
      info: jest.fn(),
      error: jest.fn(),
      debug: jest.fn(),
      warn: jest.fn()
    };

    sessionRepository = new SessionRepository(mockLogger);
  });

  describe('save', () => {
    it('should save session successfully', async () => {
      const session = {
        id: 'session-123',
        userId: 'user-123',
        accessToken: 'token',
        expiresAt: new Date(Date.now() + 3600000).toISOString(),
        createdAt: new Date().toISOString(),
        isActive: true
      };

      const result = await sessionRepository.save(session);

      expect(result.id).toBe('session-123');
      expect(result.userId).toBe('user-123');
      expect(mockLogger.info).toHaveBeenCalledWith('Session saved successfully', { sessionId: 'session-123' });
    });
  });

  describe('findById', () => {
    it('should find session by id', async () => {
      const session = {
        id: 'session-123',
        userId: 'user-123',
        isActive: true
      };

      await sessionRepository.save(session);
      const result = await sessionRepository.findById('session-123');

      expect(result.id).toBe('session-123');
      expect(result.userId).toBe('user-123');
    });

    it('should return null for non-existent session', async () => {
      const result = await sessionRepository.findById('non-existent');

      expect(result).toBeNull();
    });
  });

  describe('findByUserId', () => {
    it('should find sessions by user id', async () => {
      const session1 = { id: 'session-1', userId: 'user-123', isActive: true };
      const session2 = { id: 'session-2', userId: 'user-123', isActive: true };

      await sessionRepository.save(session1);
      await sessionRepository.save(session2);

      const result = await sessionRepository.findByUserId('user-123');

      expect(result).toHaveLength(2);
      expect(result[0].userId).toBe('user-123');
    });
  });

  describe('delete', () => {
    it('should delete session successfully', async () => {
      const session = { id: 'session-123', userId: 'user-123' };
      await sessionRepository.save(session);

      const result = await sessionRepository.delete('session-123');

      expect(result).toBe(true);
      expect(mockLogger.info).toHaveBeenCalledWith('Session deleted successfully', { sessionId: 'session-123' });
    });
  });

  describe('cleanup', () => {
    it('should cleanup expired sessions', async () => {
      const expiredSession = {
        id: 'expired-session',
        userId: 'user-123',
        expiresAt: new Date(Date.now() - 3600000).toISOString()
      };
      const activeSession = {
        id: 'active-session',
        userId: 'user-456',
        expiresAt: new Date(Date.now() + 3600000).toISOString()
      };

      await sessionRepository.save(expiredSession);
      await sessionRepository.save(activeSession);

      const cleanedCount = await sessionRepository.cleanup();

      expect(cleanedCount).toBe(1);
      expect(await sessionRepository.findById('expired-session')).toBeNull();
      expect(await sessionRepository.findById('active-session')).not.toBeNull();
    });
  });
});