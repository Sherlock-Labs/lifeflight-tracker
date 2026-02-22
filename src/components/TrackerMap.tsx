import { MapContainer, TileLayer, ZoomControl, ScaleControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./TrackerMap.css";
import { HelicopterMarker } from "./HelicopterMarker";
import type { TrackedAircraft } from "../types";
import { MAP_CENTER, MAP_ZOOM, MAP_MIN_ZOOM, MAP_MAX_ZOOM } from "../config";

interface Props {
  aircraft: TrackedAircraft[];
  selectedHex: string | null;
  onMarkerClick: (ac: TrackedAircraft) => void;
  isLoading: boolean;
}

export function TrackerMap({ aircraft, selectedHex, onMarkerClick, isLoading }: Props) {
  return (
    <div className="tracker-map">
      <MapContainer
        center={MAP_CENTER}
        zoom={MAP_ZOOM}
        minZoom={MAP_MIN_ZOOM}
        maxZoom={MAP_MAX_ZOOM}
        zoomControl={false}
        attributionControl={true}
        className="tracker-map__leaflet"
        aria-label="Helicopter tracking map — use the flight log below for accessible data"
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/">CARTO</a>'
          subdomains="abcd"
          maxZoom={20}
        />

        <ZoomControl position="bottomleft" />
        <ScaleControl position="bottomleft" />

        {aircraft.map((ac) => (
          <HelicopterMarker
            key={ac.hex}
            aircraft={ac}
            isSelected={ac.hex === selectedHex}
            onClick={onMarkerClick}
          />
        ))}
      </MapContainer>

      {isLoading && (
        <div className="map-loading-overlay" aria-live="polite">
          SCANNING AIRSPACE
        </div>
      )}
    </div>
  );
}
