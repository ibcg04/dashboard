import { Alert, Box } from '@mui/material';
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
  const [selectedCity, setSelectedCity] = useState('Guayaquil');
  const { data, cities, loading, error } = useFetchData(selectedCity);

  return (
    <Box component="main" className="dashboard-shell">
      <div className="top-bar">
        <HeaderUI cityName={selectedCity} updatedAt={data?.current.time} />
        {data && <AlertUI data={data} />}
        {error && <Alert severity="error">{error}</Alert>}
      </div>

      <SelectorUI cities={cities} isLoading={loading} selected={selectedCity} onSelect={setSelectedCity} />

      <div className="overview">
        <CurrentUI data={data} isLoading={loading} />
        <div className="indicator-list">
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
        </div>
      </div>

      <section className="dashboard-panel">
        <ChartUI data={data} isLoading={loading} error={error} />
      </section>

      <section className="dashboard-panel">
        <TableUI data={data} isLoading={loading} error={error} />
      </section>

      <footer>
        Datos de <a href="https://open-meteo.com/">Open-Meteo</a>
      </footer>
    </Box>
  );
}

export default App;
