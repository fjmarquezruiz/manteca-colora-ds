# Item

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2066-397) · [Código](../../code/manteca-ui/src/components/ui/item.tsx) · shadcn: Item

Fila de lista: media, título, descripción y acciones.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, outline, muted |
| size | sm, md |
| state | default, hover, pressed, focus, disabled |

- Figma: `title`, `description`, `showMedia`, `showDescription`, `showActions`, `media`.
- Código: `ItemGroup` (lista), `Item`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`.

Texto de 12 px en `sm` y 14 en `md`.

## Uso

- Para filas de lista con icono o avatar, título, descripción y acción.
- Para datos en columnas, [Table](table.md).

## Sí y no

| Sí | No |
| --- | --- |
| Pon lo más importante en el título. | No metas controles en una fila pulsable. |
| Usa el mismo tipo en toda la lista. | No la uses para datos en columnas. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Media | Icono o avatar (showMedia). |
| Título | Obligatorio. Nombra el elemento. |
| Descripción | Opcional (showDescription). Una o dos líneas. |
| Acciones | Opcional (showActions). Buttons pequeños. |

## Ejemplo

```tsx
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

<Item variant="outline">
  <ItemContent>
    <ItemTitle>Facturación</ItemTitle>
    <ItemDescription>Tarjeta acabada en 4242</ItemDescription>
  </ItemContent>
</Item>
```

## Comportamiento y accesibilidad

Fila pulsable con `asChild` sobre `a` o `button`, sin controles dentro. Anillo de 2 px por fuera y separado 2 px.

## Tokens

ghost/\*, layer-03 y 05 (muted), text-01 y text-04, border/default, `border/radius/lg`.
