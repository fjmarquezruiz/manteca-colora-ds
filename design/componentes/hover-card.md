# Hover Card

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2094-330) · [Código](../../code/manteca-ui/src/components/ui/hover-card.tsx) · shadcn: [Hover Card](https://ui.shadcn.com/docs/components/hover-card)

Vista previa de un enlace al pasar el ratón o enfocarlo. En táctil no aparece: sin acciones ni información imprescindible. Para eso, usa Popover.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| size | sm (256 px), md (320 px) |

## Uso

- Vista previa al pasar o enfocar un enlace.
- Nunca para contenido imprescindible: en táctil no se abre.

## Sí y no

| Sí | No |
| --- | --- |
| Úsala como vista previa. | No pongas acciones dentro. |
| Deja la misma información en el destino. | No sea la única forma de ver un dato. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Avatar | Opcional. |
| Título | Nombre del elemento. |
| Texto | Resumen breve. |
| Dato | Información secundaria. |

## Ejemplo

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Link } from "@/components/ui/link"

<HoverCard>
  <HoverCardTrigger asChild><Link href="/ana">Ana Ruiz</Link></HoverCardTrigger>
  <HoverCardContent>Diseñadora de producto.</HoverCardContent>
</HoverCard>
```

## Comportamiento y accesibilidad

- Se abre también con foco; Escape cierra.
- El contenido no se anuncia al lector: debe estar en la página de destino.

## Tokens

`popover`, `border`, `shadow-md`. Sin tokens nuevos.
