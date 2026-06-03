import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { Section, Demo } from '../components/Section';

export function TypographySection() {
  return (
    <Section
      title="Typography"
      description="El componente <Typography> reemplaza a h1..h6/p. Su prop `variant` aplica
        una escala tipográfica coherente (definida en theme.typography). `component`
        controla la etiqueta HTML real (semántica), independiente del estilo visual."
    >
      <Demo
        title="Variants"
        hint="variant = el estilo; component = la etiqueta HTML. Aquí un h2 que LUCE como h4."
      >
        <Box>
          <Typography variant="h1">h1. Heading</Typography>
          <Typography variant="h2">h2. Heading</Typography>
          <Typography variant="h4" component="h2">
            h4 estilo, &lt;h2&gt; semántico
          </Typography>
          <Typography variant="subtitle1">subtitle1. Subtítulo</Typography>
          <Typography variant="body1">
            body1. Texto de párrafo normal, el más usado para contenido.
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            body2. Texto secundario, más pequeño y atenuado.
          </Typography>
          <Typography variant="caption" sx={{ display: 'block' }}>
            caption. Texto auxiliar diminuto.
          </Typography>
        </Box>
      </Demo>

      <Demo
        title="Color y utilidades vía sx"
        hint="En vez de text-red-500 usas color del theme: 'error.main', 'primary.main', 'text.secondary'..."
      >
        <Typography sx={{ color: 'primary.main', fontWeight: 700 }}>primary.main</Typography>
        <Typography sx={{ color: 'error.main' }}>error.main</Typography>
        <Typography sx={{ color: 'success.main' }}>success.main</Typography>
        <Typography sx={{ color: 'text.disabled' }}>text.disabled</Typography>
        <Link href="#" underline="hover">
          Un &lt;Link&gt; de MUI
        </Link>
      </Demo>

      <Demo
        title="Truncado y line-clamp con sx"
        hint="Lo que en Tailwind es 'truncate' o 'line-clamp-2', aquí se expresa con sx."
      >
        <Typography noWrap sx={{ maxWidth: 220, border: 1, borderColor: 'divider', p: 1 }}>
          noWrap corta con puntos suspensivos en una sola línea muy largaaaaaa.
        </Typography>
        <Typography
          sx={{
            maxWidth: 220,
            border: 1,
            borderColor: 'divider',
            p: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          line-clamp a 2 líneas: este texto es largo a propósito para que se vea
          cómo se corta tras la segunda línea exacta sin más.
        </Typography>
      </Demo>
    </Section>
  );
}
