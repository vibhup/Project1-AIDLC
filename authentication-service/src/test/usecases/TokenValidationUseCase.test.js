const TokenValidationUseCase = require('../../usecases/TokenValidationUseCase');

describe('TokenValidationUseCase', () => {
  let useCase;
  let mockTokenValidator;
  let mockSessionRepository;

  beforeEach(() => {
    mockTokenValidator = {
      validateToken: jest.fn()
    };
    mockSessionRepository = {
      findByAccessToken: jest.fn(),
      findById: jest.fn(),
      update: jest.fn()
    };
    useCase = new TokenValidationUseCase(mockTokenValidator, mockSessionRepository);
  });

  describe('validateAccessToken', () => {
    it('should validate access token successfully', async () => {
      const mockTokenData = { sub: 'user123' };
      const mockSession = {
        id: 'session123',
        userId: 'user123',
        expiresAt: new Date(Date.now() + 3600000),
        isValid: () => true
      };

      mockTokenValidator.validateToken.mockResolvedValue(mockTokenData);
      mockSessionRepository.findByAccessToken.mockResolvedValue(mockSession);

      const result = await useCase.validateAccessToken('access123');

      expect(result).toEqual({
        isValid: true,
        userId: 'user123',
        sessionId: 'session123',
        expiresAt: mockSession.expiresAt
      });
    });

    it('should return invalid for missing token', async () => {
      await expect(useCase.validateAccessToken(''))
        .rejects.toThrow('Access token is required');
    });

    it('should return invalid for invalid token', async () => {
      mockTokenValidator.validateToken.mockRejectedValue(new Error('Invalid token'));

      const result = await useCase.validateAccessToken('invalid-token');

      expect(result).toEqual({
        isValid: false,
        error: 'Invalid token'
      });
    });

    it('should return invalid for non-existent session', async () => {
      const mockTokenData = { sub: 'user123' };
      mockTokenValidator.validateToken.mockResolvedValue(mockTokenData);
      mockSessionRepository.findByAccessToken.mockResolvedValue(null);

      const result = await useCase.validateAccessToken('access123');

      expect(result).toEqual({
        isValid: false,
        error: 'Invalid or expired session'
      });
    });

    it('should return invalid for expired session', async () => {
      const mockTokenData = { sub: 'user123' };
      const mockSession = {
        id: 'session123',
        isValid: () => false
      };

      mockTokenValidator.validateToken.mockResolvedValue(mockTokenData);
      mockSessionRepository.findByAccessToken.mockResolvedValue(mockSession);

      const result = await useCase.validateAccessToken('access123');

      expect(result).toEqual({
        isValid: false,
        error: 'Invalid or expired session'
      });
    });
  });

  describe('validateRefreshToken', () => {
    it('should validate refresh token successfully', async () => {
      const mockSession = {
        id: 'session123',
        userId: 'user123',
        refreshToken: 'refresh123',
        isValid: () => true
      };
      mockSessionRepository.findById.mockResolvedValue(mockSession);

      const result = await useCase.validateRefreshToken('refresh123', 'session123');

      expect(result).toEqual({
        isValid: true,
        userId: 'user123',
        sessionId: 'session123'
      });
    });

    it('should throw error for missing parameters', async () => {
      await expect(useCase.validateRefreshToken('', 'session123'))
        .rejects.toThrow('Refresh token and session ID are required');
    });

    it('should return invalid for wrong refresh token', async () => {
      const mockSession = {
        id: 'session123',
        refreshToken: 'refresh123'
      };
      mockSessionRepository.findById.mockResolvedValue(mockSession);

      const result = await useCase.validateRefreshToken('wrong-token', 'session123');

      expect(result).toEqual({
        isValid: false,
        error: 'Invalid refresh token'
      });
    });

    it('should return invalid for expired session', async () => {
      const mockSession = {
        id: 'session123',
        refreshToken: 'refresh123',
        isValid: () => false
      };
      mockSessionRepository.findById.mockResolvedValue(mockSession);

      const result = await useCase.validateRefreshToken('refresh123', 'session123');

      expect(result).toEqual({
        isValid: false,
        error: 'Session has expired'
      });
    });
  });

  describe('revokeToken', () => {
    it('should revoke token successfully', async () => {
      const mockSession = {
        deactivate: jest.fn()
      };
      mockSessionRepository.findByAccessToken.mockResolvedValue(mockSession);
      mockSessionRepository.update.mockResolvedValue(true);

      const result = await useCase.revokeToken('access123');

      expect(result).toBe(true);
      expect(mockSession.deactivate).toHaveBeenCalled();
      expect(mockSessionRepository.update).toHaveBeenCalledWith(mockSession);
    });

    it('should handle non-existent session gracefully', async () => {
      mockSessionRepository.findByAccessToken.mockResolvedValue(null);

      const result = await useCase.revokeToken('access123');

      expect(result).toBe(true);
    });
  });
});