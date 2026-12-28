# Bandeja de entrada

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-11171) · [Código](../../code/manteca-ui/src/templates/table-inbox.tsx) · [Plan](../../inventario/plantillas.md)

Mensajes de clientes en una tabla, con el mensaje abierto al lado.

## Piezas

App Header, Page Header, Tabs, Table, Resizable, Attachment, Dialog, Drawer, Field, Textarea y Toast.

## Layout

`max-w-7xl`. Desde 1024 px, dos paneles de ancho ajustable; debajo, la tabla y el mensaje en un Drawer. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El separador se mueve con las flechas. La imagen adjunta se amplía en un Dialog.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license):

- [Gajos de naranja en un plato](https://unsplash.com/photos/round-white-ceramic-plate-with-sliced-oranges-ta6R9SGCgXA), de Fernando Andrade.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/table-inbox
```

Los datos son de ejemplo: cámbialos por los tuyos.
