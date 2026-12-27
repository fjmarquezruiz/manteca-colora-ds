# Settings Row

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-6367) · [Código](../../code/manteca-ui/src/components/ui/settings-row.tsx) · shadcn: no tiene

Un ajuste con su control, dentro de `SettingsGroup`. Se aplica al momento; si hay que guardar, usa [Form Section](form-section.md).

## Variantes (12 +4 de Settings Group)

| Componente | Propiedad | Valores |
| --- | --- | --- |
| Settings Row (12) | control (Figma) | switch, select, button. En código, el hijo |
| | size | sm, md. En código, el de `SettingsGroup` |
| | state | default, disabled (código: `disabled`) |
| Settings Group (4) | type (código: `variant`) | outline, default |
| | size | sm, md |

- `icon`: opcional y decorativo. Select necesita un ancho, por ejemplo `w-44`.

Título de grupo de 14 px en `sm` y 16 en `md`. Título de fila de 12 y 14.

## Uso

- Para un ajuste con su control: nombre a un lado, control al otro.
- En un formulario que se envía, [Field](field.md).

## Sí y no

| Sí | No |
| --- | --- |
| Aplica el cambio al momento. | No mezcles con un botón «Guardar». |
| Describe el efecto del ajuste. | No nombres el ajuste en negativo. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Icono | Opcional. En todas las filas del grupo o en ninguna. |
| Título | Obligatorio. Es la etiqueta del control. |
| Descripción | Opcional. Qué cambia, en una frase. |
| Control | Uno: Switch, Select o Button secondary. |
| Settings Group | Título del tema y de dos a seis filas con Separator. |

## Ejemplo

```tsx
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Switch } from "@/components/ui/switch"

<SettingsGroup title="Notificaciones">
  <SettingsRow title="Correo" description="Resumen semanal.">
    <Switch defaultChecked />
  </SettingsRow>
</SettingsGroup>
```

## Comportamiento y accesibilidad

- El título es la etiqueta y la descripción se enlaza sola, como en [Field](field.md).
- Con un Button, el nombre lo da el título: descríbelo entero, como «Contraseña».
- Si el control no cabe al lado, baja.

## Tokens

`foreground-subtle`, `border`, `field-foreground-disabled` y los de Field. Radio `lg`. Sin tokens nuevos.
