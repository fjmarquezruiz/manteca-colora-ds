# Tabs

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-525) · [Código](../../code/manteca-ui/src/components/ui/tabs.tsx) · shadcn: Tabs

Cambia entre vistas del mismo contexto.

## Variantes (4 (+20 de Tabs Trigger))

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, line |
| size | sm 32, md 40 px |
| state (trigger) | default, hover, focus, active, disabled |

## Comportamiento y accesibilidad

`variant` y `size` se definen en la raíz. Flechas para cambiar. La pestaña reserva el ancho del peso medium y no se mueve al activarse (solo el texto directo, no el que va dentro de otro elemento).

## Tokens

`background/default/layer-03`, `text/default/*`, `shadow/xs`.
