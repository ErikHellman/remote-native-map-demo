import React, { memo } from "react";
import { Marker } from "react-native-maps";
import { Flight } from "../../types/flight";

const aircraftIcon = require("../../../assets/B777.png");

interface FlightMarkerProps {
  flight: Flight;
}

function FlightMarkerComponent({ flight }: FlightMarkerProps) {
  return (
    <Marker
      identifier={flight.id}
      coordinate={{
        latitude: flight.latitude,
        longitude: flight.longitude,
      }}
      anchor={{ x: 0.5, y: 0.5 }}
      image={aircraftIcon}
      title={flight.callsign}
      description={`${flight.aircraftType} | FL${Math.round(flight.altitude / 100)} | ${flight.speed}kt`}
      rotation={flight.heading}
    />
  );
}

function arePropsEqual(
  prevProps: FlightMarkerProps,
  nextProps: FlightMarkerProps
): boolean {
  const prev = prevProps.flight;
  const next = nextProps.flight;

  const latDiff = Math.abs(prev.latitude - next.latitude);
  const lonDiff = Math.abs(prev.longitude - next.longitude);
  const headingDiff = Math.abs(prev.heading - next.heading);

  return latDiff < 0.001 && lonDiff < 0.001 && headingDiff < 5;
}

export const FlightMarker = memo(FlightMarkerComponent, arePropsEqual);
