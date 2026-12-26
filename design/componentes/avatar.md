# Avatar

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2047-643) · [Código](../../code/manteca-ui/src/components/ui/avatar.tsx) · shadcn: Avatar

Identidad de una persona.

## Variantes (6)

| Propiedad | Valores |
| --- | --- |
| type | initials, icon |
| size | sm 32, md 40, lg 48 px |

## Uso

- Para identificar a una persona.
- Si hay varias, agrúpalas con `AvatarGroup`. No lo uses como icono decorativo.

## Sí y no

| Sí | No |
| --- | --- |
| Da un nombre accesible si va solo. | No lo uses como icono decorativo. |
| Pon iniciales cuando no haya foto. | No mezcles tamaños en un mismo grupo. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Imagen | No | Foto (`AvatarImage`). |
| Sustituto | Sí | Iniciales o icono (`AvatarFallback`). |
| Grupo | No | Varios solapados (`AvatarGroup`). |

## Ejemplo

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

<Avatar size="md">
  <AvatarImage src="/ana.jpg" alt="Ana Ruiz" />
  <AvatarFallback>AR</AvatarFallback>
</Avatar>
```

## Comportamiento y accesibilidad

Piezas: `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup` (solape de 8 px).

Sin foto, da nombre con `aria-label` si las iniciales no van junto al nombre visible.

## Tokens

`background/default/layer-04`, radio `full`.

## Pendientes

- La foto no es una variante en Figma: se aplica como relleno.
