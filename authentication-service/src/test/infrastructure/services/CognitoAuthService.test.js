const CognitoAuthService = require('../../../infrastructure/services/CognitoAuthService');

const mockCognito = {
  adminCreateUser: jest.fn(),
  adminInitiateAuth: jest.fn(),
  adminGetUser: jest.fn(),
  globalSignOut: jest.fn()
};

jest.mock('aws-sdk', () => ({
  CognitoIdentityServiceProvider: jest.fn(() => mockCognito)
}));

describe('CognitoAuthService', () => {
  let cognitoAuthService;
  let mockConfig;
  let mockLogger;

  beforeEach(() => {
    mockConfig = {
      get: jest.fn((key) => ({
        'USER_POOL_ID': 'test-pool-id',
        'USER_POOL_CLIENT_ID': 'test-client-id'
      }[key]))
    };

    mockLogger = {
      info: jest.fn(),
      error: jest.fn()
    };

    cognitoAuthService = new CognitoAuthService(mockConfig, mockLogger);
    jest.clearAllMocks();
  });

  describe('registerUser', () => {
    it('should register user successfully', async () => {
      const mockResult = {
        User: {
          Username: 'test@example.com',
          UserStatus: 'CONFIRMED',
          UserCreateDate: new Date()
        }
      };
      mockCognito.adminCreateUser.mockReturnValue({ promise: () => Promise.resolve(mockResult) });

      const result = await cognitoAuthService.registerUser('test@example.com', 'password123');

      expect(result.userId).toBe('test@example.com');
      expect(result.email).toBe('test@example.com');
    });

    it('should handle registration failure', async () => {
      mockCognito.adminCreateUser.mockReturnValue({ promise: () => Promise.reject(new Error('User exists')) });

      await expect(cognitoAuthService.registerUser('test@example.com', 'password123'))
        .rejects.toThrow('User exists');
    });
  });

  describe('authenticateUser', () => {
    it('should authenticate user successfully', async () => {
      const mockResult = {
        AuthenticationResult: {
          AccessToken: 'access-token',
          IdToken: 'id-token',
          RefreshToken: 'refresh-token',
          ExpiresIn: 3600
        }
      };
      mockCognito.adminInitiateAuth.mockReturnValue({ promise: () => Promise.resolve(mockResult) });

      const result = await cognitoAuthService.authenticateUser('test@example.com', 'password123');

      expect(result.accessToken).toBe('access-token');
      expect(result.expiresIn).toBe(3600);
    });
  });

  describe('getUserByEmail', () => {
    it('should return null for non-existent user', async () => {
      const error = new Error('User not found');
      error.code = 'UserNotFoundException';
      mockCognito.adminGetUser.mockReturnValue({ promise: () => Promise.reject(error) });

      const result = await cognitoAuthService.getUserByEmail('nonexistent@example.com');

      expect(result).toBeNull();
    });
  });
});