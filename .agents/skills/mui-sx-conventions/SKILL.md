---
name: mui-sx-conventions
description: Convenciones para escribir UI con Material UI v9 (Core + MUI X) usando el sistema sx. Úsala SIEMPRE que crees o edites componentes con @mui/material, @mui/x-data-grid o @mui/x-date-pickers en este proyecto (mui-cabinet), o cuando dudes sobre sx, theme tokens, la API de Grid v9, props de sistema, o los pickers/data grid.
---

# Convenciones MUI v9 + sx (mui-cabinet)

Aplica estas reglas al generar/editar cualquier componente de Material UI en este
proyecto. Objetivo: código **idiomático v9, didáctico y consistente**.

## 1. Estilado: SOLO `sx`

- Estila todo con la prop `sx`. **Prohibido** `className`+CSS, `style={{}}` inline
  y `styled()` (salvo que el usuario lo pida explícitamente).
- Usa **tokens del theme**, no valores hardcodeados:
  - Colores: `'primary.main'`, `'secondary.main'`, `'error.main'`,
    `'text.primary'`, `'text.secondary'`, `'background.paper'`, `'divider'`,
    `'action.hover'`.
  - Spacing (base 8px): `p`, `m`, `px/py/mx/my`, `gap` → `2` = 16px.
  - `bgcolor`, `borderRadius` (× `shape.borderRadius`), `boxShadow` (0–24).
- Responsive con objeto por breakpoint: `sx={{ p: { xs: 1, md: 3 } }}`.
- Funciones en sx para leer el theme: `sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}`.

## 2. Cambios clave de v9 (errores frecuentes)

- **Props de sistema → dentro de `sx`.** En v9, componentes como `Stack` y
  `Typography` ya NO aceptan `alignItems`, `justifyContent`, `display`,
  `flexGrow`, `flexWrap`… como props directas.
  - ❌ `<Stack alignItems="center">` → ✅ `<Stack sx={{ alignItems: 'center' }}>`
  - ❌ `<Typography display="block">` → ✅ `<Typography sx={{ display: 'block' }}>`
  - `Stack` conserva: `direction`, `spacing`, `divider`, `useFlexGap`.
- **Grid v2 (la API actual):** `<Grid container spacing={2}>` con hijos
  `<Grid size={{ xs: 12, md: 6 }}>`. NO uses `item` ni `xs={6}`.
- **`theme.shape.borderRadius` es `number | string`:** normaliza con `Number(...)`
  si haces aritmética en `styleOverrides`.

## 3. MUI X

- **Pickers** (`@mui/x-date-pickers`): deben vivir bajo
  `<LocalizationProvider dateAdapter={AdapterDayjs}>`. Estado tipado como
  `useState<Dayjs | null>`. Ajusta el input con `slotProps={{ textField: {...} }}`.
  El Range Picker es Pro (no usar en Community).
- **Data Grid** (`@mui/x-data-grid`): `rows` + `columns: GridColDef[]`. Celdas
  custom con `renderCell`, formato con `valueFormatter: (value) => ...`. Configura
  estado inicial con `initialState` (pagination/sorting). Estila apuntando a sus
  clases internas vía `sx` (`'& .MuiDataGrid-columnHeaders': {...}`).
  No uses APIs de `-pro`/`-premium`.

## 4. Theming

- Edita la paleta/tipografía/overrides en `src/theme.ts` (factory `getTheme(mode)`).
- Para personalización global de un componente: `components.MuiXxx.defaultProps`
  (props por defecto) y `components.MuiXxx.styleOverrides` (estilos por slot).

## 5. Herramientas

- Paquetes con **`pnpm`**. Typecheck rápido: `npx tsc -b --noEmit`.
- Para nueva sección de la vitrina: crea `src/sections/XxxSection.tsx` con los
  wrappers `<Section>`/`<Demo>` y regístrala en `src/sections/registry.tsx`.
