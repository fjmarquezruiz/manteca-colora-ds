# Bubble

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2103-53) · [Código](../../code/manteca-ui/src/components/ui/bubble.tsx) · shadcn: Bubble

Globo de texto. `end` para la persona, `start` para la IA; `ghost` para respuestas largas.

## Variantes (10)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, muted, outline, ghost, danger |
| align | start, end |

Propiedades `text` y `showReactions`.

Respecto a shadcn: sin `secondary` (igual que muted) ni `tinted` (pedía token nuevo).

## Uso

- Para el texto de un mensaje de conversación.
- Con autor y avatar, dentro de [Message](message.md).

## Sí y no

| Sí | No |
| --- | --- |
| Alinea a la derecha lo que escribe la persona. | No distingas quién habla solo por el color. |
| Usa `ghost` en respuestas largas. | No metas formularios dentro. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Globo | Sí | Contiene el texto (`BubbleContent`). |
| Reacciones | No | Debajo del globo (`BubbleReactions`). |

## Ejemplo

```tsx
import { Bubble, BubbleContent } from "@/components/ui/bubble"

<Bubble align="end">
  <BubbleContent>Listo, lo envío hoy.</BubbleContent>
</Bubble>
```

## Comportamiento y accesibilidad

Quién habla no puede depender del color: usa Message con nombre.

## Tokens

`primary`, `layer-02`, `destructive`, `border`. Sin tokens nuevos.
