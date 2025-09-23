class SessionRepository {
  constructor(logger) {
    this.logger = logger;
    this.sessions = new Map(); // In-memory storage for simplicity
  }

  async save(session) {
    try {
      this.logger.info('Saving session', { sessionId: session.id, userId: session.userId });
      
      const sessionData = {
        id: session.id,
        userId: session.userId,
        accessToken: session.accessToken,
        refreshToken: session.refreshToken,
        expiresAt: session.expiresAt,
        createdAt: session.createdAt,
        lastAccessedAt: session.lastAccessedAt,
        isActive: session.isActive
      };
      
      this.sessions.set(session.id, sessionData);
      this.logger.info('Session saved successfully', { sessionId: session.id });
      
      return sessionData;
    } catch (error) {
      this.logger.error('Session save failed', { sessionId: session.id, error: error.message });
      throw error;
    }
  }

  async findById(sessionId) {
    try {
      const sessionData = this.sessions.get(sessionId);
      
      if (!sessionData) {
        this.logger.debug('Session not found', { sessionId });
        return null;
      }
      
      this.logger.debug('Session found', { sessionId });
      return sessionData;
    } catch (error) {
      this.logger.error('Session find failed', { sessionId, error: error.message });
      throw error;
    }
  }

  async findByUserId(userId) {
    try {
      const userSessions = Array.from(this.sessions.values())
        .filter(session => session.userId === userId && session.isActive);
      
      this.logger.debug('Found user sessions', { userId, count: userSessions.length });
      return userSessions;
    } catch (error) {
      this.logger.error('Find user sessions failed', { userId, error: error.message });
      throw error;
    }
  }

  async update(sessionId, updates) {
    try {
      const existingSession = this.sessions.get(sessionId);
      
      if (!existingSession) {
        this.logger.warn('Session not found for update', { sessionId });
        return null;
      }
      
      const updatedSession = { ...existingSession, ...updates };
      this.sessions.set(sessionId, updatedSession);
      
      this.logger.info('Session updated successfully', { sessionId });
      return updatedSession;
    } catch (error) {
      this.logger.error('Session update failed', { sessionId, error: error.message });
      throw error;
    }
  }

  async delete(sessionId) {
    try {
      const deleted = this.sessions.delete(sessionId);
      
      if (deleted) {
        this.logger.info('Session deleted successfully', { sessionId });
      } else {
        this.logger.warn('Session not found for deletion', { sessionId });
      }
      
      return deleted;
    } catch (error) {
      this.logger.error('Session delete failed', { sessionId, error: error.message });
      throw error;
    }
  }

  async deleteByUserId(userId) {
    try {
      let deletedCount = 0;
      
      for (const [sessionId, session] of this.sessions.entries()) {
        if (session.userId === userId) {
          this.sessions.delete(sessionId);
          deletedCount++;
        }
      }
      
      this.logger.info('User sessions deleted', { userId, deletedCount });
      return deletedCount;
    } catch (error) {
      this.logger.error('Delete user sessions failed', { userId, error: error.message });
      throw error;
    }
  }

  async cleanup() {
    try {
      const now = new Date();
      let cleanedCount = 0;
      
      for (const [sessionId, session] of this.sessions.entries()) {
        if (new Date(session.expiresAt) < now) {
          this.sessions.delete(sessionId);
          cleanedCount++;
        }
      }
      
      this.logger.info('Session cleanup completed', { cleanedCount });
      return cleanedCount;
    } catch (error) {
      this.logger.error('Session cleanup failed', { error: error.message });
      throw error;
    }
  }

  async getActiveSessionCount() {
    try {
      const activeCount = Array.from(this.sessions.values())
        .filter(session => session.isActive && new Date(session.expiresAt) > new Date())
        .length;
      
      return activeCount;
    } catch (error) {
      this.logger.error('Get active session count failed', { error: error.message });
      throw error;
    }
  }
}

module.exports = SessionRepository;