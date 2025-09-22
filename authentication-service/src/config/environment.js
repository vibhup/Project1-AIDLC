const config = {
  development: {
    cognito: {
      userPoolId: process.env.COGNITO_USER_POOL_ID,
      clientId: process.env.COGNITO_CLIENT_ID,
      region: process.env.AWS_REGION || 'us-east-1'
    },
    session: {
      timeout: 3600, // 1 hour
      cleanupInterval: 300 // 5 minutes
    },
    cache: {
      endpoint: process.env.ELASTICACHE_ENDPOINT,
      port: 6379
    },
    logging: {
      level: 'info'
    }
  },
  
  production: {
    cognito: {
      userPoolId: process.env.COGNITO_USER_POOL_ID,
      clientId: process.env.COGNITO_CLIENT_ID,
      region: process.env.AWS_REGION || 'us-east-1'
    },
    session: {
      timeout: 1800, // 30 minutes
      cleanupInterval: 600 // 10 minutes
    },
    cache: {
      endpoint: process.env.ELASTICACHE_ENDPOINT,
      port: 6379
    },
    logging: {
      level: 'error'
    }
  }
};

const environment = process.env.ENVIRONMENT || 'development';

module.exports = config[environment];