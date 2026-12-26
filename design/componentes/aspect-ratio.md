# Aspect Ratio

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2099-9) · [Código](../../code/manteca-ui/src/components/ui/aspect-ratio.tsx) · shadcn: Aspect Ratio (Radix)

Mantiene una proporción al cambiar el ancho (imágenes, vídeo, mapas).

## Variantes (3)

| Propiedad | Valores |
| --- | --- |
| ratio | 16-9, 4-3, 1-1. En código, cualquier número |

## Uso

- Para imágenes, vídeos y mapas que deben conservar su proporción.
- No lo uses con texto: se cortaría al crecer.

## Sí y no

| Sí | No |
| --- | --- |
| Úsalo con imágenes, vídeos y mapas. | No metas texto que pueda cortarse. |
| Ajusta la imagen con `object-cover`. | No deformes la imagen para que encaje. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Marco | Sí | Fija la proporción. |
| Contenido | Sí | Imagen, vídeo o mapa. |

## Ejemplo

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"

<AspectRatio ratio={16 / 9}>
  <img src="/portada.jpg" alt="Portada" className="size-full object-cover" />
</AspectRatio>
```

## Comportamiento y accesibilidad

Sin rol ni foco; la pone el contenido (`alt`, subtítulos).

## Tokens

Ninguno propio.
