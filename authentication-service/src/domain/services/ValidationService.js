class ValidationService {
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }
  }

  static validatePassword(password) {
    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      throw new Error('Password must contain at least one uppercase letter, one lowercase letter, and one number');
    }
  }

  static validateUserId(userId) {
    if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
      throw new Error('Invalid user ID');
    }
  }

  static validateSessionData(sessionData) {
    if (!sessionData || !sessionData.userId || !sessionData.accessToken) {
      throw new Error('Invalid session data');
    }
  }

  static validateTokenData(tokenData) {
    if (!tokenData || !tokenData.value || !tokenData.type || !tokenData.expiresAt) {
      throw new Error('Invalid token data');
    }
  }
}

module.exports = ValidationService;