import { useState } from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ButtonGroup from '@mui/material/ButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import { Section, Demo } from '../components/Section';

export function ButtonsSection() {
  const [formats, setFormats] = useState<string[]>(['bold']);

  return (
    <Section
      title="Buttons"
      description="El botón tiene 3 `variant` (text/outlined/contained), `color` semántico
        y `size`. Combínalos en vez de escribir clases. Para sobreescribir algo
        puntual, usa sx."
    >
      <Demo title="Variants" hint="text = sin fondo, outlined = con borde, contained = relleno.">
        <Button variant="text">Text</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="contained">Contained</Button>
      </Demo>

      <Demo title="Colores semánticos" hint="color usa la palette del theme, no valores hex sueltos.">
        <Button variant="contained" color="primary">primary</Button>
        <Button variant="contained" color="secondary">secondary</Button>
        <Button variant="contained" color="success">success</Button>
        <Button variant="contained" color="error">error</Button>
        <Button variant="contained" color="warning">warning</Button>
        <Button variant="contained" disabled>disabled</Button>
      </Demo>

      <Demo title="Tamaños y con iconos" hint="startIcon / endIcon para acompañar el texto.">
        <Button variant="contained" size="small">small</Button>
        <Button variant="contained" size="medium">medium</Button>
        <Button variant="contained" size="large">large</Button>
        <Button variant="contained" startIcon={<DeleteIcon />} color="error">
          Eliminar
        </Button>
        <Button variant="contained" endIcon={<SendIcon />}>
          Enviar
        </Button>
      </Demo>

      <Demo title="IconButton, Fab y override con sx" hint="sx para casos puntuales: aquí forzamos un tamaño y color de fondo.">
        <IconButton color="primary" aria-label="añadir">
          <AddIcon />
        </IconButton>
        <IconButton
          aria-label="eliminar"
          sx={{ bgcolor: 'error.main', color: 'common.white', '&:hover': { bgcolor: 'error.dark' } }}
        >
          <DeleteIcon />
        </IconButton>
        <Fab color="primary" size="small" aria-label="add">
          <AddIcon />
        </Fab>
        <Fab variant="extended" color="secondary">
          <AddIcon sx={{ mr: 1 }} />
          Extended
        </Fab>
      </Demo>

      <Demo title="ButtonGroup y ToggleButtonGroup" hint="ToggleButtonGroup mantiene estado de selección (aquí múltiple).">
        <Stack spacing={2}>
          <ButtonGroup variant="outlined">
            <Button>Uno</Button>
            <Button>Dos</Button>
            <Button>Tres</Button>
          </ButtonGroup>
          <ToggleButtonGroup
            value={formats}
            onChange={(_, next) => setFormats(next)}
            aria-label="formato de texto"
          >
            <ToggleButton value="bold" aria-label="negrita">
              <FormatBoldIcon />
            </ToggleButton>
            <ToggleButton value="italic" aria-label="cursiva">
              <FormatItalicIcon />
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Demo>
    </Section>
  );
}
