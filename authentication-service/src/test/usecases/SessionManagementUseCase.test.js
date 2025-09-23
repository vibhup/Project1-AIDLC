const SessionManagementUseCase = require('../../usecases/SessionManagementUseCase');

describe('SessionManagementUseCase', () => {
  let useCase;
  let mockSessionRepository;
  let mockTokenValidator;

  beforeEach(() => {
    mockSessionRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      deleteExpired: jest.fn()
    };
    mockTokenValidator = {
      validateToken: jest.fn()
    };
    useCase = new SessionManagementUseCase(mockSessionRepository, mockTokenValidator);
  });

  describe('createSession', () => {
    it('should create session successfully', async () => {
      const tokens = { AccessToken: 'access123', RefreshToken: 'refresh123' };
      mockSessionRepository.save.mockResolvedValue(true);

      const sessionId = await useCase.createSession('user123', tokens);

      expect(sessionId).toBeDefined();
      expect(mockSessionRepository.save).toHaveBeenCalled();
    });

    it('should throw error for invalid user ID', async () => {
      const tokens = { AccessToken: 'access123', RefreshToken: 'refresh123' };

      await expect(useCase.createSession('', tokens))
        .rejects.toThrow('Invalid user ID');
    });
  });

  describe('getSession', () => {
    it('should return valid session', async () => {
      const mockSession = {
        id: 'session123',
        userId: 'user123',
        isValid: () => true
      };
      mockSessionRepository.findById.mockResolvedValue(mockSession);

      const session = await useCase.getSession('session123');

      expect(session).toBe(mockSession);
    });

    it('should throw error for invalid session ID', async () => {
      await expect(useCase.getSession(''))
        .rejects.toThrow('Session ID is required');
    });

    it('should throw error for non-existent session', async () => {
      mockSessionRepository.findById.mockResolvedValue(null);

      await expect(useCase.getSession('session123'))
        .rejects.toThrow('Invalid or expired session');
    });

    it('should throw error for invalid session', async () => {
      const mockSession = {
        id: 'session123',
        isValid: () => false
      };
      mockSessionRepository.findById.mockResolvedValue(mockSession);

      await expect(useCase.getSession('session123'))
        .rejects.toThrow('Invalid or expired session');
    });
  });

  describe('terminateSession', () => {
    it('should terminate session successfully', async () => {
      const mockSession = {
        id: 'session123',
        isValid: () => true,
        deactivate: jest.fn()
      };
      mockSessionRepository.findById.mockResolvedValue(mockSession);
      mockSessionRepository.update.mockResolvedValue(true);

      const result = await useCase.terminateSession('session123');

      expect(result).toBe(true);
      expect(mockSession.deactivate).toHaveBeenCalled();
      expect(mockSessionRepository.update).toHaveBeenCalledWith(mockSession);
    });
  });

  describe('refreshSession', () => {
    it('should refresh session successfully', async () => {
      const mockSession = {
        id: 'session123',
        refreshToken: 'refresh123',
        isValid: () => true,
        expiresAt: new Date()
      };
      mockSessionRepository.findById.mockResolvedValue(mockSession);
      mockSessionRepository.update.mockResolvedValue(true);

      const result = await useCase.refreshSession('session123', 'refresh123');

      expect(result).toBe(mockSession);
      expect(mockSessionRepository.update).toHaveBeenCalledWith(mockSession);
    });

    it('should throw error for invalid refresh token', async () => {
      const mockSession = {
        id: 'session123',
        refreshToken: 'refresh123',
        isValid: () => true
      };
      mockSessionRepository.findById.mockResolvedValue(mockSession);

      await expect(useCase.refreshSession('session123', 'wrong-token'))
        .rejects.toThrow('Invalid refresh token');
    });
  });

  describe('cleanupExpiredSessions', () => {
    it('should cleanup expired sessions', async () => {
      mockSessionRepository.deleteExpired.mockResolvedValue(5);

      const result = await useCase.cleanupExpiredSessions();

      expect(result).toBe(5);
      expect(mockSessionRepository.deleteExpired).toHaveBeenCalled();
    });
  });
});