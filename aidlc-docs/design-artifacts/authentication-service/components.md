# Authentication Service - Component Architecture

## Service Architecture Overview
**Pattern**: Clean Architecture with dependency inversion  
**Technology**: Node.js with AWS Lambda  
**Deployment**: Serverless functions with AWS managed services  
**Dependencies**: Direct integration with AWS services  

## Component Layers

### 1. Presentation Layer (API Controllers)

#### AuthController
**Responsibility**: Handle HTTP requests and responses for authentication endpoints  
**Location**: `/src/controllers/AuthController.js`  

**Methods:**
```javascript
class AuthController {
  async register(event, context)     // POST /auth/register
  async login(event, context)        // POST /auth/login  
  async logout(event, context)       // POST /auth/logout
  async validate(event, context)     // GET /auth/validate
}
```

**Dependencies:**
- AuthenticationUseCase
- UserRegistrationUseCase
- SessionManagementUseCase

#### ErrorHandler
**Responsibility**: Centralized error handling and response formatting  
**Location**: `/src/controllers/ErrorHandler.js`  

**Methods:**
```javascript
class ErrorHandler {
  handleValidationError(error)
  handleAuthenticationError(error)
  handleSystemError(error)
  formatErrorResponse(error, statusCode)
}
```

#### ResponseFormatter
**Responsibility**: Standardize API response format  
**Location**: `/src/controllers/ResponseFormatter.js`  

**Methods:**
```javascript
class ResponseFormatter {
  success(data, message, statusCode = 200)
  error(errorCode, message, details, statusCode)
  formatApiResponse(success, data, message, error)
}
```

### 2. Use Case Layer (Business Logic)

#### UserRegistrationUseCase
**Responsibility**: Orchestrate user registration workflow  
**Location**: `/src/usecases/UserRegistrationUseCase.js`  

**Methods:**
```javascript
class UserRegistrationUseCase {
  async execute(email, password)
  validateRegistrationData(email, password)
  checkEmailUniqueness(email)
  createUserAccount(userData)
}
```

**Dependencies:**
- CognitoAuthService
- UserRepository (minimal local storage)

#### AuthenticationUseCase
**Responsibility**: Handle user login and authentication  
**Location**: `/src/usecases/AuthenticationUseCase.js`  

**Methods:**
```javascript
class AuthenticationUseCase {
  async execute(email, password)
  authenticateWithCognito(email, password)
  createUserSession(userId)
  generateSessionToken(sessionData)
}
```

**Dependencies:**
- CognitoAuthService
- SessionRepository

#### SessionManagementUseCase
**Responsibility**: Manage user sessions and token validation  
**Location**: `/src/usecases/SessionManagementUseCase.js`  

**Methods:**
```javascript
class SessionManagementUseCase {
  async validateToken(token)
  async logoutUser(sessionToken)
  async cleanupExpiredSessions()
  getUserFromSession(sessionId)
}
```

**Dependencies:**
- SessionRepository
- TokenValidator

#### TokenValidationUseCase
**Responsibility**: Validate tokens for other services  
**Location**: `/src/usecases/TokenValidationUseCase.js`  

**Methods:**
```javascript
class TokenValidationUseCase {
  async execute(token)
  validateTokenFormat(token)
  checkSessionStatus(sessionId)
  getUserContext(userId)
}
```

**Dependencies:**
- SessionRepository
- UserRepository

### 3. Infrastructure Layer (External Services)

#### CognitoAuthService
**Responsibility**: Direct integration with AWS Cognito for authentication  
**Location**: `/src/infrastructure/CognitoAuthService.js`  

**Methods:**
```javascript
class CognitoAuthService {
  async registerUser(email, password)
  async authenticateUser(email, password)
  async validateCognitoToken(token)
  async getUserFromCognito(userId)
}
```

**AWS Services:**
- AWS Cognito User Pool
- AWS Cognito Identity Pool

#### SessionRepository
**Responsibility**: Session data persistence and retrieval  
**Location**: `/src/infrastructure/SessionRepository.js`  

**Methods:**
```javascript
class SessionRepository {
  async createSession(sessionData)
  async getSession(sessionId)
  async updateSession(sessionId, updates)
  async deleteSession(sessionId)
  async getUserSessions(userId)
  async cleanupExpiredSessions()
}
```

**Storage**: DynamoDB or in-memory cache (Redis)

#### UserRepository
**Responsibility**: Minimal user data storage (if needed)  
**Location**: `/src/infrastructure/UserRepository.js`  

**Methods:**
```javascript
class UserRepository {
  async createUser(userData)
  async getUserById(userId)
  async getUserByEmail(email)
  async updateUserStatus(userId, status)
}
```

**Storage**: DynamoDB (minimal data only)

#### ConfigurationService
**Responsibility**: Configuration and secrets management  
**Location**: `/src/infrastructure/ConfigurationService.js`  

**Methods:**
```javascript
class ConfigurationService {
  getCognitoConfig()
  getSessionConfig()
  getDatabaseConfig()
  getSecurityConfig()
}
```

**AWS Services:**
- AWS Parameter Store
- AWS Secrets Manager

### 4. Domain Layer (Core Business Logic)

#### User Domain Model
**Responsibility**: User entity and business rules  
**Location**: `/src/domain/User.js`  

**Methods:**
```javascript
class User {
  constructor(id, email, status)
  validateEmail()
  isActive()
  canAuthenticate()
}
```

