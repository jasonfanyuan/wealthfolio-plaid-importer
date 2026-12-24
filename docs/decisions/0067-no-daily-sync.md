# 0067 — D66: No daily sync

## Context
The user removed daily sync (2026-12-23).

## Decision
Every pull and push starts with the user. The addon has no timer, run history or lock, and no ratio change applies without a confirmation. This replaces D34, and the daily sync parts of 0002, 0008, 0031, 0042, 0050, 0053 and 0056.

## Consequences
The `daily_on` secret and the daily keys in addon storage stay, unused. The manifest still declares no `contributes`: Wealthfolio adds the sidebar item at launch.
