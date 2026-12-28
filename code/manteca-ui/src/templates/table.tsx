import * as React from "react"
import { IconArrowDown, IconArrowUp, IconDots, IconUserPlus } from "@tabler/icons-react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PageHeader } from "@/components/ui/page-header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

type Member = { name: string; email: string; role: string; shift: string; status: keyof typeof tones; seen: string }
const tones = { Activo: "success", Invitado: "info", "De baja": "warning" } as const

const people: [string, string, string, keyof typeof tones, string][] = [
  ["Ana García", "Administración", "Mañana", "Activo", "Hoy"],
  ["Luis Gil", "Obrador", "Madrugada", "Activo", "Hoy"],
  ["Marta León", "Tienda", "Mañana", "Activo", "Ayer"],
  ["Iván Mora", "Reparto", "Tarde", "Invitado", "Nunca"],
  ["Eva Soto", "Obrador", "Madrugada", "Activo", "Hoy"],
  ["Nadia Ruiz", "Tienda", "Tarde", "De baja", "2 dic"],
  ["Pablo Ríos", "Reparto", "Mañana", "Activo", "26 dic"],
  ["Sara Vidal", "Administración", "Mañana", "Activo", "Ayer"],
  ["Hugo Prieto", "Obrador", "Tarde", "Invitado", "Nunca"],
  ["Lola Campos", "Tienda", "Mañana", "Activo", "Hoy"],
  ["Diego Marín", "Obrador", "Madrugada", "Activo", "Hoy"],
  ["Irene Vega", "Tienda", "Tarde", "Activo", "24 dic"],
]
const slug = (name: string) => name.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "").replace(" ", ".")
const members: Member[] = people.map(([name, role, shift, status, seen]) => ({ name, email: `${slug(name)}@ejemplo.com`, role, shift, status, seen }))
const columns = [
  { key: "name", label: "Nombre" },
  { key: "role", label: "Área" },
  { key: "shift", label: "Turno" },
  { key: "status", label: "Estado" },
] as const
type Key = (typeof columns)[number]["key"]

/** Plantilla de tabla básica: orden por columna y acciones por fila. Si no cabe, se desplaza en horizontal. */
export default function TableTemplate() {
  const [rows, setRows] = React.useState(members)
  const [sort, setSort] = React.useState<{ key: Key; desc: boolean }>({ key: "name", desc: false })
  const [removing, setRemoving] = React.useState<Member>()
  const sorted = [...rows].sort((a, b) => a[sort.key].localeCompare(b[sort.key], "es") * (sort.desc ? -1 : 1))
  const opener = React.useRef<HTMLButtonElement>(null)
  const heading = React.useRef<HTMLDivElement>(null)

  return (
    <AppShell current="">
      <div ref={heading} tabIndex={-1} className="outline-none">
        <PageHeader
          title="Equipo"
          description={`${rows.length} personas`}
          actions={<Button onClick={() => toast.info("Abre aquí tu formulario de invitación")}><IconUserPlus aria-hidden />Invitar persona</Button>}
        />
      </div>
      <Table label="Equipo">
        <TableHeader>
          <TableRow>
            {columns.map((c) => {
              const active = sort.key === c.key
              const Icon = sort.desc ? IconArrowDown : IconArrowUp
              return (
                <TableHead key={c.key} aria-sort={active ? (sort.desc ? "descending" : "ascending") : undefined}>
                  <button type="button" className="inline-flex min-h-6 items-center gap-1 rounded-sm font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" onClick={() => setSort({ key: c.key, desc: active && !sort.desc })}>
                    {c.label}
                    <Icon aria-hidden className={active ? "size-4" : "size-4 opacity-0"} />
                  </button>
                </TableHead>
              )
            })}
            <TableHead>Último acceso</TableHead>
            <TableHead className="w-px"><span className="sr-only">Acciones</span></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((m) => (
            <TableRow key={m.email}>
              <TableCell>
                <span className="flex items-center gap-3 py-2 whitespace-nowrap">
                  <Avatar size="sm" aria-hidden><AvatarFallback>{m.name.split(" ").map((w) => w[0]).join("")}</AvatarFallback></Avatar>
                  <span className="flex flex-col">
                    <span className="font-medium text-foreground">{m.name}</span>
                    <span>{m.email}</span>
                  </span>
                </span>
              </TableCell>
              <TableCell className="whitespace-nowrap">{m.role}</TableCell>
              <TableCell>{m.shift}</TableCell>
              <TableCell><Badge variant={tones[m.status]} className="whitespace-nowrap">{m.status}</Badge></TableCell>
              <TableCell className="whitespace-nowrap">{m.seen}</TableCell>
              <TableCell className="w-px">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" aria-label={`Acciones de ${m.name}`} onClick={(e) => (opener.current = e.currentTarget)} onKeyDown={(e) => (opener.current = e.currentTarget)}><IconDots aria-hidden /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => toast.info(`Abre aquí la ficha de ${m.name}`)}>Editar</DropdownMenuItem>
                    {m.status === "Invitado" && <DropdownMenuItem onSelect={() => toast.success("Invitación reenviada")}>Reenviar invitación</DropdownMenuItem>}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive" onSelect={() => setRemoving(m)}>Quitar del equipo</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <AlertDialog open={!!removing} onOpenChange={(open) => !open && setRemoving(undefined)}>
        <AlertDialogContent onCloseAutoFocus={(e) => { e.preventDefault(); (opener.current?.isConnected ? opener.current : heading.current)?.focus() }}>
          <AlertDialogTitle>¿Quitar a {removing?.name}?</AlertDialogTitle>
          <AlertDialogDescription>Perderá el acceso ahora mismo. Podrás invitar a esta persona otra vez.</AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel />
            <AlertDialogAction variant="destructive" onClick={() => { setRows((r) => r.filter((m) => m !== removing)); toast.success("Persona quitada del equipo") }}>Quitar del equipo</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Toaster />
    </AppShell>
  )
}
