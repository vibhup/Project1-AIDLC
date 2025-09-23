const MetricsService = require('../../../infrastructure/services/MetricsService');

const mockCloudWatch = {
  putMetricData: jest.fn()
};

jest.mock('aws-sdk', () => ({
  CloudWatch: jest.fn(() => mockCloudWatch)
}));

describe('MetricsService', () => {
  let metricsService;
  let mockConfig;
  let mockLogger;

  beforeEach(() => {
    mockConfig = {
      get: jest.fn((key, defaultValue) => {
        const config = {
          'METRICS_NAMESPACE': 'TestService',
          'ENABLE_METRICS': true
        };
        return config[key] !== undefined ? config[key] : defaultValue;
      })
    };

    mockLogger = {
      debug: jest.fn(),
      error: jest.fn(),
      info: jest.fn()
    };

    metricsService = new MetricsService(mockConfig, mockLogger);
    jest.clearAllMocks();
  });

  describe('putMetric', () => {
    it('should add metric to buffer', async () => {
      await metricsService.putMetric('TestMetric', 1, 'Count', { test: 'value' });

      expect(metricsService.metricsBuffer).toHaveLength(1);
      expect(metricsService.metricsBuffer[0].MetricName).toBe('TestMetric');
      expect(metricsService.metricsBuffer[0].Value).toBe(1);
    });

    it('should skip metrics when disabled', async () => {
      metricsService.enabled = false;

      await metricsService.putMetric('TestMetric', 1);

      expect(metricsService.metricsBuffer).toHaveLength(0);
      expect(mockLogger.debug).toHaveBeenCalledWith('Metrics disabled, skipping metric', expect.any(Object));
    });
  });

  describe('flushMetrics', () => {
    it('should flush metrics to CloudWatch', async () => {
      mockCloudWatch.putMetricData.mockReturnValue({ promise: () => Promise.resolve() });
      
      await metricsService.putMetric('TestMetric', 1);
      await metricsService.flushMetrics();

      expect(mockCloudWatch.putMetricData).toHaveBeenCalledWith({
        Namespace: 'TestService',
        MetricData: expect.arrayContaining([
          expect.objectContaining({
            MetricName: 'TestMetric',
            Value: 1
          })
        ])
      });
    });

    it('should handle CloudWatch errors', async () => {
      mockCloudWatch.putMetricData.mockReturnValue({ 
        promise: () => Promise.reject(new Error('CloudWatch error')) 
      });
      
      await metricsService.putMetric('TestMetric', 1);
      await metricsService.flushMetrics();

      expect(mockLogger.error).toHaveBeenCalledWith('Failed to flush metrics to CloudWatch', expect.any(Object));
    });
  });

  describe('authentication metrics', () => {
    it('should record registration metric', async () => {
      await metricsService.recordRegistration(true, { source: 'web' });

      expect(metricsService.metricsBuffer).toHaveLength(1);
      expect(metricsService.metricsBuffer[0].MetricName).toBe('UserRegistration');
      expect(metricsService.metricsBuffer[0].Dimensions).toContainEqual({
        Name: 'Success',
        Value: 'true'
      });
    });

    it('should record login metric', async () => {
      await metricsService.recordLogin(false, { reason: 'invalid_password' });

      expect(metricsService.metricsBuffer[0].MetricName).toBe('UserLogin');
      expect(metricsService.metricsBuffer[0].Dimensions).toContainEqual({
        Name: 'Success',
        Value: 'false'
      });
    });
  });

  describe('performance metrics', () => {
    it('should record response time', async () => {
      await metricsService.recordResponseTime('login', 250, { endpoint: '/auth/login' });

      expect(metricsService.metricsBuffer[0].MetricName).toBe('ResponseTime');
      expect(metricsService.metricsBuffer[0].Value).toBe(250);
      expect(metricsService.metricsBuffer[0].Unit).toBe('Milliseconds');
    });
  });

  describe('measureOperation', () => {
    it('should measure operation duration', async () => {
      const mockOperation = jest.fn().mockResolvedValue('result');

      const result = await metricsService.measureOperation('testOp', mockOperation);

      expect(result).toBe('result');
      expect(metricsService.metricsBuffer).toHaveLength(1);
      expect(metricsService.metricsBuffer[0].MetricName).toBe('ResponseTime');
    });

    it('should record error metrics on operation failure', async () => {
      const mockOperation = jest.fn().mockRejectedValue(new Error('Test error'));

      await expect(metricsService.measureOperation('testOp', mockOperation)).rejects.toThrow('Test error');

      expect(metricsService.metricsBuffer).toHaveLength(2); // ResponseTime + Error
      expect(metricsService.metricsBuffer[1].MetricName).toBe('Errors');
    });
  });

  describe('configuration', () => {
    it('should enable metrics', () => {
      metricsService.disable();
      expect(metricsService.isEnabled()).toBe(false);

      metricsService.enable();
      expect(metricsService.isEnabled()).toBe(true);
    });

    it('should update namespace', () => {
      metricsService.setNamespace('NewNamespace');
      expect(metricsService.getNamespace()).toBe('NewNamespace');
    });
  });
});