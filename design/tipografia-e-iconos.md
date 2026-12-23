# Tipografía e iconos

## Tipografía

| Token | Figma | Código |
| --- | --- | --- |
| `font/family/sans` | Geist | `font-sans` |
| `font/family/serif` | Noto Serif | `font-serif` |
| `font/family/mono` | Google Sans Code | `font-mono` |

- Pesos: solo `regular` y `bold` (`font-normal`, `font-bold`).
- Estilos de texto: `{xs, sm, base, lg, xl, 2xl … 9xl}/{regular, bold}`. Usan `font/size/*` y `font/line-height/*`, equivalentes a `text-*` de Tailwind.
- En código, las tres familias se cargan con `@fontsource` desde `globals.css` (400 y 700).
- Geist no tiene ⌘ ⇧ ⌥ ← → ✓: se dibujan con otra fuente. Para flechas y marcas, usa un icono.
- Código: `mono/sm/regular` (`font-mono text-sm`). Lo usa Code Block.

## Iconos

- Librería: [Tabler Icons](https://tabler.io/icons). En código, `@tabler/icons-react`.
- En Figma (página `icons`, con catálogo de los 47): box-margin, heart, user, users, home, settings, arrow-narrow-left, arrow-narrow-right, arrow-left, arrow-right, chevron-up, chevron-down, x, check, minus, chevron-right, loader-2, search, info-circle, alert-triangle, circle-check, circle-x, dots, calendar, arrows-sort, clock, layout-sidebar, plus, upload, arrow-down, file, copy, folder-filled, folder-open-filled, file-text, braces, markdown, circle-dashed, bell, paperclip, arrow-up, player-stop-filled, logout, menu-2, download, trash, mail.
- Tamaños: `icon/3xs, 2xs, xs, sm, base, lg, xl` (`2xs` 14 px, `xs` 16 px).
- El color sigue al texto del componente. Para iconos sueltos, `icon/default/icon-01…04`.
- Un icono sin texto necesita etiqueta accesible; uno decorativo, `aria-hidden`.
