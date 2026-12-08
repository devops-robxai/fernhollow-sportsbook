import type { Fixture } from '../data/fixtures';
import { formatOdds, type OddsFormat } from '../lib/odds';
import type { SlipItem } from '../lib/slip';

interface Props {
  fixtures: Fixture[];
  format: OddsFormat;
  slip: SlipItem[];
  onToggle: (item: SlipItem) => void;
}

export default function FixtureList({ fixtures, format, slip, onToggle }: Props) {
  const leagues = [...new Set(fixtures.map((f) => f.league))];
  const selected = new Set(slip.map((i) => i.selectionId));
  return (
    <section className="fixtures">
      {leagues.map((league) => (
        <div key={league} className="league">
          <h2>{league}</h2>
          {fixtures
            .filter((f) => f.league === league)
            .map((f) => (
              <div key={f.id} className="fixture">
                <div className="fixture-info">
                  <span className="teams">{f.home} v {f.away}</span>
                  <span className="kickoff">{f.kickoff} · {f.market.name}</span>
                </div>
                <div className="prices">
                  {f.market.selections.map((s) => (
                    <button
                      key={s.id}
                      className={selected.has(s.id) ? 'price selected' : 'price'}
                      onClick={() =>
                        onToggle({
                          selectionId: s.id,
                          fixtureId: f.id,
                          fixtureName: `${f.home} v ${f.away}`,
                          league: f.league,
                          label: s.label,
                          odds: s.odds,
                        })
                      }
                    >
                      <span className="price-label">{s.label === f.home ? '1' : s.label === 'Draw' ? 'X' : '2'}</span>
                      <span className="price-odds">{formatOdds(s.odds, format)}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
        </div>
      ))}
    </section>
  );
}
