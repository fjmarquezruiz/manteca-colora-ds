import * as React from "react"
import { IconFiles, IconInfoCircle, IconPlayerPlay } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/code-block"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toaster, toast } from "@/components/ui/toast"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"
import { TopBar, contentId, useMedia } from "./app-shell"

const files: Record<string, { path: string; language: string; code: string }> = {
  "cart.tsx": {
    path: "src/components/cart.tsx",
    language: "tsx",
    code: `import { useState } from "react"
import { Button } from "@/components/ui/button"
import { total, type Line } from "@/lib/price"

export function Cart({ initial }: { initial: Line[] }) {
  const [lines, setLines] = useState(initial)

  const remove = (id: string) =>
    setLines((all) => all.filter((line) => line.id !== id))

  return (
    <ul>
      {lines.map((line) => (
        <li key={line.id}>
          {line.units} × {line.name}
          <Button variant="ghost" onClick={() => remove(line.id)}>
            Quitar
          </Button>
        </li>
      ))}
      <li>Total: {total(lines)} €</li>
    </ul>
  )
}`,
  },
  "price.ts": {
    path: "src/lib/price.ts",
    language: "ts",
    code: `export type Line = { id: string; name: string; units: number; price: number }

/** Total del carrito, con dos decimales. */
export function total(lines: Line[]) {
  const sum = lines.reduce((acc, l) => acc + l.units * l.price, 0)
  return sum.toFixed(2)
}`,
  },
  "package.json": {
    path: "package.json",
    language: "json",
    code: `{
  "name": "tienda",
  "scripts": { "dev": "vite", "build": "tsc && vite build" },
  "dependencies": { "react": "^19.3.0" }
}`,
  },
}
const tree: TreeNode[] = [
  { id: "src", label: "src", children: [
    { id: "components", label: "components", children: [{ id: "cart.tsx", label: "cart.tsx" }] },
    { id: "lib", label: "lib", children: [{ id: "price.ts", label: "price.ts" }] },
  ] },
  { id: "package.json", label: "package.json" },
]
const terminal = `$ npm run dev

  VITE ready in 412 ms
  Local:   http://localhost:5173/`

/** Plantilla de entorno de desarrollo: árbol de archivos, código, terminal y datos del archivo. */
export default function IdeTemplate() {
  const desktop = useMedia("(min-width: 1024px)")
  const [open, setOpen] = React.useState("cart.tsx")
  const [panel, setPanel] = React.useState<"archivos" | "detalles" | null>(null)
  const file = files[open]

  const explorer = (
    <TreeView aria-label="Archivos del proyecto" size="sm" nodes={tree} defaultExpanded={["src", "components", "lib"]} selected={open} onSelect={(n) => { if (files[n.id]) { setOpen(n.id); setPanel(null) } }} />
  )
  const details = (
    <DescriptionList size="sm">
      <DescriptionItem term="Ruta">{file.path}</DescriptionItem>
      <DescriptionItem term="Lenguaje">{file.language.toUpperCase()}</DescriptionItem>
      <DescriptionItem term="Líneas">{file.code.split("\n").length}</DescriptionItem>
      <DescriptionItem term="Tamaño">{(new Blob([file.code]).size / 1024).toLocaleString("es-ES", { maximumFractionDigits: 1 })} KB</DescriptionItem>
      <DescriptionItem term="Cambios">Sin guardar: ninguno</DescriptionItem>
    </DescriptionList>
  )
  const code = (
    <ScrollArea aria-label={`Código de ${open}`} className="h-full">
      <CodeBlock code={file.code} language={file.language} title={open} lineNumbers className="rounded-none border-0" />
    </ScrollArea>
  )
  const console_ = (
    <Tabs defaultValue="terminal" size="sm" variant="line" className="h-full gap-0 overflow-y-auto">
      <TabsList className="px-2"><TabsTrigger value="terminal">Terminal</TabsTrigger><TabsTrigger value="problemas">Problemas</TabsTrigger></TabsList>
      <TabsContent value="terminal"><pre tabIndex={0} aria-label="Salida de la terminal" className="overflow-x-auto p-4 font-mono">{terminal}</pre></TabsContent>
      <TabsContent value="problemas" className="p-4 text-muted-foreground">No hay problemas.</TabsContent>
    </Tabs>
  )
  const editor = (
    <ResizablePanelGroup orientation="vertical">
      <ResizablePanel defaultSize="70%" minSize="30%">{code}</ResizablePanel>
      <ResizableHandle aria-label="Alto del editor" />
      <ResizablePanel minSize="15%">{console_}</ResizablePanel>
    </ResizablePanelGroup>
  )

  return (
    <div className="flex h-svh flex-col bg-background text-foreground">
      <TopBar title={<span className="truncate">tienda</span>}>
        {!desktop && (
          <>
            <Button variant="ghost" size="icon-sm" aria-label="Archivos" onClick={() => setPanel("archivos")}><IconFiles aria-hidden /></Button>
            <Button variant="ghost" size="icon-sm" aria-label="Datos del archivo" onClick={() => setPanel("detalles")}><IconInfoCircle aria-hidden /></Button>
          </>
        )}
        <Button size="sm" onClick={() => toast.success("Proyecto en marcha")}><IconPlayerPlay aria-hidden />Ejecutar</Button>
      </TopBar>
      <main id={contentId} tabIndex={-1} className="min-h-0 flex-1 outline-none">
        {desktop ? (
          <ResizablePanelGroup>
            <ResizablePanel defaultSize="18%" minSize="12%"><div className="h-full overflow-y-auto p-2">{explorer}</div></ResizablePanel>
            <ResizableHandle aria-label="Ancho del explorador" />
            <ResizablePanel minSize="35%">{editor}</ResizablePanel>
            <ResizableHandle aria-label="Ancho de los datos" />
            <ResizablePanel defaultSize="22%" minSize="16%"><div className="h-full overflow-y-auto p-4"><h2 className="mb-2 text-sm font-bold">Archivo</h2>{details}</div></ResizablePanel>
          </ResizablePanelGroup>
        ) : editor}
      </main>
      <Sheet open={panel !== null && !desktop} onOpenChange={(v) => !v && setPanel(null)}>
        <SheetContent side={panel === "archivos" ? "left" : "right"} className="w-72">
          <SheetTitle>{panel === "detalles" ? "Archivo" : "Archivos"}</SheetTitle>
          <SheetDescription className="sr-only">{panel === "detalles" ? "Datos del archivo abierto" : "Elige un archivo"}</SheetDescription>
          {panel === "detalles" ? details : explorer}
        </SheetContent>
      </Sheet>
      <Toaster />
    </div>
  )
}
