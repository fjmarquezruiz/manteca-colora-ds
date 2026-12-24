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

## Tokens

default: ghost/\* y separador `border/default/default`. outline: `background/outline/*` y `border/outline/*`.

## Comportamiento y accesibilidad

Con movimiento reducido no hay animación de entrada ni de salida.
