class User {
  constructor(id, email, passwordHash, createdAt = new Date()) {
    this.id = id;
    this.email = email;
    this.passwordHash = passwordHash;
    this.createdAt = createdAt;
  }
}

module.exports = User;