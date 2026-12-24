# Collapsible

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2087-71) · [Código](../../code/manteca-ui/src/components/ui/collapsible.tsx) · [shadcn](https://ui.shadcn.com/docs/components/collapsible)

Muestra u oculta un bloque secundario. Para varias secciones relacionadas, usa Accordion.

## Variantes (24)

| Propiedad | Valores |
| --- | --- |
| size | sm 32, md 40, lg 48 px de disparador |
| open | false, true |
| state | default, hover, focus, disabled |

En código, `size` se define en `Collapsible`. El contenido usa `sm` en sm y md, y `base` en lg.

## Accesibilidad

- Enter o Espacio; `aria-expanded` en el botón y el chevron cambia; el foco no se mueve.
- Sin animación con movimiento reducido.

## Tokens

`ghost-foreground`, `accent`, `border`, `ring`. Sin tokens nuevos.
