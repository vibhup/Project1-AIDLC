class Token {
  constructor(value, type, expiresAt, userId, createdAt = new Date()) {
    this.value = value;
    this.type = type; // 'access' or 'refresh'
    this.expiresAt = expiresAt;
    this.userId = userId;
    this.createdAt = createdAt;
    this.isRevoked = false;
  }

  isExpired() {
    return new Date() > this.expiresAt;
  }

  revoke() {
    this.isRevoked = true;
  }

  isValid() {
    return !this.isRevoked && !this.isExpired();
  }

  getRemainingTime() {
    return Math.max(0, this.expiresAt.getTime() - new Date().getTime());
  }
}

module.exports = Token;