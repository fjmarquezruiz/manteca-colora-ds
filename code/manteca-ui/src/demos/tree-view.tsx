import { IconBraces, IconFileText, IconMarkdown } from "@tabler/icons-react"
import { TreeView } from "@/components/ui/tree-view"
import { Playground } from "@/docs/playground"

const nodes = [
  { id: "p", label: "Proyectos", children: [
    { id: "m", label: "Manteca", children: [{ id: "t", label: "tokens.json", icon: <IconBraces /> }, { id: "g", label: "guia.md", icon: <IconMarkdown /> }] },
    { id: "a", label: "Archivo", children: [{ id: "v", label: "viejo.md", icon: <IconMarkdown /> }] },
  ] },
  { id: "n", label: "notas.txt", icon: <IconFileText /> },
]

function Examples() {
  return (
    <div className="flex flex-wrap gap-8">
      <TreeView aria-label="Archivos" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} />
      <TreeView aria-label="Archivos sm" size="sm" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} lines />
      <TreeView aria-label="Archivos lg" size="lg" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} lines />
      <TreeView aria-label="Archivos con ramas" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} lines />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="TreeView"
        fixed='aria-label="Archivos" nodes={nodos}'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, lines: false, icons: true }}
        render={(args) => (
        <TreeView aria-label="Árbol de ejemplo" className="w-72 max-w-full" nodes={nodes} defaultExpanded={["p"]} {...args} />
        )}
      />
      <Examples />
    </>
  )
}
