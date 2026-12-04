import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import type { OpenMeteoResponse } from '../types/DashboardTypes';

interface TableUIProps {
   data: OpenMeteoResponse | undefined;
   isLoading: boolean;
   error: string | undefined;
}

function formatHour(value: string) {
   return new Intl.DateTimeFormat('es-EC', {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
   }).format(new Date(value));
}

function numberColumn(field: string, headerName: string, digits = 1): GridColDef {
   return {
      field,
      headerName,
      type: 'number',
      flex: 1,
      minWidth: 110,
      valueFormatter: (value: number) => value.toFixed(digits),
   };
}

const columns: GridColDef[] = [
   { field: 'time', headerName: 'Hora', flex: 1.2, minWidth: 120, sortable: false },
   numberColumn('temperature', 'Temp. (°C)'),
   numberColumn('apparentTemperature', 'Sensación (°C)'),
   numberColumn('humidity', 'Humedad (%)', 0),
   numberColumn('rain', 'Lluvia (%)', 0),
   numberColumn('windSpeed', 'Viento (km/h)'),
];

function buildRows({ hourly }: OpenMeteoResponse) {
   return hourly.time.map((time, index) => ({
      id: time,
      time: formatHour(time),
      temperature: hourly.temperature_2m[index],
      apparentTemperature: hourly.apparent_temperature[index],
      humidity: hourly.relative_humidity_2m[index],
      rain: hourly.precipitation_probability[index],
      windSpeed: hourly.wind_speed_10m[index],
   }));
}

export default function TableUI({ data, isLoading, error }: TableUIProps) {
   if (error) {
      return <Alert severity="error">{error}</Alert>;
   }

   return (
      <Box sx={{ width: '100%' }}>
         <div className="panel-header">
            <h2>Detalle horario</h2>
         </div>
         <DataGrid
            rows={data ? buildRows(data) : []}
            columns={columns}
            loading={isLoading}
            autoHeight
            rowHeight={46}
            columnHeaderHeight={44}
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            sx={{
               border: 0,
               color: 'var(--text-h)',
               fontVariantNumeric: 'tabular-nums',
               '--DataGrid-containerBackground': 'transparent',
               '& .MuiDataGrid-columnHeaderTitle': { color: 'var(--muted)', fontWeight: 600 },
               '& .MuiDataGrid-row:hover': { backgroundColor: 'var(--accent-bg)' },
               '& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus': { outlineColor: 'var(--accent)' },
            }}
            initialState={{ pagination: { paginationModel: { pageSize: 6 } } }}
            pageSizeOptions={[6, 12, 24]}
            disableRowSelectionOnClick
         />
      </Box>
   );
}
