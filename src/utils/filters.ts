import type { RawAircraft, TrackedAircraft, AircraftClassification } from "../types";
import {
  ROTORCRAFT_CATEGORY,
  MEDICAL_TYPE_CODES,
  MEDICAL_OPERATORS,
  KNOWN_REGISTRATIONS,
  TYPE_CODE_NAMES,
} from "../config";

export function classifyAircraft(aircraft: RawAircraft): AircraftClassification {
  const hasMatchingType = MEDICAL_TYPE_CODES.includes(aircraft.t ?? "");
  const hasMatchingOperator = MEDICAL_OPERATORS.some((op) =>
    (aircraft.ownOp ?? "").toLowerCase().includes(op)
  );
  const hasKnownRegistration = KNOWN_REGISTRATIONS.includes(aircraft.r ?? "");

  if (hasKnownRegistration) return "confirmed";
  if (hasMatchingType && hasMatchingOperator) return "confirmed";
  if (hasMatchingOperator) return "confirmed";
  if (hasMatchingType) return "likely";
  return "other";
}

export function processAircraft(raw: RawAircraft): TrackedAircraft | null {
  // Must have a position to place on the map
  if (raw.lat == null || raw.lon == null) return null;

  const classification = classifyAircraft(raw);
  const typeCode = raw.t ?? null;
  const typeName = typeCode ? (TYPE_CODE_NAMES[typeCode] ?? typeCode) : "Unknown Rotorcraft";

  const altBaro = typeof raw.alt_baro === "number" ? raw.alt_baro : null;

  return {
    hex: raw.hex,
    registration: raw.r ?? null,
    callsign: raw.flight?.trim() || null,
    typeName,
    typeCode,
    operator: raw.ownOp ?? null,
    classification,
    lat: raw.lat,
    lon: raw.lon,
    altitude: altBaro,
    speed: raw.gs ?? null,
    heading: raw.track ?? null,
    climbRate: raw.baro_rate ?? null,
    isEmergency: !!(raw.emergency && raw.emergency !== "none" && raw.emergency !== ""),
    lastSeen: Date.now(),
  };
}

export function filterToRotorcraft(rawList: RawAircraft[]): TrackedAircraft[] {
  return rawList
    .filter((ac) => ac.category === ROTORCRAFT_CATEGORY)
    .map(processAircraft)
    .filter((ac): ac is TrackedAircraft => ac !== null);
}
