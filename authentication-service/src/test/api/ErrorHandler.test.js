const ErrorHandler = require('../../api/ErrorHandler');

describe('ErrorHandler', () => {
  describe('handle', () => {
    it('should handle validation errors', () => {
      const error = new Error('Invalid email format');
      const response = ErrorHandler.handle(error);

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('ValidationError');
      expect(body.message).toBe('Invalid email format');
    });

    it('should handle authentication errors', () => {
      const error = new Error('Invalid credentials');
      const response = ErrorHandler.handle(error);

      expect(response.statusCode).toBe(401);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('AuthenticationError');
      expect(body.message).toBe('Authentication failed');
    });

    it('should handle not found errors', () => {
      const error = new Error('User not found');
      const response = ErrorHandler.handle(error);

      expect(response.statusCode).toBe(404);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('NotFoundError');
    });

    it('should handle AWS service errors', () => {
      const error = { code: 'AWSError', message: 'Service unavailable' };
      const response = ErrorHandler.handle(error);

      expect(response.statusCode).toBe(503);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('ServiceError');
    });

    it('should handle generic server errors', () => {
      const error = new Error('Unexpected error');
      const response = ErrorHandler.handle(error);

      expect(response.statusCode).toBe(500);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('InternalServerError');
    });
  });

  describe('addCorsHeaders', () => {
    it('should add CORS headers to response', () => {
      const response = { statusCode: 200, body: '{}' };
      const corsResponse = ErrorHandler.addCorsHeaders(response);

      expect(corsResponse.headers['Content-Type']).toBe('application/json');
      expect(corsResponse.headers['Access-Control-Allow-Origin']).toBe('*');
      expect(corsResponse.headers['Access-Control-Allow-Headers']).toBe('Content-Type,Authorization');
      expect(corsResponse.headers['Access-Control-Allow-Methods']).toBe('GET,POST,PUT,DELETE,OPTIONS');
    });
  });
});