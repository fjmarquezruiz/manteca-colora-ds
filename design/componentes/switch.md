# Switch

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2049-2002) · [Código](../../code/manteca-ui/src/components/ui/switch.tsx) · shadcn: Switch

Ajuste con efecto inmediato.

## Variantes (24)

| Propiedad | Valores |
| --- | --- |
| checked | false, true |
| size | sm 28×16, md 36×20, lg 44×24 |
| state | default, hover, focus, disabled |

## Uso

- Para activar o desactivar algo que se aplica al momento.
- Si hay que pulsar «Guardar», [Checkbox](checkbox.md).

## Sí y no

| Sí | No |
| --- | --- |
| Nombra lo que se activa. | No cambies la etiqueta según el estado. |
| Aplica el cambio al momento. | No lo uses si hay que guardar. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Pista | Sí | Fondo. |
| Tirador | Sí | Posición. |
| Etiqueta | Sí | `Label`. |

## Ejemplo

```tsx
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

<Label>
  <Switch />
  Modo oscuro
</Label>
```

## Comportamiento y accesibilidad

`role="switch"`; la etiqueta no cambia al activarlo.

En código, el área táctil mide al menos 24 px de alto y ancho (`size-6` / `h-6` invisible); no cambia el diseño.

## Tokens

Apagado `border/form/default`; encendido `background/primary/*`.
