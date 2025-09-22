const RegisterUser = require('../usecases/RegisterUser');

describe('RegisterUser', () => {
  let registerUser;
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
    registerUser = new RegisterUser(mockUserRepository, mockCognitoService);
  });

  test('should register new user successfully', async () => {
    mockUserRepository.findByEmail.mockResolvedValue(null);
    mockCognitoService.createUser.mockResolvedValue({});
    mockUserRepository.save.mockResolvedValue({});

    const result = await registerUser.execute('test@example.com', 'password123');

    expect(result.email).toBe('test@example.com');
    expect(result.userId).toBeDefined();
  });

  test('should throw error if user already exists', async () => {
    mockUserRepository.findByEmail.mockResolvedValue({ email: 'test@example.com' });

    await expect(registerUser.execute('test@example.com', 'password123'))
      .rejects.toThrow('User already exists');
  });
});