# Message Scroller

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2105-119) · [Código](../../code/manteca-ui/src/components/ui/message-scroller.tsx) · shadcn (implementación propia, sin `@shadcn/react`)

Lista de mensajes que sigue al final mientras llega contenido; si subes, ofrece «Ir al final».

## Variantes (2)

position: end, scrolled.

## Accesibilidad

`role="log"` con `aria-label`, enfocable; sin animación de desplazamiento. No incluye anclaje por turno ni virtualización.

## Redimensionado (Figma)

El contenido sigue el ancho.

## Composición

La barra es la de Scroll Area (`variant` y `visibility` también valen aquí).

«Ir al final» es un IconButton secondary sm, redondo y con sombra.

## Tokens

`outline-border`, `shadow-md`, y los de Scroll Area. Sin tokens nuevos. Icono nuevo: arrow-down.
