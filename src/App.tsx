import { Alert, Box, Grid, Typography } from '@mui/material';
import { useState } from 'react';
import AlertUI from './AlertUI';
import ChartUI from './components/ChartUI';
import CurrentUI from './components/CurrentUI';
import IndicatorUI from './components/IndicatorUI';
import TableUI from './components/TableUI';
import useFetchData from './hooks/useFetchdata';
import SelectorUI from './SelectorUI';
import HeaderUI from './Typography';

import './App.css';

function range(values: number[] | undefined, unit: string) {
  return values ? `Entre ${Math.min(...values)} y ${Math.max(...values)} ${unit} en 24 h` : 'Sin datos';
}

function App() {
  const [selectedOption, setSelectedOption] = useState('Guayaquil');
  const { data, cities, loading, error } = useFetchData(selectedOption);
  const cityName = selectedOption;

  return (
    <Box className="dashboard-shell">
      <Grid
        container
        spacing={3}
        sx={{
          minHeight: '100vh',
          p: { xs: 2, sm: 3, md: 4 },
          justifyContent: 'flex-start',
          alignItems: 'stretch',
        }}
      >
        <Grid size={{ xs: 12, md: 8 }}>
          <HeaderUI cityName={cityName} updatedAt={data?.current.time} />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }} sx={{ alignSelf: 'center' }}>
          {data && <AlertUI data={data} />}
          {error && <Alert severity="error">{error}</Alert>}
        </Grid>

        <Grid size={{ xs: 12 }}>
          <SelectorUI cities={cities} isLoading={loading} selected={selectedOption} onSelect={setSelectedOption} />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <CurrentUI data={data} isLoading={loading} />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Box className="indicator-list">
            <IndicatorUI
              title="Humedad relativa"
              value={data && String(data.current.relative_humidity_2m)}
              unit="%"
              detail={range(data?.hourly.relative_humidity_2m, '%')}
              isLoading={loading}
            />
            <IndicatorUI
              title="Viento"
              value={data && String(data.current.wind_speed_10m)}
              unit="km/h"
              detail={range(data?.hourly.wind_speed_10m, 'km/h')}
              isLoading={loading}
            />
            <IndicatorUI
              title="Sensación térmica"
              value={data && String(data.current.apparent_temperature)}
              unit="°C"
              detail={range(data?.hourly.apparent_temperature, '°C')}
              isLoading={loading}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Box className="dashboard-panel chart-panel">
            <ChartUI data={data} isLoading={loading} error={error} />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Box className="dashboard-panel">
            <TableUI data={data} isLoading={loading} error={error} />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Box className="dashboard-panel info-panel">
            <Typography variant="overline" component="p" sx={{ color: 'var(--muted)', fontWeight: 700 }}>
              Resumen
            </Typography>
            <Typography variant="h5" component="h2" sx={{ color: 'var(--text-h)', fontWeight: 800, mb: 1 }}>
              Datos en tiempo real
            </Typography>
            <Typography component="p" sx={{ color: 'var(--text)', lineHeight: 1.65 }}>
              La tabla y el grafico se actualizan con los datos horarios de Open-Meteo para {cityName}.
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default App;
