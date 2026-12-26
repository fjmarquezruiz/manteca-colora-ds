# Breadcrumb

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2081-121) · [Código](../../code/manteca-ui/src/components/ui/breadcrumb.tsx) · shadcn: [Breadcrumb](https://ui.shadcn.com/docs/components/breadcrumb)

Ruta jerárquica. Para pasos de un proceso, usa Stepper. Los niveles ocultos van en un DropdownMenu abierto desde `BreadcrumbEllipsis`.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm, md |
| collapsed | false, true |

Breadcrumb Item: size × type link, current, ellipsis × state default, hover, focus. Texto `label`.

## Uso

- Para jerarquías de tres niveles o más.
- No lo uses como historial ni para pasos de un proceso ([Stepper](stepper.md)).

## Sí y no

| Sí | No |
| --- | --- |
| Empieza en el nivel más alto. | No lo uses como historial de navegación. |
| Colapsa los niveles intermedios si no caben. | No pongas enlace en la página actual. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Enlace | Sí | Cada nivel superior (`BreadcrumbLink`). |
| Separador | Sí | Entre niveles. |
| Página actual | Sí | Sin enlace (`BreadcrumbPage`). |
| Puntos suspensivos | No | Niveles ocultos. |

## Ejemplo

```tsx
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Inicio</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Ajustes</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

## Comportamiento y accesibilidad

- `nav` con nombre y lista ordenada; la página actual lleva `aria-current="page"` y peso medium.
- Tab recorre enlaces; Enter abre el menú y Escape lo cierra devolviendo el foco.
- Alto mínimo 24 px.

## Tokens

`foreground`, `foreground-subtle`, `accent`, `ring`. Sin tokens nuevos.
