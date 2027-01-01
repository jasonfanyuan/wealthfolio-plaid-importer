# 0068 — D67: Close lookback

## Context
A day without trading takes an earlier close. The lookback was 7 days, but markets are rarely shut for more than 4 days, so a close more than 5 days old is stale (2026-12-31).

## Decision
A day takes the newest close of that day or of the 5 days before it. With none, there is no market close: a vest keeps price 0 and goes to the to-do report, and the user types the price. No older close is used for it. This replaces the 7 days in D18.

## Consequences
Openings keep their other fallbacks (D18).
