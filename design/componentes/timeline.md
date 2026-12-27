# Timeline

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2169-1906) · [Código](../../code/manteca-ui/src/components/ui/timeline.tsx) · shadcn: no tiene

Historial de actividad, del suceso más reciente al más antiguo. Para los pasos de un proceso, [Stepper](stepper.md); para los de un agente, [Trace](trace.md).

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| marker | dot, icon |
| size | sm, md |

- Figma, Timeline Item (20): además `type` default, info, success, warning, danger; `title`, `time`, `description`, `showTime`, `showDescription`, `showConnector`. El icono se cambia dentro de la marca.
- Código: `Timeline` (`size`) y `TimelineItem` (`title`, `time`, `dateTime`, `icon`, `variant`, detalle en `children`). Con `icon`, la marca es un círculo; sin él, un punto. El último no lleva línea.

Texto de 12 px en `sm` y 14 en `md`.

## Uso

- Para un historial ordenado en el tiempo.
- Para pasos pendientes de completar, [Stepper](stepper.md).

## Sí y no

| Sí | No |
| --- | --- |
| Pon lo más reciente arriba. | No la uses para pasos pendientes. |
| Escribe qué pasó y quién. | No dependas del color de la marca. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Marca | Punto o círculo con icono. |
| Línea | Une los sucesos. El último no la lleva. |
| Título | Qué ha pasado, en pocas palabras. |
| Fecha | Opcional. Baja de línea si no cabe (en código). |
| Descripción | Opcional. |

## Ejemplo

```tsx
import { Timeline, TimelineItem } from "@/components/ui/timeline"

<Timeline>
  <TimelineItem title="Pedido enviado" time="10:32" />
  <TimelineItem title="Pedido creado" time="Ayer" />
</Timeline>
```

## Comportamiento y accesibilidad

- Lista ordenada con `aria-label`; la fecha es un elemento `time`.
- La marca es decorativa: el título dice qué ha pasado, sin depender del color.

## Tokens

Punto: `input`, `info-border`, `success-border`, `warning-border`, `field-border-error`. Círculo: `muted`, `info`, `success`, `warning`, `destructive` y su texto. Línea: `border`. Sin tokens nuevos.
