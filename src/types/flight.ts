export interface Flight {
  id: string;
  callsign: string;
  latitude: number;
  longitude: number;
  heading: number;
  altitude: number;
  speed: number;
  aircraftType: string;
}

export type FlightUpdateCallback = (flights: Flight[]) => void;

export interface FlightRepository {
  subscribe(callback: FlightUpdateCallback): () => void;
  start(): void;
  stop(): void;
}
