# Asistente en diálogo

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2371-8091) · [Código](../../code/manteca-ui/src/templates/form-wizard-dialog.tsx) · [Plan](../../inventario/plantillas.md)

Programar un informe en tres pasos sin salir de la página.

## Piezas

App Header, Page Header, Dialog, Stepper, Field, Input, Checkbox, Date Picker, Radio Group, Description List, Empty y Toast.

## Layout

Dialog `xl`. En móvil, el Stepper se cambia por «Paso 1 de 3». Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al cambiar de paso, el foco va al contenido nuevo. Se abre al entrar para verlo: quita ese estado inicial en tu aplicación.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/form-wizard-dialog
```

Los datos son de ejemplo: cámbialos por los tuyos.
