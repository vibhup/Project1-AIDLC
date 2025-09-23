const { v4: uuidv4 } = require('uuid');
const Session = require('../domain/entities/Session');
const ValidationService = require('../domain/services/ValidationService');

class SessionManagementUseCase {
  constructor(sessionRepository, tokenValidator) {
    this.sessionRepository = sessionRepository;
    this.tokenValidator = tokenValidator;
  }

  async createSession(userId, tokens) {
    ValidationService.validateUserId(userId);
    
    const sessionId = uuidv4();
    const expiresAt = new Date(Date.now() + (24 * 60 * 60 * 1000)); // 24 hours
    
    const session = new Session(
      sessionId,
      userId,
      tokens.AccessToken,
      tokens.RefreshToken,
      expiresAt
    );

    await this.sessionRepository.save(session);
    return sessionId;
  }

  async getSession(sessionId) {
    if (!sessionId) {
      throw new Error('Session ID is required');
    }

    const session = await this.sessionRepository.findById(sessionId);
    if (!session || !session.isValid()) {
      throw new Error('Invalid or expired session');
    }

    return session;
  }

  async terminateSession(sessionId) {
    const session = await this.getSession(sessionId);
    session.deactivate();
    await this.sessionRepository.update(session);
    return true;
  }

  async refreshSession(sessionId, refreshToken) {
    const session = await this.getSession(sessionId);
    
    if (session.refreshToken !== refreshToken) {
      throw new Error('Invalid refresh token');
    }

    // Extend session expiration
    session.expiresAt = new Date(Date.now() + (24 * 60 * 60 * 1000));
    await this.sessionRepository.update(session);
    
    return session;
  }

  async cleanupExpiredSessions() {
    return await this.sessionRepository.deleteExpired();
  }
}

module.exports = SessionManagementUseCase;