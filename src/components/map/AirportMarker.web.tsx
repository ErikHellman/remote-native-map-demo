import React, { memo } from "react";
import { OverlayView } from "@react-google-maps/api";
import { Airport } from "../../data/airports";

interface AirportMarkerProps {
  airport: Airport;
}

function AirportMarkerComponent({ airport }: AirportMarkerProps) {
  const position = {
    lat: airport.latitude,
    lng: airport.longitude,
  };

  return (
    <OverlayView
      position={position}
      mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
      getPixelPositionOffset={() => ({
        x: -20,
        y: -28,
      })}
    >
      <div style={styles.container}>
        <div style={styles.label}>{airport.code}</div>
        <div style={styles.dot} />
      </div>
    </OverlayView>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
  },
  label: {
    fontSize: 10,
    fontWeight: "bold" as const,
    color: "#333",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    padding: "2px 4px",
    borderRadius: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#d32f2f",
    border: "1px solid #fff",
    marginTop: 2,
  },
};

export const AirportMarker = memo(AirportMarkerComponent);
