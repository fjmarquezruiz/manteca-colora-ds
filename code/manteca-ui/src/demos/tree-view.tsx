import { IconBraces, IconFileText, IconMarkdown } from "@tabler/icons-react"
import { TreeView } from "@/components/ui/tree-view"
import { Example } from "@/docs/example"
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
    <>
      <Example title="Sin ramas y con ramas">
        <div className="flex flex-wrap gap-8">
          <TreeView aria-label="Archivos" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} />
          <TreeView aria-label="Archivos con ramas" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} lines />
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap gap-8">
          {(["sm", "md", "lg"] as const).map((s) => <TreeView key={s} aria-label={`Archivos ${s}`} size={s} className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} />)}
        </div>
      </Example>
    </>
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
