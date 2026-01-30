import React, { memo, useState, useCallback } from "react";
import { OverlayView, InfoWindow } from "@react-google-maps/api";
import { Flight } from "../../types/flight";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const aircraftIconModule = require("../../../assets/B777.png");
// Handle both string (webpack) and object with uri (metro/expo)
const aircraftIcon =
  typeof aircraftIconModule === "string"
    ? aircraftIconModule
    : aircraftIconModule?.uri || aircraftIconModule?.default || aircraftIconModule;

interface FlightMarkerProps {
  flight: Flight;
}

function FlightMarkerComponent({ flight }: FlightMarkerProps) {
  const [showInfo, setShowInfo] = useState(false);

  const handleClick = useCallback(() => {
    setShowInfo((prev) => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setShowInfo(false);
  }, []);

  const position = {
    lat: flight.latitude,
    lng: flight.longitude,
  };

  return (
    <>
      <OverlayView
        position={position}
        mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
        getPixelPositionOffset={() => ({
          x: -16,
          y: -16,
        })}
      >
        <img
          src={aircraftIcon}
          alt={flight.callsign}
          onClick={handleClick}
          style={{
            width: 32,
            height: 32,
            cursor: "pointer",
            transform: `rotate(${flight.heading}deg)`,
          }}
        />
      </OverlayView>
      {showInfo && (
        <InfoWindow position={position} onCloseClick={handleClose}>
          <div style={{ padding: 4 }}>
            <div style={{ fontWeight: "bold", marginBottom: 4 }}>
              {flight.callsign}
            </div>
            <div style={{ fontSize: 12, color: "#666" }}>
              {flight.aircraftType} | FL{Math.round(flight.altitude / 100)} |{" "}
              {flight.speed}kt
            </div>
          </div>
        </InfoWindow>
      )}
    </>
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
