const ConfigurationService = require('../../../infrastructure/services/ConfigurationService');

describe('ConfigurationService', () => {
  let originalEnv;

  beforeEach(() => {
    originalEnv = process.env;
    process.env = {
      ...originalEnv,
      USER_POOL_ID: 'test-pool-id',
      USER_POOL_CLIENT_ID: 'test-client-id',
      AWS_REGION: 'us-east-1',
      NODE_ENV: 'test',
      JWT_SECRET: 'test-secret'
    };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('constructor', () => {
    it('should load configuration from environment variables', () => {
      const config = new ConfigurationService();

      expect(config.get('USER_POOL_ID')).toBe('test-pool-id');
      expect(config.get('AWS_REGION')).toBe('us-east-1');
      expect(config.get('NODE_ENV')).toBe('test');
    });

    it('should throw error for missing required configuration', () => {
      delete process.env.USER_POOL_ID;

      expect(() => new ConfigurationService()).toThrow('Missing required configuration: USER_POOL_ID');
    });
  });

  describe('get', () => {
    it('should return configuration value', () => {
      const config = new ConfigurationService();

      expect(config.get('USER_POOL_ID')).toBe('test-pool-id');
    });

    it('should return default value for missing key', () => {
      const config = new ConfigurationService();

      expect(config.get('MISSING_KEY', 'default')).toBe('default');
    });
  });

  describe('environment checks', () => {
    it('should identify test environment', () => {
      const config = new ConfigurationService();

      expect(config.isTest()).toBe(true);
      expect(config.isDevelopment()).toBe(false);
      expect(config.isProduction()).toBe(false);
    });
  });

  describe('getAWSConfig', () => {
    it('should return AWS configuration', () => {
      const config = new ConfigurationService();
      const awsConfig = config.getAWSConfig();

      expect(awsConfig.userPoolId).toBe('test-pool-id');
      expect(awsConfig.userPoolClientId).toBe('test-client-id');
      expect(awsConfig.region).toBe('us-east-1');
    });
  });

  describe('getSecurityConfig', () => {
    it('should return security configuration', () => {
      const config = new ConfigurationService();
      const securityConfig = config.getSecurityConfig();

      expect(securityConfig.jwtSecret).toBe('test-secret');
      expect(securityConfig.sessionTimeout).toBe(3600);
    });
  });

  describe('toString', () => {
    it('should hide sensitive values', () => {
      const config = new ConfigurationService();
      const configString = config.toString();

      expect(configString).toContain('***HIDDEN***');
      expect(configString).not.toContain('test-secret');
    });
  });
});