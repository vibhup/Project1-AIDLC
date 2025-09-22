# Authentication Service

Voice AI Support Bot - Authentication microservice for user identity management and access control.

## Technology Stack
- **Runtime**: Node.js 18.x
- **Platform**: AWS Lambda + API Gateway
- **Authentication**: AWS Cognito
- **Session Storage**: ElastiCache (Valkey)
- **Infrastructure**: CloudFormation
- **Testing**: Jest

## Architecture
- Clean Architecture with dependency inversion
- Serverless deployment with AWS managed services
- Basic performance targets: 500ms response time, 100 RPS throughput
- ElastiCache for session management with eventual consistency

## API Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User authentication
- `POST /auth/logout` - Session termination
- `GET /auth/validate` - Token validation

## Setup Instructions

### Prerequisites
- AWS CLI configured
- Node.js 18.x installed
- AWS SAM CLI (for deployment)

### Installation
```bash
npm install
```

### Testing
```bash
npm test
```

### Deployment
```bash
npm run deploy
```

## Configuration
Environment variables managed through AWS Parameter Store:
- `COGNITO_USER_POOL_ID`
- `COGNITO_CLIENT_ID`
- `ELASTICACHE_ENDPOINT`
- `AWS_REGION`

## Performance Targets
- Response Time: 500ms average, 1s P95
- Throughput: 100 RPS sustained, 200 RPS burst
- Concurrent Users: 1000-5000 users
- Session Timeout: 1 hour (dev), 30 minutes (prod)

## Security
- AWS Cognito managed authentication
- Basic access control and validation
- ElastiCache session storage
- CloudWatch logging and basic monitoring