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

Texto de 12 px en `sm` y 14 en `md`, en etiqueta y descripción.

## Uso

- Para procesos de varios pasos en orden.
- Para secciones sin orden, [Tabs](tabs.md).

## Sí y no

| Sí | No |
| --- | --- |
| Usa de 3 a 5 pasos. | No lo uses para secciones sin orden. |
| Deja volver a pasos completados. | No permitas saltar pasos pendientes. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Indicador | Número, check o aviso según el estado. |
| Conector | Línea entre pasos; se rellena al completar. |
| Título | Nombre del paso. |
| Descripción | Opcional. |

## Ejemplo

```tsx
import { Stepper } from "@/components/ui/stepper"

<Stepper current={1} steps={[{ label: "Datos" }, { label: "Pago" }, { label: "Resumen" }]} />
```

## Comportamiento y accesibilidad

- Lista ordenada con `aria-current="step"`; «completado» y «con error» se anuncian, además del icono.
- Horizontal pasa a vertical si su hueco mide menos de 512 px, sea cual sea la ventana. Dale un contenedor con ancho propio (`w-full`): uno que se ajuste al contenido lo deja sin hueco.

## Tokens

`primary`, `border`, `input`, `field-border-error`, `field-helper-error`, `ring`. Sin tokens nuevos.
