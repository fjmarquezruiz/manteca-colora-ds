import * as React from "react"
import { IconCheck } from "@tabler/icons-react"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from "@/components/ui/context-menu"

export default function Demo() {
  const [last, setLast] = React.useState("")
  return (
    <div className="flex flex-col gap-3">
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="flex h-40 w-80 max-w-full items-center justify-center rounded-lg border border-dashed border-input text-sm text-foreground-subtle outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Clic derecho aquí
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="Acciones">
          <ContextMenuLabel>Archivo</ContextMenuLabel>
          <ContextMenuItem onSelect={() => setLast("copiar")}><IconCheck aria-hidden />Copiar<ContextMenuShortcut>Ctrl C</ContextMenuShortcut></ContextMenuItem>
          <ContextMenuItem disabled>Pegar</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" onSelect={() => setLast("borrar")}>Eliminar</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status" className="text-sm">{last}</p>
    </div>
  )
}
