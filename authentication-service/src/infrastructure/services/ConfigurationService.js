class ConfigurationService {
  constructor() {
    this.config = new Map();
    this.loadConfiguration();
  }

  loadConfiguration() {
    // Load from environment variables
    const envVars = {
      // AWS Configuration
      USER_POOL_ID: process.env.USER_POOL_ID,
      USER_POOL_CLIENT_ID: process.env.USER_POOL_CLIENT_ID,
      AWS_REGION: process.env.AWS_REGION || 'us-east-1',
      
      // Application Configuration
      NODE_ENV: process.env.NODE_ENV || 'development',
      LOG_LEVEL: process.env.LOG_LEVEL || 'info',
      
      // Security Configuration
      JWT_SECRET: process.env.JWT_SECRET || 'default-secret-change-in-production',
      SESSION_TIMEOUT: parseInt(process.env.SESSION_TIMEOUT) || 3600, // 1 hour in seconds
      TOKEN_EXPIRY: parseInt(process.env.TOKEN_EXPIRY) || 900, // 15 minutes in seconds
      
      // API Configuration
      API_VERSION: process.env.API_VERSION || 'v1',
      CORS_ORIGINS: process.env.CORS_ORIGINS || '*',
      
      // Monitoring Configuration
      ENABLE_METRICS: process.env.ENABLE_METRICS === 'true',
      METRICS_NAMESPACE: process.env.METRICS_NAMESPACE || 'AuthenticationService',
      
      // Rate Limiting
      RATE_LIMIT_WINDOW: parseInt(process.env.RATE_LIMIT_WINDOW) || 900000, // 15 minutes
      RATE_LIMIT_MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
    };

    // Store configuration
    Object.entries(envVars).forEach(([key, value]) => {
      this.config.set(key, value);
    });

    // Validate required configuration
    this.validateConfiguration();
  }

  validateConfiguration() {
    const requiredVars = [
      'USER_POOL_ID',
      'USER_POOL_CLIENT_ID',
      'AWS_REGION'
    ];

    const missing = requiredVars.filter(key => !this.config.get(key));
    
    if (missing.length > 0) {
      throw new Error(`Missing required configuration: ${missing.join(', ')}`);
    }
  }

  get(key, defaultValue = null) {
    const value = this.config.get(key);
    return value !== undefined ? value : defaultValue;
  }

  set(key, value) {
    this.config.set(key, value);
  }

  has(key) {
    return this.config.has(key);
  }

  getAll() {
    return Object.fromEntries(this.config);
  }

  isDevelopment() {
    return this.get('NODE_ENV') === 'development';
  }

  isProduction() {
    return this.get('NODE_ENV') === 'production';
  }

  isTest() {
    return this.get('NODE_ENV') === 'test';
  }

  getAWSConfig() {
    return {
      userPoolId: this.get('USER_POOL_ID'),
      userPoolClientId: this.get('USER_POOL_CLIENT_ID'),
      region: this.get('AWS_REGION')
    };
  }

  getSecurityConfig() {
    return {
      jwtSecret: this.get('JWT_SECRET'),
      sessionTimeout: this.get('SESSION_TIMEOUT'),
      tokenExpiry: this.get('TOKEN_EXPIRY')
    };
  }

  getAPIConfig() {
    return {
      version: this.get('API_VERSION'),
      corsOrigins: this.get('CORS_ORIGINS').split(',').map(origin => origin.trim())
    };
  }

  getMonitoringConfig() {
    return {
      enableMetrics: this.get('ENABLE_METRICS'),
      metricsNamespace: this.get('METRICS_NAMESPACE')
    };
  }

  getRateLimitConfig() {
    return {
      windowMs: this.get('RATE_LIMIT_WINDOW'),
      maxRequests: this.get('RATE_LIMIT_MAX_REQUESTS')
    };
  }

  reload() {
    this.config.clear();
    this.loadConfiguration();
  }

  toString() {
    const safeConfig = Object.fromEntries(
      Array.from(this.config.entries()).map(([key, value]) => {
        // Hide sensitive values
        if (key.includes('SECRET') || key.includes('PASSWORD') || key.includes('TOKEN')) {
          return [key, '***HIDDEN***'];
        }
        return [key, value];
      })
    );
    
    return JSON.stringify(safeConfig, null, 2);
  }
}

module.exports = ConfigurationService;