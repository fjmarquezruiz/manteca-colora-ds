# Breadcrumb

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2081-121) · [Código](../../code/manteca-ui/src/components/ui/breadcrumb.tsx) · [shadcn](https://ui.shadcn.com/docs/components/breadcrumb)

Ruta jerárquica. Para pasos de un proceso, usa Stepper. Los niveles ocultos van en un DropdownMenu abierto desde `BreadcrumbEllipsis`.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm, md |
| collapsed | false, true |

Breadcrumb Item: size × type link, current, ellipsis × state default, hover, focus. Texto `label`.

## Accesibilidad

- `nav` con nombre y lista ordenada; la página actual lleva `aria-current="page"` y peso medium.
- Tab recorre enlaces; Enter abre el menú y Escape lo cierra devolviendo el foco.
- Alto mínimo 24 px.

## Tokens

`foreground`, `foreground-subtle`, `accent`, `ring`. Sin tokens nuevos.
