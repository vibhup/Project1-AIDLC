# Enhanced Software Development Workflow - Microservices Path

## Overview
This workflow continues from Phase 4 (Architecture Decision) when the user has chosen the MICROSERVICES approach.

## Prerequisites
- Phases 1-4 from core-workflow.md must be complete
- Architecture decision recorded as MICROSERVICES in architectural-decisions.md
- aidlc-state.md has been updated with microservices-specific phases

## Phase 5: Unit of Work Planning
1. Load all steps from `phases/microservices/microservices-phase5-unit-planning.md`
2. Execute the steps loaded from `phases/microservices/microservices-phase5-unit-planning.md`
3. **MANDATORY ANSWER ANALYSIS**: Before proceeding to approval, you MUST carefully review all user answers for:
   - Vague or ambiguous responses ("mix of", "somewhere between", "not sure")
   - Undefined criteria or terms
   - Contradictory answers
   - Missing implementation details
   - Answers that combine options without clear decision rules
4. **MANDATORY Follow-up Questions**: If the analysis reveals ANY ambiguous answers, you MUST add specific follow-up questions to the plan document using [Answer]: tags. DO NOT proceed to approval until all ambiguities are resolved.
5. **Ask for Confirmation and WAIT**: Ask: "Unit of work planning complete. Are you ready to begin with Units of Work Generation?" - DO NOT PROCEED until user confirms

## Phase 6: Units of Work Generation
1. Load all steps from `phases/microservices/microservices-phase6-unit-generation.md`
2. Execute the steps loaded from `phases/microservices/microservices-phase6-unit-generation.md`
3. **Ask for Confirmation and WAIT**: Ask: "Units of work generation complete. Are you ready to begin with Per-Unit Design Phase?" - DO NOT PROCEED until user confirms

## Phase 7a: Unit Design Planning
1. Load all steps from `phases/microservices/microservices-phase7a-unit-design-planning.md`
2. Execute the steps loaded from `phases/microservices/microservices-phase7a-unit-design-planning.md`
3. **MANDATORY ANSWER ANALYSIS**: Before proceeding to approval, you MUST carefully review all user answers for:
   - Vague or ambiguous responses ("mix of", "somewhere between", "not sure")
   - Undefined criteria or terms
   - Contradictory answers
   - Missing implementation details
   - Answers that combine options without clear decision rules
4. **MANDATORY Follow-up Questions**: If the analysis reveals ANY ambiguous answers, you MUST add specific follow-up questions to the plan document using [Answer]: tags. DO NOT proceed to approval until all ambiguities are resolved.
5. **Ask for Confirmation and WAIT**: Ask: "Unit design planning complete for [unit-name]. Are you ready to begin with Unit Design Implementation?" - DO NOT PROCEED until user confirms

## Phase 7b: Unit Design Implementation
1. Load all steps from `phases/microservices/microservices-phase7b-unit-design-implementation.md`
2. Execute the steps loaded from `phases/microservices/microservices-phase7b-unit-design-implementation.md`
3. **Ask for Confirmation and WAIT**: Ask: "Unit design implementation complete for [unit-name]. Are you ready to continue with Per-Unit NFR Planning or select another unit for design?" - DO NOT PROCEED until user confirms

## Phase 8: Per-Unit NFR Planning
1. Load all steps from `phases/microservices/microservices-phase8-unit-nfr-planning.md`
2. Execute the steps loaded from `phases/microservices/microservices-phase8-unit-nfr-planning.md`
3. **Ask for Confirmation and WAIT**: Ask: "Per-unit NFR planning complete. Are you ready to begin with Per-Unit NFR Implementation?" - DO NOT PROCEED until user confirms

## Phase 9: Per-Unit NFR Implementation
1. Load all steps from `phases/microservices/microservices-phase9-unit-nfr-implementation.md`
2. Execute the steps loaded from `phases/microservices/microservices-phase9-unit-nfr-implementation.md`
3. **Ask for Confirmation and WAIT**: Ask: "Per-unit NFR implementation complete. Are you ready to begin with Per-Unit Code Plan Generation?" - DO NOT PROCEED until user confirms

## Phase 10: Per-Unit Code Plan Generation
1. Load all steps from `phases/microservices/microservices-phase10-unit-code-plan.md`
2. Execute the steps loaded from `phases/microservices/microservices-phase10-unit-code-plan.md`
3. **Ask for Confirmation and WAIT**: Ask: "Per-unit code plan generation complete. Are you ready to begin with Per-Unit Code Implementation?" - DO NOT PROCEED until user confirms

## Phase 11: Per-Unit Code Implementation
**Note**: Teams work independently on their chosen units

1. Load all steps from `phases/microservices/microservices-phase11-unit-code-implementation.md`
2. Execute the steps loaded from `phases/microservices/microservices-phase11-unit-code-implementation.md`
3. **Ask for Next Action**: Ask: "Unit code implementation complete for [unit-name]. Would you like to work on another unit or are all units complete?" 
4. **If Another Unit**: Return to Phase 8 (Per-Unit NFR Planning) to select and work on a different unit
5. **If All Complete**: Ask: "All units complete. Are you ready to finalize the microservices implementation?" - DO NOT PROCEED until user confirms

## CRITICAL: Plan-Level Checkbox Enforcement

### MANDATORY RULES
1. **NEVER complete work without updating plan checkboxes**
2. **IMMEDIATELY mark [x] after completing ANY step in plan files**
3. **Must happen in SAME interaction where work is completed**
4. **NO EXCEPTIONS**: Every plan step MUST be tracked

### Two-Level Tracking
- **Plan Files**: Mark [x] immediately after completing work
- **aidlc-state.md**: Mark [x] only after user approval

## File Naming Convention
- Unit Plans: aidlc-docs/plans/{unit-name}-design-plan.md
- Unit Designs: aidlc-docs/design-artifacts/{unit-name}/domain-model.md
- Unit Code Plans: aidlc-docs/plans/{unit-name}-code-generation-plan.md