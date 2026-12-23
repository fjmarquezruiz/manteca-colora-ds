import * as React from "react"
import { IconSettings } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { Playground } from "@/docs/playground"

function Body({ onSelect }: { onSelect: (v: string) => void }) {
  return (
    <>
      <CommandInput placeholder="Escribe un comando…" />
      <CommandEmpty>Sin resultados</CommandEmpty>
      <CommandList>
        <CommandGroup heading="Sugerencias">
          {[["Ajustes", "Ctrl ,"], ["Buscar archivos", "Ctrl P"]].map(([l, k]) => (
            <CommandItem key={l} value={l} onSelect={onSelect}><IconSettings aria-hidden />{l}<CommandShortcut><Kbd size="sm">{k}</Kbd></CommandShortcut></CommandItem>
          ))}
          <CommandItem disabled><IconSettings aria-hidden />Archivar</CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  )
}

function Examples() {
  const [last, setLast] = React.useState("")
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {(["sm", "md"] as const).map((s) => <Command key={s} size={s} label={`Comandos ${s}`}><Body onSelect={setLast} /></Command>)}
      <Button onClick={() => setOpen(true)}>Abrir paleta</Button>
      <CommandDialog open={open} onOpenChange={setOpen}><Body onSelect={(v) => { setLast(v); setOpen(false) }} /></CommandDialog>
      <output>{last}</output>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Command"
        fixed='label="Comandos"'
        controls={{ size: { options: ["sm", "md"], value: "md" } }}
        body={'<CommandInput />\n  <CommandList>…</CommandList>'}
        render={(args) => (
        <Command className="max-w-sm" label="Comandos de ejemplo" {...args}><Body onSelect={() => {}} /></Command>
        )}
      />
      <Examples />
    </>
  )
}
