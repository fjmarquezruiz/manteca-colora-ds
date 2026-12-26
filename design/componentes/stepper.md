# Stepper

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2083-196) · [Código](../../code/manteca-ui/src/components/ui/stepper.tsx) · shadcn: no tiene

Pasos de un proceso lineal (3 a 5). Props: `steps`, `current`, `size`, `orientation`, `onStepClick` (solo vuelve a pasos completados).

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| orientation | horizontal, vertical |
| size | md (indicador de 32 px), sm (24 px) |

Para una versión simple, `sm` sin `description`.

Step: size × orientation × status complete, current, upcoming, error; `complete` añade hover y focus.

## Uso

- Para procesos de varios pasos en orden.
- Para secciones sin orden, [Tabs](tabs.md).

## Sí y no

| Sí | No |
| --- | --- |
| Usa de 3 a 5 pasos. | No lo uses para secciones sin orden. |
| Deja volver a pasos completados. | No permitas saltar pasos pendientes. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Indicador | Sí | Número o estado. |
| Título | Sí | Nombre del paso. |
| Descripción | No | Detalle. |
| Conector | Sí | Une pasos. |

## Ejemplo

```tsx
import { Stepper } from "@/components/ui/stepper"

<Stepper current={1} steps={[{ label: "Datos" }, { label: "Pago" }, { label: "Resumen" }]} />
```

## Comportamiento y accesibilidad

- Lista ordenada con `aria-current="step"`; «completado» y «con error» se anuncian, además del icono.
- Horizontal pasa a vertical por debajo de 640 px.

## Tokens

`primary`, `border`, `input`, `field-border-error`, `field-helper-error`, `ring`. Sin tokens nuevos.
