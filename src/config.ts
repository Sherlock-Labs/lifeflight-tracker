export const MAP_CENTER: [number, number] = [40.76, -111.89];
export const MAP_ZOOM = 10;
export const MAP_MIN_ZOOM = 7;
export const MAP_MAX_ZOOM = 15;
export const MAP_RADIUS_NM = 100;

export const POLL_INTERVAL_MS = 10_000; // 10 seconds
export const MAX_CONSECUTIVE_FAILURES = 3;

// Rotorcraft ADS-B category code
export const ROTORCRAFT_CATEGORY = "A7";

// ICAO type codes for known medical helicopter types in the area
export const MEDICAL_TYPE_CODES = ["A109", "B407", "EC45"];

// Operator/owner strings to match (lowercase, substring match)
export const MEDICAL_OPERATORS = [
  "intermountain",
  "life flight",
  "lifeflight",
  "metro aviation",
  "airmed",
  "university of utah",
];

// Known N-numbers (empty initially — populate as we observe them)
export const KNOWN_REGISTRATIONS: string[] = [];

// Human-readable type code names
export const TYPE_CODE_NAMES: Record<string, string> = {
  A109: "AgustaWestland A109",
  B407: "Bell 407",
  EC45: "Airbus EC145",
  EC35: "Airbus EC135",
  B06:  "Bell 206",
  B06T: "Bell 206L",
  S76:  "Sikorsky S-76",
  AS50: "Airbus AS350",
  B412: "Bell 412",
  MD90: "MD 900",
};

// Compass direction table
export const COMPASS_DIRECTIONS = [
  "N", "NNE", "NE", "ENE",
  "E", "ESE", "SE", "SSE",
  "S", "SSW", "SW", "WSW",
  "W", "WNW", "NW", "NNW",
];
