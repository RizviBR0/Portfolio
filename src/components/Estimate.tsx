import { useState } from "react";

export function Estimate({ hours }: { hours: number }) {
  const [effort, setEffort] = useState(String(hours));
  const [rate, setRate] = useState("1200");
  const total = Number(effort) * Number(rate);
  const valid = Number(rate) > 0 && Number(effort) > 0 && Number.isSafeInteger(Math.round(total * 100));
  return (
    <section aria-label="Development cost calculator" className="estimate">
      <header>
        <strong>Try your own figures</strong>
        <button type="button" onClick={() => { setEffort(String(hours)); setRate("1200"); }}>Reset</button>
      </header>
      <div className="estimate-inputs">
        <label>Hours
          <input type="number" min="0" step="any" inputMode="decimal" value={effort} onChange={e => setEffort(e.target.value)} />
        </label>
        <label>BDT per hour
          <input type="number" min="0" step="any" inputMode="decimal" value={rate} onChange={e => setRate(e.target.value)} />
        </label>
      </div>
      <output aria-label="Estimated fee">{valid ? "৳" + total.toLocaleString("en-US", { maximumFractionDigits: 2 }) : "Enter positive values"}</output>
      <small>Estimated development fee before taxes and recurring costs.</small>
    </section>
  );
}
