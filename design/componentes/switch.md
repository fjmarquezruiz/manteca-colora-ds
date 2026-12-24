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

## Ejemplo

```tsx
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

<div className="flex items-center gap-2">
  <Switch id="oscuro" />
  <Label htmlFor="oscuro">Modo oscuro</Label>
</div>
```

## Comportamiento y accesibilidad

`role="switch"`; la etiqueta no cambia al activarlo.

En código, el área táctil mide al menos 24 px de alto y ancho (`size-6` / `h-6` invisible); no cambia el diseño.

## Tokens

Apagado `border/form/default`; encendido `background/primary/*`.
