# Skeleton

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2067-132) · [Código](../../code/manteca-ui/src/components/ui/skeleton.tsx) · shadcn: Skeleton

Marcador de carga con la forma del contenido. Sin forma conocida, Spinner.

## Variantes (9)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | text, circle, block |
| size | sm, md, lg |

## Uso

- Mientras carga contenido cuya forma conoces.
- Cada Skeleton es una sola forma. Combina varias con las medidas del contenido final, para evitar saltos.
- Para una acción corta, [Spinner](spinner.md).

## Sí y no

| Sí | No |
| --- | --- |
| Imita la forma del contenido. | No lo uses sin conocer la forma. |
| Anuncia la carga. | No lo dejes si falla la carga. |

## Ejemplo

```tsx
import { Skeleton } from "@/components/ui/skeleton"

<div aria-busy="true" aria-label="Cargando">
  <Skeleton variant="text" />
</div>
```

## Comportamiento y accesibilidad

Formas con `aria-hidden`; contenedor `aria-busy` y texto oculto «Cargando». Sin animación con movimiento reducido.

## Tokens

layer-04; `border/radius/sm`, `lg`, `full`.
