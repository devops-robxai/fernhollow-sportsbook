---
name: product-scope-size
description: Size and slice backlog items. Use when grooming: flags oversized, duplicate, stale or unclear tickets and proposes T-shirt sizes.
---

# Scope and size

For each ticket, return: size (XS, S, M, L, XL), confidence, and one of **ready**, **needs detail**, **split**, **duplicate of**, **close as stale**.

## Rules
- Anything L or bigger: propose a split into slices that each ship value.
- Duplicates: name the ticket to keep and why. Never close tickets yourself, propose it.
- Stale: In Progress with no update in 30+ days.
- No detail: list the 3 questions the reporter must answer.
- Output a table first, then notes.
