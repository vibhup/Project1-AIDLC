const bcrypt = require('bcrypt');

class LoginUser {
  constructor(userRepository, cognitoService, sessionService) {
    this.userRepository = userRepository;
    this.cognitoService = cognitoService;
    this.sessionService = sessionService;
  }

  async execute(email, password) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    const tokens = await this.cognitoService.authenticateUser(email, password);
    const sessionId = await this.sessionService.createSession(user.id, tokens);
    
    return { sessionId, accessToken: tokens.AccessToken };
  }
}

module.exports = LoginUser;