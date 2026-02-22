import { useEffect, useRef } from "react";
import "./DetailPanel.css";
import type { TrackedAircraft } from "../types";
import {
  formatAltitude,
  formatSpeed,
  formatHeading,
  formatClimbRate,
  formatTime,
  formatDuration,
  classificationLabel,
} from "../utils/format";

interface Props {
  aircraft: TrackedAircraft | null;         // Currently live aircraft (null = landed)
  fallbackAircraft: TrackedAircraft;        // Last known data to display
  firstDetected: Date | null;               // When aircraft was first seen this session
  onClose: () => void;
}

export function DetailPanel({ aircraft, fallbackAircraft, firstDetected, onClose }: Props) {
  const isLanded = aircraft === null;
  const ac = aircraft ?? fallbackAircraft;
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus close button when panel opens
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const panelClass = [
    "detail-panel",
    isLanded ? "detail-panel--landed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const badgeClass = `detail-panel__classification detail-panel__classification--${ac.classification}`;

  const identifier = ac.callsign ?? ac.registration ?? ac.hex;

  return (
    <>
      <div className="detail-panel-backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        className={panelClass}
        role="dialog"
        aria-modal="true"
        aria-label="Helicopter details"
      >
        {/* Drag handle (mobile) */}
        <div className="detail-panel__handle" aria-hidden="true" />

        {/* Header */}
        <div className="detail-panel__header">
          <div>
            <div className="detail-panel__callsign">{identifier}</div>
            <div className="detail-panel__type">{ac.typeName}</div>
          </div>
          <button
            ref={closeRef}
            className="detail-panel__close"
            onClick={onClose}
            aria-label="Close helicopter details"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="1" y1="1" x2="13" y2="13" />
              <line x1="13" y1="1" x2="1" y2="13" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="detail-panel__body">
          {/* Classification badge */}
          <div className={badgeClass}>
            <span className="detail-panel__badge-dot" aria-hidden="true" />
            {classificationLabel(ac.classification)}
          </div>

          {/* Landed notice */}
          {isLanded && (
            <div className="detail-panel__status-notice">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              No longer transmitting — may have landed
            </div>
          )}

          {/* Data grid */}
          <div className="detail-panel__grid">
            <div className="detail-panel__field">
              <span className="detail-panel__field-label">Altitude</span>
              <span className="detail-panel__field-value">
                {formatAltitude(ac.altitude)}
              </span>
            </div>
            <div className="detail-panel__field">
              <span className="detail-panel__field-label">Speed</span>
              <span className="detail-panel__field-value">
                {formatSpeed(ac.speed)}
              </span>
            </div>
            <div className="detail-panel__field">
              <span className="detail-panel__field-label">Heading</span>
              <span className="detail-panel__field-value">
                {formatHeading(ac.heading)}
              </span>
            </div>
            <div className="detail-panel__field">
              <span className="detail-panel__field-label">Climb</span>
              <span className="detail-panel__field-value">
                {formatClimbRate(ac.climbRate)}
              </span>
            </div>
            <div className="detail-panel__field">
              <span className="detail-panel__field-label">Registration</span>
              <span className="detail-panel__field-value detail-panel__field-value--mono">
                {ac.registration ?? "—"}
              </span>
            </div>
            <div className="detail-panel__field">
              <span className="detail-panel__field-label">Operator</span>
              <span className="detail-panel__field-value detail-panel__field-value--secondary">
                {ac.operator ?? "—"}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="detail-panel__footer">
          {firstDetected
            ? <>First detected at {formatTime(firstDetected)} &middot; {formatDuration(firstDetected)} ago</>
            : <>Tracking since {formatTime(new Date(ac.lastSeen))}</>
          }
        </div>
      </aside>
    </>
  );
}
