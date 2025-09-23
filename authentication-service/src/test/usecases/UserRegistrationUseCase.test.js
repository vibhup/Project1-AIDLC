const UserRegistrationUseCase = require('../../usecases/RegisterUser');

describe('UserRegistrationUseCase', () => {
  let useCase;
  let mockUserRepository;
  let mockCognitoService;

  beforeEach(() => {
    mockUserRepository = {
      findByEmail: jest.fn(),
      save: jest.fn()
    };
    mockCognitoService = {
      createUser: jest.fn()
    };
    useCase = new UserRegistrationUseCase(mockUserRepository, mockCognitoService);
  });

  describe('execute', () => {
    it('should register user successfully', async () => {
      mockUserRepository.findByEmail.mockResolvedValue(null);
      mockCognitoService.createUser.mockResolvedValue(true);
      mockUserRepository.save.mockResolvedValue(true);

      const result = await useCase.execute('test@example.com', 'Password123');

      expect(result).toHaveProperty('userId');
      expect(result.email).toBe('test@example.com');
      expect(result).toHaveProperty('createdAt');
      expect(mockCognitoService.createUser).toHaveBeenCalledWith('test@example.com', 'Password123');
      expect(mockUserRepository.save).toHaveBeenCalled();
    });

    it('should throw error for invalid email', async () => {
      await expect(useCase.execute('invalid-email', 'Password123'))
        .rejects.toThrow('Invalid email format');
    });

    it('should throw error for invalid password', async () => {
      await expect(useCase.execute('test@example.com', 'weak'))
        .rejects.toThrow('Password must be at least 8 characters long');
    });

    it('should throw error if user already exists', async () => {
      mockUserRepository.findByEmail.mockResolvedValue({ id: '123' });

      await expect(useCase.execute('test@example.com', 'Password123'))
        .rejects.toThrow('User already exists');
    });

    it('should handle Cognito service error', async () => {
      mockUserRepository.findByEmail.mockResolvedValue(null);
      mockCognitoService.createUser.mockRejectedValue(new Error('Cognito error'));

      await expect(useCase.execute('test@example.com', 'Password123'))
        .rejects.toThrow('Cognito error');
    });
  });
});