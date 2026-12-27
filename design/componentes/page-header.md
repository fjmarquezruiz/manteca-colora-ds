# Page Header

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-308) · [Código](../../code/manteca-ui/src/components/ui/page-header.tsx) · shadcn: no tiene

Primera pieza del contenido: dónde estás, qué es y qué puedes hacer. Una por página. Para la barra de la aplicación, [App Header](app-header.md).

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| type (Figma) | line, tabs. En código, `tabs` es pasar `TabsList` como hijo |
| size | sm (título de 20 px), md (24 px) |

- Partes opcionales: `breadcrumb`, `tag`, `description`, `actions`.
- `as`: `h1` por defecto; `h2` dentro de un panel.

Descripción de 12 px en `sm` y 14 en `md`.

## Uso

- Título, contexto y acciones principales de una pantalla. Uno por página.
- La cabecera global es [App Header](app-header.md).

## Sí y no

| Sí | No |
| --- | --- |
| Usa un solo `h1`. | No pongas dos acciones `primary`. |
| Titula como el enlace que lleva aquí. | No repitas la cabecera de la aplicación. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Ruta | Opcional. Breadcrumb sm. |
| Título | Obligatorio. Es el h1 de la página. |
| Estado | Opcional. Un Tag junto al título. |
| Descripción | Opcional. Una frase. |
| Acciones | Button. Como mucho una primaria, a la derecha. |
| Pestañas | Con type=tabs, sustituyen a la línea inferior. |

## Ejemplo

```tsx
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/ui/page-header"

<PageHeader title="Proyectos" description="Todo tu trabajo." actions={<Button>Nuevo proyecto</Button>} />
```

## Comportamiento y accesibilidad

- Un solo `h1` por página.
- Como mucho una acción `primary`. En estrecho, las acciones bajan de línea.
- Con pestañas, `PageHeader` va dentro de `Tabs` y `TabsList` usa `variant="line"`.

## Tokens

`foreground`, `foreground-subtle`, `border` y los de Breadcrumb, Badge, Button y Tabs. Sin tokens nuevos.
