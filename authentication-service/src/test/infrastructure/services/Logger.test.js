const Logger = require('../../../infrastructure/services/Logger');

describe('Logger', () => {
  let logger;
  let mockConfig;
  let consoleSpy;

  beforeEach(() => {
    mockConfig = {
      get: jest.fn((key, defaultValue) => {
        if (key === 'LOG_LEVEL') return 'debug';
        return defaultValue;
      })
    };

    logger = new Logger(mockConfig);
    consoleSpy = {
      error: jest.spyOn(console, 'error').mockImplementation(),
      warn: jest.spyOn(console, 'warn').mockImplementation(),
      info: jest.spyOn(console, 'info').mockImplementation(),
      debug: jest.spyOn(console, 'debug').mockImplementation()
    };
  });

  afterEach(() => {
    Object.values(consoleSpy).forEach(spy => spy.mockRestore());
  });

  describe('log levels', () => {
    it('should log error messages', () => {
      logger.error('Test error', { userId: '123' });

      expect(consoleSpy.error).toHaveBeenCalled();
      const logMessage = JSON.parse(consoleSpy.error.mock.calls[0][0]);
      expect(logMessage.level).toBe('ERROR');
      expect(logMessage.message).toBe('Test error');
      expect(logMessage.userId).toBe('123');
    });

    it('should log info messages', () => {
      logger.info('Test info');

      expect(consoleSpy.info).toHaveBeenCalled();
      const logMessage = JSON.parse(consoleSpy.info.mock.calls[0][0]);
      expect(logMessage.level).toBe('INFO');
      expect(logMessage.message).toBe('Test info');
    });

    it('should respect log level filtering', () => {
      logger.logLevel = 'error';
      logger.info('This should not log');

      expect(consoleSpy.info).not.toHaveBeenCalled();
    });
  });

  describe('specialized logging', () => {
    it('should log request information', () => {
      logger.logRequest('POST', '/auth/login', 200, 150);

      expect(consoleSpy.info).toHaveBeenCalled();
      const logMessage = JSON.parse(consoleSpy.info.mock.calls[0][0]);
      expect(logMessage.method).toBe('POST');
      expect(logMessage.statusCode).toBe(200);
      expect(logMessage.type).toBe('request');
    });

    it('should log authentication events', () => {
      logger.logAuthentication('login', 'test@example.com', true);

      expect(consoleSpy.info).toHaveBeenCalled();
      const logMessage = JSON.parse(consoleSpy.info.mock.calls[0][0]);
      expect(logMessage.event).toBe('login');
      expect(logMessage.email).toBe('test@example.com');
      expect(logMessage.success).toBe(true);
    });

    it('should log security events', () => {
      logger.logSecurity('failed_login', 'high', 'Multiple failed attempts');

      expect(consoleSpy.error).toHaveBeenCalled();
      const logMessage = JSON.parse(consoleSpy.error.mock.calls[0][0]);
      expect(logMessage.event).toBe('failed_login');
      expect(logMessage.severity).toBe('high');
    });
  });

  describe('child loggers', () => {
    it('should create child logger with correlation ID', () => {
      const childLogger = logger.withCorrelationId('test-correlation-id');

      expect(childLogger).toBeInstanceOf(Logger);
      expect(childLogger.defaultMetadata).toEqual({ correlationId: 'test-correlation-id' });
    });

    it('should create child logger with user ID', () => {
      const childLogger = logger.withUserId('user-123');

      expect(childLogger.defaultMetadata).toEqual({ userId: 'user-123' });
    });
  });

  describe('correlation ID generation', () => {
    it('should generate unique correlation IDs', () => {
      const id1 = logger.generateCorrelationId();
      const id2 = logger.generateCorrelationId();

      expect(id1).toMatch(/^auth-\d+-[a-z0-9]+$/);
      expect(id2).toMatch(/^auth-\d+-[a-z0-9]+$/);
      expect(id1).not.toBe(id2);
    });
  });
});