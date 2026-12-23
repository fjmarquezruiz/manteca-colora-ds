# Bubble

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2103-53) · [Código](../../code/manteca-ui/src/components/ui/bubble.tsx) · shadcn

Globo de texto. `end` para la persona, `start` para la IA; `ghost` para respuestas largas.

## Variantes (10)

type (`variant`): default, muted, outline, ghost, danger × align: start, end. Propiedades `text` y `showReactions`.

Respecto a shadcn: sin `secondary` (igual que muted) ni `tinted` (pedía token nuevo).

## Accesibilidad

Quién habla no puede depender del color: usa Message con nombre.

## Tokens

`primary`, `layer-02`, `destructive`, `border`. Sin tokens nuevos.
