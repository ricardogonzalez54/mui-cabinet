import { createTheme, type PaletteMode } from '@mui/material/styles';

/**
 * EL THEME ES EL "tailwind.config.js" DE MUI
 * ------------------------------------------
 * Si vienes de Tailwind: aquí defines tus design tokens (colores, espaciado,
 * tipografía, breakpoints, sombras...). Luego los consumes en `sx` por nombre,
 * NO con valores mágicos. Ejemplos de cómo se consume en sx:
 *
 *   sx={{ color: 'primary.main' }}        // -> palette.primary.main
 *   sx={{ bgcolor: 'background.paper' }}  // -> palette.background.paper
 *   sx={{ p: 2 }}                         // -> 2 * spacing(8px) = 16px
 *   sx={{ borderRadius: 2 }}              // -> 2 * shape.borderRadius
 *
 * `spacing` por defecto es 8px, así que p:1 = 8px, p:2 = 16px, p:0.5 = 4px.
 * Es el equivalente a la escala 4/8 de Tailwind (p-2 = 8px), ¡pero la unidad
 * base es 8, no 4!  -> p:1 (MUI) ≈ p-2 (Tailwind).
 */
export const getTheme = (mode: PaletteMode) =>
  createTheme({
  // 1) PALETTE: tus colores semánticos. Cámbialos y toda la app reacciona.
  palette: {
    mode, // 'light' | 'dark' -> el toggle del AppBar cambia esto y todo reacciona
    primary: { main: '#6750A4' }, // Material You purple
    secondary: { main: '#625B71' },
    // success / error / warning / info ya vienen con buenos defaults.
  },

  // 2) SHAPE: radio de bordes base. borderRadius:2 en sx = 8px aquí (2*4).
  shape: {
    borderRadius: 4,
  },

  // 3) TYPOGRAPHY: la fuente y la escala tipográfica (variants h1..body2, etc.)
  typography: {
    fontFamily: '"Roboto", system-ui, sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 600 },
    button: { textTransform: 'none' }, // por defecto MUI pone MAYÚSCULAS; lo quitamos
  },

  // 4) COMPONENTS: personalización global por componente.
  //    - defaultProps: props por defecto (como un "variant" propio)
  //    - styleOverrides: estilos por slot del componente
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true, // botones planos por defecto
      },
    },
    MuiPaper: {
      // Ejemplo de styleOverrides usando el theme dentro
      styleOverrides: {
        rounded: ({ theme }) => ({
          // En v9 shape.borderRadius es number | string, así que normalizamos a número.
          borderRadius: Number(theme.shape.borderRadius) * 2,
        }),
      },
    },
  },
  });
