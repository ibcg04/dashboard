import { createTheme } from '@mui/material/styles';

const FONT = "'Figtree Variable', system-ui, 'Segoe UI', sans-serif";

// Mismos valores que las variables de index.css: MUI necesita los colores en JS.
export function buildTheme(dark: boolean) {
  return createTheme({
    palette: {
      mode: dark ? 'dark' : 'light',
      primary: { main: dark ? '#38bdf8' : '#0891b2' },
      success: { main: dark ? '#4ade80' : '#16a34a' },
      background: { default: dark ? '#101820' : '#eef5f7', paper: dark ? '#17232c' : '#ffffff' },
      text: { primary: dark ? '#eef7fb' : '#102033', secondary: dark ? '#a7b4bf' : '#526173' },
      divider: dark ? '#273946' : '#d9e4e8',
    },
    typography: { fontFamily: FONT },
    shape: { borderRadius: 12 },
    components: { MuiToggleButton: { styleOverrides: { root: { textTransform: 'none', paddingInline: 14 } } } },
  });
}
