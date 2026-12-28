# Formulario a dos columnas

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2371-7368) · [Código](../../code/manteca-ui/src/templates/form-two-column.tsx) · [Plan](../../inventario/plantillas.md)

Reserva de un taller, con foto y contacto al lado.

## Piezas

Aspect Ratio, Form Section, Field, Input, Select, Number Input, Textarea y Toast.

## Layout

`max-w-6xl`, 5 y 6 columnas desde 1024 px; debajo, apilado. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Los errores salen al enviar y el foco va al primero.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license):

- [Taza junto a la ventana](https://unsplash.com/photos/red-and-clear-glass-candle-lantern-beside-orange-ceramic-mug-on-brown-wooden-table-PspV5d9VWys), de Andrea Davis.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/form-two-column
```

Los datos son de ejemplo: cámbialos por los tuyos.
