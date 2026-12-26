# Collapsible

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2087-71) · [Código](../../code/manteca-ui/src/components/ui/collapsible.tsx) · shadcn: [Collapsible](https://ui.shadcn.com/docs/components/collapsible)

Muestra u oculta un bloque secundario. Para varias secciones relacionadas, usa Accordion.

## Variantes (24)

| Propiedad | Valores |
| --- | --- |
| size | sm 32, md 40, lg 48 px de disparador |
| open | false, true |
| state | default, hover, focus, disabled |

En código, `size` se define en `Collapsible`. El contenido usa `sm` en sm y md, y `base` en lg.

## Uso

- Para mostrar u ocultar un único bloque secundario.
- Con varias secciones, [Accordion](accordion.md).

## Sí y no

| Sí | No |
| --- | --- |
| Titula diciendo qué se abre. | No escondas algo necesario para decidir. |
| Usa un solo bloque. | No lo encadenes como acordeón. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Disparador | Sí | Abre y cierra (`CollapsibleTrigger`). |
| Chevron | No | Estado. |
| Contenido | Sí | Bloque oculto (`CollapsibleContent`). |

## Ejemplo

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

<Collapsible>
  <CollapsibleTrigger>Opciones avanzadas</CollapsibleTrigger>
  <CollapsibleContent>Zona horaria e idioma.</CollapsibleContent>
</Collapsible>
```

## Comportamiento y accesibilidad

- Enter o Espacio; `aria-expanded` en el botón y el chevron cambia; el foco no se mueve.
- Sin animación con movimiento reducido.

## Tokens

`ghost-foreground`, `accent`, `border`, `ring`. Sin tokens nuevos.
