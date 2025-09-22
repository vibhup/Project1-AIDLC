# Error Handling and AWS Research Requirements

## MANDATORY: Complete Error Resolution Rule

### Rule Overview
**CRITICAL**: Never skip steps or mark phases as complete unless ALL issues and errors are completely resolved, unless explicitly requested by the user.

### When This Rule Applies
- Any AWS deployment failures or configuration errors
- Missing dependencies or package installation issues
- Test failures or validation errors
- Infrastructure setup problems
- Code compilation or runtime errors
- Any technical implementation issues

### Mandatory Error Resolution Process
1. **Identify All Errors**: Document every error, warning, or failure encountered
2. **Research Solutions**: Use AWS documentation and official sources for resolution
3. **Implement Fixes**: Apply complete solutions, not workarounds
4. **Validate Resolution**: Verify that fixes actually resolve the issues
5. **Only Then Proceed**: Mark steps complete only after full validation

### Prohibited Actions
- **NEVER** mark checkboxes as [x] if errors remain unresolved
- **NEVER** skip to next phase with outstanding issues
- **NEVER** assume errors will resolve themselves later
- **NEVER** use workarounds without user explicit approval
- **NEVER** proceed without validating that fixes work

### Exception Handling
- **User Explicit Request**: Only skip error resolution if user explicitly asks to skip
- **Alternative Approaches**: Offer alternative solutions when primary approach fails
- **Escalation**: Clearly communicate when issues require user intervention

## MANDATORY: AWS Documentation Research Rule

### Rule Overview
**CRITICAL**: For ALL AWS-related implementations, commands, configurations, and troubleshooting, you MUST thoroughly research AWS official documentation before implementation.

### Research Requirements
1. **Before Any AWS Command**: Research the exact syntax, parameters, and requirements
2. **Before Infrastructure Setup**: Study CloudFormation/CDK documentation for correct resource configuration
3. **Before Service Integration**: Review AWS service documentation for proper integration patterns
4. **Before Troubleshooting**: Check AWS troubleshooting guides and error documentation

### Mandatory Research Sources
- **Primary**: AWS Official Documentation (docs.aws.amazon.com)
- **Secondary**: AWS CLI Command Reference
- **Tertiary**: AWS CloudFormation User Guide
- **Additional**: AWS Best Practices and Architecture Guides

### Research Process
1. **Search AWS Documentation**: Use awssearch_documentation tool for relevant topics
2. **Read Complete Guides**: Use awsread_documentation tool for detailed information
3. **Verify Syntax**: Confirm exact command syntax and parameter requirements
4. **Check Prerequisites**: Ensure all prerequisites and dependencies are met
5. **Validate Approach**: Confirm the approach aligns with AWS best practices

### Implementation Requirements
- **Document Research**: Reference the AWS documentation sources used
- **Explain Decisions**: Justify implementation choices based on AWS guidance
- **Follow Best Practices**: Implement according to AWS recommended patterns
- **Handle Errors Properly**: Use AWS-documented error handling approaches

### Prohibited Actions
- **NEVER** implement AWS resources without consulting documentation
- **NEVER** use outdated or deprecated AWS syntax
- **NEVER** assume AWS service behavior without verification
- **NEVER** skip prerequisite checks for AWS services
- **NEVER** ignore AWS service limits or constraints

## Integration with AI-DLC Workflow

### Phase Completion Criteria
- All technical errors must be resolved before marking phases complete
- All AWS implementations must be validated against official documentation
- All dependencies must be properly installed and tested
- All infrastructure must be successfully deployed and verified

### Quality Gates
- **Phase 9 NFR Implementation**: Cannot complete until all setup issues are resolved
- **AWS Infrastructure**: Must successfully deploy without errors
- **Code Validation**: All tests must pass before proceeding
- **Dependency Management**: All required packages must be properly installed

### User Communication
- Clearly communicate when errors prevent phase completion
- Provide specific details about what needs to be resolved
- Offer multiple solution approaches when possible
- Request user guidance only when technical solutions are exhausted

## Examples of Proper Error Handling

### AWS CloudFormation Failure
```
❌ INCORRECT: "CloudFormation failed, marking as complete anyway"
✅ CORRECT: "CloudFormation failed due to ElastiCache configuration. Researching AWS ElastiCache documentation to fix the template before proceeding."
```

### Missing Dependencies
```
❌ INCORRECT: "Tests fail due to missing bcrypt, but code structure is complete"
✅ CORRECT: "Tests fail due to missing bcrypt dependency. Adding bcrypt to package.json and validating tests pass before marking step complete."
```

### AWS Service Limits
```
❌ INCORRECT: "Using service without checking limits"
✅ CORRECT: "Researching AWS service limits and quotas in documentation before implementing solution."
```

## Enforcement
- This rule OVERRIDES all other workflow rules when errors are present
- No exceptions without explicit user approval
- All AI-DLC phases must comply with these error handling requirements
- Quality over speed - proper resolution is more important than fast completion
