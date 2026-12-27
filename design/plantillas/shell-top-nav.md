# Navegación superior

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2357-2514) · [Código](../../code/manteca-ui/src/templates/shell-top-nav.tsx) · [Plan](../../inventario/plantillas.md)

Cabecera con paneles, búsqueda y cesta sobre la portada de una tienda.

## Piezas

App Header, Navigation Menu, Search Field, User Menu, Button, Tag, Card, Aspect Ratio y Toast.

## Layout

`max-w-6xl`. Portada a dos mitades, productos en 2 o 4 columnas y colecciones en 1 o 2. Desde 1024 px la navegación se ve; debajo pasa a un panel. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

La cesta dice cuántos artículos tiene. Cada «Añadir» nombra su producto. Con «Saltar al contenido».

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/shell-top-nav
```

Los datos son de ejemplo: cámbialos por los tuyos.
