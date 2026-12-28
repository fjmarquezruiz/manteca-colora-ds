# Compra por pasos

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2371-9281) · [Código](../../code/manteca-ui/src/templates/checkout-wizard.tsx) · [Plan](../../inventario/plantillas.md)

Cesta, envío, pago y confirmación.

## Piezas

Stepper, Banner, Number Input, Field, Input, Radio Group, Card, Empty y Toast.

## Layout

`max-w-6xl`. Resumen a la derecha desde 1024 px y debajo en móvil. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al cambiar de paso, el foco va al título. La cesta vacía ofrece recuperarla.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license):

- [Gajos de naranja en un plato](https://unsplash.com/photos/round-white-ceramic-plate-with-sliced-oranges-ta6R9SGCgXA), de Fernando Andrade.
- [Taza naranja con café](https://unsplash.com/photos/black-coffee-in-orange-ceramic-mug-beside-macbook-pro-x1KElsXNet0), de engin akyurt.
- [Cuenco con naranjas](https://unsplash.com/photos/orange-fruit-in-white-ceramic-bowl-LrfEWoFq6S8), de Alexander Grey.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/checkout-wizard
```

Los datos son de ejemplo: cámbialos por los tuyos.
