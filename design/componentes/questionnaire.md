# Questionnaire

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2108-115) · [Código](../../code/manteca-ui/src/components/ui/questionnaire.tsx) · shadcn (implementación propia, sin `@shadcn/react`)

Preguntas guiadas, una por paso, para que la IA recoja contexto. Recibe `questions` y devuelve respuestas en `onSubmit`.

## Variantes (4)

type: single, multiple × state: default, error. Sin atajos de teclado numéricos.

## Accesibilidad

`fieldset` y `legend`; error con `role="alert"`; foco a la pregunta al cambiar de paso.

## Tokens

`card`, `border`, `primary`, `field-helper-error`. Sin tokens nuevos.
