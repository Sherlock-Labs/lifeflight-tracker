import { useState, useEffect, useRef, useCallback } from "react";
import type { TrackedAircraft, PollerStatus } from "../types";
import { fetchAircraft } from "../utils/api";
import { filterToRotorcraft } from "../utils/filters";
import { POLL_INTERVAL_MS, MAX_CONSECUTIVE_FAILURES } from "../config";

export interface PollerResult {
  aircraft: TrackedAircraft[];
  status: PollerStatus;
  error: string | null;
  isOffline: boolean;
  lastUpdated: Date | null;
  failureCount: number;
  retry: () => void;
}

export function useAircraftPoller(): PollerResult {
  const [aircraft, setAircraft] = useState<TrackedAircraft[]>([]);
  const [status, setStatus] = useState<PollerStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [failureCount, setFailureCount] = useState(0);

  const failureCountRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isHiddenRef = useRef(document.hidden);

  const poll = useCallback(async () => {
    if (isHiddenRef.current) return;
    if (!navigator.onLine) return;

    try {
      const data = await fetchAircraft();
      const rotorcraft = filterToRotorcraft(data.ac ?? []);
      setAircraft(rotorcraft);
      setStatus("ok");
      setError(null);
      setLastUpdated(new Date());
      failureCountRef.current = 0;
      setFailureCount(0);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      failureCountRef.current += 1;
      setFailureCount(failureCountRef.current);
      if (failureCountRef.current >= MAX_CONSECUTIVE_FAILURES) {
        setStatus("error");
        setError(
          failureCountRef.current >= MAX_CONSECUTIVE_FAILURES + 2
            ? "Flight data temporarily unavailable. The API may be down."
            : "Unable to reach flight data. Retrying automatically."
        );
      }
    }
  }, []);

  // Start/restart interval
  const startPolling = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    poll();
    intervalRef.current = setInterval(poll, POLL_INTERVAL_MS);
  }, [poll]);

  const stopPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    startPolling();

    const handleVisibilityChange = () => {
      isHiddenRef.current = document.hidden;
      if (!document.hidden) {
        // Resume immediately on tab focus
        startPolling();
      } else {
        stopPolling();
      }
    };

    const handleOffline = () => {
      setIsOffline(true);
      setStatus("offline");
      stopPolling();
    };

    const handleOnline = () => {
      setIsOffline(false);
      startPolling();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      stopPolling();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [startPolling, stopPolling]);

  return { aircraft, status, error, isOffline, lastUpdated, failureCount, retry: startPolling };
}
