# Cabecera con foto de fondo

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2378-12391) · [Código](../../code/manteca-ui/src/templates/header-hero-photo.tsx) · [Plan](../../inventario/plantillas.md)

Foto a sangre arriba y el mensaje debajo, nunca encima. Cabecera con portada.

## Piezas

App Header y Button.

## Layout

La foto ocupa el alto que deja el texto. Desde 1024 px, título en 8 columnas y acción en 4. Es un cartel: título `text-4xl`, `6xl` desde 768 y `7xl` desde 1024, punto de marca sobre la categoría y ninguna superficie en `brand`. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El texto nunca va sobre la foto, que es decorativa. Una sola acción principal.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license). Son de ejemplo: cámbialas por las tuyas.

- [Lámpara colgante](https://unsplash.com/photos/orange-retro-pendant-lamp-hangs-in-a-white-shelved-niche-OYv4K4SAxlc), de Aleksandr Zaitsev.

## Opción: campaña con oferta

Cambia la categoría por las fechas y el título por la oferta. Las garantías van en una lista de tres columnas bajo el texto.

```tsx
import { CoverKicker, coverTitle } from "./page-parts"

<CoverKicker>Del 2 al 15 de enero</CoverKicker>
<h1 className={coverTitle}>Rebajas de invierno</h1>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/header-hero-photo
```

Los datos son de ejemplo: cámbialos por los tuyos.
