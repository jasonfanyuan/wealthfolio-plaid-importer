# 0066 — D65: Payee and statement text

## Context
Wealthfolio 3.14 added a payee and a description (the bank's text) to activities. Older versions ignore both fields. When either is set, Wealthfolio leaves the note out of its duplicate key, and two rows with the same key cannot both be saved (2026-12-22).

## Decision
Bank and card rows send Plaid's `merchant_name` as the payee and `name` as the description. The description ends with `plaid:<id>`, so two identical purchases on one day stay two rows. The note does not change: older versions, the duplicate check and the user's rules read it. `minWealthfolioVersion` stays 3.12.0. A new field is added next to the old ones, never in place of them, so one release works on every supported version.

## Consequences
The `plaid:<id>` marker shows in both the note and the description. Raise `minWealthfolioVersion` only when the addon cannot work without a newer host, and say so in the changelog. Investment rows send neither field. Rows already pushed get neither.
