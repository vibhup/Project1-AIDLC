const ResponseFormatter = require('../ResponseFormatter');

class ValidationMiddleware {
  static validateRegistration(event) {
    try {
      const body = JSON.parse(event.body);
      
      if (!body.email) {
        throw new Error('Email is required');
      }
      
      if (!body.password) {
        throw new Error('Password is required');
      }
      
      return { isValid: true };
    } catch (error) {
      return {
        isValid: false,
        response: ResponseFormatter.validationError(error.message)
      };
    }
  }

  static validateLogin(event) {
    try {
      const body = JSON.parse(event.body);
      
      if (!body.email) {
        throw new Error('Email is required');
      }
      
      if (!body.password) {
        throw new Error('Password is required');
      }
      
      return { isValid: true };
    } catch (error) {
      return {
        isValid: false,
        response: ResponseFormatter.validationError(error.message)
      };
    }
  }

  static validateLogout(event) {
    try {
      if (!event.pathParameters?.sessionId) {
        throw new Error('Session ID is required');
      }
      
      return { isValid: true };
    } catch (error) {
      return {
        isValid: false,
        response: ResponseFormatter.validationError(error.message)
      };
    }
  }

  static validateToken(event) {
    try {
      const authHeader = event.headers?.Authorization || event.headers?.authorization;
      
      if (!authHeader) {
        throw new Error('Authorization header is required');
      }
      
      if (!authHeader.startsWith('Bearer ')) {
        throw new Error('Authorization header must start with Bearer');
      }
      
      const token = authHeader.substring(7);
      if (!token) {
        throw new Error('Token is required');
      }
      
      return { isValid: true, token };
    } catch (error) {
      return {
        isValid: false,
        response: ResponseFormatter.authenticationError(error.message)
      };
    }
  }

  static validateRefresh(event) {
    try {
      const body = JSON.parse(event.body);
      
      if (!body.sessionId) {
        throw new Error('Session ID is required');
      }
      
      if (!body.refreshToken) {
        throw new Error('Refresh token is required');
      }
      
      return { isValid: true };
    } catch (error) {
      return {
        isValid: false,
        response: ResponseFormatter.validationError(error.message)
      };
    }
  }

  static validateJsonBody(event) {
    try {
      if (!event.body) {
        throw new Error('Request body is required');
      }
      
      JSON.parse(event.body);
      return { isValid: true };
    } catch (error) {
      return {
        isValid: false,
        response: ResponseFormatter.validationError('Invalid JSON in request body')
      };
    }
  }
}

module.exports = ValidationMiddleware;