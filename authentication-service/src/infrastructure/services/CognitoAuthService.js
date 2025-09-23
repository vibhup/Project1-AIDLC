const AWS = require('aws-sdk');

class CognitoAuthService {
  constructor(configurationService, logger) {
    this.cognito = new AWS.CognitoIdentityServiceProvider();
    this.config = configurationService;
    this.logger = logger;
    this.userPoolId = this.config.get('USER_POOL_ID');
    this.clientId = this.config.get('USER_POOL_CLIENT_ID');
  }

  async registerUser(email, password, attributes = {}) {
    try {
      this.logger.info('Registering user', { email });
      
      const params = {
        UserPoolId: this.userPoolId,
        Username: email,
        TemporaryPassword: password,
        MessageAction: 'SUPPRESS',
        UserAttributes: Object.entries(attributes).map(([key, value]) => ({
          Name: key,
          Value: value
        }))
      };
      
      const result = await this.cognito.adminCreateUser(params).promise();
      this.logger.info('User registered successfully', { email, userId: result.User.Username });
      
      return {
        userId: result.User.Username,
        email: email,
        status: result.User.UserStatus,
        created: result.User.UserCreateDate
      };
    } catch (error) {
      this.logger.error('User registration failed', { email, error: error.message });
      throw error;
    }
  }

  async authenticateUser(email, password) {
    try {
      this.logger.info('Authenticating user', { email });
      
      const params = {
        AuthFlow: 'ADMIN_NO_SRP_AUTH',
        UserPoolId: this.userPoolId,
        ClientId: this.clientId,
        AuthParameters: {
          USERNAME: email,
          PASSWORD: password
        }
      };
      
      const result = await this.cognito.adminInitiateAuth(params).promise();
      this.logger.info('User authenticated successfully', { email });
      
      return {
        accessToken: result.AuthenticationResult.AccessToken,
        idToken: result.AuthenticationResult.IdToken,
        refreshToken: result.AuthenticationResult.RefreshToken,
        expiresIn: result.AuthenticationResult.ExpiresIn
      };
    } catch (error) {
      this.logger.error('User authentication failed', { email, error: error.message });
      throw error;
    }
  }

  async refreshToken(refreshToken) {
    try {
      this.logger.info('Refreshing token');
      
      const params = {
        AuthFlow: 'REFRESH_TOKEN_AUTH',
        UserPoolId: this.userPoolId,
        ClientId: this.clientId,
        AuthParameters: {
          REFRESH_TOKEN: refreshToken
        }
      };
      
      const result = await this.cognito.adminInitiateAuth(params).promise();
      this.logger.info('Token refreshed successfully');
      
      return {
        accessToken: result.AuthenticationResult.AccessToken,
        idToken: result.AuthenticationResult.IdToken,
        expiresIn: result.AuthenticationResult.ExpiresIn
      };
    } catch (error) {
      this.logger.error('Token refresh failed', { error: error.message });
      throw error;
    }
  }

  async getUserByEmail(email) {
    try {
      const params = {
        UserPoolId: this.userPoolId,
        Username: email
      };
      
      const result = await this.cognito.adminGetUser(params).promise();
      
      return {
        userId: result.Username,
        email: email,
        status: result.UserStatus,
        attributes: result.UserAttributes.reduce((acc, attr) => {
          acc[attr.Name] = attr.Value;
          return acc;
        }, {})
      };
    } catch (error) {
      if (error.code === 'UserNotFoundException') {
        return null;
      }
      this.logger.error('Get user failed', { email, error: error.message });
      throw error;
    }
  }

  async signOutUser(accessToken) {
    try {
      this.logger.info('Signing out user');
      
      const params = {
        AccessToken: accessToken
      };
      
      await this.cognito.globalSignOut(params).promise();
      this.logger.info('User signed out successfully');
      
      return true;
    } catch (error) {
      this.logger.error('Sign out failed', { error: error.message });
      throw error;
    }
  }
}

module.exports = CognitoAuthService;