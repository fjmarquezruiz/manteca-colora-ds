# App Header

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-8197) · [Código](../../code/manteca-ui/src/components/ui/app-header.tsx) · shadcn: no tiene

Cabecera de la aplicación, fija arriba: marca, navegación, búsqueda y cuenta. Con muchas secciones, [Sidebar](sidebar.md).

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| viewport (Figma) | desktop, mobile. En código cambia sola en `lg` (1024 px) |

- `navigation`: enlaces o paneles con `items`. `linkComponent`: el enlace del router.
- `search`: un Search Field. `actions`: como mucho tres, como Notification Center y User Menu.

Navegación y marca a 14 px; en el menú móvil, los grupos a 12.

## Uso

- Cabecera única de la aplicación, con marca, navegación y acciones.
- Para el título de una pantalla, [Page Header](page-header.md).

## Sí y no

| Sí | No |
| --- | --- |
| Deja la navegación principal y la cuenta. | No la llenes de acciones de una sola pantalla. |
| Marca la página actual. | No repitas la cabecera dentro del contenido. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Marca | Logotipo o nombre, con enlace al inicio. En Figma, `showMark` añade el punto `brand`; en código va dentro de `brand`. |
| Navegación | Navigation Menu, de dos a cinco entradas. |
| Búsqueda | Opcional. Search Field sm. |
| Acciones | Hasta tres: Notification Center, User Menu u otro IconButton. |
| Menú | En estrecho, IconButton `menu-2` que abre un Sheet. |

## Ejemplo

```tsx
import { AppHeader } from "@/components/ui/app-header"

<AppHeader brand="Manteca" navigation={[{ label: "Inicio", href: "/", active: true }]} />
```

## Comportamiento y accesibilidad

- Por debajo de `lg`, navegación y búsqueda pasan a un Sheet. Elegir un enlace lo cierra.
- `contentId` añade «Saltar al contenido», visible con el foco.
- La página actual lleva `aria-current="page"`, fondo y peso medium.
- Alto de 56 px. Deja ese margen al enlazar a una sección: `scroll-mt-14`.

## Tokens

`background`, `border`, `accent`, `primary`, `ring` y los de Navigation Menu, Sheet y Button. Sin tokens nuevos.
