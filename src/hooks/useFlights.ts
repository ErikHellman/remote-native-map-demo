import { useEffect, useState } from 'react';
import { Flight, FlightRepository } from '../types/flight';

interface UseFlightsResult {
  flights: Flight[];
  loading: boolean;
  error: Error | null;
}

export function useFlights(repository: FlightRepository): UseFlightsResult {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);

    try {
      const unsubscribe = repository.subscribe((updatedFlights) => {
        setFlights(updatedFlights);
        setLoading(false);
      });

      repository.start();

      return () => {
        unsubscribe();
        repository.stop();
      };
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to subscribe to flights'));
      setLoading(false);
    }
  }, [repository]);

  return { flights, loading, error };
}
