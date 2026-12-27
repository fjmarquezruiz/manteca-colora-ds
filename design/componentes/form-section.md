# Form Section

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-1809) · [Código](../../code/manteca-ui/src/components/ui/form-section.tsx) · shadcn: no tiene

Agrupa campos con un título dentro de un formulario y resume sus errores. Cada campo sigue siendo un [Field](field.md).

## Variantes (2 +2 de Error Summary)

| Componente | Propiedad | Valores |
| --- | --- | --- |
| Form Section (2) | layout | stacked, aside (título a la izquierda si el contenedor mide 672 px o más) |
| Error Summary (2) | state (Figma) | default, focus |

- Código: `FormSection`, `FormActions` y `ErrorSummary`.
- `divider`: Separator encima, desde la segunda sección.

Título de 16 px; descripción de 14.

## Uso

- Para agrupar campos relacionados en un formulario largo.
- Con uno o dos campos no hace falta.

## Sí y no

| Sí | No |
| --- | --- |
| Resume los errores arriba al enviar. | No muestres el resumen mientras se escribe. |
| Agrupa campos relacionados. | No crees secciones de un solo campo. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Separator | Desde la segunda sección. |
| Título | Obligatorio. Da nombre al grupo. |
| Descripción | Opcional. Por qué se pide. |
| Campos | Uno o más Field, en una columna. |
| Error Summary | Sobre el formulario: título y un enlace por error. |
| Botones | Al final: principal y, si hace falta, cancelar. |

## Ejemplo

```tsx
import { Field } from "@/components/ui/field"
import { FormSection } from "@/components/ui/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<FormSection title="Datos de contacto">
  <Field>
    <Label>Correo</Label>
    <Input type="email" />
  </Field>
</FormSection>
```

## Comportamiento y accesibilidad

- Cada sección toma el nombre de su título.
- Con `autoFocus={false}`, el resumen es `role="alert"`.

## Resumen de errores

- Se muestra encima del formulario al enviar, no mientras se escribe.
- Toma el foco al aparecer. Para recuperarlo en cada envío, cambia su `key`.
- Cada error es un enlace que lleva el foco al control, con la misma frase que el campo.
- `errors`: `{ field, message }`, donde `field` es el `id` del control.

## Tokens

`foreground-subtle`, `ring` y los de Separator, Alert y Link. Sin tokens nuevos.
