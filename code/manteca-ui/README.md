# Manteca Colora UI

React + Tailwind v4 + Radix (patrón shadcn). Los 74 componentes del inventario (ver `../../inventario/componentes.md`).

```bash
npm install
npm run dev   # ?c=<nombre> abre la demo de src/demos, ?p1 los P1, &dark el modo oscuro
```

- Tokens: `src/styles/globals.css`, el único archivo. `../globals.css` solo lo importa.
- Fuentes: Google Sans Code y Noto Serif vienen de `@fontsource` y se cargan desde `globals.css`.
- Base: Radix, salvo Drawer, que usa Base UI.
- Variantes de Button: nombres de Figma; `default` y `outline` son alias de `primary` y `secondary`.
- Comprobaciones, también en cada PR (`.github/workflows/checks.yml`):
  - `npm run build`: tipos y compilación.
  - `npm run check:tokens`: colores de `globals.css` contra `../tokens.figma.json` y colores sueltos en componentes.
  - `npm run check:a11y`: axe en claro y oscuro, avisos de consola y desbordamiento a 360 px en cada demo. Necesita la compilación; `-- field toast` revisa solo esas demos.
- Iconos: Tabler (`@tabler/icons-react`).
- Los componentes se adaptaron del registro `new-york-v4` de shadcn; no se instalaron con su CLI.
