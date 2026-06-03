import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Section, Demo } from '../components/Section';

/**
 * DATA GRID (MUI X, paquete @mui/x-data-grid) — versión Community (MIT).
 * Trae GRATIS: ordenar, filtrar, paginar, selección, redimensionar columnas.
 * Funciones Pro/Premium (de pago): agrupar filas, pivot, export a Excel,
 * scroll virtual de columnas, etc. Aquí solo usamos lo Community.
 */

type Person = {
  id: number;
  name: string;
  email: string;
  role: 'Engineer' | 'Designer' | 'Product';
  salary: number;
  active: boolean;
};

const rows: Person[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@cabinet.dev', role: 'Engineer', salary: 95000, active: true },
  { id: 2, name: 'Alan Turing', email: 'alan@cabinet.dev', role: 'Engineer', salary: 110000, active: true },
  { id: 3, name: 'Grace Hopper', email: 'grace@cabinet.dev', role: 'Product', salary: 102000, active: false },
  { id: 4, name: 'Margaret Hamilton', email: 'margaret@cabinet.dev', role: 'Engineer', salary: 98000, active: true },
  { id: 5, name: 'Katherine Johnson', email: 'katherine@cabinet.dev', role: 'Designer', salary: 88000, active: true },
  { id: 6, name: 'Hedy Lamarr', email: 'hedy@cabinet.dev', role: 'Designer', salary: 76000, active: false },
  { id: 7, name: 'Dennis Ritchie', email: 'dennis@cabinet.dev', role: 'Engineer', salary: 121000, active: true },
  { id: 8, name: 'Linus Torvalds', email: 'linus@cabinet.dev', role: 'Engineer', salary: 130000, active: true },
];

const roleColor = {
  Engineer: 'primary',
  Designer: 'secondary',
  Product: 'success',
} as const;

// Las columnas son un array de definiciones. `field` mapea a la propiedad de la fila.
const columns: GridColDef<Person>[] = [
  {
    field: 'name',
    headerName: 'Nombre',
    flex: 1, // reparte el ancho disponible (como flex-grow)
    minWidth: 180,
    // renderCell: JSX personalizado por celda (aquí avatar + nombre).
    renderCell: (params) => (
      <Stack direction="row" spacing={1} sx={{ height: '100%', alignItems: 'center' }}>
        <Avatar sx={{ width: 28, height: 28, fontSize: 13, bgcolor: 'primary.light' }}>
          {params.row.name.charAt(0)}
        </Avatar>
        <span>{params.row.name}</span>
      </Stack>
    ),
  },
  { field: 'email', headerName: 'Email', flex: 1, minWidth: 200 },
  {
    field: 'role',
    headerName: 'Rol',
    width: 140,
    renderCell: (params) => (
      <Chip
        size="small"
        label={params.value}
        color={roleColor[params.value as Person['role']]}
        variant="outlined"
      />
    ),
  },
  {
    field: 'salary',
    headerName: 'Salario',
    width: 130,
    type: 'number', // habilita alineado y filtros numéricos
    // valueFormatter: transforma SOLO la presentación (el valor real sigue siendo number).
    valueFormatter: (value: number) =>
      value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
  },
  {
    field: 'active',
    headerName: 'Estado',
    width: 120,
    type: 'boolean',
    renderCell: (params) => (
      <Chip
        size="small"
        label={params.value ? 'Activo' : 'Inactivo'}
        color={params.value ? 'success' : 'default'}
      />
    ),
  },
];

export function DataGridSection() {
  return (
    <Section
      title="Data Grid"
      description="El Data Grid de MUI X es una tabla potente. Le pasas `rows` y `columns` y
        ya puedes ordenar (clic en cabecera), filtrar y paginar. Personaliza celdas
        con renderCell y el formato con valueFormatter."
    >
      <Demo
        title="Grid con selección, orden, filtro y paginado"
        hint="Clic en cabecera para ordenar · menú ⋮ de columna para filtrar/ocultar · checkboxSelection activa selección por fila."
      >
        <Box sx={{ width: '100%', height: 420 }}>
          <DataGrid
            rows={rows}
            columns={columns}
            checkboxSelection
            disableRowSelectionOnClick
            // initialState configura estado inicial (paginado, orden, columnas...).
            initialState={{
              pagination: { paginationModel: { pageSize: 5, page: 0 } },
              sorting: { sortModel: [{ field: 'salary', sort: 'desc' }] },
            }}
            pageSizeOptions={[5, 10]}
            // El estilado del grid también es vía sx, apuntando a sus clases internas.
            sx={{
              '& .MuiDataGrid-columnHeaders': { bgcolor: 'action.hover' },
              '& .MuiDataGrid-row:hover': { bgcolor: 'action.hover' },
              border: 1,
              borderColor: 'divider',
            }}
          />
        </Box>
      </Demo>

      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        ¿Necesitas agrupar, pivotar o exportar a Excel? Eso es{' '}
        <strong>@mui/x-data-grid-pro / -premium</strong> (licencia de pago). La API
        base es la misma, así que lo que aprendes aquí se transfiere directo.
      </Typography>
    </Section>
  );
}
