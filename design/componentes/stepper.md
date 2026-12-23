# Stepper

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2083-196) · [Código](../../code/manteca-ui/src/components/ui/stepper.tsx) · shadcn no lo tiene

Pasos de un proceso lineal (3 a 5). Props: `steps`, `current`, `orientation`, `onStepClick` (solo vuelve a pasos completados).

## Variantes (2)

| Propiedad | Valores |
| --- | --- |
| orientation | horizontal, vertical |

Step: orientation × status complete, current, upcoming, error; `complete` añade hover y focus.

## Accesibilidad

- Lista ordenada con `aria-current="step"`; «completado» y «con error» se anuncian, además del icono.
- Horizontal pasa a vertical por debajo de 640 px.

## Tokens

`primary`, `border`, `input`, `field-border-error`, `field-helper-error`, `ring`. Sin tokens nuevos.
