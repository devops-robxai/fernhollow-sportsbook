# Sample analytics events

`events.csv` is fictional, anonymised product analytics for the Fernhollow Sportsbook prototype: 4 weeks of client events, 9 Nov to 6 Dec 2026 (timestamps in UTC). No real customers, no real bets.

Regenerate it (same seed, same file): `node scripts/generate-events.mjs`

| Column | Meaning |
| --- | --- |
| event_id | Unique event id |
| timestamp | ISO 8601, UTC |
| user_id | Anonymised user id |
| session_id | One visit |
| event_name | fixture_view, odds_format_toggle, add_to_slip, stake_entered, limit_warning_shown, odds_changed_on_slip, slip_abandoned, bet_placed, cashout_interest_click |
| platform | ios, android, mobile_web, desktop |
| app_version | 0.3.2 (first 2 weeks), 0.4.0 |
| odds_format | Odds format shown when the event fired (decimal or fractional) |
| market_type | For fixture_view and add_to_slip: match_result, over_under, both_teams_to_score, handicap |
| slip_type | single or accumulator |
| selection_count | Selections on the slip |
| stake_eur | Stake entered, in EUR |

Event notes: `slip_abandoned` fires when a slip with a stake is left without placing a bet. `odds_changed_on_slip` fires when a price on an open slip moves. `cashout_interest_click` is a tap on the "Cash Out · soon" button in My bets (the feature is not built yet).
