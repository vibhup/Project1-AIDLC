const authHandlers = require('../../handlers/auth');

describe('Auth Handlers', () => {
  describe('register', () => {
    it('should handle OPTIONS request', async () => {
      const event = { httpMethod: 'OPTIONS' };
      const response = await authHandlers.register(event);

      expect(response.statusCode).toBe(200);
      expect(response.headers['Access-Control-Allow-Origin']).toBe('*');
    });

    it('should handle valid registration', async () => {
      const event = {
        httpMethod: 'POST',
        body: JSON.stringify({ email: 'test@example.com', password: 'Password123' })
      };

      const response = await authHandlers.register(event);

      expect(response.statusCode).toBe(201);
      expect(response.headers['Access-Control-Allow-Origin']).toBe('*');
    });

    it('should handle invalid registration data', async () => {
      const event = {
        httpMethod: 'POST',
        body: JSON.stringify({ email: 'invalid-email' })
      };

      const response = await authHandlers.register(event);

      expect(response.statusCode).toBe(400);
    });
  });

  describe('login', () => {
    it('should handle OPTIONS request', async () => {
      const event = { httpMethod: 'OPTIONS' };
      const response = await authHandlers.login(event);

      expect(response.statusCode).toBe(200);
    });

    it('should handle valid login', async () => {
      const event = {
        httpMethod: 'POST',
        body: JSON.stringify({ email: 'test@example.com', password: 'Password123' })
      };

      const response = await authHandlers.login(event);

      expect(response.statusCode).toBe(200);
    });
  });

  describe('logout', () => {
    it('should handle OPTIONS request', async () => {
      const event = { httpMethod: 'OPTIONS' };
      const response = await authHandlers.logout(event);

      expect(response.statusCode).toBe(200);
    });

    it('should handle valid logout', async () => {
      const event = {
        httpMethod: 'POST',
        pathParameters: { sessionId: 'session123' }
      };

      const response = await authHandlers.logout(event);

      expect(response.statusCode).toBe(200);
    });
  });

  describe('validate', () => {
    it('should handle OPTIONS request', async () => {
      const event = { httpMethod: 'OPTIONS' };
      const response = await authHandlers.validate(event);

      expect(response.statusCode).toBe(200);
    });

    it('should handle valid token validation', async () => {
      const event = {
        httpMethod: 'GET',
        headers: { Authorization: 'Bearer valid-token' }
      };

      const response = await authHandlers.validate(event);

      expect(response.statusCode).toBe(200);
    });
  });

  describe('refresh', () => {
    it('should handle OPTIONS request', async () => {
      const event = { httpMethod: 'OPTIONS' };
      const response = await authHandlers.refresh(event);

      expect(response.statusCode).toBe(200);
    });

    it('should handle valid refresh', async () => {
      const event = {
        httpMethod: 'POST',
        body: JSON.stringify({ sessionId: 'session123', refreshToken: 'refresh123' })
      };

      const response = await authHandlers.refresh(event);

      expect(response.statusCode).toBe(200);
    });
  });
});