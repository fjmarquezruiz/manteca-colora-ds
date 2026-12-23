# Drawer

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2086-32) · [Código](../../code/manteca-ui/src/components/ui/drawer.tsx) · [shadcn](https://ui.shadcn.com/docs/components/drawer)

Panel inferior arrastrable, para móvil. Usa `vaul`, como shadcn. Para formularios largos o paneles laterales, usa Sheet.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| viewport | mobile, desktop |

Propiedades: `title`, `description`, `showFooter`.

## Accesibilidad

- Foco atrapado; Escape, velo o botón cierran y devuelven el foco.
- El arrastre nunca es la única vía: incluye «Cancelar».
- Sin transición con movimiento reducido.

## Tokens

`background`, `border`, `input` (asa), `overlay`, `shadow-xl`, `rounded-xl`. Sin tokens nuevos.
