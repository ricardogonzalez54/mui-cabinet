import { useState } from 'react';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Snackbar from '@mui/material/Snackbar';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { Section, Demo } from '../components/Section';

export function FeedbackSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snackOpen, setSnackOpen] = useState(false);

  return (
    <Section
      title="Feedback"
      description="Comunican estado al usuario: <Alert> (mensajes inline), <Dialog> (modal),
        <Snackbar> (toast efímero) y los indicadores de progreso. Dialog y Snackbar
        son 'controlados': tú manejas su estado open con useState."
    >
      <Demo title="Alert (severity)" hint="severity = info/success/warning/error. variant: standard/filled/outlined.">
        <Stack spacing={1} sx={{ width: '100%', maxWidth: 480 }}>
          <Alert severity="info">Un mensaje informativo.</Alert>
          <Alert severity="success" variant="filled">
            Guardado correctamente.
          </Alert>
          <Alert severity="warning" variant="outlined">
            Revisa estos datos.
          </Alert>
          <Alert severity="error">
            <AlertTitle>Error</AlertTitle>
            Algo salió mal al procesar.
          </Alert>
        </Stack>
      </Demo>

      <Demo title="Dialog (modal controlado)" hint="open + onClose lo controlan. DialogActions agrupa los botones.">
        <Button variant="contained" onClick={() => setDialogOpen(true)}>
          Abrir diálogo
        </Button>
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
          <DialogTitle>¿Eliminar elemento?</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Esta acción no se puede deshacer. ¿Seguro que quieres continuar?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button color="error" variant="contained" onClick={() => setDialogOpen(false)}>
              Eliminar
            </Button>
          </DialogActions>
        </Dialog>
      </Demo>

      <Demo title="Snackbar (toast)" hint="autoHideDuration lo cierra solo. Útil para confirmaciones breves.">
        <Button variant="outlined" onClick={() => setSnackOpen(true)}>
          Mostrar toast
        </Button>
        <Snackbar
          open={snackOpen}
          autoHideDuration={3000}
          onClose={() => setSnackOpen(false)}
          message="Cambios guardados"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        />
      </Demo>

      <Demo title="Progress" hint="CircularProgress / LinearProgress; sin value = indeterminado.">
        <CircularProgress />
        <CircularProgress variant="determinate" value={66} />
        <Box sx={{ width: 220 }}>
          <LinearProgress />
          <Box sx={{ height: 8 }} />
          <LinearProgress variant="determinate" value={40} />
        </Box>
      </Demo>

      <Demo title="Skeleton" hint="Placeholder de carga; combina variantes circular/text/rectangular.">
        <Box sx={{ width: 240 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Skeleton variant="circular" width={40} height={40} />
            <Box sx={{ flexGrow: 1 }}>
              <Skeleton variant="text" />
              <Skeleton variant="text" width="60%" />
            </Box>
          </Stack>
          <Skeleton variant="rectangular" height={80} sx={{ mt: 1, borderRadius: 1 }} />
        </Box>
      </Demo>
    </Section>
  );
}
