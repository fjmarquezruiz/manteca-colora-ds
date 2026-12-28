# Tabla a página completa

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-6144) · [Código](../../code/manteca-ui/src/templates/table-page.tsx) · [Plan](../../inventario/plantillas.md)

Una factura: sus datos, sus líneas y el total.

## Piezas

App Header, Page Header, Breadcrumb, Tag, Description List, Hover Card, Filter Bar, Toggle Group, Search Field, Data Table, Separator y Toast.

## Layout

`max-w-6xl`. Los datos van en 1, 2 o 4 columnas; el total, alineado a la derecha. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El nombre del cliente abre una Hover Card al señalarlo o enfocarlo; es un enlace a su ficha, así que no se pierde nada sin ella. El total es el de la factura, no el de lo filtrado.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-page
```

Los datos son de ejemplo: cámbialos por los tuyos.
