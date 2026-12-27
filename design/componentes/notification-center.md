# Notification Center

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-7580) · [Código](../../code/manteca-ui/src/components/ui/notification-center.tsx) · shadcn: no tiene

Campana con las notificaciones sin leer y panel con la lista. Para un aviso que debe verse ya, [Toast](toast.md).

## Variantes (2 +8 de Notification Trigger y 6 de Notification Item)

| Componente | Propiedad | Valores |
| --- | --- | --- |
| Notification Trigger (8) | unread | false, true |
| | state | default, hover, focus, open |
| Notification Item (6) | unread | false, true |
| | state | default, hover, focus |
| Notification Center (2) | state | default, empty |

- `notifications`: `{ id, title, description, time, unread, media, href }`. Con `href` la fila es un enlace.
- `onSelect` y `onReadAll` actualizan los datos: el componente no guarda estado.

Título de cada aviso a 14 px; descripción y hora a 12.

## Uso

- Para consultar avisos pasados y sin leer.
- Para confirmar algo que acaba de ocurrir, [Toast](toast.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di cuántas hay sin leer. | No lo uses para algo urgente. |
| Permite marcar todas como leídas. | No marques lo no leído solo con color. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Botón | IconButton con campana y número de avisos sin leer. |
| Cabecera | Título y botón para marcar todo como leído. |
| Pestañas | Todas y Sin leer. |
| Avisos | Avatar o icono, título, detalle, fecha y punto si está sin leer. |
| Pie | Opcional. Link a la página con todos. |

## Ejemplo

```tsx
import { NotificationCenter } from "@/components/ui/notification-center"

<NotificationCenter
  notifications={[{ id: "1", title: "Informe listo", time: "Hace 5 min", unread: true }]}
  onSelect={() => {}}
  onReadAll={() => {}}
/>
```

## Comportamiento y accesibilidad

- El botón dice cuántas hay sin leer. Por encima de 99, el número es «99+».
- Sin leer: peso medium, punto y texto para lector de pantalla; no depende del color.
- Al marcar todas, el foco pasa al título del panel. Escape cierra.
- La lista hace scroll dentro del panel. Si no hay ninguna, Empty.

## Tokens

`accent`, `background`, `info-border` y los de Popover, Tabs, Item, Badge y Empty. Sin tokens nuevos.
