import { COMPASS_DIRECTIONS } from "../config";

export function headingToCompass(degrees: number): string {
  const idx = Math.round(degrees / 22.5) % 16;
  return COMPASS_DIRECTIONS[idx];
}

export function formatAltitude(feet: number | null): string {
  if (feet == null) return "—";
  return `${feet.toLocaleString()} ft`;
}

export function formatSpeed(knots: number | null): string {
  if (knots == null) return "—";
  return `${Math.round(knots)} kt`;
}

export function formatHeading(degrees: number | null): string {
  if (degrees == null) return "—";
  const compass = headingToCompass(degrees);
  return `${compass} ${Math.round(degrees)}°`;
}

export function formatClimbRate(ftPerMin: number | null): string {
  if (ftPerMin == null) return "—";
  const rate = Math.round(ftPerMin);
  if (Math.abs(rate) < 100) return "level";
  const sign = rate > 0 ? "+" : "−";
  return `${sign}${Math.abs(rate).toLocaleString()} ft/min`;
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function formatDuration(startDate: Date, endDate: Date = new Date()): string {
  const ms = endDate.getTime() - startDate.getTime();
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

export function formatTimeAgo(date: Date): string {
  return formatDuration(date);
}

export function classificationLabel(classification: "confirmed" | "likely" | "other"): string {
  switch (classification) {
    case "confirmed": return "Confirmed Medical";
    case "likely": return "Possible Medical";
    case "other": return "Other Rotorcraft";
  }
}
