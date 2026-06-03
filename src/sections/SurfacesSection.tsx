import Paper from '@mui/material/Paper';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Section, Demo } from '../components/Section';

export function SurfacesSection() {
  return (
    <Section
      title="Surfaces"
      description="Las 'superficies' son los contenedores con elevación: <Paper> (la base),
        <Card> (Paper con estructura: header/media/content/actions) y <Accordion>.
        `elevation` (0–24) controla la sombra; en dark mode también el tono."
    >
      <Demo title="Paper y elevation" hint="elevation es la sombra/altura. variant='outlined' usa borde en vez de sombra.">
        {[0, 1, 3, 8].map((e) => (
          <Paper key={e} elevation={e} sx={{ p: 2, width: 120, textAlign: 'center' }}>
            elevation {e}
          </Paper>
        ))}
        <Paper variant="outlined" sx={{ p: 2, width: 120, textAlign: 'center' }}>
          outlined
        </Paper>
      </Demo>

      <Demo title="Card completa" hint="La Card compone slots: Header, Media, Content y Actions.">
        <Card sx={{ maxWidth: 320 }}>
          <CardHeader
            avatar={<Avatar sx={{ bgcolor: 'primary.main' }}>M</Avatar>}
            title="mui-cabinet"
            subheader="2 jun 2026"
          />
          <CardMedia
            component="img"
            height="140"
            image="https://picsum.photos/seed/mui/400/200"
            alt="imagen demo"
          />
          <CardContent>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Una Card típica con imagen, texto y acciones. Todo el espaciado viene
              del theme; el ajuste fino, con sx.
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Compartir</Button>
            <Button size="small">Ver más</Button>
          </CardActions>
        </Card>
      </Demo>

      <Demo title="Accordion" hint="Colapsable; expandIcon recibe el icono que rota al abrir.">
        <Box sx={{ width: '100%', maxWidth: 480 }}>
          {[1, 2, 3].map((i) => (
            <Accordion key={i} defaultExpanded={i === 1}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography sx={{ fontWeight: 500 }}>Sección {i}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Contenido de la sección {i}. Se expande y colapsa con animación.
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Demo>
    </Section>
  );
}
