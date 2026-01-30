import React, { useCallback, useRef } from "react";
import { GoogleMap, useLoadScript } from "@react-google-maps/api";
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

const containerStyle = {
  width: "100%",
  height: "100%",
};

function deltaToZoom(delta: number): number {
  return Math.round(Math.log2(360 / delta));
}

function FlightMapInner({ flights }: FlightMapProps) {
  const mapRef = useRef<google.maps.Map | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  const initialCenter = {
    lat: INITIAL_REGION.latitude,
    lng: INITIAL_REGION.longitude,
  };

  const initialZoom = deltaToZoom(INITIAL_REGION.longitudeDelta);

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={initialCenter}
      zoom={initialZoom}
      onLoad={onLoad}
      options={{
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: true,
        streetViewControl: false,
        fullscreenControl: true,
      }}
    >
      {AIRPORTS.map((airport) => (
        <AirportMarker key={airport.code} airport={airport} />
      ))}
      {flights.map((flight) => (
        <FlightMarker key={flight.id} flight={flight} />
      ))}
    </GoogleMap>
  );
}

export function FlightMap({ flights }: FlightMapProps) {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  if (loadError) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Error loading maps
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Loading maps...
      </div>
    );
  }

  return <FlightMapInner flights={flights} />;
}
