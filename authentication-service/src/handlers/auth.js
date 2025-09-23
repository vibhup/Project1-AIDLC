const AuthController = require('../controllers/AuthController');
const ValidationMiddleware = require('../api/middleware/ValidationMiddleware');
const ErrorHandler = require('../api/ErrorHandler');
const ResponseFormatter = require('../api/ResponseFormatter');

// Mock dependencies - in real implementation, these would be injected
const mockDependencies = {
  userRepository: {
    findByEmail: async () => null,
    save: async () => true
  },
  cognitoService: {
    createUser: async () => true,
    authenticateUser: async () => ({ AccessToken: 'mock-token', RefreshToken: 'mock-refresh' })
  },
  sessionService: {
    createSession: async () => 'mock-session-id'
  },
  sessionRepository: {
    save: async () => true,
    findById: async () => ({ id: 'session123', isValid: () => true, deactivate: () => {}, expiresAt: new Date() }),
    update: async () => true,
    findByAccessToken: async () => ({ id: 'session123', isValid: () => true })
  },
  tokenValidator: {
    validateToken: async () => ({ sub: 'user123' })
  }
};

const authController = new AuthController(mockDependencies);

exports.register = async (event, context) => {
  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return ErrorHandler.addCorsHeaders({
      statusCode: 200,
      body: ''
    });
  }

  const validation = ValidationMiddleware.validateRegistration(event);
  if (!validation.isValid) {
    return ErrorHandler.addCorsHeaders(validation.response);
  }

  return await authController.register(event);
};

exports.login = async (event, context) => {
  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return ErrorHandler.addCorsHeaders({
      statusCode: 200,
      body: ''
    });
  }

  const validation = ValidationMiddleware.validateLogin(event);
  if (!validation.isValid) {
    return ErrorHandler.addCorsHeaders(validation.response);
  }

  return await authController.login(event);
};

exports.logout = async (event, context) => {
  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return ErrorHandler.addCorsHeaders({
      statusCode: 200,
      body: ''
    });
  }

  const validation = ValidationMiddleware.validateLogout(event);
  if (!validation.isValid) {
    return ErrorHandler.addCorsHeaders(validation.response);
  }

  return await authController.logout(event);
};

exports.validate = async (event, context) => {
  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return ErrorHandler.addCorsHeaders({
      statusCode: 200,
      body: ''
    });
  }

  const validation = ValidationMiddleware.validateToken(event);
  if (!validation.isValid) {
    return ErrorHandler.addCorsHeaders(validation.response);
  }

  return await authController.validate(event);
};

exports.refresh = async (event, context) => {
  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return ErrorHandler.addCorsHeaders({
      statusCode: 200,
      body: ''
    });
  }

  const validation = ValidationMiddleware.validateRefresh(event);
  if (!validation.isValid) {
    return ErrorHandler.addCorsHeaders(validation.response);
  }

  return await authController.refresh(event);
};