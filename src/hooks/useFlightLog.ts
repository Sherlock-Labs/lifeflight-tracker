import { useState, useEffect, useRef } from "react";
import type { TrackedAircraft, FlightLogEntry } from "../types";

const DEPARTURE_GRACE_MS = 30_000; // 30s before marking as landed

export function useFlightLog(aircraft: TrackedAircraft[]): FlightLogEntry[] {
  const [log, setLog] = useState<FlightLogEntry[]>([]);
  const logRef = useRef<Map<string, FlightLogEntry>>(new Map());
  const departureTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const currentHexes = new Set(aircraft.map((a) => a.hex));
    const prevEntries = logRef.current;

    // Update or add entries for currently visible aircraft
    for (const ac of aircraft) {
      const existing = prevEntries.get(ac.hex);
      if (existing) {
        // Aircraft still visible — update lastDetected, peak altitude, keep active
        const updatedEntry: FlightLogEntry = {
          ...existing,
          lastDetected: new Date(),
          isActive: true,
          peakAltitude:
            ac.altitude != null && (existing.peakAltitude == null || ac.altitude > existing.peakAltitude)
              ? ac.altitude
              : existing.peakAltitude,
        };
        prevEntries.set(ac.hex, updatedEntry);

        // Cancel any pending departure timer since it reappeared
        const timer = departureTimers.current.get(ac.hex);
        if (timer) {
          clearTimeout(timer);
          departureTimers.current.delete(ac.hex);
        }
      } else {
        // New aircraft — create log entry
        const newEntry: FlightLogEntry = {
          hex: ac.hex,
          typeName: ac.typeName,
          typeCode: ac.typeCode,
          classification: ac.classification,
          callsign: ac.callsign,
          registration: ac.registration,
          firstDetected: new Date(),
          lastDetected: new Date(),
          isActive: true,
          peakAltitude: ac.altitude,
        };
        prevEntries.set(ac.hex, newEntry);
      }
    }

    // Check for departures — aircraft in log that are no longer visible
    for (const [hex, entry] of prevEntries.entries()) {
      if (!currentHexes.has(hex) && entry.isActive && !departureTimers.current.has(hex)) {
        // Start a grace period before marking as landed
        const timer = setTimeout(() => {
          const logEntry = logRef.current.get(hex);
          if (logEntry && logEntry.isActive) {
            logRef.current.set(hex, { ...logEntry, isActive: false, lastDetected: new Date() });
            setLog(buildSortedLog(logRef.current));
          }
          departureTimers.current.delete(hex);
        }, DEPARTURE_GRACE_MS);
        departureTimers.current.set(hex, timer);
      }
    }

    setLog(buildSortedLog(prevEntries));
  }, [aircraft]);

  return log;
}

function buildSortedLog(entries: Map<string, FlightLogEntry>): FlightLogEntry[] {
  return Array.from(entries.values()).sort(
    (a, b) => b.firstDetected.getTime() - a.firstDetected.getTime()
  );
}
