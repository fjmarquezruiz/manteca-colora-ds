# Login en tarjeta

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2356-2284) · [Código](../../code/manteca-ui/src/templates/login-card.tsx) · [Plan](../../inventario/plantillas.md)

Acceso en una tarjeta centrada, con Google o Apple, o con correo y contraseña.

## Piezas

Card, Button, Separator, Field, Input, Password Input, Link y Toast.

## Layout

Columna centrada sobre `layer-02`. La tarjeta mide 384 px como máximo; marca encima y texto legal debajo. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al enviar con errores, el foco va al primer campo mal escrito.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/login-card
```

Los datos son de ejemplo: cámbialos por los tuyos.
