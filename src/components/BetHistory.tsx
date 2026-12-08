import { useState } from 'react';
import type { Bet } from '../lib/bets';
import { downloadCsv } from '../lib/csv';

export default function BetHistory({ bets }: { bets: Bet[] }) {
  const [notice, setNotice] = useState<string | null>(null);
  if (bets.length === 0) return <p className="muted">No bets yet. Placed bets show up here.</p>;
  return (
    <section className="history">
      <div className="history-head">
        <h2>My bets</h2>
        <button className="secondary" onClick={() => downloadCsv(bets)}>Export CSV</button>
      </div>
      {notice && <p className="ok">{notice}</p>}
      <table>
        <thead>
          <tr>
            <th>Placed</th>
            <th>Type</th>
            <th>Selections</th>
            <th>Stake</th>
            <th>Odds</th>
            <th>Potential return</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {[...bets].reverse().map((b) => (
            <tr key={b.id}>
              <td>{new Date(b.placedAt).toLocaleString()}</td>
              <td>{b.type === 'single' ? 'Single' : 'Accumulator'}</td>
              <td className="sel">{b.selections}</td>
              <td>€{b.stake.toFixed(2)}</td>
              <td>{b.odds.toFixed(2)}</td>
              <td>€{b.potentialReturn.toFixed(2)}</td>
              <td>{b.status}</td>
              <td>
                {/* Cash Out is not built yet. This button only measures interest (cashout_interest_click). */}
                <button className="soon" onClick={() => setNotice('Cash Out is coming soon. Thanks for letting us know you want it.')}>
                  Cash Out · soon
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
