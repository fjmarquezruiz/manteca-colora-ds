# Separator

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-137) · [Código](../../code/manteca-ui/src/components/ui/separator.tsx) · shadcn: Separator

Divide grupos de contenido.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| type | line, label |
| orientation | horizontal, vertical |

## Uso

- Para dividir grupos de contenido.
- Si basta con espacio, no lo pongas.

## Sí y no

| Sí | No |
| --- | --- |
| Úsalo cuando el espacio no baste. | No separes cada elemento de una lista corta. |
| Márcalo como no decorativo si divide secciones. | No lo uses como adorno. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Línea | Sí | 1 px. |
| Etiqueta | No | Texto centrado. |

## Ejemplo

```tsx
import { Separator } from "@/components/ui/separator"

<Separator>o</Separator>
```

## Comportamiento y accesibilidad

Decorativo por defecto; `decorative={false}` si separa secciones con significado.

## Redimensionado (Figma)

La línea llena el ancho (horizontal) o el alto (vertical).

## Tokens

`border/default/default`, `border/width/1`.
