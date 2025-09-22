# Unit of Work Dependency Matrix - Voice AI Support Bot

## Dependency Overview
This document defines the dependencies between microservices and their communication patterns. The architecture follows minimal dependency principles with well-defined API boundaries.

## Service Dependency Matrix

| Service | Authentication | Voice Processing | AI Agent | Conversation Mgmt | Analytics |
|---------|---------------|------------------|----------|-------------------|-----------|
| **Authentication** | - | ❌ | ❌ | ❌ | ❌ |
| **Voice Processing** | ✅ Sync | - | ✅ Sync | ✅ Sync | ✅ Async |
| **AI Agent** | ✅ Sync | ❌ | - | ❌ | ✅ Async |
| **Conversation Mgmt** | ✅ Sync | ✅ Sync | ✅ Sync | - | ✅ Async |
| **Analytics** | ❌ | ❌ | ❌ | ❌ | - |

**Legend:**
- ✅ **Sync**: Synchronous dependency (REST API calls)
- ✅ **Async**: Asynchronous dependency (SQS/Events)
- ❌ **None**: No direct dependency

## Detailed Dependency Analysis

### Authentication Service (Foundation Layer)
**Dependencies**: None
**Dependents**: Voice Processing, AI Agent, Conversation Management

**Role**: Foundational service providing user identity and access control
- No dependencies on other services
- Provides JWT tokens for service-to-service authentication
- Integrates with AWS Cognito for managed user authentication

### Voice Processing Service
**Dependencies**: 
- Authentication Service (user validation)
- AI Agent Service (conversation processing)
- Conversation Management Service (session coordination)
- Analytics Service (voice data logging)

**Communication Patterns**:
```mermaid
graph TD
    A[Voice Processing] -->|Validate Token| B[Authentication]
    A -->|Process Speech| C[AI Agent]
    A -->|Update Session| D[Conversation Mgmt]
    A -->|Log Voice Data| E[Analytics]
```

**Dependency Details**:
- **→ Authentication**: Validates user tokens before processing voice requests
- **→ AI Agent**: Sends speech-to-text for AI processing, receives responses
- **→ Conversation Mgmt**: Updates session state and conversation history
- **→ Analytics**: Asynchronously logs voice recordings and metadata

### AI Agent Service
**Dependencies**:
- Authentication Service (user context)
- Analytics Service (conversation logging)

**Communication Patterns**:
```mermaid
graph TD
    A[AI Agent] -->|Get User Context| B[Authentication]
    A -->|Log Conversations| C[Analytics]
    A -->|Access Knowledge| D[Bedrock KB]
    A -->|Call External APIs| E[CustomerPlatformAPI]
```

**Dependency Details**:
- **→ Authentication**: Retrieves user context and permissions for personalized responses
- **→ Analytics**: Asynchronously logs conversation data and AI decisions
- **→ External**: Bedrock services and CustomerPlatformAPI (managed dependencies)

### Conversation Management Service
**Dependencies**:
- Authentication Service (session management)
- Voice Processing Service (voice conversations)
- AI Agent Service (message processing)
- Analytics Service (conversation logging)

**Communication Patterns**:
```mermaid
graph TD
    A[Conversation Mgmt] -->|Validate Session| B[Authentication]
    A -->|Route Voice| C[Voice Processing]
    A -->|Process Messages| D[AI Agent]
    A -->|Log Activity| E[Analytics]
```

**Dependency Details**:
- **→ Authentication**: Validates user sessions and manages session lifecycle
- **→ Voice Processing**: Coordinates voice sessions and channel switching
- **→ AI Agent**: Routes text messages for AI processing
- **→ Analytics**: Logs conversation events and user interactions

### Analytics Service (Data Layer)
**Dependencies**: None (data sink)
**Data Sources**: All other services (asynchronous)

**Role**: Central data repository and analytics processor
- Receives data from all services via asynchronous events
- No synchronous dependencies to maintain service independence
- Processes data for insights and reporting

## Communication Protocols

### Synchronous Communication (REST APIs)
**Used for**: Real-time operations requiring immediate responses
**Latency Requirement**: Sub-500ms
**Pattern**: Request-Response with timeout handling

**Examples**:
- Voice Processing → Authentication: Token validation
- Conversation Management → AI Agent: Message processing
- Voice Processing → AI Agent: Speech processing

### Asynchronous Communication (SQS Queues)
**Used for**: Non-critical operations and data logging
**Pattern**: Fire-and-forget with retry mechanisms

**Examples**:
- All Services → Analytics: Event logging
- AI Agent → Analytics: Conversation data
- Voice Processing → Analytics: Voice recordings

### Real-time Communication (WebSockets)
**Used for**: Live voice streaming and real-time updates
**Pattern**: Persistent connections with heartbeat monitoring

**Examples**:
- Client ↔ Voice Processing: Voice streaming
- Client ↔ Conversation Management: Real-time chat updates

## Dependency Management Strategies

### Circuit Breaker Pattern
Implemented for all synchronous service calls to prevent cascade failures:

```yaml
Circuit Breaker Configuration:
  Failure Threshold: 5 consecutive failures
  Timeout: 10 seconds
  Recovery Time: 30 seconds
  Fallback: Graceful degradation with cached responses
```

### Retry Mechanisms
**Synchronous Calls**: Exponential backoff with max 3 retries
**Asynchronous Events**: Dead letter queues with extended retry periods

### Service Health Monitoring
Each service exposes health endpoints:
- `/health/live` - Liveness probe
- `/health/ready` - Readiness probe with dependency checks
- `/health/metrics` - Service-specific metrics

## Data Consistency Strategy

### Eventual Consistency Model
- Services maintain their own data stores
- Cross-service data synchronization via asynchronous events
- Acceptable temporary inconsistency for better performance

### Consistency Boundaries
- **Strong Consistency**: Within individual services
- **Eventual Consistency**: Across service boundaries
- **Session Consistency**: User session data maintained in Conversation Management

## Failure Handling

### Service Isolation
- Each service can operate independently during partial system failures
- Graceful degradation when dependencies are unavailable
- Local caching for critical dependency data

### Fallback Strategies
- **Authentication Failure**: Use cached tokens with reduced functionality
- **AI Agent Failure**: Fallback to rule-based responses
- **Voice Processing Failure**: Switch to text-only mode
- **Analytics Failure**: Continue operations without logging (temporary)

## Deployment Dependencies

### Infrastructure Dependencies
```mermaid
graph TD
    A[API Gateway] --> B[Authentication Service]
    A --> C[Voice Processing Service]
    A --> D[AI Agent Service]
    A --> E[Conversation Management Service]
    F[Analytics Service] --> G[SQS Queues]
    B --> H[AWS Cognito]
    C --> I[S3 Storage]
    D --> J[Bedrock Services]
    E --> K[DynamoDB]
    F --> L[QuickSight]
```

### Deployment Order
1. **Infrastructure**: VPC, Security Groups, IAM Roles
2. **Foundation**: Authentication Service + AWS Cognito
3. **Core Services**: AI Agent Service + Bedrock setup
4. **Communication**: Voice Processing + LiveKit integration
5. **Orchestration**: Conversation Management Service
6. **Analytics**: Analytics Service + data pipelines
7. **Gateway**: API Gateway configuration and routing

## Monitoring Dependencies

### Service Mesh Observability
- Distributed tracing across all service calls
- Dependency mapping and performance monitoring
- Automatic service discovery and health checking

### Dependency Health Dashboard
- Real-time dependency status visualization
- Service call success rates and latency metrics
- Cascade failure detection and alerting