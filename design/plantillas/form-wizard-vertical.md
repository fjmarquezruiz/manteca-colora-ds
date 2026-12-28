# Asistente vertical

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2371-8954) · [Código](../../code/manteca-ui/src/templates/form-wizard-vertical.tsx) · [Plan](../../inventario/plantillas.md)

Dar de alta un producto, con los pasos a un lado.

## Piezas

Progress, Stepper, Field, Input, Select, Textarea, File Upload, Number Input, Description List, Button y Toast.

## Layout

`max-w-6xl`. Stepper vertical desde 1024 px; debajo, barra y «Paso 1 de 4». Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al cambiar de paso, el foco va al formulario.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/form-wizard-vertical
```

Los datos son de ejemplo: cámbialos por los tuyos.
