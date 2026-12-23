# Toast

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-1404) · [Código](../../code/manteca-ui/src/components/ui/toast.tsx) · shadcn: Toast

Aviso temporal.

## Variantes (5)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, info, success, warning, danger |

## Comportamiento y accesibilidad

Radix Toast (`ToastProvider`, `ToastViewport`). 5 s; con acción o danger no desaparece solo.

Icono y cerrar se alinean con la línea del título. Cerrar (32 px) sobresale 6 px por arriba y por abajo: en Figma va en una capa de 20 px (`space/5`), en código con `-my-1.5`.

La acción va debajo del texto, a 12 px (`space/0,5` + `space/2,5`).

F8 lleva a la zona de avisos, que muestra anillo de foco.

Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

`shadow/lg`, `icon/*` por tipo.

## Pendientes

- En código el color del icono usa `text/*` porque `icon/*` no tiene variable CSS.
