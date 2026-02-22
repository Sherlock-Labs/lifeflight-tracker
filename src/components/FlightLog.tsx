import "./FlightLog.css";
import type { FlightLogEntry } from "../types";
import { FlightLogEntryRow } from "./FlightLogEntry";

interface Props {
  entries: FlightLogEntry[];
}

export function FlightLog({ entries }: Props) {
  const totalCount = entries.length;

  return (
    <aside className="flight-log" aria-label="Flight log">
      <div className="flight-log__header">
        <h2 className="flight-log__title">Flight Log</h2>
        <span className="flight-log__counter" aria-live="polite" aria-atomic="true">
          {totalCount} {totalCount === 1 ? "flight" : "flights"} today
        </span>
      </div>

      <div className="flight-log__session-note">
        Since you opened this page
      </div>

      <div className="flight-log__list" role="list">
        {entries.length === 0 ? (
          <div className="flight-log__empty">
            <div className="flight-log__empty-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
                <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3"/>
                <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1"/>
                <circle cx="20" cy="20" r="2" fill="currentColor"/>
                <line x1="20" y1="2" x2="20" y2="8" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="38" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
            <p className="flight-log__empty-heading">Watching the skies</p>
            <p className="flight-log__empty-body">
              No flights detected yet this session. The log will update automatically.
            </p>
          </div>
        ) : (
          entries.map((entry) => (
            <FlightLogEntryRow key={entry.hex} entry={entry} />
          ))
        )}
      </div>

      <div className="page-disclaimer" role="contentinfo">
        Data from ADS-B receivers via airplanes.live. Not all aircraft transmit ADS-B.
        For informational purposes only — not for aviation planning.
      </div>
    </aside>
  );
}
