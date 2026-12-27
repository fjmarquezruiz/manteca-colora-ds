import * as React from "react"
import { IconCopy, IconUsers } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem,
  DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  const [last, setLast] = React.useState("")
  const [alerts, setAlerts] = React.useState(true)
  const [order, setOrder] = React.useState("fecha")
  return (
    <div className="flex min-h-56 flex-wrap items-start gap-3">
      {(["sm", "md"] as const).map((size) => (
        <DropdownMenu key={size}>
          <DropdownMenuTrigger asChild><Button variant="secondary">Acciones {size}</Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem size={size} onSelect={() => setLast("duplicar")}><IconCopy aria-hidden />Duplicar<DropdownMenuShortcut>Ctrl D</DropdownMenuShortcut></DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger size={size}><IconUsers aria-hidden />Compartir</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem size={size} onSelect={() => setLast("correo")}>Por correo</DropdownMenuItem>
                <DropdownMenuItem size={size} onSelect={() => setLast("enlace")}>Con un enlace</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger size={size} disabled>Mover a</DropdownMenuSubTrigger>
            </DropdownMenuSub>
            <DropdownMenuCheckboxItem size={size} checked={alerts} onCheckedChange={setAlerts}>Avisos</DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Ordenar por</DropdownMenuLabel>
            <DropdownMenuRadioGroup aria-label="Ordenar por" value={order} onValueChange={setOrder}>
              <DropdownMenuRadioItem size={size} value="fecha">Fecha</DropdownMenuRadioItem>
              <DropdownMenuRadioItem size={size} value="nombre">Nombre</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
      <p role="status" className="text-sm">{last}</p>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="DropdownMenuItem"
        controls={{ item: { options: ["item", "checkbox", "radio", "submenu"], value: "item" }, size: { options: ["sm", "md"], value: "sm" }, variant: { options: ["default", "destructive"], value: "default" }, disabled: false, label: "Duplicar", icon: false, shortcut: false, heading: false }}
        slots={["item", "size", "variant", "disabled", "label", "icon", "shortcut", "heading"]}
        code={({ item, size, variant, disabled, label, icon, shortcut, heading }) => {
          const s = size === "md" ? ' size="md"' : ""
          const off = disabled ? " disabled" : ""
          const content = [icon && "<IconCopy aria-hidden />", label, shortcut && "<DropdownMenuShortcut>Ctrl D</DropdownMenuShortcut>"].filter(Boolean).join("")
          const inner = {
            item: `<DropdownMenuItem${s}${variant === "destructive" ? ' variant="destructive"' : ""}${off}>${content}</DropdownMenuItem>`,
            checkbox: `<DropdownMenuCheckboxItem defaultChecked${s}${off}>${label}</DropdownMenuCheckboxItem>`,
            radio: `<DropdownMenuRadioGroup defaultValue="a">\n      <DropdownMenuRadioItem value="a"${s}${off}>${label}</DropdownMenuRadioItem>\n    </DropdownMenuRadioGroup>`,
            submenu: `<DropdownMenuSub>\n      <DropdownMenuSubTrigger${s}${off}>${label}</DropdownMenuSubTrigger>\n      <DropdownMenuSubContent><DropdownMenuItem${s}>PDF</DropdownMenuItem></DropdownMenuSubContent>\n    </DropdownMenuSub>`,
          }[item]
          return `<DropdownMenu>\n  <DropdownMenuTrigger asChild><Button>Abrir</Button></DropdownMenuTrigger>\n  <DropdownMenuContent>${heading ? "\n    <DropdownMenuLabel>Acciones</DropdownMenuLabel>\n    <DropdownMenuSeparator />" : ""}\n    ${inner}\n  </DropdownMenuContent>\n</DropdownMenu>`
        }}
        render={({ item, size, variant, disabled, label, icon, shortcut, heading }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button>Abrir</Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            {heading && <><DropdownMenuLabel>Acciones</DropdownMenuLabel><DropdownMenuSeparator /></>}
            {item === "item" && <DropdownMenuItem size={size} variant={variant} disabled={disabled}>{icon && <IconCopy aria-hidden />}{label}{shortcut && <DropdownMenuShortcut>Ctrl D</DropdownMenuShortcut>}</DropdownMenuItem>}
            {item === "checkbox" && <DropdownMenuCheckboxItem size={size} disabled={disabled} defaultChecked>{label}</DropdownMenuCheckboxItem>}
            {item === "radio" && <DropdownMenuRadioGroup defaultValue="a"><DropdownMenuRadioItem value="a" size={size} disabled={disabled}>{label}</DropdownMenuRadioItem></DropdownMenuRadioGroup>}
            {item === "submenu" && <DropdownMenuSub><DropdownMenuSubTrigger size={size} disabled={disabled}>{label}</DropdownMenuSubTrigger><DropdownMenuSubContent><DropdownMenuItem size={size}>PDF</DropdownMenuItem></DropdownMenuSubContent></DropdownMenuSub>}
          </DropdownMenuContent>
        </DropdownMenu>
        )}
      />
      <Example title="Tamaños"><Examples /></Example>
    </>
  )
}
