# Input Group

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-870) · [Código](../../code/manteca-ui/src/components/ui/input-group.tsx) · shadcn: Input Group

Input con icono, prefijo, sufijo o acción.

## Variantes (108)

| Propiedad | Valores |
| --- | --- |
| addon | icon, prefix, suffix, button |
| size | sm 32, md 40, lg 48 px |
| state | default, hover, focus, filled, disabled, readonly, error, success, warning |

- Figma (addon=icon): `showIconLeft`, `iconLeft`, `showIconRight`, `iconRight`.
- Código: `status` (default, error, success, warning); readonly sale del atributo del input.
- En código el icono se pone como hijo, antes o después de `InputGroupInput`.

## Ejemplo: campo de fecha

```tsx
<Field>
  <Label htmlFor="f">Fecha de nacimiento</Label>
  <InputGroup>
    <IconCalendar aria-hidden />
    <InputGroupInput id="f" placeholder="dd/mm/aaaa" />
  </InputGroup>
</Field>
```

## Comportamiento y accesibilidad

Piezas: `InputGroup`, `InputGroupInput`, `InputGroupText`. Enlazar prefijo y sufijo con `aria-describedby`.

`status="error"` pone `aria-invalid` en `InputGroupInput`. Enlaza el mensaje con `aria-describedby`.

## Botones dentro del campo

Llenan el alto con 2 px hasta el borde (26, 34 y 42 px) y radio `border/radius/md`. En código lo aplica `InputGroup` a cualquier `Button` hijo directo.

## Tokens

`background/form/*`, `border/form/*`, radio `lg`.
