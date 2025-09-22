const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const User = require('../domain/entities/User');

class RegisterUser {
  constructor(userRepository, cognitoService) {
    this.userRepository = userRepository;
    this.cognitoService = cognitoService;
  }

  async execute(email, password) {
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const userId = uuidv4();
    
    const user = new User(userId, email, passwordHash);
    await this.cognitoService.createUser(email, password);
    await this.userRepository.save(user);
    
    return { userId, email };
  }
}

module.exports = RegisterUser;