const UserRepository = require('../../../infrastructure/repositories/UserRepository');

describe('UserRepository', () => {
  let userRepository;
  let mockLogger;

  beforeEach(() => {
    mockLogger = {
      info: jest.fn(),
      error: jest.fn(),
      debug: jest.fn(),
      warn: jest.fn()
    };

    userRepository = new UserRepository(mockLogger);
  });

  describe('save', () => {
    it('should save user successfully', async () => {
      const user = {
        id: 'user-123',
        email: 'test@example.com',
        loginCount: 0,
        isActive: true
      };

      const result = await userRepository.save(user);

      expect(result.id).toBe('user-123');
      expect(result.email).toBe('test@example.com');
      expect(result.createdAt).toBeDefined();
    });
  });

  describe('findById', () => {
    it('should find user by id', async () => {
      const user = { id: 'user-123', email: 'test@example.com' };
      await userRepository.save(user);

      const result = await userRepository.findById('user-123');

      expect(result.id).toBe('user-123');
      expect(result.email).toBe('test@example.com');
    });

    it('should return null for non-existent user', async () => {
      const result = await userRepository.findById('non-existent');

      expect(result).toBeNull();
    });
  });

  describe('findByEmail', () => {
    it('should find user by email', async () => {
      const user = { id: 'user-123', email: 'test@example.com' };
      await userRepository.save(user);

      const result = await userRepository.findByEmail('test@example.com');

      expect(result.id).toBe('user-123');
      expect(result.email).toBe('test@example.com');
    });
  });

  describe('updateLastLogin', () => {
    it('should update last login successfully', async () => {
      const user = { id: 'user-123', email: 'test@example.com', loginCount: 0 };
      await userRepository.save(user);

      const result = await userRepository.updateLastLogin('user-123');

      expect(result.loginCount).toBe(1);
      expect(result.lastLoginAt).toBeDefined();
    });

    it('should return null for non-existent user', async () => {
      const result = await userRepository.updateLastLogin('non-existent');

      expect(result).toBeNull();
    });
  });

  describe('getUserStats', () => {
    it('should calculate user statistics', async () => {
      await userRepository.save({ id: 'user-1', email: 'user1@example.com', isActive: true, loginCount: 5 });
      await userRepository.save({ id: 'user-2', email: 'user2@example.com', isActive: false, loginCount: 0 });
      await userRepository.save({ id: 'user-3', email: 'user3@example.com', isActive: true, loginCount: 3 });

      const stats = await userRepository.getUserStats();

      expect(stats.totalUsers).toBe(3);
      expect(stats.activeUsers).toBe(2);
      expect(stats.inactiveUsers).toBe(1);
      expect(stats.usersWithLogins).toBe(2);
    });
  });
});