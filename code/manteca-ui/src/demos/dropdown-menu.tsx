import * as React from "react"
import { IconCopy, IconUsers } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem,
  DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
        controls={{ size: { options: ["sm", "md"], value: "sm" }, variant: { options: ["default", "destructive"], value: "default" }, disabled: false, label: "Duplicar", icon: false, shortcut: false }}
        slots={["label", "icon", "shortcut"]}
        body={({ label, icon, shortcut }) => [icon && "<IconCopy aria-hidden />", label, shortcut && "<DropdownMenuShortcut>Ctrl D</DropdownMenuShortcut>"].filter(Boolean).join("\n  ")}
        render={({ label, icon, shortcut, ...args }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button>Abrir</Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem {...args}>{icon && <IconCopy aria-hidden />}{label}{shortcut && <DropdownMenuShortcut>Ctrl D</DropdownMenuShortcut>}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        )}
      />
      <Examples />
    </>
  )
}
