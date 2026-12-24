# Scroll Area

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2101-29) · [Código](../../code/manteca-ui/src/components/ui/scroll-area.tsx) · shadcn/Radix

Desplazamiento propio en paneles y listas acotadas, no en la página.

## Variantes (4)

| Figma | Código | Valores |
| --- | --- | --- |
| type | `variant` | default, soft (barra de 4 px y más clara) |
| orientation | `orientation` | vertical, horizontal (en código, también both) |
| showScrollbar | `visibility` | always, scroll (aparece al desplazar y se desvanece) |

## Accesibilidad

Región enfocable con `aria-label` obligatorio; flechas y Av Pág. La barra suave no llega a 3:1: úsala solo donde el recorte del contenido ya indique que hay más. Sin animación con movimiento reducido.

## Tokens

`border`, `field-border-hover` (default), `layer-05` e `input` al pasar el puntero (soft), `ring`, `motion/duration/base`. Sin tokens nuevos.