#### Session Domain Model
**Responsibility**: Session entity and lifecycle management  
**Location**: `/src/domain/Session.js`  

**Methods:**
```javascript
class Session {
  constructor(sessionId, userId, token, expiresAt)
  isExpired()
  isActive()
  extend(duration)
  invalidate()
}
```

#### ValidationService
**Responsibility**: Business rule validation  
**Location**: `/src/domain/ValidationService.js`  

**Methods:**
```javascript
class ValidationService {
  validateEmail(email)
  validatePasswordPolicy(password)
  validateSessionToken(token)
  validateUserStatus(status)
}
```

## Component Communication Patterns

### Request Flow
1. **API Gateway** → **AuthController** (HTTP request)
2. **AuthController** → **Use Case** (business logic)
3. **Use Case** → **Infrastructure Services** (data/external calls)
4. **Infrastructure** → **AWS Services** (Cognito, DynamoDB)
5. **Response** flows back through same layers

### Error Handling Flow
1. **Infrastructure Layer** → Throws specific exceptions
2. **Use Case Layer** → Catches and transforms to business errors
3. **Controller Layer** → Catches and formats HTTP responses
4. **ErrorHandler** → Standardizes error format and logging

### Data Flow Patterns
- **Inbound**: HTTP Request → Controller → Use Case → Infrastructure
- **Outbound**: Infrastructure → Use Case → Controller → HTTP Response
- **Cross-cutting**: Logging, monitoring, configuration throughout all layers

## Dependency Injection Configuration

### Service Container Setup
```javascript
// src/container.js
const container = {
  // Use Cases
  userRegistrationUseCase: new UserRegistrationUseCase(
    cognitoAuthService,
    userRepository
  ),
  
  authenticationUseCase: new AuthenticationUseCase(
    cognitoAuthService,
    sessionRepository
  ),
  
  sessionManagementUseCase: new SessionManagementUseCase(
    sessionRepository,
    tokenValidator
  ),
  
  // Infrastructure
  cognitoAuthService: new CognitoAuthService(configurationService),
  sessionRepository: new SessionRepository(configurationService),
  userRepository: new UserRepository(configurationService),
  
  // Domain Services
  validationService: new ValidationService(),
  configurationService: new ConfigurationService()
};
```

### Lambda Function Entry Points
```javascript
// src/handlers/auth.js
exports.register = async (event, context) => {
  const controller = container.authController;
  return await controller.register(event, context);
};

exports.login = async (event, context) => {
  const controller = container.authController;
  return await controller.login(event, context);
};

exports.logout = async (event, context) => {
  const controller = container.authController;
  return await controller.logout(event, context);
};

exports.validate = async (event, context) => {
  const controller = container.authController;
  return await controller.validate(event, context);
};
```

## Configuration Management

### Environment-Specific Configuration
```javascript
// src/config/environments.js
const config = {
  development: {
    cognito: {
      userPoolId: process.env.COGNITO_USER_POOL_ID,
      clientId: process.env.COGNITO_CLIENT_ID,
      region: 'us-east-1'
    },
    session: {
      timeout: 3600, // 1 hour
      cleanupInterval: 300 // 5 minutes
    }
  },
  
  production: {
    cognito: {
      userPoolId: process.env.COGNITO_USER_POOL_ID,
      clientId: process.env.COGNITO_CLIENT_ID,
      region: 'us-east-1'
    },
    session: {
      timeout: 1800, // 30 minutes
      cleanupInterval: 600 // 10 minutes
    }
  }
};
```

### AWS Parameter Store Integration
```javascript
// src/infrastructure/ParameterStore.js
class ParameterStore {
  async getParameter(name) {
    const ssm = new AWS.SSM();
    const result = await ssm.getParameter({
      Name: name,
      WithDecryption: true
    }).promise();
    return result.Parameter.Value;
  }
}
```

## Logging and Monitoring Components

### Logger Service
**Location**: `/src/infrastructure/Logger.js`  
**Responsibility**: Structured logging with correlation IDs  

```javascript
class Logger {
  info(message, context = {})
  error(message, error, context = {})
  warn(message, context = {})
  debug(message, context = {})
}
```

### Metrics Service
**Location**: `/src/infrastructure/MetricsService.js`  
**Responsibility**: CloudWatch metrics and custom metrics  

```javascript
class MetricsService {
  incrementCounter(metricName, value = 1)
  recordLatency(metricName, duration)
  recordGauge(metricName, value)
}
```

## Security Components

### TokenValidator
**Location**: `/src/infrastructure/TokenValidator.js`  
**Responsibility**: JWT token validation and security checks  

```javascript
class TokenValidator {
  validateJWT(token)
  checkTokenExpiration(token)
  extractUserContext(token)
  validateTokenSignature(token)
}
```

### SecurityHeaders
**Location**: `/src/infrastructure/SecurityHeaders.js`  
**Responsibility**: Security header management  

```javascript
class SecurityHeaders {
  getSecurityHeaders()
  getCORSHeaders(origin)
  getRateLimitHeaders(remaining, reset)
}
```

## Testing Components

### Test Utilities
**Location**: `/src/test/utilities/`  
- **MockCognitoService**: Mock AWS Cognito for testing
- **TestDataBuilder**: Generate test data
- **AssertionHelpers**: Custom test assertions

### Integration Test Setup
**Location**: `/src/test/integration/`  
- **TestContainer**: Dependency injection for tests
- **DatabaseSetup**: Test database configuration
- **APITestClient**: HTTP client for API testing