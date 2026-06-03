# mui-cabinet

Vitrina didáctica de **Material UI v9** (Core + MUI X) con React + TypeScript +
Vite. Pensada para aprender, viniendo de Tailwind, cómo se usan los componentes y
el sistema `sx`.

## Arrancar

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

## Qué hay dentro

Un layout con AppBar + Drawer y secciones navegables, agrupadas en:

- **Core** (`@mui/material`): Typography, Buttons, Inputs & Forms, Surfaces,
  Feedback, Layout (Box/Stack/Grid), Data Display.
- **MUI X** (Community/MIT): Data Grid y Date & Time Pickers.

Toggle de **modo claro/oscuro** en el AppBar para ver reaccionar todo el theme.

Cada sección usa los wrappers `<Section>`/`<Demo>` (en `src/components/Section.tsx`)
y trae comentarios y `hint`s que conectan la API de MUI con conceptos de Tailwind.

## Convenciones

La guía completa está en **[`CLAUDE.md`](./CLAUDE.md)** (y resumida en `AGENTS.md`).
En corto: **pnpm**, **MUI v9 + MUI X Community**, y **estilar siempre con `sx`**
usando tokens del theme.

## Estructura

```
src/
  main.tsx              # monta <App/> + fuente Roboto
  App.tsx              # Providers + layout + dark mode
  theme.ts             # getTheme(mode): design tokens
  components/Section.tsx
  sections/registry.tsx  # lista única de secciones (Drawer + contenido)
  sections/*Section.tsx
```

Para añadir una sección: créala en `src/sections/` y regístrala en
`src/sections/registry.tsx`.
