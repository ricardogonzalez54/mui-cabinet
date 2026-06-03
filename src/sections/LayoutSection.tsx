import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import { Section, Demo } from '../components/Section';

// Celda de ejemplo para visualizar el layout.
const Cell = ({ children }: { children: React.ReactNode }) => (
  <Paper variant="outlined" sx={{ p: 1.5, textAlign: 'center', bgcolor: 'action.hover' }}>
    {children}
  </Paper>
);

export function LayoutSection() {
  return (
    <Section
      title="Layout: Box, Stack y Grid"
      description="Aquí es donde más se nota venir de Tailwind. <Box> es un div con superpoder
        sx. <Stack> hace flex con `gap` en una dirección. <Grid> es el sistema de
        12 columnas responsive. La prop `sx` acepta objetos responsive por breakpoint."
    >
      <Demo
        title="Box: el div con sx"
        hint="Box ≈ un <div>. La escala de spacing es de 8px: p:2 = 16px (≈ p-4 en Tailwind)."
      >
        <Box
          sx={{
            p: 2,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          Box con padding, color del theme, radio y sombra.
        </Box>
      </Demo>

      <Demo
        title="Stack: flexbox con gap"
        hint="direction + spacing. `divider` inserta separadores entre hijos automáticamente."
      >
        <Box sx={{ width: '100%' }}>
          <Typography variant="caption">direction=&quot;row&quot;</Typography>
          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <Cell>1</Cell>
            <Cell>2</Cell>
            <Cell>3</Cell>
          </Stack>
          <Typography variant="caption">column + divider</Typography>
          <Stack spacing={1} divider={<Divider flexItem />} sx={{ maxWidth: 220 }}>
            <Cell>A</Cell>
            <Cell>B</Cell>
            <Cell>C</Cell>
          </Stack>
        </Box>
      </Demo>

      <Demo
        title="Stack responsive"
        hint="Pasa objetos por breakpoint: en xs apila en columna, desde sm en fila. Redimensiona la ventana."
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ width: '100%' }}
        >
          <Cell>Responsive 1</Cell>
          <Cell>Responsive 2</Cell>
          <Cell>Responsive 3</Cell>
        </Stack>
      </Demo>

      <Demo
        title="Grid de 12 columnas (API v9)"
        hint="OJO API nueva: <Grid size={{ xs:12, md:6 }}>. Ya NO se usan `item` ni `xs={6}` como en v5."
      >
        <Grid container spacing={2} sx={{ width: '100%' }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Cell>size xs=12 md=8</Cell>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Cell>xs=12 md=4</Cell>
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <Cell>6 / 3</Cell>
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <Cell>6 / 3</Cell>
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <Cell>6 / 3</Cell>
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <Cell>6 / 3</Cell>
          </Grid>
        </Grid>
      </Demo>

      <Demo
        title="CSS Grid directo con sx"
        hint="Para grids ad-hoc, display:'grid' + gridTemplateColumns en sx, sin el componente Grid."
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2,
            width: '100%',
          }}
        >
          <Cell>auto 1</Cell>
          <Cell>auto 2</Cell>
          <Cell>auto 3</Cell>
        </Box>
      </Demo>
    </Section>
  );
}
