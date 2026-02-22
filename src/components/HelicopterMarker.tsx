import { useEffect, useRef } from "react";
import { Marker } from "react-leaflet";
import L from "leaflet";
import "./HelicopterMarker.css";
import type { TrackedAircraft } from "../types";

interface Props {
  aircraft: TrackedAircraft;
  isSelected: boolean;
  onClick: (ac: TrackedAircraft) => void;
}

// Helicopter SVG icon pointing "north" (up at 0 degrees)
function getHelicopterSvg(color: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
    <!-- Main rotor blade (horizontal) -->
    <line x1="2" y1="6" x2="22" y2="6"/>
    <!-- Rotor hub -->
    <circle cx="12" cy="6" r="1.5" fill="${color}" stroke="none"/>
    <!-- Fuselage -->
    <path d="M8 6 Q8 10 12 12 Q16 10 16 6" fill="${color}" opacity="0.6"/>
    <!-- Tail boom -->
    <line x1="12" y1="12" x2="12" y2="18"/>
    <!-- Tail rotor -->
    <line x1="9" y1="18" x2="15" y2="18"/>
    <!-- Landing skids -->
    <line x1="9" y1="14" x2="9" y2="16"/>
    <line x1="15" y1="14" x2="15" y2="16"/>
    <line x1="7" y1="16" x2="11" y2="16"/>
    <line x1="13" y1="16" x2="17" y2="16"/>
  </svg>`;
}

function getClassificationColor(classification: TrackedAircraft["classification"]): string {
  switch (classification) {
    case "confirmed": return "#3de8d6";
    case "likely": return "#f5c842";
    case "other": return "#6a7a8e";
  }
}

function createMarkerIcon(ac: TrackedAircraft, isSelected: boolean): L.DivIcon {
  const color = getClassificationColor(ac.classification);
  const heading = ac.heading ?? 0;
  const svgContent = getHelicopterSvg(color);

  const classNames = [
    "heli-marker",
    `heli-marker--${ac.classification}`,
    ac.isEmergency ? "heli-marker--emergency" : "",
    isSelected ? "heli-marker--selected" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const labelHtml = ac.callsign || ac.typeCode
    ? `<div class="heli-marker__label">${ac.callsign ?? ac.typeCode}</div>`
    : "";

  const html = `
    <div class="${classNames}" style="--heading: ${heading}deg">
      <div class="heli-marker__body">
        <div class="heli-marker__icon">
          ${svgContent}
        </div>
      </div>
      ${labelHtml}
    </div>
  `;

  return L.divIcon({
    html,
    className: "",
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  });
}

export function HelicopterMarker({ aircraft, isSelected, onClick }: Props) {
  const markerRef = useRef<L.Marker | null>(null);
  const prevPositionRef = useRef({ lat: aircraft.lat, lon: aircraft.lon });
  const isFirstRender = useRef(true);

  const icon = createMarkerIcon(aircraft, isSelected);

  // Animate position update (smooth glide)
  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;

    const prev = prevPositionRef.current;
    if (prev.lat !== aircraft.lat || prev.lon !== aircraft.lon) {
      marker.setLatLng([aircraft.lat, aircraft.lon]);
      prevPositionRef.current = { lat: aircraft.lat, lon: aircraft.lon };
    }
  }, [aircraft.lat, aircraft.lon]);

  // Add entrance animation class on first render
  useEffect(() => {
    if (!isFirstRender.current) return;
    isFirstRender.current = false;

    const marker = markerRef.current;
    if (!marker) return;

    const el = marker.getElement();
    if (!el) return;
    el.classList.add("heli-marker-wrapper--entering");
    setTimeout(() => {
      el.classList.remove("heli-marker-wrapper--entering");
    }, 350);
  }, []);

  return (
    <Marker
      ref={markerRef}
      position={[aircraft.lat, aircraft.lon]}
      icon={icon}
      eventHandlers={{
        click: () => onClick(aircraft),
      }}
      title={aircraft.callsign ?? aircraft.typeCode ?? aircraft.hex}
    />
  );
}
