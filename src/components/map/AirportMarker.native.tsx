import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Marker } from "react-native-maps";
import { Airport } from "../../data/airports";

interface AirportMarkerProps {
  airport: Airport;
}

function AirportMarkerComponent({ airport }: AirportMarkerProps) {
  return (
    <Marker
      identifier={airport.code}
      coordinate={{
        latitude: airport.latitude,
        longitude: airport.longitude,
      }}
      anchor={{ x: 0.5, y: 1 }}
      tracksViewChanges={false}
    >
      <View style={styles.container}>
        <Text style={styles.label}>{airport.code}</Text>
        <View style={styles.dot} />
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  label: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#333",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: "hidden",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#d32f2f",
    borderWidth: 1,
    borderColor: "#fff",
    marginTop: 2,
  },
});

export const AirportMarker = memo(AirportMarkerComponent);
