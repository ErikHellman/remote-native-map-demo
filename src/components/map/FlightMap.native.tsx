import React from "react";
import { StyleSheet, Platform } from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import { Flight } from "../../types/flight";
import { AIRPORTS } from "../../data/airports";
import { FlightMarker } from "./FlightMarker";
import { AirportMarker } from "./AirportMarker";
import { Region } from "../../types/map";

interface FlightMapProps {
  flights: Flight[];
}

const INITIAL_REGION: Region = {
  latitude: 40,
  longitude: -40,
  latitudeDelta: 80,
  longitudeDelta: 80,
};

export function FlightMap({ flights }: FlightMapProps) {
  const mapProvider = Platform.OS === "android" ? PROVIDER_GOOGLE : undefined;

  return (
    <MapView
      style={styles.map}
      provider={mapProvider}
      initialRegion={INITIAL_REGION}
    >
      {AIRPORTS.map((airport) => (
        <AirportMarker key={airport.code} airport={airport} />
      ))}
      {flights.map((flight) => (
        <FlightMarker key={flight.id} flight={flight} />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
