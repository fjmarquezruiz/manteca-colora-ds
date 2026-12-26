# Command

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2076-110) · [Código](../../code/manteca-ui/src/components/ui/command.tsx) · shadcn: Command (librería `cmdk`)

Paleta de comandos con búsqueda, en línea o en `CommandDialog`.

## Variantes (6 +6 de Command Item)

| Set | Propiedad | Valores |
| --- | --- | --- |
| Command (6) | size | sm, md |
| | state | results, empty, focus |
| Command Item (6) | size | sm, md |
| | state | default, selected, disabled |

## Uso

- Para buscar y lanzar acciones con el teclado.
- Para elegir un valor de formulario, [Combobox](combobox.md).

## Sí y no

| Sí | No |
| --- | --- |
| Agrupa las acciones por tema. | No sea la única forma de llegar a una acción. |
| Muestra el atajo si existe. | No pongas listas de datos largas. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Búsqueda | Sí | `CommandInput`. |
| Grupo | No | Título y opciones. |
| Opción | Sí | Acción (`CommandItem`). |
| Atajo | No | `CommandShortcut`. |
| Sin resultados | No | `CommandEmpty`. |

## Ejemplo

```tsx
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

<Command>
  <CommandInput placeholder="Buscar acción…" />
  <CommandList>
    <CommandEmpty>Sin resultados</CommandEmpty>
    <CommandGroup heading="Acciones">
      <CommandItem>Crear proyecto</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

## Comportamiento y accesibilidad

combobox + listbox; flechas, Enter, Escape. `label` obligatorio. `CommandDialog` devuelve el foco a quien lo abrió. Con foco, la línea bajo la búsqueda pasa a `ring` (`border/form/focus`).

## Composición

En Figma, los divisores son instancias de Separator. En código, el separador de cmdk.

## Tokens

`background/default/floating`, border/default, border/form/focus, ghost/hover, `border/radius/lg` y `md`. En línea no lleva sombra: la elevación la pone el diálogo.
