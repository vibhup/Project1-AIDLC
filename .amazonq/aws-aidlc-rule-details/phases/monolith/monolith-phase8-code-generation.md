# Phase 8: Iterative Code Generation (Monolith) - Detailed Steps

## Step-by-Step Execution

### 1. Execute Code Generation Plan
- Follow the approved code generation plan exactly as written in `code-generation-plan.md`
- Generate code according to the technology stack and standards specified in Phase 7
- Maintain consistency with design artifacts from Phase 6
- Execute steps in the exact order specified in the plan document

### 2. MANDATORY PLAN AND STORY UPDATE
- For each step completed in any component generation, mark the corresponding step [x] in code-generation-plan.md
- **Mark associated stories as complete [x]** when their implementation is finished
- This must happen immediately after completing the work
- Never complete work without updating both plan checkboxes and story checkboxes
- Update in the SAME interaction where work is completed

### 3. Execute Each Plan Step with Story Tracking
For each step in the approved plan:
- Execute the step exactly as described in the plan document
- Generate code layers in the order specified for each component in the plan
- Create unit tests as specified in the plan
- Create integration tests as specified in the plan
- Update component documentation as specified in the plan
- **MANDATORY**: Mark completed steps [x] in code-generation-plan.md immediately after completion
- **MANDATORY**: Mark associated stories [x] when their functionality is implemented and tested

### 4. Follow Plan-Specified Generation Pattern
Execute code generation exactly as specified in the approved plan:

#### Execute Plan Steps in Order
- Follow the exact sequence defined in `code-generation-plan.md`
- Generate layers in the order specified for each component
- Apply the technology stack and standards as defined in the plan
- **MANDATORY**: Update plan checkboxes [x] for each completed step

#### Common Layer Types (as specified in plan)
When plan specifies these layers, execute accordingly:

**Business Logic Layer** (if specified in plan):
- Generate business models, business rules, business services
- Generate unit tests for each business logic component
- Define business interfaces and contracts
- Generate unit tests for business service interactions
- Create business utilities and corresponding unit tests

**Infrastructure Layer** (if specified in plan):
- Implement repository patterns and database schemas
- Generate data access layer and external service clients
- Create configuration and unit tests

**Interface/API Layer** (if specified in plan):
- Generate API endpoints and request handling
- Implement validation and API documentation
- Add middleware and unit tests

**Integration Testing** (if specified in plan):
- Generate integration tests and deployment configs
- Test complete component functionality

**Deployment Infrastructure** (if specified in plan):
- Generate Docker files, CI/CD pipelines, environment configs
- Create health checks and deployment documentation

### 5. After Each Plan Milestone
Execute these steps after completing major milestones as defined in the plan:
- **Verify story completion**: Confirm all stories associated with the milestone are marked [x]
- **Log approval prompt**: Record prompt with timestamp in `aidlc-docs/audit.md`
- **Request user review and approval**: Get explicit approval for milestone completion
- **Record approval response**: Log user response with timestamp in `aidlc-docs/audit.md`
- **Update progress**: Mark milestone progress in aidlc-state.md
- **Update story status**: Report which stories were completed in this milestone
- **Remind user to commit code**: Encourage git commits for version control
- **Execute any deployment steps**: If specified in the plan for this milestone
- **Run any testing steps**: If specified in the plan for this milestone

### 6. Final Integration
Execute after all phases are complete:
- **Verify all stories complete**: Confirm all user stories are marked [x] in the plan
- **Ensure all components work together**: Integration testing and validation
- **Run full test suite**: Execute all unit and integration tests
- **Generate final documentation**: README, API docs, deployment guides
- **Perform final validation**: Verify all requirements and stories are met
- **Generate story completion report**: Summary of all implemented user stories
- **Mark Phase 8 complete**: Update aidlc-state.md with completion status

### Code Generation Guidelines
- **Follow the plan**: Execute exactly what is specified in the approved plan document
- **Follow approved standards**: Use coding standards specified in Phase 7
- **Maintain consistency**: Ensure consistent patterns across all components
- **Include error handling**: Implement proper error handling and logging
- **Add comprehensive tests**: Unit tests for all business logic, integration tests for APIs
- **Document as you go**: Include inline documentation and README files
- **Security considerations**: Implement security best practices throughout
- **Performance optimization**: Consider performance implications in code generation