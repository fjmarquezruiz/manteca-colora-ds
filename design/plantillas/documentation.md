# Documentación

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2367-4380) · [Código](../../code/manteca-ui/src/templates/documentation.tsx) · [Plan](../../inventario/plantillas.md)

Índice de un centro de ayuda: presentación, búsqueda y temas en dos listas de enlaces.

## Piezas

Search Field, Item, Button, Link y Empty.

## Layout

Una columna de 1152 px como máximo. Las dos listas van en paralelo desde 768 px. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

La búsqueda filtra sin tener en cuenta tildes y anuncia cuántas guías quedan. Cada fila es un solo enlace.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/documentation
```

Los datos son de ejemplo: cámbialos por los tuyos.
