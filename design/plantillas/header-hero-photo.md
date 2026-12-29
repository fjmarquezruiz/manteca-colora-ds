# Cabecera con foto de fondo

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2378-12391) · [Código](../../code/manteca-ui/src/templates/header-hero-photo.tsx) · [Plan](../../inventario/plantillas.md)

Foto a todo el ancho y el mensaje en un panel opaco. Cabecera con portada.

## Piezas

App Header, Card y Button.

## Layout

Desde 768 px la foto llena el fondo y el panel va a la izquierda. En estrecho la foto va arriba y el panel la pisa. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El texto nunca va sobre la foto: el panel asegura el contraste en claro y oscuro. La foto es decorativa.

## Fotos

De Unsplash, con [licencia libre](https://unsplash.com/license). Son de ejemplo: cámbialas por las tuyas.

- [Lámpara colgante](https://unsplash.com/photos/orange-retro-pendant-lamp-hangs-in-a-white-shelved-niche-OYv4K4SAxlc), de Aleksandr Zaitsev.

## Opción: campaña con oferta

Cambia el titular por la oferta y añade las fechas encima. Para el panel a la derecha, usa estas clases; las garantías van en una lista de tres columnas bajo la foto. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/header-hero-offer.tsx).

```tsx
import { Card } from "@/components/ui/card"

<Card className="-mt-16 items-center gap-6 text-center md:mr-0 md:ml-auto md:mt-0 md:max-w-md">
  <p className="text-base font-medium">Del 2 al 15 de enero</p>
  <h1 className="text-4xl font-bold text-balance">Rebajas de invierno</h1>
</Card>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/header-hero-photo
```

Los datos son de ejemplo: cámbialos por los tuyos.
