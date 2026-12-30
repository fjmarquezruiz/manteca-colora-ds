# Cabecera con portada de alta

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-13056) · [Código](../../code/manteca-ui/src/templates/header-hero-signup.tsx) · [Plan](../../inventario/plantillas.md)

Mensaje y correo para empezar, junto a una foto a sangre. Cabecera con portada.

## Piezas

App Header, Field, Input, Button y Toast.

## Layout

Desde 1024 px, texto en 7 columnas y foto en 5. Debajo, la foto va después del formulario. Es un cartel: título `text-4xl`, `6xl` desde 768 y `7xl` desde 1024, punto de marca sobre la categoría y ninguna superficie en `brand`. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El campo tiene etiqueta para lector de pantalla y validación nativa. En estrecho el botón baja bajo el campo.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license). Son de ejemplo: cámbialas por las tuyas.

- Jarrón y marco, la foto `vase` de `app-shell`.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/header-hero-signup
```

Los datos son de ejemplo: cámbialos por los tuyos.
