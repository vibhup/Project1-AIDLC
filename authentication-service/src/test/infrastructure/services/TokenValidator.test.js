const TokenValidator = require('../../../infrastructure/services/TokenValidator');

const mockCognito = {
  getUser: jest.fn(),
  adminInitiateAuth: jest.fn()
};

jest.mock('aws-sdk', () => ({
  CognitoIdentityServiceProvider: jest.fn(() => mockCognito)
}));

jest.mock('jsonwebtoken', () => ({
  decode: jest.fn(),
  verify: jest.fn(),
  sign: jest.fn()
}));

const jwt = require('jsonwebtoken');

describe('TokenValidator', () => {
  let tokenValidator;
  let mockConfig;
  let mockLogger;

  beforeEach(() => {
    mockConfig = {
      get: jest.fn((key) => {
        const config = {
          'USER_POOL_ID': 'test-pool-id',
          'USER_POOL_CLIENT_ID': 'test-client-id',
          'JWT_SECRET': 'test-secret',
          'AWS_REGION': 'us-east-1'
        };
        return config[key];
      })
    };

    mockLogger = {
      debug: jest.fn(),
      error: jest.fn()
    };

    tokenValidator = new TokenValidator(mockConfig, mockLogger);
    jest.clearAllMocks();
  });

  describe('validateAccessToken', () => {
    it('should validate access token successfully', async () => {
      const mockUser = {
        Username: 'test@example.com',
        UserAttributes: [
          { Name: 'email', Value: 'test@example.com' },
          { Name: 'name', Value: 'Test User' }
        ]
      };
      mockCognito.getUser.mockReturnValue({ promise: () => Promise.resolve(mockUser) });

      const result = await tokenValidator.validateAccessToken('valid-token');

      expect(result.valid).toBe(true);
      expect(result.userId).toBe('test@example.com');
      expect(result.attributes.email).toBe('test@example.com');
    });

    it('should handle invalid access token', async () => {
      mockCognito.getUser.mockReturnValue({ 
        promise: () => Promise.reject(new Error('Invalid token')) 
      });

      const result = await tokenValidator.validateAccessToken('invalid-token');

      expect(result.valid).toBe(false);
      expect(result.error).toBe('Invalid token');
    });

    it('should use cached validation result', async () => {
      const mockUser = {
        Username: 'test@example.com',
        UserAttributes: []
      };
      mockCognito.getUser.mockReturnValue({ promise: () => Promise.resolve(mockUser) });

      // First call
      await tokenValidator.validateAccessToken('cached-token');
      // Second call should use cache
      const result = await tokenValidator.validateAccessToken('cached-token');

      expect(mockCognito.getUser).toHaveBeenCalledTimes(1);
      expect(result.valid).toBe(true);
    });
  });

  describe('validateIdToken', () => {
    it('should validate ID token successfully', async () => {
      const mockDecoded = {
        payload: {
          sub: 'user-123',
          email: 'test@example.com',
          email_verified: true,
          iss: 'https://cognito-idp.us-east-1.amazonaws.com/test-pool-id',
          aud: 'test-client-id',
          token_use: 'id',
          exp: Math.floor(Date.now() / 1000) + 3600,
          iat: Math.floor(Date.now() / 1000)
        }
      };
      jwt.decode.mockReturnValue(mockDecoded);

      const result = await tokenValidator.validateIdToken('valid-id-token');

      expect(result.valid).toBe(true);
      expect(result.userId).toBe('user-123');
      expect(result.email).toBe('test@example.com');
    });

    it('should handle expired ID token', async () => {
      const mockDecoded = {
        payload: {
          sub: 'user-123',
          exp: Math.floor(Date.now() / 1000) - 3600, // Expired
          iss: 'https://cognito-idp.us-east-1.amazonaws.com/test-pool-id'
        }
      };
      jwt.decode.mockReturnValue(mockDecoded);

      const result = await tokenValidator.validateIdToken('expired-token');

      expect(result.valid).toBe(false);
      expect(result.error).toBe('Token expired');
    });
  });

  describe('validateCustomToken', () => {
    it('should validate custom token successfully', async () => {
      const mockPayload = { userId: 'user-123', role: 'user' };
      jwt.verify.mockReturnValue(mockPayload);

      const result = await tokenValidator.validateCustomToken('custom-token');

      expect(result.valid).toBe(true);
      expect(result.payload).toEqual(mockPayload);
    });

    it('should handle invalid custom token', async () => {
      jwt.verify.mockImplementation(() => {
        throw new Error('Invalid signature');
      });

      const result = await tokenValidator.validateCustomToken('invalid-token');

      expect(result.valid).toBe(false);
      expect(result.error).toBe('Invalid signature');
    });
  });

  describe('generateCustomToken', () => {
    it('should generate custom token', () => {
      jwt.sign.mockReturnValue('generated-token');

      const token = tokenValidator.generateCustomToken({ userId: 'user-123' });

      expect(token).toBe('generated-token');
      expect(jwt.sign).toHaveBeenCalledWith(
        { userId: 'user-123' },
        'test-secret',
        { expiresIn: '15m' }
      );
    });
  });

  describe('extractTokenFromHeader', () => {
    it('should extract token from Bearer header', () => {
      const token = tokenValidator.extractTokenFromHeader('Bearer valid-token');

      expect(token).toBe('valid-token');
    });

    it('should return null for invalid header format', () => {
      expect(tokenValidator.extractTokenFromHeader('Invalid header')).toBeNull();
      expect(tokenValidator.extractTokenFromHeader('')).toBeNull();
      expect(tokenValidator.extractTokenFromHeader()).toBeNull();
    });
  });

  describe('cache management', () => {
    it('should clear cache', () => {
      tokenValidator.clearCache();

      expect(mockLogger.debug).toHaveBeenCalledWith('Token validation cache cleared');
    });

    it('should cleanup expired cache entries', () => {
      // Add expired entry
      tokenValidator.tokenCache.set('expired-key', {
        result: { valid: true },
        expiresAt: Date.now() - 1000
      });

      tokenValidator.cleanupExpiredCache();

      expect(tokenValidator.tokenCache.has('expired-key')).toBe(false);
    });

    it('should return cache statistics', () => {
      tokenValidator.tokenCache.set('valid-key', {
        result: { valid: true },
        expiresAt: Date.now() + 10000
      });
      tokenValidator.tokenCache.set('expired-key', {
        result: { valid: true },
        expiresAt: Date.now() - 1000
      });

      const stats = tokenValidator.getCacheStats();

      expect(stats.totalEntries).toBe(2);
      expect(stats.validEntries).toBe(1);
      expect(stats.expiredEntries).toBe(1);
    });
  });
});