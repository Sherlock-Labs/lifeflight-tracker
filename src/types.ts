// Raw aircraft from airplanes.live API
export interface RawAircraft {
  hex: string;
  r?: string;        // Registration (N-number)
  flight?: string;   // Callsign
  t?: string;        // ICAO type code (A109, B407, EC45, etc.)
  desc?: string;     // Human-readable aircraft description
  ownOp?: string;    // Owner/operator
  category?: string; // ADS-B category (A7 = rotorcraft)
  lat?: number;
  lon?: number;
  alt_baro?: number | string; // Altitude in feet (barometric) — can be "ground"
  alt_geom?: number; // Altitude in feet (geometric)
  gs?: number;       // Ground speed in knots
  track?: number;    // Heading in degrees (0-360)
  baro_rate?: number; // Climb/descent rate in ft/min
  squawk?: string;   // Transponder code
  emergency?: string; // Emergency status
  seen?: number;     // Seconds since last message
  seen_pos?: number; // Seconds since last position update
}

export interface ApiResponse {
  ac: RawAircraft[];
  msg?: string;
  now?: number;
  total?: number;
}

// Classification result
export type AircraftClassification = "confirmed" | "likely" | "other";

// Processed aircraft for display
export interface TrackedAircraft {
  hex: string;
  registration: string | null;
  callsign: string | null;
  typeName: string;
  typeCode: string | null;
  operator: string | null;
  classification: AircraftClassification;
  lat: number;
  lon: number;
  altitude: number | null;
  speed: number | null;
  heading: number | null;
  climbRate: number | null;
  isEmergency: boolean;
  lastSeen: number; // Unix timestamp (ms)
}

// Flight log entry
export interface FlightLogEntry {
  hex: string;
  typeName: string;
  typeCode: string | null;
  classification: AircraftClassification;
  callsign: string | null;
  registration: string | null;
  firstDetected: Date;
  lastDetected: Date;
  isActive: boolean;
  peakAltitude: number | null;
}

export type PollerStatus = "loading" | "ok" | "error" | "offline";
