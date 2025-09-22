# Authentication Service - Component Dependencies

## Component Dependency Matrix

| Component | Depends On | Dependency Type | Interface |
|-----------|------------|-----------------|-----------|
| AuthController | UserRegistrationUseCase | Direct | execute(email, password) |
| AuthController | AuthenticationUseCase | Direct | execute(email, password) |
| AuthController | SessionManagementUseCase | Direct | validateToken(), logoutUser() |
| AuthController | TokenValidationUseCase | Direct | execute(token) |
| AuthController | ErrorHandler | Direct | handleError(error) |
| AuthController | ResponseFormatter | Direct | success(), error() |
| UserRegistrationUseCase | CognitoAuthService | Direct | registerUser(email, password) |
| UserRegistrationUseCase | UserRepository | Direct | createUser(), getUserByEmail() |
| UserRegistrationUseCase | ValidationService | Direct | validateEmail(), validatePassword() |
| AuthenticationUseCase | CognitoAuthService | Direct | authenticateUser(email, password) |
| AuthenticationUseCase | SessionRepository | Direct | createSession() |
| AuthenticationUseCase | ValidationService | Direct | validateEmail() |
| SessionManagementUseCase | SessionRepository | Direct | getSession(), deleteSession() |
| SessionManagementUseCase | TokenValidator | Direct | validateJWT() |
| SessionManagementUseCase | UserRepository | Direct | getUserById() |
| TokenValidationUseCase | SessionRepository | Direct | getSession() |
| TokenValidationUseCase | UserRepository | Direct | getUserById() |
| TokenValidationUseCase | TokenValidator | Direct | validateJWT() |
| CognitoAuthService | ConfigurationService | Direct | getCognitoConfig() |
| SessionRepository | ConfigurationService | Direct | getDatabaseConfig() |
| UserRepository | ConfigurationService | Direct | getDatabaseConfig() |
| TokenValidator | ConfigurationService | Direct | getSecurityConfig() |

## Dependency Layers and Flow

### Layer 1: Presentation (Controllers)
```
AuthController
├── UserRegistrationUseCase
├── AuthenticationUseCase  
├── SessionManagementUseCase
├── TokenValidationUseCase
├── ErrorHandler
└── ResponseFormatter
```

### Layer 2: Use Cases (Business Logic)
```
UserRegistrationUseCase
├── CognitoAuthService
├── UserRepository
└── ValidationService

AuthenticationUseCase
├── CognitoAuthService
├── SessionRepository
└── ValidationService

SessionManagementUseCase
├── SessionRepository
├── TokenValidator
└── UserRepository

TokenValidationUseCase
├── SessionRepository
├── UserRepository
└── TokenValidator
```

### Layer 3: Infrastructure (External Services)
```
CognitoAuthService
└── ConfigurationService

SessionRepository
└── ConfigurationService

UserRepository
└── ConfigurationService

TokenValidator
└── ConfigurationService
```

### Layer 4: Domain (Core Logic)
```
ValidationService (No dependencies)
ConfigurationService (No dependencies)
User (Domain Model - No dependencies)
Session (Domain Model - No dependencies)
```

## Component Communication Patterns

### 1. Request-Response Pattern
**Used Between**: Controllers ↔ Use Cases ↔ Infrastructure Services

**Flow:**
```
AuthController.login()
  → AuthenticationUseCase.execute()
    → CognitoAuthService.authenticateUser()
    → SessionRepository.createSession()
  ← Returns session data
← Returns formatted response
```

**Interface Contract:**
```javascript
// Use Case Interface
interface AuthenticationUseCase {
  execute(email: string, password: string): Promise<SessionData>
}

// Infrastructure Interface  
interface CognitoAuthService {
  authenticateUser(email: string, password: string): Promise<CognitoUser>
}
```

### 2. Dependency Injection Pattern
**Used For**: Service instantiation and configuration

**Container Configuration:**
```javascript
const container = {
  // Controllers
  authController: new AuthController(
    userRegistrationUseCase,
    authenticationUseCase,
    sessionManagementUseCase,
    tokenValidationUseCase,
    errorHandler,
    responseFormatter
  ),
  
  // Use Cases
  authenticationUseCase: new AuthenticationUseCase(
    cognitoAuthService,
    sessionRepository,
    validationService
  ),
  
  // Infrastructure
  cognitoAuthService: new CognitoAuthService(configurationService),
  sessionRepository: new SessionRepository(configurationService)
};
```

### 3. Configuration Injection Pattern
**Used For**: Environment-specific settings and secrets

**Configuration Flow:**
```
ConfigurationService
  → AWS Parameter Store
  → Environment Variables
  → Default Values
```

**Usage Pattern:**
```javascript
class CognitoAuthService {
  constructor(configService) {
    this.config = configService.getCognitoConfig();
    this.userPoolId = this.config.userPoolId;
    this.clientId = this.config.clientId;
  }
}
```

## Internal Component Relationships

### Use Case Orchestration
```
UserRegistrationUseCase.execute():
  1. ValidationService.validateEmail(email)
  2. ValidationService.validatePassword(password)  
  3. UserRepository.getUserByEmail(email) // Check uniqueness
  4. CognitoAuthService.registerUser(email, password)
  5. UserRepository.createUser(userData) // Store minimal data
  6. Return success response
```

