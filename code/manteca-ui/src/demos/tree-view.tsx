import { IconBraces, IconFileText, IconMarkdown } from "@tabler/icons-react"
import { TreeView } from "@/components/ui/tree-view"

const nodes = [
  { id: "p", label: "Proyectos", children: [
    { id: "m", label: "Manteca", children: [{ id: "t", label: "tokens.json", icon: <IconBraces /> }, { id: "g", label: "guia.md", icon: <IconMarkdown /> }] },
    { id: "a", label: "Archivo", children: [{ id: "v", label: "viejo.md", icon: <IconMarkdown /> }] },
  ] },
  { id: "n", label: "notas.txt", icon: <IconFileText /> },
]

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-8">
      <TreeView aria-label="Archivos" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} />
      <TreeView aria-label="Archivos con ramas" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} lines />
    </div>
  )
}
