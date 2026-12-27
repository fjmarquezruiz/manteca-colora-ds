import * as React from "react"
import { IconCopy } from "@tabler/icons-react"
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger, ContextMenuRadioGroup, ContextMenuRadioItem } from "@/components/ui/context-menu"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  const [last, setLast] = React.useState("")
  const [pinned, setPinned] = React.useState(true)
  return (
    <div className="flex flex-col gap-3">
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="flex h-40 w-80 max-w-full items-center justify-center rounded-lg border border-dashed border-input text-sm text-foreground-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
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
        controls={{ item: { options: ["item", "checkbox", "radio", "submenu"], value: "item" }, size: { options: ["sm", "md"], value: "sm" }, variant: { options: ["default", "destructive"], value: "default" }, disabled: false, label: "Duplicar", icon: false, shortcut: false, heading: false }}
        slots={["item", "size", "variant", "disabled", "label", "icon", "shortcut", "heading"]}
        code={({ item, size, variant, disabled, label, icon, shortcut, heading }) => {
          const s = size === "md" ? ' size="md"' : ""
          const off = disabled ? " disabled" : ""
          const content = [icon && "<IconCopy aria-hidden />", label, shortcut && "<ContextMenuShortcut>Ctrl D</ContextMenuShortcut>"].filter(Boolean).join("")
          const inner = {
            item: `<ContextMenuItem${s}${variant === "destructive" ? ' variant="destructive"' : ""}${off}>${content}</ContextMenuItem>`,
            checkbox: `<ContextMenuCheckboxItem defaultChecked${s}${off}>${label}</ContextMenuCheckboxItem>`,
            radio: `<ContextMenuRadioGroup defaultValue="a">\n      <ContextMenuRadioItem value="a"${s}${off}>${label}</ContextMenuRadioItem>\n    </ContextMenuRadioGroup>`,
            submenu: `<ContextMenuSub>\n      <ContextMenuSubTrigger${s}${off}>${label}</ContextMenuSubTrigger>\n      <ContextMenuSubContent><ContextMenuItem${s}>PDF</ContextMenuItem></ContextMenuSubContent>\n    </ContextMenuSub>`,
          }[item]
          return `<ContextMenu>\n  <ContextMenuTrigger>Clic derecho aquí</ContextMenuTrigger>\n  <ContextMenuContent>${heading ? "\n    <ContextMenuLabel>Acciones</ContextMenuLabel>\n    <ContextMenuSeparator />" : ""}\n    ${inner}\n  </ContextMenuContent>\n</ContextMenu>`
        }}
        render={({ item, size, variant, disabled, label, icon, shortcut, heading }) => (
        <ContextMenu>
          <ContextMenuTrigger tabIndex={0} className="flex h-24 w-64 max-w-full items-center justify-center rounded-lg border border-dashed border-input text-sm text-foreground-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Clic derecho aquí</ContextMenuTrigger>
          <ContextMenuContent aria-label="Opciones de ejemplo">
            {heading && <><ContextMenuLabel>Acciones</ContextMenuLabel><ContextMenuSeparator /></>}
            {item === "item" && <ContextMenuItem size={size} variant={variant} disabled={disabled}>{icon && <IconCopy aria-hidden />}{label}{shortcut && <ContextMenuShortcut>Ctrl D</ContextMenuShortcut>}</ContextMenuItem>}
            {item === "checkbox" && <ContextMenuCheckboxItem size={size} disabled={disabled} defaultChecked>{label}</ContextMenuCheckboxItem>}
            {item === "radio" && <ContextMenuRadioGroup defaultValue="a"><ContextMenuRadioItem value="a" size={size} disabled={disabled}>{label}</ContextMenuRadioItem></ContextMenuRadioGroup>}
            {item === "submenu" && <ContextMenuSub><ContextMenuSubTrigger size={size} disabled={disabled}>{label}</ContextMenuSubTrigger><ContextMenuSubContent><ContextMenuItem size={size}>PDF</ContextMenuItem></ContextMenuSubContent></ContextMenuSub>}
          </ContextMenuContent>
        </ContextMenu>
        )}
      />
      <Example title="Menú completo"><Examples /></Example>
    </>
  )
}
