# Label

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-27) · [Código](../../code/manteca-ui/src/components/ui/label.tsx) · shadcn: Label

Nombra un control de formulario.

## Variantes (6)

| Propiedad | Valores |
| --- | --- |
| size | sm, md, lg |
| state | default, disabled |

## Uso

- Nombra un control de formulario.
- Para un título de sección usa un encabezado.

## Sí y no

| Sí | No |
| --- | --- |
| Sé breve y concreto. | No termines con dos puntos. |
| Marca lo opcional. | No marques solo con asterisco. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Texto | Sí | Nombre del control. |
| Opcional | No | «(opcional)». |

## Ejemplo

```tsx
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<Field>
  <Label optional>Empresa</Label>
  <Input />
</Field>
```

## Comportamiento y accesibilidad

Dentro de un [Field](field.md) se enlaza sola; fuera, usa `htmlFor`. `optional` añade «(opcional)».

## Tokens

`text/form/primary`, `secondary`, `disabled`; texto medium.
