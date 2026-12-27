# Banner

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2070-83) · [Código](../../code/manteca-ui/src/components/ui/banner.tsx) · shadcn: no tiene

Aviso global a todo el ancho. Para una zona, Alert; breve y temporal, Toast.

## Variantes (10)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, info, success, warning, danger |
| size | sm, md |

Figma: `message`, `actionLabel`, `showIcon`, `showAction`, `showClose`. Código: `action` (usa `bannerActionClass`), `onDismiss`, `dismissLabel`, `showIcon`.

Texto de 12 px en `sm` y 14 px en `md`.

## Uso

- Para avisos que afectan a toda la aplicación, como un corte o un mantenimiento.
- Si afecta a una sección, [Alert](alert.md).

## Sí y no

| Sí | No |
| --- | --- |
| Resérvalo para avisos de toda la aplicación. | No muestres más de uno a la vez. |
| Di el plazo o el alcance. | No lo uses para publicidad. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Icono | Refuerza el tipo (showIcon). |
| Mensaje | Una o dos frases. |
| Acción | Un enlace o botón link (showAction). |
| Cerrar | Solo si el aviso se puede descartar (showClose). |

## Ejemplo

```tsx
import { Banner } from "@/components/ui/banner"

<Banner variant="warning" onDismiss={() => {}}>Mantenimiento el sábado a las 22:00.</Banner>
```

## Comportamiento y accesibilidad

`region` con nombre; danger es `alert`. Anillo del color del texto. Cerrar 32 px.

## Responsive

Si no caben en una línea, la acción baja debajo del mensaje. El mensaje mide como mínimo 192 px (`space/48`): en Figma, capas `content` (con salto) y `message-slot`; en código, `flex-wrap` y `basis-48`.

## Composición

Cerrar es un IconButton ghost sm, con el color del texto en código.

## Tokens

info/success/warning/danger (background, hover, text, icon), layer-03.
