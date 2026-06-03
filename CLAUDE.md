# mui-cabinet — Guía del proyecto

Vitrina didáctica de **Material UI v9** (Core + MUI X) para un dev que viene de
React + Tailwind. El objetivo es aprender la API real de los componentes y el
sistema `sx`. Mantén el código **didáctico y comentado**.

## Stack y versiones (NO cambiar de major sin pedirlo)

- **Gestor de paquetes: `pnpm`** (siempre `pnpm`, nunca npm/yarn).
- React 19 + TypeScript + **Vite**.
- **Material UI Core v9** — `@mui/material`, `@mui/icons-material`.
- **MUI X v9 (Community/MIT)** — `@mui/x-data-grid`, `@mui/x-date-pickers`.
- Estilado con **Emotion** (`@emotion/react`, `@emotion/styled`) — es el motor de `sx`.
- Fechas con **dayjs** (`AdapterDayjs`).

> Core (Material UI) y MUI X son **dos librerías del mismo equipo**: Core = bloques
> básicos (Button, TextField, Card…); MUI X = componentes ricos (Data Grid, Pickers,
> Charts, Tree View). Desde 2026 comparten el major (v9). Aquí solo usamos las
> versiones **Community gratuitas** de MUI X (nada Pro/Premium).

## Comandos

```bash
pnpm install     # instalar deps
pnpm dev         # dev server (Vite) -> http://localhost:5173
pnpm build       # tsc + build de producción (cold build tarda; es normal)
npx tsc -b --noEmit   # solo typecheck (rápido, para cazar errores de tipos)
pnpm lint        # eslint
```

## Reglas de oro de estilado

1. **SIEMPRE `sx` para estilar.** Es la convención del proyecto. Nada de
   `className` + CSS, ni `style={{}}` inline, ni `styled()` (salvo que se pida
   explícitamente para un componente reutilizable).
2. **Usa tokens del theme, no valores mágicos.** Colores por nombre semántico
   (`color: 'primary.main'`, `bgcolor: 'background.paper'`, `'text.secondary'`,
   `'divider'`), no hex sueltos. Para cambiar la paleta, edita `src/theme.ts`.
3. **Escala de spacing = 8px.** `p: 1` = 8px, `p: 2` = 16px, `p: 0.5` = 4px.
   Equivale a la escala de Tailwind pero con base 8: `p:1` (MUI) ≈ `p-2` (Tailwind).
4. **Responsive con objetos por breakpoint:** `sx={{ flexDirection: { xs: 'column', md: 'row' } }}`.
5. **Atajos de `sx`:** `p/m` (padding/margin), `px/py/mx/my`, `bgcolor`, `borderRadius`
   (multiplica `shape.borderRadius`). Cualquier prop CSS válida también funciona.

## Reglas específicas de MUI v9 (¡importante!)

- **Las props de sistema sueltas se quitaron de varios componentes.** En v9,
  `Stack`/`Typography`/etc. ya **no** aceptan `alignItems`, `justifyContent`,
  `display`, `flexGrow`… como props directas. **Van dentro de `sx`.**
  - ❌ `<Stack alignItems="center">`  →  ✅ `<Stack sx={{ alignItems: 'center' }}>`
  - ❌ `<Typography display="block">`  →  ✅ `<Typography sx={{ display: 'block' }}>`
  - `Stack` SÍ conserva sus props propias: `direction`, `spacing`, `divider`.
- **Grid usa la API nueva (Grid v2):** `<Grid container spacing={2}>` + hijos
  `<Grid size={{ xs: 12, md: 6 }}>`. **NO** existen ya `item` ni `xs={6}` sueltos.
- **`theme.shape.borderRadius` es `number | string`**: si haces aritmética,
  normaliza con `Number(...)`.
- Personalización de inputs internos vía **`slotProps`** (p. ej. en pickers:
  `slotProps={{ textField: { size: 'small' } }}`).

## MUI X

- Los **Date/Time Pickers requieren** estar dentro de
  `<LocalizationProvider dateAdapter={AdapterDayjs}>` (ya está en `App.tsx`).
  El valor de los pickers es un objeto **`Dayjs`**, no `Date` nativo.
- **Data Grid:** define `rows` y `columns: GridColDef[]`. Personaliza celdas con
  `renderCell` y el formato con `valueFormatter: (value) => ...` (firma v9, recibe
  el valor directo). Ordenar/filtrar/paginar vienen gratis en Community.

## Estructura

```
src/
  main.tsx                 # render raíz (solo monta <App/> + fuente Roboto)
  App.tsx                  # Providers (Theme/CssBaseline/Localization) + layout + dark mode
  theme.ts                 # getTheme(mode): design tokens (paleta, tipografía, overrides)
  components/Section.tsx    # <Section> y <Demo>: wrappers de presentación reutilizables
  sections/registry.tsx     # ÚNICO sitio donde se listan las secciones (Drawer + contenido)
  sections/*Section.tsx     # una sección por familia de componentes
```

### Para añadir una sección nueva

1. Crea `src/sections/XxxSection.tsx` exportando `export function XxxSection()`,
   usando los wrappers `<Section>` y `<Demo>`.
2. Regístrala en `src/sections/registry.tsx` (importa, elige un icono y añádela
   al array `SECTIONS` con su `group`).

Eso es todo: el Drawer y el área de contenido se actualizan solos.

## Estilo de los ejemplos

- Cada `<Demo>` debe enseñar UNA idea, con `hint` que conecte con Tailwind o
  aclare la API. Prioriza claridad sobre exhaustividad.
- Comentarios en español, concisos y centrados en el "por qué".
