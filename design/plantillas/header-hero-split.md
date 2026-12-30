# Cabecera con portada a dos columnas

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-12950) · [Código](../../code/manteca-ui/src/templates/header-hero-split.tsx) · [Plan](../../inventario/plantillas.md)

Una pieza, su título y una acción junto a una foto a sangre. Cabecera con portada.

## Piezas

App Header y Button.

## Layout

Desde 1024 px, dos mitades. Debajo, la foto va arriba y el texto debajo. Llena la primera pantalla. Es un cartel: título `text-4xl`, `6xl` desde 768 y `7xl` desde 1024, punto de marca sobre la categoría y ninguna superficie en `brand`. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Una sola acción principal; «Entrar» es `ghost`. La foto tiene texto alternativo.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license). Son de ejemplo: cámbialas por las tuyas.

- [Naranjas en un soporte blanco](https://unsplash.com/photos/YJ7dFJTHEjI), de Aliona Gumeniuk.

## Opción: con opinión de cliente

Debajo de la acción, separada con `Separator`. Publica solo citas reales y con permiso. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/header-hero-testimonial.tsx).

```tsx
import { Separator } from "@/components/ui/separator"

<Separator />
<figure className="flex flex-col gap-3">
  <blockquote className="max-w-prose text-base text-pretty">«Cita de ejemplo: sustitúyela por la de un cliente.»</blockquote>
  <figcaption className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Nombre Apellido</span>, oficio y ciudad</figcaption>
</figure>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/header-hero-split
```

Los datos son de ejemplo: cámbialos por los tuyos.
