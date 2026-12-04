import { useEffect, useState } from 'react';
import { CITIES } from '../cities';
import type { OpenMeteoResponse } from '../types/DashboardTypes';

interface FetchState {
  data: OpenMeteoResponse | undefined;
  cities: OpenMeteoResponse[] | undefined;
  loading: boolean;
  error: string | undefined;
}

const VARIABLES = 'temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature';

const URL =
  'https://api.open-meteo.com/v1/forecast' +
  `?latitude=${CITIES.map((city) => city.latitude).join(',')}` +
  `&longitude=${CITIES.map((city) => city.longitude).join(',')}` +
  `&hourly=${VARIABLES},precipitation_probability&current=${VARIABLES},weather_code&timezone=America%2FGuayaquil`;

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
      precipitation_probability: next24(hourly.precipitation_probability),
    },
  };
}

// Una sola petición trae las cuatro ciudades, así cambiar de ciudad es instantáneo.
export default function useFetchData(selectedCity: string): FetchState {
  const [cities, setCities] = useState<OpenMeteoResponse[] | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const response = await fetch(URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('No se pudo obtener el pronóstico del clima.');
        }

        const jsonData: OpenMeteoResponse[] = await response.json();
        setCities(jsonData.map(fromCurrentHour));
        setError(undefined);
        setLoading(false);
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : 'Ocurrió un error inesperado al cargar los datos.',
        );
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, []);

  const data = cities?.[CITIES.findIndex((city) => city.name === selectedCity)];

  return { data, cities, loading, error };
}
