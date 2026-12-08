---
name: ship-ticket
description: Take one Jira ticket from 'ready' to a reviewed change. Orchestrates dev-research, dev-implement and dev-validate.
---

# Ship ticket

Run the child skills in order and stop for approval between them.

1. **dev-research**: read the ticket and the code, confirm the ACs are testable, list the files.
2. **dev-implement**: make the smallest change that meets the ACs, with tests.
3. **dev-validate**: run tests and the build, check each AC, summarise.

## Rules
- One ticket per branch, named `<KEY>-short-title`.
- If the ACs are unclear, stop after dev-research and propose ACs (product-write-acs).
