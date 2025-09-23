const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const User = require('../domain/entities/User');
const ValidationService = require('../domain/services/ValidationService');

class UserRegistrationUseCase {
  constructor(userRepository, cognitoService) {
    this.userRepository = userRepository;
    this.cognitoService = cognitoService;
  }

  async execute(email, password) {
    // Validate input
    ValidationService.validateEmail(email);
    ValidationService.validatePassword(password);

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Create user in Cognito first
    await this.cognitoService.createUser(email, password);

    // Create local user record
    const passwordHash = await bcrypt.hash(password, 10);
    const userId = uuidv4();
    
    const user = new User(userId, email, passwordHash);
    await this.userRepository.save(user);
    
    return { userId, email, createdAt: user.createdAt };
  }
}

module.exports = UserRegistrationUseCase;