const ValidationService = require('../domain/services/ValidationService');

class TokenValidationUseCase {
  constructor(tokenValidator, sessionRepository) {
    this.tokenValidator = tokenValidator;
    this.sessionRepository = sessionRepository;
  }

  async validateAccessToken(accessToken) {
    if (!accessToken) {
      throw new Error('Access token is required');
    }

    try {
      // Validate token format and signature
      const tokenData = await this.tokenValidator.validateToken(accessToken);
      
      // Check if session exists and is active
      const session = await this.sessionRepository.findByAccessToken(accessToken);
      if (!session || !session.isValid()) {
        throw new Error('Invalid or expired session');
      }

      return {
        isValid: true,
        userId: tokenData.sub,
        sessionId: session.id,
        expiresAt: session.expiresAt
      };
    } catch (error) {
      return {
        isValid: false,
        error: error.message
      };
    }
  }

  async validateRefreshToken(refreshToken, sessionId) {
    if (!refreshToken || !sessionId) {
      throw new Error('Refresh token and session ID are required');
    }

    try {
      const session = await this.sessionRepository.findById(sessionId);
      if (!session || session.refreshToken !== refreshToken) {
        throw new Error('Invalid refresh token');
      }

      if (!session.isValid()) {
        throw new Error('Session has expired');
      }

      return {
        isValid: true,
        userId: session.userId,
        sessionId: session.id
      };
    } catch (error) {
      return {
        isValid: false,
        error: error.message
      };
    }
  }

  async revokeToken(accessToken) {
    const session = await this.sessionRepository.findByAccessToken(accessToken);
    if (session) {
      session.deactivate();
      await this.sessionRepository.update(session);
    }
    return true;
  }
}

module.exports = TokenValidationUseCase;