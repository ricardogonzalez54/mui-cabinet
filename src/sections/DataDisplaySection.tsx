import { useState } from 'react';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Badge from '@mui/material/Badge';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import MailIcon from '@mui/icons-material/Mail';
import DeleteIcon from '@mui/icons-material/Delete';
import FolderIcon from '@mui/icons-material/Folder';
import { Section, Demo } from '../components/Section';

const ROWS = [
  { name: 'Ada Lovelace', role: 'Engineer', amount: 120 },
  { name: 'Alan Turing', role: 'Researcher', amount: 340 },
  { name: 'Grace Hopper', role: 'Admiral', amount: 280 },
];

export function DataDisplaySection() {
  const [tab, setTab] = useState(0);

  return (
    <Section
      title="Data Display"
      description="Componentes para mostrar datos: <Chip>, <Avatar>, <Badge>, <List>, la
        <Table> básica (no confundir con el Data Grid de MUI X) y <Tabs>. La Table
        de core es para tablas estáticas/simples; para datos ricos usa el Data Grid."
    >
      <Demo title="Chips" hint="onDelete los hace eliminables; color/variant como en los botones.">
        <Chip label="Básico" />
        <Chip label="Primary" color="primary" />
        <Chip label="Outlined" variant="outlined" color="success" />
        <Chip avatar={<Avatar>A</Avatar>} label="Con avatar" />
        <Chip label="Eliminable" onDelete={() => {}} color="secondary" />
      </Demo>

      <Demo title="Avatar y Badge" hint="Badge superpone un contador/punto. AvatarGroup apila y resume el resto.">
        <Avatar sx={{ bgcolor: 'primary.main' }}>RB</Avatar>
        <Avatar src="https://i.pravatar.cc/64?img=12" />
        <AvatarGroup max={3}>
          <Avatar src="https://i.pravatar.cc/64?img=1" />
          <Avatar src="https://i.pravatar.cc/64?img=2" />
          <Avatar src="https://i.pravatar.cc/64?img=3" />
          <Avatar src="https://i.pravatar.cc/64?img=4" />
        </AvatarGroup>
        <Badge badgeContent={4} color="error">
          <MailIcon />
        </Badge>
        <Tooltip title="Con punto">
          <Badge variant="dot" color="success">
            <MailIcon />
          </Badge>
        </Tooltip>
      </Demo>

      <Demo title="List" hint="Compón ListItem + ListItemAvatar + ListItemText; secondaryAction para acciones.">
        <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
          {['Documentos', 'Fotos', 'Música'].map((text) => (
            <ListItem
              key={text}
              secondaryAction={
                <IconButton edge="end" aria-label="eliminar">
                  <DeleteIcon />
                </IconButton>
              }
            >
              <ListItemAvatar>
                <Avatar>
                  <FolderIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={text} secondary="hace 2 días" />
            </ListItem>
          ))}
        </List>
      </Demo>

      <Demo title="Table básica del core" hint="align='right' para números. Para sorting/filtrado/paginado, ve a Data Grid (MUI X).">
        <TableContainer component={Paper} sx={{ maxWidth: 480 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell>Rol</TableCell>
                <TableCell align="right">Monto</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {ROWS.map((r) => (
                <TableRow key={r.name} hover>
                  <TableCell>{r.name}</TableCell>
                  <TableCell>{r.role}</TableCell>
                  <TableCell align="right">${r.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Demo>

      <Demo title="Tabs" hint="Tabs controla el valor; tú renderizas el panel activo según el índice.">
        <Box sx={{ width: '100%', maxWidth: 480 }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)}>
            <Tab label="Resumen" />
            <Tab label="Detalles" />
            <Tab label="Ajustes" />
          </Tabs>
          <Box sx={{ p: 2 }}>
            {tab === 0 && <span>Contenido de Resumen</span>}
            {tab === 1 && <span>Contenido de Detalles</span>}
            {tab === 2 && <span>Contenido de Ajustes</span>}
          </Box>
        </Box>
      </Demo>
    </Section>
  );
}
