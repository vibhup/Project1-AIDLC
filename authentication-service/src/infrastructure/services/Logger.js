class Logger {
  constructor(configurationService) {
    this.config = configurationService;
    this.logLevel = this.config.get('LOG_LEVEL', 'info');
    this.serviceName = 'AuthenticationService';
    this.logLevels = {
      error: 0,
      warn: 1,
      info: 2,
      debug: 3
    };
  }

  shouldLog(level) {
    return this.logLevels[level] <= this.logLevels[this.logLevel];
  }

  formatMessage(level, message, metadata = {}) {
    const timestamp = new Date().toISOString();
    const correlationId = metadata.correlationId || this.generateCorrelationId();
    
    const logEntry = {
      timestamp,
      level: level.toUpperCase(),
      service: this.serviceName,
      correlationId,
      message,
      ...metadata
    };

    // Remove correlationId from metadata to avoid duplication
    delete logEntry.correlationId;
    if (metadata.correlationId) {
      logEntry.correlationId = metadata.correlationId;
    }

    return JSON.stringify(logEntry);
  }

  generateCorrelationId() {
    return `auth-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  error(message, metadata = {}) {
    if (this.shouldLog('error')) {
      const formattedMessage = this.formatMessage('error', message, metadata);
      console.error(formattedMessage);
    }
  }

  warn(message, metadata = {}) {
    if (this.shouldLog('warn')) {
      const formattedMessage = this.formatMessage('warn', message, metadata);
      console.warn(formattedMessage);
    }
  }

  info(message, metadata = {}) {
    if (this.shouldLog('info')) {
      const formattedMessage = this.formatMessage('info', message, metadata);
      console.info(formattedMessage);
    }
  }

  debug(message, metadata = {}) {
    if (this.shouldLog('debug')) {
      const formattedMessage = this.formatMessage('debug', message, metadata);
      console.debug(formattedMessage);
    }
  }

  logRequest(method, path, statusCode, duration, metadata = {}) {
    const requestMetadata = {
      ...metadata,
      method,
      path,
      statusCode,
      duration: `${duration}ms`,
      type: 'request'
    };

    if (statusCode >= 400) {
      this.error(`${method} ${path} - ${statusCode}`, requestMetadata);
    } else {
      this.info(`${method} ${path} - ${statusCode}`, requestMetadata);
    }
  }

  logAuthentication(event, email, success, metadata = {}) {
    const authMetadata = {
      ...metadata,
      event,
      email,
      success,
      type: 'authentication'
    };

    if (success) {
      this.info(`Authentication ${event} successful`, authMetadata);
    } else {
      this.warn(`Authentication ${event} failed`, authMetadata);
    }
  }

  logSecurity(event, severity, details, metadata = {}) {
    const securityMetadata = {
      ...metadata,
      event,
      severity,
      details,
      type: 'security'
    };

    if (severity === 'high' || severity === 'critical') {
      this.error(`Security event: ${event}`, securityMetadata);
    } else {
      this.warn(`Security event: ${event}`, securityMetadata);
    }
  }

  logPerformance(operation, duration, metadata = {}) {
    const performanceMetadata = {
      ...metadata,
      operation,
      duration: `${duration}ms`,
      type: 'performance'
    };

    if (duration > 1000) {
      this.warn(`Slow operation: ${operation}`, performanceMetadata);
    } else {
      this.debug(`Operation completed: ${operation}`, performanceMetadata);
    }
  }

  createChildLogger(additionalMetadata = {}) {
    const childLogger = new Logger(this.config);
    childLogger.defaultMetadata = { ...this.defaultMetadata, ...additionalMetadata };
    return childLogger;
  }

  withCorrelationId(correlationId) {
    return this.createChildLogger({ correlationId });
  }

  withUserId(userId) {
    return this.createChildLogger({ userId });
  }

  withSessionId(sessionId) {
    return this.createChildLogger({ sessionId });
  }

  setLogLevel(level) {
    if (this.logLevels.hasOwnProperty(level)) {
      this.logLevel = level;
    } else {
      this.warn(`Invalid log level: ${level}. Using current level: ${this.logLevel}`);
    }
  }

  getLogLevel() {
    return this.logLevel;
  }

  isDebugEnabled() {
    return this.shouldLog('debug');
  }

  isInfoEnabled() {
    return this.shouldLog('info');
  }
}

module.exports = Logger;