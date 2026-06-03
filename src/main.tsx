import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// La fuente Roboto es la tipografía oficial de Material Design.
// La importamos como paquete (self-hosted) en vez de via <link> de Google Fonts.
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import App from './App.tsx';
import './index.css';

// Los providers (ThemeProvider, CssBaseline, LocalizationProvider) viven dentro
// de <App /> porque ahí gestionamos el estado del modo claro/oscuro.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
