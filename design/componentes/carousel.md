# Carousel

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2096-40) · [Código](../../code/manteca-ui/src/components/ui/carousel.tsx) · shadcn/Embla

Una diapositiva por vista, con flechas, deslizamiento y posición. Sin avance automático. No metas contenido crítico.

## Variantes

position: first, middle, last (3).

## Accesibilidad

- `aria-roledescription` carrusel y diapositiva; necesita `aria-label`.
- Flechas izquierda y derecha; posición anunciada.
- Diapositivas ocultas `inert`; botones `aria-disabled` para no perder el foco.
- Sin animación con movimiento reducido.

## Redimensionado (Figma)

La diapositiva llena ancho y alto.

## Composición

Las flechas son IconButton ghost sm.

## Tokens

`layer-02`, `border`, `rounded-lg`. Sin tokens nuevos.
