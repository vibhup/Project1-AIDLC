# Phase 7: Code Generation Planning (Monolith) - Detailed Steps

## Step-by-Step Execution

### 1. Create Code Generation Plan
- Generate a comprehensive plan with step-by-step execution checklist for code generation
- Base plan on component dependency matrix from Phase 6
- Each step and sub-step should have a checkbox []

### 2. Analyze Dependencies
- Use the component dependency matrix to determine optimal code generation order
- Identify components with no dependencies (foundation components)
- Map dependency chains to determine generation phases
- Ensure no circular dependencies exist

### 3. Include Organizational Setup Questions
- EMBED ALL targeted questions directly in the plan document using [Answer]: tag format about:

#### Enterprise Infrastructure and Restrictions
- **Network Configuration**: Are you behind corporate proxy/firewall? Proxy settings and authentication?
- **Repository Access**: Which package repositories can you access (npm, PyPI, Maven Central, etc.)? Any blocked repositories?
- **Artifact Management**: Do you use internal artifact repositories (Nexus, Artifactory, Azure Artifacts)? Configuration details?
- **Docker Registry**: Which Docker registries are allowed? Internal registry requirements?
- **Build Tools**: Any restrictions on build tools (Maven, Gradle, npm, pip, etc.)? Required versions?
- **Security Scanning**: Required security scanning tools (Snyk, SonarQube, etc.)? Integration requirements?
- **Code Signing**: Any code signing requirements? Certificate management?
- **Compliance Requirements**: SOX, HIPAA, PCI-DSS, or other compliance needs affecting build process?

#### Development Environment Constraints
- **Operating System**: Development OS restrictions (Windows, macOS, Linux)? Required versions?
- **IDE/Editor**: Any mandated development tools or IDE configurations?
- **Version Control**: Git hosting (GitHub Enterprise, GitLab, Bitbucket, Azure DevOps)? Branch policies?
- **Access Controls**: VPN requirements? Multi-factor authentication setup?
- **Local Development**: Can developers run services locally? Container restrictions?
- **Database Access**: Development database access patterns? Connection restrictions?

#### CI/CD Pipeline Constraints
- **Build Servers**: Which CI/CD platforms are available (Jenkins, GitHub Actions, Azure DevOps, GitLab CI)?
- **Deployment Targets**: Where can applications be deployed? Cloud restrictions?
- **Environment Promotion**: Required approval processes for environment promotion?
- **Automated Testing**: Required testing gates? Performance testing requirements?
- **Monitoring Integration**: Required monitoring/logging tools (Splunk, DataDog, etc.)?

#### Organizational Policies
- **Open Source**: Open source library approval process? Restricted licenses?
- **Third-party Services**: Restrictions on external services (APIs, SaaS tools)?
- **Data Handling**: Data residency requirements? Encryption standards?
- **Backup/Recovery**: Required backup strategies? Disaster recovery requirements?
- **Documentation**: Required documentation standards? Wiki/confluence integration?

### 4. Include Code Generation Questions
- EMBED ALL additional targeted questions directly in the plan document using [Answer]: tag format about:

#### Coding Standards and Style
- Code formatting and style guidelines
- Naming conventions for files, classes, functions
- Documentation standards and requirements
- Code review and quality gates

#### Project Organization
- Folder structure and project layout
- Module organization and separation
- Configuration file management
- Asset and resource organization

#### Technology Stack
- **Frontend technology** (if applicable): React, Vue, Angular, vanilla JS, etc.
- **Backend technology** (if applicable): Node.js, Python, Java, .NET, etc.
- **Database technology**: PostgreSQL, MySQL, MongoDB, etc.
- **Static data management approach**: JSON files, configuration, seed data
- **Deployment platform preferences**: AWS, Azure, GCP, on-premise
- **Infrastructure as Code (IaaC) requirements**: Terraform, CloudFormation, etc.

#### Development Environment
- Development environment setup requirements
- Local development tools and dependencies
- Environment configuration management
- Development workflow and processes

#### Testing Strategy
- Unit testing framework and approach
- Integration testing strategy
- End-to-end testing requirements
- Test coverage expectations
- Mocking and test data strategies

#### Database and Data Management
- Database migration strategy
- Data seeding and initialization
- Backup and recovery procedures
- Data validation and constraints

