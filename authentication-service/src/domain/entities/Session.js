class Session {
  constructor(id, userId, accessToken, refreshToken, expiresAt, createdAt = new Date()) {
    this.id = id;
    this.userId = userId;
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.expiresAt = expiresAt;
    this.createdAt = createdAt;
    this.isActive = true;
  }

  isExpired() {
    return new Date() > this.expiresAt;
  }

  deactivate() {
    this.isActive = false;
  }

  isValid() {
    return this.isActive && !this.isExpired();
  }
}

module.exports = Session;