# Authentication Service - API Specification

## API Overview
**Service Name**: Authentication Service  
**Base URL**: `/auth`  
**Protocol**: REST over HTTPS  
**Authentication**: AWS Cognito tokens  
**Rate Limiting**: AWS API Gateway managed  

## API Endpoints

### POST /auth/register
**Purpose**: User account registration  
**Authentication**: None required  

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "data": {
    "userId": "uuid-string",
    "email": "user@example.com",
    "status": "active"
  },
  "message": "User registered successfully"
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": {
      "field": "email",
      "reason": "Must be valid email address"
    }
  }
}
```

### POST /auth/login
**Purpose**: User authentication and session creation  
**Authentication**: None required  

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "sessionToken": "jwt-token-string",
    "userId": "uuid-string",
    "expiresAt": "2025-01-29T16:40:00Z"
  },
  "message": "Login successful"
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "error": {
    "code": "AUTHENTICATION_FAILED",
    "message": "Invalid credentials",
    "details": {}
  }
}
```

### POST /auth/logout
**Purpose**: Session termination and cleanup  
**Authentication**: Session token required  

**Request:**
```json
{
  "sessionToken": "jwt-token-string"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {},
  "message": "Logout successful"
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "error": {
    "code": "INVALID_SESSION",
    "message": "Session not found or expired",
    "details": {}
  }
}
```

### GET /auth/validate
**Purpose**: Token validation for other services  
**Authentication**: Session token required  

**Request Headers:**
```
Authorization: Bearer jwt-token-string
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "userId": "uuid-string",
    "email": "user@example.com",
    "status": "active",
    "sessionId": "session-uuid"
  },
  "message": "Token valid"
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "error": {
    "code": "INVALID_TOKEN",
    "message": "Token expired or invalid",
    "details": {}
  }
}
```

## Request/Response Format Standards

### Request Format
- **Content-Type**: `application/json`
- **Character Encoding**: UTF-8
- **Maximum Request Size**: 1MB
- **Required Headers**: `Content-Type`, `Accept`

### Response Format
- **Content-Type**: `application/json`
- **Character Encoding**: UTF-8
- **Standard Structure**: `{ success, data, message, error }`
- **Timestamp Format**: ISO 8601 (UTC)

### Error Response Structure
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "details": {
      "field": "fieldName",
      "reason": "Specific reason"
    }
  }
}
```

## Error Codes and HTTP Status Mapping

### 200 OK
- Successful login
- Successful logout
- Valid token validation

### 201 Created
- Successful user registration

### 400 Bad Request
- `VALIDATION_ERROR`: Invalid input format or missing required fields
- `WEAK_PASSWORD`: Password doesn't meet policy requirements
- `INVALID_EMAIL`: Email format validation failed

### 401 Unauthorized
- `AUTHENTICATION_FAILED`: Invalid login credentials
- `INVALID_TOKEN`: Token expired, malformed, or not found
- `INVALID_SESSION`: Session not found or expired
- `ACCOUNT_DISABLED`: User account is inactive

### 409 Conflict
- `EMAIL_EXISTS`: Email already registered with another account

### 429 Too Many Requests
- `RATE_LIMIT_EXCEEDED`: Too many requests from client IP

### 500 Internal Server Error
- `SERVICE_UNAVAILABLE`: AWS Cognito or database unavailable
- `AUTHENTICATION_SERVICE_ERROR`: Internal service error
- `SESSION_CREATION_FAILED`: Unable to create session

## Authentication Protocols

### AWS Cognito Integration
- **User Pool**: Managed user directory
- **Identity Pool**: Federated identity management
- **Token Types**: Access tokens, ID tokens, Refresh tokens
- **Token Validation**: AWS Cognito SDK validation

### Session Management
- **Storage**: Server-side session storage in database
- **Token Format**: JWT tokens with session reference
- **Expiration**: Configurable session timeout
- **Cleanup**: Automatic expired session removal

### Security Headers
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

## Rate Limiting Configuration

### AWS API Gateway Limits
- **Burst Limit**: 1000 requests per second
- **Rate Limit**: 500 requests per second sustained
- **Per-Client Limit**: 100 requests per minute per IP
- **Authentication Endpoints**: 10 requests per minute per IP

### Rate Limiting Headers
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1643723400
```

## CORS Configuration

### Dynamic CORS Settings
- **Development**: Permissive CORS for localhost origins
- **Staging**: Restricted to staging domain origins
- **Production**: Restricted to production domain origins only

### CORS Headers
```
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Max-Age: 86400
```

## API Versioning Strategy

### No Versioning Approach
- **Backward Compatibility**: Maintain compatibility in all changes
- **Additive Changes**: New fields added as optional
- **Deprecation**: Gradual deprecation with advance notice
- **Breaking Changes**: Avoided through careful design

### Future Versioning Considerations
- If breaking changes become necessary, implement URL versioning
- Version format: `/v1/auth/login`, `/v2/auth/login`
- Maintain previous versions for transition period

## Integration Patterns

### Service-to-Service Authentication
- **Token Passing**: JWT tokens passed in Authorization header
- **Token Validation**: Other services call `/auth/validate` endpoint
- **User Context**: Services receive user ID and basic profile
- **Session Sharing**: No shared session store between services

### Client Integration
- **Web Applications**: Standard cookie-based session management
- **Mobile Applications**: Token storage in secure device storage
- **API Clients**: Bearer token authentication
- **Third-party Integration**: OAuth 2.0 flows (future consideration)

## Monitoring and Observability

### Metrics to Track
- **Request Volume**: Requests per endpoint per minute
- **Error Rates**: 4xx and 5xx error percentages
- **Response Times**: P50, P95, P99 latency metrics
- **Authentication Success**: Login success/failure rates

### Logging Requirements
- **Request Logging**: All API requests with correlation IDs
- **Error Logging**: Detailed error information for debugging
- **Security Events**: Failed authentication attempts
- **Performance Logging**: Slow query and response time logging

### Health Check Endpoint
```
GET /auth/health
Response: { "status": "healthy", "timestamp": "2025-01-28T16:40:00Z" }
```