#### Build and Deployment
- Build system and automation (Docker, native builds, etc.)
- Deployment pipeline preferences (GitHub Actions, GitLab CI, Jenkins, etc.)
- Environment promotion strategy (dev → staging → production)
- Rollback and recovery procedures
- Container orchestration preferences (Docker Compose, Kubernetes, etc.)
- Infrastructure provisioning approach (manual, Terraform, CloudFormation)
- Monitoring and logging setup (application metrics, health checks)
- Database migration strategy in deployment pipeline

#### Code Quality Standards
- Static code analysis tools
- Performance monitoring and optimization
- Security scanning and compliance
- Dependency management and updates

### 4. Generate Default Component-Based Generation Plan
Create a default recommended plan based on component dependency matrix:

#### Default Plan Structure
- **ALWAYS START WITH Initial Setup Phase**: Organizational infrastructure setup (proxy, repos, build tools, compliance) - MUST BE FIRST
- Use component dependency matrix to determine component order: Level 0 (no deps) → Level 1 (depends on Level 0) → Level 2, etc.
- **Default layer order per component**: Business Logic → Infrastructure → Interface/API → Integration Testing
- **Default deployment timing**: Deployment infrastructure setup after first component completion
- Each step should have a checkbox [ ] for execution tracking

#### Default Plan Example Format
```
[ ] Initial Setup Phase: Organizational Infrastructure Setup
    - [ ] Configure proxy/firewall settings
    - [ ] Setup internal repositories (Nexus/Artifactory)
    - [ ] Configure Docker registry access
    - [ ] Setup build tools and security scanning
    - [ ] Configure CI/CD pipeline foundations
    Stories: [ ] US-ORG-001: Development Environment Setup

[ ] Component A (Level 0): Business Logic → Infrastructure → Interface/API → Integration Testing
    [ ] Business Logic Layer:
        - [ ] Generate User entity with business rules
        - [ ] Generate unit tests for User entity
        - [ ] Generate AuthenticationService with validation logic
        - [ ] Generate unit tests for AuthenticationService
        - [ ] Generate business interfaces (IUserRepository, IEmailService)
        - [ ] Generate unit tests for business service interactions
    [ ] Infrastructure Layer:
        - [ ] Generate UserRepository implementation
        - [ ] Generate unit tests for UserRepository
        - [ ] Generate database schema and migrations
        - [ ] Generate unit tests for database operations
        - [ ] Generate EmailService implementation
        - [ ] Generate unit tests for EmailService
    [ ] Interface/API Layer:
        - [ ] Generate UserController with endpoints
        - [ ] Generate unit tests for UserController
        - [ ] Generate request/response DTOs
        - [ ] Generate unit tests for DTOs and validation
        - [ ] Generate API middleware
        - [ ] Generate unit tests for middleware
    [ ] Integration Testing:
        - [ ] Generate end-to-end component tests
        - [ ] Generate integration test scenarios
    Stories: [ ] US-001: User Registration, [ ] US-002: User Login

[ ] Deployment Infrastructure Setup:
    - [ ] Generate Docker files and container configuration
    - [ ] Generate unit tests for deployment configuration
    - [ ] Generate Kubernetes manifests
    - [ ] Generate unit tests for infrastructure code
    - [ ] Generate CI/CD pipeline configuration
    - [ ] Generate unit tests for pipeline scripts
    Stories: [ ] US-DEV-001: Application Deployment

[ ] Component B (Level 1): Business Logic → Infrastructure → Interface/API → Integration Testing
    [Similar detailed breakdown with explicit code + unit test steps]
    Stories: [ ] US-003: Create Profile, [ ] US-004: Update Profile

[ ] Component C (Level 1): Business Logic → Infrastructure → Interface/API → Integration Testing
    [Similar detailed breakdown with explicit code + unit test steps]
    Stories: [ ] US-005: Search Users, [ ] US-006: View User Details

[ ] Final Integration and Documentation
    Stories: [ ] US-INT-001: End-to-End Integration
```

#### Plan Customization Questions
After generating the default plan, ask user if they want to modify:
- "Do you want to change the component generation order?"
- "Do you want to change the layer order within components (e.g., Repository → Business → Interface)?"
- "Do you want deployment infrastructure at a different time (end of project, after each component, etc.)?"
- "Do you want to skip certain layers for specific components?"
- "Any other custom modifications to this execution plan?"
- **WARNING**: "Note that Initial Setup Phase should remain first to configure organizational infrastructure before code generation begins."

