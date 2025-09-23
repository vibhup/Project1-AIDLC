const ResponseFormatter = require('../../api/ResponseFormatter');

describe('ResponseFormatter', () => {
  describe('success', () => {
    it('should format success response', () => {
      const data = { userId: '123', email: 'test@example.com' };
      const response = ResponseFormatter.success(data);

      expect(response.statusCode).toBe(200);
      expect(response.headers['Content-Type']).toBe('application/json');
      
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data).toEqual(data);
      expect(body.timestamp).toBeDefined();
    });

    it('should format success response with custom status code', () => {
      const data = { message: 'Updated' };
      const response = ResponseFormatter.success(data, 202);

      expect(response.statusCode).toBe(202);
    });
  });

  describe('created', () => {
    it('should format created response', () => {
      const data = { userId: '123' };
      const response = ResponseFormatter.created(data);

      expect(response.statusCode).toBe(201);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data).toEqual(data);
    });
  });

  describe('noContent', () => {
    it('should format no content response', () => {
      const response = ResponseFormatter.noContent();

      expect(response.statusCode).toBe(204);
      expect(response.body).toBe('');
    });
  });

  describe('error', () => {
    it('should format error response', () => {
      const error = new Error('Something went wrong');
      const response = ResponseFormatter.error(error, 400);

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(false);
      expect(body.error).toBe('Something went wrong');
    });

    it('should format error response with default status code', () => {
      const error = 'Error message';
      const response = ResponseFormatter.error(error);

      expect(response.statusCode).toBe(500);
    });
  });

  describe('validationError', () => {
    it('should format validation error response', () => {
      const response = ResponseFormatter.validationError('Invalid input');

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('Invalid input');
    });
  });

  describe('authenticationError', () => {
    it('should format authentication error response', () => {
      const response = ResponseFormatter.authenticationError();

      expect(response.statusCode).toBe(401);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('Authentication failed');
    });

    it('should format authentication error with custom message', () => {
      const response = ResponseFormatter.authenticationError('Invalid token');

      expect(response.statusCode).toBe(401);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('Invalid token');
    });
  });

  describe('notFound', () => {
    it('should format not found error response', () => {
      const response = ResponseFormatter.notFound();

      expect(response.statusCode).toBe(404);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('Resource not found');
    });
  });

  describe('serverError', () => {
    it('should format server error response', () => {
      const response = ResponseFormatter.serverError();

      expect(response.statusCode).toBe(500);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('Internal server error');
    });
  });
});