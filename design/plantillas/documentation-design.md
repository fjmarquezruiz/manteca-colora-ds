# Documentación de diseño

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-14223) · [Código](../../code/manteca-ui/src/templates/documentation-design.tsx) · [Plan](../../inventario/plantillas.md)

Ficha de un componente de un sistema de diseño: muestra, normas, variantes y accesibilidad.

## Piezas

Tabs, Button, Tag, Table, Code Block, Link y el índice «En esta página».

## Layout

Artículo de 8 columnas y, desde 1024 px, el índice fijo a la derecha. En móvil, el índice va antes del texto. El índice se compone con enlaces, sin componente nuevo. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El índice es un `nav` con nombre y marca el apartado actual con `aria-current`. «Sí» y «No» van en texto, no solo en color.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/documentation-design
```

Los datos son de ejemplo: cámbialos por los tuyos.
