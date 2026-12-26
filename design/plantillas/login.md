# Login

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2278-199) · [Código](../../code/manteca-ui/src/templates/login.tsx) · [Plan](../../inventario/plantillas.md)

Marca arriba, Card centrada sobre fondo suave y validación con error de acceso.

## Piezas

Card, Field, Input, Button, Link y Alert.

## Layout

Una columna centrada de 384 px como máximo sobre `background/default/layer-02`. La acción principal ocupa el ancho de la Card. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Al enviar con errores, el foco va al primer campo mal escrito. El error de acceso se anuncia con Alert. Mientras entra, el botón muestra Spinner.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/login
```

Los datos son de ejemplo: cámbialos por los tuyos.
