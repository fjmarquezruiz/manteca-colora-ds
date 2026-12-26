// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2076-110
// source=src/components/ui/command.tsx
// component=Command
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "command",
  example: figma.code`<Command size="${vSize}">
  <CommandInput placeholder="Buscar acción…" />
  <CommandList>
    <CommandEmpty>Sin resultados</CommandEmpty>
    <CommandGroup heading="Acciones">
      <CommandItem>Crear proyecto</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
  imports: ["import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from \"@/components/ui/command\""],
  metadata: { nestable: true },
}