#### Allow Full Plan Customization with Warning
- User can reorder components, layers, or deployment timing
- User can specify different approaches per component
- User can add or remove steps as needed
- **If user moves Initial Setup Phase**: Warn that this may cause issues with proxy/repository access during code generation
- Final plan becomes the execution blueprint for Phase 8, regardless of order

#### Code Generation Layers (Applied Per Component - Clean Architecture Order)
For each component in the generation order, include explicit steps for applicable layers:
- **Business Logic Layer**: 
  - Generate pure business models, business rules, business services
  - Generate unit tests for each business logic component
  - Generate business interfaces (contracts)
  - Generate unit tests for business service interactions
- **Infrastructure Layer**: 
  - Generate repository implementations, database schemas, external service clients
  - Generate unit tests for each infrastructure component
  - Generate configurations and setup code
  - Generate unit tests for database operations and external integrations
- **Interface/API Layer**: 
  - Generate API endpoints, controllers, request/response handling
  - Generate unit tests for each API component
  - Generate API documentation and validation
  - Generate unit tests for DTOs, validation, and middleware
- **Integration Testing Layer**: 
  - Generate end-to-end component testing
  - Generate integration test scenarios and deployment configurations

#### Component Layer Applicability Questions
Include questions about which layers apply to each component type:
- Which components have core business logic that needs business modeling and unit testing?
- Which components require database persistence (infrastructure layer) and corresponding unit tests?
- Which components expose external interfaces (APIs, UI) and need API unit testing?
- Which components handle external integrations or third-party services and need integration unit tests?
- Are there components that are purely business logic with no infrastructure needs?
- Which components need end-to-end integration testing beyond unit tests?

### 5. Map Stories to Plan Components
- Reference user stories from `aidlc-docs/story-artifacts/stories.md`
- Map each story to appropriate component(s) and layer(s)
- Include story titles and IDs in the plan for traceability
- Ensure all user stories are covered in the code generation plan
- Add deployment and integration stories as needed

### 6. Store Default Code Plan
- Save the default recommended code generation plan in `aidlc-docs/plans/` directory
- Filename: `code-generation-plan.md`
- Include all [Answer]: tags for user input
- Include the default execution plan with checkboxes
- Include story mapping with checkboxes for each story
- Include plan customization questions
- Ensure plan covers all aspects of code generation and all user stories

### 6. Request User Input
- Ask user to fill in all [Answer]: tags directly in the code generation plan document for audit trail
- Emphasize importance of technical stack decisions
- Provide clear instructions on how to complete the [Answer]: tags

### 7. Collect Answers
- Wait for user to provide answers to all questions using [Answer]: tags in the document
- Do not proceed until ALL [Answer]: tags are completed
- Review the document to ensure no [Answer]: tags are left blank

### 8. ANALYZE ANSWERS (MANDATORY)
Before proceeding, you MUST carefully review all user answers for:
- **Vague or ambiguous responses**: "mix of", "somewhere between", "not sure", "depends"
- **Undefined criteria or terms**: References to concepts without clear definitions
- **Contradictory answers**: Responses that conflict with each other
- **Missing implementation details**: Answers that lack specific guidance
- **Answers that combine options**: Responses that merge different approaches without clear decision rules

### 9. MANDATORY Follow-up Questions
If the analysis in step 8 reveals ANY ambiguous answers, you MUST:
- Add specific follow-up questions to the plan document using [Answer]: tags
- DO NOT proceed to approval until all ambiguities are resolved
- Examples of required follow-ups:
  - "You mentioned 'mix of A and B' - what specific criteria should determine when to use A vs B?"
  - "You said 'somewhere between A and B' - can you define the exact middle ground approach?"
  - "You indicated 'not sure' - what additional information would help you decide?"
  - "You mentioned 'depends on complexity' - how do you define complexity levels?"

### 10. Log Approval Prompt
- Before asking for approval, log the prompt with timestamp in `aidlc-docs/audit.md`
- Include the complete approval prompt text
- Use ISO 8601 timestamp format

### 11. Wait for Explicit Approval
- Do not proceed until the user explicitly approves the code generation approach
- Approval must be clear and unambiguous
- If user requests changes, update the plan and repeat the approval process

### 12. Record Approval Response
- Log the user's approval response with timestamp in `aidlc-docs/audit.md`
- Include the exact user response text
- Mark the approval status clearly

### 13. Update Progress
- Mark Phase 7 complete in `aidlc-state.md`
- Update the "Current Status" section
- Prepare for transition to Phase 8 (Iterative Code Generation)