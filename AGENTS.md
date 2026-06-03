# mui-cabinet — Instrucciones para agentes

> **Fuente de verdad: [`CLAUDE.md`](./CLAUDE.md).** Léelo completo. Este archivo
> resume las reglas críticas para herramientas que solo leen `AGENTS.md`.

Proyecto: vitrina didáctica de **Material UI v9** (Core + MUI X) con TypeScript +
Vite, para aprender los componentes y el sistema `sx`. Código didáctico y comentado.

## No negociable

- **Gestor de paquetes: `pnpm`** (nunca npm/yarn).
- **Versiones: Material UI Core v9 + MUI X v9 Community (MIT).** No subir/bajar de
  major sin pedirlo. No usar features Pro/Premium de MUI X.
- **Estilar SIEMPRE con `sx`.** Nada de `className`+CSS, `style` inline ni
  `styled()` (salvo petición explícita).
- **Tokens del theme, no valores mágicos**: `color: 'primary.main'`,
  `bgcolor: 'background.paper'`, `'text.secondary'`, `'divider'`. Paleta en `src/theme.ts`.
- **Spacing base 8px**: `p:1`=8px, `p:2`=16px.

## Trampas de MUI v9 (recordar)

- Props de sistema (`alignItems`, `justifyContent`, `display`, `flexGrow`…) **van
  en `sx`**, ya no como props sueltas (`Stack`/`Typography` las quitaron en v9).
- `Grid` API nueva: `<Grid size={{ xs:12, md:6 }}>`, sin `item`/`xs={6}`.
- Pickers de MUI X requieren `<LocalizationProvider dateAdapter={AdapterDayjs}>`;
  su valor es `Dayjs`, no `Date`.
- Inputs internos se ajustan con `slotProps`.

## Comandos

```bash
pnpm dev               # dev server -> http://localhost:5173
npx tsc -b --noEmit    # typecheck rápido
pnpm build             # build de producción (el primero tarda; es normal)
```

## Añadir secciones

Crea `src/sections/XxxSection.tsx` (con los wrappers `<Section>`/`<Demo>`) y
regístrala en `src/sections/registry.tsx`. El Drawer se actualiza solo.
