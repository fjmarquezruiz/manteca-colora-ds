# Login

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2280-1236) · [Código](../../code/manteca-ui/src/templates/login.tsx) · [Plan](../../inventario/plantillas.md)

Panel de marca, formulario y validación con error de acceso.

## Piezas

Field, Input, Password Input, Button, Link y Alert.

## Layout

Desde 1024 px, panel `brand` en dos quintos y formulario en tres. Por debajo, solo el formulario, con el punto naranja junto al nombre. El formulario mide 384 px como máximo y la acción principal ocupa todo su ancho. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al enviar con errores, el foco va al primer campo mal escrito. El error de acceso se anuncia con Alert. Mientras entra, el botón muestra Spinner.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/login
```

Los datos son de ejemplo: cámbialos por los tuyos.
