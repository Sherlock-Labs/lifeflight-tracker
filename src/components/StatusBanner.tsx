import { useEffect, useRef, useState } from "react";
import "./StatusBanner.css";
import type { TrackedAircraft, PollerStatus } from "../types";
import { formatTime } from "../utils/format";

interface Props {
  aircraft: TrackedAircraft[];
  status: PollerStatus;
  isOffline: boolean;
  lastUpdated: Date | null;
}

export function StatusBanner({ aircraft, status, isOffline, lastUpdated }: Props) {
  const count = aircraft.length;
  const prevCountRef = useRef(count);
  const [countUpdated, setCountUpdated] = useState(false);

  useEffect(() => {
    if (prevCountRef.current !== count) {
      prevCountRef.current = count;
      setCountUpdated(true);
      const t = setTimeout(() => setCountUpdated(false), 300);
      return () => clearTimeout(t);
    }
  }, [count]);

  const displayState = isOffline ? "offline" : status;

  const renderCount = () => {
    if (displayState === "loading") return "—";
    return count;
  };

  const renderLabel = () => {
    if (displayState === "offline") return "Offline — updates paused";
    if (displayState === "loading") return "Scanning airspace...";
    if (displayState === "error") return "Flight data unavailable";
    if (count === 0) return "All quiet";
    if (count === 1) return "helicopter in the air";
    return "helicopters in the air";
  };

  const renderSubLabel = () => {
    if (displayState === "loading") return null;
    if (displayState === "offline") return null;
    if (displayState === "error") return "Retrying...";
    if (count === 0) return "No medical helicopters detected";
    return null;
  };

  const renderMeta = () => {
    if (displayState === "loading") return null;
    if (displayState === "offline") return "Updates paused";
    if (displayState === "error") return "Retrying...";
    if (lastUpdated) return `Updated ${formatTime(lastUpdated)}`;
    return null;
  };

  const indicatorClass = [
    "status-banner__indicator",
    displayState === "loading" ? "status-banner__indicator--loading" : "",
    displayState === "ok" && count > 0 ? "pulse-ring" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const bannerClass = [
    "status-banner",
    `status-banner--${displayState}`,
    displayState === "ok" && count > 0 ? "status-banner--active" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={bannerClass} role="banner">
      <div className={indicatorClass} aria-hidden="true" />

      <div className="status-banner__content" aria-live="polite" aria-atomic="true">
        <span className={`status-banner__count${countUpdated ? " status-banner__count--updated" : ""}`}>
          {renderCount()}
        </span>
        <div className="status-banner__labels">
          <span
            className={`status-banner__label status-banner__label--${displayState}`}
          >
            {renderLabel()}
          </span>
          {renderSubLabel() && (
            <span className="status-banner__sublabel">{renderSubLabel()}</span>
          )}
        </div>
      </div>

      <div className="status-banner__right">
        <span className="status-banner__sitename">LifeFlight Tracker</span>
        {renderMeta() && (
          <span className="status-banner__meta">{renderMeta()}</span>
        )}
      </div>
    </header>
  );
}
