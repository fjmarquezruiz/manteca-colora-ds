# Scroll Area

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2101-29) · [Código](../../code/manteca-ui/src/components/ui/scroll-area.tsx) · shadcn: Scroll Area (Radix)

Desplazamiento propio en paneles y listas acotadas, no en la página.

## Variantes (4)

| Figma | Código | Valores |
| --- | --- | --- |
| type | `variant` | default, soft (barra de 4 px y más clara) |
| orientation | `orientation` | vertical, horizontal (en código, también both) |
| showScrollbar | `visibility` | always, scroll (aparece al desplazar y se desvanece) |

## Uso

- Para una zona con scroll propio y barra del sistema de diseño.
- Solo hay dos barras: `default` y `soft`. Todo scroll nativo (tablas, diálogos, listas, código) usa `soft` desde `globals.css`: no definas barras por componente.
- La página entera usa el scroll del navegador.
- Los saltos a un sitio (ancla, índice, botón) se deslizan suave, también aquí; con movimiento reducido, no.

## Sí y no

| Sí | No |
| --- | --- |
| Deja ver que hay más contenido. | No la uses para la página entera. |
| Ponle nombre a la región. | No anides zonas con scroll. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Zona | Contenido visible. |
| Barra | Opcional. Posición. |

## Ejemplo

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea aria-label="Versiones" className="h-48">
  <p>v1.0</p>
</ScrollArea>
```

## Comportamiento y accesibilidad

Región enfocable con `aria-label` obligatorio; flechas y Av Pág. La barra suave no llega a 3:1: úsala solo donde el recorte del contenido ya indique que hay más. Sin animación con movimiento reducido.

## Tokens

`border`, `field-border-hover` (default), `layer-05` e `input` al pasar el puntero (soft), `ring`, `motion/duration/base`. Sin tokens nuevos.
