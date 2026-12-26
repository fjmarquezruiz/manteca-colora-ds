# Questionnaire

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2108-115) · [Código](../../code/manteca-ui/src/components/ui/questionnaire.tsx) · shadcn: Questionnaire (implementación propia, sin `@shadcn/react`)

Preguntas guiadas, una por paso, para que la IA recoja contexto. Recibe `questions` y devuelve respuestas en `onSubmit`.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| type | single, multiple |
| state | default, error |

Sin atajos de teclado numéricos.

## Uso

- Para preguntas guiadas con opciones, de una en una.
- Para un formulario normal, [Field](field.md) y [Form Section](form-section.md).

## Sí y no

| Sí | No |
| --- | --- |
| Pregunta una cosa por paso. | No la uses como formulario largo. |
| Deja volver atrás. | No obligues a responder sin necesidad. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Progreso | No | Paso actual. |
| Pregunta | Sí | `legend`. |
| Opciones | Sí | Respuestas. |
| Error | No | Con `role="alert"`. |
| Navegación | Sí | Atrás y siguiente. |

## Ejemplo

```tsx
import { Questionnaire } from "@/components/ui/questionnaire"

<Questionnaire
  questions={[{ name: "uso", prompt: "¿Para qué lo usarás?", choices: [{ value: "web", label: "Web" }] }]}
  onSubmit={(answers) => console.log(answers)}
/>
```

## Comportamiento y accesibilidad

`fieldset` y `legend`; error con `role="alert"`; foco a la pregunta al cambiar de paso.

## Tokens

`card`, `border`, `primary`, `field-helper-error`. Sin tokens nuevos.
