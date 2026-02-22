import type { ApiResponse } from "../types";
import { MAP_CENTER, MAP_RADIUS_NM } from "../config";

const API_BASE = "https://api.airplanes.live/v2";

export async function fetchAircraft(signal?: AbortSignal): Promise<ApiResponse> {
  const url = `${API_BASE}/point/${MAP_CENTER[0]}/${MAP_CENTER[1]}/${MAP_RADIUS_NM}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }
  const data = await res.json();
  return data as ApiResponse;
}