### Session Management Flow
```
SessionManagementUseCase.validateToken():
  1. TokenValidator.validateJWT(token)
  2. Extract sessionId from token
  3. SessionRepository.getSession(sessionId)
  4. Check session expiration and status
  5. UserRepository.getUserById(userId)
  6. Return user context or error
```

### Error Propagation Chain
```
Infrastructure Layer Error
  → Use Case Layer (Transform to business error)
  → Controller Layer (Transform to HTTP error)
  → ErrorHandler (Format and log)
  → Client Response
```

## Component Interface Definitions

### Use Case Interfaces
```javascript
interface UserRegistrationUseCase {
  execute(email: string, password: string): Promise<UserData>
}

interface AuthenticationUseCase {
  execute(email: string, password: string): Promise<SessionData>
}

interface SessionManagementUseCase {
  validateToken(token: string): Promise<UserContext>
  logoutUser(sessionToken: string): Promise<boolean>
}

interface TokenValidationUseCase {
  execute(token: string): Promise<UserContext>
}
```

### Infrastructure Interfaces
```javascript
interface CognitoAuthService {
  registerUser(email: string, password: string): Promise<CognitoUser>
  authenticateUser(email: string, password: string): Promise<CognitoSession>
  validateCognitoToken(token: string): Promise<CognitoUser>
}

interface SessionRepository {
  createSession(sessionData: SessionData): Promise<Session>
  getSession(sessionId: string): Promise<Session>
  deleteSession(sessionId: string): Promise<boolean>
  getUserSessions(userId: string): Promise<Session[]>
}

interface UserRepository {
  createUser(userData: UserData): Promise<User>
  getUserById(userId: string): Promise<User>
  getUserByEmail(email: string): Promise<User>
}
```

### Domain Service Interfaces
```javascript
interface ValidationService {
  validateEmail(email: string): ValidationResult
  validatePassword(password: string): ValidationResult
  validateSessionToken(token: string): ValidationResult
}

interface ConfigurationService {
  getCognitoConfig(): CognitoConfig
  getSessionConfig(): SessionConfig
  getDatabaseConfig(): DatabaseConfig
  getSecurityConfig(): SecurityConfig
}
```

## Dependency Injection Configuration

### Service Lifecycle Management
```javascript
// Singleton services (shared across requests)
const singletonServices = {
  configurationService: new ConfigurationService(),
  validationService: new ValidationService(),
  logger: new Logger(),
  metricsService: new MetricsService()
};

// Request-scoped services (new instance per request)
const createRequestServices = () => ({
  cognitoAuthService: new CognitoAuthService(singletonServices.configurationService),
  sessionRepository: new SessionRepository(singletonServices.configurationService),
  userRepository: new UserRepository(singletonServices.configurationService),
  tokenValidator: new TokenValidator(singletonServices.configurationService)
});
```

### Lambda Function Wiring
```javascript
// Cold start initialization
const container = initializeContainer();

// Request handler
exports.handler = async (event, context) => {
  const requestServices = createRequestServices();
  const authController = new AuthController(
    requestServices.userRegistrationUseCase,
    requestServices.authenticationUseCase,
    requestServices.sessionManagementUseCase,
    requestServices.tokenValidationUseCase,
    singletonServices.errorHandler,
    singletonServices.responseFormatter
  );
  
  return await authController.handleRequest(event, context);
};
```

## Cross-Cutting Concerns

### Logging Dependencies
```
All Components → Logger Service
  → CloudWatch Logs
  → Structured JSON format
  → Correlation ID tracking
```

### Monitoring Dependencies
```
All Components → MetricsService
  → CloudWatch Metrics
  → Custom application metrics
  → Performance tracking
```

### Configuration Dependencies
```
All Infrastructure Components → ConfigurationService
  → AWS Parameter Store
  → Environment Variables
  → Default configuration values
```

### Error Handling Dependencies
```
All Components → ErrorHandler
  → Centralized error formatting
  → Error logging and tracking
  → HTTP status code mapping
```

## Component Testing Dependencies

### Unit Test Dependencies
```javascript
// Mock dependencies for isolated testing
const mockDependencies = {
  cognitoAuthService: new MockCognitoAuthService(),
  sessionRepository: new MockSessionRepository(),
  userRepository: new MockUserRepository(),
  configurationService: new MockConfigurationService()
};
```

### Integration Test Dependencies
```javascript
// Real dependencies with test configuration
const testContainer = {
  cognitoAuthService: new CognitoAuthService(testConfigService),
  sessionRepository: new SessionRepository(testConfigService),
  // Use test database and test Cognito user pool
};
```

## Deployment Dependencies

### AWS Service Dependencies
- **AWS Cognito**: User Pool and Identity Pool
- **AWS Lambda**: Function runtime environment
- **AWS API Gateway**: HTTP request routing
- **AWS Parameter Store**: Configuration management
- **AWS CloudWatch**: Logging and monitoring
- **DynamoDB**: Session storage (if used)

### Runtime Dependencies
```json
{
  "dependencies": {
    "aws-sdk": "^2.1000.0",
    "jsonwebtoken": "^8.5.1",
    "uuid": "^8.3.2",
    "joi": "^17.4.0"
  }
}
```

### Environment Dependencies
- **Node.js Runtime**: 18.x or later
- **AWS Lambda Layer**: Shared dependencies
- **VPC Configuration**: Network access to AWS services
- **IAM Roles**: Service permissions and access policies