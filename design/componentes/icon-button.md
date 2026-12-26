# IconButton

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2016-737) · [Código](../../code/manteca-ui/src/components/ui/button.tsx) · shadcn: Button (icon)

Acción conocida y repetida (cerrar, editar) cuando hay poco espacio.

## Variantes (108)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | primary, secondary, ghost, link, destructive |
| size | sm 32, md 40, lg 48 px (`icon-sm`, `icon-md`, `icon-lg`) |
| size en campo | field-sm 26, field-md 34, field-lg 42 px (`icon-field-*`), solo ghost |
| state | default, hover, pressed, focus, disabled, loading |
| icon | intercambio de instancia |

## Uso

- Para acciones conocidas y repetidas cuando falta espacio.
- Si el icono no se entiende solo, usa un [Button](button.md) con texto.

## Sí y no

| Sí | No |
| --- | --- |
| Pon siempre `aria-label`. | No uses un icono ambiguo sin Tooltip. |
| Úsalo en acciones repetidas. | No lo hagas la acción principal de un formulario. |
| En móvil, prefiere md o lg. | No bajes de 32 px de área táctil. |
| Usa un solo icono. | No le añadas texto: usa [Button](button.md). |

## Anatomía

| Elemento | Función |
| --- | --- |
| Contenedor | Cuadrado: `space/8`, `space/10` o `space/12` según tamaño. |
| Icono | Intercambiable con la propiedad icon (`space/4`, `space/5` o `space/6`). |

## Ejemplo

```tsx
import { IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

<Button variant="ghost" size="icon-md" aria-label="Cerrar">
  <IconX aria-hidden />
</Button>
```

## Comportamiento y accesibilidad

- `aria-label` obligatorio.
- En un formulario no envía, salvo con `type="submit"`.
- En `loading` el Spinner sustituye al icono; `aria-label` no cambia.
- [Tooltip](tooltip.md) si el icono no es evidente.
- El anillo de foco se ve siempre al usar teclado.

## Dentro de un campo

Usa `field-*` del mismo tamaño que el campo: 2 px (`space/0,5`) hasta el borde, radio `border/radius/md` (concéntrico con el `lg` del campo) e icono de 16, 20 o 24 px. El lado sale del alto del campo menos borde y margen; no tiene token propio. En Figma el botón llena el alto con la proporción bloqueada. En estados con borde de 2 px el padding baja a `space/px` para que no cambie de tamaño.

En `field-*`, hover usa `background/ghost/pressed` y pressed `background/default/layer-05`, porque el hover ghost normal no se distingue del fondo del campo.

## Tokens

Los mismos que [Button](button.md), con `icon/*` para el icono.
