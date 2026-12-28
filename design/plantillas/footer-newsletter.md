# Pie con suscripción

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-12017) · [Código](../../code/manteca-ui/src/templates/footer-newsletter.tsx) · [Plan](../../inventario/plantillas.md)

Alta en el boletín junto a los grupos de enlaces.

## Piezas

Field, Label, Input, Button, Link y Separator.

## Layout

Formulario y tres columnas desde 1024 px; por debajo se apilan. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

La etiqueta del correo solo la lee el lector de pantalla. El error sale bajo el campo, que recibe el foco, y la confirmación se anuncia. El envío es de ejemplo: conéctalo a tu servicio de correo.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/footer-newsletter
```

Los datos son de ejemplo: cámbialos por los tuyos. Los enlaces, grupos y redes compartidos están en `page-parts`.
