# Documentación

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2367-4380) · [Código](../../code/manteca-ui/src/templates/documentation.tsx) · [Plan](../../inventario/plantillas.md)

Índice de un centro de ayuda: presentación, búsqueda y temas en tarjetas pulsables.

## Piezas

Search Field, Card, Button, Link y Empty.

## Layout

Una columna de 1152 px como máximo. Las tarjetas pasan de una a dos columnas en 768 px y a cuatro en 1024. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

La búsqueda filtra sin tener en cuenta tildes y anuncia cuántas guías quedan. Cada tarjeta es un solo enlace.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/documentation
```

Los datos son de ejemplo: cámbialos por los tuyos.
