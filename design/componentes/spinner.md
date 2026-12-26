# Spinner

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-538) · [Código](../../code/manteca-ui/src/components/ui/spinner.tsx) · shadcn: Spinner

Carga breve de duración desconocida.

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm 16, md 20, lg 24, xl 32 px |

## Uso

- Para cargas breves sin forma conocida.
- Dentro de un botón usa `loading`, no un Spinner a mano.

## Sí y no

| Sí | No |
| --- | --- |
| Úsalo en cargas breves. | No lo dejes sin fin si algo falla. |
| Usa `loading` en botones. | No pongas varios a la vez. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Arco | Sí | Gira. |
| Texto oculto | Sí | «Cargando». |

## Ejemplo

```tsx
import { Spinner } from "@/components/ui/spinner"

<Spinner size="md" />
```

## Comportamiento y accesibilidad

`role="status"` con «Cargando»; gira más despacio con movimiento reducido.

## Redimensionado (Figma)

El icono sigue el tamaño del componente.

## Tokens

`icon/default/icon-01`; en código hereda el color.
