const AuthController = require('../../controllers/AuthController');

describe('AuthController', () => {
  let controller;
  let mockDependencies;

  beforeEach(() => {
    mockDependencies = {
      userRepository: {
        findByEmail: jest.fn(),
        save: jest.fn()
      },
      cognitoService: {
        createUser: jest.fn(),
        authenticateUser: jest.fn()
      },
      sessionService: {
        createSession: jest.fn()
      },
      sessionRepository: {
        save: jest.fn(),
        findById: jest.fn(),
        update: jest.fn(),
        findByAccessToken: jest.fn()
      },
      tokenValidator: {
        validateToken: jest.fn()
      }
    };
    controller = new AuthController(mockDependencies);
  });

  describe('register', () => {
    it('should register user successfully', async () => {
      const event = {
        body: JSON.stringify({ email: 'test@example.com', password: 'Password123' })
      };

      const response = await controller.register(event);

      expect(response.statusCode).toBe(201);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data.message).toBe('User registered successfully');
    });

    it('should handle registration errors', async () => {
      const event = {
        body: JSON.stringify({ email: 'invalid-email', password: 'Password123' })
      };

      const response = await controller.register(event);

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('ValidationError');
    });
  });

  describe('login', () => {
    it('should login user successfully', async () => {
      const event = {
        body: JSON.stringify({ email: 'test@example.com', password: 'Password123' })
      };

      const response = await controller.login(event);

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data.message).toBe('Authentication successful');
    });

    it('should handle login errors', async () => {
      const event = {
        body: JSON.stringify({ email: 'invalid-email', password: 'Password123' })
      };

      const response = await controller.login(event);

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.error).toBe('ValidationError');
    });
  });

  describe('logout', () => {
    it('should logout user successfully', async () => {
      const event = {
        pathParameters: { sessionId: 'session123' }
      };

      const response = await controller.logout(event);

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data.message).toBe('Logout successful');
    });

    it('should handle missing session ID', async () => {
      const event = { pathParameters: {} };

      const response = await controller.logout(event);

      expect(response.statusCode).toBe(400);
    });
  });

  describe('validate', () => {
    it('should validate token successfully', async () => {
      const event = {
        headers: { Authorization: 'Bearer valid-token' }
      };

      const response = await controller.validate(event);

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data.isValid).toBe(true);
    });

    it('should handle missing authorization header', async () => {
      const event = { headers: {} };

      const response = await controller.validate(event);

      expect(response.statusCode).toBe(400);
    });

    it('should handle invalid token format', async () => {
      const event = {
        headers: { Authorization: 'Invalid token' }
      };

      const response = await controller.validate(event);

      expect(response.statusCode).toBe(400);
    });
  });

  describe('refresh', () => {
    it('should refresh session successfully', async () => {
      const event = {
        body: JSON.stringify({ sessionId: 'session123', refreshToken: 'refresh123' })
      };

      const response = await controller.refresh(event);

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data.message).toBe('Session refreshed successfully');
    });

    it('should handle missing refresh data', async () => {
      const event = {
        body: JSON.stringify({ sessionId: 'session123' })
      };

      const response = await controller.refresh(event);

      expect(response.statusCode).toBe(400);
    });
  });
});