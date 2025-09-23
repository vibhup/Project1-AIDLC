const bcrypt = require('bcrypt');
const ValidationService = require('../domain/services/ValidationService');

class AuthenticationUseCase {
  constructor(userRepository, cognitoService, sessionService) {
    this.userRepository = userRepository;
    this.cognitoService = cognitoService;
    this.sessionService = sessionService;
  }

  async execute(email, password) {
    // Validate input
    ValidationService.validateEmail(email);
    if (!password) {
      throw new Error('Password is required');
    }

    // Find user
    const user = await this.userRepository.findByEmail(email);
    if (!user || !user.isActive) {
      throw new Error('Invalid credentials');
    }

    // Authenticate with Cognito
    const tokens = await this.cognitoService.authenticateUser(email, password);
    
    // Create session
    const sessionId = await this.sessionService.createSession(user.id, tokens);
    
    return { 
      sessionId, 
      accessToken: tokens.AccessToken,
      refreshToken: tokens.RefreshToken,
      userId: user.id 
    };
  }
}

module.exports = AuthenticationUseCase;