import Alert from '@mui/material/Alert';
import type { OpenMeteoResponse } from './types/DashboardTypes';

interface AlertProps {
    data: OpenMeteoResponse;
}

export default function AlertUI({ data }: AlertProps) {
    const probabilities = data.hourly.precipitation_probability;
    const peak = Math.max(...probabilities);
    const peakHour = data.hourly.time[probabilities.indexOf(peak)].slice(11, 16);
    const rainLikely = peak >= 50;

    return (
        <Alert severity={rainLikely ? 'info' : 'success'} sx={{ borderRadius: '16px', fontWeight: 600 }}>
            {rainLikely
                ? `Posible lluvia: ${peak}% de probabilidad a las ${peakHour}.`
                : `Lluvia poco probable en las próximas 24 horas (máximo ${peak}%).`}
        </Alert>
    );
}
