const AWS = require('aws-sdk');

class MetricsService {
  constructor(configurationService, logger) {
    this.config = configurationService;
    this.logger = logger;
    this.cloudWatch = new AWS.CloudWatch();
    this.namespace = this.config.get('METRICS_NAMESPACE', 'AuthenticationService');
    this.enabled = this.config.get('ENABLE_METRICS', false);
    this.metricsBuffer = [];
    this.bufferSize = 20; // CloudWatch batch limit
  }

  async putMetric(metricName, value, unit = 'Count', dimensions = {}) {
    if (!this.enabled) {
      this.logger.debug('Metrics disabled, skipping metric', { metricName, value });
      return;
    }

    try {
      const metric = {
        MetricName: metricName,
        Value: value,
        Unit: unit,
        Timestamp: new Date(),
        Dimensions: Object.entries(dimensions).map(([key, value]) => ({
          Name: key,
          Value: String(value)
        }))
      };

      this.metricsBuffer.push(metric);
      this.logger.debug('Metric added to buffer', { metricName, value, bufferSize: this.metricsBuffer.length });

      // Flush buffer if it reaches the limit
      if (this.metricsBuffer.length >= this.bufferSize) {
        await this.flushMetrics();
      }
    } catch (error) {
      this.logger.error('Failed to put metric', { metricName, error: error.message });
    }
  }

  async flushMetrics() {
    if (this.metricsBuffer.length === 0) {
      return;
    }

    try {
      const params = {
        Namespace: this.namespace,
        MetricData: this.metricsBuffer.splice(0, this.bufferSize)
      };

      await this.cloudWatch.putMetricData(params).promise();
      this.logger.debug('Metrics flushed to CloudWatch', { count: params.MetricData.length });
    } catch (error) {
      this.logger.error('Failed to flush metrics to CloudWatch', { error: error.message });
    }
  }

  // Authentication Metrics
  async recordRegistration(success = true, metadata = {}) {
    await this.putMetric('UserRegistration', 1, 'Count', {
      Success: success.toString(),
      ...metadata
    });
  }

  async recordLogin(success = true, metadata = {}) {
    await this.putMetric('UserLogin', 1, 'Count', {
      Success: success.toString(),
      ...metadata
    });
  }

  async recordLogout(metadata = {}) {
    await this.putMetric('UserLogout', 1, 'Count', metadata);
  }

  async recordTokenValidation(success = true, metadata = {}) {
    await this.putMetric('TokenValidation', 1, 'Count', {
      Success: success.toString(),
      ...metadata
    });
  }

  async recordTokenRefresh(success = true, metadata = {}) {
    await this.putMetric('TokenRefresh', 1, 'Count', {
      Success: success.toString(),
      ...metadata
    });
  }

  // Performance Metrics
  async recordResponseTime(operation, duration, metadata = {}) {
    await this.putMetric('ResponseTime', duration, 'Milliseconds', {
      Operation: operation,
      ...metadata
    });
  }

  async recordCognitoLatency(operation, duration, metadata = {}) {
    await this.putMetric('CognitoLatency', duration, 'Milliseconds', {
      Operation: operation,
      ...metadata
    });
  }

  // Session Metrics
  async recordActiveSession(count, metadata = {}) {
    await this.putMetric('ActiveSessions', count, 'Count', metadata);
  }

  async recordSessionCreated(metadata = {}) {
    await this.putMetric('SessionCreated', 1, 'Count', metadata);
  }

  async recordSessionExpired(metadata = {}) {
    await this.putMetric('SessionExpired', 1, 'Count', metadata);
  }

  // Error Metrics
  async recordError(errorType, operation, metadata = {}) {
    await this.putMetric('Errors', 1, 'Count', {
      ErrorType: errorType,
      Operation: operation,
      ...metadata
    });
  }

  async recordValidationError(field, metadata = {}) {
    await this.putMetric('ValidationErrors', 1, 'Count', {
      Field: field,
      ...metadata
    });
  }

  // Security Metrics
  async recordSecurityEvent(eventType, severity, metadata = {}) {
    await this.putMetric('SecurityEvents', 1, 'Count', {
      EventType: eventType,
      Severity: severity,
      ...metadata
    });
  }

  async recordFailedLoginAttempt(reason, metadata = {}) {
    await this.putMetric('FailedLoginAttempts', 1, 'Count', {
      Reason: reason,
      ...metadata
    });
  }

  // Business Metrics
  async recordDailyActiveUsers(count, metadata = {}) {
    await this.putMetric('DailyActiveUsers', count, 'Count', metadata);
  }

  async recordNewUserRegistrations(count, metadata = {}) {
    await this.putMetric('NewUserRegistrations', count, 'Count', metadata);
  }

  // Custom Metrics
  async recordCustomMetric(name, value, unit = 'Count', dimensions = {}) {
    await this.putMetric(name, value, unit, dimensions);
  }

  // Batch Operations
  async recordBatch(metrics) {
    for (const metric of metrics) {
      await this.putMetric(
        metric.name,
        metric.value,
        metric.unit || 'Count',
        metric.dimensions || {}
      );
    }
  }

  // Utility Methods
  startTimer() {
    return {
      start: Date.now(),
      end: () => Date.now() - this.start
    };
  }

  async measureOperation(operation, fn, metadata = {}) {
    const timer = this.startTimer();
    
    try {
      const result = await fn();
      const duration = timer.end();
      
      await this.recordResponseTime(operation, duration, metadata);
      return result;
    } catch (error) {
      const duration = timer.end();
      
      await this.recordResponseTime(operation, duration, { ...metadata, error: true });
      await this.recordError(error.constructor.name, operation, metadata);
      
      throw error;
    }
  }

  // Cleanup and Shutdown
  async shutdown() {
    this.logger.info('Shutting down metrics service');
    await this.flushMetrics();
  }

  // Configuration
  enable() {
    this.enabled = true;
    this.logger.info('Metrics enabled');
  }

  disable() {
    this.enabled = false;
    this.logger.info('Metrics disabled');
  }

  isEnabled() {
    return this.enabled;
  }

  setNamespace(namespace) {
    this.namespace = namespace;
    this.logger.info('Metrics namespace updated', { namespace });
  }

  getNamespace() {
    return this.namespace;
  }
}

module.exports = MetricsService;