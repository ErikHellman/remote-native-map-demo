import {
  Flight,
  FlightRepository,
  FlightUpdateCallback,
} from "../types/flight";
import { Airport, AIRPORTS } from "../data/airports";

interface FlightRoute {
  flight: Flight;
  origin: Airport;
  destination: Airport;
  progress: number; // 0 to 1
}

const AIRCRAFT_TYPES = [
  "A320",
  "B737",
  "B777",
  "A350",
  "B787",
  "A380",
  "E190",
  "CRJ9",
];

const AIRLINES = [
  "UAL",
  "DAL",
  "AAL",
  "SWA",
  "BAW",
  "DLH",
  "AFR",
  "KLM",
  "SAS",
  "FIN",
];

function generateCallsign(): string {
  const airline = AIRLINES[Math.floor(Math.random() * AIRLINES.length)];
  const number = Math.floor(Math.random() * 9000) + 100;
  return `${airline}${number}`;
}

function getRandomAirport(exclude?: Airport): Airport {
  let airport: Airport;
  do {
    airport = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];
  } while (exclude && airport.code === exclude.code);
  return airport;
}

function calculateHeading(
  fromLat: number,
  fromLon: number,
  toLat: number,
  toLon: number
): number {
  const lat1 = (fromLat * Math.PI) / 180;
  const lat2 = (toLat * Math.PI) / 180;
  const dLon = ((toLon - fromLon) * Math.PI) / 180;

  const y = Math.sin(dLon) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);

  let heading = (Math.atan2(y, x) * 180) / Math.PI;
  return (heading + 360) % 360;
}

function interpolatePosition(
  origin: Airport,
  destination: Airport,
  progress: number
): { latitude: number; longitude: number } {
  // Simple linear interpolation (for short distances)
  // For long distances, this creates a slight arc effect which looks fine
  const lat =
    origin.latitude + (destination.latitude - origin.latitude) * progress;

  // Handle longitude wrapping for routes crossing the antimeridian
  let lonDiff = destination.longitude - origin.longitude;
  if (lonDiff > 180) lonDiff -= 360;
  if (lonDiff < -180) lonDiff += 360;

  let lon = origin.longitude + lonDiff * progress;
  if (lon > 180) lon -= 360;
  if (lon < -180) lon += 360;

  return { latitude: lat, longitude: lon };
}

function generateInitialRoutes(count: number): FlightRoute[] {
  const routes: FlightRoute[] = [];

  for (let i = 0; i < count; i++) {
    const origin = getRandomAirport();
    const destination = getRandomAirport(origin);
    const progress = Math.random(); // Start at random point in journey
    const position = interpolatePosition(origin, destination, progress);
    const heading = calculateHeading(
      position.latitude,
      position.longitude,
      destination.latitude,
      destination.longitude
    );

    const flight: Flight = {
      id: `flight-${i}`,
      callsign: generateCallsign(),
      latitude: position.latitude,
      longitude: position.longitude,
      heading,
      altitude: Math.floor(Math.random() * 10000) + 30000, // Cruise altitude
      speed: Math.floor(Math.random() * 100) + 450, // Cruise speed
      aircraftType:
        AIRCRAFT_TYPES[Math.floor(Math.random() * AIRCRAFT_TYPES.length)],
    };

    routes.push({ flight, origin, destination, progress });
  }

  return routes;
}

function updateRoute(route: FlightRoute): FlightRoute {
  // Speed multiplier to complete routes in ~2-3 minutes
  const speedMultiplier = 100;
  const updateIntervalSeconds = 5;
  // Progress increment: complete a route in roughly 2-3 minutes (24-36 updates)
  const progressPerUpdate = speedMultiplier / getRouteDistance(route) / 1000;
  let newProgress = route.progress + progressPerUpdate;

  let origin = route.origin;
  let destination = route.destination;

  // If reached destination, swap origin and destination to fly back
  if (newProgress >= 1) {
    const temp = origin;
    origin = destination;
    destination = temp;
    newProgress = 0;
  }

  const position = interpolatePosition(origin, destination, newProgress);
  const heading = calculateHeading(
    position.latitude,
    position.longitude,
    destination.latitude,
    destination.longitude
  );

  return {
    origin,
    destination,
    progress: newProgress,
    flight: {
      ...route.flight,
      latitude: position.latitude,
      longitude: position.longitude,
      heading,
    },
  };
}

function getRouteDistance(route: FlightRoute): number {
  // Approximate distance in degrees
  const latDiff = route.destination.latitude - route.origin.latitude;
  let lonDiff = route.destination.longitude - route.origin.longitude;
  if (lonDiff > 180) lonDiff -= 360;
  if (lonDiff < -180) lonDiff += 360;
  return Math.sqrt(latDiff * latDiff + lonDiff * lonDiff) || 1;
}

export function createFlightRepository(
  flightCount: number = 1000
): FlightRepository {
  let routes = generateInitialRoutes(flightCount);
  let intervalId: ReturnType<typeof setInterval> | null = null;
  const subscribers = new Set<FlightUpdateCallback>();

  function getFlights(): Flight[] {
    return routes.map((r) => r.flight);
  }

  function notifySubscribers() {
    const flights = getFlights();
    subscribers.forEach((callback) => callback(flights));
  }

  function updateFlights() {
    routes = routes.map(updateRoute);
    notifySubscribers();
  }

  return {
    subscribe(callback: FlightUpdateCallback): () => void {
      subscribers.add(callback);
      callback(getFlights());

      return () => {
        subscribers.delete(callback);
      };
    },

    start(): void {
      if (intervalId === null) {
        intervalId = setInterval(updateFlights, 5000);
      }
    },

    stop(): void {
      if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
    },
  };
}
