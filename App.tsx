import { useState, useMemo, useCallback } from "react";
import { StyleSheet, View, Text, ActivityIndicator } from "react-native";
import Slider from "@react-native-community/slider";
import { StatusBar } from "expo-status-bar";
import { FlightMap } from "./src/components/map/FlightMap";
import { createFlightRepository } from "./src/repositories/FlightRepository";
import { useFlights } from "./src/hooks/useFlights";

export default function App() {
  const [flightCount, setFlightCount] = useState(10000);
  const [sliderValue, setSliderValue] = useState(10000);

  const repository = useMemo(
    () => createFlightRepository(flightCount),
    [flightCount]
  );
  const { flights, loading, error } = useFlights(repository);

  const handleSlidingComplete = useCallback((value: number) => {
    setFlightCount(Math.round(value));
  }, []);

  const handleValueChange = useCallback((value: number) => {
    setSliderValue(Math.round(value));
  }, []);

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error: {error.message}</Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlightMap flights={flights} />
      <View style={styles.overlay}>
        <Text style={styles.overlayText}>{flights.length} flights</Text>
      </View>
      <View style={styles.sliderContainer}>
        <Text style={styles.sliderLabel}>Flights: {sliderValue}</Text>
        <Slider
          style={styles.slider}
          minimumValue={1000}
          maximumValue={20000}
          step={1000}
          value={flightCount}
          onValueChange={handleValueChange}
          onSlidingComplete={handleSlidingComplete}
          minimumTrackTintColor="#1a73e8"
          maximumTrackTintColor="#ccc"
          thumbTintColor="#1a73e8"
        />
      </View>
      {loading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#1a73e8" />
            <Text style={styles.loadingText}>
              Generating {flightCount} flights...
            </Text>
          </View>
        </View>
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingBox: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 32,
    paddingVertical: 24,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  errorText: {
    fontSize: 16,
    color: "#d32f2f",
  },
  overlay: {
    position: "absolute",
    top: 50,
    left: 16,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  overlayText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  sliderContainer: {
    position: "absolute",
    bottom: 40,
    left: 16,
    right: 16,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  sliderLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  slider: {
    width: "100%",
    height: 40,
  },
});
