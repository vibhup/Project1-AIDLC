const ValidationService = require('../services/ValidationService');

class User {
  constructor(id, email, passwordHash, createdAt = new Date()) {
    ValidationService.validateUserId(id);
    ValidationService.validateEmail(email);
    
    this.id = id;
    this.email = email;
    this.passwordHash = passwordHash;
    this.createdAt = createdAt;
    this.isActive = true;
  }

  deactivate() {
    this.isActive = false;
  }

  activate() {
    this.isActive = true;
  }

  updateEmail(newEmail) {
    ValidationService.validateEmail(newEmail);
    this.email = newEmail;
  }
}

module.exports = User;