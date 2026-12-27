# Card

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-235) · [Código](../../code/manteca-ui/src/components/ui/card.tsx) · shadcn: Card

Agrupa contenido relacionado.

## Variantes (6)

| Propiedad | Valores |
| --- | --- |
| size | sm (16), md (24) |
| state | default, hover, focus |

Título de 14 px en `sm` y 16 en `md`; texto de 14. La descripción va en `text-03` y el contenido en `text-01`. Los botones del pie son `md`; en `size="sm"`, `sm`.

## Uso

- Para agrupar contenido sobre un mismo tema.
- No metas una Card dentro de otra: separa con [Separator](separator.md).

## Sí y no

| Sí | No |
| --- | --- |
| Agrupa un solo tema. | No metas una tarjeta dentro de otra. |
| Haz pulsable toda la tarjeta si es un enlace. | No pongas sombra para destacarla. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Título | Nombre del contenido. |
| Descripción | Contexto. |
| Contenido | Lo principal. |
| Pie | Acciones, opcional. |

## Ejemplo

```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Plan Pro</CardTitle>
    <CardDescription>Se renueva en enero.</CardDescription>
  </CardHeader>
  <CardContent>Proyectos ilimitados.</CardContent>
</Card>
```

## Comportamiento y accesibilidad

hover y focus solo si toda la tarjeta es un enlace (`asChild`).

## Tokens

`border/default/default`, radio `xl`.
