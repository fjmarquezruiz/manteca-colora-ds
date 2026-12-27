import * as React from "react"
import { IconPlus, IconReceipt, IconSearch, IconSettings, IconUpload } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { PageHeader } from "@/components/ui/page-header"
import { Sidebar, SidebarContent, SidebarInset, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toaster, toast } from "@/components/ui/toast"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"
import { AccountMenu, Brand, contentId } from "./app-shell"

const collections = [
  { id: "vajilla", label: "Vajilla", children: ["Cuencos", "Platos", "Tazas"] },
  { id: "decoracion", label: "Decoración", children: ["Jarrones", "Macetas", "Velas"] },
  { id: "archivo", label: "Archivo", children: ["Invierno 2025", "Verano 2026"] },
]
const tree: TreeNode[] = collections.map((c) => ({ ...c, children: c.children.map((name) => ({ id: name, label: name })) }))

const references = [
  { name: "Alba", ref: "ALB", price: "24 €", stock: 32 },
  { name: "Duna", ref: "DUN", price: "38 €", stock: 14 },
  { name: "Niebla", ref: "NIE", price: "18 €", stock: 3 },
  { name: "Sol", ref: "SOL", price: "22 €", stock: 0 },
  { name: "Tierra", ref: "TIE", price: "29 €", stock: 21 },
  { name: "Marea", ref: "MAR", price: "31 €", stock: 9 },
]

function stock(units: number) {
  if (!units) return <Badge variant="danger">Agotado</Badge>
  return units < 10 ? <Badge variant="warning">Quedan {units}</Badge> : <Badge variant="success">{units} en taller</Badge>
}

/** Árbol del catálogo. En móvil, elegir una categoría cierra el panel. */
function Categories({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const { setMobileOpen } = useSidebar()
  return (
    <TreeView
      aria-label="Categorías"
      nodes={tree}
      defaultExpanded={["vajilla", "decoracion"]}
      selected={selected}
      onSelect={(node) => {
        if (node.children) return
        onSelect(node.id)
        setMobileOpen(false)
      }}
    />
  )
}

/** Plantilla de navegación combinada: cabecera, árbol lateral y paleta de comandos (Ctrl + K). */
export default function ShellNavTemplate() {
  const [category, setCategory] = React.useState("Cuencos")
  const [open, setOpen] = React.useState(false)
  const group = collections.find((c) => c.children.includes(category))!

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const run = (action: () => void) => () => {
    setOpen(false)
    action()
  }

  return (
    <SidebarProvider className="flex-col bg-background text-foreground">
      <AppHeader
        contentId={contentId}
        brand={<span className="flex items-center gap-2"><SidebarTrigger /><Brand /></span>}
        actions={
          <>
            <Button variant="secondary" size="sm" className="max-sm:hidden" aria-keyshortcuts="Control+K" onClick={() => setOpen(true)}>
              <IconSearch aria-hidden />
              Buscar o ejecutar
              <KbdGroup aria-hidden><Kbd size="sm">Ctrl</Kbd><Kbd size="sm">K</Kbd></KbdGroup>
            </Button>
            <Button variant="ghost" size="icon-md" className="sm:hidden" aria-label="Buscar o ejecutar" onClick={() => setOpen(true)}><IconSearch aria-hidden /></Button>
            <AccountMenu />
          </>
        }
      />
      <div className="flex min-w-0 flex-1">
        <Sidebar label="Catálogo" className="top-14 h-[calc(100svh-var(--spacing)*14)]">
          <SidebarContent aria-label="Categorías del catálogo">
            <Categories selected={category} onSelect={setCategory} />
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <main id={contentId} tabIndex={-1} className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 outline-none md:p-8">
            <PageHeader
              title={category}
              description={`${references.length} referencias en venta.`}
              breadcrumb={
                <Breadcrumb size="sm">
                  <BreadcrumbList>
                    <BreadcrumbItem>Catálogo</BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>{group.label}</BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem><BreadcrumbPage>{category}</BreadcrumbPage></BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              }
              actions={<Button onClick={() => toast.info("Abre aquí tu formulario de producto")}><IconPlus aria-hidden />Añadir producto</Button>}
            />
            <Table label={`Productos de ${category}`}>
              <TableHeader>
                <TableRow>
                  <TableHead>Producto</TableHead>
                  <TableHead>Referencia</TableHead>
                  <TableHead>Existencias</TableHead>
                  <TableHead className="text-right">Precio</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {references.map((r, i) => (
                  <TableRow key={r.ref}>
                    <TableCell className="font-medium whitespace-nowrap">{category} {r.name}</TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">{r.ref}-{String(i + 1).padStart(3, "0")}</TableCell>
                    <TableCell className="whitespace-nowrap">{stock(r.stock)}</TableCell>
                    <TableCell className="text-right whitespace-nowrap">{r.price}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </main>
        </SidebarInset>
      </div>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Busca una categoría o una acción…" />
        <CommandEmpty>Sin resultados.</CommandEmpty>
        <CommandList>
          <CommandGroup heading="Acciones">
            <CommandItem onSelect={run(() => toast.info("Abre aquí tu formulario de producto"))}><IconPlus aria-hidden />Añadir producto</CommandItem>
            <CommandItem onSelect={run(() => toast.info("Elige aquí tu archivo"))}><IconUpload aria-hidden />Importar catálogo</CommandItem>
            <CommandItem onSelect={run(() => toast.info("Abre aquí tus pedidos"))}><IconReceipt aria-hidden />Ver pedidos</CommandItem>
            <CommandItem onSelect={run(() => toast.info("Abre aquí tus ajustes"))}><IconSettings aria-hidden />Ajustes</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Categorías">
            {collections.flatMap((c) => c.children).map((name) => (
              <CommandItem key={name} onSelect={run(() => setCategory(name))}>{name}</CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
      <Toaster />
    </SidebarProvider>
  )
}
