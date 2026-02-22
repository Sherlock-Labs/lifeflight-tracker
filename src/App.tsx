import { useState } from "react";
import "./App.css";
import { useAircraftPoller } from "./hooks/useAircraftPoller";
import { useFlightLog } from "./hooks/useFlightLog";
import { StatusBanner } from "./components/StatusBanner";
import { TrackerMap } from "./components/TrackerMap";
import { FlightLog } from "./components/FlightLog";
import { DetailPanel } from "./components/DetailPanel";
import { ErrorBanner } from "./components/ErrorBanner";
import type { TrackedAircraft } from "./types";

export default function App() {
  const { aircraft, status, error, isOffline, lastUpdated, failureCount, retry } = useAircraftPoller();
  const flightLog = useFlightLog(aircraft);
  const [selectedAircraft, setSelectedAircraft] = useState<TrackedAircraft | null>(null);

  // When selected aircraft disappears from the current list, it's null (landed state)
  const selectedLive = selectedAircraft
    ? (aircraft.find((a) => a.hex === selectedAircraft.hex) ?? null)
    : null;

  const handleMarkerClick = (ac: TrackedAircraft) => {
    setSelectedAircraft(ac);
  };

  const handlePanelClose = () => {
    setSelectedAircraft(null);
  };

  const isLoading = status === "loading";

  return (
    <div className="app">
      <StatusBanner
        aircraft={aircraft}
        status={status}
        isOffline={isOffline}
        lastUpdated={lastUpdated}
      />

      <div className="app__body">
        <div className="app__map-area">
          <TrackerMap
            aircraft={aircraft}
            selectedHex={selectedAircraft?.hex ?? null}
            onMarkerClick={handleMarkerClick}
            isLoading={isLoading}
          />

          {(error || isOffline) && (
            <ErrorBanner
              error={error}
              isOffline={isOffline}
              failureCount={failureCount}
              onRetry={retry}
            />
          )}

          {selectedAircraft && (
            <DetailPanel
              aircraft={selectedLive}
              fallbackAircraft={selectedAircraft}
              firstDetected={flightLog.find((e) => e.hex === selectedAircraft.hex)?.firstDetected ?? null}
              onClose={handlePanelClose}
            />
          )}
        </div>

        <FlightLog entries={flightLog} />
      </div>
    </div>
  );
}
