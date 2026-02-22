import { useEffect, useRef, useState } from "react";
import "./FlightLogEntry.css";
import type { FlightLogEntry } from "../types";
import { formatTime, formatDuration } from "../utils/format";

interface Props {
  entry: FlightLogEntry;
}

export function FlightLogEntryRow({ entry }: Props) {
  const isNew = useRef(true);
  const [hasEntrance, setHasEntrance] = useState(true);

  // Duration updates for active flights
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!entry.isActive) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [entry.isActive]);

  // Remove entrance animation class after it plays
  useEffect(() => {
    if (!isNew.current) return;
    isNew.current = false;
    const t = setTimeout(() => setHasEntrance(false), 300);
    return () => clearTimeout(t);
  }, []);

  const identifier = entry.callsign ?? entry.registration ?? entry.hex.toUpperCase();

  const rowClass = [
    "flight-log-entry",
    `flight-log-entry--${entry.classification}`,
    entry.isActive ? "flight-log-entry--active" : "flight-log-entry--completed",
    hasEntrance ? "flight-log-entry--new" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const dotClass = [
    "flight-log-entry__dot",
    entry.isActive ? "pulse-ring-sm" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rowClass} role="listitem">
      <div className={dotClass} aria-hidden="true" />
      <div className="flight-log-entry__content">
        <div className="flight-log-entry__id">{identifier}</div>
        <div className="flight-log-entry__type">{entry.typeName}</div>
      </div>
      <div className="flight-log-entry__right">
        <div className="flight-log-entry__time">{formatTime(entry.firstDetected)}</div>
        <div className={`flight-log-entry__duration${entry.isActive ? " flight-log-entry__duration--active" : ""}`}>
          {entry.isActive
            ? "In flight"
            : formatDuration(entry.firstDetected, entry.lastDetected)
          }
        </div>
      </div>
    </div>
  );
}
