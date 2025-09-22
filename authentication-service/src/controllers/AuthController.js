const AuthUseCase = require('../usecases/AuthUseCase');

class AuthController {
  constructor() {
    this.authUseCase = new AuthUseCase();
  }

  async register(event) {
    try {
      const { email, password } = JSON.parse(event.body);
      const result = await this.authUseCase.register(email, password);
      return {
        statusCode: 201,
        body: JSON.stringify(result)
      };
    } catch (error) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: error.message })
      };
    }
  }

  async login(event) {
    try {
      const { email, password } = JSON.parse(event.body);
      const result = await this.authUseCase.login(email, password);
      return {
        statusCode: 200,
        body: JSON.stringify(result)
      };
    } catch (error) {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: error.message })
      };
    }
  }

  async logout(event) {
    try {
      const { sessionId } = JSON.parse(event.body);
      await this.authUseCase.logout(sessionId);
      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Logged out successfully' })
      };
    } catch (error) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: error.message })
      };
    }
  }

  async validate(event) {
    try {
      const { sessionId } = event.queryStringParameters;
      const result = await this.authUseCase.validateSession(sessionId);
      return {
        statusCode: 200,
        body: JSON.stringify(result)
      };
    } catch (error) {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: error.message })
      };
    }
  }
}

module.exports = AuthController;