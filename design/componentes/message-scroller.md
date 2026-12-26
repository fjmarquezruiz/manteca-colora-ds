# Message Scroller

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2105-119) · [Código](../../code/manteca-ui/src/components/ui/message-scroller.tsx) · shadcn: Message Scroller (implementación propia, sin `@shadcn/react`)

Lista de mensajes que sigue al final mientras llega contenido; si subes, ofrece «Ir al final».

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| position | end, scrolled |

## Uso

- Para una lista de mensajes que crece y sigue al último.
- Para otros contenidos con scroll, [Scroll Area](scroll-area.md).

## Sí y no

| Sí | No |
| --- | --- |
| Respeta la posición si la persona sube. | No la arrastres al final mientras lee. |
| Ofrece «Ir al final». | No la uses fuera de listas que crecen. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Zona de scroll | Sí | Los mensajes. |
| Ir al final | No | IconButton. |

## Ejemplo

```tsx
import { MessageScroller } from "@/components/ui/message-scroller"

<MessageScroller aria-label="Conversación" className="h-96">
  <p>Hola</p>
</MessageScroller>
```

## Comportamiento y accesibilidad

`role="log"` con `aria-label`, enfocable; sin animación de desplazamiento. No incluye anclaje por turno ni virtualización.

## Redimensionado (Figma)

El contenido sigue el ancho.

## Composición

La barra es la de Scroll Area (`variant` y `visibility` también valen aquí).

«Ir al final» es un IconButton secondary sm, redondo y con sombra.

## Tokens

`outline-border`, `shadow-md`, y los de Scroll Area. Sin tokens nuevos. Icono nuevo: arrow-down.
