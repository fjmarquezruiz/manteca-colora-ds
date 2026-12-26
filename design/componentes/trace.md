# Trace

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2110-87) · [Código](../../code/manteca-ui/src/components/ui/trace.tsx) · shadcn: Trace (implementación propia)

Pasos de un agente: estado, dato breve y detalle desplegable.

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| status | done, running, error, pending |
| expanded | false, true |

Las variantes son de Trace Step.

## Uso

- Para mostrar los pasos que sigue un agente o un proceso automático.
- Para un historial de personas, [Timeline](timeline.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di el estado con texto. | No lo uses para historial de personas. |
| Deja el detalle plegado. | No muestres registros en bruto como título. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Estado | Sí | Icono y texto. |
| Título | Sí | El paso. |
| Dato | No | Resumen breve. |
| Detalle | No | Desplegable. |

## Ejemplo

```tsx
import { Trace, TraceStep } from "@/components/ui/trace"

<Trace aria-label="Pasos del agente">
  <TraceStep title="Buscar archivos" status="done" />
  <TraceStep title="Redactar respuesta" status="running" />
</Trace>
```

## Comportamiento y accesibilidad

Lista ordenada; estado leído en texto; filas con detalle son botones.

## Redimensionado (Figma)

La descripción ocupa el espacio libre y se trunca. La flecha queda siempre a la derecha, con o sin descripción (`lead` agrupa icono, título y descripción).

## Tokens

`foreground`, `foreground-subtle`, `field-helper-error`, `border`, iconos de 16 px (`icon/xs`). Sin tokens nuevos.
