# Marker

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2107-73) · [Código](../../code/manteca-ui/src/components/ui/marker.tsx) · shadcn: Marker

Estado, hito o separador de fecha en una conversación.

## Variantes (3)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, separator, border |

## Uso

- Para marcar un estado o separar tramos de una conversación.
- Para separar contenido general, [Separator](separator.md).

## Sí y no

| Sí | No |
| --- | --- |
| Sé breve. | No lo uses fuera de una conversación. |
| Separa por fechas o estados. | No lo uses como mensaje. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Texto | Sí | Estado o fecha. |
| Icono | No | Decorativo. |
| Líneas | No | En el tipo separador. |

## Ejemplo

```tsx
import { Marker } from "@/components/ui/marker"

<Marker variant="separator">Hoy</Marker>
```

## Comportamiento y accesibilidad

`role="status"` para estados en vivo; icono decorativo.

## Composición

En Figma, las líneas son instancias de Separator.

## Tokens

`foreground-subtle`, `border`. Sin tokens nuevos.
