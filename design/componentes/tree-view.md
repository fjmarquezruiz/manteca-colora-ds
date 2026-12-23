# Tree View

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2095-280) · [Código](../../code/manteca-ui/src/components/ui/tree-view.tsx) · shadcn no lo tiene

Jerarquía desplegable con selección única. Recibe `nodes` `{id, label, children}`. Sin casillas ni carga diferida. Para navegación de aplicación, Sidebar.

## Variantes

Tree Item (12): type closed, open, leaf × state default, hover, focus, selected.

## Accesibilidad

- Patrón ARIA tree: una parada de Tab; flechas, Inicio, Fin, Enter y Espacio.
- `aria-expanded`, `aria-selected`, `aria-level`. Necesita `aria-label`.
- Filas de 32 px.

## Tokens

`ghost-foreground`, `accent`, `ring`. Sin tokens nuevos.
