# Tree View

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2135-9499) · [Código](../../code/manteca-ui/src/components/ui/tree-view.tsx) · shadcn no lo tiene

Jerarquía desplegable con selección única. Recibe `nodes` `{id, label, icon, children}`. Sin casillas ni carga diferida. Para navegación de aplicación, Sidebar.

## Variantes

- Tree View (2): `lines` false, true. En código, prop `lines`.
- Tree Item (12): type closed, open, leaf × state default, hover, focus, selected.
- Tree Branch (5): type line, tee, elbow, tee-leaf, elbow-leaf. Pieza de Tree View.

## Iconos

Opcionales: se muestran por defecto. En código `icons={false}`; en Figma, la propiedad `icon visible` de Tree Item.

- Carpetas: `folder-filled` y `folder-open-filled` en `text-link` (`icon/link`).
- Archivos: `file` por defecto, o el de su tipo (`braces`, `markdown`, `file-text`) con `icon`, en `muted-foreground` (`icon/default/icon-04`).
- Sangría: 24 px por nivel.

## Ramas

Con `lines`, unas líneas de 1 px, con el último codo redondeado (radio `md`), unen cada carpeta con su contenido; el primer nivel no lleva. En las filas no hay separación para que la línea sea continua. Son decorativas (`aria-hidden`): la jerarquía ya la da `aria-level`.

## Accesibilidad

- Patrón ARIA tree: una parada de Tab; flechas, Inicio, Fin, Enter y Espacio.
- `aria-expanded`, `aria-selected`, `aria-level`. Necesita `aria-label`.
- Filas de 32 px.

## Tokens

`ghost-foreground`, `accent`, `ring`, `link`, `muted-foreground` e `input` (ramas; `border` no se ve sobre `accent` en oscuro). Sin tokens nuevos.
