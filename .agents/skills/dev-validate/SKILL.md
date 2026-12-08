---
name: dev-validate
description: Final step of ship-ticket: prove the change works and summarise it for review.
---

# Dev validate

1. Run `pnpm test` and `pnpm build`. Both must pass.
2. Check each AC and say how it was verified (test name or manual step).
3. Summarise the change for a reviewer: what, why, risk, how to test.
4. Draft a comment for the Jira ticket. Don't post it without approval.
