# Phase 5: Design Planning (Monolith) - Detailed Steps

## Step-by-Step Execution

### 1. Create Design Plan
- Generate a comprehensive plan with step-by-step execution checklist for monolith design methodology and approach
- Each step and sub-step should have a checkbox []
- Focus on methodology and approach, not specific code implementations

### 2. Include All Design Questions
- EMBED ALL targeted design questions directly in the plan document using [Answer]: tag format about:
  - **Architecture patterns**: layered, hexagonal, clean architecture, onion architecture, etc.
  - **Technology stack preferences**: programming language, frameworks, libraries
  - **Database design approach**: relational vs NoSQL, ORM vs raw SQL, migration strategy
  - **API design standards**: REST vs GraphQL, versioning strategy, documentation approach
  - **Component organization strategy**: modular structure, dependency injection, separation of concerns
  - **Scalability considerations within monolith**: caching, connection pooling, performance optimization
  - **Testing strategy**: unit testing, integration testing, test-driven development approach

### 3. Include Mandatory Design Artifacts in Plan
- **ALWAYS** include these mandatory artifacts in the design plan:
  - [ ] Generate domain-model.md with entities, value objects, and Mermaid diagram
  - [ ] Generate module-dependency-matrix.md with matrix format and Mermaid diagram
  - [ ] Generate module-story-map.md mapping user stories to modules
  - [ ] Generate design.md with overall architecture overview
  - [ ] Generate api-specification.yaml (if external API needed)

### 4. Present Design Options
- Include different monolith design methodologies in the plan document:
  - **Modular Monolith**: Organize by business features/modules with clear boundaries
  - **Layered Architecture**: Traditional n-tier (presentation, business, data) with clear separation
  - **Clean Architecture**: Dependency inversion with business logic at center
  - **Feature-Based Organization**: Group code by business features rather than technical layers
- Explain trade-offs and benefits of each methodology
- Focus on module boundaries and internal organization within single deployment unit

### 5. Store Design Plan
- Save the complete design plan with embedded questions in `aidlc-docs/plans/` directory
- Filename: `design-generation-plan.md`
- Include all [Answer]: tags for user input
- Ensure plan covers all aspects of monolith design

### 6. Request User Input
- Ask user to fill in all [Answer]: tags directly in the design plan document for audit trail
- Emphasize importance of methodology selection and technical decisions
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

### 10. Avoid Implementation Details
- Focus on methodology and approach, not specific code implementations
- Do not discuss specific libraries or frameworks unless part of architectural decision
- Keep focus on design principles and patterns

### 11. Log Approval Prompt
- Before asking for approval, log the prompt with timestamp in `aidlc-docs/audit.md`
- Include the complete approval prompt text
- Use ISO 8601 timestamp format

### 12. Wait for Explicit Approval
- Do not proceed until the user explicitly approves the design approach
- Approval must be clear and unambiguous
- If user requests changes, update the plan and repeat the approval process

### 13. Record Approval Response
- Log the user's approval response with timestamp in `aidlc-docs/audit.md`
- Include the exact user response text
- Mark the approval status clearly

### 14. Update Progress
- Mark Phase 5 complete in `aidlc-state.md`
- Update the "Current Status" section
- Prepare for transition to Phase 6