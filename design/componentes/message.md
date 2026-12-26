# Message

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2104-25) · [Código](../../code/manteca-ui/src/components/ui/message.tsx) · shadcn: Message

Fila de conversación: avatar, autor, Bubble y pie.

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| align | start, end |

Propiedades `header` y `showFooter`.

## Uso

- Una fila de conversación con avatar, autor y pie.
- Solo el globo de texto, [Bubble](bubble.md).

## Sí y no

| Sí | No |
| --- | --- |
| Escribe siempre el autor. | No dependas del avatar para identificar. |
| Agrupa mensajes seguidos del mismo autor. | No ocultes acciones solo al pasar el ratón. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Avatar | No | `MessageAvatar`. |
| Autor | Sí | `MessageHeader`. |
| Contenido | Sí | [Bubble](bubble.md). |
| Pie | No | Hora y acciones (`MessageFooter`). |

## Ejemplo

```tsx
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageContent, MessageHeader } from "@/components/ui/message"

<Message align="start">
  <MessageContent>
    <MessageHeader>Ana</MessageHeader>
    <Bubble><BubbleContent>¿Lo revisamos?</BubbleContent></Bubble>
  </MessageContent>
</Message>
```

## Comportamiento y accesibilidad

`article` por mensaje; el autor siempre en texto; acciones con nombre.

## Tokens

Los de Bubble y Avatar. Sin tokens nuevos.
