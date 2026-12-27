# Alert

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-750) · [Código](../../code/manteca-ui/src/components/ui/alert.tsx) · shadcn: Alert

Mensaje en contexto.

## Variantes (5)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, info, success, warning, danger |

## Uso

- Para un mensaje ligado a una parte de la página.
- Aviso de toda la aplicación: [Banner](banner.md). Confirmación pasajera: [Toast](toast.md).

## Sí y no

| Sí | No |
| --- | --- |
| Explica qué ha pasado y cómo arreglarlo. | No lo uses para confirmar algo pasajero. |
| Ponlo junto a lo que afecta. | No apiles varios avisos seguidos. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Icono | Opcional. Refuerza el tipo. |
| Título | Opcional. Resume el aviso. |
| Mensaje | El detalle. |
| Acción | Opcional. Un paso para resolverlo. |
| Cerrar | Opcional. Descarta el aviso. |

## Ejemplo

```tsx
import { Alert } from "@/components/ui/alert"

<Alert variant="warning" title="Tu plan caduca pronto">Renueva antes del 31 de diciembre.</Alert>
```

## Comportamiento y accesibilidad

`title`, `children`, `action`, `onClose`. Por defecto `role="status"`; pasar `role="alert"` si es urgente.

La acción es un Button `md` y queda a 12 px de la descripción (`space/1` + `space/2`). El botón de cerrar queda centrado con el icono y el título.

## Tokens

`background|text|border/{info,success,warning}/default`; danger: `background/danger`, `border/form/error`.

## Pendientes

- No existe `border/danger/default`.
