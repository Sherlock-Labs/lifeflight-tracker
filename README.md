# LifeFlight Tracker

Real-time interactive map showing LifeFlight and AirMed helicopter activity over the Salt Lake / Wasatch Front area.

## What it does

- Live map of medical helicopters in the air (10-second auto-refresh)
- Helicopter markers with directional rotation showing heading
- Click any helicopter for telemetry: altitude, speed, heading, climb rate, operator
- Status banner: "2 helicopters in the air" / "All quiet"
- Session flight log accumulating all detected activity
- Handles offline, API errors, and tab-hidden states gracefully

## Data

Powered by [airplanes.live](https://airplanes.live/) — free, no authentication required, direct ADS-B data. Filtered to rotorcraft (ADS-B category A7) over a 100 NM radius centered on Salt Lake City (40.76, -111.89).

Aircraft are classified as:
- **Confirmed Medical** — matches operator name (Intermountain, Life Flight, AirMed, etc.) or known N-number
- **Possible Medical** — correct helicopter type (A109, B407, EC145) but operator not confirmed
- **Other Rotorcraft** — all other rotorcraft in range

## Tech

- Vite + React + TypeScript
- Leaflet + react-leaflet with CartoDB Dark Matter tiles
- No backend — fully client-side, no API key needed
- Deployed to Vercel

## Dev

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## Disclaimer

Data from ADS-B receivers. Not all aircraft transmit ADS-B. For informational purposes only — not for aviation planning.
