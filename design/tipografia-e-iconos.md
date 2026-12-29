# Tipografía e iconos

## Tipografía

| Token | Figma | Código |
| --- | --- | --- |
| `font/family/sans` | Inter | `font-sans` |
| `font/family/mono` | Google Sans Code | `font-mono` |

- Estilos de texto: `{xs, sm, base, lg, xl, 2xl … 9xl}/{regular, medium, bold}`. Usan `font/size/*` y `font/line-height/*`, equivalentes a `text-*` de Tailwind.
- `6xl/bold` y `7xl/bold`: solo títulos de portada ([layout.md](layout.md#portadas)).
- En código, las dos familias se cargan con `@fontsource` desde `globals.css`: Inter en 400, 500 y 600; Google Sans Code en 400 y 700.
- En código, los archivos web de Inter no traen ⌘ ⇧ ⌥ ← → ✓: se dibujan con otra fuente. Para flechas y marcas, usa un icono.
- Código: `mono/sm/regular` (`font-mono text-sm`). Lo usa Code Block.

### Texto base

| Contexto | Tamaño | Código | Figma |
| --- | --- | --- | --- |
| Producto (componentes y plantillas) | 14/20 | `text-sm`, ya puesto en `body` | `sm/*` |
| Editorial (catálogo y documentación) | 16/24 en el texto corrido | `text-base` en el contenedor | `base/*` |

Escala de los componentes por tamaño: `sm` 12, `md` 14, `lg` 16. Los campos en pantallas táctiles usan 16 en todos los tamaños para evitar el zoom de iOS.

### Pesos

Solo estos tres:

| Peso | Token | Código | Uso |
| --- | --- | --- | --- |
| 400 | `font/weight/regular` | `font-normal` | Texto corrido, ayudas y celdas |
| 500 | `font/weight/medium` | `font-medium` | Botones, etiquetas, pestañas, menús, cabeceras de tabla, elemento actual y títulos de piezas pequeñas (Item, Alert, Toast, Popover…) |
| 600 | `font/weight/bold` | `font-bold` | Títulos de página, sección y contenedor (Page Header, Card, Dialog, Alert Dialog, Sheet, Drawer, Empty, Form Section, Settings Group, Notification Center), cifras (Stat Card) y énfasis dentro de un texto |

## Iconos

- Librería: [Tabler Icons](https://tabler.io/icons). En código, `@tabler/icons-react`.
- En Figma (página `icons`, con catálogo de los 97): box-margin, heart, user, users, home, settings, arrow-narrow-left, arrow-narrow-right, arrow-left, arrow-right, chevron-up, chevron-down, x, check, minus, chevron-right, loader-2, search, info-circle, alert-triangle, circle-check, circle-x, dots, calendar, arrows-sort, clock, layout-sidebar, plus, upload, arrow-down, file, copy, folder-filled, folder-open-filled, file-text, braces, markdown, circle-dashed, bell, paperclip, arrow-up, player-stop-filled, logout, menu-2, download, trash, mail, photo, package, eye, eye-off, external-link, brand-google, brand-apple, shield-lock, shield-check, palette, building-store, truck, credit-card, lock, receipt, chart-bar, help, shopping-bag, layout-grid-add, bowl, plant, archive, world, keyboard, plug, hash, message, pencil-plus, pencil, adjustments, device-desktop, device-tablet, device-mobile, player-play, align-left, align-center, align-right, stack-2, chevron-left, list, columns-3, arrow-up-right, files, layout-grid, square, table, typography, brand-instagram, brand-pinterest, brand-youtube.
- Tamaños: `icon/3xs, 2xs, xs, sm, base, lg, xl` (`2xs` 14 px, `xs` 16 px).
- Junto a texto, en controles: 14 px en `sm`, 16 en `md` y 20 en `lg`. Solo icono: 16, 20 y 24.
- El color sigue al texto del componente. Para iconos sueltos, `text/default/text-01` o `text-04`: no hay tokens propios de icono.
- Un icono sin texto necesita etiqueta accesible; uno decorativo, `aria-hidden`.
