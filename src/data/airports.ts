export interface Airport {
  code: string;
  name: string;
  latitude: number;
  longitude: number;
}

export const AIRPORTS: Airport[] = [
  { code: "JFK", name: "New York JFK", latitude: 40.6413, longitude: -73.7781 },
  { code: "LAX", name: "Los Angeles", latitude: 33.9425, longitude: -118.408 },
  { code: "LHR", name: "London Heathrow", latitude: 51.47, longitude: -0.4543 },
  { code: "CDG", name: "Paris CDG", latitude: 49.0097, longitude: 2.5479 },
  { code: "FRA", name: "Frankfurt", latitude: 50.0379, longitude: 8.5622 },
  { code: "AMS", name: "Amsterdam", latitude: 52.3105, longitude: 4.7683 },
  { code: "DXB", name: "Dubai", latitude: 25.2532, longitude: 55.3657 },
  { code: "SIN", name: "Singapore", latitude: 1.3644, longitude: 103.9915 },
  { code: "HKG", name: "Hong Kong", latitude: 22.308, longitude: 113.9185 },
  { code: "NRT", name: "Tokyo Narita", latitude: 35.7649, longitude: 140.3864 },
  { code: "SYD", name: "Sydney", latitude: -33.9399, longitude: 151.1753 },
  { code: "SFO", name: "San Francisco", latitude: 37.6213, longitude: -122.379 },
  { code: "ORD", name: "Chicago O'Hare", latitude: 41.9742, longitude: -87.9073 },
  { code: "ATL", name: "Atlanta", latitude: 33.6407, longitude: -84.4277 },
  { code: "DFW", name: "Dallas", latitude: 32.8998, longitude: -97.0403 },
  { code: "MIA", name: "Miami", latitude: 25.7959, longitude: -80.287 },
  { code: "SEA", name: "Seattle", latitude: 47.4502, longitude: -122.3088 },
  { code: "BOS", name: "Boston", latitude: 42.3656, longitude: -71.0096 },
  { code: "YYZ", name: "Toronto", latitude: 43.6777, longitude: -79.6248 },
  { code: "MEX", name: "Mexico City", latitude: 19.4361, longitude: -99.0719 },
  { code: "GRU", name: "Sao Paulo", latitude: -23.4356, longitude: -46.4731 },
  { code: "EZE", name: "Buenos Aires", latitude: -34.8222, longitude: -58.5358 },
  { code: "JNB", name: "Johannesburg", latitude: -26.1392, longitude: 28.246 },
  { code: "CAI", name: "Cairo", latitude: 30.1219, longitude: 31.4056 },
  { code: "IST", name: "Istanbul", latitude: 41.2753, longitude: 28.7519 },
  { code: "DEL", name: "New Delhi", latitude: 28.5562, longitude: 77.1 },
  { code: "BKK", name: "Bangkok", latitude: 13.6899, longitude: 100.7501 },
  { code: "ICN", name: "Seoul Incheon", latitude: 37.4602, longitude: 126.4407 },
  { code: "PEK", name: "Beijing", latitude: 40.0799, longitude: 116.6031 },
  { code: "PVG", name: "Shanghai", latitude: 31.1443, longitude: 121.8083 },
];
