import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

/**
 * Componentes de presentación reutilizables para la vitrina.
 * Fíjate cómo TODO el estilado va por `sx` (nada de className ni CSS aparte).
 */

type SectionProps = {
  title: string;
  description?: ReactNode;
  children: ReactNode;
};

/** Bloque de nivel superior: un área de demos con título y descripción. */
export function Section({ title, description, children }: SectionProps) {
  return (
    <Box component="section" sx={{ mb: 6 }}>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2, maxWidth: 720 }}>
          {description}
        </Typography>
      )}
      <Divider sx={{ mb: 3 }} />
      {/* Stack vertical de demos con separación uniforme (gap = spacing*4 = 32px) */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>{children}</Box>
    </Box>
  );
}

type DemoProps = {
  title: string;
  /** Pista breve, normalmente comparando con Tailwind o explicando la API. */
  hint?: ReactNode;
  children: ReactNode;
};

/** Una demo concreta: título pequeño, ejemplos vivos y una pista opcional. */
export function Demo({ title, hint, children }: DemoProps) {
  return (
    <Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        {title}
      </Typography>
      {/* Contenedor de los ejemplos: borde sutil tomado del theme (divider). */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 2,
          p: 2,
          border: 1,
          borderColor: 'divider',
          borderRadius: 2,
          bgcolor: 'background.paper',
        }}
      >
        {children}
      </Box>
      {hint && (
        <Typography
          variant="caption"
          sx={{ display: 'block', mt: 1, color: 'text.secondary' }}
        >
          💡 {hint}
        </Typography>
      )}
    </Box>
  );
}
