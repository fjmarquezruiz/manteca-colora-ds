# Select

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-781) · [Código](../../code/manteca-ui/src/components/ui/select.tsx) · shadcn: Select

Elegir una opción de una lista. Es solo el control: etiqueta y mensaje con [Field](field.md).

## Variantes (21 (+2 de Select Content))

| Propiedad | Valores |
| --- | --- |
| size | sm 32, md 40, lg 48 px |
| state | default, hover, focus, filled, open, disabled, error |

Margen lateral: 12 px; 16 px en `lg`.

La lista hereda el tamaño del control: filas de 32 px en `sm` y de 40 en `md` y `lg`, como Combobox. Para otra densidad, `size` en `SelectItem`. Texto de 14 px en las dos. El atajo, 12 px.

## Uso

- Para elegir una opción entre 5 y 15.
- Con menos, [Radio Group](radio-group.md). Con muchas, [Combobox](combobox.md).

## Sí y no

| Sí | No |
| --- | --- |
| Pon un valor por defecto si lo hay habitual. | No lo uses con menos de 5 opciones. |
| Usa [Field](field.md) para la etiqueta. | No uses el placeholder como etiqueta. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Control | Con valor y chevron. |
| Select Content | Panel de Menu Item con check en el elegido. |

## Ejemplo

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

<Select>
  <SelectTrigger aria-label="Rol"><SelectValue placeholder="Elige un rol" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="admin">Admin</SelectItem>
    <SelectItem value="editor">Editor</SelectItem>
  </SelectContent>
</Select>
```

## Comportamiento y accesibilidad

Piezas: `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`. Figma: `placeholder`, `value`. `status="error"` añade `aria-invalid`.

## Tokens

`background/form/*`, `border/form/*`; lista: `background/default/floating`, `shadow/md`.
