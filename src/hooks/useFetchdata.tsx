import { useEffect, useState } from 'react';
import type { OpenMeteoResponse } from '../types/DashboardTypes';

interface FetchState {
  data: OpenMeteoResponse | undefined;
  loading: boolean;
  error: string | undefined;
}

const CITY_COORDS: Record<string, { latitude: number; longitude: number }> = {
  Guayaquil: { latitude: -2.1962, longitude: -79.8862 },
  Quito: { latitude: -0.1807, longitude: -78.4678 },
  Manta: { latitude: -0.9471, longitude: -80.7089 },
  Cuenca: { latitude: -2.9006, longitude: -79.0045 },
};

// La API devuelve las horas desde las 00:00; se conservan las 24 a partir de la hora actual.
function fromCurrentHour(response: OpenMeteoResponse): OpenMeteoResponse {
  const currentHour = `${response.current.time.slice(0, 13)}:00`;
  const start = Math.max(response.hourly.time.indexOf(currentHour), 0);
  const next24 = <T,>(values: T[]) => values.slice(start, start + 24);
  const { hourly } = response;

  return {
    ...response,
    hourly: {
      time: next24(hourly.time),
      temperature_2m: next24(hourly.temperature_2m),
      relative_humidity_2m: next24(hourly.relative_humidity_2m),
      apparent_temperature: next24(hourly.apparent_temperature),
      wind_speed_10m: next24(hourly.wind_speed_10m),
    },
  };
}

export default function useFetchData(selectedOption: string | null): FetchState {
  const [data, setData] = useState<OpenMeteoResponse | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();
    const cityConfig = selectedOption != null ? CITY_COORDS[selectedOption] : CITY_COORDS.Guayaquil;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${cityConfig.latitude}&longitude=${cityConfig.longitude}&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature&timezone=America%2FGuayaquil`;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(undefined);

        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('No se pudo obtener el pronostico del clima.');
        }

        const jsonData: OpenMeteoResponse = await response.json();
        setData(fromCurrentHour(jsonData));
      } catch (fetchError) {
        if (fetchError instanceof DOMException && fetchError.name === 'AbortError') {
          return;
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : 'Ocurrio un error inesperado al cargar los datos.',
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [selectedOption]);

  return { data, loading, error };
}
