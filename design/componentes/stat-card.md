# Stat Card

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-5847) · [Código](../../code/manteca-ui/src/components/ui/stat-card.tsx) · shadcn no lo tiene

Una cifra clave con su cambio. Para leer valores en el tiempo, [Chart](chart.md).

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| type (código: `variant`) | outline, elevated |
| size | sm, md |
| state | default, loading (código: `loading`) |

- `value`: la cifra ya formateada. `description`: con qué se compara.
- `trend`: `{ value, direction, tone }`. Subir es `success` y bajar `danger`; si es al revés, como en las bajas, cambia `tone`.
- `series`: línea sin ejes, decorativa.

## Accesibilidad

- El cambio lleva flecha y dice «Sube» o «Baja» al lector de pantalla; no depende del color.
- La línea se oculta al lector. Al cargar, `aria-busy` y «Cargando», con la misma altura.

## Tokens

`foreground-subtle`, `chart-1` y los de Card, Badge y Skeleton. Sin tokens nuevos.
