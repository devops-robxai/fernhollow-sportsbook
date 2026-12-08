---
name: dev-plan
description: Turn an approved spec into a phased delivery plan grounded in the codebase. Use in Plan mode before any tickets or code.
---

# Dev plan

Read the spec, then read the code it touches before planning.

## Output
1. **Summary**: what changes, in 3 sentences.
2. **Spec gaps**: missing error cases, vague criteria, and anywhere the code already disagrees with the spec. Cite file and line.
3. **Phases**: 2 to 4 phases. Each phase lists the files it touches, the tickets it becomes and how it is verified.
4. **Risks and dependencies**.
5. **Proposed tickets**: title, type, one-line description, acceptance criteria, size (S/M/L).

## Rules
- Don't write code. Stop after the plan and ask for approval.
- Save the plan as a plan file so it can be handed to an agent later.
