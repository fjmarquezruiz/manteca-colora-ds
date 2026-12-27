# Login a dos columnas

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2356-2477) · [Código](../../code/manteca-ui/src/templates/login-split.tsx) · [Plan](../../inventario/plantillas.md)

Acceso sin contraseña, con un enlace por correo, junto a una novedad de la tienda.

## Piezas

Card, Field, Input, Button, Link, Aspect Ratio y Toast.

## Layout

Una tarjeta de 896 px como máximo en dos mitades desde 768 px; debajo, la novedad pasa abajo. La imagen es un dibujo de ejemplo: cámbialo por la tuya. A diferencia de [Login](login.md), no pide contraseña ni lleva panel de marca. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El cambio a «Revisa tu correo» se anuncia a los lectores de pantalla. Desde ahí se puede reenviar o cambiar el correo.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/login-split
```

Los datos son de ejemplo: cámbialos por los tuyos.
