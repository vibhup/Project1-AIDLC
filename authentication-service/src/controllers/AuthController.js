const ResponseFormatter = require('../api/ResponseFormatter');
const ErrorHandler = require('../api/ErrorHandler');
const UserRegistrationUseCase = require('../usecases/RegisterUser');
const AuthenticationUseCase = require('../usecases/LoginUser');
const SessionManagementUseCase = require('../usecases/SessionManagementUseCase');
const TokenValidationUseCase = require('../usecases/TokenValidationUseCase');

class AuthController {
  constructor(dependencies) {
    this.userRegistrationUseCase = new UserRegistrationUseCase(
      dependencies.userRepository,
      dependencies.cognitoService
    );
    this.authenticationUseCase = new AuthenticationUseCase(
      dependencies.userRepository,
      dependencies.cognitoService,
      dependencies.sessionService
    );
    this.sessionManagementUseCase = new SessionManagementUseCase(
      dependencies.sessionRepository,
      dependencies.tokenValidator
    );
    this.tokenValidationUseCase = new TokenValidationUseCase(
      dependencies.tokenValidator,
      dependencies.sessionRepository
    );
  }

  async register(event) {
    try {
      const { email, password } = JSON.parse(event.body);
      
      const result = await this.userRegistrationUseCase.execute(email, password);
      
      return ErrorHandler.addCorsHeaders(
        ResponseFormatter.created({
          userId: result.userId,
          email: result.email,
          message: 'User registered successfully'
        })
      );
    } catch (error) {
      return ErrorHandler.addCorsHeaders(ErrorHandler.handle(error));
    }
  }

  async login(event) {
    try {
      const { email, password } = JSON.parse(event.body);
      
      const result = await this.authenticationUseCase.execute(email, password);
      
      return ErrorHandler.addCorsHeaders(
        ResponseFormatter.success({
          sessionId: result.sessionId,
          accessToken: result.accessToken,
          refreshToken: result.refreshToken,
          userId: result.userId,
          message: 'Authentication successful'
        })
      );
    } catch (error) {
      return ErrorHandler.addCorsHeaders(ErrorHandler.handle(error));
    }
  }

  async logout(event) {
    try {
      const sessionId = event.pathParameters?.sessionId;
      if (!sessionId) {
        throw new Error('Session ID is required');
      }
      
      await this.sessionManagementUseCase.terminateSession(sessionId);
      
      return ErrorHandler.addCorsHeaders(
        ResponseFormatter.success({
          message: 'Logout successful'
        })
      );
    } catch (error) {
      return ErrorHandler.addCorsHeaders(ErrorHandler.handle(error));
    }
  }

  async validate(event) {
    try {
      const authHeader = event.headers?.Authorization || event.headers?.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new Error('Authorization header is required');
      }
      
      const accessToken = authHeader.substring(7);
      const result = await this.tokenValidationUseCase.validateAccessToken(accessToken);
      
      if (!result.isValid) {
        throw new Error(result.error || 'Invalid token');
      }
      
      return ErrorHandler.addCorsHeaders(
        ResponseFormatter.success({
          isValid: true,
          userId: result.userId,
          sessionId: result.sessionId,
          expiresAt: result.expiresAt
        })
      );
    } catch (error) {
      return ErrorHandler.addCorsHeaders(ErrorHandler.handle(error));
    }
  }

  async refresh(event) {
    try {
      const { sessionId, refreshToken } = JSON.parse(event.body);
      
      const session = await this.sessionManagementUseCase.refreshSession(sessionId, refreshToken);
      
      return ErrorHandler.addCorsHeaders(
        ResponseFormatter.success({
          sessionId: session.id,
          expiresAt: session.expiresAt,
          message: 'Session refreshed successfully'
        })
      );
    } catch (error) {
      return ErrorHandler.addCorsHeaders(ErrorHandler.handle(error));
    }
  }
}

module.exports = AuthController;