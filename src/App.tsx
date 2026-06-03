import { useMemo, useState } from 'react';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Container from '@mui/material/Container';
import Tooltip from '@mui/material/Tooltip';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

import { getTheme } from './theme';
import { SECTIONS } from './sections/registry';

const DRAWER_WIDTH = 280;

export default function App() {
  // Estado del modo claro/oscuro. Al cambiarlo, recreamos el theme y TODA la
  // app reacciona: ese es el poder de los design tokens + ThemeProvider.
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const theme = useMemo(() => getTheme(mode), [mode]);

  // Qué sección está activa. Navegación basada en estado para no añadir
  // react-router y mantener el foco en MUI (en un proyecto real usarías un router).
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const active = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];

  // Agrupamos las secciones por su `group` para pintar subheaders en el Drawer.
  const groups = ['Core', 'MUI X'] as const;

  return (
    /*
     * Los 3 PROVIDERS que envuelven toda app MUI:
     * 1) <ThemeProvider> .... inyecta el theme (tokens) para que `sx` los lea.
     * 2) <CssBaseline /> .... reset CSS de Material (como el preflight de Tailwind).
     * 3) <LocalizationProvider> .. SOLO para los Date/Time Pickers de MUI X; les
     *    pasa el adaptador de fechas (dayjs) que usan internamente.
     */
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
          {/* AppBar fija arriba. zIndex por encima del Drawer. */}
          <AppBar
            position="fixed"
            color="default"
            elevation={1}
            sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}
          >
            <Toolbar>
              <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>
                🗄️ mui-cabinet
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mr: 1 }}>
                MUI v9 · sx
              </Typography>
              <Tooltip title={mode === 'light' ? 'Modo oscuro' : 'Modo claro'}>
                <IconButton
                  onClick={() => setMode((m) => (m === 'light' ? 'dark' : 'light'))}
                >
                  {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                </IconButton>
              </Tooltip>
            </Toolbar>
          </AppBar>

          {/* Drawer permanente lateral con la navegación. */}
          <Drawer
            variant="permanent"
            sx={{
              width: DRAWER_WIDTH,
              flexShrink: 0,
              '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
            }}
          >
            <Toolbar /> {/* espaciador para no quedar bajo el AppBar */}
            <Box sx={{ overflow: 'auto' }}>
              {groups.map((group) => (
                <List key={group} subheader={<ListSubheader>{group}</ListSubheader>}>
                  {SECTIONS.filter((s) => s.group === group).map((s) => (
                    <ListItemButton
                      key={s.id}
                      selected={s.id === activeId}
                      onClick={() => setActiveId(s.id)}
                    >
                      <ListItemIcon>
                        <s.icon />
                      </ListItemIcon>
                      <ListItemText primary={s.label} />
                    </ListItemButton>
                  ))}
                </List>
              ))}
            </Box>
          </Drawer>

          {/* Área de contenido. flexGrow:1 para ocupar el resto. */}
          <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
            <Toolbar /> {/* espaciador del AppBar */}
            <Container maxWidth="lg" sx={{ py: 4 }}>
              <active.Component />
            </Container>
          </Box>
        </Box>
      </LocalizationProvider>
    </ThemeProvider>
  );
}
