# Login con SSO

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2356-2561) · [Código](../../code/manteca-ui/src/templates/login-sso.tsx) · [Plan](../../inventario/plantillas.md)

Acceso de empresa: primero el correo y, según su dominio, inicio único o contraseña.

## Piezas

Card, Field, Input, Password Input, Item, Avatar, Button, Link y Toast.

## Layout

Columna centrada con una tarjeta de 384 px como máximo. Con `ana@ceramicaalba.com` se ve el paso de SSO. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al cambiar de paso, el foco va al título. «Usar otro correo» vuelve al primero.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/login-sso
```

Los datos son de ejemplo: cámbialos por los tuyos.
