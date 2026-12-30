# Portada con galería

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-12370) · [Código](../../code/manteca-ui/src/templates/gallery-hero.tsx) · [Plan](../../inventario/plantillas.md)

Título grande, una acción y tres fotos a sangre.

## Piezas

App Header y Button.

## Layout

El mensaje arriba (título en 8 columnas y acción en 4 desde 1024 px) y las fotos llenan el resto de la primera pantalla. En estrecho, una foto grande y dos debajo. Es un cartel: título `text-4xl`, `6xl` desde 768 y `7xl` desde 1024, punto de marca sobre la categoría y ninguna superficie en `brand`. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Una sola acción principal. Las fotos tienen texto alternativo.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license). Son de ejemplo: cámbialas por las tuyas.

- [Silla naranja](https://unsplash.com/photos/4iwG8QD17AE), de Rabie Madaci.
- [Mandarina sobre blanco](https://unsplash.com/photos/a-close-up-of-an-orange-on-a-white-background-3m00YSNj_50), de Nicodemus Roger.
- [Lámpara colgante](https://unsplash.com/photos/orange-retro-pendant-lamp-hangs-in-a-white-shelved-niche-OYv4K4SAxlc), de Aleksandr Zaitsev.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/gallery-hero
```

Los datos son de ejemplo: cámbialos por los tuyos.
