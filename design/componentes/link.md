# Link

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-401) · [Código](../../code/manteca-ui/src/components/ui/link.tsx) · shadcn: no tiene

Navega a otra página o sección. Para acciones, Button.

## Variantes (45)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, neutral, danger |
| size | sm, md, lg |
| state | default, hover, pressed, focus, disabled |

- `default`: navegación.
- `neutral`: enlaces secundarios (pies de página, menús).
- `danger`: lleva a algo destructivo.

## Uso

- Para navegar.
- Para ejecutar una acción, [Button](button.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di a dónde lleva. | No escribas «aquí» o «ver más» sin contexto. |
| Mantén el subrayado. | No lo uses para ejecutar acciones. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Texto | El destino. |
| Icono | Opcional. Enlace externo u otro apoyo. 14, 16 y 20 px en `sm`, `md` y `lg`. |

## Ejemplo

```tsx
import { Link } from "@/components/ui/link"

<Link href="/ayuda">Centro de ayuda</Link>
```

## Comportamiento y accesibilidad

Siempre subrayado (2 px en hover). `aria-disabled` para desactivar. En código no hay prop de icono: se pasa como hijo.

Con `aria-disabled` se quita el `href`: no recibe foco ni navega.

## Tokens

`text/link/*`, `text/danger link/*`, `border/focus`. `neutral`: `text/default/text-01` (hover `text-03`, pressed `text-04`) y `text/link/disabled`.
