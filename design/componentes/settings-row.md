# Settings Row

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-6922) · [Código](../../code/manteca-ui/src/components/ui/settings-row.tsx) · shadcn no lo tiene

Un ajuste con su control, dentro de `SettingsGroup`. Se aplica al momento; si hay que guardar, usa [Form Section](form-section.md).

## Variantes

| Componente | Propiedad | Valores |
| --- | --- | --- |
| Settings Row (12) | control (Figma) | switch, select, button. En código, el hijo |
| | size | sm, md. En código, el de `SettingsGroup` |
| | state | default, disabled (código: `disabled`) |
| Settings Group (4) | type (código: `variant`) | outline, default |
| | size | sm, md |

- `icon`: opcional y decorativo. Select necesita un ancho, por ejemplo `w-44`.

## Comportamiento y accesibilidad

- El título es la etiqueta y la descripción se enlaza sola, como en [Field](field.md).
- Con un Button, el nombre lo da el título: descríbelo entero, como «Contraseña».
- Si el control no cabe al lado, baja.

## Tokens

`foreground-subtle`, `border`, `field-foreground-disabled` y los de Field. Radio `lg`. Sin tokens nuevos.
