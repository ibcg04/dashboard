import Skeleton from '@mui/material/Skeleton';
import type { OpenMeteoResponse } from '../types/DashboardTypes';

interface CurrentUIProps {
   data: OpenMeteoResponse | undefined;
   isLoading: boolean;
}

// Códigos de tiempo WMO que usa Open-Meteo.
function describeWeather(code: number) {
   if (code === 0) return 'Despejado';
   if (code <= 2) return 'Parcialmente nublado';
   if (code === 3) return 'Nublado';
   if (code <= 48) return 'Niebla';
   if (code <= 57) return 'Llovizna';
   if (code <= 67) return 'Lluvia';
   if (code <= 77) return 'Nieve';
   if (code <= 82) return 'Chubascos';
   return 'Tormenta';
}

export default function CurrentUI({ data, isLoading }: CurrentUIProps) {
   const hours = data?.hourly.time.slice(0, 8) ?? [];

   return (
      <section className="hero" aria-label="Condiciones actuales">
         <div>
            <p className="hero-temp">
               {isLoading ? <Skeleton width={150} /> : data ? `${data.current.temperature_2m}°C` : '–'}
            </p>
            <p className="hero-condition">
               {data
                  ? `${describeWeather(data.current.weather_code)}, se siente como ${data.current.apparent_temperature}°C`
                  : 'Sin datos por ahora'}
            </p>
         </div>
         <ol className="hero-hours">
            {data && hours.map((time, index) => (
               <li key={time}>
                  <span>{index === 0 ? 'Ahora' : time.slice(11, 16)}</span>
                  <strong>{Math.round(data.hourly.temperature_2m[index])}°</strong>
                  <span>
                     <span className="sr-only">Probabilidad de lluvia </span>
                     {data.hourly.precipitation_probability[index]}%
                  </span>
               </li>
            ))}
         </ol>
         {data && <p className="hero-note">El porcentaje bajo cada hora es la probabilidad de lluvia.</p>}
      </section>
   );
}
