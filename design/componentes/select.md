# Select

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2051-781) · [Código](../../code/manteca-ui/src/components/ui/select.tsx) · shadcn: Select

Elegir una opción de una lista. Es solo el control: etiqueta y mensaje con [Field](field.md).

## Variantes (21 (+2 de Select Content))

| Propiedad | Valores |
| --- | --- |
| size | sm 32, md 40, lg 48 px |
| state | default, hover, focus, filled, open, disabled, error |

Margen lateral: 12 px; 16 px en `lg`.

## Comportamiento y accesibilidad

Piezas: `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`. Figma: `placeholder`, `value`. `status="error"` añade `aria-invalid`.

## Tokens

`background/form/*`, `border/form/*`; lista: `background/default/floating`, `shadow/md`.
