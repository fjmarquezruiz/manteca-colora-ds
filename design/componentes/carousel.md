# Carousel

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2096-40) · [Código](../../code/manteca-ui/src/components/ui/carousel.tsx) · shadcn: Carousel (Embla)

Una diapositiva por vista, con deslizamiento, posición (contador o bullets) y flechas opcionales. Sin avance automático. No metas contenido crítico.

## Variantes

| Propiedad | Valores |
| --- | --- |
| indicator | counter (por defecto), bullets |
| position | first, middle, last |
| showArrows (`arrows`) | true (por defecto), false |

`indicator="bullets"` sustituye «1 de 3» por un punto por diapositiva. Úsalo con 7 o menos; con más, `counter`.

`arrows={false}` quita las flechas. Úsalo solo con bullets (móvil o carruseles decorativos): se navega con los puntos, deslizando o con el teclado.

## Uso

- Para recorrer elementos del mismo tipo, como fotos.
- No escondas en él contenido imprescindible.

## Sí y no

| Sí | No |
| --- | --- |
| Indica cuántas diapositivas hay. | No avances solo, sin que la persona lo pida. |
| Usa elementos del mismo tipo. | No escondas contenido imprescindible. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Diapositiva | Un elemento por vista. |
| Anterior y siguiente | Opcionales (showArrows). Desactivados en los extremos. |
| Posición | «2 de 3» (indicator=counter) o un punto por diapositiva (indicator=bullets). |

## Ejemplo

```tsx
import { Carousel } from "@/components/ui/carousel"

<Carousel aria-label="Fotos del producto" indicator="bullets">
  <img src="/1.jpg" alt="Vista frontal" />
  <img src="/2.jpg" alt="Vista lateral" />
</Carousel>
```

## Comportamiento y accesibilidad

- `aria-roledescription` carrusel y diapositiva; necesita `aria-label`.
- Teclas de flecha izquierda y derecha; posición anunciada.
- Cada bullet es un botón de 24 px («Ir a la diapositiva n»); el actual lleva `aria-current` y es más ancho, no solo de otro color.
- Diapositivas ocultas `inert`; botones `aria-disabled` para no perder el foco.
- Sin animación con movimiento reducido.

## Redimensionado (Figma)

La diapositiva llena ancho y alto.

## Composición

Las flechas son IconButton ghost sm. Los puntos son `Carousel Bullet` (state: default, hover, active, focus).

## Tokens

`layer-02`, `border`, `rounded-lg`. Bullets: `bg-input` (`border/form/default`), `bg-field-border-hover`, `bg-primary`, `ring`, `rounded-full`, `size-6`, `h-2`, `w-2`/`w-4`. Sin tokens nuevos.
