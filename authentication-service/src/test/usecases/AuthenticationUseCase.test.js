const AuthenticationUseCase = require('../../usecases/LoginUser');

describe('AuthenticationUseCase', () => {
  let useCase;
  let mockUserRepository;
  let mockCognitoService;
  let mockSessionService;

  beforeEach(() => {
    mockUserRepository = {
      findByEmail: jest.fn()
    };
    mockCognitoService = {
      authenticateUser: jest.fn()
    };
    mockSessionService = {
      createSession: jest.fn()
    };
    useCase = new AuthenticationUseCase(mockUserRepository, mockCognitoService, mockSessionService);
  });

  describe('execute', () => {
    it('should authenticate user successfully', async () => {
      const mockUser = { id: 'user123', email: 'test@example.com', isActive: true };
      const mockTokens = { AccessToken: 'access123', RefreshToken: 'refresh123' };
      
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockCognitoService.authenticateUser.mockResolvedValue(mockTokens);
      mockSessionService.createSession.mockResolvedValue('session123');

      const result = await useCase.execute('test@example.com', 'Password123');

      expect(result).toEqual({
        sessionId: 'session123',
        accessToken: 'access123',
        refreshToken: 'refresh123',
        userId: 'user123'
      });
      expect(mockCognitoService.authenticateUser).toHaveBeenCalledWith('test@example.com', 'Password123');
      expect(mockSessionService.createSession).toHaveBeenCalledWith('user123', mockTokens);
    });

    it('should throw error for invalid email', async () => {
      await expect(useCase.execute('invalid-email', 'Password123'))
        .rejects.toThrow('Invalid email format');
    });

    it('should throw error for empty password', async () => {
      await expect(useCase.execute('test@example.com', ''))
        .rejects.toThrow('Password is required');
    });

    it('should throw error if user not found', async () => {
      mockUserRepository.findByEmail.mockResolvedValue(null);

      await expect(useCase.execute('test@example.com', 'Password123'))
        .rejects.toThrow('Invalid credentials');
    });

    it('should throw error if user is inactive', async () => {
      const mockUser = { id: 'user123', email: 'test@example.com', isActive: false };
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);

      await expect(useCase.execute('test@example.com', 'Password123'))
        .rejects.toThrow('Invalid credentials');
    });

    it('should handle Cognito authentication error', async () => {
      const mockUser = { id: 'user123', email: 'test@example.com', isActive: true };
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockCognitoService.authenticateUser.mockRejectedValue(new Error('Authentication failed'));

      await expect(useCase.execute('test@example.com', 'Password123'))
        .rejects.toThrow('Authentication failed');
    });
  });
});