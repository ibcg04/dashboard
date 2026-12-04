import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { LineChart } from '@mui/x-charts/LineChart';
import { useState } from 'react';
import type { OpenMeteoResponse } from '../types/DashboardTypes';

interface ChartUIProps {
   data: OpenMeteoResponse | undefined;
   isLoading: boolean;
   error: string | undefined;
}

type Metric = 'temperature' | 'humidity' | 'wind';

const ACCENT = 'var(--accent)';
const GREEN = 'var(--green)';

function buildSeries(metric: Metric, { hourly }: OpenMeteoResponse) {
   const common = { showMark: false, curve: 'linear' as const };

   if (metric === 'humidity') {
      return [{ ...common, data: hourly.relative_humidity_2m, label: 'Humedad (%)', color: ACCENT }];
   }

   if (metric === 'wind') {
      return [{ ...common, data: hourly.wind_speed_10m, label: 'Viento (km/h)', color: ACCENT }];
   }

   return [
      { ...common, data: hourly.temperature_2m, label: 'Temperatura (°C)', color: ACCENT },
      { ...common, data: hourly.apparent_temperature, label: 'Sensación (°C)', color: GREEN },
   ];
}

export default function ChartUI({ data, isLoading, error }: ChartUIProps) {
   const [metric, setMetric] = useState<Metric>('temperature');

   return (
      <Box sx={{ width: '100%' }}>
         <div className="panel-header">
            <h2>Pronóstico de las próximas 24 horas</h2>
            <ToggleButtonGroup
               size="small"
               exclusive
               value={metric}
               onChange={(_, value: Metric | null) => value && setMetric(value)}
               aria-label="Variable del gráfico"
            >
               <ToggleButton value="temperature">Temperatura</ToggleButton>
               <ToggleButton value="humidity">Humedad</ToggleButton>
               <ToggleButton value="wind">Viento</ToggleButton>
            </ToggleButtonGroup>
         </div>
         {isLoading ? (
            <Skeleton variant="rounded" height={300} />
         ) : error || !data ? (
            <Alert severity="warning">No hay datos disponibles para graficar.</Alert>
         ) : (
            <LineChart
               height={300}
               series={buildSeries(metric, data)}
               xAxis={[{ scaleType: 'point', data: data.hourly.time.map((time) => time.slice(11, 16)) }]}
               yAxis={[{ width: 40 }]}
               grid={{ horizontal: true }}
               sx={{ '& .MuiLineElement-root': { strokeWidth: 3 } }}
            />
         )}
      </Box>
   );
}
