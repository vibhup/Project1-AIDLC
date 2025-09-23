class UserRepository {
  constructor(logger) {
    this.logger = logger;
    this.users = new Map(); // In-memory storage for minimal user data
  }

  async save(user) {
    try {
      this.logger.info('Saving user data', { userId: user.id, email: user.email });
      
      const userData = {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastLoginAt: user.lastLoginAt,
        loginCount: user.loginCount || 0,
        isActive: user.isActive !== undefined ? user.isActive : true
      };
      
      this.users.set(user.id, userData);
      this.logger.info('User data saved successfully', { userId: user.id });
      
      return userData;
    } catch (error) {
      this.logger.error('User save failed', { userId: user.id, error: error.message });
      throw error;
    }
  }

  async findById(userId) {
    try {
      const userData = this.users.get(userId);
      
      if (!userData) {
        this.logger.debug('User not found', { userId });
        return null;
      }
      
      this.logger.debug('User found', { userId });
      return userData;
    } catch (error) {
      this.logger.error('User find failed', { userId, error: error.message });
      throw error;
    }
  }

  async findByEmail(email) {
    try {
      const userData = Array.from(this.users.values())
        .find(user => user.email === email);
      
      if (!userData) {
        this.logger.debug('User not found by email', { email });
        return null;
      }
      
      this.logger.debug('User found by email', { email, userId: userData.id });
      return userData;
    } catch (error) {
      this.logger.error('User find by email failed', { email, error: error.message });
      throw error;
    }
  }

  async update(userId, updates) {
    try {
      const existingUser = this.users.get(userId);
      
      if (!existingUser) {
        this.logger.warn('User not found for update', { userId });
        return null;
      }
      
      const updatedUser = {
        ...existingUser,
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      this.users.set(userId, updatedUser);
      this.logger.info('User updated successfully', { userId });
      
      return updatedUser;
    } catch (error) {
      this.logger.error('User update failed', { userId, error: error.message });
      throw error;
    }
  }

  async updateLastLogin(userId) {
    try {
      const existingUser = this.users.get(userId);
      
      if (!existingUser) {
        this.logger.warn('User not found for login update', { userId });
        return null;
      }
      
      const updatedUser = {
        ...existingUser,
        lastLoginAt: new Date().toISOString(),
        loginCount: (existingUser.loginCount || 0) + 1,
        updatedAt: new Date().toISOString()
      };
      
      this.users.set(userId, updatedUser);
      this.logger.info('User login updated', { userId, loginCount: updatedUser.loginCount });
      
      return updatedUser;
    } catch (error) {
      this.logger.error('User login update failed', { userId, error: error.message });
      throw error;
    }
  }

  async delete(userId) {
    try {
      const deleted = this.users.delete(userId);
      
      if (deleted) {
        this.logger.info('User deleted successfully', { userId });
      } else {
        this.logger.warn('User not found for deletion', { userId });
      }
      
      return deleted;
    } catch (error) {
      this.logger.error('User delete failed', { userId, error: error.message });
      throw error;
    }
  }

  async findAll(options = {}) {
    try {
      let users = Array.from(this.users.values());
      
      if (options.isActive !== undefined) {
        users = users.filter(user => user.isActive === options.isActive);
      }
      
      if (options.limit) {
        users = users.slice(0, options.limit);
      }
      
      this.logger.debug('Found users', { count: users.length });
      return users;
    } catch (error) {
      this.logger.error('Find all users failed', { error: error.message });
      throw error;
    }
  }

  async getUserStats() {
    try {
      const allUsers = Array.from(this.users.values());
      
      const stats = {
        totalUsers: allUsers.length,
        activeUsers: allUsers.filter(user => user.isActive).length,
        inactiveUsers: allUsers.filter(user => !user.isActive).length,
        usersWithLogins: allUsers.filter(user => user.loginCount > 0).length,
        averageLoginCount: allUsers.reduce((sum, user) => sum + (user.loginCount || 0), 0) / allUsers.length || 0
      };
      
      this.logger.debug('User stats calculated', stats);
      return stats;
    } catch (error) {
      this.logger.error('Get user stats failed', { error: error.message });
      throw error;
    }
  }
}

module.exports = UserRepository;