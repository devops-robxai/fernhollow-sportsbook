import { useState } from 'react';
import { MIN_STAKE } from '../lib/limits';

interface Props {
  limit: number;
  onSave: (limit: number) => void;
  onClose: () => void;
}

export default function LimitsPanel({ limit, onSave, onClose }: Props) {
  const [value, setValue] = useState(String(limit));
  const n = Number(value);
  const valid = Number.isFinite(n) && n >= MIN_STAKE;
  return (
    <div className="overlay" role="dialog" aria-label="Stake limit">
      <div className="panel">
        <h2>Your limits</h2>
        <p className="muted">Set the most you can stake on a single bet or accumulator. It applies straight away.</p>
        <label className="stake">
          Max stake per bet €
          <input inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} />
        </label>
        {!valid && <div className="error">Enter at least €{MIN_STAKE.toFixed(2)}.</div>}
        <div className="panel-actions">
          <button className="secondary" onClick={onClose}>Cancel</button>
          <button className="place" disabled={!valid} onClick={() => onSave(n)}>Save limit</button>
        </div>
      </div>
    </div>
  );
}
