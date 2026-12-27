# Button

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2016-452) · [Código](../../code/manteca-ui/src/components/ui/button.tsx) · shadcn: Button

Dispara una acción. Etiquetas cortas que empiecen por verbo.

## Variantes (108)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | primary, secondary, ghost, link, destructive |
| size | sm 32, md 40, lg 48 px |
| size en campo | field-sm 26, field-md 34, field-lg 42 px, solo ghost |
| state | default, hover, pressed, focus, disabled, loading |

- Figma tiene además `type=joined` (18 variantes, 126 en total), solo para Button Group `secondary`.
- Figma: `label`, `showIconLeft`, `showIconRight`, `iconLeft`, `iconRight`.
- Código: los mismos nombres que en Figma. Admite `asChild`.
- `link` (sm, md, lg) deja 4 px a cada lado: no tiene fondo.
- `loading` (código: `loading`): un Spinner ocupa el sitio del icono. Conserva el color, no responde ni envía el formulario y mantiene el foco. Cambia el texto: «Guardando…». No se aplica con `asChild`.
- Texto `xs/medium`, `sm/medium`, `base/medium` (12, 14 y 16 px). Iconos de 14, 16 y 20 px (`icon/2xs`, `xs`, `sm`); solo con icono, 16, 20 y 24.

## Uso

- Un solo `primary` por vista.
- En un formulario solo envía con `type="submit"`: por defecto es `type="button"`. Con `asChild` no se añade `type`.
- `destructive` solo para acciones que eliminan o no se pueden deshacer.

## Sí y no

| Sí | No |
| --- | --- |
| Empieza el texto por un verbo: «Guardar cambios». | No escribas «Aceptar» o «Haz clic aquí». |
| Deja un solo `primary` por vista. | No lo uses para navegar: usa [Link](link.md). |
| Confirma antes de ejecutar una acción `destructive`. | No uses `destructive` si se puede deshacer. |
| Pon iconos solo cuando aporten significado. | No los uses de adorno. |
| Explica junto al botón por qué está desactivado. | No lo cuentes solo con el color. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Contenedor | Altura, padding, radio y borde según tipo y tamaño. |
| Icono izquierdo | Opcional. Propiedad showIconLeft + iconLeft. |
| Etiqueta | Texto corto con estilo medium (xs, sm o base según tamaño). |
| Icono derecho | Opcional. Propiedad showIconRight + iconRight. |

## Ejemplo

```tsx
import { Button } from "@/components/ui/button"

<Button variant="primary" size="md" type="submit">Guardar cambios</Button>
```

## Comportamiento y accesibilidad

- Es un `<button>` nativo: Enter y espacio lo activan.
- El texto es su nombre accesible; empieza por un verbo. Los iconos acompañan y son decorativos.
- Con `loading` conserva el foco y no responde; cambia el texto para contar qué pasa: «Guardando…».
- El anillo de foco se ve siempre al usar teclado.
- En un formulario solo envía con `type="submit"`.
- `disabled` lo saca del orden de tabulación: si hay que explicar por qué, escríbelo cerca.

## Dentro de un campo

`field-sm`, `field-md`, `field-lg` (solo ghost, mismo tamaño que el campo): 26, 34 y 42 px de alto, radio `border/radius/md`, hover `background/ghost/pressed` y pressed `background/default/layer-05`. Texto, padding e icono como `sm`, `md` y `lg`. Para solo icono, ver [IconButton](icon-button.md).

## Tokens

`primary`: primary/\*. `secondary`: outline/\*. `ghost`: ghost/\*. `link`: link/\*. `destructive`: danger/\*. Radio `border/radius/lg`. Foco: `border/focus`, 2 px por fuera y separado 2 px.
