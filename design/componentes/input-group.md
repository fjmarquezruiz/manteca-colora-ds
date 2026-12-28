# Input Group

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-870) · [Código](../../code/manteca-ui/src/components/ui/input-group.tsx) · shadcn: Input Group

Input con icono, prefijo, sufijo, acción de texto o uno o dos IconButton.

## Variantes (135)

| Propiedad | Valores |
| --- | --- |
| addon | icon, prefix, suffix, button, icon-button |
| size | sm 32, md 40, lg 48 px |
| state | default, hover, focus, filled, disabled, readonly, error, success, warning |

- Margen lateral: 12 px; 16 px en `lg`, como Input. Junto a un botón, 2 px.
- Figma (addon=icon): `showIconLeft`, `iconLeft`, `showIconRight`, `iconRight`.
- Figma (addon=icon-button): `showSecondIconButton` activa el segundo; `showIconLeft` e `iconLeft` para el icono inicial; el icono de cada botón se cambia en su instancia.
- Código: `status` (default, error, success, warning); readonly sale del atributo del input.
- En código el icono se pone como hijo, antes o después de `InputGroupInput`.

## Uso

- Para un campo con prefijo, sufijo, icono o botón dentro.
- Sin añadidos, [Input](input.md). Contraseñas, [Password Input](password-input.md).

## Sí y no

| Sí | No |
| --- | --- |
| Enlaza prefijo y sufijo con el campo. | No metas más de dos botones. |
| Usa el sufijo para la unidad. | No pongas la etiqueta como prefijo. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Campo | `InputGroupInput`. |
| Prefijo o sufijo | Opcional. `InputGroupText`. |
| Icono | Opcional. Decorativo. |
| Botón | Opcional. `InputGroupButton`. |

## Ejemplo

```tsx
import { IconCalendar } from "@tabler/icons-react"
import { Field } from "@/components/ui/field"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"

<Field>
  <Label>Fecha de nacimiento</Label>
  <InputGroup>
    <IconCalendar aria-hidden />
    <InputGroupInput placeholder="dd/mm/aaaa" />
  </InputGroup>
</Field>
```

## Comportamiento y accesibilidad

Piezas: `InputGroup`, `InputGroupInput`, `InputGroupText`, `InputGroupButton`. Enlazar prefijo y sufijo con `aria-describedby`.

`status="error"` pone `aria-invalid` en `InputGroupInput`. Dentro de un Field, el mensaje se enlaza solo.

En readonly el placeholder usa `text/form/secondary`: `text/form/placeholder` se queda en 4,35:1 sobre ese fondo.

## Botones dentro del campo

Llenan el alto con 2 px hasta el borde (26, 34 y 42 px) y radio `border/radius/sm`. Los ghost usan `background/ghost/pressed` en hover y `background/default/layer-05` en pressed. En código lo aplica `InputGroup` a cualquier `Button` hijo directo.

```tsx
import { IconCopy, IconX } from "@tabler/icons-react"
import { InputGroup, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"

<InputGroup size="md">
  <InputGroupInput aria-label="Enlace" />
  <InputGroupButton aria-label="Copiar"><IconCopy aria-hidden /></InputGroupButton>
  <InputGroupButton aria-label="Borrar"><IconX aria-hidden /></InputGroupButton>
</InputGroup>
```

`InputGroupButton` toma el tamaño del campo y exige `aria-label`.

El botón con texto usa `Button` `size="field-*"`.

## Tokens

`background/form/*`, `border/form/*`, radio `md`.
