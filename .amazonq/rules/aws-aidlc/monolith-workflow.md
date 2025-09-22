# Enhanced Software Development Workflow - Monolith Path

## Overview
This workflow continues from Phase 4 (Architecture Decision) when the user has chosen the MONOLITH approach. 
This file should only be referenced when `aidlc-docs/design-artifacts/architectural-decisions.md` indicates MONOLITH was chosen.

## Prerequisites
- Phases 1-4 from core-workflow.md must be complete
- Architecture decision recorded as MONOLITH in architectural-decisions.md
- aidlc-state.md has been updated with monolith-specific phases (5-10)

## Phase 5: Design Planning
1. Load all steps from `phases/monolith/monolith-phase5-design-planning.md`
2. Execute the steps loaded from `phases/monolith/monolith-phase5-design-planning.md`
3. **MANDATORY ANSWER ANALYSIS**: Before proceeding to approval, you MUST carefully review all user answers for:
   - Vague or ambiguous responses ("mix of", "somewhere between", "not sure")
   - Undefined criteria or terms
   - Contradictory answers
   - Missing implementation details
   - Answers that combine options without clear decision rules
4. **MANDATORY Follow-up Questions**: If the analysis reveals ANY ambiguous answers, you MUST add specific follow-up questions to the plan document using [Answer]: tags. DO NOT proceed to approval until all ambiguities are resolved.
5. **Ask for Confirmation and WAIT**: Ask: "Design planning complete. Are you ready to begin with Design Implementation?" - DO NOT PROCEED until user confirms

## Phase 6: Design Implementation
1. Load all steps from `phases/monolith/monolith-phase6-design-generation.md`
2. Execute the steps loaded from `phases/monolith/monolith-phase6-design-generation.md`
3. **Ask for Confirmation and WAIT**: Ask: "Design implementation complete. Are you ready to begin with NFR + Setup Planning?" - DO NOT PROCEED until user confirms

## Phase 7: NFR + Setup Planning
1. Load all steps from `phases/monolith/monolith-phase7-nfr-planning.md`
2. Execute the steps loaded from `phases/monolith/monolith-phase7-nfr-planning.md`
3. **MANDATORY ANSWER ANALYSIS**: Before proceeding to approval, you MUST carefully review all user answers for:
   - Vague or ambiguous responses ("mix of", "somewhere between", "not sure")
   - Undefined criteria or terms
   - Contradictory answers
   - Missing implementation details
   - Answers that combine options without clear decision rules
4. **MANDATORY Follow-up Questions**: If the analysis reveals ANY ambiguous answers, you MUST add specific follow-up questions to the plan document using [Answer]: tags. DO NOT proceed to approval until all ambiguities are resolved.
5. **Ask for Confirmation and WAIT**: Ask: "NFR + Setup planning complete. Are you ready to begin with NFR + Setup Implementation?" - DO NOT PROCEED until user confirms

## Phase 8: NFR + Setup Implementation
1. Load all steps from `phases/monolith/monolith-phase8-nfr-implementation.md`
2. Execute the steps loaded from `phases/monolith/monolith-phase8-nfr-implementation.md`
3. **Ask for Confirmation and WAIT**: Ask: "NFR + Setup implementation complete. Are you ready to begin with Code Plan Generation?" - DO NOT PROCEED until user confirms

## Phase 9: Code Plan Generation
1. Load all steps from `phases/monolith/monolith-phase9-code-plan-generation.md`
2. Execute the steps loaded from `phases/monolith/monolith-phase9-code-plan-generation.md`
3. **Ask for Confirmation and WAIT**: Ask: "Code plan generation complete. Are you ready to begin with Code Implementation?" - DO NOT PROCEED until user confirms

## Phase 10: Code Implementation
1. Load all steps from `phases/monolith/monolith-phase10-code-implementation.md`
2. Execute the steps loaded from `phases/monolith/monolith-phase10-code-implementation.md`
3. **Ask for Confirmation and WAIT**: Ask: "Code implementation complete. Are you ready to finalize the monolith implementation?" - DO NOT PROCEED until user confirms

## CRITICAL: Plan-Level Checkbox Enforcement for Monolith

### MANDATORY RULES FOR MONOLITH PLAN EXECUTION
1. **NEVER complete any design or code generation work without updating plan checkboxes**
2. **IMMEDIATELY after completing ANY step described in design-generation-plan.md or code-generation-plan.md, mark that step [x]**
3. **This must happen in the SAME interaction where the work is completed**
4. **Example**: When creating domain model, mark "Generate domain model with entities and relationships" as [x] in design-generation-plan.md
5. **NO EXCEPTIONS**: Every plan step completion MUST be tracked with checkbox updates

### Two-Level Checkbox Tracking System
The workflow uses a two-level checkbox tracking system:

#### 1. Plan-Level Execution Tracking (Plan Files)
- **Purpose**: Track detailed execution progress within each phase
- **Location**: Individual plan files (design-generation-plan.md, code-generation-plan.md, etc.)
- **When to Update**: Mark steps [x] as you complete the specific work described in that step
- **MANDATORY**: Update immediately after completing work, never skip this step

#### 2. Phase-Level Progress Tracking (aidlc-state.md)
- **Purpose**: Track overall workflow progress across phases
- **Location**: aidlc-docs/aidlc-state.md
- **When to Update**: Mark phases [x] only when the entire phase is complete and approved by user

### Mandatory Update Rules
- **Plan Files**: Update checkboxes [x] immediately after completing each step's work
- **aidlc-state.md**: Update phase checkboxes [x] only after user approval to proceed
- **Current Status**: Always update the "Current Status" section in aidlc-state.md after any progress
- **Same Interaction**: All progress updates must happen in the SAME interaction where work is completed
- **Never Skip**: Never end an interaction without updating progress tracking

## Key Principles for Monolith Path
- Design the system holistically first, then decompose into modules
- Create module story map to link user stories to modules
- Use component dependency matrix to determine module implementation order
- Phase 9 creates detailed plan with explicit steps for each module in dependency order
- Phase 10 executes the plan step-by-step: Business Logic → Test → Summary → API → Test → Summary → Repository → Test → Summary → Deploy Code Gen+Update → Deploy → Next Module
- Plan is the single source of truth - Phase 10 has no hardcoded logic
- Maintain monolith cohesion while organizing into logical modules
- Focus on internal module boundaries and interfaces
- Ensure all modules integrate seamlessly within single deployment unit
- **MANDATORY**: Use the two-level checkbox tracking system (plan files + aidlc-state.md)
- **MANDATORY**: Update plan file checkboxes [x] immediately after completing each step's work
- **MANDATORY**: Update aidlc-state.md phase checkboxes [x] only after user approval to proceed

## File Naming Convention (Monolith-Specific)
- Design Plan: aidlc-docs/plans/design-plan.md
- NFR + Setup Plan: aidlc-docs/plans/nfr-setup-plan.md
- Code Generation Plan: aidlc-docs/plans/code-generation-plan.md
- Design: aidlc-docs/design-artifacts/design.md
- Domain Model: aidlc-docs/design-artifacts/domain-model.md
- Module Story Map: aidlc-docs/design-artifacts/module-story-map.md
- API Specification: aidlc-docs/design-artifacts/api-specification.yaml
- Component Diagram: aidlc-docs/design-artifacts/component-diagram.md
- Component Dependency Matrix: aidlc-docs/design-artifacts/component-dependency-matrix.md