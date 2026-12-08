#!/usr/bin/env node
// Generates data/events.csv: fictional, anonymised product analytics events for the
// Fernhollow Sportsbook prototype. Seeded, so every run gives the same file.
// Usage: node scripts/generate-events.mjs [seed]
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SEED = Number(process.argv[2] ?? 20261210);
const USERS = 1200;
const START = Date.UTC(2026, 10, 9); // Mon 9 Nov 2026, 00:00 UTC
const DAYS = 28; // to Sun 6 Dec 2026

// mulberry32 PRNG
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = rng(SEED);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
function weighted(pairs) {
  const total = pairs.reduce((s, [, w]) => s + w, 0);
  let r = rand() * total;
  for (const [v, w] of pairs) if ((r -= w) < 0) return v;
  return pairs[pairs.length - 1][0];
}
const hex = (n) => Array.from({ length: n }, () => Math.floor(rand() * 16).toString(16)).join('');
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

const PLATFORMS = [['ios', 34], ['android', 30], ['mobile_web', 11], ['desktop', 25]];
const MARKETS = [['match_result', 46], ['over_under', 22], ['both_teams_to_score', 18], ['handicap', 14]];
const isMobile = (p) => p !== 'desktop';

const rows = [];
let eventSeq = 0;
function emit(t, user, session, name, extra = {}) {
  rows.push({
    event_id: 'e_' + (++eventSeq).toString().padStart(6, '0'),
    timestamp: new Date(t).toISOString(),
    user_id: user.id,
    session_id: session.id,
    event_name: name,
    platform: session.platform,
    app_version: session.appVersion,
    odds_format: session.oddsFormat,
    market_type: extra.market_type ?? '',
    slip_type: extra.slip_type ?? '',
    selection_count: extra.selection_count ?? '',
    stake_eur: extra.stake_eur ?? '',
  });
}

for (let u = 0; u < USERS; u++) {
  const user = {
    id: 'u_' + hex(10),
    platform: weighted(PLATFORMS),
    // About 1 in 5 users prefer fractional odds and switch to them.
    fractionalFan: rand() < 0.2,
    accaLover: rand() < 0.45,
  };
  const sessions = 1 + Math.floor(rand() * 4) + (rand() < 0.25 ? 2 : 0);
  for (let s = 0; s < sessions; s++) {
    const day = Math.floor(rand() * DAYS);
    const dow = (day + 1) % 7; // 0 = Sun (9 Nov is a Monday)
    const weekend = dow === 0 || dow === 6;
    const hour = weighted([[9, 1], [12, 2], [14, weekend ? 4 : 1], [17, 3], [19, 5], [20, 5], [21, 3], [22, 1]]);
    let t = START + day * 86400000 + hour * 3600000 + Math.floor(rand() * 3600000);
    // Small share of sessions on another device.
    const platform = rand() < 0.1 ? weighted(PLATFORMS) : user.platform;
    const session = { id: 's_' + hex(12), platform, appVersion: day < 14 ? '0.3.2' : '0.4.0', oddsFormat: 'decimal' };
    const step = () => (t += 4000 + Math.floor(rand() * 60000));

    const views = 1 + Math.floor(rand() * 4);
    for (let v = 0; v < views; v++) {
      emit(step(), user, session, 'fixture_view', { market_type: weighted(MARKETS) });
      if (v === 0 && user.fractionalFan && (s === 0 || rand() < 0.35)) {
        session.oddsFormat = 'fractional';
        emit(step(), user, session, 'odds_format_toggle');
      }
    }

    // Does the user start a slip at all?
    // Pattern 3 (part): sessions on fractional odds start a slip more often.
    if (rand() > (session.oddsFormat === 'fractional' ? 0.75 : 0.6)) continue;
    const wantsAcca = rand() < (user.accaLover ? 0.7 : 0.2);
    const legs = wantsAcca ? 2 + Math.floor(rand() * 4) : 1;
    const slipType = legs > 1 ? 'accumulator' : 'single';
    for (let l = 0; l < legs; l++) {
      emit(step(), user, session, 'add_to_slip', { market_type: weighted(MARKETS), selection_count: l + 1, slip_type: l === 0 ? 'single' : 'accumulator' });
    }
    const stake = Math.round((slipType === 'accumulator' ? 2 + rand() * 18 : 5 + rand() * 45) * 2) / 2;
    emit(step(), user, session, 'stake_entered', { slip_type: slipType, selection_count: legs, stake_eur: stake.toFixed(2) });
    if (stake > 40 || rand() < 0.03) emit(step(), user, session, 'limit_warning_shown', { slip_type: slipType, selection_count: legs, stake_eur: stake.toFixed(2) });

    // Pattern 1: odds moving while the slip is open is a big drop-off point. Accas are exposed more (more legs).
    const oddsChanged = rand() < (slipType === 'accumulator' ? 0.08 + 0.03 * legs : 0.07);
    if (oddsChanged) emit(step(), user, session, 'odds_changed_on_slip', { slip_type: slipType, selection_count: legs });

    // Abandon probability.
    let pAbandon = 0.18;
    if (slipType === 'accumulator') pAbandon += isMobile(platform) ? 0.24 : 0.04; // Pattern 2: mobile accas
    if (oddsChanged) pAbandon += 0.45; // Pattern 1
    if (session.oddsFormat === 'fractional') pAbandon -= 0.12; // Pattern 3: fractional cohort converts better
    pAbandon = clamp(pAbandon, 0.03, 0.92);

    if (rand() < pAbandon) {
      emit(step(), user, session, 'slip_abandoned', { slip_type: slipType, selection_count: legs, stake_eur: stake.toFixed(2) });
    } else {
      emit(step(), user, session, 'bet_placed', { slip_type: slipType, selection_count: legs, stake_eur: stake.toFixed(2) });
      // Pattern 4: Cash Out interest clusters on accumulators (the "Cash Out · soon" button in My bets).
      if (rand() < (slipType === 'accumulator' ? 0.17 + 0.03 * legs : 0.04)) {
        emit(step(), user, session, 'cashout_interest_click', { slip_type: slipType, selection_count: legs, stake_eur: stake.toFixed(2) });
      }
    }
  }
}

rows.sort((a, b) => (a.timestamp < b.timestamp ? -1 : a.timestamp > b.timestamp ? 1 : 0));
rows.forEach((r, i) => (r.event_id = 'e_' + String(i + 1).padStart(6, '0')));
const cols = Object.keys(rows[0]);
const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => r[c]).join(','))].join('\n') + '\n';
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'events.csv');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, csv);
console.log(`Wrote ${rows.length} events for ${USERS} users to data/events.csv (seed ${SEED}).`);
