import * as React from "react"
import { IconCopy } from "@tabler/icons-react"
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Playground } from "@/docs/playground"

function Examples() {
  const [last, setLast] = React.useState("")
  const [pinned, setPinned] = React.useState(true)
  return (
    <div className="flex flex-col gap-3">
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="flex h-40 w-80 max-w-full items-center justify-center rounded-lg border border-dashed border-input text-sm text-foreground-subtle outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Clic derecho aquí
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="Acciones">
          <ContextMenuLabel>Archivo</ContextMenuLabel>
          <ContextMenuItem onSelect={() => setLast("copiar")}><IconCopy aria-hidden />Copiar<ContextMenuShortcut>Ctrl C</ContextMenuShortcut></ContextMenuItem>
          <ContextMenuItem disabled>Pegar</ContextMenuItem>
          <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>Fijado</ContextMenuCheckboxItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Mover a</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem onSelect={() => setLast("mover a Proyectos")}>Proyectos</ContextMenuItem>
              <ContextMenuItem onSelect={() => setLast("mover a Archivo")}>Archivo</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" onSelect={() => setLast("borrar")}>Eliminar</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status" className="text-sm">{last}</p>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="ContextMenuItem"
        controls={{ size: { options: ["sm", "md"], value: "sm" }, variant: { options: ["default", "destructive"], value: "default" }, disabled: false, label: "Duplicar", icon: false, shortcut: false }}
        slots={["label", "icon", "shortcut"]}
        body={({ label, icon, shortcut }) => [icon && "<IconCopy aria-hidden />", label, shortcut && "<ContextMenuShortcut>Ctrl D</ContextMenuShortcut>"].filter(Boolean).join("\n  ")}
        render={({ label, icon, shortcut, ...args }) => (
        <ContextMenu>
          <ContextMenuTrigger tabIndex={0} className="flex h-24 w-64 max-w-full items-center justify-center rounded-lg border border-dashed border-input text-sm text-foreground-subtle outline-none focus-visible:ring-2 focus-visible:ring-ring">Clic derecho aquí</ContextMenuTrigger>
          <ContextMenuContent aria-label="Opciones de ejemplo">
            <ContextMenuItem {...args}>{icon && <IconCopy aria-hidden />}{label}{shortcut && <ContextMenuShortcut>Ctrl D</ContextMenuShortcut>}</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
        )}
      />
      <Examples />
    </>
  )
}
