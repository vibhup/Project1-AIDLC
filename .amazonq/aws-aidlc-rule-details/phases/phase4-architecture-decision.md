# Phase 4: Architecture Decision - Detailed Steps

## Step-by-Step Execution

### 1. Present Architecture Options
- Explain monolith vs microservices trade-offs based on the requirements and stories
- Provide detailed comparison covering:

#### Monolith Approach
- **Benefits**: 
  - Simpler deployment and operations
  - Easier debugging and testing
  - Better performance for small to medium applications
  - Lower operational complexity
  - Faster initial development
- **Drawbacks**:
  - Scaling limitations
  - Technology lock-in
  - Potential for tight coupling
  - Larger codebase complexity over time
- **Best For**:
  - Small to medium teams
  - Simpler applications
  - Rapid prototyping
  - Limited operational expertise

#### Microservices Approach
- **Benefits**:
  - Independent scaling
  - Technology diversity
  - Team autonomy
  - Fault isolation
  - Independent deployment
- **Drawbacks**:
  - Operational complexity
  - Network latency
  - Data consistency challenges
  - Debugging complexity
  - Higher initial overhead
- **Best For**:
  - Large teams
  - Complex domains
  - High scalability requirements
  - Strong operational capabilities

### 2. Ask Architecture Questions
Present questions about key decision factors:

#### Team and Organization
- What is your current team size and structure?
- How many developers will be working on this project?
- Do you have separate teams for different domains/features?
- What is your team's experience with distributed systems?
- Do you have dedicated DevOps/operations expertise?

#### Scalability and Performance
- What are your expected user load and growth patterns?
- Do different parts of the system have different scaling requirements?
- Are there specific performance requirements or SLAs?
- Do you need to scale different features independently?

#### Deployment and Operations
- What is your preferred deployment platform (cloud, on-premise, hybrid)?
- Do you have container orchestration experience (Kubernetes, Docker Swarm)?
- What is your monitoring and observability strategy?
- How comfortable is your team with managing multiple services?
- What are your availability and uptime requirements?

#### Complexity and Timeline
- How complex is your business domain?
- What is your timeline for initial delivery?
- Do you need to integrate with many external systems?
- How important is rapid initial development vs long-term maintainability?
- What is your tolerance for operational complexity?

#### Technology and Integration
- Do you need to use different technologies for different parts of the system?
- Are there existing systems that need integration?
- Do you have specific compliance or security requirements?
- What is your data consistency and transaction requirement?

### 3. Log Architecture Questions
- Before asking architecture questions, log the prompt with timestamp in `aidlc-docs/audit.md`
- Include all questions that will be presented to the user
- Use ISO 8601 timestamp format
- Note this as "Architecture Decision Phase - Questions"

### 4. Record Architecture Responses
- Log the user's architecture responses with timestamp in `aidlc-docs/audit.md`
- Include all user answers to the architecture questions
- Capture the reasoning behind their preferences
- Note any specific constraints or requirements mentioned

### 5. Record Decision
- Create `aidlc-docs/design-artifacts/architectural-decisions.md` with:
  - The chosen approach (MONOLITH or MICROSERVICES)
  - Detailed rationale based on user responses
  - Key factors that influenced the decision
  - Trade-offs acknowledged
  - Any specific architectural constraints or requirements
  - Decision date and context

### 6. Update Process Roadmap
- Based on user's choice, completely rewrite `aidlc-state.md` with the appropriate path-specific phases
- For MONOLITH choice, include phases:
  - Phase 5: Design Planning (Monolith)
  - Phase 6: Design Generation (Monolith)  
  - Phase 7: Code Generation Planning (Monolith)
  - Phase 8: Iterative Code Generation (Monolith)
- For MICROSERVICES choice, include phases:
  - Phase 5: Unit of Work Planning
  - Phase 6: Units of Work Generation
  - Phase 7: Per-Unit Design Phase
  - Phase 8: Per-Unit Code Generation
- Update the "Current Status" to reflect the architectural decision
- Mark Phase 4 as complete

### 7. Reference Next Workflow
- Direct to either `monolith-workflow.md` or `microservices-workflow.md` for remaining phases
- Provide clear guidance on which workflow file to follow next
- Ensure the user understands the transition to the architecture-specific workflow
- Confirm that the architectural decision is recorded and the appropriate workflow will be followed