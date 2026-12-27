import * as React from "react"
import { IconSettings } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { Example } from "@/docs/example"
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
    <>
      <Example title="Tamaños">
        <div className="flex w-full max-w-sm flex-col gap-4">
          {(["sm", "md"] as const).map((s) => <Command key={s} size={s} label={`Comandos ${s}`}><Body onSelect={setLast} /></Command>)}
        </div>
      </Example>
      <Example title="En un diálogo">
        <Button onClick={() => setOpen(true)}>Abrir paleta</Button>
        <CommandDialog open={open} onOpenChange={setOpen}><Body onSelect={(v) => { setLast(v); setOpen(false) }} /></CommandDialog>
        <output className="text-sm">{last}</output>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Command"
        controls={{ size: { options: ["sm", "md"], value: "md" }, heading: true, icon: true, shortcut: true }}
        slots={["heading", "icon", "shortcut"]}
        code={({ heading, icon, shortcut }, props) => `<Command label="Comandos"${props}>\n  <CommandInput placeholder="Escribe un comando…" />\n  <CommandEmpty>Sin resultados</CommandEmpty>\n  <CommandList>\n    <CommandGroup${heading ? ' heading="Sugerencias"' : ""}>\n      <CommandItem>${icon ? "<IconSettings aria-hidden />" : ""}Ajustes${shortcut ? '<CommandShortcut><Kbd size="sm">Ctrl ,</Kbd></CommandShortcut>' : ""}</CommandItem>\n    </CommandGroup>\n  </CommandList>\n</Command>`}
        render={({ size, heading, icon, shortcut }) => (
        <Command className="max-w-sm" label="Comandos de ejemplo" size={size}>
          <CommandInput placeholder="Escribe un comando…" />
          <CommandEmpty>Sin resultados</CommandEmpty>
          <CommandList>
            <CommandGroup heading={heading ? "Sugerencias" : undefined}>
              <CommandItem>{icon && <IconSettings aria-hidden />}Ajustes{shortcut && <CommandShortcut><Kbd size="sm">Ctrl ,</Kbd></CommandShortcut>}</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
        )}
      />
      <Examples />
    </>
  )
}
