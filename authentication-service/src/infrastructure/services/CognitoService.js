const AWS = require('aws-sdk');

class CognitoService {
  constructor() {
    this.cognito = new AWS.CognitoIdentityServiceProvider();
    this.userPoolId = process.env.USER_POOL_ID;
    this.clientId = process.env.USER_POOL_CLIENT_ID;
  }

  async createUser(email, password) {
    const params = {
      UserPoolId: this.userPoolId,
      Username: email,
      TemporaryPassword: password,
      MessageAction: 'SUPPRESS'
    };
    
    return await this.cognito.adminCreateUser(params).promise();
  }

  async authenticateUser(email, password) {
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
    return result.AuthenticationResult;
  }

  async getUser(email) {
    const params = {
      UserPoolId: this.userPoolId,
      Username: email
    };
    
    return await this.cognito.adminGetUser(params).promise();
  }
}

module.exports = CognitoService;