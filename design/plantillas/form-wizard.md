# Asistente paso a paso

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2278-1738) · [Código](../../code/manteca-ui/src/templates/form-wizard.tsx) · [Plan](../../inventario/plantillas.md)

Alta de un espacio de trabajo en cuatro pasos, a pantalla completa.

## Piezas

Stepper, Field, Input, Select, Radio Group, Textarea, Description List, Button y Toast.

## Layout

Columna centrada a `max-w-2xl` y barra de acciones fija abajo con el paso actual. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada paso se valida al continuar y el foco va al primer error. Al cambiar de paso, el foco va al formulario. Los pasos completados se pueden pulsar para volver.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/form-wizard
```

Los datos son de ejemplo: cámbialos por los tuyos.
