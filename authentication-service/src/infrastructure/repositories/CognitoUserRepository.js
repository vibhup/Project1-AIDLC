class CognitoUserRepository {
  constructor(cognitoService) {
    this.cognitoService = cognitoService;
  }

  async findByEmail(email) {
    try {
      const user = await this.cognitoService.getUser(email);
      return user;
    } catch (error) {
      return null;
    }
  }

  async save(user) {
    return await this.cognitoService.createUser(user.email, user.passwordHash);
  }
}

module.exports = CognitoUserRepository;