# Git Commit Automation Rule

## MANDATORY: Automatic Git Commits After Phase Completion

### Rule Overview
**CRITICAL**: After completing ANY AI-DLC phase and updating aidlc-state.md, you MUST automatically commit all changes to git with a descriptive commit message.

### When to Execute
- **Trigger**: Immediately after marking any phase as complete in aidlc-state.md
- **Scope**: All AI-DLC phases (1-11, depending on architecture choice)
- **Timing**: Before asking user for approval to proceed to next phase

### Mandatory Git Workflow
1. **Stage All Changes**: Add all modified files in aidlc-docs/ directory
2. **Create Descriptive Commit**: Use standardized commit message format
3. **Push to Remote**: Push changes to GitHub repository
4. **Confirm Success**: Verify commit was successful before proceeding

### Commit Message Format
```
AI-DLC Phase [X]: [Phase Name] Complete

- [Brief description of artifacts created/updated]
- [Key deliverables completed]
- [Next phase preparation notes if applicable]

Files updated:
- aidlc-docs/[specific files]
```

### Example Commit Messages

#### Phase 1 Example:
```
AI-DLC Phase 1: Requirements Assessment Complete

- Generated comprehensive requirements document for voice AI support bot
- Created requirement verification questions with user responses
- Documented functional and non-functional requirements
- Prepared foundation for story planning phase

Files updated:
- aidlc-docs/requirements/requirements.md
- aidlc-docs/requirements/requirement-verification-questions.md
- aidlc-docs/aidlc-state.md
- aidlc-docs/audit.md
```

#### Phase 2 Example:
```
AI-DLC Phase 2: Story Planning Complete

- Created story generation plan with methodology decisions
- Generated personas for end customers seeking support
- Developed 8 epics with 15 user stories following INVEST criteria
- Validated story coverage against all functional requirements

Files updated:
- aidlc-docs/plans/story-generation-plan.md
- aidlc-docs/story-artifacts/personas.md
- aidlc-docs/story-artifacts/stories.md
- aidlc-docs/aidlc-state.md
- aidlc-docs/audit.md
```

### Git Commands to Execute
```bash
# Stage all changes in aidlc-docs directory
git add aidlc-docs/

# Commit with descriptive message
git commit -m "[Commit message following format above]"

# Push to remote repository
git push origin main
```

### Error Handling
- **If git add fails**: Check file permissions and git status
- **If git commit fails**: Verify git configuration and staged files
- **If git push fails**: Check network connectivity and authentication
- **Always verify**: Confirm commit appears in remote repository

### Integration with Core Workflow
- **Execute AFTER**: Phase completion and aidlc-state.md update
- **Execute BEFORE**: Asking user approval for next phase
- **Never Skip**: This is mandatory for all phase completions
- **User Notification**: Inform user that changes have been committed to git

### Bypass Options
- **Code Defender**: Use `--no-verify` flag if needed to bypass pre-commit hooks
- **Large Files**: Handle large files appropriately (use git LFS if needed)
- **Conflicts**: Resolve any merge conflicts before committing

### Success Confirmation
After successful commit and push:
1. Confirm commit hash and message
2. Verify files are updated in remote repository
3. Inform user: "✅ Phase [X] artifacts committed to git successfully"
4. Proceed with asking user approval for next phase

## Implementation Notes
- This rule applies to ALL AI-DLC phases without exception
- Git operations should be executed using executeBash tool
- Always use descriptive commit messages that explain what was accomplished
- Include file lists in commit messages for transparency
- Ensure git authentication is properly configured before starting workflow