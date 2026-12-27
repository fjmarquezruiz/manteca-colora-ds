# Empty

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2069-91) · [Código](../../code/manteca-ui/src/components/ui/empty.tsx) · shadcn: Empty

Estado sin contenido: qué pasa y qué hacer.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, outline |
| size | sm, md |

Figma: `title`, `description`, `showMedia`, `showDescription`, `showActions`, `icon`. Código: `EmptyMedia`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`.

Título de 14 px en `sm` y 16 px en `md`; descripción de 12 y 14 px. Entre icono, texto y botón hay 16 px en `sm` y 24 en `md`.

## Uso

- Cuando no hay contenido: di por qué y ofrece el siguiente paso.
- Mientras carga, [Skeleton](skeleton.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di qué falta y el siguiente paso. | No muestres solo «No hay datos». |
| Ofrece una acción. | No lo enseñes mientras carga. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Icono | Opcional (showMedia). Decorativo. |
| Título | Qué pasa, en pocas palabras. |
| Descripción | Por qué y cómo resolverlo. |
| Acciones | Una principal y, como mucho, una secundaria. |

## Ejemplo

```tsx
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"

<Empty>
  <EmptyHeader>
    <EmptyTitle>Aún no hay proyectos</EmptyTitle>
    <EmptyDescription>Crea el primero para empezar.</EmptyDescription>
  </EmptyHeader>
</Empty>
```

## Comportamiento y accesibilidad

Título como encabezado (`as`). Icono decorativo. Tras filtrar, anunciar con `role="status"`.

## Tokens

layer-03, border/default, text-01 y 04, `border/radius/xl`.
