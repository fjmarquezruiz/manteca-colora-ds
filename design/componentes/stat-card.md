# Stat Card

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-5708) · [Código](../../code/manteca-ui/src/components/ui/stat-card.tsx) · shadcn: no tiene

Una cifra clave con su cambio. Para leer valores en el tiempo, [Chart](chart.md).

## Variantes (4)

| Propiedad | Valores |
| --- | --- |
| size | sm, md |
| state | default, loading (código: `loading`) |

- `value`: la cifra ya formateada. `description`: con qué se compara.
- `trend`: `{ value, direction, tone }`. Subir es `success` y bajar `danger`; si es al revés, como en las bajas, cambia `tone`.
- `series`: línea sin ejes, decorativa. En Figma se elige en la capa `line` (`trend`: up o down), una pieza interna `.Stat Card Line`.

## Uso

- Para una cifra clave con su cambio.
- Varias series o evolución detallada, [Chart](chart.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di el periodo del cambio. | No indiques subida o bajada solo con color. |
| Redondea la cifra. | No metas varias cifras en una. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Etiqueta | Qué se mide. |
| Valor | Ya formateado, con su unidad. |
| Tendencia | Opcional. Tag con flecha y diferencia. |
| Descripción | Opcional. Con qué se compara. |
| Línea | Opcional. Evolución sin ejes ni valores. |

## Ejemplo

```tsx
import { StatCard } from "@/components/ui/stat-card"

<StatCard label="Ingresos" value="12.400 €" trend={{ value: "8 %", direction: "up", tone: "success" }} />
```

## Comportamiento y accesibilidad

- El cambio lleva flecha y dice «Sube» o «Baja» al lector de pantalla; no depende del color.
- La línea se oculta al lector. Al cargar, `aria-busy` y «Cargando», con la misma altura.

## Tokens

`muted-foreground` (también la línea) y los de Card, Badge y Skeleton. Sin tokens nuevos.
