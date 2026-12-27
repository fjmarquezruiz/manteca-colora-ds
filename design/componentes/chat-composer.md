# Chat Composer

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-2815) · [Código](../../code/manteca-ui/src/components/ui/chat-composer.tsx) · shadcn: no tiene

Escribir y enviar un mensaje a una persona o a un asistente. Va debajo de [Message Scroller](message-scroller.md).

## Variantes (12)

| Propiedad | Valores |
| --- | --- |
| size | sm, md |
| state | default, hover, focus, filled, streaming, disabled |

- `streaming`: enviar pasa a ser detener; se puede seguir escribiendo.
- `onAttach` muestra el botón de adjuntar y acepta archivos pegados. `attachments`: [Attachment](attachment.md) `sm`.
- `actions`: botones `ghost` `sm` junto a adjuntar. `sendDisabled`: por ejemplo, mientras se sube un archivo.

Texto de 12 px en `sm` y 14 en `md`.

## Uso

- Para escribir y enviar un mensaje en una conversación o a un asistente.
- Para texto largo de un formulario, [Textarea](textarea.md).

## Sí y no

| Sí | No |
| --- | --- |
| Envía con Intro y salta línea con Mayús + Intro. | No permitas enviar mensajes vacíos. |
| Muestra los adjuntos antes de enviar. | No borres lo escrito si el envío falla. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Adjuntos | Opcional. Attachment sm, uno por archivo. |
| Texto | Crece con lo escrito hasta un máximo; después, scroll. |
| Adjuntar | Opcional. IconButton ghost. |
| Acciones | Opcional, en código: modelo o herramientas, junto a adjuntar. |
| Enviar | IconButton primary. Con la respuesta en curso, detener. |

## Ejemplo

```tsx
import { ChatComposer } from "@/components/ui/chat-composer"

<ChatComposer onSend={(text) => console.log(text)} />
```

## Comportamiento y accesibilidad

- Intro envía y Mayús + Intro salta de línea. En pantallas táctiles, Intro salta de línea.
- Crece con el texto hasta 128 px (`sm`) o 192 px (`md`). Si el navegador no admite `field-sizing`, se queda en una línea con scroll.
- No envía vacío, salvo con adjuntos. Después, el foco vuelve al cuadro.
- El cuadro se llama «Mensaje»; los botones de icono tienen nombre.

## Tokens

`field`, `input`, `field-border-hover`, `field-border-focus`, `field-disabled` y los de Button. Radio `xl`. Sin tokens nuevos.
