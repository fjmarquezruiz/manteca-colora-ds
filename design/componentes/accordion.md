# Accordion

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2030-1152) · [Código](../../code/manteca-ui/src/components/ui/accordion.tsx) · shadcn: Accordion

Muestra y oculta contenido secundario relacionado. No usar para información que todos necesitan leer.

## Variantes (60)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default (línea separadora), outline (borde) |
| size | sm 40, md 52, lg 64 px de trigger (outline suma 2) |
| state | default, hover, pressed, focus, disabled |
| open | false, true |

- Figma: `title`, `content`.
- Código: `variant` y `size` se definen en la raíz. Piezas: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`.
- Ocupa todo el ancho del contenedor; limita el ancho desde fuera (`className="max-w-xs"`).
- Título y contenido `sm/regular` (sm, md) y `base/regular` (lg).

## Uso

- Para secciones largas e independientes, como preguntas frecuentes.
- Si el contenido es imprescindible, muéstralo sin plegar. Para un solo bloque, [Collapsible](collapsible.md).

## Sí y no

| Sí | No |
| --- | --- |
| Titula cada sección con lo que contiene. | No escondas ahí información imprescindible. |
| Agrupa contenidos del mismo nivel. | No metas un acordeón dentro de otro. |
| Escribe títulos cortos y descriptivos. | No uses frases largas como título. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Trigger | Botón que abre o cierra la sección. |
| Title | Texto del trigger, en una o varias líneas. |
| Chevron | Indica el estado (abajo cerrado, arriba abierto). |
| Content | Visible solo con open=true. |
| Separador o borde | Según el tipo. |

## Ejemplo

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

<Accordion type="single" collapsible variant="outline">
  <AccordionItem value="envio">
    <AccordionTrigger>Envío</AccordionTrigger>
    <AccordionContent>Llega en 2 o 3 días.</AccordionContent>
  </AccordionItem>
</Accordion>
```

## Comportamiento y accesibilidad

Se abre con Enter o Espacio y el foco siempre se ve. Ocupa todo el ancho del contenedor: limita el ancho desde fuera. Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

default: ghost/\* y separador `border/default/default`. outline: `background/outline/*` y `border/default/default`, como Card e Item.
