import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import '@fontsource-variable/figtree'
import './index.css'
import App from './App.tsx'
import { buildTheme } from './theme.ts'

function Root() {
  const dark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true })

  return (
    <ThemeProvider theme={buildTheme(dark)}>
      <App />
    </ThemeProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
