# Kbd

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2067-11) · [Código](../../code/manteca-ui/src/components/ui/kbd.tsx) · shadcn: Kbd

Tecla o atajo. No es interactivo.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, outline |
| size | sm 20, md 24 px |

Figma: `label`. Código: `Kbd`, `KbdGroup`. En código, ⌘ ⇧ ⌥ se dibujan con otra fuente: los archivos web de Inter no los traen.

## Uso

- Para mostrar atajos de teclado.
- No es un botón ni sirve para resaltar texto.

## Sí y no

| Sí | No |
| --- | --- |
| Escribe las teclas como aparecen en el teclado. | No la uses como botón. |
| Muestra el atajo junto a su acción. | No la uses para resaltar texto. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Tecla | Sí | Una tecla. |
| Grupo | No | Combinación (`KbdGroup`). |

## Ejemplo

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd"

<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>
```

## Comportamiento y accesibilidad

Elemento `kbd`. Texto alternativo si usas símbolos. Ocultar atajos en táctil sin teclado.

## Tokens

layer-03, border/default, text-04, `border/radius/sm`, `space/5` y `6`.
