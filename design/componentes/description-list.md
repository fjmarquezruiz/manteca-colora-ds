# Description List

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2169-1521) · [Código](../../code/manteca-ui/src/components/ui/description-list.tsx) · shadcn no lo tiene

Pares de dato y valor en fichas y resúmenes. Para comparar varios elementos, [Table](table.md).

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| orientation | horizontal, vertical |
| type (`variant`) | default, divided |
| size | sm, md |

- Figma, Description Item: `term`, `value`, `showValue`, `showTag`, `showAction`.
- Código: `DescriptionList` y `DescriptionItem` (`term`, `action`, valor en `children`).

## Uso

- Para pares de dato y valor, como el resumen de un pedido.
- Para varios registros comparables, [Table](table.md).

## Ejemplo

```tsx
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"

<DescriptionList>
  <DescriptionItem term="Correo">ana@ejemplo.com</DescriptionItem>
  <DescriptionItem term="Plan">Pro</DescriptionItem>
</DescriptionList>
```

## Comportamiento y accesibilidad

- `dl` con `dt` y `dd`. Sin valor muestra «—» y se lee «Sin dato».
- El nombre de la acción incluye el dato: «Cambiar correo electrónico».
- `horizontal` se apila cuando la lista mide menos de 384 px, según su propio ancho y no el de la pantalla.
- Los textos largos pasan de línea.

## Redimensionado (Figma)

El dato mide 160 px y el valor llena el resto. En código, el dato ocupa un tercio.

## Composición

Tag y Button `link`.

## Tokens

`foreground`, `foreground-subtle`, `border`. Sin tokens nuevos.
